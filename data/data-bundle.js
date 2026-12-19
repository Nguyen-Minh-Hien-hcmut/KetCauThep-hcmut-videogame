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
      "id": "sprint1",
      "icon": "⚡",
      "label": "1 Ngày — Cấp cứu",
      "tagline": "~7h20 ròng (~8h50 ngồi bàn) · Bao phủ 82% · Cốt lõi Pareto",
      "dailyMins": 450,
      "targetDays": 1,
      "sprint": true,
      "unit": "Chặng",
      "coverage": 82,
      "depth": 2,
      "exams": 1,
      "paperSheets": [1, 2, 3, 4, 5, 7, 9, 10, 11, 14],
      "expectedScore": { "weak": "4.8–6.0", "mid": "6.0–7.2", "good": "7.0–8.0" },
      "fitFor": "Chỉ còn 1 ngày trước giờ thi: gom gọn 82% trọng số đề thi (Cột đặc, Dầm, Dàn, Hàn/Bulông) + 1 lượt thi thử 60' trong quỹ ~7h20 ròng vừa sức.",
      "method": "Ôn theo bộ 10 tờ A4 rút gọn (T01–T05, T07, T09–T11, T14) → giải nhanh 8 bài cốt lõi (P1–P8) → thi thử 60' → rà bẫy đơn vị 10ⁿ.",
      "pros": [
        "Giãn tải hợp lý ~7h20 ròng (~8h50 ngồi bàn gồm nghỉ Pomodoro) — hoàn thành gọn trong 1 ngày",
        "Giữ đủ 4 trụ cột ăn điểm + 1 đề thi thử nước rút 60'",
        "Bộ giấy rút gọn 10 tờ A4 (T01–T05, T07, T09–T11, T14) tra cứu siêu nhanh"
      ],
      "cons": [
        "Tạm cắt Cột rỗng (T06), Sườn bụng/ỔĐTT φ_b (T08/T15), Nối dầm PL1/PL2 (T12) và Chân cột (T13)",
        "Nhịp học tập trung trong 1 ngày; nên tuân thủ nghỉ Pomodoro 5' mỗi 25'",
        "Ít thời gian tự giải lại lần hai không gợi ý"
      ]
    },
    {
      "id": "sprint2",
      "icon": "🎯",
      "label": "2 Ngày — Tối ưu Pareto",
      "tagline": "12h ròng (~6h/ngày) · Bao phủ 94% · Đủ 9 bài P1–P9 & đề 90'",
      "dailyMins": 390,
      "targetDays": 2,
      "sprint": true,
      "unit": "Ngày học",
      "coverage": 94,
      "depth": 4,
      "exams": 1,
      "paperSheets": [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 14, 15, 16],
      "expectedScore": { "weak": "6.0–7.3", "mid": "7.2–8.5", "good": "8.0–9.0" },
      "fitFor": "Còn 2 ngày trước thi: phân bổ giãn ~6h ròng/ngày (≈7h12 ngồi bàn) để chạm 94% trọng số đề thi HCMUT mà không kiệt sức.",
      "method": "Học trọn trục 7 chương → giải đủ 9 bài P1–P9 (gồm Cột hộp □, Công xôn [L_cx], Nối dầm PL1/PL2) → thi thử chuẩn 90' → chốt bộ 14 tờ A4.",
      "pros": [
        "Bao phủ ~94% trọng số đề thi gần nhất với nhịp nhẹ nhàng 6h ròng/ngày × 2 ngày",
        "Đủ các dạng đề mới hay ra: P7 (Cột hộp □), P8 (Công xôn [L_cx] & ống xẻ rãnh), P9 (Nối dầm PL1/PL2)",
        "Có 1 đề thi thử chuẩn 90' và bộ 14 tờ A4 kèm bảng φ_b (T15) & bảng đính chính (T16)"
      ],
      "cons": [
        "Chưa đi sâu vào Cột rỗng (T06) và Chân cột thép khớp (T13)",
        "Cần giữ đều nhịp ~6h/ngày trong 2 ngày liên tiếp"
      ]
    },
    {
      "id": "sprint3",
      "icon": "🏆",
      "label": "3 Ngày — Săn A/A+",
      "tagline": "16h ròng (~5h20/ngày) · Bao phủ 100% · Đủ 16 tờ & 2 đề thi thử",
      "dailyMins": 350,
      "targetDays": 3,
      "sprint": true,
      "unit": "Ngày học",
      "coverage": 100,
      "depth": 5,
      "exams": 2,
      "paperSheets": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
      "expectedScore": { "weak": "7.0–8.3", "mid": "8.2–9.3", "good": "8.8–9.6" },
      "fitFor": "Còn 3 ngày trước kỳ thi và nhắm điểm A/A+: phân bổ giãn ~5h20 ròng/ngày (≈6h25 ngồi bàn) phủ trọn 100% Đề cương CI2133.",
      "method": "Luyện trọn 9 bài P1–P9 → giải lại không mở gợi ý → mô phỏng 3 widget → 2 lượt thi thử (90' & 60') → hoàn thiện đủ bộ 16 tờ A4 (32 mặt).",
      "pros": [
        "Bao phủ 100% Đề cương CI2133 với nhịp giãn ~5h20 ròng/ngày × 3 ngày, kịp tiến độ thoải mái",
        "In trọn bộ 16 tờ A4 (32 mặt) chuẩn TCVN 5575:2012, gồm cả Cột rỗng (T06), Sườn bụng (T08) & Chân cột (T13)",
        "Có 2 lần thi thử (90' & 60') trong Phòng thi và thời gian chữa lỗi triệt để"
      ],
      "cons": [
        "Cần duy trì đều ~5h20 ròng/ngày trong 3 ngày liên tiếp",
        "Nên bấm giờ Pomodoro cho từng bài để không sa đà quá lâu ở 1 câu"
      ]
    },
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
        "Có thời gian giải lại cả 9 bài và làm 2 đề thi thử"
      ],
      "cons": [
        "Phải bắt đầu sớm (cần ~25 ngày trước kỳ thi)",
        "Tổng thời gian lớn nhất (~35 giờ)",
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
      "method": "Lướt lý thuyết trọng tâm → giải 9 bài có gợi ý → giải lại không gợi ý → 2 đề thi thử.",
      "pros": [
        "Cân bằng giữa hiểu và luyện: vẫn phủ 100% nội dung thi",
        "Đủ thời gian cho 2 đề thi thử và chữa lỗi",
        "Lịch đều đặn, dễ duy trì chuỗi ngày học"
      ],
      "cons": [
        "Cần kỷ luật ~1h40 mỗi ngày trong 2 tuần",
        "Ít thời gian đào sâu lý thuyết ngoài dạng bài",
        "Nếu bỏ 2–3 ngày sẽ phải dồn sang lộ trình 2–3 ngày"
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
    { "id": "m01", "title": "Khởi động: làm quen web app, chọn tốc độ, bật Pomodoro", "chapters": [], "action": null, "targetId": null, "paperRefs": ["T01-A#RULE", "T01-A#CT"], "mins": { "sprint1": 10, "sprint2": 10, "sprint3": 10, "slow": 20, "steady": 15, "fast": 10, "crash": 10, "night": 5 } },
    { "id": "m02", "title": "Ch.1–2: Vật liệu thép CCT34/38/42, TTGH 1 & 2, Bảng 1–3 (γ_c, độ võng)", "chapters": [1, 2], "action": "cheatsheet", "targetId": "steel-grades", "paperRefs": ["T02-A#CT", "T02-B#KT"], "mins": { "sprint1": 20, "sprint2": 30, "sprint3": 40, "slow": 90, "steady": 60, "fast": 35, "crash": 20, "night": 10 } },
    { "id": "m03", "title": "Đổi đơn vị & cầu nối TCVN 5575:2012 ⇄ sách cũ, top bẫy 10ⁿ", "chapters": [2], "action": "bridge", "targetId": null, "paperRefs": ["T01-A#CT", "T01-B#KT"], "mins": { "sprint1": 15, "sprint2": 20, "sprint3": 25, "slow": 60, "steady": 45, "fast": 25, "crash": 15, "night": 10 } },
    { "id": "m04", "title": "Hình học tiết diện I, hộp, 2L (A, I, W, S, i)", "chapters": [2], "action": "practice", "targetId": "P1", "paperRefs": ["T02-B#CT", "T14-A#KT"], "mins": { "sprint1": null, "sprint2": 20, "sprint3": 30, "slow": 90, "steady": 45, "fast": 20, "crash": null, "night": null } },
    { "id": "m05", "title": "Ch.3: Thanh chịu kéo, lỗ thẳng hàng & so le — bài P6", "chapters": [3], "action": "practice", "targetId": "P6", "problemId": "P6", "paperRefs": ["T03-A#CT", "T03-B#VD"], "mins": { "sprint1": 30, "sprint2": 45, "sprint3": 50, "slow": 120, "steady": 90, "fast": 60, "crash": 40, "night": 25 } },
    { "id": "m06", "title": "Ch.4: Cột đặc nén đúng tâm (λ, φ, ổn định) — bài P1", "chapters": [4], "action": "practice", "targetId": "P1", "problemId": "P1", "paperRefs": ["T04-A#CT", "T04-B#D8"], "mins": { "sprint1": 45, "sprint2": 65, "sprint3": 75, "slow": 180, "steady": 120, "fast": 80, "crash": 50, "night": 40 } },
    { "id": "m07", "title": "Ch.5: Dầm tổ hợp hàn (σ, τ, σ_td, độ võng, ổn định cục bộ) — bài P2", "chapters": [5], "action": "practice", "targetId": "P2", "problemId": "P2", "paperRefs": ["T07-A#CT", "T08-A#CT"], "mins": { "sprint1": 55, "sprint2": 80, "sprint3": 90, "slow": 210, "steady": 150, "fast": 90, "crash": 60, "night": 45 } },
    { "id": "m08", "title": "Ch.6: Dàn & điểm giằng (l_ox, l_oy, thanh 2L) — bài P3", "chapters": [6], "action": "practice", "targetId": "P3", "problemId": "P3", "paperRefs": ["T09-A#CT", "T14-B#KT"], "mins": { "sprint1": 40, "sprint2": 55, "sprint3": 65, "slow": 150, "steady": 100, "fast": 70, "crash": 45, "night": 30 } },
    { "id": "m09", "title": "Ch.7: Liên kết hàn góc chịu V + M — bài P4", "chapters": [7], "action": "practice", "targetId": "P4", "problemId": "P4", "paperRefs": ["T10-A#CT", "T10-B#VD"], "mins": { "sprint1": 40, "sprint2": 55, "sprint3": 65, "slow": 150, "steady": 100, "fast": 60, "crash": 40, "night": 35 } },
    { "id": "m10", "title": "Ch.7: Liên kết bu lông chịu V + M — bài P5", "chapters": [7], "action": "practice", "targetId": "P5", "problemId": "P5", "paperRefs": ["T11-A#CT", "T11-B#VD"], "mins": { "sprint1": 40, "sprint2": 55, "sprint3": 65, "slow": 150, "steady": 100, "fast": 60, "crash": 40, "night": 35 } },
    { "id": "m18", "title": "Ch.4: Cột hộp □300×120×6 & ổn định cục bộ bản thành — bài P7", "chapters": [4], "action": "practice", "targetId": "P7", "problemId": "P7", "paperRefs": ["T05-A#VD", "T04-B#D8"], "mins": { "sprint1": 25, "sprint2": 45, "sprint3": 55, "slow": 120, "steady": 90, "fast": 45, "crash": 30, "night": null } },
    { "id": "m19", "title": "Ch.5–6: Công xôn [L_cx] & thanh ống xẻ rãnh 6mm — bài P8", "chapters": [5, 6], "action": "practice", "targetId": "P8", "problemId": "P8", "paperRefs": ["T07-B#VD", "T03-B#VD"], "mins": { "sprint1": 20, "sprint2": 45, "sprint3": 50, "slow": 120, "steady": 90, "fast": 45, "crash": 30, "night": null } },
    { "id": "m20", "title": "Ch.7.4: Nối phân đoạn dầm PL1/PL2 (hàn & bulông) — bài P9", "chapters": [7], "action": "practice", "targetId": "P9", "problemId": "P9", "paperRefs": ["T12-A#CT", "T12-B#VD"], "mins": { "sprint1": null, "sprint2": 50, "sprint3": 55, "slow": 120, "steady": 90, "fast": 45, "crash": null, "night": null } },
    { "id": "m11", "title": "Trực quan bản chất cơ học bằng 3 widget mô phỏng", "chapters": [4, 5, 6], "action": "widgets", "targetId": null, "paperRefs": ["T08-A#CT", "T11-A#CT"], "mins": { "sprint1": null, "sprint2": null, "sprint3": 20, "slow": 60, "steady": 30, "fast": 15, "crash": null, "night": null } },
    { "id": "m12", "title": "Giải lại 9 bài KHÔNG mở gợi ý, bấm giờ từng bài", "chapters": [3, 4, 5, 6, 7], "action": "practice", "targetId": "P1", "paperRefs": ["T01-A#RULE", "T14-A#KT"], "mins": { "sprint1": null, "sprint2": null, "sprint3": 55, "slow": 180, "steady": 120, "fast": 60, "crash": null, "night": null } },
    { "id": "m13", "title": "Thi thử đề chuẩn 90 phút (Phòng thi)", "chapters": [4, 5, 6, 7], "action": "exam", "targetId": "exam-90", "fixed": true, "paperRefs": ["T01-A#RULE", "T15-A#CT"], "mins": { "sprint1": null, "sprint2": 95, "sprint3": 95, "slow": 100, "steady": 100, "fast": null, "crash": null, "night": null } },
    { "id": "m14", "title": "Chữa lỗi sau thi thử & vá các ô Đỏ/Vàng trên bản đồ nhiệt", "chapters": [], "action": "practice", "targetId": null, "paperRefs": ["T16-A#WARN", "T16-B#WARN"], "mins": { "sprint1": 15, "sprint2": 20, "sprint3": 25, "slow": 90, "steady": 60, "fast": 30, "crash": 20, "night": null } },
    { "id": "m15", "title": "Thi thử nước rút 60 phút (Phòng thi)", "chapters": [4, 5, 6, 7], "action": "exam", "targetId": "exam-60", "fixed": true, "paperRefs": ["T01-A#RULE", "T04-B#D8"], "mins": { "sprint1": 60, "sprint2": null, "sprint3": 65, "slow": 70, "steady": 70, "fast": 70, "crash": 70, "night": null } },
    { "id": "m16", "title": "Hoàn thiện & in Phao A4 (đề mở tài liệu giấy)", "chapters": [], "action": "cheatsheet", "targetId": null, "paperRefs": ["T01-A#RULE", "T14-A#KT"], "mins": { "sprint1": 15, "sprint2": 20, "sprint3": 15, "slow": 60, "steady": 45, "fast": 40, "crash": 30, "night": 25 } },
    { "id": "m17", "title": "Rà 8 bẫy kinh điển, chuẩn bị máy tính & nghỉ ngơi trước giờ thi", "chapters": [], "action": "cheatsheet", "targetId": "exam-traps", "paperRefs": ["T16-A#WARN", "T01-B#WARN"], "mins": { "sprint1": 10, "sprint2": 10, "sprint3": 10, "slow": 30, "steady": 30, "fast": 20, "crash": 15, "night": 15 } }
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
    },
    {
      "source": "Bảng D.8 TCVN 5575:2012 (λ = 70, f = 240 MPa)",
      "wrong": "Một số bản trích bảng in nhầm φ = 784 (0.784)",
      "correct": "Giá trị đúng theo TCVN 5575:2012 là 754 (φ = 0.754)."
    },
    {
      "source": "Bảng D.8 TCVN 5575:2012 (λ = 40, f = 480 MPa)",
      "wrong": "Bản in gốc ghi nhầm φ = 849 (0.849)",
      "correct": "Giá trị đúng theo TCVN 5575:2012 là 839 (φ = 0.839)."
    },
    {
      "source": "CEAC Ch.3 (tr.16/29 — Cấu kiện chịu kéo/nén đúng tâm)",
      "wrong": "Đánh máy nhầm ký hiệu khả năng chịu lực dọc thành [M]",
      "correct": "Phải viết là [N] (khả năng chịu lực dọc giới hạn), không phải mômen [M]."
    },
    {
      "source": "CEAC Ch.5 (tr.23 — Kiểm tra bền kéo thanh dàn)",
      "wrong": "In nhầm ký hiệu ứng suất pháp kéo thanh dàn thành τ",
      "correct": "Phải dùng ứng suất pháp σ = N/A_n ≤ γ_c·f (τ là ứng suất tiếp lực cắt)."
    },
    {
      "source": "CEAC Ch.6 (tr.30–31 — Liên kết bu lông)",
      "wrong": "In nhầm khả năng chịu cắt 1 bu lông thành [M]_vb",
      "correct": "Ký hiệu đúng là [N]_vb = γ_b·A·f_vb·n_v (đơn vị lực kN)."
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
    },
    {
      "id": "kw-box300",
      "terms": ["□ 300x120x6", "□ 300×120×6", "300x120x6", "cột hộp"],
      "category": "Tiết diện cột hộp",
      "title": "Cột hộp tổ hợp hàn □ 300×120×6 (Ch.4)",
      "badge": "H=300 · B=120 · t=6 mm",
      "specs": [
        { "k": "Diện tích nguyên A", "v": "2(12×0.6) + 2(28.8×0.6) = 48.96 cm²" },
        { "k": "I_x / i_x", "v": "5 500.92 cm⁴ / 10.60 cm" },
        { "k": "I_y / i_y", "v": "1 296.70 cm⁴ / 5.15 cm" },
        { "k": "Chiều cao bụng h_w", "v": "300 − 2×6 = 288 mm (28.8 cm)" },
        { "k": "Ổn định cục bộ", "v": "h_w/t_w = 48.0 · b_0/t_f = 18.0" }
      ],
      "unitWarning": "Cột hộp có 2 bản bụng cách trục y-y đoạn d = (12 − 0.6)/2 = 5.7 cm; trục yếu là y-y (i_y = 5.15 cm) nên rất dễ mất ổn định ngoài mặt phẳng!",
      "svgType": "i-section"
    },
    {
      "id": "kw-tube108",
      "terms": ["D-108x5", "D-108×5", "108x5", "xẻ 2 rãnh"],
      "category": "Tiết diện thanh ống",
      "title": "Thanh giằng ống tròn D-108×5 xẻ 2 rãnh bản mã (Ch.3)",
      "badge": "D=108 · t=5 · b_r=6 mm",
      "specs": [
        { "k": "Diện tích nguyên A", "v": "π(10.8² − 9.8²)/4 = 16.18 cm²" },
        { "k": "Trừ 2 rãnh bản mã", "v": "ΔA = 2 × b_r × t = 2 × 0.6 × 0.5 = 0.60 cm²" },
        { "k": "Diện tích thực A_n", "v": "16.18 − 0.60 = 15.58 cm²" },
        { "k": "Khả năng chịu kéo [N]", "v": "A_n · γ_c · f = 15.58 × 0.9 × 21 = 294.45 kN" }
      ],
      "unitWarning": "Bản mã xỏ xuyên tâm ống nên cắt qua ĐÚNG 2 thành ống (trừ 2·b_r·t)! Quên nhân 2 sẽ sai ngay A_n = 15.88 cm².",
      "svgType": "steel-badge"
    },
    {
      "id": "kw-splice-pl",
      "terms": ["PL1", "PL2", "bản ghép cánh", "bản ốp bụng"],
      "category": "Nối dầm bu lông (Ch.7.4.1)",
      "title": "Bản ghép mối nối phân đoạn dầm PL1 (Cánh) & 2×PL2 (Bụng)",
      "badge": "M = M_f + M_w · n_v = 1 / 2",
      "specs": [
        { "k": "Phân chia mômen", "v": "M_f = M·(I_f/I_x) cho PL1 · M_w = M − M_f cho 2×PL2" },
        { "k": "Lực kéo/nén cánh N_f", "v": "N_f = M_f / (h_w + t_f) (chia khoảng cách tâm 2 cánh)" },
        { "k": "Bản ghép cánh PL1", "v": "n_v = 1 mặt cắt · ép mặt t_min = t_f = 12 mm" },
        { "k": "2 bản ốp bụng 2×PL2", "v": "n_v = 2 mặt cắt ([N]_vb=180.86 kN) · ép mặt t_w=8 mm ([N]_cb=56.88 kN)" }
      ],
      "unitWarning": "Ở 2×PL2 bản bụng có 2 mặt cắt nên [N]_vb tăng gấp đôi (180.86 kN), nhưng ép mặt bản bụng t_w = 8 mm lại giảm còn 56.88 kN → ép mặt khống chế!",
      "svgType": "bolt-group"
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
          "paperRef": "T04-A#CT",
          "paperLabel": "Tờ T04-A · Công thức A & A_n cột",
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
          "paperRef": "T02-A#CT",
          "paperLabel": "Tờ T02-A · Hình học tiết diện I",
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
          "paperRef": "T04-B#D8",
          "paperLabel": "Tờ T04-B · Tra Bảng D.8 (φ)",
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
          "paperRef": "T04-A#KT",
          "paperLabel": "Tờ T04-A · Kiểm tra bền & ỔĐTT",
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
          "paperRef": "T04-B#VD",
          "paperLabel": "Tờ T04-B · ỔĐCB & Chốt [N]",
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
          "paperRef": "T01-A#WARN",
          "paperLabel": "Tờ T01-A · Đổi M (kN·m → kN·cm)",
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
          "paperRef": "T02-A#CT",
          "paperLabel": "Tờ T02-A · Đặc trưng I_x, W_x, S_f",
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
          "paperRef": "T07-A#CT",
          "paperLabel": "Tờ T07-A · Bền uốn σ & cắt τ",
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
          "paperRef": "T07-A#KT",
          "paperLabel": "Tờ T07-A · Kiểm tra σ_td (dùng S_f)",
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
          "paperRef": "T08-B#CT",
          "paperLabel": "Tờ T08-B · Võng, ỔĐCB & Hàn h_f",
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
          "paperRef": "T09-A#CT",
          "paperLabel": "Tờ T09-A · Dời trục 2L qua bản mã",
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
          "paperRef": "T09-A#RULE",
          "paperLabel": "Tờ T09-A · Quy tắc điểm giằng l_oy",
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
          "paperRef": "T04-B#D8",
          "paperLabel": "Tờ T04-B · Nhánh 3 φ & Bảng D.8",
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
          "paperRef": "T09-B#VD",
          "paperLabel": "Tờ T09-B · Ví dụ thanh dàn nén",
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
          "paperRef": "T10-A#CT",
          "paperLabel": "Tờ T10-A · Que hàn & (βf_w)_min",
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
          "paperRef": "T10-A#KT",
          "paperLabel": "Tờ T10-A · Tính A_w, W_w đường hàn",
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
          "paperRef": "T10-B#VD",
          "paperLabel": "Tờ T10-B · Ví dụ hàn góc V + M",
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
          "paperRef": "T10-A#RULE",
          "paperLabel": "Tờ T10-A · Tổng hợp τ_td & L_w",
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
          "paperRef": "T11-A#CT",
          "paperLabel": "Tờ T11-A · Tính Σr_i² nhóm bu lông",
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
          "paperRef": "T11-A#KT",
          "paperLabel": "Tờ T11-A · Phân lực N_V, N_Mx, N_My",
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
          "paperRef": "T11-B#VD",
          "paperLabel": "Tờ T11-B · Hợp lực N_max góc",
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
          "paperRef": "T11-A#RULE",
          "paperLabel": "Tờ T11-A · Cắt [N]_vb & Ép mặt [N]_cb",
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
          "paperRef": "T03-A#CT",
          "paperLabel": "Tờ T03-A · Lỗ so le s²/(4u) & A_n",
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
          "paperRef": "T03-A#KT",
          "paperLabel": "Tờ T03-A · Kiểm tra bền kéo A_n",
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
          "paperRef": "T10-B#CT",
          "paperLabel": "Tờ T10-B · Hàn sống/mép thép góc",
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
          "paperRef": "T10-B#VD",
          "paperLabel": "Tờ T10-B · Chọn L_w1, L_w2 (cộng 1cm)",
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
    },
    {
      "id": "P7",
      "code": "BT-07",
      "chapter": 4,
      "pillar": "Cột hộp tổ hợp hàn",
      "heatmapId": "ht-col",
      "title": "Kiểm tra Ổn định Tổng thể Cột hộp tổ hợp hàn □ 300×120×6",
      "difficulty": "Đề CK 220508",
      "estimatedMinutes": 16,
      "examRef": "Chuẩn hóa từ Đề CK 220508 (Ch.4 — TCVN 5575:2012)",
      "verdict": "FAIL",
      "verdictLabel": "KHÔNG ĐẠT — [N] = 588.59 kN < 850 kN (Mất ổn định trục y-y)",
      "remediation": "Cột hộp □ 300×120×6 không đạt ổn định tổng thể quanh trục yếu y-y ([N] = 588.59 kN < 850 kN). Khắc phục: Bổ sung 1 điểm giằng ngang giữa cột theo phương y để giảm chiều dài tính toán l_oy xuống còn 2.5 m (khi đó λ_y giảm còn 48.58, φ tăng lên 0.869 → [N] = 848.8 kN gần đạt), hoặc tăng chiều dày bản thép lên 8–10 mm.",
      "statementNew": "Kiểm tra khả năng chịu lực theo ổn định tổng thể của cột hộp tổ hợp hàn □ 300x120x6 (H = 300 mm, B = 120 mm, t_f = t_w = 6 mm, h_w = 288 mm). Chiều cao cột H_c = 5.0 m với hệ số chiều dài tính toán μ_x = 0.7 và μ_y = 1.0. Cột chế tạo từ thép CCT34 (f = 21 kN/cm², E = 2.06×10⁴ kN/cm², γc = 0.95), chịu lực nén đúng tâm N = 850 kN.",
      "statementOld": "Kiểm tra ổn định tổng thể cột hộp tổ hợp hàn □ 300x120x6 (H = 300 mm, B = 120 mm, δ_c = δ_b = 6 mm, h_b = 288 mm). Chiều cao cột H_c = 5.0 m, μ_x = 0.7, μ_y = 1.0. Thép CCT34 (R = 2100 daN/cm², E = 2.06×10⁶ daN/cm², m = 0.95), chịu lực nén đúng tâm N = 85 000 daN.",
      "highlightableTokens": [
        { "text": "□ 300x120x6", "glossaryId": "kw-box300" },
        { "text": "CCT34", "glossaryId": "kw-cct34" },
        { "text": "γc = 0.95", "glossaryId": "kw-gammac" },
        { "text": "m = 0.95", "glossaryId": "kw-gammac" },
        { "text": "μ_y = 1.0", "glossaryId": "kw-phi" }
      ],
      "svgDiagramConfig": {
        "type": "column-box",
        "hotspots": [
          { "id": "flange", "label": "2 bản cánh 120×6 mm", "detail": "B = 120 mm, t_f = 6 mm; khoảng cách tâm cánh đến trục x là 14.7 cm" },
          { "id": "web", "label": "2 bản bụng 288×6 mm", "detail": "A = 2(12×0.6) + 2(28.8×0.6) = 48.96 cm²; khoảng cách tâm bụng đến trục y là 5.7 cm" },
          { "id": "load", "label": "Lực nén N = 850 kN", "detail": "Vượt quá khả năng chịu nén ổn định [N] = 588.59 kN (KHÔNG ĐẠT)" },
          { "id": "buckling", "label": "Mất ổn định trục yếu y-y", "detail": "l_oy = 500 cm, i_y = 5.15 cm → λ_y = 97.16, λ̄ = 3.102 → φ = 0.603" }
        ]
      },
      "steps": [
        {
          "id": "P7-S1",
          "title": "Bước 1: Tính diện tích tiết diện nguyên A của cột hộp",
          "explanation": "Tiết diện hộp gồm 2 bản cánh 120×6 mm và 2 bản bụng kẹp trong 288×6 mm (h_w = 300 − 2×6 = 288 mm).",
          "formulaNew": "A = 2(B \\cdot t_f) + 2(h_w \\cdot t_w) = 2(12 \\times 0.6) + 2(28.8 \\times 0.6) = 14.40 + 34.56 = 48.96\\text{ cm}^2",
          "formulaOld": "F = 2(B \\cdot \\delta_c) + 2(h_b \\cdot \\delta_b) = 14.40 + 34.56 = 48.96\\text{ cm}^2",
          "hint": "Đổi tất cả sang cm: B = 12 cm, h_w = 28.8 cm, t_f = t_w = 0.6 cm.",
          "paperRef": "T05-A#CT",
          "paperLabel": "Tờ T05-A · Diện tích cột hộp",
          "checkpoint": {
            "label": "Nhập diện tích tiết diện nguyên A (F)",
            "answerNew": 48.96,
            "answerOld": 48.96,
            "unitNew": "cm²",
            "unitOld": "cm²",
            "tolerancePct": 1.5,
            "unitTrapHint": "Kiểm tra quy đổi mm → cm (1 cm² = 100 mm²)!"
          }
        },
        {
          "id": "P7-S2",
          "title": "Bước 2: Đặc trưng hình học I_x, I_y và bán kính quán tính i_x, i_y",
          "explanation": "Tính mômen quán tính đối với cả hai trục: trục x có y_f = 14.7 cm, trục y có 2 bản bụng cách trục y đoạn d = (12 − 0.6)/2 = 5.7 cm.",
          "formulaNew": "I_x = 2\\frac{0.6 \\times 28.8^3}{12} + 2\\left(\\frac{12 \\times 0.6^3}{12} + 7.2 \\times 14.7^2\\right) = 5500.92\\text{ cm}^4 \\Rightarrow i_x = \\sqrt{\\frac{5500.92}{48.96}} = 10.60\\text{ cm} \\\\ I_y = 2\\frac{0.6 \\times 12^3}{12} + 2\\left(\\frac{28.8 \\times 0.6^3}{12} + 17.28 \\times 5.7^2\\right) = 1296.70\\text{ cm}^4 \\Rightarrow i_y = \\sqrt{\\frac{1296.70}{48.96}} = 5.15\\text{ cm}",
          "formulaOld": "J_x = 5500.92\\text{ cm}^4 \\Rightarrow r_x = 10.60\\text{ cm} \\quad ; \\quad J_y = 1296.70\\text{ cm}^4 \\Rightarrow r_y = 5.15\\text{ cm}",
          "hint": "Trục yếu là trục y-y: I_y = 1296.70 cm⁴ chia cho A = 48.96 cm² rồi lấy căn bậc hai.",
          "paperRef": "T05-A#CT",
          "paperLabel": "Tờ T05-A · I_y & i_y cột hộp",
          "checkpoint": {
            "label": "Nhập bán kính quán tính trục yếu i_y (r_y)",
            "answerNew": 5.15,
            "answerOld": 5.15,
            "unitNew": "cm",
            "unitOld": "cm",
            "tolerancePct": 1.5,
            "unitTrapHint": "Chú ý đơn vị cm (5.15 cm = 51.5 mm)!"
          }
        },
        {
          "id": "P7-S3",
          "title": "Bước 3: Độ mảnh λ_y, độ mảnh quy ước λ̄ và hệ số uốn dọc φ",
          "explanation": "Tính l_ox = 0.7×500 = 350 cm, l_oy = 1.0×500 = 500 cm. Do λ̄ = 3.102 ∈ (2.5 ; 4.5], dùng công thức nhánh 2 TCVN 5575:2012 (khớp Bảng D.8).",
          "formulaNew": "\\lambda_x = \\frac{350}{10.60} = 33.02 \\quad ; \\quad \\lambda_y = \\frac{500}{5.146} = 97.16 \\\\ \\bar{\\lambda} = 97.16\\sqrt{\\frac{21}{20600}} = 3.102 \\in (2.5;\\; 4.5] \\\\ \\varphi = 1.47 - 13\\frac{f}{E} - \\left(0.371 - 27.3\\frac{f}{E}\\right)\\bar{\\lambda} + \\left(0.0275 - 5.53\\frac{f}{E}\\right)\\bar{\\lambda}^2 = 0.603",
          "formulaOld": "\\lambda_{\\max} = \\lambda_y = 97.16 \\quad ; \\quad \\bar{\\lambda} = 3.102 \\Rightarrow \\varphi = 0.603\\text{ (Bảng D.8)}",
          "hint": "l_oy = 5.0 m = 500 cm; λ_y = 500 / 5.146 = 97.16 → nhánh 2 cho φ = 0.603.",
          "paperRef": "T04-B#D8",
          "paperLabel": "Tờ T04-B · Tra Bảng D.8 (φ)",
          "checkpoint": {
            "label": "Nhập hệ số uốn dọc φ (3 chữ số thập phân)",
            "answerNew": 0.603,
            "answerOld": 0.603,
            "unitNew": "không thứ nguyên",
            "unitOld": "không thứ nguyên",
            "tolerancePct": 1.5,
            "unitTrapHint": "Bảng D.8 ghi 603 nghĩa là φ = 0.603 (không quên chia 1000)!"
          }
        },
        {
          "id": "P7-S4",
          "title": "Bước 4: Chốt khả năng chịu nén [N] & Kết luận gia cường",
          "explanation": "Tính [N] = φ · A · γ_c · f (với γ_c = 0.95, f = 21 kN/cm²) và so sánh với tải N = 850 kN.",
          "formulaNew": "[N] = \\varphi A \\gamma_c f = 0.6026 \\times 48.96 \\times 0.95 \\times 21 = 588.59\\text{ kN} < N = 850\\text{ kN}\\text{ (KHÔNG ĐẠT)}",
          "formulaOld": "[N] = \\varphi F m R = 0.6026 \\times 48.96 \\times 0.95 \\times 2100 = 58859\\text{ daN} < 85000\\text{ daN}\\text{ (KHÔNG ĐẠT)}",
          "hint": "Nhân φ = 0.6026 × 48.96 × 0.95 × 21 (nhớ đủ hệ số γ_c = 0.95!).",
          "paperRef": "T05-B#VD",
          "paperLabel": "Tờ T05-B · Kiểm tra [N] cột hộp",
          "checkpoint": {
            "label": "Nhập khả năng chịu nén [N] của cột hộp",
            "answerNew": 588.59,
            "answerOld": 58859,
            "unitNew": "kN",
            "unitOld": "daN",
            "tolerancePct": 1.5,
            "unitTrapHint": "Kiểm tra lại đơn vị kN ↔ daN (1 kN = 100 daN)!"
          }
        }
      ]
    },
    {
      "id": "P8",
      "code": "BT-08",
      "chapter": 5,
      "pillar": "Dầm công xôn & Ống xẻ rãnh",
      "heatmapId": "ht-beam-str",
      "title": "Tìm nhịp tối đa Dầm công xôn [L_cx] & Kiểm tra Thanh giằng ống D-108×5 xẻ 2 rãnh",
      "difficulty": "Đề CK 251230 & 210731",
      "estimatedMinutes": 20,
      "examRef": "Chuẩn hóa từ Đề CK 251230 & CK 210731 (Ch.5 & Ch.3 — TCVN 5575:2012)",
      "verdict": "PASS",
      "verdictLabel": "ĐẠT — Nhịp công xôn [L_cx] = 4.04 m · Thanh ống [N] = 294.45 kN ≥ 260 kN",
      "remediation": "Phần (a): Độ bền uốn tại ngàm khống chế nhịp công xôn tối đa [L_cx] = min(4.04; 4.81) = 4.04 m (chú ý quy đổi [Δ/(2L_cx)] = 1/400 thành Δ ≤ L_cx/200). Phần (b): Thanh giằng ống D-108×5 xẻ 2 rãnh bản mã trừ đúng 2 thành ống (A_n = 15.58 cm²), chịu được 294.45 kN ≥ 260 kN.",
      "statementNew": "Phần a (Ch.5 — Đề 251230): Dầm công xôn thép tổ hợp hàn I 500x220x6x8 (h = 500, b_f = 220, t_w = 6, t_f = 8 mm) chịu tải phân bố đều tính toán q = 25 kN/m (tải tiêu chuẩn q_tc = 20 kN/m), giới hạn võng công xôn [Δ/(2L_cx)] = 1/400. Thép CCT34 (f = 21 kN/cm², E = 2.06×10⁴ kN/cm², γc = 0.9). Tìm nhịp công xôn tối đa cho phép [L_cx].\nPhần b (Ch.3 — Đề 210731): Thanh giằng chịu kéo N = 260 kN bằng ống tròn D-108x5 (D = 108 mm, t = 5 mm, A = 16.18 cm², CCT34, γc = 0.9) được xẻ 2 rãnh đối xứng có bề rộng rãnh b_r = 6 mm để lồng bản mã. Tính diện tích thực A_n và khả năng chịu kéo [N].",
      "statementOld": "Phần a: Dầm công xôn I 500x220x6x8 (h = 500, b_c = 220, δ_b = 6, δ_c = 8 mm) chịu q = 2500 daN/m (q^tc = 2000 daN/m), [f/(2l_cx)] = 1/400. Thép CCT34 (R = 2100 daN/cm², E = 2.06×10⁶ daN/cm², m = 0.9). Tìm [l_cx].\nPhần b: Thanh giằng ống D-108x5 (F = 16.18 cm², m = 0.9) chịu kéo N = 26 000 daN, xẻ 2 rãnh b_r = 6 mm lồng bản mã. Tính F_th và [N].",
      "highlightableTokens": [
        { "text": "CCT34", "glossaryId": "kw-cct34" },
        { "text": "γc = 0.9", "glossaryId": "kw-gammac" },
        { "text": "m = 0.9", "glossaryId": "kw-gammac" },
        { "text": "D-108x5", "glossaryId": "kw-tube108" },
        { "text": "xẻ 2 rãnh", "glossaryId": "kw-tube108" }
      ],
      "svgDiagramConfig": {
        "type": "cantilever-tube",
        "hotspots": [
          { "id": "fixed-end", "label": "Ngàm dầm công xôn I 500×220×6×8", "detail": "I_x = 26 972.50 cm⁴, W_x = 1 078.90 cm³; M_ngàm = q·L²/2" },
          { "id": "cantilever", "label": "Nhịp công xôn [L_cx] = 4.04 m", "detail": "Theo bền L_str = 4.04 m; theo võng L_def = 4.81 m ⇒ [L_cx] = 4.04 m" },
          { "id": "tube-slot", "label": "Thanh ống D-108×5 xẻ 2 rãnh b_r = 6 mm", "detail": "A_n = 16.18 − 2×0.6×0.5 = 15.58 cm² → [N] = 294.45 kN ≥ 260 kN (ĐẠT)" }
        ]
      },
      "steps": [
        {
          "id": "P8-S1",
          "title": "Bước 1 (Phần a): Tính I_x và mômen kháng uốn W_x của I 500×220×6×8",
          "explanation": "Với h = 50 cm, t_f = 0.8 cm → h_w = 48.4 cm, khoảng cách tâm cánh y_f = 24.6 cm.",
          "formulaNew": "I_x = \\frac{0.6 \\times 48.4^3}{12} + 2\\left(\\frac{22 \\times 0.8^3}{12} + 22 \\times 0.8 \\times 24.6^2\\right) = 26972.50\\text{ cm}^4 \\\\ W_x = \\frac{I_x}{h/2} = \\frac{26972.50}{25} = 1078.90\\text{ cm}^3",
          "formulaOld": "J_x = 26972.50\\text{ cm}^4 \\quad ; \\quad W_x = 1078.90\\text{ cm}^3",
          "hint": "W_x = I_x / (h/2) = 26972.50 / 25 cm.",
          "paperRef": "T07-A#CT",
          "paperLabel": "Tờ T07-A · I_x & W_x dầm I",
          "checkpoint": {
            "label": "Nhập mômen kháng uốn W_x",
            "answerNew": 1078.90,
            "answerOld": 1078.90,
            "unitNew": "cm³",
            "unitOld": "cm³",
            "tolerancePct": 1.5,
            "unitTrapHint": "Chú ý h/2 = 25 cm (không chia nhầm cho 50 cm)!"
          }
        },
        {
          "id": "P8-S2",
          "title": "Bước 2 (Phần a): Tìm nhịp công xôn tối đa theo điều kiện bền uốn L_str",
          "explanation": "Tại ngàm công xôn M = q·L²/2 ≤ W_x · γ_c · f = 1078.90 × 18.9 = 20391.21 kN·cm = 203.91 kN·m.",
          "formulaNew": "\\frac{q L^2}{2} \\le W_x \\gamma_c f = 1078.90 \\times 0.9 \\times 21 = 20391.21\\text{ kN}\\cdot\\text{cm} = 203.91\\text{ kN}\\cdot\\text{m} \\\\ \\Rightarrow L_{\\text{str}} = \\sqrt{\\frac{2 \\times 203.91}{25}} = 4.04\\text{ m}",
          "formulaOld": "\\frac{q l^2}{2} \\le W_x m R = 2.0391 \\times 10^6\\text{ daN}\\cdot\\text{cm} \\Rightarrow l_{\\text{str}} = 4.04\\text{ m}",
          "hint": "Đổi 20 391.21 kN·cm ÷ 100 = 203.91 kN·m trước khi giải với q = 25 kN/m!",
          "paperRef": "T07-B#VD",
          "paperLabel": "Tờ T07-B · Nhịp bền công xôn L_str",
          "checkpoint": {
            "label": "Nhập nhịp tối đa theo điều kiện bền L_str",
            "answerNew": 4.04,
            "answerOld": 4.04,
            "unitNew": "m",
            "unitOld": "m",
            "tolerancePct": 1.5,
            "unitTrapHint": "Nếu ra 404 là đơn vị cm, hoặc lệch 10 lần là quên đổi kN·cm ↔ kN·m!"
          }
        },
        {
          "id": "P8-S3",
          "title": "Bước 3 (Phần a): Tìm nhịp theo độ võng L_def & Chốt [L_cx]",
          "explanation": "BẪY CÔNG XÔN: Độ võng đầu mút Δ = q_tc·L⁴/(8EI_x), giới hạn [Δ/(2L_cx)] = 1/400 tức Δ ≤ L_cx/200! Nhớ đổi q_tc = 20 kN/m = 0.20 kN/cm.",
          "formulaNew": "\\Delta = \\frac{q_{tc} L^4}{8 E I_x} \\le \\frac{L}{200} \\Rightarrow L_{\\text{def}} = \\sqrt[3]{\\frac{8 E I_x}{200\\, q_{tc}}} = \\sqrt[3]{\\frac{8 \\times 20600 \\times 26972.50}{200 \\times 0.20}} = 480.77\\text{ cm} = 4.81\\text{ m} \\\\ \\Rightarrow [L_{cx}] = \\min(4.04;\\; 4.81) = 4.04\\text{ m}",
          "formulaOld": "l_{\\text{def}} = 4.81\\text{ m} \\Rightarrow [l_{cx}] = \\min(4.04;\\; 4.81) = 4.04\\text{ m}",
          "hint": "q_tc = 20 kN/m = 0.20 kN/cm! Bấm căn bậc 3 ra 480.77 cm rồi chia 100 sang m.",
          "paperRef": "T07-A#CT",
          "paperLabel": "Tờ T07-A · Nhịp võng công xôn L_def",
          "checkpoint": {
            "label": "Nhập nhịp tối đa theo điều kiện võng L_def",
            "answerNew": 4.81,
            "answerOld": 4.81,
            "unitNew": "m",
            "unitOld": "m",
            "tolerancePct": 1.5,
            "unitTrapHint": "Kiểm tra đã đổi q_tc = 0.2 kN/cm và chia 100 từ cm sang m chưa!"
          }
        },
        {
          "id": "P8-S4",
          "title": "Bước 4 (Phần b): Tính tiết diện thực A_n ống D-108×5 & Khả năng chịu kéo [N]",
          "explanation": "Bản mã lồng xuyên qua ống cắt qua ĐÚNG 2 thành ống: trừ 2 × b_r × t = 2 × 0.6 × 0.5 = 0.60 cm² khỏi A = 16.18 cm².",
          "formulaNew": "A_n = A - 2 b_r t = 16.18 - 2 \\times 0.6 \\times 0.5 = 15.58\\text{ cm}^2 \\\\ [N] = A_n \\gamma_c f = 15.58 \\times 0.9 \\times 21 = 294.45\\text{ kN} \\ge N = 260\\text{ kN}\\text{ (ĐẠT)}",
          "formulaOld": "F_{th} = 16.18 - 0.60 = 15.58\\text{ cm}^2 \\quad ; \\quad [N] = 15.58 \\times 0.9 \\times 2100 = 29445\\text{ daN} \\ge 26000\\text{ daN}",
          "hint": "Trừ 2 rãnh: A_n = 15.58 cm², rồi nhân γ_c · f = 0.9 × 21 = 18.9 kN/cm².",
          "paperRef": "T03-A#CT",
          "paperLabel": "Tờ T03-A · Ống xẻ 2 rãnh & [N]",
          "checkpoint": {
            "label": "Nhập khả năng chịu kéo [N] của thanh ống",
            "answerNew": 294.45,
            "answerOld": 29445,
            "unitNew": "kN",
            "unitOld": "daN",
            "tolerancePct": 1.5,
            "unitTrapHint": "Chú ý quy đổi kN ↔ daN (1 kN = 100 daN)!"
          }
        }
      ]
    },
    {
      "id": "P9",
      "code": "BT-09",
      "chapter": 7,
      "pillar": "Nối phân đoạn dầm (PL1 + 2×PL2)",
      "heatmapId": "ht-bolt",
      "title": "Tính toán Mối nối phân đoạn Dầm I 570×250×8×12 dùng Bu lông M20 (cấp 8.8)",
      "difficulty": "Đề CK 210105 & 251230",
      "estimatedMinutes": 22,
      "examRef": "Chuẩn hóa từ Đề CK 210105 & CK 251230 (Ch.7.4.1 — TCVN 5575:2012)",
      "verdict": "PASS",
      "verdictLabel": "ĐẠT — PL1: 6 BL M20/bên ([N]_min,fl = 85.32 kN) · 2×PL2: [N]_min,w = 56.88 kN",
      "remediation": "Bản ghép cánh PL1 bố trí 6 bu lông M20 mỗi bên (n_v = 1, ép mặt cánh t_f = 12 mm khống chế cho [N]_min,fl = 85.32 kN). Với 2 bản ốp bụng 2×PL2 (n_v = 2), dù chịu cắt tăng gấp đôi lên 180.86 kN nhưng ép mặt bản bụng t_w = 8 mm chỉ đạt 56.88 kN nên ép mặt bụng khống chế hoàn toàn!",
      "statementNew": "Thiết kế mối nối phân đoạn dầm tổ hợp hàn I 570x250x8x12 (h = 570, b_f = 250, t_w = 8, t_f = 12 mm, h_w = 546 mm; I_x = 57 563.22 cm⁴, I_f = 46 711.80 cm⁴) tại tiết diện chịu M = 320 kN·m và V = 160 kN. Dùng 2 bản ghép cánh PL1 (t_1 ≥ 12 mm, n_v = 1) và 2 bản ốp bụng PL2 (2×PL2, n_v = 2). Liên kết dùng bu lông thô M20 cấp bền 8.8 (d = 20 mm, A = 3.14 cm², f_vb = 32 kN/cm², γ_b = 0.9), thép CCT34 (f_cb = 39.5 kN/cm², γc = 0.9). Xác định M_f, N_f, [N]_min,fl, số bu lông bản cánh n_fl và [N]_min,w bản bụng.",
      "statementOld": "Mối nối phân đoạn dầm I 570x250x8x12 (J_x = 57 563.22, J_c = 46 711.80 cm⁴) chịu M = 3 200 000 daN·cm (320 kN·m), Q = 16 000 daN. Dùng bản ghép cánh PL1 (n_v = 1) và 2 bản ốp bụng PL2 (n_v = 2), bu lông M20 cấp 8.8 (F_b = 3.14 cm², R_c^b = 3200 daN/cm², m_b = 0.9), CCT34 (R_em^b = 3950 daN/cm², m = 0.9). Tính M_c, N_c, [N]_min,cánh và [N]_min,bụng.",
      "highlightableTokens": [
        { "text": "PL1", "glossaryId": "kw-splice-pl" },
        { "text": "PL2", "glossaryId": "kw-splice-pl" },
        { "text": "M20", "glossaryId": "kw-bolt-88" },
        { "text": "cấp bền 8.8", "glossaryId": "kw-bolt-88" },
        { "text": "cấp 8.8", "glossaryId": "kw-bolt-88" },
        { "text": "CCT34", "glossaryId": "kw-cct34" }
      ],
      "svgDiagramConfig": {
        "type": "beam-splice",
        "hotspots": [
          { "id": "flange-plate", "label": "Bản ghép cánh PL1 (n_v = 1)", "detail": "M_f = 25 967.6 kN·cm → N_f = 465.37 kN; [N]_min,fl = 85.32 kN → n_fl = 6 BL M20/bên" },
          { "id": "web-plate", "label": "2 bản ốp bụng 2×PL2 (n_v = 2)", "detail": "[N]_vb = 180.86 kN (2 mặt cắt) nhưng ép mặt t_w = 8 mm cho [N]_min,w = 56.88 kN khống chế!" },
          { "id": "forces", "label": "Nội lực tại mối nối M = 320 kN·m, V = 160 kN", "detail": "Tỷ lệ độ cứng cánh I_f/I_x = 81.15%; bản bụng chịu phần còn lại M_w + V·e" }
        ]
      },
      "steps": [
        {
          "id": "P9-S1",
          "title": "Bước 1: Phân chia mômen uốn truyền vào bản ghép cánh M_f",
          "explanation": "Bản cánh tiếp nhận phần mômen tỷ lệ với độ cứng I_f / I_x = 46711.80 / 57563.22 = 81.15%. Nhớ đổi M = 320 kN·m × 100 = 32 000 kN·cm!",
          "formulaNew": "\\frac{I_f}{I_x} = \\frac{46711.80}{57563.22} = 0.8115\\; (81.15\\%) \\\\ M_f = M \\cdot \\frac{I_f}{I_x} = 32000 \\times 0.811487 = 25967.6\\text{ kN}\\cdot\\text{cm}",
          "formulaOld": "M_c = 3200000 \\times 0.811487 = 2596760\\text{ daN}\\cdot\\text{cm}",
          "hint": "M = 320 kN·m = 32 000 kN·cm × (46711.80 / 57563.22).",
          "paperRef": "T12-A#CT",
          "paperLabel": "Tờ T12-A · Phân chia mômen M_f",
          "checkpoint": {
            "label": "Nhập mômen truyền vào cánh M_f (đơn vị cm!)",
            "answerNew": 25967.6,
            "answerOld": 2596760,
            "unitNew": "kN·cm",
            "unitOld": "daN·cm",
            "tolerancePct": 1.5,
            "unitTrapHint": "Nếu ra 259.68 thì bạn QUÊN nhân 100 đổi từ kN·m sang kN·cm!"
          }
        },
        {
          "id": "P9-S2",
          "title": "Bước 2: Tính lực dọc kéo/nén truyền vào bản ghép cánh N_f",
          "explanation": "Chia M_f cho khoảng cách giữa trọng tâm 2 bản cánh dầm: h_w + t_f = 54.6 + 1.2 = 55.8 cm.",
          "formulaNew": "N_f = \\frac{M_f}{h_w + t_f} = \\frac{25967.6}{54.6 + 1.2} = \\frac{25967.6}{55.8} = 465.37\\text{ kN}",
          "formulaOld": "N_c = \\frac{2596760}{55.8} = 46537\\text{ daN}",
          "hint": "Khoảng cách tâm 2 cánh là h_w + t_f = 55.8 cm (tức h − t_f = 57 − 1.2 = 55.8 cm).",
          "paperRef": "T12-A#CT",
          "paperLabel": "Tờ T12-A · Lực cánh dầm N_f",
          "checkpoint": {
            "label": "Nhập lực dọc tác dụng lên bản ghép cánh N_f",
            "answerNew": 465.37,
            "answerOld": 46537,
            "unitNew": "kN",
            "unitOld": "daN",
            "tolerancePct": 1.5,
            "unitTrapHint": "Kiểm tra đơn vị M_f (kN·cm) và chuyển đổi kN ↔ daN!"
          }
        },
        {
          "id": "P9-S3",
          "title": "Bước 3: Khả năng chịu lực 1 bu lông cánh [N]_min,fl & Số bu lông n_fl",
          "explanation": "Bản ghép cánh PL1 chịu cắt 1 mặt (n_v = 1) và ép mặt lên bề dày cánh t_f = 1.2 cm.",
          "formulaNew": "[N]_{vb,fl} = 0.9 \\times 3.14 \\times 32 \\times 1 = 90.43\\text{ kN} \\\\ [N]_{cb,fl} = 0.9 \\times 2.0 \\times 39.5 \\times 1.2 = 85.32\\text{ kN} \\\\ [N]_{\\min,fl} = \\min(90.43;\\; 85.32) = 85.32\\text{ kN} \\Rightarrow n_{fl} = \\frac{465.37}{85.32} = 5.45 \\rightarrow \\text{Chọn } 6\\text{ BL M20/bên}",
          "formulaOld": "[N]_{\\min,c} = \\min(9043;\\; 8532) = 8532\\text{ daN} \\Rightarrow n_c = 6\\text{ BL/bên}",
          "hint": "Ép mặt bản cánh t_f = 12 mm = 1.2 cm khống chế ([N]_cb,fl = 85.32 < 90.43 kN).",
          "paperRef": "T11-A#CT",
          "paperLabel": "Tờ T11-A · [N]_min,fl bản cánh",
          "checkpoint": {
            "label": "Nhập khả năng chịu lực 1 bu lông cánh [N]_min,fl",
            "answerNew": 85.32,
            "answerOld": 8532,
            "unitNew": "kN",
            "unitOld": "daN",
            "tolerancePct": 1.5,
            "unitTrapHint": "Chú ý t_f = 12 mm = 1.2 cm và đơn vị kN ↔ daN!"
          }
        },
        {
          "id": "P9-S4",
          "title": "Bước 4: Khả năng chịu lực 1 bu lông bản bụng [N]_min,w (2×PL2)",
          "explanation": "BẪY ĐỐI XỨNG 2 BẢN ỐP: 2 bản ốp bụng cho n_v = 2 mặt cắt ([N]_vb = 180.86 kN), nhưng ép mặt lên bản bụng t_w = 8 mm = 0.8 cm chỉ cho 56.88 kN → ép mặt bụng khống chế!",
          "formulaNew": "[N]_{vb,w} = 0.9 \\times 3.14 \\times 32 \\times 2 = 180.86\\text{ kN} \\\\ [N]_{cb,w} = 0.9 \\times 2.0 \\times 39.5 \\times 0.8 = 56.88\\text{ kN} \\\\ [N]_{\\min,w} = \\min(180.86;\\; 56.88) = 56.88\\text{ kN}",
          "formulaOld": "[N]_{\\min,b} = \\min(18086;\\; 5688) = 5688\\text{ daN}",
          "hint": "Ép mặt bản bụng dùng t_w = 0.8 cm: 0.9 × 2.0 × 39.5 × 0.8.",
          "paperRef": "T12-B#VD",
          "paperLabel": "Tờ T12-B · [N]_min,w bản bụng",
          "checkpoint": {
            "label": "Nhập khả năng chịu lực 1 bu lông bụng [N]_min,w",
            "answerNew": 56.88,
            "answerOld": 5688,
            "unitNew": "kN",
            "unitOld": "daN",
            "tolerancePct": 1.5,
            "unitTrapHint": "Chú ý t_w = 8 mm = 0.8 cm (không lấy nhầm t_f = 1.2 cm)!"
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
        { "problemId": "P1", "points": 3.5, "checkpointStepId": "P1-S5", "paperRef": "T04-B#VD", "prompt": "Câu 1 (3.5 điểm — Ch.4 Cột đặc): Kiểm tra ổn định tổng thể & tìm khả năng chịu lực [N] của cột I 320×200×8×12 (CCT34, γc = 0.95, l_ox = 6 m, l_oy = 4 m, 2 lỗ Ø22 trên bụng)." },
        { "problemId": "P3", "points": 3.0, "checkpointStepId": "P3-S4", "paperRef": "T09-B#VD", "prompt": "Câu 2 (3.0 điểm — Ch.6 Thanh dàn): Thanh cánh trên 2L 125×80×10 ghép cạnh dài, l = 3 m, điểm giằng a, c, e (l₁ = 6 m). Tính λ_max, φ và khả năng chịu nén [N]." },
        { "problemId": "P5", "points": 3.5, "checkpointStepId": "P5-S3", "paperRef": "T11-B#VD", "prompt": "Câu 3 (3.5 điểm — Ch.7 Bu lông): Nhóm 8 bu lông M20 cấp 8.8 (x=±5, y=±4,±12 cm) chịu V = 200 kN, M = 36 kN·m. Tìm lực lớn nhất N_max tác dụng lên 1 bu lông góc." }
      ]
    },
    {
      "id": "exam-90",
      "title": "Đề Chuẩn Đề Cương CI2133 — 90 Phút (Phủ đủ 4 Trụ cột)",
      "durationMinutes": 90,
      "subtitle": "4 câu tự luận · 10 điểm · Chuẩn thời lượng Đề cương HCMUT CI2133",
      "questions": [
        { "problemId": "P1", "points": 2.5, "checkpointStepId": "P1-S5", "paperRef": "T04-B#VD", "prompt": "Câu 1 (2.5 điểm — Ch.4 Cột đặc): Xác định khả năng chịu lực [N] của cột tổ hợp I 320×200×8×12 (CCT34, γc = 0.95)." },
        { "problemId": "P2", "points": 3.0, "checkpointStepId": "P2-S4", "paperRef": "T07-A#KT", "prompt": "Câu 2 (3.0 điểm — Ch.5 Dầm tổ hợp hàn): Kiểm tra dầm I 600×250×8×12 (L = 8 m, q = 45 kN/m) — chốt ứng suất tương đương σ_td tại x = 1.5 m." },
        { "problemId": "P4", "points": 2.0, "checkpointStepId": "P4-S4", "paperRef": "T10-A#RULE", "prompt": "Câu 3 (2.0 điểm — Ch.7.2 Hàn góc): 2 đường hàn đứng l_w = 30 cm, h_f = 8 mm (que N42, CCT34, γc = 0.9) chịu V = 180 kN, M = 24 kN·m. Tính ứng suất tổng hợp τ_td." },
        { "problemId": "P6", "points": 2.5, "checkpointStepId": "P6-S1", "paperRef": "T03-A#CT", "prompt": "Câu 4 (2.5 điểm — Ch.3 Kéo lỗ so le): Bản thép 240×12 mm có 2 hàng lỗ M20 so le (s = 50, u = 70 mm). Xác định diện tích tiết diện thực nhỏ nhất A_n." }
      ]
    },
    {
      "id": "exam-251230",
      "title": "Đề Thi Tham Khảo Mới Nhất 90 Phút (Format CK 251230)",
      "durationMinutes": 90,
      "subtitle": "4 câu tự luận · 10 điểm · Công xôn + Ống xẻ rãnh + Nối dầm PL1/PL2 + Dàn + Hàn V&M",
      "questions": [
        { "problemId": "P8", "points": 3.0, "checkpointStepId": "P8-S4", "paperRef": "T03-A#CT", "prompt": "Câu 1 (3.0 điểm — Ch.5 & Ch.3): Dầm công xôn I 500×220×6×8 tìm [L_cx] và thanh giằng ống tròn D-108×5 xẻ 2 rãnh b_r = 6 mm (CCT34, γc = 0.9). Chốt khả năng chịu kéo [N] của thanh giằng." },
        { "problemId": "P9", "points": 3.0, "checkpointStepId": "P9-S4", "paperRef": "T12-B#VD", "prompt": "Câu 2 (3.0 điểm — Ch.7.4.1 Nối dầm): Nối phân đoạn dầm I 570×250×8×12 (M = 320 kN·m, V = 160 kN) bằng PL1 + 2×PL2, bu lông M20 cấp 8.8. Chốt khả năng chịu lực 1 bu lông bụng [N]_min,w." },
        { "problemId": "P3", "points": 2.0, "checkpointStepId": "P3-S4", "paperRef": "T09-B#VD", "prompt": "Câu 3 (2.0 điểm — Ch.6 Thanh dàn): Thanh cánh trên 2L 125×80×10 ghép cạnh dài (l = 3 m, điểm giằng a, c, e → l₁ = 6 m). Chốt khả năng chịu nén [N]." },
        { "problemId": "P4", "points": 2.0, "checkpointStepId": "P4-S4", "paperRef": "T10-A#RULE", "prompt": "Câu 4 (2.0 điểm — Ch.7.2 Hàn góc): 2 đường hàn đứng l_w = 30 cm, h_f = 8 mm (que N42, CCT34, γc = 0.9) chịu V = 180 kN, M = 24 kN·m. Chốt ứng suất tổng hợp τ_td." }
      ]
    },
    {
      "id": "exam-220508",
      "title": "Đề Trọng Tâm Cột Hộp 60 Phút (Format CK 220508)",
      "durationMinutes": 60,
      "subtitle": "3 câu tự luận · 10 điểm · Cột hộp □ 300×120×6 + Dầm tổ hợp + Bu lông V&M",
      "questions": [
        { "problemId": "P7", "points": 4.0, "checkpointStepId": "P7-S4", "paperRef": "T05-B#VD", "prompt": "Câu 1 (4.0 điểm — Ch.4 Cột hộp): Kiểm tra ổn định tổng thể & chốt khả năng chịu nén [N] của cột hộp tổ hợp hàn □ 300×120×6 (H = 5.0 m, μ_x = 0.7, μ_y = 1.0, CCT34, γc = 0.95)." },
        { "problemId": "P2", "points": 3.0, "checkpointStepId": "P2-S4", "paperRef": "T07-A#KT", "prompt": "Câu 2 (3.0 điểm — Ch.5 Dầm tổ hợp hàn): Kiểm tra dầm I 600×250×8×12 (L = 8 m, q = 45 kN/m) — chốt ứng suất tương đương σ_td tại x = 1.5 m." },
        { "problemId": "P5", "points": 3.0, "checkpointStepId": "P5-S3", "paperRef": "T11-B#VD", "prompt": "Câu 3 (3.0 điểm — Ch.7.3 Bu lông): Nhóm 8 bu lông M20 cấp 8.8 (x=±5, y=±4,±12 cm) chịu V = 200 kN, M = 36 kN·m. Chốt lực tác dụng lớn nhất N_max lên 1 bu lông góc." }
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
  ],
  "printStudio16": {
    "meta": { "title": "Bộ Tài Liệu Giấy 16 Tờ A4 (32 Mặt) — Kết Cấu Thép CI2133 HCMUT", "standard": "TCVN 5575:2012", "sheetsCount": 16, "facesCount": 32, "bindingSpec": "In 2 mặt lật cạnh dài (Flip on Long Edge) · Đóng lò xo xoắn 6–8mm gập phẳng 360°" },
    "bundles": { "sprint1": [1,2,3,4,5,7,9,10,11,14], "sprint2": [1,2,3,4,5,7,8,9,10,11,12,14,15,16], "sprint3": [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16] },
    "sheets": [
{
    "id": "T01-A",
    "sheetNo": 1,
    "side": "A",
    "pageNo": 1,
    "batch": 1,
    "tabTier": 1,
    "tabLabel": "TỔNG",
    "tabColor": "#111827",
    "title": "BẢN ĐỒ TRA NHANH 16 TỜ & QUY ĐỔI ĐƠN VỊ 10ⁿ",
    "subtitle": "CI2133 — Kết cấu thép · Khóa cứng TCVN 5575:2012 · Hệ tính toán chuẩn kN–cm",
    "layout": "1col",
    "wide": false,
    "banner": "QUY TẮC VÀNG: Luôn ưu tiên lấy số liệu mục 'Số liệu chung' của tờ đề ($E = 2.1\\times 10^4$ hay $2.06\\times 10^4\\text{ kN/cm}^2$, $f$, $f_{ws}$, $\\gamma_c$, $\\gamma_b$) TRƯỚC khi tra bảng.",
    "blocks": [
      {
        "kind": "CT",
        "anchor": "CT",
        "title": "1. Cây quyết định tra nhanh 16 tờ theo trọng số Pareto & Quy tắc đồng bộ hệ kN–cm",
        "col": "full",
        "html": "<div class=\"tree-grid\"><div><strong>Ch.4 Cột (25.4%)</strong> → <b>T04</b> (3 nhánh $\\varphi$ + Bảng D.8), <b>T05</b> (I/2I/Hộp/Ống/Giằng), <b>T06</b> (Cột rỗng)</div><div><strong>Ch.5 Dầm (25.0%)</strong> → <b>T07</b> (Bền, võng, công xôn $[L]$, lỗ bụng), <b>T08</b> (ỔĐTT $\\varphi_b$, sườn ngang, cắt cánh)</div><div><strong>Ch.7 Liên kết (24.2%)</strong> → <b>T10</b> (Hàn), <b>T11</b> (Bu lông), <b>T12</b> (Nối dầm PL1/PL2), <b>T13</b> (Chân cột &amp; cấu tạo)</div><div><strong>Ch.6 Dàn (20.4%)</strong> → <b>T09</b> ($l_{ox}, l_{oy}, [\\lambda]$, 2L, chọn 1/3 tiết diện)</div><div><strong>Ch.1–3 Nền tảng (5.0%)</strong> → <b>T01</b> (Đơn vị &amp; 91⇄12), <b>T02</b> (Mác thép &amp; Lý thuyết 3đ), <b>T03</b> (Kéo đúng tâm)</div><div><strong>Tra cứu &amp; Rà lỗi</strong> → <b>T14</b> (Thép hình), <b>T15</b> ($\\varphi_b$ Phụ lục E &amp; Bảng 29–35), <b>T16</b> (Đính chính &amp; Top 12 bẫy)</div></div>",
        "tex": "\\text{Quy tắc 3 bước đổi về hệ (kN, cm): } L\\text{ (m)}\\xrightarrow{\\times 100}\\text{cm};\\quad M\\text{ (kN}\\cdot\\text{m)}\\xrightarrow{\\times 100}\\text{kN}\\cdot\\text{cm};\\quad q\\text{ (kN/m)}\\xrightarrow{\\div 100}\\text{kN/cm};\\quad f\\text{ (MPa)}\\xrightarrow{\\div 10}\\text{kN/cm}^2",
        "note": "Trong đề thi 60'–90': đọc đề → đổi ngay toàn bộ kích thước sang <b>cm</b>, lực sang <b>kN</b>, ứng suất sang <b>kN/cm²</b> ngay dòng đầu bài làm."
      },
      {
        "kind": "KT",
        "anchor": "KT",
        "title": "2. Bảng quy đổi đơn vị chuẩn 10ⁿ (kN–cm ⇄ MPa ⇄ daN/cm²)",
        "col": "full",
        "headers": ["Đại lượng", "Hệ chuẩn (kN–cm)", "Hệ SI / Đề bài", "Hệ cũ (daN–cm)", "Hệ số nhân / chia nhanh"],
        "rows": [
          ["Lực tập trung $N, V, P$", "$\\text{kN}$", "$\\text{kN}$", "$\\text{daN}\\;(\\approx\\text{kG})$", "$1\\text{ kN} = 100\\text{ daN}$ ($\\times 10^2$)"],
          ["Mômen uốn $M$", "$\\text{kN}\\cdot\\text{cm}$", "$\\text{kN}\\cdot\\text{m}$", "$\\text{daN}\\cdot\\text{cm}$", "$1\\text{ kN}\\cdot\\text{m} = 100\\text{ kN}\\cdot\\text{cm} = 10^4\\text{ daN}\\cdot\\text{cm}$"],
          ["Ứng suất, cường độ $f, \\sigma, \\tau$", "$\\text{kN/cm}^2$", "$\\text{MPa}\\;(\\text{N/mm}^2)$", "$\\text{daN/cm}^2$", "$1\\text{ kN/cm}^2 = 10\\text{ MPa} = 100\\text{ daN/cm}^2$"],
          ["Tải phân bố đều $q, q_{tc}$", "$\\text{kN/cm}$", "$\\text{kN/m}$", "$\\text{daN/cm}$", "$1\\text{ kN/m} = 0.01\\text{ kN/cm}$ ($\\div 100$) $= 1\\text{ daN/cm}$"],
          ["Môđun đàn hồi $E$", "$2.06\\times 10^4\\text{ kN/cm}^2$", "$2.06\\times 10^5\\text{ MPa}$", "$2.06\\times 10^6\\text{ daN/cm}^2$", "$E/f$ không đổi khi $E, f$ cùng đơn vị"],
          ["Diện tích $A$ &amp; $I_x, I_y$", "$\\text{cm}^2,\\;\\text{cm}^4$", "$\\text{mm}^2,\\;\\text{mm}^4$", "$\\text{cm}^2,\\;\\text{cm}^4$", "$\\text{mm}^2\\xrightarrow{\\div 10^2}\\text{cm}^2$; $\\text{mm}^4\\xrightarrow{\\div 10^4}\\text{cm}^4$"]
        ],
        "note": "Thứ tự kiểm tra thứ nguyên: $\\sigma = M/W_x$ phải là $(\\text{kN}\\cdot\\text{cm})/\\text{cm}^3 = \\text{kN/cm}^2$; $\\Delta = 5q_{tc}L^4/(384EI_x)$ phải có $q_{tc}$ là $\\text{kN/cm}$ và $L$ là $\\text{cm}$."
      },
      {
        "kind": "WARN",
        "anchor": "WARN",
        "title": "3. Ba bẫy đổi đơn vị nặng nhất phòng thi (gây sai lệch 10² – 10⁴ lần)",
        "col": "full",
        "items": [
          "<b>Bẫy 1 — Mômen $M$ quên $\\times 100$:</b> Đề cho $M = 360\\text{ kN}\\cdot\\text{m}$, $W_x$ tính bằng $\\text{cm}^3$ hoặc $\\sum r_i^2$ bằng $\\text{cm}^2$. Nếu quên $M\\times 100 = 36\\,000\\text{ kN}\\cdot\\text{cm}$ thì $\\sigma = M/W_x$ nhỏ đi 100 lần!",
          "<b>Bẫy 2 — Tải $q_{tc}$ quên $\\div 100$ khi bấm võng:</b> $\\Delta = \\frac{5 q_{tc} L^4}{384 E I_x}$. Với $q_{tc} = 36\\text{ kN/m}$ phải nhập $0.36\\text{ kN/cm}$ và $L$ (cm), nếu nhập $36$ thì độ võng vọt lên 100 lần.",
          "<b>Bẫy 3 — Chiều cao đường hàn $h_f$ (mm) quên đổi cm:</b> Tính ứng suất $\\tau_w = N/(\\sum \\beta h_f l_w)$ với $N$ (kN), $l_w$ (cm) bắt buộc đổi $h_f = 8\\text{ mm} = 0.8\\text{ cm}$; nếu giữ $8$ kết quả sai 10 lần."
        ]
      }
    ]
  },
  {
    "id": "T01-B",
    "sheetNo": 1,
    "side": "B",
    "pageNo": 2,
    "batch": 1,
    "tabTier": 1,
    "tabLabel": "TỔNG",
    "tabColor": "#111827",
    "title": "ÁNH XẠ TCVN 5575:2012 ⇄ SÁCH CŨ 91, HẰNG SỐ & CASIO",
    "subtitle": "Dịch ký hiệu sách BT Trần Thị Thôn (TCVN 5575-91) về chuẩn thi TCVN 5575:2012",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "KT",
        "anchor": "KT",
        "title": "1. Bảng quy đổi ký hiệu TCVN 5575:2012 ⇄ TCVN 5575-91 (Trần Thị Thôn)",
        "col": "full",
        "dense": true,
        "headers": ["Nhóm", "TCVN 5575:2012 (Chuẩn thi)", "TCVN 5575-91 (Sách cũ)", "Ý nghĩa & Đơn vị chuẩn"],
        "rows": [
          ["Vật liệu", "$f\\; /\\; f_u\\; /\\; f_v$", "$R\\; /\\; R_u(\\sigma_b)\\; /\\; R_c$", "Cường độ tính toán ($f_v=0.58f$) &amp; kéo đứt ($\\text{kN/cm}^2$)"],
          ["Hệ số", "$\\gamma_c\\; /\\; \\gamma_b$", "$m\\; /\\; m_b$", "Hệ số điều kiện làm việc kết cấu / liên kết bu lông"],
          ["Hình học", "$A, A_n\\; /\\; I_x, I_y\\; /\\; i_x, i_y$", "$F, F_{th}\\; /\\; J_x, J_y\\; /\\; r_x, r_y$", "Diện tích ($\\text{cm}^2$), quán tính ($\\text{cm}^4$), bán kính ($\\text{cm}$)"],
          ["Bề dày", "$t_w, t_f$", "$\\delta_b, \\delta_c$", "Chiều dày bản bụng &amp; bản cánh ($\\text{mm}$ hoặc $\\text{cm}$)"],
          ["Nội lực &amp; ỔĐ", "$V, \\Delta\\; /\\; \\varphi_b$", "$Q, f\\; /\\; \\varphi_d$", "Lực cắt ($\\text{kN}$), độ võng ($\\text{mm}$), ỔĐTT dầm"],
          ["Đường hàn", "$f_{wf}, f_{ws}, h_f$", "$R_g^h, R_{cb}^h, h_h$", "Cường độ kim loại hàn, biên nóng chảy, chiều cao hàn"],
          ["Bu lông", "$f_{vb}, f_{cb}, f_{tb}$", "$R_c^b, R_{em}^b, R_k^b$", "Cường độ cắt, ép mặt, kéo của bu lông ($\\text{kN/cm}^2$)"]
        ]
      },
      {
        "kind": "TABLE",
        "anchor": "CT",
        "title": "2. Bảng hằng số tra nhanh phòng thi (TCVN 5575:2012 · Đơn vị kN/cm²)",
        "col": "full",
        "dense": true,
        "headers": ["Vật liệu / Chi tiết", "Phân loại", "Thông số cốt lõi ($\\text{kN/cm}^2$)", "Ghi chú áp dụng nhanh"],
        "rows": [
          ["Thép kết cấu ($t\\le 20\\text{ mm}$)", "`CCT34` / `CCT38`", "$f = 21.0\\; /\\; 23.0$, $f_v = 12.18\\; /\\; 13.34$", "$f_{ws}=0.45 f_u = 15.3\\; /\\; 17.1\\text{ kN/cm}^2$"],
          ["Que hàn (hàn tay $\\beta_f=0.7, \\beta_s=1.0$)", "`N42` / `N46` / `N50`", "$f_{wf} = 18.0\\; /\\; 20.0\\; /\\; 21.5$", "$\\text{CCT34}+\\text{N42}\\Rightarrow (\\beta f_w)_{\\min}=0.7\\times 18=12.60$"],
          ["Bu lông thường &amp; cường độ cao", "`4.6` / `5.6` / `8.8`", "$f_{vb} = 15\\; /\\; 19\\; /\\; 32$; $f_{tb} = 17\\; /\\; 21\\; /\\; 40$", "Ép mặt $f_{cb}$ tra theo mác thép bản nối (Bảng 11)"]
        ]
      },
      {
        "kind": "VD",
        "anchor": "VD",
        "title": "3. Ví dụ đổi đồng bộ số liệu mẫu sang kN–cm + Casio fx-580VN X",
        "col": "full",
        "html": "Cho bộ số liệu đề bài: $M = 360\\text{ kN}\\cdot\\text{m}$, $q_{tc} = 36\\text{ kN/m}$, $h_f = 8\\text{ mm}$, thép $f = 210\\text{ MPa}$.<br>• $M = 360 \\times 100 = \\mathbf{36\\,000\\text{ kN}\\cdot\\text{cm}}$; &nbsp;• $q_{tc} = 36 \\div 100 = \\mathbf{0.36\\text{ kN/cm}}$; &nbsp;• $h_f = 8 \\div 10 = \\mathbf{0.8\\text{ cm}}$; &nbsp;• $f = 210 \\div 10 = \\mathbf{21.0\\text{ kN/cm}^2}$.",
        "casio": [
          { "label": "Lưu biến chuẩn", "keys": "21 STO A (f) · 20600 STO B (E) · √(A ÷ B) STO C (√(f/E))" },
          { "label": "Đọc mũ 10ⁿ & Format", "keys": "ENG (đổi bậc 10³) · SHIFT ENG (ngược) · SHIFT MENU 1 → 2 (LineIO nhập phân số nhanh)" }
        ]
      },
      {
        "kind": "WARN",
        "anchor": "WARN",
        "title": "4. Xác minh tiêu chuẩn & Quy cách đóng tập mang vào phòng thi",
        "col": "full",
        "items": [
          "<b>Khóa cứng tiêu chuẩn:</b> Không có TCVN 5575:2018; bộ này khóa cứng 5575:2012.",
          "<b>Quy cách đóng tập:</b> In 2 mặt 16 tờ A4, luôn đóng <b>lò xo xoắn 6–8 mm</b> gập 360° (hoặc kẹp bướm dọc) để lật phẳng 1 mặt vừa khít mặt bàn giảng đường <b>650 × 450 mm</b>."
        ]
      }
    ]
  },
  {
    "id": "T02-A",
    "sheetNo": 2,
    "side": "A",
    "pageNo": 3,
    "batch": 1,
    "tabTier": 1,
    "tabLabel": "TỔNG",
    "tabColor": "#111827",
    "title": "VẬT LIỆU THÉP, MÁC THÉP, γ_c, [Δ/L] & ĐẶC TRƯNG HÌNH HỌC",
    "subtitle": "TCVN 5575:2012 Bảng 1, 3, 4, 5, 6 · Tuyệt đối giữ đúng ký hiệu chuẩn 2012",
    "layout": "2col-asym",
    "wide": false,
    "blocks": [
      {
        "kind": "CT",
        "anchor": "CT",
        "title": "1. Cường độ thép chuẩn (Bảng 4 TCVN 5575:2012)",
        "col": "left",
        "tex": "f = \\frac{f_y}{\\gamma_M}\\;\\text{(làm tròn 5 MPa)} \\quad;\\quad f_v = 0.58f \\\\ f_c = \\frac{f_u}{\\gamma_M}\\;\\text{(ép mặt đầu mút)} \\quad;\\quad \\sigma = \\frac{N}{A_n} \\le \\frac{\\gamma_c f_u}{1.3}\\;\\text{(kéo đứt, }\\gamma_u=1.3\\text{)}",
        "note": "Kéo, nén, uốn dùng chung duy nhất ký hiệu $f = f_y/\\gamma_M$ (chuẩn TCVN 5575:2012, không dùng ký hiệu lai). Với $\\gamma_M = 1.05$ tra thẳng Bảng 5–6."
      },
      {
        "kind": "CT",
        "anchor": "CT",
        "title": "2. Đặc trưng hình học tiết diện I & Hộp (Steiner)",
        "col": "left",
        "tex": "I_x = \\sum (I_{x0} + A_i y_i^2) \\quad;\\quad W_x = \\frac{2 I_x}{h} \\quad;\\quad i = \\sqrt{\\frac{I}{A}} \\\\ S_f = b_f t_f \\frac{h_w + t_f}{2} \\quad;\\quad S_x = S_f + \\frac{t_w h_w^2}{8}",
        "note": "$S_f$: mômen tĩnh 1 bản cánh lấy với trục $x$ (dùng tính $\\tau_1$ giao cánh–bụng &amp; hàn cánh–bụng). $S_x$: nửa tiết diện tại trục trung hòa (dùng tính $\\tau_{\\max}$)."
      },
      {
        "kind": "SVG",
        "anchor": "CT",
        "title": "Mặt cắt I & Hộp tổ hợp hàn",
        "col": "left",
        "svgId": "cad-sections-ib",
        "caption": "Mặt cắt I & Hộp tổ hợp hàn ($b_f, t_f, h_w, t_w, y_i$)"
      },
      {
        "kind": "KT",
        "anchor": "KT",
        "title": "3. Bảng 5–6 TCVN 5575:2012 (Mác thép thường gặp)",
        "col": "right",
        "dense": true,
        "headers": ["Mác", "t (mm)", "$f_u$", "$f_y$", "$f$ (kN/cm²)", "$f_v$"],
        "rows": [
          ["CCT34", "$t\\le 20$", "340", "220", "<b>21.0</b>", "12.18"],
          ["CCT34", "$20<t\\le 40$", "340", "210", "20.0", "11.60"],
          ["CCT38", "$t\\le 20$", "380", "240", "<b>23.0</b>", "13.34"],
          ["CCT38", "$20<t\\le 40$", "380", "230", "22.0", "12.76"],
          ["CCT42", "$t\\le 20$", "420", "260", "24.5", "14.21"],
          ["09Mn2Si", "$t\\le 20$", "480", "330", "31.5", "18.27"]
        ],
        "note": "$f_u, f_y$ đơn vị MPa; $f, f_v$ đơn vị $\\text{kN/cm}^2$. $E = 2.06\\times 10^4\\text{ kN/cm}^2$."
      },
      {
        "kind": "KT",
        "anchor": "KT",
        "title": "4. Bảng 3 Hệ số γ_c & Bảng 1 Độ võng giới hạn [Δ/L]",
        "col": "right",
        "items": [
          "<b>Hệ số $\\gamma_c$ (Bảng 3):</b> Cột đặc chịu nén $0.95$ (hoặc $0.90$ theo đề); dầm sàn, dàn mái, liên kết hàn/bu lông $0.90$; thanh đơn liên kết 1 bản cánh $0.75\\text{–}0.80$.",
          "<b>Độ võng $[\\Delta/L]$ (Bảng 1):</b> Dầm chính $1/400$; dầm trần $1/350$; dầm phụ $1/250$; xà gồ $1/150\\text{–}1/200$; dầm công xôn tính nhịp quy đổi $2L_{cx}$."
        ]
      }
    ]
  },
  {
    "id": "T02-B",
    "sheetNo": 2,
    "side": "B",
    "pageNo": 4,
    "batch": 1,
    "tabTier": 1,
    "tabLabel": "TỔNG",
    "tabColor": "#111827",
    "title": "LÝ THUYẾT ĂN ĐIỂM TRỌN 3Đ (220508 + CEAC CH.1–2) & MẪU THÉP",
    "subtitle": "TTGH 1–2 · 6 điều kiện kiểm tra dầm I · Tách 2 ngưỡng biến dạng dẻo",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "KT",
        "anchor": "KT",
        "title": "1. Bộ khung trả lời Lý thuyết trọn điểm (Đề 220508 & CEAC Ch.1–2)",
        "col": "full",
        "items": [
          "<b>2 Trạng thái giới hạn (TTGH):</b> <b>TTGH 1</b> (khả năng chịu lực: bền, ổn định tổng thể/cục bộ, mỏi — dùng tải <i>tính toán</i>); <b>TTGH 2</b> (điều kiện sử dụng bình thường: biến dạng, độ võng $\\Delta/L$ — dùng tải <i>tiêu chuẩn</i>).",
          "<b>6 Điều kiện kiểm tra dầm I tổ hợp hàn:</b> (1) Bền uốn $\\sigma = M/W_x \\le \\gamma_c f$; (2) Bền cắt $\\tau = VS_x/(I_x t_w) \\le \\gamma_c f_v$; (3) Ứng suất tương đương giao cánh–bụng $\\sigma_{td}=\\sqrt{\\sigma_1^2+3\\tau_1^2}\\le 1.15\\gamma_c f$; (4) Võng $\\Delta/L \\le [\\Delta/L]$; (5) ỔĐTT $\\sigma = M/(\\varphi_b W_c)\\le \\gamma_c f$; (6) ỔĐCB cánh $b_{of}/t_f$, bụng $\\bar{\\lambda}_w$ + đường hàn cánh–bụng.",
          "<b>Ưu–khuyết điểm KCT &amp; Khắc phục:</b> Cường độ cao, nhẹ ($c = \\gamma/f \\approx 3.7\\times 10^{-4}\\text{ m}^{-1}$), công nghiệp hóa tốt. Nhược điểm: (a) <i>Ăn mòn</i> → sơn epoxy (~20 năm), mạ kẽm, thép bền khí quyển; (b) <i>Chịu lửa kém</i> (&gt;300°C giảm mạnh, 600°C mất gần hết nếu thép thường) → bọc/sơn chống cháy hoặc thép chống cháy giữ ~2/3 cường độ ở 600°C; (c) <i>Dễ mất ổn định</i> → tăng độ cứng, giằng.",
          "<b>Tách dứt khoát 2 ngưỡng biến dạng dẻo:</b> <b>(1) Phân tích dẻo hệ kết cấu (Mục 4.2.5):</b> $f_y \\le 450\\text{ MPa}$ (thềm chảy rõ, độ giãn dài $\\delta_5 \\ge 16\\%$, tải tĩnh, tiết diện đối xứng cán nóng); <b>(2) Uốn dẻo cục bộ dầm đặc (Mục 8.2.1, hệ số $c_1$):</b> $f_y \\le 530\\text{ MPa}$ (tải tĩnh, $\\tau \\le 0.9 f_v$)."
        ]
      },
      {
        "kind": "VD",
        "anchor": "VD",
        "title": "2. Ví dụ mẫu kéo thép CEAC Ch.2 + Casio fx-580VN X",
        "col": "full",
        "html": "Mẫu thép $47.7\\times 10.1\\text{ mm}$, $f_y = 242\\text{ MPa}$, $f_u = 428\\text{ MPa}$, giãn dài $27\\%$, $\\gamma_M = 1.05$.<br>• Cường độ tính toán: $f = f_y/\\gamma_M = 242/1.05 = \\mathbf{230.5\\text{ MPa}}$ ($\\approx 23.0\\text{ kN/cm}^2$, tương đương <b>CCT38</b>);<br>• Cường độ cắt: $f_v = 0.58 f = \\mathbf{133.7\\text{ MPa}}$; ép mặt đầu mút $f_c = f_u/\\gamma_M = 428/1.05 = \\mathbf{407.6\\text{ MPa}}$; $\\varepsilon_y = f_y/E \\approx \\mathbf{0.12\\%}$.",
        "casio": [
          { "label": "Hồi quy tuyến tính tìm E", "keys": "MENU 6 → 2 (y=a+bx) · nhập (ε, σ) · OPTN → 3 → b = E" },
          { "label": "Tính nhanh I_x, i_x", "keys": "Nhập biểu thức Steiner dùng biến A,B,C,D → bấm CALC nhập từng bộ kích thước" }
        ]
      },
      {
        "kind": "WARN",
        "anchor": "WARN",
        "title": "3. Đính chính tài liệu Ch.1–2 & Mác thép",
        "col": "full",
        "items": [
          "<b>CEAC Ch.3 tr.26:</b> Dùng $f_y = 22\\text{ kN/cm}^2, \\gamma_M = 1.05 \\Rightarrow f = 20.952\\text{ kN/cm}^2$, nhân $\\gamma_c = 0.95$ ra $f\\gamma_c = 19.90\\text{ kN/cm}^2$ (khác $19.95$ khi làm tròn $f = 21.0\\text{ kN/cm}^2$ trước).",
          "<b>Sách Trần Thị Thôn cũ:</b> In ngưỡng dẻo $5800\\text{ daN/cm}^2$ — theo <b>TCVN 5575:2012</b> chuẩn là <b>$530\\text{ MPa}$</b> (uốn dẻo cục bộ dầm) và <b>$450\\text{ MPa}$</b> (phân tích dẻo hệ).",
          "<b>Slide Ch.1+2 tr.69:</b> In nhầm mác thép Nhật <code>SS440</code> → Đính chính đúng là <b><code>SS400</code></b>."
        ]
      }
    ]
  },
  {
    "id": "T03-A",
    "sheetNo": 3,
    "side": "A",
    "pageNo": 5,
    "batch": 1,
    "tabTier": 2,
    "tabLabel": "KÉO·CỘT",
    "tabColor": "#1E3A8A",
    "title": "CH.3 THANH KÉO ĐÚNG TÂM & 3 CÔNG THỨC DIỆN TÍCH THỰC A_n",
    "subtitle": "Bền chảy · Bền kéo đứt Mục 7.1.1 · Lỗ thẳng · Lỗ so le s²t/(4u) · Ống xẻ rãnh",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "CT",
        "anchor": "CT",
        "title": "1. Điều kiện kiểm tra thanh kéo đúng tâm & 3 công thức tính A_n",
        "col": "full",
        "tex": "\\text{Bền chảy: } \\sigma = \\frac{N}{A_n} \\le f\\gamma_c \\quad;\\quad \\text{Bền kéo đứt (Mục 7.1.1): } \\sigma = \\frac{N}{A_n} \\le \\frac{\\gamma_c f_u}{1.3}\\;(\\gamma_u = 1.3) \\\\ \\text{Độ mảnh: } \\lambda = \\frac{l_0}{i_{\\min}} \\le [\\lambda]\\;(\\text{400 dàn tĩnh; 300 có tải động}) \\\\ \\text{(1) Lỗ thẳng: } A_n = A - n\\,d_0\\,t \\qquad \\text{(2) Lỗ so le: } A_n = A - \\left(n\\,d_0 - \\sum \\frac{s^2}{4u}\\right)t \\\\ \\text{(3) Ống tròn xẻ rãnh xuyên tâm bản mã: } A = \\pi t(D - t),\\quad A_n = A - \\mathbf{2}\\cdot b_r \\cdot t",
        "note": "Phải kiểm tra <b>tất cả đường phá hoại khả dĩ</b> (đường thẳng qua ít lỗ vs đường zíc-zắc qua nhiều lỗ + đoạn xiên) và lấy $A_n = \\min$!"
      },
      {
        "kind": "KT",
        "anchor": "KT",
        "title": "2. Bảng giải nghĩa ký tự & quy ước kích thước",
        "col": "full",
        "dense": true,
        "headers": ["Ký hiệu", "Tên gọi", "Quy ước & Đơn vị (kN–cm)", "Lưu ý tra đề"],
        "rows": [
          ["$A,\\; A_n$", "Diện tích nguyên &amp; thực", "$\\text{cm}^2$", "Bản chữ nhật $A=b\\cdot t$; ống $A=\\pi t(D-t)$"],
          ["$d_0$", "Đường kính lỗ bu lông", "$d+2\\text{ mm}$ (tinh) / $d+3\\text{ mm}$ (thô)", "Luôn ưu tiên lấy theo dữ kiện đề bài"],
          ["$s$", "Bước lỗ dọc theo phương lực $N$", "$\\text{cm}$", "Chỉ tính cho mỗi đoạn xiên trong đường zíc-zắc"],
          ["$u$", "Bước lỗ ngang vuông góc lực $N$", "$\\text{cm}$", "Khoảng cách giữa 2 hàng lỗ kề nhau"],
          ["$b_r,\\; t,\\; D$", "Rộng rãnh bản mã, dày thành, $\\varnothing$ ngoài ống", "$\\text{cm}$ (đổi từ mm $\\div 10$)", "Bản mã xuyên qua cả 2 thành ống nên trừ $2 b_r t$"],
          ["$\\gamma_c$", "Hệ số điều kiện làm việc", "$0.90$ (hoặc theo đề)", "Mục 7.1.1 dùng đồng thời bền chảy $f\\gamma_c$ và $\\gamma_c f_u/1.3$"]
        ]
      },
      {
        "kind": "SVG",
        "anchor": "KT",
        "title": "Đường phá hoại lỗ so le (1-1 vs 2-2) & Ống tròn xẻ 2 rãnh bản mã",
        "col": "full",
        "svgId": "cad-tension-slot",
        "caption": "Trái: Bản thép lỗ so le (so sánh đường thẳng 1-1 và zíc-zắc 2-2) · Phải: Ống tròn D xẻ 2 rãnh b_r xuyên bản mã"
      }
    ]
  },
  {
    "id": "T03-B",
    "sheetNo": 3,
    "side": "B",
    "pageNo": 6,
    "batch": 1,
    "tabTier": 2,
    "tabLabel": "KÉO·CỘT",
    "tabColor": "#1E3A8A",
    "title": "VÍ DỤ KÉO ĐÚNG TÂM (251230 & P6), CASIO & ĐÍNH CHÍNH CH.3",
    "subtitle": "Ống tròn xẻ rãnh 6mm · Lỗ so le 1-1 vs 2-2 · Sửa lỗi slide Ch.3 & CEAC Ch.5",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "VD",
        "anchor": "VD",
        "title": "1. Hai ví dụ thực chiến phòng thi + Casio fx-580VN X",
        "col": "full",
        "html": "<b>(a) Đề 251230 — Ống tròn D-108×5 xẻ rãnh $b_r = 6\\text{ mm}$</b> (CCT34, $f=21\\text{ kN/cm}^2, \\gamma_c=0.9$):<br>• $D = 10.8\\text{ cm},\\; t = 0.5\\text{ cm},\\; b_r = 0.6\\text{ cm} \\Rightarrow A = \\pi(0.5)(10.8 - 0.5) = \\mathbf{16.18\\text{ cm}^2}$.<br>• Trừ <b>2 thành ống</b>: $A_n = 16.18 - 2\\times 0.6\\times 0.5 = \\mathbf{15.58\\text{ cm}^2} \\Rightarrow [N] = 15.58\\times 21\\times 0.9 = \\mathbf{294.46\\text{ kN}}$.<br><br><b>(b) Bài P6 — Bản $240\\times 12\\text{ mm}$ ($A = 28.80\\text{ cm}^2$), lỗ M20 so le ($d_0 = 22, s = 50, u = 70\\text{ mm}$):</b><br>• <i>Theo đề P6 (<code>P6-S1</code>, 2 hàng lỗ so le):</i> Đường thẳng `1-1` (1 lỗ): $A_{n1} = 28.8 - 1(2.2)(1.2) = 26.16\\text{ cm}^2$; đường zíc-zắc `2-2` (2 lỗ, 1 đoạn xiên): $A_{n2} = 28.8 - (2\\cdot 2.2 - \\frac{5^2}{4\\cdot 7})(1.2) = \\mathbf{24.59\\text{ cm}^2}$ ($\\min \\Rightarrow \\sigma = 420/24.59 = 17.08 \\le 18.90\\text{ kN/cm}^2$).<br>• <i>Trường hợp 3 hàng `2-1-2` (đối chứng $n=2$ vs $n=3$):</i> Đường thẳng `1-1` (2 lỗ): $A_n = 28.8 - 2(2.2)(1.2) = 23.52\\text{ cm}^2$; đường zíc-zắc `2-2` (3 lỗ, 2 đoạn xiên): $A_n = 28.8 - (3\\cdot 2.2 - 2\\cdot\\frac{5^2}{4\\cdot 7})(1.2) = \\mathbf{23.02\\text{ cm}^2}$ ($\\min$!). Luôn đếm đúng số lỗ $n$ và số đoạn xiên $k$ trên sơ đồ thực tế.",
        "casio": [
          { "label": "Ống tròn xẻ rãnh", "keys": "π × 0.5 × (10.8 − 0.5) − 2 × 0.6 × 0.5 = 15.579 → × 21 × 0.9 = 294.46" },
          { "label": "Hàm tìm A_n so le", "keys": "28.8 − (A × 2.2 − B × 5² ÷ (4 × 7)) × 1.2 → CALC (A=2,B=1 → 24.59; A=3,B=2 → 23.02)" }
        ]
      },
      {
        "kind": "WARN",
        "anchor": "WARN",
        "title": "2. Năm bẫy phòng thi & đính chính tài liệu Ch.3",
        "col": "full",
        "items": [
          "<b>Bẫy 1 — Quên $\\times 2$ thành ống:</b> Bản mã xuyên tâm cắt qua 2 phía thành ống tròn nên phải trừ $2\\cdot b_r\\cdot t$ (thiếu hệ số 2 là mất nửa điểm!).",
          "<b>Bẫy 2 — Nhầm đường kính bu lông $d$ với đường kính lỗ $d_0$:</b> Phải dùng $d_0$ (M20 thường lấy $d_0 = 22$ hoặc $23\\text{ mm}$ theo đề).",
          "<b>Bẫy 3 — Chỉ kiểm tra 1 đường phá hoại:</b> Bắt buộc tính cả đường thẳng lẫn đường zíc-zắc và lấy $\\min(A_{n1}, A_{n2},\\dots)$.",
          "<b>Đính chính CEAC Ch.5 tr.23:</b> In nhầm $\\tau = N/A_n$ — đúng là ứng suất pháp <b>$\\sigma = N/A_n$</b>.",
          "<b>Đính chính Slide Ch.3 tr.4:</b> In thiếu dấu chia thành $s^2tl(4u)$ — công thức đúng là <b>$\\frac{s^2 t}{4u}$</b> (dấu $+$ trong $A_n$)."
        ]
      }
    ]
  },
  {
    "id": "T04-A",
    "sheetNo": 4,
    "side": "A",
    "pageNo": 7,
    "batch": 1,
    "tabTier": 2,
    "tabLabel": "KÉO·CỘT",
    "tabColor": "#1E3A8A",
    "title": "CH.4 CỘT ĐẶC NÉN ĐÚNG TÂM · 3 NHÁNH φ · ỔĐCB",
    "subtitle": "Bền (A_n) · ỔĐTT (A nguyên) · 3 nhánh công thức φ TCVN 5575:2012 · Sơ đồ μ",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "CT",
        "anchor": "CT",
        "title": "1. Điều kiện kiểm tra cột đặc & 3 nhánh công thức φ (TCVN 5575:2012)",
        "col": "full",
        "tex": "\\text{Bền: } \\sigma_b = \\frac{N}{A_n} \\le \\gamma_c f \\quad;\\quad \\text{ỔĐTT: } \\sigma_\\varphi = \\frac{N}{\\varphi_{\\min} A} \\le \\gamma_c f \\text{ (dùng }A\\text{ nguyên!)} \\\\ \\lambda_{\\max} = \\max\\left(\\frac{\\mu_x l_x}{i_x};\\; \\frac{\\mu_y l_y}{i_y}\\right) \\le [\\lambda]\\;(\\text{cột }120\\text{ hoặc }180-60\\alpha,\\; \\alpha = \\frac{N}{\\varphi A f \\gamma_c}) \\\\ \\bar{\\lambda} = \\lambda\\sqrt{\\frac{f}{E}} \\Rightarrow \\begin{cases} \\bar{\\lambda} \\le 2.5: & \\varphi = 1 - \\left(0.073 - 5.53\\frac{f}{E}\\right)\\bar{\\lambda}\\sqrt{\\bar{\\lambda}} \\\\ 2.5 < \\bar{\\lambda} \\le 4.5: & \\varphi = 1.47 - 13\\frac{f}{E} - \\left(0.371 - 27.3\\frac{f}{E}\\right)\\bar{\\lambda} + \\left(0.0275 - 5.53\\frac{f}{E}\\right)\\bar{\\lambda}^2 \\\\ \\bar{\\lambda} > 4.5: & \\varphi = \\dfrac{332}{\\bar{\\lambda}^2(51 - \\bar{\\lambda})} \\end{cases} \\\\ \\text{ỔĐCB cột I } (0.8\\le \\bar{\\lambda}\\le 4\\text{, ngoài lấy biên}): \\quad \\frac{b_0}{t_f} \\le (0.36 + 0.1\\bar{\\lambda})\\sqrt{\\frac{E}{f}};\\quad \\frac{h_w}{t_w} \\le (1.2 + 0.35\\bar{\\lambda})\\sqrt{\\frac{E}{f}}",
        "note": "Nếu có giá trị $\\bar{\\lambda}$ theo phương $x, y$ và lỗ giảm yếu, luôn kiểm tra riêng bền bằng $A_n$ và ỔĐTT bằng $A$ nguyên (trừ trường hợp lỗ quá lớn làm mất ổn định cục bộ)."
      },
      {
        "kind": "KT",
        "anchor": "KT",
        "title": "2. Ký hiệu cốt lõi & 5 bước chọn tiết diện cột (CEAC Bài 3.5)",
        "col": "full",
        "items": [
          "<b>Ký hiệu:</b> $l_{ox} = \\mu_x l_x$, $l_{oy} = \\mu_y l_y$ (chiều dài tính toán theo 2 trục chính); $i_x, i_y$ (cm); $\\lambda_{\\max} \\to \\bar{\\lambda} \\to \\varphi_{\\min}$; $A$ (nguyên), $A_n$ (thực); $b_0 = (b_f - t_w)/2$ (phần vươn bản cánh chữ I).",
          "<b>5 bước thiết kế chọn tiết diện cột:</b> (1) Giả thiết $\\lambda_{gt} \\approx 60\\text{–}80$ (cột lực lớn lấy nhỏ) $\\to$ tra $\\varphi_{gt}$; (2) Tính $A_{yc} = \\frac{N}{\\varphi_{gt} f \\gamma_c}$ &amp; bán kính quán tính yêu cầu $i_{yc} = \\frac{l_0}{[\\lambda]}$; (3) Chọn sơ bộ tiết diện có $A \\ge A_{yc},\\; i \\ge i_{yc}$; (4) Tính chính xác $\\lambda_x, \\lambda_y \\to \\varphi_{\\min}$, kiểm tra $\\sigma_\\varphi \\le \\gamma_c f$ (chênh $&lt;5\\%$ đạt); (5) Kiểm tra bền $A_n$ và ỔĐCB $b_0/t_f,\\; h_w/t_w$."
        ]
      },
      {
        "kind": "SVG",
        "anchor": "KT",
        "title": "4 sơ đồ liên kết đầu cột & hệ số μ",
        "col": "full",
        "svgId": "cad-col-mu",
        "caption": "4 sơ đồ chuẩn: Hai đầu khớp (μ = 1.0) · Ngàm–Khớp (μ = 0.7) · Hai đầu ngàm (μ = 0.5) · Ngàm–Tự do công xôn (μ = 2.0)"
      }
    ]
  },
  {
    "id": "T04-B",
    "sheetNo": 4,
    "side": "B",
    "pageNo": 8,
    "batch": 1,
    "tabTier": 2,
    "tabLabel": "KÉO·CỘT",
    "tabColor": "#1E3A8A",
    "title": "BẢNG D.8 TCVN 5575:2012 (ĐÃ HIỆU ĐÍNH) & VD CỘT ĐẶC",
    "subtitle": "Tra theo f (MPa) ≠ f_y · Giá trị φ × 10³ · Sửa lỗi slide 719→419",
    "layout": "2col-asym",
    "wide": true,
    "blocks": [
      {
        "kind": "TABLE",
        "anchor": "D8",
        "title": "Bảng D.8 TCVN 5575:2012 (E = 2.06×10⁵ MPa) — TRA THEO f (MPa) ≠ f_y · Giá trị đã ×10³",
        "col": "left",
        "dense": true,
        "headers": ["λ", "200", "210*", "230*", "240", "280", "320", "360", "400"],
        "rows": [
          ["10", "988", "988", "987", "987", "985", "984", "983", "982"],
          ["20", "967", "966", "963", "962", "959", "955", "952", "948"],
          ["30", "939", "937", "933", "931", "924", "917", "911", "905"],
          ["40", "906", "903", "897", "894", "883", "873", "863", "854"],
          ["50", "868", "864", "856", "852", "836", "822", "809", "796"],
          ["60", "827", "821", "810", "805", "785", "766", "749", "721"],
          ["70", "782", "775", "761", "<span class=\"errata-fix\">754</span>", "724", "687", "654", "623"],
          ["80", "734", "723", "698", "686", "641", "602", "566", "532"],
          ["90", "665", "651", "624", "612", "564", "522", "483", "447"],
          ["100", "599", "584", "556", "542", "493", "448", "407", "369"],
          ["110", "537", "521", "492", "478", "427", "381", "338", "306"],
          ["120", "479", "463", "433", "<span class=\"errata-fix\">419</span>", "366", "321", "287", "260"],
          ["130", "425", "409", "379", "364", "313", "276", "247", "223"],
          ["140", "376", "360", "328", "315", "272", "240", "215", "195"],
          ["150", "328", "313", "287", "276", "239", "211", "189", "171"],
          ["160", "290", "277", "254", "244", "212", "187", "167", "152"],
          ["170", "259", "247", "227", "218", "189", "167", "150", "136"],
          ["180", "233", "222", "204", "196", "170", "150", "135", "123"],
          ["190", "210", "201", "184", "177", "154", "136", "122", "111"],
          ["200", "191", "182", "168", "161", "140", "124", "111", "101"],
          ["210", "174", "167", "153", "147", "128", "113", "102", "93"],
          ["220", "160", "153", "141", "135", "118", "104", "94", "86"]
        ],
        "note": "<code>*</code> Cột tính sẵn: <code>210*</code> (CCT34), <code>230*</code> (CCT38). <b>3 ô lỗi slide gốc đã sửa:</b> <code>λ=70, f=240: 784→754</code> · <code>λ=120, f=240: 719→419</code> · <code>λ=40, f=480: 849→839</code> (cột 480 mở rộng)."
      },
      {
        "kind": "VD",
        "anchor": "VD",
        "title": "VD CEAC Bài 3.1 + Macro Casio fx-580VN X",
        "col": "right",
        "html": "Cột <code>H-400×350×10×14</code> (CCT34, $f=21\\text{ kN/cm}^2$), $H=6\\text{ m}$, $N=2000\\text{ kN}$, $\\mu_x=0.7, \\mu_y=1.0, \\gamma_c=0.95$.<br>• $A = 135.2\\text{ cm}^2$, $i_x = 17.37\\text{ cm}$, $i_y = 8.603\\text{ cm}$.<br>• $\\lambda_x = 0.7\\times 600/17.37 = 24.18$; $\\lambda_y = 1.0\\times 600/8.603 = \\mathbf{69.74}$.<br>• Với $E=2.06\\times 10^4$: $\\bar{\\lambda}=2.227\\le 2.5\\Rightarrow \\varphi=\\mathbf{0.776}$, $\\sigma_\\varphi=2000/(0.776\\times 135.2)=19.06\\le 19.95\\text{ kN/cm}^2$ ($[N]=2093\\text{ kN}$, <b>ĐẠT</b>). <i>(Lưu ý: CEAC dùng $E=2.1\\times 10^4$ ra $\\varphi=0.779, [N]=2101\\text{ kN}$.)</i>",
        "casio": [
          { "label": "Macro 1 dòng tính λ̄ & φ (Nhánh 1)", "keys": "D√(A÷B) STO X : 1 − (0.073 − 5.53A÷B)X√X → CALC (A=21,B=20600,D=69.74)" },
          { "label": "Nội suy tuyến tính φ trên Bảng D.8", "keys": "MENU 6 → 2 (y=a+bx) · nhập x=(60,70), y=(0.821,0.775) · OPTN 4 → 69.74ŷ = 0.776" }
        ]
      },
      {
        "kind": "WARN",
        "anchor": "WARN",
        "title": "Bẫy Bảng D.8 & Đính chính Ch.4",
        "col": "right",
        "items": [
          "<b>Bẫy 1 — Tra nhầm $f_y$ thay vì $f$:</b> Thép <code>CCT38</code> có $f_y=240\\text{ MPa}$ nhưng tra D.8 phải lấy cột <b>$f = 230^*$</b> (không lấy cột $240$!).",
          "<b>Bẫy 2 — Dùng $A_n$ cho ỔĐTT:</b> Kiểm tra ổn định tổng thể bắt buộc chia cho $A$ nguyên (bền mới chia $A_n$).",
          "<b>Đính chính CEAC Ch.3 tr.16/29 &amp; Chapt III tr.11:</b> Ch.3 tr.16/29 in nhầm $[M]$ (đúng là $[N]$); Chapt III tr.11 khoét lỗ bản bụng phải nhân đúng bề dày bụng $t_w = 0.8\\text{ cm}$ (không nhân $1.0$)."
        ]
      }
    ]
  },
{
    "id": "T05-A",
    "sheetNo": 5,
    "side": "A",
    "pageNo": 9,
    "batch": 2,
    "tabTier": 2,
    "tabLabel": "KÉO·CỘT",
    "tabColor": "#1E3A8A",
    "title": "CH.4 CỘT ĐẶC BIỆT (HỘP □, GHÉP 2×I, ỐNG TRÒN) & BỔ SUNG GIẰNG",
    "subtitle": "TCVN 5575:2012 · Đặc trưng hình học Steiner · ỔĐCB vách hộp & ống tròn · Giảm l_oy còn H/2",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "CT",
        "anchor": "CT",
        "title": "1. Công thức đặc trưng hình học 3 dạng cột đặc biệt, ỔĐCB & nguyên tắc giảm l_oy",
        "col": "full",
        "tex": "\\text{(a) Cột hộp } \\square B\\times H\\times t:\\quad B_i = B - 2t,\\; H_i = H - 2t \\Rightarrow A = BH - B_i H_i,\\quad I_x = \\frac{BH^3 - B_i H_i^3}{12},\\quad I_y = \\frac{HB^3 - H_i B_i^3}{12} \\\\ \\text{(b) Cột ghép } 2\\times\\text{I đối xứng trục } y \\text{ (cách tâm } C = 2c\\text{):}\\quad A = 2A_1,\\quad I_x = 2I_{x1},\\quad I_y = 2\\left(I_{y1} + A_1 c^2\\right) \\\\ \\text{(c) Cột ống tròn } D\\times t\\;(d = D - 2t):\\quad A = \\pi t(D - t),\\quad I = \\frac{\\pi(D^4 - d^4)}{64} \\approx \\frac{\\pi D^3 t}{8},\\quad i = \\sqrt{\\frac{I}{A}} \\approx 0.354\\,D \\\\ \\text{ỔĐCB: Vách hộp } \\frac{h_w}{t_w} \\le (1.2 + 0.35\\bar{\\lambda})\\sqrt{\\frac{E}{f}}\\;\\text{(Bảng 29)};\\quad \\text{Ống tròn: } \\frac{D}{t} \\le 3.14\\sqrt{\\frac{E}{f}} \\\\ \\text{Bổ sung 1 điểm giằng giữa cột trục yếu } y:\\quad l_{oy1} = \\frac{H}{2}\\;(\\text{khớp–khớp}) \\Rightarrow \\lambda_{y1} = \\frac{l_{oy1}}{i_y} = \\frac{\\lambda_y}{2} \\Rightarrow \\text{tăng } \\varphi_{\\min},\\;[N]",
        "note": "Nếu cột hộp tổ hợp có chiều dày cánh $t_f \\ne t_w$ thì dùng $B_i = B - 2t_w,\\; H_i = H - 2t_f$. Nếu cột có 1 đầu ngàm 1 đầu khớp thêm 1 giằng tại giữa $H$: đoạn trên khớp–khớp lấy $l_{oy1} = 1.0(H/2) = 0.5H$ (bất lợi hơn đoạn dưới ngàm–khớp $0.7\\times 0.5H$)."
      },
      {
        "kind": "KT",
        "anchor": "KT",
        "title": "2. Bảng giải nghĩa ký tự cột đặc biệt & hệ thống giằng",
        "col": "full",
        "dense": true,
        "headers": ["Ký hiệu", "Ý nghĩa hình học / cơ học", "Đơn vị chuẩn", "Lưu ý phòng thi"],
        "rows": [
          ["$B,\\; H,\\; t$", "Rộng ngoài, cao ngoài &amp; chiều dày thành hộp", "$\\text{cm}$", "Đổi mm $\\div 10$; hộp vuông $B=H$ thì $I_x=I_y$"],
          ["$B_i,\\; H_i$", "Rộng &amp; cao lòng trong hộp ($B-2t,\\; H-2t$)", "$\\text{cm}$", "Tuyệt đối trừ <b>2 lần</b> $t$, không trừ $1t$"],
          ["$C,\\; c$", "Khoảng cách 2 tâm nhánh $2\\times\\text{I}$ &amp; bán kính dời trục", "$\\text{cm}$", "$c = C/2$ (khoảng cách từ tâm 1 nhánh đến trục chung $y$)"],
          ["$D,\\; d$", "Đường kính ngoài &amp; trong cột ống tròn ($d=D-2t$)", "$\\text{cm}$", "Tiết diện đối xứng tròn nên $i_x = i_y = i$"],
          ["$l_{oy},\\; \\lambda_{y1}$", "Chiều dài tính toán trục yếu &amp; độ mảnh sau khi giằng", "$\\text{cm}$, không thứ nguyên", "Giằng tại $H/2$ giảm $\\lambda_y$ xuống 1 nửa, giữ nguyên $\\lambda_x$"]
        ]
      },
      {
        "kind": "SVG",
        "anchor": "KT",
        "title": "3 mặt cắt cột đặc biệt & Sơ đồ bổ sung 1 điểm giằng giữa cột",
        "col": "full",
        "svgId": "cad-col-special",
        "caption": "3 mặt cắt cột đặc biệt (Hộp, 2×I, Ống) &amp; sơ đồ bổ sung 1 điểm giằng"
      }
    ]
  },
  {
    "id": "T05-B",
    "sheetNo": 5,
    "side": "B",
    "pageNo": 10,
    "batch": 2,
    "tabTier": 2,
    "tabLabel": "KÉO·CỘT",
    "tabColor": "#1E3A8A",
    "title": "VD CỘT ĐẶC BIỆT (CEAC BÀI 3.2 · 220508 · 211223 · 200141) & BẪY",
    "subtitle": "4 dạng thực chiến cột hộp, ống tròn nối đối đầu & bổ sung điểm giằng",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "VD",
        "anchor": "VD",
        "title": "1. Bốn dạng bài thực chiến phòng thi + Casio fx-580VN X",
        "col": "full",
        "html": "<b>(1) Hộp <code>□400×350×10</code>, <code>H = 6 m</code> (<code>CEAC Bài 3.2</code></b>, CCT34 $f=21\\text{ kN/cm}^2, \\gamma_c=0.95, \\mu_x=0.7, \\mu_y=1.0$):<br>• $H_i=38\\text{ cm},\\; B_i=33\\text{ cm} \\Rightarrow A = 40\\times 35 - 38\\times 33 = \\mathbf{146.0\\text{ cm}^2}$; $I_y = \\frac{40\\cdot 35^3 - 38\\cdot 33^3}{12} = 29\\,145.3\\text{ cm}^4 \\Rightarrow i_y = 14.13\\text{ cm}$.<br>• $\\lambda_y = 600/14.13 = \\mathbf{42.49} \\Rightarrow \\varphi_{\\min} = \\mathbf{0.895} \\Rightarrow [N] = 0.895\\times 146.0\\times 21\\times 0.95 = \\mathbf{2607\\text{ kN}}$.<br><br><b>(2) Hộp <code>□300×120×6</code> (Đề <code>220508</code></b>, $H=5\\text{ m}, \\mu_x=0.7, \\mu_y=1.0, f=21, \\gamma_c=0.95$):<br>• $H_i=28.8\\text{ cm},\\; B_i=10.8\\text{ cm} \\Rightarrow A = 30\\times 12 - 28.8\\times 10.8 = \\mathbf{48.96\\text{ cm}^2}$; $I_y = \\frac{30\\cdot 12^3 - 28.8\\cdot 10.8^3}{12} = 1298.8\\text{ cm}^4$.<br>• $i_y = \\sqrt{1298.8/48.96} = \\mathbf{5.15\\text{ cm}} \\Rightarrow \\lambda_y = 500/5.15 = \\mathbf{97.16} \\Rightarrow \\varphi = \\mathbf{0.603} \\Rightarrow [N] = 0.603\\times 48.96\\times 21\\times 0.95 = \\mathbf{588.6\\text{ kN}}$.<br><br><b>(3) Ống tròn <code>D-200×10</code> + hàn đối đầu nối 2 đoạn cột (Đề <code>211223</code>):</b><br>• $D=20,\\; t=1\\text{ cm} \\Rightarrow A = \\pi(1)(20-1) = \\mathbf{59.69\\text{ cm}^2}$; $I = \\frac{\\pi(20^4-18^4)}{64} = 2701.8\\text{ cm}^4 \\Rightarrow i = \\mathbf{6.73\\text{ cm}}$.<br>• Kiểm tra ỔĐCB ống: $D/t = 20 \\le 3.14\\sqrt{20600/21} = 98.4$ (ĐẠT). Mối hàn đối đầu thẳng dài $l_w = \\pi(D-t) = 59.69\\text{ cm}$ chịu nén: $\\sigma_w = \\frac{N}{t\\,l_w} \\le \\gamma_c f$ (hàn đối đầu chịu nén lấy $f_{wc}=f$).<br><br><b>(4) Cột <code>I-400×300</code> bổ sung 1 điểm giằng giữa (Đề <code>200141</code>):</b><br>• Trước giằng: $l_{oy} = \\mu_y H$ ($\\lambda_y$ lớn, chi phối $[N]$). Đặt thêm 1 giằng giữa cao độ $H/2$ ngoài mặt phẳng $\\Rightarrow l_{oy1} = H/2 \\Rightarrow \\lambda_{y1} = \\lambda_y/2$, giảm độ mảnh xuống một nửa, tăng mạnh $\\varphi_{\\min}$ và $[N]$.",
        "casio": [
          { "label": "Tính nhanh A, I_box, i bằng STO", "keys": "H × B − (H − 2T)(B − 2T) STO A → (H × B³ − (H − 2T)(B − 2T)³) ÷ 12 STO C → √(C ÷ A)" },
          { "label": "Tính ống tròn D×t", "keys": "π × T × (D − T) STO A → π(D⁴ − (D − 2T)⁴) ÷ 64 STO C → √(C ÷ A)" }
        ]
      },
      {
        "kind": "WARN",
        "anchor": "WARN",
        "title": "2. Ba bẫy phòng thi đặc trưng cột hộp, ghép 2×I & ống tròn",
        "col": "full",
        "items": [
          "<b>Bẫy 1 — Quên trừ $2t$ khi tính lòng trong hộp:</b> Viết nhầm $B_i = B - t$ làm sai toàn bộ $A$, $I_y$, $\\lambda_y$ ngay từ bước 1! Luôn viết $B_i = B - 2t,\\; H_i = H - 2t$.",
          "<b>Bẫy 2 — Nhầm trục $x$ vs $y$ của cột ghép 2×I:</b> Khi 2 chữ I đặt song song theo phương $x$ (cách tâm $C = 2c$), trục thực là $x$ ($I_x = 2I_{x1}$), trục dời Steiner là $y$ ($I_y = 2(I_{y1} + A_1 c^2)$).",
          "<b>Bẫy 3 — Quên kiểm tra ỔĐCB đủ vách hộp:</b> Cột hộp có <b>2 bản bụng</b> và <b>2 bản cánh</b>, phải kiểm tra chiều cao/rộng thông thủy $(H-2t)/t$ và $(B-2t)/t$ theo giới hạn ỔĐCB cột (hoặc Bảng 29)."
        ]
      }
    ]
  },
  {
    "id": "T06-A",
    "sheetNo": 6,
    "side": "A",
    "pageNo": 11,
    "batch": 2,
    "tabTier": 2,
    "tabLabel": "KÉO·CỘT",
    "tabColor": "#1E3A8A",
    "title": "CH.4 CỘT RỖNG 2 NHÁNH (BẢN GIẰNG & THANH GIẰNG — MỤC 7.2)",
    "subtitle": "TCVN 5575:2012 · Độ mảnh quy đổi λ_ef · Lực cắt quy ước V_f · Nội lực T_b, M_b, N_d",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "CT",
        "anchor": "CT",
        "title": "1. Độ mảnh quy đổi λ_ef, Lực cắt quy ước V_f & Nội lực hệ giằng (TCVN 5575:2012 Mục 7.2)",
        "col": "full",
        "tex": "\\text{Trục thực } x:\\; \\lambda_x = \\frac{l_{ox}}{i_x};\\qquad \\text{Trục ảo } y:\\; \\lambda_y = \\frac{l_{oy}}{i_y} \\to \\lambda_{ef} \\to \\text{tra D.8 tìm } \\varphi_{ef} = \\varphi(\\lambda_{ef}) \\\\ \\text{(1) Bản giằng: } \\lambda_{ef} = \\sqrt{\\lambda_y^2 + \\lambda_1^2}\\quad\\left(\\lambda_1 = \\frac{l_1}{i_1} \\le 40,\\; l_1 = a - h_b\\right);\\quad \\text{Nhánh: } \\frac{N}{2A_1\\varphi_1} \\le \\gamma_c f \\\\ \\text{(2) Thanh giằng chữ Z / chữ thập: } \\lambda_{ef} = \\sqrt{\\lambda_y^2 + \\alpha_1\\frac{A}{A_d}}\\quad\\left(\\alpha_1 = 10\\text{–}28,\\; \\text{góc }45^\\circ \\Rightarrow \\alpha_1 \\approx 28\\right) \\\\ \\text{Lực cắt quy ước (Mục 7.2.7): } V_f = 7.15\\times 10^{-6}\\left(2330 - \\frac{E}{f}\\right)\\frac{N}{\\varphi_y}\\;\\text{(hoặc } \\frac{A f}{\\varphi_y}\\text{ khi thiết kế)} \\\\ \\text{Bản giằng (}n=2\\text{ mặt): } T_b = \\frac{V_f\\,a}{n\\,C},\\quad M_b = \\frac{V_f\\,a}{2n};\\qquad \\text{Thanh xiên: } N_d = \\frac{V_f}{n\\sin\\theta}",
        "note": "Số mặt giằng của cột rỗng 2 nhánh luôn là $n = 2$ (mặt trước và mặt sau). Diện tích thanh xiên $A_d = n A_{d1} = 2 A_{d1}$ (tổng diện tích các thanh xiên nằm trong cùng 1 tiết diện cắt ngang cột)."
      },
      {
        "kind": "KT",
        "anchor": "KT",
        "title": "2. Bảng ký tự cột rỗng bản giằng & thanh giằng",
        "col": "full",
        "dense": true,
        "headers": ["Ký hiệu", "Ý nghĩa & Công thức liên hệ", "Đơn vị", "Điều kiện / Quy ước"],
        "rows": [
          ["$C,\\; a$", "Khoảng cách giữa 2 trục nhánh &amp; bước bản/khoang giằng", "$\\text{cm}$", "Bố trí để $\\lambda_{ef}$ gần $\\lambda_x$; $l_1 = a - h_b$ (hoặc $\\approx a$)"],
          ["$l_1,\\; i_1,\\; \\lambda_1$", "Chiều dài thông thủy, bán kính nhánh (trục $\\parallel$ mặt giằng), độ mảnh nhánh", "$\\text{cm}$, —", "Bắt buộc $\\lambda_1 \\le 40$ (nếu không giằng $l_1$ quá lớn)"],
          ["$\\lambda_{ef}$", "Độ mảnh quy đổi quanh trục ảo $y$", "—", "Dùng $\\lambda_{ef}$ để tra $\\varphi_{ef}$ từ Bảng D.8"],
          ["$A_d,\\; \\alpha_1$", "Tổng diện tích thanh xiên ($2A_{d1}$) &amp; hệ số thanh giằng", "$\\text{cm}^2$, —", "$\\alpha_1 = 10\\text{–}28$ (góc $45^\\circ$ dùng $\\alpha_1 \\approx 28$)"],
          ["$V_f,\\; n=2$", "Lực cắt quy ước toàn cột &amp; số mặt giằng ($n=2$)", "$\\text{kN}$", "Kiểm tra lại $V_f$ phải chia $n=2$ mặt giằng"],
          ["$T_b,\\; M_b,\\; N_d$", "Lực cắt, mômen uốn 1 bản giằng &amp; lực dọc 1 thanh xiên", "$\\text{kN},\\;\\text{kN}\\cdot\\text{cm}$", "Với thanh xiên góc $\\theta$ so với trục cột: $N_d = V_f/(2\\sin\\theta)$"]
        ]
      },
      {
        "kind": "SVG",
        "anchor": "KT",
        "title": "Sơ đồ cấu tạo cột rỗng 2 nhánh bản giằng vs thanh giằng chữ Z",
        "col": "full",
        "svgId": "cad-col-laced",
        "caption": "Cột rỗng 2 nhánh bản giằng vs thanh giằng chữ Z"
      }
    ]
  },
  {
    "id": "T06-B",
    "sheetNo": 6,
    "side": "B",
    "pageNo": 12,
    "batch": 2,
    "tabTier": 2,
    "tabLabel": "KÉO·CỘT",
    "tabColor": "#1E3A8A",
    "title": "VD CỘT RỖNG (CEAC BÀI 3.6–3.8 & 210105) · CASIO · ĐÍNH CHÍNH",
    "subtitle": "Bản giằng 2I20 · Thanh giằng 2[20 + L50×5 · Đính chính CEAC Ch.3 tr.51 & tr.69",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "VD",
        "anchor": "VD",
        "title": "1. Ba ví dụ mẫu CEAC Bài 3.6–3.8 (khớp đề 210105) + Casio fx-580VN X",
        "col": "full",
        "html": "<b>(1) <code>CEAC Bài 3.6</code> — Cột rỗng bản giằng <code>2I20</code></b> ($C=300\\text{ mm}, H=6\\text{ m}, N=900\\text{ kN}$, bản giằng <code>-6×200</code>, $a=1000\\text{ mm}$):<br>• $\\lambda_y = 47.57$; nhánh $l_1 = 100 - 20 = 80\\text{ cm},\\; \\lambda_1 = 17.4 \\le 40 \\Rightarrow \\lambda_{ef} = \\sqrt{47.57^2 + 17.4^2} = \\mathbf{50.66}$ ($\\varphi_y = 0.875$).<br>• $V_f = \\mathbf{9.78\\text{ kN}} \\Rightarrow T_b = \\frac{9.78\\times 100}{2\\times 30} = \\mathbf{16.29\\text{ kN}}$; $M_b = \\frac{9.78\\times 100}{2\\times 2} = \\mathbf{244.4\\text{ kN}\\cdot\\text{cm}}$; hàn bản giằng $\\tau_w = \\mathbf{9.88 \\lt 17.1\\text{ kN/cm}^2}$ (ĐẠT).<br><br><b>(2) <code>CEAC Bài 3.7</code> — Thanh giằng <code>2[20</code> + <code>L50×5</code></b> ($h=400\\text{ mm}, H=7\\text{ m}$, góc $45^\\circ, \\alpha_1=28$; tương tự đề <code>210105</code>):<br>• $\\lambda_0 = \\lambda_y = 29.53 \\Rightarrow \\lambda_{ef} = \\sqrt{29.53^2 + 28\\cdot A/A_d} = \\mathbf{60.72} \\Rightarrow [N] = \\mathbf{766\\text{ kN}}$.<br>• Lực dọc 1 thanh xiên: $N_{tx} = \\frac{V_f}{2\\sin 45^\\circ} = \\mathbf{5.49\\text{ kN}}$ (kiểm tra nén ổn định thanh xiên $L50\\times 5$ và đường hàn đầu thanh).<br><br><b>(3) Tóm tắt <code>CEAC Bài 3.8</code> (Thiết kế cột rỗng bản giằng):</b><br>• Số liệu chuẩn: $N = \\mathbf{1114.2\\text{ kN}},\\; l_x = 280\\text{ cm},\\; l_y = 400\\text{ cm},\\; \\gamma_c = 0.9 \\Rightarrow$ chọn <b><code>2[27</code></b>, chiều cao tiết diện $h = 300\\text{ mm}$, thiết kế $\\lambda_1 \\approx 0.6\\lambda_y = 22$, bản giằng <b><code>-200×8</code></b>, bước <b><code>a = 800 mm</code></b>.",
        "casio": [
          { "label": "Bấm nhanh λ_ef = √(A² + B²) bằng Pol()", "keys": "SHIFT + (Pol) 47.57 , 17.4 ) = → r = 50.65 (ra thẳng cạnh huyền)" },
          { "label": "Thanh giằng √(λ_y² + α₁·A/A_d)", "keys": "SHIFT + (Pol) 29.53 , √(28 × A ÷ A_d) ) =" }
        ]
      },
      {
        "kind": "WARN",
        "anchor": "WARN",
        "title": "2. Đính chính CEAC Ch.3 & Bẫy chia mặt giằng n = 2",
        "col": "full",
        "items": [
          "<b>Đính chính <code>CEAC Ch.3 tr.51</code>:</b> Tài liệu in nhầm $I_{x0} = 115$ — ký hiệu đúng là <b>$I_{y0} = 115\\text{ cm}^4$</b> (mômen quán tính 1 nhánh quanh trục bản thân song song mặt giằng).",
          "<b>Đính chính <code>CEAC Ch.3 tr.69</code>:</b> Đề Bài 3.8 in thiếu chữ số 1 thành <code>114.2 kN</code> — số đúng phải là <b><code>1114.2 kN</code></b> (mới khớp kết quả chọn <code>2[27</code>).",
          "<b>Bẫy quên chia $n = 2$ mặt giằng:</b> Cột rỗng 2 nhánh có 2 mặt giằng trước và sau ($n=2$). Quên chia $n$ trong $T_b = V_f a/(nC)$, $M_b = V_f a/(2n)$ hoặc $N_d = V_f/(n\\sin\\theta)$ làm nội lực tăng gấp đôi!"
        ]
      }
    ]
  },
  {
    "id": "T07-A",
    "sheetNo": 7,
    "side": "A",
    "pageNo": 13,
    "batch": 2,
    "tabTier": 3,
    "tabLabel": "DẦM",
    "tabColor": "#0F766E",
    "title": "CH.5 DẦM THÉP — BỀN UỐN, CẮT, σ_td, ĐỘ VÕNG & LỖ KHOÉT BỤNG",
    "subtitle": "TCVN 5575:2012 · Phân biệt S_f vs S_x · Tải tính toán q vs tiêu chuẩn q_tc · Công xôn 2L_cx",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "CT",
        "anchor": "CT",
        "title": "1. Bốn điều kiện bền–võng dầm chịu uốn & Bài toán lỗ khoét bản bụng",
        "col": "full",
        "tex": "\\text{Uốn đàn hồi: } \\sigma = \\frac{M}{W_x} \\le \\gamma_c f;\\qquad \\text{Uốn dẻo cục bộ (}f_y \\le 530\\text{ MPa): } \\frac{M}{c_1 W_{nx}} \\le \\gamma_c f \\\\ \\text{Cắt tại TTH: } \\tau = \\frac{V S_x}{I_x t_w} \\le \\gamma_c f_v;\\qquad \\text{Tương đương giao cánh–bụng: } \\sigma_{td} = \\sqrt{\\sigma_1^2 + 3\\tau_1^2} \\le 1.15\\gamma_c f \\\\ \\text{với } \\sigma_1 = \\sigma\\frac{h_w}{h} = \\frac{M}{I_x}\\frac{h_w}{2},\\quad \\tau_1 = \\frac{V S_f}{I_x t_w};\\qquad \\text{Lỗ khoét bụng (cao }h_{\\text{lỗ}}\\text{): } I_{nx} = I_x - \\frac{t_w h_{\\text{lỗ}}^3}{12} \\\\ \\text{Võng đơn giản tải đều: } \\frac{\\Delta}{L} = \\frac{5\\,q_{tc}\\,L^3}{384\\,E\\,I_x} \\le \\left[\\frac{\\Delta}{L}\\right];\\qquad \\text{Công xôn: } \\Delta = \\frac{q_{tc}\\,L_{cx}^4}{8\\,E\\,I_x} \\le \\frac{2L_{cx}}{400} = \\frac{L_{cx}}{200}",
        "note": "Toàn bộ kiểm tra bền ($\\sigma, \\tau, \\sigma_{td}$) dùng tải <b>tính toán</b> ($q, P$); kiểm tra độ võng TTGH2 bắt buộc dùng tải <b>tiêu chuẩn</b> ($q_{tc}, P_{tc}$)."
      },
      {
        "kind": "KT",
        "anchor": "KT",
        "title": "2. Phân biệt S_f vs S_x, q vs q_tc & Bảng M_max, V_max, Δ_max 3 sơ đồ chuẩn",
        "col": "full",
        "dense": true,
        "headers": ["Sơ đồ / Đại lượng", "Mômen $M_{\\max}$ / Công thức", "Lực cắt $V_{\\max}$ / Ý nghĩa", "Độ võng $\\Delta_{\\max}$ / Đơn vị"],
        "rows": [
          ["$S_f$ vs $S_x$", "$S_f = b_f t_f\\dfrac{h_w + t_f}{2}$ (1 bản cánh)", "$S_x = S_f + \\dfrac{t_w h_w^2}{8}$ (nửa tiết diện)", "$S_f \\to$ tính $\\tau_1,\\; h_f$; $S_x \\to$ tính $\\tau_{\\max}$"],
          ["$q$ vs $q_{tc}$", "$q = \\gamma_f q_{tc}$ (tải tính toán, $\\text{kN/m}$)", "Dùng cho bền, ỔĐTT, ỔĐCB (TTGH1)", "$q_{tc}$ dùng cho độ võng (đổi $\\div 100 \\to \\text{kN/cm}$)"],
          ["Dầm đơn giản tải đều $q$", "$M_{\\max} = \\dfrac{q L^2}{8}$ (tại giữa nhịp)", "$V_{\\max} = \\dfrac{q L}{2}$ (tại gối)", "$\\Delta_{\\max} = \\dfrac{5 q_{tc} L^4}{384 E I_x} \\le \\dfrac{L}{400}$"],
          ["Dầm công xôn dài $L_{cx}$", "$M_{\\max} = \\dfrac{q L_{cx}^2}{2}$ (tại ngàm)", "$V_{\\max} = q L_{cx}$ (tại ngàm)", "$\\Delta_{\\max} = \\dfrac{q_{tc} L_{cx}^4}{8 E I_x} \\le \\dfrac{2 L_{cx}}{400} = \\dfrac{L_{cx}}{200}$"],
          ["Đơn giản 2 lực $P$ tại $L/3$", "$M_{\\max} = \\dfrac{P L}{3}$ (đoạn giữa)", "$V_{\\max} = P$ (hai đoạn biên)", "$\\Delta_{\\max} = \\dfrac{23 P_{tc} L^3}{648 E I_x}$ (tại giữa nhịp)"]
        ]
      },
      {
        "kind": "SVG",
        "anchor": "KT",
        "title": "Biểu đồ σ, τ trên mặt cắt dầm I, điểm σ_td & sơ đồ công xôn L_cx",
        "col": "full",
        "svgId": "cad-beam-stress",
        "caption": "Biểu đồ σ, τ trên dầm I, điểm σ_td &amp; dầm công xôn L_cx"
      }
    ]
  },
  {
    "id": "T07-B",
    "sheetNo": 7,
    "side": "B",
    "pageNo": 14,
    "batch": 2,
    "tabTier": 3,
    "tabLabel": "DẦM",
    "tabColor": "#0F766E",
    "title": "VD DẦM TỔ HỢP, CÔNG XÔN TÌM [L_cx] & LỖ KHOÉT BỤNG",
    "subtitle": "CEAC Bài 4.3–4.4 · Bài toán ngược 210731/P8 · CEAC Bài 4.2 · Casio SOLVE",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "VD",
        "anchor": "VD",
        "title": "1. Ba ví dụ thực chiến phòng thi + Casio fx-580VN X",
        "col": "full",
        "html": "<b>(1) <code>CEAC Bài 4.3–4.4</code> — Dầm tổ hợp <code>I-500×220×6×8</code></b> ($L=8\\text{ m}, q^c=20\\text{ kN/m}, f=21, \\gamma_c=0.9 \\Rightarrow \\gamma_c f = 18.9\\text{ kN/cm}^2$):<br>• Đặc trưng: $I_x = 26\\,972.5\\text{ cm}^4,\\; W_x = 1078.9\\text{ cm}^3,\\; S_f = 432.96\\text{ cm}^3,\\; S_x = 608.65\\text{ cm}^3$.<br>• Bền uốn $\\sigma = \\mathbf{18.19 \\lt 18.9}$ (96%); tại $L/4$: $\\sigma_{td} = \\mathbf{13.40} < 21.74$; võng $\\Delta/L = \\mathbf{1/414} < 1/400$; $\\bar{\\lambda}_w = \\mathbf{2.55 \\lt 3.2}$ → ĐẠT.<br><br><b>(2) Bài toán ngược tìm <code>[L_cx]</code> (Đề <code>210731</code> / <code>P8</code></b>: <code>I-500×220×6×8</code>, $q=25\\text{ kN/m}, q_{tc}=20\\text{ kN/m}, \\gamma_c f=18.9, E=2.06\\times 10^4$):<br>• Theo điều kiện bền uốn: $M_{\\max} = \\frac{0.25 L_{cx}^2}{2} \\le 1078.9\\times 18.9 = 20\\,391.2\\text{ kN}\\cdot\\text{cm} \\Rightarrow L_{cx} \\le 403.9\\text{ cm} = \\mathbf{4.04\\text{ m}}$.<br>• Theo điều kiện võng: $\\frac{0.20 L_{cx}^4}{8\\times 20600\\times 26972.5} \\le \\frac{L_{cx}}{200} \\Rightarrow L_{cx} \\le \\sqrt[3]{\\frac{8\\times 20600\\times 26972.5}{200\\times 0.20}} = 480.8\\text{ cm} = \\mathbf{4.81\\text{ m}}$.<br>• Kết luận: <b><code>[L_cx] = 4.04 m</code></b> (nhớ kiểm tra lại $\\tau_{\\max}, \\sigma_{td}$ tại ngàm nếu đề yêu cầu).<br><br><b>(3) <code>CEAC Bài 4.2</code> — Dầm <code>I33</code> có lỗ khoét bụng</b> ($L=6\\text{ m}$, 2 lực $P^c=60\\text{ kN}$ tại $L/3$, lỗ bụng $200\\text{ mm}$ tại $L/6, f_y=290\\text{ MPa}$):<br>• Kiểm tra bền qua tiết diện khoét lỗ $I_{nx}$ đạt, nhưng độ võng $\\Delta = \\mathbf{2.23 > 1.5\\text{ cm}}$ (trượt TTGH2) $\\Rightarrow$ hạ tải cho phép: <b><code>[P^c] = 40.4 kN</code></b>.",
        "casio": [
          { "label": "SOLVE [L_cx] điều kiện bền", "keys": "0.25 X² ÷ 2 = 1078.9 × 18.9 → SHIFT CALC = (403.9 cm)" },
          { "label": "Tìm [L_cx] điều kiện võng", "keys": "³√((8 × 20600 × 26972.5) ÷ (200 × 0.20)) = (480.8 cm)" }
        ]
      },
      {
        "kind": "WARN",
        "anchor": "WARN",
        "title": "2. Bốn bẫy tử thần trong bài dầm uốn & công xôn",
        "col": "full",
        "items": [
          "<b>Bẫy 1 — Quên <code>M × 100</code> (kN·m → kN·cm):</b> Đề cho $M$ (kN·m) mà chia $W_x$ ($\\text{cm}^3$) không nhân $100$ làm $\\sigma$ nhỏ đi 100 lần!",
          "<b>Bẫy 2 — Quên <code>q_tc ÷ 100</code> (kN/m → kN/cm):</b> Công thức võng bắt buộc nhập $q_{tc}$ bằng $\\text{kN/cm}$ và $L$ bằng $\\text{cm}$.",
          "<b>Bẫy 3 — Dùng nhầm $S_x$ thay vì $S_f$ khi tính $\\tau_1$:</b> Tại điểm giao cánh–bụng chỉ có phần diện tích 1 cánh trượt nên phải dùng <b>$S_f$</b> (không dùng $S_x$).",
          "<b>Bẫy 4 — Công xôn quên nhân đôi nhịp <code>2L_cx</code>:</b> Độ võng giới hạn đầu công xôn là $[\\Delta] = \\frac{2L_{cx}}{400} = \\frac{L_{cx}}{200}$ (lấy $L_{cx}/400$ bị hụt một nửa!)."
        ]
      }
    ]
  },
  {
    "id": "T08-A",
    "sheetNo": 8,
    "side": "A",
    "pageNo": 15,
    "batch": 2,
    "tabTier": 3,
    "tabLabel": "DẦM",
    "tabColor": "#0F766E",
    "title": "CH.5 ỔĐTT DẦM (φ_b), CẮT CÁNH 1:5 & HÀN CÁNH–BỤNG",
    "subtitle": "TCVN 5575:2012 · Miễn kiểm tra Bảng 13 · Tính α, ψ, φ_1 → φ_b · Hàn cánh–bụng",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "CT",
        "anchor": "CT",
        "title": "1. Công thức ỔĐTT (φ_b), Đường hàn cánh–bụng & Cắt giảm bản cánh 1:5",
        "col": "full",
        "tex": "\\text{Kiểm tra ỔĐTT: } \\frac{M}{\\varphi_b W_{cx}} \\le \\gamma_c f \\quad\\text{(miễn khi có sàn cứng liên kết chặt cánh nén, hoặc } \\frac{l_0}{b_f} \\le \\left[\\frac{l_0}{b_f}\\right]\\text{ Bảng 13)} \\\\ \\alpha = 1.54\\frac{I_t}{I_y}\\left(\\frac{l_0}{h}\\right)^2\\;\\text{với } I_t = \\frac{1}{3}\\left(2b_f t_f^3 + h_w t_w^3\\right);\\qquad \\varphi_1 = \\psi\\frac{I_y}{I_x}\\left(\\frac{h}{l_0}\\right)^2\\frac{E}{f}\\quad(\\psi\\text{ tra Phụ lục E ở T15-A}) \\\\ \\varphi_1 \\le 0.85 \\Rightarrow \\varphi_b = \\varphi_1;\\qquad \\varphi_1 > 0.85 \\Rightarrow \\varphi_b = 0.68 + 0.21\\varphi_1 \\le 1.0 \\\\ \\text{Hàn cánh–bụng: } h_f \\ge \\frac{V_{\\max} S_f}{\\mathbf{2}\\,(\\beta f_w)_{\\min}\\,\\gamma_c\\,I_x};\\qquad \\text{Cắt cánh tại } x_1:\\; M(x_1) \\le W_{x,\\text{nhỏ}}\\gamma_c f,\\; b_{f1} \\ge 0.5b_f\\text{ (vát 1:5)}",
        "note": "Trong công thức hàn cánh–bụng, lấy $h_f \\ge h_{f,\\min}$ (Bảng 43 theo bề dày bản dày hơn) và $h_f \\le 1.2 t_{\\min}$."
      },
      {
        "kind": "KT",
        "anchor": "KT",
        "title": "2. Ký hiệu cốt lõi ỔĐTT & Đường hàn liên kết cánh–bụng",
        "col": "full",
        "items": [
          "<b>$l_0,\\; W_{cx}$:</b> Khoảng cách giữa 2 điểm giằng ngang cánh chịu nén (cm) và mômen kháng uốn về phía cánh nén ($W_{cx} = W_x$ nếu I đối xứng). <b>$I_t$:</b> mômen quán tính xoắn thuần túy ($\\text{cm}^4$).",
          "<b>$(\\beta f_w)_{\\min},\\; x_1$:</b> Giá trị nhỏ hơn giữa $\\beta_f f_{wf}$ và $\\beta_s f_{ws}$; $x_1$ là vị trí cắt giảm bề rộng bản cánh từ gối tựa (hoặc vẽ vát êm <b>1:5</b> qua mối hàn đối đầu cánh)."
        ]
      },
      {
        "kind": "SVG",
        "anchor": "KT",
        "title": "Giằng cánh nén l_0 & Cắt giảm bản cánh dầm vát êm 1:5",
        "col": "full",
        "svgId": "cad-beam-ltb-cut",
        "caption": "Giằng cánh nén l_0 &amp; cắt giảm bản cánh vát 1:5"
      },
      {
        "kind": "VD",
        "anchor": "VD",
        "title": "3. VD CEAC Bài 4.5–4.6 (ỔĐTT có giằng giữa nhịp & Cắt cánh tại L/6)",
        "col": "full",
        "html": "• Giằng giữa nhịp $l_0 = 400\\text{ cm}$, dầm <code>I-500×220×6×8</code> $\\Rightarrow l_0/b_f = 400/22 = \\mathbf{18.18} > [l_0/b_f] = 16.82$ (phải tính $\\varphi_b$).<br>• Tính $I_t = 10.99\\text{ cm}^4$ (hàn: $\\frac{1}{3}\\sum b_i t_i^3$; CEAC lấy $9.01$ tính theo $h_w$) $\\Rightarrow \\alpha = \\mathbf{1.029}$ (tra <b>T15-A</b>) $\\Rightarrow \\psi = \\mathbf{2.647} \\Rightarrow \\varphi_1 = \\mathbf{2.18} > 0.85 \\Rightarrow \\varphi_b = \\min(0.68+0.21\\cdot 2.18,\\; 1.0) = \\mathbf{1.0}$ (ĐẠT).<br>• Cắt cánh tại <code>x_1 = L/6</code> ($1.33\\text{ m}$ từ gối): thu gọn bản cánh từ <code>220×8</code> xuống <b><code>180×8</code></b>, vát chuyển tiếp độ dốc <b><code>1:5</code></b>."
      },
      {
        "kind": "WARN",
        "anchor": "WARN",
        "title": "4. Ba bẫy ỔĐTT & Đường hàn cánh–bụng",
        "col": "full",
        "items": [
          "<b>Bẫy 1 — Quên $h_{f,\\min}$ Bảng 43 &amp; $h_{f,\\max} = 1.2 t_{\\min}$:</b> Ra $h_f$ tính toán nhỏ (vd $2.1\\text{ mm}$) vẫn phải nâng lên $h_{f,\\min}$ cấu tạo theo bản dày hơn.",
          "<b>Bẫy 2 — Quên số <code>2</code> đường hàn cánh–bụng:</b> Mỗi cánh liên kết vào bụng bằng <b>2</b> đường hàn góc hai bên bản bụng!",
          "<b>Nhắc tra bảng:</b> Toàn bộ hệ số $\\psi$ Phụ lục E &amp; điều kiện Bảng 13 nằm trọn tại tờ <b><code>T15-A</code></b>."
        ]
      }
    ]
  },
  {
    "id": "T08-B",
    "sheetNo": 8,
    "side": "B",
    "pageNo": 16,
    "batch": 2,
    "tabTier": 3,
    "tabLabel": "DẦM",
    "tabColor": "#0F766E",
    "title": "CH.5 ỔĐCB CÁNH/BỤNG, SƯỜN NGANG ĐÔI & SƯỜN GỐI ĐẦU DẦM",
    "subtitle": "TCVN 5575:2012 · Phân ngưỡng λ̄_w · Sườn ngang (Bài 4.7) & Sườn gối (Bài 4.8)",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "CT",
        "anchor": "CT",
        "title": "1. ỔĐCB cánh/bụng, Kích thước sườn ngang đôi & Sườn gối đầu dầm",
        "col": "full",
        "tex": "\\text{ỔĐCB cánh nén: } \\frac{b_{of}}{t_f} \\le 0.5\\sqrt{\\frac{E}{f}}\\;\\left(b_{of} = \\frac{b_f - t_w}{2}\\right);\\qquad \\text{Độ mảnh quy ước bụng: } \\bar{\\lambda}_w = \\frac{h_w}{t_w}\\sqrt{\\frac{f}{E}} \\\\ \\bar{\\lambda}_w \\le 3.2:\\;\\text{chỉ cần sườn gối (nếu }\\bar{\\lambda}_w \\le 2.2\\text{ khỏi kiểm tra ỔĐCB bụng)};\\quad 3.2 < \\bar{\\lambda}_w \\le 5.5 \\Rightarrow \\text{sườn ngang đôi bước } a \\le 2h_w \\\\ \\text{Kiểm tra ô bụng (tra }\\sigma_{cr}, \\tau_{cr}\\text{ ở T15-B): } \\sqrt{\\left(\\frac{\\sigma}{\\sigma_{cr}}\\right)^2 + \\left(\\frac{\\tau}{\\tau_{cr}}\\right)^2} \\le 0.9 \\\\ \\text{Sườn ngang đôi: } b_s \\ge \\frac{h_w}{30} + 40\\text{ mm},\\quad t_s \\ge 2 b_s\\sqrt{\\frac{f}{E}};\\qquad \\text{Sườn gối đầu dầm: } A_{sg} = A_s + 2\\cdot 0.65 t_w^2\\sqrt{\\frac{E}{f}}",
        "note": "Khi có tải trọng cục bộ lớn đặt trên cánh trên hay khi tính theo ứng suất tiếp, bước sườn ngang $a \\le 2h_w$ (với $\\bar{\\lambda}_w \\le 3.2$ nếu có bố trí kiểm tra vùng $\\tau$ có thể lấy $a \\le 2.5h_w$). Sườn gối kiểm tra nén đúng tâm với $V_{\\max}$ trên chiều dài $h_w$, ép mặt đầu dưới $\\sigma_{em} = V_{\\max}/A_{tx} \\le \\gamma_c f_c$ và 2 đường hàn sườn–bụng."
      },
      {
        "kind": "SVG",
        "anchor": "KT",
        "title": "Bố trí sườn ngang đôi (bước a) & Sườn gối đầu dầm",
        "col": "full",
        "svgId": "cad-beam-stiffener",
        "caption": "Bố trí sườn ngang đôi (bước a) &amp; sườn gối đầu dầm"
      },
      {
        "kind": "VD",
        "anchor": "VD",
        "title": "2. VD CEAC Bài 4.7–4.8 (I-1000×300×8×16, L = 12 m, q = 60 kN/m) + Casio",
        "col": "full",
        "html": "• $\\bar{\\lambda}_w = \\frac{968}{8}\\sqrt{\\frac{21}{20600}} = \\mathbf{3.86}$ (CEAC dùng $E=21000$ ra $3.83$) $\\in (3.2;\\; 5.5) \\Rightarrow$ bố trí <b>sườn ngang đôi <code>-80×6</code>, bước <code>a = 1500 mm</code></b> ($\\le 2h_w = 1936\\text{ mm}$).<br>• Kiểm tra ô bụng thứ 4 bất lợi nhất: $\\sqrt{(\\sigma/\\sigma_{cr})^2 + (\\tau/\\tau_{cr})^2} = \\mathbf{0.373 \\lt 0.9}$ (ĐẠT).<br>• Đường hàn cánh–bụng <b><code>h_f = 6 mm</code></b>; sườn gối đầu dầm chọn <b><code>-240×12</code></b> (gồm $2\\times 0.65 t_w\\sqrt{E/f}$ bản bụng), 2 đường hàn sườn–bụng <b><code>h_f = 6 mm</code></b>.",
        "casio": [
          { "label": "Bấm tương tác √((σ/σ_cr)² + (τ/τ_cr)²) bằng Pol()", "keys": "SHIFT + (Pol) σ ÷ σ_cr , τ ÷ τ_cr ) = → r = 0.373 < 0.9" }
        ]
      },
      {
        "kind": "WARN",
        "anchor": "WARN",
        "title": "3. Ba bẫy ỔĐCB bụng, Sườn ngang & Sườn gối",
        "col": "full",
        "items": [
          "<b>Bẫy 1 — Quên đoạn bụng <code>0.65 t_w √(E/f)</code> hai bên sườn gối:</b> Bắt buộc kể thêm dải bản bụng hai bên sườn (giới hạn không vượt mép đầu dầm!) khi tính $A_{sg}, I_{sg}$ nén ổn định sườn gối.",
          "<b>Bẫy 2 — Sườn ngang quá mỏng:</b> Quên kiểm tra $t_s \\ge 2 b_s\\sqrt{f/E}$ làm bản thân sườn ngang bị mất ổn định cục bộ trước bản bụng.",
          "<b>Bẫy 3 — Nhầm $h_w$ dầm hàn với dầm cán nóng:</b> Dầm tổ hợp hàn $h_w = h - 2t_f$; dầm chữ I cán nóng phải trừ thêm $2r$ góc lượn ($h_w = h - 2t_f - 2r$)."
        ]
      }
    ]
  },
{
    "id": "T09-A",
    "sheetNo": 9,
    "side": "A",
    "pageNo": 17,
    "batch": 3,
    "tabTier": 4,
    "tabLabel": "DÀN",
    "tabColor": "#B45309",
    "title": "CH.6 DÀN THÉP — QUY TẢI NÚT, RITTER, l_ox/l_oy, [λ] & GHÉP 2L",
    "subtitle": "TCVN 5575:2012 · Bảng 5.6–5.7 · Bản mã & Bước đệm liên kết 2 thép góc",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "CT",
        "anchor": "CT",
        "title": "1. Quy tải nút, Mặt cắt Ritter, Giảm l_oy, [λ] & Ghép 2L qua bản mã",
        "col": "full",
        "tex": "\\text{Quy tải mái: } P_g = \\frac{g\\cdot B\\cdot d}{\\cos\\alpha};\\quad P_p = p\\cdot B\\cdot d;\\quad P = P_g + P_p;\\quad P_{\\text{đầu dàn}} = \\frac{P}{2} \\\\ \\text{Ritter (cánh song song): } O_k = -\\frac{M_k}{H};\\quad U_k = +\\frac{M_k}{H};\\quad D = \\frac{V}{\\sin\\theta} \\\\ \\text{Giảm chiều dài nén ngoài MP (Bài 5.3): } l_{oy} = l_1\\left(0.75 + 0.25\\frac{N_2}{N_1}\\right)\\quad (N_1 \\ge N_2) \\\\ \\text{Độ mảnh giới hạn: } [\\lambda] = 180 - 60\\alpha\\;\\left(\\alpha = \\frac{N}{\\varphi A f \\gamma_c}\\right)\\;\\to\\text{Cánh/xiên đầu dàn nén: }120,\\;\\text{bụng nén: }150,\\;\\text{kéo: }400 \\\\ \\text{Ghép 2L (Steiner): } I_x = 2 I_{x1};\\quad I_y = 2\\left(I_{y1} + A_1 d_y^2\\right),\\quad d_y = z_0 + \\frac{t_{bm}}{2}\\text{ (ngắn) hay }y_0 + \\frac{t_{bm}}{2}\\text{ (dài)}",
        "note": "Bước bản đệm ghép 2L: $\\le 40\\,i_1$ (thanh nén) và $\\le 80\\,i_1$ (thanh kéo), tối thiểu 2 bản đệm ở khoảng giữa thanh."
      },
      {
        "kind": "KT",
        "anchor": "KT",
        "title": "2. Bảng tra l_ox, l_oy, [λ] & Bề dày bản mã t_bm theo N_max",
        "col": "full",
        "dense": true,
        "headers": ["Nhóm thanh dàn", "Trong MP (l_ox)", "Ngoài MP (l_oy)", "[λ] nén / kéo"],
        "rows": [
          ["Thanh cánh &amp; xiên đầu dàn", "$1.0\\cdot l$", "$l_1$ (2 điểm giằng ngang liên tiếp)", "120 / 400 (300 tải động)"],
          ["Thanh bụng khác (đứng, xiên)", "$0.8\\cdot l$", "$l_1$ (2 điểm giằng ngang liên tiếp)", "150 ($180-60\\alpha$) / 400"],
          ["Thanh kéo (lỗ / xẻ rãnh)", "$1.0\\cdot l$ / $0.8\\cdot l$", "$l_1$", "400 · $\\sigma = N/A_n \\le f\\gamma_c$"]
        ],
        "note": "<b>Bề dày bản mã $t_{bm}$ (mm) theo $N_{\\max}$ thanh bụng (kN):</b> $\\le 150\\to\\mathbf{6}$ | $151\\text{–}250\\to\\mathbf{8}$ | $251\\text{–}400\\to\\mathbf{10}$ | $401\\text{–}600\\to\\mathbf{12}$ | $601\\text{–}1000\\to\\mathbf{14}$ | $1001\\text{–}1400\\to\\mathbf{16\\text{ mm}}$."
      },
      {
        "kind": "SVG",
        "anchor": "KT",
        "title": "3. Sơ đồ hệ giằng dàn l_ox, l_oy & 3 kiểu ghép thanh 2L qua bản mã",
        "col": "full",
        "svgId": "cad-truss-2l",
        "caption": "Hệ giằng dàn l_ox, l_oy & 3 kiểu ghép thanh 2L qua bản mã"
      }
    ]
  },
  {
    "id": "T09-B",
    "sheetNo": 9,
    "side": "B",
    "pageNo": 18,
    "batch": 3,
    "tabTier": 4,
    "tabLabel": "DÀN",
    "tabColor": "#B45309",
    "title": "[VD] CHỌN 1/3 TIẾT DIỆN 2L (200141 / P3), CEAC 5.1–5.8 & ĐÍNH CHÍNH",
    "subtitle": "Ưu tiên ghép cạnh ngắn khi l_oy ≈ 2·l_ox · Thanh phân nhỏ · Sửa lỗi Slide Ch.5 .ppt",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "VD",
        "anchor": "VD",
        "title": "1. Ví dụ thực chiến: Quy tải, Ritter, Chọn 1/3 tiết diện 2L & Thanh phân nhỏ",
        "col": "full",
        "html": "<b>(1) CEAC Bài 5.1–5.2 (Quy tải &amp; Ritter):</b> Mái dốc $i=1/10$, bước $B=6\\text{ m}, d=3\\text{ m}$ ($g=0.66, p=0.39\\text{ kN/m}^2$) $\\Rightarrow P_g = \\mathbf{11.91},\\; P_p = \\mathbf{7.02},\\; P = \\mathbf{18.93},\\; P_{\\text{đầu}} = \\mathbf{9.47\\text{ kN}}$. Dàn cánh song song $L=12\\text{ m}, H=2.25\\text{ m}, P=40\\text{ kN}$ $\\Rightarrow O_2 = \\mathbf{-106.7\\text{ kN}},\\; U_2 = \\mathbf{+80\\text{ kN}},\\; D_1 = \\mathbf{+100\\text{ kN}}$.<br><b>(2) Chọn 1/3 phương án 2L (Đề <code>200141</code> / <code>P3</code>):</b> Khi $l_{oy} \\approx 2\\,l_{ox}$ (giằng tại $a, c, e \\Rightarrow l_{oy}=6\\text{ m}, l_{ox}=3\\text{ m}$), <b>ưu tiên ghép cạnh ngắn</b> để $i_y \\approx i_x$ (với <code>2L125×80×10</code>, $t_{bm}=10\\text{ mm}$: $i_y$ tăng vọt từ <code>3.31</code> lên <b><code>6.11 cm</code></b> nhờ $d_y = 4.14 + 0.5 = 4.64\\text{ cm}$), giảm mạnh $\\lambda_{\\max}$ và tăng $[N]$ (ghép cạnh dài cho $i_y=3.31\\text{ cm} \\Rightarrow \\lambda_y=181.27 > 120,\\; [N]=163.25\\text{ kN}$ trượt).<br><b>(3) CEAC Bài 5.7–5.8:</b> Thanh cánh nén có phân nhỏ (<code>2L200×125×11</code> ghép cạnh ngắn) lấy $l_{ox}$ theo đoạn phân nhỏ; thanh bụng mảnh (<code>2L63×4</code>) lưu ý quy định bề dày thép góc dàn $\\ge 5\\text{ mm} \\to$ đổi <b><code>L63×5</code></b>.",
        "casio": [
          {
            "label": "Tính nhanh i_y ghép 2L (Steiner)",
            "keys": "√((I_y1 + A_1 × (z_0 + t_bm ÷ 2)²) ÷ A_1) → CALC"
          }
        ]
      },
      {
        "kind": "WARN",
        "anchor": "WARN",
        "title": "2. Đính chính tài liệu Ch.6 (Slide Ch.5 .ppt, CEAC, HK211DT, Chapt V)",
        "col": "full",
        "items": [
          "<b>Đính chính Slide Ch.5 <code>.ppt</code> Mục 3.5.b (Thanh nén):</b> Slide copy-paste nhầm ghi <i>\"N – lực kéo\"</i> và dùng $A_n$ → thanh nén kiểm tra ổn định tổng thể bắt buộc dùng <b>diện tích nguyên $A$</b>!",
          "<b>Đính chính <code>CEAC Ch.5 tr.33</code>:</b> In nhầm ký hiệu độ mảnh giới hạn <code>[X]</code> → đúng là <b><code>[λ]</code></b>.",
          "<b>Đính chính <code>HK211DT</code> Câu 2:</b> In nhầm đơn vị <code>I_x = I_y = 72.2 cm²</code> → đúng là <b><code>cm⁴</code></b>.",
          "<b>Đính chính <code>Chapt V tr.6 &amp; tr.8</code>:</b> Tr.6 viết <code>543 ≤ 400</code> (vô lý, vượt $[\\lambda]=400$); tr.8 tính sai bán kính quán tính <code>i_x = 2.26 → 3.58 cm</code>."
        ]
      }
    ]
  },
  {
    "id": "T10-A",
    "sheetNo": 10,
    "side": "A",
    "pageNo": 19,
    "batch": 3,
    "tabTier": 5,
    "tabLabel": "L.KẾT",
    "tabColor": "#9F1239",
    "title": "CH.7.2 LIÊN KẾT HÀN (ĐỐI ĐẦU & HÀN GÓC · BẢNG 8, 37, 43)",
    "subtitle": "TCVN 5575:2012 · Hàn đối đầu xiên α · Hàn góc N, V, M · Hàn sống/mép thép góc",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "CT",
        "anchor": "CT",
        "title": "1. Công thức tính Liên kết Hàn đối đầu & Hàn góc (TCVN 5575:2012)",
        "col": "full",
        "tex": "\\text{Hàn đối đầu thẳng: } \\sigma = \\frac{N}{l_w t} \\le f_{wt}\\gamma_c \\quad;\\quad \\text{Hàn xiên góc }\\alpha\\;(\\tan\\alpha \\le 2):\\; \\sigma_w = \\frac{N\\sin\\alpha}{l_w t} = \\frac{N\\sin^2\\alpha}{b t},\\; \\tau_w = \\frac{N\\cos\\alpha}{l_w t} = \\frac{N\\sin\\alpha\\cos\\alpha}{b t},\\; \\sqrt{\\sigma_w^2 + 3\\tau_w^2} \\le 1.15 f_{wt}\\gamma_c \\\\ \\text{Hàn góc: } (\\beta f_w)_{\\min} = \\min(\\beta_f f_{wf};\\; \\beta_s f_{ws});\\quad l_w = L_w - 1\\text{ cm}\\;\\left(4\\text{ cm} \\le l_w \\le 85\\beta_f h_f,\\; h_{f,\\max} = 1.2\\,t_{\\min}\\right) \\\\ \\text{Chịu } N, V, M:\\; \\tau_w = \\sqrt{\\tau_N^2 + \\tau_M^2}\\;\\text{ hoặc }\\;\\sqrt{\\tau_V^2 + \\tau_M^2} \\le (\\beta f_w)_{\\min}\\gamma_c \\quad;\\quad \\text{Thép góc: sống } N_1 = k N,\\; \\text{mép } N_2 = (1-k)N",
        "note": "Chú ý đổi chiều cao đường hàn $h_f$ từ <b>mm $\\to$ cm</b> ($\\div 10$) trước khi tính $A_w = \\sum h_f l_w$ và $W_w = \\sum h_f l_w^2 / 6$."
      },
      {
        "kind": "KT",
        "anchor": "KT",
        "title": "2. Bảng tra Que hàn, h_f,min (Bảng 43) & Hệ số k/(1−k) Thép góc",
        "col": "full",
        "dense": true,
        "headers": ["Thông số tra cứu", "Giá trị chuẩn TCVN 5575:2012", "Ghi chú áp dụng nhanh"],
        "rows": [
          ["Que hàn (Bảng 37)", "<code>N42</code>: $f_{wf}=18.0$ · <code>N46</code>: $20.0$ · <code>N50</code>: $21.5\\text{ kN/cm}^2$", "Hàn tay: $\\beta_f=0.7,\\; \\beta_s=1.0$"],
          ["Biên nóng chảy $f_{ws}$", "$f_{ws}=0.45 f_u$ (<code>CCT34</code>: $15.3$ · <code>CCT38</code>: $17.1\\text{ kN/cm}^2$)", "<code>CCT34+N42</code> $\\Rightarrow (\\beta f_w)_{\\min} = \\mathbf{12.60\\text{ kN/cm}^2}$"],
          ["$h_{f,\\min}$ (Bảng 43, mm)", "$t\\le 5\\to 3$ | $6\\text{–}10\\to 4$ | $11\\text{–}16\\to 5/6$ | $17\\text{–}22\\to 6/7$", "Tự động/bán tự động vs hàn tay ($t=t_{\\max}$)"],
          ["Thép góc $k/(1-k)$", "Đều cạnh: $0.70/0.30$ · Ngắn: $0.75/0.25$ · Dài: $0.60/0.40$", "Thanh ghép <code>2L</code>: mẫu số nhớ nhân <b>2</b>"]
        ]
      },
      {
        "kind": "SVG",
        "anchor": "KT",
        "title": "3. Sơ đồ Hàn đối đầu xiên α, Hàn góc V+M & Hàn sống/mép thép góc",
        "col": "full",
        "svgId": "cad-weld-types",
        "caption": "Hàn đối đầu xiên α, hàn góc chịu V+M & phân lực sống/mép thép góc"
      }
    ]
  },
  {
    "id": "T10-B",
    "sheetNo": 10,
    "side": "B",
    "pageNo": 20,
    "batch": 3,
    "tabTier": 5,
    "tabLabel": "L.KẾT",
    "tabColor": "#9F1239",
    "title": "[VD] HÀN XIÊN, SỐNG/MÉP h_fs ≠ h_fm, MẮT GỐI DÀN & BẪY",
    "subtitle": "CEAC Bài 6.1, 5.9, 6.5 · Bài P4 (V+M) · Casio Pol() · Đính chính Slide Ch.6 & CEAC",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "VD",
        "anchor": "VD",
        "title": "1. Bốn ví dụ thực chiến Liên kết Hàn + Casio fx-580VN X",
        "col": "full",
        "html": "<b>(1) CEAC Bài 6.1 (Hàn đối đầu xiên):</b> Bản <code>10×200 mm</code> hàn thẳng trượt <code>21%</code> $\\to$ đổi <b>hàn xiên $\\tan\\alpha = 2$</b>: $\\sigma_w = \\mathbf{15.38\\text{ kN/cm}^2},\\; \\tau_w = \\mathbf{7.69\\text{ kN/cm}^2} \\Rightarrow \\sigma_{w,td} = \\sqrt{15.38^2 + 3(7.69)^2} = 20.35\\text{ kN/cm}^2$ <b>ĐẠT</b>.<br><b>(2) CEAC Bài 5.9 (Sống/mép $h_{fs} \\neq h_{fm}$):</b> Thanh <code>2L120×10</code> ($N=900\\text{ kN}$) hàn bản mã <code>10 mm</code> $\\to$ sống <b>$h_{fs}=10\\text{ mm}$ dài $28\\text{ cm}$</b>, mép <b>$h_{fm}=8\\text{ mm}$ dài $16\\text{ cm}$</b>.<br><b>(3) CEAC Bài 6.5 (Mắt gối dàn):</b> $N_1=900\\text{ kN},\\; N_2=-600\\text{ kN}$ nghiêng $45^\\circ$, $a=10\\text{ cm}$ $\\to$ chọn <b>$h_f = 11\\text{ mm}$</b>, $\\tau_w = \\mathbf{15.11} \\lt 16.2\\text{ kN/cm}^2$ (ĐẠT).<br><b>(4) Bài <code>P4</code> (Hàn góc V + M):</b> 2 hàn đứng $l_w=30\\text{ cm}, h_f=8\\text{ mm}=0.8\\text{ cm}$ (N42, CCT34, $\\gamma_c=0.9$), $V=180\\text{ kN}, M=24\\text{ kN}\\cdot\\text{m}$ (nhớ <b>$M\\times 100 = 2400\\text{ kN}\\cdot\\text{cm}$</b>!): $A_w=48\\text{ cm}^2, W_w=240\\text{ cm}^3 \\Rightarrow \\tau_V=3.75,\\; \\tau_M=10.00 \\Rightarrow \\tau_{td}=\\mathbf{10.68} \\le 11.34\\text{ kN/cm}^2$ (ĐẠT).",
        "casio": [
          {
            "label": "Bấm hợp lực vuông góc",
            "keys": "SHIFT + (Pol) → Pol(τ_V, τ_M) = √(τ_V² + τ_M²)"
          },
          {
            "label": "Kiểm tra nhanh bài P4",
            "keys": "Pol(3.75, 10) = 10.680 kN/cm² (≤ 11.34)"
          }
        ]
      },
      {
        "kind": "WARN",
        "anchor": "WARN",
        "title": "2. Bốn bẫy nặng & Đính chính tài liệu Ch.7.2",
        "col": "full",
        "items": [
          "<b>Bẫy 1 — Quên $+1\\text{ cm}$ từ $l_w \\to L_w$:</b> Chiều dài thực tế thi công $L_w = l_w + 1\\text{ cm}$ (làm tròn lên cm chẵn).",
          "<b>Bẫy 2 — Quên chia 2 cho thép góc đôi <code>2L</code> &amp; Quên so sánh $(\\beta f_w)_{\\min}$:</b> Thép góc đôi có 2 sống + 2 mép nên mẫu số nhân $2$; <code>CCT34 + N42</code> luôn lấy $\\min(12.60; 15.30) = \\mathbf{12.60\\text{ kN/cm}^2}$.",
          "<b>Đính chính Slide Ch.6 tr.27:</b> Thiếu $\\beta_f$ trong $85\\,\\beta_f\\,h_f$ và in nhầm <code>1.5 t_min</code> → đúng là hàn đứt quãng tối đa <b>$15\\,t_{\\min}$ (nén) / $30\\,t_{\\min}$ (kéo)</b>.",
          "<b>Đính chính <code>CEAC Ch.6 tr.39</code> &amp; <code>VDChuong7_02</code> VD01:</b> Tr.39 in nhầm $\\beta_{w3}^3 \\to$ đúng là <b>$l_{w3}^3$</b>; <code>VD01</code> chú ý nhân đủ $2$ cho <code>2L</code> và đổi $h_f$ sang cm."
        ]
      }
    ]
  },
  {
    "id": "T11-A",
    "sheetNo": 11,
    "side": "A",
    "pageNo": 21,
    "batch": 3,
    "tabTier": 5,
    "tabLabel": "L.KẾT",
    "tabColor": "#9F1239",
    "title": "CH.7.3 LIÊN KẾT BU LÔNG (CẤP BỀN 4.6–10.9 · BẢNG B.4, 10, 11)",
    "subtitle": "Cắt (A thân) · Ép mặt (d·Σt_min) · Kéo (A_bn ren) · Nhóm V+M trong MP & Mặt bích ngoài MP",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "CT",
        "anchor": "CT",
        "title": "1. Khả năng chịu lực 1 Bu lông & Nhóm Bu lông chịu V+M / Mặt bích",
        "col": "full",
        "tex": "[N]_{vb} = f_{vb}\\cdot A\\cdot n_v\\cdot \\gamma_b\\text{ (}A\\text{ thân!)};\\quad [N]_{cb} = f_{cb}\\cdot d\\cdot(\\sum t_{\\min})\\cdot \\gamma_b;\\quad [N]_{tb} = f_{tb}\\cdot A_{bn}\\cdot \\gamma_b\\text{ (}A_{bn}\\text{ ren!)} \\\\ \\text{BLCĐC ma sát: } [N]_f = \\frac{\\mu}{\\gamma_h} f_{tb} A_{bn} n_f \\gamma_b \\quad;\\quad \\text{Cắt–kéo: } \\sqrt{\\left(\\frac{V_1}{[N]_{vb}}\\right)^2 + \\left(\\frac{N_{\\max}}{[N]_{tb}}\\right)^2} \\le 1 \\\\ \\text{Nhóm }V+M\\text{ trong MP: } N_V = \\frac{V}{n},\\; N_M = \\frac{M r_{\\max}}{\\sum r_i^2},\\; N_{\\max} = \\sqrt{(N_V+N_{My})^2 + N_{Mx}^2} \\le \\min([N]_{vb};[N]_{cb}) \\\\ \\text{Mặt bích ngoài MP }(N+V+M):\\; N_{\\max} = \\frac{N}{n} + \\frac{M y_{\\max}}{\\sum m_i y_i^2} \\le [N]_{tb}",
        "note": "Trong MP: $r_i^2 = x_i^2 + y_i^2$, $N_{Mx}=M y_{\\max}/\\sum r_i^2$, $N_{My}=M x_{\\max}/\\sum r_i^2$. Ngoài MP: $m_i$ là số bu lông trên hàng thứ $i$ cách tâm quay đoạn $y_i$."
      },
      {
        "kind": "KT",
        "anchor": "KT",
        "title": "2. Bảng tra Bu lông M16–M30 (Bảng B.4) & Cấp bền 4.6–10.9 (Bảng 10–11)",
        "col": "full",
        "dense": true,
        "headers": ["Size", "$d_0$ (mm)", "$A$ thân (cm²)", "$A_{bn}$ ren (cm²)", "Cấp bền", "$f_{vb}$ (kN/cm²)", "$f_{tb}$ (kN/cm²)"],
        "rows": [
          ["<code>M16</code>", "18 (19)", "2.01", "1.57", "<code>4.6</code>", "15.0", "17.0"],
          ["<code>M20</code>", "22 (23)", "3.14", "2.45", "<code>5.6</code>", "19.0", "21.0"],
          ["<code>M22</code>", "24 (25)", "3.80", "3.03", "<code>8.8</code>", "32.0", "40.0"],
          ["<code>M24</code>", "26 (27)", "4.52", "3.52", "<code>10.9</code>", "40.0", "50.0"],
          ["<code>M27</code>", "30", "5.73", "4.59", {"colspan": 3, "text": "$f_{cb}$ (CCT34): thô <b>39.5</b> · tinh <b>43.5 kN/cm²</b>"}],
          ["<code>M30</code>", "33", "7.07", "5.61", {"colspan": 3, "text": "$f_{cb}$ (CCT38): thô <b>44.0</b> · tinh <b>48.5 kN/cm²</b>"}]
        ]
      },
      {
        "kind": "SVG",
        "anchor": "KT",
        "title": "3. Vector hợp lực bu lông V+M trong MP & Mặt bích ngoài MP",
        "col": "full",
        "svgId": "cad-bolt-vm",
        "caption": "Vector hợp lực bu lông V+M trong MP & mặt bích ngoài MP"
      }
    ]
  },
  {
    "id": "T11-B",
    "sheetNo": 11,
    "side": "B",
    "pageNo": 22,
    "batch": 3,
    "tabTier": 5,
    "tabLabel": "L.KẾT",
    "tabColor": "#9F1239",
    "title": "[VD] CẮT LỆCH TÂM (P5), TÌM d NGƯỢC (210808) & MẶT BÍCH",
    "subtitle": "CEAC Bài 6.6, 6.8–6.9 · Casio Pol() · Đính chính Chapt VI tr.33 & VDChuong7_02",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "VD",
        "anchor": "VD",
        "title": "1. Ba ví dụ thực chiến Liên kết Bu lông + Casio fx-580VN X",
        "col": "full",
        "html": "<b>(1) Bài <code>P5</code> (8 M20 cấp 8.8, $x=\\pm 5,\\; y=\\pm 4, \\pm 12\\text{ cm}$, $V=200\\text{ kN},\\; M=36\\text{ kN}\\cdot\\text{m}$):</b> $\\sum r_i^2 = 8(25) + 4(16+144) = \\mathbf{840\\text{ cm}^2}$. Tại BL góc $(+5,+12)$: $N_V=25.00,\\; N_{Mx}=3600\\times 12/840=51.43,\\; N_{My}=3600\\times 5/840=21.43\\text{ kN} \\Rightarrow N_{\\max} = \\sqrt{51.43^2 + (25+21.43)^2} = \\mathbf{69.29\\text{ kN}} \\lt [N]_{\\min}=\\min(90.43;\\; 85.32)=\\mathbf{85.32\\text{ kN}}$ (<b>ĐẠT</b>, ép mặt khống chế).<br><b>(2) Bài toán ngược tìm $d$ (Đề <code>210808</code>):</b> Từ $N_{\\max} \\le f_{vb}\\frac{\\pi d^2}{4} n_v \\gamma_b \\Rightarrow d \\ge \\sqrt{\\frac{4 N_{\\max}}{\\pi f_{vb} n_v \\gamma_b}}$, chọn $d$ chuẩn (<code>M16/M20/M22/M24</code>) rồi kiểm tra ngược lại ép mặt $[N]_{cb}$.<br><b>(3) CEAC Bài 6.8–6.9 (Mặt bích 10 BL cấp 8.8):</b> <b>Bài 6.8</b> ($n_v=1,\\; \\gamma_b=0.9$): chọn <b>10 M20</b> ($[N]_{tb}=\\mathbf{88.2} \\gt 79.29\\text{ kN}$ ĐẠT). <b>Bài 6.9</b>: 8 đường hàn bao $h_f=7\\text{ mm}$ ($\\tau_w=11.32 \\lt 16.2$) + <b>10 M22</b> ($[N]_{tb}=\\mathbf{109.1} \\gt 96.0\\text{ kN}$ ĐẠT).",
        "casio": [
          {
            "label": "Tính nhanh N_max bằng Pol()",
            "keys": "Pol(N_V + M×x÷Σr², M×y÷Σr²) = N_max"
          },
          {
            "label": "Bấm nhanh Bài P5",
            "keys": "Pol(25 + 3600×5÷840, 3600×12÷840) = 69.286 kN"
          }
        ]
      },
      {
        "kind": "WARN",
        "anchor": "WARN",
        "title": "2. Bẫy cắt/kéo & Đính chính tài liệu Ch.7.3",
        "col": "full",
        "items": [
          "<b>Bẫy phân biệt $A$ vs $A_{bn}$:</b> Chịu cắt dùng <b>$A$ (thân)</b> ($3.14\\text{ cm}^2$ với M20); chịu kéo dùng <b>$A_{bn}$ (ren)</b> ($2.45\\text{ cm}^2$ với M20).",
          "<b>Đính chính <code>Chapt VI tr.33</code> &amp; <code>VDChuong7_02</code> VD03:</b> Quên nhân số bu lông mỗi hàng $m_i$ trong $\\sum m_i y_i^2$ (phải nhân đủ $m_i$ từng hàng và chia lực hàng cho đúng số BL của hàng đó).",
          "<b>Đính chính <code>CEAC Ch.6 tr.30–31</code>:</b> In nhầm <code>[M]_vb</code> → đúng là lực cắt cho phép <b><code>[N]_vb</code></b>.",
          "<b>Lưu ý <code>CEAC Bài 6.6</code>:</b> Khi bố trí 6 M20/bên, phải tăng bề rộng bản nối từ <code>200 → 280 mm</code> để đủ khoảng cách cấu tạo bu lông."
        ]
      }
    ]
  },
  {
    "id": "T12-A",
    "sheetNo": 12,
    "side": "A",
    "pageNo": 23,
    "batch": 3,
    "tabTier": 5,
    "tabLabel": "L.KẾT",
    "tabColor": "#9F1239",
    "title": "CH.7.4.1 NỐI PHÂN ĐOẠN DẦM CHỮ I (PL1 CÁNH + 2×PL2 BỤNG)",
    "subtitle": "Phân phối M_f, M_w theo I_f/I_x · Lệch tâm V·e ở bụng · Nối hàn, bu lông & hỗn hợp",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "CT",
        "anchor": "CT",
        "title": "1. Công thức phân phối mômen & Thiết kế mối nối PL1 + 2×PL2",
        "col": "full",
        "tex": "I_x = I_f + I_w \\quad\\Rightarrow\\quad M_f = M\\frac{I_f}{I_x},\\quad M_w = M\\frac{I_w}{I_x} \\\\ \\text{Bản ghép cánh }\\mathbf{PL1}:\\; N_f = \\frac{M_f}{h_w + t_f}\\;\\left(\\text{hoặc }\\frac{M_f}{h - t_f}\\right);\\quad A_{PL1} \\ge A_f\\;\\left(A_{PL1,n} \\ge \\frac{N_f}{\\gamma_c f}\\right) \\\\ \\text{BL cánh }(n_v=1):\\; n_{fl} \\ge \\frac{N_f}{[N]_{\\min,f}} \\quad;\\quad \\text{2 Bản ốp bụng }\\mathbf{PL2}:\\; M_{w,\\text{tot}} = M_w + V\\cdot e,\\quad n_v = 2",
        "note": "Nếu nối hàn cánh + BL bụng chịu thêm lực dọc $N$ (đề <code>210105</code>): cộng thêm phần $N_f' = N\\frac{A_f}{A}$ vào cánh và $N_w' = N\\frac{A_w}{A}$ vào nhóm bu lông bụng."
      },
      {
        "kind": "KT",
        "anchor": "KT",
        "title": "2. Bảng 4 bước thiết kế mối nối PL1 + 2×PL2 (kiểm tra 1 phía → đối xứng)",
        "col": "full",
        "dense": true,
        "headers": ["Bước", "Hạng mục", "Kiểm tra bản thép nối", "Liên kết 1 phía → Đối xứng"],
        "rows": [
          ["<b>B1</b>", "Phân phối $M_f, M_w$", "Tính $I_f, I_w, I_x$ nguyên", "Tính $N_f = M_f / (h_w + t_f)$"],
          ["<b>B2</b>", "Cánh <code>PL1</code>", "Kiểm tra $A_{PL1,n} \\ge N_f/(\\gamma_c f)$", "BL ($n_v=1$) hoặc hàn 1 phía → đối xứng"],
          ["<b>B3</b>", "Bụng <code>2×PL2</code>", "Kiểm tra bền uốn+cắt $PL2$", "Lưới BL 1 phía chịu $V$ &amp; $M_w + V\\cdot e$"],
          ["<b>B4</b>", "Ép mặt bụng", "$\\sum t_{\\min} = \\min(t_w;\\; 2 t_{PL2})$", "Bố trí $n_v=2$ đối xứng sang phía kia"]
        ]
      },
      {
        "kind": "SVG",
        "anchor": "KT",
        "title": "3. Chi tiết nối phân đoạn dầm I: bản ghép cánh PL1 & 2 bản ốp bụng PL2",
        "col": "full",
        "svgId": "cad-beam-splice",
        "caption": "Chi tiết nối phân đoạn dầm I: bản ghép cánh PL1 & 2 bản ốp bụng PL2"
      }
    ]
  },
  {
    "id": "T12-B",
    "sheetNo": 12,
    "side": "B",
    "pageNo": 24,
    "batch": 3,
    "tabTier": 5,
    "tabLabel": "L.KẾT",
    "tabColor": "#9F1239",
    "title": "[VD] NỐI HÀN, NỐI BL (251230/P9) & NỐI HỖN HỢP (210105)",
    "subtitle": "CEAC Bài 6.3, 6.4, 6.7 · Casio STO A · Đính chính Slide Ch.4 tr.79–81",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "VD",
        "anchor": "VD",
        "title": "1. Bốn ví dụ nối phân đoạn dầm I + Casio fx-580VN X",
        "col": "full",
        "html": "<b>(1) CEAC Bài 6.4 (Nối hàn):</b> Dầm <code>I-500×220×6×8</code> dùng 2 bản ốp bụng <code>5 mm</code> (hàn $h_f=5\\text{ mm}$) + bản nối cánh <code>12 mm</code> (hàn $h_f=8\\text{ mm}$, dài <b>$17\\text{ cm}$/bên</b>).<br><b>(2) CEAC Bài 6.3 (Hàn đối đầu toàn tiết diện):</b> Nối trực tiếp <code>I-500×220×6×8</code> tại $x=2\\text{ m} \\Rightarrow \\sigma_{w,td} = \\mathbf{13.41} \\lt 18.47\\text{ kN/cm}^2$ (ĐẠT).<br><b>(3) CEAC Bài 6.7 &amp; Đề <code>251230 / P9</code> (Nối BL 8.8):</b> <code>I-570×250×8×12</code>, $M=320\\text{ kN}\\cdot\\text{m},\\; V=160\\text{ kN}$: $M_f/M = \\mathbf{81.15\\%},\\; N_f = \\mathbf{465.4\\text{ kN}} \\Rightarrow$ <b>6 M20/bên cánh</b> ($n_v=1,\\; [N]_{cb}=\\mathbf{85.32\\text{ kN}}$ khống chế); bụng $n_v=2$ ($[N]_{cb}=\\mathbf{56.88\\text{ kN}}$ khống chế với $t_w=8\\text{ mm}$).<br><b>(4) Đề <code>210105</code> (Nối hỗn hợp 5đ):</b> Bản cánh <code>PL1</code> hàn góc + bản bụng <code>PL2</code> bu lông chịu đồng thời $N, M, V$ (chia $N$ theo $A_f/A, A_w/A$ và cộng $V\\cdot e$).",
        "casio": [
          {
            "label": "Lưu tỷ lệ I_f/I_x",
            "keys": "I_f ÷ I_x STO A → M × A = M_f · M × (1 − A) = M_w"
          },
          {
            "label": "Tính nhanh BL cánh (P9)",
            "keys": "32000 × 0.8115 ÷ 55.8 = 465.4 kN → ÷ 85.32 = 5.45 (chọn 6)"
          }
        ]
      },
      {
        "kind": "WARN",
        "anchor": "WARN",
        "title": "2. Đính chính Slide Ch.4 tr.79–81 & Ba bẫy nối dầm I",
        "col": "full",
        "items": [
          "<b>Đính chính Slide Ch.4 tr.79–81:</b> Viết nhầm thứ nguyên <code>d ≥ R_max / [N]_min,b</code> → đúng là <b>số lượng bu lông $n$</b> (lực chia lực không thể ra đường kính $d$!).",
          "<b>Bẫy 1 — Quên cộng $V\\cdot e$ cho nhóm BL bản bụng:</b> Lực cắt $V$ lệch khỏi tâm nhóm BL bản bụng 1 bên một đoạn $e$, phải tính $M_{w,\\text{tot}} = M_w + V\\cdot e$.",
          "<b>Bẫy 2 — Quên $n_v = 2$ &amp; ép mặt $t_w$ ở <code>2×PL2</code> bụng:</b> 2 bản ốp cho $n_v=2$ mặt cắt trượt, nhưng ép mặt dùng $\\min(t_w;\\; 2 t_{PL2})$ — thường $t_w$ nhỏ hơn $2 t_{PL2}$ nên khống chế!",
          "<b>Bẫy 3 — Bố trí đối xứng:</b> Số BL / chiều dài hàn tính được là cho <b>1 bên đường nối</b>, nhớ nhân đôi bố trí đối xứng sang bên còn lại."
        ]
      }
    ]
  },
{
    "id": "T13-A",
    "sheetNo": 13,
    "side": "A",
    "pageNo": 25,
    "batch": 4,
    "tabTier": 5,
    "tabLabel": "L.KẾT",
    "tabColor": "#9F1239",
    "title": "CH.7.4.2 CHÂN CỘT THÉP KHỚP: BẢN ĐẾ, DẦM ĐẾ, SƯỜN ĐẾ & BL NEO",
    "subtitle": "Ép mặt cục bộ bê tông $R_{b,\\text{loc}}$ · Bảng α_b ô bản đế (4/3/2 cạnh & công xôn) · CAD",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "CT",
        "anchor": "CT",
        "title": "1. Hệ công thức tính Bản đế, Dầm đế & Sườn đế chân cột khớp (TCVN 5575:2012)",
        "col": "full",
        "tex": "A_{bđ} = B_{bđ} L_{bđ} \\ge \\frac{N}{R_{b,\\text{loc}}} \\quad;\\quad \\sigma_{bđ} = \\frac{N}{B_{bđ} L_{bđ}} \\le R_{b,\\text{loc}} = \\alpha\\psi\\varphi_b R_b \\\\ M_i = \\alpha_b \\sigma_{bđ} d^2 \\;\\text{(công xôn: } M = \\frac{\\sigma_{bđ} c^2}{2},\\; c\\le 10\\text{ cm)} \\quad\\Rightarrow\\quad t_{bđ} \\ge \\sqrt{\\frac{6 M_{\\max}}{f \\gamma_c}} \\\\ \\text{Dầm đế: } q_d = \\sigma_{bđ} B_{bđ}\\;(\\text{hoặc } \\sigma_{bđ} a_d)\\;\\text{truyền }N\\text{ qua đường hàn đứng } (l_w = h_{dđ} - 1\\text{ cm}) \\\\ \\text{Sườn đế (công xôn): } q_s = \\sigma_{bđ} a_s \\;\\Rightarrow\\; M_s = \\frac{1}{2} q_s l_s^2,\\quad V_s = q_s l_s",
        "note": "Trong đó $R_b$ là cường độ nén tính toán bê tông móng (mác <b>B25</b>: $R_b = 1.45\\text{ kN/cm}^2$, $R_{bt}=0.105\\text{ kN/cm}^2$); $\\alpha = 13.5 R_{bt}/R_b \\approx 1.0$ (với $\\ge$ B25); $\\psi = 1.0$ (nén đều); $\\varphi_b = \\sqrt[3]{A_m/A_{bđ}} \\le 1.5$ (thường chọn $\\varphi_b \\approx 1.2\\text{–}1.5$)."
      },
      {
        "kind": "KT",
        "anchor": "KT",
        "title": "2. Bảng hệ số α_b tính mômen ô bản đế & Quy cách bu lông neo chân cột khớp",
        "col": "full",
        "dense": true,
        "headers": ["Loại ô bản đế", "Ký hiệu cạnh", "Tỉ lệ $b/a$ &amp; Giá trị hệ số $\\alpha_b$ (nội suy tuyến tính)", "Công thức $M_i$"],
        "rows": [
          ["Ô kê <b>4 cạnh</b> (ngàm 4 phía)", "$a_1$ (ngắn), $b_1$ (dài)", "`1.0→0.048` · `1.2→0.063` · `1.4→0.075` · `1.5→0.081` · `1.8→0.094` · `2.0→0.101` · `≥3→0.125`", "$\\alpha_b \\sigma_{bđ} a_1^2$"],
          ["Ô kê <b>3 cạnh</b> (1 cạnh tự do)", "$a_2$ (tự do), $b_2$ (vuông góc)", "`0.5→0.060` · `0.6→0.074` · `0.7→0.088` · `0.8→0.097` · `0.9→0.107` · `1.0→0.112` · `1.2→0.120` · `1.4→0.126` · `≥2→0.133`", "$\\alpha_b \\sigma_{bđ} a_2^2$"],
          ["Ô kê <b>2 cạnh</b> vuông góc", "$a_2$ (đường chéo/tự do), $b_2$", "Tra chung bảng 3 cạnh theo $b_2/a_2$ (`0.5→0.060` $\\dots$ `1.0→0.112` $\\dots$ `≥2→0.133`)", "$\\alpha_b \\sigma_{bđ} a_2^2$"],
          ["Ô <b>công xôn</b> (1 cạnh ngàm)", "$c$ (vươn ngoài cánh/dầm đế)", "Hằng số $\\alpha_b = \\mathbf{0.500}$ (giới hạn cấu tạo $c \\le 100\\text{ mm}$)", "$0.5\\,\\sigma_{bđ}\\,c^2$"],
          ["<b>Bu lông neo chân cột khớp</b>", "Đặt tại trục trung hòa", "Thường dùng <b>2 BL neo `M20–M24`</b> (lỗ bản đế $d_0=d+10\\text{–}15\\text{ mm}$, vòng đệm $t=10\\text{–}12\\text{ mm}$, sâu $25d$)", "Không chịu $M$ (cấu tạo)"]
        ]
      },
      {
        "kind": "SVG",
        "anchor": "KT",
        "title": "Cấu tạo chân cột thép khớp (Mặt đứng & Mặt bằng chia ô bản đế)",
        "col": "full",
        "svgId": "cad-col-base",
        "caption": "Cấu tạo chân cột thép khớp: bản đế, dầm đế, sườn đế & BL neo"
      }
    ]
  },
  {
    "id": "T13-B",
    "sheetNo": 13,
    "side": "B",
    "pageNo": 26,
    "batch": 4,
    "tabTier": 5,
    "tabLabel": "L.KẾT",
    "tabColor": "#9F1239",
    "title": "VD CHÂN CỘT (CEAC 3.9), BẢNG 39 BU LÔNG & MẮT DÀN 7.4.3",
    "subtitle": "I-500×340×8×14, N=1700 kN · Khoảng cách min/max Bảng 39 · 4 quy tắc mắt dàn",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "VD",
        "anchor": "VD",
        "title": "1. VD CEAC Bài 3.9 — Thiết kế chân cột thép khớp + Casio fx-580VN X",
        "col": "full",
        "html": "Cột <code>I-500×340×8×14</code> (CCT34, $f=21\\text{ kN/cm}^2, \\gamma_c=0.95$), lực nén $N = 1700\\text{ kN}$, móng bê tông <b>B25</b> ($R_b = 1.45\\text{ kN/cm}^2, R_{bt} = 0.105\\text{ kN/cm}^2$, giả thiết $\\varphi_b = 1.2 \\Rightarrow R_{b,\\text{loc}} \\approx 1.70\\text{ kN/cm}^2$).<br>• Chọn sơ bộ <b>bản đế `500×700×25 mm`</b> ($B_{bđ}=50\\text{ cm}, L_{bđ}=70\\text{ cm} \\Rightarrow A_{bđ}=3500\\text{ cm}^2$): $\\sigma_b = \\frac{1700}{50\\times 70} = \\mathbf{0.486\\text{ kN/cm}^2} \\le R_{b,\\text{loc}}$.<br>• Kiểm tra ô công xôn bất lợi nhất ($c = 9\\text{ cm}$): $M_{\\max} = 0.5\\times 0.4857\\times 9^2 = \\mathbf{19.67\\text{ kN}\\cdot\\text{cm}}$ (ô 4 cạnh giữa bụng có sườn đế: $b_1/a_1 = 23.6/16.6 = 1.42 \\Rightarrow \\alpha_b = 0.076, M_4 = 10.17\\text{ kN}\\cdot\\text{cm} \\lt M_{\\max}$).<br>• Chiều dày bản đế: $t_{bđ} \\ge \\sqrt{\\frac{6\\times 19.67}{21\\times 0.95}} = 2.43\\text{ cm} \\Rightarrow$ chọn <b>`25 mm`</b>. Chọn <b>dầm đế `360×10 mm`</b>, <b>sườn đế `250×10 mm`</b>, <b>2 BL neo `M24`</b>.",
        "casio": [
          { "label": "Áp lực & bề dày t_bđ", "keys": "1700 ÷ (50 × 70) = 0.4857 → 0.5 × Ans × 9² = 19.67 → √(6 × Ans ÷ (21 × 0.95)) = 2.43 cm" }
        ]
      },
      {
        "kind": "KT",
        "anchor": "KT",
        "title": "2. Bảng 44 TCVN 5575:2012 (Khoảng cách bu lông) & 4 Quy tắc mắt dàn 7.4.3",
        "col": "full",
        "dense": true,
        "headers": ["Vị trí / Phương bố trí (Bảng 44)", "Khoảng cách TỐI THIỂU (min)", "Khoảng cách TỐI ĐA (max — lấy giá trị nhỏ hơn)"],
        "rows": [
          ["Giữa 2 bu lông dọc phương lực", "`2.0d` (thép thường) / `2.5d` (thép CĐC)", "Hàng biên (không viền): `8d / 12t` · Hàng giữa chịu kéo: `16d / 24t`"],
          ["Giữa 2 bu lông ngang / bất kỳ", "`2.5d` (đặc biệt liên kết so le / CĐC)", "Hàng giữa (hoặc có viền) chịu nén: `12d / 18t` (chịu kéo `16d / 24t`)"],
          ["Từ tâm bu lông ra mép (dọc lực)", "`1.5d` (mép thép cán) / `2.0d` (mép cắt kéo)", "Mọi biên tự do (dọc hoặc ngang lực): `4d / 8t`"],
          ["Từ tâm bu lông ra mép (ngang lực)", "`1.5d` (mép cắt kéo) / `1.2d` (mép cán)", "`4d / 8t` (với $t$ là chiều dày bản thép mỏng nhất ở ngoài)"]
        ],
        "note": "<b>4 Quy tắc mắt dàn (Mục 7.4.3 / 10.3.6):</b> (1) Trục thanh <b>đồng quy</b> tại trọng tâm mắt; (2) Khe hở đầu mút thanh bụng đến thanh cánh <b>$\\ge 15\\text{ mm}$</b>; (3) Đường hàn tính <b>từ đầu mút</b> ($l_w = L_w - 1\\text{ cm}$); (4) Chọn đồng nhất chiều dày bản mã $t_{bm}$ theo $N_{\\max}$ thanh bụng (bảng `T09-A`)."
      },
      {
        "kind": "WARN",
        "anchor": "WARN",
        "title": "3. Bẫy phòng thi chân cột & liên kết bu lông",
        "col": "full",
        "items": [
          "<b>Bẫy 1 — Quên trừ `1 cm` mỗi đường hàn đứng:</b> Chiều dài tính toán đường hàn dầm đế/sườn đế phải lấy $l_w = h_{dđ} - 1\\text{ cm}$.",
          "<b>Bẫy 2 — Quên đổi $M$ sang $\\text{kN}\\cdot\\text{cm}$ khi tính $t_{bđ}$:</b> $\\sigma_b$ ($\text{kN/cm}^2$) $\\times d^2$ ($\text{cm}^2$) cho ngay $M_i$ đơn vị $\\text{kN}\\cdot\\text{cm}$ (cùng hệ với $f$ theo $\\text{kN/cm}^2$).",
          "<b>Bẫy 3 — Bỏ sót ô bản đế bất lợi:</b> Luôn kiểm tra đủ cả ô <b>công xôn</b>, ô <b>3 cạnh</b> (hở mép) và ô <b>4 cạnh</b> lớn nhất để lấy $M_{\\max}$."
        ]
      }
    ]
  },
  {
    "id": "T14-A",
    "sheetNo": 14,
    "side": "A",
    "pageNo": 27,
    "batch": 4,
    "tabTier": 6,
    "tabLabel": "TRA",
    "tabColor": "#C2410C",
    "title": "BẢNG TRA THÉP HÌNH CHỮ I (I16 → I60) & CHỮ U / [ ([14 → [40)",
    "subtitle": "Chuẩn GOST 8239 / 8240 (TCVN 1655 / 1654) · Đầy đủ trục x, y & khoảng cách z_0",
    "layout": "1col",
    "wide": true,
    "blocks": [
      {
        "kind": "TABLE",
        "anchor": "CT",
        "title": "1. Bảng tra Thép chữ I cán nóng (I16 → I60 · GOST 8239 / TCVN 1655)",
        "col": "full",
        "dense": true,
        "headers": ["Ký hiệu", "$h\\times b$ (mm)", "$t_w / t_f$ (mm)", "$A$ (cm²)", "$I_x$ (cm⁴)", "$W_x$ (cm³)", "$i_x$ (cm)", "$I_y$ (cm⁴)", "$i_y$ (cm)"],
        "rows": [
          ["<b>I16</b>", "160 × 81", "5.0 / 7.8", "20.2", "873", "109", "6.57", "58.6", "1.70"],
          ["<b>I18</b>", "180 × 90", "5.1 / 8.1", "23.4", "1290", "143", "7.42", "82.6", "1.88"],
          ["<b>I20</b>", "200 × 100", "5.2 / 8.4", "26.8", "1840", "184", "8.28", "115", "2.07"],
          ["<b>I22</b>", "220 × 110", "5.4 / 8.7", "30.6", "2550", "232", "9.13", "157", "2.27"],
          ["<b>I24</b>", "240 × 115", "5.6 / 9.5", "34.8", "3460", "289", "9.97", "198", "2.37"],
          ["<b>I27</b>", "270 × 125", "6.0 / 9.8", "40.2", "5010", "371", "11.2", "260", "2.54"],
          ["<b>I30</b>", "300 × 135", "6.5 / 10.2", "46.5", "7080", "472", "12.3", "337", "2.69"],
          ["<b>I33</b>", "330 × 140", "7.0 / 11.2", "53.8", "9840", "597", "13.5", "419", "2.79"],
          ["<b>I36</b>", "360 × 145", "7.5 / 12.3", "61.9", "13380", "743", "14.7", "516", "2.89"],
          ["<b>I40</b>", "400 × 155", "8.3 / 13.0", "72.6", "19062", "953", "16.2", "667", "3.03"],
          ["<b>I45</b>", "450 × 160", "9.0 / 14.2", "84.7", "27696", "1231", "18.1", "808", "3.09"],
          ["<b>I50</b>", "500 × 170", "10.0 / 15.2", "100.0", "39727", "1589", "19.9", "1043", "3.23"],
          ["<b>I55</b>", "550 × 180", "11.0 / 16.5", "118.0", "55962", "2035", "21.8", "1356", "3.39"],
          ["<b>I60</b>", "600 × 190", "12.0 / 17.8", "138.0", "76806", "2560", "23.6", "1725", "3.54"]
        ]
      },
      {
        "kind": "TABLE",
        "anchor": "KT",
        "title": "2. Bảng tra Thép chữ U / [ cán nóng ([14 → [40 · GOST 8240 / TCVN 1654)",
        "col": "full",
        "dense": true,
        "headers": ["Ký hiệu", "$h\\times b$ (mm)", "$A$ (cm²)", "$I_x$ (cm⁴)", "$W_x$ (cm³)", "$i_x$ (cm)", "$I_y$ (cm⁴)", "$i_y$ (cm)", "$z_0$ (cm)"],
        "rows": [
          ["<b>[14</b>", "140 × 58", "15.6", "491", "70.2", "5.60", "45.4", "1.70", "1.67"],
          ["<b>[16</b>", "160 × 64", "18.1", "747", "93.4", "6.42", "63.3", "1.87", "1.80"],
          ["<b>[18</b>", "180 × 70", "20.7", "1090", "121", "7.24", "86.0", "2.04", "1.94"],
          ["<b>[20</b>", "200 × 76", "23.4", "1520", "152", "8.07", "113", "2.20", "2.07"],
          ["<b>[22</b>", "220 × 82", "26.7", "2110", "192", "8.89", "151", "2.37", "2.21"],
          ["<b>[24</b>", "240 × 90", "30.6", "2900", "242", "9.73", "208", "2.60", "2.42"],
          ["<b>[27</b>", "270 × 95", "35.2", "4160", "308", "10.9", "262", "2.73", "2.47"],
          ["<b>[30</b>", "300 × 100", "40.5", "5810", "387", "12.0", "327", "2.84", "2.52"],
          ["<b>[36</b>", "360 × 110", "53.4", "10820", "601", "14.2", "513", "3.10", "2.68"],
          ["<b>[40</b>", "400 × 115", "61.5", "15220", "761", "15.7", "642", "3.23", "2.75"]
        ]
      },
      {
        "kind": "VD",
        "anchor": "VD",
        "title": "3. Đọc nhanh z_0 khi ghép 2[ làm cột hộp/rỗng + Casio fx-580VN X Steiner",
        "col": "full",
        "html": "• <b>Quay mép vào nhau</b> (hộp kín hoặc rỗng bề rộng ngoài $h_c$): $d_y = \\frac{h_c}{2} - z_0$. VD `2[27` ($h_c=30\\text{ cm}$): $d_y = 15 - 2.47 = 12.53\\text{ cm} \\Rightarrow i_y = \\sqrt{2.73^2 + 12.53^2} = \\mathbf{12.82\\text{ cm}}$.<br>• <b>Quay lưng vào nhau</b> (khoảng cách thông thủy giữa 2 sống $C$): $d_y = \\frac{C}{2} + z_0 \\Rightarrow I_y = 2(I_{y0} + A_1 d_y^2)$, $i_y = \\sqrt{i_{y0}^2 + d_y^2}$.",
        "casio": [
          { "label": "Steiner 2[ ghép", "keys": "√(A² + (B ÷ 2 − C)²) → CALC (A=i_y0, B=h_c, C=z_0; quay lưng đổi dấu + C)" }
        ]
      },
      {
        "kind": "WARN",
        "anchor": "WARN",
        "title": "4. Bẫy đọc bảng chữ I & chữ [",
        "col": "full",
        "items": [
          "<b>Bẫy 1:</b> Nhầm hướng quay của `2[`: <b>mép đối mép</b> phải <b>trừ</b> $z_0$ ($h_c/2 - z_0$); <b>lưng đối lưng</b> phải <b>cộng</b> $z_0$ ($C/2 + z_0$).",
          "<b>Bẫy 2:</b> Nếu đề cho seri chữ `[` thành song song (P) số có thể lệch 1–2% so với seri mặt bích vát (U); luôn đối chiếu với số liệu riêng nếu đề in sẵn."
        ]
      }
    ]
  },
  {
    "id": "T14-B",
    "sheetNo": 14,
    "side": "B",
    "pageNo": 28,
    "batch": 4,
    "tabTier": 6,
    "tabLabel": "TRA",
    "tabColor": "#C2410C",
    "title": "BẢNG TRA THÉP GÓC L ĐỀU / LỆCH CẠNH, ỐNG TRÒN & THÉP HỘP",
    "subtitle": "GOST 8509 / 8510 · Ống tròn D-76→D-219 · Hộp □100→□400 · Bẫy A₁ vs 2A₁ & z₀ vs y₀",
    "layout": "1col",
    "wide": true,
    "blocks": [
      {
        "kind": "TABLE",
        "anchor": "CT",
        "title": "1. Bảng tra Thép góc L đều cạnh (GOST 8509 / TCVN 1656) — Giá trị cho 1 thanh",
        "col": "full",
        "dense": true,
        "headers": ["Ký hiệu", "$A_1$ (cm²)", "$I_{x0}$ (cm⁴)", "$i_{x0}$ (cm)", "$i_{y0\\min}$ (cm)", "$z_0$ (cm)", "Ký hiệu", "$A_1$ (cm²)", "$I_{x0}$ (cm⁴)", "$i_{x0}$ (cm)", "$i_{y0\\min}$ (cm)", "$z_0$ (cm)"],
        "rows": [
          ["<b>L50×5</b>", "4.80", "11.2", "1.53", "0.98", "1.42", "<b>L100×10</b>", "19.24", "179.0", "3.05", "1.96", "2.83"],
          ["<b>L63×5</b>", "6.13", "23.1", "1.94", "1.25", "1.74", "<b>L110×8</b>", "17.20", "198.2", "3.39", "2.18", "3.00"],
          ["<b>L63×6</b>", "7.28", "27.1", "1.93", "1.24", "1.78", "<b>L125×10</b>", "24.33", "359.8", "3.85", "2.47", "3.45"],
          ["<b>L75×6</b>", "8.78", "46.6", "2.30", "1.48", "2.06", "<b>L125×12</b>", "28.89", "422.2", "3.82", "2.46", "3.53"],
          ["<b>L80×6</b>", "9.38", "57.0", "2.47", "1.58", "2.19", "<b>L140×10</b>", "27.33", "512.3", "4.33", "2.78", "3.82"],
          ["<b>L90×8</b>", "13.93", "106.1", "2.76", "1.77", "2.51", "<b>L160×12</b>", "37.39", "912.9", "4.94", "3.17", "4.39"],
          ["<b>L100×8</b>", "15.60", "147.2", "3.07", "1.98", "2.75", "<i>Ghi chú</i>", "$A=2A_1$", "$i_x=i_{x0}$", "Ghép bản mã", "$i_y=\\sqrt{i_{x0}^2+d_y^2}$", "$d_y=z_0+\\frac{t_{bm}}{2}$"]
        ]
      },
      {
        "kind": "TABLE",
        "anchor": "KT",
        "title": "2. Bảng tra Thép góc L không đều cạnh (GOST 8510 / TCVN 1657) — 1 thanh",
        "col": "full",
        "dense": true,
        "headers": ["Ký hiệu", "$A_1$ (cm²)", "$I_x$ (cm⁴)", "$i_x$ (cm)", "$I_y$ (cm⁴)", "$i_y$ (cm)", "$z_0$ (cách ngắn)", "$y_0$ (cách dài)"],
        "rows": [
          ["<b>L75×50×6</b>", "7.25", "40.9", "2.38", "14.6", "1.42", "2.38", "1.21"],
          ["<b>L100×63×8</b>", "12.57", "127.0", "3.18", "39.2", "1.77", "3.32", "1.50"],
          ["<b>L125×80×10</b>", "19.70", "311.6", "3.98", "100.5", "2.26", "4.14", "1.92"],
          ["<b>L125×90×10</b>", "20.70", "328.0", "3.98", "137.0", "2.57", "4.10", "2.05"],
          ["<b>L140×90×10</b>", "22.24", "444.5", "4.47", "145.5", "2.56", "4.67", "2.08"],
          ["<b>L160×100×10</b>", "25.28", "666.6", "5.13", "204.1", "2.84", "5.31", "2.31"],
          ["<b>L200×125×11</b>", "34.87", "1449.0", "6.45", "446.4", "3.58", "6.50", "2.83"],
          ["<b>L200×125×12</b>", "37.89", "1568.2", "6.43", "481.9", "3.57", "6.54", "2.85"]
        ]
      },
      {
        "kind": "VD",
        "anchor": "VD",
        "title": "3. Ống tròn (A = πt(D−t), i ≈ 0.354(D−t)) & Thép hộp vuông/CN + Casio ghép 2L",
        "col": "full",
        "html": "<div style=\"display:grid;grid-template-columns:1fr 1fr;gap:2mm;\"><table class=\"s16-table s16-dense\"><thead><tr><th>Ống tròn</th><th>$A$ (cm²)</th><th>$I$ (cm⁴)</th><th>$W$ (cm³)</th><th>$i$ (cm)</th></tr></thead><tbody><tr><td><b>D-76×4</b></td><td>9.05</td><td>58.8</td><td>15.5</td><td>2.55</td></tr><tr><td><b>D-89×4</b></td><td>10.68</td><td>96.7</td><td>21.7</td><td>3.01</td></tr><tr><td><b>D-108×5</b></td><td>16.18</td><td>215.1</td><td>39.8</td><td>3.65</td></tr><tr><td><b>D-114×5</b></td><td>17.12</td><td>254.8</td><td>44.7</td><td>3.86</td></tr><tr><td><b>D-140×6</b></td><td>25.26</td><td>568.1</td><td>81.2</td><td>4.74</td></tr><tr><td><b>D-168×6</b></td><td>30.54</td><td>1003.1</td><td>119.4</td><td>5.73</td></tr><tr><td><b>D-200×10</b></td><td>59.69</td><td>2701.0</td><td>270.1</td><td>6.73</td></tr><tr><td><b>D-219×10</b></td><td>65.66</td><td>3593.3</td><td>328.2</td><td>7.40</td></tr></tbody></table><table class=\"s16-table s16-dense\"><thead><tr><th>Hộp Vuông / CN</th><th>$A$ (cm²)</th><th>$I_x$ (cm⁴)</th><th>$i_x$ (cm)</th><th>$I_y$ / $i_y$</th></tr></thead><tbody><tr><td><b>□100×100×5</b></td><td>19.00</td><td>286.6</td><td>3.88</td><td>286.6 / 3.88</td></tr><tr><td><b>□150×100×6</b></td><td>28.56</td><td>885.2</td><td>5.57</td><td>466.3 / 4.04</td></tr><tr><td><b>□200×120×6</b></td><td>36.96</td><td>2019.8</td><td>7.39</td><td>906.5 / 4.95</td></tr><tr><td><b>□300×120×6</b></td><td>48.96</td><td>5500.9</td><td>10.60</td><td>1296.7 / 5.15</td></tr><tr><td><b>□400×350×10</b></td><td>146.00</td><td>35768.7</td><td>15.65</td><td>29116 / 14.12</td></tr><tr><td colspan=\"5\" style=\"text-align:left;\"><b>Công thức nhanh:</b> Ống $A=\\pi t(D-t),\\; I=\\frac{\\pi}{64}(D^4-d^4),\\; i\\approx 0.354(D-t)$; Hộp $A=HB-hb,\\; I_x=\\frac{BH^3-bh^3}{12}$.</td></tr></tbody></table></div>",
        "casio": [
          { "label": "Tính nhanh i_y cặp 2L qua bản mã t_bm", "keys": "√(A² + (B + C ÷ 2)²) → CALC (A=i_x0 hoặc i_y0, B=y_0 hoặc z_0, C=t_bm cm)" }
        ]
      },
      {
        "kind": "WARN",
        "anchor": "WARN",
        "title": "4. Bẫy phòng thi tra thép góc L, ống & hộp",
        "col": "full",
        "items": [
          "<b>Bẫy 1 — Nhầm $A_1$ (1 thanh) vs $2A_1$ (2 thanh ghép):</b> Thanh dàn `2L` có tổng diện tích $A = 2 A_1$, tổng mômen quán tính trong mặt phẳng $I_x = 2 I_{x1}$, nhưng bán kính quán tính $i_x$ giữ nguyên như 1 thanh!",
          "<b>Bẫy 2 — Đảo $z_0$ với $y_0$ ở thép góc L lệch cạnh:</b> Ghép <b>cạnh dài</b> trục $x$ song song cạnh ngắn $\\Rightarrow i_x = i_{x,\\text{bảng}}$, $d_y = y_0 + t_{bm}/2$. Ghép <b>cạnh ngắn</b> $\\Rightarrow i_x = i_{y,\\text{bảng}}$ (nhỏ!), $d_y = z_0 + t_{bm}/2$ (rất lớn!)."
        ]
      }
    ]
  },
  {
    "id": "T15-A",
    "sheetNo": 15,
    "side": "A",
    "pageNo": 29,
    "batch": 4,
    "tabTier": 6,
    "tabLabel": "TRA",
    "tabColor": "#C2410C",
    "title": "PHỤ LỤC E & BẢNG 13 (TCVN 5575:2012 THUẦN TÚY) — ỔĐTT DẦM φ_b",
    "subtitle": "Hệ số α, ψ (Bảng E.1, E.2) → φ_1 → φ_b · Bảng 13 miễn kiểm tra ỔĐTT · Không trộn 2024",
    "layout": "1col",
    "wide": true,
    "blocks": [
      {
        "kind": "CT",
        "anchor": "CT",
        "title": "1. Công thức Phụ lục E (TCVN 5575:2012): α → ψ → φ_1 → φ_b",
        "col": "full",
        "tex": "\\alpha = 1.54\\,\\frac{I_t}{I_y}\\left(\\frac{l_0}{h}\\right)^2\\;\\text{(dầm hàn } I_t = \\frac{1}{3}(2 b_f t_f^3 + h_w t_w^3)\\text{)} \\quad;\\quad \\varphi_1 = \\psi\\,\\frac{I_y}{I_x}\\left(\\frac{h}{l_0}\\right)^2\\frac{E}{f} \\\\ \\text{Nhánh 1 (}\\varphi_1 \\le 0.85\\text{): } \\varphi_b = \\varphi_1 \\qquad;\\qquad \\text{Nhánh 2 (}\\varphi_1 > 0.85\\text{): } \\varphi_b = 0.68 + 0.21\\varphi_1 \\le 1.0"
      },
      {
        "kind": "TABLE",
        "anchor": "KT",
        "title": "2. Bảng E.1 & E.2 TCVN 5575:2012 — Công thức & Giá trị tra nhanh hệ số ψ",
        "col": "full",
        "dense": true,
        "headers": ["Số điểm giằng", "Dạng tải", "Cánh chất tải", "Công thức $\\psi$ ($0.1 \\le \\alpha \\le 40$)", "Công thức $\\psi$ ($40 < \\alpha \\le 400$)", "$\\alpha=0.1$", "$1.0$", "$2.0$", "$4.0$", "$10.0$"],
        "rows": [
          ["<b>0 giằng</b> (đơn giản)", "Tập trung giữa", "Cánh trên / dưới", "$1.75+0.09\\alpha$ / $5.05+0.09\\alpha$", "$3.3+0.053\\alpha-4.5\\times 10^{-5}\\alpha^2$ (+3.3 dưới)", "1.76 / 5.06", "1.84 / 5.14", "1.93 / 5.23", "2.11 / 5.41", "2.65 / 5.95"],
          ["<b>0 giằng</b> (đơn giản)", "Phân bố đều", "Cánh trên / dưới", "$1.60+0.08\\alpha$ / $3.80+0.08\\alpha$", "$3.15+0.04\\alpha-2.7\\times 10^{-5}\\alpha^2$ (+2.2 dưới)", "1.61 / 3.81", "1.68 / 3.88", "1.76 / 3.96", "1.92 / 4.12", "2.40 / 4.60"],
          ["<b>$\\ge 2$ giằng</b> (chia đều)", "Bất kỳ", "Bất kỳ ($\\Rightarrow \\psi_1$)", "$\\psi_1 = 2.25 + 0.07\\alpha$", "$\\psi_1 = 3.6 + 0.04\\alpha - 3.5\\times 10^{-5}\\alpha^2$", "2.26", "2.32", "2.39", "2.53", "2.95"],
          ["<b>1 giằng</b> ở giữa nhịp", "Tập trung giữa", "Bất kỳ", "$\\psi = 1.75\\,\\psi_1$", "$\\psi = 1.75\\,\\psi_1$", "3.95", "4.06", "4.18", "4.43", "5.16"],
          ["<b>1 giằng</b> ở giữa nhịp", "Tập trung $L/4$", "Cánh trên / dưới", "$1.14\\psi_1$ / $1.60\\psi_1$", "$1.14\\psi_1$ (trên) / $1.60$ (dưới)", "2.57 / 3.61", "2.64 / 3.71", "2.72 / 3.82", "2.88 / 4.05", "3.36 / 4.72"],
          ["<b>1 giằng</b> ở giữa nhịp", "Phân bố đều", "Cánh trên / dưới", "$1.14\\psi_1$ / $1.30\\psi_1$", "$1.14\\psi_1$ / $1.30\\psi_1$", "2.57 / 2.93", "2.64 / 3.02", "2.72 / 3.11", "2.88 / 3.29", "3.36 / 3.84"],
          ["<b>Công xôn</b> (Bảng E.2)", "Tập trung đầu", "Cánh trên / dưới", "$1.0+0.16\\alpha$ / $6.2+0.08\\alpha$ ($4\\le\\alpha\\le 28$)", "$4.0+0.05\\alpha$ / $7.0+0.05\\alpha$ ($28<\\alpha\\le 100$)", "—", "—", "—", "1.64 / 6.52", "2.60 / 7.00"],
          ["<b>Công xôn</b> (Bảng E.2)", "Phân bố đều", "Cánh trên", "$\\psi = 1.42\\sqrt{\\alpha}$ ($4\\le\\alpha\\le 100$)", "$\\psi = 1.42\\sqrt{\\alpha}$", "—", "—", "—", "2.84", "4.49"]
        ]
      },
      {
        "kind": "TABLE",
        "anchor": "KT",
        "title": "3. Bảng 13 TCVN 5575:2012 — Giới hạn [l₀/b_f] miễn kiểm tra ỔĐTT (1 ≤ h_f/b_f ≤ 6, 15 ≤ b_f/t_f ≤ 35)",
        "col": "full",
        "dense": true,
        "headers": ["Vị trí tải trọng", "Công thức $[l_0/b_f]$ chuẩn TCVN 5575:2012 ($b_f/t_f \\lt 15$ lấy $15$; BL CĐC $\\times 1.2$)", "Mẫu nhanh CCT34 ($f=21$)", "Mẫu nhanh CCT38 ($f=23$)"],
        "rows": [
          ["<b>Ở cánh trên</b>", "$\\left[0.35 + 0.0032\\frac{b_f}{t_f} + \\left(0.76 - 0.02\\frac{b_f}{t_f}\\right)\\frac{b_f}{h_{fk}}\\right]\\sqrt{\\frac{E}{f}}$", "$\\approx 15.8\\text{–}17.5$ (với $I$-500×220: `16.8`)", "$\\approx 15.1\\text{–}16.7$"],
          ["<b>Ở cánh dưới</b>", "$\\left[0.57 + 0.0032\\frac{b_f}{t_f} + \\left(0.92 - 0.02\\frac{b_f}{t_f}\\right)\\frac{b_f}{h_{fk}}\\right]\\sqrt{\\frac{E}{f}}$", "$\\approx 23.0\\text{–}25.5$", "$\\approx 22.0\\text{–}24.4$"],
          ["<b>Giữa các điểm giằng</b>", "$\\left[0.41 + 0.0032\\frac{b_f}{t_f} + \\left(0.73 - 0.016\\frac{b_f}{t_f}\\right)\\frac{b_f}{h_{fk}}\\right]\\sqrt{\\frac{E}{f}}$", "$\\approx 17.5\\text{–}19.5$", "$\\approx 16.7\\text{–}18.6$"]
        ]
      },
      {
        "kind": "VD",
        "anchor": "VD",
        "title": "4. VD kiểm tra ỔĐTT dầm I-500×220×6×8 (CCT34, q=23 kN/m, L=8 m) + Casio",
        "col": "full",
        "html": "Dầm <code>I-500×220×6×8</code> ($E=2.06\\times 10^4\\text{ kN/cm}^2$, $I_x=26972.5, I_y=1420.6, W_x=1078.9, I_t=10.99\\text{ cm}^4$, tải đều cánh trên $M=18400\\text{ kN}\\cdot\\text{cm}$, $\\gamma_c=0.95$).<br>• <b>Không giằng ($l_0=800\\text{ cm}$):</b> $l_0/b_f=36.36 \\gt 16.66 \\Rightarrow \\alpha=1.54\\frac{10.99}{1420.6}(\\frac{800}{50})^2=3.051$, $\\psi=1.6+0.08(3.051)=1.844 \\Rightarrow \\varphi_1=\\mathbf{0.372}=\\varphi_b \\Rightarrow \\sigma=45.85 \\gt 19.95$ (<b>TRƯỢT</b>).<br>• <b>Có 1 giằng giữa nhịp ($l_0=400\\text{ cm}$):</b> $\\alpha=0.763$, $\\psi=1.14(2.25+0.07\\times 0.763)=2.626 \\Rightarrow \\varphi_1=2.12 \\gt 0.85 \\Rightarrow \\varphi_b=0.68+0.21(2.12)=1.125 \\to \\mathbf{1.0}$ (<b>ĐẠT</b>).",
        "casio": [
          { "label": "Macro α & φ_1 (A=I_t, B=I_y, C=l_0, D=h, E=I_x, F=E/f)", "keys": "1.54 × A ÷ B × (C ÷ D)² STO X : (1.6 + 0.08X) × B ÷ E × (D ÷ C)² × F" }
        ]
      },
      {
        "kind": "WARN",
        "anchor": "WARN",
        "title": "5. Cảnh báo Bảng E.1 & Tiêu chuẩn",
        "col": "full",
        "items": [
          "<b>Tải đặt cánh trên luôn bất lợi hơn cánh dưới</b> ($\\psi$ nhỏ hơn $\\to \\varphi_b$ thấp hơn nhiều). <b>Khóa cứng 100% TCVN 5575:2012, KHÔNG trộn Phụ lục 2024!</b>"
        ]
      }
    ]
  },
  {
    "id": "T15-B",
    "sheetNo": 15,
    "side": "B",
    "pageNo": 30,
    "batch": 4,
    "tabTier": 6,
    "tabLabel": "TRA",
    "tabColor": "#C2410C",
    "title": "BẢNG 27, 29, 31, 32, 33, 35 (TCVN 5575:2012) — ỔĐCB CỘT & BỤNG DẦM",
    "subtitle": "Giới hạn [b₀/t_f], [h_w/t_w], [D/t] cột · Ứng suất tới hạn σ_cr, τ_cr ô bụng dầm & CEAC Bài 4.7",
    "layout": "1col",
    "wide": true,
    "blocks": [
      {
        "kind": "TABLE",
        "anchor": "CT",
        "title": "1. Bảng 27, 29 & 35 TCVN 5575:2012 — Ổn định cục bộ Cột nén đúng tâm (ngoài 0.8 ≤ λ̄ ≤ 4.0 lấy biên)",
        "col": "full",
        "dense": true,
        "headers": ["Bộ phận &amp; Tiết diện cột", "Điều kiện $\\bar{\\lambda}$", "Công thức giới hạn $[b_0/t_f]$, $[h_w/t_w]$, $[D/t]$", "Trị số nhanh (CCT34, $f=21$)"],
        "rows": [
          ["<b>Cánh nhô</b> cột I, T (Bảng 35)", "$0.8 \\le \\bar{\\lambda} \\le 4.0$", "$[b_0/t_f] = (0.36 + 0.10\\bar{\\lambda})\\sqrt{E/f}$", "$\\bar{\\lambda}=1\\to 14.4$; $\\bar{\\lambda}=2.5\\to 19.1$"],
          ["<b>Cánh nhô</b> L đều cạnh / L lệch &amp; `[`", "$0.8 \\le \\bar{\\lambda} \\le 4.0$", "L đều: $(0.40+0.07\\bar{\\lambda})\\sqrt{E/f}$; L lệch &amp; `[`: $(0.43+0.08\\bar{\\lambda})\\sqrt{E/f}$", "$\\bar{\\lambda}=2\\to 16.9\\; /\\; 18.5$"],
          ["<b>Bụng cột I</b> (Bảng 27/29)", "$\\bar{\\lambda} < 2.0\\; /\\; \\bar{\\lambda} \\ge 2.0$", "$(1.3+0.15\\bar{\\lambda}^2)\\sqrt{E/f}$ / $(1.2+0.35\\bar{\\lambda})\\sqrt{E/f} \\le 2.3\\sqrt{E/f}$", "$\\bar{\\lambda}=2\\to 59.5$; trần $72.1$"],
          ["<b>Cột hộp &amp; `[` cán</b> (cánh = bụng)", "$\\bar{\\lambda} < 1.0\\; /\\; \\bar{\\lambda} \\ge 1.0$", "$1.2\\sqrt{E/f}$ / $(1.0+0.20\\bar{\\lambda})\\sqrt{E/f} \\le 1.6\\sqrt{E/f}$", "$\\bar{\\lambda}=2\\to 43.8$; trần $50.1$"],
          ["<b>Ống tròn</b> chịu nén", "Mọi $\\bar{\\lambda}$", "$[D/t] \\le 3.14\\sqrt{E/f}$ (giới hạn tùy $f/E$ theo tiêu chuẩn)", "$\\text{CCT34}\\to [D/t] \\approx 98.3$"]
        ]
      },
      {
        "kind": "TABLE",
        "anchor": "KT",
        "title": "2. Bảng 27, 29, 31, 32, 33 & 35 — ỔĐCB Bụng Dầm hàn có sườn ngang (TCVN 5575:2012)",
        "col": "full",
        "dense": true,
        "headers": ["Đại lượng kiểm tra", "Công thức chuẩn TCVN 5575:2012", "Bảng tra nhanh hệ số ($c_{cr}, c_1, c_2, [\\sigma_c/\\sigma]$)"],
        "rows": [
          ["<b>Ứng suất tiếp tới hạn $\\tau_{cr}$</b>", "$\\tau_{cr} = \\left(10.3 + \\frac{7.8}{\\mu^2}\\right)\\frac{f_v}{\\bar{\\lambda}_{ef}^2}$, $\\bar{\\lambda}_{ef} = \\frac{d}{t_w}\\sqrt{\\frac{f}{E}}$", "$d = \\min(a, h_w)$; $\\mu = a/h_w$ (nếu $a\\ge h_w$), ngược lại $\\mu = h_w/a$"],
          ["<b>Ứng suất pháp tới hạn $\\sigma_{cr}$</b> (khi $\\sigma_c=0$)", "$\\sigma_{cr} = \\frac{c_{cr}\\cdot f}{\\bar{\\lambda}_w^2}$, $\\delta = \\beta\\frac{b_f}{h_w}\\left(\\frac{t_f}{t_w}\\right)^3$ ($\\beta=0.8$ thường)", "<b>Bảng $c_{cr}$:</b> $\\delta \\le 0.8\\to 30.0$ · $1.0\\to 31.5$ · $2.0\\to 33.3$ · $4.0\\to 34.6$ · $10\\to 35.1$ · $\\ge 30\\to 35.5$"],
          ["<b>Kiểm tra khi có $\\sigma_c \\ne 0$</b> (Bảng 29, 31, 32)", "$\\sigma_{c,cr} = \\frac{c_1 f}{\\bar{\\lambda}_a^2}$ ($a/h_w \\le 0.8$ hoặc so Bảng 31); $\\sigma_{cr}=\\frac{c_2 f}{\\bar{\\lambda}_w^2}$", "<b>Bảng 31</b> ($\\delta=2$): $a/h_w=1.0\\to 0.169$, $1.4\\to 0.406$, $\\ge 2\\to 0.799$. <b>Bảng 32 ($c_2$):</b> $1.0\\to 39.2$, $1.4\\to 52.8$, $\\ge 2\\to 84.7$"],
          ["<b>Điều kiện ổn định tương tác ô bụng</b>", "$\\sqrt{\\left(\\frac{\\sigma}{\\sigma_{cr}}\\right)^2 + \\left(\\frac{\\tau}{\\tau_{cr}}\\right)^2} \\le \\gamma_c$ (có $\\sigma_c$: thêm $\\frac{\\sigma_c}{\\sigma_{c,cr}}$ vào $\\frac{\\sigma}{\\sigma_{cr}}$)", "Cần kiểm tra khi $\\bar{\\lambda}_w \\gt 2.5$ (không $\\sigma_c$) hoặc $\\bar{\\lambda}_w \\gt 3.5$ (có $\\sigma_c$); thường $\\gamma_c = 0.90$"]
        ]
      },
      {
        "kind": "VD",
        "anchor": "VD",
        "title": "3. VD CEAC Bài 4.7 — Kiểm tra ô bụng 4 dầm I-1000×300×8×16 + Casio fx-580VN X",
        "col": "full",
        "html": "Dầm tổ hợp hàn <code>I-1000×300×8×16</code> ($h_w=96.8\\text{ cm}, t_w=0.8\\text{ cm}, L=12\\text{ m}, q=60\\text{ kN/m}, f=21, f_v=12.18\\text{ kN/cm}^2, E=2.1\\times 10^4, \\gamma_c=0.90$), sườn ngang đôi `-80×6`, bước $a=150\\text{ cm}$.<br>• $\\bar{\\lambda}_w = \\frac{96.8}{0.8}\\sqrt{\\frac{21}{21000}} = \\mathbf{3.83} \\in (3.2; 5.5]$; $\\delta = 0.8\\frac{30}{96.8}(\\frac{1.6}{0.8})^3 = 1.98 \\approx 2.0 \\Rightarrow c_{cr}=33.3 \\Rightarrow \\sigma_{cr} = \\frac{33.3\\times 21}{3.826^2} = \\mathbf{47.77\\text{ kN/cm}^2}$.<br>• $d=h_w=96.8\\text{ cm}, \\mu=150/96.8=1.55 \\Rightarrow \\tau_{cr}=(10.3+7.8/1.55^2)\\frac{12.18}{3.826^2} = \\mathbf{11.27\\text{ kN/cm}^2}$.<br>• Tại ô 4 ($M_{\\max}=108\\,000\\text{ kN}\\cdot\\text{cm}, V=0$): $\\sigma = \\frac{108000}{292850}\\times 48.4 = 17.85\\text{ kN/cm}^2 \\Rightarrow \\sqrt{(\\frac{17.85}{47.77})^2 + 0} = \\mathbf{0.373 < 0.90}$ (<b>ĐẠT</b>).",
        "casio": [
          { "label": "Bấm nhanh τ_cr & σ_cr", "keys": "(10.3 + 7.8 ÷ A²) × 12.18 ÷ B² (A=μ, B=λ̄_ef) · 33.3 × 21 ÷ C² (C=λ̄_w)" }
        ]
      },
      {
        "kind": "WARN",
        "anchor": "WARN",
        "title": "4. Bẫy chiều cao bản bụng h_w & ngưỡng λ̄_w",
        "col": "full",
        "items": [
          "<b>Bẫy 1 — Phân biệt $h_w$:</b> Dầm <b>tổ hợp hàn</b> $h_w = h - 2t_f$; dầm <b>thép cán</b> $h_w = h - 2t_f - 2r$ (khoảng giữa 2 cung lượn chân cánh).",
          "<b>Bẫy 2 — Ngưỡng kiểm tra cục bộ ô bụng:</b> Chỉ kiểm tra tương tác ô bụng khi $\\bar{\\lambda}_w \\gt 2.2$ (theo tải động $[\\bar{\\lambda}_w]=2.2$; tải tĩnh không $\\sigma_c$ là $2.5$, có $\\sigma_c$ là $3.5$; luôn bố trí sườn ngang khi $\\bar{\\lambda}_w \\gt 3.2$)."
        ]
      }
    ]
  },
  {
    "id": "T16-A",
    "sheetNo": 16,
    "side": "A",
    "pageNo": 31,
    "batch": 4,
    "tabTier": 1,
    "tabLabel": "TỔNG",
    "tabColor": "#111827",
    "title": "BẢNG TỔNG KIỂM TOÁN & ĐÍNH CHÍNH 15 LỖI GỐC TÀI LIỆU CI2133",
    "subtitle": "Tổng hợp lỗi in sai từ Slide · Sách · CEAC HK261 · Đề thi HCMUT đối chiếu chuẩn TCVN 5575:2012",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "TABLE",
        "anchor": "CT",
        "title": "1. Bảng đính chính đầy đủ 15 lỗi gốc trong tài liệu học tập & đề mẫu",
        "col": "full",
        "dense": true,
        "headers": ["Nguồn gốc", "Vị trí", "Lỗi in sai gốc", "Chuẩn đúng (TCVN 5575:2012)"],
        "rows": [
          ["`Ch.3 Steel column.pdf`", "tr.21 Bảng D.8 (`λ=120, f=240`)", "`719` (lệch +0.300!)", { "text": "<b>419</b> ($\\varphi = 0.419$)", "errata": true }],
          ["`Ch.3 Steel column.pdf`", "tr.21 Bảng D.8 (`λ=70, f=240`)", "`784`", { "text": "<b>754</b> ($\\varphi = 0.754$)", "errata": true }],
          ["`Ch.3 Steel column.pdf`", "tr.21 Bảng D.8 (`λ=40, f=480`)", "`849`", { "text": "<b>839</b> ($\\varphi = 0.839$)", "errata": true }],
          ["`Ch.3 Steel column.pdf`", "tr.4 (lỗ so le)", "Thiếu dấu chia `s²t/4u` ($s^2tl(4u)$)", { "text": "<b>$s^2 t / (4u)$</b> (dấu $+$ trong $A_n$)", "errata": true }],
          ["`Chapt III Practices`", "tr.11 (khoét lỗ bụng)", "Trừ lỗ bụng nhân `1.0 cm`", { "text": "Nhân đúng bề dày bụng <b>$t_w = 0.8\\text{ cm}$</b>", "errata": true }],
          ["`CEAC Ch.3`", "tr.16 &amp; tr.29", "Ghi nhầm kết luận `[M]`", "Khả năng chịu nén đúng tâm <b>`[N]`</b>"],
          ["`CEAC Ch.3`", "tr.26 (`f_y=22, γ_M=1.05`)", "Không làm tròn `22/1.05` ($20.952$)", "`19.90` vs <b>`19.95 kN/cm²`</b> (tra Bảng 5–6)"],
          ["`CEAC Ch.3`", "tr.51 &amp; tr.69", "`I_x0 = 115`; lực `114.2 kN`", "<b>`I_y0 = 115`</b>; <b>`1114.2 kN`</b>"],
          ["`Ch.1+2` &amp; `Sách TTT`", "tr.69 &amp; tr.188", "`SS440`; `5800 daN/cm²`", { "text": "<b>`SS400`</b>; ngưỡng dẻo <b>`530 MPa`</b>", "errata": true }],
          ["`Ch.4 Steel beam.pdf`", "tr.79–81 (nối dầm BL)", "Viết `d ≥ R_max / [N]` (sai thứ nguyên)", { "text": "<b>`n ≥ R_max / [N]`</b> (số lượng bu lông)", "errata": true }],
          ["`Ch.5 Steel truss.ppt`", "Mục 3.5.b (thanh nén)", "Ghi dùng `A_n` cho ỔĐTT thanh nén", { "text": "Dùng <b>`A` nguyên</b> (bền mới dùng $A_n$)", "errata": true }],
          ["`CEAC Ch.5`", "tr.23 &amp; tr.33", "In `τ = N/A_n`; ký hiệu `[X]`", "Ứng suất pháp <b>`σ = N/A_n`</b>; độ mảnh <b>`[λ]`</b>"],
          ["`Chapt V Practices`", "tr.6 &amp; tr.8", "`543 ≤ 400` vô lý; `i_x = 2.26`", "Trục yếu `2L` lệch cạnh; <b>`i_x = 3.58 cm`</b>"],
          ["`Ch.6` &amp; `CEAC Ch.6`", "tr.27; tr.30/39", "Thiếu `β_f`, `1.5t_min`; `[M]_vb`; `β_w3³`", { "text": "`85β_f h_f`; <b>`15/30 t_min`</b>; `[N]_vb`; <b>`l_w3³`</b>", "errata": true }],
          ["`Chapt VI` &amp; `HK211DT`", "tr.33 &amp; Câu 2", "Thiếu `m_i` trong `Σm_i h_i²`; `72.2 cm²`", { "text": "<b>`Σ m_i h_i²`</b>; mômen quán tính <b>`72.2 cm⁴`</b>", "errata": true }]
        ]
      },
      {
        "kind": "WARN",
        "anchor": "WARN",
        "title": "2. Quy tắc tối thượng trước khi tra mọi bảng trong tập 16 tờ",
        "col": "full",
        "items": [
          "<b>ĐỐI CHIẾU MỤC \"SỐ LIỆU CHUNG\" CỦA TỜ ĐỀ TRƯỚC TIÊN:</b> Nếu đề cho riêng $E = 2.1\\times 10^4$ hay $2.06\\times 10^4\\text{ kN/cm}^2$, $f$, $f_v$, $f_{ws}$, $\\gamma_c$, $\\gamma_b$, $d_0$ thì <b>BẮT BUỘC dùng số của tờ đề</b> (không tự ý lấy số mặc định trong bài giải mẫu!).",
          "<b>CẢM BIẾN ĐƠN VỊ:</b> Mọi công thức trong bộ 16 tờ đã chuẩn hóa về <b>(kN, cm)</b>; bất kỳ phép chia lực/lực nào ra cm hay ứng suất ra 0.2/2000 đều là dấu hiệu sai bậc $10^n$!"
        ]
      }
    ]
  },
  {
    "id": "T16-B",
    "sheetNo": 16,
    "side": "B",
    "pageNo": 32,
    "batch": 4,
    "tabTier": 1,
    "tabLabel": "TỔNG",
    "tabColor": "#111827",
    "title": "TOP 12 BẪY PHÒNG THI, CASIO TỐI THƯỢNG & GHI CHÚ TAY (23/12)",
    "subtitle": "Rà bài 5 phút cuối · Tổ hợp phím Casio fx-580VN X · Vùng Dot-Grid 5mm ghi chú riêng",
    "layout": "1col",
    "wide": false,
    "blocks": [
      {
        "kind": "KT",
        "anchor": "KT",
        "title": "1. Top 12 Bẫy Phòng Thi CI2133 (bắt buộc rà trước khi nộp)",
        "col": "full",
        "items": [
          "<b>(1)</b> $M\\text{ (kN}\\cdot\\text{m)} \\times 100 \\to \\text{kN}\\cdot\\text{cm}$; &nbsp;<b>(2)</b> $q_{tc}\\text{ (kN/m)} \\div 100 \\to \\text{kN/cm}$; &nbsp;<b>(3)</b> $h_f\\text{ (mm)} \\div 10 \\to \\text{cm}$.",
          "<b>(4)</b> Thanh nén kiểm tra ỔĐTT dùng <b>$A$ nguyên</b> (bền mới dùng $A_n$); &nbsp;<b>(5)</b> Tính $\\tau_1$ giao cánh–bụng &amp; hàn cánh–bụng dùng <b>$S_f$</b> (không dùng $S_x$).",
          "<b>(6)</b> Đường hàn góc luôn so sánh <b>$(\\beta f_w)_{\\min} = \\min(\\beta_f f_{wf}, \\beta_s f_{ws})$</b>; &nbsp;<b>(7)</b> Thiết kế $L_w = l_w + 1\\text{ cm}$, kiểm tra $l_w = L_w - 1\\text{ cm}$.",
          "<b>(8)</b> Bu lông chịu cắt dùng <b>$A$ (thân)</b>, chịu kéo dùng <b>$A_{bn}$ (lõi ren)</b>; &nbsp;<b>(9)</b> Ống tròn xẻ rãnh bản mã trừ <b>$2\\cdot b_r\\cdot t$</b> (cả 2 thành ống!).",
          "<b>(10)</b> Bảng D.8 tra theo cột <b>$f$ (MPa)</b>, tuyệt đối không tra theo $f_y$; &nbsp;<b>(11)</b> Thép góc ghép `2L`: kiểm tra ghép <b>cạnh ngắn</b> vs <b>cạnh dài</b> ($z_0 \\ne y_0$).",
          "<b>(12)</b> Cuối mỗi câu <b>LUÔN kết luận rõ ĐẠT / KHÔNG ĐẠT</b> kèm giá trị <b>`[N]`</b> hoặc khả năng chịu lực/phương án khắc phục!"
        ]
      },
      {
        "kind": "VD",
        "anchor": "VD",
        "title": "2. Tổ hợp phím Casio fx-580VN X sống còn & Checklist rà bài 5 phút cuối",
        "col": "full",
        "html": "<b>Checklist 5 phút cuối:</b> &nbsp;☐ 1. Đồng bộ đơn vị ($M\\times 100, q\\div 100, h_f\\div 10$)? &nbsp;☐ 2. Đã dùng đúng $E, f, \\gamma_c, \\gamma_b$ của tờ đề? &nbsp;☐ 3. Đã kiểm tra $A$ nguyên (ỔĐTT) vs $A_n$ (bền), $S_f$ vs $S_x$, trừ `1 cm` đường hàn? &nbsp;☐ 4. Đủ kết luận ĐẠT/KHÔNG ĐẠT + `[N]`?",
        "casio": [
          { "label": "Lưu hằng số & Hàm", "keys": "STO A..F (lưu f, E, I_x, A) · RCL · CALC (thử nhanh nhiều tiết diện)" },
          { "label": "Giải phương trình", "keys": "SHIFT CALC (SOLVE tìm [L], b_1f, d bu lông) · Pol(x, y) (tính r_i & hợp lực R_max)" },
          { "label": "Nội suy & Làm tròn", "keys": "MENU 6 → 2 (y=a+bx nội suy D.8/α_b) · ENG / SHIFT ENG (đổi bậc 10³)" }
        ]
      },
      {
        "kind": "DOTGRID",
        "anchor": "TEXT",
        "title": "Ghi chú tay riêng — Số liệu chung & lưu ý của giảng viên (23/12)",
        "html": "<span style=\"font-size:7pt;color:#666666;font-style:italic;\">Vùng Dot-Grid 5mm — tì tay ghi nhanh ngay trong phòng thi</span>",
        "note": "Vùng Dot-Grid 5mm — tì tay ghi nhanh ngay trong phòng thi"
      }
    ]
  }
    ]
  }
},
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
    { "id": "sk-all9", "category": "skill", "emoji": "🏆", "title": "Chinh phục trọn 9 Đề mẫu", "xp": 100, "color": "#F59E0B", "condition": "Giải trọn cả 9 bài tự luận mẫu (P1–P9).", "rule": { "type": "problemsSolvedCount", "min": 9 } },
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
