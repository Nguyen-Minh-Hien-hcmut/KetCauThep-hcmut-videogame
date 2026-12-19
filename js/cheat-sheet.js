/* ==========================================================================
   BK-STEEL SPRINT — OPEN-BOOK CHEAT SHEET VIEW
   Mode 1 (default): Bộ 16 Tờ A4 Chuẩn Thi (32 mặt Duplex) — Print Studio 16
   Mode 2: Phao 1 Trang Tự Ghim (Legacy 1-Page Open-Book Builder)
   ========================================================================== */

(function () {
  let currentMode = 'studio16'; // 'studio16' | 'pinned1p'

  function renderCardContent(card) {
    if (card.type === 'table') {
      return `
        <div class="table-wrap" style="border:none;">
          <table class="eng-table">
            <thead><tr>${card.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
            <tbody>
              ${card.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </div>
        ${card.note ? `<div style="margin-top:5px; font-size:11px; color:#334155;">${card.note}</div>` : ''}
      `;
    }
    if (card.type === 'formula-list') {
      return `
        ${card.formulas.map((f) => `
          <div style="margin-bottom:6px;">
            <div style="font-size:11px; font-weight:700; color:#334155;">${f.label}:</div>
            <div>${window.renderTex(f.tex, false)}</div>
          </div>
        `).join('')}
        ${card.note ? `<div style="margin-top:5px; font-size:11px; color:#334155;">${card.note}</div>` : ''}
      `;
    }
    if (card.type === 'bullets') {
      return `<ul style="margin:4px 0 0; padding-left:16px; font-size:11.5px; line-height:1.45;">
        ${card.items.map((it) => `<li style="margin-bottom:3px;">${it}</li>`).join('')}
      </ul>`;
    }
    // Custom pinned step card (compact inline wrap so it never overflows 93mm A4 column)
    return `
      <div class="cs-formula-wrap" style="margin:4px 0; overflow-x:auto;">${window.renderTex(card.tex || '', false)}</div>
      ${card.note ? `<div style="font-size:11px; color:#334155;">${card.note}</div>` : ''}
    `;
  }

  function renderLegacyPinnedBody(root) {
    const state = window.BK_STORE.get();
    const presets = window.BK_DATA?.cheatSheet?.presets || [];
    const pinnedPresets = presets.filter((p) => (state.pinnedIds || []).includes(p.id));
    const customCards = state.customPinnedCards || [];
    const allPinned = [...pinnedPresets, ...customCards];

    const container = root.querySelector('#cs-legacy-mount');
    if (!container) return;

    container.innerHTML = `
      <div class="card no-print" style="margin-bottom:16px;">
        <div class="card-header">
          <div>
            <h2 class="card-title">${window.BK_ICON('printer')} Trình tạo "Phao" Hợp pháp 1-Trang (Open-Book A4)</h2>
            <p style="margin:4px 0 0; font-size:13px; color:var(--text-secondary);">
              Chọn ghim các bảng tra, công thức & bẫy đề quan trọng. Khi in hoặc xuất PDF A4, trang tự động ép nền trắng mực đen siêu nét (kể cả khi đang bật Dark Mode).
            </p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <span class="badge badge-pass">Đã ghim: ${allPinned.length} thẻ</span>
            <button class="btn btn-primary" id="btn-print-a4">${window.BK_ICON('printer')} In / Xuất PDF A4</button>
          </div>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          ${presets.map((p) => {
            const pinned = (state.pinnedIds || []).includes(p.id);
            return `<button class="btn btn-sm cs-preset-chip ${pinned ? 'btn-pass' : ''}" data-toggle-preset="${p.id}">
              ${pinned ? '📌' : '＋'} ${p.tag}: ${p.title.slice(0, 38)}${p.title.length > 38 ? '…' : ''}
            </button>`;
          }).join('')}
        </div>
      </div>

      <div class="print-header-only">
        <strong>BK-STEEL SPRINT — TỜ TRA CỨU PHÒNG THI OPEN-BOOK (HCMUT CI2133 · TCVN 5575:2012)</strong>
        <span>Đơn vị chuẩn: 1 kN/cm² = 10 MPa = 100 daN/cm² · 1 kN·m = 100 kN·cm</span>
      </div>

      ${allPinned.length === 0
        ? `<div class="card no-print">Chưa có thẻ nào được ghim. Hãy bấm vào các thẻ mẫu ở trên hoặc bấm nút <strong>Ghim A4</strong> trên từng bước giải bài tập!</div>`
        : `<div class="cheatsheet-a4-preview no-vibrate">
            ${allPinned.map((c) => `
              <article class="cs-sheet-card">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:6px;">
                  <h4>${c.title}</h4>
                  <button class="btn btn-sm no-print" style="padding:2px 6px; font-size:11px; color:#0F172A; background:#F1F5F9; border-color:#CBD5E1;" data-unpin-id="${c.id}">Gỡ</button>
                </div>
                ${renderCardContent(c)}
              </article>
            `).join('')}
          </div>`
      }
    `;

    container.querySelector('#btn-print-a4')?.addEventListener('click', () => {
      document.body.classList.remove('print-mode-16');
      window.print();
    });

    container.querySelectorAll('[data-toggle-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.BK_STORE.togglePinPreset(btn.getAttribute('data-toggle-preset'));
      });
    });

    container.querySelectorAll('[data-unpin-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-unpin-id');
        if ((window.BK_STORE.get().pinnedIds || []).includes(id)) {
          window.BK_STORE.togglePinPreset(id);
        } else {
          window.BK_STORE.toggleCustomPin({ id });
        }
      });
    });
  }

  window.setCheatSheetMode = function (mode) {
    const next = mode === 'pinned1p' ? 'pinned1p' : 'studio16';
    currentMode = next;
    document.body.classList.toggle('print-mode-16', currentMode === 'studio16');
    window.renderCheatSheetView();
  };

  window.renderCheatSheetView = function () {
    const root = document.getElementById('cheatsheet-root');
    if (!root) return;

    document.body.classList.toggle('print-mode-16', currentMode === 'studio16');

    const state = window.BK_STORE.get();
    const pinnedCount = (state.pinnedIds || []).length + (state.customPinnedCards || []).length;

    root.innerHTML = `
      <div class="cs-mode-switcher no-print">
        <div class="cs-mode-tabs" role="tablist" aria-label="Chế độ tài liệu in A4">
          <button type="button" role="tab" aria-selected="${currentMode === 'studio16'}" class="cs-mode-btn ${currentMode === 'studio16' ? 'active' : ''}" data-cs-mode="studio16">
            📖 Bộ 16 Tờ A4 Chuẩn Thi (32 mặt)
          </button>
          <button type="button" role="tab" aria-selected="${currentMode === 'pinned1p'}" class="cs-mode-btn ${currentMode === 'pinned1p' ? 'active' : ''}" data-cs-mode="pinned1p">
            📌 Phao 1 Trang Tự Ghim (${pinnedCount})
          </button>
        </div>
        <span style="font-size:12px; color:var(--text-secondary);">
          ${currentMode === 'studio16'
            ? 'In 2 mặt lật cạnh dài (Flip on Long Edge) · Lề gáy 18mm tự đảo gương'
            : 'Chế độ tự ghim 1 trang A4 (lề 10mm)'}
        </span>
      </div>

      ${currentMode === 'studio16'
        ? '<div id="studio16-mount"></div>'
        : '<div id="cs-legacy-mount"></div>'}
    `;

    root.querySelectorAll('[data-cs-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.setCheatSheetMode(btn.getAttribute('data-cs-mode'));
      });
    });

    if (currentMode === 'studio16') {
      const mount = root.querySelector('#studio16-mount');
      if (typeof window.renderPrintStudio16 === 'function') {
        window.renderPrintStudio16(mount);
      } else if (mount) {
        mount.innerHTML = '<div class="card no-print">Đang tải module <code>js/print-studio-16.js</code>...</div>';
      }
    } else {
      renderLegacyPinnedBody(root);
    }
  };
})();
