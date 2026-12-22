/* Điều phối giao diện. Không cần bước dựng: mở index.html là chạy. */
(function () {
'use strict';
const { DE, DANG, NHOM, CHEDO, BUOC, TRANG, BAI, THI, GOC, KY = [] } = window.DL, T = window.TINH;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const khung = $('#khung');
const REPO = 'https://nguyen-minh-hien-hcmut.github.io/KetCauThep-hcmut-videogame/';
const goc = /github\.io$|^localhost$|^127\.|^$/.test(location.hostname) ? '' : REPO;

/* ---- lưu trạng thái ---- */
const KHOA = 'kct_chot_v2';
const S = { xong: {}, tl: {}, che: null, thi: '2026-12-23T13:00', day: '05:00', batDau: null, mau: 'cyber-pixel', sang: false, linhVat: false, dongHo: {}, lamThi: {}, sau: {}, khoi: {}, xongKieu: {} };
const nap = d => { try { if (d && typeof d === 'object') Object.assign(S, d); } catch (e) {} };
try {
  const moi = localStorage.getItem(KHOA);
  if (moi) nap(JSON.parse(moi));
  else { // chuyển bài đã làm từ bản trước sang, bỏ giờ thi cũ đặt tạm
    const cu = JSON.parse(localStorage.getItem('kct_chot_v1'));
    if (cu) { const { tl, xong, mau, sang, linhVat } = cu; nap({ tl: tl || {}, xong: xong || {}, mau: mau || S.mau, sang: !!sang, linhVat: !!linhVat }); delete S.xong.b10; delete S.xong.b9; delete S.xong.bc; }
  }
} catch (e) {}
const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify(S)); } catch (e) {} };

/* ---- chữ và công thức ---- */
const so = (x, n = 2) => (Math.abs(x) >= 1000 ? x.toFixed(0) : Math.abs(x) >= 100 ? x.toFixed(1) : x.toFixed(n)).replace('.', ',');
function M(t) {
  return String(t).replace(/\$\$([^$]+)\$\$|\$([^$]+)\$/g, (_, a, b) => {
    const tex = (a || b).replace(/(\d),(?=\d)/g, '$1{,}');
    const manh = a ? tex.split(/\\qquad|\\quad/).map(x => x.trim()).filter(Boolean) : [];
    if (manh.length > 1 && !/\\begin/.test(tex)) try { return `<div class="ctg">${manh.map(x => window.katex.renderToString(x, { displayMode: true, throwOnError: true, strict: false })).join('')}</div>`; } catch (e) {}
    try { return window.katex.renderToString(tex, { displayMode: !!a, throwOnError: false, strict: false }); } catch (e) { return `<code>${a || b}</code>`; }
  });
}
const anh = h => (window.ANH && window.ANH[h]) || `hinh/${h}`;
const anhTrang = n => { const f = `t${String(n).padStart(2, '0')}.webp`; return (window.ANH && window.ANH[f]) || `trang/${f}`; };
const lkTrang = n => `<button type="button" class="lk" data-trang="${n}">trang ${n}</button>`;
const hinh = (ds, nho = true) => ds.map(h => `<div class="hinh ${nho ? 'nho' : ''}"><button type="button" data-phong="${h}" aria-label="Phóng to hình"><img src="${anh(h)}" data-h="${h}" alt="Hình minh họa" loading="lazy"></button></div>`).join('');
const gp = m => { m = Math.round(m); return m < 60 ? `${m} phút` : `${Math.floor(m / 60)} giờ${m % 60 ? ' ' + String(m % 60).padStart(2, '0') : ''}`; };
const hh = d => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;

/* ---- mức nắm và dự báo ---- */
const TONG = DANG.reduce((s, d) => s + d.d.reduce((a, b) => a + b), 0);
DANG.forEach(d => { d.tong = d.d.reduce((a, b) => a + b); d.pt = d.tong / TONG; });
// Thử ngược: bỏ một đề ra, xem các đề còn lại đã có đủ dạng của nó chưa
const THUNGUOC = DE.map((e, i) => DANG.reduce((s, d) => s + (d.d.some((x, j) => j !== i && x > 0) ? d.d[i] : 0), 0) / e.tong);
const PHUBQ = THUNGUOC.reduce((s, x, i) => s + x * DE[i].tong, 0) / TONG;
const NAM = { chua: 0.3, thu: 0.5, xem: 0.65, dung: 0.85 };
const coLam = t => Object.values(t || {}).some(x => x && x.v !== undefined && x.v !== '' && x.ok !== undefined); // bỏ trống không tính là đã làm
const coDung = t => Object.values(t || {}).some(x => x && x.ok === true);
const oTinh = b => b.hoi.map((q, i) => i).filter(i => !b.hoi[i].phu); // ô phụ không tính vào trạng thái và điểm
function trangBai(id) {
  const b = BAI[id], t = S.tl[id]; if (!t) return '';
  const du = oTinh(b).every(i => t[i] && t[i].ok); if (du) return t.xem ? 'x' : 'd';
  return (coLam(t) && oTinh(b).some(i => t[i] && t[i].ok === false)) || t.xem ? 's' : '';
}
function nam(dang) {
  let m = NAM.chua;
  for (const [id, b] of Object.entries(BAI)) if (b.dang.includes(dang)) { const k = trangBai(id); m = Math.max(m, k === 'd' ? NAM.dung : k === 'x' ? NAM.xem : coDung(S.tl[id]) ? NAM.thu : 0); }
  return m;
}
const duBao = () => 10 * PHUBQ * DANG.reduce((s, d) => s + d.pt * nam(d.id), 0);
/* Mỗi chế độ có thể thay cách học, bài tập, trang phải mở và thứ tự bước (lamCuu, baiCham, trCham, CHEDO.cham.thuTu...). */
const rieng = (b, che, k) => b[k + che[0].toUpperCase() + che.slice(1)] || b[k];
const bBuoc = id => BUOC.find(b => b.id === id);
/* Dạng 4 học ở Chậm chắc mới tới σ: phần còn lại (c4) theo người học sang mọi chế độ cho tới khi xong. */
const phutTron = (b, che) => b.phut[che] || (b.id === 'c4' && S.xong.b2 && S.xongKieu.b2 === 'cham' ? b.phut.cham : 0);
const phutB = (b, che) => { const p = phutTron(b, che); return S.khoi[b.id] ? phutKhoi(p) : p; }; // đã xong khối 1 thì chỉ còn khối 2
/* S.sau[bước] = mã bước đứng ngay trước nó. Để sau là đổi chỗ với đúng một bước kế, không dồn xuống cuối. */
const caGoc = (b, che) => { const tt = CHEDO[che].thuTu; return tt ? (tt.indexOf(b.id) <= tt.indexOf('bT') ? 'toi' : 'sang') : b.ca; };
const caCua = (b, che) => Object.entries(S.sau).some(([d, a]) => a === b.id && !S.xong[d] && caGoc(bBuoc(d), che) === 'toi') ? 'toi' : caGoc(b, che);
function dsBuoc(che) {
  const tt = CHEDO[che].thuTu, daXep = new Set(), daKeo = new Set(); let ds = (tt ? tt.map(bBuoc).filter(Boolean) : BUOC).filter(b => phutB(b, che));
  if (!tt && ds.some(b => b.id === 'c4')) { const c = bBuoc('c4'); ds = ds.filter(b => b !== c); ds.splice(ds.findIndex(b => b.ca === 'sang'), 0, c); }
  for (const [d, a] of Object.entries(S.sau)) {
    const b = ds.find(x => x.id === d), r = ds.filter(x => x !== b); let i = r.findIndex(x => x.id === a);
    if (!b || S.xong[d] || i < 0) continue; // bước neo không có trong chế độ này thì giữ chỗ gốc
    if (caGoc(b, che) === 'toi' && caGoc(r[i], che) === 'sang' && !daKeo.has(a)) { // hết bước tối để đổi: kéo một bước sáng lên tối
      const neo = r.splice(i, 1)[0]; i = 0; r.forEach((x, j) => { if (caGoc(x, che) === 'toi') i = j + 1; }); r.splice(i, 0, neo); daKeo.add(a);
    }
    while (r[i + 1] && daXep.has(r[i + 1].id) && S.sau[r[i + 1].id] === a) i++;
    r.splice(i + 1, 0, b); daXep.add(d); ds = r;
  }
  return ds;
}
const duocHoan = b => !['bT', 'b10'].includes(b.id);
function buocNeo(id, che) { // bước sẽ làm thay khi để sau bước id
  const ds = dsBuoc(che), i = ds.findIndex(b => b.id === id), toi = Date.now() < +gioDay(che), buoi = b => toi ? caCua(b, che) : 'sang', bo = lichKip(che, moc()).bo || new Set(); // bước đang tạm bỏ thì không đổi chỗ với nó
  if (i < 0 || S.xong[id] || !duocHoan(ds[i])) return null;
  const con = [...ds.slice(i + 1), ...ds.slice(0, i)].filter(b => !S.xong[b.id] && duocHoan(b) && b.id !== 's0' && !bo.has(b.id)), cung = con.filter(b => buoi(b) === buoi(ds[i]));
  return cung.find(b => !S.sau[b.id]) || cung[0] || con.find(b => !S.sau[b.id]) || con[0] || null;
}
function hoanBuoc(id) {
  const a = buocNeo(id, cheDo()); if (!a) return;
  delete S.sau[a.id]; delete S.sau[id]; for (const d in S.sau) if (S.sau[d] === id) S.sau[d] = a.id; S.sau[id] = a.id;
}
const soDangDaHoc = () => { const x = new Set(); BUOC.forEach(b => { const m = S.xong[b.id] && b.ten.match(/^Dạng ([\d, ]+)/); if (m) m[1].split(',').forEach(n => +n && x.add(+n)); }); DANG.forEach(d => { if (nam(d.id) > NAM.chua) x.add(d.so); }); return [...x].sort((a, b) => a - b); };
function noi(b, che) { // nội dung của bước, đúng với chế độ và với những gì đã học
  const x = { ...b, lam: rieng(b, che, 'lam'), bai: rieng(b, che, 'bai'), tr: rieng(b, che, 'tr'), dat: rieng(b, che, 'dat') };
  if (b.id === 'bT') { const da = soDangDaHoc();
    if (!da.length && !khuya()) return { ...x, ten: 'Chốt tối: soạn cặp rồi đi ngủ' };
    if (!da.length) return { ...x, ten: 'Chốt tối: soạn cặp rồi đi ngủ', tr: [1], muc: 'Khuya rồi và bạn chưa học dạng nào: đừng cố nhồi. Ngủ đủ thì sáng mai học nhanh hơn nhiều.', dat: 'Cặp đã soạn xong, đèn đã tắt.',
      lam: ['Bỏ vào cặp: tập in, tờ kẹp, máy tính đã thử pin, thẻ sinh viên, bút, thước.', 'Lướt <b>trang 1</b> một lượt cho biết tập có gì. Không học gì thêm.', 'Đặt báo thức rồi ngủ. Sáng mai mở web, lịch tự xếp lại theo giờ bạn dậy.'] };
    x.lam = x.lam.map(t => t.replace(/các bước của Dạng \d+(, \d+)*( và \d+)?/, `các bước của Dạng ${da.join(', ')}`)); }
  return x;
}
const dangCua = che => new Set(BUOC.filter(b => b.phut[che]).flatMap(b => b.dang));
const phu = che => { const x = dangCua(che); return DANG.reduce((s, d) => s + (x.has(d.id) ? d.pt : 0), 0); };
const phutCua = che => dsBuoc(che).reduce((s, b) => s + phutB(b, che), 0);

