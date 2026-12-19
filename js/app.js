/* ==========================================================================
   BK-STEEL SPRINT — MAIN APPLICATION CONTROLLER
   - Dual Light/Dark Mode & 5 Themes
   - Countdown 23/12, Adaptive 16-Day Roadmap, 7-Chapter Syllabus, Heatmap
   - Skill Tree, Streak, Badges, Silent Co-Study
   - Global TCVN Bridge & Keyboard Shortcuts (Space, H, T, L, F)
   ========================================================================== */

(function () {
  const ALL_THEMES = [
    { id: 'cyber-pixel', label: 'Cyber-Steel Pixel' },
    { id: 'autocad', label: 'AutoCAD CAD Space' },
    { id: 'blueprint', label: 'Blueprint Studio' },
    { id: 'steel-mill', label: 'Steel Mill Industrial' },
    { id: 'vintage-paper', label: 'Sách Giáo Trình BK (Paper)' }
  ];

  let toastTimer = null;
  window.showToast = function (msg) {
    const el = document.getElementById('toast-box');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
  };

  function applyThemeAndMode(state) {
    const html = document.documentElement;
    html.setAttribute('data-mode', state.mode);

    const validTheme = ALL_THEMES.some((t) => t.id === state.theme) ? state.theme : 'cyber-pixel';
    html.setAttribute('data-theme', validTheme);
    document.body.classList.toggle('focus-mode', !!state.focusMode);
    document.body.classList.toggle('fx-off', !state.fxEnabled);

    if (window.BK_PIXEL) {
      window.BK_PIXEL.setEnabled(state.fxEnabled);
    }
    if (window.BK_MOBS) {
      window.BK_MOBS.setEnabled(state.mobsEnabled !== false);
      window.BK_MOBS.setFocusLocked(!!state.focusMode);
    }

    // Update Theme selector options (all 5 themes available in BOTH Dark & Light mode)
    const themeSel = document.getElementById('theme-select');
    if (themeSel) {
      const modeTag = state.mode === 'dark' ? 'Tối' : 'Sáng';
      themeSel.innerHTML = ALL_THEMES.map((t) =>
        `<option value="${t.id}" ${t.id === validTheme ? 'selected' : ''}>${t.label} (${modeTag})</option>`
      ).join('');
    }

    const modeBtn = document.getElementById('btn-mode-toggle');
    if (modeBtn) {
      modeBtn.innerHTML = state.mode === 'dark'
        ? `${window.BK_ICON('sun')} <span class="hide-mobile">Sáng (L)</span>`
        : `${window.BK_ICON('moon')} <span class="hide-mobile">Tối (L)</span>`;
    }

    const fxBtn = document.getElementById('btn-fx-toggle');
    if (fxBtn) {
      fxBtn.classList.toggle('btn-primary', !!state.fxEnabled);
      fxBtn.title = state.fxEnabled ? 'Tắt hiệu ứng Pixel động' : 'Bật hiệu ứng Pixel động';
    }

    const mobsBtn = document.getElementById('btn-mobs-toggle');
    if (mobsBtn) {
      const on = state.mobsEnabled !== false;
      mobsBtn.classList.toggle('btn-primary', on);
      mobsBtn.title = on ? 'Ẩn Mod Pixel tí hon phía dưới' : 'Hiện Mod Pixel tí hon phía dưới';
    }

    const tcvnBtn = document.getElementById('btn-tcvn-toggle');
    if (tcvnBtn) {
      const isOld = state.tcvnSystem === 'old';
      tcvnBtn.classList.toggle('btn-primary', !isOld);
      tcvnBtn.innerHTML = isOld
        ? `📐 Sách cũ: daN/cm² (T)`
        : `📐 TCVN 5575:2012 (T)`;
    }
  }

  function updateCountdown23Dec() {
    const now = new Date();
    const isExamDay = now.getMonth() === 11 && now.getDate() === 23;
    const examDayBanner = document.getElementById('exam-day-banner');
    if (isExamDay && now.getHours() >= 8) {
      if (examDayBanner) examDayBanner.style.display = 'inline-flex';
      ['cd-days', 'cd-hours', 'cd-mins', 'cd-secs'].forEach((id) => {
        const e = document.getElementById(id);
        if (e) e.textContent = '00';
      });
      return;
    }
    if (examDayBanner) examDayBanner.style.display = 'none';

    let target = new Date(now.getFullYear(), 11, 23, 8, 0, 0); // Dec 23, 08:00
    if (now > target) {
      target = new Date(now.getFullYear() + 1, 11, 23, 8, 0, 0);
    }
    const diff = Math.max(0, target - now);
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = String(v).padStart(2, '0'); };
    set('cd-days', days);
    set('cd-hours', hours);
    set('cd-mins', mins);
    set('cd-secs', secs);
  }

  function renderRoadmapView() {
    const root = document.getElementById('roadmap-root');
    if (!root) return;
    const st = window.BK_STORE.get();
    const rm = window.BK_DATA.roadmap;
    const badgesData = window.BK_DATA.badges;
    const RV = window.BK_ROADMAP_VIEW;

    const totalSolvedProblems = (window.BK_DATA.problems.problems || []).filter((p) => window.BK_STORE.isProblemSolved(p.id)).length;
    const totalCheckpoints = st.counters.checkpointsPassed || 0;

    // Build Skill Tree SVG
    const nodes = badgesData.skillTree || [];
    const nodeMap = {};
    nodes.forEach((n) => { nodeMap[n.id] = n; });
    const heatValues = Object.values(st.heatmap || {});
    const greenCount = heatValues.filter((v) => v === 'green').length;

    const treeLines = nodes.flatMap((n) => (n.requires || []).map((reqId) => {
      const p = nodeMap[reqId];
      if (!p) return '';
      return `<line x1="${p.x * 3.4}" y1="${p.y * 2.1}" x2="${n.x * 3.4}" y2="${n.y * 2.1}" stroke="var(--border-strong)" stroke-width="2" stroke-dasharray="4 3"/>`;
    })).join('');

    const treeNodes = nodes.map((n) => {
      let done = false;
      if (n.requiresExam) {
        done = (st.counters?.examsCompleted || 0) >= 1;
      } else if (Array.isArray(n.heatmapIds) && n.heatmapIds.length > 0) {
        done = n.heatmapIds.some((hid) => (st.heatmap || {})[hid] === 'green');
      }
      return `
        <g>
          <circle cx="${n.x * 3.4}" cy="${n.y * 2.1}" r="14" fill="${done ? 'var(--eng-pass-bg)' : 'var(--bg-elevated)'}" stroke="${done ? 'var(--eng-pass)' : 'var(--border-strong)'}" stroke-width="2"/>
          <text x="${n.x * 3.4}" y="${n.y * 2.1 + 4}" fill="var(--text-primary)" font-size="10" font-weight="800" text-anchor="middle">Ch.${n.chapter}</text>
          <text x="${n.x * 3.4}" y="${n.y * 2.1 + 26}" fill="var(--text-secondary)" font-size="9.5" font-weight="600" text-anchor="middle">${n.label}</text>
        </g>
      `;
    }).join('');

    const curPlan = window.BK_ROADMAP.plan(st);
    const nextItem = curPlan.items.find((it) => !it.done) || null;
    const nextMod = nextItem ? nextItem.mod : null;
    const nextAction = nextMod ? (nextMod.action || 'roadmap-scroll') : 'exam';
    const nextTarget = nextMod ? (nextMod.targetId || '') : 'exam-90';
    const nextSheetRef = nextMod && Array.isArray(nextMod.paperRefs) && nextMod.paperRefs[0] ? nextMod.paperRefs[0] : '';
    const nextSheetLabel = nextSheetRef ? String(nextSheetRef).split('#')[0] : '';
    const activeExplore = st.roadmapExploreTab || '';

    const nextBoxHtml = nextMod
      ? `
        <div class="start-next-box">
          <div class="start-next-kicker">BƯỚC TIẾP THEO NGAY LÚC NÀY · ${curPlan.pace.icon} ${curPlan.pace.label}</div>
          <div class="start-next-title">${nextMod.title}</div>
          <div class="start-next-meta">
            <span>⏱ ${window.BK_ROADMAP.fmtMins(nextItem.mins)}</span>
            ${nextSheetLabel ? `<button type="button" class="paper-ref-chip" data-paper-ref="${nextSheetRef}" title="Mở tờ ${nextSheetLabel}">📄 Tờ ${nextSheetLabel}</button>` : ''}
          </div>
          <div class="start-next-actions">
            <button type="button" class="btn btn-primary" id="hero-start-next" data-next-action="${nextAction}" data-next-target="${nextTarget}" data-next-mod="${nextMod.id}">
              ▶ Bắt đầu bước này ngay
            </button>
            <button type="button" class="btn btn-sm" id="hero-go-a4">🖨 Bộ 16 tờ A4</button>
            <button type="button" class="btn btn-sm" id="hero-go-docs">📚 Tài liệu gốc</button>
          </div>
        </div>`
      : `
        <div class="start-next-box">
          <div class="start-next-kicker">🎉 ĐÃ HOÀN THÀNH TOÀN BỘ LỘ TRÌNH</div>
          <div class="start-next-title">Sẵn sàng vào Phòng thi 90' & rà lại Bộ 16 tờ A4</div>
          <div class="start-next-actions">
            <button type="button" class="btn btn-primary" id="hero-go-exam">⏱ Vào Phòng thi ngay</button>
            <button type="button" class="btn btn-sm" id="hero-go-a4">🖨 Bộ 16 tờ A4</button>
          </div>
        </div>`;

    root.innerHTML = `
      <!-- Tier 1: Calm Action-First Hero + Compact Countdown -->
      <div class="card start-hero">
        <div class="start-hero-main">
          <div class="start-hero-pills">
            <span class="badge badge-tension">CI2133 · TCVN 5575:2012</span>
            <span class="badge badge-pass">✓ ${totalSolvedProblems}/9 bài · ${curPlan.pct}% lộ trình</span>
            <span class="badge badge-weld">🔥 ${st.streak.count} ngày</span>
            <span class="badge badge-danger" id="exam-day-banner" style="display:none;">🎯 HÔM NAY LÀ NGÀY THI 23/12 — BÌNH TĨNH CHIẾN THẮNG!</span>
          </div>
          ${nextBoxHtml}
        </div>
        <div class="start-hero-clock">
          <div class="start-clock-lbl">Đếm ngược kỳ thi mở tài liệu · 23/12</div>
          <div class="countdown-grid">
            <div class="cd-box"><span class="cd-num" id="cd-days">00</span><span class="cd-lbl">Ngày</span></div>
            <div class="cd-box"><span class="cd-num" id="cd-hours">00</span><span class="cd-lbl">Giờ</span></div>
            <div class="cd-box"><span class="cd-num" id="cd-mins">00</span><span class="cd-lbl">Phút</span></div>
            <div class="cd-box"><span class="cd-num" id="cd-secs">00</span><span class="cd-lbl">Giây</span></div>
          </div>
          <div class="start-clock-links">
            <button type="button" class="link-btn" id="hero-go-practice">Tự luận 9 bài</button>
            <span>·</span>
            <button type="button" class="link-btn" id="hero-go-exam">Phòng thi 60'/90'</button>
          </div>
        </div>
      </div>

      <!-- Step 1: Clean 3-Card Pace Selector (min 8h/day) -->
      ${RV.paceChooserHtml(st)}

      <!-- Step 2: Focused Schedule + Calm Pomodoro Companion -->
      <div class="grid-2 roadmap-work-grid" id="roadmap-step2">
        ${RV.scheduleHtml(st)}
        <div class="roadmap-side-col">
          <div class="card" id="pomodoro-widget"></div>
        </div>
      </div>

      <!-- Tier 3: Progressive Disclosure Hub (Secondary Tools — Open Only When Needed) -->
      <div class="card explore-hub">
        <div class="explore-hub-head">
          <div>
            <h3 class="card-title">🧭 Góc theo dõi & Đề cương (mở khi cần)</h3>
            <p class="pace-hint" style="margin:2px 0 0;">Ẩn gọn mặc định để bạn tập trung vào bước học trước mắt — bấm chọn từng mục để xem chi tiết.</p>
          </div>
          <div class="explore-tabs" role="tablist" aria-label="Công cụ theo dõi bổ sung">
            <button type="button" class="explore-tab-btn ${activeExplore === 'heatmap' ? 'active' : ''}" data-explore-tab="heatmap">🌡 Bản đồ năng lực (${greenCount}/${heatValues.length})</button>
            <button type="button" class="explore-tab-btn ${activeExplore === 'syllabus' ? 'active' : ''}" data-explore-tab="syllabus">📚 Đề cương 7 Chương</button>
            <button type="button" class="explore-tab-btn ${activeExplore === 'tree' ? 'active' : ''}" data-explore-tab="tree">🌳 Cây kỹ năng</button>
            <button type="button" class="explore-tab-btn ${activeExplore === 'ach' ? 'active' : ''}" data-explore-tab="ach">🏅 Thành tích (${(st.unlockedBadges || []).length})</button>
          </div>
        </div>

        <div class="explore-panel" ${activeExplore === 'heatmap' ? '' : 'hidden'}>
          <div class="heatmap-grid">
            ${rm.heatmapTopics.map((ht) => {
              const status = st.heatmap[ht.id] || ht.defaultStatus;
              const statusText = status === 'green' ? 'Vững (Xanh)' : status === 'yellow' ? 'Cần ôn (Vàng)' : 'Nguy hiểm (Đỏ)';
              return `
                <div class="heat-cell" data-status="${status}" data-heat-id="${ht.id}">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span class="badge">${ht.pillar}</span>
                    <span style="font-size:11.5px; font-weight:700; display:inline-flex; align-items:center; gap:5px;">
                      <span class="heat-dot"></span> ${statusText}
                    </span>
                  </div>
                  <strong style="font-size:13.5px;">${ht.title}</strong>
                  <button class="btn btn-sm" data-jump-prob="${ht.problemId}" style="margin-top:auto;">Mở bài luyện ${ht.problemId} →</button>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="explore-panel" ${activeExplore === 'syllabus' ? '' : 'hidden'}>
          <div class="table-wrap">
            <table class="eng-table">
              <thead>
                <tr><th>Chương</th><th>Tên chương (ĐCMH CI2133)</th><th>Buổi</th><th>Trọng tâm thi</th><th>Ánh xạ tài liệu gốc</th></tr>
              </thead>
              <tbody>
                ${rm.syllabusChapters.map((ch) => `
                  <tr>
                    <td><span class="badge">Ch.${ch.chapter}</span></td>
                    <td style="white-space:normal; min-width:210px;"><strong>${ch.title}</strong><br><span style="font-size:11.5px; color:var(--text-secondary);">${ch.summary}</span></td>
                    <td>${ch.sessions}</td>
                    <td><span class="badge ${ch.chapter >= 4 ? 'badge-weld' : ''}">${ch.weight}</span></td>
                    <td style="font-size:12px; color:var(--text-secondary);">${ch.sourceMap}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="explore-panel" ${activeExplore === 'tree' ? '' : 'hidden'}>
          <div class="svg-stage">
            <svg viewBox="0 0 340 225" style="max-height:240px;">
              ${treeLines}
              ${treeNodes}
            </svg>
          </div>
        </div>

        <div class="explore-panel" ${activeExplore === 'ach' ? '' : 'hidden'}>
          ${RV.achievementsHtml(st)}
        </div>
      </div>
    `;

    updateCountdown23Dec();
    window.renderPomodoro();

    root.querySelector('#hero-start-next')?.addEventListener('click', (e) => {
      if (window.BK_EXAM_LOCKED) {
        window.showToast('🔒 Đang trong Phòng thi — hãy Nộp bài hoặc bấm "Thoát phòng thi" trước khi chuyển tab!');
        return;
      }
      const btn = e.currentTarget;
      const act = btn.getAttribute('data-next-action');
      const tgt = btn.getAttribute('data-next-target');
      const modId = btn.getAttribute('data-next-mod');
      if (act === 'roadmap-scroll') {
        if (modId) {
          const map = { ...window.BK_STORE.get().completedTasks, ['mod-' + modId]: true };
          window.BK_STORE.update({ completedTasks: map }, 'task');
          window.showToast('✅ Đã xong bước khởi động! Bắt đầu ngay mục học tiếp theo.');
        }
        document.getElementById('roadmap-step2')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (act === 'practice' && tgt) {
        window.BK_STORE.update({ activeProblemId: tgt, activeTab: 'practice' }, 'nav');
      } else if (act === 'exam') {
        switchTab('exam');
      } else {
        switchTab(act || 'practice');
      }
    });

    root.querySelector('#hero-go-a4')?.addEventListener('click', () => switchTab('cheatsheet'));
    root.querySelector('#hero-go-practice')?.addEventListener('click', () => switchTab('practice'));
    root.querySelector('#hero-go-docs')?.addEventListener('click', () => switchTab('docs'));
    root.querySelector('#hero-go-exam')?.addEventListener('click', () => switchTab('exam'));

    root.querySelectorAll('[data-explore-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-explore-tab');
        const cur = window.BK_STORE.get().roadmapExploreTab || '';
        window.BK_STORE.update({ roadmapExploreTab: cur === tab ? '' : tab }, 'ui');
      });
    });

    RV.bind(root);

    root.querySelectorAll('[data-task-go]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.BK_EXAM_LOCKED) {
          window.showToast('🔒 Đang trong Phòng thi — hãy Nộp bài hoặc bấm "Thoát phòng thi" trước khi chuyển tab!');
          return;
        }
        const act = btn.getAttribute('data-task-go');
        const tgt = btn.getAttribute('data-task-target');
        if (act === 'practice' && tgt) {
          window.BK_STORE.update({ activeProblemId: tgt, activeTab: 'practice' }, 'nav');
        } else if (act === 'exam' && tgt) {
          switchTab('exam');
        } else {
          switchTab(act || 'practice');
        }
      });
    });

    root.querySelectorAll('[data-heat-id]').forEach((cell) => {
      cell.addEventListener('click', (e) => {
        if (e.target.closest('[data-jump-prob]')) return;
        window.BK_STORE.cycleHeatmap(cell.getAttribute('data-heat-id'));
      });
    });

    root.querySelectorAll('[data-jump-prob]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (window.BK_EXAM_LOCKED) {
          window.showToast('🔒 Đang trong Phòng thi — hãy Nộp bài hoặc bấm "Thoát phòng thi" trước khi chuyển tab!');
          return;
        }
        window.BK_STORE.update({ activeProblemId: btn.getAttribute('data-jump-prob'), activeTab: 'practice' }, 'nav');
      });
    });
  }

  function renderBridgeView() {
    const root = document.getElementById('bridge-root');
    if (!root) return;
    const br = window.BK_DATA.tcvnBridge;
    const st = window.BK_STORE.get();

    root.innerHTML = `
      <div class="card no-vibrate" style="margin-bottom:16px;">
        <div class="card-header">
          <div>
            <h2 class="card-title">${window.BK_ICON('bridge')} Cầu nối Tiêu chuẩn & Đơn vị (TCVN Bridge)</h2>
            <p style="margin:4px 0 0; font-size:13px; color:var(--text-secondary);">${br.meta.unitNote}</p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-sm ${st.tcvnSystem === 'new' ? 'btn-primary' : ''}" id="br-set-new">Dùng TCVN 5575:2012</button>
            <button class="btn btn-sm ${st.tcvnSystem === 'old' ? 'btn-primary' : ''}" id="br-set-old">Dùng Sách cũ (daN/cm²)</button>
            <button class="btn btn-sm ${st.tcvnCompare ? 'btn-pass' : ''}" id="br-toggle-cmp">
              ${st.tcvnCompare ? '✓ Đang soi song song trong Bài tập' : 'Bật soi song song trong Bài tập'}
            </button>
          </div>
        </div>

        <h3 style="font-size:14.5px; margin:8px 0;">1. Quy đổi Đơn vị & Chống bẫy 10ⁿ</h3>
        <div class="table-wrap" style="margin-bottom:16px;">
          <table class="eng-table">
            <thead>
              <tr><th>Đại lượng</th><th>TCVN 5575:2012</th><th>Sách cũ (Trần Thị Thôn)</th><th>Hệ số quy đổi</th><th>Ví dụ chuẩn</th><th>Cảnh báo bẫy phòng thi</th></tr>
            </thead>
            <tbody>
              ${br.unitConversions.map((u) => `
                <tr>
                  <td>${u.quantity}</td>
                  <td><code>${u.newUnit}</code></td>
                  <td><code>${u.oldUnit}</code></td>
                  <td><strong>${u.factor}</strong></td>
                  <td>${u.example}</td>
                  <td style="white-space:normal; min-width:220px; color:var(--eng-danger-ink);">${u.trap}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <h3 style="font-size:14.5px; margin:14px 0 8px;">2. Ánh xạ 1-1 Ký hiệu Sách cũ ⇄ TCVN 5575:2012</h3>
        <div class="table-wrap" style="margin-bottom:16px;">
          <table class="eng-table">
            <thead>
              <tr><th>Nhóm</th><th>Ký hiệu mới (5575:2012)</th><th>Ký hiệu cũ (5575-91)</th><th>Ý nghĩa kỹ thuật</th><th>Giá trị mẫu mới</th><th>Giá trị mẫu cũ</th></tr>
            </thead>
            <tbody>
              ${br.symbolMappings.map((m) => `
                <tr>
                  <td><span class="badge">${m.category}</span></td>
                  <td>${window.renderTex(m.newSym, false)}</td>
                  <td>${window.renderTex(m.oldSym, false)}</td>
                  <td style="white-space:normal; min-width:220px;">${m.meaning}</td>
                  <td><code>${m.valueSampleNew}</code></td>
                  <td><code>${m.valueSampleOld}</code></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <h3 style="font-size:14.5px; margin:14px 0 8px;">3. Hiệu đính 5 Lỗi In ấn / Công thức Gốc từ Kho Slide & Sách CI2133</h3>
        <div class="grid-2" style="gap:10px;">
          ${br.errataAlerts.map((er) => `
            <div style="padding:10px 12px; border-radius:8px; background:var(--bg-elevated); border-left:3px solid var(--eng-danger);">
              <div style="font-size:12px; font-weight:700; color:var(--text-secondary);">${er.source}</div>
              <div style="font-size:12.5px; color:var(--eng-danger-ink); margin-top:4px;">✕ Gốc: ${er.wrong}</div>
              <div style="font-size:12.5px; color:var(--eng-pass-ink); margin-top:3px;">✓ Chuẩn hóa: ${er.correct}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    root.querySelector('#br-set-new')?.addEventListener('click', () => {
      window.BK_STORE.update({ tcvnSystem: 'new' }, 'tcvn');
      window.BK_STORE.incrementCounter('inspectCount', 1);
    });
    root.querySelector('#br-set-old')?.addEventListener('click', () => {
      window.BK_STORE.update({ tcvnSystem: 'old' }, 'tcvn');
      window.BK_STORE.incrementCounter('inspectCount', 1);
    });
    root.querySelector('#br-toggle-cmp')?.addEventListener('click', () => {
      window.BK_STORE.update({ tcvnCompare: !window.BK_STORE.get().tcvnCompare }, 'tcvn');
    });
  }

  function switchTab(tab) {
    if (window.BK_EXAM_LOCKED && tab !== 'exam') {
      window.showToast('🔒 Đang trong Phòng thi — hãy Nộp bài hoặc bấm "Thoát phòng thi" trước khi chuyển tab!');
      return;
    }
    window.BK_STORE.update({ activeTab: tab }, 'tab');
  }

  function syncActiveTabUI(state) {
    const tab = window.BK_EXAM_LOCKED ? 'exam' : (state.activeTab || 'roadmap');
    document.querySelectorAll('.view-section').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `view-${tab}`);
    });
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tab);
    });

    if (tab === 'roadmap') renderRoadmapView();
    else if (tab === 'practice') window.renderPracticeView();
    else if (tab === 'widgets') window.renderSimWidgets();
    else if (tab === 'docs') window.renderDocsLibraryView();
    else if (tab === 'exam') window.renderExamView();
    else if (tab === 'cheatsheet') window.renderCheatSheetView();
    else if (tab === 'bridge') renderBridgeView();
  }

  function initSilentCoStudy() {
    const pill = document.getElementById('co-study-pill');
    if (!pill) return;
    const rooms = window.BK_DATA?.badges?.coStudyRooms || [];
    let roomIdx = 0;

    function updateText() {
      const r = rooms[roomIdx % rooms.length] || { topic: 'Chương 7 Liên kết', baseCount: 38 };
      const jitter = Math.floor(Math.random() * 5) - 2;
      const count = Math.max(12, r.baseCount + jitter);
      const span = document.getElementById('co-study-text');
      if (span) span.textContent = `${count} chiến hữu đang cày ${r.topic}`;
    }

    updateText();
    setInterval(() => {
      roomIdx += 1;
      updateText();
    }, 18000);

    // Clicking the pill opens the simulated co-study chat (the "Tiếp sức" cheer lives inside it)
    if (window.initCoStudyChat) window.initCoStudyChat();
  }

  function toggleLightDarkMode() {
    const st = window.BK_STORE.get();
    const nextMode = st.mode === 'dark' ? 'light' : 'dark';
    window.BK_STORE.update({ mode: nextMode }, 'theme');
    return nextMode;
  }

  function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      const tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable) return;
      if (e.ctrlKey || e.altKey || e.metaKey) return;

      const k = e.key.toLowerCase();
      if (window.BK_EXAM_LOCKED) {
        if (k === 'l' || k === 't' || k === 'f' || k === 'h' || k === ' ') {
          e.preventDefault();
          window.showToast('🔒 Đang trong Phòng thi — phím tắt đang bị khóa!');
        }
        return;
      }
      const st = window.BK_STORE.get();

      if (k === 'l') {
        e.preventDefault();
        const nextMode = toggleLightDarkMode();
        window.showToast(`🎨 Đã chuyển sang chế độ ${nextMode === 'dark' ? 'Tối (Dark Mode)' : 'Sáng (Light Mode)'}`);
      } else if (k === 't') {
        e.preventDefault();
        const nextSys = st.tcvnSystem === 'new' ? 'old' : 'new';
        window.BK_STORE.update({ tcvnSystem: nextSys }, 'tcvn');
        window.showToast(`📐 Đã chuyển hệ tiêu chuẩn: ${nextSys === 'new' ? 'TCVN 5575:2012 (kN-cm)' : 'Sách cũ (daN/cm²)'}`);
      } else if (k === 'f') {
        e.preventDefault();
        window.BK_STORE.update({ focusMode: !st.focusMode }, 'focus');
        window.showToast(st.focusMode ? 'Đã thoát Focus Mode' : '🎯 Đã bật Focus Mode');
      } else if (k === ' ' && st.activeTab === 'practice') {
        if (window.BK_EXAM_LOCKED) return;
        if (e.target.closest('button, a, summary, [role="button"]')) return;
        e.preventDefault();
        const prob = (window.BK_DATA.problems.problems || []).find((p) => p.id === st.activeProblemId);
        if (!prob) return;
        const cur = st.unlockedSteps[prob.id] || 0;
        const next = Math.min(cur + 1, prob.steps.length - 1);
        window.BK_STORE.update({ unlockedSteps: { ...st.unlockedSteps, [prob.id]: next } }, 'unlock');
        window.showToast(`🔓 Đã mở Bước ${next + 1}/${prob.steps.length}`);
      } else if (k === 'h' && st.activeTab === 'practice' && !window.BK_EXAM_LOCKED) {
        e.preventDefault();
        const prob = (window.BK_DATA.problems.problems || []).find((p) => p.id === st.activeProblemId);
        if (!prob) return;
        const activeCard = document.activeElement?.closest?.('.step-card');
        const focusedSid = activeCard?.getAttribute('data-step-id');
        const fallbackStep = prob.steps[st.unlockedSteps[prob.id] || 0];
        const targetSid = focusedSid || fallbackStep?.id;
        const el = targetSid && document.getElementById(`hint-${targetSid}`);
        if (el) {
          el.style.display = el.style.display === 'none' ? 'block' : 'none';
        }
      }
    });
  }

  function bootstrap() {
    window.initPixelEngine();
    window.initPixelMobs();
    window.initSmartHighlight();
    initSilentCoStudy();
    initKeyboardShortcuts();

    // Wire header & bottom nav tabs
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
    });

    // Mode toggle button (preserves lastDarkTheme / lastLightTheme)
    document.getElementById('btn-mode-toggle')?.addEventListener('click', () => {
      toggleLightDarkMode();
    });

    // Theme select (remembers chosen theme per mode)
    document.getElementById('theme-select')?.addEventListener('change', (e) => {
      const st = window.BK_STORE.get();
      const val = e.target.value;
      const patch = st.mode === 'dark'
        ? { theme: val, lastDarkTheme: val }
        : { theme: val, lastLightTheme: val };
      window.BK_STORE.update(patch, 'theme');
    });

    // FX toggle
    document.getElementById('btn-fx-toggle')?.addEventListener('click', () => {
      const st = window.BK_STORE.get();
      window.BK_STORE.update({ fxEnabled: !st.fxEnabled }, 'fx');
      window.showToast(!st.fxEnabled ? '✨ Đã bật Pixel Engine 7 sắc' : '⚡ Đã tắt nền động (Tiết kiệm pin)');
    });

    // Pixel Mobs toggle
    document.getElementById('btn-mobs-toggle')?.addEventListener('click', () => {
      const st = window.BK_STORE.get();
      const nextVal = st.mobsEnabled === false;
      window.BK_STORE.update({ mobsEnabled: nextVal }, 'fx');
      window.showToast(nextVal ? '👾 Đã thả 5 Mod Pixel tí hon đi tuần công trường!' : '👾 Đã cất tạm các Mod Pixel');
    });

    // TCVN global toggle
    document.getElementById('btn-tcvn-toggle')?.addEventListener('click', () => {
      const st = window.BK_STORE.get();
      window.BK_STORE.update({ tcvnSystem: st.tcvnSystem === 'new' ? 'old' : 'new' }, 'tcvn');
    });

    // Side-by-side compare toggle inside Practice view
    document.getElementById('btn-compare-tcvn')?.addEventListener('click', () => {
      const st = window.BK_STORE.get();
      window.BK_STORE.update({ tcvnCompare: !st.tcvnCompare }, 'tcvn');
    });

    // Smart selective re-render by reason (prevents wiping unsaved checkpoint inputs!)
    const NO_VIEW_RERENDER_REASONS = new Set(['theme', 'fx', 'focus', 'inspect', 'counter', 'cheers', 'pin-step']);
    window.BK_STORE.subscribe((state, reason) => {
      applyThemeAndMode(state);
      if (NO_VIEW_RERENDER_REASONS.has(reason)) {
        // Only refresh exam suggestion banner if user switched to vintage-paper while on exam lobby
        if (reason === 'theme' && state.activeTab === 'exam' && !window.BK_EXAM_LOCKED) {
          window.renderExamView();
        }
        return;
      }
      syncActiveTabUI(state);
    });

    // Initial render
    const initial = window.BK_STORE.get();
    applyThemeAndMode(initial);
    syncActiveTabUI(initial);

    // Live countdown tick
    setInterval(updateCountdown23Dec, 1000);
  }

  document.addEventListener('DOMContentLoaded', bootstrap);
})();
