/* ==========================================================================
   BK-STEEL SPRINT — KATEX RENDERER (WITH OFFLINE BALANCED-BRACE PARSER) & ICONS
   ========================================================================== */

(function () {
  // Crisp Lucide-style inline SVG icons (100% offline-safe)
  const ICONS = {
    sun: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    sparkles: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
    map: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>',
    pen: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>',
    sliders: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="2" y1="14" x2="6" y2="14"/><line x1="10" y1="8" x2="14" y2="8"/><line x1="18" y1="16" x2="22" y2="16"/></svg>',
    timer: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3 2 6"/><path d="m22 6-3-3"/><path d="M10 2h4"/></svg>',
    printer: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></svg>',
    bridge: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18V8m16 10V8M2 12h20M4 12a8 8 0 0 1 16 0"/></svg>',
    bolt: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 20 7 20 17 12 22 4 17 4 7 12 2"/><circle cx="12" cy="12" r="3"/></svg>',
    pin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>',
    check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    flame: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
    shield: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    eye: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    zap: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    cpu: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3m6-3v3M9 20v3m6-3v3M20 9h3m-3 5h3M1 9h3M1 14h3"/></svg>',
    hardhat: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z"/><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M4 15v-3a6 6 0 0 1 6-6h0"/><path d="M14 6h0a6 6 0 0 1 6 6v3"/></svg>',
    volume: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>'
  };

  window.BK_ICON = function (name) {
    return ICONS[name] || ICONS.bolt;
  };

  // Inject compact book-print CSS for offline math fallback once
  function ensureFallbackStyles() {
    if (typeof document === 'undefined' || !document.head) return;
    if (document.getElementById('bk-math-fallback-style')) return;
    const style = document.createElement('style');
    style.id = 'bk-math-fallback-style';
    style.textContent = [
      '.math-fallback{font-family:"Times New Roman",Times,serif;font-size:0.98em;line-height:1.25;display:inline;vertical-align:baseline;}',
      '.math-fallback-block{display:block;margin:2px 0;line-height:1.35;}',
      '.math-fallback .bk-frac{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 0.14em;line-height:1.05;font-size:0.86em;}',
      '.math-fallback .bk-num{display:block;padding:0 0.18em 1px;border-bottom:1px solid currentColor;text-align:center;}',
      '.math-fallback .bk-den{display:block;padding:1px 0.18em 0;text-align:center;}',
      '.math-fallback .bk-sqrt{display:inline-flex;align-items:center;vertical-align:middle;line-height:1.1;margin:0 0.12em;}',
      '.math-fallback .bk-root-idx{font-size:0.65em;line-height:1;align-self:flex-start;margin-right:-0.12em;position:relative;top:-0.1em;}',
      '.math-fallback .bk-rad{display:inline-flex;align-items:center;font-size:1.15em;line-height:1;padding-right:0.05em;transform:scaleY(1.12);}',
      '.math-fallback .bk-radicand{display:inline-flex;align-items:center;border-top:0.85pt solid currentColor;padding:0.12em 0.18em 0.04em 0.14em;}',
      '.math-fallback .bk-overline{display:inline-block;border-top:1px solid currentColor;line-height:0.95;padding-top:1px;}',
      '.math-fallback .bk-text,.math-fallback .bk-rm{font-style:normal;}',
      '.math-fallback .bk-bf{font-weight:700;font-style:normal;}',
      '.math-fallback sub,.math-fallback sup{font-size:0.72em;line-height:0;position:relative;vertical-align:baseline;}',
      '.math-fallback sup{top:-0.42em;}',
      '.math-fallback sub{bottom:-0.22em;}'
    ].join('');
    document.head.appendChild(style);
  }

  const SYMBOLS = {
    sigma: 'σ',
    tau: 'τ',
    varphi: 'φ',
    phi: 'ϕ',
    lambda: 'λ',
    gamma: 'γ',
    beta: 'β',
    alpha: 'α',
    delta: 'δ',
    Delta: 'Δ',
    varepsilon: 'ε',
    epsilon: 'ϵ',
    psi: 'ψ',
    mu: 'μ',
    pi: 'π',
    omega: 'ω',
    eta: 'η',
    rho: 'ρ',
    theta: 'θ',
    Sigma: 'Σ',
    sum: 'Σ',
    times: '×',
    cdot: '·',
    pm: '±',
    mp: '∓',
    neq: '≠',
    ne: '≠',
    approx: '≈',
    equiv: '≡',
    le: '≤',
    leq: '≤',
    ge: '≥',
    geq: '≥',
    lt: '&lt;',
    gt: '&gt;',
    Rightarrow: '⇒',
    Leftrightarrow: '⇔',
    to: '→',
    rightarrow: '→',
    leftarrow: '←',
    min: 'min',
    max: 'max',
    sin: 'sin',
    cos: 'cos',
    tan: 'tan',
    cot: 'cot',
    lg: 'lg',
    ln: 'ln',
    in: '∈',
    infty: '∞',
    circ: '°',
    degree: '°',
    quad: '&ensp;',
    qquad: '&emsp;',
    dots: '…',
    ldots: '…',
    cdots: '⋯',
    square: '□',
    parallel: '∥',
    leftrightarrow: '⇄',
    rightleftharpoons: '⇄',
    perp: '⊥',
    angle: '∠',
    sim: '∼'
  };

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function skipSpaces(str, i, end) {
    while (i < end && (str[i] === ' ' || str[i] === '\t' || str[i] === '\n' || str[i] === '\r')) {
      i++;
    }
    return i;
  }

  // Read balanced {...} group starting at str[i] === '{'
  function readBraceGroup(str, i, end) {
    if (i >= end || str[i] !== '{') return null;
    let depth = 0;
    const start = i + 1;
    let pos = i;
    while (pos < end) {
      const ch = str[pos];
      if (ch === '\\' && pos + 1 < end) {
        pos += 2;
        continue;
      }
      if (ch === '{') {
        depth++;
      } else if (ch === '}') {
        depth--;
        if (depth === 0) {
          return { content: str.slice(start, pos), next: pos + 1 };
        }
      }
      pos++;
    }
    // Unclosed brace fallback
    return { content: str.slice(start, end), next: end };
  }

  // Read balanced [...] optional group starting at str[i] === '['
  function readBracketGroup(str, i, end) {
    if (i >= end || str[i] !== '[') return null;
    let depth = 0;
    const start = i + 1;
    let pos = i;
    while (pos < end) {
      const ch = str[pos];
      if (ch === '\\' && pos + 1 < end) {
        pos += 2;
        continue;
      }
      if (ch === '[') depth++;
      else if (ch === ']') {
        depth--;
        if (depth === 0) {
          return { content: str.slice(start, pos), next: pos + 1 };
        }
      }
      pos++;
    }
    return null;
  }

  // Read a single TeX argument: either {...}, a \command (e.g. \varphi), or 1 character
  function readArg(str, i, end) {
    i = skipSpaces(str, i, end);
    if (i >= end) return { content: '', next: i };
    if (str[i] === '{') {
      return readBraceGroup(str, i, end);
    }
    if (str[i] === '\\') {
      let j = i + 1;
      if (j < end && /[a-zA-Z]/.test(str[j])) {
        while (j < end && /[a-zA-Z]/.test(str[j])) j++;
        return { content: str.slice(i, j), next: j };
      }
      if (j < end) {
        return { content: str.slice(i, j + 1), next: j + 1 };
      }
      return { content: '', next: end };
    }
    return { content: str[i], next: i + 1 };
  }

  function parseTex(str) {
    const end = str.length;
    let i = 0;
    let out = '';

    while (i < end) {
      const ch = str[i];

      if (ch === '\\') {
        if (i + 1 >= end) {
          i++;
          break;
        }
        const next = str[i + 1];

        // Line break \\
        if (next === '\\') {
          out += '<br>';
          i += 2;
          continue;
        }

        // Spacing & escaped punctuation commands
        if (next === ';') { out += '&nbsp;'; i += 2; continue; }
        if (next === ',') { out += '&#8201;'; i += 2; continue; }
        if (next === ' ') { out += '&nbsp;'; i += 2; continue; }
        if (next === '!') { i += 2; continue; }
        if (next === '%') { out += '%'; i += 2; continue; }
        if (next === '{') { out += '{'; i += 2; continue; }
        if (next === '}') { out += '}'; i += 2; continue; }
        if (next === '_') { out += '_'; i += 2; continue; }
        if (next === '&') { out += '&amp;'; i += 2; continue; }
        if (next === '$') { out += '$'; i += 2; continue; }
        if (next === '#') { out += '#'; i += 2; continue; }
        if (next === '|') { out += '‖'; i += 2; continue; }

        // Read alphabetic command
        if (/[a-zA-Z]/.test(next)) {
          let j = i + 1;
          while (j < end && /[a-zA-Z]/.test(str[j])) j++;
          const cmd = str.slice(i + 1, j);
          i = j;

          if (cmd === 'xrightarrow') {
            const opt = readBracketGroup(str, skipSpaces(str, i, end), end);
            const lbl = readArg(str, opt ? opt.next : i, end);
            i = lbl.next;
            out += '<span class="bk-text" style="font-size:0.85em;">→(' + parseTex(lbl.content) + ')</span>';
            continue;
          }

          if (cmd === 'frac' || cmd === 'dfrac' || cmd === 'tfrac') {
            const num = readArg(str, i, end);
            const den = readArg(str, num.next, end);
            i = den.next;
            out += '<span class="bk-frac"><span class="bk-num">' + parseTex(num.content) + '</span><span class="bk-den">' + parseTex(den.content) + '</span></span>';
            continue;
          }

          if (cmd === 'sqrt') {
            let p = skipSpaces(str, i, end);
            let idxHtml = '';
            if (p < end && str[p] === '[') {
              const opt = readBracketGroup(str, p, end);
              if (opt) {
                idxHtml = '<sup class="bk-root-idx">' + parseTex(opt.content) + '</sup>';
                p = opt.next;
              }
            }
            const rad = readArg(str, p, end);
            i = rad.next;
            out += '<span class="bk-sqrt">' + idxHtml + '<span class="bk-rad">√</span><span class="bk-radicand">' + parseTex(rad.content) + '</span></span>';
            continue;
          }

          if (cmd === 'bar' || cmd === 'overline') {
            const arg = readArg(str, i, end);
            i = arg.next;
            out += '<span class="bk-overline">' + parseTex(arg.content) + '</span>';
            continue;
          }

          if (cmd === 'text' || cmd === 'textrm' || cmd === 'mbox') {
            const arg = readArg(str, i, end);
            i = arg.next;
            out += '<span class="bk-text">' + escapeHtml(arg.content) + '</span>';
            continue;
          }

          if (cmd === 'mathrm') {
            const arg = readArg(str, i, end);
            i = arg.next;
            out += '<span class="bk-rm">' + parseTex(arg.content) + '</span>';
            continue;
          }

          if (cmd === 'mathbf' || cmd === 'textbf' || cmd === 'boldsymbol') {
            const arg = readArg(str, i, end);
            i = arg.next;
            out += '<strong class="bk-bf">' + parseTex(arg.content) + '</strong>';
            continue;
          }

          if (cmd === 'left' || cmd === 'right' || cmd === 'big' || cmd === 'Big' || cmd === 'bigg' || cmd === 'Bigg') {
            const p = skipSpaces(str, i, end);
            if (p < end) {
              if (str[p] === '.') {
                i = p + 1;
              } else if (str[p] === '\\' && p + 1 < end) {
                const d = str[p + 1];
                if (d === '{' || d === '}') { out += d; i = p + 2; }
                else if (d === '|') { out += '‖'; i = p + 2; }
                else { i = p; }
              } else if ('()[]|/'.indexOf(str[p]) !== -1) {
                out += escapeHtml(str[p]);
                i = p + 1;
              } else {
                i = p;
              }
            }
            continue;
          }

          if (Object.prototype.hasOwnProperty.call(SYMBOLS, cmd)) {
            out += SYMBOLS[cmd];
            // Consume a single trailing space after symbol if followed by a letter/digit? No, preserve natural spacing.
            continue;
          }

          // Unknown command: degrade gracefully
          out += escapeHtml(cmd);
          continue;
        }

        // Other single-char after backslash
        out += escapeHtml(next);
        i += 2;
        continue;
      }

      if (ch === '{') {
        const grp = readBraceGroup(str, i, end);
        out += parseTex(grp.content);
        i = grp.next;
        continue;
      }

      if (ch === '}') {
        i++;
        continue;
      }

      if (ch === '_' || ch === '^') {
        const tag = ch === '_' ? 'sub' : 'sup';
        const arg = readArg(str, i + 1, end);
        i = arg.next;
        out += '<' + tag + '>' + parseTex(arg.content) + '</' + tag + '>';
        continue;
      }

      if (ch === '&') {
        out += '&ensp;';
        i++;
        continue;
      }

      if (ch === '~') {
        out += '&nbsp;';
        i++;
        continue;
      }

      out += escapeHtml(ch);
      i++;
    }

    return out;
  }

  // Graceful textbook-grade offline math renderer (balanced-brace parser)
  function fallbackTexToHtml(tex, displayMode) {
    ensureFallbackStyles();
    const html = parseTex(String(tex || ''));
    const cls = displayMode ? 'math-fallback math-fallback-block' : 'math-fallback';
    return '<span class="' + cls + '">' + html + '</span>';
  }

  window.renderTex = function (tex, displayMode = true) {
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        return window.katex.renderToString(tex, {
          displayMode,
          throwOnError: false,
          strict: false
        });
      } catch (_) {
        return fallbackTexToHtml(tex, displayMode);
      }
    }
    return fallbackTexToHtml(tex, displayMode);
  };
})();