/* ---- lịch theo giờ: tối nay, ngủ, sáng mai ---- */
const gioThi = () => { const d = new Date(S.thi); return isNaN(d) ? new Date('2026-12-23T13:00') : d; };
const luc = (ngay, chu, lui = 0) => { const d = new Date(ngay), [h, m] = chu.split(':'); d.setDate(d.getDate() - lui); d.setHours(+h, +m, 0, 0); return d; };
const khuya = () => { const t = moc(), p = t.getHours() * 60 + t.getMinutes(); return p >= 21 * 60 + 30 || p < 12 * 60; };
function gioDay(che = cheDo()) { // '05:00' là mặc định của bản cũ, chưa phải người học tự đặt
  if (S.dayTu || (S.day && S.day !== '05:00')) return luc(gioThi(), S.day);
  const d = new Date(Math.min(luc(gioThi(), che === 'cham' ? '06:45' : '06:30'), Math.max(luc(gioThi(), '05:00'), hanSang() - 270 * 6e4))), t = moc();
  if (t < d && t >= luc(gioThi(), '04:30')) { t.setSeconds(0, 0); return t; } // đã dậy sớm hơn mặc định và đang mở web
  return d;
}
const hanToi = () => luc(gioThi(), '22:45', 1);
const hanSang = () => new Date(gioThi() - 90 * 6e4); // chừa 90 phút ăn trưa và đi thi
function lich(che, tu, { bo = new Set(), day = gioDay(che) } = {}) {
  let t = new Date(tu); const ra = [], toi = hanToi(), phut = d => d.getHours() * 60 + d.getMinutes();
  let com = phut(t) >= 19 * 60 || t.getHours() < 12, sang = t > +day + 150 * 6e4;
  const nghi = (ten, m) => { const cu = ra[ra.length - 1]; if (ten[0] === 'Ă' && cu && cu.nghi && cu.nghi.startsWith('Nghỉ')) { ra.pop(); t = cu.t; } const e = new Date(+t + m * 6e4); ra.push({ nghi: ten, t, e }); t = e; };
  const ds = dsBuoc(che), chot = ds.find(b => b.id === 'bT'); // chốt tối luôn nằm ngay trước giờ ngủ
  const diNgu = () => { if (!S.xong.bT && chot && t < +toi + 36e5) { const e = new Date(+t + chot.phut[che] * 6e4); ra.push({ b: chot, t, e }); t = e; } ra.push({ ngu: 1, t, e: day }); t = day; };
  ds.forEach((b, i) => {
    const p = phutB(b, che);
    if (S.xong[b.id]) { ra.push({ b }); return; }
    if (bo.has(b.id)) { ra.push({ b, bo: 1 }); return; }
    if (b === chot) return;
    if (t < day) {
      const an = () => { if (!com && phut(t) >= 18 * 60 + 10) { com = true; nghi('Ăn tối', 40); } };
      const sg = caCua(b, che) === 'sang'; if (!sg) an();
      if (sg || +t + p * 6e4 > +toi - 5 * 6e4) diNgu();
    } else if (!sang && +t >= +day + 55 * 6e4) { sang = true; nghi('Ăn sáng', 25); }
    const e = new Date(+t + p * 6e4); ra.push({ b, t, e }); t = e;
    const con = ds.slice(i + 1).find(x => !S.xong[x.id] && !bo.has(x.id));
    if (b.thi) nghi('Chữa bài: xem ô đỏ, mở đúng trang đó trong tập', 15);
    else if (con && p >= 25 && (t >= day || caCua(con, che) !== 'sang')) nghi('Nghỉ, đứng dậy đi lại', 5);
  });
  return { ra, het: t };
}
const moc = () => new Date(Math.max(Date.now(), S.batDau ? +new Date(S.batDau) : 0));
const kipHan = L => L.het - hanSang() < 6e4;
const diemBuoc = (b, ds) => b.nhom === 'thi' ? 0 : b.dang.reduce((s, d) => s + (ds.find(x => x.nhom !== 'thi' && x.dang.includes(d)) === b ? DANG.find(x => x.id === d).pt : 0), 0);
function lichKip(che, tu) { // quá hạn thì tạm bỏ bước ít điểm trước, luôn giữ Dạng 1 và Dạng 4
  const L = lich(che, tu); if (kipHan(L)) return L;
  const het = hanSang() - tu < 20 * 6e4, giu = b => !het && b.nhom !== 'thi' && ['nen', 'ben'].includes(b.dang[0]), bo = new Set(), tat = dsBuoc(che); let m = L;
  const ds = tat.filter(b => !S.xong[b.id] && duocHoan(b) && !giu(b)).sort((a, b) => diemBuoc(a, tat) - diemBuoc(b, tat) || phutB(a, che) - phutB(b, che) || tat.indexOf(b) - tat.indexOf(a)); // bằng nhau thì bỏ bước sau trước, để giữ Thi thử 1
  for (const b of ds) { bo.add(b.id); m = lich(che, tu, { bo }); if (kipHan(m)) break; }
  if (kipHan(m)) for (const b of ds.reverse()) if (bo.delete(b.id)) { const x = lich(che, tu, { bo }); if (kipHan(x)) m = x; else bo.add(b.id); }
  return { ...m, tron: L.het, bo };
}
function daySom(che) { // dậy sớm hơn bao nhiêu phút thì kịp trọn chế độ
  const d = gioDay(che), som = luc(gioThi(), '05:00');
  for (let p = 15; d - p * 6e4 >= som; p += 15) if (kipHan(lich(che, moc(), { day: new Date(d - p * 6e4) }))) return p;
}
function goiY() { for (const c of ['du', 'gon', 'cuu']) if (kipHan(lich(c, moc()))) return c; return 'cuu'; }
const cheDo = () => CHEDO[S.che] ? S.che : goiY();
const buocKe = bo => { const x = lichKip(cheDo(), moc()).ra.find(x => x.b && x.t && x.b.id !== bo); return x && x.b; };

