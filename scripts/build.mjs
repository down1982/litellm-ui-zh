import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const en = JSON.parse(fs.readFileSync(path.join(ROOT, 'locales', 'en.json'), 'utf8'));
const zh = JSON.parse(fs.readFileSync(path.join(ROOT, 'locales', 'zh-CN.json'), 'utf8'));
const overrides = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'overrides.json'), 'utf8'));
const runtime = fs.readFileSync(path.join(ROOT, 'src', 'runtime.js'), 'utf8');

const distDir = path.join(ROOT, 'dist');
fs.mkdirSync(distDir, { recursive: true });

const VAR_RE = /\{\{([^}]+)\}\}/g;
const TAG_RE = /(<\/?[A-Za-z][A-Za-z0-9_-]*\s*\/?>)/g;

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizeExact(s) {
  return s.trim();
}

function addExact(map, enStr, zhStr) {
  const k = normalizeExact(enStr);
  const v = normalizeExact(zhStr);
  if (!k || !v || k === v) return;
  if (k.length < 2) return;
  if (/^[\d.,$¥€£%:\-\s/T]+Z?$/.test(k)) return;
  if (!(k in map)) map[k] = v;
}

const exact = {};
const patternMap = new Map(); // regexSrc -> replaceStr

function addPattern(regexSrc, replaceStr) {
  if (!regexSrc || !replaceStr) return;
  if (!patternMap.has(regexSrc)) patternMap.set(regexSrc, replaceStr);
}

