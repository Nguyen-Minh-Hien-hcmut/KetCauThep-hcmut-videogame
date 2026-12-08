/* ==========================================================================
   BK-STEEL SPRINT — STRUCTURAL POMODORO (STEEL FRAME ERECTION + ANTI-LEAVE 15s)
   Wall-clock accurate · In-place DOM updates (Zero 1Hz re-render/shake)
   ========================================================================== */

(function () {
  let totalSeconds = 25 * 60;
  let remaining = 25 * 60;
  let targetEndMs = 0;
  let running = false;
  let strictFocus = true;
  let timerId = null;
  let hiddenSince = null;
  let warningText = '';

  function formatMMSS(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function getProgressInfo() {
    const progress = totalSeconds > 0 ? Math.round(((totalSeconds - remaining) / totalSeconds) * 100) : 0;
    const phaseLabel = progress < 30 ? 'Giai đoạn 1: Móng & Cột'
      : progress < 60 ? 'Giai đoạn 2: Lắp Dầm chính'
      : progress < 85 ? 'Giai đoạn 3: Cẩu Dàn mái'
      : 'Giai đoạn 4: Hàn & Siết Bu lông';
    return { progress, phaseLabel };
  }

  function updateClockInPlace() {
    const { progress, phaseLabel } = getProgressInfo();
    const clk = document.getElementById('pomo-clock-text');
    const lbl = document.getElementById('pomo-phase-lbl');
    if (clk) clk.textContent = formatMMSS(remaining);
    if (lbl) lbl.textContent = `${phaseLabel} (${progress}%)`;

    const ops = [
      progress >= 5 ? 1 : 0.2,
      progress >= 30 ? 1 : 0.14,
      progress >= 60 ? 1 : 0.12,
      progress >= 85 ? 1 : 0.08
    ];
    ops.forEach((op, i) => {
      const g = document.querySelector(`[data-pomo-phase="${i + 1}"]`);
      if (g) g.setAttribute('opacity', String(op));
    });
  }

  function renderFrameSvg(progressPct) {
    const p1 = progressPct >= 5 ? 1 : 0.2;
    const p2 = progressPct >= 30 ? 1 : 0.14;
    const p3 = progressPct >= 60 ? 1 : 0.12;
    const p4 = progressPct >= 85 ? 1 : 0.08;

    return `
      <svg viewBox="0 0 360 155" style="max-height:175px; width:100%;">
        <line x1="20" y1="138" x2="340" y2="138" stroke="var(--svg-stroke)" stroke-width="2"/>
        <g data-pomo-phase="1" opacity="${p1}">
          <rect x="46" y="126" width="28" height="12" fill="var(--svg-fill-plate)" stroke="var(--svg-stroke)"/>
          <rect x="286" y="126" width="28" height="12" fill="var(--svg-fill-plate)" stroke="var(--svg-stroke)"/>
          <rect x="56" y="54" width="8" height="72" fill="var(--eng-tension)" stroke="var(--svg-stroke)"/>
          <rect x="296" y="54" width="8" height="72" fill="var(--eng-tension)" stroke="var(--svg-stroke)"/>
        </g>
        <g data-pomo-phase="2" opacity="${p2}">
          <rect x="64" y="76" width="232" height="9" fill="var(--accent-primary)" stroke="var(--svg-stroke)"/>
          <line x1="64" y1="126" x2="108" y2="85" stroke="var(--svg-dim)" stroke-width="1.6" stroke-dasharray="4 2"/>
          <line x1="296" y1="126" x2="252" y2="85" stroke="var(--svg-dim)" stroke-width="1.6" stroke-dasharray="4 2"/>
        </g>
        <g data-pomo-phase="3" opacity="${p3}">
          <polygon points="56,54 180,18 304,54" fill="none" stroke="var(--eng-weld)" stroke-width="3"/>
          <line x1="56" y1="54" x2="304" y2="54" stroke="var(--eng-weld)" stroke-width="2.5"/>
          <polyline points="100,54 118,36 140,54 180,18 220,54 242,36 260,54" fill="none" stroke="var(--eng-weld)" stroke-width="1.8"/>
        </g>
        <g data-pomo-phase="4" opacity="${p4}">
          <circle cx="60" cy="54" r="5" fill="var(--eng-pass)"/>
          <circle cx="300" cy="54" r="5" fill="var(--eng-pass)"/>
          <circle cx="180" cy="18" r="5" fill="var(--eng-pass)"/>
          <text x="180" y="108" fill="var(--eng-pass-ink)" font-size="11.5" font-weight="800" text-anchor="middle">✓ KHUNG THÉP HOÀN THIỆN &amp; KHÓA BU LÔNG</text>
        </g>
      </svg>
    `;
  }

  function triggerOneShotShake() {
    const stage = document.getElementById('pomo-stage');
    if (!stage) return;
    stage.classList.remove('unstable');
    void stage.offsetWidth;
    stage.classList.add('unstable');
    setTimeout(() => stage.classList.remove('unstable'), 950);
  }

  function renderPomodoro() {
    const box = document.getElementById('pomodoro-widget');
    if (!box) return;
    const { progress, phaseLabel } = getProgressInfo();

    box.innerHTML = `
      <div class="card-header">
        <h3 class="card-title">${window.BK_ICON('timer')} Structural Pomodoro — Lắp dựng Khung thép</h3>
        <span class="badge ${strictFocus ? 'badge-danger' : 'badge'}">${strictFocus ? 'Strict Focus (Chống rời tab >15s)' : 'Chế độ tự do'}</span>
      </div>
      <div class="pomo-stage" id="pomo-stage">
        <div class="pomo-clock" id="pomo-clock-text">${formatMMSS(remaining)}</div>
        <div id="pomo-phase-lbl" style="font-size:12px; color:var(--text-secondary); margin-bottom:6px;">${phaseLabel} (${progress}%)</div>
        ${renderFrameSvg(progress)}
        ${warningText ? `
          <div class="hl-warning" style="text-align:left; display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
            <span>${warningText}</span>
            <button class="btn btn-sm" id="pomo-dismiss-warn" style="flex-shrink:0;">Đã hiểu</button>
          </div>
        ` : ''}
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:12px; align-items:center; justify-content:space-between;">
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button class="btn btn-sm ${totalSeconds === 1500 ? 'btn-primary' : ''}" data-pomo-min="25">25 phút</button>
          <button class="btn btn-sm ${totalSeconds === 3000 ? 'btn-primary' : ''}" data-pomo-min="50">50 phút</button>
          <label style="display:inline-flex; align-items:center; gap:5px; font-size:12px; cursor:pointer; padding:4px 8px;">
            <input type="checkbox" id="pomo-strict" ${strictFocus ? 'checked' : ''}/> Strict Focus
          </label>
        </div>
        <div style="display:flex; gap:6px;">
          <button class="btn btn-primary btn-sm" id="pomo-toggle">${running ? 'Tạm dừng' : 'Bắt đầu lắp dựng'}</button>
          <button class="btn btn-sm" id="pomo-reset">Đặt lại</button>
        </div>
      </div>
    `;

    box.querySelector('#pomo-dismiss-warn')?.addEventListener('click', () => {
      warningText = '';
      renderPomodoro();
    });

    box.querySelectorAll('[data-pomo-min]').forEach((b) => {
      b.addEventListener('click', () => {
        stopTimer();
        totalSeconds = Number(b.getAttribute('data-pomo-min')) * 60;
        remaining = totalSeconds;
        warningText = '';
        renderPomodoro();
      });
    });

    box.querySelector('#pomo-strict')?.addEventListener('change', (e) => {
      strictFocus = e.target.checked;
      renderPomodoro();
    });

    box.querySelector('#pomo-toggle')?.addEventListener('click', () => {
      if (running) stopTimer();
      else startTimer();
      renderPomodoro();
    });

    box.querySelector('#pomo-reset')?.addEventListener('click', () => {
      stopTimer();
      remaining = totalSeconds;
      warningText = '';
      renderPomodoro();
    });
  }

  function startTimer() {
    if (running) return;
    if (remaining <= 0) remaining = totalSeconds;
    running = true;
    warningText = '';
    hiddenSince = null;
    targetEndMs = Date.now() + remaining * 1000;
    timerId = setInterval(() => {
      remaining = Math.max(0, Math.ceil((targetEndMs - Date.now()) / 1000));
      updateClockInPlace();
      if (remaining <= 0) {
        stopTimer();
        window.showToast && window.showToast('🏗 Đã hoàn thành phiên lắp dựng khung thép! Nghỉ 5 phút bảo dưỡng mắt nhé.');
        // Achievement counter ('counter' reason → no view re-render)
        window.BK_STORE && window.BK_STORE.incrementCounter('pomodorosDone', 1, 'counter');
        renderPomodoro();
      }
    }, 500);
  }

  function stopTimer() {
    running = false;
    hiddenSince = null;
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (!running || !strictFocus) return;
    if (document.hidden) {
      hiddenSince = Date.now();
    } else if (hiddenSince) {
      const awaySec = Math.round((Date.now() - hiddenSince) / 1000);
      hiddenSince = null;
      remaining = Math.max(0, Math.ceil((targetEndMs - Date.now()) / 1000));
      if (awaySec > 15) {
        warningText = `⚠ MẤT ỔN ĐỊNH NGANG XOẮN (LTB)! Bạn vừa rời tab ${awaySec} giây (>15s). Khung thép bị rung lắc — tập trung siết lại bu lông ngay!`;
        renderPomodoro();
        triggerOneShotShake();
      } else {
        updateClockInPlace();
      }
    }
  });

  window.renderPomodoro = renderPomodoro;
})();