/* ---- trang lộ trình ---- */
const cham = b => `<span class="cham" aria-hidden="true">${b.bai.map(x => `<i class="${trangBai(x)}"></i>`).join('')}</span>`;
const tenTrang = ({ tr }) => `trang ${tr.length > 1 && tr.every((n, i) => !i || n === tr[i - 1] + 1) ? `${tr[0]}–${tr[tr.length - 1]}` : tr.join(', ')}`;
function lienKet(b) { return b.thi ? `#thi-${b.thi}` : `#hoc-${b.id}`; }
function veLoTrinh() {
  const che = cheDo(), L = lichKip(che, moc()), day = gioDay(che), dauL = L.ra.find(x => x.t), muc1 = L.ra.find(x => x.b && x.t), k0 = muc1 && muc1.b, k = k0 && noi(k0, che), gy = goiY(), con = gioThi() - Date.now(), han = hanSang(), kip = !L.bo, dem = Date.now() < +day, ngu = L.ra.find(x => x.ngu), gioNgu = ngu ? (ngu.e - Math.max(ngu.t, Date.now())) / 36e5 : 0;
  const xongToi = dem && k && muc1.t >= day, som = !kip && dem && daySom(che), tenBo = L.bo ? [...L.bo].map(x => bBuoc(x).ten.split(':')[0]).join('; ') : '', chuaHoc = !soDangDaHoc().length;
  const nhomPt = n => DANG.filter(d => d.nhom === n).reduce((s, d) => s + d.pt, 0);
  let pha = '';
  const dong = x => {
    const n = x.b && noi(x.b, che); let dau = ''; if (x.t) { const p = x.ngu ? 'ngu' : x.t < day ? 'toi' : 'sang'; if (p !== pha && p !== 'ngu') dau = `<li class="pha"><h3>${p === 'toi' ? 'Tối nay: học hiểu' : dem ? 'Sáng mai: luyện bằng tập giấy' : 'Sáng nay: luyện bằng tập giấy'}</h3></li>`; pha = p; }
    if (x.ngu) return `<li class="ngu"><span class="gio">${hh(x.t)}–${hh(x.e)}</span><i></i><span><b>Ngủ ${gp((x.e - x.t) / 6e4)}</b>${gioNgu < 6 ? '. Dưới 6 giờ: nên bỏ bớt bước tối và ngủ ngay.' : ''}</span></li>`;
    if (x.nghi) return dau + `<li class="nghi"><span class="gio">${hh(x.t)}–${hh(x.e)}</span><i></i><span>${x.nghi}</span></li>`;
    return dau + `<li class="nh-${x.b.nhom} ${S.xong[x.b.id] ? 'xong' : ''} ${x.bo ? 'bo' : ''} ${x.b === k0 ? 'ngay' : ''}"><span class="gio">${x.t ? `${hh(x.t)}–${hh(x.e)}` : x.bo ? 'Tạm bỏ' : 'Đã xong'}</span><input type="checkbox" data-xong="${x.b.id}" aria-label="Đánh dấu xong: ${n.ten}" ${S.xong[x.b.id] ? 'checked' : ''}><div><a class="ten" href="${lienKet(x.b)}">${n.ten}</a>${cham(n)}<div class="nho-chu mo"><b class="tt">Tập ${tenTrang(n)}</b>. Đạt khi: ${n.dat}${S.sau[x.b.id] && !S.xong[x.b.id] ? ` <button type="button" class="lk" data-bohoan="${x.b.id}">Đang để sau, đưa về chỗ cũ</button>` : ''}</div></div><span class="mo">${phutB(x.b, che)}′</span></li>`;
  };
  const raCua = new Date(gioThi() - 60 * 6e4), cuoi = k && kipHan(L) ? `<li class="nghi"><span class="gio">${hh(L.het)}–${hh(raCua)}</span><i></i><span>Ăn trưa nhẹ, nhắm mắt 15 phút. Không học dạng mới.</span></li><li class="nghi"><span class="gio">${hh(raCua)}–${hh(gioThi())}</span><i></i><span>Đi thi. Có mặt sớm 15 phút, đọc lại trang bìa sau của tập.</span></li>` : '';
  khung.innerHTML = `
  <section class="the"><div class="mo-dau"><div>
    <h2>${!k ? 'Xong lộ trình. Cất tập vào cặp, đi thi thôi' : xongToi ? (S.xong.bT ? 'Phần tối nay đã xong. Đi ngủ thôi' : 'Khuya rồi, đi ngủ thôi') : k.id === 'bT' && chuaHoc ? (khuya() ? 'Khuya rồi: soạn cặp, ngủ, sáng mai học' : 'Soạn cặp, ngủ đủ, sáng mai học') : dem ? 'Tối nay hiểu bài, sáng mai luyện lật tập' : 'Sáng nay luyện bằng đúng tập sẽ mang vào thi'}</h2>
    ${k ? `<div class="ke nh-${k.nhom}"><span class="mo">${xongToi ? `Dậy lúc ${hh(day)}, bắt đầu bằng bước này` : dauL.nghi ? `${dauL.nghi} trước, ${hh(muc1.t)} bắt đầu bước này` : 'Làm ngay bước này'}, ${phutB(k, che)} phút, mở tập <b>${tenTrang(k)}</b></span><h3>${k.ten}</h3><p>${k.muc}</p><div class="dong"><a class="nut ${xongToi ? '' : 'chinh'}" href="${lienKet(k)}">${xongToi ? 'Vẫn muốn học trước' : 'Bắt đầu'}</a>${xongToi || !buocNeo(k.id, che) ? '' : `<button type="button" class="nut" data-hoan="${k.id}">Để sau</button>`}</div></div>`
      : `<div class="ke nh-nen"><p>Đọc lại trang bìa sau của tập trên đường đi. Đừng mở dạng mới.</p><button type="button" class="nut chinh" data-trang="32">Xem trang 32</button></div>`}
  </div><div class="conlai">
    <div><span class="mo">Còn tới giờ thi</span><br><b class="so" id="con-lai">${con > 0 ? gp(con / 6e4) : 'đã tới giờ'}</b></div>
    <div class="doi"><label for="gio-thi">Giờ thi</label><input id="gio-thi" type="datetime-local" value="${S.thi}">
    <label for="gio-day">Sáng mai dậy</label><input id="gio-day" type="time" value="${hh(day)}">
    <label for="bat-dau">Bắt đầu học</label><input id="bat-dau" type="time" value="${hh(moc())}"></div>
    <p class="nho-chu mo">Đổi giờ ở đây thì lịch bên dưới tự xếp lại.</p>
  </div></div>
  <div class="thanh" role="img" aria-label="Tỉ trọng điểm từng dạng trong 5 đề cũ">${DANG.map(d => `<a class="nh-${d.nhom}" style="flex:${d.tong}" href="#hoc-${BUOC.find(b => b.dang.includes(d.id)).id}" title="Dạng ${d.so}, ${d.ten}: ${so(d.pt * 100, 0)}%"><i style="height:${Math.round((nam(d.id) - .3) / .55 * 100)}%"></i><span class="${d.pt < .09 ? 'it' : ''}">${d.pt > .045 ? Math.round(d.pt * 100) + '%' : ''}</span></a>`).join('')}</div>
  <div class="chuthich">${['dan', 'dam', 'lk'].map(n => `<span class="nh-${n}"><b>${NHOM[n]}</b> ${Math.round(nhomPt(n) * 100)}% điểm</span>`).join('')}<span class="mo">Tính trên 44 điểm dầm, dàn, liên kết của 5 đề. Phần tô đậm là mức bạn đã luyện.</span></div>
  </section>

  <section class="the"><h2>Lịch học</h2>
  <div class="chedo">${Object.entries(CHEDO).map(([c, x]) => `<button type="button" data-che="${c}" aria-pressed="${c === che}"><b>${x.ten}, ${gp(phutCua(c))}</b><span>${x.mo}</span><span>Phủ ${Math.round(phu(c) * 100)}% điểm đề cũ${c === gy ? '. Gợi ý cho giờ này' : ''}</span></button>`).join('')}</div>
  <p class="dong nho-chu mo ghim">${CHEDO[S.che] ? `<span>Bạn đang ghim chế độ ${CHEDO[S.che].ten}.</span><button type="button" class="nut nho" data-che="auto">Tự động chọn theo giờ</button>` : '<span>Đang tự động: web chọn chế độ theo giờ còn lại. Bấm một chế độ ở trên để ghim.</span>'}<span>Lịch này và lịch ở tờ kẹp là hai lịch riêng: chọn một rồi theo tới cùng.</span></p>
  <p class="${kip ? 'mo' : 'sai'}">${k ? (con <= 0 ? 'Đã qua giờ thi. Sửa lại giờ thi ở trên nếu bạn thi buổi khác.' : kip ? `Theo nhịp này bạn học xong lúc <b>${hh(L.het)}</b>${dem ? ' sáng mai' : ''}, còn ${gp((gioThi() - L.het) / 6e4)} để ăn trưa và đi thi.${che !== 'du' && han - L.het > 80 * 6e4 ? ` Dư giờ thì làm thêm ${S.xong.b9 || bBuoc('b9').phut[che] ? '<a href="#thi-mp">Thi thử 2</a>.' : '<a href="#thi-de2">Thi thử 1</a>, đề thật năm 2021.'}` : ''}` : `<b>Trọn chế độ này sẽ xong lúc ${hh(L.tron || L.het)}, quá hạn ${hh(han)}.</b> ${gy !== che ? `<button type="button" class="nut nho chinh" data-che="${gy}">Chuyển sang ${CHEDO[gy].ten}</button> ` : ''}${som ? `Dậy sớm hơn ${som} phút (lúc ${hh(new Date(day - som * 6e4))}) là kịp trọn. ` : ''}${han - moc() < 20 * 6e4 ? `Không còn thời gian cho bài mới. Chỉ đọc ${lkTrang(32)} rồi lên đường.` : kipHan(L) ? `Lịch dưới đây đã tạm bỏ phần ít điểm nhất (${tenBo}) và xong lúc ${hh(L.het)}.` : `Không đủ giờ cho mọi dạng: làm Dạng 1 rồi Dạng 4 theo lịch dưới đây, tới ${hh(han)} thì dừng và đi thi.`}`) : ''}</p>
  <ol class="lich">${L.ra.map(dong).join('')}${cuoi}</ol>
  </section>

  <section class="the"><h2>Vì sao học theo thứ tự này</h2>
  <div class="hai" style="margin-top:16px"><div class="cuon"><table class="so-lieu"><thead><tr><th>Dạng bài</th><th>Trang</th><th>Điểm trên 44</th><th>Số đề có</th><th class="o"></th></tr></thead><tbody>
  ${[...DANG].sort((a, b) => b.tong - a.tong).map(d => `<tr class="nh-${d.nhom}"><td>${d.so}. ${d.ten}</td><td>${lkTrang(d.tr).replace('trang ', '')}</td><td>${so(d.tong)}</td><td>${d.d.filter(x => x).length}/5</td><td class="o"><div style="width:${d.tong / 9.25 * 100}%"></div></td></tr>`).join('')}</tbody></table></div>
  <div class="dudoan">
    <div><span class="mo">Dự báo phủ dạng của đề ngày mai</span><br><span class="lon">khoảng ${Math.round(PHUBQ * 100)}%</span></div>
    <p>Cách tính: lần lượt giấu một đề, xem bốn đề kia đã chứa bao nhiêu điểm của nó. Kết quả từ ${Math.round(Math.min(...THUNGUOC) * 100)}% đến ${Math.round(Math.max(...THUNGUOC) * 100)}%.</p>
    <div><span class="mo">Điểm ước tính nếu thi ngay bây giờ</span><br><span class="lon">${so(duBao(), 1)} / 10</span></div>
    <p>Mô hình thô, sai số cỡ 1 điểm: dạng chưa luyện tính 30%, làm đúng một phần tính 50%, xem lời giải rồi làm lại tính 65%, tự làm đúng tính 85%. Làm đúng hết thì ra khoảng ${so(8.5 * PHUBQ, 1)}.</p>
    <h3>Điều có thể làm dự báo sai</h3>
    <ul class="gach"><li>Đề có câu cột: 2 trong 5 đề cũ có, 2 đến 4 điểm. Bước “Dự phòng: câu cột” và trang 25 của tập lo chuyện này.</li><li>Đề hỏi sườn, đổi tiết diện hoặc lý thuyết: chưa thấy trong 5 đề, công thức có sẵn ở trang 26, 27, 30, 31 của tập.</li><li>Năm đề là mẫu nhỏ. Tỉ lệ trên là suy luận, không phải thông tin về đề thật.</li></ul>
  </div></div></section>`;
}

