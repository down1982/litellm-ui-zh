import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const dict = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'dict.json'), 'utf8'));
const runtime = fs.readFileSync(path.join(ROOT, 'src', 'runtime.js'), 'utf8');

const distDir = path.join(ROOT, 'dist');
fs.mkdirSync(distDir, { recursive: true });

const banner = `/*! litellm-ui-zh v${pkg.version} | MIT License | https://github.com/down1982/litellm-ui-zh */\n`;
const bundle = banner + runtime.replace('/*__DICT__*/ {}', JSON.stringify(dict, null, 2));

const userscriptHeader = `// ==UserScript==
// @name         LiteLLM 管理台汉化 (litellm-ui-zh)
// @namespace    https://github.com/down1982/litellm-ui-zh
// @version      ${pkg.version}
// @description  Non-invasive Chinese (zh-CN) UI localization overlay for LiteLLM Proxy Admin Dashboard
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

console.log(
  `Built dist/litellm-zh.js (${Buffer.byteLength(bundle)} bytes) and dist/litellm-zh.user.js | exact=${Object.keys(dict.exact).length} patterns=${dict.patterns.length}`
);
