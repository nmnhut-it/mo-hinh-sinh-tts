# Mô hình sinh và TTS: từ autoencoder đến flow matching

Tài liệu tự học các phương pháp sinh nền tảng và các mô hình tổng hợp tiếng nói (TTS) dẫn đến F5-TTS. Mỗi chặng trình bày ý tưởng chính, hàm mất mát, cách sinh mẫu, điểm khắc phục và hạn chế, kèm nguồn nên đọc.

## Mục tiêu học tập

- Phân tích và so sánh cơ chế của các họ mô hình sinh nền tảng: Autoencoder/VAE, GAN, mô hình tự hồi quy, normalizing flow, diffusion và flow matching.
- Giải thích sự khác biệt giữa normalizing flow rời rạc và continuous normalizing flow huấn luyện bằng flow matching.
- Hiểu vai trò của các kiến trúc mạng nền tảng (Transformer, U-Net, DiT) và các cách biểu diễn âm thanh rời rạc (VQ-VAE, RVQ, HuBERT).
- Nắm tiến trình phát triển của các hệ thống TTS từ Tacotron 2 đến Voicebox, E2 TTS và F5-TTS.
- Giải thích từng thành phần kỹ thuật trong F5-TTS và nguồn gốc của chúng.

## Thứ tự đọc

1. **Nền tảng toán.** Nếu chưa quen định thức, Jacobian hay phân phối xác suất, nên đọc phần này trước:
   [vector và ma trận](toan/01-vector-ma-tran.md),
   [định thức](toan/02-dinh-thuc.md),
   [đạo hàm, gradient và Jacobian](toan/03-dao-ham-jacobian.md),
   [xác suất](toan/04-xac-suat.md),
   [công thức đổi biến](toan/05-doi-bien.md),
   [likelihood, entropy và KL](toan/06-likelihood-entropy-kl.md),
   [phương trình vi phân](toan/07-phuong-trinh-vi-phan.md).
2. **Các mô hình sinh.**
   [Autoencoder và VAE](chang/01-autoencoder-vae.md),
   [GAN](chang/02-gan.md),
   [mô hình tự hồi quy](chang/03-tu-hoi-quy-wavenet.md),
   [normalizing flow](chang/04-normalizing-flow.md),
   [diffusion và CFG](chang/05-diffusion-cfg.md),
   [flow matching](chang/06-flow-matching.md).
3. **Kiến trúc và biểu diễn âm thanh.**
   [Transformer, U-Net, DiT](chang/07-kien-truc.md),
   [token âm thanh](chang/08-token-am-thanh.md).
4. **Các mô hình TTS.**
   [Từ Tacotron 2 đến E2 TTS](chang/09-mo-hinh-tts.md),
   [F5-TTS](chang/10-f5-tts.md),
   [tổng kết](chang/tong-ket.md).

Đầu mỗi chặng có hộp "Toán cần biết trước", chỉ ra các bài toán liên quan.

## Cách tài liệu được soạn

Nội dung các chặng do Gemini Notebook viết từ các nguồn trong trang [Nguồn tham khảo](nguon-tham-khao.md); phần nền tảng toán do Gemini viết theo dàn ý cho trước. Các khẳng định về từng mô hình đã được đối chiếu với bài báo gốc và sửa ở những chỗ sai. Nếu phát hiện lỗi, hãy đối chiếu với bài báo gốc trước khi dùng.