/* ---- trang của tập phòng thi ---- */
let trangMo = 0;
function veTap(b) {
  if (!b.tr.includes(trangMo) && trangMo !== -1) trangMo = b.tr[0];
  const vai = n => b.tr.length === 2 && n % 2 === 0 ? 'các bước' : b.tr.length === 2 ? 'bài mẫu' : '';
  return `<section class="tap" id="tap"><div class="loc" role="group" aria-label="Trang của tập">${b.tr.map(n => `<button type="button" data-lat="${n}" aria-pressed="${n === trangMo}">Trang ${n}${vai(n) ? ', ' + vai(n) : ''}</button>`).join('')}<button type="button" data-lat="-1" aria-pressed="${trangMo === -1}">Gấp tập</button></div>
  ${trangMo === -1 ? '<p class="mo gap">Tập đang gấp. Làm bài bên dưới; kẹt thì mở trang các bước, không mở trang bài mẫu.</p>' : `<button type="button" class="to" data-trang="${trangMo}" aria-label="Phóng to trang ${trangMo}"><img src="${anhTrang(trangMo)}" alt="Trang ${trangMo} của tập phòng thi: ${TRANG[trangMo - 1].ten}" width="1075" height="1521"></button><p class="nho-chu mo">Có tập giấy thì mở tập giấy, đừng nhìn màn hình. Chạm vào ảnh để phóng to.</p>`}</section>`;
}
function moTrangTap(n) {
  n = Math.min(32, Math.max(1, n)); const p = $('#phong');
  p.innerHTML = `<div class="lat"><button type="button" class="nut nho" data-trang="${n - 1}" ${n === 1 ? 'disabled' : ''}>Trước</button><b>Trang ${n} trên 32</b><button type="button" class="nut nho" data-trang="${n + 1}" ${n === 32 ? 'disabled' : ''}>Sau</button><button type="button" class="nut nho" data-dong>Đóng</button></div><div class="xem"><img class="trang" data-phongto title="Chạm để phóng to, thu nhỏ" src="${anhTrang(n)}" alt="Trang ${n}: ${TRANG[n - 1].ten}"></div>`;
  if (!p.open) p.showModal(); $('.xem', p).scrollTo(0, 0);
}

/* ---- bài tập ---- */
function doc(v) { v = String(v).trim().replace(/\s/g, '').replace(',', '.'); const m = v.match(/^(-?[\d.]+)\/([\d.]+)$/); return m ? m[1] / m[2] : v === '' ? NaN : Number(v); }
const NGHIN = /^[+-]?\d{1,3}([.,]\d{3})+$/; // gõ 15.750 thường là muốn viết 15750
const loiGo = (q, v) => { // lỗi cách gõ, không cho biết đúng hay sai
  if (q.chon || v === undefined || String(v).trim() === '') return ''; const o = T.docO(v, q); if (o.loi) return o.loi;
  return Math.abs(q.a) >= 1000 && NGHIN.test(o.so) ? `Web đọc là ${o.so.replace('.', ',')} (dấu chấm, phẩy đều là dấu thập phân). Nếu bạn muốn viết số nghìn thì gõ liền: ${o.so.replace(/[.,]/g, '')}.` : ''; };
function chamO(id, i, tl) { // chấm ô i của bài theo chuỗi đã gõ
  const b = BAI[id], q = b.hoi[i], v = tl[i].v; if (q.chon) return cham1(q, v);
  const o = T.docO(v, q); if (o.loi) return { ok: false, loi: o.loi, go: 1 };
  const gan = (x, y, t = .012) => Math.abs(Math.abs(x) - y) <= y * t;
  for (const c of q.chapKhi || []) { const p = b.hoi[c.o], k = T.docO((tl[c.o] || {}).v, p); if (gan(o.v, c.v) && !k.loi && gan(k.v, c.bang, p.tol)) return { ok: true, loi: 'Chấp nhận. ' + c.loi }; }
  const k = cham1(q, o.v), g = +o.so.replace(/[.,]/g, '');
  return !k.ok && NGHIN.test(o.so) && cham1(q, g).ok ? { ok: false, loi: `Dấu ${o.so.includes('.') ? 'chấm' : 'phẩy'} ở đây được hiểu là dấu thập phân. Số nghìn thì gõ liền: ${Math.abs(g)}.` } : k;
}
function cham1(q, v) {
  if (q.chon) return { ok: v === q.a, loi: v === q.a ? 'Đúng.' : (q.sai && q.sai[v]) || 'Chưa đúng, xem lại các số ở trên.' };
  const a = Math.abs(q.a), x = Math.abs(v), tol = q.tol ?? 0.02, gan = (y, t = 0.012) => Math.abs(x - y) <= Math.abs(y) * t;
  if (Math.abs(x - a) <= a * tol + 1e-9) return { ok: true, loi: 'Đúng.' };
  for (const [y, l] of q.chap || []) if (gan(y)) return { ok: true, loi: 'Chấp nhận. ' + l };
  for (const [y, l] of q.bay || []) if (gan(y)) return { ok: false, loi: l };
  for (const n of [1, 2, 3, 4]) for (const s of [n, -n]) if (gan(a * 10 ** s, tol || .001)) return { ok: false, loi: `Lệch đúng ${10 ** n} lần: sai đơn vị. ${q.u ? `Ô này cần ${q.u}.` : 'Xem lại đơn vị các số đã thay.'}` };
  if (gan(a * 2) || gan(a / 2)) return { ok: false, loi: 'Lệch đúng 2 lần: kiểm tra số thanh, số đường hàn hoặc số bu lông.' };
  return { ok: false, loi: `Chưa đúng, đang ${x > a ? 'lớn' : 'nhỏ'} hơn đáp số.` };
}
const tenKy = q => { const x = KY.find(y => q.n.includes(y.k)); return x ? `<small class="ky">${x.ten}</small>` : ''; };
function veHoi(id, q, i, kieu) { // kieu: 'hoc' | 'thi' | 'cham'
  const kho = kieu === 'hoc' ? (S.tl[id] || {}) : ((S.lamThi[deDang] || {}).tl || {})[id] || {}, t = kho[i] || {};
  const lop = kieu === 'thi' || t.ok === undefined ? '' : t.ok ? 'd' : 's', oid = `o-${id}-${i}`;
  const chuLoi = kieu !== 'thi' && t.loi ? t.loi : kieu !== 'cham' ? loiGo(q, t.v) : '', loi = chuLoi ? `<div class="loi" role="status">${M(chuLoi)}</div>` : '';
  if (q.chon) return `<div class="hoi c ${lop}"><span>${M(q.n)}${tenKy(q)}</span><div class="chon">${q.chon.map((c, j) => `<button type="button" data-chon="${id}|${i}|${j}" ${kieu === 'cham' ? 'disabled' : ''} aria-pressed="${t.v === j}" class="${t.v === j ? (kieu === 'thi' ? 'g' : lop) : ''}">${c}</button>`).join('')}</div>${loi}</div>`;
  return `<div class="hoi ${lop}"><div><label for="${oid}">${M(q.n)}${tenKy(q)}</label>${kieu === 'hoc' && q.goi && t.ok !== true ? `<button type="button" class="goi" style="margin-left:12px" data-goi="${id}|${i}" aria-expanded="${!!t.goi}">${t.goi ? 'Ẩn gợi ý' : 'Gợi ý'}</button>` : ''}</div><div class="nhap"><input id="${oid}" inputmode="decimal" autocomplete="off" data-o="${id}|${i}" value="${t.v === undefined ? '' : String(t.v).replace(/"/g, '')}" ${kieu === 'cham' ? 'disabled' : ''}><span class="dv">${q.u}</span>${kieu === 'hoc' ? `<button type="button" class="nut nho" data-kiem="${id}|${i}">Kiểm</button>` : ''}</div>
   ${loi}${kieu === 'hoc' && q.goi && t.goi && t.ok !== true ? `<div class="goi-y">${M(q.goi)}</div>` : ''}</div>`;
}
function veBai(id, kieu = 'hoc') {
  const b = BAI[id], t = S.tl[id] || {};
  return `<article class="bai" id="bai-${id}"><header><h3>${b.ten}</h3><span class="mo nho-chu">${kieu === 'hoc' && b.mau ? `<b class="nhan">Làm lại Mẫu ${b.mau}</b> ` : kieu === 'hoc' && b.moi ? '<b class="nhan moi">Số mới</b> ' : ''}${b.moi ? 'không có lời giải trong tập' : b.nguon}${b.diem ? `, ${so(b.diem, 1).replace(',0', '')} điểm` : ''}, mức phòng thi ${b.phut} phút</span></header>
  <p>${M(b.de)}</p>${hinh(b.hinh)}${b.hoi.map((q, i) => veHoi(id, q, i, kieu)).join('')}
  ${kieu === 'thi' ? '' : t.xem || kieu === 'cham' ? `<div class="giai">${M(b.giai)}</div>` : ''}
  ${kieu === 'hoc' ? `<div class="dong"><button type="button" class="nut nho" data-xem="${id}">${t.xem ? 'Ẩn lời giải' : 'Xem lời giải'}</button>${S.tl[id] ? `<button type="button" class="nut nho" data-lai="${id}">Làm lại từ đầu</button>` : ''}</div>` : ''}</article>`;
}
const veLaiBai = id => { const e = $(`#bai-${id}`); if (e) e.outerHTML = veBai(id); };

