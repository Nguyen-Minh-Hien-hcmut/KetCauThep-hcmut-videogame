/* ==========================================================================
   BK-STEEL SPRINT — "BUNG KÍNH" GLASS SHATTER REVEAL FOR NEWLY UNLOCKED STEPS
   When a step-by-step card unlocks (checkpoint passed, "Mở khóa bước này" or Space),
   the frosted glass over it cracks from the centre and bursts outward while the
   blurred step content behind it sharpens. "Xem đáp số" plays a mini version over the
   answer box only (burstAnswer).
   - Shards: radial triangulation around the impact point, clipped exactly to the card
     (Sutherland–Hodgman), filled with a frosted gradient built from theme tokens.
   - Animated with WAAPI on purpose: step cards are .no-vibrate, and tokens.css kills
     every CSS @keyframes animation inside .no-vibrate.
   - pointer-events: none — the revealed input can be typed into immediately.
   - Skipped (instant reveal) for reduced motion, FX off, or Exam Mode.
   - If the card is below the fold, the burst waits until it scrolls into view.
   ========================================================================== */

(function () {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function effectsAllowed() {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return !reduced &&
      !document.body.classList.contains('fx-off') &&
      !window.BK_EXAM_LOCKED &&
      typeof Element !== 'undefined' && !!Element.prototype.animate;
  }

  // Clip a polygon to the rectangle [0,w] x [0,h]
  function clipToRect(poly, w, h) {
    const edges = [
      (p) => p[0] >= 0, (p) => p[0] <= w, (p) => p[1] >= 0, (p) => p[1] <= h
    ];
    const cut = [
      (a, b) => { const t = (0 - a[0]) / (b[0] - a[0]); return [0, a[1] + t * (b[1] - a[1])]; },
      (a, b) => { const t = (w - a[0]) / (b[0] - a[0]); return [w, a[1] + t * (b[1] - a[1])]; },
      (a, b) => { const t = (0 - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), 0]; },
      (a, b) => { const t = (h - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), h]; }
    ];
    let out = poly;
    for (let e = 0; e < 4 && out.length; e++) {
      const input = out;
      out = [];
      for (let i = 0; i < input.length; i++) {
        const cur = input[i];
        const prev = input[(i + input.length - 1) % input.length];
        const cIn = edges[e](cur);
        const pIn = edges[e](prev);
        if (cIn) {
          if (!pIn) out.push(cut[e](prev, cur));
          out.push(cur);
        } else if (pIn) {
          out.push(cut[e](prev, cur));
        }
      }
    }
    return out;
  }

  function buildShards(w, h, ix, iy, small, mini) {
    const rays = mini ? 5 : (small ? 6 : 8);
    const diag = Math.hypot(Math.max(ix, w - ix), Math.max(iy, h - iy)) * 1.15;
    const radii = [0, Math.min(w, h) * 0.2, Math.min(w, h) * 0.48 + diag * 0.12, diag];
    const base = Math.random() * Math.PI * 2;
    const angles = [];
    for (let i = 0; i < rays; i++) {
      angles.push(base + (i + (Math.random() - 0.5) * 0.55) * (Math.PI * 2 / rays));
    }
    // points[ring][ray]
    const pts = radii.map((r, k) => angles.map((ang) => {
      if (k === 0) return [ix, iy];
      const jr = k === radii.length - 1 ? 1 : 1 + (Math.random() - 0.5) * 0.28;
      const ja = (Math.random() - 0.5) * 0.18;
      return [ix + Math.cos(ang + ja) * r * jr, iy + Math.sin(ang + ja) * r * jr];
    }));
    const shards = [];
    for (let k = 0; k < radii.length - 1; k++) {
      for (let i = 0; i < rays; i++) {
        const j = (i + 1) % rays;
        const poly = k === 0
          ? [pts[0][i], pts[1][i], pts[1][j]]
          : [pts[k][i], pts[k + 1][i], pts[k + 1][j], pts[k][j]];
        const clipped = clipToRect(poly, w, h);
        if (clipped.length >= 3) shards.push(clipped);
      }
    }
    return shards;
  }

  function centroid(poly) {
    let x = 0, y = 0;
    for (const p of poly) { x += p[0]; y += p[1]; }
    return [x / poly.length, y / poly.length];
  }

  /* host   = positioned element the layer is appended to (a .step-card)
     opts.target = optional element inside host to cover instead of the whole host
     opts.mini   = small burst (answer box): fewer shards, short flight, quicker
     opts.onReveal = called when the content behind the glass should sharpen */
  function play(host, opts = {}) {
    const mini = !!opts.mini;
    let bx = 0, by = 0, w = host.clientWidth, h = host.clientHeight;
    if (opts.target) {
      const hr = host.getBoundingClientRect();
      const tr = opts.target.getBoundingClientRect();
      bx = tr.left - hr.left - host.clientLeft;
      by = tr.top - hr.top - host.clientTop;
      w = tr.width;
      h = tr.height;
    }
    const onReveal = opts.onReveal || (() => reveal(host));
    if (!w || !h) { onReveal(); return; }
    const small = mini || window.innerWidth < 768;
    const ix = w * (0.45 + Math.random() * 0.1);
    const iy = mini ? h * 0.5 : Math.min(h * 0.5, 120);
    const shards = buildShards(w, h, ix, iy, small, mini);
    const maxDist = Math.hypot(w, h);

    const layer = document.createElement('div');
    layer.className = 'glass-shatter' + (mini ? ' glass-shatter--mini' : '');
    layer.setAttribute('aria-hidden', 'true');
    if (opts.target) {
      layer.style.inset = 'auto';
      layer.style.left = bx + 'px';
      layer.style.top = by + 'px';
      layer.style.width = w + 'px';
      layer.style.height = h + 'px';
      layer.style.borderRadius = getComputedStyle(opts.target).borderRadius;
    }

    // Crack lines (gradient stroke) drawn first, then fade as the shards fly
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'glass-cracks');
    svg.setAttribute('width', w);
    svg.setAttribute('height', h);
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const gid = 'glass-grad-' + Math.random().toString(36).slice(2, 8);
    svg.innerHTML = `<defs><radialGradient id="${gid}" cx="${ix}" cy="${iy}" r="${maxDist * 0.6}" gradientUnits="userSpaceOnUse">
        <stop offset="0" style="stop-color:#ffffff; stop-opacity:0.95"/>
        <stop offset="0.45" style="stop-color:var(--accent-primary); stop-opacity:0.75"/>
        <stop offset="1" style="stop-color:var(--accent-primary); stop-opacity:0.15"/>
      </radialGradient></defs>`;
    const pathD = shards.map((poly) => 'M' + poly.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') + ' Z').join(' ');
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', pathD);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', `url(#${gid})`);
    path.setAttribute('stroke-width', small ? '1.2' : '1.4');
    path.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(path);

    // Impact flash
    const flash = document.createElement('div');
    flash.className = 'glass-flash';
    flash.style.left = ix + 'px';
    flash.style.top = iy + 'px';

    const shardEls = shards.map((poly) => {
      const el = document.createElement('div');
      el.className = 'glass-shard';
      el.style.clipPath = 'polygon(' + poly.map((p) => `${p[0].toFixed(1)}px ${p[1].toFixed(1)}px`).join(',') + ')';
      const c = centroid(poly);
      el.style.transformOrigin = `${c[0].toFixed(1)}px ${c[1].toFixed(1)}px`;
      // Each shard catches the light at a slightly different angle
      el.style.setProperty('--sheen', `${Math.round(100 + Math.random() * 80)}deg`);
      layer.appendChild(el);
      return { el, c };
    });
    layer.appendChild(svg);
    layer.appendChild(flash);
    host.appendChild(layer);

    const CRACK_MS = mini ? 90 : 150;
    svg.animate([{ opacity: 0 }, { opacity: 1, offset: 0.35 }, { opacity: 1, offset: 0.55 }, { opacity: 0 }],
      { duration: CRACK_MS + 420, easing: 'ease-out', fill: 'forwards' });
    flash.animate([
      { transform: 'translate(-50%,-50%) scale(0.2)', opacity: 0.9 },
      { transform: 'translate(-50%,-50%) scale(1.4)', opacity: 0 }
    ], { duration: 420, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' });

    let longest = 0;
    shardEls.forEach(({ el, c }) => {
      const vx = c[0] - ix;
      const vy = c[1] - iy;
      const dist = Math.hypot(vx, vy) || 1;
      const ux = vx / dist;
      const uy = vy / dist;
      const fly = mini
        ? 24 + Math.random() * 28 + dist * 0.45
        : (small ? 50 : 70) + Math.random() * (small ? 50 : 90) + dist * 0.35;
      const dx = ux * fly;
      const dy = uy * fly + (mini ? 12 : (small ? 26 : 38));   // a touch of gravity
      const rot = (Math.random() - 0.5) * (mini ? 90 : 70);
      const tilt = (Math.random() - 0.5) * 60;
      const delay = CRACK_MS + (dist / maxDist) * (mini ? 80 : 170);
      const duration = mini ? 420 + Math.random() * 160 : 620 + Math.random() * 260;
      longest = Math.max(longest, delay + duration);
      el.animate([
        { transform: 'translate3d(0,0,0) rotate(0deg) rotateX(0deg) scale(1)', opacity: 1 },
        { transform: `translate3d(${(dx * 0.55).toFixed(1)}px,${(dy * 0.4).toFixed(1)}px,0) rotate(${(rot * 0.6).toFixed(1)}deg) rotateX(${(tilt * 0.6).toFixed(1)}deg) scale(0.97)`, opacity: mini ? 0.95 : 0.85, offset: mini ? 0.55 : 0.45 },
        { transform: `translate3d(${dx.toFixed(1)}px,${dy.toFixed(1)}px,0) rotate(${rot.toFixed(1)}deg) rotateX(${tilt.toFixed(1)}deg) scale(0.86)`, opacity: 0 }
      ], { duration, delay, easing: 'cubic-bezier(.2,.65,.35,1)', fill: 'both' });
    });

    // Content behind the glass sharpens while the shards fly (CSS transition, not keyframes)
    setTimeout(onReveal, CRACK_MS + 60);
    setTimeout(() => layer.remove(), longest + 60);
  }

  function reveal(card) {
    card.classList.remove('glass-pending');
  }

  const pendingObservers = new WeakMap();

  // Public API: shatter the glass over a freshly unlocked step card
  window.BK_GLASS = {
    effectsAllowed,
    shatter(card) {
      if (!card) return;
      if (!effectsAllowed()) { reveal(card); return; }
      const rect = card.getBoundingClientRect();
      const visible = rect.top < window.innerHeight * 0.9 && rect.bottom > 60;
      if (visible || !('IntersectionObserver' in window)) {
        play(card);   // layout is ready right after the re-render; no rAF needed
        return;
      }
      // Below the fold: burst when the student scrolls to it
      const io = new IntersectionObserver((entries) => {
        if (entries.some((en) => en.isIntersecting)) {
          io.disconnect();
          pendingObservers.delete(card);
          if (card.isConnected) play(card);
        }
      }, { threshold: 0.2 });
      pendingObservers.set(card, io);
      io.observe(card);
    },

    // Small "bung kính" over the answer box when "Xem đáp số" fills in the answer.
    // The filled value is shown blurred for a moment, then sharpens as the glass breaks.
    burstAnswer(input) {
      if (!input) return;
      const card = input.closest('.step-card');
      if (!card || !effectsAllowed()) return;
      card.querySelectorAll('.glass-shatter--mini').forEach((l) => l.remove());
      input.classList.add('glass-pending-input');
      play(card, {
        target: input,
        mini: true,
        onReveal: () => input.classList.remove('glass-pending-input')
      });
    }
  };
})();
