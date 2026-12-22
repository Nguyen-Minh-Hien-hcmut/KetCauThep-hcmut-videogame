# Kết cấu thép CI2133: chốt cuối

Web ôn thi cuối kỳ trong vài tiếng cho ba phần **dầm, dàn, liên kết**, theo TCVN 5575:2012.
Mở: https://nguyen-minh-hien-hcmut.github.io/KetCauThep-hcmut-videogame/

## Trên web có gì
- **Lộ trình**: ba chế độ (4 giờ 45, 2 giờ 45, 1 giờ 40), tự xếp giờ từ lúc bắt đầu tới hạn nên dừng.
- **Học**: mỗi bước gồm cách làm, công thức, bài tự chấm từng ô. Nhập sai thì báo đúng lỗi (đơn vị, dùng Sf thay Sx, quên giằng…).
- **Thi thử**: 3 đề, bấm giờ, nộp rồi mới hiện lời giải.
- **Tra cứu**: 23 thẻ công thức và 6 máy tính kiểm tra (φ, tiết diện, 2L, giằng, bu lông, mặt bích).
- **In & tài liệu**: tập mang vào phòng thi (28 trang), đề và bài tập (14 trang), tài liệu gốc.

## Cấu trúc
| Tệp | Việc |
|---|---|
| `js/du-lieu.js` | Nội dung: lộ trình, thẻ công thức, bài tập, đáp số, bẫy |
| `js/tinh.js` | Công thức tính, dùng chung cho Tra cứu và kiểm thử |
| `js/app.js`, `css/app.css` | Giao diện |
| `hinh/`, `in/`, `docs/` | Hình, PDF để in, tài liệu gốc |
| `vendor/katex/` | KaTeX 0.16.11, chạy không cần mạng |

Không có bước dựng: mở `index.html` là chạy.

## Kiểm thử
```
node tests/kiem-tra.js        # máy tự giải lại 109 ô đáp số
node tests/doi-chieu-bang.js  # so bảng tra trên web và PDF với slide (cần pdftotext)
```

## Lưu ý
- Tỉ lệ bao phủ và điểm ước tính suy ra từ 5 đề cũ, không phải thông tin về đề thật.
- Phần lớn lời giải là tự tính, chưa có đáp án chính thức của khoa.
- Bản trước ngày 22/12/2026 nằm ở nhánh `ban-cu-truoc-22-12`. Bản đó có số sai (cường độ ép mặt CCT38, chiều cao đường hàn tối thiểu), không nên dùng để ôn.

Bộ tài liệu được soạn bởi Nguyễn Minh Hiển - Claude, chia sẻ miễn phí. Đây là tài liệu do sinh viên tự biên soạn nên có thể còn sai sót; hãy tự kiểm chứng hoặc hỏi ý kiến thầy cô, chuyên gia.
