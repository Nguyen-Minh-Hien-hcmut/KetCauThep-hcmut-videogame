/* ==========================================================================
   BK-STEEL SPRINT — INTERACTIVE ENGINEERING SVG DIAGRAMS
   Stroke-Dashoffset Reveal · Theme-Synchronized Colors · Hover/Tap Hotspots · Zoom
   ========================================================================== */

(function () {
  function svgWrapper(inner, viewBox = '0 0 460 250') {
    return `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ kết cấu thép">
      <defs>
        <pattern id="engGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--svg-grid)" stroke-width="0.8"/>
        </pattern>
        <marker id="arrRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--eng-danger)"/>
        </marker>
        <marker id="arrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--eng-tension)"/>
        </marker>
        <marker id="arrDim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 2 L 10 5 L 0 8 z" fill="var(--svg-dim)"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="460" height="250" fill="url(#engGrid)"/>
      ${inner}
    </svg>`;
  }

  function renderColumnI() {
    return svgWrapper(`
      <!-- Elevation (left) -->
      <g class="svg-hotspot" data-hotspot="load">
        <line x1="90" y1="16" x2="90" y2="50" stroke="var(--eng-danger)" stroke-width="3" marker-end="url(#arrRed)"/>
        <text x="102" y="34" fill="var(--eng-danger)" font-size="12" font-weight="700">N = 1400 kN</text>
      </g>
      <g class="svg-hotspot" data-hotspot="buckling">
        <line x1="90" y1="54" x2="90" y2="215" stroke="var(--svg-stroke)" stroke-width="5" class="svg-draw-line" stroke-dasharray="600"/>
        <path d="M 90 54 Q 126 134 90 215" fill="none" stroke="var(--eng-danger)" stroke-width="2" stroke-dasharray="5 4"/>
        <polygon points="75,215 105,215 90,202" fill="var(--svg-fill-plate)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
        <line x1="65" y1="220" x2="115" y2="220" stroke="var(--svg-stroke)" stroke-width="2"/>
        <text x="20" y="138" fill="var(--svg-dim)" font-size="11" font-weight="700">l_oy = 4.0m</text>
        <text x="20" y="153" fill="var(--text-secondary)" font-size="10">(l_ox = 6.0m)</text>
      </g>

      <!-- Cross Section I 320x200x8x12 (right) -->
      <g transform="translate(230, 32)">
        <text x="72" y="-8" fill="var(--svg-text)" font-size="12" font-weight="700" text-anchor="middle">Mặt cắt I 320×200×8×12</text>
        <!-- Axes -->
        <line x1="-10" y1="92" x2="155" y2="92" stroke="var(--svg-axis)" stroke-width="1" stroke-dasharray="6 3"/>
        <text x="158" y="96" fill="var(--svg-axis)" font-size="11" font-weight="700">x</text>
        <line x1="72" y1="-2" x2="72" y2="195" stroke="var(--svg-axis)" stroke-width="1" stroke-dasharray="6 3"/>
        <text x="77" y="196" fill="var(--svg-axis)" font-size="11" font-weight="700">y</text>

        <!-- Flanges -->
        <g class="svg-hotspot" data-hotspot="flange">
          <rect x="12" y="12" width="120" height="14" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="2" class="svg-draw-line" stroke-dasharray="600"/>
          <rect x="12" y="158" width="120" height="14" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="2" class="svg-draw-line" stroke-dasharray="600"/>
          <text x="72" y="8" fill="var(--svg-dim)" font-size="10.5" text-anchor="middle">b_f = 200 · t_f = 12</text>
        </g>

        <!-- Web + 2 Bolt holes -->
        <g class="svg-hotspot" data-hotspot="web">
          <rect x="65" y="26" width="14" height="132" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="2"/>
          <circle cx="72" cy="68" r="5" fill="var(--eng-danger-bg)" stroke="var(--eng-danger)" stroke-width="1.8"/>
          <circle cx="72" cy="116" r="5" fill="var(--eng-danger-bg)" stroke="var(--eng-danger)" stroke-width="1.8"/>
          <text x="88" y="72" fill="var(--eng-danger)" font-size="10.5" font-weight="700">2 lỗ Ø22 (t_w=8)</text>
        </g>
        <text x="-8" y="180" fill="var(--svg-dim)" font-size="10.5">h = 320 mm</text>
      </g>
    `);
  }

  function renderBeamI() {
    return svgWrapper(`
      <!-- Load q -->
      <g class="svg-hotspot" data-hotspot="midspan">
        <rect x="44" y="34" width="236" height="22" fill="var(--eng-danger-bg)" stroke="var(--eng-danger)" stroke-width="1.2"/>
        <line x1="64" y1="34" x2="64" y2="54" stroke="var(--eng-danger)" stroke-width="1.5" marker-end="url(#arrRed)"/>
        <line x1="112" y1="34" x2="112" y2="54" stroke="var(--eng-danger)" stroke-width="1.5" marker-end="url(#arrRed)"/>
        <line x1="162" y1="34" x2="162" y2="54" stroke="var(--eng-danger)" stroke-width="1.5" marker-end="url(#arrRed)"/>
        <line x1="212" y1="34" x2="212" y2="54" stroke="var(--eng-danger)" stroke-width="1.5" marker-end="url(#arrRed)"/>
        <line x1="260" y1="34" x2="260" y2="54" stroke="var(--eng-danger)" stroke-width="1.5" marker-end="url(#arrRed)"/>
        <text x="162" y="25" fill="var(--eng-danger)" font-size="11.5" font-weight="700" text-anchor="middle">q = 45 kN/m (q_tc = 36 kN/m)</text>
      </g>

      <!-- Beam Elevation -->
      <rect x="44" y="60" width="236" height="22" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="2" class="svg-draw-line" stroke-dasharray="600"/>
      <g class="svg-hotspot" data-hotspot="support">
        <polygon points="44,82 34,98 54,98" fill="var(--svg-fill-plate)" stroke="var(--svg-stroke)" stroke-width="1.6"/>
        <polygon points="280,82 270,98 290,98" fill="var(--svg-fill-plate)" stroke="var(--svg-stroke)" stroke-width="1.6"/>
        <text x="44" y="114" fill="var(--svg-dim)" font-size="10" text-anchor="middle">V=180kN</text>
      </g>

      <!-- Section x=1.5m marker -->
      <g class="svg-hotspot" data-hotspot="section-x">
        <line x1="90" y1="52" x2="90" y2="108" stroke="var(--eng-weld)" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="95" y="106" fill="var(--eng-weld-ink)" font-size="10.5" font-weight="700">x = 1.5m (σ_td)</text>
      </g>

      <!-- Deflection & Moment Curve -->
      <g class="svg-hotspot" data-hotspot="deflection">
        <path d="M 44 146 Q 162 214 280 146" fill="var(--eng-tension-bg)" stroke="var(--eng-tension)" stroke-width="2.2" class="svg-draw-line" stroke-dasharray="600"/>
        <line x1="44" y1="146" x2="280" y2="146" stroke="var(--svg-stroke)" stroke-width="1"/>
        <text x="162" y="198" fill="var(--eng-tension)" font-size="11" font-weight="700" text-anchor="middle">M_max = 360 kN·m | Δ = 14.43 mm</text>
        <text x="162" y="232" fill="var(--svg-dim)" font-size="11" text-anchor="middle">Nhịp L = 8.0 m = 800 cm</text>
      </g>

      <!-- Built-up I600x250x8x12 Section (right) -->
      <g transform="translate(320, 32)">
        <text x="60" y="-6" fill="var(--svg-text)" font-size="11.5" font-weight="700" text-anchor="middle">I 600×250×8×12</text>
        <rect x="18" y="10" width="84" height="12" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="2"/>
        <rect x="55" y="22" width="10" height="148" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="2"/>
        <rect x="18" y="170" width="84" height="12" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="2"/>
        <!-- Fillet welds -->
        <polygon points="55,22 48,22 55,29" fill="var(--eng-weld)"/>
        <polygon points="65,22 72,22 65,29" fill="var(--eng-weld)"/>
        <polygon points="55,170 48,170 55,163" fill="var(--eng-weld)"/>
        <polygon points="65,170 72,170 65,163" fill="var(--eng-weld)"/>
        <text x="60" y="202" fill="var(--eng-weld-ink)" font-size="10.5" font-weight="700" text-anchor="middle">Hàn h_f = 6 mm</text>
      </g>
    `);
  }

  function renderTrussMember() {
    return svgWrapper(`
      <!-- Top chord a-b-c-d-e -->
      <g class="svg-hotspot" data-hotspot="nodes">
        <line x1="30" y1="86" x2="290" y2="86" stroke="var(--eng-danger)" stroke-width="4" class="svg-draw-line" stroke-dasharray="600"/>
        <line x1="30" y1="154" x2="290" y2="154" stroke="var(--svg-stroke)" stroke-width="2"/>
        <polyline points="30,154 95,86 160,154 225,86 290,154" fill="none" stroke="var(--svg-stroke)" stroke-width="1.6"/>
        <circle cx="30" cy="86" r="5" fill="var(--eng-pass)"/>
        <circle cx="95" cy="86" r="4" fill="var(--eng-danger)"/>
        <circle cx="160" cy="86" r="5" fill="var(--eng-pass)"/>
        <circle cx="225" cy="86" r="4" fill="var(--eng-danger)"/>
        <circle cx="290" cy="86" r="5" fill="var(--eng-pass)"/>
        <text x="30" y="72" fill="var(--eng-pass-ink)" font-size="11" font-weight="700" text-anchor="middle">a (Giằng)</text>
        <text x="95" y="72" fill="var(--eng-danger-ink)" font-size="11" font-weight="700" text-anchor="middle">b (Tự do!)</text>
        <text x="160" y="72" fill="var(--eng-pass-ink)" font-size="11" font-weight="700" text-anchor="middle">c (Giằng)</text>
        <text x="225" y="72" fill="var(--eng-danger-ink)" font-size="11" text-anchor="middle">d</text>
        <text x="290" y="72" fill="var(--eng-pass-ink)" font-size="11" font-weight="700" text-anchor="middle">e (Giằng)</text>
      </g>

      <!-- Out-of-plane buckling wave a to c -->
      <g class="svg-hotspot" data-hotspot="brace">
        <path d="M 30 86 Q 95 44 160 86" fill="none" stroke="var(--eng-weld)" stroke-width="2.5" stroke-dasharray="5 3"/>
        <line x1="30" y1="184" x2="95" y2="184" stroke="var(--svg-dim)" stroke-width="1.4" marker-start="url(#arrDim)" marker-end="url(#arrDim)"/>
        <text x="62" y="199" fill="var(--svg-dim)" font-size="10.5" text-anchor="middle">l_ox = 3m</text>
        <line x1="30" y1="214" x2="160" y2="214" stroke="var(--eng-weld)" stroke-width="1.8" marker-start="url(#arrDim)" marker-end="url(#arrDim)"/>
        <text x="95" y="232" fill="var(--eng-weld-ink)" font-size="11.5" font-weight="700" text-anchor="middle">l_oy = 6.0 m (a → c)</text>
      </g>

      <!-- 2L 125x80x10 Section (right) -->
      <g transform="translate(322, 48)" class="svg-hotspot" data-hotspot="angle">
        <text x="58" y="-12" fill="var(--svg-text)" font-size="11.5" font-weight="700" text-anchor="middle">2L 125×80×10</text>
        <text x="58" y="2" fill="var(--eng-weld-ink)" font-size="10" text-anchor="middle">(Ghép cạnh dài)</text>
        <!-- Gusset plate -->
        <rect x="54" y="14" width="8" height="122" fill="var(--svg-fill-plate)" stroke="var(--svg-stroke)" stroke-width="1.2"/>
        <!-- Left L -->
        <path d="M 54 14 L 14 14 L 14 24 L 44 24 L 44 106 L 54 106 Z" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="2"/>
        <!-- Right L -->
        <path d="M 62 14 L 102 14 L 102 24 L 72 24 L 72 106 L 62 106 Z" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="2"/>
        <line x1="58" y1="8" x2="58" y2="146" stroke="var(--svg-axis)" stroke-width="1" stroke-dasharray="5 3"/>
        <text x="58" y="160" fill="var(--svg-dim)" font-size="10.5" text-anchor="middle">t_bm=10 · i_y=3.31cm</text>
      </g>
    `);
  }

  function renderWeldVM() {
    return svgWrapper(`
      <!-- Column flange -->
      <rect x="70" y="22" width="54" height="206" fill="var(--svg-fill-plate)" stroke="var(--svg-stroke)" stroke-width="2"/>
      <text x="97" y="128" fill="var(--svg-text)" font-size="11" font-weight="700" text-anchor="middle" transform="rotate(-90 97 128)">CÁNH CỘT</text>

      <!-- Bracket plate -->
      <polygon points="124,48 330,72 330,178 124,202" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="2" class="svg-draw-line" stroke-dasharray="600"/>

      <!-- 2 Vertical Fillet Welds -->
      <g class="svg-hotspot" data-hotspot="weld-lines">
        <rect x="120" y="54" width="9" height="142" fill="var(--eng-weld)" rx="2"/>
        <text x="140" y="42" fill="var(--eng-weld-ink)" font-size="11.5" font-weight="700">2 đường hàn h_f=8mm, l_w=30cm</text>
      </g>

      <!-- Critical top point -->
      <g class="svg-hotspot" data-hotspot="critical-pt">
        <circle cx="124" cy="54" r="6" fill="var(--eng-danger)" stroke="#fff" stroke-width="1.5"/>
        <line x1="124" y1="54" x2="178" y2="54" stroke="var(--eng-tension)" stroke-width="2.2" marker-end="url(#arrBlue)"/>
        <line x1="124" y1="54" x2="124" y2="92" stroke="var(--eng-danger)" stroke-width="2.2" marker-end="url(#arrRed)"/>
        <text x="184" y="58" fill="var(--eng-tension)" font-size="10.5" font-weight="700">τ_M = 10.0</text>
        <text x="132" y="92" fill="var(--eng-danger)" font-size="10.5" font-weight="700">τ_V = 3.75</text>
      </g>

      <!-- External V and M -->
      <g class="svg-hotspot" data-hotspot="force-v">
        <line x1="346" y1="44" x2="346" y2="112" stroke="var(--eng-danger)" stroke-width="3" marker-end="url(#arrRed)"/>
        <text x="356" y="76" fill="var(--eng-danger)" font-size="12" font-weight="700">V = 180 kN</text>
      </g>
      <g class="svg-hotspot" data-hotspot="moment-m">
        <path d="M 358 142 A 28 28 0 1 1 384 180" fill="none" stroke="var(--eng-weld)" stroke-width="2.8" marker-end="url(#arrRed)"/>
        <text x="342" y="210" fill="var(--eng-weld-ink)" font-size="12" font-weight="700">M = 24 kN·m</text>
        <text x="342" y="226" fill="var(--text-secondary)" font-size="10.5">(= 2400 kN·cm)</text>
      </g>
    `);
  }

  function renderBoltVM() {
    const xs = [138, 208];
    const ys = [46, 94, 142, 190];
    let boltsSvg = '';
    xs.forEach((x, xi) => {
      ys.forEach((y, yi) => {
        const isCrit = xi === 1 && yi === 0;
        boltsSvg += `<circle cx="${x}" cy="${y}" r="${isCrit ? 8 : 6.5}" fill="${isCrit ? 'var(--eng-danger)' : 'var(--bg-surface-solid)'}" stroke="${isCrit ? '#FFF' : 'var(--svg-stroke)'}" stroke-width="2"/>`;
      });
    });

    return svgWrapper(`
      <!-- Plate -->
      <rect x="96" y="24" width="154" height="190" rx="6" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="2" class="svg-draw-line" stroke-dasharray="600"/>
      <!-- Centroid axes -->
      <g class="svg-hotspot" data-hotspot="centroid">
        <line x1="78" y1="118" x2="270" y2="118" stroke="var(--svg-axis)" stroke-width="1.2" stroke-dasharray="5 3"/>
        <line x1="173" y1="14" x2="173" y2="226" stroke="var(--svg-axis)" stroke-width="1.2" stroke-dasharray="5 3"/>
        <circle cx="173" cy="118" r="4" fill="var(--eng-weld)"/>
        <text x="180" y="114" fill="var(--eng-weld-ink)" font-size="10.5" font-weight="700">O (0,0)</text>
      </g>

      <!-- 8 Bolts -->
      <g class="svg-hotspot" data-hotspot="corner-bolt">
        ${boltsSvg}
        <!-- Vectors at top-right corner bolt -->
        <line x1="208" y1="46" x2="262" y2="46" stroke="var(--eng-tension)" stroke-width="2.2" marker-end="url(#arrBlue)"/>
        <line x1="208" y1="46" x2="208" y2="96" stroke="var(--eng-danger)" stroke-width="2.2" marker-end="url(#arrRed)"/>
        <line x1="208" y1="46" x2="254" y2="88" stroke="var(--eng-weld)" stroke-width="2.6" marker-end="url(#arrRed)"/>
        <text x="266" y="48" fill="var(--eng-tension)" font-size="10.5" font-weight="700">N_Mx=51.43</text>
        <text x="260" y="92" fill="var(--eng-weld-ink)" font-size="11" font-weight="700">N_max=69.29 kN</text>
      </g>

      <!-- Dimensions & Load -->
      <g class="svg-hotspot" data-hotspot="plate-bear">
        <text x="173" y="236" fill="var(--svg-dim)" font-size="10.5" text-anchor="middle">x = ±5 cm · y = ±4, ±12 cm · 8×M20 (8.8)</text>
        <line x1="378" y1="48" x2="378" y2="112" stroke="var(--eng-danger)" stroke-width="3" marker-end="url(#arrRed)"/>
        <text x="386" y="76" fill="var(--eng-danger)" font-size="11.5" font-weight="700">V=200kN</text>
        <text x="346" y="160" fill="var(--eng-weld-ink)" font-size="11.5" font-weight="700">M=36 kN·m</text>
        <text x="346" y="178" fill="var(--eng-pass-ink)" font-size="10.5">[N]_cb=85.32kN</text>
      </g>
    `);
  }

  function renderTensionStaggered() {
    return svgWrapper(`
      <!-- Tension Plate 240x12 -->
      <rect x="40" y="28" width="230" height="106" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="2" class="svg-draw-line" stroke-dasharray="600"/>
      <line x1="12" y1="81" x2="40" y2="81" stroke="var(--eng-tension)" stroke-width="3" marker-start="url(#arrBlue)"/>
      <line x1="270" y1="81" x2="298" y2="81" stroke="var(--eng-tension)" stroke-width="3" marker-end="url(#arrBlue)"/>
      <text x="155" y="20" fill="var(--eng-tension)" font-size="11.5" font-weight="700" text-anchor="middle">Bản thép kéo 240×12 · N = 420 kN</text>

      <!-- Staggered holes -->
      <circle cx="120" cy="58" r="7" fill="var(--bg-canvas)" stroke="var(--svg-stroke)" stroke-width="2"/>
      <circle cx="170" cy="104" r="7" fill="var(--bg-canvas)" stroke="var(--svg-stroke)" stroke-width="2"/>
      <circle cx="220" cy="58" r="7" fill="var(--bg-canvas)" stroke="var(--svg-stroke)" stroke-width="2"/>

      <!-- Straight path 1-1 -->
      <g class="svg-hotspot" data-hotspot="straight-path">
        <line x1="120" y1="28" x2="120" y2="134" stroke="var(--svg-dim)" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="108" y="148" fill="var(--svg-dim)" font-size="10" text-anchor="middle">1–1 (26.16)</text>
      </g>

      <!-- Zig-zag path 1-2 -->
      <g class="svg-hotspot" data-hotspot="zigzag-path">
        <polyline points="120,28 120,58 170,104 170,134" fill="none" stroke="var(--eng-danger)" stroke-width="2.6"/>
        <text x="196" y="148" fill="var(--eng-danger)" font-size="10.5" font-weight="700">1–2 Zíc-zắc (24.59 cm²!)</text>
        <text x="145" y="76" fill="var(--eng-weld-ink)" font-size="10" font-weight="700">s=50 · u=70</text>
      </g>

      <!-- Part b: 2L 90x8 angle welds (bottom/right) -->
      <g transform="translate(310, 32)">
        <rect x="10" y="10" width="122" height="170" rx="4" fill="var(--svg-fill-plate)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
        <rect x="28" y="36" width="84" height="142" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="2"/>
        <g class="svg-hotspot" data-hotspot="heel-weld">
          <rect x="23" y="36" width="6" height="106" fill="var(--eng-weld)"/>
          <text x="16" y="95" fill="var(--eng-weld-ink)" font-size="10" font-weight="700" transform="rotate(-90 16 95)">Sống L_w1=20</text>
        </g>
        <g class="svg-hotspot" data-hotspot="toe-weld">
          <rect x="111" y="36" width="6" height="54" fill="var(--eng-pass)"/>
          <text x="128" y="68" fill="var(--eng-pass-ink)" font-size="10" font-weight="700" transform="rotate(-90 128 68)">Mép L_w2=9</text>
        </g>
        <text x="70" y="26" fill="var(--svg-text)" font-size="10.5" font-weight="700" text-anchor="middle">2L 90×8 (k=0.7)</text>
      </g>
    `);
  }

  function renderColumnBox() {
    return svgWrapper(`
      <!-- Elevation (left) -->
      <g class="svg-hotspot" data-hotspot="load">
        <line x1="92" y1="16" x2="92" y2="50" stroke="var(--eng-danger)" stroke-width="3" marker-end="url(#arrRed)"/>
        <text x="104" y="34" fill="var(--eng-danger)" font-size="12" font-weight="700">N = 850 kN</text>
      </g>
      <g class="svg-hotspot" data-hotspot="buckling">
        <line x1="92" y1="54" x2="92" y2="215" stroke="var(--svg-stroke)" stroke-width="5.5" class="svg-draw-line" stroke-dasharray="600"/>
        <path d="M 92 54 Q 128 134 92 215" fill="none" stroke="var(--eng-danger)" stroke-width="2" stroke-dasharray="5 4"/>
        <polygon points="77,215 107,215 92,202" fill="var(--svg-fill-plate)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
        <line x1="66" y1="220" x2="118" y2="220" stroke="var(--svg-stroke)" stroke-width="2"/>
        <text x="14" y="132" fill="var(--eng-danger)" font-size="11" font-weight="700">Mất ỔĐ trục y-y</text>
        <text x="14" y="148" fill="var(--svg-dim)" font-size="10.5">i_y &lt; i_x (H=300, B=120)</text>
      </g>

      <!-- Cross Section Box 300x120x6 (right) -->
      <g transform="translate(245, 30)">
        <text x="72" y="-8" fill="var(--svg-text)" font-size="12" font-weight="700" text-anchor="middle">Cột hộp □ 300×120×6</text>
        <!-- Axes -->
        <line x1="-10" y1="92" x2="156" y2="92" stroke="var(--svg-axis)" stroke-width="1" stroke-dasharray="6 3"/>
        <text x="160" y="96" fill="var(--svg-axis)" font-size="11" font-weight="700">x</text>
        <line x1="72" y1="-2" x2="72" y2="195" stroke="var(--svg-axis)" stroke-width="1" stroke-dasharray="6 3"/>
        <text x="77" y="196" fill="var(--svg-axis)" font-size="11" font-weight="700">y</text>

        <!-- Flanges (top & bottom, B=120, t=6) -->
        <g class="svg-hotspot" data-hotspot="flange">
          <rect x="34" y="14" width="76" height="10" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="2" class="svg-draw-line" stroke-dasharray="600"/>
          <rect x="34" y="160" width="76" height="10" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="2" class="svg-draw-line" stroke-dasharray="600"/>
          <text x="72" y="9" fill="var(--svg-dim)" font-size="10.5" text-anchor="middle">B = 120 · t_f = 6 mm</text>
        </g>

        <!-- Double Webs (left & right, h_w=288, t_w=6) -->
        <g class="svg-hotspot" data-hotspot="web">
          <rect x="34" y="24" width="10" height="136" fill="var(--svg-fill-plate)" stroke="var(--svg-stroke)" stroke-width="2"/>
          <rect x="100" y="24" width="10" height="136" fill="var(--svg-fill-plate)" stroke="var(--svg-stroke)" stroke-width="2"/>
          <!-- 4 corner fillet welds -->
          <polygon points="34,24 29,24 34,29" fill="var(--eng-weld)"/>
          <polygon points="110,24 115,24 110,29" fill="var(--eng-weld)"/>
          <polygon points="34,160 29,160 34,155" fill="var(--eng-weld)"/>
          <polygon points="110,160 115,160 110,155" fill="var(--eng-weld)"/>
          <text x="116" y="72" fill="var(--eng-weld-ink)" font-size="10.5" font-weight="700">2 bụng</text>
          <text x="116" y="86" fill="var(--eng-weld-ink)" font-size="10">288×6 mm</text>
        </g>
        <text x="-6" y="182" fill="var(--svg-dim)" font-size="10.5">H = 300 mm</text>
      </g>
    `);
  }

  function renderCantileverTube() {
    return svgWrapper(`
      <!-- Left: Cantilever Beam I 500x220x6x8 finding [L_cx] -->
      <g class="svg-hotspot" data-hotspot="fixed-end">
        <rect x="24" y="28" width="18" height="148" fill="var(--svg-fill-plate)" stroke="var(--svg-stroke)" stroke-width="2"/>
        <line x1="42" y1="28" x2="42" y2="176" stroke="var(--svg-stroke)" stroke-width="2.5"/>
        <text x="33" y="192" fill="var(--svg-dim)" font-size="10" text-anchor="middle">Ngàm</text>
      </g>

      <g class="svg-hotspot" data-hotspot="cantilever">
        <!-- Uniform load q -->
        <rect x="42" y="54" width="194" height="22" fill="var(--eng-danger-bg)" stroke="var(--eng-danger)" stroke-width="1.2"/>
        <line x1="62" y1="54" x2="62" y2="74" stroke="var(--eng-danger)" stroke-width="1.5" marker-end="url(#arrRed)"/>
        <line x1="106" y1="54" x2="106" y2="74" stroke="var(--eng-danger)" stroke-width="1.5" marker-end="url(#arrRed)"/>
        <line x1="150" y1="54" x2="150" y2="74" stroke="var(--eng-danger)" stroke-width="1.5" marker-end="url(#arrRed)"/>
        <line x1="194" y1="54" x2="194" y2="74" stroke="var(--eng-danger)" stroke-width="1.5" marker-end="url(#arrRed)"/>
        <line x1="236" y1="36" x2="236" y2="74" stroke="var(--eng-danger)" stroke-width="2.6" marker-end="url(#arrRed)"/>
        <text x="139" y="45" fill="var(--eng-danger)" font-size="11" font-weight="700" text-anchor="middle">Dầm công xôn I 500×220×6×8</text>
        <!-- Cantilever beam -->
        <rect x="42" y="78" width="194" height="22" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="2" class="svg-draw-line" stroke-dasharray="600"/>
        <!-- Deflection curve -->
        <path d="M 42 100 Q 150 108 236 144" fill="none" stroke="var(--eng-tension)" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="220" y="160" fill="var(--eng-tension)" font-size="10.5" font-weight="700" text-anchor="middle">Δ_cx ≤ [Δ]</text>
        <!-- Dimension [L_cx] -->
        <line x1="42" y1="208" x2="236" y2="208" stroke="var(--svg-dim)" stroke-width="1.6" marker-start="url(#arrDim)" marker-end="url(#arrDim)"/>
        <text x="139" y="226" fill="var(--eng-weld-ink)" font-size="11.5" font-weight="700" text-anchor="middle">Tìm [L_cx] = min(L_bền, L_võng)</text>
      </g>

      <!-- Divider -->
      <line x1="268" y1="18" x2="268" y2="232" stroke="var(--border-subtle)" stroke-width="1" stroke-dasharray="4 3"/>

      <!-- Right: Circular tube D-108x5 with 2 slots b_r=6mm -->
      <g transform="translate(284, 30)" class="svg-hotspot" data-hotspot="tube-slot">
        <text x="76" y="-4" fill="var(--svg-text)" font-size="11.5" font-weight="700" text-anchor="middle">Thanh giằng D-108×5</text>
        <text x="76" y="11" fill="var(--eng-danger)" font-size="10.2" font-weight="700" text-anchor="middle">Xẻ 2 rãnh b_r = 6 mm</text>

        <!-- Axes -->
        <line x1="12" y1="96" x2="140" y2="96" stroke="var(--svg-axis)" stroke-width="1" stroke-dasharray="5 3"/>
        <line x1="76" y1="26" x2="76" y2="168" stroke="var(--svg-axis)" stroke-width="1" stroke-dasharray="5 3"/>

        <!-- Slotted tube arcs -->
        <path d="M 70 46 A 50 50 0 0 0 70 146 L 70 135 A 39 39 0 0 1 70 57 Z" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="2" class="svg-draw-line" stroke-dasharray="600"/>
        <path d="M 82 46 A 50 50 0 0 1 82 146 L 82 135 A 39 39 0 0 0 82 57 Z" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="2" class="svg-draw-line" stroke-dasharray="600"/>

        <!-- Gusset plate through both slots -->
        <rect x="72.5" y="28" width="7" height="136" fill="var(--svg-fill-plate)" stroke="var(--eng-danger)" stroke-width="1.6"/>
        <!-- 4 fillet welds -->
        <polygon points="72.5,46 67,46 72.5,40" fill="var(--eng-weld)"/>
        <polygon points="79.5,46 85,46 79.5,40" fill="var(--eng-weld)"/>
        <polygon points="72.5,146 67,146 72.5,152" fill="var(--eng-weld)"/>
        <polygon points="79.5,146 85,146 79.5,152" fill="var(--eng-weld)"/>

        <text x="76" y="186" fill="var(--svg-dim)" font-size="10.5" font-weight="700" text-anchor="middle">A_n = A − 2·b_r·t</text>
        <text x="76" y="202" fill="var(--text-secondary)" font-size="10" text-anchor="middle">(16.18 − 0.60 = 15.58 cm²)</text>
      </g>
    `);
  }

  function renderBeamSplice() {
    let fBolts = '';
    [98, 128, 158, 188, 232, 262, 292, 322].forEach((x) => {
      fBolts += `<line x1="${x}" y1="30" x2="${x}" y2="58" stroke="var(--eng-weld)" stroke-width="2.2"/>`;
      fBolts += `<line x1="${x}" y1="168" x2="${x}" y2="196" stroke="var(--eng-weld)" stroke-width="2.2"/>`;
    });
    let wBolts = '';
    [144, 178, 242, 276].forEach((x) => {
      [82, 113, 144].forEach((y) => {
        wBolts += `<circle cx="${x}" cy="${y}" r="4.5" fill="var(--bg-surface-solid)" stroke="var(--eng-danger)" stroke-width="1.8"/>`;
      });
    });

    return svgWrapper(`
      <!-- Title -->
      <text x="210" y="18" fill="var(--svg-text)" font-size="11.5" font-weight="700" text-anchor="middle">Mối nối dầm I 570×250×8×12 · Bu lông M20 (cấp 8.8)</text>

      <!-- Left & Right I-beam segments -->
      <rect x="34" y="44" width="172" height="12" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
      <rect x="214" y="44" width="172" height="12" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
      <rect x="34" y="170" width="172" height="12" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
      <rect x="214" y="170" width="172" height="12" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
      <rect x="34" y="56" width="172" height="114" fill="var(--svg-fill-plate)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
      <rect x="214" y="56" width="172" height="114" fill="var(--svg-fill-plate)" stroke="var(--svg-stroke)" stroke-width="1.5"/>

      <!-- Splice centerline -->
      <line x1="210" y1="24" x2="210" y2="216" stroke="var(--svg-axis)" stroke-width="1.2" stroke-dasharray="6 3"/>

      <!-- Flange splice plates PL1 -->
      <g class="svg-hotspot" data-hotspot="flange-plate">
        <rect x="82" y="34" width="256" height="10" fill="var(--eng-tension-bg)" stroke="var(--eng-tension)" stroke-width="2" class="svg-draw-line" stroke-dasharray="600"/>
        <rect x="82" y="182" width="256" height="10" fill="var(--eng-tension-bg)" stroke="var(--eng-tension)" stroke-width="2" class="svg-draw-line" stroke-dasharray="600"/>
        ${fBolts}
        <text x="346" y="41" fill="var(--eng-tension)" font-size="10.5" font-weight="700">PL1 (Cánh · M_f)</text>
      </g>

      <!-- Web splice plates 2 x PL2 + M20 bolts -->
      <g class="svg-hotspot" data-hotspot="web-plate">
        <rect x="122" y="64" width="176" height="98" rx="3" fill="var(--eng-danger-bg)" stroke="var(--eng-danger)" stroke-width="2"/>
        ${wBolts}
        <text x="306" y="110" fill="var(--eng-danger)" font-size="10.5" font-weight="700">2×PL2 (Bụng)</text>
        <text x="306" y="125" fill="var(--svg-dim)" font-size="9.8">M_w + V·e (n_v=2)</text>
      </g>

      <!-- External V and M -->
      <g class="svg-hotspot" data-hotspot="forces">
        <line x1="18" y1="74" x2="18" y2="132" stroke="var(--eng-danger)" stroke-width="2.8" marker-end="url(#arrRed)"/>
        <text x="18" y="66" fill="var(--eng-danger)" font-size="11" font-weight="700" text-anchor="middle">V</text>
        <path d="M 404 82 A 22 22 0 1 1 426 118" fill="none" stroke="var(--eng-weld)" stroke-width="2.4" marker-end="url(#arrRed)"/>
        <text x="418" y="142" fill="var(--eng-weld-ink)" font-size="11" font-weight="700" text-anchor="middle">M</text>
        <text x="210" y="234" fill="var(--svg-dim)" font-size="10.5" text-anchor="middle">M20 (8.8): PL1 chịu N_f = M_f/h_f · 2×PL2 chịu V + M_w + V·e</text>
      </g>
    `);
  }

  const RENDERERS = {
    'column-i': renderColumnI,
    'beam-i': renderBeamI,
    'truss-member': renderTrussMember,
    'weld-vm': renderWeldVM,
    'bolt-vm': renderBoltVM,
    'tension-staggered': renderTensionStaggered,
    'column-box': renderColumnBox,
    'cantilever-tube': renderCantileverTube,
    'beam-splice': renderBeamSplice
  };

  window.renderProblemSvg = function (container, problem) {
    if (!container || !problem) return;
    const cfg = problem.svgDiagramConfig || {};
    const fn = RENDERERS[cfg.type] || renderColumnI;
    const isExam = Boolean(window.BK_EXAM_LOCKED);
    let scale = 1;

    let svgMarkup = fn();
    if (isExam) {
      svgMarkup = svgMarkup
        .replace(/\bclass="svg-draw-line"/g, '')
        .replace(/\bstroke-dasharray="600"/g, '');
    }

    container.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; gap:8px; flex-wrap:wrap;">
        <span class="badge badge-tension">Bản vẽ SVG Tương tác — Di chuột/chạm chi tiết</span>
        <div style="display:flex; gap:4px;">
          <button class="btn btn-sm" data-zoom="out" title="Thu nhỏ">−</button>
          <button class="btn btn-sm" data-zoom="reset" title="Mặc định">100%</button>
          <button class="btn btn-sm" data-zoom="in" title="Phóng to">+</button>
        </div>
      </div>
      <div class="svg-viewport" style="overflow:auto; border-radius:8px;">
        <div class="svg-zoom-inner" style="transform-origin: center top; transition: ${isExam ? 'none' : 'transform 0.16s ease'};">
          ${svgMarkup}
        </div>
      </div>
      <div class="svg-hotspot-info" id="svg-hotspot-info">
        <strong>Gợi ý soi bản vẽ:</strong> Di chuột hoặc chạm vào vùng đỏ/vàng trên sơ đồ để xem nhanh lực và kích thước chuẩn TCVN 5575:2012.
      </div>
    `;

    const zoomInner = container.querySelector('.svg-zoom-inner');
    const infoBox = container.querySelector('#svg-hotspot-info');
    const hotspots = cfg.hotspots || [];

    function showHotspot(hid) {
      const item = hotspots.find((h) => h.id === hid);
      if (!item || !infoBox) return;
      container.querySelectorAll('.svg-hotspot').forEach((g) => g.classList.remove('active'));
      const activeG = container.querySelector(`.svg-hotspot[data-hotspot="${hid}"]`);
      if (activeG) activeG.classList.add('active');
      infoBox.innerHTML = `<strong>${item.label}:</strong> ${item.detail}`;
    }

    container.querySelectorAll('.svg-hotspot').forEach((g) => {
      const hid = g.getAttribute('data-hotspot');
      g.addEventListener('mouseenter', () => showHotspot(hid));
      g.addEventListener('click', (e) => {
        e.stopPropagation();
        showHotspot(hid);
      });
    });

    container.querySelectorAll('[data-zoom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-zoom');
        if (mode === 'in') scale = Math.min(1.6, +(scale + 0.2).toFixed(2));
        else if (mode === 'out') scale = Math.max(0.8, +(scale - 0.2).toFixed(2));
        else scale = 1;
        zoomInner.style.transform = `scale(${scale})`;
      });
    });
  };
})();
