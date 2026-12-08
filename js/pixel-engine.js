/* ==========================================================================
   BK-STEEL SPRINT — CYBER-STEEL PIXEL CANVAS ENGINE (60FPS, ZERO DOM BLOAT)
   - Desktop (>=1024px): 12px cells, 7-color prismatic trail + 560ms phosphor decay
     + soft radial gradient glow following the cursor
   - Click / tap, two layers (never DOM transforms — content itself does not move):
     1) BACKGROUND WARP on #pixel-bg-canvas (z:1, behind content): the 24px grid + LED seams are
        redrawn around the click through a displacement field — they sink toward the click,
        rebound past rest, shudder in a damped bounce and send out a water-drop ripple (~1.1s),
        with real shading (dark pit / lit lip / highlight when bulging).
        + a soft 3-hue COLOUR BLOOM that spreads to 1.6×R, breathes with the bounce and fades.
     3) CONTENT follows the same field (pressContent): nearby blocks are pulled in / rebound /
        ripple, the block under the pointer is pressed toward the click (WAAPI transform only).
     2) PIXEL DENT on #pixel-canvas (z:55, ON TOP of content, screen/multiply blend):
     a disc of 5 small grid pixels radius sinks toward the click point, then blooms back out
     with the pixels drifting apart ("rời rạc như thế giới ảo") and fades. Colours come from
     ONE radial gradient per dent per frame, so the discrete pixels still read as smooth.
     Dent pixels are 6px (desktop) / 8px (tablet, mobile): both divide the 24px background
     grid, so the dent lines up with the page's own pixel grid. Radius ≈ 30–40px everywhere.
   - Tablet (768-1023px): 16px trail cells, touch/scroll trail
   - Mobile (<768px): 22px trail cells, DPR <= 1.5, tap dent + subtle ambient pulse
   - Auto-sleep when idle > 2000ms, tab hidden, reduced-motion, FX off, or Exam Mode active
   ========================================================================== */

