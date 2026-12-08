# BK-Steel Sprint — Web App Ôn thi Tự luận Kết cấu Thép (HCMUT · CI2133)

> **Mốc thi mục tiêu:** 23/12 · **Lộ trình:** 5 tốc độ linh hoạt (Chậm & chắc → One Night) · **Chuẩn đề cương:** 7 Chương `CI2133` — Khoa Kỹ thuật Xây dựng, Trường ĐH Bách Khoa TP.HCM (HCMUT) · **Tiêu chuẩn chính:** `TCVN 5575:2012` (kèm cầu nối đối chiếu `TCVN 5575-91` / Sách BT Trần Thị Thôn).

---

## 1. Cách chạy ngay lập tức (Zero-Build — Không cần cài Node.js hay Python)

1. **Cách nhanh nhất (1-click):** Mở trực tiếp file [`index.html`](index.html) bằng Chrome / Edge / Firefox / Safari. Toàn bộ dữ liệu `data/data-bundle.js`, SVG tương tác, biểu tượng, Pixel Canvas Engine và ASMR Web Audio chạy 100% cục bộ.
2. **Cách chạy qua Local Server tích hợp (.NET/PowerShell có sẵn trên Windows):**
   - Nhấp đúp [`start-bk-steel.bat`](start-bk-steel.bat) (hoặc chạy `powershell -ExecutionPolicy Bypass -File .\start-bk-steel.ps1`).
   - Trình duyệt tự mở tại `http://localhost:8765/`.

---

## 2. Hệ thống Phím tắt Laptop (Desk-Friendly)

| Phím tắt | Chức năng |
| :--- | :--- |
| **`Space`** | Mở khóa bước giải tự luận tiếp theo trong tab Tự luận *(bị khóa khi đang ở Phòng thi)* |
| **`H`** | Bật / tắt Gợi ý bấm máy cho bước đang làm *(ưu tiên bước đang focus; khóa trong Phòng thi)* |
| **`T`** | Chuyển nhanh toàn trang giữa **TCVN 5575:2012 (`kN-cm / MPa`)** ⇄ **Sách BT cũ (`daN/cm²`, `R, J, F, δ`)** |
| **`L`** | Chuyển nhanh **Dark Mode** ⇄ **Light Mode** *(tự nhớ theme đã chọn riêng cho từng chế độ)* |
| **`F`** | Bật / tắt **Focus Mode** (ẩn thanh phụ chống xao nhãng) |
| **`Esc`** | Đóng Popover Smart Highlight |

---

## 3. Tính năng cốt lõi đã nghiệm thu

- **Dual Light/Dark Mode & 5 Theme kỹ thuật:**
  - *Dark Mode:* `Cyber-Steel Pixel (Dark)`, `AutoCAD Model Space`, `Blueprint Studio`, `Steel Mill Industrial` (4 lỗ bu lông ở 4 góc thẻ).
  - *Light Mode:* `Cyber-Steel Pixel (Light)` (`#F4F7FB`), `Sách Giáo Trình BK — Vintage Paper` (`#F7F5EE`, tự động đề xuất khi vào Phòng thi).
- **Cyber-Steel Pixel Canvas Engine (1 `<canvas>`, 60fps):** Vệt pixel 7 sắc bám chuột + phosphor decay `500ms`, click tạo shockwave & pixel sparks, tự thích ứng 3 tầng thiết bị (Laptop `12px`, Tablet `16px`, Mobile `22px` + `DPR ≤ 1.5`), tự ngủ khi chuột tĩnh > 2s, tự tắt khi vào Phòng thi hoặc bật `prefers-reduced-motion`.
- **Lộ trình theo tốc độ đến 23/12:** Countdown thời gian thực, 5 tốc độ học có ưu/nhược điểm + ước tính giờ/ngày, gợi ý tốc độ theo ngày còn lại, trục 7 Chương chuẩn `DCMH.CI2133`, Bản đồ nhiệt năng lực (Heatmap Đỏ/Vàng/Xanh), Cây kỹ năng & 26 thành tựu + cấp XP lưu bền vững qua `localStorage`.
- **6 Bài tập Tự luận Chuẩn Đề thi HCMUT (100% kiểm chứng toán học):**
  - `P1` (Ch.4): Cột đặc tổ hợp hàn `I 320×200×8×12` có lỗ bụng (`[N] = 985.41 kN < 1400 kN` — KHÔNG ĐẠT).
  - `P2` (Ch.5): Dầm tổ hợp hàn `I 600×250×8×12` (bền uốn, cắt, `σ_td` tại `x=1.5m`, võng `1/555`, ỔĐCB, hàn cánh–bụng `h_f=6mm` — ĐẠT).
  - `P3` (Ch.6): Thanh cánh trên dàn thép `2L 125×80×10` ghép cạnh dài & bẫy điểm giằng `a, c, e` (`λ_y=181.27`, `[N]=163.25 kN` — KHÔNG ĐẠT).
  - `P4` (Ch.7.2): Liên kết hàn góc 2 đường đứng chịu `V = 180 kN` & `M = 24 kN·m` (`τ_td = 10.68 ≤ 11.34 kN/cm²` — ĐẠT).
  - `P5` (Ch.7.3): Nhóm 8 bu lông `M20 (8.8)` chịu `V = 200 kN` & `M = 36 kN·m` (`N_max = 69.29 ≤ [N]_cb = 85.32 kN` — ĐẠT).
  - `P6` (Ch.3 + Ch.7.2): Thanh kéo lỗ so le `240×12` (`A_n = 24.59 cm²`) + hàn sống/mép thép góc `2L 90×8` (`L_w1 = 20 cm, L_w2 = 9 cm` — ĐẠT).
