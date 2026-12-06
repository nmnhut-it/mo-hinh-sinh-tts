# Chặng 8: Mã hóa và token hóa âm thanh (VQ-VAE, RVQ, SoundStream, EnCodec, HuBERT)

!!! tip "Toán cần biết trước"
    [Vector và ma trận](../toan/01-vector-ma-tran.md) (khoảng cách giữa hai vector).

## VQ-VAE (Vector Quantized VAE)

- Thay vì dùng không gian ẩn liên tục, VQ-VAE chuyển không gian ẩn thành các biểu diễn rời rạc (discrete token) bằng lượng tử hóa vector (vector quantization).
- Encoder tạo ra vector liên tục $z_e(x)$, sau đó tìm phần tử gần nhất $e_k$ trong một bảng mã (codebook) $e \in \mathbb{R}^{K \times D}$:

$$
z_q(x) = \arg\min_{e_i} \|z_e(x) - e_i\|
$$

- Hàm mất mát có thêm các thành phần codebook loss và commitment loss để học bảng mã.

## RVQ (Residual Vector Quantization)

- Thay vì dùng một bảng mã duy nhất (phải rất lớn mới đủ chính xác), RVQ lượng tử hóa theo nhiều tầng nối tiếp. Tầng sau lượng tử hóa phần dư (residual) mà tầng trước chưa biểu diễn được:

$$
y = \sum_{i=1}^{N_q} Q_i(\text{residual}_{i-1})
$$

- Cách này nén âm thanh hiệu quả với bảng mã nhỏ ở mỗi tầng.

## SoundStream và EnCodec

- Là các **neural audio codec** dùng kiến trúc Encoder-Decoder kết hợp RVQ.
- Huấn luyện end-to-end với kỹ thuật **quantizer dropout** (ngẫu nhiên bỏ bớt một số tầng lượng tử hóa khi huấn luyện để một mô hình chạy được ở nhiều mức bitrate) và mất mát đối kháng (GAN loss) để tạo dạng sóng chân thực.

## HuBERT (Hidden-Unit BERT)

- Mô hình học biểu diễn tiếng nói tự giám sát (self-supervised speech representation learning).
- HuBERT dùng thuật toán K-means phân cụm các đặc trưng âm thanh (đặc trưng MFCC ở vòng đầu, đặc trưng ẩn của chính mô hình ở các vòng sau) để tạo nhãn rời rạc (hidden unit), rồi huấn luyện mô hình dự đoán nhãn cụm của các đoạn âm thanh bị che (giống MLM của BERT).
- **Đặc điểm**: Token của HuBERT mang nhiều thông tin ngữ nghĩa (semantic) và ít thông tin về giọng người nói hơn các token âm học (acoustic token).
- **Nguồn nên đọc**: *Neural Discrete Representation Learning*, van den Oord và cộng sự (2017); *SoundStream: An End-to-End Neural Audio Codec*, Zeghidour và cộng sự (2021); *High Fidelity Neural Audio Compression* (EnCodec), Défossez và cộng sự (2022); *HuBERT*, Hsu và cộng sự (2021). Xem [Nguồn tham khảo](../nguon-tham-khao.md).
