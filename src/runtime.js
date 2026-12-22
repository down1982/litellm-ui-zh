(function () {
  'use strict';

  const STORAGE_KEY = 'litellm_ui_zh_enabled';
  const DICT = /*__DICT__*/ {};
  const EXACT = DICT.exact || {};
  const EXACT_LOWER = Object.create(null);
  for (const [k, v] of Object.entries(EXACT)) {
    EXACT_LOWER[k.toLowerCase()] = v;
  }

  function compileList(arr) {
    const out = [];
    for (let i = 0; i < arr.length; i++) {
      out.push([new RegExp(arr[i][0], 'i'), arr[i][1]]);
    }
    return out;
  }

  const BUCKETS = Object.create(null);
  const rawBuckets = DICT.buckets || {};
  for (const k of Object.keys(rawBuckets)) {
    BUCKETS[k] = compileList(rawBuckets[k]);
  }
  const FALLBACK = compileList(DICT.fallback || []);
  const TRANS_CACHE = new Map();
  const MAX_CACHE = 8000;

  const SKIP_TEXT_TAGS = new Set([
    'CODE',
    'PRE',
    'SCRIPT',
    'STYLE',
    'TEXTAREA',
    'INPUT',
    'NOSCRIPT',
    'SVG',
    'PATH',
    'MATH',
  ]);
  const SKIP_ATTR_TAGS = new Set([
    'CODE',
    'PRE',
    'SCRIPT',
    'STYLE',
    'NOSCRIPT',
    'SVG',
    'PATH',
    'MATH',
  ]);
  const ATTRS = ['placeholder', 'title', 'aria-label'];
  const origText = new WeakMap();
  const origAttrs = new WeakMap();

  const scriptEl =
    document.currentScript ||
    document.querySelector('script[src*="litellm-zh"]');
  const currencyAttr =
    (scriptEl && scriptEl.getAttribute && scriptEl.getAttribute('data-currency')) ||
    (typeof window !== 'undefined' && window.__LITELLM_ZH_CURRENCY__) ||
    '';
  const USE_CNY = /^(cny|rmb|¥)$/i.test(String(currencyAttr).trim());
  const CURRENCY_SYM_RE = /\bUS\$|(?<![A-Za-z0-9_])\$(?=\s*[-+]?\d)/g;
  const CURRENCY_CODE_RE = /(?<=\()USD(?=\))|\bUSD\b(?=\s*\/|\s*$)/g;

  function applyCurrency(str) {
    if (!USE_CNY || !str) return str;
    return str.replace(CURRENCY_SYM_RE, '¥').replace(CURRENCY_CODE_RE, 'CNY');
  }

  let enabled = true;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === '0' || saved === 'false') enabled = false;
  } catch (_) {}

  function shouldSkipString(s) {
    if (!s || s.length > 800) return true;
    if (/^sk-[A-Za-z0-9_-]{8,}/.test(s)) return true;
    if (/^https?:\/\//.test(s)) return true;
    if (/^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(s)) return true;
    if (/^[\d.,$¥€£%:\-\s/T]+Z?$/.test(s)) return true;
    if (/@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(s)) return true;
    if (/^[a-z][a-z0-9]*(?:_[a-z0-9]+)+$/.test(s)) return true;
    if (/^[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)+$/.test(s)) return true;
    if (/^[a-z][a-z0-9]*(?:-[a-z0-9]+)+$/.test(s)) return true;
    if (/^\/[A-Za-z0-9_./-]+$/.test(s)) return true;
    if (!/[A-Za-z]/.test(s)) return true;
    return false;
  }

  function matchPatterns(trimmed) {
    const m = /^[A-Za-z]{2,}/.exec(trimmed);
    if (m) {
      const bucket = BUCKETS[m[0].toLowerCase()];
      if (bucket) {
        for (let i = 0; i < bucket.length; i++) {
          const [re, rep] = bucket[i];
          if (re.test(trimmed)) return trimmed.replace(re, rep);
        }
      }
    }
    for (let i = 0; i < FALLBACK.length; i++) {
      const [re, rep] = FALLBACK[i];
      if (re.test(trimmed)) return trimmed.replace(re, rep);
    }
    return undefined;
  }

  function translateString(raw) {
    if (!raw) return null;
    const trimmed = raw.trim();
    if (!trimmed || shouldSkipString(trimmed)) return null;

    let hit;
    if (TRANS_CACHE.has(trimmed)) {
      hit = TRANS_CACHE.get(trimmed);
    } else {
      hit = EXACT[trimmed];
      if (hit === undefined) hit = EXACT_LOWER[trimmed.toLowerCase()];
      if (hit === undefined) hit = matchPatterns(trimmed);
      if (TRANS_CACHE.size >= MAX_CACHE) TRANS_CACHE.clear();
      TRANS_CACHE.set(trimmed, hit === undefined ? null : hit);
      if (hit === undefined) return null;
    }

    if (hit === null || hit === trimmed) return null;
    const idx = raw.indexOf(trimmed);
    return raw.slice(0, idx) + hit + raw.slice(idx + trimmed.length);
  }

  function isSkippedForText(el) {
    let cur = el;
    while (cur && cur.nodeType === 1) {
      if (SKIP_TEXT_TAGS.has(cur.tagName)) return true;
      if (cur.hasAttribute && (cur.hasAttribute('data-no-i18n') || cur.id === 'litellm-zh-toggle')) {
        return true;
      }
      if (cur.isContentEditable) return true;
      cur = cur.parentElement;
    }
    return false;
  }

  function isSkippedForAttr(el) {
    let cur = el;
    while (cur && cur.nodeType === 1) {
      if (SKIP_ATTR_TAGS.has(cur.tagName)) return true;
      if (cur.hasAttribute && (cur.hasAttribute('data-no-i18n') || cur.id === 'litellm-zh-toggle')) {
        return true;
      }
      cur = cur.parentElement;
    }
    return false;
  }

  function computeOutput(base) {
    let next = enabled ? (translateString(base) ?? base) : base;
    if (USE_CNY) next = applyCurrency(next);
    return next;
  }

  function processTextNode(node) {
    const parent = node.parentElement;
    if (!parent || isSkippedForText(parent)) return;

    const current = node.nodeValue;
    if (!origText.has(node)) {
      origText.set(node, current);
    } else {
      const prevOrig = origText.get(node);
      const prevOut = computeOutput(prevOrig);
      const prevCnyOnly = USE_CNY ? applyCurrency(prevOrig) : prevOrig;
      const prevZhOnly = translateString(prevOrig) ?? prevOrig;
      if (current !== prevOrig && current !== prevOut && current !== prevCnyOnly && current !== prevZhOnly) {
        origText.set(node, current);
      }
    }

    const base = origText.get(node);
    const next = computeOutput(base);
    if (node.nodeValue !== next) {
      node.nodeValue = next;
    }
  }

  function processElementAttrs(el) {
    if (!el || el.nodeType !== 1 || isSkippedForAttr(el)) return;
    let map = origAttrs.get(el);
    for (const attr of ATTRS) {
      if (!el.hasAttribute(attr)) continue;
      const val = el.getAttribute(attr);
      if (!map) {
        map = Object.create(null);
        origAttrs.set(el, map);
      }
      if (!(attr in map)) {
        map[attr] = val;
      } else {
        const prevOrig = map[attr];
        const prevOut = computeOutput(prevOrig);
        const prevCnyOnly = USE_CNY ? applyCurrency(prevOrig) : prevOrig;
        const prevZhOnly = translateString(prevOrig) ?? prevOrig;
        if (val !== prevOrig && val !== prevOut && val !== prevCnyOnly && val !== prevZhOnly) {
          map[attr] = val;
        }
      }

      const next = computeOutput(map[attr]);
      if (val !== next) el.setAttribute(attr, next);
    }
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      processTextNode(root);
      return;
    }
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    const base = root.nodeType === 9 ? root.body : root;
    if (!base) return;
    if (root.nodeType === 1) processElementAttrs(root);

    const walker = document.createTreeWalker(base, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeType === 3) processTextNode(node);
      else if (node.nodeType === 1) processElementAttrs(node);
    }
  }

  function updateToggleButton(btn) {
    btn.textContent = enabled ? '中/EN' : 'EN/中';
    btn.title = enabled ? '点击切换回英文原版界面' : '点击切换为中文界面';
  }

  function mountToggle() {
    if (document.getElementById('litellm-zh-toggle') || !document.body) return;
    const btn = document.createElement('button');
    btn.id = 'litellm-zh-toggle';
    btn.type = 'button';
    btn.setAttribute('data-no-i18n', '1');
    btn.style.cssText = [
      'position:fixed',
      'right:0',
      'top:50%',
      'transform:translateY(-50%)',
      'z-index:2147483000',
      'padding:5px 8px 5px 10px',
      'border-radius:999px 0 0 999px',
      'border:1px solid rgba(128,128,128,0.35)',
      'border-right:none',
      'background:rgba(255,255,255,0.88)',
      'color:#1f2937',
      'font:500 12px/1 system-ui,-apple-system,sans-serif',
      'backdrop-filter:blur(6px)',
      'cursor:pointer',
      'box-shadow:0 2px 8px rgba(0,0,0,0.08)',
      'opacity:0.75',
      'transition:opacity 0.15s ease',
    ].join(';');
    btn.addEventListener('mouseenter', () => { btn.style.opacity = '1'; });
    btn.addEventListener('mouseleave', () => { btn.style.opacity = '0.75'; });
    btn.addEventListener('click', () => {
      enabled = !enabled;
      try { localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0'); } catch (_) {}
      updateToggleButton(btn);
      walk(document.body);
    });
    updateToggleButton(btn);
    document.body.appendChild(btn);
  }

  let scheduled = false;
  const pending = new Set();

  function flush() {
    scheduled = false;
    const nodes = Array.from(pending);
    pending.clear();
    for (const n of nodes) {
      if (n.isConnected) walk(n);
    }
  }

  function schedule(node) {
    if (!node) return;
    pending.add(node);
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(flush);
    }
  }

  function start() {
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', start, { once: true });
      return;
    }
    mountToggle();
    walk(document.body);

    const observer = new MutationObserver((mutations) => {
      if (!enabled && !USE_CNY) return;
      for (const m of mutations) {
        if (m.type === 'characterData') {
          schedule(m.target);
        } else if (m.type === 'attributes') {
          schedule(m.target);
        } else {
          for (const node of m.addedNodes) schedule(node);
        }
      }
    });
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS,
    });
  }

  start();
})();