(function () {
  // Vivid Tech-Neon 7-Color Rainbow Spectrum
  const RAINBOW_DARK = [
    [255, 30, 86],   // Neon Red-Pink
    [255, 122, 0],   // Neon Orange
    [255, 230, 0],   // Neon Yellow
    [0, 255, 135],   // Neon Emerald
    [0, 229, 255],   // Neon Cyan
    [99, 102, 241],  // Neon Indigo
    [217, 70, 239]   // Neon Magenta-Violet
  ];

  const RAINBOW_LIGHT = [
    [235, 20, 76],
    [245, 95, 0],
    [225, 165, 0],
    [0, 185, 100],
    [0, 155, 240],
    [79, 70, 229],
    [186, 38, 220]
  ];

  const DECAY_MS = 560;
  const IDLE_SLEEP_MS = 2000;

  // Dent timeline
  const DENT_SINK_MS = 170;     // pixels pull in toward the click point
  const DENT_TOTAL_MS = 640;    // bloom out, drift apart, fade
  const DENT_RADIUS_CELLS = 5;  // "bán kính 5 pixel" = 5 dent-grid pixels
  const MAX_DENTS = 4;

  // Background grid warp (behind content)
  const GRID_SIZE = 24;            // must match body::before / #pixel-led-grid in layout.css
  const WARP_RADIUS = 120;         // desktop px
  const WARP_RADIUS_SMALL = 92;    // tablet / mobile
  const WARP_DEPTH = 11;           // peak pull toward the click (px)
  const WARP_DEPTH_SMALL = 8;
  const WARP_SINK_MS = 150;
  const WARP_BOUNCE_MS = 330;      // period of the damped rebound
  const WARP_DAMP_MS = 290;
  const WARP_RIPPLE_SPEED = 0.15;  // px / ms
  const WARP_WAVELEN = 34;
  const WARP_RIPPLE_AMP = 5;
  const WARP_RIPPLE_DECAY_MS = 680;
  const WARP_TOTAL_MS = 1150;
  const MAX_WARPS = 3;
  const BLOOM_GROW_MS = 820;       // colour halo spreads out over this time…
  const BLOOM_SCALE = 1.6;         // …up to 1.6 × warp radius, then fades with the warp

  // Content response (DOM blocks follow the same field)
  const CONTENT_GAIN = 1.1;        // content follows the grid field (slightly amplified so text visibly dips)
  const CONTENT_MAX = 26;          // max animated blocks per click
  const CONTENT_ATOMIC = [
    'button', 'input', 'select', 'textarea', 'img', 'svg', 'table',
    'h1', 'h2', 'h3', 'h4', 'p', 'li', 'label',
    '.badge', '.tap-chip', '.problem-pill', '.heat-cell', '.level-card', '.formula-box',
    '.katex-display', '.step-hint-box', '.card-title', '.cs-preset-chip', '.brand-logo'
  ].join(',');
  const CONTENT_CARD = '.card, .step-card, .cs-sheet-card';
  const CONTENT_EXCLUDE = '.pixel-mobs-track, .co-study-pill, .bk-chat, .bk-chat-fab, .hl-popover, .toast-box, .glass-shatter';

  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  class CyberPixelEngine {
    constructor(canvas, bgCanvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d', { alpha: true });
      // Dents live on the BACKGROUND canvas (behind content); falls back to the overlay if absent
      this.bgCanvas = bgCanvas || null;
      this.bgCtx = bgCanvas ? bgCanvas.getContext('2d', { alpha: true }) : this.ctx;
      this.cells = new Map();     // key "gx,gy" -> { gx, gy, born, color, peakAlpha }
      this.dents = [];            // local click dents (overlay pixels, on top of content)
      this.warps = [];            // background grid deformations (behind content)
      this.glow = null;           // { x, y, t, color } soft cursor glow
      this.running = false;
      this.rafId = null;
      this.enabled = true;
      this.examLocked = false;
      this.lastActivity = performance.now();
      this.tier = 'desktop';
      this.cellSize = 12;
      this.dentCell = 6;
      this.dpr = 1;
      this.width = 0;
      this.height = 0;
      this.reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.contentFx = true;      // content blocks follow the click field (window.BK_PIXEL.contentFx = false to disable)

      this.resize();
      this.bindEvents();
      if (this.tier === 'mobile') {
        this.spawnAmbientPulse();
      }
    }

    getMode() {
      return document.documentElement.getAttribute('data-mode') || 'dark';
    }

    isActive() {
      return this.enabled && !this.examLocked && !this.reducedMotion && !document.hidden;
    }

    computeTier() {
      const w = window.innerWidth;
      const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
      if (w < 768) {
        this.tier = 'mobile';
        this.cellSize = 22;
        this.dentCell = 8;
        this.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      } else if (w < 1024 || coarse) {
        this.tier = 'tablet';
        this.cellSize = 16;
        this.dentCell = 8;
        this.dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      } else {
        this.tier = 'desktop';
        this.cellSize = 12;
        this.dentCell = 6;
        this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      }
    }

    resize() {
      this.computeTier();
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.canvas.style.width = this.width + 'px';
      this.canvas.style.height = this.height + 'px';
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      if (this.bgCanvas) {
        this.bgCanvas.width = this.canvas.width;
        this.bgCanvas.height = this.canvas.height;
        this.bgCanvas.style.width = this.width + 'px';
        this.bgCanvas.style.height = this.height + 'px';
        this.bgCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      }
    }

    // Theme background colour as [r,g,b] (read once per dent: differs across all 10 palettes)
    readBgCanvasRgb() {
      const raw = getComputedStyle(document.documentElement).getPropertyValue('--bg-canvas').trim() || '#0B0F19';
      const probe = this.bgCtx;
      probe.save();
      probe.fillStyle = '#000';
      probe.fillStyle = raw;              // browser normalises to #rrggbb or rgba(...)
      const norm = probe.fillStyle;
      probe.restore();
      if (norm[0] === '#') {
        return [parseInt(norm.slice(1, 3), 16), parseInt(norm.slice(3, 5), 16), parseInt(norm.slice(5, 7), 16)];
      }
      const m = norm.match(/\d+(\.\d+)?/g) || [11, 15, 25];
      return [+m[0], +m[1], +m[2]];
    }

    getPalette() {
      return this.getMode() === 'light' ? RAINBOW_LIGHT : RAINBOW_DARK;
    }

    pickRainbowColor(x, y, t) {
      const palette = this.getPalette();
      const phase = ((t * 0.00085) + (x / 260) + (y / 320)) % palette.length;
      const idx = Math.floor((phase + palette.length) % palette.length);
      const next = (idx + 1) % palette.length;
      const frac = phase - Math.floor(phase);
      const a = palette[idx];
      const b = palette[next];
      return [
        Math.round(a[0] + (b[0] - a[0]) * frac),
        Math.round(a[1] + (b[1] - a[1]) * frac),
        Math.round(a[2] + (b[2] - a[2]) * frac)
      ];
    }

    addCluster(clientX, clientY, now) {
      const cs = this.cellSize;
      const cx = Math.floor(clientX / cs);
      const cy = Math.floor(clientY / cs);
      const isLight = this.getMode() === 'light';
      // Punchier Tech-Neon intensity (blends cleanly over content via screen/multiply)
      const maxAlpha = isLight ? 0.44 : 0.62;
      const color = this.pickRainbowColor(clientX, clientY, now);

      // Larger radial tech-neon pixel aura around cursor (radius up to 3 cells on desktop)
      const offsets = this.tier === 'desktop'
        ? [
            [0, 0, 1.0, true],
            [1, 0, 0.85, true], [-1, 0, 0.85, true], [0, 1, 0.85, true], [0, -1, 0.85, true],
            [1, 1, 0.68, false], [-1, 1, 0.68, false], [1, -1, 0.68, false], [-1, -1, 0.68, false],
            [2, 0, 0.55, false], [-2, 0, 0.55, false], [0, 2, 0.55, false], [0, -2, 0.55, false],
            [2, 1, 0.38, false], [-2, 1, 0.38, false], [2, -1, 0.38, false], [-2, -1, 0.38, false],
            [1, 2, 0.38, false], [-1, 2, 0.38, false], [1, -2, 0.38, false], [-1, -2, 0.38, false],
            [3, 0, 0.24, false], [-3, 0, 0.24, false], [0, 3, 0.24, false], [0, -3, 0.24, false]
          ]
        : [
            [0, 0, 1.0, true],
            [1, 0, 0.78, false], [-1, 0, 0.78, false], [0, 1, 0.78, false], [0, -1, 0.78, false],
            [1, 1, 0.52, false], [-1, 1, 0.52, false], [1, -1, 0.52, false], [-1, -1, 0.52, false],
            [2, 0, 0.32, false], [-2, 0, 0.32, false], [0, 2, 0.32, false], [0, -2, 0.32, false]
          ];

      for (const [dx, dy, weight, hot] of offsets) {
        const gx = cx + dx;
        const gy = cy + dy;
        const key = gx + ',' + gy;
        const cellColor = (dx === 0 && dy === 0) ? color : this.pickRainbowColor(clientX + dx * cs * 1.4, clientY + dy * cs * 1.4, now);
        this.cells.set(key, {
          gx,
          gy,
          born: now,
          color: cellColor,
          peakAlpha: maxAlpha * weight,
          hot
        });
      }
      this.glow = { x: clientX, y: clientY, t: now, color };
      this.wake(now);
    }

    /* Local background dent at the click point (canvas only — the page itself never moves). */
    triggerClickShockwave(clientX, clientY, targetEl) {
      if (!this.isActive()) return;
      const now = performance.now();
      const dc = this.dentCell;
      const cx = (Math.floor(clientX / dc) + 0.5) * dc;   // centre of the dent-grid pixel hit
      const cy = (Math.floor(clientY / dc) + 0.5) * dc;
      const R = DENT_RADIUS_CELLS * dc;
      const cells = [];
      for (let gy = -DENT_RADIUS_CELLS; gy <= DENT_RADIUS_CELLS; gy++) {
        for (let gx = -DENT_RADIUS_CELLS; gx <= DENT_RADIUS_CELLS; gx++) {
          const dist = Math.hypot(gx, gy) * dc;
          if (dist > R + dc * 0.25) continue;
          const len = dist || 1;
          cells.push({
            rx: cx + gx * dc,                // rest position (cell centre)
            ry: cy + gy * dc,
            ux: gx === 0 && gy === 0 ? 0 : (gx * dc) / len,   // unit direction from centre
            uy: gx === 0 && gy === 0 ? 0 : (gy * dc) / len,
            d: clamp01(dist / R),            // 0 = centre, 1 = rim
            // Jitter seeded ONCE per dent so the drifting pixels never flicker
            jx: (Math.random() - 0.5) * 2,
            jy: (Math.random() - 0.5) * 2,
            lag: Math.random() * 0.18
          });
        }
      }
      // Colour stops: 3 neighbouring hues of the 7-colour spectrum, picked by position + time
      const c0 = this.pickRainbowColor(clientX, clientY, now);
      const c1 = this.pickRainbowColor(clientX + 90, clientY - 60, now);
      const c2 = this.pickRainbowColor(clientX + 180, clientY + 40, now);
      this.dents.push({ cx, cy, R, born: now, cells, c0, c1, c2 });
      if (this.dents.length > MAX_DENTS) this.dents.shift();
      this.addWarp(clientX, clientY, now);
      // Content follows the background field (replaces the old per-button micro-vibration)
      const w = this.warps[this.warps.length - 1];
      if (w) this.pressContent(clientX, clientY, targetEl, w);

      if (this.tier === 'mobile' && navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive) {
        try { navigator.vibrate(10); } catch (_) {}
      }

      this.wake(now);
    }

    drawDent(ctx, dent, now, isDark) {
      const t = now - dent.born;
      if (t >= DENT_TOTAL_MS) return false;
      const dc = this.dentCell;
      const R = dent.R;

      // Phase values
      const sink = t < DENT_SINK_MS ? easeOutCubic(t / DENT_SINK_MS) : 1;              // 0 → 1
      const u = t < DENT_SINK_MS ? 0 : (t - DENT_SINK_MS) / (DENT_TOTAL_MS - DENT_SINK_MS); // 0 → 1
      const release = t < DENT_SINK_MS ? 0 : easeOutCubic(clamp01(u * 1.6));            // spring back
      const fade = 1 - Math.pow(u, 1.7);   // stays vivid through the bloom, then fades out smoothly

      const a = (c, al) => `rgba(${c[0]},${c[1]},${c[2]},${al})`;

      // ONE radial gradient per dent per frame: every pixel samples it at its own position
      const g = ctx.createRadialGradient(dent.cx, dent.cy, 0, dent.cx, dent.cy, R * 1.35);
      if (isDark) {
        // Screen blend: depth is shown with LIGHT — dim core, bright rim
        g.addColorStop(0, a(dent.c0, 0.35));
        g.addColorStop(0.55, a(dent.c1, 0.75));
        g.addColorStop(0.85, a(dent.c2, 1));
        g.addColorStop(1, a(dent.c2, 0.6));
      } else {
        // Multiply blend: a darker, saturated core reads as a hollow
        g.addColorStop(0, a(dent.c0, 1));
        g.addColorStop(0.6, a(dent.c1, 0.8));
        g.addColorStop(1, a(dent.c2, 0.45));
      }
      ctx.fillStyle = g;

      for (const c of dent.cells) {
        // Depth profile: deepest at the centre, smooth to zero at the rim
        const depth = 1 - c.d * c.d;
        const local = clamp01(u - c.lag);                 // rim pixels release slightly later
        const bloom = Math.sin(Math.PI * clamp01(local * 1.25)) * (1 - local * 0.5);
        // Sink: pull toward centre + shrink. Bloom: push past rest + drift apart (gaps widen)
        const pull = (1 - release) * sink * depth * 0.42 * c.d * R;
        const push = bloom * (0.32 + c.d * 0.55) * dc;
        const drift = local * local * dc * 1.1;
        const x = c.rx - c.ux * pull + c.ux * push + c.jx * drift;
        const y = c.ry - c.uy * pull + c.uy * push + c.jy * drift;
        const shrink = (1 - release) * sink * depth * 0.5;
        const size = dc * (0.82 - shrink - local * 0.32);
        if (size < 1) continue;
        const alpha = (isDark ? 0.35 + 0.65 * c.d : 0.3 + 0.55 * depth) * fade;
        if (alpha < 0.02) continue;
        ctx.globalAlpha = alpha;
        ctx.fillRect(x - size / 2, y - size / 2, size, size);
      }

      // Impact flash: one soft gradient disc during the sink (no hard edge)
      if (t < DENT_SINK_MS + 90) {
        const p = t / (DENT_SINK_MS + 90);
        const fg = ctx.createRadialGradient(dent.cx, dent.cy, 0, dent.cx, dent.cy, dc * 2.6);
        fg.addColorStop(0, a(isDark ? [255, 255, 255] : dent.c0, isDark ? 0.55 : 0.35));
        fg.addColorStop(1, a(dent.c0, 0));
        ctx.globalAlpha = 1 - p;
        ctx.fillStyle = fg;
        ctx.fillRect(dent.cx - dc * 2.6, dent.cy - dc * 2.6, dc * 5.2, dc * 5.2);
      }
      ctx.globalAlpha = 1;
      return true;
    }

    /* ---------------- Background grid warp (the page background really deforms) ----------------
       The 24px grid of body::before + the LED seams are redrawn locally on #pixel-bg-canvas with a
       displacement field, under a soft disc of the theme background colour that hides the static
       CSS grid there. Grid points are pulled toward the click (sink = surface moves away from the
       viewer), spring back past rest (bulge), shudder in a damped bounce, while a water-drop ring
       travels outward. Displacement is 0 at the disc edge, so the warped lines meet the real grid
       seamlessly. Content (z:2) never moves. */
    addWarp(clientX, clientY, now) {
      if (!this.bgCanvas) return;
      const root = getComputedStyle(document.documentElement);
      const led = document.getElementById('pixel-led-grid');
      const small = this.tier !== 'desktop';
      this.warps.push({
        cx: clientX,
        cy: clientY,
        born: now,
        Rw: small ? WARP_RADIUS_SMALL : WARP_RADIUS,
        S: small ? WARP_DEPTH_SMALL : WARP_DEPTH,
        bg: this.readBgCanvasRgb(),
        grid: root.getPropertyValue('--bg-grid').trim() || 'rgba(128,128,128,0.15)',
        ledAlpha: led ? (parseFloat(getComputedStyle(led).opacity) || 0) : 0
      });
      if (this.warps.length > MAX_WARPS) this.warps.shift();
    }

    // Central bounce amount: +1 = fully sunk, negative = bulging up
    warpAmount(t) {
      if (t < WARP_SINK_MS) return easeOutCubic(t / WARP_SINK_MS);
      const s = t - WARP_SINK_MS;
      return Math.cos((2 * Math.PI * s) / WARP_BOUNCE_MS) * Math.exp(-s / WARP_DAMP_MS);
    }

    // Signed radial displacement (px) at distance r: negative = toward the click point
    warpDisp(w, r, t, A) {
      const q = r / w.Rw;
      if (q >= 1) return 0;
      // Funnel profile: 0 at centre and edge, peak at Rw/4, flat (smooth) at the edge
      const funnel = q * Math.pow(1 - q, 3) * 9.48;
      // Quick tremor right after impact ("rung động")
      const tremor = Math.sin(t * 0.085) * Math.exp(-t / 140) * 0.22;
      let d = -w.S * (A + tremor) * funnel;
      // Water-drop ripple: two crests travelling outward, fading with time and toward the edge
      if (t > WARP_SINK_MS * 0.6) {
        const s = t - WARP_SINK_MS * 0.6;
        const behind = WARP_RIPPLE_SPEED * s - r;      // distance behind the wave front
        if (behind > 0 && behind < WARP_WAVELEN * 2) {
          const env = (1 - behind / (WARP_WAVELEN * 2)) * Math.pow(1 - q * q * q * q, 2) * Math.exp(-s / WARP_RIPPLE_DECAY_MS);
          d += WARP_RIPPLE_AMP * (w.S / WARP_DEPTH) * Math.sin((2 * Math.PI * behind) / WARP_WAVELEN) * env;
        }
      }
      return d;
    }

    drawWarp(ctx, w, now, isDark) {
      const t = now - w.born;
      if (t >= WARP_TOTAL_MS) return false;
      const { cx, cy, Rw } = w;
      const A = this.warpAmount(t);
      if (this.frameBg) w.bg = this.frameBg;
      if (this.frameGrid) w.grid = this.frameGrid;
      const fadeOut = t > WARP_TOTAL_MS - 160 ? (WARP_TOTAL_MS - t) / 160 : 1;
      const a = (c, al) => `rgba(${c[0]},${c[1]},${c[2]},${al})`;

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, Rw, 0, Math.PI * 2);
      ctx.clip();

      // 1. Hide the static CSS grid here (soft edge: displacement there is ~0 anyway)
      const mask = ctx.createRadialGradient(cx, cy, 0, cx, cy, Rw);
      mask.addColorStop(0, a(w.bg, fadeOut));
      mask.addColorStop(0.72, a(w.bg, fadeOut));
      mask.addColorStop(1, a(w.bg, 0));
      ctx.fillStyle = mask;
      ctx.fillRect(cx - Rw, cy - Rw, Rw * 2, Rw * 2);

      // 2. Redraw the grid lines through the displacement field
      const STEP = 3;
      const gs = GRID_SIZE;
      const map = (x, y) => {
        const dx = x - cx;
        const dy = y - cy;
        const r = Math.hypot(dx, dy);
        if (r < 0.5) return [x, y];
        const k = 1 + this.warpDisp(w, r, t, A) / r;
        return [cx + dx * k, cy + dy * k];
      };
      const path = new Path2D();
      const x0 = Math.ceil((cx - Rw) / gs) * gs;
      for (let gx = x0; gx <= cx + Rw; gx += gs) {
        const X = gx + 0.5;
        const h = Math.sqrt(Math.max(0, Rw * Rw - (X - cx) * (X - cx)));
        let first = true;
        for (let y = cy - h; y <= cy + h + STEP; y += STEP) {
          const [px, py] = map(X, Math.min(y, cy + h));
          if (first) { path.moveTo(px, py); first = false; } else path.lineTo(px, py);
        }
      }
      const y0 = Math.ceil((cy - Rw) / gs) * gs;
      for (let gy = y0; gy <= cy + Rw; gy += gs) {
        const Y = gy + 0.5;
        const h = Math.sqrt(Math.max(0, Rw * Rw - (Y - cy) * (Y - cy)));
        let first = true;
        for (let x = cx - h; x <= cx + h + STEP; x += STEP) {
          const [px, py] = map(Math.min(x, cx + h), Y);
          if (first) { path.moveTo(px, py); first = false; } else path.lineTo(px, py);
        }
      }
      ctx.lineWidth = 1;
      ctx.globalAlpha = fadeOut;
      ctx.strokeStyle = w.grid;
      ctx.stroke(path);
      // LED seam tint (same layer the CSS LED grid paints), one gradient per warp per frame
      if (w.ledAlpha > 0) {
        const lg = ctx.createLinearGradient(cx - Rw, cy - Rw, cx + Rw, cy + Rw);
        lg.addColorStop(0, a(this.pickRainbowColor(cx - Rw, cy - Rw, now), 1));
        lg.addColorStop(1, a(this.pickRainbowColor(cx + Rw, cy + Rw, now), 1));
        ctx.globalAlpha = w.ledAlpha * fadeOut;
        ctx.strokeStyle = lg;
        ctx.stroke(path);
      }
      ctx.globalAlpha = 1;

      // 3. Real shading of the surface: shadowed pit when sunk, soft highlight when bulging
      const depth = A * fadeOut;
      if (depth > 0.01) {
        const sh = ctx.createRadialGradient(cx - Rw * 0.1, cy - Rw * 0.1, 0, cx, cy, Rw * 0.62);
        sh.addColorStop(0, `rgba(0,0,0,${(isDark ? 0.55 : 0.22) * depth})`);
        sh.addColorStop(0.6, `rgba(0,0,0,${(isDark ? 0.28 : 0.1) * depth})`);
        sh.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = sh;
        ctx.fillRect(cx - Rw, cy - Rw, Rw * 2, Rw * 2);
        // Lit lower-right lip
        const lip = ctx.createRadialGradient(cx + Rw * 0.08, cy + Rw * 0.08, Rw * 0.3, cx, cy, Rw * 0.7);
        lip.addColorStop(0, 'rgba(255,255,255,0)');
        lip.addColorStop(0.6, `rgba(255,255,255,${(isDark ? 0.1 : 0.35) * depth})`);
        lip.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = lip;
        ctx.fillRect(cx - Rw, cy - Rw, Rw * 2, Rw * 2);
      } else if (depth < -0.01) {
        const hl = ctx.createRadialGradient(cx, cy, 0, cx, cy, Rw * 0.55);
        hl.addColorStop(0, `rgba(255,255,255,${(isDark ? 0.07 : 0.3) * -depth})`);
        hl.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = hl;
        ctx.fillRect(cx - Rw, cy - Rw, Rw * 2, Rw * 2);
      }
      ctx.restore();

      // 4. Colour bloom: a soft 3-hue gradient halo that spreads past the dent, breathes with
      //    the bounce rhythm, drifts through the 7-colour spectrum and fades out smoothly.
      const grow = easeOutCubic(clamp01(t / BLOOM_GROW_MS));
      const radius = Rw * (0.35 + (BLOOM_SCALE - 0.35) * grow);
      const env = clamp01(t / 110) * Math.pow(1 - t / WARP_TOTAL_MS, 1.6);
      const beat = 0.76 + 0.24 * Math.cos((2 * Math.PI * Math.max(0, t - WARP_SINK_MS)) / WARP_BOUNCE_MS);
      const k = env * beat * (isDark ? 0.34 : 0.24);
      if (k > 0.004) {
        const b0 = this.pickRainbowColor(cx, cy, now);
        const b1 = this.pickRainbowColor(cx + 130, cy - 70, now);
        const b2 = this.pickRainbowColor(cx + 260, cy + 60, now);
        const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        bg.addColorStop(0, a(b0, k * 0.45));
        bg.addColorStop(0.38, a(b1, k));
        bg.addColorStop(0.72, a(b2, k * 0.55));
        bg.addColorStop(1, a(b2, 0));
        ctx.fillStyle = bg;
        ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
      }
      return true;
    }

    /* ---------------- Content response (DOM, WAAPI, transform only) ----------------
       The content blocks around the click follow the SAME displacement field as the background
       grid: blocks near the click are pulled in, rebound and ripple; the block under the pointer
       (and its card) is pressed in toward the click point. Keyframes are pre-sampled from
       warpAmount()/warpDisp() so the page and the grid move in lock-step.
       composite:'add' keeps hover/other transforms intact; nothing touches layout. */
    pressContent(x, y, targetEl, w) {
      if (!Element.prototype.animate || !this.contentFx) return;
      const shell = document.querySelector('.app-shell');
      if (!shell) return;
      const Rw = w.Rw;
      const found = new Set();
      const consider = (el) => {
        if (!el || !shell.contains(el) || el.closest(CONTENT_EXCLUDE)) return;
        const atom = el.closest(CONTENT_ATOMIC);
        if (!atom || !shell.contains(atom) || atom.closest(CONTENT_EXCLUDE)) return;
        if (atom === document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(atom.tagName)) return;
        found.add(atom);
      };
      consider(targetEl);
      const step = this.tier === 'desktop' ? 22 : 18;
      for (let dy = -Rw; dy <= Rw && found.size < CONTENT_MAX; dy += step) {
        for (let dx = -Rw; dx <= Rw && found.size < CONTENT_MAX; dx += step) {
          if (dx * dx + dy * dy > Rw * Rw) continue;
          consider(document.elementFromPoint(x + dx, y + dy));
        }
      }
      // The card / panel under the pointer gets a gentle press as a whole
      const card = targetEl && targetEl.closest && targetEl.closest(CONTENT_CARD);
      if (card && shell.contains(card) && !card.closest(CONTENT_EXCLUDE)) found.add(card);

      const T = WARP_TOTAL_MS;
      found.forEach((el) => {
        const cs = getComputedStyle(el);
        if (cs.display === 'inline' || cs.display === 'contents' || cs.position === 'fixed') return;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const contains = x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
        const ccx = r.left + r.width / 2;
        const ccy = r.top + r.height / 2;
        const isCard = el === card;
        let frames;
        if (contains) {
          // Press about the click point: s = 1 - P·A(t). P from the far-corner distance so the
          // block never moves more than a few px, but small controls get a real "pushed in" dip.
          const far = Math.max(
            Math.hypot(x - r.left, y - r.top), Math.hypot(x - r.right, y - r.top),
            Math.hypot(x - r.left, y - r.bottom), Math.hypot(x - r.right, y - r.bottom)
          );
          const P = Math.min(isCard ? 0.012 : 0.07, (isCard ? 3 : 6) / far);
          frames = this.sampleFrames(T, (t) => {
            const A = this.warpAmount(t);
            const tremor = Math.sin(t * 0.085) * Math.exp(-t / 140) * 0.22;
            const s = 1 - P * (A + tremor);
            return `translate(${((x - ccx) * (1 - s)).toFixed(2)}px, ${((y - ccy) * (1 - s)).toFixed(2)}px) scale(${s.toFixed(4)})`;
          });
        } else {
          // Neighbour: displaced along the field at its nearest point to the click
          const nx = Math.max(r.left, Math.min(x, r.right));
          const ny = Math.max(r.top, Math.min(y, r.bottom));
          const dist = Math.hypot(nx - x, ny - y);
          if (dist >= Rw) return;
          const ux = (nx - x) / (dist || 1);
          const uy = (ny - y) / (dist || 1);
          const small = r.width * r.height < 260 * 90;
          frames = this.sampleFrames(T, (t) => {
            const A = this.warpAmount(t);
            const d = this.warpDisp(w, dist, t, A) * CONTENT_GAIN;
            const s = small ? 1 - 0.045 * A * (1 - dist / Rw) : 1;
            return `translate(${(ux * d).toFixed(2)}px, ${(uy * d).toFixed(2)}px) scale(${s.toFixed(4)})`;
          });
        }
        try {
          el.animate(frames, { duration: T, easing: 'linear', composite: 'add' });
        } catch (_) {
          el.animate(frames, { duration: T, easing: 'linear' });
        }
      });
    }

    sampleFrames(T, fn) {
      const frames = [];
      for (let t = 0; t < T; t += 40) frames.push({ offset: t / T, transform: fn(t) });
      frames.push({ offset: 1, transform: 'translate(0px, 0px) scale(1)' });
      return frames;
    }

    vibrateSafe(el) {
      if (!el) return;
      el.classList.remove('is-vibrating');
      void el.offsetWidth;
      el.classList.add('is-vibrating');
      setTimeout(() => el.classList.remove('is-vibrating'), 130);
    }

    spawnAmbientPulse() {
      if (this.tier !== 'mobile' || !this.isActive()) return;
      const now = performance.now();
      const x = Math.random() > 0.5 ? 14 : this.width - 14;
      const y = 90 + Math.random() * Math.max(120, this.height - 200);
      this.addCluster(x, y, now);
    }

    wake(now) {
      this.lastActivity = now || performance.now();
      if (!this.running && this.isActive()) {
        this.running = true;
        this.rafId = requestAnimationFrame((t) => this.loop(t));
      }
    }

    sleep() {
      this.running = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    clear() {
      this.cells.clear();
      this.dents = [];
      this.warps = [];
      this.glow = null;
      this.ctx.clearRect(0, 0, this.width, this.height);
      if (this.bgCanvas) this.bgCtx.clearRect(0, 0, this.width, this.height);
    }

    setEnabled(val) {
      this.enabled = !!val;
      if (!this.isActive()) {
        this.sleep();
        this.clear();
      }
    }

    setExamLocked(locked) {
      this.examLocked = !!locked;
      if (!this.isActive()) {
        this.sleep();
        this.clear();
      }
    }

    loop(now) {
      if (!this.isActive()) {
        this.sleep();
        this.clear();
        return;
      }

      const ctx = this.ctx;
      const cs = this.cellSize;
      ctx.clearRect(0, 0, this.width, this.height);
      if (this.bgCanvas) this.bgCtx.clearRect(0, 0, this.width, this.height);
      const isDark = this.getMode() !== 'light';

      // 0. Soft radial gradient glow under the cursor (one gradient per frame) — smooths the trail
      if (this.glow) {
        const age = now - this.glow.t;
        if (age >= DECAY_MS) {
          this.glow = null;
        } else {
          const k = 1 - age / DECAY_MS;
          const r = cs * 2.6;
          const c = this.glow.color;
          const gg = ctx.createRadialGradient(this.glow.x, this.glow.y, 0, this.glow.x, this.glow.y, r);
          gg.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${(isDark ? 0.32 : 0.2) * k})`);
          gg.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
          ctx.fillStyle = gg;
          ctx.fillRect(this.glow.x - r, this.glow.y - r, r * 2, r * 2);
        }
      }

      // 1. Draw decaying Tech-Neon pixel trail cells (with subtle glow on core cells)
      for (const [key, cell] of this.cells.entries()) {
        const age = now - cell.born;
        if (age >= DECAY_MS) {
          this.cells.delete(key);
          continue;
        }
        const ratio = 1 - age / DECAY_MS;
        const alpha = cell.peakAlpha * ratio * ratio;
        const rgb = `${cell.color[0]},${cell.color[1]},${cell.color[2]}`;
        if (cell.hot && isDark && ratio > 0.45) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = `rgba(${rgb}, 0.85)`;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.fillStyle = `rgba(${rgb},${alpha.toFixed(3)})`;
        ctx.fillRect(cell.gx * cs + 1, cell.gy * cs + 1, cs - 2, cs - 2);
      }
      ctx.shadowBlur = 0;

      // 2. Local click dents (sink → bloom → pixels drift apart → fade)
      this.dents = this.dents.filter((d) => this.drawDent(ctx, d, now, isDark));

      // 3. The background grid itself sinks, rebounds and ripples under each click
      if (this.bgCanvas && this.warps.length) {
        // Read the LIVE page colours each frame: a click on the Light/Dark toggle (or any theme
        // change) mid-warp must not leave a disc of the old background colour behind.
        const bodyBg = getComputedStyle(document.body).backgroundColor;
        const m = bodyBg.match(/[\d.]+/g);
        if (m && m.length >= 3) this.frameBg = [+m[0], +m[1], +m[2]];
        this.frameGrid = getComputedStyle(document.documentElement).getPropertyValue('--bg-grid').trim() || this.frameGrid;
        this.warps = this.warps.filter((w) => this.drawWarp(this.bgCtx, w, now, isDark));
      }

      // Auto-sleep when nothing is left to render
      const hasWork = this.cells.size > 0 || this.dents.length > 0 || this.warps.length > 0 || !!this.glow;
      if (!hasWork) {
        this.sleep();
        return;
      }

      this.rafId = requestAnimationFrame((t) => this.loop(t));
    }

    bindEvents() {
      let lastMove = 0;
      window.addEventListener('resize', () => this.resize(), { passive: true });

      window.addEventListener('pointermove', (e) => {
        if (!this.isActive() || this.tier === 'mobile') return;
        const now = performance.now();
        if (now - lastMove < 16) return; // cap at ~60Hz
        lastMove = now;
        this.addCluster(e.clientX, e.clientY, now);
      }, { passive: true });

      // The dent is small and local, so it can fire straight on pointerdown (touch included).
      // Mouse: primary (left) button only.
      window.addEventListener('pointerdown', (e) => {
        if (!this.isActive() || !e.isPrimary) return;
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        // Grabbing a pixel mob is a drag, not a click on the page
        if (e.target && e.target.closest && e.target.closest('.pixel-mob')) return;
        this.triggerClickShockwave(e.clientX, e.clientY, e.target);
      }, { passive: true });

      window.addEventListener('scroll', () => {
        if (!this.isActive() || this.tier !== 'tablet') return;
        const now = performance.now();
        if (now - lastMove < 60) return;
        lastMove = now;
        this.addCluster(this.width * 0.5, this.height * 0.35, now);
      }, { passive: true });

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.sleep();
        }
      });

      // Subtle ambient border pulse every 5s on mobile only
      setInterval(() => {
        if (this.tier === 'mobile' && this.isActive()) {
          this.spawnAmbientPulse();
        }
      }, 5000);
    }
  }

  window.initPixelEngine = function () {
    const canvas = document.getElementById('pixel-canvas');
    if (!canvas) return null;
    const engine = new CyberPixelEngine(canvas, document.getElementById('pixel-bg-canvas'));
    window.BK_PIXEL = engine;
    return engine;
  };
})();
