# Chặng 10: Kiến trúc và cơ chế của F5-TTS

Đến đây đã có đủ nền tảng để hiểu **F5-TTS** (A Fairytaler that Fakes Fluent and Faithful Speech with Flow Matching, Chen và cộng sự, ACL 2025), một mô hình TTS phi tự hồi quy dựa trên flow matching.

## Nguồn gốc từng thành phần của F5-TTS

- **(a) Cách xử lý văn bản và độ dài âm thanh**: Kế thừa trực tiếp từ **E2 TTS**. F5-TTS không có bộ dự đoán độ dài âm vị (duration predictor) và không dùng căn chỉnh âm vị theo khung (forced alignment, MAS) như Voicebox hay Matcha-TTS. Mô hình đệm chuỗi ký tự bằng các filler token $\langle F \rangle$ cho bằng số khung âm thanh cần sinh; tổng độ dài được ước lượng theo tỉ lệ số ký tự giữa văn bản cần đọc và văn bản của đoạn âm thanh mẫu.
- **(b) Vocoder và đặc trưng âm thanh**: F5-TTS **không dùng HiFi-GAN** mà dùng **vocoder Vocos** đã huấn luyện sẵn. Đặc trưng là **log mel-filterbank 100 chiều**, tần số lấy mẫu 24 kHz, hop length 256.
- **(c) Xử lý chuỗi văn bản và mã hóa vị trí**: Các khối **ConvNeXt V2** tinh chỉnh chuỗi ký tự trước khi ghép (concatenate) với đặc trưng tiếng nói, giúp văn bản dễ căn chỉnh với tiếng nói. Vị trí được mã hóa bằng sinusoidal embedding cho thời điểm $t$, convolutional position embedding và RoPE (rotary position embedding).
- **(d) Nhiệm vụ huấn luyện**: Điền khuyết tiếng nói (**speech infilling**, che ngẫu nhiên từ 70% đến 100% số khung mel) được kế thừa từ **Voicebox** và **E2 TTS**.
- **(e) Backbone và suy luận**: F5-TTS **bỏ các kết nối tắt kiểu U-Net** của Voicebox và E2 TTS, dùng **DiT (Diffusion Transformer)** với cơ chế **adaLN-zero** nhận thời điểm $t$. Khi suy luận, F5-TTS dùng Classifier-Free Guidance (CFG), cách chọn mốc thời gian Sway Sampling và bộ giải ODE Euler, với 32 bước mặc định (16 bước ở chế độ nhanh).
- **Nguồn nên đọc**: *F5-TTS: A Fairytaler that Fakes Fluent and Faithful Speech with Flow Matching*, Chen và cộng sự (2024). Xem [Nguồn tham khảo](../nguon-tham-khao.md).
