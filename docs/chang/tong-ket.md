# Tổng kết

F5-TTS kết hợp một phương pháp sinh tối giản với một kiến trúc mạng mạnh: phương pháp huấn luyện flow matching theo đường thẳng (OT path) của Voicebox, cách đệm văn bản bỏ bộ dự đoán độ dài của E2 TTS, kiến trúc DiT với adaLN-zero và vocoder Vocos. Nhờ đó F5-TTS tổng hợp tiếng nói nhanh, chất lượng cao và dễ triển khai.

## Những điểm chính

- **Sự phát triển của mô hình sinh**: Từ VAE (tối ưu cận dưới ELBO), GAN (đối kháng), mô hình tự hồi quy (sinh tuần tự), normalizing flow rời rạc (đổi biến khả nghịch), diffusion (khử nhiễu lặp) đến flow matching (học trường vận tốc của một continuous flow, không cần mô phỏng).
- **Bản chất của flow matching**: Khác với normalizing flow rời rạc (Glow, VITS dùng các lớp khả nghịch), flow matching huấn luyện một continuous normalizing flow (CNF) bằng mạng DiT hoặc U-Net tùy ý thông qua một bài toán hồi quy đơn giản.
- **Điểm mới của E2 TTS và F5-TTS**: Bỏ bộ dự đoán độ dài âm vị bằng cách đệm filler token $\langle F \rangle$, đơn giản hóa toàn bộ quy trình TTS.
- **Đặc trưng của F5-TTS**: Backbone DiT với adaLN-zero, ConvNeXt V2 cho văn bản, log mel-filterbank 100 chiều (24 kHz, hop 256), vocoder Vocos, bộ giải ODE Euler với Sway Sampling.
