# Chặng 6: Flow Matching và Rectified Flow

!!! tip "Toán cần biết trước"
    [Phương trình vi phân](../toan/07-phuong-trinh-vi-phan.md), [Công thức đổi biến](../toan/05-doi-bien.md).

## Flow Matching (FM)

- **Ý tưởng chính**: Flow Matching là phương pháp huấn luyện một continuous normalizing flow (CNF) mà không cần mô phỏng (simulation-free). Thay vì dự đoán nhiễu như diffusion, Flow Matching định nghĩa một đường đi xác suất (probability path) từ nhiễu $p_0$ đến dữ liệu $p_1$ và học một trường vận tốc (velocity field) $v_\theta(t, x)$ để dẫn các điểm di chuyển dọc theo đường đi đó.
- **Hình ảnh trực giác**: Hình dung việc vẽ các mũi tên chỉ hướng và tốc độ cho một đám mây hạt bụi (nhiễu) để chúng đi theo đường thẳng ngắn nhất, tụ lại thành một bức ảnh hoàn chỉnh (dữ liệu).
- **Hàm mất mát Conditional Flow Matching (CFM)**:

$$
L_{CFM}(\theta) = \mathbb{E}_{t, x_0, x_1} \left[ \|v_\theta(t, x_t) - u_t(x_t \mid x_0, x_1)\|^2 \right]
$$

*Giải thích ký hiệu*:

- $t \sim U[0, 1]$: Thời điểm lấy ngẫu nhiên đều trong khoảng từ 0 đến 1.
- $x_0 \sim \mathcal{N}(0, I)$: Mẫu nhiễu nguồn; $x_1 \sim q(x_1)$: Mẫu dữ liệu thật.
- Đường đi optimal transport (OT path): $x_t = (1 - (1 - \sigma_{min})t)\,x_0 + t\, x_1$.
- Vận tốc mục tiêu theo đường thẳng: $u_t(x_t \mid x_0, x_1) = x_1 - (1 - \sigma_{min})\,x_0$.
- $v_\theta(t, x_t)$: Mạng nơ-ron dự đoán vận tốc tại vị trí $x_t$ và thời điểm $t$.

F5-TTS dùng dạng đơn giản nhất với $\sigma_{min} = 0$: $x_t = (1-t)\,x_0 + t\,x_1$ và vận tốc mục tiêu $x_1 - x_0$.

## Rectified Flow (reflow)

- **Ý tưởng chính**: Quy trình làm thẳng quỹ đạo (reflow). Ghép lại các cặp điểm nguồn và điểm đích do chính dòng chảy đã học sinh ra, rồi huấn luyện lại trên các cặp đó; quỹ đạo trở nên thẳng hơn sau mỗi lần.
- **Ưu điểm**: Quỹ đạo càng gần đường thẳng thì càng cần ít bước giải ODE; khi gần như thẳng, có thể sinh mẫu chỉ với một bước Euler.

## Quan hệ giữa normalizing flow rời rạc và flow matching

- **Normalizing flow rời rạc (Glow-TTS, VITS)**: Chồng các lớp khả nghịch rời rạc (coupling layer), huấn luyện bằng cách tối ưu trực tiếp log-likelihood qua công thức đổi biến. Cấu trúc mạng bị hạn chế vì phải khả nghịch và có Jacobian dễ tính.
- **Continuous normalizing flow huấn luyện bằng Flow Matching (Voicebox, E2 TTS, F5-TTS)**: Định nghĩa phép biến đổi qua phương trình vi phân thường (ODE) $\frac{dx_t}{dt} = v_\theta(t, x_t)$. Huấn luyện không cần mô phỏng, chỉ là bài toán hồi quy (regression) trường vận tốc. Mạng $v_\theta$ có thể dùng kiến trúc tùy ý (Transformer, U-Net) mà không cần lớp khả nghịch.
- **Điểm chung**: Cả hai đều là ánh xạ một-một từ phân phối nhiễu sang dữ liệu.
- **Khắc phục và hạn chế**: Flow Matching với đường thẳng (OT path) cần ít bước lấy mẫu hơn nhiều so với diffusion (F5-TTS dùng 32 bước mặc định, 16 bước ở chế độ nhanh), huấn luyện nhanh và ổn định. Hạn chế là vẫn phải giải ODE khi suy luận.
- **Nguồn nên đọc**: *An introduction to Flow Matching* (Cambridge MLG Blog); *Flow Matching for Generative Modeling*, Lipman và cộng sự (2022); *Flow Straight and Fast: Learning to Generate and Transfer Data with Rectified Flow*, Liu và cộng sự (2022); *Flow Matching Guide and Code*, Lipman và cộng sự (2024). Xem [Nguồn tham khảo](../nguon-tham-khao.md).
