/* ==========================================================================
   BK-STEEL SPRINT — IN-WEB REFERENCE DOCUMENT LIBRARY & PDF READER
   Direct PDF viewer for all 20 HCMUT CI2133 source files (including 517p Textbook)
   Works seamlessly on both standalone BK-Steel-Sprint.html (file://) & HTTP server
   ========================================================================== */

(function () {
  let activeCategory = 'all';
  let searchQuery = '';
  let activeDocId = 'doc-dcmh';
  let activePage = 1;
  let expandedReader = false;

  function resolveDocUrl(filename, page) {
    const encoded = encodeURIComponent(filename);
    const proto = window.location.protocol;
    let base = './';
    if (proto === 'http:' || proto === 'https:') {
      // Relative so it also works under a sub-path (GitHub Pages: user.github.io/<repo>/docs/…)
      base = 'docs/';
    } else if (decodeURIComponent(window.location.pathname).toLowerCase().includes('/bk-steel-sprint/')) {
      base = '../';
    }
    const suffix = (page && filename.toLowerCase().endsWith('.pdf')) ? `#page=${page}` : '';
    return `${base}${encoded}${suffix}`;
  }

  function renderViewerPane(doc) {
    const viewer = document.getElementById('docs-viewer-pane');
    if (!viewer) return;
    if (!doc) {
      viewer.innerHTML = `<div class="card">Chọn một tài liệu bên trái để xem trực tiếp trên trang web.</div>`;
      return;
    }

    const url = resolveDocUrl(doc.filename, activePage);
    const bookmarksHtml = (doc.bookmarks && doc.bookmarks.length)
      ? `<div class="doc-bookmarks">
          <span style="font-size:11.5px; color:var(--text-secondary); font-weight:700; align-self:center;">Mục lục nhanh:</span>
          ${doc.bookmarks.map((bm) => `
            <button class="btn btn-sm ${activePage === bm.page ? 'btn-primary' : ''}" data-doc-page="${bm.page}">
              🔖 ${bm.label}
            </button>
          `).join('')}
        </div>`
      : '';

    let bodyHtml = '';
    if (doc.type === 'pdf') {
      bodyHtml = `
        <div class="doc-frame-wrap ${expandedReader ? 'expanded' : ''}">
          <iframe
            key="${doc.id}-${activePage}"
            src="${url}"
            title="${doc.title}"
            class="doc-pdf-frame"
          ></iframe>
        </div>
        <div style="margin-top:8px; font-size:12px; color:var(--text-secondary); display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
          <span>💡 Nếu trình duyệt di động không tự nhúng PDF, bấm <strong>"Mở tab mới ↗"</strong> để đọc toàn màn hình.</span>
          <span class="no-math" style="font-family:var(--font-mono); font-size:11.5px;">File: ${doc.filename}</span>
        </div>
      `;
    } else {
      const outline = window.BK_DATA?.docsLibrary?.pptOutlineText || [];
      bodyHtml = `
        <div class="no-vibrate" style="padding:14px; border-radius:10px; background:var(--bg-elevated); border:1px solid var(--border-subtle);">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:10px;">
            <span class="badge badge-weld">File PowerPoint (.ppt) — Đã trích xuất nội dung chính</span>
            <button class="btn btn-primary btn-sm" id="btn-switch-ch5-pdf">📄 Mở ngay bản PDF Chương 5 (đủ hình vẽ)</button>
          </div>
          <ul style="margin:0; padding-left:18px; font-size:13.5px; line-height:1.65;">
            ${outline.map((line) => `<li style="margin-bottom:6px;">${line}</li>`).join('')}
          </ul>
        </div>
      `;
    }

    viewer.innerHTML = `
      <div class="card no-vibrate">
        <div class="card-header" style="margin-bottom:8px;">
          <div>
            <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:4px;">
              <span class="badge badge-tension">${doc.badge}</span>
              <span class="badge">${doc.sizeLabel}</span>
              ${(doc.chapters || []).length ? `<span class="badge badge-pass">ĐC: Ch.${doc.chapters.join(', ')}</span>` : ''}
            </div>
            <h3 style="margin:2px 0 0; font-size:16px;">${doc.title}</h3>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${doc.type === 'pdf' ? `<button class="btn btn-sm" id="btn-doc-expand">${expandedReader ? '⤡ Thu gọn khung' : '⤢ Mở rộng khung'}</button>` : ''}
            <a class="btn btn-primary btn-sm" href="${url}" target="_blank" rel="noopener" style="text-decoration:none;">
              Mở tab mới ↗
            </a>
          </div>
        </div>

        <p style="margin:0 0 8px; font-size:13px; color:var(--text-secondary);">${doc.summary}</p>
        ${doc.errataNote ? `<div class="hl-warning" style="margin:0 0 10px;"><strong>⚠ Lưu ý kiểm chuẩn:</strong> ${doc.errataNote}</div>` : ''}
        ${bookmarksHtml}
        ${bodyHtml}
      </div>
    `;

    viewer.querySelectorAll('[data-doc-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activePage = Number(btn.getAttribute('data-doc-page')) || 1;
        renderViewerPane(doc);
      });
    });

    viewer.querySelector('#btn-doc-expand')?.addEventListener('click', () => {
      expandedReader = !expandedReader;
      renderViewerPane(doc);
    });

    viewer.querySelector('#btn-switch-ch5-pdf')?.addEventListener('click', () => {
      activeDocId = 'doc-ch5-pdf';
      activePage = 1;
      window.renderDocsLibraryView();
    });
  }

  window.renderDocsLibraryView = function () {
    const root = document.getElementById('docs-root');
    if (!root) return;
    const lib = window.BK_DATA?.docsLibrary || { categories: [], documents: [] };
    const docs = lib.documents || [];
    const q = searchQuery.trim().toLowerCase();

    const filtered = docs.filter((d) => {
      const matchCat = activeCategory === 'all' || d.group === activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        d.title.toLowerCase().includes(q) ||
        d.filename.toLowerCase().includes(q) ||
        d.summary.toLowerCase().includes(q) ||
        (d.badge || '').toLowerCase().includes(q)
      );
    });

    const selectedDoc = docs.find((d) => d.id === activeDocId) || filtered[0] || docs[0];
    if (selectedDoc) activeDocId = selectedDoc.id;

    root.innerHTML = `
      <div class="card no-vibrate" style="margin-bottom:16px;">
        <div class="card-header" style="margin-bottom:8px;">
          <div>
            <h2 class="card-title">📚 Thư viện Tra cứu Tài liệu Gốc CI2133 (Xem trực tiếp trên Web)</h2>
            <p style="margin:4px 0 0; font-size:13px; color:var(--text-secondary);">
              Đầy đủ 20 tài liệu môn Kết cấu thép (Đề cương, Sách Trần Thị Thôn 517 trang, Bài giảng Ch.1→7, Design Practices, Bài tập & 3 Đề thi CK) — sắp xếp chuẩn theo Đề cương môn học.
            </p>
          </div>
          <input
            type="search"
            id="docs-search-input"
            class="checkpoint-input"
            style="width:min(280px, 100%); font-family:inherit; font-size:13px; font-weight:500;"
            placeholder="🔍 Tìm sách, bảng D.8, 211223, dầm..."
            value="${searchQuery.replace(/"/g, '&quot;')}"
          />
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:6px;">
          ${(lib.categories || []).map((c) => `
            <button class="btn btn-sm ${activeCategory === c.id ? 'btn-primary' : ''}" data-doc-cat="${c.id}">
              ${c.label}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="docs-workbench ${expandedReader ? 'reader-expanded' : ''}">
        <div class="docs-list-pane">
          ${filtered.length === 0
            ? `<div class="card">Không tìm thấy tài liệu nào khớp với "<strong>${searchQuery}</strong>".</div>`
            : filtered.map((d) => {
                const isActive = selectedDoc && d.id === selectedDoc.id;
                return `
                  <button class="doc-item-card ${isActive ? 'active' : ''}" data-doc-id="${d.id}">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; width:100%;">
                      <span class="badge ${d.group === 'exam' ? 'badge-danger' : d.group === 'syllabus' ? 'badge-weld' : 'badge-tension'}">${d.badge}</span>
                      <span style="font-family:var(--font-mono); font-size:11px; color:var(--text-secondary);">${d.sizeLabel}</span>
                    </div>
                    <strong style="font-size:13px; text-align:left; line-height:1.35;">${d.title}</strong>
                    <span style="font-size:11.5px; color:var(--text-secondary); text-align:left;">
                      ${d.type === 'pdf' ? '📄 Xem PDF trực tiếp' : '📊 Tóm tắt & Tải .ppt'}
                      ${d.errataNote ? ' · ⚠ Có ghi chú hiệu đính' : ''}
                    </span>
                  </button>
                `;
              }).join('')
          }
        </div>
        <div id="docs-viewer-pane"></div>
      </div>
    `;

    renderViewerPane(selectedDoc);

    const searchInput = root.querySelector('#docs-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        const pos = searchInput.selectionStart;
        window.renderDocsLibraryView();
        const fresh = document.getElementById('docs-search-input');
        if (fresh) {
          fresh.focus();
          try { fresh.setSelectionRange(pos, pos); } catch (_) {}
        }
      });
    }

    root.querySelectorAll('[data-doc-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-doc-cat');
        window.renderDocsLibraryView();
      });
    });

    root.querySelectorAll('[data-doc-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeDocId = btn.getAttribute('data-doc-id');
        activePage = 1;
        window.renderDocsLibraryView();
        // Smooth scroll to viewer on mobile/tablet
        if (window.innerWidth < 960) {
          document.getElementById('docs-viewer-pane')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  };
})();
