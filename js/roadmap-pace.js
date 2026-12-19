/* ==========================================================================
   BK-STEEL SPRINT — PACE-BASED ROADMAP ENGINE (no fixed calendar dates)
   Many users start on different days, so the roadmap is a list of 20 shared study modules.
   Each pace (⚡ 1 Ngày · 🎯 2 Ngày · 🏆 3 Ngày · 🚶 Vừa phải · 🐢 Chậm & chắc · 🌙 One Night) picks
   modules + minutes; the engine packs them into "Ngày học 1, 2, …" (or "Chặng" for One Night)
   from the daily budget. Only the countdown to the exam (23/12) uses the real calendar.

   - Start level factor (weak ×1.3 / mid ×1.0 / good ×0.8) scales knowledge modules; mock exams
     ("fixed") keep their real duration.
   - Progress is stored per MODULE (completedTasks["mod-mXX"]), so switching pace never loses
     progress. Problem modules auto-complete when that problem is fully solved.
   - Wall-clock time = study time × 1.2 (Pomodoro breaks 5' per 25').
   ========================================================================== */

(function () {
  const BREAK_FACTOR = 1.2;
  const MIN_DAILY_MINS = 480; // Tối thiểu 8 giờ học ròng/ngày
  const PACE_ORDER = ['sprint1', 'sprint2', 'sprint3'];
  const DEPTH_ORDER = ['sprint3', 'sprint2', 'sprint1'];
  const LEGACY_PACE_MAP = { slow: 'sprint3', steady: 'sprint3', crash: 'sprint3', fast: 'sprint2', night: 'sprint1' };

  const rm = () => (window.BK_DATA && window.BK_DATA.roadmap) || {};
  const round5 = (m) => Math.max(5, Math.round(m / 5) * 5);

  function getPace(id) {
    const mapped = LEGACY_PACE_MAP[id] || id;
    const paces = rm().paces || [];
    return paces.find((p) => p.id === mapped) || paces.find((p) => p.id === 'sprint3') || paces[0];
  }

  function startFactor(state) {
    const lv = (rm().startLevels || []).find((l) => l.id === (state && state.startLevel));
    return lv ? lv.factor : 1;
  }

  function isModuleDone(mod, state) {
    if (!state) return false;
    if (state.completedTasks && state.completedTasks['mod-' + mod.id]) return true;
    if (mod.problemId && window.BK_STORE && typeof window.BK_STORE.isProblemSolved === 'function') {
      return window.BK_STORE.isProblemSolved(mod.problemId);
    }
    return false;
  }

  function isAutoDone(mod, state) {
    return !!(mod.problemId && !(state.completedTasks || {})['mod-' + mod.id] &&
      window.BK_STORE && window.BK_STORE.isProblemSolved(mod.problemId));
  }

  // Modules of a pace with minutes adjusted for the start level
  function paceModules(paceId, state) {
    const f = startFactor(state);
    return (rm().modules || [])
      .filter((m) => m.mins && m.mins[paceId] != null)
      .map((m) => ({
        mod: m,
        mins: m.fixed ? m.mins[paceId] : round5(m.mins[paceId] * f),
        done: isModuleDone(m, state),
        auto: isAutoDone(m, state)
      }));
  }

  // Greedy packing into days of `budget` minutes. Mock exams are never split; no fragments < 15'.
  function pack(items, budget) {
    const days = [];
    let cur = null;
    const newDay = () => { cur = { pieces: [], total: 0 }; days.push(cur); };
    newDay();
    items.forEach((it) => {
      let left = it.mins;
      const parts = [];
      if (it.mod.fixed && cur.total > 0 && left > budget - cur.total) newDay();
      while (left > 0) {
        let room = budget - cur.total;
        if (room < 15 && cur.total > 0) { newDay(); room = budget; }
        let take = it.mod.fixed ? left : Math.min(left, room);
        if (!it.mod.fixed && left - take > 0 && left - take < 15) take = left;   // no tiny tail
        const piece = { item: it, mins: take };
        cur.pieces.push(piece);
        cur.total += take;
        left -= take;
        parts.push(piece);
        if (left > 0) newDay();
      }
      parts.forEach((p, i) => { p.part = i + 1; p.parts = parts.length; });
    });
    return days.filter((d) => d.pieces.length);
  }

  function dailyBudget(pace, state, totalMins) {
    const o = state && state.dailyMinsOverride;
    if (o && o >= MIN_DAILY_MINS) return o;
    const base = Math.max(MIN_DAILY_MINS, pace.dailyMins || MIN_DAILY_MINS);
    if (pace.sprint && pace.targetDays && totalMins) {
      // Keep sprint1/2/3 cleanly packed into 1/2/3 days with minimum 8h/day
      const targetPerDay = Math.ceil(totalMins / pace.targetDays / 5) * 5;
      return Math.max(base, targetPerDay);
    }
    return base;
  }

  function plan(state, paceId) {
    // No explicit choice yet → follow the advisor's recommendation (compare() always passes an id)
    const pace = getPace(paceId || (state && state.pace) || compare(state).recommended);
    const items = paceModules(pace.id, state);
    const totalMins = items.reduce((s, i) => s + i.mins, 0);
    let budget = dailyBudget(pace, state, totalMins);
    let days = pack(items, budget);
    // If default sprint budget spills by a tiny fixed-exam remainder, expand budget gently to keep exact 1/2/3 days
    if (pace.sprint && pace.targetDays && !(state && state.dailyMinsOverride)) {
      let guard = 0;
      while (days.length > pace.targetDays && guard < 12) {
        budget += 15;
        days = pack(items, budget);
        guard++;
      }
    }
    const doneMins = items.filter((i) => i.done).reduce((s, i) => s + i.mins, 0);
    const remaining = items.filter((i) => !i.done);
    const remainingMins = totalMins - doneMins;
    const remainingDays = remaining.length ? pack(remaining, budget).length : 0;
    const nextDayIdx = days.findIndex((d) => d.pieces.some((p) => !p.item.done));
    return {
      pace,
      items,
      days,
      budget,
      totalMins,
      doneMins,
      remainingMins,
      remainingDays,
      pct: totalMins ? Math.round((doneMins / totalMins) * 100) : 0,
      nextDayIdx,
      wallMins: Math.round(totalMins * BREAK_FACTOR)
    };
  }

  function progressPct(state, paceId) {
    return plan(state, paceId).pct;
  }

  // Whole days left until the exam morning (23/12 08:00); rolls to next year after the exam
  function daysLeft() {
    const course = rm().course || {};
    const mon = (course.examMonth || 12) - 1;
    const day = course.examDay || 23;
    const now = new Date();
    let target = new Date(now.getFullYear(), mon, day, 8, 0, 0);
    if (now > target) target = new Date(now.getFullYear() + 1, mon, day, 8, 0, 0);
    return Math.floor((target - now) / 86400000);
  }

  // Comparison of every pace for the advisor (uses the user's hours/day when set)
  function compare(state) {
    const left = daysLeft();
    const rows = PACE_ORDER.map((id) => {
      const p = plan(state, id);
      const avail = p.pace.sprint ? Math.max(1, left) : Math.max(0, left - 1);
      const fits = p.pace.night ? left >= 0 : p.days.length <= avail;
      return {
        pace: p.pace,
        totalMins: p.totalMins,
        wallMins: p.wallMins,
        days: p.pace.night ? 1 : p.days.length,
        sessions: p.days.length,
        budget: p.budget,
        fits
      };
    });
    // Recommend the deepest pace that still fits
    const byId = {};
    rows.forEach((r) => { byId[r.pace.id] = r; });
    const recId = DEPTH_ORDER.find((id) => byId[id] && byId[id].fits) || 'sprint1';
    const rec = byId[recId] || rows[0];
    return { rows, recommended: rec.pace.id, daysLeft: left };
  }

  function fmtMins(m) {
    m = Math.round(m);
    if (m < 60) return `${m} phút`;
    const h = Math.floor(m / 60);
    const r = m % 60;
    return r ? `${h}h${String(r).padStart(2, '0')}` : `${h} giờ`;
  }

  window.BK_ROADMAP = { plan, compare, progressPct, daysLeft, fmtMins, getPace, isModuleDone, BREAK_FACTOR, MIN_DAILY_MINS, PACE_ORDER };
})();
