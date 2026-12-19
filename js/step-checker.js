/* ==========================================================================
   BK-STEEL SPRINT — STEP-BY-STEP ESSAY SELF-CHECKER & 10^n TRAP DETECTOR
   ========================================================================== */

(function () {
  // Detect exact 10^n scaling mistakes (10, 100, 1000, 10000 or 0.1, 0.01, 0.001, 0.0001)
  function detectPowerOfTenError(userVal, expected) {
    if (!expected || userVal <= 0 || expected <= 0) return null;
    const ratio = userVal / expected;
    const powers = [
      { mult: 10, label: '×10 (lệch 1 bậc 10¹: cm ↔ mm hoặc kN/cm² ↔ MPa)' },
      { mult: 100, label: '×100 (lệch 10²: kN·m ↔ kN·cm hoặc kN/cm² ↔ daN/cm²)' },
      { mult: 1000, label: '×1000 (lệch 10³: Bảng D.8 ghi φ×1000 hoặc m ↔ mm)' },
      { mult: 10000, label: '×10⁴ (lệch 10⁴: kN·m ↔ daN·cm)' },
      { mult: 0.1, label: '÷10 (lệch 10⁻¹: MPa ↔ kN/cm² hoặc mm ↔ cm)' },
      { mult: 0.01, label: '÷100 (lệch 10⁻²: quên đổi kN·m × 100 → kN·cm hoặc kN ↔ daN)' },
      { mult: 0.001, label: '÷1000 (lệch 10⁻³)' },
      { mult: 0.0001, label: '÷10⁴ (lệch 10⁻⁴)' }
    ];
    for (const p of powers) {
      if (Math.abs(ratio - p.mult) / p.mult <= 0.03) {
        return p;
      }
    }
    return null;
  }

  function getPaperTier(ref) {
    const m = String(ref || '').match(/^T(\d{2})-/);
    const n = m ? Number(m[1]) : 1;
    if (n <= 2) return '1';
    if (n <= 6) return '2';
    if (n <= 8) return '3';
    if (n === 9) return '4';
    if (n <= 13) return '5';
    return '6';
  }

  window.BK_STEP_DRAFTS = window.BK_STEP_DRAFTS || {};

  // Last rendered unlock index per render, to detect a locked → unlocked transition
  // (checkpoint pass, "Mở khóa bước này", Space) and play the glass-shatter reveal.
  // First render, problem switch and TCVN toggle only record it — no shatter, no store writes.
  let lastUnlock = null;

  window.evaluateCheckpointValue = function (rawInput, checkpoint, tcvnSystem) {
    const cleaned = String(rawInput || '').trim().replace(/\s+/g, '').replace(',', '.');
    const val = Number(cleaned);
    if (!cleaned || Number.isNaN(val)) {
      return { status: 'invalid', message: 'Hãy nhập một con số hợp lệ (VD: 68.16 hoặc 240).' };
    }

    const expected = tcvnSystem === 'old' ? checkpoint.answerOld : checkpoint.answerNew;
    const unit = tcvnSystem === 'old' ? checkpoint.unitOld : checkpoint.unitNew;
    const tol = (checkpoint.tolerancePct || 1.5) / 100;
    const relErr = Math.abs(val - expected) / Math.max(Math.abs(expected), 1e-9);

    if (relErr <= tol) {
      return {
        status: 'ok',
        expected,
        unit,
        message: `✓ CHÍNH XÁC! Đáp số chuẩn = ${expected} ${unit} (sai số ${(relErr * 100).toFixed(2)}% ≤ ${checkpoint.tolerancePct}%). Đã xiết chặt bu lông & mở bước tiếp theo!`
      };
    }

    const trap = detectPowerOfTenError(Math.abs(val), Math.abs(expected));
    if (trap) {
      return {
        status: 'trap',
        expected,
        unit,
        message: `⚠ ĐÚNG HƯỚNG NHƯNG QUÊN ĐỔI ĐƠN VỊ (${trap.label})! ${checkpoint.unitTrapHint || ''} → Lật tờ T01-A để soi bảng đổi 10ⁿ!`
      };
    }

    return {
      status: 'err',
      expected,
      unit,
      message: `✕ Chưa khớp (sai lệch ${(relErr * 100).toFixed(1)}%). Kiểm tra lại công thức/số liệu ở hệ ${tcvnSystem === 'old' ? 'TCVN 5575-91 (daN/cm²)' : 'TCVN 5575:2012 (kN-cm)'} hoặc bấm H để xem gợi ý.`
    };
  };

  window.renderPracticeView = function () {
    const state = window.BK_STORE.get();
    const problems = window.BK_DATA?.problems?.problems || [];
    const problem = problems.find((p) => p.id === state.activeProblemId) || problems[0];
    if (!problem) return;

    // 1. Problem Selector Tabs
    const pillsEl = document.getElementById('problem-pills');
    if (pillsEl) {
      pillsEl.innerHTML = problems.map((p) => {
        const solved = window.BK_STORE.isProblemSolved(p.id);
        return `<button class="problem-pill ${p.id === problem.id ? 'active' : ''}" data-pid="${p.id}">
          <span>${p.code} · Ch.${p.chapter}</span>
          <span>${p.pillar}</span>
          ${solved ? '<span class="badge badge-pass">✓</span>' : ''}
        </button>`;
      }).join('');

      pillsEl.querySelectorAll('.problem-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          window.BK_STORE.update({ activeProblemId: btn.getAttribute('data-pid') }, 'problem');
        });
      });
    }

    // 2. Left column: Statement + Smart Highlight + Tap Chips + Interactive SVG
    const stmtBox = document.getElementById('problem-statement-card');
    if (stmtBox) {
      const isOld = state.tcvnSystem === 'old';
      const rawStmt = isOld ? problem.statementOld : problem.statementNew;
      const decorated = window.decorateStatementWithTokens(rawStmt, problem.highlightableTokens);
      const seenGlossary = new Set();
      const visibleTokens = (problem.highlightableTokens || []).filter((tk) => {
        if (!rawStmt.includes(tk.text)) return false;
        if (seenGlossary.has(tk.glossaryId)) return false;
        seenGlossary.add(tk.glossaryId);
        return true;
      });
      const chipsHtml = visibleTokens.map((tk) =>
        `<button class="tap-chip" data-glossary="${tk.glossaryId}">🔍 ${tk.text}</button>`
      ).join('');

      stmtBox.innerHTML = `
        <div class="card-header">
          <div>
            <span class="badge">Chương ${problem.chapter} · ${problem.difficulty}</span>
            <span class="badge badge-weld">⏱ ~${problem.estimatedMinutes} phút</span>
          </div>
          <span class="badge ${isOld ? 'badge-weld' : 'badge-tension'}">
            ${isOld ? 'Hệ Sách cũ (daN/cm², R, J, F)' : 'Hệ TCVN 5575:2012 (kN-cm, f, I, A)'}
          </span>
        </div>
        <h2 style="margin:0 0 8px; font-size:17px;">${problem.title}</h2>
        <p style="margin:0 0 8px; font-size:12px; color:var(--text-secondary);">Nguồn chuẩn hóa: ${problem.examRef}</p>
        <div class="smart-hl-zone no-vibrate" style="font-size:14.5px; line-height:1.7;">
          ${decorated}
        </div>
        <div class="tap-chips-bar" title="Chạm nhanh từ khóa để soi thông số (tối ưu cho Mobile & Tablet)">
          <span style="font-size:11.5px; color:var(--text-secondary); align-self:center;">Soi nhanh:</span>
          ${chipsHtml}
        </div>
      `;
    }

    const svgBox = document.getElementById('problem-svg-stage');
    if (svgBox) {
      window.renderProblemSvg(svgBox, problem);
    }

    // 3. Right column: Step-by-Step Self-Checker
    const stepsWrap = document.getElementById('problem-steps-wrap');
    if (!stepsWrap) return;

    const unlockedIdx = state.unlockedSteps[problem.id] ?? 0;
    const isOld = state.tcvnSystem === 'old';
    const allSolved = window.BK_STORE.isProblemSolved(problem.id);

    const prevUnlock = lastUnlock;
    lastUnlock = { pid: problem.id, idx: unlockedIdx };
    const glassFrom = (prevUnlock && prevUnlock.pid === problem.id && unlockedIdx > prevUnlock.idx &&
      window.BK_GLASS && window.BK_GLASS.effectsAllowed())
      ? prevUnlock.idx + 1
      : Infinity;

    const stepsHtml = problem.steps.map((step, idx) => {
      const isLocked = idx > unlockedIdx;
      const isPassed = state.passedCheckpoints[step.id] !== undefined;
      const cp = step.checkpoint;
      const expectedUnit = isOld ? cp.unitOld : cp.unitNew;
      const savedVal = state.passedCheckpoints[step.id] ?? (window.BK_STEP_DRAFTS[step.id] ?? '');

      let formulasHtml = '';
      if (state.tcvnCompare) {
        formulasHtml = `
          <div class="grid-2" style="gap:10px;">
            <div class="formula-box">
              <div style="font-size:11px; font-weight:700; color:var(--accent-primary); margin-bottom:4px;">TCVN 5575:2012 (kN-cm / MPa)</div>
              ${window.renderTex(step.formulaNew, true)}
            </div>
            <div class="formula-box" style="border-left-color: var(--eng-weld);">
              <div style="font-size:11px; font-weight:700; color:var(--eng-weld-ink); margin-bottom:4px;">Sách BT cũ (daN/cm², R, J, F)</div>
              ${window.renderTex(step.formulaOld, true)}
            </div>
          </div>
        `;
      } else {
        formulasHtml = `<div class="formula-box">${window.renderTex(isOld ? step.formulaOld : step.formulaNew, true)}</div>`;
      }

      const customCardId = `custom-${step.id}`;
      const isPinned = window.BK_STORE.isPinned(customCardId);

      const examLocked = !!window.BK_EXAM_LOCKED;
      const paperCode = step.paperRef ? step.paperRef.split('#')[0] : '';
      const paperChipHtml = step.paperRef
        ? (examLocked
            ? `<span class="paper-ref-chip" data-tier="${getPaperTier(step.paperRef)}" title="Đang khóa phòng thi" style="cursor:default; opacity:0.75;">📄 ${paperCode}</span>`
            : `<button type="button" class="paper-ref-chip" data-open-paper="${step.paperRef}" data-tier="${getPaperTier(step.paperRef)}" title="${step.paperLabel || `Mở tờ ${paperCode}`}">📄 Lật ${paperCode}</button>`)
        : '';

      return `
        <div class="step-card no-vibrate ${isLocked ? 'locked' : ''} ${isPassed ? 'passed' : ''} ${idx >= glassFrom && !isLocked ? 'glass-pending' : ''}" data-step-idx="${idx}" data-step-id="${step.id}">
          <div class="card-header" style="margin-bottom:6px;">
            <div style="display:flex; align-items:center; gap:8px;">
              <span class="bolt-lock-icon ${isPassed ? 'bolt-snapped' : ''}" title="${isPassed ? 'Đã khóa chặt bu lông (Chốt đúng)' : 'Chưa chốt số'}">
                ${window.BK_ICON('bolt')}
              </span>
              <h3 class="card-title" style="font-size:14.5px;">${step.title}</h3>
            </div>
            <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
              ${paperChipHtml}
              ${examLocked ? '' : `<button class="btn btn-sm" data-hint-btn="${step.id}" title="Xem gợi ý (Phím H)">💡 Gợi ý</button>`}
              <button class="btn btn-sm ${isPinned ? 'btn-pass' : ''}" data-pin-step="${step.id}" title="Ghim công thức vào Phao A4">
                ${window.BK_ICON('pin')} ${isPinned ? 'Đã ghim' : 'Ghim A4'}
              </button>
            </div>
          </div>

          <div class="step-lock-overlay">
            <span>🔒 Hoàn thành ô Chốt số ở Bước ${idx} để mở màn sương bước này (hoặc bấm <strong>Space</strong>).</span>
            ${examLocked ? '' : `<button class="btn btn-sm btn-primary" data-force-unlock="${idx}">Mở khóa bước này</button>`}
          </div>

          <div class="step-body">
            <p style="margin:4px 0 8px; font-size:13.5px; color:var(--text-secondary);">${step.explanation}</p>
            <div class="step-hint-box" id="hint-${step.id}" style="display:none; padding:8px 10px; border-radius:7px; background:var(--eng-weld-bg); color:var(--eng-weld-ink); font-size:12.5px; margin-bottom:8px;">
              <strong>Gợi ý bấm máy:</strong> ${step.hint}
            </div>
            ${formulasHtml}

            <div class="checkpoint-bar">
              <label for="cp-${step.id}" style="font-size:12.5px; font-weight:700; flex:1 1 180px;">
                🎯 ${cp.label}:
              </label>
              <input
                type="text"
                inputmode="decimal"
                id="cp-${step.id}"
                class="checkpoint-input"
                placeholder="Nhập số..."
                value="${savedVal}"
              />
              <span style="font-family:var(--font-mono); font-size:12px; color:var(--text-secondary); min-width:52px;">${expectedUnit}</span>
              <button class="btn btn-primary btn-sm" data-check-step="${step.id}">Chốt số</button>
              ${examLocked ? '' : `<button class="btn btn-sm" data-fill-ans="${step.id}" title="Tự điền đáp số để kiểm tra nhanh">Xem đáp số</button>`}
              <div class="checkpoint-feedback ${isPassed ? 'show ok' : ''}" id="fb-${step.id}">
                ${isPassed ? `✓ Đã chốt đúng (${isOld ? cp.answerOld : cp.answerNew} ${expectedUnit}).` : ''}
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const verdictCard = `
      <div class="card no-vibrate" style="border-color: ${problem.verdict === 'PASS' ? 'var(--eng-pass)' : 'var(--eng-danger)'}; ${allSolved ? '' : 'opacity:0.65;'}">
        <div class="card-header" style="margin-bottom:6px;">
          <span class="badge ${problem.verdict === 'PASS' ? 'badge-pass' : 'badge-danger'}">
            KẾT LUẬN KỸ THUẬT: ${problem.verdictLabel}
          </span>
          ${allSolved ? '<span class="badge badge-pass">✓ Đã hoàn thành toàn bài</span>' : '<span class="badge">Hoàn tất các ô Chốt số để xác nhận</span>'}
        </div>
        <p style="margin:0; font-size:13.5px; color:var(--text-primary);">${problem.remediation}</p>
      </div>
    `;

    stepsWrap.innerHTML = stepsHtml + verdictCard;

    // "Bung kính": shatter the frosted glass over each freshly unlocked step (staggered)
    stepsWrap.querySelectorAll('.step-card.glass-pending').forEach((card, i) => {
      setTimeout(() => window.BK_GLASS.shatter(card), i * 140);
    });

    // Bind events inside steps
    stepsWrap.querySelectorAll('[data-open-paper]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.BK_EXAM_LOCKED) return;
        const ref = btn.getAttribute('data-open-paper');
        if (typeof window.openPaperRef === 'function') {
          window.openPaperRef(ref);
        }
      });
    });

    stepsWrap.querySelectorAll('[data-hint-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sid = btn.getAttribute('data-hint-btn');
        const el = document.getElementById(`hint-${sid}`);
        if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
      });
    });

    stepsWrap.querySelectorAll('[data-force-unlock]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-force-unlock'));
        const cur = window.BK_STORE.get().unlockedSteps;
        window.BK_STORE.update({ unlockedSteps: { ...cur, [problem.id]: Math.max(cur[problem.id] || 0, idx) } }, 'unlock');
      });
    });

    stepsWrap.querySelectorAll('[data-pin-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sid = btn.getAttribute('data-pin-step');
        const step = problem.steps.find((s) => s.id === sid);
        if (!step) return;
        const stNow = window.BK_STORE.get();
        const texToPin = (stNow.tcvnSystem === 'old' && step.formulaOld) ? step.formulaOld : step.formulaNew;
        const customId = `custom-${step.id}`;
        const list = [...(stNow.customPinnedCards || [])];
        const existsIdx = list.findIndex((c) => c.id === customId);
        if (existsIdx >= 0) list.splice(existsIdx, 1);
        else list.push({
          id: customId,
          title: `${problem.code} — ${step.title}`,
          tag: `Ch.${problem.chapter} · ${stNow.tcvnSystem === 'old' ? 'Sách cũ' : 'TCVN 2012'}`,
          tex: texToPin,
          note: step.explanation
        });
        window.BK_STORE.update({ customPinnedCards: list }, 'pin-step');
        const nowPinned = existsIdx < 0;
        btn.classList.toggle('btn-pass', nowPinned);
        btn.innerHTML = `${window.BK_ICON('pin')} ${nowPinned ? 'Đã ghim' : 'Ghim A4'}`;
        window.showToast(nowPinned ? '📌 Đã ghim công thức vào Phao A4!' : 'Đã gỡ thẻ khỏi Phao A4.');
      });
    });

    stepsWrap.querySelectorAll('[data-fill-ans]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.BK_EXAM_LOCKED) return;
        const sid = btn.getAttribute('data-fill-ans');
        const step = problem.steps.find((s) => s.id === sid);
        if (!step) return;
        const inp = document.getElementById(`cp-${sid}`);
        const ans = window.BK_STORE.get().tcvnSystem === 'old' ? step.checkpoint.answerOld : step.checkpoint.answerNew;
        if (inp) {
          inp.value = ans;
          window.BK_STEP_DRAFTS[sid] = String(ans);
          if (window.BK_GLASS) window.BK_GLASS.burstAnswer(inp);
        }
      });
    });

    function runCheck(sid, idx) {
      const step = problem.steps.find((s) => s.id === sid);
      const inp = document.getElementById(`cp-${sid}`);
      const fb = document.getElementById(`fb-${sid}`);
      if (!step || !inp || !fb) return;

      const curState = window.BK_STORE.get();
      const res = window.evaluateCheckpointValue(inp.value, step.checkpoint, curState.tcvnSystem);
      fb.className = `checkpoint-feedback show ${res.status === 'ok' ? 'ok' : res.status === 'trap' ? 'trap' : 'err'}`;
      fb.textContent = res.message;
      if (res.status === 'trap' && !window.BK_EXAM_LOCKED) {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'paper-ref-chip';
        chip.setAttribute('data-open-paper', 'T01-A#WARN');
        chip.setAttribute('data-tier', '1');
        chip.style.marginLeft = '6px';
        chip.textContent = '📄 Lật T01-A';
        chip.addEventListener('click', () => {
          if (!window.BK_EXAM_LOCKED && typeof window.openPaperRef === 'function') {
            window.openPaperRef('T01-A#WARN');
          }
        });
        fb.appendChild(chip);
        if (step.paperRef && !step.paperRef.startsWith('T01-A')) {
          const stepChip = document.createElement('button');
          stepChip.type = 'button';
          stepChip.className = 'paper-ref-chip';
          stepChip.setAttribute('data-open-paper', step.paperRef);
          stepChip.setAttribute('data-tier', getPaperTier(step.paperRef));
          stepChip.style.marginLeft = '4px';
          stepChip.textContent = `📄 Lật ${step.paperRef.split('#')[0]}`;
          stepChip.addEventListener('click', () => {
            if (!window.BK_EXAM_LOCKED && typeof window.openPaperRef === 'function') {
              window.openPaperRef(step.paperRef);
            }
          });
          fb.appendChild(stepChip);
        }
      }

      if (res.status === 'ok') {
        const wasAlreadyPassed = curState.passedCheckpoints[sid] !== undefined;
        const nextUnlocked = Math.max(curState.unlockedSteps[problem.id] || 0, Math.min(idx + 1, problem.steps.length - 1));
        const passedCheckpoints = { ...curState.passedCheckpoints, [sid]: inp.value.trim() };
        const nextStreak = wasAlreadyPassed ? (curState.counters.checkpointStreak || 0) : (curState.counters.checkpointStreak || 0) + 1;
        const maxStreak = Math.max(curState.counters.maxCheckpointStreak || 0, nextStreak);
        const counters = wasAlreadyPassed
          ? curState.counters
          : {
              ...curState.counters,
              checkpointsPassed: (curState.counters.checkpointsPassed || 0) + 1,
              checkpointStreak: nextStreak,
              maxCheckpointStreak: maxStreak
            };

        const allDoneNow = problem.steps.every((s) => passedCheckpoints[s.id] !== undefined);
        const heatmap = { ...curState.heatmap };
        if (allDoneNow && problem.heatmapId) {
          heatmap[problem.heatmapId] = 'green';
        } else if (problem.heatmapId && heatmap[problem.heatmapId] === 'red') {
          heatmap[problem.heatmapId] = 'yellow';
        }

        delete window.BK_STEP_DRAFTS[sid];
        window.BK_STORE.update({
          passedCheckpoints,
          unlockedSteps: { ...curState.unlockedSteps, [problem.id]: nextUnlocked },
          counters,
          heatmap
        }, 'checkpoint-pass');
      } else if (res.status === 'trap' || res.status === 'err') {
        // Reset consecutive streak on wrong answer without re-rendering practice view
        window.BK_STORE.update({
          counters: { ...curState.counters, checkpointStreak: 0 }
        }, 'counter');
      }
    }

    stepsWrap.querySelectorAll('[data-check-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sid = btn.getAttribute('data-check-step');
        const idx = problem.steps.findIndex((s) => s.id === sid);
        runCheck(sid, idx);
      });
    });

    stepsWrap.querySelectorAll('.checkpoint-input').forEach((inp) => {
      inp.addEventListener('input', () => {
        const sid = inp.id.replace('cp-', '');
        window.BK_STEP_DRAFTS[sid] = inp.value;
      });
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const sid = inp.id.replace('cp-', '');
          const idx = problem.steps.findIndex((s) => s.id === sid);
          runCheck(sid, idx);
        }
      });
    });
  };
})();
