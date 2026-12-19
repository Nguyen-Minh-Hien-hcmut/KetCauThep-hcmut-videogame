/* ==========================================================================
   BK-STEEL SPRINT — PRINT STUDIO 16 TỜ A4 (32 MẶT DUPLEX)
   TCVN 5575:2012 · CI2133 HCMUT
   Exports: window.renderPrintStudio16, window.auditPrintStudio16, window.openPaperRef
   ========================================================================== */

(function () {
  const DEFAULT_BUNDLES = {
    sprint1: [1, 2, 3, 4, 5, 7, 9, 10, 11, 14],
    sprint2: [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 14, 15, 16],
    sprint3: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]
  };

  const KIND_META = {
    CT: { tag: '[CT]', cls: 's16-block--ct' },
    KT: { tag: '[KT]', cls: 's16-block--kt' },
    VD: { tag: '[VD]', cls: 's16-block--vd' },
    WARN: { tag: '[!]', cls: 's16-block--warn' },
    TABLE: { tag: '[TRA]', cls: 's16-block--table' },
    SVG: { tag: '[HÌNH]', cls: 's16-block--svg' },
    DOTGRID: { tag: '[GHI CHÚ]', cls: 's16-block--text' },
    TEXT: { tag: '[QT]', cls: 's16-block--text' }
  };

  const studioState = {
    scope: 'all',
    singleSheet: 0,
    bwMode: false,
    zoom: 85,
    mountEl: null,
    lastAudit: null
  };

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function isKatexReady() {
    return !!(window.katex && typeof window.katex.renderToString === 'function');
  }

  // Offline CSS-fraction fallback if window.renderTex is unavailable or offline
  function offlineTexToHtml(tex) {
    let s = String(tex || '');
    s = s.replace(/\\\\/g, '<br>');
    s = s.replace(/\\text\{([^}]*)\}/g, '<span>$1</span>');
    s = s.replace(/\\overline\{([^}]+)\}/g, '<span class="bk-overline">$1</span>');
    s = s.replace(/\\bar\{\\lambda\}/g, '<span class="bk-overline">&lambda;</span>');
    s = s.replace(/\\bar\{([^}]+)\}/g, '<span class="bk-overline">$1</span>');

    // Nested-safe simple \frac{a}{b}
    for (let i = 0; i < 3; i++) {
      s = s.replace(
        /\\frac\{([^{}]+)\}\{([^{}]+)\}/g,
        '<span class="bk-frac"><span class="bk-frac-num">$1</span><span class="bk-frac-den">$2</span></span>'
      );
    }
    s = s.replace(
      /\\sqrt\{([^{}]+)\}/g,
      '<span class="bk-sqrt"><span class="bk-sqrt-rad">&radic;</span><span class="bk-sqrt-body">$1</span></span>'
    );

    const symMap = {
      '\\sigma': 'σ', '\\tau': 'τ', '\\varphi': 'φ', '\\phi': 'φ', '\\lambda': 'λ',
      '\\gamma': 'γ', '\\beta': 'β', '\\alpha': 'α', '\\delta': 'δ', '\\Delta': 'Δ',
      '\\psi': 'ψ', '\\eta': 'η', '\\mu': 'μ', '\\pi': 'π', '\\sum': 'Σ',
      '\\times': '×', '\\cdot': '·', '\\le': '≤', '\\ge': '≥', '\\ne': '≠',
      '\\approx': '≈', '\\pm': '±', '\\Rightarrow': '⇒', '\\to': '→', '\\leftrightarrow': '⇄',
      '\\min': 'min', '\\max': 'max', '\\in': '∈', '\\quad': '&nbsp;&nbsp;',
      '\\;': ' ', '\\,': ' ', '\\left': '', '\\right': '',
      '\\square': '□', '\\parallel': '∥', '\\lt': '&lt;', '\\gt': '&gt;', '\\theta': 'θ'
    };
    s = s.replace(/\\xrightarrow\{([^{}]+)\}/g, '<span style="font-size:0.8em;">→($1)</span>');
    Object.keys(symMap).forEach((k) => {
      s = s.split(k).join(symMap[k]);
    });

    s = s.replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>');
    s = s.replace(/_([a-zA-Z0-9])/g, '<sub>$1</sub>');
    s = s.replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>');
    s = s.replace(/\^([a-zA-Z0-9])/g, '<sup>$1</sup>');
    return `<span class="bk-math-offline">${s}</span>`;
  }

  function renderTexSafe(tex, displayMode) {
    if (typeof window.renderTex === 'function') {
      return window.renderTex(tex, !!displayMode);
    }
    const html = offlineTexToHtml(tex);
    return displayMode ? `<div style="text-align:center; margin:1mm 0;">${html}</div>` : html;
  }

  function formatSubscriptsSafe(text) {
    // Convert plain engineering tokens like φ_b, A_bn, t_min, l_oy, i_y into <sub> (skipping tags/code)
    return text.replace(
      /([A-Za-zα-ωΑ-ΩφλγστβμψΔ])_([a-zA-Z0-9,]{1,4})\b/g,
      '$1<sub>$2</sub>'
    );
  }

  /**
   * Render $...$ (inline) and $$...$$ (display) without breaking HTML tags.
   */
  function renderFormulaInline(str) {
    if (str == null) return '';
    const raw = String(str);

    const parts = raw.split(/(<\/?[a-zA-Z][^>]*>)/g);
    let inCode = false;
    return parts
      .map((part) => {
        if (!part) return part;
        if (/^<\/?[a-zA-Z][^>]*>$/.test(part)) {
          if (/^<code\b/i.test(part)) inCode = true;
          else if (/^<\/code>/i.test(part)) inCode = false;
          return part;
        }
        const decodeMathEntities = (t) => t.replace(/&lt;/g, '\\lt ').replace(/&gt;/g, '\\gt ');
        let out = part;
        if (out.indexOf('$') !== -1) {
          out = out.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => renderTexSafe(decodeMathEntities(tex.trim()), true));
          out = out.replace(/\$([^$\n]+?)\$/g, (_, tex) => renderTexSafe(decodeMathEntities(tex.trim()), false));
        }
        if (out.indexOf('`') !== -1) {
          out = out.replace(/`([^`\n]+)`/g, '<code>$1</code>');
        }
        if (!inCode && out.indexOf('_') !== -1) {
          // Format underscores only outside newly generated HTML tags/spans
          out = out
            .split(/(<\/?[a-zA-Z][^>]*>)/g)
            .map((seg, idx, arr) => {
              if (!seg || /^<\/?[a-zA-Z][^>]*>$/.test(seg)) return seg;
              // Skip inside math-fallback or katex or code
              const prev = arr[idx - 1] || '';
              if (/class="(?:math-fallback|katex|bk-)/.test(prev) || /^<code\b/i.test(prev)) return seg;
              return formatSubscriptsSafe(seg);
            })
            .join('');
        }
        return out;
      })
      .join('');
  }

  function getSheetsData() {
    return window.BK_DATA?.cheatSheet?.printStudio16?.sheets || [];
  }

  function getBundles() {
    const dataBundles = window.BK_DATA?.cheatSheet?.printStudio16?.bundles || {};
    return {
      sprint1: Array.isArray(dataBundles.sprint1) ? dataBundles.sprint1 : DEFAULT_BUNDLES.sprint1,
      sprint2: Array.isArray(dataBundles.sprint2) ? dataBundles.sprint2 : DEFAULT_BUNDLES.sprint2,
      sprint3: Array.isArray(dataBundles.sprint3) ? dataBundles.sprint3 : DEFAULT_BUNDLES.sprint3
    };
  }

  function filterSheets(allSheets) {
    if (!allSheets.length) return [];

    if (studioState.singleSheet > 0) {
      return allSheets.filter((s) => Number(s.sheetNo) === Number(studioState.singleSheet));
    }

    const scope = studioState.scope;
    const bundles = getBundles();

    if (scope === 'batch1') return allSheets.filter((s) => s.sheetNo >= 1 && s.sheetNo <= 4);
    if (scope === 'batch2') return allSheets.filter((s) => s.sheetNo >= 5 && s.sheetNo <= 8);
    if (scope === 'batch3') return allSheets.filter((s) => s.sheetNo >= 9 && s.sheetNo <= 12);
    if (scope === 'batch4') return allSheets.filter((s) => s.sheetNo >= 13 && s.sheetNo <= 16);
    if (scope === 'sprint1') return allSheets.filter((s) => bundles.sprint1.includes(Number(s.sheetNo)));
    if (scope === 'sprint2') return allSheets.filter((s) => bundles.sprint2.includes(Number(s.sheetNo)));
    if (scope === 'sprint3') return allSheets.filter((s) => bundles.sprint3.includes(Number(s.sheetNo)));
    return allSheets;
  }

  // Inline SVG pattern inside outer-edge tab so B&W laser still differentiates tiers
  // even when browser "Background graphics" print checkbox is OFF.
  function renderTabPatternSvg(tier, uid) {
    const t = Number(tier) || 1;
    const pid = `p16-${String(uid || 'x').replace(/[^a-zA-Z0-9_-]/g, '')}-t${t}`;
    if (t === 1) {
      return '<svg class="s16-tab-svg-bg" viewBox="0 0 24 144" preserveAspectRatio="none" aria-hidden="true"><rect width="24" height="144" fill="#111827"/></svg>';
    }
    if (t === 2) {
      return `<svg class="s16-tab-svg-bg" viewBox="0 0 24 144" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="${pid}" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 0L8 8M8 0L0 8" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="1"/></pattern></defs><rect width="24" height="144" fill="#1D4ED8"/><rect width="24" height="144" fill="url(#${pid})"/></svg>`;
    }
    if (t === 3) {
      return `<svg class="s16-tab-svg-bg" viewBox="0 0 24 144" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="${pid}" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M-1 1l2-2M0 6l6-6M5 7l2-2" stroke="#FFFFFF" stroke-opacity="0.2" stroke-width="0.9"/></pattern></defs><rect width="24" height="144" fill="#047857"/><rect width="24" height="144" fill="url(#${pid})"/></svg>`;
    }
    if (t === 4) {
      return `<svg class="s16-tab-svg-bg" viewBox="0 0 24 144" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="${pid}" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.05" fill="#FFFFFF" fill-opacity="0.24"/></pattern></defs><rect width="24" height="144" fill="#C2410C"/><rect width="24" height="144" fill="url(#${pid})"/></svg>`;
    }
    if (t === 5) {
      return `<svg class="s16-tab-svg-bg" viewBox="0 0 24 144" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="${pid}" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M-1 1l2-2M0 9l9-9M8 10l2-2" stroke="#FFFFFF" stroke-opacity="0.2" stroke-width="1.1"/></pattern></defs><rect width="24" height="144" fill="#BE123C"/><rect width="24" height="144" fill="url(#${pid})"/></svg>`;
    }
    return `<svg class="s16-tab-svg-bg" viewBox="0 0 24 144" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="${pid}" width="6" height="6" patternUnits="userSpaceOnUse"><line x1="0" y1="3" x2="6" y2="3" stroke="#FFFFFF" stroke-opacity="0.2" stroke-width="0.9"/></pattern></defs><rect width="24" height="144" fill="#6D28D9"/><rect width="24" height="144" fill="url(#${pid})"/></svg>`;
  }

  function renderCasioBox(casioList) {
    if (!Array.isArray(casioList) || !casioList.length) return '';
    return `
      <div class="s16-casio">
        ${casioList
          .map((item) => {
            const label = item.label ? `<span><strong>${renderFormulaInline(item.label)}:</strong></span>` : '';
            const keysRaw = Array.isArray(item.keys)
              ? item.keys
              : String(item.keys || '')
                  .split(/\s*(?:→|->)\s*/)
                  .filter(Boolean);
            const keysHtml = keysRaw
              .map((k) => `<span class="s16-casio-key">${renderFormulaInline(k)}</span>`)
              .join('<span>&rarr;</span>');
            return `<div class="s16-casio-row"><span class="s16-casio-badge">fx-580VN X</span>${label}${keysHtml}</div>`;
          })
          .join('')}
      </div>
    `;
  }

  function renderTableHtml(block) {
    const headers = Array.isArray(block.headers) ? block.headers : [];
    const rows = Array.isArray(block.rows) ? block.rows : [];
    if (!headers.length && !rows.length) return '';

    const denseCls = block.dense ? ' s16-dense' : '';
    const thead = headers.length
      ? `<thead><tr>${headers.map((h) => `<th>${renderFormulaInline(h)}</th>`).join('')}</tr></thead>`
      : '';
    const tbody = rows
      .map((row) => {
        if (!Array.isArray(row)) return '';
        const cells = row
          .map((cell) => {
            if (cell && typeof cell === 'object') {
              const cls = cell.errata ? ' class="errata-fix"' : cell.cls ? ` class="${escapeHtml(cell.cls)}"` : '';
              const cs = cell.colspan ? ` colspan="${Number(cell.colspan)}"` : '';
              const rs = cell.rowspan ? ` rowspan="${Number(cell.rowspan)}"` : '';
              return `<td${cls}${cs}${rs}>${renderFormulaInline(cell.text || cell.html || '')}</td>`;
            }
            return `<td>${renderFormulaInline(cell)}</td>`;
          })
          .join('');
        return `<tr>${cells}</tr>`;
      })
      .join('');

    return `<table class="s16-table${denseCls}">${thead}<tbody>${tbody}</tbody></table>`;
  }

  function renderSvgContent(block) {
    const svgs = window.BK_CAD_SVGS || {};
    const svgMarkup = block.svgId && svgs[block.svgId] ? svgs[block.svgId] : '';
    const fallback = block.svgId
      ? `<div style="padding:6mm 2mm; border:0.6pt dashed #666; font-size:7.5pt; color:#444; width:100%; text-align:center;">[Hình CAD: ${escapeHtml(block.svgId)}]</div>`
      : '';
    return `
      <div class="s16-svg-box">
        ${svgMarkup || fallback}
        ${block.caption ? `<div class="s16-svg-caption">${renderFormulaInline(block.caption)}</div>` : ''}
      </div>
    `;
  }

  function splitTopLevel(str, regex) {
    // Split tex string by separator only at brace depth 0
    const res = [];
    let depth = 0;
    let last = 0;
    let i = 0;
    while (i < str.length) {
      const ch = str[i];
      if (ch === '\\' && i + 1 < str.length && (str[i + 1] === '{' || str[i + 1] === '}')) {
        i += 2;
        continue;
      }
      if (ch === '{') depth++;
      else if (ch === '}') depth = Math.max(0, depth - 1);
      else if (depth === 0) {
        regex.lastIndex = i;
        const m = regex.exec(str);
        if (m && m.index === i) {
          res.push(str.slice(last, i).trim());
          i += m[0].length;
          last = i;
          continue;
        }
      }
      i++;
    }
    res.push(str.slice(last).trim());
    return res.filter(Boolean);
  }

  function renderFormulaSegment(seg) {
    // Extract leading \text{Label: } as a crisp colored micro-pill
    const m = seg.match(/^\\text\{([^{}]+?):\s*\}\s*([\s\S]*)$/);
    if (m) {
      const label = m[1].trim();
      const rest = m[2].trim();
      return `<span class="s16-f-seg"><span class="s16-f-pill">${escapeHtml(label)}</span><span class="s16-f-math">${renderTexSafe(rest, false)}</span></span>`;
    }
    return `<span class="s16-f-seg"><span class="s16-f-math">${renderTexSafe(seg, false)}</span></span>`;
  }

  function renderStructuredFormulaBox(tex) {
    const raw = String(tex || '').trim();
    if (!raw) return '';
    const lines = raw.split(/\s*\\\\\s*/).filter(Boolean);
    const rowsHtml = lines
      .map((line) => {
        const segs = splitTopLevel(line, /\\quad\s*;\s*\\quad|\\qquad|;\s*\\quad|;\s*\\;/g);
        const inner = segs.map(renderFormulaSegment).join('<span class="s16-f-sep" aria-hidden="true">│</span>');
        return `<div class="s16-formula-row">${inner}</div>`;
      })
      .join('');
    return `<div class="s16-formula-box">${rowsHtml}</div>`;
  }

  function renderStructuredBlockHtml(html, kind) {
    const raw = String(html || '').trim();
    if (!raw) return '';
    // Keep custom layout HTML (tables/grids) intact
    if (/<(?:table|div|ul|ol)\b/i.test(raw)) {
      return `<div class="s16-block-html">${renderFormulaInline(raw)}</div>`;
    }
    const chunks = raw.split(/<br\s*\/?>/i).map((c) => c.trim()).filter(Boolean);
    if (chunks.length <= 1) {
      return `<div class="s16-block-html">${renderFormulaInline(raw)}</div>`;
    }
    const rows = chunks
      .map((chunk) => {
        let formatted = chunk;
        let badge = '';
        // Match leading <b>(1) Title:</b> or (1) Title:
        const mNum = formatted.match(/^<b>\s*\(([0-9a-zA-Z]+)\)\s*([^<]*?)<\/b>\s*([\s\S]*)$/);
        if (mNum) {
          badge = `<span class="s16-num-pill">${escapeHtml(mNum[1])}</span>`;
          formatted = `<strong class="s16-item-lead">${mNum[2].trim()}</strong> ${mNum[3].trim()}`;
        } else {
          const mDot = formatted.match(/^[•\-–]\s*([\s\S]*)$/);
          if (mDot) {
            badge = '<span class="s16-dot-arrow">▸</span>';
            formatted = mDot[1].trim();
          }
        }
        return `<div class="s16-item-row ${kind === 'VD' ? 's16-vd-row' : ''}">${badge}<div class="s16-item-body">${renderFormulaInline(formatted)}</div></div>`;
      })
      .join('');
    return `<div class="s16-block-html s16-item-list">${rows}</div>`;
  }

  function renderBlock(block, extraCls) {
    const kind = (block.kind || 'TEXT').toUpperCase();
    const meta = KIND_META[kind] || KIND_META.TEXT;
    const anchorAttr = block.anchor ? ` data-anchor="${escapeHtml(block.anchor)}"` : '';
    const cls = `s16-block ${meta.cls}${extraCls ? ' ' + extraCls : ''}`;

    const headHtml = block.title
      ? `<div class="s16-block-head"><span class="s16-kind-tag">${meta.tag}</span><h4 class="s16-block-title">${renderFormulaInline(block.title)}</h4></div>`
      : '';

    let bodyParts = [];

    if (kind === 'DOTGRID') {
      bodyParts.push(
        `<div class="s16-dotgrid">${block.html ? renderFormulaInline(block.html) : ''}</div>`
      );
    } else {
      if (block.tex) {
        bodyParts.push(renderStructuredFormulaBox(block.tex));
      }
      if (block.html) {
        bodyParts.push(renderStructuredBlockHtml(block.html, kind));
      }
      if (Array.isArray(block.items) && block.items.length) {
        bodyParts.push(
          `<ul class="s16-list">${block.items
            .map((it) => `<li>${renderFormulaInline(it)}</li>`)
            .join('')}</ul>`
        );
      }
      if (block.headers || block.rows) {
        bodyParts.push(renderTableHtml(block));
      }
      if (block.svgId) {
        bodyParts.push(renderSvgContent(block));
      }
      if (block.casio) {
        bodyParts.push(renderCasioBox(block.casio));
      }
      if (block.note) {
        bodyParts.push(`<div class="s16-note">${renderFormulaInline(block.note)}</div>`);
      }
    }

    return `<section class="${cls}"${anchorAttr}>${headHtml}${bodyParts.join('')}</section>`;
  }

  function renderBlocksForSheet(sheet) {
    const blocks = Array.isArray(sheet.blocks) ? sheet.blocks : [];
    const layout = sheet.layout || '1col';
    const layoutCls =
      layout === '2col-asym'
        ? 's16-layout-2col-asym'
        : layout === '2col'
        ? 's16-layout-2col'
        : 's16-layout-1col';

    const hasExplicitCols =
      layout !== '1col' && blocks.some((b) => b.col === 'left' || b.col === 'right');

    if (!hasExplicitCols) {
      return `
        <div class="s16-blocks-grid ${layoutCls}">
          ${blocks
            .map((b) => renderBlock(b, b.col === 'full' ? 's16-span-full' : ''))
            .join('')}
        </div>
      `;
    }

    // Group contiguous left/right blocks into two clean vertical stacks while keeping 'full' blocks spanning 1 / -1
    const segments = [];
    let leftBuf = [];
    let rightBuf = [];

    const flushPair = () => {
      if (!leftBuf.length && !rightBuf.length) return;
      segments.push(
        `<div class="s16-col-stack">${leftBuf.map((b) => renderBlock(b)).join('')}</div>` +
          `<div class="s16-col-stack">${rightBuf.map((b) => renderBlock(b)).join('')}</div>`
      );
      leftBuf = [];
      rightBuf = [];
    };

    blocks.forEach((b, idx) => {
      if (b.col === 'full') {
        flushPair();
        segments.push(renderBlock(b, 's16-span-full'));
      } else if (b.col === 'right') {
        rightBuf.push(b);
      } else if (b.col === 'left') {
        leftBuf.push(b);
      } else {
        // Unassigned block in explicit-col sheet: alternate to balance
        if (leftBuf.length <= rightBuf.length || idx === 0) leftBuf.push(b);
        else rightBuf.push(b);
      }
    });
    flushPair();

    return `<div class="s16-blocks-grid ${layoutCls}">${segments.join('')}</div>`;
  }

  function renderSingleSheet(sheet, idx, totalCount) {
    const side = (sheet.side || (idx % 2 === 0 ? 'A' : 'B')).toUpperCase();
    const isOdd = side === 'A';
    const sideCls = isOdd ? 'sheet-odd' : 'sheet-even';
    const wideCls = sheet.wide ? ' sheet-wide' : '';
    const sheetId = sheet.id || `T${String(sheet.sheetNo || 1).padStart(2, '0')}-${side}`;
    const pageNum = Number(sheet.pageNo) || idx + 1;
    const pageStr = `${String(pageNum).padStart(2, '0')}/${String(totalCount || 32).padStart(2, '0')}`;
    const tier = Number(sheet.tabTier) || 1;
    const tabLabel = sheet.tabLabel || 'TỔNG';

    const bannerHtml = sheet.banner
      ? `<div class="s16-banner" data-anchor="RULE">${renderFormulaInline(sheet.banner)}</div>`
      : '';

    const isFirstPage = pageNum === 1 || sheetId === 'T01-A';
    const isLastPage = pageNum === (totalCount || 32) || sheetId === 'T16-B';
    const copyrightInner =
      '<div class="s16-copyright-head">' +
      '<span class="s16-copyright-author">© Bộ tài liệu được biên soạn và tổng hợp bởi Nguyễn Minh Hiển – Gemini</span>' +
      '<span class="s16-copyright-print-tip">Khuyến nghị: Ưu tiên in màu (A4 · 2 mặt)</span>' +
      '</div>' +
      '<div class="s16-copyright-warn">⚠ Lưu ý: Bộ tài liệu và lộ trình ôn tập do sinh viên tự tổng hợp với sự hỗ trợ của AI nên không tránh khỏi sai sót; vui lòng đối chiếu lại với giảng viên, tiêu chuẩn gốc TCVN 5575:2012 hoặc người có chuyên môn trước khi sử dụng.</div>';
    const topCopyrightHtml = isFirstPage
      ? `<div class="s16-copyright-strip s16-copyright-top" role="note">${copyrightInner}</div>`
      : '';
    const bottomCopyrightHtml = isLastPage
      ? `<div class="s16-copyright-strip s16-copyright-bottom" role="note">${copyrightInner}</div>`
      : '';

    return `
      <article class="a4-sheet ${sideCls}${wideCls}" data-tier="${tier}" data-sheet-id="${escapeHtml(sheetId)}" data-sheet-no="${Number(sheet.sheetNo) || 1}" data-side="${side}">
        <div class="s16-edge-tab" data-tier="${tier}" title="Mục ${escapeHtml(tabLabel)}">
          ${renderTabPatternSvg(tier, sheetId)}
          <span class="s16-tab-label">${escapeHtml(tabLabel)}</span>
        </div>

        ${topCopyrightHtml}

        <header class="s16-header">
          <div class="s16-header-top">
            <span class="s16-header-running"><span class="s16-std-tag">TCVN 5575:2012</span> CI2133 · Kết cấu thép HCMUT · ${escapeHtml(tabLabel)}</span>
            <span class="s16-sheet-code">${escapeHtml(sheetId)}</span>
          </div>
          <div class="s16-header-main">
            <h2 class="s16-sheet-title">${renderFormulaInline(sheet.title || '')}</h2>
            ${sheet.subtitle ? `<div class="s16-sheet-subtitle">${renderFormulaInline(sheet.subtitle)}</div>` : ''}
          </div>
        </header>

        <div class="s16-body-frame">
          <div class="s16-content-area">
            ${bannerHtml}
            ${renderBlocksForSheet(sheet)}
          </div>
          <aside class="s16-margin-notes" aria-label="Cột ghi chú tay">
            <span class="s16-margin-notes-label">GHI CHÚ</span>
          </aside>
        </div>

        ${bottomCopyrightHtml}

        <footer class="s16-footer">
          <span class="s16-footer-note">Lò xo xoắn 6–8mm gập 360° · TCVN 5575:2012</span>
          <span class="s16-page-no">${pageStr}</span>
        </footer>
      </article>
    `;
  }

  /**
   * Audit overflow across all rendered .a4-sheet nodes.
   */
  window.auditPrintStudio16 = function () {
    const sheets = Array.from(document.querySelectorAll('#studio16-deck .a4-sheet'));
    const overflows = [];

    sheets.forEach((el) => {
      const contentArea = el.querySelector('.s16-content-area') || el;
      const diffPx = Math.round(contentArea.scrollHeight - contentArea.clientHeight);
      const sheetDiffPx = Math.round(el.scrollHeight - el.clientHeight);
      const maxDiff = Math.max(diffPx, sheetDiffPx);
      if (maxDiff > 2) {
        overflows.push({
          id: el.getAttribute('data-sheet-id') || '?',
          sheetNo: Number(el.getAttribute('data-sheet-no')) || 0,
          side: el.getAttribute('data-side') || '?',
          scrollHeight: contentArea.scrollHeight,
          clientHeight: contentArea.clientHeight,
          diffPx: maxDiff
        });
      }
    });

    const result = {
      total: sheets.length,
      overflowCount: overflows.length,
      overflows,
      katexLoaded: isKatexReady(),
      ok: sheets.length > 0 && overflows.length === 0
    };
    studioState.lastAudit = result;

    // Update UI audit report if present
    const reportEl = document.getElementById('studio16-audit-report');
    const badgeEl = document.getElementById('studio16-audit-badge');
    if (badgeEl) {
      badgeEl.className = `studio16-audit-badge ${result.ok ? 'is-ok' : 'is-fail'}`;
      badgeEl.textContent = result.ok
        ? `✓ ${result.total} mặt chuẩn A4 (0 tràn)`
        : `⚠ Tràn ${result.overflowCount}/${result.total} mặt`;
    }
    if (reportEl) {
      reportEl.style.display = 'block';
      if (result.total === 0) {
        reportEl.innerHTML = 'Chưa có dữ liệu 32 mặt A4 để kiểm tra.';
      } else if (result.ok) {
        reportEl.innerHTML = `<strong>✓ Đạt chuẩn in Duplex A4:</strong> Toàn bộ <strong>${result.total} mặt</strong> nằm gọn trong khung 210×296.5mm (0 tràn). Công thức: <strong>${result.katexLoaded ? 'KaTeX CDN' : 'Offline CSS Fraction'}</strong>.`;
      } else {
        const list = result.overflows
          .map((o) => `<code>${escapeHtml(o.id)}</code> (+${o.diffPx}px)`)
          .join(', ');
        reportEl.innerHTML = `<strong>⚠ Phát hiện ${result.overflowCount}/${result.total} mặt vượt chiều cao 265mm:</strong> ${list}. Hãy thu gọn cỡ bảng/khoảng cách trước khi in.`;
      }
    }

    return result;
  };

  function handlePrint16() {
    document.body.classList.add('print-mode-16');
    requestAnimationFrame(() => {
      const audit = window.auditPrintStudio16();
      const warnings = [];
      if (!audit.katexLoaded) {
        warnings.push('Đang ở chế độ Offline Math (CSS Fraction) — công thức vẫn in sắc nét.');
      }
      if (audit.overflowCount > 0) {
        warnings.push(
          `Có ${audit.overflowCount} mặt bị tràn chiều cao (${audit.overflows.map((o) => o.id).join(', ')}).`
        );
      }
      if (warnings.length && typeof window.showToast === 'function') {
        window.showToast(`🖨 Lưu ý in: ${warnings.join(' ')}`);
      }
      window.print();
    });
  }

  function buildSingleSheetOptions(allSheets) {
    const sheetNums = Array.from(new Set(allSheets.map((s) => Number(s.sheetNo)).filter(Boolean))).sort(
      (a, b) => a - b
    );
    const nums = sheetNums.length ? sheetNums : Array.from({ length: 16 }, (_, i) => i + 1);
    return nums
      .map((n) => {
        const code = `T${String(n).padStart(2, '0')}`;
        const sel = Number(studioState.singleSheet) === n ? ' selected' : '';
        return `<option value="${n}"${sel}>Chỉ in 1 tờ: ${code}-A + ${code}-B</option>`;
      })
      .join('');
  }

  window.renderPrintStudio16 = function (mountEl, opts) {
    const target = mountEl || studioState.mountEl || document.getElementById('studio16-mount');
    if (!target) return;
    studioState.mountEl = target;

    if (opts && typeof opts === 'object') {
      if (opts.scope) studioState.scope = opts.scope;
      if (typeof opts.singleSheet === 'number') studioState.singleSheet = opts.singleSheet;
      if (typeof opts.bwMode === 'boolean') studioState.bwMode = opts.bwMode;
      if (typeof opts.zoom === 'number') studioState.zoom = opts.zoom;
    }

    const allSheets = getSheetsData();
    const visibleSheets = filterSheets(allSheets);
    const totalSheetsInDeck = allSheets.length || 32;
    const katexOk = isKatexReady();

    target.innerHTML = `
      <div class="studio16-toolbar no-print">
        <div class="studio16-toolbar-row">
          <div class="studio16-controls-group">
            <label for="s16-scope-select" style="font-size:13px; font-weight:700;">Phạm vi in (cặp A+B):</label>
            <select id="s16-scope-select" class="studio16-select">
              <option value="all" ${studioState.scope === 'all' && !studioState.singleSheet ? 'selected' : ''}>Trọn bộ 16 tờ (32 mặt)</option>
              <option value="batch1" ${studioState.scope === 'batch1' && !studioState.singleSheet ? 'selected' : ''}>Lô 1 (T01–T04 · 8 mặt)</option>
              <option value="batch2" ${studioState.scope === 'batch2' && !studioState.singleSheet ? 'selected' : ''}>Lô 2 (T05–T08 · 8 mặt)</option>
              <option value="batch3" ${studioState.scope === 'batch3' && !studioState.singleSheet ? 'selected' : ''}>Lô 3 (T09–T12 · 8 mặt)</option>
              <option value="batch4" ${studioState.scope === 'batch4' && !studioState.singleSheet ? 'selected' : ''}>Lô 4 (T13–T16 · 8 mặt)</option>
              <option value="sprint1" ${studioState.scope === 'sprint1' && !studioState.singleSheet ? 'selected' : ''}>Lộ trình 1 Ngày (10 tờ · 20 mặt)</option>
              <option value="sprint2" ${studioState.scope === 'sprint2' && !studioState.singleSheet ? 'selected' : ''}>Lộ trình 2 Ngày (14 tờ · 28 mặt)</option>
              <option value="sprint3" ${studioState.scope === 'sprint3' && !studioState.singleSheet ? 'selected' : ''}>Lộ trình 3 Ngày (16 tờ · 32 mặt)</option>
            </select>

            <select id="s16-single-select" class="studio16-select" aria-label="Chọn 1 tờ riêng lẻ">
              <option value="0" ${!studioState.singleSheet ? 'selected' : ''}>— Hoặc chọn 1 tờ riêng —</option>
              ${buildSingleSheetOptions(allSheets)}
            </select>
          </div>

          <div class="studio16-controls-group">
            <button type="button" class="btn btn-sm ${studioState.bwMode ? 'btn-primary' : ''}" id="s16-btn-bw">
              ${studioState.bwMode ? '🖨 Đang xem: Mô phỏng B&W 100%' : '🎨 Màu Tab / Bấm để thử B&W'}
            </button>

            <div class="studio16-controls-group" style="gap:4px;">
              ${[70, 85, 100]
                .map(
                  (z) =>
                    `<button type="button" class="btn btn-sm ${studioState.zoom === z ? 'btn-primary' : ''}" data-s16-zoom="${z}">${z}%</button>`
                )
                .join('')}
            </div>

            <button type="button" class="btn btn-primary" id="s16-btn-print">
              🖨 In / Xuất PDF A4 (2 mặt)
            </button>
          </div>
        </div>

        <div class="studio16-toolbar-row">
          <div class="studio16-controls-group">
            <span class="studio16-audit-badge ${katexOk ? 'is-ok' : 'is-warn'}">
              ${katexOk ? '✓ KaTeX CDN' : '⚡ Offline Math (CSS Fraction)'}
            </span>
            <span id="studio16-audit-badge" class="studio16-audit-badge">
              Đang hiển thị: ${visibleSheets.length} mặt (${Math.ceil(visibleSheets.length / 2)} tờ)
            </span>
          </div>

          <div class="studio16-controls-group">
            <button type="button" class="btn btn-sm" id="s16-btn-audit">
              🔍 Kiểm tra tràn 32 mặt
            </button>
          </div>
        </div>

        <div id="studio16-audit-report" class="studio16-audit-report" style="display:none;"></div>
      </div>

      <div class="studio16-zoom-wrap studio16-zoom-${studioState.zoom}${studioState.bwMode ? ' studio16-bw' : ''}">
        <div id="studio16-deck">
          ${
            visibleSheets.length
              ? visibleSheets.map((s, i) => renderSingleSheet(s, i, totalSheetsInDeck)).join('')
              : `<div class="card no-print" style="max-width:640px; text-align:center;">
                   <h3 style="margin-top:0;">Đang chờ dữ liệu Bộ 16 Tờ A4 (32 mặt)</h3>
                   <p style="color:var(--text-secondary); margin-bottom:0;">
                     Kiểm tra <code>window.BK_DATA.cheatSheet.printStudio16.sheets</code> trong gói dữ liệu.
                   </p>
                 </div>`
          }
        </div>
      </div>
    `;

    // Bind toolbar events
    target.querySelector('#s16-scope-select')?.addEventListener('change', (e) => {
      studioState.scope = e.target.value;
      studioState.singleSheet = 0;
      window.renderPrintStudio16(target);
    });

    target.querySelector('#s16-single-select')?.addEventListener('change', (e) => {
      studioState.singleSheet = Number(e.target.value) || 0;
      window.renderPrintStudio16(target);
    });

    target.querySelector('#s16-btn-bw')?.addEventListener('click', () => {
      studioState.bwMode = !studioState.bwMode;
      window.renderPrintStudio16(target);
    });

    target.querySelectorAll('[data-s16-zoom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        studioState.zoom = Number(btn.getAttribute('data-s16-zoom')) || 85;
        window.renderPrintStudio16(target);
      });
    });

    target.querySelector('#s16-btn-audit')?.addEventListener('click', () => {
      window.auditPrintStudio16();
    });

    target.querySelector('#s16-btn-print')?.addEventListener('click', handlePrint16);
  };

  /**
   * Jump from any paperRef chip (e.g. "T03-A#CT", "T15-B#D8", "T01-A") to the exact A4 face & block.
   */
  window.openPaperRef = function (ref) {
    if (!ref) return;
    const str = String(ref).trim();
    const parts = str.split('#');
    const sheetId = parts[0].trim().toUpperCase();
    const anchor = parts[1] ? parts[1].trim() : '';

    if (window.BK_EXAM_LOCKED) {
      if (typeof window.showToast === 'function') {
        window.showToast('🔒 Đang trong Phòng thi — không thể mở tài liệu 16 tờ!');
      }
      return;
    }

    // 1. Switch to cheatsheet tab if needed
    if (window.BK_STORE && typeof window.BK_STORE.update === 'function') {
      const cur = window.BK_STORE.get();
      if (cur.activeTab !== 'cheatsheet') {
        window.BK_STORE.update({ activeTab: 'cheatsheet' }, 'tab');
      }
    }

    // 2. Ensure studio16 mode is active
    if (typeof window.setCheatSheetMode === 'function') {
      window.setCheatSheetMode('studio16');
    }

    // 3. Ensure target sheet is in current visible set
    setTimeout(() => {
      let sheetEl = document.querySelector(`#studio16-deck .a4-sheet[data-sheet-id="${CSS.escape(sheetId)}"]`);
      if (!sheetEl) {
        studioState.scope = 'all';
        studioState.singleSheet = 0;
        window.renderPrintStudio16();
        sheetEl = document.querySelector(`#studio16-deck .a4-sheet[data-sheet-id="${CSS.escape(sheetId)}"]`);
      }

      if (!sheetEl) {
        if (typeof window.showToast === 'function') {
          window.showToast(`Không tìm thấy tờ ${sheetId} trong bộ 16 tờ A4.`);
        }
        return;
      }

      let targetEl = sheetEl;
      if (anchor) {
        const anchorEl = sheetEl.querySelector(`[data-anchor="${CSS.escape(anchor)}"]`);
        if (anchorEl) targetEl = anchorEl;
      }

      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      targetEl.classList.remove('s16-highlight-pulse');
      // Trigger reflow so animation restarts cleanly
      void targetEl.offsetWidth;
      targetEl.classList.add('s16-highlight-pulse');
      setTimeout(() => targetEl.classList.remove('s16-highlight-pulse'), 3600);
    }, 60);
  };

  // Expose helper for external callers if needed
  window.BK_PRINT16_FORMAT = renderFormulaInline;
})();
