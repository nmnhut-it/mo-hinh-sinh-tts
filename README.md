# Mô hình sinh và TTS: từ autoencoder đến flow matching

Trang tự học các phương pháp sinh nền tảng (VAE, GAN, mô hình tự hồi quy, normalizing flow, diffusion, flow matching) và các mô hình TTS dẫn đến F5-TTS, kèm phần nền tảng toán viết cho người mới bắt đầu.

Bản đăng: <https://nmnhut-it.github.io/mo-hinh-sinh-tts/>

## Cấu trúc

```
mkdocs.yml                  cấu hình MkDocs Material, KaTeX, mục lục
requirements.txt            phiên bản mkdocs-material dùng khi build
docs/
  index.md                  trang chủ, thứ tự đọc
  toan/01..07-*.md          nền tảng toán (vector, định thức, Jacobian, xác suất, đổi biến, KL, ODE)
  chang/01..10-*.md         các chặng mô hình sinh và TTS, tong-ket.md
  nguon-tham-khao.md        39 nguồn theo thứ tự đọc
  javascripts/katex.js      gọi KaTeX sau mỗi lần tải trang
.github/workflows/deploy.yml  build và đăng lên GitHub Pages khi push lên main
```

## Build trên máy

```
python -m venv .venv
.venv/Scripts/python -m pip install -r requirements.txt
.venv/Scripts/mkdocs serve      # xem tại http://127.0.0.1:8000/mo-hinh-sinh-tts/
.venv/Scripts/mkdocs build --strict
```

## Quy ước khi viết nội dung

- Công thức viết bằng `$...$` và `$$...$$`; KaTeX hiển thị trên trình duyệt.
- Ma trận chỉ đặt trong công thức riêng dòng, mỗi hàng một dòng.
- Số thập phân dùng dấu chấm.
- Đáp án phần "Tự kiểm tra" đặt trong khối `??? note "Đáp án"`.

## Nguồn gốc nội dung

Nội dung các chặng lấy từ báo cáo của Gemini Notebook (39 nguồn trong trang Nguồn tham khảo), đã đối chiếu và sửa theo bài báo gốc. Phần nền tảng toán do Gemini viết theo dàn ý cho trước; các phép tính và tham chiếu chéo đã được kiểm tra lại.