/* ---- trang bước học ---- */
let dh = null; const moThem = new Set();
function veHoc(id) {
  const goc0 = BUOC.find(x => x.id === id && !x.thi) || BUOC[0], cheN = cheDo(), che = cheCua(goc0), p = goc0.phut[che], b = noi(goc0, che), ds = dsBuoc(cheN);
  const ke = buocKe(b.id), menu = ds.includes(goc0) ? ds : [...ds, goc0], them = goc0.bai.filter(x => !b.bai.includes(x)), hienThem = them.length && moThem.has(b.id);
  khung.innerHTML = `<nav class="dieuhuong" aria-label="Các bước">${menu.map(x => `<a href="${lienKet(x)}" class="nh-${x.nhom} ${x === goc0 ? 'dang' : ''} ${S.xong[x.id] ? 'xong' : ''}">${x.ten.split(':')[0]}</a>`).join('')}</nav>
  <section class="dau-buoc nh-${b.nhom}"><h2><small>${NHOM[b.nhom] || 'Dự phòng'}${b.dang.length ? `, khoảng ${Math.round(b.dang.reduce((s, x) => s + DANG.find(d => d.id === x).pt, 0) * 100)}% điểm đề cũ` : ''}</small>${b.ten}</h2><p>${b.muc}</p>
  <div class="dong"><span class="mo-tap">Mở tập ${tenTrang(b)}</span><span class="dongho" id="dong-ho">${phutKhoi(p)}:00</span><button type="button" class="nut nho" id="bam-gio">Bấm giờ ${haiKhoi(p) ? `khối ${S.khoi[b.id] ? 2 : 1}, ` : ''}${phutKhoi(p)} phút</button><button type="button" class="nut nho chinh" id="khoi-2" hidden>Hết khối 1: nghỉ 5 phút rồi bấm khối 2</button><button type="button" class="nut nho chinh" data-hoan="${b.id}" id="qua-gio" hidden>Quá giờ: sang bước kế</button>${b.bai.length ? `<button type="button" class="nut nho nhay" data-nhay="${b.bai[0]}">Tới bài tập</button>` : ''}</div><p class="mo nho-chu">Đạt khi: ${b.dat}${cheN !== che ? ` (bước này không nằm trong chế độ ${CHEDO[cheN].ten}, chỉ làm khi dư giờ)` : ''}</p></section>
  <div class="lam"><aside class="cot ctr"><div class="the"><h3 style="margin-bottom:10px">Học bước này thế nào</h3><ol class="cach">${b.lam.map(x => `<li>${x}</li>`).join('')}</ol></div>${b.cach.length ? `<div class="the"><h3 style="margin-bottom:10px">Các bước giải, đúng như trang ${b.id === 'b0' ? '2 và 4' : b.tr.length === 2 ? b.tr[0] : b.tr[b.tr.length - 1]}</h3><ol class="cach">${b.cach.map(x => `<li>${M(x)}</li>`).join('')}</ol></div>` : ''}</aside>
  <div class="cot">${veTap(b)}${b.bai.length ? b.bai.map(x => veBai(x)).join('') : b.id === 'b10' ? canChua() : ''}${hienThem ? them.map(x => veBai(x)).join('') : them.length ? `<button type="button" class="nut" data-them="${b.id}">Còn dư giờ: hiện thêm ${them.length} bài</button>` : ''}
  <div class="dong"><button type="button" class="nut chinh" data-hoanthanh="${b.id}">${S.xong[b.id] ? 'Đã xong, sang bước kế' : 'Xong bước này'}</button>${buocNeo(b.id, cheN) ? `<button type="button" class="nut" data-hoan="${b.id}">Để sau</button>` : ''}${ke ? `<span class="mo">Kế tiếp: ${noi(ke, cheN).ten}</span>` : ''}</div></div></div>`;
  veDongHo(b.id, p);
  const d = $('.dieuhuong .dang'); if (d) d.parentNode.scrollLeft = d.offsetLeft - 60;
}
const coBai = (b, che, x) => b.bai.includes(x) || rieng(b, che, 'bai').includes(x);
function buocCuaBai(x) { // ưu tiên bước có trong chế độ đang dùng
  const che = cheDo(), ds = dsBuoc(che).filter(b => b.nhom !== 'thi'), d = BAI[x].dang[0];
  return ds.find(b => coBai(b, che, x)) || ds.find(b => b.dang.includes(d)) || BUOC.find(b => b.bai.includes(x)) || BUOC.find(b => b.dang.includes(d)) || bBuoc('bc');
}
const dungChung = x => { const o = buocMo(), che = cheDo(); return dsBuoc(che).filter(b => b !== o && coBai(b, che, x)).map(b => b.ten.split(':')[0]).join(', '); };
const moLai = x => { const ds = dsBuoc(cheDo()).filter(b => b.nhom !== 'thi'); return BAI[x].dang.map(id => { const d = DANG.find(y => y.id === id), b = ds.find(y => y.dang[0] === id) || ds.find(y => y.dang.includes(id)) || BUOC.find(y => y.dang.includes(id)); return `<a href="${lienKet(b)}">Dạng ${d.so}</a>, trang ${d.tr}–${d.tr + 1}`; }).join('<br>') || `<a href="#hoc-bc">Dự phòng</a>`; };
function canChua() {
  const ds = Object.keys(BAI).filter(x => ['s', 'x'].includes(trangBai(x))).map(x => [buocCuaBai(x), x]);
  return `<div class="the"><h3>Bài cần làm lại</h3>${ds.length ? `<ul class="ds">${ds.map(([b, x]) => `<li><a href="#hoc-${b.id}" data-toi="${x}">${BAI[x].ten}</a>, tập ${tenTrang(b)}</li>`).join('')}</ul>` : '<p class="mo" style="margin-top:8px">Chưa có bài nào sai hoặc phải xem lời giải.</p>'}</div>`;
}
const buocMo = () => { const e = $('[data-hoanthanh]'); return (e && bBuoc(e.dataset.hoanthanh)) || BUOC[0]; };
const cheCua = b => { const c = cheDo(); return b.phut[c] ? c : Object.keys(CHEDO).find(x => b.phut[x]); }; // bước ngoài chế độ đang dùng thì lấy chế độ đầu tiên có nó
const haiKhoi = p => p >= 70, phutKhoi = p => haiKhoi(p) ? p / 2 : p; // bước dài chia hai khối cho đỡ ngợp
const hetKhoi1 = id => { const b = bBuoc(id), p = b.phut[cheCua(b)], t0 = S.dongHo[id]; if (haiKhoi(p) && t0 && Date.now() - t0 >= phutKhoi(p) * 6e4) S.khoi[id] = 1; };
function veDongHo(id, p) {
  clearInterval(dh); const chay = () => { const e = $('#dong-ho'), n = $('#bam-gio'); if (!e) return clearInterval(dh); const t0 = S.dongHo[id]; if (!t0) return;
    const c = Math.round(phutKhoi(p) * 60 - (Date.now() - t0) / 1000), a = Math.abs(c); e.textContent = `${c < 0 ? '+' : ''}${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}`; e.style.color = c < 0 ? 'var(--eng-danger-ink)' : ''; if (n) n.textContent = 'Đặt lại đồng hồ'; const q = $('#qua-gio'), q2 = $('#khoi-2'), k1 = haiKhoi(p) && !S.khoi[id]; if (q) q.hidden = c >= 0; if (q2) q2.hidden = c >= 0 || !k1; };
  chay(); dh = setInterval(chay, 1000);
}

