/* ==========================================================================
   BK-STEEL SPRINT — EXAM ROOM MODE (60' / 90'), QC STAMP & WEB AUDIO ASMR
   - Locks Smart Highlight, hints & Pixel Canvas Engine while active
   - Suggests Vintage Paper Light Theme
   - Synthesizes subtle Lecture Hall ASMR (ceiling fan + soft paper/pen) via Web Audio API
   ========================================================================== */

(function () {
  let activeExam = null;
  let remainingSec = 0;
  let examEndTime = 0;
  let timerId = null;
  let alerted20 = false;
  let alerted5 = false;
  let examResult = null;
  let answers = {};

  // Lightweight Web Audio API Lecture-Hall ASMR (Zero external files)
  let audioCtx = null;
  let asmrGain = null;
  let asmrRunning = false;

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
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

  function stopAsmrAudio() {
    if (asmrGain && audioCtx) {
      try {
        asmrGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.15);
        setTimeout(() => {
          try { audioCtx.close(); } catch (_) {}
          audioCtx = null;
          asmrGain = null;
        }, 260);
      } catch (_) {}
    }
    asmrRunning = false;
  }

  function toggleAsmr(forceStop = false) {
    if (forceStop || asmrRunning) {
      stopAsmrAudio();
      renderExamView();
      return;
    }

    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
      const bufferSize = audioCtx.sampleRate * 2;
      const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        output[i] = (b0 + b1 + b2 + white * 0.02) * 0.18;
      }

      const source = audioCtx.createBufferSource();
      source.buffer = noiseBuffer;
      source.loop = true;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 340; // gentle ceiling fan hum

      asmrGain = audioCtx.createGain();
      asmrGain.gain.value = 0.14;

      source.connect(filter);
      filter.connect(asmrGain);
      asmrGain.connect(audioCtx.destination);
      source.start();
      asmrRunning = true;
      window.showToast && window.showToast('🎧 Đã bật ASMR Giảng đường Bách Khoa (quạt trần êm dịu).');
    } catch (_) {
      window.showToast && window.showToast('Trình duyệt chặn phát âm thanh tự động.');
    }
    renderExamView();
  }

  function setExamLocks(locked) {
    window.BK_EXAM_LOCKED = locked;
    document.body.classList.toggle('exam-locked', locked);
    if (window.BK_PIXEL) window.BK_PIXEL.setExamLocked(locked);
    if (window.BK_MOBS) window.BK_MOBS.setExamLocked(locked);
    if (locked && window.closeSmartHighlight) window.closeSmartHighlight();
  }

  function startExam(presetId) {
    const presets = window.BK_DATA?.problems?.examPresets || [];
    const preset = presets.find((p) => p.id === presetId) || presets[0];
    if (!preset) return;

    activeExam = preset;
    remainingSec = preset.durationMinutes * 60;
    examEndTime = Date.now() + remainingSec * 1000;
    alerted20 = false;
    alerted5 = false;
    examResult = null;
    answers = {};
    // Keep ASMR off by default when entering exam lock; user may still toggle it manually via #btn-asmr
    stopAsmrAudio();
    setExamLocks(true);

    if (timerId) clearInterval(timerId);
    timerId = setInterval(() => {
      remainingSec = Math.max(0, Math.ceil((examEndTime - Date.now()) / 1000));
      const clk = document.getElementById('exam-live-clock');
      if (clk) clk.textContent = formatHMS(remainingSec);

      if (!alerted20 && remainingSec <= 20 * 60 && remainingSec > 5 * 60) {
        alerted20 = true;
        window.showToast && window.showToast('⏱ CÒN 20 PHÚT! Tập trung chốt đáp số & kiểm tra đổi đơn vị 10ⁿ.');
      }
      if (!alerted5 && remainingSec <= 5 * 60 && remainingSec > 0) {
        alerted5 = true;
        window.showToast && window.showToast('🚨 CÒN 5 PHÚT! Rà soát kết luận ĐẠT/KHÔNG ĐẠT trước khi nộp bài.');
      }
      if (remainingSec <= 0) {
        submitExam();
      }
    }, 500);

    renderExamView();
  }

  function exitExam() {
    if (timerId) clearInterval(timerId);
    timerId = null;
    activeExam = null;
    setExamLocks(false);
    toggleAsmr(true);
    renderExamView();
  }

  function submitExam() {
    if (!activeExam) return;
    if (timerId) clearInterval(timerId);
    timerId = null;

    const problems = window.BK_DATA?.problems?.problems || [];
    const sys = window.BK_STORE.get().tcvnSystem;
    let totalScore = 0;
    const breakdown = [];

    activeExam.questions.forEach((q, idx) => {
      const prob = problems.find((p) => p.id === q.problemId);
      const step = prob?.steps.find((s) => s.id === q.checkpointStepId);
      const raw = answers[q.checkpointStepId] || '';
      const res = step ? window.evaluateCheckpointValue(raw, step.checkpoint, sys) : { status: 'err', message: '' };
      const earned = res.status === 'ok' ? q.points : (res.status === 'trap' ? q.points * 0.4 : 0);
      totalScore += earned;
      breakdown.push({
        idx: idx + 1,
        points: q.points,
        earned: +earned.toFixed(2),
        status: res.status,
        message: res.message,
        expected: step ? (sys === 'old' ? `${step.checkpoint.answerOld} ${step.checkpoint.unitOld}` : `${step.checkpoint.answerNew} ${step.checkpoint.unitNew}`) : ''
      });
    });

    const passed = totalScore >= 5.0;
    examResult = {
      examTitle: activeExam.title,
      score: +totalScore.toFixed(2),
      passed,
      breakdown,
      timeUsedMin: Math.max(1, Math.round((activeExam.durationMinutes * 60 - remainingSec) / 60)),
      date: new Date().toLocaleString('vi-VN')
    };

    const st = window.BK_STORE.get();
    activeExam = null;
    setExamLocks(false);
    toggleAsmr(true);
    window.BK_STORE.update({
      counters: { ...st.counters, examsCompleted: (st.counters.examsCompleted || 0) + 1 },
      examHistory: [examResult, ...(st.examHistory || [])].slice(0, 8)
    }, 'exam-submit');
    renderExamView();
  }

  function formatHMS(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function renderExamView() {
    const root = document.getElementById('exam-root');
    if (!root) return;
    const st = window.BK_STORE.get();
    const presets = window.BK_DATA?.problems?.examPresets || [];
    const problems = window.BK_DATA?.problems?.problems || [];

    if (!activeExam) {
      const suggestPaper = !(st.mode === 'light' && st.theme === 'vintage-paper');
      root.innerHTML = `
        <div class="card" style="margin-bottom:16px;">
          <div class="card-header">
            <h2 class="card-title">${window.BK_ICON('shield')} Chế độ Phòng thi Tự luận (Open-Book 60' / 90')</h2>
            <span class="badge badge-danger">Khóa Smart Highlight · Khóa Gợi ý · Tắt nền động</span>
          </div>
          <p style="margin:0 0 12px; color:var(--text-secondary); font-size:13.5px;">
            Mô phỏng áp lực phòng thi Bách Khoa TP.HCM: tự bấm máy tính tay, tra phao giấy A4 và nhập đáp số cuối của từng câu. Hệ thống tự động nhắc mốc <strong>còn 20 phút</strong>, <strong>còn 5 phút</strong> và đóng dấu <strong>QC Stamp</strong> khi nộp bài.
          </p>
          ${suggestPaper ? `
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; padding:10px 12px; border-radius:8px; background:var(--eng-weld-bg); border:1px solid var(--eng-weld); margin-bottom:14px;">
              <span style="font-size:12.5px; color:var(--eng-weld-ink);">
                <strong>💡 Đề xuất phòng thi:</strong> Chuyển sang theme <em>Sách Giáo Trình Bách Khoa (Vintage Paper)</em> nền giấy ngà chống chói khi thi thử?
              </span>
              <button class="btn btn-sm btn-primary" id="btn-switch-paper">Bật Vintage Paper ngay</button>
            </div>
          ` : ''}
          <div class="grid-2">
            ${presets.map((p) => `
              <div class="card" style="background:var(--bg-elevated);">
                <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                  <span class="badge ${p.durationMinutes <= 60 ? 'badge-danger' : 'badge-tension'}">⏱ ${p.durationMinutes}' · ${p.durationMinutes} PHÚT</span>
                  <span class="badge">${p.questions.length} câu</span>
                </div>
                <h3 style="margin:8px 0 4px; font-size:15.5px;">${esc(p.title)}</h3>
                <p style="margin:0 0 12px; font-size:12.5px; color:var(--text-secondary);">${esc(p.subtitle)}</p>
                <ul style="margin:0 0 14px; padding-left:18px; font-size:12.5px; color:var(--text-primary);">
                  ${p.questions.map((q) => `<li style="margin-bottom:4px;">${esc(q.prompt.length > 92 ? q.prompt.slice(0, 92) + '...' : q.prompt)}</li>`).join('')}
                </ul>
                <button class="btn btn-primary" data-start-exam="${esc(p.id)}">Bắt đầu làm đề ${p.durationMinutes}'</button>
              </div>
            `).join('')}
          </div>
        </div>

        ${examResult ? `
          <div class="card no-vibrate" style="margin-bottom:16px; border-color:${examResult.passed ? 'var(--eng-pass)' : 'var(--eng-danger)'};">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:16px; flex-wrap:wrap;">
              <div>
                <span class="badge">KẾT QUẢ KIỂM ĐỊNH BÀI THI</span>
                <h3 style="margin:6px 0;">${examResult.examTitle}</h3>
                <p style="margin:0; font-size:14px;">Điểm quy đổi: <strong style="font-size:20px; color:var(--accent-primary);">${examResult.score} / 10</strong> · Thời gian làm: ${examResult.timeUsedMin} phút</p>
              </div>
              <div class="qc-stamp ${examResult.passed ? '' : 'fail'}">
                <span style="font-size:11px;">HCMUT · CI2133</span>
                <span style="font-size:14px; margin:4px 0;">${examResult.passed ? 'ĐẠT YÊU CẦU' : 'CẦN GIA CƯỜNG'}</span>
                <span style="font-size:12px;">${examResult.passed ? '(PASS)' : '(RE-CHECK)'}</span>
              </div>
            </div>
            <div style="margin-top:14px; display:flex; flex-direction:column; gap:8px;">
              ${examResult.breakdown.map((b) => `
                <div style="padding:10px 12px; border-radius:8px; background:var(--bg-elevated); border-left:3px solid ${b.status === 'ok' ? 'var(--eng-pass)' : b.status === 'trap' ? 'var(--eng-weld)' : 'var(--eng-danger)'};">
                  <strong>Câu ${b.idx} (${b.earned}/${b.points} đ):</strong> Đáp số chuẩn <code>${b.expected}</code> — ${b.message}
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${(st.examHistory && st.examHistory.length) ? `
          <div class="card">
            <h3 class="card-title" style="margin-bottom:10px;">Lịch sử thi thử gần đây</h3>
            <div class="table-wrap">
              <table class="eng-table">
                <thead><tr><th>Thời điểm</th><th>Đề thi</th><th>Điểm</th><th>Trạng thái</th></tr></thead>
                <tbody>
                  ${st.examHistory.map((h) => `
                    <tr>
                      <td>${h.date}</td>
                      <td>${h.examTitle}</td>
                      <td><strong>${h.score}/10</strong></td>
                      <td><span class="badge ${h.passed ? 'badge-pass' : 'badge-danger'}">${h.passed ? 'PASS' : 'RE-CHECK'}</span></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        ` : ''}
      `;

      root.querySelector('#btn-switch-paper')?.addEventListener('click', () => {
        window.BK_STORE.update({ mode: 'light', theme: 'vintage-paper', lastLightTheme: 'vintage-paper' }, 'theme');
      });
      root.querySelectorAll('[data-start-exam]').forEach((b) => {
        b.addEventListener('click', () => startExam(b.getAttribute('data-start-exam')));
      });
      return;
    }

    // Active Exam Room UI
    const isOld = st.tcvnSystem === 'old';
    root.innerHTML = `
      <div class="card no-vibrate" style="margin-bottom:14px; border-color:var(--eng-danger);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <span class="badge badge-danger">🔒 ĐANG TRONG PHÒNG THI — ĐÃ KHÓA TRỢ GIÚP & NỀN ĐỘNG</span>
            <h2 style="margin:6px 0 0; font-size:17px;">${activeExam.title}</h2>
          </div>
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <span id="exam-live-clock" class="pomo-clock" style="font-size:28px;">${formatHMS(remainingSec)}</span>
            <button class="btn btn-sm ${asmrRunning ? 'btn-pass' : ''}" id="btn-asmr">${window.BK_ICON('volume')} ${asmrRunning ? 'Tắt ASMR' : 'ASMR Giảng đường'}</button>
            <button class="btn btn-primary btn-sm" id="btn-submit-exam">Nộp bài & Đóng dấu QC</button>
            <button class="btn btn-danger btn-sm" id="btn-exit-exam">Thoát phòng thi</button>
          </div>
        </div>
      </div>

      <div style="display:flex; flex-direction:column; gap:14px;">
        ${activeExam.questions.map((q, idx) => {
          const prob = problems.find((p) => p.id === q.problemId);
          const step = prob?.steps.find((s) => s.id === q.checkpointStepId);
          const unit = step ? (isOld ? step.checkpoint.unitOld : step.checkpoint.unitNew) : '';
          const shortRef = q.paperRef ? String(q.paperRef).split('#')[0].trim().toUpperCase() : '';
          const refChip = shortRef
            ? `<span class="paper-ref-chip" data-tier="${sheetTier(shortRef)}" style="${window.BK_EXAM_LOCKED ? 'pointer-events:none;' : ''}" aria-disabled="true" title="Tra trên tập tài liệu giấy A4 đã in">📄 Tra tờ ${esc(shortRef)}</span>`
            : '';
          const statement = prob ? (isOld ? prob.statementOld : prob.statementNew) : '';
          return `
            <div class="card no-vibrate">
              <div class="card-header">
                <h3 class="card-title">Câu ${idx + 1} (${q.points} điểm)</h3>
                <span style="display:inline-flex; align-items:center; gap:8px; flex-wrap:wrap;">
                  ${refChip}
                  <span class="badge">Hệ ${isOld ? 'daN/cm²' : 'TCVN 5575:2012 (kN-cm)'}</span>
                </span>
              </div>
              <p style="margin:0 0 10px; font-size:14px; line-height:1.65;">${q.prompt}</p>
              ${statement ? `<p style="margin:0 0 10px; font-size:13px; color:var(--text-secondary);">${statement}</p>` : ''}
              <div class="checkpoint-bar">
                <label style="font-size:13px; font-weight:700;">Đáp số chốt cuối (${step?.checkpoint.label || ''}):</label>
                <input type="text" inputmode="decimal" class="checkpoint-input" data-exam-ans="${q.checkpointStepId}" value="${answers[q.checkpointStepId] || ''}" placeholder="Nhập kết quả..."/>
                <span style="font-family:var(--font-mono); font-size:12.5px; color:var(--text-secondary);">${unit}</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    root.querySelector('#btn-asmr')?.addEventListener('click', () => toggleAsmr(false));
    root.querySelector('#btn-submit-exam')?.addEventListener('click', submitExam);
    root.querySelector('#btn-exit-exam')?.addEventListener('click', exitExam);
    root.querySelectorAll('[data-exam-ans]').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        answers[inp.getAttribute('data-exam-ans')] = e.target.value;
      });
    });
  }

  window.renderExamView = renderExamView;
  window.startExamById = startExam;
})();
