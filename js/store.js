/* ==========================================================================
   BK-STEEL SPRINT — LOCAL-FIRST PERSISTENT STORE & BADGE ENGINE
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'bk_steel_sprint_state_v1';

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function buildDefaultState() {
    const data = window.BK_DATA || {};
    const heatmap = {};
    (data.roadmap?.heatmapTopics || []).forEach((t) => {
      heatmap[t.id] = t.defaultStatus || 'yellow';
    });

    const pinnedIds = (data.cheatSheet?.presets || [])
      .filter((p) => p.pinnedByDefault)
      .map((p) => p.id);

    return {
      mode: 'dark',
      theme: 'cyber-pixel',
      lastDarkTheme: 'cyber-pixel',
      lastLightTheme: 'cyber-pixel',
      fxEnabled: true,
      mobsEnabled: true,
      focusMode: false,
      tcvnSystem: 'new',       // 'new' (TCVN 5575:2012) | 'old' (TCVN 5575-91)
      tcvnCompare: false,      // side-by-side comparison toggle
      activeTab: 'roadmap',    // roadmap | practice | widgets | exam | cheatsheet | bridge
      level: 'forgot-formula',   // legacy (16-day roadmap), kept for old saves
      pace: null,                // sprint1 | sprint2 | sprint3 | steady | slow | night (legacy fast/crash supported); null = follow advisor
      startLevel: 'mid',         // weak | mid | good → time factor 1.3 / 1.0 / 0.8
      dailyMinsOverride: null,   // user's own minutes per day (null = pace default)
      completedTasks: {},
      heatmap,
      activeProblemId: 'P1',
      unlockedSteps: { P1: 0, P2: 0, P3: 0, P4: 0, P5: 0, P6: 0, P7: 0, P8: 0, P9: 0 },
      passedCheckpoints: {},
      pinnedIds,
      customPinnedCards: [],
      streak: { count: 1, lastDate: todayStr() },
      counters: {
        inspectCount: 0,
        checkpointsPassed: 0,
        checkpointStreak: 0,
        maxCheckpointStreak: 0,
        examsCompleted: 0,
        cheersSent: 0,
        pomodorosDone: 0,
        mobsLifted: 0
      },
      unlockedBadges: [],
      examHistory: []
    };
  }

  function loadState() {
    const def = buildDefaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      return {
        ...def,
        ...parsed,
        heatmap: { ...def.heatmap, ...(parsed.heatmap || {}) },
        unlockedSteps: { ...def.unlockedSteps, ...(parsed.unlockedSteps || {}) },
        counters: { ...def.counters, ...(parsed.counters || {}) },
        streak: { ...def.streak, ...(parsed.streak || {}) }
      };
    } catch (_) {
      return def;
    }
  }

  class Store {
    constructor() {
      this.state = loadState();
      this.listeners = new Set();
      this.touchStreak();
    }

    get() {
      return this.state;
    }

    save() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      } catch (_) {}
    }

    subscribe(fn) {
      this.listeners.add(fn);
      return () => this.listeners.delete(fn);
    }

    notify(reason) {
      this.save();
      this.listeners.forEach((fn) => {
        try { fn(this.state, reason); } catch (err) { console.error(err); }
      });
    }

    update(patch, reason = 'update') {
      this.state = { ...this.state, ...patch };
      this.evaluateBadges();
      this.notify(reason);
    }

    touchStreak() {
      const today = todayStr();
      const last = this.state.streak.lastDate;
      if (last !== today) {
        const d1 = new Date(last);
        const d2 = new Date(today);
        const diffDays = Math.round((d2 - d1) / 86400000);
        this.state.streak = {
          count: diffDays === 1 ? (this.state.streak.count || 0) + 1 : 1,
          lastDate: today
        };
        this.save();
      }
    }

    incrementCounter(key, delta = 1, reason = 'counter') {
      const counters = { ...this.state.counters, [key]: (this.state.counters[key] || 0) + delta };
      this.update({ counters }, reason);
    }

    isProblemSolved(problemId) {
      const prob = (window.BK_DATA?.problems?.problems || []).find((p) => p.id === problemId);
      if (!prob) return false;
      return prob.steps.every((s) => this.state.passedCheckpoints[s.id] !== undefined);
    }

    /* Progress of one achievement rule → { cur, max } (unlocked when cur >= max) */
    badgeProgress(b) {
      const r = b.rule || {};
      const st = this.state;
      const c = st.counters || {};
      const problems = window.BK_DATA?.problems?.problems || [];
      switch (r.type) {
        case 'problemSolved':
          return { cur: r.problemIds.some((pid) => this.isProblemSolved(pid)) ? 1 : 0, max: 1 };
        case 'problemSolvedAll':
          return { cur: r.problemIds.filter((pid) => this.isProblemSolved(pid)).length, max: r.problemIds.length };
        case 'problemsSolvedCount':
          return { cur: problems.filter((p) => this.isProblemSolved(p.id)).length, max: r.min };
        case 'counter':
          return { cur: c[r.key] || 0, max: r.min };
        case 'streakOrCounter': {
          const viaStreak = Math.floor(((c.maxCheckpointStreak || 0) / r.streakMin) * r.min);
          return { cur: Math.max(c[r.key] || 0, viaStreak), max: r.min };
        }
        case 'pinnedCount':
          return { cur: (st.pinnedIds?.length || 0) + (st.customPinnedCards?.length || 0), max: r.min };
        case 'streak':
          return { cur: st.streak?.count || 0, max: r.min };
        case 'heatmapGreen':
          return { cur: Object.values(st.heatmap || {}).filter((v) => v === 'green').length, max: r.min };
        case 'roadmapPct':
          return { cur: window.BK_ROADMAP ? window.BK_ROADMAP.progressPct(st) : 0, max: r.min };
        case 'roadmapModules':
          return {
            cur: window.BK_ROADMAP ? (window.BK_DATA?.roadmap?.modules || []).filter((m) => window.BK_ROADMAP.isModuleDone(m, st)).length : 0,
            max: r.min
          };
        case 'paceComplete':
          return { cur: window.BK_ROADMAP ? window.BK_ROADMAP.progressPct(st, r.paceId) : 0, max: 100 };
        case 'examBest': {
          const best = (st.examHistory || []).reduce((m, h) => Math.max(m, h.score || 0), 0);
          return { cur: +best.toFixed(2), max: r.min };
        }
        default:
          return { cur: 0, max: 1 };
      }
    }

    xpInfo() {
      const data = window.BK_DATA?.badges || {};
      const badges = data.badges || [];
      const unlocked = new Set(this.state.unlockedBadges || []);
      const xp = badges.filter((b) => unlocked.has(b.id)).reduce((s, b) => s + (b.xp || 10), 0);
      const levels = data.xpLevels || [{ min: 0, title: 'Kỹ sư' }];
      let idx = 0;
      levels.forEach((l, i) => { if (xp >= l.min) idx = i; });
      const next = levels[idx + 1] || null;
      return { xp, level: levels[idx], levelIndex: idx, next, maxXp: badges.reduce((s, b) => s + (b.xp || 10), 0) };
    }

    evaluateBadges() {
      const badges = window.BK_DATA?.badges?.badges || [];
      const current = new Set(this.state.unlockedBadges || []);
      const before = this.xpInfo().levelIndex;
      const fresh = [];

      badges.forEach((b) => {
        if (current.has(b.id)) return;
        const p = this.badgeProgress(b);
        if (p.cur >= p.max) {
          current.add(b.id);
          fresh.push(b);
        }
      });

      this.state.unlockedBadges = Array.from(current);
      if (fresh.length && window.showToast && !this._silentBadges) {
        const names = fresh.map((b) => b.title).join(', ');
        const gained = fresh.reduce((s, b) => s + (b.xp || 10), 0);
        window.showToast(`🏆 Mở khóa thành tựu: ${names} (+${gained} XP)`);
        const after = this.xpInfo();
        if (after.levelIndex > before) {
          setTimeout(() => window.showToast(`🎖 Lên cấp: ${after.level.title}!`), 1600);
        }
      }
    }

    /* Start the roadmap over: un-tick every module, forget pace/start level/hours.
       Solved problems, achievements, cheat sheet and exam history are kept. */
    resetRoadmap() {
      const kept = {};
      Object.keys(this.state.completedTasks || {}).forEach((k) => {
        if (!k.startsWith('mod-')) kept[k] = this.state.completedTasks[k];
      });
      this.update({ completedTasks: kept, pace: null, startLevel: 'mid', dailyMinsOverride: null }, 'pace');
    }

    /* Start achievements over: clear unlocked list + activity counters (Pomodoro, soi dữ kiện,
       Checkpoint, cụng mũ, nhấc Mod, số bài thi) and the streak. Achievements still justified by
       kept progress (bài đã giải, % lộ trình, Phao A4, điểm thi) re-unlock silently. */
    resetAchievements() {
      const def = buildDefaultState();
      this.state = {
        ...this.state,
        unlockedBadges: [],
        counters: { ...def.counters },
        streak: { count: 1, lastDate: todayStr() }
      };
      this._silentBadges = true;
      try { this.evaluateBadges(); } finally { this._silentBadges = false; }
      this.notify('pace');
    }

    /* Wipe everything saved by this site in this browser, then reload as a new user */
    resetAll() {
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      this.listeners.clear();
      this.save = () => {};   // block any late save from re-creating the old state before reload
      location.reload();
    }

    togglePinPreset(id) {
      const set = new Set(this.state.pinnedIds || []);
      if (set.has(id)) set.delete(id);
      else set.add(id);
      this.update({ pinnedIds: Array.from(set) }, 'cheatsheet');
    }

    toggleCustomPin(card) {
      const list = [...(this.state.customPinnedCards || [])];
      const idx = list.findIndex((c) => c.id === card.id);
      if (idx >= 0) {
        list.splice(idx, 1);
      } else {
        list.push(card);
      }
      this.update({ customPinnedCards: list }, 'cheatsheet');
    }

    isPinned(id) {
      return (this.state.pinnedIds || []).includes(id) ||
        (this.state.customPinnedCards || []).some((c) => c.id === id);
    }

    cycleHeatmap(topicId) {
      const order = ['red', 'yellow', 'green'];
      const cur = this.state.heatmap[topicId] || 'red';
      const next = order[(order.indexOf(cur) + 1) % order.length];
      this.update({ heatmap: { ...this.state.heatmap, [topicId]: next } }, 'heatmap');
    }
  }

  window.BK_STORE = new Store();
})();
