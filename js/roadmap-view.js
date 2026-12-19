/* ==========================================================================
   BK-STEEL SPRINT — ROADMAP VIEW PIECES (pace chooser · schedule · achievements)
   Pure HTML builders + one bind() for events. Data/maths live in js/roadmap-pace.js,
   achievement rules in js/store.js (badgeProgress / xpInfo).
   ========================================================================== */

(function () {
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const R = () => window.BK_ROADMAP;
  const stars = (n) => '★'.repeat(n) + '☆'.repeat(5 - n);
  const START_SHORT = { weak: 'Mất gốc', mid: 'Nắm sơ bộ', good: 'Khá vững' };

  function sheetTier(ref) {
    const m = String(ref || '').match(/^T(\d{2})/);
    const n = m ? Number(m[1]) : 1;
    if (n === 1 || n === 2 || n === 16) return 1;
    if (n >= 3 && n <= 6) return 2;
    if (n === 7 || n === 8) return 3;
    if (n === 9) return 4;
    if (n >= 10 && n <= 13) return 5;
    return 6;
  }

  function hoursLabel(mins) {
    return R().fmtMins(mins) + '/ngày';
  }

  /* ---------------- 1. Pace chooser + advisor ---------------- */
  function paceChooserHtml(st) {
    const data = window.BK_DATA.roadmap;
    const cmp = R().compare(st);
    const curPlan = R().plan(st);
    const cur = curPlan.pace;
    const minDaily = R().MIN_DAILY_MINS || 480;
    const sliderMins = Math.max(minDaily, st.dailyMinsOverride || curPlan.budget || cur.dailyMins || minDaily);
    const maxSlider = Math.max(720, sliderMins);
    const recRow = cmp.rows.find((r) => r.pace.id === cmp.recommended);
    const daysLeft = cmp.daysLeft;

    const scorePills = cur.expectedScore
      ? `<div class="sprint-score-pills" aria-label="Dải điểm dự kiến theo điểm xuất phát">
          ${(data.startLevels || []).map((lv) => {
            const range = cur.expectedScore[lv.id];
            if (!range) return '';
            const active = st.startLevel === lv.id;
            return `<span class="sprint-score-pill ${active ? 'active' : ''}"${active ? ' style="border-color:var(--accent-primary); background:var(--accent-soft);"' : ''}>${active ? '🎯 ' : ''}${esc(START_SHORT[lv.id] || lv.label)}: <strong>${esc(range)} đ</strong></span>`;
          }).join('')}
        </div>`
      : '';

    const recText = recRow.pace.night
      ? (daysLeft <= 1
        ? 'Chỉ còn rất ít thời gian — One Night là phương án cứu cánh. Ưu tiên khung lời giải + Phao A4 và ngủ đủ.'
        : 'Với số giờ mỗi ngày hiện tại, các tốc độ dài hơn đều không kịp — hãy tăng thời gian học mỗi ngày nếu có thể.')
      : (daysLeft - recRow.days > 0
        ? `Với ${hoursLabel(recRow.budget)}, lộ trình này cần khoảng <strong>${recRow.days} ngày học</strong> — còn dư ${daysLeft - recRow.days} ngày trước kỳ thi để ôn lại / dự phòng.`
        : `Với ${hoursLabel(recRow.budget)}, lộ trình này vừa khít <strong>${recRow.days} ngày học</strong> trong quỹ ${daysLeft} ngày trước kỳ thi (đã tích hợp sẵn bước rà Phao A4 & nghỉ ngơi).`);

    const cards = cmp.rows.map((r) => {
      const p = r.pace;
      const sel = p.id === cur.id;
      const rec = p.id === cmp.recommended;
      const dur = p.night
        ? `1 đêm · ${r.sessions} chặng`
        : `≈ ${r.days} ngày học`;
      return `
        <button type="button" class="pace-card ${sel ? 'active' : ''} ${r.fits ? '' : 'nofit'}" data-pace="${p.id}" aria-pressed="${sel}">
          <span class="pace-flags">
            ${rec ? '<span class="pace-flag rec">Gợi ý cho bạn</span>' : ''}
            ${!r.fits ? '<span class="pace-flag warn">Không kịp</span>' : ''}
          </span>
          <span class="pace-icon">${p.icon}</span>
          <span class="pace-name">${esc(p.label)}</span>
          <span class="pace-tag">${esc(p.tagline)}</span>
          <span class="pace-stats">
            <span><b>${R().fmtMins(r.totalMins)}</b> học</span>
            <span><b>${dur}</b></span>
          </span>
          <span class="pace-meter" title="Mức bao phủ nội dung thi"><span style="width:${p.coverage}%"></span></span>
          <span class="pace-meta">Bao phủ ${p.coverage}% · Độ sâu <span class="pace-stars">${stars(p.depth)}</span></span>
        </button>`;
    }).join('');

    const levels = (data.startLevels || []).map((l) => `
      <button type="button" class="seg-btn ${st.startLevel === l.id ? 'active' : ''}" data-start-level="${l.id}" title="${esc(l.hint)}">${esc(l.label)}</button>
    `).join('');

    // Comparison matrix: every module × every pace (minutes after start-level factor)
    const order = R().PACE_ORDER;
    const plans = order.map((id) => R().plan(st, id));
    const matrix = (data.modules || []).map((m) => {
      const cells = plans.map((p) => {
        const it = p.items.find((i) => i.mod.id === m.id);
        return `<td class="${it ? '' : 'muted'}">${it ? R().fmtMins(it.mins) : '—'}</td>`;
      }).join('');
      return `<tr><td class="mod-cell">${esc(m.title)}${m.fixed ? ' <span class="badge">giờ thi thật</span>' : ''}</td>${cells}</tr>`;
    }).join('');

    return `
      <div class="card pace-wrap">
        <div class="card-header">
          <h3 class="card-title">🧭 Chọn tốc độ học phù hợp với bạn</h3>
          <span class="badge badge-weld">⏳ Còn ${daysLeft} ngày tới kỳ thi 23/12</span>
        </div>
        <p class="pace-intro">
          Không có lịch ngày cứng: bắt đầu hôm nào cũng được. Chọn tốc độ, khai báo điểm xuất phát và thời gian bạn có mỗi ngày —
          web sẽ tự xếp các mục học thành <strong>"Ngày học 1, 2, 3…"</strong> và ước tính tổng số giờ, số ngày cần thiết.
        </p>

        <div class="pace-advisor">
          <div class="pace-field">
            <div class="pace-label">1. Điểm xuất phát của bạn</div>
            <div class="seg">${levels}</div>
          </div>
          <div class="pace-field">
            <div class="pace-label">2. Thời gian bạn có mỗi ngày (tối thiểu 8 giờ): <strong id="pace-hours-lbl">${R().fmtMins(sliderMins)}</strong>
              ${st.dailyMinsOverride ? '<button type="button" class="link-btn" data-reset-hours>↺ về mặc định 8 giờ/ngày</button>' : ''}
            </div>
            <input type="range" id="pace-hours" min="${minDaily}" max="${maxSlider}" step="30" value="${sliderMins}" aria-label="Số phút học mỗi ngày (tối thiểu 8 giờ)"/>
            <div class="pace-hint">Yêu cầu tối thiểu 8 giờ ròng/ngày (tối đa 12 giờ/ngày). Kéo để xem lại phân bổ số ngày học.</div>
          </div>
          <div class="pace-rec">
            <div class="pace-label">3. Gợi ý</div>
            <div><span class="pace-rec-name">${recRow.pace.icon} ${esc(recRow.pace.label)}</span></div>
            <div class="pace-hint">${recText}</div>
          </div>
        </div>

        <div class="pace-grid">${cards}</div>

        <div class="pace-detail">
          <div class="pace-detail-head">
            <span class="pace-icon">${cur.icon}</span>
            <div>
              <strong>${esc(cur.label)}</strong> — ${esc(cur.tagline)}
              ${st.pace ? '' : '<span class="badge badge-pass">Đang theo gợi ý tự động — bấm một thẻ để tự chọn</span>'}<br>
              <span class="pace-hint"><b>Phù hợp:</b> ${esc(cur.fitFor)}</span><br>
              <span class="pace-hint"><b>Cách học:</b> ${esc(cur.method)}</span>
            </div>
          </div>
          <div class="grid-2 pace-proscons">
            <div class="pros"><div class="pace-label">✅ Ưu điểm</div><ul>${cur.pros.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
            <div class="cons"><div class="pace-label">⚠️ Nhược điểm</div><ul>${cur.cons.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
          </div>
          ${scorePills}
          <div class="pace-facts">
            <span>📚 Tổng học: <b>${R().fmtMins(curPlan.totalMins)}</b></span>
            <span>🪑 Ngồi bàn (gồm nghỉ Pomodoro): <b>≈ ${R().fmtMins(curPlan.wallMins)}</b></span>
            <span>📅 ${cur.night ? `<b>1 đêm</b> · ${curPlan.days.length} chặng` : `<b>${curPlan.days.length} ${esc((cur.unit || 'ngày học').toLowerCase())}</b> × ${hoursLabel(curPlan.budget)}`}</span>
            <span>📝 Thi thử: <b>${cur.exams} đề</b></span>
          </div>
        </div>

        <details class="pace-compare">
          <summary>📊 Bảng so sánh thời lượng từng mục giữa ${order.length} tốc độ (đã tính theo điểm xuất phát của bạn)</summary>
          <div class="table-wrap">
            <table class="eng-table">
              <thead><tr><th>Mục học</th>${plans.map((p) => `<th>${p.pace.icon} ${esc(p.pace.label)}</th>`).join('')}</tr></thead>
              <tbody>
                ${matrix}
                <tr class="sum"><td>Tổng thời gian học</td>${plans.map((p) => `<td>${R().fmtMins(p.totalMins)}</td>`).join('')}</tr>
                <tr class="sum"><td>Ngồi bàn (× ${R().BREAK_FACTOR} nghỉ Pomodoro)</td>${plans.map((p) => `<td>≈ ${R().fmtMins(p.wallMins)}</td>`).join('')}</tr>
                <tr class="sum"><td>Số ngày học (theo giờ/ngày hiện tại)</td>${plans.map((p) => `<td>${p.pace.night ? `1 đêm (${p.days.length} chặng)` : `${p.days.length} ngày × ${R().fmtMins(p.budget)}`}</td>`).join('')}</tr>
              </tbody>
            </table>
          </div>
        </details>
      </div>`;
  }

  /* ---------------- 2. Personal schedule ---------------- */
  function scheduleHtml(st) {
    const p = R().plan(st);
    const pace = p.pace;
    const unit = pace.unit || 'Ngày học';
    const daysLeft = R().daysLeft();
    const buffer = pace.sprint ? Math.max(1, daysLeft) : Math.max(0, daysLeft - 1);
    let status;
    if (p.remainingMins <= 0) {
      status = '<div class="pace-status ok">🎉 Bạn đã hoàn thành toàn bộ lộ trình! Giữ phong độ: làm lại đề thi thử và rà Phao A4.</div>';
    } else if (pace.night) {
      status = `<div class="pace-status ${daysLeft >= 0 ? 'ok' : 'warn'}">🌙 Còn ${R().fmtMins(p.remainingMins)} học (≈ ${R().fmtMins(p.remainingMins * R().BREAK_FACTOR)} ngồi bàn). Nghỉ 10 phút giữa các chặng và đi ngủ ≥ 5 tiếng trước giờ thi.</div>`;
    } else if (p.remainingDays <= buffer) {
      const spare = Math.max(0, daysLeft - p.remainingDays);
      status = pace.sprint
        ? `<div class="pace-status ok">✅ <b>Kịp tiến độ!</b> Còn ${R().fmtMins(p.remainingMins)} ≈ <b>${p.remainingDays} ngày học</b> (trung bình ~${R().fmtMins(Math.round(p.remainingMins / Math.max(1, p.remainingDays)))}/ngày) trong quỹ ${daysLeft} ngày trước kỳ thi 23/12${spare > 0 ? ` — còn dư <b>${spare} ngày</b> dự phòng` : ' — đã tích hợp sẵn bước rà Phao A4 & nghỉ ngơi'}.</div>`
        : `<div class="pace-status ok">✅ <b>Kịp tiến độ!</b> Còn ${R().fmtMins(p.remainingMins)} ≈ <b>${p.remainingDays} ngày học</b>. Nếu học đều từ hôm nay, bạn xong trước kỳ thi khoảng <b>${buffer - p.remainingDays + 1} ngày</b>.</div>`;
    } else {
      const need = Math.ceil(p.remainingMins / Math.max(1, buffer) / 15) * 15;
      status = `<div class="pace-status warn">⚠️ Còn ${R().fmtMins(p.remainingMins)} ≈ ${p.remainingDays} ngày học nhưng chỉ còn ${daysLeft} ngày tới kỳ thi (nên chừa ngày cuối để nghỉ & rà Phao A4). Hãy tăng lên ~<b>${R().fmtMins(need)}/ngày</b> hoặc chọn tốc độ nhanh hơn.</div>`;
    }

    const days = p.days.map((d, i) => {
      const allDone = d.pieces.every((x) => x.item.done);
      const isNext = i === p.nextDayIdx;
      const open = isNext || (i > p.nextDayIdx && i <= p.nextDayIdx + 1);
      const rows = d.pieces.map((x) => {
        const m = x.item.mod;
        const part = x.parts > 1 ? ` <span class="badge">phần ${x.part}/${x.parts}</span>` : '';
        const ch = (m.chapters || []).length ? `<span class="badge">Ch.${m.chapters.join(',')}</span>` : '';
        const refs = Array.isArray(m.paperRefs) ? m.paperRefs.slice(0, 2) : [];
        const refChips = refs.map((ref) => {
          const label = String(ref).split('#')[0];
          return `<button type="button" class="paper-ref-chip" data-tier="${sheetTier(ref)}" data-paper-ref="${esc(ref)}" title="Mở tờ ${esc(label)} trong Print Studio 16 tờ">📄 ${esc(label)}</button>`;
        }).join('');
        const go = m.action ? `<button class="btn btn-sm" data-task-go="${m.action}" data-task-target="${m.targetId || ''}">Học →</button>` : '';
        const auto = x.item.auto ? `<span class="auto-done">✓ tự động (đã giải ${m.problemId})</span>` : '';
        return `
          <div class="task-row ${x.item.done ? 'done' : ''}">
            <label class="task-main">
              <input type="checkbox" data-mod-id="${m.id}" ${x.item.done ? 'checked' : ''} ${x.item.auto ? 'disabled' : ''}/>
              <span class="task-title">${esc(m.title)}${part}</span>
            </label>
            <span class="task-side">${refChips}${ch}<span class="badge badge-tension">⏱ ${R().fmtMins(x.mins)}</span>${auto}${go}</span>
          </div>`;
      }).join('');
      return `
        <details class="pace-day ${allDone ? 'done' : ''} ${isNext ? 'next' : ''}" ${open ? 'open' : ''}>
          <summary>
            <span class="pace-day-name">${allDone ? '✅' : isNext ? '▶' : '○'} ${unit} ${i + 1}</span>
            <span class="pace-day-time">${R().fmtMins(d.total)} học · ≈ ${R().fmtMins(d.total * R().BREAK_FACTOR)} ngồi bàn</span>
            ${isNext ? '<span class="badge badge-weld">Học tiếp</span>' : ''}
          </summary>
          ${rows}
        </details>`;
    }).join('');

    return `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">🗓 Lộ trình của bạn: ${pace.icon} ${esc(pace.label)}</h3>
          <span class="badge badge-pass">${p.pct}% hoàn thành</span>
        </div>
        <div class="pace-progress"><span style="width:${p.pct}%"></span></div>
        ${status}
        <p class="pace-hint" style="margin:8px 0 12px;">
          "${unit}" là buổi bạn thực sự ngồi học, không gắn với ngày lịch — bận một hôm thì hôm sau học tiếp ${unit.toLowerCase()} kế tiếp.
          Đổi tốc độ không mất tiến độ: các mục đã xong được giữ nguyên. Mục bài tập tự đánh dấu khi bạn giải trọn bài đó.
        </p>
        ${days}
        <div class="pace-reset">
          <button type="button" class="btn btn-sm" data-reset-roadmap>↺ Làm lại lộ trình</button>
          <button type="button" class="btn btn-sm btn-danger-ghost" data-reset-all>🗑 Xóa toàn bộ dữ liệu</button>
        </div>
      </div>`;
  }

  /* ---------------- 3. Achievements ---------------- */
  function achievementsHtml(st) {
    const data = window.BK_DATA.badges;
    const store = window.BK_STORE;
    const xp = store.xpInfo();
    const unlocked = new Set(st.unlockedBadges || []);
    const total = data.badges.length;
    const nextTxt = xp.next
      ? `${xp.xp}/${xp.next.min} XP → ${xp.next.emoji} ${esc(xp.next.title)}`
      : `${xp.xp} XP — cấp cao nhất!`;
    const lvPct = xp.next ? Math.round(((xp.xp - xp.level.min) / (xp.next.min - xp.level.min)) * 100) : 100;

    const cats = (data.categories || []).map((c) => {
      const list = data.badges.filter((b) => b.category === c.id);
      const got = list.filter((b) => unlocked.has(b.id)).length;
      const tiles = list.map((b) => {
        const on = unlocked.has(b.id);
        const hidden = b.secret && !on;
        const pr = store.badgeProgress(b);
        const pct = Math.min(100, Math.round((pr.cur / pr.max) * 100));
        const prog = on ? '<span class="ach-done">Đã mở khóa</span>'
          : hidden ? '<span class="ach-secret">Thành tựu ẩn — cứ khám phá web nhé!</span>'
          : `<span class="ach-bar"><span style="width:${pct}%"></span></span><span class="ach-num">${Math.min(pr.cur, pr.max)}/${pr.max}</span>`;
        return `
          <div class="ach-tile ${on ? 'on' : ''}" style="--ach:${b.color}">
            <div class="ach-top">
              <span class="ach-emoji">${hidden ? '❔' : b.emoji || '🏅'}</span>
              <span class="ach-title">${hidden ? '???' : esc(b.title)}</span>
              <span class="ach-xp">+${b.xp || 10} XP</span>
            </div>
            <div class="ach-cond">${hidden ? 'Điều kiện bí mật.' : esc(b.condition)}</div>
            <div class="ach-prog">${prog}</div>
          </div>`;
      }).join('');
      return `
        <div class="ach-cat">
          <div class="ach-cat-head"><span>${c.emoji} ${esc(c.title)}</span><span class="badge">${got}/${list.length}</span></div>
          <div class="ach-grid">${tiles}</div>
        </div>`;
    }).join('');

    return `
      <div class="card ach-wrap">
        <div class="card-header">
          <h3 class="card-title">🏆 Thành tựu Kỹ sư Kết cấu</h3>
          <span class="badge badge-pass">${unlocked.size}/${total} thành tựu · ${xp.xp}/${xp.maxXp} XP</span>
        </div>
        <div class="ach-level">
          <span class="ach-level-emoji">${xp.level.emoji}</span>
          <div style="flex:1; min-width:0;">
            <div><strong>Cấp hiện tại: ${esc(xp.level.title)}</strong></div>
            <div class="pace-progress"><span style="width:${lvPct}%"></span></div>
            <div class="pace-hint">${nextTxt}</div>
          </div>
        </div>
        ${cats}
        <div class="pace-reset">
          <button type="button" class="btn btn-sm" data-reset-ach>↺ Đặt lại thành tựu</button>
        </div>
      </div>`;
  }

  /* ---------------- Events ---------------- */
  function bind(root) {
    const store = window.BK_STORE;
    root.querySelectorAll('[data-pace]').forEach((b) => b.addEventListener('click', () => {
      store.update({ pace: b.getAttribute('data-pace') }, 'pace');
    }));
    root.querySelectorAll('[data-start-level]').forEach((b) => b.addEventListener('click', () => {
      store.update({ startLevel: b.getAttribute('data-start-level') }, 'pace');
    }));
    const range = root.querySelector('#pace-hours');
    if (range) {
      const lbl = root.querySelector('#pace-hours-lbl');
      range.addEventListener('input', () => { if (lbl) lbl.textContent = R().fmtMins(+range.value); });
      range.addEventListener('change', () => store.update({ dailyMinsOverride: +range.value }, 'pace'));
    }
    root.querySelector('[data-reset-hours]')?.addEventListener('click', () => store.update({ dailyMinsOverride: null }, 'pace'));
    root.querySelector('[data-reset-roadmap]')?.addEventListener('click', () => {
      const ok = window.confirm(
        'Làm lại lộ trình từ đầu?\n\n' +
        '• Bỏ tick mọi mục học, quay về tốc độ gợi ý, điểm xuất phát "Nắm sơ bộ" và số giờ mặc định.\n' +
        '• GIỮ NGUYÊN: bài tự luận đã giải (các mục bài tập tương ứng vẫn tự tính là xong), thành tựu, Phao A4, lịch sử thi.'
      );
      if (!ok) return;
      store.resetRoadmap();
      window.showToast && window.showToast('↺ Đã làm lại lộ trình. Chọn tốc độ học mới để bắt đầu!');
    });
    root.querySelector('[data-reset-ach]')?.addEventListener('click', () => {
      const ok = window.confirm(
        'Đặt lại thành tựu & XP về 0?\n\n' +
        '• Xóa: các thành tựu đã mở, cấp XP, chuỗi ngày học, số phiên Pomodoro, số lần soi dữ kiện, Checkpoint, cụng mũ, nhấc Mod, số bài thi đã nộp.\n' +
        '• GIỮ NGUYÊN: lộ trình, bài tự luận đã giải, Phao A4, điểm thi — thành tựu nào vẫn đạt điều kiện từ những tiến độ này sẽ tự mở lại ngay.'
      );
      if (!ok) return;
      store.resetAchievements();
      window.showToast && window.showToast('↺ Đã đặt lại thành tựu. Cùng săn huy hiệu lại từ đầu nhé!');
    });
    root.querySelector('[data-reset-all]')?.addEventListener('click', () => {
      const ok = window.confirm(
        'XÓA TOÀN BỘ dữ liệu của bạn trên trình duyệt này?\n\n' +
        'Tiến độ lộ trình, bài đã giải, Checkpoint, thành tựu & XP, Phao A4, lịch sử thi, giao diện đã chọn sẽ mất hết và KHÔNG khôi phục được.'
      );
      if (!ok) return;
      store.resetAll();
    });
    root.querySelectorAll('[data-mod-id]').forEach((cb) => cb.addEventListener('change', () => {
      const map = { ...store.get().completedTasks, ['mod-' + cb.getAttribute('data-mod-id')]: cb.checked };
      store.update({ completedTasks: map }, 'task');
    }));
    root.querySelectorAll('[data-paper-ref]').forEach((btn) => btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const ref = btn.getAttribute('data-paper-ref');
      if (window.openPaperRef) window.openPaperRef(ref);
    }));
  }

  window.BK_ROADMAP_VIEW = { paceChooserHtml, scheduleHtml, achievementsHtml, bind };
})();