- **Công cụ độc quyền:** Smart Highlight (tia hồ quang hàn + Tap-to-Inspect Chips cho Mobile), Step-by-Step Self-Checker bắt chính xác lỗi lệch hệ số `10ⁿ`, 3 Widget mô phỏng cơ học thời gian thực, Structural Pomodoro chống rời tab > 15s, Chế độ Phòng thi `60' / 90'` (khóa trợ giúp, ASMR Giảng đường Web Audio, đóng dấu `QC Stamp`), Silent Co-Study và Trình tạo Phao A4 Open-Book chuẩn `@media print`.

---

## 4. Cấu trúc thư mục

```text
bk-steel-sprint/
├── index.html                  # Điểm vào Zero-Build (chạy trực tiếp file:// & HTTP)
├── start-bk-steel.bat          # Mở server cục bộ 1-click trên Windows
├── start-bk-steel.ps1          # Static HTTP Server dùng .NET HttpListener
├── README.md                   # Tài liệu hướng dẫn sử dụng & kiến trúc
├── css/
│   ├── tokens.css              # Dual Light/Dark CSS Variables + 5 Theme + Keyframes
│   ├── layout.css              # Responsive 3 tầng (Laptop -> Tablet -> Mobile)
│   ├── components.css          # Cards, Smart Highlight, Checkpoint, Heatmap, QC Stamp
│   └── print.css               # @media print A4 trắng đen siêu nét, không cắt công thức
├── data/
│   ├── roadmap.json            # Trục 7 Chương CI2133, 5 tốc độ, 17 mục học, Heatmap
│   ├── tcvn_bridge.json        # Quy đổi 1-1 đơn vị, ký hiệu & 5 hiệu đính lỗi slide gốc
│   ├── knowledge_glossary.json # Từ điển thông số & cảnh báo bẫy cho Smart Highlight
│   ├── problems.json           # 6 bài tự luận kiểm chứng + 2 đề thi 60' / 90'
│   ├── cheat_sheet_presets.json# Bộ thẻ bảng tra Phao A4 (đã hiệu đính Bảng D.8)
│   ├── badges.json             # 6 Huy hiệu, Cây kỹ năng & phòng Silent Co-Study
│   └── data-bundle.js          # Bản gương đồng bộ từ 6 file JSON để chạy offline file://
└── js/
    ├── store.js                # State manager + LocalStorage + Badge engine
    ├── math-renderer.js        # KaTeX renderer + Unicode offline fallback + Inline Icons
    ├── pixel-engine.js         # Cyber-Steel 7-Color Pixel Canvas Engine (60fps, auto-sleep)
    ├── svg-diagrams.js         # 6 sơ đồ SVG tương tác có zoom & hotspot
    ├── smart-highlight.js      # Bôi đen / chạm từ khóa + Popover tia hồ quang
    ├── step-checker.js         # Bóc tách từng bước + Checkpoint bắt lỗi lệch 10ⁿ
    ├── sim-widgets.js          # 3 Widget mô phỏng (Giằng dàn, Bu lông/Hàn V+M, Dầm)
    ├── pomodoro.js             # Structural Pomodoro + chống rời tab > 15s (LTB alert)
    ├── exam-mode.js            # Phòng thi 60'/90' + Khóa trợ giúp + ASMR + QC Stamp
    ├── cheat-sheet.js          # Trình tạo & in Phao A4 Open-Book
    └── app.js                  # Bộ điều phối giao diện, Countdown 23/12 & Phím tắt
```