/* ---- phòng thi ---- */
let deDang = null;
const diemBai = (id, tl) => { const b = BAI[id]; return b.diem * oTinh(b).filter(i => tl[i] && tl[i].ok).length / oTinh(b).length; };
const diemDe = (k, l) => so(THI[k].bai.reduce((s, b) => s + diemBai(b, l.tl[b] || {}), 0), 1);
const oTrong = () => THI[deDang].bai.reduce((s, b) => s + oTinh(BAI[b]).filter(i => { const o = (S.lamThi[deDang].tl[b] || {})[i]; return !o || o.v === undefined || String(o.v).trim() === ''; }).length, 0);
function veThi(d) {
  deDang = d && THI[d] ? d : null;
  if (!deDang) { khung.innerHTML = `<section><h2>Phòng thi</h2><p class="mo" style="margin-top:8px">Chỉ mở tập giấy. Nộp bài rồi mới hiện đúng sai và lời giải.</p></section><div class="tl">${Object.entries(THI).map(([k, x]) => { const l = S.lamThi[k]; const t = x.bai.reduce((s, b) => s + BAI[b].diem, 0); return `<div class="the"><h3>${x.ten}</h3><p>${x.ghi}</p><p class="mo">${x.phut} phút, ${t} điểm${l && (l.nop || l.cu) ? `. Lần trước: <b>${diemDe(k, l.nop ? l : l.cu)}</b>` : ''}</p><a class="nut ${k === 'de2' ? 'chinh' : ''}" href="#thi-${k}">${l && l.nop ? 'Xem lại' : l && l.t0 ? 'Làm tiếp' : 'Vào làm'}</a></div>`; }).join('')}</div>`; return; }
  const x = THI[deDang], luot = S.lamThi[deDang], l = luot && luot.t0 ? luot : null, cu = luot && luot.cu, tong = x.bai.reduce((s, b) => s + BAI[b].diem, 0);
  if (!l) { khung.innerHTML = `<section class="the"><h2>${x.ten}</h2><p style="margin:10px 0">${x.ghi} Thời gian ${x.phut} phút. Chỉ dùng tập giấy, máy tính, giấy nháp. Ghi số trang cạnh từng câu trước khi tính.</p>${cu ? `<p style="margin:10px 0">Lần trước: <b>${diemDe(deDang, cu)} / ${tong}</b>. Điểm này giữ tới khi bạn nộp lần mới.</p>` : ''}<div class="dong"><button type="button" class="nut chinh" id="vao-thi">Bắt đầu tính giờ</button>${cu ? '<button type="button" class="nut" id="xem-cu">Xem lại bài lần trước</button>' : ''}<a class="nut" href="#thi">Quay lại</a></div></section>`; return; }
  const d2 = l.nop ? x.bai.reduce((s, b) => s + diemBai(b, l.tl[b] || {}), 0) : 0;
  khung.innerHTML = `<div class="dinh"><b>${x.ten}</b>${l.nop ? `<span>Kết quả <b class="dongho">${so(d2, 1)} / ${tong}</b></span><button type="button" class="nut nho" id="thi-lai">Làm lại đề</button>` : `<span class="dongho" id="gio-lam"></span><button type="button" class="nut chinh nho" id="nop">Nộp bài</button>`}</div>
  ${l.nop ? `<section class="the">${l.duLam === false ? '<p class="sai"><b>Bạn mới trả lời dưới một nửa số ô</b> nên web chưa đánh dấu xong bước thi thử. Bấm “Làm lại đề” khi có đủ giờ.</p>' : ''}<p>${d2 / tong >= .7 ? 'Đạt mục tiêu. Đọc lời giải các ô đỏ rồi sang bước kế.' : 'Chưa tới 70%. Mở lại đúng trang của các ô đỏ trước khi làm đề tiếp theo.'} Điểm máy chấm theo đáp số; bài thật còn chấm công thức và trình bày.</p><table class="so-lieu" style="margin-top:10px"><thead><tr><th>Ý</th><th>Điểm</th><th>Mở lại trang</th></tr></thead><tbody>${x.bai.map(b => { return `<tr><td>${BAI[b].ten}</td><td>${so(diemBai(b, l.tl[b] || {}), 1)} / ${BAI[b].diem}</td><td>${moLai(b)}</td></tr>`; }).join('')}</tbody></table></section>` : ''}
  ${x.bai.map(b => veBai(b, l.nop ? 'cham' : 'thi')).join('')}${l.nop ? '' : '<div class="dong"><button type="button" class="nut chinh" id="nop2">Nộp bài</button></div>'}`;
  if (!l.nop) { clearInterval(dh); const chay = () => { const e = $('#gio-lam'); if (!e) return clearInterval(dh); const c = Math.round(x.phut * 60 - (Date.now() - l.t0) / 1000); if (c <= 0) return nop(); e.textContent = `${Math.floor(c / 60)}:${String(c % 60).padStart(2, '0')}`; e.style.color = c < 300 ? 'var(--eng-danger-ink)' : ''; }; dh = setInterval(chay, 1000); chay(); }
}
function nop() {
  clearInterval(dh); const l = S.lamThi[deDang]; if (!l || !l.t0 || l.nop) return; l.nop = Date.now(); delete l.cu; let lam = 0; const oTong = THI[deDang].bai.reduce((s, b) => s + oTinh(BAI[b]).length, 0);
  THI[deDang].bai.forEach(b => { const tl = l.tl[b] = l.tl[b] || {}; BAI[b].hoi.forEach((q, i) => { const v = tl[i] ? tl[i].v : undefined; if (v === undefined || String(v).trim() === '') tl[i] = { ok: false, loi: 'Bỏ trống.' }; else { if (!q.phu) lam++; tl[i] = { v, ...chamO(b, i, tl) }; } }); if (coLam(tl)) S.tl[b] = JSON.parse(JSON.stringify(tl)); });
  const bt = BUOC.find(b => b.thi === deDang); l.duLam = lam * 2 >= oTong; if (bt && l.duLam) S.xong[bt.id] = true; luu(); veThi(deDang); scrollTo(0, 0);
}

/* ---- tra cứu và máy tính ---- */
const TK = (id, n, v) => `<label for="${id}">${n}<input id="${id}" name="${id}" inputmode="decimal" value="${v}"></label>`;
const CK = (id, n, ds, v) => `<label for="${id}">${n}<select id="${id}" name="${id}">${ds.map(x => { const [a, b] = Array.isArray(x) ? x : [x, x]; return `<option value="${a}" ${a === v ? 'selected' : ''}>${b}</option>`; }).join('')}</select></label>`;
const MAY = {
  phi: ['Hệ số φ', () => TK('lam', 'λ lớn nhất', '96') + TK('f', 'f (kN/cm²)', '20,95') + TK('A', 'A (cm²)', '16,18') + TK('gc', 'γc', '0,9'), v => { const p = T.phi(v.lam, v.f); return [['λ̄', p.b, 3], ['φ', p.p, 3], ['[N]', p.p * v.A * v.gc * v.f, 1, 'kN']]; }],
  td: ['Tiết diện', () => CK('loai', 'Loại', [['I', 'Chữ I'], ['I2', 'Hai bụng'], ['H', 'Hộp'], ['O', 'Ống']], 'I') + TK('h', 'h hoặc D (cm)', '57') + TK('b', 'b (cm)', '25') + TK('tw', 'tw hoặc t (cm)', '0,6') + TK('tf', 'tf (cm)', '1'),
    v => { const s = v.loai === 'I' ? T.chuI(v.h, v.b, v.tw, v.tf) : v.loai === 'I2' ? T.chuI(v.h, v.b, v.tw, v.tf, 2) : v.loai === 'H' ? T.hop(v.h, v.b, v.tw) : T.ong(v.h, v.tw); const r = [['A', s.A], ['Ix', s.Ix], ['Wx', s.Wx], ['Sx', s.Sx], ['ix', s.ix]]; if (s.Sf) r.push(['Sf', s.Sf]); if (v.loai !== 'I2') r.push(['Iy', s.Iy], ['Wy', s.Wy], ['Sy', s.Sy], ['iy', s.iy]); return r; }],
  l: ['Hai thép góc', () => TK('A1', 'A₁ (cm²)', '24,33') + TK('I1', 'I₁ (cm⁴)', '359,8') + TK('z', 'z₀ (cm)', '3,45') + TK('bm', 'Bản mã (cm)', '1,2'), v => { const s = T.haiL(v.A1, v.I1, v.z, v.bm); return [['A', s.A], ['ix', s.ix], ['iy', s.iy]]; }],
  g: ['Giằng dầm', () => CK('vt', 'Tải đặt ở', [['tren', 'Cánh trên'], ['duoi', 'Cánh dưới'], ['giua', 'Đoạn giữa các điểm giằng, hoặc uốn thuần túy']], 'tren') + TK('b', 'bf (cm)', '25') + TK('tf', 'tf (cm)', '1') + TK('h', 'h (cm)', '57') + TK('f', 'f (kN/cm²)', '20,95'), v => { const k = T.l0bf(v.b, v.tf, v.h - v.tf, v.f, 21000, v.vt); return [['[l₀/bf]', k], ['l₀ tối đa', k * v.b / 100, 2, 'm']]; }],
  bl: ['Bu lông', () => CK('d', 'd (mm)', [16, 18, 20, 22, 24, 27, 30, 36], 20) + CK('cap', 'Cấp bền', Object.keys(T.BL.fvb), '8.8') + CK('th', 'Thép bản', Object.keys(T.BL.fcb), 'CCT34') + CK('nv', 'Số mặt cắt', [1, 2], 1) + TK('t', 'Σt nhỏ nhất (cm)', '1') + TK('gb', 'γb', '0,9'), v => { const b = T.buLong(v.d, v.cap, v.th, +v.nv, v.t, v.gb); return [['Cắt', b.vb, 1, 'kN'], ['Ép mặt', b.cb, 1, 'kN'], ['Kéo', b.tb, 1, 'kN']]; }],
  mb: ['Mặt bích', () => TK('M', 'M (kN·m)', '30') + `<label for="hg">Các hàng h:n, từ trên xuống<input id="hg" name="hg" value="43:2; 21,5:2"></label>`, v => { const h = v.hg.split(';').map(x => x.split(':').map(doc)).filter(x => x.length === 2 && x.every(y => y > 0)); if (!h.length) return []; const m = T.matBich(v.M * 100, h); return [['Σh²', m.S], ...m.N.map((n, i) => [`Hàng ${i + 1}`, n, 1, 'kN'])]; }]
};
let may = 'phi', loc = '', tim = '';
function veTra(id) {
  khung.innerHTML = `<section class="cot"><h2>Tập phòng thi, 32 trang</h2><p class="mo">Tìm theo chữ trong đề. Khi học, hãy đoán số trang trước rồi mới tìm.</p><div class="tim"><input id="tim" type="search" placeholder="Tìm: giằng, mặt bích, võng…" aria-label="Tìm trong tập" value="${tim.replace(/"/g, '')}"><div class="loc">${[['', 'Tất cả'], ['dan', 'Dàn'], ['dam', 'Dầm'], ['lk', 'Liên kết'], ['tra', 'Bảng tra'], ['phu', 'Dự phòng']].map(([k, n]) => `<button type="button" data-loc="${k}" aria-pressed="${k === loc}">${n}</button>`).join('')}</div></div><div class="trangs" id="luoi"></div></section>
  <section class="the may"><h2>Máy tính kiểm tra</h2><div class="loc">${Object.entries(MAY).map(([k, x]) => `<button type="button" data-may="${k}" aria-pressed="${k === may}">${x[0]}</button>`).join('')}</div><form id="mt" onsubmit="return false">${MAY[may][1]()}</form><div class="ra" id="ra" aria-live="polite"></div><p class="nho-chu mo">Dùng để dò lại số bấm tay lúc học. Phòng thi không có công cụ này, nên hãy tự bấm trước.</p></section>`;
  tinh(); locThe(); if (+id) { history.replaceState(null, '', '#tra-cuu'); moTrangTap(+id); }
}
const khongDau = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();
function locThe() {
  const k = khongDau(tim).trim().split(/\s+/).filter(Boolean), ds = TRANG.filter(x => (!loc || x.nhom === loc) && k.every(w => khongDau(x.ten + ' ' + x.tk).includes(w)));
  $('#luoi').innerHTML = ds.map(x => `<button type="button" class="tr nh-${x.nhom}" data-trang="${x.so}"><b>${x.so}</b><span>${x.ten}</span></button>`).join('') || '<p class="mo">Không thấy trang nào. Thử từ ngắn hơn, ví dụ “bu lông”.</p>';
}
function tinh() { const v = {}; $$('#mt input,#mt select').forEach(e => { v[e.name] = e.name === 'hg' || ['loai', 'vt', 'cap', 'th'].includes(e.name) ? e.value : doc(e.value); }); let r = []; try { r = MAY[may][2](v); } catch (e) {} const ok = r.length && r.every(x => Number.isFinite(x[1])); $('#ra').innerHTML = ok ? r.map(([n, x, k, u]) => `<span>${n} = <b>${so(x, k ?? 2)}</b>${u ? ' ' + u : ''}</span>`).join('') : '<span class="mo">Nhập đủ số để tính.</span>'; }

