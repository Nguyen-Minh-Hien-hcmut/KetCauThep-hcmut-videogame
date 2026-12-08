/* ==========================================================================
   BK-STEEL SPRINT — AUTO MATH TYPESETTER
   Scans every visible text node for raw plain-text notation such as
   f_c, A_n, l_w1, [N]_cb, (βf_w)_min, R_g^h, a^2, cm^2, 10^-3, Σr_i²
   and replaces it with properly typeset math (KaTeX, HTML output).
   Offline / KaTeX missing → <i>/<sub>/<sup> fallback, upgraded once KaTeX loads.

   - MutationObserver: re-renders, popovers and toasts are typeset automatically
     (inside the observer callback → no flash, no rAF dependency).
   - SVG <text>: rebuilt with <tspan dy> subscripts (KaTeX cannot live in SVG).
   - Every typeset span keeps data-raw="l_ox" so text selection (Smart Highlight)
     and copy/paste still see the raw notation.
   - Skips: existing KaTeX, inputs, selects/options, code/kbd/pre, contenteditable, .no-math.
   - Filenames are protected: the base symbol may not follow a Latin letter
     (CK_210808, CK_HK211DT, CEAC_KCT1 never match) and must be a letter.
   ========================================================================== */

(function () {
  const GREEK = {
    'α': '\\alpha', 'β': '\\beta', 'γ': '\\gamma', 'δ': '\\delta', 'ε': '\\varepsilon', 'ζ': '\\zeta',
    'η': '\\eta', 'θ': '\\theta', 'ι': '\\iota', 'κ': '\\kappa', 'λ': '\\lambda', 'μ': '\\mu',
    'ν': '\\nu', 'ξ': '\\xi', 'ο': 'o', 'π': '\\pi', 'ρ': '\\rho', 'ς': '\\varsigma', 'σ': '\\sigma',
    'τ': '\\tau', 'υ': '\\upsilon', 'φ': '\\varphi', 'χ': '\\chi', 'ψ': '\\psi', 'ω': '\\omega',
    'Γ': '\\Gamma', 'Δ': '\\Delta', 'Θ': '\\Theta', 'Λ': '\\Lambda', 'Ξ': '\\Xi', 'Π': '\\Pi',
    'Σ': '\\Sigma', 'Υ': '\\Upsilon', 'Φ': '\\Phi', 'Ψ': '\\Psi', 'Ω': '\\Omega'
  };
  const SUPERS = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };

  const G = 'α-ωΑ-Ω';
  const SUB = `[A-Za-z0-9${G}]{1,6}(?:,[A-Za-z0-9]{1,4})?`;
  const SUP = `\\{[^{}\\s]{1,8}\\}|-?[0-9]{1,3}|[A-Za-z]{1,3}`;
  const END = `(?![A-Za-z0-9${G}_])`;
  const USUP = '[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+';
  const UNITS = 'kN|daN|kg|cm|mm|dm|m';

  // One master regex, alternatives tried left to right at each position
  const RX = new RegExp(
    // 1) [N]_cb  → bracketed base with subscript
    `\\[([A-Za-z])\\]_(${SUB})${END}` +
    // 2) )_min   → subscript hanging off a closing paren / bracket
    `|(?<=[)\\]])_(${SUB})${END}` +
    // 3) (β)f_w(^h)(²) → optional Greek coefficient, letter base, subscript, optional superscript
    `|(?<![A-Za-z_])([${G}]?)([A-Za-z${G}])_(${SUB})${END}(?:\\^(${SUP})${END})?(${USUP})?` +
    // 4) cm^2 / a^2 / 10^-3 / )^2 → superscript only
    `|(?<![A-Za-z0-9_.])(${UNITS}|[A-Za-z${G}]|[0-9]+(?:\\.[0-9]+)?)\\^(${SUP})${END}` +
    `|(?<=[)\\]])\\^(${SUP})${END}`,
    'g'
  );
  const QUICK = /[_^]/;

  const SKIP_SELECTOR = '.katex, .bk-math, script, style, textarea, input, select, option, code, kbd, pre, [contenteditable=""], [contenteditable="true"], .no-math';

  const texSym = (ch) => GREEK[ch] || ch;
  function subTex(s) {
    if (s.length === 1) return texSym(s);
    if (/^[0-9]+$/.test(s)) return s;
    // Multi-character indices (tc, max, ox, w1, yc…) are labels → upright
    return '\\mathrm{' + s.replace(new RegExp(`[${G}]`, 'g'), (g) => '}' + GREEK[g] + '\\mathrm{') + '}';
  }
  function supTex(s) {
    if (s[0] === '{') s = s.slice(1, -1);
    if (/^-?[0-9]+$/.test(s)) return s;
    return s.length === 1 ? texSym(s) : '\\mathrm{' + s + '}';
  }
  const uniSup = (u) => u.split('').map((c) => SUPERS[c]).join('');

  // Build { tex, base, sub, sup } for one regex match
  function describe(m) {
    if (m[1] !== undefined) {
      return { tex: `[${m[1]}]_{${subTex(m[2])}}`, pre: '[', base: m[1], post: ']', sub: m[2] };
    }
    if (m[3] !== undefined) {
      return { tex: `{}_{${subTex(m[3])}}`, base: '', sub: m[3] };
    }
    if (m[5] !== undefined) {
      const coef = m[4] || '';
      let sup = m[7] !== undefined ? m[7] : null;
      if (m[8]) sup = (sup ? sup + ',' : '') + uniSup(m[8]);
      let tex = (coef ? texSym(coef) + ' ' : '') + texSym(m[5]) + `_{${subTex(m[6])}}`;
      if (sup !== null) tex += `^{${supTex(sup)}}`;
      return { tex, coef, base: m[5], sub: m[6], sup };
    }
    if (m[9] !== undefined) {
      const isUnit = new RegExp(`^(${UNITS})$`).test(m[9]) && m[9].length > 1;
      const base = isUnit ? `\\mathrm{${m[9]}}` : (/^[0-9.]+$/.test(m[9]) ? m[9] : texSym(m[9]));
      return { tex: `${base}^{${supTex(m[10])}}`, base: m[9], sup: m[10], upright: isUnit };
    }
    return { tex: `{}^{${supTex(m[11])}}`, base: '', sup: m[11] };
  }

  const cache = new Map();
  function katexHtml(tex) {
    if (!window.katex || typeof window.katex.renderToString !== 'function') return null;
    if (cache.has(tex)) return cache.get(tex);
    let html = null;
    try {
      html = window.katex.renderToString(tex, { displayMode: false, throwOnError: false, strict: false, output: 'html' });
    } catch (_) { html = null; }
    cache.set(tex, html);
    return html;
  }

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function fallbackHtml(d) {
    const base = d.base ? (d.upright ? esc(d.base) : `<i>${esc(d.base)}</i>`) : '';
    let h = (d.coef ? esc(d.coef) : '') + (d.pre || '') + base + (d.post || '');
    if (d.sub) h += `<sub>${esc(d.sub)}</sub>`;
    if (d.sup !== null && d.sup !== undefined) h += `<sup>${esc(String(d.sup).replace(/^\{|\}$/g, ''))}</sup>`;
    return h;
  }

  function makeSpan(raw, d) {
    const span = document.createElement('span');
    span.className = 'bk-math';
    span.setAttribute('data-raw', raw);
    span.setAttribute('data-tex', d.tex);
    span.setAttribute('aria-label', raw);
    const html = katexHtml(d.tex);
    if (html) {
      span.innerHTML = html;
    } else {
      span.classList.add('bk-math--fb');
      span.innerHTML = fallbackHtml(d);
    }
    return span;
  }

  // ---------- HTML text nodes ----------
  function typesetTextNode(node) {
    const text = node.nodeValue;
    if (!text || !QUICK.test(text)) return;
    RX.lastIndex = 0;
    let m;
    let last = 0;
    let frag = null;
    while ((m = RX.exec(text))) {
      if (!m[0]) { RX.lastIndex++; continue; }
      frag = frag || document.createDocumentFragment();
      if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      frag.appendChild(makeSpan(m[0], describe(m)));
      last = m.index + m[0].length;
    }
    if (!frag) return;
    if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
    node.parentNode.replaceChild(frag, node);
  }

  // ---------- SVG <text> ----------
  const SVGNS = 'http://www.w3.org/2000/svg';
  function typesetSvgText(textEl) {
    // Only plain <text> with a single text child (leave hand-built tspans alone)
    if (textEl.childNodes.length !== 1 || textEl.firstChild.nodeType !== 3) return;
    const text = textEl.firstChild.nodeValue;
    if (!text || !QUICK.test(text)) return;
    RX.lastIndex = 0;
    const parts = [];
    let m;
    let last = 0;
    while ((m = RX.exec(text))) {
      if (!m[0]) { RX.lastIndex++; continue; }
      if (m.index > last) parts.push({ t: text.slice(last, m.index) });
      const d = describe(m);
      parts.push({ t: (d.coef || '') + (d.pre || '') + d.base + (d.post || ''), italic: !!d.base && !d.upright && !d.pre });
      if (d.sub) parts.push({ t: d.sub, shift: 'sub' });
      if (d.sup !== null && d.sup !== undefined) parts.push({ t: String(d.sup).replace(/^\{|\}$/g, ''), shift: 'sup' });
      last = m.index + m[0].length;
    }
    if (!parts.length) return;
    if (last < text.length) parts.push({ t: text.slice(last) });

    textEl.textContent = '';
    textEl.setAttribute('data-raw', text);
    let offset = 0; // current dy offset in em
    parts.forEach((p) => {
      if (!p.t) return;
      const ts = document.createElementNS(SVGNS, 'tspan');
      const target = p.shift === 'sub' ? 0.32 : p.shift === 'sup' ? -0.42 : 0;
      if (target !== offset) {
        ts.setAttribute('dy', (target - offset).toFixed(2) + 'em');
        offset = target;
      }
      if (p.shift) ts.setAttribute('font-size', '72%');
      if (p.italic) ts.setAttribute('font-style', 'italic');
      ts.textContent = p.t;
      textEl.appendChild(ts);
    });
  }

  // ---------- Tree walking ----------
  function shouldSkip(el) {
    return !el || !!el.closest(SKIP_SELECTOR);
  }

  function typesetRoot(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      const p = root.parentElement;
      if (!p) return;
      if (p.namespaceURI === SVGNS) {
        const t = p.closest('text');
        if (t && !shouldSkip(t)) typesetSvgText(t);
      } else if (!shouldSkip(p)) {
        typesetTextNode(root);
      }
      return;
    }
    if (root.nodeType !== 1) return;
    if (shouldSkip(root)) return;
    if (root.namespaceURI === SVGNS) {
      (root.tagName === 'text' ? [root] : root.querySelectorAll('text')).forEach((t) => { if (!shouldSkip(t)) typesetSvgText(t); });
      return;
    }
    // Quick reject: nothing to do in this subtree
    if (!QUICK.test(root.textContent || '')) return;
    root.querySelectorAll('svg text').forEach((t) => { if (!shouldSkip(t)) typesetSvgText(t); });
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        if (!QUICK.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        const p = n.parentElement;
        if (!p || p.namespaceURI === SVGNS || shouldSkip(p)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(typesetTextNode);
  }

  // Upgrade fallback spans once KaTeX arrives (CDN slow / offline at first)
  function upgradeFallbacks() {
    if (!window.katex) return;
    document.querySelectorAll('.bk-math--fb').forEach((span) => {
      const html = katexHtml(span.getAttribute('data-tex'));
      if (html) {
        span.innerHTML = html;
        span.classList.remove('bk-math--fb');
      }
    });
  }

  // ---------- Selection / copy keep the raw notation ----------
  const hostOf = (node) => (node && (node.nodeType === 1 ? node : node.parentElement))?.closest('.bk-math') || null;
  function rawTextOfRange(range) {
    // A selection edge inside a formula is widened to the whole token (never half of "l_ox")
    const r = range.cloneRange();
    const hs = hostOf(r.startContainer);
    const he = hostOf(r.endContainer);
    if (hs && hs === he) return hs.getAttribute('data-raw') || '';
    if (hs) r.setStartBefore(hs);
    if (he) r.setEndAfter(he);
    const box = document.createElement('div');
    box.appendChild(r.cloneContents());
    box.querySelectorAll('.bk-math').forEach((s) => s.replaceWith(document.createTextNode(s.getAttribute('data-raw') || s.textContent)));
    return box.textContent;
  }
  function selectionText(sel) {
    if (!sel || !sel.rangeCount) return '';
    let out = '';
    for (let i = 0; i < sel.rangeCount; i++) out += rawTextOfRange(sel.getRangeAt(i));
    return out;
  }

  document.addEventListener('copy', (e) => {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !e.clipboardData) return;
    let touches = false;
    for (let i = 0; i < sel.rangeCount && !touches; i++) {
      const r = sel.getRangeAt(i);
      touches = !!r.cloneContents().querySelector('.bk-math') || !!hostOf(r.startContainer) || !!hostOf(r.endContainer);
    }
    if (!touches) return;
    e.clipboardData.setData('text/plain', selectionText(sel));
    e.preventDefault();
  });

  // ---------- Observer ----------
  const ROOT_SELECTORS = ['.app-shell', '#hl-popover', '#toast-box'];
  let observer = null;

  function onMutations(list) {
    observer.disconnect();           // our own DOM edits must not re-trigger
    try {
      for (const rec of list) {
        if (rec.type === 'characterData') typesetRoot(rec.target);
        else rec.addedNodes.forEach((nd) => { if (nd.isConnected) typesetRoot(nd); });
      }
    } finally {
      observe();
    }
  }

  function observe() {
    ROOT_SELECTORS.forEach((sel) => {
      const el = document.querySelector(sel);
      if (el) observer.observe(el, { childList: true, subtree: true, characterData: true });
    });
  }

  function start() {
    ROOT_SELECTORS.forEach((sel) => typesetRoot(document.querySelector(sel)));
    observer = new MutationObserver(onMutations);
    observe();
    if (!window.katex) window.addEventListener('load', upgradeFallbacks, { once: true });
  }

  window.BK_MATH = { typeset: typesetRoot, selectionText, upgradeFallbacks };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