function compileInterpPattern(enStr, zhStr) {
  const src = enStr.trim();
  const dst = zhStr.trim();
  if (!src || !dst || src === dst) return;
  const srcVars = [...src.matchAll(VAR_RE)].map((m) => m[1].trim());
  const dstVars = [...dst.matchAll(VAR_RE)].map((m) => m[1].trim());
  if (srcVars.length === 0 || srcVars.length !== dstVars.length) return;
  // Require unique variable names so capture reordering is unambiguous
  if (new Set(srcVars).size !== srcVars.length) return;
  if (new Set(srcVars).size !== new Set(dstVars).size) return;
  for (const v of srcVars) {
    if (!dstVars.includes(v)) return;
    if (v.includes(',')) return; // skip Intl formatters like {{val, number}}
  }

  // Reject adjacent variables with no static text between them
  if (/\}\}\s*\{\{/.test(src)) return;

  const NUMERIC_VAR_RE =
    /^(?:count|num|number|n|total|shown|days?|hours?|minutes?|mins?|seconds?|secs?|ms|rows?|items?|pages?|page|limit|max|min|size|length|width|height|percent|pct|score|index|step|port|retries|attempts|remaining|used|active|unread|errors?|warnings?|failures?|findings?|results?|turns?|tokens?|requests?|models?|keys?|users?|teams?|members?|files?|selected)$|(?:Count|Num|Total|Size|Days|Hours|Minutes|Seconds|Limit|Percent|Score|Length|Width|Height)$/;

  // Require at least 3 static non-whitespace characters
  const staticText = src.replace(VAR_RE, '').replace(/\s+/g, '');
  if (staticText.length < 3) return;

  const staticWords = src.replace(VAR_RE, ' ').match(/[A-Za-z]{2,}/g) || [];
  const startsWithVar = /^\s*\{\{/.test(src);
  const firstVarNumeric = startsWithVar && NUMERIC_VAR_RE.test(srcVars[0]);
  const allVarsNumeric = srcVars.every((v) => NUMERIC_VAR_RE.test(v));

  // Prevent broad glue/suffix templates from corrupting arbitrary English prose
  if (startsWithVar && !firstVarNumeric) {
    if (staticWords.length < 3) return;
  } else if (!startsWithVar) {
    if (!(staticWords.length >= 2 || (staticWords.length >= 1 && allVarsNumeric))) return;
  }

  const varIndex = new Map();
  srcVars.forEach((v, i) => varIndex.set(v, i + 1));

  // Build regex with tight capture groups
  let reParts = [];
  let last = 0;
  for (const m of src.matchAll(VAR_RE)) {
    const lit = src.slice(last, m.index);
    if (lit) reParts.push(escapeRegex(lit));
    const varName = m[1].trim();
    reParts.push(NUMERIC_VAR_RE.test(varName) ? '(\\d[\\d,.]*)' : '([^.!?\\n]{1,60})');
    last = m.index + m[0].length;
  }
  const tail = src.slice(last);
  if (tail) reParts.push(escapeRegex(tail));

  const regexSrc = '^' + reParts.join('') + '$';
  const replaceStr = dst.replace(VAR_RE, (_, name) => `$${varIndex.get(name.trim())}`);
  // Validate regex compiles cleanly
  try {
    new RegExp(regexSrc, 'i');
  } catch {
    return;
  }
  addPattern(regexSrc, replaceStr);
}

function splitJsxSegments(enStr, zhStr) {
  const enParts = enStr.split(TAG_RE);
  const zhParts = zhStr.split(TAG_RE);
  if (enParts.length !== zhParts.length) return;
  // Verify every odd index (tag) matches identically
  for (let i = 1; i < enParts.length; i += 2) {
    if (enParts[i] !== zhParts[i]) return;
  }
  for (let i = 0; i < enParts.length; i += 2) {
    const eSeg = enParts[i].trim();
    const zSeg = zhParts[i].trim();
    if (!eSeg || !zSeg || eSeg === zSeg) continue;
    if (eSeg.length < 3 || !/[A-Za-z]{2,}/.test(eSeg)) continue;
    if (eSeg.includes('{{') || zSeg.includes('{{')) continue;
    addExact(exact, eSeg, zSeg);
  }
}

function walkPair(enNode, zhNode) {
  if (typeof enNode === 'string' && typeof zhNode === 'string') {
    const hasTag = /<\/?[A-Za-z][A-Za-z0-9_-]*\s*\/?>/.test(enNode);
    const hasVar = /\{\{[^}]+\}\}/.test(enNode);
    if (hasTag) {
      splitJsxSegments(enNode, zhNode);
    } else if (hasVar) {
      compileInterpPattern(enNode, zhNode);
    } else {
      addExact(exact, enNode, zhNode);
    }
    return;
  }
  if (enNode && zhNode && typeof enNode === 'object' && typeof zhNode === 'object') {
    for (const k of Object.keys(enNode)) {
      if (k in zhNode) walkPair(enNode[k], zhNode[k]);
    }
  }
}

// 1. Seed high-priority curated overrides FIRST so they always win
for (const [k, v] of Object.entries(overrides.exact || {})) {
  exact[k.trim()] = v.trim();
}
for (const p of overrides.patterns || []) {
  addPattern(p.regex, p.replace);
}

// 2. Walk official en.json + zh-CN.json in lockstep
walkPair(en, zh);

// 3. Bucket patterns by first static word (lowercase) for fast O(1) runtime dispatch
const buckets = {};
const fallback = [];
const FIRST_WORD_RE = /^\^([A-Za-z]{2,})/;

for (const [regex, replace] of patternMap.entries()) {
  const m = FIRST_WORD_RE.exec(regex);
  if (m) {
    const key = m[1].toLowerCase();
    if (!buckets[key]) buckets[key] = [];
    buckets[key].push([regex, replace]);
  } else {
    fallback.push([regex, replace]);
  }
}

const dictPayload = { exact, buckets, fallback };
const serialized = JSON.stringify(dictPayload);

const banner = `/*! litellm-ui-zh v${pkg.version} | MIT License | https://github.com/down1982/litellm-ui-zh */\n`;
const bundle = banner + runtime.replace('/*__DICT__*/ {}', serialized);

const userscriptHeader = `// ==UserScript==
// @name         LiteLLM 管理台汉化 (litellm-ui-zh)
// @namespace    https://github.com/down1982/litellm-ui-zh
// @version      ${pkg.version}
// @description  Complete non-invasive Chinese (zh-CN) UI localization overlay for LiteLLM Proxy Admin Dashboard
// @author       down1982
// @license      MIT
// @homepageURL  https://github.com/down1982/litellm-ui-zh
// @match        *://*/ui*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

`;

fs.writeFileSync(path.join(distDir, 'litellm-zh.js'), bundle, 'utf8');
fs.writeFileSync(path.join(distDir, 'litellm-zh.user.js'), userscriptHeader + bundle, 'utf8');

const bucketedCount = Object.values(buckets).reduce((a, arr) => a + arr.length, 0);
console.log(
  `Built v${pkg.version}: dist/litellm-zh.js (${(Buffer.byteLength(bundle) / 1024).toFixed(1)} KB) | exact=${Object.keys(exact).length} bucketed_patterns=${bucketedCount} (${Object.keys(buckets).length} buckets) fallback_patterns=${fallback.length}`
);
