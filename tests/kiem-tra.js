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
r.d3c2 = [2400 / h.Wx, .85 * gf, Ww, Math.hypot(5400 / Ww, 72 / Aw), .9 * T.bfw('N42', 'CCT34'), 0, T.tuongDuong(2400 / h.Wx, 48 * h.Sx / h.Ix / 1.6)];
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
// bài số mới và đề mô phỏng
f = 22 / 1.05; gf = .9 * f;
s = T.chuI(50, 20, .8, 1.2); r.hh1 = [s.hw, s.Ix, s.Wx, s.Sf, s.Sx];
L = T.haiL(15.6, 147.2, 2.75, 1); lo = (.75 + .25 * 200 / 260) * 500; lm = Math.max(250 / L.ix, lo / L.iy); p = T.phi(lm, 21); r.x1 = [lo, L.iy, lm, p.p, 260 / p.p / L.A, +(260 / p.p / L.A > .95 * 21)];
o = T.ong(11.4, .5); An = o.A - 2 * .5 * .8; r.x2 = [o.A, An, 320 / An, +(320 / An > gf)];
s = T.chuI(45, 20, .8, 1); s1 = 20000 / s.Ix * s.hw / 2; t1 = 80 * s.Sf / s.Ix / .8; r.x4 = [80 * 250, s.Wx, 20000 / s.Wx, 80 * s.Sx / s.Ix / .8, T.tuongDuong(s1, t1), +(20000 / s.Wx > 18.9)];
const chon = Abn => [16, 18, 20, 24].findIndex(d => T.BL.Abn[d] >= Abn), chonD = d => [16, 18, 20, 24].findIndex(x => x / 10 >= d);
m = T.matBich(6000, [[36, 4], [24, 2], [12, 2]]); r.x5 = [m.S, m.N[0], m.N[1], Math.max(...m.N) / 17, chon(Math.max(...m.N) / 17)];
Nf = 18000 / 48.8; n1 = Nf / 8; let dc = sq(4 * n1 / Math.PI / 19 / .9), de = n1 / .9 / 39.5; r.x6 = [Nf, n1, dc, de, chonD(Math.max(dc, de))];
lim = T.l0bf(22, 1.2, 58.8, 21); r.x7 = [lim, lim * .22, Math.ceil(9 / (lim * .22)) - 1, 1];
let W2 = 2 * 24 ** 2 / 6, tw = Math.hypot(2500 / W2, 150 / 48); r.x9 = [.9 * T.bfw('N46', 'CCT34'), W2, tw, +(tw > 12.6), 0];
r.x11 = [384 * E * 19062 / (5 * .18 * 800 ** 3), 8 * 953 * 18.9 / 800 ** 2 / 1.2 * 100, 384 * E * 19062 / 5 / 800 ** 3 / 250 * 100, 0];
// 12 câu lật trang: trang đúng theo mục lục TRANG, so bằng từ khóa
const tim = ['l0x', 'công xôn', 'abn', 'bản ghép', 'l0/bf', 'uốn dọc', 'võng bài ngược', 'rãnh', 'chịu kéo tâm quay', 'sống mép', 'khớp ngàm', 'soát lỗi'];
r.tra = D.BAI.tra.hoi.map((q, i) => q.chon.findIndex(c => D.TRANG[+c.match(/\d+/)[0] - 1].tk.includes(tim[i])));
s = T.chuI(70, 28, .8, 1.2); let Mx = .42 * 250 * 750 / 2, Vx = .42 * 250; s1 = Mx / s.Ix * s.hw / 2; t1 = Vx * s.Sf / s.Ix / .8;
r.m11 = [s.Wx, 52500 / s.Wx, 210 * s.Sx / s.Ix / .8, T.tuongDuong(s1, t1), +(52500 / s.Wx > gf)];
lim = T.l0bf(28, 1.2, 68.8, f); r.m12 = [lim * .28, Math.ceil(10 / (lim * .28)) - 1]; r.m13 = [384 * E * s.Ix / (5 * .35 * 1e9), 0];
Nf = .42 * 200 * 800 / 2 / 68.8; b = T.buLong(20, '8.8', 'CCT34', 1, 1); r.m14 = [.42 * 200 * 800 / 200, Nf, 2 * Math.ceil(Nf / Math.min(b.vb, b.cb) / 2)];
o = T.ong(12.7, .5); lo = (.75 + .25 * 3 / 4) * 500; p = T.phi(lo / o.ix, f); r.m2 = [lo, p.p, 180 / p.p / o.A, +(180 / p.p / o.A > gf), 180 / (o.A - .8)];
m = T.matBich(6000, [[40, 2], [30, 2], [20, 2], [10, 2]]); r.m3a = [m.N[0], [16, 20, 24, 27].findIndex(d => T.BL.Abn[d] >= m.N[0] / 17), 12];
W2 = 2 * .8 * 39 ** 2 / 6; tw = Math.hypot(6000 / W2, 120 / (1.6 * 39)); r.m3b = [tw, +(tw > 12.6)];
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
const fs = require('fs'), path = require('path'), co = x => fs.existsSync(path.join(__dirname, '..', x));
for (const b of D.BUOC) { b.bai.forEach(x => D.BAI[x] || (loi++, console.log('thiếu bài', x))); b.tr.forEach(n => D.TRANG[n - 1] || (loi++, console.log('trang sai', b.id, n))); b.dang.forEach(x => D.DANG.find(d => d.id === x) || (loi++, console.log('thiếu dạng', x))); }
for (const t of Object.values(D.THI)) t.bai.forEach(x => D.BAI[x] || (loi++, console.log('thiếu bài thi', x)));
D.TRANG.forEach(t => co(`trang/t${String(t.so).padStart(2, '0')}.webp`) || (loi++, console.log('thiếu ảnh trang', t.so)));
Object.values(D.BAI).flatMap(x => x.hinh).forEach(x => co('hinh/' + x) || (loi++, console.log('thiếu hình', x)));
// số trang và mã mẫu trên web phải có thật trong PDF (đặt biến môi trường TAP để thử một tập khác)
const TAP = process.env.TAP || path.join(__dirname, '../in/Tai-lieu-phong-thi-KCT.pdf');
try {
  const pdf = require('child_process').execSync('pdftotext -enc UTF-8 -layout "' + TAP + '" -').toString().normalize('NFC').split('\f');
  if (pdf.length - 1 !== 32) { loi++; console.log('PDF không phải 32 trang', pdf.length - 1); }
  for (const d of D.DANG) if (!pdf[d.tr - 1].includes('Dạng ' + d.so)) { loi++; console.log('Dạng', d.so, 'không ở trang', d.tr); }
  for (const [id, b] of Object.entries(D.BAI)) if (b.mau) for (const m of b.mau.match(/\d*[A-C]?\d+[A-D]?/g).filter(x => /[A-D]/.test(x))) { const tr = pdf.findIndex(t => t.includes('Mẫu ' + m + ' ·')) + 1; const st = D.BUOC.find(x => x.bai.includes(id)); if (!tr) { loi++; console.log('không thấy Mẫu', m); } else if (!st.tr.includes(tr) && !['2A', '9C', '6B', '1A'].includes(m)) { loi++; console.log('Mẫu', m, 'ở trang', tr, 'nhưng bước', st.id, 'mở', st.tr); } }
} catch (e) { loi++; console.log('không đọc được PDF', e.message); }
// THAM CHIẾU trang: mỗi "tr. N" trong tập phải trỏ tới trang có đúng chủ đề
// TIEUDE[i]: chữ phải có ở đầu trang i+1. TOI: 'trang nguồn>trang đích': chữ phải có ở trang đích. Thêm chỗ "xem tr. N" mới vào tập thì khai thêm ở đây.
const TIEUDE = ['Đề hỏi gì|Bản 2', 'Thép và đơn vị', 'Hàn và bu lông', 'Chữ I', 'Hộp, ống', 'Dạng 1 ·', 'Bài mẫu · Dạng 1', 'Dạng 2 ·', 'Bài mẫu · Dạng 2 và 3', 'Dạng 4 ·', 'Bài mẫu · Dạng 4', 'Dạng 5 ·', 'Bài mẫu · Dạng 5', 'Dạng 6 ·', 'Bài mẫu · Dạng 6', 'Dạng 7 ·', 'Bài mẫu · Dạng 7 và 8', 'Dạng 9 ·', 'Bài mẫu · Dạng 9', 'Dạng 10 ·', 'Bài mẫu · Dạng 10 và 11', 'Tra hệ số φ', 'Tra thép góc', 'Tra thép chữ I', 'Cột chịu nén', 'Các câu dầm', 'Dầm \\(tiếp\\)', 'Đề 23/12/2021', 'Đề 23/12/2021', 'Bu lông xoay', 'Lý thuyết ngắn', 'Rà bài'];
const TOI = { '1>2': 'Thép bản', '1>3': 'Bu lông thường', '1>4': 'Chữ I', '1>5': 'Hộp', '1>22': 'Hệ số uốn dọc', '1>23': 'Thép góc đều cạnh', '1>24': 'Thép chữ I', '1>25': 'Cột', '1>26': 'cục bộ', '1>27': 'sườn gối', '1>28': 'giải trọn', '1>30': 'Gom tải', '1>31': 'lý thuyết',
  '5>23': 'Hộp|ống', '6>5': 'Hộp', '6>22': 'Hệ số uốn dọc', '6>23': 'ống', '7>22': 'bấm', '8>9': 'Câu chữ chép vào bài làm · Dạng 2', '8>30': 'Gom tải', '9>29': 'NAC = −3P', '10>4': 'Chữ I', '11>4': '47523', '11>17': 'Biểu đồ', '11>28': 'giữa nhịp', '12>3': 'Abn', '13>28': 'câu 1\\.3', '14>3': '8\\.8', '14>10': 'Tại vị trí x', '14>30': 'bản bụng', '15>19': 'Mẫu 9D', '16>2': '√E/f', '30>3': '8\\.8', '16>27': 'φb', '18>3': '12,6', '18>19': 'Câu chữ chép vào bài làm', '21>5': 'Số thử', '25>22': 'Hệ số uốn dọc', '25>29': 'σ = 800', '27>3': 'hf,min' };
