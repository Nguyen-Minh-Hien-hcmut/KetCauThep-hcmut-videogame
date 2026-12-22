/* So bảng số trên web và trong PDF in với số chép tay từ slide C6 tr.9, 12, 28, 43, 45 (đổi MPa ra kN/cm²). */
const { execSync } = require('child_process'), T = require('../js/tinh.js'), D = require('../js/du-lieu.js'); let loi = 0;
const S = { A: '2.01 2.54 3.14 3.80 4.52 5.72 7.06 10.17', Abn: '1.57 1.92 2.45 3.03 3.52 4.59 5.60 8.16', fvb: '15 16 19 20 23 32 40', ftb: '17 16 21 20 25 40 50' };
for (const [k, v] of Object.entries(S)) { const w = v.split(' ').map(Number), o = T.BL[k], ks = k[0] === 'A' ? Object.keys(o).map(Number).sort((a, b) => a - b) : ['4.6', '4.8', '5.6', '5.8', '6.6', '8.8', '10.9']; ks.forEach((x, i) => { if (o[x] !== w[i]) { loi++; console.log('máy tính', k, x, o[x], w[i]); } }); }
const the = D.THE.D74a.html + D.THE.D70.html; for (const v of Object.values(S)) v.split(' ').slice(0, 7).forEach(x => { if (!the.includes('>' + x.replace('.', ',') + '<')) { loi++; console.log('thẻ thiếu', x); } });
if (!/<td>4<\/td><td>5<\/td><td>6<\/td><td>7<\/td><td>8<\/td>/.test(the) || !/39,5.*46,5.*54/s.test(the)) { loi++; console.log('hf min hoặc fcb'); }
try {
  const p = execSync('pdftotext -layout "' + __dirname + '/../in/Tai-lieu-phong-thi-KCT.pdf" - ').toString().replace(/[ \t]+/g, ' ');
  for (const x of [S.A, S.Abn].map(v => v.replace(/\./g, ',')).concat([S.fvb, S.ftb, '4 5 6 7 8 9 10', '3 4 5 6 7 8 9'])) if (!p.includes(x)) { loi++; console.log('PDF thiếu hàng', x); }
  for (const x of ['39,5', '46,5', '12,59', '94,9', '2,37', '0,617', '15,58', '11,66', '46,9', '71,1', '7,31', '25,7', '587']) if (!p.includes(x)) { loi++; console.log('PDF thiếu số', x); }
  let n = 0; for (const m of p.matchAll(/(\d{2,3}) (0,\d{3}) (0,\d{3}) (0,\d{3})/g)) [21, 23, 24.5].forEach((f, i) => { n++; const v = +m[2 + i].replace(',', '.'); if (Math.abs(T.phi(+m[1], f).p - v) > .0006) { loi++; console.log('φ PDF', m[1], f, v); } }); console.log('ô φ trong PDF đã so:', n);
} catch (e) { console.log('không đọc được PDF', e.message); loi++; }
console.log('đối chiếu bảng:', loi, 'lỗi'); process.exit(loi ? 1 : 0);
