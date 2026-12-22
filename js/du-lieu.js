/* Toàn bộ nội dung học: dạng bài, bằng chứng từ đề cũ, lộ trình, thẻ công thức, bài tập.
   Đơn vị: kN, cm. Công thức viết trong $...$ (KaTeX). */
(function (g) {
const R = String.raw;

/* ---------- 1. Bằng chứng: điểm từng dạng trong 5 đề (đã bỏ phần cột) ---------- */
const DE = [
  { id: 'd1', ten: 'Đề 251230', nay: 'dạng thầy dặn', tong: 10 },
  { id: 'd2', ten: '23/12/2021', nay: 'đã bỏ 2 đ câu cột', tong: 8 },
  { id: 'd3', ten: 'Đề CEAC', nay: '', tong: 10 },
  { id: 'd4', ten: 'HK211DT', nay: '', tong: 10 },
  { id: 'd5', ten: '08/8/2021', nay: 'đã bỏ 4 đ câu cột', tong: 6 }
];
const DANG = [
  { id: 'nen', nhom: 'dan', ten: 'Thanh dàn chịu nén (l₀, φ)', d: [1.5, 1, 3, 1.5, 2] },
  { id: 'keo', nhom: 'dan', ten: 'Thanh dàn chịu kéo (Aₙ)', d: [1.5, 1, 0, 1.5, 1] },
  { id: 'nldan', nhom: 'dan', ten: 'Tìm nội lực thanh dàn', d: [0, 1, 0, 0, 0] },
  { id: 'ben', nhom: 'dam', ten: 'Bền dầm σ, τ, σtd', d: [2.5, 2, 1.75, 3, 0] },
  { id: 'vong', nhom: 'dam', ten: 'Độ võng, bài ngược tìm q', d: [0, 1, 1.25, 0, 0] },
  { id: 'giang', nhom: 'dam', ten: 'Ổn định tổng thể, điểm giằng', d: [1.5, 0, 0, 0, 0] },
  { id: 'vitri', nhom: 'dam', ten: 'Chọn vị trí nối dầm', d: [1, 0, 0, 0, 0] },
  { id: 'bich', nhom: 'lk', ten: 'Mặt bích, bu lông chịu kéo', d: [0, 1, 2, 2, 0] },
  { id: 'hangoc', nhom: 'lk', ten: 'Đường hàn góc', d: [0, 0, 1, 2, 1.5] },
  { id: 'blcanh', nhom: 'lk', ten: 'Bu lông bản cánh, tìm d', d: [2, 0, 0, 0, 1.5] },
  { id: 'handd', nhom: 'lk', ten: 'Đường hàn đối đầu', d: [0, 1, 1, 0, 0] }
];
const NHOM = { dam: 'Dầm', dan: 'Dàn', lk: 'Liên kết', nen: 'Nền' };

/* ---------- 2. Lộ trình ---------- */
const CHEDO = {
  du: { ten: 'Đủ', mo: 'Học hết 11 dạng, có thi thử trọn đề' },
  gon: { ten: 'Gọn', mo: 'Bỏ nội lực dàn và thi thử' },
  cuu: { ten: 'Cứu hộ', mo: 'Chỉ các dạng nhiều điểm nhất' }
};
const BUOC = [
  { id: 'b0', nhom: 'nen', ten: 'Khởi động: đơn vị và số liệu đầu bài', phut: { du: 10, gon: 5, cuu: 5 }, dang: [],
    muc: 'Chép đúng số liệu, đổi hết sang kN và cm. Đây là chỗ mất điểm oan nhiều nhất.',
    cach: ['In 2 PDF ở tab <b>In &amp; tài liệu</b>, kẹp gáy. Tập này là thứ bạn mang vào phòng thi.',
      'Đề cho $f_y$, $\\gamma_M$ thì $f=f_y/\\gamma_M$, không tự lấy số tròn trong bảng.',
      'Tính sẵn ba số đầu bài: $\\gamma_cf$, $\\gamma_cf_v$, $1,15\\gamma_cf$.'],
    the: ['N1'], bai: ['k0'], dat: 'Ba câu khởi động đúng hết.' },
  { id: 'b1', nhom: 'dan', ten: 'Dàn: thanh nén và thanh kéo', phut: { du: 40, gon: 30, cuu: 25 }, dang: ['nen', 'keo'],
    muc: 'Dạng nhiều điểm nhất và cả 5 đề đều có. Một quy trình dùng cho mọi loại thanh.',
    cach: ['Đọc danh sách nút <b>được giằng</b> trước, gạch chân. Từ đó mới có $l_{oy}$.',
      'Nén: $l_{ox},l_{oy}\\to i_x,i_y\\to\\lambda_{max}\\to\\bar\\lambda\\to\\varphi\\to\\sigma=N/(\\varphi A)$.',
      'Kéo: $A_n\\to\\sigma=N/A_n$, rồi $\\lambda\\le400$.'],
    the: ['D62', 'D63', 'N3'], bai: ['d1c2', 'd3c3', 'd4c2'], dat: 'Tự ra đúng φ và kết luận ở hai bài đầu, không mở lời giải.' },
  { id: 'b2', nhom: 'dam', ten: 'Dầm: bền σ, τ, σtd', phut: { du: 35, gon: 30, cuu: 20 }, dang: ['ben'],
    muc: '4 trên 5 đề có câu này, 2 đến 3 điểm mỗi lần.',
    cach: ['Lấy $M$, $V$ <b>tại đúng tiết diện đề hỏi</b>, không phải lúc nào cũng là max.',
      'Tính $I_x$, $W_x$, $S_f$, $S_x$ một lượt, dùng lại cho mọi câu.',
      'Ba dòng kiểm tra: $\\sigma\\le\\gamma_cf$; $\\tau\\le\\gamma_cf_v$; $\\sigma_{td}\\le1,15\\gamma_cf$.'],
    the: ['D51', 'D52', 'N2'], bai: ['d1c11', 'd4c1'], dat: 'Làm trọn đề HK211DT câu 1 trong 12 phút.' },
  { id: 'b3', nhom: 'lk', ten: 'Mặt bích: bu lông chịu kéo', phut: { du: 25, gon: 20, cuu: 15 }, dang: ['bich'],
    muc: 'Ba đề đã ra. Bẫy nằm ở hàng bu lông thứ hai.',
    cach: ['Tâm quay ở hàng bu lông ngoài cùng <b>phía nén</b>. Đo mọi $h_i$ từ đó.',
      '$N_i=\\dfrac{Mh_i}{n_i\\sum h_i^2}$: tính cho <b>hai hàng trên cùng</b>, lấy lớn hơn.',
      'Kéo so với $A_{bn}f_{tb}$. Cắt $V/n$ kiểm riêng.'],
    the: ['D75', 'D74a'], bai: ['d4c3b', 'd3c23'], dat: 'Giải thích được vì sao hàng 2 có thể nguy hiểm hơn hàng 1.' },
  { id: 'b4', nhom: 'lk', ten: 'Nối dầm: bu lông bản cánh và tìm d', phut: { du: 25, gon: 20, cuu: 15 }, dang: ['blcanh'],
    muc: 'Thầy dặn dạng này; đề 08/8/2021 hỏi ngược đường kính.',
    cach: ['Đổi mômen thành cặp lực: $N_f=M/(h-t_f)$; có lực dọc thì cộng thêm $N/2$.',
      'Chia cho số bu lông <b>một bên</b> mối nối.',
      'So với $\\min([N]_{vb};[N]_{cb})$, hoặc giải ngược ra $d$ rồi làm tròn lên.'],
    the: ['D76', 'D77', 'D74a', 'D72'], bai: ['d1c14', 'd5c2'], dat: 'Ra đúng M20 ở đề 08/8/2021.' },
  { id: 'b5', nhom: 'dam', ten: 'Điểm giằng và vị trí nối dầm', phut: { du: 15, gon: 10, cuu: 10 }, dang: ['giang', 'vitri'],
    muc: 'Hai ý thầy dặn riêng, 2,5 điểm mà tính rất ngắn. Nhớ vẽ hình ghi khoảng cách.',
    cach: ['So $l_0/b_f$ với giới hạn của Bảng 13. Tải đặt ở cánh trên thì dùng dòng cánh trên.',
      'Không thỏa thì chia khoang giằng sao cho $l_0\\le l_{0,max}$.',
      'Nối dầm: tránh $M_{max}$, không sát gối, mỗi đoạn không dài quá khổ thép tấm.'],
    the: ['D54', 'D76'], bai: ['d1c12', 'd1c13'], dat: 'Vẽ được sơ đồ giằng và sơ đồ chia 3 đoạn, có kích thước.' },
  { id: 'b6', nhom: 'lk', ten: 'Đường hàn: góc và đối đầu', phut: { du: 35, gon: 25, cuu: null }, dang: ['hangoc', 'handd'],
    muc: 'Bốn đề có đường hàn. Chỉ có một công thức chung, khác nhau ở $A_w$ và $W_w$.',
    cach: ['Tính $(\\beta f_w)_{min}$ một lần (CCT34 và N42 là 12,6).',
      '$l_w=L-1$ cm với hàn góc; $l_w=L-2t$ với hàn đối đầu.',
      '$\\tau=\\sqrt{(M/W_w)^2+(V/A_w)^2}\\le\\gamma_c(\\beta f_w)_{min}$.'],
    the: ['D70', 'D73', 'D71', 'D72'], bai: ['d4c3a', 'd3c2', 'vd01'], dat: 'Bài HK211DT câu 3a ra 11,66 trong 8 phút.' },
  { id: 'b7', nhom: 'dam', ten: 'Độ võng và bài ngược tìm tải', phut: { du: 15, gon: 10, cuu: null }, dang: ['vong', 'ben'],
    muc: 'Hai đề có. Điểm dễ nếu nhớ võng dùng tải tiêu chuẩn.',
    cach: ['Võng dùng $q^c$ (không nhân $\\gamma$), đổi kN/m sang kN/cm.',
      'Bài ngược: giải $q$ theo bền, giải $q$ theo võng, lấy số <b>nhỏ hơn</b>.'],
    the: ['D53', 'D51'], bai: ['d3c1'], dat: 'Nói được điều kiện nào khống chế và vì sao.' },
  { id: 'b8', nhom: 'dan', ten: 'Tìm nội lực thanh dàn', phut: { du: 15, gon: null, cuu: null }, dang: ['nldan'],
    muc: 'Mới ra một lần, nhưng là cửa vào của câu 3 điểm nếu đề không cho sẵn nội lực.',
    cach: ['Tính phản lực, nhớ nút gối có $P/2$.', 'Cánh: cắt, lấy mômen quanh nút đối diện. Xiên: chiếu đứng.', 'Kéo mang dấu +, nén mang dấu −.'],
    the: ['D61'], bai: ['d1nl'], dat: 'Tự tìm lại đúng −4P và +4P của đề thầy dặn.' },
  { id: 'b9', nhom: 'thi', ten: 'Thi thử trọn đề 23/12/2021', phut: { du: 50, gon: null, cuu: null }, dang: [], thi: 'de2',
    muc: 'Bấm giờ, chỉ mở tập giấy, không mở web khác. Đề này chưa xuất hiện ở các bước trước.',
    cach: ['Hình 1.1 là dầm <b>hai bụng</b>, nhớ $2t_w$.', 'Đọc hết đề 3 phút, làm câu chắc điểm trước.', 'Mỗi ý viết đủ: công thức chữ, thay số, so sánh, kết luận.', 'Kẹt quá 8 phút thì bỏ qua, quay lại sau.'],
    the: [], bai: [], dat: 'Được từ 5,5 trên 8 điểm.' },
  { id: 'b10', nhom: 'nen', ten: 'Chốt: chữa lỗi, soạn đồ, đi ngủ', phut: { du: 20, gon: 15, cuu: 10 }, dang: [],
    muc: 'Làm lại đúng những ô sai, không học thêm dạng mới.',
    cach: ['Mở lại các bài còn dấu đỏ ở lộ trình, làm lại phần sai.', 'Chép lỗi của mình vào ô ghi chú trang 2 của tập phòng thi.',
      'Bỏ sẵn vào cặp: tập in, máy tính đã thử pin, thẻ sinh viên, thước, bút.', 'Ngủ đủ. Thiếu ngủ mất nhiều điểm hơn một dạng bài chưa học.'],
    the: ['LOI'], bai: [], dat: 'Cặp đã soạn xong.' }
];
const PHU = { id: 'bc', nhom: 'phu', ten: 'Bảo hiểm 12 phút: câu cột', phut: { du: 12, gon: 12, cuu: 12 }, dang: [],
  muc: 'Tin đồn nói không thi cột, nhưng 2 trong 5 đề cũ có câu cột (2 và 4 điểm). Bạn đã biết φ từ phần dàn nên chỉ cần thêm hệ số μ.',
  cach: ['$l_{ox}=\\mu_xl_x$, $l_{oy}=\\mu_yl_y$; hai phương có thể khác nhau.', 'Phần còn lại giống hệt thanh dàn chịu nén.'],
  the: ['COT', 'N3'], bai: ['d5c1', 'd2c21'], dat: 'Ra 2083 kN ở đề 08/8/2021.' };

/* ---------- 3. Thẻ công thức (tr = trang trong tập phòng thi) ---------- */
const THE = {
N1: { nhom: 'nen', ten: 'Vật liệu, hệ số, đổi đơn vị', tr: 3, nguon: 'Bảng 3, 5, 6; slide C1+2 tr.50–59', hinh: [], html: R`
<table><tr><th>Mác</th><th>$f_y$</th><th>$f$</th><th>$f_u$</th><th>$f_v=0,58f$</th></tr>
<tr><td>CCT34</td><td>22</td><td><b>21</b></td><td>34</td><td>12,18</td></tr><tr><td>CCT38</td><td>24</td><td><b>23</b></td><td>38</td><td>13,34</td></tr><tr><td>CCT42</td><td>26</td><td><b>24,5</b></td><td>42</td><td>14,21</td></tr></table>
<p>Bề dày $t\le20$ mm, đơn vị kN/cm². $E=2,1\cdot10^4$ kN/cm² theo slide và đề cũ. <b>Số đề cho thắng mọi bảng.</b></p>
<p>$M$ [kN·m] $\times100$; $q$ [kN/m] $:100$; MPa $:10$; mm $:10$.</p>
<p>$\gamma_c$ khi đề không cho: thanh kéo thép cán 0,9; thanh nén của dàn 0,95; dầm kiểm tra ổn định tổng thể 0,95; thanh bụng nén tiết diện chữ T có $\lambda\ge60$: 0,8.</p>`,
  sai: 'Tự lấy f = 21 khi đề cho fy = 22 và γM = 1,05 (phải là 20,95).' },
N2: { nhom: 'nen', ten: 'Đặc trưng hình học: I, hộp, ống', tr: 5, nguon: 'dời trục', hinh: ['hGI.svg', 'hGH.svg', 'hGO.svg'], html: R`
<p><b>Chữ I:</b> $h_w=h-2t_f$; $h_{fk}=h-t_f$; $A=2b_ft_f+h_wt_w$</p>
$$I_x=\frac{t_wh_w^3}{12}+2\left[\frac{b_ft_f^3}{12}+b_ft_f\left(\frac{h_{fk}}2\right)^2\right]\qquad W_x=\frac{2I_x}h$$
$$S_f=b_ft_f\frac{h_{fk}}2\qquad S_x=S_f+\frac{t_wh_w^2}8\qquad I_y=\frac{2t_fb_f^3+h_wt_w^3}{12}$$
<p><b>Hộp</b> ($b_0=b-2t$, $h_0=h-2t$):</p>$$I_x=\frac{bh^3-b_0h_0^3}{12}\qquad S_x=\frac{bh^2-b_0h_0^2}8$$
<p><b>Ống</b> ($d=D-2t$):</p>$$A=\pi t(D-t)\qquad I=\frac{\pi(D^4-d^4)}{64}\qquad i=\frac{\sqrt{D^2+d^2}}4$$
<p>Dầm hai bụng: thay $t_w$ bằng $2t_w$ trong $A$, $I_x$, $S_x$, $\tau$.</p>`,
  sai: 'τ ở chỗ giáp cánh–bụng dùng Sf, τ lớn nhất dùng Sx. Hộp có hai bụng nên bề dày là 2t.' },
N3: { nhom: 'nen', ten: 'Hệ số φ và diện tích thực Aₙ', tr: 8, nguon: 'Slide C3 tr.2–4, 19–20', hinh: ['hKeo.svg'], html: R`
$$\bar\lambda=\lambda_{max}\sqrt{\frac fE}$$
<p>$0<\bar\lambda\le2,5$:</p>$$\varphi=1-\left(0,073-5,53\frac fE\right)\bar\lambda\sqrt{\bar\lambda}$$
<p>$2,5<\bar\lambda\le4,5$:</p>$$\begin{aligned}\varphi={}&1,47-13\frac fE-\left(0,371-27,3\frac fE\right)\bar\lambda\\&+\left(0,0275-5,53\frac fE\right)\bar\lambda^2\end{aligned}$$
<p>$\bar\lambda>4,5$:</p>$$\varphi=\frac{332}{\bar\lambda^2(51-\bar\lambda)}$$
<p><b>Thanh kéo:</b> lỗ thẳng $A_n=A-nd_0t$; lỗ so le cộng thêm $\sum\frac{s^2t}{4u}$, lấy đường nhỏ nhất; ống xẻ rãnh $A_n=A-2t\,t_{bm}$.</p>`,
  sai: 'Ổn định dùng A nguyên, bền kéo dùng Aₙ. φ lấy theo λ lớn nhất của hai phương.' },
D51: { nhom: 'dam', ten: 'D5.1 Nội lực và độ võng', tr: 10, nguon: '', hinh: ['hDamP.svg'], html: R`
<table><tr><th>Sơ đồ</th><th>$M_{max}$</th><th>$V_{max}$</th><th>$\Delta$</th></tr>
<tr><td>Đơn giản, $q$ đều</td><td>$\frac{qL^2}8$</td><td>$\frac{qL}2$</td><td>$\frac{5q^cL^4}{384EI}$</td></tr>
<tr><td>Đơn giản, $P$ giữa nhịp</td><td>$\frac{PL}4$</td><td>$\frac P2$</td><td>$\frac{P^cL^3}{48EI}$</td></tr>
<tr><td><b>Đơn giản, 3 lực $P$ tại $L/4$</b></td><td>$\frac{PL}2$</td><td>$1,5P$</td><td>$\frac{19P^cL^3}{384EI}$</td></tr>
<tr><td>Công xôn, $q$ đều</td><td>$\frac{qL^2}2$</td><td>$qL$</td><td>$\frac{q^cL^4}{8EI}$</td></tr>
<tr><td>Công xôn, $P$ đầu tự do</td><td>$PL$</td><td>$P$</td><td>$\frac{P^cL^3}{3EI}$</td></tr></table>
<p>Tại $x$ (đơn giản, $q$ đều): $M=\frac{qx(L-x)}2$; $V=q\left(\frac L2-x\right)$.</p>`, sai: 'Tại điểm đặt lực tập trung, V lấy giá trị lớn hơn của hai bên, trừ khi đề chỉ rõ.' },
D52: { nhom: 'dam', ten: 'D5.2 Bền: σ, τ, σtd', tr: 11, nguon: 'Slide C4 tr.25–26, 36–37', hinh: ['hUngSuat.svg'], html: R`
$$\sigma=\frac M{W_x}\le\gamma_cf\qquad\tau=\frac{VS_x}{I_xt_w}\le\gamma_cf_v$$
$$\sigma_1=\frac M{I_x}\frac{h_w}2\qquad\tau_1=\frac{VS_f}{I_xt_w}\qquad\sigma_{td}=\sqrt{\sigma_1^2+3\tau_1^2}\le1,15\gamma_cf$$
<p>$f_v=0,58f$. $S_x$ tính cho nửa tiết diện, $S_f$ cho riêng một cánh. Dầm hai bụng hoặc hộp: thay $t_w$ bằng $2t_w$.</p>
<p>Có lực tập trung ở cánh trên và không có sườn:</p>$$\sigma_c=\frac F{t_wl_z},\ l_z=b+2h_y\qquad\sigma_{td}=\sqrt{\sigma_1^2+\sigma_c^2-\sigma_1\sigma_c+3\tau_1^2}$$`,
  sai: 'Quên nhân M với 100. Quên hệ số 3 trước τ². Dùng Sx thay cho Sf ở τ₁.' },
D53: { nhom: 'dam', ten: 'D5.3 Độ võng, bài ngược', tr: 11, nguon: 'Bảng 1; slide C4 tr.27', hinh: [], html: R`
<p>$\dfrac\Delta L\le\left[\dfrac\Delta L\right]$: dầm chính 1/400; dầm phụ 1/250. Ưu tiên số đề cho.</p>
<p><b>Tải tiêu chuẩn</b> $q^c$, không nhân $\gamma$.</p>
<p><b>Bài ngược, công xôn:</b></p>$$[q]_{\text{bền}}=\frac{2W\gamma_cf}{L^2}\ \to\ [q_n]=\frac{[q]}{\gamma}\qquad[q_n]_{\text{võng}}=\frac{8EI}{L^3}\left[\frac\Delta L\right]$$
<p>Lấy số nhỏ hơn.</p>`, sai: 'Nhân γ vào tải khi tính võng. Quên đổi q sang kN/cm.' },
D54: { nhom: 'dam', ten: 'D5.4 Ổn định tổng thể, giằng', tr: 12, nguon: 'Bảng 13; slide C4 tr.45–48', hinh: ['hGiang.svg'], html: R`
<p>Khỏi kiểm tra khi có sàn cứng liên kết chắc với cánh nén, hoặc $\dfrac{l_0}{b_f}\le\left[\dfrac{l_0}{b_f}\right]$. Tải ở <b>cánh trên</b>:</p>
$$\begin{aligned}\left[\frac{l_0}{b_f}\right]=\Big[&0,35+0,0032\frac{b_f}{t_f}\\&+\Big(0,76-0,02\frac{b_f}{t_f}\Big)\frac{b_f}{h_{fk}}\Big]\sqrt{\frac Ef}\end{aligned}$$
<p>Cánh dưới: thay $0,35\to0,57$; $0,76\to0,92$. Uốn thuần túy giữa hai điểm giằng: $0,41$; $0,73-0,016\frac{b_f}{t_f}$. $b_f/t_f<15$ thì lấy 15.</p>
<p>$l_0$ là khoảng cách hai điểm giằng cánh nén; chưa giằng thì bằng nhịp.</p>`,
  sai: 'Giằng không trùng điểm A, B, C, D, E mà không vẽ hình ghi khoảng cách.' },
D55: { nhom: 'dam', ten: 'D5.5 Ổn định cục bộ, sườn', tr: 13, nguon: 'Slide C4 tr.33, 50–62', hinh: ['hSuon.svg'], html: R`
<p><b>Cánh:</b> $\dfrac{b_f-t_w}{2t_f}\le0,5\sqrt{E/f}$ (CCT34: 15,8).</p><p><b>Bụng:</b> $\bar\lambda_w=\dfrac{h_w}{t_w}\sqrt{\dfrac fE}$</p>
<table><tr><th>$\bar\lambda_w$</th><th>Phải làm (tải tĩnh)</th></tr><tr><td>$\le3,2$</td><td>Không cần sườn ngang trung gian</td></tr><tr><td>3,2 đến 5,5</td><td>Sườn ngang $a\le2h_w$; $b_s\ge\frac{h_w}{30}+40$ mm; $t_s\ge2b_s\sqrt{f/E}$</td></tr><tr><td>$>5,5$</td><td>Thêm sườn dọc</td></tr></table>`,
  sai: 'Tải động thì ngưỡng 3,2 hạ còn 2,2.' },
D56: { nhom: 'dam', ten: 'D5.6 Đổi tiết diện; D5.7 hàn cánh–bụng', tr: 13, nguon: 'Slide C4 tr.68–72, 82–86', hinh: ['hDoi.svg', 'hGoi.svg'], html: R`
<p>Tính $W_1$ của tiết diện nhỏ, $M_1=W_1\gamma_cf$, giải $M(x)=M_1$. Công xôn: $x=\sqrt{2M_1/q}$ tính từ đầu tự do. Cấu tạo: $b_{1f}\ge180$ mm, $\ge b_f/2$, $\ge h/10$.</p>
<p>Hàn cánh–bụng: $h_f\ge\dfrac{VS_f}{2(\beta f_w)_{min}\gamma_cI_x}$ và không nhỏ hơn $h_{f,min}$.</p>
<p>Sườn gối: ép mặt $F/A_s\le\gamma_cf_c$; ổn định $F/(\varphi A)\le\gamma_cf$ với $A=A_s+c_1t_w$, $c_1=0,65t_w\sqrt{E/f}$.</p>`, sai: '' },
D61: { nhom: 'dan', ten: 'D6.1 Nội lực thanh dàn', tr: 15, nguon: 'Slide C5 tr.20', hinh: ['hNutDan.svg'], html: R`
<p>Tải nút: $P=\dfrac{d_{\text{tr}}+d_{\text{ph}}}2B\sum\gamma q^c$; nút biên $P/2$.</p>
<p><b>Mặt cắt</b> (cánh song song, cao $H$): cánh $N=\pm\dfrac{M_{\text{nút đối diện}}}H$; xiên $N=\dfrac V{\sin\theta}$.</p>
<p><b>Tách nút</b>: bắt đầu từ nút chỉ có 2 ẩn. Kéo +, nén −. Dầm đơn giản: cánh trên nén, cánh dưới kéo.</p>`, sai: 'Quên trừ P/2 đặt ngay tại nút gối.' },
D62: { nhom: 'dan', ten: 'D6.2 Chiều dài tính toán', tr: 16, nguon: 'Slide C5 tr.25–28', hinh: ['hLDan.svg'], html: R`
<table><tr><th>Thanh</th><th>$l_{ox}$ (trong mp)</th><th>$l_{oy}$ (ngoài mp)</th></tr>
<tr><td>Cánh; xiên, đứng ở gối</td><td>$l$</td><td>$l_1$: khoảng cách 2 điểm <b>được giằng</b></td></tr>
<tr><td>Thanh bụng khác</td><td>$0,8l$</td><td>$l$</td></tr>
<tr><td>Cánh có 2 lực nén khác nhau trong $l_1$</td><td>$l$</td><td>$\left(0,75+0,25\frac{N_2}{N_1}\right)l_1$, $N_1>N_2$</td></tr></table>
<p>$[\lambda]$: nén, cánh và xiên gối thường 120; bụng khác 150; kéo 400.</p>
<p>$0,8l$ đổi thành $0,9l$ nếu thép góc đơn hoặc thanh bụng nối dạng chữ T (slide tr.26).</p>`,
  sai: 'Nút không có tên trong danh sách giằng thì không được tính là điểm giằng.' },
D63: { nhom: 'dan', ten: 'D6.3 Thanh 2 thép góc', tr: 17, nguon: 'Slide C5 tr.4, 29–32', hinh: ['hGoc.svg'], html: R`
$$A=2A_1\qquad i_x=i_{x1}\qquad i_y=\sqrt{i_{y1}^2+\left(z_0+\frac{t_{bm}}2\right)^2}$$
$$\text{Nén: }\frac N{\varphi_{min}A}\le\gamma_cf\qquad\text{Kéo: }\frac N{A_n}\le\gamma_cf$$
<p>Thép góc không đều cạnh: ghép <b>cạnh dài</b> thì $i_x$ lớn, $i_y$ nhỏ; ghép <b>cạnh ngắn</b> thì ngược lại.</p>`,
  sai: 'Quên nhân đôi A₁. Chỉ xét λy mà quên λx.' },
D70: { nhom: 'lk', ten: 'Số liệu đường hàn', tr: 18, nguon: 'Bảng 7, 8, 37, 43; slide C6 tr.9–28', hinh: [], html: R`
<p>$f_{wf}$: N42 <b>18</b>; N46 <b>20</b>; N50 <b>21,5</b>. $f_{ws}=0,45f_u$: CCT34 <b>15,3</b>; CCT38 <b>17,1</b>; CCT42 <b>18,9</b>. Hàn tay $\beta_f=0,7$; $\beta_s=1$.</p>
$$(\beta f_w)_{min}=\min(0,7f_{wf};\ f_{ws})\qquad\text{CCT34+N42}=12,6$$
<p>Hàn đối đầu: nén $f_w=f$; kéo, uốn không kiểm tra vật lý $f_{wt}=0,85f$; $f_{wv}=f_v$.</p>
<table><tr><th>$t_{max}$ (mm)</th><td>4–5</td><td>6–10</td><td>11–16</td><td>17–22</td><td>23–32</td></tr><tr><th>$h_{f,min}$ hàn tay</th><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td></tr></table>
<p>$h_{f,max}=1,2t_{min}$; $l_w=L-1$ cm; $l_w\ge4h_f$ và $\ge4$ cm; $l_w\le85\beta_fh_f$.</p>`, sai: 'Lấy hàng "hàn tự động" cho hàn tay (nhỏ hơn 1 mm).' },
D71: { nhom: 'lk', ten: 'D7.1 Hàn đối đầu', tr: 18, nguon: 'Slide C6 tr.16–24', hinh: ['hHanDD.svg'], html: R`
$$\sigma=\frac N{A_w}+\frac M{W_w}\le\gamma_cf_{wt}\qquad\tau=\frac V{A_w}\le\gamma_cf_{wv}$$
<p>Bản phẳng: $l_w=L-2t$; $A_w=tl_w$; $W_w=tl_w^2/6$. Hàn kín cả tiết diện I, hộp, ống: lấy luôn $A$, $W$ của tiết diện thép; hộp và I thì $\tau=\dfrac{VS_x}{I_xt}$.</p>`, sai: 'Kéo hoặc uốn mà lấy fw = f thay vì 0,85f.' },
D72: { nhom: 'lk', ten: 'D7.2 Hàn góc chịu N, sống và mép', tr: 19, nguon: 'Slide C6 tr.29–30, 37–38', hinh: ['hHanGoc.svg'], html: R`
$$\sum l_w\ge\frac N{h_f\gamma_c(\beta f_w)_{min}}\qquad L=l_w+1\text{ cm}$$
<p>Thép góc: sống $N_1=kN$, mép $N_2=(1-k)N$. $k$: đều cạnh <b>0,7</b>; hàn cạnh ngắn <b>0,75</b>; hàn cạnh dài <b>0,6</b>. Thanh 2L: chia tiếp cho 2.</p>`, sai: 'Quên chia 2 cho 2L; quên cộng 1 cm.' },
D73: { nhom: 'lk', ten: 'D7.3 Hàn góc chịu M + V', tr: 19, nguon: 'Slide C6 tr.31–36', hinh: ['hHanM.svg'], html: R`
$$\tau=\sqrt{\left(\frac M{W_w}\right)^2+\left(\frac V{A_w}\right)^2}\le\gamma_c(\beta f_w)_{min}$$
<p><b>2 đường đứng:</b> $A_w=2h_fl_w$; $W_w=\dfrac{2h_fl_w^2}6$.</p>
<p><b>Quanh hộp, chữ I:</b> $A_w=h_f\sum l_w$; $I_w=\sum\dfrac{h_fl_{\text{đ}}^3}{12}+\sum l_nh_fy^2$; $W_w=\dfrac{I_w}{y_{max}}$. $l_n$ là đường ngang, $l_{\text{đ}}$ là đường đứng; $y=\frac h2+\frac{h_f}2$ đo tới tâm đường hàn ngang, $y_{max}=\frac h2+h_f$.</p>
<p><b>Chỉ hàn 2 cánh:</b> đổi $M$ thành cặp lực rồi làm như D7.2.</p>`, sai: 'Mỗi đường hàn chưa trừ 1 cm.' },
D74a: { nhom: 'lk', ten: 'Số liệu bu lông', tr: 20, nguon: 'Bảng B.4, 10, 11; slide C6 tr.43–57', hinh: ['hBLcat.svg', 'hBoTri.svg'], html: R`
<table><tr><th>$d$</th><td>16</td><td>18</td><td>20</td><td>22</td><td>24</td><td>27</td><td>30</td></tr><tr><th>$A$</th><td>2,01</td><td>2,54</td><td>3,14</td><td>3,80</td><td>4,52</td><td>5,72</td><td>7,06</td></tr><tr><th>$A_{bn}$</th><td>1,57</td><td>1,92</td><td>2,45</td><td>3,03</td><td>3,52</td><td>4,59</td><td>5,60</td></tr></table>
<table><tr><th>Cấp</th><td>4.6</td><td>4.8</td><td>5.6</td><td>5.8</td><td>6.6</td><td>8.8</td><td>10.9</td></tr><tr><th>$f_{vb}$</th><td>15</td><td>16</td><td>19</td><td>20</td><td>23</td><td>32</td><td>40</td></tr><tr><th>$f_{tb}$</th><td>17</td><td>16</td><td>21</td><td>20</td><td>25</td><td>40</td><td>50</td></tr></table>
<p>$f_{cb}$ theo thép bản nối: CCT34 <b>39,5</b>; CCT38 <b>46,5</b>; CCT42 <b>54</b> (bu lông thường).</p>
$$[N]_{vb}=\gamma_bAf_{vb}n_v\qquad[N]_{cb}=\gamma_bd\left(\textstyle\sum t\right)_{min}f_{cb}\qquad[N]_{tb}=A_{bn}f_{tb}$$`, sai: 'Cắt dùng A, kéo dùng Abn. Ép mặt lấy bản mỏng hơn.' },
D74: { nhom: 'lk', ten: 'D7.4 Bu lông chịu M + V trong mặt phẳng', tr: 21, nguon: 'Slide C6 tr.59–64', hinh: ['hNhom.svg'], html: R`
<p>Lực lệch tâm $e$: dời về trọng tâm nhóm, $M=Ve$.</p>
$$N_{Mx}=\frac{My_m}{\sum(x_i^2+y_i^2)}\quad N_{My}=\frac{Mx_m}{\sum(x_i^2+y_i^2)}$$
$$N=\sqrt{N_{Mx}^2+\left(\frac Vn+N_{My}\right)^2}$$
<p>Nhiều hàng (số hàng hơn 2 lần số cột): $N_M=\dfrac{Ml_1}{m\sum l_i^2}$, $m$ là số cột, $l_i$ là khoảng cách <b>giữa hai hàng đối xứng</b>.</p>`, sai: 'Đo lᵢ từ tâm nhóm khi dùng công thức nhiều hàng.' },
D75: { nhom: 'lk', ten: 'D7.5 Mặt bích', tr: 22, nguon: 'Slide C6 tr.65–67; slide C4 tr.80–81', hinh: ['hBich.svg'], html: R`
$$N_i=\frac{Mh_i}{n_i\sum h_i^2}+\frac Nn\qquad\max N_i\le[N]_{tb}=A_{bn}f_{tb}$$
<p>$h_i$ đo từ hàng bu lông ngoài cùng phía nén; $n_i$ là số bu lông của hàng $i$; tổng $\sum h_i^2$ lấy theo <b>hàng</b>.</p>
<p>Kiểm riêng cắt: $\dfrac Vn\le\min([N]_{vb};[N]_{cb})$.</p>
<p>Một số sách dùng $N=\dfrac{Mh_{max}}{\sum n_ih_i^2}$. Hai cách trùng nhau khi mọi hàng có số bu lông bằng nhau.</p>`, sai: 'Chỉ kiểm hàng trên cùng. Hàng 2 ít bu lông hơn có thể chịu lực lớn hơn.' },
D76: { nhom: 'lk', ten: 'D7.6 Nối dầm', tr: 23, nguon: 'Slide C4 tr.73–79; file ôn tập', hinh: ['hPhanDoan.svg', 'hNoi.svg'], html: R`
<p><b>Vị trí:</b> tránh $M_{max}$; không sát gối; mỗi đoạn không quá khổ thép; đối xứng.</p>
<p><b>Cánh</b> (an toàn: cánh chịu hết $M$):</p>$$N_f=\frac M{h-t_f}\qquad N_1=\frac{N_f}n\le\min([N]_{vb};[N]_{cb})$$
<p>Slide dùng tay đòn $h+t_{bn}$, file ôn tập dùng $h-t_f$ (an toàn hơn).</p>
<p><b>Bụng:</b> 2 bản ghép nên $n_v=2$; chịu $V$ và phần mômen bụng $M_w=M\frac{I_w}{I_x}$, làm như D7.4.</p>`, sai: 'Số bu lông tính cho một bên mối nối, không phải cả bản ghép.' },
D77: { nhom: 'lk', ten: 'D7.7 Bài hỏi đường kính d', tr: 23, nguon: 'Slide C4 tr.79–81; VD04', hinh: [], html: R`
<p>Tính lực lớn nhất trên một bu lông trước, rồi giải:</p>
$$d\ge\sqrt{\frac{4N_1}{\pi n_vf_{vb}\gamma_b}}\qquad d\ge\frac{N_1}{\gamma_bf_{cb}(\sum t)_{min}}\qquad A_{bn}\ge\frac{N_1}{f_{tb}}$$
<p>Lấy $d$ lớn nhất, làm tròn lên: 16, 20, 22, 24, 27, 30.</p>`, sai: 'Mặt bích thì tra Abn, đừng dùng công thức cắt.' },
COT: { nhom: 'phu', ten: 'Cột nén đúng tâm (dự phòng)', tr: 9, nguon: 'Slide C3 tr.11, 19–20', hinh: [], html: R`
<p>$l_o=\mu l$: khớp–khớp <b>1</b>; ngàm–khớp <b>0,7</b>; ngàm–ngàm <b>0,5</b>; ngàm–tự do <b>2</b>.</p>
$$\lambda=\frac{\mu l}i\ \to\ \lambda_{max}\ \to\ \varphi\ \to\ [N]=\varphi A\gamma_cf$$
<p>Hai chữ I ghép cách tâm $C$, bản nối $h_0\times t$: trục giữa hai nhánh $I=2\left[I_{y1}+A_1\left(\frac C2\right)^2\right]+\frac{th_0^3}{12}$; trục kia $I=2I_{x1}+\frac{h_0t^3}{12}$.</p>`, sai: 'Hai phương liên kết khác nhau thì μ khác nhau.' },
LOI: { nhom: 'nen', ten: 'Sổ lỗi: rà 60 giây trước khi nộp', tr: 28, nguon: '', hinh: [], html: R`<ol>
<li>$M$ đã nhân 100? $q$ tính võng đã chia 100? $h_f$, $d$, $t$ đã ra cm?</li><li>Dùng đúng $f$, $E$, $\gamma_c$, $\gamma_b$ của đề? Vế phải đã nhân $\gamma_c$?</li>
<li>Nén: $A$ nguyên, $\varphi$ theo $\lambda_{max}$ của cả hai phương? Kéo: $A_n$?</li><li>$l_{oy}$ theo đúng nút được giằng?</li>
<li>$S_f$ cho $\tau_1$, $S_x$ cho $\tau_{max}$?</li><li>Hàn: đã trừ 1 cm, chia 2 cho 2L?</li><li>Bu lông: cắt dùng $A$, kéo dùng $A_{bn}$; mặt bích xét hai hàng trên?</li>
<li>Võng dùng tải tiêu chuẩn?</li><li>Mỗi ý có dòng ĐẠT hoặc KHÔNG ĐẠT? Hình có ghi khoảng cách?</li></ol>`, sai: '' }
};

/* ---------- 4. Bài tập. hoi: {n nhãn, u đơn vị, a đáp số, bay: [[giá trị sai, lời nhắc]], chap: [[giá trị khác vẫn nhận, ghi chú]], goi gợi ý}
   hoặc {n, chon: [...], a: chỉ số} ---------- */
const DAT = ['ĐẠT', 'KHÔNG ĐẠT'];
const BAI = {
k0: { ten: 'Khởi động: ba câu đơn vị', nguon: 'tự soạn', dang: [], phut: 4, hinh: [],
  de: R`Đề cho CCT34: $f_y=22$ kN/cm², $\gamma_M=1,05$, $\gamma_c=0,9$.`,
  hoi: [{ n: R`$\gamma_cf$`, u: 'kN/cm²', a: 18.857, bay: [[18.9, 'Bạn lấy f = 21. Đề cho fy và γM thì f = 22/1,05 = 20,95.'], [20.952, 'Chưa nhân γc.']], tol: 0.0015, goi: R`$f=22/1,05=20,952$, nhân 0,9.` },
    { n: R`$1,15\gamma_cf$`, u: 'kN/cm²', a: 21.686, goi: 'Nhân số vừa tính với 1,15.' },
    { n: R`$M=157,5$ kN·m đổi ra`, u: 'kN·cm', a: 15750, bay: [[1.575, 'Chia mất rồi: 1 m = 100 cm nên phải nhân 100.']], goi: 'Nhân 100.' }],
  giai: R`$f=20,952$; $\gamma_cf=18,86$; $1,15\gamma_cf=21,69$; $M=15750$ kN·cm.` },

d1c11: { ten: 'Đề thầy dặn, câu 1.1: bền dầm tại C', nguon: 'Đề 251230', diem: 2.5, dang: ['ben'], phut: 15, hinh: ['de1dam.svg'],
  de: R`Dầm I-570×250×6×10, $L=12$ m, ba lực $P=35$ kN tại B, C, D. CCT34: $f_y=22$, $\gamma_M=1,05$, $\gamma_c=0,9$. Kiểm tra bền tại C, bỏ qua ứng suất cục bộ.`,
  hoi: [{ n: R`$M_C$`, u: 'kN·cm', a: 21000, bay: [[210, 'Đúng 210 kN·m, nhưng phải đổi ra kN·cm: nhân 100.'], [15750, 'Đó là mômen tại B và D.']], goi: R`$M_C=PL/2$` },
    { n: R`$W_x$`, u: 'cm³', a: 1667.5, bay: [[47523, 'Đó là Ix. Chia cho h/2 = 28,5.']], goi: R`$h_w=55$, $h_{fk}=56$; $I_x=47523$; $W_x=2I_x/h$` },
    { n: R`$\sigma$`, u: 'kN/cm²', a: 12.59, goi: R`$M/W_x$` },
    { n: R`$\tau$ ($V_C=17,5$ kN)`, u: 'kN/cm²', a: 0.569, bay: [[0.43, 'Bạn dùng Sf. Tại trục trung hòa phải dùng Sx = 927.'], [1.707, 'Bạn dùng V = 1,5P. Tại C, V = 0,5P.']], tol: 0.03, goi: R`$S_x=700+0,6\cdot55^2/8=926,9$` },
    { n: R`$\sigma_{td}$`, u: 'kN/cm²', a: 12.17, tol: 0.006, bay: [[12.59, 'σtd tính ở chỗ giáp cánh–bụng: σ₁ = M/Ix · hw/2 = 12,15.']], goi: R`$\sigma_1=12,15$; $\tau_1=0,43$` },
    { n: 'Kết luận', chon: DAT, a: 0 }],
  giai: R`$M_C=35\cdot12/2=210$ kN·m; $V_C=17,5$ kN.<br>$\sigma=21000/1667,5=12,59\le18,86$; $\tau=\dfrac{17,5\cdot926,9}{47523\cdot0,6}=0,57\le10,94$;<br>$\sigma_1=\dfrac{21000\cdot27,5}{47523}=12,15$; $\tau_1=\dfrac{17,5\cdot700}{47523\cdot0,6}=0,43$; $\sigma_{td}=12,17\le21,69$. <b>Đạt.</b>` },

d1c12: { ten: 'Đề thầy dặn, câu 1.2: điểm giằng', nguon: 'Đề 251230', diem: 1.5, dang: ['giang'], phut: 7, hinh: ['de1dam.svg'],
  de: R`Dầm trên, tải đặt ở cánh trên, $b_f=250$, $t_f=10$, $h=570$. Có được bỏ qua kiểm tra ổn định tổng thể không? Nếu không, bố trí giằng.`,
  hoi: [{ n: R`$[l_0/b_f]$`, u: '', a: 17.29, bay: [[20.13, 'Bạn dùng dòng uốn thuần túy. Tải ở cánh trên thì dùng dòng 0,35 và 0,76.']], goi: R`$b_f/t_f=25$; $b_f/h_{fk}=25/56$; $\sqrt{E/f}=31,66$` },
    { n: R`$l_{0,max}$`, u: 'm', a: 4.32, bay: [[432, 'Đổi ra mét.']], goi: R`$17,29\cdot0,25$` },
    { n: 'Nhịp 12 m chưa có giằng thì', chon: ['Được bỏ qua', 'Phải thêm giằng'], a: 1 },
    { n: 'Số điểm giằng trung gian ít nhất', u: 'điểm', a: 2, tol: 0, bay: [[3, 'Giằng tại B, C, D cũng đúng, nhưng ít nhất chỉ cần 2 (4 + 4 + 4 m).'], [1, 'Một giằng cho khoang 6 m > 4,32 m.']], goi: R`$12/4,32=2,8$ nên cần 3 khoang.` }],
  giai: R`$[l_0/b_f]=[0,35+0,0032\cdot25+(0,76-0,5)\cdot25/56]\cdot31,66=17,3$; $l_{0,max}=4,3$ m $<12$ m: phải giằng. Hai điểm chia 4 + 4 + 4 m, hoặc ba điểm tại B, C, D ($l_0=3$ m). Phương án 4 + 4 + 4 không trùng B, C, D nên <b>phải vẽ hình</b>.` },

d1c13: { ten: 'Đề thầy dặn, câu 1.3: chọn chỗ nối', nguon: 'Đề 251230', diem: 1, dang: ['vitri'], phut: 5, hinh: ['hDamP.svg'],
  de: 'Khổ thép tấm 1,5 m × 6 m. Chọn cách chia dầm 12 m hợp lý nhất.',
  hoi: [{ n: 'Cách chia', chon: ['6 + 6 m', '3 + 6 + 3 m', '2 + 8 + 2 m', '0,5 + 6 + 5,5 m'], a: 1, sai: ['Rơi đúng C, nơi M lớn nhất.', '', 'Đoạn giữa 8 m dài hơn khổ thép 6 m.', 'Mối nối sát gối và không đối xứng.'] },
    { n: R`$M$ tại mối nối`, u: 'kN·m', a: 157.5, goi: R`$\frac38PL$` },
    { n: 'Bằng bao nhiêu phần trăm Mmax', u: '%', a: 75, goi: '157,5 / 210' }],
  giai: R`3 + 6 + 3 m: nối tại B và D, $M=\frac38\cdot35\cdot12=157,5$ kN·m, bằng 75% $M_{max}$, đoạn giữa vừa khổ 6 m. Muốn tránh điểm đặt lực: 3,5 + 5 + 3,5 m ($M=166,3$ kN·m, $V=17,5$ kN), có vẽ hình.` },

d1c14: { ten: 'Đề thầy dặn, câu 1.4: bu lông bản cánh', nguon: 'Đề 251230', diem: 2, dang: ['blcanh'], phut: 10, hinh: ['hNoi.svg'],
  de: R`Nối tại B ($M=157,5$ kN·m). Bản ghép cánh −510×250×10, mỗi bên 6 bu lông M20 cấp 8.8: $f_{vb}=32$, $f_{cb}=39,5$, $\gamma_b=0,9$, $A=3,14$ cm². $h=570$, $t_f=10$ mm.`,
  hoi: [{ n: R`$N_f$ (cánh chịu hết $M$)`, u: 'kN', a: 281.25, chap: [[271.55, 'Theo tay đòn của slide (h + tbn).'], [232, 'Theo tỉ lệ độ cứng If/Ix, cách 1 của file ôn tập.'], [276.3, 'Tay đòn h = 57 cm.']], bay: [[2.8125, 'Quên đổi M ra kN·cm.']], goi: R`$15750/(57-1)$` },
    { n: 'Lực trên 1 bu lông', u: 'kN', a: 46.9, bay: [[23.4, 'Chia cho 12 là đếm cả hai bên mối nối. Chỉ tính một bên: 6.']], chap: [[38.7, 'Theo tỉ lệ độ cứng.'], [45.26, 'Theo tay đòn slide.']], goi: 'Chia 6.' },
    { n: R`$[N]_{vb}$`, u: 'kN', a: 90.4, chap: [[81.39, 'Có nhân thêm γc = 0,9 như file ôn tập.']], bay: [[180.9, 'nv = 2 chỉ khi có bản ghép hai mặt. Ở cánh chỉ một mặt cắt.']], goi: R`$0,9\cdot3,14\cdot32\cdot1$` },
    { n: R`$[N]_{cb}$`, u: 'kN', a: 71.1, chap: [[63.99, 'Có nhân thêm γc = 0,9 như file ôn tập.']], bay: [[142.2, 'Tổng bề dày trượt về một phía chỉ là 1 cm.']], goi: R`$0,9\cdot2\cdot1\cdot39,5$` },
    { n: 'Kết luận', chon: DAT, a: 0 }],
  giai: R`$N_f=15750/56=281,3$ kN; $N_1=281,3/6=46,9$ kN. $[N]_{vb}=90,4$; $[N]_{cb}=71,1$ kN. $46,9\le71,1$: <b>đạt</b>. File ôn tập nhân thêm $\gamma_c=0,9$: 64,0 kN, vẫn đạt.` },

d1c2: { ten: 'Đề thầy dặn, câu 2: hai thanh dàn ống', nguon: 'Đề 251230', diem: 3, dang: ['nen', 'keo'], phut: 14, hinh: ['hDanThay.svg'],
  de: R`$s=3,5$ m, $P=45$ kN. Mọi nút đều được giằng. Bản mã 6 mm. Ống D-108×5: $A=16,18$ cm², $i=3,646$ cm. $\gamma_cf=18,86$ kN/cm². Kiểm tra BB′ và CD.`,
  hoi: [{ n: R`$\lambda$ của BB′`, u: '', a: 96, goi: R`$l_{ox}=l_{oy}=350$ cm` },
    { n: R`$\bar\lambda$`, u: '', a: 3.032, goi: R`$96\sqrt{20,952/21000}$` },
    { n: R`$\varphi$`, u: '', a: 0.617, tol: 0.012, bay: [[0.697, 'Đó là công thức bản 2024 trong file ôn tập. Thầy yêu cầu bản 2012.']], goi: R`Nhánh $2,5<\bar\lambda\le4,5$` },
    { n: R`$\sigma$ của BB′ ($N=4P$)`, u: 'kN/cm²', a: 18.03, bay: [[11.12, 'Chưa chia cho φ.']], goi: R`$180/(0,617\cdot16,18)$` },
    { n: 'BB′', chon: DAT, a: 0 },
    { n: R`$A_n$ của CD`, u: 'cm²', a: 15.58, tol: 0.004, bay: [[15.88, 'Ống bị xẻ hai rãnh nên phải trừ 2 lần.'], [16.18, 'Chưa trừ rãnh xẻ lồng bản mã.']], goi: R`$A-2t\,t_{bm}$` },
    { n: R`$\sigma$ của CD`, u: 'kN/cm²', a: 11.55, tol: 0.012, goi: R`$180/15,58$` },
    { n: 'CD', chon: DAT, a: 0 }],
  giai: R`BB′: $\lambda=350/3,646=96\le120$; $\bar\lambda=3,032$; $\varphi=0,617$; $\sigma=\dfrac{180}{0,617\cdot16,18}=18,0\le18,86$. <b>Đạt</b>, khá sát.<br>CD: $A_n=16,18-2\cdot0,5\cdot0,6=15,58$; $\sigma=11,55\le18,86$; $\lambda=96\le400$. <b>Đạt.</b>` },

d1nl: { ten: 'Tự tìm nội lực dàn thầy dặn', nguon: 'từ đề 251230', dang: ['nldan'], phut: 10, hinh: ['hDanThay.svg'],
  de: R`Che các số trên hình. $P=45$ kN, chiều cao dàn $s/2$. Nhập độ lớn (không dấu).`,
  hoi: [{ n: 'Phản lực tại E', u: 'kN', a: 90, goi: '4P chia đôi' },
    { n: 'Cánh trên BB′ (nén)', u: 'kN', a: 180, goi: R`Cắt, lấy mômen quanh C: $(2P\cdot2s-P\cdot1,5s-P\cdot0,5s)/(s/2)$` },
    { n: 'Cánh dưới CD (kéo)', u: 'kN', a: 180, goi: R`Mômen quanh B: $(2P\cdot1,5s-P\cdot s)/(s/2)$` },
    { n: 'Thanh xiên EA (nén)', u: 'kN', a: 127.3, bay: [[90, 'Thanh nghiêng 45°: chia cho sin 45°.']], goi: R`$2P/\sin45^\circ$` }],
  giai: R`$R=2P=90$. BB′: $M_C=2Ps$, chia $s/2$ được $4P=180$ (nén). CD: $M_B=2Ps$ nên cũng $4P$ (kéo). EA: $2\sqrt2P=127,3$ (nén).` },

d3c1: { ten: 'Đề CEAC câu 1: công xôn, bài ngược', nguon: 'Đề CEAC', diem: 3, dang: ['ben', 'vong'], phut: 12, hinh: ['ceac1.svg'],
  de: R`Công xôn $L=1,5$ m, 2C20 ghép hộp: $W_{x1}=152$ cm³, $I_{x1}=1520$ cm⁴. $\gamma_cf=18,86$; $\gamma=1,3$; $[\Delta/L]=1/200$; $\Delta=q_nL^4/(8EI)$. Tìm $[q_n]$.`,
  hoi: [{ n: R`$[q_n]$ theo bền`, u: 'kN/m', a: 39.2, bay: [[50.96, 'Đó là tải tính toán. Chia thêm 1,3 để ra tải tiêu chuẩn.'], [0.392, 'Đổi ra kN/m: nhân 100.'], [19.6, 'Có hai thanh C: W = 2·152 = 304.']], goi: R`$q=2W\gamma_cf/L^2$ rồi chia 1,3` },
    { n: R`$[q_n]$ theo võng`, u: 'kN/m', a: 75.7, bay: [[58.2, 'Võng dùng tải tiêu chuẩn, không chia 1,3.'], [0.757, 'Đổi ra kN/m.'], [37.8, 'I = 2·1520.']], goi: R`$8EI/(200L^3)$` },
    { n: 'Điều kiện khống chế', chon: ['Bền', 'Độ võng'], a: 0 }],
  giai: R`$W=304$, $I=3040$. Bền: $q=\dfrac{2\cdot304\cdot18,86}{150^2}=0,51$ kN/cm, $[q_n]=51/1,3=39,2$ kN/m. Võng: $\dfrac{8\cdot21000\cdot3040}{200\cdot150^3}=0,757$ kN/cm $=75,7$ kN/m. <b>Bền khống chế.</b>` },

d3c2: { ten: 'Đề CEAC câu 2.1, 2.2: hai kiểu đường hàn hộp', nguon: 'Đề CEAC', diem: 2, dang: ['handd', 'hangoc'], phut: 14, hinh: ['ceac2.svg'],
  de: R`Công xôn hộp 200×300×8 ($W=658,5$, $I=9877$, $S_x=394,9$), $L=1,5$ m, $q=1,2\cdot40=48$ kN/m, CCT34, $\gamma_cf=18,86$. Hàn đối đầu cách ngàm 0,5 m; hàn góc $h_f=9$ mm tại ngàm, giả thiết N42.`,
  hoi: [{ n: R`Đối đầu: $\sigma$`, u: 'kN/cm²', a: 3.64, bay: [[8.2, 'Mối hàn cách đầu tự do 1 m nên M = 48·1²/2 = 24 kN·m.']], goi: R`$M=2400$ kN·cm` },
    { n: R`Đối đầu: giới hạn $0,85\gamma_cf$`, u: 'kN/cm²', a: 16.03, goi: '0,85·18,86' },
    { n: R`Hàn góc: $W_w$`, u: 'cm³', a: 744, tol: 0.03, goi: R`$l_n=19$, $l_{\text{đ}}=29$; $I_w=\frac{2\cdot0,9\cdot29^3}{12}+2\cdot19\cdot0,9\cdot15,45^2$; $y_{max}=15,9$` },
    { n: R`Hàn góc: $\tau$`, u: 'kN/cm²', a: 7.31, tol: 0.03, goi: R`$M=5400$, $V=72$, $A_w=86,4$` },
    { n: R`Giới hạn $\gamma_c(\beta f_w)_{min}$`, u: 'kN/cm²', a: 11.34, bay: [[12.6, 'Chưa nhân γc = 0,9.']], goi: '0,9·12,6' },
    { n: 'Kết luận cả hai', chon: DAT, a: 0 }],
  giai: R`Đối đầu: $M=24$ kN·m, $\sigma=2400/658,5=3,64\le16,03$; $\tau=\dfrac{48\cdot394,9}{9877\cdot1,6}=1,20\le10,94$.<br>Hàn góc: $M=54$ kN·m, $V=72$ kN; $A_w=86,4$; $I_w=11824$; $W_w=744$; $\tau=\sqrt{7,26^2+0,83^2}=7,31\le11,34$. <b>Đạt.</b>` },

d3c23: { ten: 'Đề CEAC câu 2.3: mặt bích 12 bu lông', nguon: 'Đề CEAC', diem: 2, dang: ['bich'], phut: 10, hinh: ['ceac3.svg'],
  de: R`$M=54$ kN·m, $V=72$ kN, 12 bu lông d16 cấp 4.6 (giả thiết): $A_{bn}=1,57$, $f_{tb}=17$. Hai hàng ngoài mỗi hàng 4 cái, hai hàng giữa mỗi hàng 2 cái, các hàng cách nhau 150 mm.`,
  hoi: [{ n: R`$\sum h_i^2$`, u: 'cm²', a: 3150, bay: [[10800, 'Theo slide, tổng lấy theo hàng, chưa nhân số bu lông.']], goi: R`$h=45;30;15$` },
    { n: 'Lực 1 bu lông hàng trên cùng', u: 'kN', a: 19.3, goi: R`$5400\cdot45/(4\cdot3150)$` },
    { n: 'Lực 1 bu lông hàng thứ hai', u: 'kN', a: 25.7, bay: [[12.86, 'Hàng này chỉ có 2 bu lông.']], goi: R`$5400\cdot30/(2\cdot3150)$` },
    { n: R`$[N]_{tb}$`, u: 'kN', a: 26.7, chap: [[24.02, 'Tập CEAC có nhân γb = 0,9; slide không nhân.']], goi: '1,57·17' },
    { n: 'Kết luận (theo slide)', chon: DAT, a: 0 }],
  giai: R`$\sum h^2=45^2+30^2+15^2=3150$. Hàng 1: 19,3 kN; <b>hàng 2: 25,7 kN</b> $\le26,7$. Cắt: $72/12=6\le27,1$ kN. <b>Đạt</b>, sát giới hạn.` },

d3c3: { ten: 'Đề CEAC câu 3: thanh cánh d–e', nguon: 'Đề CEAC', diem: 3, dang: ['nen'], phut: 14, hinh: ['ceac4.svg'],
  de: R`2L125×10: $A_1=24,33$; $i_x=3,85$; $z_0=3,45$ cm. $N_{de}=-498$, $N_{cd}=-448$ kN. Giằng tại a, c, e, h, g, f. Bản mã 12 mm. Mỗi khoang cánh dài 3,01 m. $\gamma_cf=18,86$.`,
  hoi: [{ n: R`$l_{oy}$`, u: 'cm', a: 587, tol: 0.008, bay: [[301, 'Nút d không được giằng, nên l₁ là từ c đến e.'], [602, 'An toàn hơn, nhưng N hai khoang khác nhau nên được nhân (0,75 + 0,25·448/498).']], goi: R`$(0,75+0,25\frac{448}{498})\cdot602$` },
    { n: R`$i_y$`, u: 'cm', a: 5.59, bay: [[5.17, 'Cộng thêm nửa bề dày bản mã: 0,6 cm.']], goi: R`$\sqrt{3,85^2+(3,45+0,6)^2}$` },
    { n: R`$\lambda_{max}$`, u: '', a: 105, bay: [[78.2, 'Đó là λx. Phương y lớn hơn.']], goi: R`$587/5,59$` },
    { n: R`$\varphi$`, u: '', a: 0.558, tol: 0.015, goi: R`$\bar\lambda=3,317$` },
    { n: R`$\sigma$`, u: 'kN/cm²', a: 18.34, tol: 0.015, bay: [[36.7, 'Quên nhân đôi: A = 2·24,33.']], goi: R`$498/(0,558\cdot48,66)$` },
    { n: 'Kết luận', chon: DAT, a: 0 }],
  giai: R`$l_{ox}=301$; $l_{oy}=0,975\cdot602=587$ cm. $\lambda_x=78,2$; $\lambda_y=105,0\le120$. $\bar\lambda=3,317$; $\varphi=0,558$; $\sigma=18,3\le18,86$. <b>Đạt.</b> Nếu lấy $l_{oy}=602$ thì $\sigma\approx18,9$, không đạt: phải ghi rõ công thức.` },

d4c1: { ten: 'Đề HK211DT câu 1: bền công xôn', nguon: 'Đề HK211DT', diem: 3, dang: ['ben'], phut: 12, hinh: ['hk211-c1.png'],
  de: R`Công xôn I600×250×8×12, 4 m, $q_{tt}=30$ kN/m. $f=21$, $f_v=12,18$, $\gamma_c=0,9$. Kiểm tra bền tại ngàm.`,
  hoi: [{ n: R`$M$ tại ngàm`, u: 'kN·m', a: 240, bay: [[60, 'Công xôn: M = qL²/2, không phải qL²/8.']], goi: R`$qL^2/2$` },
    { n: R`$W_x$`, u: 'cm³', a: 2153.6, goi: R`$h_w=57,6$; $I_x=64609$` },
    { n: R`$\sigma$`, u: 'kN/cm²', a: 11.14, goi: R`$24000/2153,6$` },
    { n: R`$\tau$`, u: 'kN/cm²', a: 2.82, bay: [[2.05, 'Bạn dùng Sf; τ lớn nhất dùng Sx = 1214.']], goi: R`$V=120$; $S_x=1213,8$` },
    { n: R`$\sigma_{td}$`, u: 'kN/cm²', a: 11.27, tol: 0.008, goi: R`$\sigma_1=10,70$; $\tau_1=2,05$` },
    { n: 'Kết luận', chon: DAT, a: 0 }],
  giai: R`$M=240$ kN·m; $V=120$ kN. $\sigma=11,14\le18,9$; $\tau=2,82\le10,96$; $\sigma_{td}=\sqrt{10,70^2+3\cdot2,05^2}=11,27\le21,74$. <b>Đạt.</b>` },

d4c2: { ten: 'Đề HK211DT câu 2: thanh EF và IH', nguon: 'Đề HK211DT', diem: 3, dang: ['nen', 'keo'], phut: 14, hinh: ['hk211-dan.png'],
  de: R`2L80×8: $A_1=12,3$; $I_x=72,2$; $z_0=2,26$; bản mã 8 mm. EF nén 230 kN, IH kéo 290 kN. Giằng tại A, B, D, F, G, I, H. $\gamma_cf=18,9$.`,
  hoi: [{ n: R`$l_{oy}$ của EF`, u: 'cm', a: 400, bay: [[200, 'E không có trong danh sách giằng: lấy từ D đến F.']], goi: 'Hai khoang có lực bằng nhau nên không giảm.' },
    { n: R`$i_y$`, u: 'cm', a: 3.6, goi: R`$\sqrt{72,2/12,3+(2,26+0,4)^2}$` },
    { n: R`$\varphi$`, u: '', a: 0.52, tol: 0.015, goi: R`$\lambda_y=111,2$; $\bar\lambda=3,516$` },
    { n: R`$\sigma_{EF}$`, u: 'kN/cm²', a: 17.97, tol: 0.015, goi: R`$230/(0,520\cdot24,6)$` },
    { n: R`$\sigma_{IH}$`, u: 'kN/cm²', a: 11.79, goi: '290/24,6' },
    { n: 'Kết luận cả hai', chon: DAT, a: 0 }],
  giai: R`EF: $l_{ox}=200$, $l_{oy}=400$; $\lambda_y=111,2\le120$; $\varphi=0,520$; $\sigma=18,0\le18,9$. IH: $\sigma=11,8\le18,9$; $\lambda=165\le400$. <b>Đạt.</b>` },

d4c3a: { ten: 'Đề HK211DT câu 3a: hai đường hàn đứng', nguon: 'Đề HK211DT', diem: 2, dang: ['hangoc'], phut: 8, hinh: ['hk211-c3.png'],
  de: R`Hai đường hàn góc dài 330 mm, $h_f=8$ mm, N42, CCT34, $\gamma_c=1$. $M=30$ kN·m, $V=200$ kN.`,
  hoi: [{ n: R`$l_w$`, u: 'cm', a: 32, tol: 0, bay: [[33, 'Trừ 1 cm cho hai đầu đường hàn.']], goi: '33 − 1' },
    { n: R`$W_w$`, u: 'cm³', a: 273.1, bay: [[136.5, 'Có hai đường hàn.']], goi: R`$2\cdot0,8\cdot32^2/6$` },
    { n: R`$\tau$`, u: 'kN/cm²', a: 11.66, bay: [[14.89, 'Cộng theo véc-tơ, không cộng thẳng.']], goi: R`$\sqrt{10,99^2+3,91^2}$` },
    { n: R`$(\beta f_w)_{min}$`, u: 'kN/cm²', a: 12.6, bay: [[15.3, 'Lấy số nhỏ hơn: 0,7·18 = 12,6.'], [18, 'Nhân βf = 0,7.']], goi: 'min(0,7·18; 0,45·34)' },
    { n: 'Kết luận', chon: DAT, a: 0 }],
  giai: R`$A_w=51,2$; $W_w=273,1$. $\tau=\sqrt{(3000/273,1)^2+(200/51,2)^2}=11,66\le12,6$. <b>Đạt.</b>` },

d4c3b: { ten: 'Đề HK211DT câu 3b: 6 bu lông mặt bích', nguon: 'Đề HK211DT', diem: 2, dang: ['bich'], phut: 9, hinh: ['hk211-c3.png'],
  de: R`6 bu lông d20 cấp 4.6 (3 hàng, mỗi hàng 2), các hàng cách 215 mm. $M=30$ kN·m, $V=200$ kN. $A=3,14$; $A_{bn}=2,45$; $f_{vb}=15$; $f_{cb}=39,5$; $f_{tb}=17$; $\gamma_b=0,9$; bản mỏng nhất 10 mm.`,
  hoi: [{ n: R`$N_1$ hàng trên cùng`, u: 'kN', a: 27.9, bay: [[55.8, 'Chia cho 2 bu lông của hàng.'], [69.8, 'Tâm quay ở hàng dưới cùng, không phải ở giữa.']], goi: R`$h=43;21,5$; $\sum h^2=2311$` },
    { n: R`$[N]_{tb}$`, u: 'kN', a: 41.65, bay: [[53.4, 'Kéo dùng Abn = 2,45.']], goi: '2,45·17' },
    { n: R`$V/n$`, u: 'kN', a: 33.3, goi: '200/6' },
    { n: R`$[N]_{vb}$`, u: 'kN', a: 42.4, bay: [[33.1, 'Cắt dùng A = 3,14.']], goi: '0,9·3,14·15' },
    { n: 'Kết luận', chon: DAT, a: 0 }],
  giai: R`$N_1=\dfrac{3000\cdot43}{2\cdot2311}=27,9\le41,7$. Cắt: $33,3\le\min(42,4;\ 0,9\cdot2\cdot1\cdot39,5=71,1)$. <b>Đạt.</b>` },

d5c2: { ten: 'Đề 08/8/2021 câu 2: chiều dài hàn và tìm d', nguon: 'Đề 08/8/2021', diem: 3, dang: ['hangoc', 'blcanh'], phut: 14, hinh: ['ck2108-lk.png'],
  de: R`I350×250×10×12, $N=250$ kN, $M=175$ kN·m. Bản cánh 12 mm: nửa trên 8 bu lông 8.8 mỗi cánh, nửa dưới hàn góc $h_f=10$ hai mép. CCT34, $\gamma_c=\gamma_b=0,9$, $(\beta f_w)_{min}=12,6$.`,
  hoi: [{ n: 'Lực lớn nhất trên một bản cánh', u: 'kN', a: 642.8, bay: [[517.8, 'Còn lực dọc: cộng N/2 = 125.'], [767.8, 'Mỗi cánh chỉ nhận N/2.']], chap: [[625, 'Tay đòn h = 35 cm.']], goi: R`$\frac{250}2+\frac{17500}{35-1,2}$` },
    { n: R`$\sum l_w$ mỗi cánh`, u: 'cm', a: 56.7, tol: 0.03, goi: R`$642,8/(1\cdot0,9\cdot12,6)$` },
    { n: R`Chiều dài $L_w$ chọn cho mỗi mép`, u: 'cm', a: 30, tol: 0.021, bay: [[57, 'Chia cho hai mép.'], [28.3, 'Cộng thêm 1 cm rồi làm tròn lên.']], goi: '56,7/2 + 1' },
    { n: 'd tính được', u: 'cm', a: 1.88, tol: 0.03, goi: R`$N_1=80,3$; cắt $\sqrt{\frac{4\cdot80,3}{\pi\cdot32\cdot0,9}}$; ép mặt $\frac{80,3}{0,9\cdot39,5\cdot1,2}$` },
    { n: 'Chọn bu lông', chon: ['M16', 'M18', 'M20', 'M24'], a: 2 }],
  giai: R`$N_f=125+517,8=642,8$ kN. (a) $\sum l_w=56,7$ cm, mỗi mép $28,4+1$, lấy <b>30 cm</b>. (b) $N_1=642,8/8=80,3$ kN: cắt $d\ge1,88$; ép mặt $d\ge1,88$ cm. Chọn <b>M20</b>.` },

vd01: { ten: 'VD01: hàn sống và mép 2L50×5', nguon: 'VDChuong7, có đáp án', dang: ['hangoc'], phut: 6, hinh: ['vd01.png'],
  de: R`2L50×5 kéo $N=200$ kN, N42, CCT34, $h_f=6$ mm, $\gamma_c=1$.`,
  hoi: [{ n: 'Đường hàn sống, L tính được', u: 'cm', a: 10.26, chap: [[11, 'Đã làm tròn lên.']], bay: [[19.5, 'Có hai thanh L: chia 2.'], [9.26, 'Cộng thêm 1 cm.']], goi: R`$\frac{0,7\cdot200}{2\cdot0,6\cdot12,6}+1$` },
    { n: 'Đường hàn mép, L tính được', u: 'cm', a: 4.97, goi: R`$\frac{0,3\cdot200}{2\cdot0,6\cdot12,6}+1$` }],
  giai: R`Sống 10,3 cm, chọn 11 cm. Mép 4,97 cm, chọn 5 cm. Khớp đáp án gốc.` },

d5c1: { ten: 'Đề 08/8/2021 câu 1: cột 2I300 ghép', nguon: 'Đề 08/8/2021', dang: [], phut: 12, hinh: [],
  de: R`Hai I300 ($A_1=46,5$; $I_x=7080$; $I_y=337$) cách tâm 400 mm, nối bằng bản bụng dày 10 mm, $h_0=39,35$ cm. $H=7$ m, hai đầu khớp. $f=21$, $\gamma_c=0,95$.`,
  hoi: [{ n: R`$i_{min}$`, u: 'cm', a: 10.34, bay: [[18.0, 'Đó là trục lớn hơn.']], goi: R`$A=132,35$; $I=2\cdot7080+3=14163$` },
    { n: R`$\lambda_{max}$`, u: '', a: 67.7, goi: '700/10,34' }, { n: R`$\varphi$`, u: '', a: 0.789, tol: 0.012, goi: R`$\bar\lambda=2,14$` },
    { n: R`$[N]$`, u: 'kN', a: 2083, goi: R`$\varphi A\cdot0,95\cdot21$` }],
  giai: R`Trục giữa hai nhánh $I=42952$, $i=18,0$; trục kia $i=10,34$. $\lambda=67,7$; $\varphi=0,789$; $[N]=2083$ kN.` },
d2c21: { ten: 'Đề 23/12/2021 câu 2.1: cột ống', nguon: 'Đề 23/12/2021', dang: [], phut: 8, hinh: ['ck2112-ong.png'],
  de: R`Ống D200×10, CCT42 ($f=24,5$), $H=6$ m, hai đầu khớp, $N=800$ kN, $\gamma_c=0,95$.`,
  hoi: [{ n: R`$i$`, u: 'cm', a: 6.73, goi: R`$\sqrt{20^2+18^2}/4$` }, { n: R`$\varphi$`, u: '', a: 0.617, tol: 0.012, goi: R`$\lambda=89,2$; $\bar\lambda=3,047$` },
    { n: R`$\sigma$`, u: 'kN/cm²', a: 21.72, tol: 0.015, goi: R`$800/(0,617\cdot59,69)$` }, { n: 'Kết luận', chon: DAT, a: 0 }],
  giai: R`$A=59,69$; $i=6,73$; $\lambda=89,2$; $\varphi=0,617$; $\sigma=21,7\le23,28$. <b>Đạt.</b>` },

/* Đề 2 (chỉ dùng cho thi thử) */
d2c11: { ten: 'Câu 1.1: bền giữa nhịp và gối', nguon: 'Đề 23/12/2021', diem: 2, dang: ['ben'], phut: 14, hinh: ['ck2112-dam.png'],
  de: R`Dầm đơn giản $L=10$ m, $q^c=30$ kN/m, $\gamma_Q=1,2$. Hai bụng 630×6, cánh 260×10, $h=650$. CCT42: $f=24,5$, $f_v=0,58f$, $\gamma_c=0,9$.`,
  hoi: [{ n: R`$I_x$`, u: 'cm⁴', a: 78257, bay: [[65754, 'Dầm có hai bụng.']], goi: '' }, { n: R`$\sigma$ giữa nhịp`, u: 'kN/cm²', a: 18.69, bay: [[15.57, 'Bền dùng tải tính toán q = 36.']], goi: '' },
    { n: R`$\tau$ tại gối`, u: 'kN/cm²', a: 2.74, bay: [[5.47, 'Bề dày bụng là 2·0,6.']], goi: '' }, { n: 'Kết luận', chon: DAT, a: 0 }],
  giai: R`$q=36$; $M=450$ kN·m; $V=180$ kN; $I=78257$; $W=2407,9$; $S_x=1427$. $\sigma=18,69\le22,05$; $\tau=\dfrac{180\cdot1427}{78257\cdot1,2}=2,74\le12,79$. <b>Đạt.</b>` },
d2c12: { ten: 'Câu 1.2: độ võng', nguon: 'Đề 23/12/2021', diem: 1, dang: ['vong'], phut: 5, hinh: [],
  de: R`Kiểm tra độ võng, $[\Delta/L]=1/400$.`, hoi: [{ n: 'Δ/L bằng 1 chia cho', u: '', a: 421, tol: 0.015, bay: [[350.6, 'Bạn dùng q = 36. Võng dùng tải tiêu chuẩn 30.']], goi: '' }, { n: 'Kết luận', chon: DAT, a: 0 }],
  giai: R`$\dfrac\Delta L=\dfrac{5\cdot0,30\cdot1000^3}{384\cdot21000\cdot78257}=\dfrac1{421}\le\dfrac1{400}$. <b>Đạt.</b>` },
d2c13: { ten: 'Câu 1.3: đường kính bu lông mặt bích', nguon: 'Đề 23/12/2021', diem: 1, dang: ['bich'], phut: 9, hinh: ['ck2112-dam.png'],
  de: R`Nối dầm cách gối 4 m, bu lông 8.8 ($f_{tb}=40$). Bảy hàng cách 125 mm; hàng trên và dưới cùng 3 cái, các hàng giữa 2 cái.`,
  hoi: [{ n: R`$M$ tại mối nối`, u: 'kN·m', a: 432, goi: '' }, { n: 'Lực kéo lớn nhất trên 1 bu lông', u: 'kN', a: 94.9, bay: [[76, 'Hàng 2 chỉ có 2 cái nên chịu lực lớn hơn hàng 1.']], goi: '' }, { n: 'Chọn', chon: ['M16', 'M20', 'M24', 'M30'], a: 1 }],
  giai: R`$M=180\cdot4-36\cdot8=432$; $h=12,5\ldots75$; $\sum h^2=14219$. Hàng 1: 76,0; hàng 2: <b>94,9 kN</b>. $A_{bn}\ge2,37$ → <b>M20</b> (2,45).` },
d2c22: { ten: 'Câu 2.2: hàn đối đầu quanh ống', nguon: 'Đề 23/12/2021', diem: 1, dang: ['handd'], phut: 4, hinh: ['ck2112-ong.png'],
  de: R`Ống D200×10 nén $N=800$ kN, hàn đối đầu quanh chu vi. $f=24,5$, $\gamma_c=0,9$.`,
  hoi: [{ n: R`$\sigma$`, u: 'kN/cm²', a: 13.4, goi: '' }, { n: R`Giới hạn $\gamma_cf_w$`, u: 'kN/cm²', a: 22.05, chap: [[18.74, 'Dùng 0,85f là thiên an toàn; chịu nén được lấy f.']], goi: '' }, { n: 'Kết luận', chon: DAT, a: 0 }],
  giai: R`$A_w=59,69$; $\sigma=13,40\le22,05$. <b>Đạt.</b>` },
d2c31: { ten: 'Câu 3.1: nội lực AC và AO', nguon: 'Đề 23/12/2021', diem: 1, dang: ['nldan'], phut: 6, hinh: ['ck2112-dan.png'],
  de: 'Nhập độ lớn theo số lần P.', hoi: [{ n: 'AC (nén)', u: '× P', a: 4.243, bay: [[4.95, 'Quên trừ P/2 truyền xuống nút A từ thanh AB.']], goi: '' }, { n: 'AO (kéo)', u: '× P', a: 3, bay: [[3.5, 'Quên trừ P/2.']], goi: '' }],
  giai: R`$R_A=3,5P$, trừ $P/2$ còn $3P$. AC nghiêng 45°: $3\sqrt2P$; AO: $3P$.` },
d2c32: { ten: 'Câu 3.2: kiểm tra AC và AO', nguon: 'Đề 23/12/2021', diem: 2, dang: ['nen', 'keo'], phut: 12, hinh: [],
  de: R`$P=400$ kN. AC: 2L100×10 ($A_1=19,2$; $I=177$; $C=2,82$), dài 282,8 cm. AO: 2L75×6 ($A_1=8,73$). Mọi nút được giằng. $\gamma_cf=0,95\cdot24,5=23,28$.`,
  hoi: [{ n: R`$\lambda_{max}$ của AC`, u: '', a: 93.2, goi: '' }, { n: R`$[N]$ của AC`, u: 'kN', a: 526, tol: 0.02, goi: '' }, { n: 'AC', chon: DAT, a: 1 }, { n: R`$[N]$ của AO`, u: 'kN', a: 406, goi: '' }, { n: 'AO', chon: DAT, a: 1 }],
  giai: R`AC: $i_x=3,04$; $\lambda_x=93,2$; $\bar\lambda=3,182$; $\varphi=0,589$; $[N]=526<1697$. AO: $[N]=17,46\cdot23,28=406<1200$. <b>Cả hai không đạt.</b>` }
};
const THI = {
  de2: { ten: 'Thi cuối kỳ 23/12/2021', phut: 50, ghi: 'Bỏ ý 2.1 về cột nên còn 8 điểm. Nên làm đề này.', bai: ['d2c11', 'd2c12', 'd2c13', 'd2c22', 'd2c31', 'd2c32'] },
  de4: { ten: 'Đề HK211DT', phut: 60, ghi: 'Trọn 10 điểm, đủ dầm, dàn, liên kết. Trùng bài luyện ở các bước trước.', bai: ['d4c1', 'd4c2', 'd4c3a', 'd4c3b'] },
  de3: { ten: 'Đề CEAC', phut: 60, ghi: 'Trọn 10 điểm. Trùng bài luyện ở các bước trước.', bai: ['d3c1', 'd3c2', 'd3c23', 'd3c3'] }
};
const GOC = [['Đề thi', [['CEAC_KCT1_CK_211223.pdf', 'Đề 23/12/2021'], ['CEAC_KCT1_CK_HK211DT.pdf', 'Đề HK211DT'], ['CEAC_KCT1_CK_210808.pdf', 'Đề 08/8/2021']]],
  ['Bài tập có liên quan', [['CEAC_KCT1__Ex03_221.pdf', 'Ex03 · dầm'], ['CEAC_KCT1__EX05.pdf', 'Ex05 · dàn'], ['CEAC_KCT1__Ex05-LKHan.pdf', 'Ex05 · liên kết hàn'], ['CEAC_KCT1__VDChuong7_02.pdf', 'Ví dụ chương 7, có lời giải'], ['Chapt V - Steel Truss Design Practices.pdf', 'Bài mẫu dàn'], ['Chapt VI - Connection Design Practices.pdf', 'Bài mẫu liên kết']]],
  ['Slide', [['Chapter 4 - Steel beam.pdf', 'Slide dầm'], ['Chapter 5 - Steel truss.pdf', 'Slide dàn'], ['Chapter 6 - Connetion.pdf', 'Slide liên kết']]]];
g.DL = { DE, DANG, NHOM, CHEDO, BUOC, PHU, THE, BAI, THI, GOC };
if (typeof module !== 'undefined') module.exports = g.DL;
})(typeof window !== 'undefined' ? window : globalThis);
