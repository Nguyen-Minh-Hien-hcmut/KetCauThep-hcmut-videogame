/* ==========================================================================
   BK-STEEL SPRINT — SMART CONTEXTUAL HIGHLIGHT (WELDING ARC + POPOVER)
   Desktop: Text selection OR clicking highlighted tokens
   Mobile: Tap-to-Inspect Chips
   Exam Mode: Strictly LOCKED
   ========================================================================== */

(function () {
  let popoverEl = null;
  let justOpenedFromSelection = false;

  function ensurePopover() {
    if (popoverEl) return popoverEl;
    popoverEl = document.getElementById('hl-popover');
    if (!popoverEl) {
      popoverEl = document.createElement('div');
      popoverEl.id = 'hl-popover';
      popoverEl.className = 'hl-popover no-vibrate';
      document.body.appendChild(popoverEl);
    }
    return popoverEl;
  }

  function findGlossaryById(id) {
    const entries = window.BK_DATA?.glossary?.entries || [];
    return entries.find((e) => e.id === id) || null;
  }

  function findGlossaryByText(rawText) {
    const q = (rawText || '').trim().toLowerCase();
    if (q.length < 2) return null;
    const entries = window.BK_DATA?.glossary?.entries || [];
    // Pass 1: exact match or selection contains full term
    for (const entry of entries) {
      for (const term of entry.terms || []) {
        const t = term.toLowerCase();
        if (q === t || q.includes(t)) {
          return entry;
        }
      }
    }
    // Pass 2: term contains selection only if selection >= 4 chars (avoids false positives on 2-letter words)
    if (q.length >= 4) {
      for (const entry of entries) {
        for (const term of entry.terms || []) {
          if (term.toLowerCase().includes(q)) {
            return entry;
          }
        }
      }
    }
    return null;
  }

  function renderMiniSvg(svgType) {
    if (svgType === 'i-section') {
      return `<svg width="64" height="54" viewBox="0 0 64 54"><rect x="10" y="4" width="44" height="7" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="1.5"/><rect x="28" y="11" width="8" height="32" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="1.5"/><rect x="10" y="43" width="44" height="7" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="1.5"/></svg>`;
    }
    if (svgType === 'double-angle') {
      return `<svg width="64" height="54" viewBox="0 0 64 54"><rect x="29" y="6" width="6" height="42" fill="var(--svg-fill-plate)" stroke="var(--svg-stroke)"/><path d="M29 6H10v6h13v30h6Z" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)"/><path d="M35 6h19v6H41v30h-6Z" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)"/></svg>`;
    }
    if (svgType === 'weld-throat') {
      return `<svg width="64" height="54" viewBox="0 0 64 54"><rect x="8" y="38" width="48" height="10" fill="var(--svg-fill-plate)" stroke="var(--svg-stroke)"/><rect x="24" y="6" width="12" height="32" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)"/><polygon points="36,38 50,38 36,24" fill="var(--eng-weld)"/></svg>`;
    }
    if (svgType === 'bolt-section' || svgType === 'bolt-group') {
      return `<svg width="64" height="54" viewBox="0 0 64 54"><rect x="16" y="8" width="32" height="12" rx="2" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)"/><rect x="24" y="20" width="16" height="28" fill="var(--svg-fill-plate)" stroke="var(--svg-stroke)"/><line x1="24" y1="34" x2="40" y2="34" stroke="var(--eng-danger)" stroke-width="2"/></svg>`;
    }
    return `<svg width="64" height="54" viewBox="0 0 64 54"><rect x="8" y="10" width="48" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent-primary)" stroke-width="1.5"/><text x="32" y="32" fill="var(--accent-primary)" font-size="12" font-weight="800" text-anchor="middle">TCVN</text></svg>`;
  }

  function closePopover() {
    const pop = ensurePopover();
    pop.classList.remove('open');
  }

  function openPopover(entry, anchorX, anchorY) {
    if (window.BK_EXAM_LOCKED) {
      if (window.showToast) window.showToast('🔒 Phòng thi đang khóa tính năng Smart Highlight!');
      return;
    }
    if (!entry) return;

    const pop = ensurePopover();
    const specsHtml = (entry.specs || []).map((s) => `
      <div class="hl-spec-row">
        <span style="color:var(--text-secondary); font-weight:600;">${s.k}</span>
        <span style="font-family:var(--font-mono); font-weight:700; text-align:right;">${s.v}</span>
      </div>
    `).join('');

    pop.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; margin-bottom:8px;">
        <div>
          <span class="badge badge-weld" style="margin-bottom:4px;">${entry.category} · ${entry.badge || ''}</span>
          <h4 style="margin:2px 0 0; font-size:14px;">${entry.title}</h4>
        </div>
        <div style="display:flex; align-items:center; gap:6px;">
          ${renderMiniSvg(entry.svgType)}
          <button class="btn btn-sm btn-icon" id="hl-close-btn" aria-label="Đóng">✕</button>
        </div>
      </div>
      <div>${specsHtml}</div>
      ${entry.unitWarning ? `<div class="hl-warning"><strong>⚠ Bẫy cần tránh:</strong> ${entry.unitWarning}</div>` : ''}
    `;

    pop.classList.add('open');

    // Clamp position safely inside viewport
    const pw = Math.min(370, window.innerWidth - 24);
    const ph = Math.min(pop.offsetHeight || 280, window.innerHeight * 0.72);
    let left = Math.max(12, Math.min(anchorX - pw / 2, window.innerWidth - pw - 12));
    let top = anchorY + 14;
    if (top + ph > window.innerHeight - 16) {
      top = Math.max(12, anchorY - ph - 14);
    }
    pop.style.left = left + 'px';
    pop.style.top = top + 'px';

    pop.querySelector('#hl-close-btn')?.addEventListener('click', closePopover);
    window.BK_STORE?.incrementCounter('inspectCount', 1, 'inspect');
  }

  window.decorateStatementWithTokens = function (statement, tokens) {
    let html = String(statement || '').replace(/\n/g, '<br>');
    if (!tokens || !tokens.length) return html;
    // Sort longer tokens first to avoid partial overlap
    const sorted = [...tokens].sort((a, b) => b.text.length - a.text.length);
    sorted.forEach((tk) => {
      const escaped = tk.text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'g');
      html = html.replace(
        regex,
        `<span class="hl-token" data-glossary="${tk.glossaryId}" title="Bấm để soi thông số & bẫy">${tk.text}</span>`
      );
    });
    return html;
  };

  window.initSmartHighlight = function () {
    // 1. Clicking any .hl-token or .tap-chip
    document.addEventListener('click', (e) => {
      if (justOpenedFromSelection) {
        justOpenedFromSelection = false;
        return;
      }
      const tok = e.target.closest('.hl-token, .tap-chip');
      if (tok) {
        if (window.BK_EXAM_LOCKED) return;
        tok.classList.add('arc-active');
        setTimeout(() => tok.classList.remove('arc-active'), 480);
        const gid = tok.getAttribute('data-glossary');
        const entry = findGlossaryById(gid) || findGlossaryByText(tok.textContent);
        const rect = tok.getBoundingClientRect();
        openPopover(entry, rect.left + rect.width / 2, rect.bottom);
        return;
      }

      if (popoverEl && popoverEl.classList.contains('open') && !e.target.closest('#hl-popover')) {
        closePopover();
      }
    });

    // 2. Desktop text selection inside .smart-hl-zone
    document.addEventListener('mouseup', (e) => {
      if (window.BK_EXAM_LOCKED) return;
      if (!e.target.closest('.smart-hl-zone')) return;
      const sel = window.getSelection();
      // Typeset formulas (.bk-math) are read back as their raw notation (e.g. "l_ox")
      const text = sel ? (window.BK_MATH ? window.BK_MATH.selectionText(sel) : sel.toString()).trim() : '';
      if (text.length < 2 || text.length > 60) return;
      const entry = findGlossaryByText(text);
      if (entry) {
        justOpenedFromSelection = true;
        openPopover(entry, e.clientX, e.clientY);
        setTimeout(() => { justOpenedFromSelection = false; }, 120);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closePopover();
    });
  };

  window.closeSmartHighlight = closePopover;
})();
