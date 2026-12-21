(function () {
  'use strict';

  const STORAGE_KEY = 'litellm_ui_zh_enabled';
  const DICT = /*__DICT__*/ {};
  const EXACT = DICT.exact || {};
  const EXACT_LOWER = Object.create(null);
  for (const [k, v] of Object.entries(EXACT)) {
    EXACT_LOWER[k.toLowerCase()] = v;
  }
  const PATTERNS = (DICT.patterns || []).map((p) => ({
    re: new RegExp(p.regex, 'i'),
    replace: p.replace,
  }));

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

  let enabled = true;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === '0' || saved === 'false') enabled = false;
  } catch (_) {}

  function shouldSkipString(s) {
    if (!s || s.length > 180) return true;
    if (/^sk-[A-Za-z0-9_-]{8,}/.test(s)) return true;
    if (/^https?:\/\//.test(s)) return true;
    if (/^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(s)) return true;
    if (/^[\d.,$¥€£%:\-\s/T]+Z?$/.test(s)) return true;
    if (/@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(s)) return true;
    return false;
  }

  function translateString(raw) {
    if (!raw) return null;
    const trimmed = raw.trim();
    if (!trimmed || shouldSkipString(trimmed)) return null;

    let hit = EXACT[trimmed];
    if (hit === undefined) {
      hit = EXACT_LOWER[trimmed.toLowerCase()];
    }
    if (hit === undefined) {
      for (const p of PATTERNS) {
        if (p.re.test(trimmed)) {
          hit = trimmed.replace(p.re, p.replace);
          break;
        }
      }
    }
    if (hit === undefined || hit === trimmed) return null;
    const lead = raw.slice(0, raw.indexOf(trimmed));
    const tail = raw.slice(raw.indexOf(trimmed) + trimmed.length);
    return lead + hit + tail;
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

  function processTextNode(node) {
    const parent = node.parentElement;
    if (!parent || isSkippedForText(parent)) return;

    const current = node.nodeValue;
    if (!origText.has(node)) {
      origText.set(node, current);
    } else if (enabled) {
      const prevOrig = origText.get(node);
      const prevTranslated = translateString(prevOrig);
      if (current !== prevOrig && current !== prevTranslated) {
        origText.set(node, current);
      }
    } else {
      origText.set(node, current);
    }

    const base = origText.get(node);
    if (enabled) {
      const next = translateString(base);
      if (next !== null && node.nodeValue !== next) {
        node.nodeValue = next;
      }
    } else if (node.nodeValue !== base) {
      node.nodeValue = base;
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
      } else if (enabled) {
        const prevTrans = translateString(map[attr]);
        if (val !== map[attr] && val !== prevTrans) {
          map[attr] = val;
        }
      } else {
        map[attr] = val;
      }

      const base = map[attr];
      if (enabled) {
        const next = translateString(base);
        if (next !== null && val !== next) el.setAttribute(attr, next);
      } else if (val !== base) {
        el.setAttribute(attr, base);
      }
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
    btn.textContent = enabled ? '中文 / EN' : 'EN / 中文';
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
      'right:14px',
      'bottom:14px',
      'z-index:2147483000',
      'padding:5px 10px',
      'border-radius:999px',
      'border:1px solid rgba(128,128,128,0.35)',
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
      if (!enabled) return;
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
