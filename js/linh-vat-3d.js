/* Linh vật 3D: dựng khối bằng WebGL thuần, không cần thư viện ngoài.
   window.LV3D.tao() trả về bộ vẽ, hoặc null nếu máy không có WebGL (khi đó pixel-mobs.js dùng hình pixel cũ).
   Trục: y lên, z về phía người xem, chân ở y = 0, cao khoảng 2 đơn vị. */
(function () {
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, KHUNG = 2.95; // KHUNG: số đơn vị vừa một ô vẽ

  /* ---------- Khối cơ bản: lưới (hàng × cột) khép vòng, pháp tuyến hướng ra ngoài ---------- */
  function luoi(hang, cot, f, nap) {
    const v = [], id = [];
    for (let i = 0; i < hang; i++) for (let j = 0; j < cot; j++) v.push(...f(i, j));
    const k = (i, j) => i * cot + j % cot;
    for (let i = 0; i < hang - 1; i++) for (let j = 0; j < cot; j++) id.push(k(i, j), k(i, j + 1), k(i + 1, j), k(i, j + 1), k(i + 1, j + 1), k(i + 1, j));
    if (nap) for (const [i, ny] of [[0, 1], [hang - 1, -1]]) {
      const g = v.length / 6, y = v[k(i, 0) * 6 + 1]; v.push(0, y, 0, 0, ny, 0);
      for (let j = 0; j < cot; j++) { const p = k(i, j) * 6; v.push(v[p], v[p + 1], v[p + 2], 0, ny, 0); }
      for (let j = 0; j < cot; j++) { const a = g + 1 + j, b = g + 1 + (j + 1) % cot; ny > 0 ? id.push(g, b, a) : id.push(g, a, b); }
    }
    return { v: new Float32Array(v), id: new Uint16Array(id) };
  }
  // cột: [{x, z, a}] tâm góc bo và hướng; hy: nửa chiều cao; r: bán kính bo
  function bo(cot, hy, r, n = 5) {
    const h = []; for (const s of [1, -1]) for (let i = 0; i <= n; i++) h.push([s > 0 ? i / n * PI / 2 : PI / 2 + i / n * PI / 2, s]);
    return luoi(h.length, cot.length, (i, j) => { const [p, s] = h[i], c = cot[j], nx = sin(p) * cos(c.a), nz = sin(p) * sin(c.a), ny = cos(p); return [c.x + r * nx, s * (hy - r) + r * ny, c.z + r * nz, nx, ny, nz]; }, true);
  }
  const vong = (R, n) => Array.from({ length: n }, (_, i) => { const a = i / n * 2 * PI; return { x: R * cos(a), z: R * sin(a), a }; });
  const hop = (w, h, d, r) => { const c = []; for (let q = 0; q < 4; q++) for (let i = 0; i <= 5; i++) { const a = q * PI / 2 + i / 5 * PI / 2, m = q * PI / 2 + PI / 4; c.push({ x: Math.sign(cos(m)) * (w / 2 - r), z: Math.sign(sin(m)) * (d / 2 - r), a }); } return bo(c, h / 2, r); };
  const luc = (R, h, r) => { const c = []; for (let q = 0; q < 6; q++) for (let i = 0; i <= 3; i++) { const m = q * PI / 3; c.push({ x: (R - r) * cos(m), z: (R - r) * sin(m), a: m - PI / 6 + i / 3 * PI / 3 }); } return bo(c, h / 2, r, 4); };
  const tru = (R, h, r, n = 28) => bo(vong(R - r, n), h / 2, r, 3);
  const cau = (n = 26) => bo(vong(0, n), 1, 1, 8);
  const vom = () => luoi(9, 28, (i, j) => { const p = i / 8 * PI / 2, a = j / 28 * 2 * PI, x = sin(p) * cos(a), z = sin(p) * sin(a), y = cos(p); return [x, y, z, x, y, z]; });
  const non = () => { const pr = []; for (let i = 0; i <= 4; i++) { const p = i / 4 * 1.12; pr.push([.13 * sin(p), .87 + .13 * cos(p), sin(p), cos(p)]); } pr.push([.5, 0, sin(1.12), cos(1.12)]); return luoi(pr.length, 20, (i, j) => { const a = j / 20 * 2 * PI, [r, y, nr, ny] = pr[i]; return [r * cos(a), y, r * sin(a), nr * cos(a), ny, nr * sin(a)]; }); };
  // cung tròn trong mặt phẳng xy, dùng làm miệng cười và mắt cười
  const cung = (R, r, a0, a1) => luoi(11, 8, (i, j) => { const a = a0 + (a1 - a0) * i / 10, f = j / 8 * 2 * PI, tx = -sin(a) * Math.sign(a1 - a0), ty = cos(a) * Math.sign(a1 - a0), nx = -ty * cos(f), ny = tx * cos(f), nz = sin(f), e = r * (i === 0 || i === 10 ? .45 : 1); return [R * cos(a) + e * nx, R * sin(a) + e * ny, e * nz, nx, ny, nz]; });

  const KHOI = {
    cau: cau(), vom: vom(), non: non(), cuoi: cung(1, .2, PI * 1.12, PI * 1.88), hip: cung(1, .27, PI * .95, PI * .05),
    dia: tru(1, .16, .07), tay: tru(.12, .46, .115, 16), chan: tru(.15, .4, .1, 16), truc: tru(.5, 1, .06), que: tru(.05, 1, .04, 10),
    giay: hop(.32, .22, .46, .1), than: hop(.84, .74, .6, .26), daur: hop(1.34, .98, 1.02, .3), kinh: hop(1.08, .62, .2, .09), thanr: hop(.94, .7, .72, .2), nguc: hop(.5, .3, .1, .045),
    xich: hop(.32, .36, .86, .17), mu6: luc(.78, .46, .09), oc6: luc(.74, .23, .07), ren: tru(.5, .13, .06), thung: hop(1.02, .5, 1.9, .15), cabin: hop(.98, .86, .74, .2), kin: hop(.82, .5, .1, .045),
    canh: hop(.62, .11, 1.62, .04), bung: hop(.12, .42, 1.6, .03), banh: tru(.29, .24, .08, 24), mam: tru(.14, .27, .04, 16), can: hop(1.06, .2, .14, .06), soc: hop(.86, .1, .62, .045), gan: hop(.16, .1, .9, .045), cuon: tru(.1, .74, .03, 16)
  };

  /* ---------- Ma trận 4×4 theo cột ---------- */
  const nhan = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
  const mau = {}; const rgb = h => mau[h] || (mau[h] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255));
  let M, chong, ds;
  const V = {
    dau() { M = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); chong = []; ds = []; },
    nhom(f) { chong.push(M); f(); M = chong.pop(); return V; },
    t(x, y, z) { M = nhan(M, [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]); return V; },
    s(x, y = x, z = x) { M = nhan(M, [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1]); return V; },
    rx(a) { const c = cos(a), s = sin(a); M = nhan(M, [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); return V; },
    ry(a) { const c = cos(a), s = sin(a); M = nhan(M, [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); return V; },
    rz(a) { const c = cos(a), s = sin(a); M = nhan(M, [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); return V; },
    ve(k, m, bong = .35, sang = 0) { ds.push({ k, M, m: rgb(m), bong, sang }); return V; }
  };
  const o = (x, y, z, f) => V.nhom(() => { V.t(x, y, z); f(); });
  const elip = (x, y, z, a, b, c, m, bong, sang) => o(x, y, z, () => V.s(a, b, c).ve('cau', m, bong, sang));

  /* ---------- Mặt: mắt long lanh, chớp mắt, cười tít khi được chạm, tròn mắt khi bị nhấc ---------- */
  function mat(x, y, z, co, q, m = '#1B1F33') {
    for (const s of [-1, 1]) o(s * x, y, z, () => {
      if (q.vui > .3) return V.t(0, -.03 * co, .02).s(.1 * co).ve('hip', m, .1);
      const e = co * (1 + .22 * q.nhac), mo = Math.max(.08, q.mo);
      V.nhom(() => V.s(.105 * e, .145 * e * mo, .06).ve('cau', m, .9));
      if (mo > .5) { elip(-.032 * e, .055 * e, .055, .038 * e, .044 * e, .02, '#FFFFFF', 0, 1); elip(.036 * e, -.05 * e, .052, .018 * e, .02 * e, .012, '#FFFFFF', 0, 1); }
    });
  }
  function mieng(y, z, co, q, m = '#7A2E2E') {
    o(0, y, z, () => { if (q.nhac > .4) V.s(.06 * co, .08 * co, .03).ve('cau', m, .3); else if (q.vui > .3) V.nhom(() => V.t(0, .01, 0).s(.1 * co, .085 * co, .03).ve('cau', m, .3)); else V.t(0, .06 * co, 0).s(.095 * co).ve('cuoi', m, .1); });
  }
  const ma = (x, y, z, m = '#FF8FA3') => { for (const s of [-1, 1]) elip(s * x, y, z, .1, .06, .035, m, 0); };
  const mu = (r, m = '#FFC928', d = '#F2A900') => { V.nhom(() => V.s(r, r * .86, r).ve('vom', m, .8)); V.nhom(() => V.t(0, .02, r * .12).s(r * 1.17, .6, r * 1.2).ve('dia', d, .6)); V.nhom(() => V.t(0, r * .5, 0).s(r * .16, r * .45, r * .93).ve('cau', '#FFE07A', .8)); };

  /* ---------- Năm bạn. q: {d: pha bước, di: 0..1 đang đi, nhac: 0..1 bị nhấc, vui: 0..1, mo: độ mở mắt, t: giây} ---------- */
  const CON = {
    engineer(q) {
      const b = sin(q.d) * .75 * q.di + sin(q.t * 17) * .6 * q.nhac, tho = sin(q.t * 2.4) * .015;
      for (const s of [-1, 1]) o(s * .2, .44, 0, () => { V.rx(-s * b); V.nhom(() => V.t(0, -.16, 0).ve('chan', '#27408B', .2)); V.nhom(() => V.t(0, -.33, .05).ve('giay', '#7A4A2B', .4)); });
      o(0, .74 + tho, 0, () => { V.ve('than', '#1E8BF0', .3); V.nhom(() => V.t(0, -.06, 0).s(1.03, .16, 1.04).ve('than', '#FFE14D', .3, .25)); for (const s of [-1, 1]) V.nhom(() => V.t(s * .22, .1, .02).s(.15, .82, 1.03).ve('than', '#FFE14D', .3, .25)); });
      for (const s of [-1, 1]) o(s * .47, .95 + tho, 0, () => {
        V.rz(s * (.28 + 2.3 * Math.max(q.nhac, q.vui))).rx(s * b * .9 * (1 - q.vui)); V.nhom(() => V.t(0, -.19, 0).ve('tay', '#1E8BF0', .3)); elip(0, -.44, 0, .13, .13, .13, '#FFD0A6', .3);
        if (s > 0) V.nhom(() => V.t(0, -.45, .05).rx(PI / 2).ve('cuon', '#F5FAFF', .2).s(1.12, .2, 1.12).ve('cuon', '#5BB6FF', .2));
      });
      o(0, 1.42 + tho, 0, () => {
        V.rz(sin(q.d) * .06 * q.di + sin(q.t * 1.3) * .05).rx(-.12 * q.nhac); elip(0, 0, 0, .61, .55, .55, '#FFD9B5', .25); for (const s of [-1, 1]) elip(s * .6, -.05, 0, .09, .12, .09, '#FFC79A', .2);
        mat(.22, -.08, .5, 1.05, q); ma(.38, -.23, .41); mieng(-.27, .5, .9, q); V.t(0, .14, 0); mu(.64);
      });
    },
    weldbot(q) {
      const lac = sin(q.d * 2) * .03 * q.di;
      for (const s of [-1, 1]) o(s * .36, .19, 0, () => { V.ve('xich', '#3A4663', .3); for (let i = -1; i < 2; i++) V.nhom(() => V.t(s * .13, 0, i * .25).rx(q.d * 1.6).rz(PI / 2).s(.75, .28, .75).ve('mam', '#9FB2CF', .6)); });
      o(0, .66 + lac, 0, () => { V.ve('thanr', '#DCE6F5', .6); V.nhom(() => V.t(0, 0, .36).ve('nguc', '#FF9F2E', .5)); for (let i = -1; i < 2; i++) elip(i * .14, 0, .42, .045, .045, .03, ['#7CFFB2', '#FFF3A0', '#FF7A7A'][i + 1], .2, .5 + .5 * sin(q.t * 5 + i * 2)); });
      o(-.56, .78 + lac, 0, () => { V.rz(-.3 - 2 * Math.max(q.nhac, q.vui)).rx(sin(q.d) * .4 * q.di); V.t(0, -.17, 0).ve('tay', '#8FA3C4', .5); elip(0, -.27, 0, .14, .14, .14, '#FF9F2E', .5); });
      o(.56, .8 + lac, .05, () => { V.rx(-1.15 + sin(q.t * 3) * .12 - .7 * q.nhac).rz(.2); V.nhom(() => V.t(0, -.17, 0).ve('tay', '#8FA3C4', .5)); V.nhom(() => V.t(0, -.45, 0).s(1.5, .42, 1.5).ve('que', '#FF9F2E', .5)); V.nhom(() => V.t(0, -.68, 0).s(.8, .3, .8).ve('que', '#5B6B8C', .5));
        const n = .5 + .5 * sin(q.t * 31) * sin(q.t * 13); elip(0, -.86, 0, .07 + .05 * n, .07 + .05 * n, .07 + .05 * n, '#BDF3FF', 0, 1);
        for (let i = 0; i < 5; i++) { const p = (q.t * 1.9 + i * .2) % 1, a = i * 2.4; elip(cos(a) * p * .3, -.86 - p * .1, sin(a) * p * .3, .035 * (1 - p), .035 * (1 - p), .035 * (1 - p), i % 2 ? '#FFD94A' : '#FF9F2E', 0, 1); } });
      o(0, 1.44 + lac * 1.6, 0, () => {
        V.rz(sin(q.t * 1.7) * .06).ry(sin(q.t * .9) * .12); V.ve('daur', '#EAF1FB', .7); for (const s of [-1, 1]) V.nhom(() => V.t(s * .69, 0, 0).rz(PI / 2).s(.75, .55, .75).ve('banh', '#FF9F2E', .5));
        V.nhom(() => V.t(0, -.01, .47).ve('kinh', '#16213F', 1)); mat(.25, .02, .57, 1.05, q, '#5CE9FF'); mieng(-.2, .57, .75, q, '#5CE9FF');
        V.nhom(() => V.rz(sin(q.t * 6) * .12 * (.3 + q.di + q.nhac)).t(0, .6, 0).s(.8, .28, .8).ve('que', '#8FA3C4', .5)); elip(sin(q.t * 6) * -.09 * (.3 + q.di + q.nhac), .79, 0, .11, .11, .11, '#FF5A6E', .8, .35);
      });
    },
    bolt(q) {
      const b = sin(q.d) * .8 * q.di + sin(q.t * 16) * .6 * q.nhac, lac = sin(q.d) * .07 * q.di;
      for (const s of [-1, 1]) o(s * .22, .36, 0, () => { V.rx(-s * b); V.nhom(() => V.t(0, -.1, 0).s(.75, .7, .75).ve('chan', '#6C7A93', .5)); V.nhom(() => V.t(0, -.25, .06).ve('giay', '#FF6B5E', .5)); });
      V.rz(lac);
      for (let i = 0; i < 4; i++) o(0, .4 + i * .115, 0, () => V.s(1.02, 1, 1.02).ve('ren', i % 2 ? '#A9B7CE' : '#C9D5E8', .8));
      o(0, .74, 0, () => V.ry(q.t * .8 + q.d * .5 + q.vui * 5).ve('oc6', '#FFC04A', .9));
      o(0, 1.2, 0, () => V.s(1.16, .86, 1.16).ve('truc', '#D5E0F0', .8));
      for (const s of [-1, 1]) o(s * .58, 1.02, .05, () => { V.rz(s * (.55 + 2 * Math.max(q.nhac, q.vui))).rx(s * b * .8 * (1 - q.vui)); V.t(0, -.14, 0).s(.75, .8, .75).ve('tay', '#A9B7CE', .6); elip(0, -.28, 0, .16, .15, .16, '#FFFFFF', .3); });
      mat(.2, 1.24, .54, 1.05, q); ma(.36, 1.08, .45); mieng(1.05, .585, 1, q);
      o(0, 1.76, 0, () => { V.rz(sin(q.t * 1.5) * .04); V.ve('mu6', '#B4C3DB', 1); V.t(0, .23, 0).s(.52, .5, .52).ve('dia', '#DCE7F7', .8); });
    },
    sitecat(q) {
      const c = '#FF9A3D', dam = '#F07A1C', kem = '#FFF1DE';
      [[-.23, .42, 0], [.23, .42, PI], [-.23, -.42, PI], [.23, -.42, 0]].forEach(([x, z, p]) => o(x, .42, z, () => { V.rx(sin(q.d + p) * .7 * q.di + sin(q.t * 15 + p) * .55 * q.nhac); V.nhom(() => V.t(0, -.17, 0).ve('chan', c, .15)); elip(0, -.34, .05, .165, .1, .2, kem, .15); }));
      elip(0, .66 + sin(q.t * 2.6) * .012, -.04, .43, .4, .68, c, .2); elip(0, .56, .06, .34, .3, .56, kem, .1); for (const z of [-.36, -.1, .16]) elip(0, .9 - Math.abs(z + .1) * .14, z, .25, .17, .065, dam, .15);
      o(0, .8, -.62, () => { let g = .75; for (let i = 0; i < 9; i++) { V.rx(i ? -.02 - .1 * (i > 4 ? -1 : 1) : -g).rz(sin(q.t * (4 + 3 * q.di) - i * .5) * .13); V.t(0, .115, 0); const r = .125 - i * .003; V.nhom(() => V.s(r, r * 1.05, r).ve('cau', i > 6 ? kem : i % 3 === 2 ? dam : c, .15)); } });
      o(0, 1.24 + sin(q.d * 2) * .025 * q.di, .52, () => {
        V.rz(sin(q.t * 1.4) * .07).rx(-.1 * q.nhac); elip(0, 0, 0, .66, .56, .54, c, .2);
        for (const s of [-1, 1]) { o(s * .43, .3, -.02, () => { V.rz(-s * (.4 + .12 * Math.max(0, sin(q.t * 2.2 + s)))); V.nhom(() => V.s(.44, .5, .3).ve('non', dam, .15)); V.t(0, .05, .07).s(.26, .34, .2).ve('non', '#FFB3BD', .1); });
          elip(s * .13, -.2, .47, .17, .13, .12, kem, .15); for (const k of [-1, 1]) o(s * .52, -.16 + k * .045, .4, () => V.rz(PI / 2 + s * k * .16).s(.28, .42, .28).ve('que', '#FFFFFF', .1, .5)); elip(s * .5, .02 , .3, .1, .035, .1, dam, .1); }
        mat(.25, .03, .47, 1.12, q); ma(.42, -.17, .4); elip(0, -.12, .59, .065, .045, .04, '#FF6F86', .7); mieng(-.25, .56, .62, q);
        V.t(0, .3, .02).rx(-.08); mu(.42);
      });
    },
    steelcart(q) {
      const rung = sin(q.d * 3) * .012 * q.di + sin(q.t * 22) * .006;
      for (const s of [-1, 1]) for (const z of [-.58, .58]) o(s * .5, .29, z, () => { V.rx(q.d * 1.3 + q.t * 9 * q.nhac).rz(PI / 2); V.ve('banh', '#2B3350', .4).ve('mam', '#FFD75A', .7); for (let i = 0; i < 3; i++) V.nhom(() => V.ry(i * PI / 3).s(1.6, .3, .34).ve('mam', '#FFF0B8', .5)); });
      V.t(0, rung, 0);
      o(0, .56, 0, () => { V.ve('thung', '#FFB52E', .6); V.nhom(() => V.t(0, -.16, 1).ve('can', '#5A6788', .5)); V.nhom(() => V.t(0, -.16, -.97).ve('can', '#5A6788', .5)); });
      o(0, 1.06, .52, () => {
        V.ve('cabin', '#FFC94A', .6); V.nhom(() => V.t(0, .05, .35).ve('kin', '#E8F8FF', 1)); mat(.2, .06, .42, 1.12, q); V.nhom(() => V.t(0, .43, 0).s(.13, .1, .13).ve('truc', '#5A6788', .5)); elip(0, .53, 0, .12, .13, .12, '#FF5A4D', .7, .35 + .35 * sin(q.t * 7));
      });
      ma(.36, .66, .95, '#FF8A66'); mieng(.6, .98, .95, q); for (const s of [-1, 1]) elip(s * .4, .5, .93, .08, .08, .05, '#FFFBD6', .5, .8);
      o(0, .87 + Math.abs(sin(q.d * 1.5)) * .02 * q.di + .12 * q.nhac, -.32, () => { V.s(1, 1, .72).rx(-.05 * sin(q.d * 1.5) * q.di); V.ve('canh', '#36B6FF', .7); V.nhom(() => V.t(0, .23, 0).ve('bung', '#1C93DE', .6)); V.t(0, .46, 0).ve('canh', '#5CC8FF', .8); });
    }
  };

  /* ---------- Bộ vẽ ---------- */
  const VS = `attribute vec3 p,n;uniform mat4 M;uniform vec2 g;uniform float vien;varying vec3 N,E;
void main(){vec4 w=M*vec4(p,1.);vec3 a=M[0].xyz,b=M[1].xyz,c=M[2].xyz;N=normalize(cross(b,c)*n.x+cross(c,a)*n.y+cross(a,b)*n.z);
w.xyz+=N*vien;float u=g.x,v=g.y;vec3 q=vec3(w.x,w.y*u-w.z*v,w.y*v+w.z*u);N=vec3(N.x,N.y*u-N.z*v,N.y*v+N.z*u);
float k=9./(9.-q.z);E=normalize(vec3(-q.x,1.-q.y,9.-q.z));gl_Position=vec4(q.x*k/${(KHUNG / 2).toFixed(4)},(q.y-1.08)*k/${(KHUNG / 2).toFixed(4)},vien>0.?.98:-q.z/6.,1.);}`;
  const FS = `precision mediump float;varying vec3 N,E;uniform vec3 m;uniform vec2 h;uniform vec4 v;
void main(){if(v.a>0.){gl_FragColor=vec4(v.rgb*v.a,v.a);return;}vec3 n=normalize(N),e=normalize(E),l=normalize(vec3(-.45,.8,.65));
float d=dot(n,l),f=smoothstep(-.35,.95,d),r=pow(1.-max(dot(n,e),0.),3.);vec3 toi=m*mix(vec3(.6,.47,.62),vec3(.74,.66,.78),n.y*.5+.5);
vec3 c=mix(toi,m*1.08,f)+m*.1*max(n.y,0.);c+=h.x*pow(max(dot(n,normalize(l+e)),0.),42.)*.75;c+=h.x*.25*smoothstep(.55,.95,n.y)*.5;c+=r*vec3(.32,.42,.6)*(.35+.65*f);
gl_FragColor=vec4(mix(c,m,h.y),1.);}`;

  function tao() {
    const cv = document.createElement('canvas');
    const gl = cv.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'low-power' });
    if (!gl) return null;
    let P, U, luu, hong = false;
    function nap() {
      const sh = (k, s) => { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error(gl.getShaderInfoLog(x)); return x; };
      P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.bindAttribLocation(P, 0, 'p'); gl.bindAttribLocation(P, 1, 'n'); gl.linkProgram(P); gl.useProgram(P);
      U = {}; for (const u of ['M', 'g', 'vien', 'm', 'h', 'v']) U[u] = gl.getUniformLocation(P, u);
      luu = {}; for (const k in KHOI) { const a = gl.createBuffer(), b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, a); gl.bufferData(gl.ARRAY_BUFFER, KHOI[k].v, gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, KHOI[k].id, gl.STATIC_DRAW); luu[k] = [a, b, KHOI[k].id.length]; }
      gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.clearColor(0, 0, 0, 0); gl.uniform2f(U.g, cos(.2), sin(.2)); hong = false;
    }
    nap();
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); hong = true; });
    cv.addEventListener('webglcontextrestored', nap);
    function luot(vien) {
      let truoc = null; gl.uniform1f(U.vien, vien ? .045 : 0); gl.cullFace(vien ? gl.FRONT : gl.BACK); gl.uniform4f(U.v, ...(vien || [0, 0, 0, 0]));
      for (const x of ds) {
        if (vien && x.sang > .9) continue;
        if (x.k !== truoc) { const [a, b] = luu[x.k]; gl.bindBuffer(gl.ARRAY_BUFFER, a); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b); truoc = x.k; }
        gl.uniformMatrix4fv(U.M, false, x.M); if (!vien) { gl.uniform3fv(U.m, x.m); gl.uniform2f(U.h, x.bong, Math.max(0, Math.min(1, x.sang))); }
        gl.drawElements(gl.TRIANGLES, luu[x.k][2], gl.UNSIGNED_SHORT, 0);
      }
    }
    return {
      KHUNG,
      /* viec: [{ten, q, quay, bep, anh}]  quay: góc nhìn (0 = nhìn thẳng), bep: co giãn, anh: canvas 2D đích; px: cạnh một ô */
      ve(viec, px, sang) {
        if (hong) return; const W = px * viec.length; if (cv.width !== W || cv.height !== px) { cv.width = W; cv.height = px; }
        gl.viewport(0, 0, W, px); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        viec.forEach((v, i) => { gl.viewport(i * px, 0, px, px); V.dau(); V.s(1 / Math.sqrt(v.bep), v.bep, 1 / Math.sqrt(v.bep)).ry(v.quay); CON[v.ten](v.q); luot(sang ? [.12, .16, .32, 1] : [1, 1, 1, 1]); luot(null); });
        viec.forEach((v, i) => { if (v.anh.width !== px) v.anh.width = v.anh.height = px; const c = v.anh.getContext('2d'); c.clearRect(0, 0, px, px); c.drawImage(cv, i * px, 0, px, px, 0, 0, px, px); });
      }
    };
  }
  window.LV3D = { tao };
})();
