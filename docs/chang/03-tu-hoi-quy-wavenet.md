# Chặng 3: Mô hình tự hồi quy (WaveNet)

!!! tip "Toán cần biết trước"
    [Xác suất](../toan/04-xac-suat.md), [Likelihood, entropy và KL](../toan/06-likelihood-entropy-kl.md).

## Mô hình tự hồi quy (autoregressive model)

- **Ý tưởng chính**: Biến bài toán sinh dữ liệu nhiều chiều thành chuỗi các dự đoán có điều kiện nối tiếp nhau. Xác suất của mẫu hiện tại phụ thuộc vào tất cả các mẫu đã xuất hiện trước đó.

$$
p(x) = \prod_{t=1}^T p(x_t \mid x_1, x_2, \dots, x_{t-1})
$$

- **Hình ảnh trực giác**: Như việc xếp gạch theo hàng: viên gạch tiếp theo phải đặt dựa trên vị trí của tất cả các viên gạch đã xếp trước đó.

## WaveNet

- **Ý tưởng chính**: Áp dụng mô hình tự hồi quy trực tiếp lên dạng sóng âm thanh thô (raw waveform). WaveNet dùng tích chập nhân quả giãn (dilated causal convolution) để tăng vùng tiếp nhận (receptive field) theo cấp số nhân mà không làm tăng quá nhiều tham số.
- **Hàm mất mát (negative log-likelihood, NLL)**:

$$
L_{NLL}(\theta) = -\sum_{t=1}^{T} \log p(x_t \mid x_{<t}; \theta)
$$

*Giải thích ký hiệu*:

- $x_t$: Mẫu biên độ âm thanh tại thời điểm $t$.
- $x_{<t}$: Tất cả các mẫu âm thanh trước đó $(x_1, \dots, x_{t-1})$.
- $\theta$: Các tham số của mạng WaveNet.

- **Sinh mẫu khi suy luận**: Sinh tuần tự từng mẫu âm thanh (sample-by-sample). Để tạo 1 giây âm thanh 24 kHz, mô hình phải thực hiện 24.000 lượt dự đoán nối tiếp nhau.
- **Khắc phục và hạn chế**: WaveNet khắc phục sự kém tự nhiên của các hệ thống ghép nối âm thanh truyền thống, tạo ra tiếng nói rất tự nhiên. Hạn chế lớn nhất là sinh mẫu rất chậm và không song song hóa được quá trình suy luận trên GPU.
- **Nguồn nên đọc**: *Flow-based Deep Generative Models* (Lil'Log, mục về mô hình tự hồi quy); *WaveNet: A Generative Model for Raw Audio*, van den Oord và cộng sự (2016). Xem [Nguồn tham khảo](../nguon-tham-khao.md).