const docPdf = f => require('child_process').execSync('pdftotext -enc UTF-8 -layout "' + f + '" -').toString().normalize('NFKC').split('\f').slice(0, -1).map(t => t.replace(/[ \t\u200b]+/g, ' '));
const bao = (...x) => { loi++; console.log(...x); };
try {
  const tap = docPdf(TAP), tim = tap.map(t => t.replace(/\s+/g, ' ')); let n = 0;
  if (tap.length !== 32 || D.TRANG.length !== 32) bao('tập phải đủ 32 trang: PDF', tap.length, 'web', D.TRANG.length);
  TIEUDE.forEach((k, i) => new RegExp(k).test((tim[i] || '').slice(0, i ? 160 : 9999)) || bao('trang', i + 1, 'không còn tiêu đề', k));
  tap.forEach((t, i) => {
    for (const m of t.matchAll(/(.{0,40})\b(?:tr\.|trang) (\d+)(?:[–-](\d+))?/gi)) {
      if (/C\d[+\d]* $/.test(m[1])) continue; // số trang của slide
      n++; const k = i + 1 + '>' + m[2], dang = i === 0 && m[1].match(/(?<!tr\. ?)\b(\d{1,2}) · [^·]*$/);
      if (dang) { const x = D.DANG.find(d => d.so === +dang[1]); if (!x || x.tr !== +m[2]) bao('mục lục trang 1: Dạng', dang[1], 'ghi tr.', m[2], 'mà bài ở', x && x.tr); }
      else if (!TOI[k]) bao('tập tr.', i + 1, 'trỏ tới tr.', m[2], 'chưa khai chủ đề:', m[0].trim());
      else if (!new RegExp(TOI[k]).test(tim[m[2] - 1] || '')) bao('tập tr.', i + 1, 'trỏ tới tr.', m[2], 'nhưng trang đó không có', TOI[k]);
    }
    if (/\b(tr\.|trang) *$/m.test(t.replace(/(slide|C\d).*$/gim, ''))) bao('tập tr.', i + 1, 'có "tr." ở cuối dòng, không đọc được số');
  });
  if (n < 40) bao('chỉ đọc được', n, 'tham chiếu, bộ đọc PDF có vấn đề');
  // tên trang trên web: quá nửa số chữ phải có trên đúng trang đó
  const chu = s => s.toLowerCase().normalize('NFKC');
  D.TRANG.forEach((t, i) => { const w = chu(t.ten).match(/\p{L}{2,}/gu).filter(x => !['dạng', 'các', 'bước', 'và', 'bài', 'mẫu'].includes(x)); if (w.filter(x => chu(tim[i]).includes(x)).length < w.length * .6) bao('tên trang', t.so, 'trên web không khớp tập:', t.ten); });
  // "trang N" trong lời hướng dẫn: thuộc cặp trang của bước, hoặc câu đó nói đúng chủ đề của trang N
  const CHU = { 2: /đơn vị|ký hiệu/, 3: /bu lông|hàn|\[N\]|f_w/i, 4: /chữ I|h_w|I_x/, 5: /hộp|ống/i, 22: /φ|varphi/, 23: /thép góc|ống|hộp/i, 24: /chữ/, 28: /lời giải|giải trọn/, 29: /lời giải|giải trọn/, 32: /lỗi|bìa sau|rà/i };
  const soat = (noi, tr, ds) => ds.forEach(c => { for (const m of c.replace(/<[^>]*>/g, '').matchAll(/\b(?:tr\.|trang) ?(\d+)/gi)) if (!tr.includes(+m[1]) && !(CHU[m[1]] && CHU[m[1]].test(c))) bao(noi, 'nhắc trang', m[1], 'không hợp chủ đề:', c.slice(0, 90)); });
  const chuoi = x => typeof x === 'string' ? [x] : x && typeof x === 'object' ? Object.values(x).flatMap(chuoi) : [];
  D.BUOC.forEach(b => soat('bước ' + b.id, b.tr, chuoi([b.muc, b.lam, b.cach, b.dat])));
  // tập đề: "Dạng a, b; tập tr. x, y" và "Dạng a, b · trang x–y"
  const de = docPdf(path.join(__dirname, '../in/De-thi-va-bai-tap-KCT.pdf')).join('\n'), so = s => s.split(',').flatMap(x => { const [a, b] = x.split('–').map(Number); return Array.from({ length: (b || a) - a + 1 }, (_, i) => a + i); }).filter(Boolean); let nd = 0;
  for (const m of de.matchAll(/Dạng ([\d, –]+)(?:; tập tr\. ([\d, ]+)| · trang (\d+–\d+))/g)) { nd++; const co = so(m[2] || m[3]); so(m[1]).forEach(k => { const x = D.DANG.find(d => d.so === k); if (!x || !co.includes(x.tr)) bao('tập đề ghi sai trang:', m[0]); }); }
  if (nd < 8) bao('chỉ đọc được', nd, 'chỗ dẫn trang trong tập đề');
  console.log('tham chiếu trang đã soát:', n, 'trong tập,', nd, 'trong tập đề');
} catch (e) { bao('không soát được tham chiếu', e.message); }
// ĐỌC Ô NHẬP: [chuỗi gõ, câu hỏi, số phải đọc ra (NaN: không nhận), khác đơn vị của ô]
const s2 = { u: 'kN/cm²' }, kNm = { u: 'kN·m' }, vong = { u: '', phanSo: 1 }; let go = 0;
const GO = [['18,7', s2, 18.7], ['18.7 kN/cm2', s2, 18.7], ['18,7kN/cm²', s2, 18.7], ['18,7 kN/cm^2', s2, 18.7], [',5', {}, .5], [18.7, s2, 18.7], ['−4,24', { u: '× P' }, -4.24], ['4,24P', { u: '× P' }, 4.24], ['482 cm', { u: 'cm' }, 482], ['3,9 m', { u: 'm' }, 3.9], ['180 kN.m', kNm, 180], ['180 kNm', kNm, 180], ['1/461', vong, 461], ['461', vong, 461], ['0,00217', vong, 1 / .00217], ['1/461', { u: '' }, 1 / 461], ['1 / 461', undefined, 1 / 461], ['700/10,34', { u: '' }, 700 / 10.34], ['75%', { u: '%' }, 75], ['78.257', { u: 'cm⁴' }, 78.257], ['78257 cm4', { u: 'cm⁴' }, 78257], ['15 750', { u: 'kN·cm' }, 15750], ['2 điểm', { u: 'điểm' }, 2], ['8 cái', { u: 'cái' }, 8],
  ['482 cm', { u: 'm' }, 482, true], ['180kN·cm', kNm, 180, true], ['12 kN/m', kNm, 12, true], ['0,6 cm', { u: '' }, .6, true], ['100 MPa', s2, 100, true], ['5 kN/cm', s2, 5, true],
  ['30%', { u: '' }, NaN], ['1.234,5', { u: '' }, NaN], ['abc', { u: '' }, NaN], ['', {}, NaN], ['5/0', {}, NaN], ['3²', {}, NaN]];
for (const [c, q, v, kd = false] of GO) { go++; const o = T.docO(c, q), nhac = Number.isNaN(v) || kd; if (!(Number.isNaN(v) ? Number.isNaN(o.v) : Math.abs(o.v - v) <= 1e-9 * Math.max(1, Math.abs(v))) || o.khacDv !== kd || !!o.loi !== nhac) bao('đọc ô sai:', JSON.stringify(c), q && q.u, JSON.stringify(o)); }
for (const [id, b] of Object.entries(D.BAI)) b.hoi.forEach((q, i) => { if (!q.chon) for (const c of [String(q.a), String(q.a).replace('.', ','), q.a + ' ' + q.u]) { go++; const o = T.docO(c, q); if (o.loi || Math.abs(o.v - q.a) > 1e-9 * Math.abs(q.a)) bao('đọc ô sai:', id, i, c, JSON.stringify(o)); } });
console.log('kiểu gõ đã thử:', go);
console.log(`${dem} ô đáp số, ${loi} lỗi`); process.exit(loi ? 1 : 0);
