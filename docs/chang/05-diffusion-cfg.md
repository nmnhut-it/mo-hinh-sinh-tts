# Chặng 5: Diffusion và Classifier-Free Guidance

!!! tip "Toán cần biết trước"
    [Xác suất](../toan/04-xac-suat.md), [Phương trình vi phân](../toan/07-phuong-trinh-vi-phan.md).

## Diffusion (DDPM, DDIM, score-based SDE)

- **Ý tưởng chính**: Tiến trình thuận (forward process) phá hủy dữ liệu bằng cách thêm dần nhiễu Gaussian qua nhiều bước $t$. Mô hình học tiến trình ngược (reverse process) để đoán và loại bỏ nhiễu, từ đó khôi phục dữ liệu từ nhiễu thuần túy.
- **Hình ảnh trực giác**: Giọt mực nhỏ vào nước khuếch tán dần cho đến khi tan hết (tiến trình thuận). Tiến trình ngược giống như phát ngược đoạn phim để các phân tử mực gom lại thành giọt ban đầu.
- **Hàm mất mát DDPM ($L_{simple}$)**:

$$
L_{simple}(\theta) = \mathbb{E}_{t, x_0, \epsilon} \left[ \|\epsilon - \epsilon_\theta(x_t, t)\|^2 \right]
$$

*Giải thích ký hiệu*:

- $x_t = \sqrt{\bar{\alpha}_t}\,x_0 + \sqrt{1 - \bar{\alpha}_t}\,\epsilon$: Mẫu bị làm nhiễu tại bước $t$.
- $\epsilon \sim \mathcal{N}(0, I)$: Nhiễu Gaussian thực sự được thêm vào.
- $\epsilon_\theta(x_t, t)$: Mạng nơ-ron (thường là U-Net) dự đoán lượng nhiễu có trong $x_t$.

**Các biến thể**:

- **DDIM (Denoising Diffusion Implicit Models)**: Thay tiến trình Markov bằng quy trình phi Markov, cho phép bỏ qua nhiều bước khi suy luận, giảm số bước lấy mẫu từ 1000 xuống còn khoảng 10 đến 50 bước.
- **Score-based SDE**: Biểu diễn khuếch tán dưới dạng phương trình vi phân ngẫu nhiên (SDE) liên tục theo thời gian, dùng hàm score $\nabla_x \log p_t(x)$ và liên kết với probability flow ODE.

## Classifier-Free Guidance (CFG)

- **Ý tưởng chính**: Để điều khiển mô hình sinh dữ liệu theo điều kiện $y$ (ví dụ văn bản) mà không cần huấn luyện một mạng phân loại (classifier) riêng, ta huấn luyện chung một mạng vừa có điều kiện $y$, vừa thỉnh thoảng bỏ điều kiện (gán $y = \emptyset$).
- **Công thức hiệu chỉnh nhiễu khi lấy mẫu**:

$$
\tilde{\epsilon}_\theta(x_t, t, y) = \epsilon_\theta(x_t, t, \emptyset) + s \cdot \left( \epsilon_\theta(x_t, t, y) - \epsilon_\theta(x_t, t, \emptyset) \right)
$$

*Giải thích ký hiệu*:

- $\epsilon_\theta(x_t, t, \emptyset)$: Nhiễu dự đoán không điều kiện.
- $\epsilon_\theta(x_t, t, y)$: Nhiễu dự đoán có điều kiện.
- $s > 1$: Hệ số hướng dẫn (guidance scale). Hệ số $s$ càng lớn thì mẫu sinh ra càng bám sát điều kiện $y$, nhưng độ đa dạng giảm.

- **Sinh mẫu khi suy luận**: Lấy mẫu $x_T \sim \mathcal{N}(0, I)$, khử nhiễu lặp qua $T$ bước với nhiễu đã hiệu chỉnh $\tilde{\epsilon}_\theta$. Mỗi bước phải chạy mạng hai lần (có và không có điều kiện).
- **Khắc phục và hạn chế**: Diffusion tạo mẫu chất lượng rất cao, huấn luyện ổn định và giảm đáng kể hiện tượng sụp mode so với GAN. Hạn chế còn lại là lấy mẫu cần nhiều bước tính nối tiếp nhau, làm chậm suy luận.
- **Nguồn nên đọc**: *What are Diffusion Models?* (Lil'Log); *Denoising Diffusion Probabilistic Models*, Ho và cộng sự (2020); *Classifier-Free Diffusion Guidance*, Ho và Salimans (2022). Xem [Nguồn tham khảo](../nguon-tham-khao.md).