/* ---- tài liệu ---- */
const IN = [['To-kep-va-lo-trinh.pdf', 'Tờ kẹp và lộ trình', '1 tờ in hai mặt. Mặt trước kẹp vào trang 1 của tập: tra nhanh, chỗ dễ sai, câu chữ chép vào bài. Mặt sau: lịch tối nay và sáng mai, làn thường và làn chậm.'], ['Tai-lieu-phong-thi-KCT.pdf', 'Tài liệu mang vào phòng thi', '32 trang, 16 tờ. Mỗi dạng một cặp trang: trái là các bước, phải là bài mẫu. Web này chạy theo đúng số trang của tập. Bìa có dòng “Bản 2 · tối 22/12” là bản mới; ai đã in bản cũ thì sửa bút theo mục 1 của tờ kẹp, khỏi in lại.'], ['De-thi-va-bai-tap-KCT.pdf', 'Đề thi và bài tập', '5 đề cũ, đề mô phỏng, 11 bài, lời giải gọn. Dùng khi muốn làm trên giấy.']];
function veTaiLieu() {
  khung.innerHTML = `<section><h2>In &amp; tài liệu</h2><p class="mo" style="margin-top:8px">In hai mặt, lật cạnh dài, tỉ lệ 100%, ưu tiên in màu. Đóng gáy trái để hai trang của một dạng nằm cạnh nhau khi mở ra.</p></section>
  <div class="tl">${IN.map(([f, t, m]) => `<div class="the"><h3>${t}</h3><p>${m}</p><a class="nut chinh" href="${goc}in/${f}" target="_blank" rel="noopener">Mở PDF để in</a></div>`).join('')}</div>
  <section class="the"><h2>Tài liệu gốc</h2><div class="tl" style="margin-top:14px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">${GOC.map(([n, ds]) => `<div><h3>${n}</h3><ul class="ds">${ds.map(([f, t]) => `<li><a href="${goc}docs/${encodeURIComponent(f)}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul></div>`).join('')}</div></section>
  <section class="the"><h2>Nên biết trước khi tin số liệu</h2><ul class="gach" style="margin-top:12px"><li>Dùng TCVN 5575:2012 theo yêu cầu của thầy. File ôn tập có chỗ dùng bản 2024 (φ = 0,697 cho ống D-108×5); web này dùng 0,617.</li><li>Chỉ VD01 có đáp án gốc và đề 251230 có lời giải trong file ôn tập. Các đề còn lại là lời giải tự tính, đã cho máy giải lại độc lập, chưa có đáp án chính thức của khoa.</li><li>Đề CEAC không cho que hàn và cấp bu lông: N42 và 4.6 là giả thiết.</li><li>Mặt bích theo cách của slide (tổng lấy theo hàng). Nếu thầy dùng cách khác, theo thầy.</li><li>Đề mô phỏng và các bài “số mới” do Claude soạn để luyện, không phải đề của trường.</li></ul>
  <div class="dong" style="margin-top:16px"><button type="button" class="nut nho" id="xoa">Xóa tiến độ, học lại từ đầu</button></div></section>`;
}

/* ---- điều hướng ---- */
const MUC = [['lo-trinh', 'Lộ trình'], ['hoc', 'Học'], ['thi', 'Thi thử'], ['tra-cuu', 'Tra cứu'], ['tai-lieu', 'In & tài liệu']];
function ve(giu) {
  const hop = $('#phong'); if (hop.open) hop.close();
  clearInterval(dh); const h = decodeURIComponent(location.hash.slice(1)) || 'lo-trinh', m = MUC.find(([k]) => h === k || h.startsWith(k + '-')) || MUC[0], duoi = h.slice(m[0].length + 1);
  const nav = MUC.map(([k, n]) => `<a href="#${k}" class="${k === m[0] ? 'dang' : ''}" ${k === m[0] ? 'aria-current="page"' : ''}>${n}</a>`).join(''); $('.muc').innerHTML = nav; $('.mucdd').innerHTML = nav.replace('In &amp; tài liệu', 'Tài liệu').replace('In & tài liệu', 'Tài liệu');
  const y = scrollY;
  ({ 'lo-trinh': veLoTrinh, hoc: () => veHoc(duoi || (buocKe() && !buocKe().thi ? buocKe().id : 'b1')), thi: () => veThi(duoi), 'tra-cuu': () => veTra(duoi), 'tai-lieu': veTaiLieu })[m[0]]();
  scrollTo(0, giu ? y : 0);
}
function giaoDien() {
  const r = document.documentElement; r.dataset.mode = S.sang ? 'light' : 'dark'; r.dataset.theme = S.mau;
  $('#giao-dien').innerHTML = [['cyber-pixel', 'Cyber-Steel'], ['autocad', 'AutoCAD'], ['blueprint', 'Blueprint'], ['steel-mill', 'Xưởng thép'], ['vintage-paper', 'Giáo trình']].map(([v, n]) => `<option value="${v}" ${v === S.mau ? 'selected' : ''}>${n}</option>`).join('');
  $('#linh-vat').setAttribute('aria-pressed', S.linhVat); const k = $('#pixel-mobs-track'); k.hidden = !S.linhVat;
  if (S.linhVat && !window.BK_MOBS && window.initPixelMobs) try { window.initPixelMobs(); } catch (e) {} if (window.BK_MOBS && window.BK_MOBS.setEnabled) window.BK_MOBS.setEnabled(S.linhVat);
}

/* ---- sự kiện ---- */
const tach = s => { const [id, i, j] = s.split('|'); return [id, +i, +j]; };
function kiem(id, i, v) {
  const t = S.tl[id] = S.tl[id] || {}, cham = j => { const k = chamO(id, j, t); t[j] = { ...t[j], ok: k.go ? undefined : k.ok, loi: k.loi }; };
  t[i] = { ...t[i], v }; cham(i); BAI[id].hoi.forEach((q, j) => { if (j !== i && t[j] && t[j].ok !== undefined && (q.chapKhi || []).some(c => c.o === i)) cham(j); }); // ô ăn theo ô vừa sửa
  luu(); veLaiBai(id); return t[i].ok;
}
document.addEventListener('click', e => {
  if (e.target.dataset && e.target.dataset.phongto !== undefined) { const x = e.target, h = x.parentNode, o = x.getBoundingClientRect(), tx = (e.clientX - o.left) / o.width, ty = (e.clientY - o.top) / o.height; x.classList.toggle('lon'); h.scrollTo(tx * x.offsetWidth - h.clientWidth / 2, ty * x.offsetHeight - h.clientHeight / 2); return; }
  const b = e.target.closest('button,a,input[type=checkbox]'); if (!b) return; const d = b.dataset;
  if (d.trang) moTrangTap(+d.trang);
  else if (d.phong) { const p = $('#phong'); p.innerHTML = `<img src="${anh(d.phong)}" alt="Hình phóng to"><button type="button" class="nut nho" data-dong>Đóng</button>`; p.showModal(); }
  else if (d.dong !== undefined) $('#phong').close();
  else if (d.lat) { trangMo = +d.lat; const x = buocMo(); $('#tap').outerHTML = veTap(noi(x, cheCua(x))); }
  else if (d.che) { S.che = d.che === 'auto' ? null : d.che; luu(); ve(true); }
  else if (d.hoan) { hetKhoi1(d.hoan); hoanBuoc(d.hoan); delete S.dongHo[d.hoan]; const k0 = buocKe(), k = k0 && k0.id === d.hoan ? buocKe(d.hoan) : k0; luu(); const den = k ? lienKet(k) : '#lo-trinh'; if (!location.hash.startsWith('#hoc') || location.hash === den) ve(true); else location.hash = den; }
  else if (d.bohoan) { delete S.sau[d.bohoan]; luu(); ve(true); }
  else if (d.them) { moThem.add(d.them); ve(true); }
  else if (d.nhay) $(`#bai-${d.nhay}`)?.scrollIntoView();
  else if (d.xong) { S.xong[d.xong] = b.checked; if (b.checked) S.xongKieu[d.xong] = cheDo(); luu(); ve(true); }
  else if (d.kiem) { const [id, i] = tach(d.kiem); const o = `#o-${id}-${i}`; const ok = kiem(id, i, $(o).value); if (ok) { const n = $(`#o-${id}-${i + 1}`); if (n) n.focus({ preventScroll: true }); } else $(o).focus({ preventScroll: true }); }
  else if (d.chon) { const [id, i, j] = tach(d.chon); if (deDang && location.hash.startsWith('#thi-')) { const l = S.lamThi[deDang]; (l.tl[id] = l.tl[id] || {})[i] = { v: j }; luu(); $$('button', b.parentNode).forEach(x => { x.classList.toggle('g', x === b); x.setAttribute('aria-pressed', x === b); }); } else kiem(id, i, j); }
  else if (d.goi) { const [id, i] = tach(d.goi); const t = S.tl[id] = S.tl[id] || {}; const o = $(`#o-${id}-${i}`); t[i] = { ...t[i], v: o ? o.value : undefined, goi: !(t[i] || {}).goi }; if (t[i].v === '') delete t[i].v; luu(); veLaiBai(id); }
  else if (d.xem) { const t = S.tl[d.xem] = S.tl[d.xem] || {}; t.xem = !t.xem; if (!t.xem && !BAI[d.xem].hoi.some((_, i) => t[i])) t.xem = false; luu(); veLaiBai(d.xem); }
  else if (d.lai && !b.dataset.chac && dungChung(d.lai)) { const chu = b.textContent; b.dataset.chac = 1; b.textContent = `Bài này dùng chung với ${dungChung(d.lai)}. Bấm lần nữa để xóa ở mọi nơi`; setTimeout(() => { if (b.isConnected) { delete b.dataset.chac; b.textContent = chu; } }, 6000); }
  else if (d.lai) { delete S.tl[d.lai]; luu(); veLaiBai(d.lai); }
  else if (d.hoanthanh) { S.xong[d.hoanthanh] = true; S.xongKieu[d.hoanthanh] = cheDo(); delete S.sau[d.hoanthanh]; luu(); const k = buocKe(); location.hash = k && d.hoanthanh !== 'bc' ? lienKet(k) : '#lo-trinh'; }
  else if (d.toi) { moThem.add(buocCuaBai(d.toi).id); setTimeout(() => $(`#bai-${d.toi}`)?.scrollIntoView(), 50); }
  else if (d.may) { may = d.may; veTra(); }
  else if (d.loc !== undefined) { loc = d.loc; $$('[data-loc]').forEach(x => x.setAttribute('aria-pressed', x.dataset.loc === loc)); locThe(); }
  else if (b.id === 'bam-gio' || b.id === 'khoi-2') { const x = buocMo(); if (b.id === 'khoi-2') S.khoi[x.id] = 1; S.dongHo[x.id] = Date.now(); luu(); $('#dong-ho').style.color = ''; veDongHo(x.id, x.phut[cheCua(x)]); }
  else if (b.id === 'vao-thi') { const cu = (S.lamThi[deDang] || {}).cu; S.lamThi[deDang] = { t0: Date.now(), tl: {}, ...(cu ? { cu } : {}) }; luu(); veThi(deDang); scrollTo(0, 0); }
  else if (b.id === 'nop' || b.id === 'nop2') { if (b.dataset.chac) nop(); else { const t = oTrong(); b.dataset.chac = 1; b.textContent = `${t ? `Còn ${t} ô trống. ` : ''}Bấm lần nữa để nộp`; setTimeout(() => { if (b.isConnected) { delete b.dataset.chac; b.textContent = 'Nộp bài'; } }, 4000); } }
  else if (b.id === 'thi-lai') { if (b.dataset.chac) { S.lamThi[deDang] = { cu: S.lamThi[deDang] }; luu(); veThi(deDang); scrollTo(0, 0); } else { b.dataset.chac = 1; b.textContent = 'Bấm lần nữa để làm lại'; setTimeout(() => { if (b.isConnected) { delete b.dataset.chac; b.textContent = 'Làm lại đề'; } }, 4000); } }
  else if (b.id === 'xem-cu') { S.lamThi[deDang] = S.lamThi[deDang].cu; luu(); veThi(deDang); }
  else if (b.id === 'xoa') { if (b.dataset.chac) { S.xong = {}; S.tl = {}; S.lamThi = {}; S.dongHo = {}; S.sau = {}; S.khoi = {}; S.xongKieu = {}; S.che = null; S.batDau = null; luu(); location.hash = '#lo-trinh'; } else { b.dataset.chac = 1; b.textContent = 'Bấm lần nữa để xóa hết'; } }
  else if (b.id === 'sang-toi') { S.sang = !S.sang; luu(); giaoDien(); }
  else if (b.id === 'linh-vat') { S.linhVat = !S.linhVat; luu(); giaoDien(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset && e.target.dataset.o && !location.hash.startsWith('#thi-')) { e.preventDefault(); $(`[data-kiem="${e.target.dataset.o}"]`).click(); } });
