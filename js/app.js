/* Điều phối giao diện. Không cần bước dựng: mở index.html là chạy. */
(function () {
'use strict';
const { DE, DANG, NHOM, CHEDO, BUOC, PHU, THE, BAI, THI, GOC } = window.DL, T = window.TINH;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const khung = $('#khung'), TATCA = [...BUOC, PHU];
const REPO = 'https://nguyen-minh-hien-hcmut.github.io/KetCauThep-hcmut-videogame/';
const goc = /github\.io$|^localhost$|^127\.|^$/.test(location.hostname) ? '' : REPO;

/* ---- lưu trạng thái ---- */
const KHOA = 'kct_chot_v1';
const S = { xong: {}, tl: {}, che: null, thi: '2026-12-23T08:00', batDau: null, mau: 'cyber-pixel', sang: false, linhVat: false, dongHo: {}, lamThi: {} };
const nap = d => { try { if (d && typeof d === 'object') Object.assign(S, d); } catch (e) {} };
try { nap(JSON.parse(localStorage.getItem(KHOA))); } catch (e) {}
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
function trangBai(id) {
  const b = BAI[id], t = S.tl[id]; if (!t) return '';
  const du = b.hoi.every((_, i) => t[i] && t[i].ok); if (du) return t.xem ? 'x' : 'd';
  return Object.keys(t).some(k => t[k] && t[k].ok === false) || t.xem ? 's' : '';
}
function nam(dang) {
  let m = NAM.chua;
  for (const [id, b] of Object.entries(BAI)) if (b.dang.includes(dang)) { const k = trangBai(id); m = Math.max(m, k === 'd' ? NAM.dung : k === 'x' ? NAM.xem : S.tl[id] ? NAM.thu : 0); }
  return m;
}
const duBao = () => 10 * PHUBQ * DANG.reduce((s, d) => s + d.pt * nam(d.id), 0);
const dangCua = che => new Set(BUOC.filter(b => b.phut[che]).flatMap(b => b.dang));
const phu = che => { const x = dangCua(che); return DANG.reduce((s, d) => s + (x.has(d.id) ? d.pt : 0), 0); };
const phutCua = che => BUOC.reduce((s, b) => s + (b.phut[che] || 0), 0);

/* ---- lịch theo giờ ---- */
const gioThi = () => { const d = new Date(S.thi); return isNaN(d) ? new Date('2026-12-23T08:00') : d; };
function hanChot() { // học tới 23:00 đêm trước; đã qua đêm thi thì tới 45 phút trước giờ thi
  const t = gioThi(), d = new Date(t); d.setDate(d.getDate() - 1); d.setHours(23, 0, 0, 0);
  return Date.now() < d - 3e5 ? d : new Date(t - 45 * 6e4);
}
function lich(che, tu) {
  let t = new Date(tu); const ra = []; let com = t.getHours() * 60 + t.getMinutes() > 19 * 60 || t.getHours() < 12;
  const ds = BUOC.filter(b => b.phut[che]);
  ds.forEach((b, i) => {
    if (S.xong[b.id]) { ra.push({ b }); return; }
    if (!com && t.getHours() * 60 + t.getMinutes() >= 18 * 60 + 15) { com = true; const e = new Date(+t + 40 * 6e4); ra.push({ nghi: 'Ăn tối, đi lại', t, e }); t = e; }
    const e = new Date(+t + b.phut[che] * 6e4); ra.push({ b, t, e }); t = e;
    const saCom = !com && t.getHours() * 60 + t.getMinutes() >= 18 * 60 + 15;
    if (!saCom && ds.slice(i + 1).some(x => !S.xong[x.id]) && b.phut[che] >= 25) { const n = new Date(+t + 5 * 6e4); ra.push({ nghi: 'Nghỉ', t, e: n }); t = n; }
  });
  return { ra, het: t };
}
const moc = () => new Date(Math.max(Date.now(), S.batDau ? +new Date(S.batDau) : 0));
function goiY() { for (const c of ['du', 'gon', 'cuu']) if (lich(c, moc()).het - hanChot() < 6e4) return c; return 'cuu'; }
const cheDo = () => S.che || goiY();
const buocKe = () => BUOC.find(b => b.phut[cheDo()] && !S.xong[b.id]);

/* ---- trang lộ trình ---- */
const cham = b => `<span class="cham" aria-hidden="true">${b.bai.map(x => `<i class="${trangBai(x)}"></i>`).join('')}</span>`;
function lienKet(b) { return b.thi ? `#thi-${b.thi}` : `#hoc-${b.id}`; }
function veLoTrinh() {
  const che = cheDo(), k = buocKe(), L = lich(che, moc()), con = gioThi() - Date.now(), han = hanChot(), kip = L.het - han < 6e4, sang = Date.now() > gioThi() - 10 * 36e5 && new Date().getHours() < 12;
  const vua = L.ra.filter(x => x.b && x.t && x.e - han < 6e4).pop();
  const nhomPt = n => DANG.filter(d => d.nhom === n).reduce((s, d) => s + d.pt, 0);
  khung.innerHTML = `
  <section class="the"><div class="mo-dau"><div>
    <h2>${k ? 'Dầm, dàn, liên kết: học đúng 11 dạng rồi đi ngủ' : 'Xong lộ trình. Soạn cặp rồi đi ngủ'}</h2>
    ${k ? `<div class="ke nh-${k.nhom}"><span class="mo">Làm ngay bước này, ${k.phut[che]} phút</span><h3>${k.ten}</h3><p>${k.muc}</p><a class="nut chinh" href="${lienKet(k)}">Bắt đầu</a></div>`
      : `<div class="ke nh-nen"><p>Còn sức thì làm thêm Đề HK211DT hoặc mở lại bài còn dấu đỏ.</p><a class="nut chinh" href="#thi">Mở phòng thi</a></div>`}
  </div><div class="conlai">
    <div><span class="mo">Còn tới giờ thi</span><br><b class="so" id="con-lai">${con > 0 ? gp(con / 6e4) : 'đã tới giờ'}</b></div>
    <div class="doi"><label for="gio-thi">Giờ thi</label><input id="gio-thi" type="datetime-local" value="${S.thi}">
    <label for="bat-dau">Bắt đầu học</label><input id="bat-dau" type="time" value="${hh(moc())}"></div>
    <p class="nho-chu mo">Mình đặt sẵn 8:00 sáng 23/12. Sửa lại theo giờ thi thật của bạn.</p>
  </div></div>
  <div class="thanh" role="img" aria-label="Tỉ trọng điểm từng dạng trong 5 đề cũ">${DANG.map(d => `<a class="nh-${d.nhom}" style="flex:${d.tong}" href="#hoc-${BUOC.find(b => b.dang.includes(d.id)).id}" title="${d.ten}: ${so(d.pt * 100, 0)}%"><i style="height:${Math.round((nam(d.id) - .3) / .55 * 100)}%"></i><span class="${d.pt < .09 ? 'it' : ''}">${d.pt > .045 ? Math.round(d.pt * 100) + '%' : ''}</span></a>`).join('')}</div>
  <div class="chuthich">${['dan', 'dam', 'lk'].map(n => `<span class="nh-${n}"><b>${NHOM[n]}</b> ${Math.round(nhomPt(n) * 100)}% điểm</span>`).join('')}<span class="mo">Tính trên 44 điểm dầm, dàn, liên kết của 5 đề. Phần tô đậm là mức bạn đã luyện.</span></div>
  </section>

  <section class="the"><h2>Lịch học</h2>
  <div class="chedo">${Object.entries(CHEDO).map(([c, x]) => `<button type="button" data-che="${c}" aria-pressed="${c === che}"><b>${x.ten}, ${gp(phutCua(c))}</b><span>${x.mo}</span><span>Phủ ${Math.round(phu(c) * 100)}% điểm đề cũ${c === goiY() ? '. Gợi ý cho giờ này' : ''}</span></button>`).join('')}</div>
  <p class="${kip ? 'mo' : 'sai'}">${k ? (kip ? `Theo nhịp này bạn xong lúc <b>${hh(L.het)}</b>, đã tính nghỉ${L.ra.some(x => x.nghi && x.nghi[0] === 'Ă') ? ' và ăn tối' : ''}. Hạn nên dừng: ${hh(han)}.` : con <= 0 ? 'Đã qua giờ thi. Sửa lại giờ thi ở trên nếu bạn thi buổi khác.' : `<b>Trọn chế độ này sẽ xong lúc ${hh(L.het)}, quá hạn ${hh(han)}.</b> ${vua ? `Học lần lượt tới hết bước “${vua.b.ten}” rồi dừng${sang ? ' để kịp đi thi' : ', ngủ quan trọng hơn'}.` : `Không còn thời gian cho bài mới. Chỉ đọc <a href="#tra-cuu-LOI">sổ lỗi 60 giây</a> rồi ${sang ? 'lên đường' : 'đi ngủ'}.`}`) : ''}</p>
  <ol class="lich">${L.ra.map(x => x.nghi ? `<li class="nghi"><span class="gio">${hh(x.t)}–${hh(x.e)}</span><i></i><span>${x.nghi}</span></li>`
    : `<li class="nh-${x.b.nhom} ${S.xong[x.b.id] ? 'xong' : ''} ${x.b === k ? 'ngay' : ''}"><span class="gio">${x.t ? `${hh(x.t)}–${hh(x.e)}` : 'Đã xong'}</span><input type="checkbox" data-xong="${x.b.id}" aria-label="Đánh dấu xong: ${x.b.ten}" ${S.xong[x.b.id] ? 'checked' : ''}><div><a class="ten" href="${lienKet(x.b)}">${x.b.ten}</a>${cham(x.b)}<div class="nho-chu mo">Đạt khi: ${x.b.dat}</div></div><span class="mo">${x.b.phut[che]}′</span></li>`).join('')}</ol>
  <div class="ke nh-phu" style="margin-top:14px"><h3>${PHU.ten}</h3><p>${PHU.muc}</p><a class="nut nho" href="#hoc-bc">Mở phần dự phòng</a></div>
  </section>

  <section class="the"><h2>Vì sao học theo thứ tự này</h2>
  <div class="hai" style="margin-top:16px"><div class="cuon"><table class="so-lieu"><thead><tr><th>Dạng bài</th><th>Điểm trên 44</th><th>Số đề có</th><th class="o"></th></tr></thead><tbody>
  ${[...DANG].sort((a, b) => b.tong - a.tong).map(d => `<tr class="nh-${d.nhom}"><td>${d.ten}</td><td>${so(d.tong)}</td><td>${d.d.filter(x => x).length}/5</td><td class="o"><div style="width:${d.tong / 9.25 * 100}%"></div></td></tr>`).join('')}</tbody></table></div>
  <div class="dudoan">
    <div><span class="mo">Dự báo phủ dạng của đề ngày mai</span><br><span class="lon">khoảng ${Math.round(PHUBQ * 100)}%</span></div>
    <p>Cách tính: lần lượt giấu một đề, xem bốn đề kia đã chứa bao nhiêu điểm của nó. Kết quả từ ${Math.round(Math.min(...THUNGUOC) * 100)}% đến ${Math.round(Math.max(...THUNGUOC) * 100)}%.</p>
    <div><span class="mo">Điểm ước tính nếu thi ngay bây giờ</span><br><span class="lon">${so(duBao(), 1)} / 10</span></div>
    <p>Mô hình thô, sai số cỡ 1 điểm: dạng chưa luyện tính 30%, xem lời giải rồi làm lại tính 65%, tự làm đúng tính 85%. Làm đúng hết thì ra khoảng ${so(8.5 * PHUBQ, 1)}.</p>
    <h3>Điều có thể làm dự báo sai</h3>
    <ul class="gach"><li>Đề có câu cột: 2 trong 5 đề cũ có, mất 2 đến 4 điểm. Phần dự phòng 12 phút lo chuyện này.</li><li>Đề hỏi sườn, đổi tiết diện hoặc lý thuyết: chưa thấy trong 5 đề, công thức có sẵn ở Tra cứu và tập in.</li><li>Năm đề là mẫu nhỏ. Tỉ lệ trên là suy luận, không phải thông tin về đề thật.</li></ul>
  </div></div></section>`;
}

/* ---- thẻ công thức ---- */
const veThe = (id, mo) => { const x = THE[id]; return `<details class="ct nh-${x.nhom}" ${mo ? 'open' : ''} data-the="${id}"><summary><span>${x.ten}</span><span class="mo">tập in tr. ${x.tr}</span></summary><div class="than">${hinh(x.hinh)}<div>${M(x.html)}</div>${x.sai ? `<p class="sai"><b>Dễ sai:</b> ${x.sai}</p>` : ''}${x.nguon ? `<p class="nho-chu mo">Nguồn: ${x.nguon}</p>` : ''}</div></details>`; };

/* ---- bài tập ---- */
function doc(v) { v = String(v).trim().replace(/\s/g, '').replace(',', '.'); const m = v.match(/^(-?[\d.]+)\/([\d.]+)$/); return m ? m[1] / m[2] : v === '' ? NaN : Number(v); }
function cham1(q, v) {
  if (q.chon) return { ok: v === q.a, loi: v === q.a ? 'Đúng.' : (q.sai && q.sai[v]) || 'Chưa đúng, xem lại các số ở trên.' };
  const a = Math.abs(q.a), x = Math.abs(v), tol = q.tol ?? 0.02, gan = (y, t = 0.012) => Math.abs(x - y) <= Math.abs(y) * t;
  if (Math.abs(x - a) <= a * tol + 1e-9) return { ok: true, loi: 'Đúng.' };
  for (const [y, l] of q.chap || []) if (gan(y)) return { ok: true, loi: 'Chấp nhận. ' + l };
  for (const [y, l] of q.bay || []) if (gan(y)) return { ok: false, loi: l };
  for (const n of [1, 2, 3, 4]) for (const s of [n, -n]) if (gan(a * 10 ** s, tol || .001)) return { ok: false, loi: `Lệch đúng ${10 ** n} lần: sai đơn vị. Đổi hết sang kN và cm.` };
  if (gan(a * 2) || gan(a / 2)) return { ok: false, loi: 'Lệch đúng 2 lần: kiểm tra số thanh, số đường hàn hoặc số bu lông.' };
  return { ok: false, loi: `Chưa đúng, đang ${x > a ? 'lớn' : 'nhỏ'} hơn đáp số.` };
}
function veHoi(id, q, i, kieu) { // kieu: 'hoc' | 'thi' | 'cham'
  const kho = kieu === 'hoc' ? (S.tl[id] || {}) : ((S.lamThi[deDang] || {}).tl || {})[id] || {}, t = kho[i] || {};
  const lop = kieu === 'thi' || t.ok === undefined ? '' : t.ok ? 'd' : 's', oid = `o-${id}-${i}`;
  const loi = kieu !== 'thi' && t.loi ? `<div class="loi" role="status">${M(t.loi)}</div>` : '';
  if (q.chon) return `<div class="hoi c ${lop}"><span>${M(q.n)}</span><div class="chon">${q.chon.map((c, j) => `<button type="button" data-chon="${id}|${i}|${j}" ${kieu === 'cham' ? 'disabled' : ''} aria-pressed="${t.v === j}" class="${t.v === j ? (kieu === 'thi' ? 'g' : lop) : ''}">${c}</button>`).join('')}</div>${loi}</div>`;
  return `<div class="hoi ${lop}"><div><label for="${oid}">${M(q.n)}</label>${kieu === 'hoc' && q.goi && t.ok !== true ? `<button type="button" class="goi" style="margin-left:12px" data-goi="${id}|${i}" aria-expanded="${!!t.goi}">${t.goi ? 'Ẩn gợi ý' : 'Gợi ý'}</button>` : ''}</div><div class="nhap"><input id="${oid}" inputmode="decimal" autocomplete="off" data-o="${id}|${i}" value="${t.v === undefined ? '' : String(t.v).replace(/"/g, '')}" ${kieu === 'cham' ? 'disabled' : ''}><span class="dv">${q.u}</span>${kieu === 'hoc' ? `<button type="button" class="nut nho" data-kiem="${id}|${i}">Kiểm</button>` : ''}</div>
   ${loi}${kieu === 'hoc' && q.goi && t.goi && t.ok !== true ? `<div class="goi-y">${M(q.goi)}</div>` : ''}</div>`;
}
function veBai(id, kieu = 'hoc') {
  const b = BAI[id], t = S.tl[id] || {};
  return `<article class="bai" id="bai-${id}"><header><h3>${b.ten}</h3><span class="mo nho-chu">${b.nguon}${b.diem ? `, ${so(b.diem, 1).replace(',0', '')} điểm` : ''}, ${b.phut} phút</span></header>
  <p>${M(b.de)}</p>${hinh(b.hinh)}${b.hoi.map((q, i) => veHoi(id, q, i, kieu)).join('')}
  ${kieu === 'thi' ? '' : t.xem || kieu === 'cham' ? `<div class="giai">${M(b.giai)}</div>` : ''}
  ${kieu === 'hoc' ? `<div class="dong"><button type="button" class="nut nho" data-xem="${id}">${t.xem ? 'Ẩn lời giải' : 'Xem lời giải'}</button>${S.tl[id] ? `<button type="button" class="nut nho" data-lai="${id}">Làm lại từ đầu</button>` : ''}</div>` : ''}</article>`;
}
const veLaiBai = id => { const e = $(`#bai-${id}`); if (e) e.outerHTML = veBai(id); };

/* ---- trang bước học ---- */
let dh = null;
function veHoc(id) {
  const ds = BUOC.filter(b => !b.thi), b = TATCA.find(x => x.id === id) || ds[0], che = cheDo(), p = b.phut[che] || b.phut.du;
  const i = BUOC.indexOf(b), ke = BUOC.slice(i + 1).find(x => x.phut[che]);
  khung.innerHTML = `<nav class="dieuhuong" aria-label="Các bước">${[...BUOC, PHU].map(x => `<a href="${lienKet(x)}" class="nh-${x.nhom} ${x === b ? 'dang' : ''} ${S.xong[x.id] ? 'xong' : ''}">${x.ten.split(':')[0]}</a>`).join('')}</nav>
  <section class="dau-buoc nh-${b.nhom}"><h2><small>${NHOM[b.nhom] || 'Dự phòng'}${b.dang.length ? `, khoảng ${Math.round(b.dang.reduce((s, x) => s + DANG.find(d => d.id === x).pt, 0) * 100)}% điểm đề cũ` : ''}</small>${b.ten}</h2><p>${b.muc}</p>
  <div class="dong"><span class="dongho" id="dong-ho">${p}:00</span><button type="button" class="nut nho" id="bam-gio">Bấm giờ ${p} phút</button><span class="mo nho-chu">Đạt khi: ${b.dat}</span></div></section>
  <div class="lam"><aside class="cot ctr"><div class="the"><h3 style="margin-bottom:10px">Cách làm</h3><ol class="cach">${b.cach.map(x => `<li>${M(x)}</li>`).join('')}</ol></div>${b.the.map((x, j) => veThe(x, j === 0)).join('')}</aside>
  <div class="cot">${b.bai.length ? b.bai.map(x => veBai(x)).join('') : canChua()}
  <div class="dong"><button type="button" class="nut chinh" data-hoanthanh="${b.id}">${S.xong[b.id] ? 'Đã xong, sang bước kế' : 'Xong bước này'}</button>${ke ? `<span class="mo">Kế tiếp: ${ke.ten}</span>` : ''}</div></div></div>`;
  veDongHo(b.id, p);
  const d = $('.dieuhuong .dang'); if (d) d.parentNode.scrollLeft = d.offsetLeft - 60;
}
function canChua() {
  const ds = TATCA.flatMap(b => b.bai.map(x => [b, x])).filter(([, x]) => ['s', 'x'].includes(trangBai(x)));
  return `<div class="the"><h3>Bài cần làm lại</h3>${ds.length ? `<ul class="ds">${ds.map(([b, x]) => `<li><a href="#hoc-${b.id}" data-toi="${x}">${BAI[x].ten}</a></li>`).join('')}</ul>` : '<p class="mo" style="margin-top:8px">Chưa có bài nào sai hoặc phải xem lời giải.</p>'}</div>`;
}
function veDongHo(id, p) {
  clearInterval(dh); const chay = () => { const e = $('#dong-ho'), n = $('#bam-gio'); if (!e) return clearInterval(dh); const t0 = S.dongHo[id]; if (!t0) return;
    const c = Math.round(p * 60 - (Date.now() - t0) / 1000), a = Math.abs(c); e.textContent = `${c < 0 ? '+' : ''}${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}`; e.style.color = c < 0 ? 'var(--eng-danger-ink)' : ''; if (n) n.textContent = c < 0 ? 'Quá giờ, nên sang bước kế' : 'Đặt lại'; };
  chay(); dh = setInterval(chay, 1000);
}

/* ---- phòng thi ---- */
let deDang = null;
const diemBai = (id, tl) => { const b = BAI[id]; return b.diem * b.hoi.filter((q, i) => tl[i] && tl[i].ok).length / b.hoi.length; };
function veThi(d) {
  deDang = d && THI[d] ? d : null;
  if (!deDang) { khung.innerHTML = `<section><h2>Phòng thi</h2><p class="mo" style="margin-top:8px">Chỉ mở tập giấy. Nộp bài rồi mới hiện đúng sai và lời giải.</p></section><div class="tl">${Object.entries(THI).map(([k, x]) => { const l = S.lamThi[k]; const t = x.bai.reduce((s, b) => s + BAI[b].diem, 0); return `<div class="the"><h3>${x.ten}</h3><p>${x.ghi}</p><p class="mo">${x.phut} phút, ${t} điểm${l && l.nop ? `. Lần trước: <b>${so(x.bai.reduce((s, b) => s + diemBai(b, l.tl[b] || {}), 0), 1)}</b>` : ''}</p><a class="nut ${k === 'de2' ? 'chinh' : ''}" href="#thi-${k}">${l && !l.nop ? 'Làm tiếp' : l ? 'Xem lại' : 'Vào làm'}</a></div>`; }).join('')}</div>`; return; }
  const x = THI[deDang], l = S.lamThi[deDang], tong = x.bai.reduce((s, b) => s + BAI[b].diem, 0);
  if (!l) { khung.innerHTML = `<section class="the"><h2>${x.ten}</h2><p style="margin:10px 0">${x.ghi} Thời gian ${x.phut} phút. Chuẩn bị tập in, máy tính, giấy nháp.</p><div class="dong"><button type="button" class="nut chinh" id="vao-thi">Bắt đầu tính giờ</button><a class="nut" href="#thi">Quay lại</a></div></section>`; return; }
  const d2 = l.nop ? x.bai.reduce((s, b) => s + diemBai(b, l.tl[b] || {}), 0) : 0;
  khung.innerHTML = `<div class="dinh"><b>${x.ten}</b>${l.nop ? `<span>Kết quả <b class="dongho">${so(d2, 1)} / ${tong}</b></span><button type="button" class="nut nho" id="thi-lai">Làm lại đề</button>` : `<span class="dongho" id="gio-lam"></span><button type="button" class="nut chinh nho" id="nop">Nộp bài</button>`}</div>
  ${l.nop ? `<section class="the"><p>${d2 / tong >= .7 ? 'Đạt mục tiêu. Đọc lời giải các ô đỏ rồi sang bước chốt.' : 'Chưa tới 70%. Mở lại đúng bước của các ô đỏ, đừng làm thêm đề mới.'} Điểm máy chấm theo đáp số; bài thật còn chấm công thức và trình bày.</p><table class="so-lieu" style="margin-top:10px"><thead><tr><th>Ý</th><th>Điểm</th><th>Học lại ở</th></tr></thead><tbody>${x.bai.map(b => { const s = BUOC.find(z => z.dang.includes(BAI[b].dang[0])); return `<tr><td>${BAI[b].ten}</td><td>${so(diemBai(b, l.tl[b] || {}), 1)} / ${BAI[b].diem}</td><td><a href="${lienKet(s)}">${s.ten.split(':')[0]}</a></td></tr>`; }).join('')}</tbody></table></section>` : ''}
  ${x.bai.map(b => veBai(b, l.nop ? 'cham' : 'thi')).join('')}${l.nop ? '' : '<div class="dong"><button type="button" class="nut chinh" id="nop2">Nộp bài</button></div>'}`;
  if (!l.nop) { clearInterval(dh); const chay = () => { const e = $('#gio-lam'); if (!e) return clearInterval(dh); const c = Math.round(x.phut * 60 - (Date.now() - l.t0) / 1000); if (c <= 0) return nop(); e.textContent = `${Math.floor(c / 60)}:${String(c % 60).padStart(2, '0')}`; e.style.color = c < 300 ? 'var(--eng-danger-ink)' : ''; }; dh = setInterval(chay, 1000); chay(); }
}
function nop() {
  clearInterval(dh); const l = S.lamThi[deDang]; if (!l || l.nop) return; l.nop = Date.now();
  THI[deDang].bai.forEach(b => { const tl = l.tl[b] = l.tl[b] || {}; BAI[b].hoi.forEach((q, i) => { const v = tl[i] ? tl[i].v : undefined, n = q.chon ? v : doc(v); tl[i] = v === undefined || v === '' ? { ok: false, loi: 'Bỏ trống.' } : { v, ...(Number.isFinite(n) ? cham1(q, n) : { ok: false, loi: 'Không đọc được số.' }) }; }); S.tl[b] = JSON.parse(JSON.stringify(tl)); });
  if (deDang === 'de2') S.xong.b9 = true; luu(); veThi(deDang); scrollTo(0, 0);
}

/* ---- tra cứu và máy tính ---- */
const TK = (id, n, v) => `<label for="${id}">${n}<input id="${id}" name="${id}" inputmode="decimal" value="${v}"></label>`;
const CK = (id, n, ds, v) => `<label for="${id}">${n}<select id="${id}" name="${id}">${ds.map(x => { const [a, b] = Array.isArray(x) ? x : [x, x]; return `<option value="${a}" ${a === v ? 'selected' : ''}>${b}</option>`; }).join('')}</select></label>`;
const MAY = {
  phi: ['Hệ số φ', () => TK('lam', 'λ lớn nhất', '96') + TK('f', 'f (kN/cm²)', '20,95') + TK('A', 'A (cm²)', '16,18') + TK('gc', 'γc', '0,9'), v => { const p = T.phi(v.lam, v.f); return [['λ̄', p.b, 3], ['φ', p.p, 3], ['[N]', p.p * v.A * v.gc * v.f, 1, 'kN']]; }],
  td: ['Tiết diện', () => CK('loai', 'Loại', [['I', 'Chữ I'], ['I2', 'Hai bụng'], ['H', 'Hộp'], ['O', 'Ống']], 'I') + TK('h', 'h hoặc D (cm)', '57') + TK('b', 'b (cm)', '25') + TK('tw', 'tw hoặc t (cm)', '0,6') + TK('tf', 'tf (cm)', '1'),
    v => { const s = v.loai === 'I' ? T.chuI(v.h, v.b, v.tw, v.tf) : v.loai === 'I2' ? T.chuI(v.h, v.b, v.tw, v.tf, 2) : v.loai === 'H' ? T.hop(v.h, v.b, v.tw) : T.ong(v.h, v.tw); const r = [['A', s.A], ['Ix', s.Ix], ['Wx', s.Wx], ['Sx', s.Sx], ['ix', s.ix]]; if (s.Sf) r.push(['Sf', s.Sf]); if (v.loai !== 'I2') r.push(['Iy', s.Iy], ['Wy', s.Wy], ['Sy', s.Sy], ['iy', s.iy]); return r; }],
  l: ['Hai thép góc', () => TK('A1', 'A₁ (cm²)', '24,33') + TK('I1', 'I₁ (cm⁴)', '359,8') + TK('z', 'z₀ (cm)', '3,45') + TK('bm', 'Bản mã (cm)', '1,2'), v => { const s = T.haiL(v.A1, v.I1, v.z, v.bm); return [['A', s.A], ['ix', s.ix], ['iy', s.iy]]; }],
  g: ['Giằng dầm', () => CK('vt', 'Tải đặt ở', [['tren', 'Cánh trên'], ['duoi', 'Cánh dưới'], ['giua', 'Uốn thuần túy']], 'tren') + TK('b', 'bf (cm)', '25') + TK('tf', 'tf (cm)', '1') + TK('h', 'h (cm)', '57') + TK('f', 'f (kN/cm²)', '20,95'), v => { const k = T.l0bf(v.b, v.tf, v.h - v.tf, v.f, 21000, v.vt); return [['[l₀/bf]', k], ['l₀ tối đa', k * v.b / 100, 2, 'm']]; }],
  bl: ['Bu lông', () => CK('d', 'd (mm)', [16, 18, 20, 22, 24, 27, 30, 36], 20) + CK('cap', 'Cấp bền', Object.keys(T.BL.fvb), '8.8') + CK('th', 'Thép bản', Object.keys(T.BL.fcb), 'CCT34') + CK('nv', 'Số mặt cắt', [1, 2], 1) + TK('t', 'Σt nhỏ nhất (cm)', '1') + TK('gb', 'γb', '0,9'), v => { const b = T.buLong(v.d, v.cap, v.th, +v.nv, v.t, v.gb); return [['Cắt', b.vb, 1, 'kN'], ['Ép mặt', b.cb, 1, 'kN'], ['Kéo', b.tb, 1, 'kN']]; }],
  mb: ['Mặt bích', () => TK('M', 'M (kN·m)', '30') + `<label for="hg">Các hàng h:n, từ trên xuống<input id="hg" name="hg" value="43:2; 21,5:2"></label>`, v => { const h = v.hg.split(';').map(x => x.split(':').map(doc)).filter(x => x.length === 2 && x.every(y => y > 0)); if (!h.length) return []; const m = T.matBich(v.M * 100, h); return [['Σh²', m.S], ...m.N.map((n, i) => [`Hàng ${i + 1}`, n, 1, 'kN'])]; }]
};
let may = 'phi', loc = '', tim = '';
function veTra(id) {
  khung.innerHTML = `<section class="the may"><h2>Máy tính kiểm tra</h2><div class="loc">${Object.entries(MAY).map(([k, x]) => `<button type="button" data-may="${k}" aria-pressed="${k === may}">${x[0]}</button>`).join('')}</div><form id="mt" onsubmit="return false">${MAY[may][1]()}</form><div class="ra" id="ra" aria-live="polite"></div><p class="nho-chu mo">Dùng để dò lại số bấm tay lúc học. Phòng thi không có công cụ này, nên hãy tự bấm trước.</p></section>
  <section class="cot"><h2>Công thức</h2><div class="tim"><input id="tim" type="search" placeholder="Tìm: giằng, mặt bích, võng…" aria-label="Tìm công thức" value="${tim.replace(/"/g, '')}"><div class="loc">${[['', 'Tất cả'], ['dam', 'Dầm'], ['dan', 'Dàn'], ['lk', 'Liên kết'], ['nen', 'Nền']].map(([k, n]) => `<button type="button" data-loc="${k}" aria-pressed="${k === loc}">${n}</button>`).join('')}</div></div><div class="luoi" id="luoi"></div></section>`;
  tinh(); locThe(id);
}
const khongDau = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();
function locThe(mo) { const k = khongDau(tim); const ds = Object.entries(THE).filter(([, x]) => (!loc || x.nhom === loc) && (!k || khongDau(x.ten + ' ' + x.html.replace(/\$[^$]*\$/g, ' ') + ' ' + x.sai).includes(k))); $('#luoi').innerHTML = ds.map(([id]) => veThe(id, id === mo || (k && ds.length < 4))).join('') || '<p class="mo">Không thấy công thức nào. Thử từ ngắn hơn, ví dụ “bu lông”.</p>'; }
function tinh() { const v = {}; $$('#mt input,#mt select').forEach(e => { v[e.name] = e.name === 'hg' || ['loai', 'vt', 'cap', 'th'].includes(e.name) ? e.value : doc(e.value); }); let r = []; try { r = MAY[may][2](v); } catch (e) {} const ok = r.length && r.every(x => Number.isFinite(x[1])); $('#ra').innerHTML = ok ? r.map(([n, x, k, u]) => `<span>${n} = <b>${so(x, k ?? 2)}</b>${u ? ' ' + u : ''}</span>`).join('') : '<span class="mo">Nhập đủ số để tính.</span>'; }

/* ---- tài liệu ---- */
const IN = [['Tai-lieu-phong-thi-KCT.pdf', 'Tài liệu mang vào phòng thi', '28 trang. Công thức, hình, ví dụ, bảng tra. Số trang trên web trỏ vào tập này.'], ['De-thi-va-bai-tap-KCT.pdf', 'Đề thi và bài tập', '14 trang. 5 đề, 11 bài, lời giải gọn. Dùng khi muốn làm trên giấy.']];
function veTaiLieu() {
  khung.innerHTML = `<section><h2>In &amp; tài liệu</h2><p class="mo" style="margin-top:8px">In hai mặt, lật cạnh dài, tỉ lệ 100%, ưu tiên in màu. Kẹp gáy trái để nhãn mép giấy lộ ra.</p></section>
  <div class="tl">${IN.map(([f, t, m]) => `<div class="the"><h3>${t}</h3><p>${m}</p><a class="nut chinh" href="${goc}in/${f}" target="_blank" rel="noopener">Mở PDF để in</a></div>`).join('')}</div>
  <section class="the"><h2>Tài liệu gốc</h2><div class="tl" style="margin-top:14px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">${GOC.map(([n, ds]) => `<div><h3>${n}</h3><ul class="ds">${ds.map(([f, t]) => `<li><a href="${goc}docs/${encodeURIComponent(f)}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul></div>`).join('')}</div></section>
  <section class="the"><h2>Nên biết trước khi tin số liệu</h2><ul class="gach" style="margin-top:12px"><li>Dùng TCVN 5575:2012 theo yêu cầu của thầy. File ôn tập có chỗ dùng bản 2024 (φ = 0,697 cho ống D-108×5); web này dùng 0,617.</li><li>Chỉ VD01 có đáp án gốc và đề 251230 có lời giải trong file ôn tập. Các đề còn lại là lời giải tự tính, đã cho máy giải lại độc lập, chưa có đáp án chính thức của khoa.</li><li>Đề CEAC không cho que hàn và cấp bu lông: N42 và 4.6 là giả thiết.</li><li>Mặt bích theo cách của slide (tổng lấy theo hàng). Nếu thầy dùng cách khác, theo thầy.</li></ul>
  <div class="dong" style="margin-top:16px"><button type="button" class="nut nho" id="xoa">Xóa tiến độ, học lại từ đầu</button></div></section>`;
}

/* ---- điều hướng ---- */
const MUC = [['lo-trinh', 'Lộ trình'], ['hoc', 'Học'], ['thi', 'Thi thử'], ['tra-cuu', 'Tra cứu'], ['tai-lieu', 'In & tài liệu']];
function ve(giu) {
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
function kiem(id, i, v) { const q = BAI[id].hoi[i], t = S.tl[id] = S.tl[id] || {}, n = q.chon ? v : doc(v); if (!q.chon && !Number.isFinite(n)) { t[i] = { ...t[i], v, ok: undefined, loi: 'Nhập một số, dùng dấu phẩy hoặc chấm đều được.' }; } else t[i] = { ...t[i], v, ...cham1(q, n) }; luu(); veLaiBai(id); return t[i].ok; }
document.addEventListener('click', e => {
  const b = e.target.closest('button,a,input[type=checkbox]'); if (!b) return; const d = b.dataset;
  if (d.phong) { const p = $('#phong'); $('img', p).src = anh(d.phong); p.showModal(); }
  else if (b.closest('#phong')) $('#phong').close();
  else if (d.che) { S.che = d.che; luu(); ve(true); }
  else if (d.xong) { S.xong[d.xong] = b.checked; luu(); ve(true); }
  else if (d.kiem) { const [id, i] = tach(d.kiem); const o = `#o-${id}-${i}`; const ok = kiem(id, i, $(o).value); if (ok) { const n = $(`#o-${id}-${i + 1}`); if (n) n.focus({ preventScroll: true }); } else $(o).focus({ preventScroll: true }); }
  else if (d.chon) { const [id, i, j] = tach(d.chon); if (deDang && location.hash.startsWith('#thi-')) { const l = S.lamThi[deDang]; (l.tl[id] = l.tl[id] || {})[i] = { v: j }; luu(); $$('button', b.parentNode).forEach(x => { x.classList.toggle('g', x === b); x.setAttribute('aria-pressed', x === b); }); } else kiem(id, i, j); }
  else if (d.goi) { const [id, i] = tach(d.goi); const t = S.tl[id] = S.tl[id] || {}; const o = $(`#o-${id}-${i}`); t[i] = { ...t[i], v: o ? o.value : undefined, goi: !(t[i] || {}).goi }; if (t[i].v === '') delete t[i].v; luu(); veLaiBai(id); }
  else if (d.xem) { const t = S.tl[d.xem] = S.tl[d.xem] || {}; t.xem = !t.xem; if (!t.xem && !BAI[d.xem].hoi.some((_, i) => t[i])) t.xem = false; luu(); veLaiBai(d.xem); }
  else if (d.lai) { delete S.tl[d.lai]; luu(); veLaiBai(d.lai); }
  else if (d.hoanthanh) { S.xong[d.hoanthanh] = true; luu(); const k = buocKe(); location.hash = k && d.hoanthanh !== 'bc' ? lienKet(k) : '#lo-trinh'; }
  else if (d.toi) setTimeout(() => $(`#bai-${d.toi}`)?.scrollIntoView(), 50);
  else if (d.may) { may = d.may; veTra(); }
  else if (d.loc !== undefined) { loc = d.loc; $$('[data-loc]').forEach(x => x.setAttribute('aria-pressed', x.dataset.loc === loc)); locThe(); }
  else if (b.id === 'bam-gio') { const id = location.hash.split('-')[1] || (buocKe() || {}).id; const x = TATCA.find(z => z.id === id) || BUOC[1]; S.dongHo[x.id] = Date.now(); luu(); $('#dong-ho').style.color = ''; veDongHo(x.id, x.phut[cheDo()] || x.phut.du); }
  else if (b.id === 'vao-thi') { S.lamThi[deDang] = { t0: Date.now(), tl: {} }; luu(); veThi(deDang); scrollTo(0, 0); }
  else if (b.id === 'nop' || b.id === 'nop2') { if (b.dataset.chac) nop(); else { b.dataset.chac = 1; b.textContent = 'Bấm lần nữa để nộp'; setTimeout(() => { if (b.isConnected) { delete b.dataset.chac; b.textContent = 'Nộp bài'; } }, 4000); } }
  else if (b.id === 'thi-lai') { delete S.lamThi[deDang]; luu(); veThi(deDang); }
  else if (b.id === 'xoa') { if (b.dataset.chac) { S.xong = {}; S.tl = {}; S.lamThi = {}; S.dongHo = {}; S.che = null; luu(); location.hash = '#lo-trinh'; } else { b.dataset.chac = 1; b.textContent = 'Bấm lần nữa để xóa hết'; } }
  else if (b.id === 'sang-toi') { S.sang = !S.sang; luu(); giaoDien(); }
  else if (b.id === 'linh-vat') { S.linhVat = !S.linhVat; luu(); giaoDien(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset && e.target.dataset.o && !location.hash.startsWith('#thi-')) { e.preventDefault(); $(`[data-kiem="${e.target.dataset.o}"]`).click(); } });
document.addEventListener('input', e => { const x = e.target;
  if (x.dataset.o && deDang && location.hash.startsWith('#thi-')) { const [id, i] = tach(x.dataset.o), l = S.lamThi[deDang]; (l.tl[id] = l.tl[id] || {})[i] = { v: x.value }; luu(); }
  else if (x.id === 'tim') { tim = x.value; locThe(); } else if (x.closest('#mt')) tinh(); });
document.addEventListener('change', e => { const x = e.target;
  if (x.id === 'gio-thi' && x.value) { S.thi = x.value; luu(); ve(true); }
  else if (x.id === 'bat-dau' && x.value) { const d = new Date(), [h, m] = x.value.split(':'); d.setHours(+h, +m, 0, 0); S.batDau = d.toISOString(); luu(); ve(true); }
  else if (x.id === 'giao-dien') { S.mau = x.value; luu(); giaoDien(); } });
addEventListener('hashchange', () => ve());
setInterval(() => { const e = $('#con-lai'); if (e) { const c = gioThi() - Date.now(); e.textContent = c > 0 ? gp(c / 6e4) : 'đã tới giờ'; } }, 20000);

function moTrang() { giaoDien(); ve(); }
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => JSON.parse(JSON.stringify(S)));
if (hot && hot.ready) hot.ready(d => { nap(d); moTrang(); }); else moTrang();
})();
