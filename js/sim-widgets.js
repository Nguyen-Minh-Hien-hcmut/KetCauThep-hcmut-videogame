/* ==========================================================================
   BK-STEEL SPRINT — 3 INTERACTIVE MECHANICAL SIMULATION WIDGETS
   1. Truss Bracing & Out-of-Plane Buckling (l_oy, λ_y, φ, [N])
   2. Bolt Group / Fillet Weld under simultaneous V & M
   3. Steel Beam Bending (M, σ_max, Δ/L) with real-time overload warning
   ========================================================================== */

(function () {
  // Exact 3-branch TCVN 5575:2012 buckling factor φ
  function calcPhiTCVN(lambda, f = 21, E = 20600) {
    const lbar = lambda * Math.sqrt(f / E);
    let phi = 1;
    if (lbar <= 2.5) {
      phi = 1 - (0.073 - 5.53 * (f / E)) * lbar * Math.sqrt(lbar);
    } else if (lbar <= 4.5) {
      phi = 1.47 - 13 * (f / E) - (0.371 - 27.3 * (f / E)) * lbar + (0.0275 - 5.53 * (f / E)) * lbar * lbar;
    } else {
      phi = 332 / (lbar * lbar * (51 - lbar));
    }
    return { lbar, phi: Math.max(0.05, Math.min(1, phi)) };
  }

  let widgetState = {
    // Widget 1: Truss bracing nodes [a, b, c, d, e] -> a & e always braced
    braced: [true, false, true, false, true],
    angleLayout: 'long', // 'long' (iy=3.31) | 'short' (iy=6.11)
    // Widget 2: Connection V & M
    connMode: 'bolt', // 'bolt' | 'weld'
    V: 200,
    M: 36,
    // Widget 3: Beam Bending
    q: 45,
    L: 8.0
  };

  function renderWidget1(host) {
    const nodes = ['a', 'b', 'c', 'd', 'e'];
    const panelLen = 3.0; // m
    // Compute max unbraced span l_oy between consecutive braced nodes
    let lastIdx = 0;
    let maxSpan = 1;
    let spans = [];
    for (let i = 1; i < nodes.length; i++) {
      if (widgetState.braced[i]) {
        const span = i - lastIdx;
        spans.push([lastIdx, i]);
        if (span > maxSpan) maxSpan = span;
        lastIdx = i;
      }
    }

    const loy = maxSpan * panelLen * 100; // cm
    const lox = panelLen * 100;           // 300 cm
    const isLong = widgetState.angleLayout === 'long';
    const ix = isLong ? 3.977 : 2.260;
    const iy = isLong ? 3.310 : 6.110;
    const A = 39.40;
    const lamX = lox / ix;
    const lamY = loy / iy;
    const lamMax = Math.max(lamX, lamY);
    const { lbar, phi } = calcPhiTCVN(lamMax, 21, 20600);
    const Ncap = phi * A * 0.9 * 21; // kN
    const passLambda = lamMax <= 120;

    // Build buckling wave path between braced points
    const xs = [36, 122, 208, 294, 380];
    let waveSvg = '';
    spans.forEach(([s, e], idx) => {
      const x1 = xs[s];
      const x2 = xs[e];
      const xm = (x1 + x2) / 2;
      const amp = (e - s) * 18 * (idx % 2 === 0 ? -1 : 1);
      waveSvg += `<path d="M ${x1} 76 Q ${xm} ${76 + amp} ${x2} 76" fill="none" stroke="${passLambda ? 'var(--eng-pass)' : 'var(--eng-danger)'}" stroke-width="2.6" stroke-dasharray="5 3"/>`;
    });

    const nodeCircles = xs.map((x, i) => {
      const on = widgetState.braced[i];
      const locked = i === 0 || i === 4;
      return `
        <g class="svg-hotspot" data-w1-node="${i}" style="cursor:${locked ? 'default' : 'pointer'};">
          <circle cx="${x}" cy="76" r="${on ? 9 : 7}" fill="${on ? 'var(--eng-pass)' : 'var(--eng-danger-bg)'}" stroke="${on ? '#fff' : 'var(--eng-danger)'}" stroke-width="2"/>
          <text x="${x}" y="106" fill="var(--svg-text)" font-size="11.5" font-weight="700" text-anchor="middle">${nodes[i]} ${on ? '(Giằng)' : '(Tự do)'}</text>
        </g>
      `;
    }).join('');

    host.innerHTML = `
      <div class="card-header">
        <h3 class="card-title">Widget 1: Mô phỏng Điểm giằng Dàn & Dạng Mất ổn định ngoài MP</h3>
        <span class="badge ${passLambda ? 'badge-pass' : 'badge-danger'}">${passLambda ? 'λ_max ≤ 120 ĐẠT' : 'λ_max > 120 KHÔNG ĐẠT'}</span>
      </div>
      <p style="margin:0 0 10px; font-size:12.5px; color:var(--text-secondary);">
        Click trực tiếp vào mắt <strong>b, c, d</strong> để bật/tắt điểm giằng mái và xem ${window.renderTex('l_{oy}', false)}, dạng uốn dọc và ${window.renderTex('[N]', false)} của thanh cánh <code>2L 125×80×10</code> thay đổi tức thì.
      </p>
      <div style="display:flex; gap:8px; margin-bottom:10px; flex-wrap:wrap;">
        <button class="btn btn-sm ${isLong ? 'btn-primary' : ''}" data-w1-layout="long">Ghép cạnh dài (i_y = 3.31 cm)</button>
        <button class="btn btn-sm ${!isLong ? 'btn-primary' : ''}" data-w1-layout="short">Ghép cạnh ngắn (i_y = 6.11 cm)</button>
      </div>
      <div class="svg-stage">
        <svg viewBox="0 0 416 130">
          <line x1="36" y1="76" x2="380" y2="76" stroke="var(--svg-stroke)" stroke-width="4"/>
          ${waveSvg}
          ${nodeCircles}
        </svg>
      </div>
      <div class="grid-4" style="margin-top:10px; gap:8px;">
        <div class="cd-box"><span class="cd-num" style="font-size:18px;">${(loy / 100).toFixed(1)}m</span><span class="cd-lbl">l_oy ngoài MP</span></div>
        <div class="cd-box"><span class="cd-num" style="font-size:18px; color:${passLambda ? 'var(--eng-pass-ink)' : 'var(--eng-danger-ink)'};">${lamMax.toFixed(1)}</span><span class="cd-lbl">λ_max (x:${lamX.toFixed(0)} / y:${lamY.toFixed(0)})</span></div>
        <div class="cd-box"><span class="cd-num" style="font-size:18px;">${phi.toFixed(3)}</span><span class="cd-lbl">Hệ số φ (λ̄=${lbar.toFixed(2)})</span></div>
        <div class="cd-box"><span class="cd-num" style="font-size:18px; color:var(--eng-weld-ink);">${Ncap.toFixed(1)}</span><span class="cd-lbl">Khả năng [N] (kN)</span></div>
      </div>
    `;

    host.querySelectorAll('[data-w1-node]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.getAttribute('data-w1-node'));
        if (idx === 0 || idx === 4) return;
        widgetState.braced[idx] = !widgetState.braced[idx];
        renderWidget1(host);
      });
    });

    host.querySelectorAll('[data-w1-layout]').forEach((btn) => {
      btn.addEventListener('click', () => {
        widgetState.angleLayout = btn.getAttribute('data-w1-layout');
        renderWidget1(host);
      });
    });
  }

  function renderWidget2(host) {
    const V = widgetState.V;
    const M = widgetState.M; // kNm
    const isBolt = widgetState.connMode === 'bolt';

    let mainVal = 0, limitVal = 0, unit = '', vecX = 0, vecY = 0, statusOk = true, detailLine1 = '', detailLine2 = '';
    if (isBolt) {
      // 8xM20 (8.8), Σr² = 840 cm², [N]_min = 85.32 kN
      const Nv = V / 8;
      const Nmx = (M * 100 * 12) / 840;
      const Nmy = (M * 100 * 5) / 840;
      mainVal = Math.sqrt(Nmx * Nmx + (Nv + Nmy) * (Nv + Nmy));
      limitVal = 85.32;
      unit = 'kN';
      vecX = Math.min(82, Nmx * 0.9);
      vecY = Math.min(72, (Nv + Nmy) * 0.9);
      statusOk = mainVal <= limitVal;
      detailLine1 = `N_V = ${Nv.toFixed(2)} kN · N_Mx = ${Nmx.toFixed(2)} kN · N_My = ${Nmy.toFixed(2)} kN`;
      detailLine2 = `Hợp lực N_max = ${mainVal.toFixed(2)} kN vs [N]_min = 85.32 kN`;
    } else {
      // 2 vertical welds l_w=30cm, h_f=8mm -> A_w=48 cm², W_w=240 cm³, limit=11.34 kN/cm²
      const tauV = V / 48;
      const tauM = (M * 100) / 240;
      mainVal = Math.sqrt(tauV * tauV + tauM * tauM);
      limitVal = 11.34;
      unit = 'kN/cm²';
      vecX = Math.min(82, tauM * 5.2);
      vecY = Math.min(72, tauV * 8.5);
      statusOk = mainVal <= limitVal;
      detailLine1 = `τ_V = ${tauV.toFixed(2)} kN/cm² · τ_M = ${tauM.toFixed(2)} kN/cm²`;
      detailLine2 = `τ_td = ${mainVal.toFixed(2)} kN/cm² vs (βf_w)_min·γ_c = 11.34 kN/cm²`;
    }

    const utilPct = ((mainVal / limitVal) * 100).toFixed(1);

    host.innerHTML = `
      <div class="card-header">
        <h3 class="card-title">Widget 2: Vector Hợp lực Liên kết chịu đồng thời V & M</h3>
        <span class="badge ${statusOk ? 'badge-pass' : 'badge-danger'}">${statusOk ? 'ĐẠT' : 'QUÁ TẢI!'} (${utilPct}%)</span>
      </div>
      <div style="display:flex; gap:8px; margin-bottom:8px; flex-wrap:wrap;">
        <button class="btn btn-sm ${isBolt ? 'btn-primary' : ''}" data-w2-mode="bolt">Nhóm 8 Bu lông M20 (8.8)</button>
        <button class="btn btn-sm ${!isBolt ? 'btn-primary' : ''}" data-w2-mode="weld">2 Đường hàn góc N42 (h_f=8)</button>
      </div>
      <div class="sim-slider-row">
        <label>Lực cắt V:</label>
        <input type="range" min="40" max="400" step="10" value="${V}" id="w2-v"/>
        <span class="sim-readout">${V} kN</span>
      </div>
      <div class="sim-slider-row">
        <label>Mômen M:</label>
        <input type="range" min="0" max="70" step="2" value="${M}" id="w2-m"/>
        <span class="sim-readout">${M} kN·m</span>
      </div>
      <div class="svg-stage">
        <svg viewBox="0 0 400 160">
          <rect x="46" y="18" width="130" height="124" rx="5" fill="var(--svg-fill-steel)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
          ${isBolt
            ? [80, 142].map((bx) => [38, 66, 94, 122].map((by) =>
                `<circle cx="${bx}" cy="${by}" r="${bx === 142 && by === 38 ? 7 : 5}" fill="${bx === 142 && by === 38 ? (statusOk ? 'var(--eng-weld)' : 'var(--eng-danger)') : 'var(--bg-surface-solid)'}" stroke="var(--svg-stroke)" stroke-width="1.6"/>`
              ).join('')).join('')
            : `<rect x="168" y="24" width="10" height="112" fill="var(--eng-weld)" rx="2"/><circle cx="173" cy="28" r="6" fill="${statusOk ? 'var(--eng-pass)' : 'var(--eng-danger)'}"/>`
          }
          <!-- Force vectors at critical point -->
          <g transform="translate(${isBolt ? 142 : 173}, ${isBolt ? 38 : 28})">
            <line x1="0" y1="0" x2="${vecX}" y2="0" stroke="var(--eng-tension)" stroke-width="2.4"/>
            <line x1="0" y1="0" x2="0" y2="${vecY}" stroke="var(--eng-danger)" stroke-width="2.4"/>
            <line x1="0" y1="0" x2="${vecX}" y2="${vecY}" stroke="${statusOk ? 'var(--eng-pass)' : 'var(--eng-danger)'}" stroke-width="3.2"/>
            <circle cx="${vecX}" cy="${vecY}" r="3.5" fill="${statusOk ? 'var(--eng-pass)' : 'var(--eng-danger)'}"/>
            <text x="${vecX + 6}" y="${vecY + 4}" fill="${statusOk ? 'var(--eng-pass-ink)' : 'var(--eng-danger-ink)'}" font-size="11.5" font-weight="800">${mainVal.toFixed(2)} ${unit}</text>
          </g>
          <text x="200" y="141" fill="var(--text-secondary)" font-size="9.5" text-anchor="middle">${detailLine1}</text>
          <text x="200" y="154" fill="var(--text-secondary)" font-size="9.5" font-weight="700" text-anchor="middle">${detailLine2}</text>
        </svg>
      </div>
    `;

    host.querySelectorAll('[data-w2-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        widgetState.connMode = b.getAttribute('data-w2-mode');
        renderWidget2(host);
      });
    });
    host.querySelector('#w2-v')?.addEventListener('input', (e) => {
      widgetState.V = Number(e.target.value);
      renderWidget2(host);
    });
    host.querySelector('#w2-m')?.addEventListener('input', (e) => {
      widgetState.M = Number(e.target.value);
      renderWidget2(host);
    });
  }

  function renderWidget3(host) {
    const q = widgetState.q; // kN/m
    const L = widgetState.L; // m
    const qtc = q * 0.8;
    const Wx = 2153.63;
    const Ix = 64609.0;
    const E = 20600;
    const limitSigma = 18.90; // γc*f = 0.9*21

    const Mmax = (q * L * L) / 8; // kNm
    const sigma = (Mmax * 100) / Wx;
    const deltaCm = (5 * (qtc / 100) * Math.pow(L * 100, 4)) / (384 * E * Ix);
    const deflRatio = (L * 100) / Math.max(deltaCm, 1e-6);

    const stressOk = sigma <= limitSigma;
    const deflOk = deflRatio >= 400;
    const bendPx = Math.min(46, Math.max(6, (sigma / limitSigma) * 28));
    const barW = Math.min(100, (sigma / limitSigma) * 100);

    host.innerHTML = `
      <div class="card-header">
        <h3 class="card-title">Widget 3: Biểu đồ M, Ứng suất σ & Võng Dầm I 600×250×8×12</h3>
        <span class="badge ${stressOk && deflOk ? 'badge-pass' : 'badge-danger'}">
          ${stressOk && deflOk ? 'Bền & Võng ĐẠT' : (!stressOk ? '⚠ σ > γ_c·f PHÁ HOẠI!' : '⚠ VÕNG QUÁ L/400!')}
        </span>
      </div>
      <div class="sim-slider-row">
        <label>Tải phân bố q:</label>
        <input type="range" min="15" max="90" step="5" value="${q}" id="w3-q"/>
        <span class="sim-readout">${q} kN/m</span>
      </div>
      <div class="sim-slider-row">
        <label>Nhịp dầm L:</label>
        <input type="range" min="5" max="11" step="0.5" value="${L}" id="w3-l"/>
        <span class="sim-readout">${L.toFixed(1)} m</span>
      </div>
      <div class="svg-stage">
        <svg viewBox="0 0 420 150">
          <!-- Beam Bending Curve -->
          <path d="M 32 48 Q 210 ${48 + bendPx} 388 48" fill="none" stroke="${stressOk ? 'var(--eng-tension)' : 'var(--eng-danger)'}" stroke-width="5"/>
          <path d="M 32 48 Q 210 ${48 + bendPx * 1.45} 388 48" fill="${stressOk ? 'var(--eng-tension-bg)' : 'var(--eng-danger-bg)'}" stroke="${stressOk ? 'var(--accent-primary)' : 'var(--eng-danger)'}" stroke-width="1.5" stroke-dasharray="4 3"/>
          <polygon points="32,50 22,64 42,64" fill="var(--svg-fill-plate)" stroke="var(--svg-stroke)"/>
          <polygon points="388,50 378,64 398,64" fill="var(--svg-fill-plate)" stroke="var(--svg-stroke)"/>
          <text x="210" y="28" fill="var(--svg-text)" font-size="11.5" font-weight="700" text-anchor="middle">
            M_max = ${Mmax.toFixed(1)} kN·m · σ_max = ${sigma.toFixed(2)} / ${limitSigma} kN/cm²
          </text>
          <!-- Stress utilization bar -->
          <rect x="40" y="118" width="340" height="14" rx="4" fill="var(--bg-elevated)" stroke="var(--border-subtle)"/>
          <rect x="40" y="118" width="${(340 * barW) / 100}" height="14" rx="4" fill="${stressOk ? 'var(--eng-pass)' : 'var(--eng-danger)'}"/>
          <text x="210" y="144" fill="${deflOk ? 'var(--eng-pass-ink)' : 'var(--eng-danger-ink)'}" font-size="11" font-weight="700" text-anchor="middle">
            Độ võng Δ = ${(deltaCm * 10).toFixed(1)} mm (Δ/L = 1/${Math.round(deflRatio)} vs [1/400] ${deflOk ? 'ĐẠT' : 'VƯỢT GIỚI HẠN'})
          </text>
        </svg>
      </div>
    `;

    host.querySelector('#w3-q')?.addEventListener('input', (e) => {
      widgetState.q = Number(e.target.value);
      renderWidget3(host);
    });
    host.querySelector('#w3-l')?.addEventListener('input', (e) => {
      widgetState.L = Number(e.target.value);
      renderWidget3(host);
    });
  }

  window.renderSimWidgets = function () {
    const w1 = document.getElementById('sim-widget-1');
    const w2 = document.getElementById('sim-widget-2');
    const w3 = document.getElementById('sim-widget-3');
    if (w1) renderWidget1(w1);
    if (w2) renderWidget2(w2);
    if (w3) renderWidget3(w3);
  };
})();
