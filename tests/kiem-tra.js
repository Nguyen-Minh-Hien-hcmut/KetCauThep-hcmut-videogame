/* Tự giải lại mọi bài từ số liệu đề, chỉ dùng công thức trong js/tinh.js, rồi so với đáp số trong js/du-lieu.js.
   Chạy: node tests/kiem-tra.js */
const T = require('../js/tinh.js'), D = require('../js/du-lieu.js');
const sq = Math.sqrt, E = 21000, r = {};
let f = 22 / 1.05, gf = 0.9 * f;
r.k0 = [gf, 1.15 * gf, 15750];
let s = T.chuI(57, 25, .6, 1), M = 35 * 12 / 2 * 100, V = 17.5, s1 = M / s.Ix * s.hw / 2, t1 = V * s.Sf / s.Ix / .6;
r.d1c11 = [M, s.Wx, M / s.Wx, V * s.Sx / s.Ix / .6, T.tuongDuong(s1, t1), +(T.tuongDuong(s1, t1) > 1.15 * gf)];
let lim = T.l0bf(25, 1, 56, f); r.d1c12 = [lim, lim * .25, 1, Math.ceil(12 / (lim * .25)) - 1];
r.d1c13 = [1, 3 / 8 * 35 * 12, 75];
let b = T.buLong(20, '8.8', 'CCT34', 1, 1), Nf = 15750 / 56;
r.d1c14 = [Nf, Nf / 6, b.vb, b.cb, +(Nf / 6 > Math.min(b.vb, b.cb))];
let o = T.ong(10.8, .5), l = 350 / o.ix, p = T.phi(l, f), An = o.A - 2 * .5 * .6;
r.d1c2 = [l, p.b, p.p, 180 / p.p / o.A, +(180 / p.p / o.A > gf), An, 180 / An, 0];
r.d1nl = [90, (90 * 7 - 45 * 5.25 - 45 * 1.75) / 1.75, (90 * 5.25 - 45 * 3.5) / 1.75, 90 / Math.SQRT1_2];
r.d3c1 = [2 * 304 * gf / 150 ** 2 / 1.3 * 100, 8 * E * 3040 / 200 / 150 ** 3 * 100, 0];
let h = T.hop(30, 20, .8), Iw = 2 * .9 * 29 ** 3 / 12 + 2 * 19 * .9 * 15.45 ** 2, Ww = Iw / 15.9, Aw = .9 * 2 * (19 + 29);
r.d3c2 = [2400 / h.Wx, .85 * gf, Ww, Math.hypot(5400 / Ww, 72 / Aw), .9 * T.bfw('N42', 'CCT34'), 0];
let m = T.matBich(5400, [[45, 4], [30, 2], [15, 2]]), tb = T.BL.Abn[16] * T.BL.ftb['4.6'];
r.d3c23 = [m.S, m.N[0], m.N[1], tb, +(Math.max(...m.N) > tb)];
let L = T.haiL(24.33, 24.33 * 3.85 ** 2, 3.45, 1.2), lo = (.75 + .25 * 448 / 498) * 2 * sq(300 ** 2 + 30 ** 2), lm = Math.max(301.5 / L.ix, lo / L.iy); p = T.phi(lm, f);
r.d3c3 = [lo, L.iy, lm, p.p, 498 / p.p / L.A, +(498 / p.p / L.A > gf)];
s = T.chuI(60, 25, .8, 1.2); s1 = 24000 / s.Ix * s.hw / 2; t1 = 120 * s.Sf / s.Ix / .8;
r.d4c1 = [240, s.Wx, 24000 / s.Wx, 120 * s.Sx / s.Ix / .8, T.tuongDuong(s1, t1), 0];
L = T.haiL(12.3, 72.2, 2.26, .8); lm = Math.max(200 / L.ix, 400 / L.iy); p = T.phi(lm, 21);
r.d4c2 = [400, L.iy, p.p, 230 / p.p / L.A, 290 / L.A, 0];
r.d4c3a = [32, 2 * .8 * 32 ** 2 / 6, Math.hypot(3000 / (1.6 * 32 ** 2 / 6), 200 / (1.6 * 32)), T.bfw('N42', 'CCT34'), 0];
m = T.matBich(3000, [[43, 2], [21.5, 2]]); b = T.buLong(20, '4.6', 'CCT34', 1, 1);
r.d4c3b = [m.N[0], b.tb, 200 / 6, b.vb, 0];
Nf = 125 + 17500 / 33.8; let n1 = Nf / 8;
r.d5c2 = [Nf, Nf / .9 / 12.6, 30, Math.max(sq(4 * n1 / Math.PI / 32 / .9), n1 / .9 / 39.5 / 1.2), 2];
r.vd01 = [.7 * 200 / 2 / .6 / 12.6 + 1, .3 * 200 / 2 / .6 / 12.6 + 1];
let A = 2 * 46.5 + 39.35, im = sq((2 * 7080 + 39.35 / 12) / A); p = T.phi(700 / im, 21);
r.d5c1 = [im, 700 / im, p.p, p.p * A * .95 * 21];
o = T.ong(20, 1); p = T.phi(600 / o.ix, 24.5); r.d2c21 = [o.ix, p.p, 800 / p.p / o.A, 0];
s = T.chuI(65, 26, .6, 1, 2); r.d2c11 = [s.Ix, 45000 / s.Wx, 180 * s.Sx / s.Ix / 1.2, 0];
r.d2c12 = [384 * E * s.Ix / 5 / .3 / 1000 ** 3, 0];
m = T.matBich(43200, [[75, 3], [62.5, 2], [50, 2], [37.5, 2], [25, 2], [12.5, 2]]); r.d2c13 = [432, Math.max(...m.N), 1];
r.d2c22 = [800 / o.A, .9 * 24.5, 0]; r.d2c31 = [3 * Math.SQRT2, 3];
L = T.haiL(19.2, 177, 2.82, 1.2); lm = Math.max(282.8 / L.ix, 282.8 / L.iy); p = T.phi(lm, 24.5);
r.d2c32 = [lm, p.p * L.A * 23.275, 1, 2 * 8.73 * 23.275, 1];
let loi = 0, dem = 0;
for (const [id, bai] of Object.entries(D.BAI)) {
  if (!r[id] || r[id].length !== bai.hoi.length) { console.log('THIẾU lời giải kiểm chứng', id); loi++; continue; }
  bai.hoi.forEach((q, i) => {
    dem++; const x = r[id][i], ok = q.chon ? x === q.a : Math.abs(x - q.a) <= Math.max(1e-9, Math.abs(q.a) * 0.006);
    const tol = q.tol ?? 0.02;
    if (!ok) { loi++; console.log('LỆCH', id, q.n, 'máy giải', x, 'đáp số', q.a); }
    for (const [v] of (q.bay || [])) if (Math.abs(v - q.a) <= Math.abs(q.a) * tol) { loi++; console.log('BẪY trùng vùng đúng', id, q.n, v); }
  });
}
// đối chiếu bảng φ trong tập in
for (const [lam, f1, v] of [[60, 21, .824], [100, 21, .590], [120, 23, .439], [140, 24.5, .314], [200, 21, .186]]) if (Math.abs(T.phi(lam, f1).p - v) > .0006) { loi++; console.log('φ lệch', lam, f1, T.phi(lam, f1).p); }
for (const st of [...D.BUOC, D.PHU]) { st.the.forEach(x => D.THE[x] || (loi++, console.log('thiếu thẻ', x))); st.bai.forEach(x => D.BAI[x] || (loi++, console.log('thiếu bài', x))); }
const fs = require('fs'), path = require('path');
[...Object.values(D.THE), ...Object.values(D.BAI)].flatMap(x => x.hinh).forEach(x => fs.existsSync(path.join(__dirname, '../hinh', x)) || (loi++, console.log('thiếu hình', x)));
console.log(`${dem} ô đáp số, ${loi} lỗi`); process.exit(loi ? 1 : 0);
