# IELTS Route — Lộ trình học IELTS

Web học IELTS theo lộ trình 5 phần (Từ vựng & Ngữ pháp, Listening, Speaking, Reading, Writing), giao diện song ngữ Anh – Việt.

- Chạy hoàn toàn trên trình duyệt, không cần máy chủ hay cơ sở dữ liệu.
- Tiến độ học, bài làm và bản nháp được lưu trong trình duyệt của từng người dùng.
- Audio là giọng tổng hợp (espeak-ng) và giọng đọc của trình duyệt.
- Đề IELTS Route là đề soạn mới để luyện tập. Đề chính thức miễn phí (British Council, IELTS.org, IDP) chỉ được liên kết tới trang gốc.

## Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Trang chính |
| `app.js` | Giao diện và các công cụ luyện tập |
| `c-*.js`, `curriculum.js` | Nội dung bài học, đề luyện, dữ liệu phát âm |
| `apack/` | Audio câu trả lời mẫu Speaking (đóng gói) |
| `laudio/` | Audio đề Listening |
| `.nojekyll` | Báo GitHub Pages phục vụ file nguyên trạng |

Trang chỉ chạy đúng khi mở qua GitHub Pages hoặc một máy chủ web. Nếu mở thẳng file `index.html` trên máy, audio câu trả lời mẫu sẽ không phát được.