document.addEventListener('input', e => { const x = e.target;
  if (x.dataset.o && deDang && location.hash.startsWith('#thi-')) { const [id, i] = tach(x.dataset.o), l = S.lamThi[deDang]; (l.tl[id] = l.tl[id] || {})[i] = { v: x.value }; luu(); }
  else if (x.dataset.o) { // lưu ngay khi gõ; chưa chấm nên không tính là đã làm
    const [id, i] = tach(x.dataset.o), t = S.tl[id] = S.tl[id] || {}, o = { ...t[i], v: x.value }; delete o.ok; delete o.loi; if (o.v === '') delete o.v;
    if (Object.keys(o).length) t[i] = o; else delete t[i]; if (!Object.keys(t).length) delete S.tl[id]; luu();
    const h = x.closest('.hoi'), l = $('.loi', h); h.classList.remove('d', 's'); if (l) l.remove(); }
  else if (x.id === 'tim') { tim = x.value; locThe(); } else if (x.closest('#mt')) tinh(); });
document.addEventListener('change', e => { const x = e.target;
  if (x.dataset.o) { // rời ô: báo lỗi cách gõ, không lộ đúng sai
    const [id, i] = tach(x.dataset.o), h = x.closest('.hoi'), cu = $('.loi', h), c = loiGo(BAI[id].hoi[i], x.value); if (cu && (c || location.hash.startsWith('#thi-'))) cu.remove();
    if (c) { const e = document.createElement('div'); e.className = 'loi'; e.setAttribute('role', 'status'); e.textContent = c; $('.nhap', h).after(e); } }
  else if (x.id === 'gio-thi' && x.value) { S.thi = x.value; luu(); ve(true); }
  else if (x.id === 'gio-day' && x.value) { S.day = x.value; S.dayTu = true; luu(); ve(true); }
  else if (x.id === 'bat-dau' && x.value) { const d = new Date(), [h, m] = x.value.split(':'); d.setHours(+h, +m, 0, 0); S.batDau = d.toISOString(); luu(); ve(true); }
  else if (x.id === 'giao-dien') { S.mau = x.value; luu(); giaoDien(); } });
addEventListener('hashchange', () => ve());
const veLaiLich = () => { const a = document.activeElement; if (document.visibilityState === 'visible' && $('.lich') && !$('#phong').open && !(a && a.matches('.doi input'))) ve(true); };
document.addEventListener('visibilitychange', veLaiLich); addEventListener('pageshow', e => { if (e.persisted) veLaiLich(); });
setInterval(() => { const e = $('#con-lai'); if (e) { const c = gioThi() - Date.now(); e.textContent = c > 0 ? gp(c / 6e4) : 'đã tới giờ'; } }, 20000);

function moTrang() { giaoDien(); ve(); }
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => JSON.parse(JSON.stringify(S)));
if (hot && hot.ready) hot.ready(d => { nap(d); moTrang(); }); else moTrang();
})();
