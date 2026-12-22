/* Bộ tính toán dùng chung cho tab Tra cứu và cho kiểm thử (node tests/kiem-tra.js). Đơn vị: kN, cm. */
(function (g) {
  const T = {
    // Hệ số uốn dọc φ (TCVN 5575:2012, 3 nhánh)
    phi(lam, f, E = 21000) {
      const r = f / E, b = lam * Math.sqrt(r);
      let p;
      if (b <= 0) p = 1;
      else if (b <= 2.5) p = 1 - (0.073 - 5.53 * r) * b * Math.sqrt(b);
      else if (b <= 4.5) p = 1.47 - 13 * r - (0.371 - 27.3 * r) * b + (0.0275 - 5.53 * r) * b * b;
      else p = 332 / (b * b * (51 - b));
      return { b, p };
    },
    // Chữ I đối xứng; soBung = 2 cho dầm hai bụng (chỉ dùng A, Ix, Wx, Sf, Sx)
    chuI(h, bf, tw, tf, soBung = 1) {
      const hw = h - 2 * tf, hfk = h - tf, t = tw * soBung;
      const A = 2 * bf * tf + hw * t;
      const Ix = t * hw ** 3 / 12 + 2 * (bf * tf ** 3 / 12 + bf * tf * (hfk / 2) ** 2);
      const Iy = 2 * tf * bf ** 3 / 12 + hw * tw ** 3 / 12;
      const Sf = bf * tf * hfk / 2;
      return { hw, hfk, A, Ix, Iy, ix: Math.sqrt(Ix / A), iy: Math.sqrt(Iy / A), Wx: 2 * Ix / h, Wy: 2 * Iy / bf,
        Sf, Sx: Sf + t * hw * hw / 8, Sy: tf * bf * bf / 4 + hw * tw * tw / 8 };
    },
    hop(h, b, t) {
      const h0 = h - 2 * t, b0 = b - 2 * t, A = b * h - b0 * h0;
      const Ix = (b * h ** 3 - b0 * h0 ** 3) / 12, Iy = (h * b ** 3 - h0 * b0 ** 3) / 12;
      return { h0, b0, A, Ix, Iy, ix: Math.sqrt(Ix / A), iy: Math.sqrt(Iy / A), Wx: 2 * Ix / h, Wy: 2 * Iy / b,
        Sx: (b * h * h - b0 * h0 * h0) / 8, Sy: (h * b * b - h0 * b0 * b0) / 8 };
    },
    ong(D, t) {
      const d = D - 2 * t, A = Math.PI * (D * D - d * d) / 4, I = Math.PI * (D ** 4 - d ** 4) / 64;
      return { d, A, Ix: I, Iy: I, ix: Math.sqrt(I / A), iy: Math.sqrt(I / A), Wx: 2 * I / D, Wy: 2 * I / D,
        Sx: (D ** 3 - d ** 3) / 12, Sy: (D ** 3 - d ** 3) / 12 };
    },
    // 2 thép góc đều cạnh ghép chữ T
    haiL(A1, I1, z0, tbm) {
      const ix = Math.sqrt(I1 / A1);
      return { A: 2 * A1, ix, iy: Math.sqrt(I1 / A1 + (z0 + tbm / 2) ** 2) };
    },
    // Bảng 13: giới hạn l0/bf. viTri: tải ở cánh 'tren', cánh 'duoi', hoặc 'giua' = đoạn dầm giữa các điểm giằng hoặc uốn thuần túy
    l0bf(bf, tf, hfk, f, E = 21000, viTri = 'tren') {
      const a = Math.max(15, bf / tf), r = bf / hfk;
      const k = viTri === 'tren' ? 0.35 + 0.0032 * a + (0.76 - 0.02 * a) * r
        : viTri === 'duoi' ? 0.57 + 0.0032 * a + (0.92 - 0.02 * a) * r
          : 0.41 + 0.0032 * a + (0.73 - 0.016 * a) * r;
      return k * Math.sqrt(E / f);
    },
    tuongDuong: (s, t) => Math.sqrt(s * s + 3 * t * t),
    BL: { A: { 16: 2.01, 18: 2.54, 20: 3.14, 22: 3.80, 24: 4.52, 27: 5.72, 30: 7.06, 36: 10.17 },
      Abn: { 16: 1.57, 18: 1.92, 20: 2.45, 22: 3.03, 24: 3.52, 27: 4.59, 30: 5.60, 36: 8.16 },
      fvb: { '4.6': 15, '4.8': 16, '5.6': 19, '5.8': 20, '6.6': 23, '8.8': 32, '10.9': 40 },
      ftb: { '4.6': 17, '4.8': 16, '5.6': 21, '5.8': 20, '6.6': 25, '8.8': 40, '10.9': 50 },
      fcb: { CCT34: 39.5, CCT38: 46.5, CCT42: 54 } },
    buLong(d, cap, thep, nv, t, gb = 0.9) {
      const B = T.BL;
      return { vb: gb * B.A[d] * B.fvb[cap] * nv, cb: gb * d / 10 * t * B.fcb[thep], tb: B.Abn[d] * B.ftb[cap] };
    },
    // Lực kéo trên 1 bu lông từng hàng của mặt bích: hang = [[h1,n1],[h2,n2],...] (không kể hàng tâm quay)
    matBich(M, hang) {
      const S = hang.reduce((s, [h]) => s + h * h, 0);
      return { S, N: hang.map(([h, n]) => M * h / (n * S)) };
    },
    FWF: { N42: 18, N46: 20, N50: 21.5 }, FU: { CCT34: 34, CCT38: 38, CCT42: 42 },
    bfw(que, thep, fu) { return Math.min(0.7 * T.FWF[que], 0.45 * (fu || T.FU[thep])); },
    F: { CCT34: 21, CCT38: 23, CCT42: 24.5 },
    /* Đọc một ô nhập. q (tùy chọn) là câu hỏi, dùng q.u và q.phanSo.
       Trả { v, loi, so, dv, khacDv }: v số đọc được hoặc NaN; loi lời nhắc cách gõ, '' nếu gõ ổn; so phần số như đã gõ; dv đơn vị gõ kèm;
       khacDv true khi đơn vị gõ kèm khác đơn vị của ô (v vẫn là số đã gõ, chưa đổi đơn vị, nên đừng chấm). */
    docO(chuoi, q = {}) {
      const c = String(chuoi ?? '').replace(/\s/g, '').replace(/[−–—]/g, '-'), ra = (v, loi = '', x = {}) => ({ v, loi, so: '', dv: '', khacDv: false, ...x });
      if (!c) return ra(NaN, 'Ô này còn trống.');
      const cach = 'Chỉ gõ một số, dùng dấu phẩy hoặc dấu chấm cho phần thập phân, ví dụ 18,7. Số nghìn thì gõ liền, ví dụ 15750.';
      const m = c.match(/^([+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+))(?:\/(\d+(?:[.,]\d*)?|[.,]\d+))?(.*)$/); if (!m) return ra(NaN, cach);
      const n = x => Number(x.replace(',', '.')), dv = m[3], so = m[1] + (m[2] ? '/' + m[2] : ''); let v = m[2] ? n(m[1]) / n(m[2]) : n(m[1]);
      if (!Number.isFinite(v)) return ra(NaN, cach);
      if (q.phanSo && v !== 0 && Math.abs(v) < 1) v = 1 / v; // đáp số lưu mẫu số: gõ 1/461 hay 461 đều được
      if (!dv) return ra(v, '', { so });
      const chuan = x => x.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[\s.·⋅*×^]/g, ''), d = chuan(dv), can = q.u === undefined ? null : chuan(q.u);
      if (!/^(mm|cm|m)[234]?$|^(k?n|dan)(\/?(mm|cm|m)2?)?$|^mpa$|^(cai|diem|p|%)$/.test(d)) return ra(NaN, cach);
      if (d === '%' && can !== '%') return ra(NaN, 'Ô này không dùng dấu %. Gõ số thường, ví dụ 0,3.', { so, dv });
      if (can !== null && d !== can) return ra(v, q.u ? `Ô này cần ${q.u}, bạn gõ ${dv}. Đổi số sang ${q.u} rồi gõ lại.` : 'Ô này không có đơn vị. Chỉ gõ số.', { so, dv, khacDv: true });
      return ra(v, '', { so, dv });
    }
  };
  g.TINH = T;
  if (typeof module !== 'undefined') module.exports = T;
})(typeof window !== 'undefined' ? window : globalThis);
