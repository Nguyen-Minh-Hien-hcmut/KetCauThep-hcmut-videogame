// Auto-generated mirror of data/*.json so BK-Steel Sprint runs cleanly on both file:// and HTTP
window.BK_DATA = {
  "roadmap": {
  "course": {
    "id": "CI2133",
    "name": "Kết cấu thép (Steel Structures)",
    "university": "Trường ĐH Bách Khoa — ĐHQG TP.HCM (HCMUT)",
    "faculty": "Khoa Kỹ thuật Xây dựng",
    "credits": 3,
    "examMonth": 12,
    "examDay": 23,
    "evaluation": {
      "project": 20,
      "midterm": { "ratio": 20, "minutes": 50, "format": "Tự luận" },
      "final": { "ratio": 60, "minutes": 90, "sprintMinutes": 60, "format": "Tự luận — Mở tài liệu giấy" }
    }
  },
  "syllabusChapters": [
    {
      "chapter": 1,
      "code": "CH1",
      "title": "Mở đầu về Kết cấu thép",
      "pillar": "foundation",
      "sessions": "Buổi 1-1",
      "weight": "Nền tảng",
      "summary": "Ưu nhược điểm kết cấu thép, phạm vi sử dụng, yêu cầu cơ bản.",
      "sourceMap": "Chapter 1+2 (CI2133) · Sách Trần Thị Thôn (Giới thiệu)"
    },
    {
      "chapter": 2,
      "code": "CH2",
      "title": "Vật liệu thép & Phương pháp thiết kế",
      "pillar": "foundation",
      "sessions": "Buổi 1-2 → 2-2",
      "weight": "Bắt buộc nắm bảng tra",
      "summary": "Mác thép CCT34/38/42, biểu đồ σ-ε, TTGH 1 & 2, độ võng giới hạn Bảng 1, hệ số γc Bảng 3.",
      "sourceMap": "Chapter 1+2 (CI2133) · TCVN 5575:2012"
    },
    {
      "chapter": 3,
      "code": "CH3",
      "title": "Cấu kiện chịu kéo đúng tâm",
      "pillar": "tension",
      "sessions": "Buổi 3-1",
      "weight": "Hay lồng trong câu Dàn/Liên kết",
      "summary": "Tiết diện thực An với lỗ bu lông thẳng hàng & bố trí so le (s²t/4u), kiểm tra bền kéo.",
      "sourceMap": "Chapter 3 (Slides 2–4) · Bài mẫu P6"
    },
    {
      "chapter": 4,
      "code": "CH4",
      "title": "Cột đặc chịu nén đúng tâm",
      "pillar": "column",
      "sessions": "Buổi 3-2 → 5-2 (BTL)",
      "weight": "Trụ cột #1 (3–4 điểm)",
      "summary": "Chiều dài tính toán lox/loy, độ mảnh λ, hệ số uốn dọc φ (3 nhánh & Bảng D.8), ổn định tổng thể & cục bộ cánh/bụng.",
      "sourceMap": "Chapter 3 (Slides 5–33) · Chapt III · Ex02 · CK_210808, CK_211223"
    },
    {
      "chapter": 5,
      "code": "CH5",
      "title": "Dầm thép & Dầm tổ hợp hàn",
      "pillar": "beam",
      "sessions": "Buổi 6 → 9-2 (GK + BT nhóm)",
      "weight": "Trụ cột #2 (3–4 điểm)",
      "summary": "Nội lực M/V, bền uốn σ, cắt τ, ứng suất tương đương σ_td, độ võng Δ/L, ổn định tổng thể φb, ổn định cục bộ cánh/bụng, đường hàn cánh-bụng.",
      "sourceMap": "Chapter 4 (Slides 2–72) · Ex03_221 · CK_211223, CK_HK211DT"
    },
    {
      "chapter": 6,
      "code": "CH6",
      "title": "Dàn thép & Hệ giằng mái",
      "pillar": "truss",
      "sessions": "Buổi 10 → 11-2",
      "weight": "Trụ cột #3 (3 điểm)",
      "summary": "Cấu tạo dàn, hệ giằng mái, xác định lox/loy theo điểm giằng, chọn & kiểm tra thanh dàn 2L chịu kéo/nén, chiều dày bản mã.",
      "sourceMap": "Chapter 5 (.ppt) · Chapt V · EX05 · CK_210808, CK_211223, CK_HK211DT"
    },
    {
      "chapter": 7,
      "code": "CH7",
      "title": "Liên kết Hàn, Bu lông & Cấu tạo chi tiết",
      "pillar": "connection",
      "sessions": "Buổi 12 → 14-2 (BTL) · Buổi 15 Ôn CK",
      "weight": "Trụ cột #4 (3–4 điểm)",
      "summary": "Liên kết hàn góc/đối đầu, phân lực thép góc (k/1-k), liên kết bu lông chịu V & M trong/ngoài mặt phẳng, nối dầm, chân cột, mắt dàn.",
      "sourceMap": "Chapter 6 · Chapt VI · Ex05-LKHan · VDChuong7_02 · 3 Đề CK"
    }
  ],
  "startLevels": [
    { "id": "weak", "label": "Mất gốc / gần như chưa học", "factor": 1.3, "hint": "Thời gian học các mục kiến thức ×1.3 (cần đọc lại lý thuyết và bảng tra)." },
    { "id": "mid", "label": "Nắm sơ bộ, hay quên công thức", "factor": 1.0, "hint": "Thời gian chuẩn — phổ biến nhất." },
    { "id": "good", "label": "Khá vững, cần luyện tốc độ", "factor": 0.8, "hint": "Thời gian học các mục kiến thức ×0.8 (đề thi thử giữ nguyên thời lượng)." }
  ],
  "paces": [
    {
      "id": "slow",
      "icon": "🐢",
      "label": "Chậm & chắc",
      "tagline": "Khoảng 4 tuần · ~1h15 mỗi ngày",
      "dailyMins": 75,
      "unit": "Ngày học",
      "coverage": 100,
      "depth": 5,
      "exams": 2,
      "fitFor": "Mất gốc, học song song nhiều môn, hoặc muốn hiểu bản chất để làm đồ án/BTL tốt hơn.",
      "method": "Đọc kỹ slide + sách → giải có gợi ý từng bước → tự giải lại không gợi ý → 2 đề thi thử có chữa lỗi.",
      "pros": [
        "Hiểu bản chất, nhớ lâu, ít bị bất ngờ khi đề ra biến thể",
        "Mỗi ngày nhẹ nhàng ~75 phút, ít áp lực, không phải thức khuya",
        "Có thời gian giải lại cả 6 bài và làm 2 đề thi thử"
      ],
      "cons": [
        "Phải bắt đầu sớm (cần ~25 ngày trước kỳ thi)",
        "Tổng thời gian lớn nhất (~30 giờ)",
        "Dễ mất nhịp hoặc quên phần đầu nếu bỏ nhiều ngày liên tiếp"
      ]
    },
    {
      "id": "steady",
      "icon": "🚶",
      "label": "Vừa phải",
      "tagline": "Khoảng 2 tuần · ~1h40 mỗi ngày",
      "dailyMins": 100,
      "unit": "Ngày học",
      "coverage": 100,
      "depth": 4,
      "exams": 2,
      "fitFor": "Đa số sinh viên: đã học trên lớp, nắm sơ bộ nhưng hay quên công thức và bẫy đơn vị.",
      "method": "Lướt lý thuyết trọng tâm → giải 6 bài có gợi ý → giải lại không gợi ý → 2 đề thi thử.",
      "pros": [
        "Cân bằng giữa hiểu và luyện: vẫn phủ 100% nội dung thi",
        "Đủ thời gian cho 2 đề thi thử và chữa lỗi",
        "Lịch đều đặn, dễ duy trì chuỗi ngày học"
      ],
      "cons": [
        "Cần kỷ luật ~1h40 mỗi ngày trong 2 tuần",
        "Ít thời gian đào sâu lý thuyết ngoài dạng bài",
        "Nếu bỏ 2–3 ngày sẽ phải dồn sang tốc độ Nhanh"
      ]
    },
    {
      "id": "fast",
      "icon": "🏃",
      "label": "Nhanh",
      "tagline": "Khoảng 1 tuần · ~2 giờ mỗi ngày",
      "dailyMins": 120,
      "unit": "Ngày học",
      "coverage": 95,
      "depth": 3,
      "exams": 1,
      "fitFor": "Đã nắm kiến thức cơ bản, còn khoảng 1 tuần và muốn ôn có hệ thống.",
      "method": "Học theo dạng bài: đọc nhanh công thức → giải có gợi ý → giải lại bấm giờ → 1 đề 60'.",
      "pros": [
        "Kiến thức còn \"nóng\" tới ngày thi",
        "Tập trung vào đúng 4 trụ cột ăn điểm",
        "Vẫn kịp 1 đề thi thử 60' và in Phao A4"
      ],
      "cons": [
        "Cường độ ~2 giờ/ngày liên tục cả tuần",
        "Bỏ qua phần đào sâu hình học tiết diện & mô phỏng",
        "Sai bài nào thì ít thời gian quay lại làm lần hai"
      ]
    },
    {
      "id": "crash",
      "icon": "🚀",
      "label": "Cấp tốc",
      "tagline": "Khoảng 3 ngày · ~3 giờ mỗi ngày",
      "dailyMins": 180,
      "unit": "Ngày học",
      "coverage": 80,
      "depth": 2,
      "exams": 1,
      "fitFor": "Chỉ còn vài ngày, cần phủ đủ các dạng bài chính và có 1 lần thi thử.",
      "method": "Học thuộc khung lời giải từng dạng → giải theo gợi ý 1 lần → 1 đề 60' → dồn công thức vào Phao A4.",
      "pros": [
        "Phủ đủ 4 trụ cột thi (cột, dầm, dàn, liên kết) trong 3 ngày",
        "Có 1 đề thi thử 60' để quen áp lực thời gian",
        "Tận dụng tối đa Phao A4 vì thi mở tài liệu giấy"
      ],
      "cons": [
        "Lý thuyết gần như bỏ qua — dễ hụt nếu đề hỏi biến thể",
        "~3 giờ/ngày, khá mệt nếu còn môn khác",
        "Không có thời gian giải lại không gợi ý"
      ]
    },
    {
      "id": "night",
      "icon": "🌙",
      "label": "One Night",
      "tagline": "1 đêm · ~4–5 giờ chia 3 chặng",
      "dailyMins": 95,
      "unit": "Chặng",
      "night": true,
      "coverage": 60,
      "depth": 1,
      "exams": 0,
      "fitFor": "Cứu cánh khi chỉ còn 1 buổi tối trước kỳ thi.",
      "method": "Chỉ học khung lời giải các dạng ăn điểm nhất → chép công thức & bảng tra vào Phao A4 → ĐI NGỦ ≥ 5 tiếng.",
      "pros": [
        "Vẫn nắm được khung giải các dạng bài chính",
        "Có sẵn Phao A4 mang vào phòng thi",
        "Chừa thời gian ngủ để giữ đầu óc tỉnh táo"
      ],
      "cons": [
        "Chỉ phủ ~60% nội dung, hiểu rất nông, nhớ ngắn hạn",
        "Không có thi thử — dễ lúng túng về thời gian",
        "Thức khuya làm giảm phong độ ngày thi; chỉ nên là phương án cuối"
      ]
    }
  ],
  "modules": [
    { "id": "m01", "title": "Khởi động: làm quen web app, chọn tốc độ, bật Pomodoro", "chapters": [], "action": null, "targetId": null, "mins": { "slow": 20, "steady": 15, "fast": 10, "crash": 10, "night": 5 } },
    { "id": "m02", "title": "Ch.1–2: Vật liệu thép CCT34/38/42, TTGH 1 & 2, Bảng 1–3 (γ_c, độ võng)", "chapters": [1, 2], "action": "cheatsheet", "targetId": "steel-grades", "mins": { "slow": 90, "steady": 60, "fast": 35, "crash": 20, "night": 10 } },
    { "id": "m03", "title": "Đổi đơn vị & cầu nối TCVN 5575:2012 ⇄ sách cũ, top bẫy 10ⁿ", "chapters": [2], "action": "bridge", "targetId": null, "mins": { "slow": 60, "steady": 45, "fast": 25, "crash": 15, "night": 10 } },
    { "id": "m04", "title": "Hình học tiết diện I, hộp, 2L (A, I, W, S, i)", "chapters": [2], "action": "practice", "targetId": "P1", "mins": { "slow": 90, "steady": 45, "fast": 20, "crash": null, "night": null } },
    { "id": "m05", "title": "Ch.3: Thanh chịu kéo, lỗ thẳng hàng & so le — bài P6", "chapters": [3], "action": "practice", "targetId": "P6", "problemId": "P6", "mins": { "slow": 120, "steady": 90, "fast": 60, "crash": 40, "night": 25 } },
    { "id": "m06", "title": "Ch.4: Cột đặc nén đúng tâm (λ, φ, ổn định) — bài P1", "chapters": [4], "action": "practice", "targetId": "P1", "problemId": "P1", "mins": { "slow": 180, "steady": 120, "fast": 80, "crash": 50, "night": 40 } },
    { "id": "m07", "title": "Ch.5: Dầm tổ hợp hàn (σ, τ, σ_td, độ võng, ổn định cục bộ) — bài P2", "chapters": [5], "action": "practice", "targetId": "P2", "problemId": "P2", "mins": { "slow": 210, "steady": 150, "fast": 90, "crash": 60, "night": 45 } },
    { "id": "m08", "title": "Ch.6: Dàn & điểm giằng (l_ox, l_oy, thanh 2L) — bài P3", "chapters": [6], "action": "practice", "targetId": "P3", "problemId": "P3", "mins": { "slow": 150, "steady": 100, "fast": 70, "crash": 45, "night": 30 } },
    { "id": "m09", "title": "Ch.7: Liên kết hàn góc chịu V + M — bài P4", "chapters": [7], "action": "practice", "targetId": "P4", "problemId": "P4", "mins": { "slow": 150, "steady": 100, "fast": 60, "crash": 40, "night": 35 } },
    { "id": "m10", "title": "Ch.7: Liên kết bu lông chịu V + M — bài P5", "chapters": [7], "action": "practice", "targetId": "P5", "problemId": "P5", "mins": { "slow": 150, "steady": 100, "fast": 60, "crash": 40, "night": 35 } },
    { "id": "m11", "title": "Trực quan bản chất cơ học bằng 3 widget mô phỏng", "chapters": [4, 5, 6], "action": "widgets", "targetId": null, "mins": { "slow": 60, "steady": 30, "fast": 15, "crash": null, "night": null } },
    { "id": "m12", "title": "Giải lại 6 bài KHÔNG mở gợi ý, bấm giờ từng bài", "chapters": [3, 4, 5, 6, 7], "action": "practice", "targetId": "P1", "mins": { "slow": 180, "steady": 120, "fast": 60, "crash": null, "night": null } },
    { "id": "m13", "title": "Thi thử đề chuẩn 90 phút (Phòng thi)", "chapters": [4, 5, 6, 7], "action": "exam", "targetId": "exam-90", "fixed": true, "mins": { "slow": 100, "steady": 100, "fast": null, "crash": null, "night": null } },
    { "id": "m14", "title": "Chữa lỗi sau thi thử & vá các ô Đỏ/Vàng trên bản đồ nhiệt", "chapters": [], "action": "practice", "targetId": null, "mins": { "slow": 90, "steady": 60, "fast": 30, "crash": 20, "night": null } },
    { "id": "m15", "title": "Thi thử nước rút 60 phút (Phòng thi)", "chapters": [4, 5, 6, 7], "action": "exam", "targetId": "exam-60", "fixed": true, "mins": { "slow": 70, "steady": 70, "fast": 70, "crash": 70, "night": null } },
    { "id": "m16", "title": "Hoàn thiện & in Phao A4 (đề mở tài liệu giấy)", "chapters": [], "action": "cheatsheet", "targetId": null, "mins": { "slow": 60, "steady": 45, "fast": 40, "crash": 30, "night": 25 } },
    { "id": "m17", "title": "Rà 8 bẫy kinh điển, chuẩn bị máy tính & nghỉ ngơi trước giờ thi", "chapters": [], "action": "cheatsheet", "targetId": "exam-traps", "mins": { "slow": 30, "steady": 30, "fast": 20, "crash": 15, "night": 15 } }
  ],
  "heatmapTopics": [
    { "id": "ht-units", "chapter": 2, "title": "Vật liệu CCT & Đổi đơn vị 10ⁿ", "pillar": "Nền tảng", "problemId": "P6", "defaultStatus": "yellow" },
    { "id": "ht-tension", "chapter": 3, "title": "Thanh kéo & Lỗ so le (s²t/4u)", "pillar": "Ch.3 Kéo", "problemId": "P6", "defaultStatus": "yellow" },
    { "id": "ht-col", "chapter": 4, "title": "Cột đặc nén đúng tâm & φ (Bảng D.8)", "pillar": "Ch.4 Cột", "problemId": "P1", "defaultStatus": "red" },
    { "id": "ht-beam-str", "chapter": 5, "title": "Dầm tổ hợp: Bền σ, τ, σ_td & Độ võng", "pillar": "Ch.5 Dầm", "problemId": "P2", "defaultStatus": "red" },
    { "id": "ht-beam-loc", "chapter": 5, "title": "Ổn định cục bộ cánh/bụng & Hàn cánh-bụng", "pillar": "Ch.5 Dầm", "problemId": "P2", "defaultStatus": "yellow" },
    { "id": "ht-truss", "chapter": 6, "title": "Thanh dàn 2L & Điểm giằng lox/loy", "pillar": "Ch.6 Dàn", "problemId": "P3", "defaultStatus": "red" },
    { "id": "ht-weld", "chapter": 7, "title": "Liên kết Hàn góc chịu V & M + Thép góc", "pillar": "Ch.7 Hàn", "problemId": "P4", "defaultStatus": "yellow" },
    { "id": "ht-bolt", "chapter": 7, "title": "Liên kết Bu lông chịu V & M (Cắt/Ép mặt)", "pillar": "Ch.7 Bu lông", "problemId": "P5", "defaultStatus": "red" }
  ]
}
,
  "tcvnBridge": {
  "meta": {
    "standardNew": "TCVN 5575:2012 (Đề thi HCMUT CI2133 hiện hành)",
    "standardOld": "TCVN 5575-91 / Sách BT Trần Thị Thôn (2007)",
    "unitNote": "1 kN = 100 daN | 1 kN·m = 100 kN·cm = 10⁴ daN·cm | 1 kN/cm² = 10 MPa = 100 daN/cm²"
  },
  "unitConversions": [
    {
      "quantity": "Lực tập trung (N, V, P)",
      "newUnit": "kN",
      "oldUnit": "daN (≈ kG)",
      "factor": "1 kN = 100 daN",
      "example": "N = 1400 kN ⇄ 140 000 daN",
      "trap": "Quên đổi kN ↔ daN gây lệch đúng 100 lần (10²)."
    },
    {
      "quantity": "Mômen uốn (M)",
      "newUnit": "kN·cm (từ kN·m × 100)",
      "oldUnit": "daN·cm (từ kN·m × 10⁴)",
      "factor": "1 kN·m = 100 kN·cm = 10 000 daN·cm",
      "example": "M = 24 kN·m = 2400 kN·cm = 240 000 daN·cm",
      "trap": "BẪY SỐ 1 PHÒNG THI: Đề cho M theo kN·m, W theo cm³ mà quên ×100 khi chia M/W!"
    },
    {
      "quantity": "Ứng suất & Cường độ (f, σ, τ)",
      "newUnit": "kN/cm² hoặc MPa",
      "oldUnit": "daN/cm²",
      "factor": "1 kN/cm² = 10 MPa = 100 daN/cm²",
      "example": "f = 210 MPa = 21.0 kN/cm² = 2100 daN/cm²",
      "trap": "1 MPa = 0.1 kN/cm² = 10 daN/cm² (dễ nhầm thành 100!)."
    },
    {
      "quantity": "Tải phân bố đều (q)",
      "newUnit": "kN/m → kN/cm (÷ 100)",
      "oldUnit": "daN/m → daN/cm (÷ 100)",
      "factor": "1 kN/m = 0.01 kN/cm = 1 daN/cm",
      "example": "q_tc = 36 kN/m = 0.36 kN/cm = 36 daN/cm",
      "trap": "Khi tính độ võng Δ = 5·q_tc·L⁴/(384·E·I), phải đổi đồng bộ q sang kN/cm và L sang cm!"
    },
    {
      "quantity": "Môđun đàn hồi (E)",
      "newUnit": "2.06×10⁴ kN/cm² (2.06×10⁵ MPa)",
      "oldUnit": "2.06×10⁶ daN/cm² (hoặc 2.1×10⁶)",
      "factor": "10⁴ kN/cm² = 10⁶ daN/cm²",
      "example": "E/f = 20600 / 21 = 980.95 (không thứ nguyên)",
      "trap": "Luôn dùng cùng đơn vị cho E và f trong √(E/f) và độ mảnh quy ước λ̄."
    }
  ],
  "symbolMappings": [
    { "category": "Vật liệu", "newSym": "f", "oldSym": "R", "meaning": "Cường độ tính toán chịu kéo, nén, uốn của thép", "valueSampleNew": "21.0 kN/cm² (210 MPa)", "valueSampleOld": "2100 daN/cm²" },
    { "category": "Vật liệu", "newSym": "f_u", "oldSym": "R_u (σ_b)", "meaning": "Cường độ tiêu chuẩn theo sức bền kéo đứt", "valueSampleNew": "34.0 kN/cm² (340 MPa)", "valueSampleOld": "3400 daN/cm²" },
    { "category": "Vật liệu", "newSym": "f_v", "oldSym": "R_c", "meaning": "Cường độ tính toán chịu cắt (0.58f)", "valueSampleNew": "12.18 kN/cm²", "valueSampleOld": "1218 daN/cm² (bảng cũ 1250)" },
    { "category": "Hệ số", "newSym": "\\gamma_c", "oldSym": "m (hoặc \\gamma)", "meaning": "Hệ số điều kiện làm việc của kết cấu", "valueSampleNew": "0.90 hoặc 0.95 (Bảng 3)", "valueSampleOld": "0.90 hoặc 0.95" },
    { "category": "Hệ số", "newSym": "\\gamma_b", "oldSym": "m_b", "meaning": "Hệ số điều kiện làm việc liên kết bu lông", "valueSampleNew": "0.90 (nhiều bu lông)", "valueSampleOld": "0.90" },
    { "category": "Hệ số", "newSym": "\\gamma_Q", "oldSym": "n", "meaning": "Hệ số độ tin cậy về tải trọng", "valueSampleNew": "1.1 – 1.3", "valueSampleOld": "1.1 – 1.3" },
    { "category": "Hình học", "newSym": "A, A_n", "oldSym": "F, F_{th}", "meaning": "Diện tích tiết diện nguyên & diện tích thực", "valueSampleNew": "cm²", "valueSampleOld": "cm²" },
    { "category": "Hình học", "newSym": "I_x, I_y", "oldSym": "J_x, J_y", "meaning": "Mômen quán tính trục x, trục y", "valueSampleNew": "cm⁴", "valueSampleOld": "cm⁴" },
    { "category": "Hình học", "newSym": "i_x, i_y", "oldSym": "r_x, r_y", "meaning": "Bán kính quán tính trục x, trục y", "valueSampleNew": "cm", "valueSampleOld": "cm" },
    { "category": "Hình học", "newSym": "t_w, t_f", "oldSym": "\\delta_b, \\delta_c", "meaning": "Chiều dày bản bụng & bản cánh", "valueSampleNew": "mm / cm", "valueSampleOld": "mm / cm" },
    { "category": "Nội lực & Võng", "newSym": "V, \\Delta", "oldSym": "Q, f", "meaning": "Lực cắt & Độ võng của dầm", "valueSampleNew": "kN, mm (Δ/L ≤ 1/400)", "valueSampleOld": "daN, mm (f/l ≤ 1/400)" },
    { "category": "Ổn định", "newSym": "\\varphi, \\varphi_b", "oldSym": "\\varphi, \\varphi_d", "meaning": "Hệ số uốn dọc cột & Ổn định tổng thể dầm", "valueSampleNew": "Bảng D.8 & Phụ lục E", "valueSampleOld": "Bảng 4.4 & phụ lục cũ" },
    { "category": "Liên kết hàn", "newSym": "f_{wf}, f_{ws}, h_f", "oldSym": "R_g^h, R_{cb}^h, h_h", "meaning": "Cường độ kim loại đường hàn, biên nóng chảy & chiều cao hàn", "valueSampleNew": "18.0 / 15.3 kN/cm², mm", "valueSampleOld": "1800 / 1530 daN/cm², mm" },
    { "category": "Liên kết bu lông", "newSym": "f_{vb}, f_{cb}, f_{tb}", "oldSym": "R_c^b, R_{em}^b, R_k^b", "meaning": "Cường độ cắt, ép mặt và kéo của bu lông", "valueSampleNew": "32 / 39.5 / 40 kN/cm² (8.8)", "valueSampleOld": "3200 / 3950 / 4000 daN/cm²" }
  ],
  "errataAlerts": [
    {
      "source": "Chapter 3 - Steel column.pdf (Slide 21, Bảng D.8)",
      "wrong": "Tại λ = 120, f = 240 MPa in nhầm φ = 719 (0.719)",
      "correct": "Giá trị đúng theo TCVN 5575:2012 là 419 (φ = 0.419)!"
    },
    {
      "source": "Chapter 5 - Steel truss.ppt (Mục 3.5.b Thanh nén)",
      "wrong": "Copy-paste nhầm ghi 'N – lực kéo' và 'An – diện tích thực'",
      "correct": "Thanh nén kiểm tra ổn định tổng thể dùng DIỆN TÍCH NGUYÊN A (không dùng An)."
    },
    {
      "source": "Chapter 4 - Steel beam.pdf (Slides 79–81 Nối dầm)",
      "wrong": "Viết d ≥ Rmax / [N]min,b (sai thứ nguyên: lực/lực không ra cm!)",
      "correct": "Phải tính số lượng bu lông n ≥ Rmax / [N]min,b, không phải đường kính d."
    },
    {
      "source": "Chapt VI - Connection Design Practices.pdf (Slide 33)",
      "wrong": "Quên nhân số bu lông mỗi hàng trong Σhᵢ² và đảo tử số 40/1 vs 53.33/2",
      "correct": "Luôn tính Σ(mᵢ·hᵢ²) đúng số bu lông từng hàng và chia lực hàng cho số bu lông của chính hàng đó."
    },
    {
      "source": "Chapter 1+2 (Slide 69) & Chapter 6 (Slide 27)",
      "wrong": "In nhầm SS440 (đúng: SS400), ghi 85 b_f h_f (thiếu βf) & 1.5 t_min",
      "correct": "Đúng là SS400, l_w,max = 85·βf·hf và khoảng cách hàn đứt quãng 15·t_min (nén) / 30·t_min (kéo)."
    }
  ]
}
,
  "glossary": {
  "entries": [
    {
      "id": "kw-cct34",
      "terms": ["CCT34", "thép CCT34", "CT34"],
      "category": "Vật liệu thép",
      "title": "Thép Cacbon CCT34 (TCVN 5709 / 5575:2012)",
      "badge": "t ≤ 20 mm",
      "specs": [
        { "k": "f (R cũ)", "v": "210 MPa = 21.0 kN/cm² (2100 daN/cm²)" },
        { "k": "f_y (σ_c)", "v": "220 MPa = 22.0 kN/cm²" },
        { "k": "f_u (σ_b)", "v": "340 MPa = 34.0 kN/cm²" },
        { "k": "f_v (R_c)", "v": "0.58f = 121.8 MPa = 12.18 kN/cm²" },
        { "k": "f_ws (hàn)", "v": "0.45f_u = 153 MPa = 15.3 kN/cm²" },
        { "k": "E", "v": "2.06×10⁵ MPa = 2.06×10⁴ kN/cm²" }
      ],
      "unitWarning": "Nếu chiều dày bản thép 20 < t ≤ 40 mm thì f giảm xuống 200 MPa (20 kN/cm²)!",
      "svgType": "steel-badge"
    },
    {
      "id": "kw-n42",
      "terms": ["que hàn N42", "N42", "hàn tay N42"],
      "category": "Vật liệu hàn",
      "title": "Que hàn N42 — Hàn tay hồ quang (Bảng 8 & 37)",
      "badge": "βf = 0.7 · βs = 1.0",
      "specs": [
        { "k": "f_wf (R_g^h)", "v": "180 MPa = 18.0 kN/cm² (1800 daN/cm²)" },
        { "k": "β_f (hàn tay)", "v": "0.70 (kim loại đường hàn)" },
        { "k": "β_s (hàn tay)", "v": "1.00 (biên nóng chảy)" },
        { "k": "β_f · f_wf", "v": "0.7 × 18 = 12.60 kN/cm²" },
        { "k": "So với CCT34", "v": "β_s·f_ws = 15.30 > 12.60 → (βf_w)_min = 12.60 kN/cm²" }
      ],
      "unitWarning": "CẤM quên so sánh β_f·f_wf và β_s·f_ws! Với thép CCT34 + que N42 luôn lấy 12.60 kN/cm².",
      "svgType": "weld-throat"
    },
    {
      "id": "kw-bolt-88",
      "terms": ["bu lông 8.8", "bulong 8.8", "cấp bền 8.8", "M20"],
      "category": "Bu lông kết cấu",
      "title": "Bu lông cấp bền 8.8 — Đường kính M20 (Bảng B.4 & 10–11)",
      "badge": "M20 · Cấp 8.8",
      "specs": [
        { "k": "d / d_0", "v": "d = 20 mm (2.0 cm) · Lỗ d_0 = 22 mm (2.2 cm)" },
        { "k": "A / A_bn", "v": "A = 3.14 cm² (thân) · A_bn = 2.45 cm² (ren)" },
        { "k": "f_vb (cắt)", "v": "320 MPa = 32.0 kN/cm²" },
        { "k": "f_tb (kéo)", "v": "400 MPa = 40.0 kN/cm²" },
        { "k": "f_cb (CCT34)", "v": "395 MPa = 39.5 kN/cm² (thô) · 435 MPa (tinh)" },
        { "k": "γ_b (m_b)", "v": "0.90 (liên kết nhiều bu lông, nhóm chịu cắt/ép mặt)" }
      ],
      "unitWarning": "Chịu cắt dùng diện tích nguyên A = πd²/4 = 3.14 cm²; chịu kéo dùng diện tích thực A_bn = 2.45 cm²!",
      "svgType": "bolt-section"
    },
    {
      "id": "kw-i320",
      "terms": ["I 320x200x8x12", "320x200x8x12"],
      "category": "Tiết diện cột tổ hợp",
      "title": "Tiết diện chữ I tổ hợp hàn I 320×200×8×12",
      "badge": "h=320 · hw=296 mm",
      "specs": [
        { "k": "Chiều cao bụng h_w", "v": "h − 2t_f = 320 − 2×12 = 296 mm (29.6 cm)" },
        { "k": "Diện tích nguyên A", "v": "2(20×1.2) + 29.6×0.8 = 71.68 cm²" },
        { "k": "I_x / I_y", "v": "13 118.40 cm⁴ / 1 601.26 cm⁴" },
        { "k": "i_x / i_y", "v": "13.53 cm / 4.73 cm" },
        { "k": "Phần nhô cánh b_0", "v": "(200 − 8)/2 = 96 mm → b_0/t_f = 8.00" }
      ],
      "unitWarning": "Khi tính A_n lỗ khoét trên bản bụng, phải nhân bề dày bản bụng t_w = 0.8 cm (KHÔNG lấy 1.0 cm như lỗi slide gốc!).",
      "svgType": "i-section"
    },
    {
      "id": "kw-i600",
      "terms": ["I 600x250x8x12", "600x250x8x12"],
      "category": "Tiết diện dầm tổ hợp",
      "title": "Dầm tổ hợp hàn I 600×250×8×12",
      "badge": "h=600 · hw=576 mm",
      "specs": [
        { "k": "Chiều cao bụng h_w", "v": "600 − 2×12 = 576 mm (57.6 cm)" },
        { "k": "I_x / W_x", "v": "64 609.00 cm⁴ / 2 153.63 cm³" },
        { "k": "S_f / S_x", "v": "882.00 cm³ / 1 213.78 cm³" },
        { "k": "Phần nhô cánh b_of", "v": "(250 − 8)/2 = 121 mm → b_of/t_f = 10.08" },
        { "k": "Độ mảnh bụng h_w/t_w", "v": "576/8 = 72.0 → λ̄_w = 2.30 ≤ 3.2" }
      ],
      "unitWarning": "Khi tính ứng suất tương đương σ_td tại chỗ tiếp giáp cánh–bụng, lấy σ₁ = σ_max·(h_w/h) và τ₁ dùng S_f (KHÔNG dùng S_x)!",
      "svgType": "i-section"
    },
    {
      "id": "kw-2l125",
      "terms": ["2L 125x80x10", "ghép cạnh dài", "L 125x80x10"],
      "category": "Tiết diện thanh dàn",
      "title": "Thép góc đôi 2L 125×80×10 (ghép cạnh dài qua bản mã 10 mm)",
      "badge": "TCVN 1657 / GOST 8510",
      "specs": [
        { "k": "1 thanh L125×80×10", "v": "A₁ = 19.70 cm² · I_x1 = 311.61 · I_y1 = 100.47 cm⁴" },
        { "k": "Trọng tâm 1 thanh", "v": "z₀ = 4.14 cm (cách cạnh 80) · y₀ = 1.92 cm (cách cạnh 125)" },
        { "k": "2 thanh ghép cạnh dài", "v": "A = 39.40 cm² · i_x = 3.98 cm · i_y = 3.31 cm" },
        { "k": "Chú ý trục quán tính", "v": "d_y = y₀ + t_bm/2 = 1.92 + 0.5 = 2.42 cm" }
      ],
      "unitWarning": "Bẫy kinh điển: Khi l_oy = 2·l_ox, ghép cạnh dài cho i_y nhỏ hơn i_x khiến λ_y tăng vọt! Nên so sánh phương án ghép cạnh ngắn (i_y = 6.11 cm).",
      "svgType": "double-angle"
    },
    {
      "id": "kw-bracing",
      "terms": ["điểm giằng", "mắt a, c, e", "l_ox", "l_oy", "chiều dài tính toán"],
      "category": "Quy tắc Dàn thép (Ch.6)",
      "title": "Xác định Chiều dài tính toán l_ox, l_oy theo Điểm giằng",
      "badge": "Bảng 5.7 TCVN 5575",
      "specs": [
        { "k": "Trong mặt phẳng (l_ox)", "v": "Thanh cánh & thanh xiên đầu dàn: l_ox = 1.0·l · Thanh bụng khác: 0.8·l" },
        { "k": "Ngoài mặt phẳng (l_oy)", "v": "Bằng khoảng cách l₁ giữa 2 điểm giằng mái liên tiếp không cho chuyển vị ngang!" },
        { "k": "Độ mảnh giới hạn [λ]", "v": "Thanh cánh & xiên đầu dàn nén: [λ] = 120 · Thanh bụng nén: 150 · Thanh kéo: 400" }
      ],
      "unitWarning": "Đọc cực kỹ đề bài xem giằng đặt ở mắt nào (a, c, e → l_oy = 2l = 6 m)! Sai l_oy là sai sạch φ và [N].",
      "svgType": "truss-bracing"
    },
    {
      "id": "kw-staggered",
      "terms": ["lỗ so le", "bố trí so le", "s²/(4u)", "tiết diện thực"],
      "category": "Cấu kiện chịu kéo (Ch.3)",
      "title": "Diện tích thực A_n khi lỗ bu lông bố trí so le",
      "badge": "Đường phá hoại zíc-zắc",
      "specs": [
        { "k": "Đường thẳng (1 lỗ)", "v": "A_n1 = (b − n₁·d₀)·t" },
        { "k": "Đường zíc-zắc (2 lỗ)", "v": "A_n2 = [b − n₂·d₀ + Σ(s² / 4u)]·t" },
        { "k": "Ký hiệu bắt buộc", "v": "s = bước dọc theo phương lực kéo · u = bước ngang vuông góc lực kéo" },
        { "k": "Đường kính lỗ d₀", "v": "Bu lông thường M20 → d₀ = d + 2 = 22 mm (hoặc +3 mm nếu đề quy định)" }
      ],
      "unitWarning": "Slide gốc Ch.3 tr.4 in thiếu dấu chia ('s²tl(4u)')! Công thức đúng bắt buộc là s²·t/(4u) và chọn A_n = min(A_n1, A_n2).",
      "svgType": "staggered-holes"
    },
    {
      "id": "kw-sigma-td",
      "terms": ["ứng suất tương đương", "σ_td", "1.15γcf", "Von Mises"],
      "category": "Dầm thép (Ch.5)",
      "title": "Kiểm tra Ứng suất tương đương (Tiêu chuẩn bền Von Mises)",
      "badge": "Tại chỗ tiếp giáp cánh–bụng",
      "specs": [
        { "k": "Công thức (không σ_c)", "v": "σ_td = √(σ₁² + 3τ₁²) ≤ 1.15·γ_c·f" },
        { "k": "Ứng suất pháp σ₁", "v": "σ₁ = (M₁ / I_x) · (h_w / 2) = σ_max · (h_w / h)" },
        { "k": "Ứng suất tiếp τ₁", "v": "τ₁ = (V₁ · S_f) / (I_x · t_w) — chú ý dùng S_f của 1 bản cánh!" }
      ],
      "unitWarning": "Không được lấy σ_max ở mép ngoài bản cánh và τ_max ở trục trung hòa ghép chung! Phải tính σ₁, τ₁ tại CÙNG điểm giao cánh–bụng.",
      "svgType": "beam-stress"
    },
    {
      "id": "kw-phi",
      "terms": ["hệ số uốn dọc", "φ", "Bảng D.8", "độ mảnh quy ước"],
      "category": "Ổn định tổng thể (Ch.4 & Ch.6)",
      "title": "Hệ số uốn dọc φ theo 3 nhánh TCVN 5575:2012",
      "badge": "λ̄ = λ·√(f/E)",
      "specs": [
        { "k": "Nhánh 1 (λ̄ ≤ 2.5)", "v": "φ = 1 − (0.073 − 5.53 f/E)·λ̄·√λ̄" },
        { "k": "Nhánh 2 (2.5 < λ̄ ≤ 4.5)", "v": "φ = 1.47 − 13 f/E − (0.371 − 27.3 f/E)λ̄ + (0.0275 − 5.53 f/E)λ̄²" },
        { "k": "Nhánh 3 (λ̄ > 4.5)", "v": "φ = 332 / [λ̄² · (51 − λ̄)]" },
        { "k": "Cảnh báo Bảng D.8", "v": "Tại λ=120, f=240 MPa: slide gốc in nhầm 719 → đúng là 419 (0.419)!" }
      ],
      "unitWarning": "Kiểm tra đúng khoảng của λ̄ trước khi thay công thức! Không dùng diện tích thực A_n khi kiểm tra ổn định tổng thể N/(φA).",
      "svgType": "buckling-curve"
    },
    {
      "id": "kw-gammac",
      "terms": ["γc", "γ_c", "hệ số điều kiện làm việc"],
      "category": "Hệ số TCVN 5575:2012",
      "title": "Hệ số điều kiện làm việc γ_c (Bảng 3 TCVN 5575:2012)",
      "badge": "Bẫy hay quên nhân!",
      "specs": [
        { "k": "Cột đặc & công trình quan trọng", "v": "γ_c = 0.95 (hoặc theo đề bài cho 0.90)" },
        { "k": "Dầm sàn, dàn mái, liên kết", "v": "γ_c = 0.90 (một số đề lấy 1.0 cho đường hàn)" },
        { "k": "Thanh đơn liên kết 1 cánh", "v": "γ_c = 0.75 – 0.80" }
      ],
      "unitWarning": "Đọc kỹ dòng cuối đề thi HCMUT! Đề luôn ghi rõ γ_c cho từng câu (0.90 / 0.95 / 1.0); quên nhân γ_c sẽ trừ ngay điểm kết luận.",
      "svgType": "steel-badge"
    },
    {
      "id": "kw-vm",
      "terms": ["chịu đồng thời V và M", "M = 24 kNm", "M = 36 kNm", "Σr_i²"],
      "category": "Liên kết chịu lệch tâm (Ch.7)",
      "title": "Phân tích Liên kết Hàn / Bu lông chịu đồng thời V & M",
      "badge": "Bẫy đổi kN·m → kN·cm",
      "specs": [
        { "k": "Hàn góc (2 đường đứng)", "v": "τ_V = V/A_w · τ_M = M/W_w · τ_td = √(τ_V² + τ_M²) ≤ (βf_w)_min·γ_c" },
        { "k": "Nhóm bu lông trong MP", "v": "Σr_i² = Σ(x_i² + y_i²) · N_V = V/n · N_Mx = M·y_max/Σr_i² · N_My = M·x_max/Σr_i²" },
        { "k": "Hợp lực bu lông góc nguy hiểm", "v": "N_max = √[N_Mx² + (N_V + N_My)²] ≤ min([N]_vb, [N]_cb)" }
      ],
      "unitWarning": "Luôn đổi M (kN·m) × 100 → kN·cm trước khi chia W_w (cm³) hoặc Σr_i² (cm²)!",
      "svgType": "bolt-group"
    },
    {
      "id": "kw-angle-weld",
      "terms": ["2L 90x8", "đường hàn sống", "đường hàn mép", "k = 0.70"],
      "category": "Hàn thép góc vào bản mã (Ch.7.2)",
      "title": "Phân phối lực Đường hàn Sống & Mép cho Thép góc",
      "badge": "k / (1 − k)",
      "specs": [
        { "k": "Thép góc đều cạnh", "v": "Sống k = 0.70 · Mép (1 − k) = 0.30" },
        { "k": "Không đều — ghép cạnh ngắn", "v": "Sống k = 0.75 · Mép = 0.25" },
        { "k": "Không đều — ghép cạnh dài", "v": "Sống k = 0.60 · Mép = 0.40" },
        { "k": "Chiều dài thực tế L_w", "v": "L_w = l_w + 1 cm (cộng 10 mm đầu mút không ngấu), làm tròn lên cm chẵn" }
      ],
      "unitWarning": "Thanh ghép 2 thép góc (2L) có 2 đường hàn sống và 2 đường hàn mép → mẫu số NHÂN 2! Nếu chỉ có 1 thép góc đơn thì KHÔNG nhân 2.",
      "svgType": "weld-throat"
    }
  ]
}
,
  "problems": {
  "problems": [
    {
      "id": "P1",
      "code": "BT-01",
      "chapter": 4,
      "pillar": "Cột đặc nén đúng tâm",
      "heatmapId": "ht-col",
      "title": "Kiểm tra Cột đặc chữ I tổ hợp hàn có lỗ khoét bản bụng",
      "difficulty": "Chuẩn đề CK",
      "estimatedMinutes": 20,
      "examRef": "Chuẩn hóa từ CK_210808 & Chapt III (đã sửa lỗi A_n & Bảng D.8)",
      "verdict": "FAIL",
      "verdictLabel": "KHÔNG ĐẠT — [N] = 985.41 kN < 1400 kN",
      "remediation": "Tiết diện I 320×200×8×12 không đủ khả năng chịu lực theo ổn định tổng thể quanh trục y (σ_φ = 28.34 > 19.95 kN/cm²). Cách khắc phục: (1) Bổ sung thanh giằng ngang giữa cột giảm l_oy xuống 2.0 m, hoặc (2) Tăng bề rộng/chiều dày bản cánh lên b_f = 280 mm, t_f = 16 mm.",
      "statementNew": "Kiểm tra khả năng chịu lực của cột đặc chữ I đối xứng tổ hợp hàn I 320x200x8x12 (h = 320 mm, h_w = 296 mm, t_w = 8 mm, b_f = 200 mm, t_f = 12 mm). Cột chế tạo từ thép CCT34 (f = 21 kN/cm², E = 2.06×10⁴ kN/cm²), hệ số điều kiện làm việc γc = 0.95. Chiều dài tính toán l_ox = 6.0 m, l_oy = 4.0 m, chịu lực nén đúng tâm N = 1400 kN. Trên bản bụng có 2 lỗ bu lông M20 (d₀ = 22 mm) trên cùng một mặt cắt ngang. Giới hạn độ mảnh [λ] = 120.",
      "statementOld": "Kiểm tra khả năng chịu lực của cột đặc chữ I đối xứng tổ hợp hàn I 320x200x8x12 (h = 320 mm, h_b = 296 mm, δ_b = 8 mm, b_c = 200 mm, δ_c = 12 mm). Thép CCT34 (R = 2100 daN/cm², E = 2.06×10⁶ daN/cm²), hệ số m = 0.95. Chiều dài tính toán l_x = 6.0 m, l_y = 4.0 m, lực nén N = 140 000 daN. Bản bụng khoét 2 lỗ M20 (d₀ = 22 mm) trên cùng tiết diện. Giới hạn [λ] = 120.",
      "highlightableTokens": [
        { "text": "I 320x200x8x12", "glossaryId": "kw-i320" },
        { "text": "CCT34", "glossaryId": "kw-cct34" },
        { "text": "γc = 0.95", "glossaryId": "kw-gammac" },
        { "text": "m = 0.95", "glossaryId": "kw-gammac" },
        { "text": "M20", "glossaryId": "kw-bolt-88" },
        { "text": "l_ox = 6.0 m", "glossaryId": "kw-phi" },
        { "text": "l_x = 6.0 m", "glossaryId": "kw-phi" }
      ],
      "svgDiagramConfig": {
        "type": "column-i",
        "hotspots": [
          { "id": "flange", "label": "Bản cánh 200×12 mm", "detail": "b₀ = (200 − 8)/2 = 96 mm → b₀/t_f = 8.00 ≤ 19.74 (Ổn định cục bộ ĐẠT)" },
          { "id": "web", "label": "Bản bụng 296×8 mm + 2 lỗ Ø22", "detail": "A_gy = 2×2.2×0.8 = 3.52 cm² → A_n = 68.16 cm² (Chú ý dùng t_w = 0.8 cm!)" },
          { "id": "load", "label": "Lực nén N = 1400 kN", "detail": "Gây σ_b = 20.54 kN/cm² và σ_φ = 28.34 kN/cm² > γ_c·f = 19.95 kN/cm²" },
          { "id": "buckling", "label": "Mất ổn định trục yếu y-y", "detail": "l_oy = 400 cm, i_y = 4.73 cm → λ_y = 84.63 > λ_x = 44.35 → φ = 0.689" }
        ]
      },
      "steps": [
        {
          "id": "P1-S1",
          "title": "Bước 1: Tính diện tích nguyên A và diện tích thực A_n",
          "explanation": "Tính tổng diện tích 2 bản cánh và bản bụng. Khi trừ lỗ bu lông trên bản bụng, phải nhân đúng chiều dày bản bụng t_w = 0.8 cm.",
          "formulaNew": "A = 2(b_f t_f) + h_w t_w = 2(20 \\times 1.2) + 29.6 \\times 0.8 = 71.68\\text{ cm}^2 \\\\ A_n = A - 2 d_0 t_w = 71.68 - 2 \\times 2.2 \\times 0.8 = 68.16\\text{ cm}^2",
          "formulaOld": "F = 2(b_c \\delta_c) + h_b \\delta_b = 71.68\\text{ cm}^2 \\\\ F_{th} = F - 2 d_0 \\delta_b = 71.68 - 3.52 = 68.16\\text{ cm}^2",
          "hint": "Đổi tất cả kích thước sang cm: b_f = 20 cm, t_f = 1.2 cm, h_w = 29.6 cm, t_w = 0.8 cm, d₀ = 2.2 cm.",
          "checkpoint": {
            "label": "Nhập diện tích thực A_n (F_th)",
            "answerNew": 68.16,
            "answerOld": 68.16,
            "unitNew": "cm²",
            "unitOld": "cm²",
            "tolerancePct": 1.5,
            "unitTrapHint": "Kiểm tra lại xem bạn có quên đổi mm sang cm (1 cm² = 100 mm²) không!"
          },
          "cheatSheetCard": {
            "id": "cs-p1-an",
            "title": "Diện tích thực A_n cột chữ I có lỗ trên bụng",
            "tag": "Ch.4 · Cột đặc",
            "tex": "A_n = A - n_{lỗ} \\cdot d_0 \\cdot t_w"
          }
        },
        {
          "id": "P1-S2",
          "title": "Bước 2: Đặc trưng hình học I_x, I_y và bán kính quán tính i_x, i_y",
          "explanation": "Tính mômen quán tính quanh trục khỏe x-x và trục yếu y-y từ tiết diện nguyên A = 71.68 cm².",
          "formulaNew": "I_x = \\frac{0.8 \\times 29.6^3}{12} + 2\\left(\\frac{20 \\times 1.2^3}{12} + 24 \\times 15.4^2\\right) = 13118.40\\text{ cm}^4 \\Rightarrow i_x = \\sqrt{\\frac{I_x}{A}} = 13.53\\text{ cm} \\\\ I_y = 2\\frac{1.2 \\times 20^3}{12} + \\frac{29.6 \\times 0.8^3}{12} = 1601.26\\text{ cm}^4 \\Rightarrow i_y = \\sqrt{\\frac{I_y}{A}} = 4.73\\text{ cm}",
          "formulaOld": "J_x = 13118.40\\text{ cm}^4 \\Rightarrow r_x = 13.53\\text{ cm} \\\\ J_y = 1601.26\\text{ cm}^4 \\Rightarrow r_y = 4.73\\text{ cm}",
          "hint": "Khoảng cách từ trọng tâm cánh đến trục x là y_c = h_w/2 + t_f/2 = 14.8 + 0.6 = 15.4 cm.",
          "checkpoint": {
            "label": "Nhập bán kính quán tính trục yếu i_y (r_y)",
            "answerNew": 4.73,
            "answerOld": 4.73,
            "unitNew": "cm",
            "unitOld": "cm",
            "tolerancePct": 1.5,
            "unitTrapHint": "Chú ý đơn vị cm (4.73 cm = 47.3 mm)."
          }
        },
        {
          "id": "P1-S3",
          "title": "Bước 3: Độ mảnh λ_max, độ mảnh quy ước λ̄ và hệ số uốn dọc φ",
          "explanation": "Tính λ_x, λ_y rồi lấy λ_max so với [λ] = 120. Do λ̄ = 2.702 nằm trong khoảng (2.5 ; 4.5], áp dụng công thức nhánh 2 của TCVN 5575:2012.",
          "formulaNew": "\\lambda_x = \\frac{600}{13.53} = 44.35 \\quad ; \\quad \\lambda_y = \\frac{400}{4.726} = 84.63 \\le [\\lambda]=120 \\\\ \\bar{\\lambda} = 84.63\\sqrt{\\frac{21}{20600}} = 2.702 \\in (2.5; 4.5] \\\\ \\varphi = 1.47 - 13\\frac{f}{E} - \\left(0.371 - 27.3\\frac{f}{E}\\right)\\bar{\\lambda} + \\left(0.0275 - 5.53\\frac{f}{E}\\right)\\bar{\\lambda}^2 = 0.689",
          "formulaOld": "\\lambda_{\\max} = 84.63 \\le 120 \\quad ; \\quad \\bar{\\lambda} = 2.702 \\Rightarrow \\varphi = 0.689\\text{ (khớp Bảng D.8)}",
          "hint": "Nhớ đổi l_oy = 4.0 m = 400 cm trước khi chia cho i_y = 4.73 cm!",
          "checkpoint": {
            "label": "Nhập hệ số uốn dọc φ (lấy 3 chữ số thập phân)",
            "answerNew": 0.689,
            "answerOld": 0.689,
            "unitNew": "không thứ nguyên",
            "unitOld": "không thứ nguyên",
            "tolerancePct": 1.5,
            "unitTrapHint": "Trong Bảng D.8 ghi 689 nghĩa là 0.689 (bạn bị nhân 1000 lần!)."
          }
        },
        {
          "id": "P1-S4",
          "title": "Bước 4: Kiểm tra bền (tiết diện thực) & Ổn định tổng thể (tiết diện nguyên)",
          "explanation": "Kiểm tra bền dùng A_n = 68.16 cm²; kiểm tra ổn định tổng thể bắt buộc dùng diện tích nguyên A = 71.68 cm² và so với γ_c·f = 0.95 × 21 = 19.95 kN/cm².",
          "formulaNew": "\\sigma_b = \\frac{N}{A_n} = \\frac{1400}{68.16} = 20.54 > 19.95\\text{ kN/cm}^2\\text{ (KHÔNG ĐẠT)} \\\\ \\sigma_\\varphi = \\frac{N}{\\varphi A} = \\frac{1400}{0.6891 \\times 71.68} = 28.34 > 19.95\\text{ kN/cm}^2\\text{ (KHÔNG ĐẠT)}",
          "formulaOld": "\\sigma_b = \\frac{140000}{68.16} = 2054 > mR = 1995\\text{ daN/cm}^2 \\\\ \\sigma_\\varphi = \\frac{140000}{0.6891 \\times 71.68} = 2834 > 1995\\text{ daN/cm}^2\\text{ (KHÔNG ĐẠT)}",
          "hint": "Ổn định tổng thể chia cho φ·A nguyên (71.68 cm²), KHÔNG chia cho A_n!",
          "checkpoint": {
            "label": "Nhập ứng suất ổn định tổng thể σ_φ",
            "answerNew": 28.34,
            "answerOld": 2834,
            "unitNew": "kN/cm²",
            "unitOld": "daN/cm²",
            "tolerancePct": 1.5,
            "unitTrapHint": "Kiểm tra lại chuyển đổi kN/cm² ↔ MPa (×10) hoặc daN/cm² (×100)!"
          }
        },
        {
          "id": "P1-S5",
          "title": "Bước 5: Ổn định cục bộ cánh/bụng & Chốt khả năng chịu lực [N]",
          "explanation": "Cả bản bụng (37.00 ≤ 67.20) và bản cánh (8.00 ≤ 19.74) đều đạt ổn định cục bộ. Khả năng chịu lực của cột bằng min([N]_b, [N]_φ).",
          "formulaNew": "\\frac{h_w}{t_w} = 37.00 \\le (1.2+0.35\\bar{\\lambda})\\sqrt{\\frac{E}{f}} = 67.20\\text{ (ĐẠT)} \\quad ; \\quad \\frac{b_0}{t_f} = 8.00 \\le 19.74\\text{ (ĐẠT)} \\\\ [N] = \\min([N]_b; [N]_\\varphi) = \\min(1359.79;\\; 985.41) = 985.41\\text{ kN} < 1400\\text{ kN}",
          "formulaOld": "[N]_\\varphi = \\varphi F m R = 0.6891 \\times 71.68 \\times 1995 = 98541\\text{ daN} < 140000\\text{ daN}",
          "hint": "[N]_φ = φ × A × γ_c × f = 0.6891 × 71.68 × 19.95.",
          "checkpoint": {
            "label": "Nhập khả năng chịu lực cực đại [N] của cột",
            "answerNew": 985.41,
            "answerOld": 98541,
            "unitNew": "kN",
            "unitOld": "daN",
            "tolerancePct": 1.5,
            "unitTrapHint": "Kiểm tra đơn vị kN ↔ daN (1 kN = 100 daN)!"
          }
        }
      ]
    },
    {
      "id": "P2",
      "code": "BT-02",
      "chapter": 5,
      "pillar": "Dầm thép tổ hợp hàn",
      "heatmapId": "ht-beam-str",
      "title": "Kiểm tra toàn diện Dầm tổ hợp hàn I 600×250×8×12 (Bền, σ_td, Võng, ỔĐCB, Hàn)",
      "difficulty": "Trọng tâm 4 điểm",
      "estimatedMinutes": 25,
      "examRef": "Chuẩn hóa từ CK_211223 (Câu 1), CK_HK211DT & Chapter 4",
      "verdict": "PASS",
      "verdictLabel": "ĐẠT TOÀN DIỆN — Chọn đường hàn cánh–bụng h_f = 6 mm",
      "remediation": "Dầm đạt tất cả điều kiện bền uốn, bền cắt, ứng suất tương đương, độ võng (1/555 ≤ 1/400) và ổn định cục bộ (không cần sườn ngang trung gian, chỉ bố trí sườn gối đầu dầm). Đường hàn cánh-bụng chọn h_f = 6 mm theo Bảng 43.",
      "statementNew": "Dầm thép đơn giản nhịp L = 8.0 m chịu tải phân bố đều tính toán q = 45 kN/m (tải tiêu chuẩn q_tc = 36 kN/m, giới hạn độ võng [Δ/L] = 1/400). Tiết diện chữ I tổ hợp hàn I 600x250x8x12 (h = 600, h_w = 576, t_w = 8, b_f = 250, t_f = 12 mm). Thép CCT34 (f = 21 kN/cm², f_v = 12.18 kN/cm², E = 2.06×10⁴ kN/cm², γc = 0.9). Đường hàn liên kết cánh–bụng dùng que hàn N42 hàn tay. Kiểm tra bền uốn, cắt, ứng suất tương đương tại x = 1.5 m, độ võng, ổn định cục bộ và chọn h_f.",
      "statementOld": "Dầm thép đơn giản nhịp l = 8.0 m chịu tải tính toán q = 4500 daN/m (tiêu chuẩn q^tc = 3600 daN/m, [f/l] = 1/400). Tiết diện I 600x250x8x12 (h = 600, h_b = 576, δ_b = 8, b_c = 250, δ_c = 12 mm). Thép CCT34 (R = 2100, R_c = 1218 daN/cm², E = 2.06×10⁶ daN/cm², m = 0.9). Que hàn N42 hàn tay. Kiểm tra bền, ứng suất tương đương tại x = 1.5 m, độ võng, ổn định cục bộ và chọn h_h.",
      "highlightableTokens": [
        { "text": "I 600x250x8x12", "glossaryId": "kw-i600" },
        { "text": "CCT34", "glossaryId": "kw-cct34" },
        { "text": "γc = 0.9", "glossaryId": "kw-gammac" },
        { "text": "m = 0.9", "glossaryId": "kw-gammac" },
        { "text": "que hàn N42", "glossaryId": "kw-n42" },
        { "text": "Que hàn N42", "glossaryId": "kw-n42" },
        { "text": "ứng suất tương đương", "glossaryId": "kw-sigma-td" }
      ],
      "svgDiagramConfig": {
        "type": "beam-i",
        "hotspots": [
          { "id": "midspan", "label": "Giữa nhịp x = 4.0 m", "detail": "M_max = 360 kN·m = 36 000 kN·cm → σ_max = 16.72 ≤ 18.90 kN/cm² (ĐẠT)" },
          { "id": "support", "label": "Gối tựa x = 0", "detail": "V_max = 180 kN → τ_max = 4.23 ≤ 10.962 kN/cm²; h_f,yc = 1.08 mm → chọn h_f = 6 mm" },
          { "id": "section-x", "label": "Tiết diện x = 1.5 m", "detail": "M₁ = 219.375 kN·m, V₁ = 112.5 kN → σ₁ = 9.78, τ₁ = 1.92 → σ_td = 10.33 ≤ 21.735 kN/cm²" },
          { "id": "deflection", "label": "Độ võng giữa nhịp Δ", "detail": "Δ = 14.43 mm → Δ/L = 1/555 ≤ 1/400 (ĐẠT)" }
        ]
      },
      "steps": [
        {
          "id": "P2-S1",
          "title": "Bước 1: Xác định nội lực cực trị (M_max, V_max) & nội lực tại x = 1.5 m",
          "explanation": "Tính M_max = qL²/8 và V_max = qL/2, sau đó BẮT BUỘC đổi M sang kN·cm (×100) để đồng bộ đơn vị với W_x (cm³).",
          "formulaNew": "M_{\\max} = \\frac{qL^2}{8} = \\frac{45 \\times 8^2}{8} = 360\\text{ kN}\\cdot\\text{m} = 36000\\text{ kN}\\cdot\\text{cm} \\quad ; \\quad V_{\\max} = \\frac{45 \\times 8}{2} = 180\\text{ kN} \\\\ M_1(1.5) = 180(1.5) - \\frac{45(1.5^2)}{2} = 219.375\\text{ kN}\\cdot\\text{m} \\quad ; \\quad V_1 = 112.5\\text{ kN}",
          "formulaOld": "M_{\\max} = 3.6 \\times 10^6\\text{ daN}\\cdot\\text{cm} \\quad ; \\quad Q_{\\max} = 18000\\text{ daN}",
          "hint": "Đừng quên nhân 100 khi đổi kN·m → kN·cm (hoặc ×10⁴ sang daN·cm)!",
          "checkpoint": {
            "label": "Nhập mômen lớn nhất M_max (theo đơn vị cm!)",
            "answerNew": 36000,
            "answerOld": 3600000,
            "unitNew": "kN·cm",
            "unitOld": "daN·cm",
            "tolerancePct": 1.5,
            "unitTrapHint": "Bẫy kinh điển: 360 kN·m = 36 000 kN·cm (nhân 100) = 3 600 000 daN·cm!"
          }
        },
        {
          "id": "P2-S2",
          "title": "Bước 2: Đặc trưng hình học tiết diện I_x, W_x, S_f, S_x",
          "explanation": "Tính mômen quán tính I_x, mômen kháng uốn W_x = 2I_x/h, mômen tĩnh 1 bản cánh S_f và nửa tiết diện S_x.",
          "formulaNew": "I_x = \\frac{0.8 \\times 57.6^3}{12} + 2\\left(\\frac{25 \\times 1.2^3}{12} + 30 \\times 29.4^2\\right) = 64609.00\\text{ cm}^4 \\\\ W_x = \\frac{64609}{30} = 2153.63\\text{ cm}^3 \\quad ; \\quad S_f = 25 \\times 1.2 \\times 29.4 = 882\\text{ cm}^3 \\quad ; \\quad S_x = 1213.78\\text{ cm}^3",
          "formulaOld": "J_x = 64609.00\\text{ cm}^4 \\quad ; \\quad W_x = 2153.63\\text{ cm}^3 \\quad ; \\quad S_f = 882\\text{ cm}^3 \\quad ; \\quad S_x = 1213.78\\text{ cm}^3",
          "hint": "Khoảng cách trọng tâm bản cánh đến trục x là y_f = 57.6/2 + 1.2/2 = 29.4 cm.",
          "checkpoint": {
            "label": "Nhập mômen kháng uốn W_x",
            "answerNew": 2153.63,
            "answerOld": 2153.63,
            "unitNew": "cm³",
            "unitOld": "cm³",
            "tolerancePct": 1.5,
            "unitTrapHint": "W_x = I_x / (h/2) = 64609 / 30 (cm³)."
          }
        },
        {
          "id": "P2-S3",
          "title": "Bước 3: Kiểm tra bền uốn σ_max và bền cắt τ_max",
          "explanation": "So sánh σ_max với γ_c·f = 0.9×21 = 18.90 kN/cm² và τ_max với γ_c·f_v = 0.9×12.18 = 10.962 kN/cm².",
          "formulaNew": "\\sigma_{\\max} = \\frac{36000}{2153.63} = 16.72 \\le 18.90\\text{ kN/cm}^2\\text{ (ĐẠT)} \\\\ \\tau_{\\max} = \\frac{180 \\times 1213.78}{64609 \\times 0.8} = 4.23 \\le 10.962\\text{ kN/cm}^2\\text{ (ĐẠT)}",
          "formulaOld": "\\sigma_{\\max} = 1672 \\le mR = 1890\\text{ daN/cm}^2 \\quad ; \\quad \\tau_{\\max} = 423 \\le mR_c = 1096.2\\text{ daN/cm}^2",
          "hint": "Chia M_max (36000 kN·cm) cho W_x (2153.63 cm³).",
          "checkpoint": {
            "label": "Nhập ứng suất pháp lớn nhất σ_max",
            "answerNew": 16.72,
            "answerOld": 1672,
            "unitNew": "kN/cm²",
            "unitOld": "daN/cm²",
            "tolerancePct": 1.5,
            "unitTrapHint": "Kiểm tra đổi đơn vị M (kN·cm) và ứng suất (kN/cm² ↔ MPa ↔ daN/cm²)!"
          }
        },
        {
          "id": "P2-S4",
          "title": "Bước 4: Kiểm tra ứng suất tương đương σ_td tại x = 1.5 m (giao cánh–bụng)",
          "explanation": "Tại chỗ tiếp giáp cánh–bụng: tính σ₁ = (M₁/W_x)·(h_w/h) và τ₁ = (V₁·S_f)/(I_x·t_w), rồi ghép theo tiêu chuẩn Von Mises.",
          "formulaNew": "\\sigma_1 = \\frac{21937.5}{2153.63}\\frac{57.6}{60} = 9.78\\text{ kN/cm}^2 \\quad ; \\quad \\tau_1 = \\frac{112.5 \\times 882}{64609 \\times 0.8} = 1.92\\text{ kN/cm}^2 \\\\ \\sigma_{td} = \\sqrt{9.78^2 + 3(1.92)^2} = 10.33 \\le 1.15\\gamma_c f = 21.735\\text{ kN/cm}^2\\text{ (ĐẠT)}",
          "formulaOld": "\\sigma_{td} = \\sqrt{978^2 + 3(192)^2} = 1033 \\le 1.15mR = 2173.5\\text{ daN/cm}^2\\text{ (ĐẠT)}",
          "hint": "Chú ý dùng S_f = 882 cm³ (của 1 bản cánh), KHÔNG dùng S_x = 1213.78 cm³!",
          "checkpoint": {
            "label": "Nhập ứng suất tương đương σ_td tại x = 1.5 m",
            "answerNew": 10.33,
            "answerOld": 1033,
            "unitNew": "kN/cm²",
            "unitOld": "daN/cm²",
            "tolerancePct": 1.5,
            "unitTrapHint": "Chú ý đổi M₁ = 219.375 kN·m = 21 937.5 kN·cm!"
          },
          "cheatSheetCard": {
            "id": "cs-p2-sigmatd",
            "title": "Ứng suất tương đương σ_td tại giao cánh–bụng",
            "tag": "Ch.5 · Bẫy S_f",
            "tex": "\\sigma_{td} = \\sqrt{\\sigma_1^2 + 3\\tau_1^2} \\le 1.15\\gamma_c f"
          }
        },
        {
          "id": "P2-S5",
          "title": "Bước 5: Kiểm tra độ võng Δ/L, Ổn định cục bộ & Đường hàn cánh–bụng",
          "explanation": "Đổi tải tiêu chuẩn q_tc = 36 kN/m = 0.36 kN/cm. Sau khi kiểm tra võng và ỔĐCB cánh/bụng, tính chiều cao đường hàn cánh-bụng h_f.",
          "formulaNew": "\\Delta = \\frac{5 \\times 0.36 \\times 800^4}{384 \\times 20600 \\times 64609} = 1.443\\text{ cm} = 14.43\\text{ mm} \\Rightarrow \\frac{\\Delta}{L} = \\frac{1}{555} \\le \\frac{1}{400}\\text{ (ĐẠT)} \\\\ \\frac{b_{of}}{t_f} = 10.08 \\le 15.66\\text{ (ĐẠT)} \\quad ; \\quad \\bar{\\lambda}_w = \\frac{576}{8}\\sqrt{\\frac{21}{20600}} = 2.30 \\le 3.2\\text{ (ĐẠT)} \\\\ h_{f,yc} = \\frac{180 \\times 882}{2 \\times 12.6 \\times 0.9 \\times 64609} = 0.108\\text{ cm} = 1.08\\text{ mm} \\Rightarrow \\text{Chọn } h_f = 6\\text{ mm (Bảng 43)}",
          "formulaOld": "f = 14.43\\text{ mm} \\Rightarrow \\frac{f}{l} = \\frac{1}{555} \\le \\frac{1}{400}\\text{ (ĐẠT)} \\quad ; \\quad \\text{Chọn } h_h = 6\\text{ mm}",
          "hint": "L = 800 cm, q_tc = 0.36 kN/cm, E = 20 600 kN/cm², I_x = 64 609 cm⁴ → kết quả ra cm rồi ×10 sang mm.",
          "checkpoint": {
            "label": "Nhập độ võng lớn nhất Δ giữa nhịp (theo mm)",
            "answerNew": 14.43,
            "answerOld": 14.43,
            "unitNew": "mm",
            "unitOld": "mm",
            "tolerancePct": 1.5,
            "unitTrapHint": "Kiểm tra lại xem bạn đã đổi q_tc = 36 kN/m → 0.36 kN/cm và cm → mm chưa!"
          }
        }
      ]
    },
    {
      "id": "P3",
      "code": "BT-03",
      "chapter": 6,
      "pillar": "Thanh dàn thép & Điểm giằng",
      "heatmapId": "ht-truss",
      "title": "Kiểm tra Thanh cánh trên dàn thép 2L 125×80×10 ghép cạnh dài & Bẫy điểm giằng",
      "difficulty": "Hay gài bẫy l_oy",
      "estimatedMinutes": 18,
      "examRef": "Chuẩn hóa từ CK_211223 (Câu 3), CK_HK211DT (Câu 2) & Chapt V",
      "verdict": "FAIL",
      "verdictLabel": "KHÔNG ĐẠT — λ_y = 181.27 > 120 và [N] = 163.25 kN < 520 kN",
      "remediation": "Do điểm giằng ngoài mặt phẳng chỉ đặt tại a, c, e (l_oy = 6 m = 2·l_ox) mà lại ghép cạnh dài (i_y = 3.31 < i_x = 3.98 cm) nên thanh bị mất ổn định rất sớm ngoài mặt phẳng! Khắc phục: (1) Xoay sang ghép cạnh ngắn (i_y tăng lên 6.11 cm → λ_y giảm còn 98.18), và (2) Bổ sung giằng tại b, d hoặc tăng tiết diện lên 2L 140×90×10.",
      "statementNew": "Thanh cánh trên dàn thép chịu nén N = -520 kN, tiết diện ghép 2L 125x80x10 ghép cạnh dài qua bản mã dày t_bm = 10 mm. Thép CCT34 (f = 21 kN/cm², E = 2.06×10⁴ kN/cm², γc = 0.9). Khoảng cách nút trong mặt phẳng l = 3.0 m, các điểm giằng ngoài mặt phẳng bố trí tại mắt a, c, e cách nhau l₁ = 6.0 m. Tra bảng 1 thanh L 125x80x10: A₁ = 19.70 cm², I_x1 = 311.61 cm⁴, I_y1 = 100.47 cm⁴, z₀ = 4.14 cm, y₀ = 1.92 cm. Kiểm tra ổn định và tính [N] (với [λ] = 120).",
      "statementOld": "Thanh cánh trên dàn chịu nén N = -52 000 daN, tiết diện 2L 125x80x10 ghép cạnh dài qua bản mã δ_bm = 10 mm. Thép CCT34 (R = 2100 daN/cm², E = 2.06×10⁶ daN/cm², m = 0.9). Khoảng cách nút l = 3.0 m, điểm giằng ngoài mặt phẳng tại mắt a, c, e cách nhau l₁ = 6.0 m. Tra bảng 1 thanh: F₁ = 19.70 cm², J_x1 = 311.61, J_y1 = 100.47 cm⁴, z₀ = 4.14, y₀ = 1.92 cm. Kiểm tra ổn định và tính [N].",
      "highlightableTokens": [
        { "text": "2L 125x80x10", "glossaryId": "kw-2l125" },
        { "text": "ghép cạnh dài", "glossaryId": "kw-2l125" },
        { "text": "điểm giằng", "glossaryId": "kw-bracing" },
        { "text": "mắt a, c, e", "glossaryId": "kw-bracing" },
        { "text": "CCT34", "glossaryId": "kw-cct34" }
      ],
      "svgDiagramConfig": {
        "type": "truss-member",
        "hotspots": [
          { "id": "nodes", "label": "Nút a – b – c (l = 3.0 m)", "detail": "Chiều dài tính toán trong mặt phẳng dàn: l_ox = 1.0 × l = 300 cm" },
          { "id": "brace", "label": "Điểm giằng tại a, c, e", "detail": "Mắt b KHÔNG được giằng ngoài mặt phẳng → l_oy = 2l = 600 cm!" },
          { "id": "angle", "label": "Mặt cắt 2L 125×80×10 ghép cạnh dài", "detail": "d_y = y₀ + t_bm/2 = 1.92 + 0.5 = 2.42 cm → i_y = 3.31 cm < i_x = 3.98 cm" }
        ]
      },
      "steps": [
        {
          "id": "P3-S1",
          "title": "Bước 1: Đặc trưng hình học tiết diện ghép 2L 125×80×10 (ghép cạnh dài)",
          "explanation": "Trục x-x không dịch chuyển nên I_x = 2I_x1. Trục y-y cách trọng tâm mỗi thanh một đoạn d_y = y₀ + t_bm/2 = 1.92 + 0.50 = 2.42 cm.",
          "formulaNew": "A = 2A_1 = 39.40\\text{ cm}^2 \\quad ; \\quad I_x = 2(311.61) = 623.22\\text{ cm}^4 \\Rightarrow i_x = 3.98\\text{ cm} \\\\ I_y = 2\\left(100.47 + 19.70 \\times 2.42^2\\right) = 431.68\\text{ cm}^4 \\Rightarrow i_y = \\sqrt{\\frac{431.68}{39.40}} = 3.31\\text{ cm}",
          "formulaOld": "F = 39.40\\text{ cm}^2 \\quad ; \\quad J_x = 623.22\\text{ cm}^4 \\Rightarrow r_x = 3.98\\text{ cm} \\\\ J_y = 431.68\\text{ cm}^4 \\Rightarrow r_y = 3.31\\text{ cm}",
          "hint": "Áp dụng định lý dời trục song song: I_y = 2·[I_y1 + A₁·(y₀ + t_bm/2)²].",
          "checkpoint": {
            "label": "Nhập bán kính quán tính ngoài mặt phẳng i_y (r_y)",
            "answerNew": 3.31,
            "answerOld": 3.31,
            "unitNew": "cm",
            "unitOld": "cm",
            "tolerancePct": 1.5,
            "unitTrapHint": "Kiểm tra lại đơn vị t_bm = 10 mm = 1.0 cm → t_bm/2 = 0.5 cm!"
          }
        },
        {
          "id": "P3-S2",
          "title": "Bước 2: Xác định chiều dài tính toán l_ox, l_oy và độ mảnh λ_x, λ_y",
          "explanation": "Thanh cánh chịu nén lấy l_ox = 1.0·l = 300 cm và l_oy = 1.0·l₁ = 600 cm (vì giằng đặt tại a, c, e).",
          "formulaNew": "\\lambda_x = \\frac{l_{ox}}{i_x} = \\frac{300}{3.977} = 75.43 \\le 120 \\\\ \\lambda_y = \\frac{l_{oy}}{i_y} = \\frac{600}{3.310} = 181.27 > [\\lambda] = 120\\text{ (KHÔNG ĐẠT)}",
          "formulaOld": "\\lambda_x = 75.43 \\quad ; \\quad \\lambda_y = \\lambda_{\\max} = 181.27 > [\\lambda] = 120\\text{ (KHÔNG ĐẠT)}",
          "hint": "l_oy = 6.0 m = 600 cm chia cho i_y = 3.31 cm.",
          "checkpoint": {
            "label": "Nhập độ mảnh lớn nhất λ_max (= λ_y)",
            "answerNew": 181.27,
            "answerOld": 181.27,
            "unitNew": "không thứ nguyên",
            "unitOld": "không thứ nguyên",
            "tolerancePct": 1.5,
            "unitTrapHint": "Chú ý đổi l_oy = 6.0 m = 600 cm trước khi chia!"
          }
        },
        {
          "id": "P3-S3",
          "title": "Bước 3: Độ mảnh quy ước λ̄ và hệ số uốn dọc φ (nhánh 3: λ̄ > 4.5)",
          "explanation": "Tính λ̄ = 181.27 × √(21/20600) = 5.788 > 4.5 nên áp dụng công thức nhánh 3: φ = 332 / [λ̄²(51 − λ̄)].",
          "formulaNew": "\\bar{\\lambda} = 181.27\\sqrt{\\frac{21}{20600}} = 5.788 > 4.5 \\\\ \\varphi = \\frac{332}{5.788^2 (51 - 5.788)} = \\frac{332}{1514.41} = 0.219",
          "formulaOld": "\\bar{\\lambda} = 5.788 \\Rightarrow \\varphi = 0.219",
          "hint": "Cẩn thận chọn đúng nhánh 3 vì λ̄ = 5.788 > 4.5!",
          "checkpoint": {
            "label": "Nhập hệ số uốn dọc φ",
            "answerNew": 0.219,
            "answerOld": 0.219,
            "unitNew": "không thứ nguyên",
            "unitOld": "không thứ nguyên",
            "tolerancePct": 2.0,
            "unitTrapHint": "Nếu ra 219 thì bạn quên chia 1000 từ Bảng D.8!"
          }
        },
        {
          "id": "P3-S4",
          "title": "Bước 4: Kiểm tra ổn định tổng thể (dùng A nguyên!) và tính [N]",
          "explanation": "LƯU Ý: Slide gốc Chapter 5 .ppt có lỗi copy-paste ghi A_n; thực tế thanh nén bắt buộc dùng diện tích nguyên A = 39.40 cm²!",
          "formulaNew": "\\sigma = \\frac{|N|}{\\varphi A} = \\frac{520}{0.2192 \\times 39.40} = 60.20 > \\gamma_c f = 18.90\\text{ kN/cm}^2\\text{ (KHÔNG ĐẠT)} \\\\ [N] = \\varphi A \\gamma_c f = 0.2192 \\times 39.40 \\times 18.90 = 163.25\\text{ kN} < 520\\text{ kN}",
          "formulaOld": "\\sigma = 6020 > mR = 1890\\text{ daN/cm}^2 \\quad ; \\quad [N] = 16325\\text{ daN} < 52000\\text{ daN}",
          "hint": "[N] = 0.2192 × 39.40 × (0.9 × 21).",
          "checkpoint": {
            "label": "Nhập khả năng chịu nén [N] của thanh dàn",
            "answerNew": 163.25,
            "answerOld": 16325,
            "unitNew": "kN",
            "unitOld": "daN",
            "tolerancePct": 1.5,
            "unitTrapHint": "Chú ý quy đổi 1 kN = 100 daN!"
          }
        }
      ]
    },
    {
      "id": "P4",
      "code": "BT-04",
      "chapter": 7,
      "pillar": "Liên kết Hàn góc (V + M)",
      "heatmapId": "ht-weld",
      "title": "Kiểm tra Liên kết Hàn góc 2 đường đứng chịu đồng thời lực cắt V và mômen M",
      "difficulty": "Kinh điển Ch.7.2",
      "estimatedMinutes": 15,
      "examRef": "Chuẩn hóa từ Chapt VI, Ex05-LKHan & CK_HK211DT (Câu 3)",
      "verdict": "PASS",
      "verdictLabel": "ĐẠT — τ_td = 10.68 ≤ 11.34 kN/cm² (tỷ lệ 94.2%)",
      "remediation": "Liên kết đạt điều kiện bền với hệ số sử dụng 94.18%. Lưu ý chiều dài thực tế thi công mỗi đường hàn phải cộng thêm 1 cm: L_w = l_w + 1 = 31 cm.",
      "statementNew": "Kiểm tra liên kết hàn góc gồm 2 đường hàn đứng đối xứng 2 bên liên kết bản mã công xôn vào cánh cột. Chiều dài tính toán mỗi đường hàn l_w = 30 cm, chiều cao đường hàn h_f = 8 mm. Dùng que hàn N42 hàn tay (f_wf = 18 kN/cm², β_f = 0.7), thép bản mã CCT34 (f_u = 34 kN/cm², f_ws = 0.45f_u = 15.3 kN/cm², β_s = 1.0), hệ số γc = 0.9. Liên kết chịu đồng thời V = 180 kN và M = 24 kNm.",
      "statementOld": "Kiểm tra liên kết hàn góc 2 đường đứng đối xứng, chiều dài tính toán l_w = 30 cm, chiều cao h_h = 8 mm. Que hàn N42 (R_g^h = 1800 daN/cm², β_f = 0.7), thép CCT34 (R_cb^h = 1530 daN/cm², β_s = 1.0), m = 0.9. Chịu đồng thời Q = 18 000 daN và M = 240 000 daN·cm (24 kN·m).",
      "highlightableTokens": [
        { "text": "que hàn N42", "glossaryId": "kw-n42" },
        { "text": "Que hàn N42", "glossaryId": "kw-n42" },
        { "text": "CCT34", "glossaryId": "kw-cct34" },
        { "text": "γc = 0.9", "glossaryId": "kw-gammac" },
        { "text": "m = 0.9", "glossaryId": "kw-gammac" },
        { "text": "V = 180 kN và M = 24 kNm", "glossaryId": "kw-vm" },
        { "text": "24 kN·m", "glossaryId": "kw-vm" }
      ],
      "svgDiagramConfig": {
        "type": "weld-vm",
        "hotspots": [
          { "id": "weld-lines", "label": "2 đường hàn góc h_f = 8 mm, l_w = 30 cm", "detail": "A_w = 2×0.8×30 = 48 cm² · W_w = 2×(0.8×30²)/6 = 240 cm³" },
          { "id": "force-v", "label": "Lực cắt V = 180 kN", "detail": "Gây ứng suất cắt đều dọc đường hàn: τ_V = 180/48 = 3.75 kN/cm²" },
          { "id": "moment-m", "label": "Mômen M = 24 kN·m = 2400 kN·cm", "detail": "Gây ứng suất lớn nhất ở 2 đầu mút đường hàn: τ_M = 2400/240 = 10.00 kN/cm²" },
          { "id": "critical-pt", "label": "Điểm cực trị trên cùng", "detail": "τ_td = √(3.75² + 10.00²) = 10.68 ≤ (βf_w)_min·γ_c = 11.34 kN/cm² (ĐẠT)" }
        ]
      },
      "steps": [
        {
          "id": "P4-S1",
          "title": "Bước 1: Xác định mặt phẳng phá hoại (βf_w)_min và cường độ giới hạn",
          "explanation": "So sánh β_f·f_wf (qua kim loại hàn) và β_s·f_ws (qua biên nóng chảy), lấy giá trị nhỏ hơn rồi nhân γ_c.",
          "formulaNew": "\\beta_f f_{wf} = 0.7 \\times 18 = 12.60\\text{ kN/cm}^2 < \\beta_s f_{ws} = 1.0 \\times 15.3 = 15.30\\text{ kN/cm}^2 \\\\ (\\beta f_w)_{\\min}\\gamma_c = 12.60 \\times 0.9 = 11.34\\text{ kN/cm}^2",
          "formulaOld": "(\\beta R^h)_{\\min} = 1260\\text{ daN/cm}^2 \\Rightarrow m(\\beta R^h)_{\\min} = 1134\\text{ daN/cm}^2",
          "hint": "Đừng quên nhân thêm hệ số điều kiện làm việc γ_c = 0.9!",
          "checkpoint": {
            "label": "Nhập cường độ tính toán giới hạn (βf_w)_min · γ_c",
            "answerNew": 11.34,
            "answerOld": 1134,
            "unitNew": "kN/cm²",
            "unitOld": "daN/cm²",
            "tolerancePct": 1.5,
            "unitTrapHint": "Kiểm tra đơn vị kN/cm² (11.34) ↔ MPa (113.4) ↔ daN/cm² (1134)!"
          }
        },
        {
          "id": "P4-S2",
          "title": "Bước 2: Tính đặc trưng hình học quy ước của 2 đường hàn (A_w, W_w)",
          "explanation": "Nhân đôi (×2) vì có 2 đường hàn đối xứng ở hai mặt bản mã; đổi h_f = 8 mm = 0.8 cm.",
          "formulaNew": "A_w = 2 h_f l_w = 2 \\times 0.8 \\times 30 = 48.00\\text{ cm}^2 \\\\ W_w = 2 \\frac{h_f l_w^2}{6} = 2 \\times \\frac{0.8 \\times 30^2}{6} = 240.00\\text{ cm}^3",
          "formulaOld": "F_h = 48.00\\text{ cm}^2 \\quad ; \\quad W_h = 240.00\\text{ cm}^3",
          "hint": "Công thức mômen kháng uốn hình chữ nhật là b·h²/6, với b = h_f = 0.8 cm và h = l_w = 30 cm.",
          "checkpoint": {
            "label": "Nhập mômen kháng uốn W_w của 2 đường hàn",
            "answerNew": 240,
            "answerOld": 240,
            "unitNew": "cm³",
            "unitOld": "cm³",
            "tolerancePct": 1.5,
            "unitTrapHint": "Chú ý h_f = 8 mm = 0.8 cm (nếu giữ 8 mm sẽ lệch 10 lần!)."
          }
        },
        {
          "id": "P4-S3",
          "title": "Bước 3: Đổi đơn vị mômen M & Tính ứng suất τ_V, τ_M",
          "explanation": "BẪY QUAN TRỌNG: Đổi M = 24 kN·m = 2400 kN·cm trước khi chia W_w = 240 cm³!",
          "formulaNew": "\\tau_V = \\frac{V}{A_w} = \\frac{180}{48.00} = 3.75\\text{ kN/cm}^2 \\\\ \\tau_M = \\frac{M}{W_w} = \\frac{24 \\times 100}{240.00} = 10.00\\text{ kN/cm}^2",
          "formulaOld": "\\tau_Q = \\frac{18000}{48} = 375\\text{ daN/cm}^2 \\quad ; \\quad \\tau_M = \\frac{240000}{240} = 1000\\text{ daN/cm}^2",
          "hint": "24 kN·m = 2400 kN·cm chia cho 240 cm³ ra số cực đẹp!",
          "checkpoint": {
            "label": "Nhập ứng suất do mômen τ_M",
            "answerNew": 10.0,
            "answerOld": 1000,
            "unitNew": "kN/cm²",
            "unitOld": "daN/cm²",
            "tolerancePct": 1.5,
            "unitTrapHint": "Nếu bạn ra 0.10 thì chính xác là QUÊN ĐỔI M từ kN·m sang kN·cm (×100)!"
          }
        },
        {
          "id": "P4-S4",
          "title": "Bước 4: Tổng hợp ứng suất tương đương τ_td & Kết luận",
          "explanation": "Hai thành phần τ_V (thẳng đứng) và τ_M (nằm ngang) vuông góc nhau tại điểm đầu mút nên tổng hợp theo Pitago.",
          "formulaNew": "\\tau_{td} = \\sqrt{\\tau_V^2 + \\tau_M^2} = \\sqrt{3.75^2 + 10.00^2} = 10.68 \\le 11.34\\text{ kN/cm}^2\\text{ (ĐẠT)}",
          "formulaOld": "\\tau_{td} = \\sqrt{375^2 + 1000^2} = 1068 \\le 1134\\text{ daN/cm}^2\\text{ (ĐẠT)}",
          "hint": "√(3.75² + 10²) = √114.0625.",
          "checkpoint": {
            "label": "Nhập ứng suất tổng hợp τ_td",
            "answerNew": 10.68,
            "answerOld": 1068,
            "unitNew": "kN/cm²",
            "unitOld": "daN/cm²",
            "tolerancePct": 1.5,
            "unitTrapHint": "Kiểm tra đơn vị kN/cm² ↔ daN/cm² (×100)!"
          }
        }
      ]
    },
    {
      "id": "P5",
      "code": "BT-05",
      "chapter": 7,
      "pillar": "Liên kết Bu lông (V + M)",
      "heatmapId": "ht-bolt",
      "title": "Kiểm tra Nhóm 8 Bu lông M20 cấp bền 8.8 chịu đồng thời V & M trong mặt phẳng",
      "difficulty": "Trụ cột Ch.7.3",
      "estimatedMinutes": 18,
      "examRef": "Chuẩn hóa từ CK_210808 (Câu 2), CK_211223 & Chapt VI",
      "verdict": "PASS",
      "verdictLabel": "ĐẠT — N_max = 69.29 ≤ [N]_min = 85.32 kN (Ép mặt chi phối)",
      "remediation": "Nhóm 8 bu lông M20 cấp 8.8 đạt yêu cầu (tỷ lệ làm việc 81.2%). Lưu ý ở bài này ép mặt bản mã ([N]_cb = 85.32 kN) nhỏ hơn chịu cắt thân bu lông ([N]_vb = 90.43 kN) nên ép mặt quyết định.",
      "statementNew": "Liên kết bản mã vào cánh cột bằng 8 bu lông (2 cột × 4 hàng), bu lông thô cấp bền 8.8, đường kính M20 (d = 20 mm, A = 3.14 cm², f_vb = 32 kN/cm²), thép bản mã CCT34 (f_cb = 39.5 kN/cm²), γ_b = 0.9, n_v = 1 mặt cắt, Σt_min = 12 mm. Khoảng cách ngang giữa 2 cột là 10 cm (x_i = ±5 cm), khoảng cách dọc các hàng là 8 cm (y_i = ±4, ±12 cm). Liên kết chịu đồng thời V = 200 kN và M = 36 kNm trong mặt phẳng.",
      "statementOld": "Liên kết 8 bu lông thô cấp 8.8, M20 (d = 2.0 cm, F_b = 3.14 cm², R_c^b = 3200 daN/cm²), thép CCT34 (R_em^b = 3950 daN/cm²), m_b = 0.9, n_v = 1, Σδ_min = 1.2 cm. Tọa độ x_i = ±5 cm, y_i = ±4, ±12 cm. Chịu Q = 20 000 daN và M = 360 000 daN·cm (36 kN·m).",
      "highlightableTokens": [
        { "text": "cấp bền 8.8", "glossaryId": "kw-bolt-88" },
        { "text": "cấp 8.8", "glossaryId": "kw-bolt-88" },
        { "text": "M20", "glossaryId": "kw-bolt-88" },
        { "text": "CCT34", "glossaryId": "kw-cct34" },
        { "text": "V = 200 kN và M = 36 kNm", "glossaryId": "kw-vm" },
        { "text": "36 kN·m", "glossaryId": "kw-vm" }
      ],
      "svgDiagramConfig": {
        "type": "bolt-vm",
        "hotspots": [
          { "id": "centroid", "label": "Trọng tâm nhóm O (0, 0)", "detail": "Σr_i² = 8(5²) + 4(4²) + 4(12²) = 840 cm²" },
          { "id": "corner-bolt", "label": "Bu lông góc nguy hiểm (+5, +12)", "detail": "r_max = √(5²+12²) = 13 cm; N_Mx = 51.43 kN, N_My = 21.43 kN cùng chiều N_V = 25 kN → N_max = 69.29 kN" },
          { "id": "plate-bear", "label": "Kiểm tra Cắt & Ép mặt", "detail": "[N]_vb = 90.43 kN | [N]_cb = 85.32 kN → Ép mặt chi phối!" }
        ]
      },
      "steps": [
        {
          "id": "P5-S1",
          "title": "Bước 1: Tính tổng bình phương khoảng cách Σr_i² của nhóm 8 bu lông",
          "explanation": "Lập tọa độ tâm O đối xứng: cả 8 bu lông đều có |x_i| = 5 cm; 4 bu lông hàng trong có |y_i| = 4 cm; 4 bu lông hàng ngoài có |y_i| = 12 cm.",
          "formulaNew": "\\sum r_i^2 = \\sum (x_i^2 + y_i^2) = 8(5^2) + 4(4^2) + 4(12^2) = 200 + 64 + 576 = 840\\text{ cm}^2 \\\\ r_{\\max} = \\sqrt{5^2 + 12^2} = 13.00\\text{ cm}",
          "formulaOld": "\\sum r_i^2 = 840\\text{ cm}^2 \\quad ; \\quad r_{\\max} = 13.00\\text{ cm}",
          "hint": "Cẩn thận đếm đủ 8 bu lông (8×5² + 4×4² + 4×12²), KHÔNG quên nhân số bu lông mỗi hàng!",
          "checkpoint": {
            "label": "Nhập tổng bình phương khoảng cách Σr_i²",
            "answerNew": 840,
            "answerOld": 840,
            "unitNew": "cm²",
            "unitOld": "cm²",
            "tolerancePct": 1.5,
            "unitTrapHint": "Kiểm tra đơn vị cm² (840 cm² = 84 000 mm²)."
          }
        },
        {
          "id": "P5-S2",
          "title": "Bước 2: Phân tích thành phần lực N_V, N_Mx, N_My tại bu lông góc nguy hiểm",
          "explanation": "Đổi M = 36 kN·m = 3600 kN·cm! Ở bu lông góc bên phải (+5, +12), thành phần đứng N_My cùng chiều đi xuống với lực cắt N_V.",
          "formulaNew": "N_V = \\frac{V}{n} = \\frac{200}{8} = 25.00\\text{ kN} \\\\ N_{Mx} = \\frac{M \\cdot y_{\\max}}{\\sum r_i^2} = \\frac{3600 \\times 12}{840} = 51.43\\text{ kN} \\quad ; \\quad N_{My} = \\frac{3600 \\times 5}{840} = 21.43\\text{ kN}",
          "formulaOld": "N_Q = 2500\\text{ daN} \\quad ; \\quad N_{Mx} = 5143\\text{ daN} \\quad ; \\quad N_{My} = 2143\\text{ daN}",
          "hint": "M = 36 kN·m = 3600 kN·cm; y_max = 12 cm; Σr_i² = 840 cm².",
          "checkpoint": {
            "label": "Nhập thành phần lực ngang do mômen N_Mx",
            "answerNew": 51.43,
            "answerOld": 5143,
            "unitNew": "kN",
            "unitOld": "daN",
            "tolerancePct": 1.5,
            "unitTrapHint": "Nếu ra 0.514 thì bạn QUÊN đổi M = 36 kN·m × 100 → 3600 kN·cm!"
          }
        },
        {
          "id": "P5-S3",
          "title": "Bước 3: Tổng hợp lực lớn nhất tác dụng lên 1 bu lông góc (N_max)",
          "explanation": "Cộng đại số 2 thành phần thẳng đứng (N_V + N_My) rồi tổng hợp Pitago với thành phần ngang N_Mx.",
          "formulaNew": "N_{\\max} = \\sqrt{N_{Mx}^2 + (N_V + N_{My})^2} = \\sqrt{51.43^2 + (25 + 21.43)^2} = 69.29\\text{ kN}",
          "formulaOld": "N_{\\max} = \\sqrt{5143^2 + (2500 + 2143)^2} = 6929\\text{ daN}",
          "hint": "√(51.4286² + 46.4286²) = 485/7 = 69.29 kN.",
          "checkpoint": {
            "label": "Nhập lực tác dụng lớn nhất N_max lên bu lông góc",
            "answerNew": 69.29,
            "answerOld": 6929,
            "unitNew": "kN",
            "unitOld": "daN",
            "tolerancePct": 1.5,
            "unitTrapHint": "Kiểm tra đơn vị kN ↔ daN (×100)!"
          }
        },
        {
          "id": "P5-S4",
          "title": "Bước 4: Tính khả năng chịu cắt [N]_vb, ép mặt [N]_cb & Kết luận",
          "explanation": "Tính cả 2 trạng thái phá hoại (chú ý chịu cắt dùng diện tích thân A = 3.14 cm²; ép mặt dùng d = 2.0 cm và Σt_min = 1.2 cm), chọn giá trị nhỏ hơn [N]_min.",
          "formulaNew": "[N]_{vb} = \\gamma_b A f_{vb} n_v = 0.9 \\times 3.14 \\times 32 \\times 1 = 90.43\\text{ kN} \\\\ [N]_{cb} = \\gamma_b d f_{cb} \\sum t_{\\min} = 0.9 \\times 2.0 \\times 39.5 \\times 1.2 = 85.32\\text{ kN} \\\\ [N]_{\\min} = \\min(90.43;\\; 85.32) = 85.32\\text{ kN} \\ge N_{\\max} = 69.29\\text{ kN}\\text{ (ĐẠT)}",
          "formulaOld": "[N]_c^b = 9043\\text{ daN} \\quad ; \\quad [N]_{em}^b = 8532\\text{ daN} \\Rightarrow [N]_{\\min} = 8532 \\ge 6929\\text{ daN (ĐẠT)}",
          "hint": "Đổi d = 20 mm = 2.0 cm và Σt_min = 12 mm = 1.2 cm trước khi nhân với f_cb = 39.5 kN/cm²!",
          "checkpoint": {
            "label": "Nhập khả năng chịu lực nhỏ nhất [N]_min của 1 bu lông",
            "answerNew": 85.32,
            "answerOld": 8532,
            "unitNew": "kN",
            "unitOld": "daN",
            "tolerancePct": 1.5,
            "unitTrapHint": "Kiểm tra đơn vị d = 2.0 cm, Σt_min = 1.2 cm và đơn vị kN ↔ daN!"
          }
        }
      ]
    },
    {
      "id": "P6",
      "code": "BT-06",
      "chapter": 3,
      "pillar": "Thanh kéo lỗ so le + Hàn thép góc",
      "heatmapId": "ht-tension",
      "title": "Tính tiết diện thực A_n (lỗ so le) & Thiết kế đường hàn sống/mép thép góc 2L 90×8",
      "difficulty": "Lấp lỗ hổng Ch.3 + Ch.7.2",
      "estimatedMinutes": 16,
      "examRef": "Tổng hợp Ch.3 (Slide 4 đã sửa s²t/4u) + VD01 VDChuong7_02",
      "verdict": "PASS",
      "verdictLabel": "ĐẠT — σ = 17.08 ≤ 18.90 kN/cm² · Hàn 2L: L_w1 = 20 cm, L_w2 = 9 cm",
      "remediation": "Phần (a) phá hoại theo đường zíc-zắc (A_n = 24.59 cm²) nhưng vẫn đạt điều kiện bền. Phần (b) bố trí 2 đường hàn sống dài thực tế L_w1 = 20 cm và 2 đường hàn mép dài thực tế L_w2 = 9 cm (đều thỏa 4 cm ≤ l_w ≤ 35.7 cm).",
      "statementNew": "Phần a (Ch.3): Bản thép kéo 240×12 mm (thép CCT34, f = 21 kN/cm², γc = 0.9) chịu lực kéo đúng tâm N = 420 kN. Bản thép có 2 hàng lỗ bu lông M20 (d₀ = 22 mm) bố trí so le với bước dọc s = 50 mm, bước ngang u = 70 mm. Tìm diện tích thực nhỏ nhất A_n và kiểm tra bền kéo.\nPhần b (Ch.7.2): Nối thanh dàn kéo 2L 90x8 (đều cạnh, k = 0.70) chịu lực kéo N = 360 kN vào bản mã bằng đường hàn góc que hàn N42, h_f = 6 mm, γc = 0.9. Tính chiều dài tính toán đường hàn sống l_w1 và đường hàn mép l_w2.",
      "statementOld": "Phần a: Bản thép kéo 240×12 mm (CCT34, R = 2100 daN/cm², m = 0.9), N = 42 000 daN, 2 hàng lỗ M20 (d₀ = 2.2 cm) bố trí so le s = 5.0 cm, u = 7.0 cm. Tìm F_th và kiểm tra bền.\nPhần b: Nối thanh kéo 2L 90x8 (k = 0.70, N = 36 000 daN) vào bản mã, que N42, h_h = 6 mm, m = 0.9. Tính l_w1 (sống) và l_w2 (mép).",
      "highlightableTokens": [
        { "text": "lỗ so le", "glossaryId": "kw-staggered" },
        { "text": "bố trí so le", "glossaryId": "kw-staggered" },
        { "text": "2L 90x8", "glossaryId": "kw-angle-weld" },
        { "text": "k = 0.70", "glossaryId": "kw-angle-weld" },
        { "text": "que hàn N42", "glossaryId": "kw-n42" },
        { "text": "CCT34", "glossaryId": "kw-cct34" }
      ],
      "svgDiagramConfig": {
        "type": "tension-staggered",
        "hotspots": [
          { "id": "straight-path", "label": "Đường phá hoại thẳng (1–1)", "detail": "Đi qua 1 lỗ: A_n1 = (24.0 − 2.2) × 1.2 = 26.16 cm²" },
          { "id": "zigzag-path", "label": "Đường phá hoại zíc-zắc (1–2)", "detail": "Đi qua 2 lỗ: b_n2 = 24 − 4.4 + 5²/(4×7) = 20.493 cm → A_n2 = 24.59 cm² (NGUY HIỂM HƠN!)" },
          { "id": "heel-weld", "label": "Đường hàn sống (2 đường, k = 0.70)", "detail": "N₁ = 252 kN → l_w1,yc = 18.52 cm → chọn L_w1 = 20 cm" },
          { "id": "toe-weld", "label": "Đường hàn mép (2 đường, 1−k = 0.30)", "detail": "N₂ = 108 kN → l_w2,yc = 7.94 cm → chọn L_w2 = 9 cm" }
        ]
      },
      "steps": [
        {
          "id": "P6-S1",
          "title": "Bước 1 (Phần a): So sánh đường phá hoại thẳng & zíc-zắc tìm A_n",
          "explanation": "Áp dụng công thức chuẩn đã sửa lỗi slide Ch.3: b_n2 = b − 2d₀ + s²/(4u), rồi lấy giá trị nhỏ hơn giữa A_n1 và A_n2.",
          "formulaNew": "A_{n1} = (24.0 - 2.2) \\times 1.2 = 26.16\\text{ cm}^2 \\\\ A_{n2} = \\left(24.0 - 2 \\times 2.2 + \\frac{5.0^2}{4 \\times 7.0}\\right) \\times 1.2 = 20.493 \\times 1.2 = 24.59\\text{ cm}^2 \\\\ \\Rightarrow A_n = \\min(26.16;\\; 24.59) = 24.59\\text{ cm}^2",
          "formulaOld": "F_{th,1} = 26.16\\text{ cm}^2 \\quad ; \\quad F_{th,2} = 24.59\\text{ cm}^2 \\Rightarrow F_{th} = 24.59\\text{ cm}^2",
          "hint": "5² / (4 × 7) = 25 / 28 = 0.8929 cm. Nhớ cộng số hạng này chứ không phải trừ!",
          "checkpoint": {
            "label": "Nhập diện tích tiết diện thực nhỏ nhất A_n (F_th)",
            "answerNew": 24.59,
            "answerOld": 24.59,
            "unitNew": "cm²",
            "unitOld": "cm²",
            "tolerancePct": 1.5,
            "unitTrapHint": "Kiểm tra lại đơn vị cm (24 cm × 1.2 cm, d₀ = 2.2 cm, s = 5 cm, u = 7 cm)!"
          }
        },
        {
          "id": "P6-S2",
          "title": "Bước 2 (Phần a): Kiểm tra bền kéo bản thép",
          "explanation": "Kiểm tra điều kiện bền σ = N / A_n ≤ γ_c · f = 0.9 × 21 = 18.90 kN/cm².",
          "formulaNew": "\\sigma = \\frac{N}{A_n} = \\frac{420}{24.591} = 17.08 \\le \\gamma_c f = 18.90\\text{ kN/cm}^2\\text{ (ĐẠT)}",
          "formulaOld": "\\sigma = \\frac{42000}{24.591} = 1708 \\le mR = 1890\\text{ daN/cm}^2\\text{ (ĐẠT)}",
          "hint": "420 / 24.5914 = 17.08 kN/cm².",
          "checkpoint": {
            "label": "Nhập ứng suất kéo thực tế σ",
            "answerNew": 17.08,
            "answerOld": 1708,
            "unitNew": "kN/cm²",
            "unitOld": "daN/cm²",
            "tolerancePct": 1.5,
            "unitTrapHint": "Kiểm tra đơn vị kN/cm² ↔ MPa (×10) ↔ daN/cm² (×100)!"
          }
        },
        {
          "id": "P6-S3",
          "title": "Bước 3 (Phần b): Phân phối lực & Tính chiều dài đường hàn sống l_w1,yc",
          "explanation": "Thanh 2L 90×8 đều cạnh (k = 0.70) có 2 đường hàn sống chịu N₁ = 0.70 × 360 = 252 kN. Mẫu số có hệ số 2 vì ghép 2 thép góc!",
          "formulaNew": "N_1 = 0.70 \\times 360 = 252\\text{ kN} \\quad ; \\quad (\\beta f_w)_{\\min}\\gamma_c = 12.6 \\times 0.9 = 11.34\\text{ kN/cm}^2 \\\\ l_{w1,yc} = \\frac{N_1}{2 \\cdot h_f \\cdot (\\beta f_w)_{\\min} \\gamma_c} = \\frac{252}{2 \\times 0.6 \\times 11.34} = 18.52\\text{ cm} \\Rightarrow L_{w1} = 20\\text{ cm}",
          "formulaOld": "l_{w1,yc} = \\frac{25200}{2 \\times 0.6 \\times 1134} = 18.52\\text{ cm} \\Rightarrow L_{w1} = 20\\text{ cm}",
          "hint": "h_f = 6 mm = 0.6 cm; mẫu số = 2 × 0.6 × 11.34 = 13.608 kN/cm.",
          "checkpoint": {
            "label": "Nhập chiều dài tính toán yêu cầu đường hàn sống l_w1,yc",
            "answerNew": 18.52,
            "answerOld": 18.52,
            "unitNew": "cm",
            "unitOld": "cm",
            "tolerancePct": 1.5,
            "unitTrapHint": "Chú ý h_f = 6 mm = 0.6 cm (nếu giữ 6 mm sẽ lệch 10 lần!)."
          }
        },
        {
          "id": "P6-S4",
          "title": "Bước 4 (Phần b): Tính chiều dài đường hàn mép l_w2,yc & Kiểm tra cấu tạo",
          "explanation": "2 đường hàn mép chịu N₂ = 0.30 × 360 = 108 kN. Kiểm tra điều kiện cấu tạo: 4 cm ≤ l_w ≤ 85·β_f·h_f = 35.7 cm.",
          "formulaNew": "N_2 = 0.30 \\times 360 = 108\\text{ kN} \\\\ l_{w2,yc} = \\frac{108}{2 \\times 0.6 \\times 11.34} = 7.94\\text{ cm} \\Rightarrow L_{w2} = 9\\text{ cm}\\; (l_{w2}=8\\text{ cm} \\in [4;\\; 35.7]\\text{ cm, ĐẠT})",
          "formulaOld": "l_{w2,yc} = 7.94\\text{ cm} \\Rightarrow L_{w2} = 9\\text{ cm (ĐẠT)}",
          "hint": "108 / 13.608 = 7.94 cm → cộng 1 cm đầu mút và làm tròn thành L_w2 = 9 cm.",
          "checkpoint": {
            "label": "Nhập chiều dài tính toán yêu cầu đường hàn mép l_w2,yc",
            "answerNew": 7.94,
            "answerOld": 7.94,
            "unitNew": "cm",
            "unitOld": "cm",
            "tolerancePct": 1.5,
            "unitTrapHint": "Chú ý h_f = 0.6 cm và kết quả tính theo cm!"
          }
        }
      ]
    }
  ],
  "examPresets": [
    {
      "id": "exam-60",
      "title": "Đề Thực Chiến Nước Rút 60 Phút (Format CK 211223 / 210808)",
      "durationMinutes": 60,
      "subtitle": "3 câu tự luận · 10 điểm · Được mở tài liệu giấy (khóa gợi ý & Smart Highlight)",
      "questions": [
        { "problemId": "P1", "points": 3.5, "checkpointStepId": "P1-S5", "prompt": "Câu 1 (3.5 điểm — Ch.4 Cột đặc): Kiểm tra ổn định tổng thể & tìm khả năng chịu lực [N] của cột I 320×200×8×12 (CCT34, γc = 0.95, l_ox = 6 m, l_oy = 4 m, 2 lỗ Ø22 trên bụng)." },
        { "problemId": "P3", "points": 3.0, "checkpointStepId": "P3-S4", "prompt": "Câu 2 (3.0 điểm — Ch.6 Thanh dàn): Thanh cánh trên 2L 125×80×10 ghép cạnh dài, l = 3 m, điểm giằng a, c, e (l₁ = 6 m). Tính λ_max, φ và khả năng chịu nén [N]." },
        { "problemId": "P5", "points": 3.5, "checkpointStepId": "P5-S3", "prompt": "Câu 3 (3.5 điểm — Ch.7 Bu lông): Nhóm 8 bu lông M20 cấp 8.8 (x=±5, y=±4,±12 cm) chịu V = 200 kN, M = 36 kN·m. Tìm lực lớn nhất N_max tác dụng lên 1 bu lông góc." }
      ]
    },
    {
      "id": "exam-90",
      "title": "Đề Chuẩn Đề Cương CI2133 — 90 Phút (Phủ đủ 4 Trụ cột)",
      "durationMinutes": 90,
      "subtitle": "4 câu tự luận · 10 điểm · Chuẩn thời lượng Đề cương HCMUT CI2133",
      "questions": [
        { "problemId": "P1", "points": 2.5, "checkpointStepId": "P1-S5", "prompt": "Câu 1 (2.5 điểm — Ch.4 Cột đặc): Xác định khả năng chịu lực [N] của cột tổ hợp I 320×200×8×12 (CCT34, γc = 0.95)." },
        { "problemId": "P2", "points": 3.0, "checkpointStepId": "P2-S4", "prompt": "Câu 2 (3.0 điểm — Ch.5 Dầm tổ hợp hàn): Kiểm tra dầm I 600×250×8×12 (L = 8 m, q = 45 kN/m) — chốt ứng suất tương đương σ_td tại x = 1.5 m." },
        { "problemId": "P4", "points": 2.0, "checkpointStepId": "P4-S4", "prompt": "Câu 3 (2.0 điểm — Ch.7.2 Hàn góc): 2 đường hàn đứng l_w = 30 cm, h_f = 8 mm (que N42, CCT34, γc = 0.9) chịu V = 180 kN, M = 24 kN·m. Tính ứng suất tổng hợp τ_td." },
        { "problemId": "P6", "points": 2.5, "checkpointStepId": "P6-S1", "prompt": "Câu 4 (2.5 điểm — Ch.3 Kéo lỗ so le): Bản thép 240×12 mm có 2 hàng lỗ M20 so le (s = 50, u = 70 mm). Xác định diện tích tiết diện thực nhỏ nhất A_n." }
      ]
    }
  ]
}
,
  "cheatSheet": {
  "presets": [
    {
      "id": "steel-grades",
      "chapter": 2,
      "title": "Bảng Mác Thép Cacbon & Hợp kim thấp (TCVN 5575:2012)",
      "tag": "Ch.2 · Bảng 5 & 6",
      "pinnedByDefault": true,
      "type": "table",
      "headers": ["Mác thép", "Bề dày t (mm)", "f_u (MPa)", "f_y (MPa)", "f (kN/cm²)", "f_v = 0.58f"],
      "rows": [
        ["CCT34", "t ≤ 20", "340", "220", "21.0", "12.18"],
        ["CCT34", "20 < t ≤ 40", "340", "210", "20.0", "11.60"],
        ["CCT38", "t ≤ 20", "380", "240", "23.0", "13.34"],
        ["CCT38", "20 < t ≤ 40", "380", "230", "22.0", "12.76"],
        ["CCT42", "t ≤ 20", "420", "260", "24.5", "14.21"],
        ["09Mn2Si", "t ≤ 20", "480", "330", "31.5", "18.27"]
      ],
      "note": "E = 2.06×10⁵ MPa = 2.06×10⁴ kN/cm² · f_ws = 0.45·f_u (CCT34: 15.3; CCT38: 17.1 kN/cm²)."
    },
    {
      "id": "gamma-c",
      "chapter": 2,
      "title": "Hệ số Điều kiện Làm việc γ_c (Bảng 3) & Độ võng [Δ/L] (Bảng 1)",
      "tag": "Ch.2 · Bảng 1 & 3",
      "pinnedByDefault": true,
      "type": "bullets",
      "items": [
        "Cột đặc chịu nén đúng tâm: γ_c = 0.95 (hoặc 0.90 theo đề bài).",
        "Dầm sàn, dàn mái, liên kết hàn/bu lông: γ_c = 0.90 (một số đề đường hàn lấy 1.0).",
        "Thanh đơn liên kết 1 bản cánh: γ_c = 0.75 – 0.80.",
        "Độ võng giới hạn [Δ/L]: Dầm chính = 1/400 · Trần = 1/350 · Dầm phụ = 1/250 · Xà gồ = 1/150–1/200 · Công xôn tính với 2L_cx."
      ]
    },
    {
      "id": "phi-table",
      "chapter": 4,
      "title": "3 Nhánh Công thức φ & Trích Bảng D.8 (ĐÃ SỬA LỖI 719→419)",
      "tag": "Ch.4 & Ch.6 · Cốt lõi",
      "pinnedByDefault": true,
      "type": "formula-list",
      "formulas": [
        { "label": "Độ mảnh quy ước", "tex": "\\bar{\\lambda} = \\lambda \\sqrt{\\frac{f}{E}}" },
        { "label": "Nhánh 1 (λ̄ ≤ 2.5)", "tex": "\\varphi = 1 - \\left(0.073 - 5.53\\frac{f}{E}\\right)\\bar{\\lambda}\\sqrt{\\bar{\\lambda}}" },
        { "label": "Nhánh 2 (2.5 < λ̄ ≤ 4.5)", "tex": "\\varphi = 1.47 - 13\\frac{f}{E} - \\left(0.371 - 27.3\\frac{f}{E}\\right)\\bar{\\lambda} + \\left(0.0275 - 5.53\\frac{f}{E}\\right)\\bar{\\lambda}^2" },
        { "label": "Nhánh 3 (λ̄ > 4.5)", "tex": "\\varphi = \\frac{332}{\\bar{\\lambda}^2(51 - \\bar{\\lambda})}" }
      ],
      "note": "Trích nhanh f=210 MPa (E=2.06×10⁵ MPa, khớp công thức 3 đoạn & Bảng D.8): λ=40→0.903 | λ=60→0.821 | λ=80→0.723 | λ=100→0.584 | λ=120→0.463 (f=240: 0.419!) | λ=150→0.313 | λ=180→0.222."
    },
    {
      "id": "beam-formulas",
      "chapter": 5,
      "title": "Bộ Công thức Kiểm tra Dầm Tổ hợp Hàn (Ch.5)",
      "tag": "Ch.5 · Dầm thép",
      "pinnedByDefault": true,
      "type": "formula-list",
      "formulas": [
        { "label": "Bền uốn & cắt", "tex": "\\sigma = \\frac{M}{W_x} \\le \\gamma_c f \\quad ; \\quad \\tau = \\frac{V S_x}{I_x t_w} \\le \\gamma_c f_v" },
        { "label": "Ứng suất tương đương (giao cánh–bụng)", "tex": "\\sigma_{td} = \\sqrt{\\sigma_1^2 + 3\\tau_1^2} \\le 1.15\\gamma_c f" },
        { "label": "Độ võng dầm đơn giản tải đều q_tc", "tex": "\\frac{\\Delta}{L} = \\frac{5 q_{tc} L^3}{384 E I_x} \\le \\left[\\frac{\\Delta}{L}\\right]" },
        { "label": "Ổn định cục bộ cánh & bụng", "tex": "\\frac{b_{of}}{t_f} \\le 0.5\\sqrt{\\frac{E}{f}} \\quad ; \\quad \\bar{\\lambda}_w = \\frac{h_w}{t_w}\\sqrt{\\frac{f}{E}} \\le 3.2" },
        { "label": "Đường hàn liên kết cánh–bụng", "tex": "h_f \\ge \\frac{V S_f}{2 (\\beta f_w)_{\\min} \\gamma_c I_x}" }
      ],
      "note": "Luôn kiểm tra h_f,min (Bảng 43: t=11–16mm → 6mm hàn tay) và h_f,max = 1.2·t_min."
    },
    {
      "id": "truss-rules",
      "chapter": 6,
      "title": "Quy tắc Chiều dài tính toán l_ox, l_oy & Bản mã Dàn (Ch.6)",
      "tag": "Ch.6 · Bảng 5.6 & 5.7",
      "pinnedByDefault": false,
      "type": "bullets",
      "items": [
        "Trong mặt phẳng (l_ox): Thanh cánh & xiên đầu dàn = 1.0·l · Thanh bụng khác = 0.8·l.",
        "Ngoài mặt phẳng (l_oy): Khoảng cách giữa 2 điểm giằng ngang liên tiếp (l₁).",
        "Độ mảnh giới hạn [λ]: Cánh/xiên đầu dàn nén = 120 · Bụng nén = 150 · Thanh kéo = 400.",
        "Bề dày bản mã t_bm theo N_max thanh bụng (kN): ≤150→6mm | 151–250→8 | 251–400→10 | 401–600→12 | 601–1000→14 | 1001–1400→16 mm."
      ]
    },
    {
      "id": "weld-bolt-tables",
      "chapter": 7,
      "title": "Bảng Tra Que Hàn N42/N46/N50 & Bu lông M16–M30 (Ch.7)",
      "tag": "Ch.7 · Bảng 8, 10, 11, B.4",
      "pinnedByDefault": true,
      "type": "table",
      "headers": ["Cấp / Loại", "Ký hiệu / Size", "A / A_bn (cm²)", "f_vb / f_wf", "f_tb / β_f", "f_cb (CCT34 thô)"],
      "rows": [
        ["Que hàn N42", "Hàn tay", "—", "18.0 kN/cm²", "β_f = 0.7", "f_ws = 15.3 (β_s=1)"],
        ["Que hàn N46", "Hàn tay", "—", "20.0 kN/cm²", "β_f = 0.7", "f_ws = 15.3 / 17.1"],
        ["Bu lông 4.6", "M16", "2.01 / 1.57", "15.0 kN/cm²", "17.0 kN/cm²", "39.5 kN/cm²"],
        ["Bu lông 5.6", "M20", "3.14 / 2.45", "19.0 kN/cm²", "21.0 kN/cm²", "39.5 kN/cm²"],
        ["Bu lông 8.8", "M20", "3.14 / 2.45", "32.0 kN/cm²", "40.0 kN/cm²", "39.5 kN/cm²"],
        ["Bu lông 8.8", "M24", "4.52 / 3.52", "32.0 kN/cm²", "40.0 kN/cm²", "39.5 kN/cm²"]
      ],
      "note": "Thép góc hàn bản mã k/(1−k): Đều cạnh 0.70/0.30 | Không đều cạnh ngắn 0.75/0.25 | Cạnh dài 0.60/0.40."
    },
    {
      "id": "exam-traps",
      "chapter": 7,
      "title": "TOP 8 BẪY KINH ĐIỂN PHÒNG THI TỰ LUẬN CI2133",
      "tag": "Bắt buộc đọc trước khi nộp",
      "pinnedByDefault": true,
      "type": "bullets",
      "items": [
        "1. Quên đổi M (kN·m) × 100 → kN·cm trước khi chia W (cm³) hoặc Σrᵢ² (cm²).",
        "2. Quên đổi q_tc (kN/m) ÷ 100 → kN/cm khi bấm độ võng Δ/L.",
        "3. Thanh chịu nén kiểm tra ổn định tổng thể dùng A nguyên (KHÔNG dùng A_n).",
        "4. Dùng S_x thay vì S_f khi tính τ₁ (ứng suất tương đương) hoặc đường hàn cánh–bụng.",
        "5. Quên so sánh β_f·f_wf và β_s·f_ws (CCT34 + N42 → 12.60 kN/cm²).",
        "6. Quên cộng 1 cm (10 mm) khi chuyển từ chiều dài tính toán l_w sang chiều dài thực tế L_w.",
        "7. Bu lông chịu cắt dùng A (thân), chịu kéo dùng A_bn (lõi ren) — hay lộn nhau!",
        "8. Quên kết luận rõ ràng ĐẠT / KHÔNG ĐẠT (hoặc thiếu giá trị [N]) ở cuối mỗi câu."
      ]
    }
  ]
}
,
  "badges": {
  "categories": [
    { "id": "roadmap", "title": "Tiến độ lộ trình", "emoji": "🏗" },
    { "id": "habit", "title": "Chuyên cần", "emoji": "🔥" },
    { "id": "skill", "title": "Trụ cột kiến thức", "emoji": "🧠" },
    { "id": "exam", "title": "Phòng thi", "emoji": "⏱" },
    { "id": "tools", "title": "Công cụ & Cộng đồng", "emoji": "🧰" }
  ],
  "xpLevels": [
    { "min": 0, "title": "Thực tập sinh công trường", "emoji": "🦺" },
    { "min": 80, "title": "Kỹ sư tập sự", "emoji": "👷" },
    { "min": 220, "title": "Kỹ sư kết cấu", "emoji": "📐" },
    { "min": 420, "title": "Kỹ sư chính", "emoji": "🏗" },
    { "min": 650, "title": "Tổng công trình sư", "emoji": "🏆" }
  ],
  "badges": [
    { "id": "rm-first", "category": "roadmap", "emoji": "⛏", "title": "Khởi công", "xp": 10, "color": "#38BDF8", "condition": "Hoàn thành mục đầu tiên trong lộ trình.", "rule": { "type": "roadmapModules", "min": 1 } },
    { "id": "rm-25", "category": "roadmap", "emoji": "🧱", "title": "Đổ móng xong", "xp": 20, "color": "#38BDF8", "condition": "Đạt 25% lộ trình đang chọn.", "rule": { "type": "roadmapPct", "min": 25 } },
    { "id": "rm-50", "category": "roadmap", "emoji": "🏗", "title": "Lên khung", "xp": 30, "color": "#0EA5E9", "condition": "Đạt 50% lộ trình đang chọn.", "rule": { "type": "roadmapPct", "min": 50 } },
    { "id": "rm-100", "category": "roadmap", "emoji": "🎉", "title": "Cất nóc!", "xp": 60, "color": "#0284C7", "condition": "Hoàn thành 100% lộ trình đang chọn.", "rule": { "type": "roadmapPct", "min": 100 } },
    { "id": "rm-slow", "category": "roadmap", "emoji": "🐢", "title": "Rùa về đích", "xp": 40, "color": "#22C55E", "condition": "Hoàn thành trọn lộ trình Chậm & chắc.", "rule": { "type": "paceComplete", "paceId": "slow" } },
    { "id": "rm-night", "category": "roadmap", "emoji": "🌙", "title": "Phượng hoàng một đêm", "xp": 30, "color": "#8B5CF6", "secret": true, "condition": "Hoàn thành trọn lộ trình One Night — rồi nhớ đi ngủ!", "rule": { "type": "paceComplete", "paceId": "night" } },

    { "id": "hb-streak3", "category": "habit", "emoji": "🔥", "title": "Bền bỉ 3 ngày", "xp": 15, "color": "#F97316", "condition": "Học 3 ngày liên tiếp.", "rule": { "type": "streak", "min": 3 } },
    { "id": "hb-streak7", "category": "habit", "emoji": "🛡", "title": "Thép không gỉ", "xp": 40, "color": "#EA580C", "condition": "Học 7 ngày liên tiếp.", "rule": { "type": "streak", "min": 7 } },
    { "id": "hb-pomo4", "category": "habit", "emoji": "⏲", "title": "Khung thép 4 tầng", "xp": 20, "color": "#F59E0B", "condition": "Hoàn thành 4 phiên Pomodoro.", "rule": { "type": "counter", "key": "pomodorosDone", "min": 4 } },
    { "id": "hb-pomo12", "category": "habit", "emoji": "🏢", "title": "Tổng thầu Pomodoro", "xp": 40, "color": "#D97706", "condition": "Hoàn thành 12 phiên Pomodoro.", "rule": { "type": "counter", "key": "pomodorosDone", "min": 12 } },

    { "id": "badge-weld-n42", "category": "skill", "emoji": "🔥", "title": "Thợ hàn N42 Bất Bại", "xp": 25, "color": "#F59E0B", "condition": "Giải trọn bài Liên kết Hàn góc (P4) hoặc P6.", "rule": { "type": "problemSolved", "problemIds": ["P4", "P6"] } },
    { "id": "badge-buckling", "category": "skill", "emoji": "🏛", "title": "Bậc thầy Ổn định Tổng thể", "xp": 35, "color": "#10B981", "condition": "Giải trọn bài Cột đặc (P1) và Thanh dàn (P3).", "rule": { "type": "problemSolvedAll", "problemIds": ["P1", "P3"] } },
    { "id": "sk-beam", "category": "skill", "emoji": "📏", "title": "Dầm vững như bàn thạch", "xp": 25, "color": "#22C55E", "condition": "Giải trọn bài Dầm tổ hợp hàn (P2).", "rule": { "type": "problemSolved", "problemIds": ["P2"] } },
    { "id": "sk-bolt", "category": "skill", "emoji": "🔩", "title": "Siết bu lông 8.8", "xp": 25, "color": "#94A3B8", "condition": "Giải trọn bài Liên kết Bu lông (P5).", "rule": { "type": "problemSolved", "problemIds": ["P5"] } },
    { "id": "sk-all6", "category": "skill", "emoji": "👑", "title": "Tổng công trình sư", "xp": 80, "color": "#EAB308", "condition": "Giải trọn cả 6 bài tự luận.", "rule": { "type": "problemsSolvedCount", "min": 6 } },
    { "id": "badge-unit-hunter", "category": "skill", "emoji": "🎯", "title": "Kẻ Hủy Diệt Bẫy 10ⁿ", "xp": 30, "color": "#A855F7", "condition": "Chốt đúng 8 Checkpoint liên tiếp hoặc tổng 12 Checkpoint.", "rule": { "type": "streakOrCounter", "streakMin": 8, "key": "checkpointsPassed", "min": 12 } },
    { "id": "sk-cp20", "category": "skill", "emoji": "🧮", "title": "Máy tính sống", "xp": 40, "color": "#7C3AED", "condition": "Chốt đúng tổng cộng 20 Checkpoint.", "rule": { "type": "counter", "key": "checkpointsPassed", "min": 20 } },
    { "id": "sk-green", "category": "skill", "emoji": "🟩", "title": "Bản đồ xanh mướt", "xp": 40, "color": "#16A34A", "condition": "Cả 8 ô Bản đồ nhiệt năng lực đều Xanh.", "rule": { "type": "heatmapGreen", "min": 8 } },

    { "id": "badge-sprint-60", "category": "exam", "emoji": "⚡", "title": "Chiến thần 60 Phút", "xp": 30, "color": "#EF4444", "condition": "Nộp 1 bài trong Phòng thi (60' hoặc 90').", "rule": { "type": "counter", "key": "examsCompleted", "min": 1 } },
    { "id": "ex-3", "category": "exam", "emoji": "🥊", "title": "Lì đòn phòng thi", "xp": 40, "color": "#DC2626", "condition": "Nộp 3 bài thi thử.", "rule": { "type": "counter", "key": "examsCompleted", "min": 3 } },
    { "id": "ex-8", "category": "exam", "emoji": "🥇", "title": "Điểm 8 vàng", "xp": 60, "color": "#CA8A04", "condition": "Đạt từ 8.0 điểm trở lên trong một lần thi thử.", "rule": { "type": "examBest", "min": 8 } },

    { "id": "badge-gamma-c", "category": "tools", "emoji": "🔎", "title": "Thánh Soi Hệ Số γ_c", "xp": 15, "color": "#38BDF8", "condition": "Dùng Smart Highlight / TCVN Bridge 5 lần để soi dữ kiện.", "rule": { "type": "counter", "key": "inspectCount", "min": 5 } },
    { "id": "tl-inspect25", "category": "tools", "emoji": "🕵", "title": "Thám tử ký hiệu", "xp": 25, "color": "#0EA5E9", "condition": "Soi dữ kiện 25 lần.", "rule": { "type": "counter", "key": "inspectCount", "min": 25 } },
    { "id": "badge-cheatsheet", "category": "tools", "emoji": "📄", "title": "Kiến trúc sư Phao A4", "xp": 20, "color": "#0088E8", "condition": "Ghim tối thiểu 5 thẻ vào Phao A4.", "rule": { "type": "pinnedCount", "min": 5 } },
    { "id": "tl-cheers", "category": "tools", "emoji": "🤝", "title": "Đồng đội tốt", "xp": 15, "color": "#14B8A6", "condition": "Cụng mũ tiếp sức 5 lần trong kênh chat.", "rule": { "type": "counter", "key": "cheersSent", "min": 5 } },
    { "id": "tl-mob", "category": "tools", "emoji": "👾", "title": "Kẻ bắt cóc Mod", "xp": 10, "color": "#EC4899", "secret": true, "condition": "Nhấc bổng các con Mod Pixel 3 lần (chúng sẽ nhắc bạn học bài đấy!).", "rule": { "type": "counter", "key": "mobsLifted", "min": 3 } }
  ],
  "skillTree": [
    { "id": "sk-mat", "label": "Vật liệu & Đơn vị", "chapter": 2, "x": 50, "y": 14, "requires": [], "heatmapIds": ["ht-units"] },
    { "id": "sk-ten", "label": "Kéo & Lỗ so le", "chapter": 3, "x": 20, "y": 40, "requires": ["sk-mat"], "heatmapIds": ["ht-tension"] },
    { "id": "sk-col", "label": "Cột nén & φ", "chapter": 4, "x": 50, "y": 40, "requires": ["sk-mat"], "heatmapIds": ["ht-col"] },
    { "id": "sk-beam", "label": "Dầm & σ_td", "chapter": 5, "x": 80, "y": 40, "requires": ["sk-mat"], "heatmapIds": ["ht-beam-str", "ht-beam-loc"] },
    { "id": "sk-truss", "label": "Dàn & Giằng", "chapter": 6, "x": 35, "y": 68, "requires": ["sk-ten", "sk-col"], "heatmapIds": ["ht-truss"] },
    { "id": "sk-conn", "label": "Hàn & Bu lông", "chapter": 7, "x": 65, "y": 68, "requires": ["sk-col", "sk-beam"], "heatmapIds": ["ht-weld", "ht-bolt"] },
    { "id": "sk-exam", "label": "Chốt Đề 23/12", "chapter": 7, "x": 50, "y": 90, "requires": ["sk-truss", "sk-conn"], "requiresExam": true }
  ],
  "coStudyRooms": [
    { "topic": "Chương 7 — Liên kết Hàn & Bu lông", "baseCount": 38 },
    { "topic": "Chương 5 — Dầm tổ hợp hàn & σ_td", "baseCount": 29 },
    { "topic": "Chương 4 — Cột đặc & Bảng D.8 (φ)", "baseCount": 24 },
    { "topic": "Chương 6 — Thanh dàn 2L & Điểm giằng", "baseCount": 19 },
    { "topic": "Phòng thi 60' — Đề CK 211223", "baseCount": 31 }
  ]
}
,
  "docsLibrary": {
  "categories": [
    { "id": "all", "label": "Tất cả (20)" },
    { "id": "syllabus", "label": "Đề cương & Sách" },
    { "id": "ch12", "label": "Ch.1–2: Vật liệu" },
    { "id": "ch34", "label": "Ch.3–4: Kéo & Cột" },
    { "id": "ch5", "label": "Ch.5: Dầm" },
    { "id": "ch6", "label": "Ch.6: Dàn thép" },
    { "id": "ch7", "label": "Ch.7: Liên kết" },
    { "id": "exam", "label": "Đề thi CK" }
  ],
  "documents": [
    {
      "id": "doc-dcmh",
      "filename": "DCMH.CI2133_Steel Structures (rút gọn).pdf",
      "title": "Đề cương Học phần Kết cấu Thép — CI2133 (HCMUT)",
      "type": "pdf",
      "sizeLabel": "0.32 MB · 8 tr.",
      "group": "syllabus",
      "chapters": [1, 2, 3, 4, 5, 6, 7],
      "badge": "Khung chuẩn 7 Chương",
      "summary": "Trục đề cương chính thức áp dụng từ HK 20221: 3 tín chỉ, 15 buổi học, đánh giá BTL 20% + GK 20% (50') + CK 60% (90'), danh mục giáo trình TCVN 5575:2012 & Eurocode 3.",
      "errataNote": "Lưu ý: Đề cương tách Ch.3 (Kéo đúng tâm) và Ch.4 (Cột đặc), nên lệch +1 chương so với bộ slide cũ CI3231.",
      "bookmarks": [
        { "label": "Trang 1: Thông tin & Tỷ lệ điểm", "page": 1 },
        { "label": "Trang 2: Giáo trình & Mục tiêu", "page": 2 },
        { "label": "Trang 3–5: Ch.1 → Ch.5", "page": 4 },
        { "label": "Trang 6–8: Ch.6, Ch.7 & Ôn CK", "page": 6 }
      ]
    },
    {
      "id": "doc-book-ttt",
      "filename": "CEAC_KCT1_BT_SachKetCauThep_TranThiThon.pdf",
      "title": "Sách Giáo trình & Bài tập Kết cấu Thép — ThS. Trần Thị Thôn (517 trang)",
      "type": "pdf",
      "sizeLabel": "14.65 MB · 517 tr.",
      "group": "syllabus",
      "chapters": [1, 2, 3, 4, 5, 6, 7],
      "badge": "Sách giáo trình chính",
      "summary": "Toàn văn sách Kết cấu thép – gỗ (ĐHQG-HCM): lý thuyết sâu, hàng trăm bài tập giải mẫu và bộ Phụ lục 1–6 (bảng tra thép hình, quy đổi ký hiệu TCVN cũ/mới).",
      "errataNote": "Sách dùng ký hiệu cũ TCVN 5575-91 (R, J, F, δ, daN/cm²) và đảo Liên kết lên Ch.2. Xem Phụ lục 2 (tr. 415) hoặc bật tab TCVN Bridge để đối chiếu.",
      "bookmarks": [
        { "label": "Mục lục (tr.3)", "page": 3 },
        { "label": "Ch.1 Vật liệu & TTGH (tr.16)", "page": 16 },
        { "label": "Ch.2 Liên kết → ĐC Ch.7 (tr.47)", "page": 47 },
        { "label": "Ch.3 Dầm → ĐC Ch.5 (tr.178)", "page": 178 },
        { "label": "Ch.4 Cột → ĐC Ch.4 (tr.280)", "page": 280 },
        { "label": "Bảng D.8/4.4 φ (tr.310)", "page": 310 },
        { "label": "Ch.5 Dàn → ĐC Ch.6 (tr.369)", "page": 369 },
        { "label": "Phụ lục 1–6 & Quy đổi (tr.414)", "page": 414 }
      ]
    },
    {
      "id": "doc-bt-all",
      "filename": "CEAC_KCT1_BT.pdf",
      "title": "Tập Bài tập Tổng hợp KCT1 (VD Ch.2 Liên kết, Ch.3 Dầm, Ch.4 Cột, Ch.5 Dàn)",
      "type": "pdf",
      "sizeLabel": "0.73 MB · 31 tr.",
      "group": "syllabus",
      "chapters": [4, 5, 6, 7],
      "badge": "Tập Ví dụ giải tay",
      "summary": "Tuyển tập bài tập giải mẫu ngắn gọn theo từng dạng bài (VD 2.1–2.10 Liên kết, VD 3.1–3.7 Dầm, VD 4.1–4.4 Cột, VD 5.1–5.2 Dàn).",
      "errataNote": "Trang 19–31 là Phần Kết cấu gỗ (NGOÀI Đề cương CI2133). File dùng đơn vị daN/cm² và có một số lỗi in số liệu nhỏ — đối chiếu TCVN Bridge khi đọc.",
      "bookmarks": [
        { "label": "Liên kết (tr.1)", "page": 1 },
        { "label": "Dầm thép (tr.8)", "page": 8 },
        { "label": "Cột thép (tr.15)", "page": 15 },
        { "label": "Dàn thép (tr.18)", "page": 18 }
      ]
    },
    {
      "id": "doc-ch12",
      "filename": "Chapter 1+2 - Construction steel (CI2133).pdf",
      "title": "Bài giảng Chương 1 & 2: Mở đầu, Vật liệu thép & Phương pháp thiết kế",
      "type": "pdf",
      "sizeLabel": "7.74 MB · 73 tr.",
      "group": "ch12",
      "chapters": [1, 2],
      "badge": "Slide CI2133 · Ch.1+2",
      "summary": "Slide bài giảng chính thức TS. Đinh Thế Hưng: ưu nhược điểm KCT, biểu đồ σ-ε, mác thép CCT34/38/42, Bảng 1 độ võng, Bảng 3 hệ số γc, TTGH 1 & 2.",
      "errataNote": "Đính chính Slide 69: mác thép JIS đúng là SS400 (slide in nhầm SS440).",
      "bookmarks": [
        { "label": "Ch.1 Mở đầu (tr.1)", "page": 1 },
        { "label": "Ch.2 Vật liệu thép (tr.38)", "page": 38 },
        { "label": "Bảng 5 & 6 Mác thép (tr.50)", "page": 50 },
        { "label": "Bảng 1–3 Võng & γc (tr.58)", "page": 58 }
      ]
    },
    {
      "id": "doc-ch3",
      "filename": "Chapter 3 - Steel column.pdf",
      "title": "Bài giảng Cột & Cấu kiện chịu Kéo — Nén đúng tâm (Slide Ch.III → ĐC Ch.3 + Ch.4 + 7.4.2)",
      "type": "pdf",
      "sizeLabel": "2.56 MB · 59 tr.",
      "group": "ch34",
      "chapters": [3, 4, 7],
      "badge": "Slide · ĐC Ch.3 & Ch.4",
      "summary": "Slides 2–4: Thanh kéo & lỗ so le (Ch.3). Slides 5–33: Cột đặc nén đúng tâm, Bảng D.8 hệ số φ, ổn định cục bộ cánh/bụng (Ch.4). Slides 51–59: Chân cột (7.4.2).",
      "errataNote": "CẢNH BÁO LỖI GỐC: Slide 4 in thiếu dấu chia s²t/(4u); Slide 21 Bảng D.8 tại λ=120, f=240 MPa in nhầm 719 (ĐÚNG LÀ 419!). Slides 34–50 là Cột rỗng (mở rộng).",
      "bookmarks": [
        { "label": "Ch.3 Kéo đúng tâm (tr.2)", "page": 2 },
        { "label": "Ch.4 Cột đặc (tr.5)", "page": 5 },
        { "label": "Bảng D.8 hệ số φ (tr.21)", "page": 21 },
        { "label": "7.4.2 Chân cột (tr.51)", "page": 51 }
      ]
    },
    {
      "id": "doc-prac-3",
      "filename": "Chapt III - Column Design Practices.pdf",
      "title": "Thực hành Thiết kế Cột (Chapt III → ĐC Chương 4)",
      "type": "pdf",
      "sizeLabel": "1.38 MB · 31 tr.",
      "group": "ch34",
      "chapters": [4],
      "badge": "Design Practice · Ch.4",
      "summary": "Hướng dẫn từng bước thiết kế và kiểm tra cột đặc chữ I định hình I50 và cột tổ hợp hàn 320×190×8×12 (Slides 2–17) + mở rộng cột rỗng 2[40 (Slides 18–31).",
      "errataNote": "Lưu ý Slide 11 trừ diện tích lỗ bụng phải nhân đúng t_w = 0.8 cm (slide gốc nhân nhầm 1.0 cm). Xem bài P1 trong web để luyện bản đã chuẩn hóa.",
      "bookmarks": [
        { "label": "Phần 1: Cột đặc (tr.2)", "page": 2 },
        { "label": "Phần 2: Cột rỗng mở rộng (tr.18)", "page": 18 }
      ]
    },
    {
      "id": "doc-ex02",
      "filename": "CEAC_KCT1__Ex02.pdf",
      "title": "Bài tập Ex02 — Cột đặc tổ hợp chữ I & Cột hộp (ĐC Chương 4)",
      "type": "pdf",
      "sizeLabel": "0.14 MB · 1 tr.",
      "group": "ch34",
      "chapters": [4],
      "badge": "Bài tập · Ch.4",
      "summary": "2 bài tập tự luyện chuẩn lớp KCT1: B01 (cột ghép 2 chữ I: I50 + I60) và B02 (cột tiết diện hộp tổ hợp hàn 2 bản bụng + 2 bản cánh).",
      "errataNote": ""
    },
    {
      "id": "doc-ch4",
      "filename": "Chapter 4 - Steel beam.pdf",
      "title": "Bài giảng Dầm thép & Dầm tổ hợp hàn (Slide Ch.IV → ĐC Chương 5 + 7.4.1)",
      "type": "pdf",
      "sizeLabel": "3.11 MB · 104 tr.",
      "group": "ch5",
      "chapters": [5, 7],
      "badge": "Slide · ĐC Ch.5",
      "summary": "Trọn bộ lý thuyết Chương 5: hệ dầm, chọn h_kt/h_min, kiểm tra bền uốn/cắt/σ_td, độ võng, ổn định tổng thể φ_b, ổn định cục bộ cánh/bụng & sườn tăng cường, nối dầm & gối dầm (7.4.1).",
      "errataNote": "Lưu ý Slides 79–81 công thức nối dầm viết nhầm d ≥ Rmax/[N]min,b (phải là số lượng bu lông n, không phải đường kính d).",
      "bookmarks": [
        { "label": "Đại cương & Hệ dầm (tr.1)", "page": 1 },
        { "label": "Bền, σ_td & Độ võng (tr.24)", "page": 24 },
        { "label": "Ổn định tổng thể φ_b (tr.40)", "page": 40 },
        { "label": "ỔĐ Cục bộ & Sườn (tr.51)", "page": 51 },
        { "label": "7.4.1 Nối dầm & Gối (tr.73)", "page": 73 }
      ]
    },
    {
      "id": "doc-ex03",
      "filename": "CEAC_KCT1__Ex03_221.pdf",
      "title": "Bài tập Ex03 (HK221) — Dầm định hình & Dầm công xôn đổi tiết diện (ĐC Chương 5)",
      "type": "pdf",
      "sizeLabel": "0.16 MB · 1 tr.",
      "group": "ch5",
      "chapters": [5],
      "badge": "Bài tập · Ch.5",
      "summary": "2 bài tập cốt lõi bù thiếu hụt Chapt IV: BT01 (dầm chữ I định hình) và BT02 (dầm công xôn tổ hợp hàn I 600×250×8×10 cắt giảm bề rộng cánh).",
      "errataNote": ""
    },
    {
      "id": "doc-ch5-pdf",
      "filename": "Chapter 5 - Steel truss.pdf",
      "title": "Bài giảng Dàn thép & Hệ giằng mái (Bản PDF — Slide Ch.V → ĐC Chương 6 + 7.4.3)",
      "type": "pdf",
      "sizeLabel": "2.49 MB",
      "group": "ch6",
      "chapters": [6, 7],
      "badge": "Slide PDF · ĐC Ch.6",
      "summary": "Trọn bộ slide Dàn thép đầy đủ hình vẽ & công thức: phân loại, hình dạng, hệ giằng mái (<15m), tải đứng/gió, chiều dài tính toán l_ox/l_oy, chọn tiết diện thanh & cấu tạo 8 mắt dàn (7.4.3).",
      "errataNote": "Lưu ý: Mục 3.5.b thanh chịu nén copy-paste nhầm chữ 'lực kéo' và 'A_n' (thực tế thanh nén phải dùng diện tích nguyên A). Công thức gió w₀ = 0.0613·v₀² (slide thiếu mũ 2).",
      "bookmarks": [
        { "label": "1. Cấu tạo Dàn (tr.1)", "page": 1 },
        { "label": "2. Hệ giằng mái (tr.12)", "page": 12 },
        { "label": "3. Tính toán l_0 & Tiết diện (tr.18)", "page": 18 },
        { "label": "4. Mắt dàn 7.4.3 & Dàn ống (tr.30)", "page": 30 }
      ]
    },
    {
      "id": "doc-ch5-ppt",
      "filename": "Chapter 5 - Steel truss.ppt",
      "title": "Bài giảng Dàn thép — Bản PowerPoint gốc (.ppt, Ch.V → ĐC Chương 6)",
      "type": "ppt",
      "sizeLabel": "5.19 MB · .ppt",
      "group": "ch6",
      "chapters": [6, 7],
      "badge": "PowerPoint gốc",
      "summary": "File slide PowerPoint gốc của TS. Đinh Thế Hưng (CI3231). Để xem nhanh hình vẽ & công thức trực tiếp trên trình duyệt, hãy chọn bản PDF ngay phía trên!",
      "errataNote": "Trình duyệt không nhúng trực tiếp file .ppt — web hiển thị sẵn bản tóm tắt nội dung trích xuất kèm nút tải/mở bằng PowerPoint."
    },
    {
      "id": "doc-prac-5",
      "filename": "Chapt V - Steel Truss Design Practices.pdf",
      "title": "Thực hành Thiết kế Dàn thép (Chapt V → ĐC Chương 6)",
      "type": "pdf",
      "sizeLabel": "1.30 MB · 12 tr.",
      "group": "ch6",
      "chapters": [6],
      "badge": "Design Practice · Ch.6",
      "summary": "Thực hành tính toán chọn tiết diện thanh dàn mái 30m: thanh cánh kéo 2L 125×90×10, thanh cánh nén 2L 200×125×11 và thanh bụng khống chế theo độ mảnh [λ].",
      "errataNote": "Slide 6 in nhầm '543 ≤ 400' cho phương án sai; Slide 8 in nhầm i_x = 2.26 (Slide 9 dùng đúng 3.58 cm)."
    },
    {
      "id": "doc-ex05-truss",
      "filename": "CEAC_KCT1__EX05.pdf",
      "title": "Bài tập EX05 — Dàn thép phẳng & Quy tải nút xà gồ (ĐC Chương 6)",
      "type": "pdf",
      "sizeLabel": "0.36 MB · 1 tr.",
      "group": "ch6",
      "chapters": [6],
      "badge": "Bài tập · Ch.6",
      "summary": "2 câu bài tập Dàn thép: quy tải từ xà gồ vào nút dàn và kiểm tra ổn định thanh dàn 2 thép góc.",
      "errataNote": "Chú ý phân biệt: EX05.pdf là bài tập Dàn thép (Ch.6), còn Ex05-LKHan.pdf là bài tập Liên kết hàn (Ch.7)."
    },
    {
      "id": "doc-ch6",
      "filename": "Chapter 6 - Connetion.pdf",
      "title": "Bài giảng Liên kết Hàn & Liên kết Bu lông (Slide Ch.VI → ĐC Chương 7.1–7.3)",
      "type": "pdf",
      "sizeLabel": "2.27 MB · 67 tr.",
      "group": "ch7",
      "chapters": [7],
      "badge": "Slide · ĐC Ch.7",
      "summary": "Toàn bộ lý thuyết liên kết: hàn đối đầu, hàn góc (Bảng 8, 37, 43, phân lực sống/mép thép góc k/1-k), bu lông thô/tinh/cường độ cao 4.6–10.9 (Bảng B.4, 10, 11, 39), nhóm bu lông chịu M+V.",
      "errataNote": "Slide 27 ghi thiếu β_f trong 85·β_f·h_f và in nhầm 1.5·t_min (đúng là 15·t_min nén / 30·t_min kéo).",
      "bookmarks": [
        { "label": "7.2 Liên kết Hàn (tr.1)", "page": 1 },
        { "label": "Bảng 8, 37, 43 Hàn góc (tr.12)", "page": 12 },
        { "label": "7.3 Liên kết Bu lông (tr.40)", "page": 40 },
        { "label": "Bảng B.4, 10, 11 Bu lông (tr.44)", "page": 44 }
      ]
    },
    {
      "id": "doc-prac-6",
      "filename": "Chapt VI - Connection Design Practices.pdf",
      "title": "Thực hành Thiết kế Liên kết Hàn & Bu lông (Chapt VI → ĐC Chương 7)",
      "type": "pdf",
      "sizeLabel": "1.47 MB · 34 tr.",
      "group": "ch7",
      "chapters": [7],
      "badge": "Design Practice · Ch.7",
      "summary": "4 ví dụ thiết kế và kiểm tra chi tiết liên kết hàn nối dầm, hàn góc chịu V+M và liên kết nhóm bu lông chịu cắt/ép mặt/kéo.",
      "errataNote": "Cẩn thận Slide 33: quên nhân số bu lông mỗi hàng trong Σh_i² và đảo tử số 40/1 vs 53.33/2. Xem bài P4 & P5 trên web đã sửa chuẩn!"
    },
    {
      "id": "doc-ex05-weld",
      "filename": "CEAC_KCT1__Ex05-LKHan.pdf",
      "title": "Bài tập Ex05-LKHan — 4 Bài tập Liên kết Hàn (ĐC Chương 7.2)",
      "type": "pdf",
      "sizeLabel": "0.17 MB · 2 tr.",
      "group": "ch7",
      "chapters": [7],
      "badge": "Bài tập · Ch.7.2",
      "summary": "4 bài tập thực hành tính đường hàn góc, hàn đối đầu và liên kết hàn thép góc vào bản mã.",
      "errataNote": "Bài 4 chữ ghi 2L 180×8 còn hình ghi 120×8 — cần chú ý đồng nhất kích thước khi làm bài."
    },
    {
      "id": "doc-vd7",
      "filename": "CEAC_KCT1__VDChuong7_02.pdf",
      "title": "Bài giải mẫu Chương 7 — VD01, VD03, VD04, VD05 (Khớp đánh số CI2133)",
      "type": "pdf",
      "sizeLabel": "0.63 MB · 7 tr.",
      "group": "ch7",
      "chapters": [7],
      "badge": "Bài giải mẫu · Ch.7",
      "summary": "4 ví dụ có lời giải chi tiết: hàn thép góc bản mã, mặt bích bu lông chịu mômen ngoài mặt phẳng, nối đối đầu bản ghép bu lông và liên kết dầm–cột.",
      "errataNote": "File thiếu VD02; VD01 chia 2 cho thép góc đơn & VD03 quên nhân 2 ở m·Σl_i² — đối chiếu lại với bài P5 & P6 chuẩn trên web."
    },
    {
      "id": "doc-ck-210808",
      "filename": "CEAC_KCT1_CK_210808.pdf",
      "title": "Đề thi Cuối kỳ 08/08/2021 — Mã môn CI3009 (60 phút, Mở tài liệu)",
      "type": "pdf",
      "sizeLabel": "0.30 MB · 1 tr.",
      "group": "exam",
      "chapters": [4, 6, 7],
      "badge": "Đề thi CK · 60'",
      "summary": "3 câu tự luận (4đ – 3đ – 3đ): Cột ghép 2 chữ I (Ch.4), Liên kết hàn & bu lông lệch tâm (Ch.7), Dàn hộp chữ nhật RHS (Ch.6)."
    },
    {
      "id": "doc-ck-211223",
      "filename": "CEAC_KCT1_CK_211223.pdf",
      "title": "Đề thi Cuối kỳ 23/12/2021 — Mã môn CI3231 (60 phút, Mở tài liệu)",
      "type": "pdf",
      "sizeLabel": "0.46 MB · 2 tr.",
      "group": "exam",
      "chapters": [4, 5, 6, 7],
      "badge": "Đề thi CK · 23/12",
      "summary": "Đề thi đúng ngày 23/12 gồm 3 câu (4đ – 3đ – 3đ): Dầm tổ hợp + võng + nối bích bu lông (Ch.5+7), Cột ống tròn rỗng (Ch.4), Dàn cánh song song 2L (Ch.6)."
    },
    {
      "id": "doc-ck-hk211",
      "filename": "CEAC_KCT1_CK_HK211DT.pdf",
      "title": "Đề thi Cuối kỳ HK211 (Dự phòng) — Mã môn CI3009 (60 phút, Mở tài liệu)",
      "type": "pdf",
      "sizeLabel": "0.39 MB · 2 tr.",
      "group": "exam",
      "chapters": [5, 6, 7],
      "badge": "Đề thi CK · 60'",
      "summary": "3 câu tự luận (3đ – 3đ – 4đ): Dầm công xôn tổ hợp hàn (Ch.5), Dàn mái 2L (Ch.6), Liên kết công xôn cột dùng hàn góc + bu lông (Ch.7).",
      "errataNote": "Câu 2 đề gốc in nhầm đơn vị I_x = I_y = 72.2 cm² (đúng là cm⁴) và ghi lẫn L80×6 / L80×8."
    }
  ],
  "pptOutlineText": [
    "KẾT CẤU THÉP — Chương V: KẾT CẤU DÀN THÉP (TS. Đinh Thế Hưng · Ánh xạ Đề cương CI2133: Chương 6 + 7.4.3)",
    "1. CẤU TẠO DÀN THÉP: Dàn nhẹ (1 thép góc/ống), Dàn thường (2 thép góc ghép), Dàn nặng (dàn cầu, nhịp lớn). Hình dáng: tam giác, hình thang, cánh song song, đa giác, cánh cung. Chiều cao hợp lý H = (1/5 ~ 1/6)L, thường chọn (1/7 ~ 1/9)L; bước nút d = 1.5 ~ 3 m (mái xà gồ).",
    "2. HỆ GIẰNG MÁI: Hệ giằng cánh trên (giảm l_oy thanh cánh trên chịu nén), hệ giằng cánh dưới, hệ giằng đứng (khoảng cách giữa các giằng đứng ≤ 15 m).",
    "3. TÍNH TOÁN DÀN PHẲNG: Tải thường xuyên + tạm thời (sửa chữa mái, gió TCVN 2737, cầu trục treo). Chiều dài tính toán trong mặt phẳng l_ox = l (cánh & xiên đầu dàn), 0.8l (thanh bụng khác); ngoài mặt phẳng l_oy = l₁ (khoảng cách giữa 2 điểm giằng ngang). Bề dày bản mã 6–25 mm theo lực lớn nhất thanh bụng (Bảng 5.6).",
    "4. CẤU TẠO MẮT DÀN (Ánh xạ 7.4.3): Mắt trung gian không nối/có nối thanh cánh, mắt đỉnh dàn, mắt dưới giữa dàn, mắt đầu dàn trên/dưới, dàn gối lên cột bê tông.",
    "5. DÀN THÉP ỐNG: D/t ≤ 30 (thanh cánh), D/t ≤ 80~90 (thanh bụng), d/D ≥ 0.3, hàn kín khít đầu ống chống ăn mòn mặt trong."
  ]
}

};
