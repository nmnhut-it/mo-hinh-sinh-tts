# Chặng 9: Tiến trình phát triển các mô hình Text-to-Speech (TTS)

## Tacotron 2

Mô hình tự hồi quy chuyển văn bản thành mel-spectrogram, sau đó dùng WaveNet làm vocoder để tạo dạng sóng.

## FastSpeech 2

Mô hình TTS phi tự hồi quy (non-autoregressive), giải quyết bài toán ánh xạ một-nhiều (one-to-many) bằng bộ dự đoán biến thiên (variance adaptor) gồm độ dài âm vị (duration), cao độ (pitch) và năng lượng (energy). Mô hình dùng công cụ MFA (Montreal Forced Aligner) bên ngoài để lấy độ dài âm vị.

## Glow-TTS

Dùng **normalizing flow rời rạc** kết hợp thuật toán **Monotonic Alignment Search (MAS)** để tự tìm căn chỉnh tối ưu giữa chuỗi văn bản và các khung âm thanh mà không cần công cụ căn chỉnh hay mô hình teacher bên ngoài.

## HiFi-GAN

Vocoder dạng GAN, nhanh và chất lượng cao nhờ phối hợp Multi-Period Discriminator (MPD) và Multi-Scale Discriminator (MSD).

## VITS

Mô hình TTS end-to-end kết hợp VAE có điều kiện, normalizing flow rời rạc cho phân phối prior, MAS để căn chỉnh và bộ discriminator của HiFi-GAN.

## Grad-TTS

Dùng diffusion dạng score-based để biến nhiễu Gaussian thành mel-spectrogram; vẫn dùng MAS để căn chỉnh độ dài.

## Matcha-TTS

Mô hình TTS dựa trên flow matching. Decoder của Matcha-TTS là mạng U-Net 1D có các khối Transformer. Mô hình vẫn dùng MAS và bộ dự đoán độ dài âm vị (duration predictor).

## AudioLM

Sinh âm thanh theo kiểu mô hình ngôn ngữ, kết hợp token ngữ nghĩa (từ w2v-BERT) và token âm học (từ SoundStream) theo nhiều tầng tự hồi quy.

## Voicebox

Mô hình TTS đa nhiệm dùng flow matching với đường đi OT, huấn luyện bằng nhiệm vụ điền khuyết tiếng nói (speech infilling). **Voicebox vẫn dùng mô hình dự đoán độ dài âm vị (duration predictor) và căn chỉnh âm vị theo từng khung (forced alignment)**.

## E2 TTS (Embarrassingly Easy TTS)

**E2 TTS bỏ hẳn mô hình dự đoán độ dài âm vị và bỏ căn chỉnh forced alignment.** Thay vào đó, mô hình đệm chuỗi ký tự bằng các token lấp đầy (filler token $\langle F \rangle$) cho đến khi bằng đúng số khung mel-spectrogram cần sinh, đơn giản hóa tối đa quy trình TTS.

**Nguồn nên đọc**: *A Survey on Neural Speech Synthesis*, Tan và cộng sự (2021), cùng bài gốc của từng mô hình trong [Nguồn tham khảo](../nguon-tham-khao.md).
