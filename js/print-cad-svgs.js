/* ==========================================================================
   BK-STEEL SPRINT — ISO/TCVN BLACK-AND-WHITE CAD VECTOR DIAGRAMS (13 SCHEMATICS)
   Laser 600 DPI Crisp · Unique Pattern/Marker IDs · Zero Ink Smearing
   ========================================================================== */

(function () {
  const FONT = "'Times New Roman', Times, serif";

  function defs(id) {
    return (
      '<defs>' +
      `<pattern id="${id}-h45" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">` +
      '<line x1="0" y1="0" x2="0" y2="5" stroke="#222" stroke-width="0.55"/>' +
      '</pattern>' +
      `<pattern id="${id}-h135" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(135)">` +
      '<line x1="0" y1="0" x2="0" y2="5" stroke="#222" stroke-width="0.55"/>' +
      '</pattern>' +
      `<pattern id="${id}-conc" width="12" height="10" patternUnits="userSpaceOnUse">` +
      '<path d="M2,8 L4,5 L6,8 Z M9,3 L10.5,1 L11.5,3 Z" fill="none" stroke="#333" stroke-width="0.5"/>' +
      '<circle cx="8" cy="7.5" r="0.55" fill="#333"/><circle cx="2" cy="2.5" r="0.5" fill="#333"/>' +
      '</pattern>' +
      `<marker id="${id}-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="5" orient="auto-start-reverse">` +
      '<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#000"/>' +
      '</marker>' +
      `<marker id="${id}-dim" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="3.6" orient="auto-start-reverse">` +
      '<path d="M 0 2.2 L 9.5 5 L 0 7.8 z" fill="#1A1A1A"/>' +
      '</marker>' +
      '</defs>'
    );
  }

  function svgWrap(id, w, h, body) {
    return (
      `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="cad-svg" ` +
      `style="width:100%;height:auto;display:block;background:#FFFFFF;font-family:${FONT};" role="img" aria-label="${id}">` +
      defs(id) +
      body +
      '</svg>'
    );
  }

  function txt(x, y, label, opts) {
    const o = opts || {};
    const size = o.size || 9.5;
    const anchor = o.anchor || 'middle';
    const weight = o.bold ? '700' : '400';
    const italic = o.italic ? 'italic' : 'normal';
    const rot = o.rot ? ` transform="rotate(${o.rot} ${x} ${y})"` : '';
    return (
      `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" font-style="${italic}" ` +
      `fill="#000" style="paint-order:stroke;stroke:#FFFFFF;stroke-width:2.2;stroke-linejoin:round;"${rot}>${label}</text>`
    );
  }

  function axis(x1, y1, x2, y2) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#222" stroke-width="0.7" stroke-dasharray="8 2.5 1.8 2.5"/>`;
  }

  function dash(x1, y1, x2, y2) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#222" stroke-width="0.9" stroke-dasharray="4.5 2.5"/>`;
  }

  function dimH(id, x1, x2, y, label, dy) {
    const ly = y + (dy !== undefined ? dy : -3.5);
    return (
      `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#1A1A1A" stroke-width="0.7" marker-start="url(#${id}-dim)" marker-end="url(#${id}-dim)"/>` +
      txt((x1 + x2) / 2, ly, label, { size: 9, italic: true })
    );
  }

  function dimV(id, x, y1, y2, label, dx) {
    const lx = x + (dx !== undefined ? dx : -5);
    const my = (y1 + y2) / 2;
    return (
      `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#1A1A1A" stroke-width="0.7" marker-start="url(#${id}-dim)" marker-end="url(#${id}-dim)"/>` +
      txt(lx, my, label, { size: 9, italic: true, rot: -90 })
    );
  }

  function ext(x1, y1, x2, y2) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1A1A1A" stroke-width="0.6"/>`;
  }

  function weldTri(pts) {
    return `<polygon points="${pts}" fill="#000" stroke="#000" stroke-width="0.6"/>`;
  }

  // 1. cad-sections-ib (T02-A): Built-up I section & Built-up Box section
  function makeSectionsIB() {
    const id = 'cad-sections-ib';
    return svgWrap(id, 420, 172, `
      <!-- Left: Built-up I-Section -->
      <g transform="translate(10,0)">
        ${txt(95, 13, 'a) Mặt cắt chữ I tổ hợp hàn', { size: 10, bold: true })}
        ${axis(30, 92, 162, 92)}
        ${txt(167, 95, 'x', { size: 9.5, italic: true, bold: true })}
        ${axis(95, 22, 95, 162)}
        ${txt(101, 165, 'y', { size: 9.5, italic: true, bold: true })}

        <!-- Flanges & Web -->
        <rect x="47" y="34" width="96" height="11" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.35"/>
        <rect x="47" y="139" width="96" height="11" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.35"/>
        <rect x="90" y="45" width="10" height="94" fill="url(#${id}-h135)" stroke="#000" stroke-width="1.35"/>
        <!-- 4 fillet welds -->
        ${weldTri('90,45 84,45 90,51')}
        ${weldTri('100,45 106,45 100,51')}
        ${weldTri('90,139 84,139 90,133')}
        ${weldTri('100,139 106,139 100,133')}

        <!-- Dimensions -->
        ${ext(47, 34, 47, 23)}${ext(143, 34, 143, 23)}
        ${dimH(id, 47, 143, 26, 'b_f', -3)}
        ${ext(100, 45, 100, 58)}${ext(143, 45, 143, 58)}
        ${dimH(id, 100, 143, 56, 'b_0', 9)}
        ${ext(47, 34, 24, 34)}${ext(47, 150, 24, 150)}
        ${dimV(id, 27, 34, 150, 'h', -5)}
        ${ext(90, 45, 38, 45)}${ext(90, 139, 38, 139)}
        ${dimV(id, 41, 45, 139, 'h_w', -5)}
        <!-- t_f and t_w callouts -->
        <line x1="143" y1="39.5" x2="158" y2="39.5" stroke="#1A1A1A" stroke-width="0.7"/>
        ${txt(166, 42, 't_f', { size: 9, italic: true })}
        <line x1="100" y1="112" x2="122" y2="112" stroke="#1A1A1A" stroke-width="0.7"/>
        ${txt(130, 115, 't_w', { size: 9, italic: true })}
      </g>

      <!-- Divider -->
      <line x1="208" y1="16" x2="208" y2="162" stroke="#999" stroke-width="0.6" stroke-dasharray="3 3"/>

      <!-- Right: Built-up Box Section -->
      <g transform="translate(215,0)">
        ${txt(98, 13, 'b) Mặt cắt hộp tổ hợp hàn', { size: 10, bold: true })}
        ${axis(28, 92, 168, 92)}
        ${txt(174, 95, 'x', { size: 9.5, italic: true, bold: true })}
        ${axis(98, 22, 98, 162)}
        ${txt(104, 165, 'y', { size: 9.5, italic: true, bold: true })}

        <!-- Top & Bottom flanges -->
        <rect x="48" y="36" width="100" height="10" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.35"/>
        <rect x="48" y="138" width="100" height="10" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.35"/>
        <!-- Left & Right webs -->
        <rect x="54" y="46" width="9" height="92" fill="url(#${id}-h135)" stroke="#000" stroke-width="1.35"/>
        <rect x="133" y="46" width="9" height="92" fill="url(#${id}-h135)" stroke="#000" stroke-width="1.35"/>
        <!-- Outer corner welds -->
        ${weldTri('54,46 49,46 54,51')}
        ${weldTri('142,46 147,46 142,51')}
        ${weldTri('54,138 49,138 54,133')}
        ${weldTri('142,138 147,138 142,133')}

        <!-- Dimensions -->
        ${ext(48, 36, 48, 23)}${ext(148, 36, 148, 23)}
        ${dimH(id, 48, 148, 26, 'B', -3)}
        ${ext(48, 36, 26, 36)}${ext(48, 148, 26, 148)}
        ${dimV(id, 30, 36, 148, 'H', -5)}
        <line x1="148" y1="41" x2="164" y2="41" stroke="#1A1A1A" stroke-width="0.7"/>
        ${txt(172, 44, 't_f', { size: 9, italic: true })}
        <line x1="142" y1="112" x2="162" y2="112" stroke="#1A1A1A" stroke-width="0.7"/>
        ${txt(171, 115, 't_w', { size: 9, italic: true })}
      </g>
    `);
  }

  // 2. cad-tension-slot (T03-A): Staggered holes tension plate + Slotted circular tube (2 slots b_r=6mm)
  function makeTensionSlot() {
    const id = 'cad-tension-slot';
    return svgWrap(id, 420, 168, `
      <!-- Left: Staggered tension plate -->
      <g>
        ${txt(115, 13, 'a) Bản kéo lỗ so le (tuyến 1-1 vs 2-2)', { size: 9.5, bold: true })}
        <rect x="34" y="38" width="166" height="84" fill="#FFF" stroke="#000" stroke-width="1.35"/>
        <!-- Force arrows N -->
        <line x1="34" y1="80" x2="10" y2="80" stroke="#000" stroke-width="1.7" marker-end="url(#${id}-arr)"/>
        <line x1="200" y1="80" x2="224" y2="80" stroke="#000" stroke-width="1.7" marker-end="url(#${id}-arr)"/>
        ${txt(16, 72, 'N', { size: 10, bold: true, italic: true })}
        ${txt(217, 72, 'N', { size: 10, bold: true, italic: true })}

        <!-- Straight cut 1-1 -->
        ${dash(86, 26, 86, 134)}
        ${txt(78, 30, '1', { size: 9, bold: true })}
        ${txt(78, 138, '1', { size: 9, bold: true })}

        <!-- Zig-zag cut 2-2 -->
        <polyline points="86,38 86,62 128,98 170,62 170,38" fill="none" stroke="#000" stroke-width="1.2" stroke-dasharray="3 2"/>
        <line x1="128" y1="98" x2="128" y2="122" stroke="#000" stroke-width="1.2" stroke-dasharray="3 2"/>
        ${txt(136, 136, '2–2 (zíc-zắc)', { size: 8.5, bold: true })}

        <!-- Bolt holes d_0 -->
        <circle cx="86" cy="62" r="5.5" fill="#FFF" stroke="#000" stroke-width="1.2"/>
        <circle cx="128" cy="98" r="5.5" fill="#FFF" stroke="#000" stroke-width="1.2"/>
        <circle cx="170" cy="62" r="5.5" fill="#FFF" stroke="#000" stroke-width="1.2"/>
        <line x1="174" y1="58" x2="188" y2="46" stroke="#1A1A1A" stroke-width="0.65"/>
        ${txt(194, 48, 'd_0', { size: 9, italic: true })}

        <!-- s and u dimensions -->
        ${ext(86, 122, 86, 152)}${ext(128, 122, 128, 152)}
        ${dimH(id, 86, 128, 148, 's', 10)}
        ${ext(34, 62, 22, 62)}${ext(34, 98, 22, 98)}
        ${dimV(id, 24, 62, 98, 'u', -5)}
      </g>

      <line x1="236" y1="16" x2="236" y2="158" stroke="#999" stroke-width="0.6" stroke-dasharray="3 3"/>

      <!-- Right: Circular tube with 2 slots for gusset plate -->
      <g transform="translate(244,0)">
        ${txt(86, 13, 'b) Ống tròn xẻ 2 rãnh bản mã', { size: 9.5, bold: true })}
        <!-- Cross section of slotted tube -->
        ${axis(20, 82, 152, 82)}
        ${axis(86, 26, 86, 140)}

        <!-- Outer & inner ring with 2 slots at top & bottom -->
        <!-- Left arc -->
        <path d="M 80 42 A 40 40 0 0 0 80 122 L 80 113 A 31 31 0 0 1 80 51 Z" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.35"/>
        <!-- Right arc -->
        <path d="M 92 42 A 40 40 0 0 1 92 122 L 92 113 A 31 31 0 0 0 92 51 Z" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.35"/>

        <!-- Gusset plate inserted through 2 slots -->
        <rect x="82.5" y="28" width="7" height="108" fill="url(#${id}-h135)" stroke="#000" stroke-width="1.15"/>

        <!-- 4 fillet welds along slots -->
        ${weldTri('82.5,42 78.5,42 82.5,37')}
        ${weldTri('89.5,42 93.5,42 89.5,37')}
        ${weldTri('82.5,122 78.5,122 82.5,127')}
        ${weldTri('89.5,122 93.5,122 89.5,127')}

        <!-- Annotations -->
        <line x1="80" y1="36" x2="54" y2="28" stroke="#1A1A1A" stroke-width="0.65"/>
        ${txt(36, 30, '2 rãnh b_r=6', { size: 8.5, bold: true })}
        <line x1="120" y1="62" x2="144" y2="48" stroke="#1A1A1A" stroke-width="0.65"/>
        ${txt(152, 46, 'D×t', { size: 9, italic: true })}
        ${txt(86, 155, 'A_n = A − 2·b_r·t (2 rãnh!)', { size: 8.8, bold: true })}
      </g>
    `);
  }

  // 3. cad-col-mu (T04-A): 4 column end-restraint cases mu = 1.0, 0.7, 0.5, 2.0
  function makeColMu() {
    const id = 'cad-col-mu';
    function fixedBase(cx, y) {
      return (
        `<line x1="${cx - 18}" y1="${y}" x2="${cx + 18}" y2="${y}" stroke="#000" stroke-width="1.5"/>` +
        `<rect x="${cx - 18}" y="${y}" width="36" height="7" fill="url(#${id}-h45)" stroke="none"/>`
      );
    }
    function pinSupport(cx, y, top) {
      if (top) {
        return (
          `<circle cx="${cx}" cy="${y}" r="3.2" fill="#FFF" stroke="#000" stroke-width="1.2"/>` +
          `<polygon points="${cx - 3},${y} ${cx - 12},${y - 5} ${cx - 12},${y + 5}" fill="#FFF" stroke="#000" stroke-width="1"/>` +
          `<line x1="${cx - 14}" y1="${y - 7}" x2="${cx - 14}" y2="${y + 7}" stroke="#000" stroke-width="1.2"/>`
        );
      }
      return (
        `<circle cx="${cx}" cy="${y - 3}" r="3.2" fill="#FFF" stroke="#000" stroke-width="1.2"/>` +
        `<polygon points="${cx},${y} ${cx - 9},${y + 10} ${cx + 9},${y + 10}" fill="#FFF" stroke="#000" stroke-width="1.1"/>` +
        `<line x1="${cx - 14}" y1="${y + 10}" x2="${cx + 14}" y2="${y + 10}" stroke="#000" stroke-width="1.3"/>`
      );
    }
    return svgWrap(id, 420, 152, `
      ${txt(210, 13, '4 sơ đồ liên kết đầu cột tiêu chuẩn & hệ số chiều dài tính toán μ (l_0 = μ·L)', { size: 9.5, bold: true })}

      <!-- Case 1: Pin-Pin mu=1.0 -->
      <g transform="translate(55,0)">
        <line x1="0" y1="20" x2="0" y2="33" stroke="#000" stroke-width="1.5" marker-end="url(#${id}-arr)"/>
        ${txt(9, 27, 'N', { size: 9, bold: true, italic: true })}
        <line x1="0" y1="36" x2="0" y2="112" stroke="#000" stroke-width="1.5"/>
        <path d="M 0 36 Q 16 74 0 112" fill="none" stroke="#222" stroke-width="1" stroke-dasharray="4 2.5"/>
        ${pinSupport(0, 36, true)}
        ${pinSupport(0, 115, false)}
        ${txt(0, 136, 'Khớp – Khớp', { size: 8.8 })}
        ${txt(0, 148, 'μ = 1.0', { size: 10, bold: true })}
      </g>

      <!-- Case 2: Fixed-Pin mu=0.7 -->
      <g transform="translate(158,0)">
        <line x1="0" y1="20" x2="0" y2="33" stroke="#000" stroke-width="1.5" marker-end="url(#${id}-arr)"/>
        ${txt(9, 27, 'N', { size: 9, bold: true, italic: true })}
        <line x1="0" y1="36" x2="0" y2="118" stroke="#000" stroke-width="1.5"/>
        <path d="M 0 36 C 14 58, 12 86, 0 118" fill="none" stroke="#222" stroke-width="1" stroke-dasharray="4 2.5"/>
        ${pinSupport(0, 36, true)}
        ${fixedBase(0, 118)}
        ${txt(0, 136, 'Ngàm – Khớp', { size: 8.8 })}
        ${txt(0, 148, 'μ = 0.7', { size: 10, bold: true })}
      </g>

      <!-- Case 3: Fixed-Fixed mu=0.5 -->
      <g transform="translate(262,0)">
        <line x1="0" y1="20" x2="0" y2="33" stroke="#000" stroke-width="1.5" marker-end="url(#${id}-arr)"/>
        ${txt(9, 27, 'N', { size: 9, bold: true, italic: true })}
        <line x1="0" y1="36" x2="0" y2="118" stroke="#000" stroke-width="1.5"/>
        <path d="M 0 36 C 0 54, 14 60, 14 77 C 14 94, 0 100, 0 118" fill="none" stroke="#222" stroke-width="1" stroke-dasharray="4 2.5"/>
        ${fixedBase(0, 29)}
        ${fixedBase(0, 118)}
        ${txt(0, 136, 'Ngàm – Ngàm', { size: 8.8 })}
        ${txt(0, 148, 'μ = 0.5', { size: 10, bold: true })}
      </g>

      <!-- Case 4: Fixed-Free mu=2.0 -->
      <g transform="translate(362,0)">
        <line x1="0" y1="20" x2="0" y2="33" stroke="#000" stroke-width="1.5" marker-end="url(#${id}-arr)"/>
        ${txt(9, 27, 'N', { size: 9, bold: true, italic: true })}
        <line x1="0" y1="36" x2="0" y2="118" stroke="#000" stroke-width="1.5"/>
        <path d="M 16 37 Q 4 76 0 118" fill="none" stroke="#222" stroke-width="1" stroke-dasharray="4 2.5"/>
        <circle cx="0" cy="36" r="2.2" fill="#000"/>
        ${fixedBase(0, 118)}
        ${txt(0, 136, 'Ngàm – Tự do', { size: 8.8 })}
        ${txt(0, 148, 'μ = 2.0', { size: 10, bold: true })}
      </g>
    `);
  }

  // 4. cad-col-special (T05-A): 3 special column sections (Box, 2xI, Circular tube) + mid-height bracing
  function makeColSpecial() {
    const id = 'cad-col-special';
    return svgWrap(id, 420, 158, `
      <!-- 1. Box section -->
      <g transform="translate(10,0)">
        ${txt(46, 13, '1) Hộp □ H×B×t', { size: 9, bold: true })}
        ${axis(8, 82, 84, 82)}
        ${axis(46, 32, 46, 132)}
        <path d="M 24 44 H 68 V 120 H 24 Z M 31 51 V 113 H 61 V 51 Z" fill="url(#${id}-h45)" fill-rule="evenodd" stroke="#000" stroke-width="1.35"/>
        ${txt(46, 144, 'i_y < i_x (H > B)', { size: 8.5 })}
      </g>

      <!-- 2. 2xI Compound section -->
      <g transform="translate(108,0)">
        ${txt(52, 13, '2) Ghép 2×I', { size: 9, bold: true })}
        ${axis(8, 82, 96, 82)}
        ${axis(52, 32, 52, 132)}
        <!-- Left I -->
        <path d="M 18 46 H 48 V 53 H 36 V 111 H 48 V 118 H 18 V 111 H 30 V 53 H 18 Z" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.25"/>
        <!-- Right I -->
        <path d="M 56 46 H 86 V 53 H 74 V 111 H 86 V 118 H 56 V 111 H 68 V 53 H 56 Z" fill="url(#${id}-h135)" stroke="#000" stroke-width="1.25"/>
        <!-- Connecting battens / seam -->
        <line x1="48" y1="46" x2="56" y2="46" stroke="#000" stroke-width="1.35"/>
        <line x1="48" y1="118" x2="56" y2="118" stroke="#000" stroke-width="1.35"/>
        ${txt(52, 144, 'I_y = 2(I_y1 + A_1·c²)', { size: 8.3 })}
      </g>

      <!-- 3. Circular tube D x t -->
      <g transform="translate(216,0)">
        ${txt(46, 13, '3) Ống tròn D×t', { size: 9, bold: true })}
        ${axis(8, 82, 84, 82)}
        ${axis(46, 32, 46, 132)}
        <path d="M 46 46 A 36 36 0 1 0 46 118 A 36 36 0 1 0 46 46 Z M 46 53 A 29 29 0 1 1 46 111 A 29 29 0 1 1 46 53 Z" fill="url(#${id}-h45)" fill-rule="evenodd" stroke="#000" stroke-width="1.35"/>
        ${txt(46, 144, 'i_x = i_y ≈ 0.35·D', { size: 8.5 })}
      </g>

      <line x1="312" y1="16" x2="312" y2="148" stroke="#999" stroke-width="0.6" stroke-dasharray="3 3"/>

      <!-- 4. Mid-height bracing reducing l_oy by half -->
      <g transform="translate(320,0)">
        ${txt(48, 13, '4) Bổ sung giằng giữa', { size: 9, bold: true })}
        <line x1="42" y1="28" x2="42" y2="132" stroke="#000" stroke-width="1.6"/>
        <!-- S-curve buckling with mid brace -->
        <path d="M 42 28 Q 55 54 42 80 Q 29 106 42 132" fill="none" stroke="#222" stroke-width="1" stroke-dasharray="4 2.5"/>
        <!-- Mid-height brace triangle -->
        <circle cx="42" cy="80" r="3" fill="#000"/>
        <line x1="45" y1="80" x2="80" y2="80" stroke="#000" stroke-width="1.4"/>
        <polygon points="80,74 80,86 90,80" fill="#FFF" stroke="#000" stroke-width="1.1"/>
        ${txt(70, 72, 'Giằng mới', { size: 8.2, bold: true })}
        <!-- Dimensions L/2 -->
        ${ext(42, 28, 14, 28)}${ext(42, 80, 14, 80)}${ext(42, 132, 14, 132)}
        ${dimV(id, 18, 28, 80, 'l_oy/2', -5)}
        ${dimV(id, 18, 80, 132, 'l_oy/2', -5)}
        ${txt(48, 148, 'Giảm λ_y → 2×', { size: 8.5, bold: true })}
      </g>
    `);
  }

  // 5. cad-col-laced (T06-A): Laced 2-branch column (battens vs Z-lacing)
  function makeColLaced() {
    const id = 'cad-col-laced';
    return svgWrap(id, 420, 174, `
      <!-- Left: Batten-plate column -->
      <g transform="translate(8,0)">
        ${txt(96, 13, 'a) Cột rỗng bản giằng (λ_0y)', { size: 9.5, bold: true })}
        ${axis(96, 22, 96, 162)}
        ${txt(103, 165, 'y', { size: 9, italic: true, bold: true })}

        <!-- Two branches -->
        <rect x="64" y="26" width="12" height="130" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.35"/>
        <rect x="116" y="26" width="12" height="130" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.35"/>

        <!-- 3 Batten plates (h_b, t_b) -->
        <rect x="68" y="34" width="56" height="16" fill="#FFF" stroke="#000" stroke-width="1.2"/>
        <rect x="68" y="83" width="56" height="16" fill="#FFF" stroke="#000" stroke-width="1.2"/>
        <rect x="68" y="132" width="56" height="16" fill="#FFF" stroke="#000" stroke-width="1.2"/>

        <!-- Dimensions C, a, h_b -->
        ${ext(70, 26, 70, 19)}${ext(122, 26, 122, 19)}
        ${dimH(id, 70, 122, 21, 'C', -2.5)}
        ${ext(64, 42, 34, 42)}${ext(64, 91, 34, 91)}
        ${dimV(id, 38, 42, 91, 'a', -5)}
        ${ext(128, 83, 152, 83)}${ext(128, 99, 152, 99)}
        ${dimV(id, 148, 83, 99, 'h_b', 8)}
        ${txt(166, 124, 'Bản giằng', { size: 8.5 })}
        ${txt(166, 135, 'h_b × t_b', { size: 8.5, italic: true })}
      </g>

      <line x1="210" y1="16" x2="210" y2="164" stroke="#999" stroke-width="0.6" stroke-dasharray="3 3"/>

      <!-- Right: Z-Lacing column -->
      <g transform="translate(218,0)">
        ${txt(96, 13, 'b) Cột rỗng thanh giằng chữ Z', { size: 9.5, bold: true })}
        ${axis(96, 22, 96, 162)}
        ${txt(103, 165, 'y', { size: 9, italic: true, bold: true })}

        <!-- Two branches -->
        <rect x="64" y="26" width="12" height="130" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.35"/>
        <rect x="116" y="26" width="12" height="130" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.35"/>

        <!-- Z-lacing bars (diagonals + horizontals) -->
        <polyline points="76,34 116,34 76,74 116,74 76,114 116,114 76,150 116,150" fill="none" stroke="#000" stroke-width="1.6"/>
        <!-- Angle alpha_1 arc -->
        <path d="M 98 74 A 18 18 0 0 1 103 61" fill="none" stroke="#1A1A1A" stroke-width="0.8"/>
        ${txt(94, 66, 'α_1', { size: 8.8, italic: true })}
        <!-- d_1 callout -->
        <line x1="96" y1="94" x2="145" y2="94" stroke="#1A1A1A" stroke-width="0.7"/>
        ${txt(162, 97, 'd_1 (A_d1)', { size: 8.8, italic: true })}

        <!-- Dimensions C & panel a -->
        ${ext(70, 26, 70, 19)}${ext(122, 26, 122, 19)}
        ${dimH(id, 70, 122, 21, 'C', -2.5)}
        ${ext(64, 34, 34, 34)}${ext(64, 74, 34, 74)}
        ${dimV(id, 38, 34, 74, 'a', -5)}
        ${txt(162, 134, 'α_1 = 40°÷60°', { size: 8.3 })}
      </g>
    `);
  }

  // 6. cad-beam-stress (T07-A): I-beam section + sigma & tau stress diagrams + sigma_td point + cantilever L_cx
  function makeBeamStress() {
    const id = 'cad-beam-stress';
    return svgWrap(id, 420, 168, `
      <!-- 1. I-section -->
      <g transform="translate(8,0)">
        ${txt(44, 13, 'Mặt cắt dầm I', { size: 9, bold: true })}
        ${axis(8, 86, 255, 86)}
        <rect x="20" y="34" width="48" height="9" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.35"/>
        <rect x="20" y="129" width="48" height="9" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.35"/>
        <rect x="40" y="43" width="8" height="86" fill="url(#${id}-h135)" stroke="#000" stroke-width="1.35"/>
        <!-- Critical point 1 at flange-web junction -->
        <circle cx="44" cy="43" r="2.8" fill="#000"/>
        <line x1="44" y1="43" x2="248" y2="43" stroke="#222" stroke-width="0.65" stroke-dasharray="3 2"/>
        ${txt(14, 46, 'Điểm 1', { size: 8, bold: true })}
      </g>

      <!-- 2. Normal stress sigma -->
      <g transform="translate(106,0)">
        ${txt(28, 13, 'Biểu đồ σ', { size: 9, bold: true })}
        <line x1="28" y1="30" x2="28" y2="144" stroke="#000" stroke-width="1"/>
        <polygon points="28,34 4,34 28,86" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.15"/>
        <polygon points="28,86 52,138 28,138" fill="url(#${id}-h135)" stroke="#000" stroke-width="1.15"/>
        <circle cx="8" cy="43" r="2.3" fill="#000"/>
        ${txt(10, 29, 'σ_max', { size: 8.2, italic: true })}
        ${txt(44, 46, 'σ_1', { size: 8.5, bold: true, italic: true })}
        ${txt(46, 150, '+σ_max', { size: 8.2, italic: true })}
      </g>

      <!-- 3. Shear stress tau -->
      <g transform="translate(186,0)">
        ${txt(26, 13, 'Biểu đồ τ', { size: 9, bold: true })}
        <line x1="12" y1="30" x2="12" y2="144" stroke="#000" stroke-width="1"/>
        <path d="M 12 34 L 18 43 L 40 43 Q 54 86 40 129 L 18 129 L 12 138 Z" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.15"/>
        <circle cx="40" cy="43" r="2.3" fill="#000"/>
        ${txt(48, 41, 'τ_1', { size: 8.5, bold: true, italic: true })}
        ${txt(55, 84, 'τ_max', { size: 8.2, italic: true })}
        ${txt(32, 156, 'σ_td = √(σ_1²+3τ_1²)', { size: 8.2, bold: true })}
      </g>

      <line x1="268" y1="16" x2="268" y2="160" stroke="#999" stroke-width="0.6" stroke-dasharray="3 3"/>

      <!-- 4. Cantilever beam L_cx -->
      <g transform="translate(278,0)">
        ${txt(68, 13, 'Dầm công xôn [L_cx]', { size: 9.5, bold: true })}
        <!-- Fixed wall -->
        <rect x="8" y="34" width="12" height="92" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.2"/>
        <line x1="20" y1="34" x2="20" y2="126" stroke="#000" stroke-width="1.6"/>
        <!-- Beam -->
        <rect x="20" y="72" width="104" height="14" fill="#FFF" stroke="#000" stroke-width="1.35"/>
        <!-- Uniform load q -->
        <line x1="20" y1="48" x2="124" y2="48" stroke="#000" stroke-width="1"/>
        <line x1="34" y1="48" x2="34" y2="70" stroke="#000" stroke-width="1.1" marker-end="url(#${id}-arr)"/>
        <line x1="60" y1="48" x2="60" y2="70" stroke="#000" stroke-width="1.1" marker-end="url(#${id}-arr)"/>
        <line x1="86" y1="48" x2="86" y2="70" stroke="#000" stroke-width="1.1" marker-end="url(#${id}-arr)"/>
        <line x1="112" y1="48" x2="112" y2="70" stroke="#000" stroke-width="1.1" marker-end="url(#${id}-arr)"/>
        ${txt(72, 42, 'q (hoặc P đầu tự do)', { size: 8.3 })}
        <!-- Point load P at tip -->
        <line x1="124" y1="36" x2="124" y2="70" stroke="#000" stroke-width="1.7" marker-end="url(#${id}-arr)"/>
        ${txt(131, 44, 'P', { size: 9.5, bold: true, italic: true })}
        <!-- Deflection curve -->
        <path d="M 20 86 Q 76 92 124 114" fill="none" stroke="#222" stroke-width="1" stroke-dasharray="4 2.5"/>
        ${txt(124, 125, 'Δ_cx', { size: 8.8, italic: true })}
        <!-- Dimension L_cx -->
        ${ext(20, 126, 20, 146)}${ext(124, 114, 124, 146)}
        ${dimH(id, 20, 124, 142, 'L_cx', 10)}
      </g>
    `);
  }

  // 7. cad-beam-ltb-cut (T08-A): Compression flange bracing l_0 + Flange curtailment 1:5 taper
  function makeBeamLtbCut() {
    const id = 'cad-beam-ltb-cut';
    return svgWrap(id, 420, 158, `
      <!-- Left: Plan view of compression flange lateral bracing l_0 -->
      <g transform="translate(8,0)">
        ${txt(98, 13, 'a) Giằng cánh nén xác định l_0 (ỔĐTT)', { size: 9.3, bold: true })}
        <!-- Top flange plan view -->
        <rect x="14" y="56" width="172" height="18" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.35"/>
        <!-- Lateral braces at ends and midspan -->
        <line x1="14" y1="32" x2="14" y2="56" stroke="#000" stroke-width="1.5"/>
        <line x1="100" y1="32" x2="100" y2="56" stroke="#000" stroke-width="1.5"/>
        <line x1="186" y1="32" x2="186" y2="56" stroke="#000" stroke-width="1.5"/>
        <circle cx="14" cy="56" r="2.8" fill="#000"/>
        <circle cx="100" cy="56" r="2.8" fill="#000"/>
        <circle cx="186" cy="56" r="2.8" fill="#000"/>
        ${txt(100, 27, 'Điểm giằng cánh nén (dầm phụ / hệ giằng)', { size: 8.2 })}
        <!-- Lateral buckling sine wave -->
        <path d="M 14 65 Q 57 96 100 65 Q 143 34 186 65" fill="none" stroke="#222" stroke-width="1.1" stroke-dasharray="4.5 2.5"/>
        <!-- Dimensions l_0 -->
        ${ext(14, 74, 14, 114)}${ext(100, 74, 100, 114)}${ext(186, 74, 186, 114)}
        ${dimH(id, 14, 100, 110, 'l_0', 10)}
        ${dimH(id, 100, 186, 110, 'l_0', 10)}
        ${txt(98, 142, 'Kiểm tra l_0/b_f ≤ [l_0/b_f] hoặc φ_b', { size: 8.5, bold: true })}
      </g>

      <line x1="210" y1="16" x2="210" y2="148" stroke="#999" stroke-width="0.6" stroke-dasharray="3 3"/>

      <!-- Right: Flange width curtailment 1:5 taper -->
      <g transform="translate(218,0)">
        ${txt(96, 13, 'b) Cắt giảm bản cánh dầm vát 1:5', { size: 9.3, bold: true })}
        ${axis(12, 74, 184, 74)}
        <!-- Plan of curtailed flange -->
        <polygon points="16,58 58,58 92,42 180,42 180,106 92,106 58,90 16,90" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.35"/>
        <!-- Butt weld line -->
        <line x1="58" y1="58" x2="58" y2="90" stroke="#000" stroke-width="1.6"/>
        ${txt(58, 34, 'Hàn đối đầu', { size: 8.2 })}
        <line x1="58" y1="38" x2="58" y2="56" stroke="#1A1A1A" stroke-width="0.65" marker-end="url(#${id}-dim)"/>
        <!-- 1:5 taper callout -->
        ${txt(84, 38, 'Vát 1:5', { size: 8.8, bold: true })}
        <!-- b_f1 and b_f2 dims -->
        ${ext(16, 58, 8, 58)}${ext(16, 90, 8, 90)}
        ${dimV(id, 10, 58, 90, 'b_f1', -4)}
        ${ext(180, 42, 190, 42)}${ext(180, 106, 190, 106)}
        ${dimV(id, 188, 42, 106, 'b_f', 7)}
        <!-- l_cut -->
        ${ext(16, 90, 16, 126)}${ext(58, 90, 58, 126)}
        ${dimH(id, 16, 58, 122, 'x_cắt', 10)}
        ${txt(116, 142, 'b_f1 ≥ 0.5·b_f (vát êm ≤ 1:5)', { size: 8.4, bold: true })}
      </g>
    `);
  }

  // 8. cad-beam-stiffener (T08-B): Slender web with double transverse stiffeners & bearing stiffener
  function makeBeamStiffener() {
    const id = 'cad-beam-stiffener';
    return svgWrap(id, 420, 166, `
      <!-- Left: Beam elevation with bearing stiffener & intermediate transverse stiffeners -->
      <g transform="translate(8,0)">
        ${txt(132, 13, 'a) Bố trí sườn gối đầu dầm & sườn ngang trung gian', { size: 9.3, bold: true })}
        <!-- Top & bottom flanges -->
        <rect x="20" y="34" width="234" height="8" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.35"/>
        <rect x="20" y="114" width="234" height="8" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.35"/>
        <!-- Web -->
        <rect x="20" y="42" width="234" height="72" fill="#FFF" stroke="#000" stroke-width="1.2"/>
        <!-- Bearing stiffener at support -->
        <rect x="28" y="42" width="7" height="72" fill="url(#${id}-h135)" stroke="#000" stroke-width="1.35"/>
        <!-- Support triangle -->
        <polygon points="31.5,122 22,135 41,135" fill="#FFF" stroke="#000" stroke-width="1.2"/>
        <line x1="16" y1="135" x2="47" y2="135" stroke="#000" stroke-width="1.3"/>
        <!-- Intermediate transverse stiffeners -->
        <rect x="112" y="42" width="5" height="72" fill="url(#${id}-h135)" stroke="#000" stroke-width="1.2"/>
        <rect x="196" y="42" width="5" height="72" fill="url(#${id}-h135)" stroke="#000" stroke-width="1.2"/>

        <!-- Labels & Dimensions -->
        ${ext(31.5, 34, 31.5, 22)}${ext(114.5, 34, 114.5, 22)}${ext(198.5, 34, 198.5, 22)}
        ${dimH(id, 31.5, 114.5, 25, 'a ≤ 2·h_w', -3)}
        ${dimH(id, 114.5, 198.5, 25, 'a', -3)}
        ${ext(20, 42, 8, 42)}${ext(20, 114, 8, 114)}
        ${dimV(id, 11, 42, 114, 'h_w', -5)}
        ${txt(58, 148, 'Sườn gối', { size: 8.5, bold: true })}
        <line x1="48" y1="140" x2="35" y2="112" stroke="#1A1A1A" stroke-width="0.65" marker-end="url(#${id}-dim)"/>
        ${txt(156, 148, 'Sườn ngang đôi', { size: 8.5, bold: true })}
        <line x1="142" y1="140" x2="118" y2="112" stroke="#1A1A1A" stroke-width="0.65" marker-end="url(#${id}-dim)"/>
      </g>

      <line x1="276" y1="16" x2="276" y2="156" stroke="#999" stroke-width="0.6" stroke-dasharray="3 3"/>

      <!-- Right: Cross section showing double stiffener b_s, t_s -->
      <g transform="translate(284,0)">
        ${txt(62, 13, 'b) Mặt cắt sườn đôi', { size: 9.3, bold: true })}
        <rect x="20" y="34" width="84" height="9" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.35"/>
        <rect x="20" y="113" width="84" height="9" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.35"/>
        <rect x="58" y="43" width="8" height="70" fill="url(#${id}-h135)" stroke="#000" stroke-width="1.35"/>
        <!-- Stiffeners both sides -->
        <rect x="26" y="43" width="32" height="70" fill="#FFF" stroke="#000" stroke-width="1.15"/>
        <rect x="66" y="43" width="32" height="70" fill="#FFF" stroke="#000" stroke-width="1.15"/>
        <!-- Corner snipes -->
        <line x1="58" y1="49" x2="52" y2="43" stroke="#000" stroke-width="1"/>
        <line x1="66" y1="49" x2="72" y2="43" stroke="#000" stroke-width="1"/>
        <line x1="58" y1="107" x2="52" y2="113" stroke="#000" stroke-width="1"/>
        <line x1="66" y1="107" x2="72" y2="113" stroke="#000" stroke-width="1"/>

        <!-- b_s dimension -->
        ${ext(66, 122, 66, 136)}${ext(98, 122, 98, 136)}
        ${dimH(id, 66, 98, 132, 'b_s', 10)}
        ${txt(62, 156, 'b_s ≥ h_w/30+40 · t_s ≥ 2b_s√(f/E)', { size: 7.8, bold: true })}
      </g>
    `);
  }

  // 9. cad-truss-2l (T09-A): Truss with l_ox, l_oy bracing + 3 ways to pair 2L over gusset
  function makeTruss2L() {
    const id = 'cad-truss-2l';
    return svgWrap(id, 420, 172, `
      <!-- Left: Truss elevation marking l_ox & l_oy -->
      <g transform="translate(6,0)">
        ${txt(106, 13, 'a) Dàn thép: l_ox (trong MP) vs l_oy (ngoài MP)', { size: 9.2, bold: true })}
        <!-- Top & bottom chords -->
        <line x1="16" y1="54" x2="196" y2="54" stroke="#000" stroke-width="2"/>
        <line x1="16" y1="106" x2="196" y2="106" stroke="#000" stroke-width="1.4"/>
        <!-- Web members -->
        <polyline points="16,106 61,54 106,106 151,54 196,106" fill="none" stroke="#000" stroke-width="1.15"/>
        <line x1="16" y1="54" x2="16" y2="106" stroke="#000" stroke-width="1.15"/>
        <line x1="196" y1="54" x2="196" y2="106" stroke="#000" stroke-width="1.15"/>

        <!-- Braced nodes (filled) vs unbraced nodes (open) -->
        <circle cx="16" cy="54" r="3.6" fill="#000"/>
        <circle cx="61" cy="54" r="3.2" fill="#FFF" stroke="#000" stroke-width="1.2"/>
        <circle cx="106" cy="54" r="3.6" fill="#000"/>
        <circle cx="151" cy="54" r="3.2" fill="#FFF" stroke="#000" stroke-width="1.2"/>
        <circle cx="196" cy="54" r="3.6" fill="#000"/>

        ${txt(16, 44, 'Giằng', { size: 8, bold: true })}
        ${txt(61, 44, 'Tự do', { size: 7.8 })}
        ${txt(106, 44, 'Giằng', { size: 8, bold: true })}
        ${txt(196, 44, 'Giằng', { size: 8, bold: true })}

        <!-- Out-of-plane buckling arc -->
        <path d="M 16 54 Q 61 24 106 54" fill="none" stroke="#222" stroke-width="1" stroke-dasharray="4 2.5"/>

        <!-- Dimensions l_ox & l_oy -->
        ${ext(16, 106, 16, 146)}${ext(61, 106, 61, 128)}${ext(106, 106, 106, 146)}
        ${dimH(id, 16, 61, 124, 'l_ox', 9)}
        ${dimH(id, 16, 106, 144, 'l_oy = 2·l_ox', 10)}
      </g>

      <line x1="214" y1="16" x2="214" y2="162" stroke="#999" stroke-width="0.6" stroke-dasharray="3 3"/>

      <!-- Right: 3 ways to pair 2L over gusset plate -->
      <g transform="translate(220,0)">
        ${txt(96, 13, 'b) 3 cách ghép 2L qua bản mã (t_bm)', { size: 9.2, bold: true })}

        <!-- 1. Equal-leg 2L -->
        <g transform="translate(4, 34)">
          ${axis(26, -2, 26, 66)}
          <rect x="23" y="4" width="6" height="54" fill="url(#${id}-h135)" stroke="#000" stroke-width="1"/>
          <path d="M 23 12 H 4 V 18 H 17 V 46 H 23 Z" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.2"/>
          <path d="M 29 12 H 48 V 18 H 35 V 46 H 29 Z" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.2"/>
          ${txt(26, 78, 'Đều cạnh', { size: 8.3, bold: true })}
          ${txt(26, 89, '2L b×t', { size: 8 })}
        </g>

        <!-- 2. Long-legs back-to-back -->
        <g transform="translate(68, 34)">
          ${axis(26, -2, 26, 66)}
          <rect x="23" y="4" width="6" height="58" fill="url(#${id}-h135)" stroke="#000" stroke-width="1"/>
          <path d="M 23 10 H 8 V 16 H 17 V 54 H 23 Z" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.2"/>
          <path d="M 29 10 H 44 V 16 H 35 V 54 H 29 Z" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.2"/>
          ${txt(26, 78, 'Cạnh dài', { size: 8.3, bold: true })}
          ${txt(26, 89, '(l_ox > l_oy)', { size: 7.8 })}
        </g>

        <!-- 3. Short-legs back-to-back -->
        <g transform="translate(132, 34)">
          ${axis(30, -2, 30, 66)}
          <rect x="27" y="4" width="6" height="44" fill="url(#${id}-h135)" stroke="#000" stroke-width="1"/>
          <path d="M 27 14 H 2 V 20 H 21 V 38 H 27 Z" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.2"/>
          <path d="M 33 14 H 58 V 20 H 39 V 38 H 33 Z" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.2"/>
          ${txt(30, 78, 'Cạnh ngắn', { size: 8.3, bold: true })}
          ${txt(30, 89, '(l_oy > l_ox)', { size: 7.8 })}
        </g>

        ${txt(96, 152, 'Chú ý: i_y tăng khi t_bm tăng (dời trục song song)', { size: 8.2 })}
      </g>
    `);
  }

  // 10. cad-weld-types (T10-A): Skew butt weld alpha + Fillet weld V+M + Angle heel/toe welds
  function makeWeldTypes() {
    const id = 'cad-weld-types';
    return svgWrap(id, 420, 166, `
      <!-- 1. Skew Butt Weld -->
      <g transform="translate(6,0)">
        ${txt(58, 13, 'a) Hàn đối đầu xiên α', { size: 9, bold: true })}
        <polygon points="16,52 72,52 44,108 16,108" fill="#FFF" stroke="#000" stroke-width="1.3"/>
        <polygon points="75,52 104,52 104,108 47,108" fill="#FFF" stroke="#000" stroke-width="1.3"/>
        <!-- Skew weld seam -->
        <line x1="73.5" y1="52" x2="45.5" y2="108" stroke="#000" stroke-width="2.4"/>
        <!-- Tension N -->
        <line x1="16" y1="80" x2="3" y2="80" stroke="#000" stroke-width="1.5" marker-end="url(#${id}-arr)"/>
        <line x1="104" y1="80" x2="117" y2="80" stroke="#000" stroke-width="1.5" marker-end="url(#${id}-arr)"/>
        ${txt(9, 73, 'N', { size: 9, italic: true, bold: true })}
        ${txt(111, 73, 'N', { size: 9, italic: true, bold: true })}
        <!-- Angle alpha -->
        ${dash(45.5, 52, 45.5, 108)}
        <path d="M 45.5 84 A 24 24 0 0 1 56 87" fill="none" stroke="#1A1A1A" stroke-width="0.8"/>
        ${txt(53, 78, 'α', { size: 9, italic: true, bold: true })}
        ${txt(58, 132, 'l_w = b/cosα', { size: 8.5 })}
        ${txt(58, 146, 'σ=N·cos²α/(b·t)', { size: 8.2 })}
      </g>

      <line x1="128" y1="16" x2="128" y2="156" stroke="#999" stroke-width="0.6" stroke-dasharray="3 3"/>

      <!-- 2. Fillet Weld V + M -->
      <g transform="translate(134,0)">
        ${txt(68, 13, 'b) Hàn góc chịu V + M', { size: 9, bold: true })}
        <!-- Column -->
        <rect x="10" y="28" width="22" height="106" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.3"/>
        <!-- Bracket -->
        <polygon points="32,42 108,54 108,108 32,120" fill="#FFF" stroke="#000" stroke-width="1.3"/>
        <!-- 2 vertical fillet welds -->
        <rect x="30" y="46" width="5" height="70" fill="#000"/>
        <!-- Critical point -->
        <circle cx="32.5" cy="46" r="3" fill="#FFF" stroke="#000" stroke-width="1.4"/>
        <line x1="35" y1="46" x2="64" y2="46" stroke="#000" stroke-width="1.2" marker-end="url(#${id}-arr)"/>
        <line x1="32.5" y1="49" x2="32.5" y2="74" stroke="#000" stroke-width="1.2" marker-end="url(#${id}-arr)"/>
        ${txt(68, 42, 'τ_M', { size: 8.5, italic: true })}
        ${txt(44, 72, 'τ_V', { size: 8.5, italic: true })}
        <!-- External V and M -->
        <line x1="116" y1="36" x2="116" y2="74" stroke="#000" stroke-width="1.6" marker-end="url(#${id}-arr)"/>
        ${txt(124, 54, 'V', { size: 9.5, bold: true, italic: true })}
        <path d="M 114 90 A 13 13 0 1 1 124 112" fill="none" stroke="#000" stroke-width="1.4" marker-end="url(#${id}-arr)"/>
        ${txt(118, 126, 'M', { size: 9.5, bold: true, italic: true })}
        ${txt(68, 148, 'τ = √(τ_V² + τ_M²)', { size: 8.5, bold: true })}
      </g>

      <line x1="274" y1="16" x2="274" y2="156" stroke="#999" stroke-width="0.6" stroke-dasharray="3 3"/>

      <!-- 3. Angle Heel/Toe Welds -->
      <g transform="translate(280,0)">
        ${txt(66, 13, 'c) Hàn sống / mép thép góc', { size: 9, bold: true })}
        <!-- Gusset plate -->
        <rect x="14" y="34" width="66" height="92" fill="url(#${id}-h135)" stroke="#000" stroke-width="1.15"/>
        <!-- Angle member -->
        <rect x="44" y="54" width="84" height="50" fill="#FFF" stroke="#000" stroke-width="1.35"/>
        <line x1="44" y1="62" x2="128" y2="62" stroke="#000" stroke-width="0.9"/>
        ${axis(36, 72, 132, 72)}
        <!-- Force N -->
        <line x1="128" y1="72" x2="138" y2="72" stroke="#000" stroke-width="1.6" marker-end="url(#${id}-arr)"/>
        ${txt(132, 65, 'N', { size: 9, italic: true, bold: true })}

        <!-- Heel weld (top, longer: k*N) -->
        <rect x="44" y="50" width="48" height="4" fill="#000"/>
        ${txt(68, 45, 'Sống l_w1 (k·N)', { size: 8.2, bold: true })}

        <!-- Toe weld (bottom, shorter: (1-k)*N) -->
        <rect x="44" y="104" width="26" height="4" fill="#000"/>
        ${txt(70, 120, 'Mép l_w2 ((1−k)N)', { size: 8.2, bold: true })}
        ${txt(66, 148, 'k ≈ 0.7 (đều cạnh)', { size: 8.3 })}
      </g>
    `);
  }

  // 11. cad-bolt-vm (T11-A): Bolt group in-plane V+M + Flange out-of-plane M (tension/compression)
  function makeBoltVM() {
    const id = 'cad-bolt-vm';
    const bx = [52, 92];
    const by = [42, 68, 94, 120];
    let bolts = '';
    bx.forEach((x, xi) => {
      by.forEach((y, yi) => {
        const crit = xi === 1 && yi === 0;
        bolts += `<circle cx="${x}" cy="${y}" r="${crit ? 4.2 : 3.4}" fill="${crit ? '#000' : '#FFF'}" stroke="#000" stroke-width="1.2"/>`;
      });
    });

    return svgWrap(id, 420, 168, `
      <!-- Left: In-plane V + M bolt group -->
      <g transform="translate(8,0)">
        ${txt(98, 13, 'a) Nhóm bu lông chịu V + M trong mặt phẳng', { size: 9.2, bold: true })}
        <rect x="30" y="28" width="84" height="106" fill="#FFF" stroke="#000" stroke-width="1.35"/>
        ${axis(18, 81, 132, 81)}
        ${axis(72, 22, 72, 140)}
        ${bolts}
        <!-- Centroid O -->
        <circle cx="72" cy="81" r="2.2" fill="#000"/>
        ${txt(80, 77, 'O', { size: 8.8, bold: true })}

        <!-- Force vectors at critical top-right bolt (92, 42) -->
        <line x1="92" y1="42" x2="128" y2="42" stroke="#000" stroke-width="1.2" marker-end="url(#${id}-arr)"/>
        <line x1="92" y1="42" x2="92" y2="66" stroke="#000" stroke-width="1.2" marker-end="url(#${id}-arr)"/>
        <line x1="92" y1="42" x2="124" y2="63" stroke="#000" stroke-width="1.7" marker-end="url(#${id}-arr)"/>
        ${txt(140, 42, 'N_Mx', { size: 8.2, italic: true })}
        ${txt(144, 66, 'N_max', { size: 8.8, bold: true, italic: true })}

        <!-- External V, M -->
        <line x1="172" y1="44" x2="172" y2="80" stroke="#000" stroke-width="1.6" marker-end="url(#${id}-arr)"/>
        ${txt(182, 62, 'V', { size: 9.5, bold: true, italic: true })}
        <path d="M 164 96 A 14 14 0 1 1 178 118" fill="none" stroke="#000" stroke-width="1.4" marker-end="url(#${id}-arr)"/>
        ${txt(172, 132, 'M', { size: 9.5, bold: true, italic: true })}
        ${txt(98, 155, 'N_max = √((N_V+N_My)² + N_Mx²) ≤ [N]_min', { size: 8.3, bold: true })}
      </g>

      <line x1="214" y1="16" x2="214" y2="160" stroke="#999" stroke-width="0.6" stroke-dasharray="3 3"/>

      <!-- Right: Out-of-plane flange connection (end-plate) -->
      <g transform="translate(224,0)">
        ${txt(94, 13, 'b) Mặt bích chịu M ngoài mặt phẳng', { size: 9.2, bold: true })}
        <!-- Column flange -->
        <rect x="14" y="28" width="18" height="110" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.3"/>
        <!-- End plate -->
        <rect x="32" y="34" width="10" height="98" fill="url(#${id}-h135)" stroke="#000" stroke-width="1.25"/>
        <!-- Beam stub -->
        <rect x="42" y="48" width="58" height="7" fill="#FFF" stroke="#000" stroke-width="1.2"/>
        <rect x="42" y="110" width="58" height="7" fill="#FFF" stroke="#000" stroke-width="1.2"/>
        <rect x="42" y="55" width="58" height="55" fill="#FFF" stroke="#000" stroke-width="1"/>

        <!-- Tension bolts (top 3 rows) -->
        <line x1="8" y1="42" x2="48" y2="42" stroke="#000" stroke-width="1.7"/>
        <line x1="8" y1="64" x2="48" y2="64" stroke="#000" stroke-width="1.7"/>
        <line x1="8" y1="86" x2="48" y2="86" stroke="#000" stroke-width="1.7"/>
        <!-- Pivot / Neutral axis at bottom bolt/flange -->
        <circle cx="32" cy="113.5" r="3" fill="#000"/>
        ${axis(6, 113.5, 168, 113.5)}
        ${txt(154, 124, 'Tâm quay O (vùng nén)', { size: 8, bold: true })}

        <!-- Triangular tension force distribution -->
        <line x1="126" y1="36" x2="126" y2="113.5" stroke="#000" stroke-width="1"/>
        <polygon points="126,113.5 126,42 168,42" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.1"/>
        <line x1="126" y1="42" x2="166" y2="42" stroke="#000" stroke-width="1.3" marker-end="url(#${id}-arr)"/>
        <line x1="126" y1="64" x2="152" y2="64" stroke="#000" stroke-width="1.1" marker-end="url(#${id}-arr)"/>
        <line x1="126" y1="86" x2="140" y2="86" stroke="#000" stroke-width="1" marker-end="url(#${id}-arr)"/>
        ${txt(162, 36, 'N_max (kéo)', { size: 8.3, bold: true })}
        ${txt(94, 155, 'N_max = M·y_max / (2·Σy_i²) ≤ [N]_tb', { size: 8.3, bold: true })}
      </g>
    `);
  }

  // 12. cad-beam-splice (T12-A): Beam bolted splice PL1 flange + 2xPL2 web (M_f, M_w, V, e)
  function makeBeamSplice() {
    const id = 'cad-beam-splice';
    let flangeBolts = '';
    [98, 122, 146, 170, 206, 230, 254, 278].forEach((x) => {
      flangeBolts += `<line x1="${x}" y1="24" x2="${x}" y2="46" stroke="#000" stroke-width="1.3"/>`;
      flangeBolts += `<line x1="${x}" y1="122" x2="${x}" y2="144" stroke="#000" stroke-width="1.3"/>`;
    });
    let webBolts = '';
    [136, 162, 214, 240].forEach((x) => {
      [62, 84, 106].forEach((y) => {
        webBolts += `<circle cx="${x}" cy="${y}" r="2.8" fill="#FFF" stroke="#000" stroke-width="1.1"/>`;
      });
    });

    return svgWrap(id, 420, 174, `
      ${txt(210, 13, 'Chi tiết nối phân đoạn dầm I bằng bu lông: Bản cánh PL1 + 2 Bản ốp bụng PL2', { size: 9.4, bold: true })}

      <!-- Left & Right beam segments with small gap at x=188 -->
      <rect x="26" y="34" width="160" height="10" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.3"/>
      <rect x="190" y="34" width="160" height="10" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.3"/>
      <rect x="26" y="124" width="160" height="10" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.3"/>
      <rect x="190" y="124" width="160" height="10" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.3"/>
      <rect x="26" y="44" width="160" height="80" fill="#FFF" stroke="#000" stroke-width="1.2"/>
      <rect x="190" y="44" width="160" height="80" fill="#FFF" stroke="#000" stroke-width="1.2"/>

      <!-- Splice centerline -->
      ${axis(188, 20, 188, 152)}
      ${txt(188, 164, 'Mặt cắt nối (khe hở ~10 mm)', { size: 8.3 })}

      <!-- Flange splice plates PL1 (top & bottom) -->
      <rect x="84" y="27" width="208" height="7" fill="url(#${id}-h135)" stroke="#000" stroke-width="1.25"/>
      <rect x="84" y="134" width="208" height="7" fill="url(#${id}-h135)" stroke="#000" stroke-width="1.25"/>
      ${flangeBolts}

      <!-- Web splice plates 2 x PL2 -->
      <rect x="122" y="50" width="132" height="68" fill="#FFF" stroke="#000" stroke-width="1.35"/>
      ${webBolts}

      <!-- Force callouts M_f, M_w, V, e -->
      <line x1="292" y1="30" x2="322" y2="30" stroke="#000" stroke-width="1.4" marker-end="url(#${id}-arr)"/>
      ${txt(354, 33, 'PL1 (N_f = M_f / h_f)', { size: 8.6, bold: true })}

      <line x1="254" y1="84" x2="294" y2="84" stroke="#1A1A1A" stroke-width="0.7"/>
      ${txt(348, 80, '2×PL2 (M_w + V·e)', { size: 8.6, bold: true })}
      ${txt(348, 92, '2 mặt cắt trượt (n_v=2)', { size: 8 })}

      <!-- Eccentricity e from splice line to web bolt group centroid -->
      ${ext(188, 118, 188, 148)}${ext(227, 106, 227, 148)}
      ${dimH(id, 188, 227, 146, 'e', 9)}

      <!-- External V and M -->
      <line x1="16" y1="54" x2="16" y2="94" stroke="#000" stroke-width="1.6" marker-end="url(#${id}-arr)"/>
      ${txt(10, 74, 'V', { size: 9.5, bold: true, italic: true })}
      <path d="M 366 58 A 14 14 0 1 1 380 86" fill="none" stroke="#000" stroke-width="1.4" marker-end="url(#${id}-arr)"/>
      ${txt(394, 74, 'M', { size: 9.5, bold: true, italic: true })}
    `);
  }

  // 13. cad-col-base (T13-A): Pinned steel column base (base plate, traverse, stiffener, 2 M24 anchors, concrete reaction)
  function makeColBase() {
    const id = 'cad-col-base';
    return svgWrap(id, 420, 176, `
      <!-- Left: Elevation -->
      <g transform="translate(8,0)">
        ${txt(110, 13, 'a) Mặt đứng chân cột khớp (chịu N)', { size: 9.3, bold: true })}
        <!-- Axial load N -->
        <line x1="110" y1="18" x2="110" y2="36" stroke="#000" stroke-width="1.7" marker-end="url(#${id}-arr)"/>
        ${txt(121, 29, 'N', { size: 10, bold: true, italic: true })}

        <!-- Column shaft -->
        <rect x="86" y="38" width="48" height="72" fill="#FFF" stroke="#000" stroke-width="1.35"/>
        <line x1="93" y1="38" x2="93" y2="110" stroke="#000" stroke-width="1"/>
        <line x1="127" y1="38" x2="127" y2="110" stroke="#000" stroke-width="1"/>
        ${axis(110, 34, 110, 152)}

        <!-- Traverse beam (dầm đế) -->
        <rect x="64" y="76" width="92" height="34" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.35"/>
        <!-- Stiffener (sườn đế) -->
        <polygon points="86,62 64,76 86,76" fill="#FFF" stroke="#000" stroke-width="1.15"/>
        <polygon points="134,62 156,76 134,76" fill="#FFF" stroke="#000" stroke-width="1.15"/>
        <!-- Fillet welds -->
        ${weldTri('86,110 80,110 86,104')}
        ${weldTri('134,110 140,110 134,104')}

        <!-- Base plate B_bd x L_bd x t_bd -->
        <rect x="44" y="110" width="132" height="10" fill="url(#${id}-h135)" stroke="#000" stroke-width="1.45"/>

        <!-- Concrete pedestal -->
        <rect x="24" y="120" width="172" height="28" fill="url(#${id}-conc)" stroke="#000" stroke-width="1.2"/>

        <!-- 2 Anchor bolts M24 -->
        <line x1="56" y1="102" x2="56" y2="142" stroke="#000" stroke-width="1.7"/>
        <line x1="164" y1="102" x2="164" y2="142" stroke="#000" stroke-width="1.7"/>
        <rect x="52" y="106" width="8" height="4" fill="#000"/>
        <rect x="160" y="106" width="8" height="4" fill="#000"/>

        <!-- Concrete bearing reaction arrows -->
        <line x1="54" y1="166" x2="54" y2="150" stroke="#000" stroke-width="1.1" marker-end="url(#${id}-arr)"/>
        <line x1="82" y1="166" x2="82" y2="150" stroke="#000" stroke-width="1.1" marker-end="url(#${id}-arr)"/>
        <line x1="110" y1="166" x2="110" y2="150" stroke="#000" stroke-width="1.1" marker-end="url(#${id}-arr)"/>
        <line x1="138" y1="166" x2="138" y2="150" stroke="#000" stroke-width="1.1" marker-end="url(#${id}-arr)"/>
        <line x1="166" y1="166" x2="166" y2="150" stroke="#000" stroke-width="1.1" marker-end="url(#${id}-arr)"/>
        <line x1="44" y1="166" x2="176" y2="166" stroke="#000" stroke-width="1"/>
        ${txt(110, 174, 'σ_bt = N / (B_bđ·L_bđ) ≤ R_b,loc', { size: 8.2, bold: true })}

        <!-- Callouts -->
        <line x1="156" y1="88" x2="188" y2="72" stroke="#1A1A1A" stroke-width="0.65"/>
        ${txt(196, 68, 'Dầm đế', { size: 8.2, anchor: 'start' })}
        <line x1="145" y1="68" x2="188" y2="52" stroke="#1A1A1A" stroke-width="0.65"/>
        ${txt(196, 52, 'Sườn đế', { size: 8.2, anchor: 'start' })}
        <line x1="176" y1="115" x2="196" y2="115" stroke="#1A1A1A" stroke-width="0.65"/>
        ${txt(198, 118, 't_bđ', { size: 8.5, italic: true, anchor: 'start' })}
        ${txt(32, 98, '2 M24', { size: 8.2, bold: true })}
      </g>

      <line x1="242" y1="16" x2="242" y2="166" stroke="#999" stroke-width="0.6" stroke-dasharray="3 3"/>

      <!-- Right: Plan view of base plate showing zones 1, 2, 3 -->
      <g transform="translate(250,0)">
        ${txt(82, 13, 'b) Mặt bằng bản đế (chia ô uốn)', { size: 9.2, bold: true })}
        <!-- Base plate outline -->
        <rect x="26" y="34" width="112" height="96" fill="#FFF" stroke="#000" stroke-width="1.4"/>
        ${axis(14, 82, 150, 82)}
        ${axis(82, 24, 82, 140)}

        <!-- Column I-section footprint -->
        <rect x="54" y="54" width="56" height="7" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.2"/>
        <rect x="54" y="103" width="56" height="7" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.2"/>
        <rect x="78.5" y="61" width="7" height="42" fill="url(#${id}-h45)" stroke="#000" stroke-width="1.2"/>
        <!-- Traverse plates -->
        <rect x="40" y="48" width="84" height="6" fill="url(#${id}-h135)" stroke="#000" stroke-width="1.1"/>
        <rect x="40" y="110" width="84" height="6" fill="url(#${id}-h135)" stroke="#000" stroke-width="1.1"/>
        <!-- Anchor bolts -->
        <circle cx="38" cy="82" r="3.5" fill="#FFF" stroke="#000" stroke-width="1.2"/>
        <circle cx="126" cy="82" r="3.5" fill="#FFF" stroke="#000" stroke-width="1.2"/>
        ${txt(38, 74, 'M24', { size: 7.6 })}

        <!-- Zone labels -->
        ${txt(68, 82, 'Ô 4 cạnh', { size: 7.5 })}
        ${txt(116, 68, 'Ô công xôn', { size: 7.5 })}

        <!-- Dimensions B_bd & L_bd -->
        ${ext(26, 130, 26, 148)}${ext(138, 130, 138, 148)}
        ${dimH(id, 26, 138, 146, 'L_bđ', 10)}
        ${ext(138, 34, 156, 34)}${ext(138, 130, 156, 130)}
        ${dimV(id, 153, 34, 130, 'B_bđ', 7)}
        ${txt(82, 170, 't_bđ = √(6·M_max / (γ_c·f))', { size: 8.3, bold: true })}
      </g>
    `);
  }

  window.BK_CAD_SVGS = {
    'cad-sections-ib': makeSectionsIB(),
    'cad-tension-slot': makeTensionSlot(),
    'cad-col-mu': makeColMu(),
    'cad-col-special': makeColSpecial(),
    'cad-col-laced': makeColLaced(),
    'cad-beam-stress': makeBeamStress(),
    'cad-beam-ltb-cut': makeBeamLtbCut(),
    'cad-beam-stiffener': makeBeamStiffener(),
    'cad-truss-2l': makeTruss2L(),
    'cad-weld-types': makeWeldTypes(),
    'cad-bolt-vm': makeBoltVM(),
    'cad-beam-splice': makeBeamSplice(),
    'cad-col-base': makeColBase()
  };
})();
