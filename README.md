# Kết cấu thép CI2133: chốt cuối

Web ôn thi cuối kỳ **chạy theo tập phòng thi 32 trang**: số dạng, số bước, số trang trên web trùng với tập giấy. TCVN 5575:2012.
Mở: https://nguyen-minh-hien-hcmut.github.io/KetCauThep-hcmut-videogame/

## Trên web có gì
- **Lộ trình**: tối nay học hiểu, ngủ, sáng mai luyện. Ba chế độ (8 giờ 35, 6 giờ 15, 3 giờ 45), tự xếp theo giờ thi, giờ dậy và lúc bắt đầu.
- **Học**: mỗi bước mở đúng cặp trang của tập, làm lại mẫu rồi làm bài số mới. Nhập sai thì báo đúng lỗi.
- **Thi thử**: đề 23/12/2021 trọn 10 điểm, đề mô phỏng tự soạn, và hai đề cũ khác.
- **Tra cứu**: tìm theo chữ trong đề ra số trang; 6 máy tính kiểm tra.
- **In & tài liệu**: tập phòng thi (32 trang), đề và bài tập (16 trang), tài liệu gốc.

## Cấu trúc
| Tệp | Việc |
|---|---|
| `js/du-lieu.js` | Nội dung: lộ trình, mục lục trang, bài tập, đáp số, bẫy |
| `js/tinh.js` | Công thức tính, dùng chung cho Tra cứu và kiểm thử |
| `js/app.js`, `css/app.css` | Giao diện |
| `trang/` | Ảnh 32 trang của tập, xuất từ `in/Tai-lieu-phong-thi-KCT.pdf` |
| `hinh/`, `in/`, `docs/` | Hình, PDF để in, tài liệu gốc |
| `vendor/katex/` | KaTeX 0.16.11, chạy không cần mạng |

Không có bước dựng: mở `index.html` là chạy.

## Kiểm thử
```
node tests/kiem-tra.js        # tự giải lại 187 ô đáp số, đối chiếu số trang và mã mẫu với PDF
node tests/doi-chieu-bang.js  # so bảng tra trong PDF với slide (cần pdftotext)
```

## Lưu ý
- Tỉ lệ bao phủ và điểm ước tính suy ra từ 5 đề cũ, không phải thông tin về đề thật.
- Phần lớn lời giải là tự tính, chưa có đáp án chính thức của khoa.
- Bản trước ngày 22/12/2026 nằm ở nhánh `ban-cu-truoc-22-12`. Bản đó có số sai (cường độ ép mặt CCT38, chiều cao đường hàn tối thiểu), không nên dùng để ôn.

Bộ tài liệu được soạn bởi Nguyễn Minh Hiển - Claude, chia sẻ miễn phí. Đây là tài liệu do sinh viên tự biên soạn nên có thể còn sai sót; hãy tự kiểm chứng hoặc hỏi ý kiến thầy cô, chuyên gia.
