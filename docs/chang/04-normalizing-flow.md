# Chặng 4: Normalizing Flow (Real NVP, Glow)

!!! tip "Toán cần biết trước"
    Chặng này dùng nhiều toán nhất. Nên đọc trước [Định thức](../toan/02-dinh-thuc.md), [Đạo hàm, gradient và Jacobian](../toan/03-dao-ham-jacobian.md) và [Công thức đổi biến](../toan/05-doi-bien.md).

## Normalizing Flow

- **Ý tưởng chính**: Biến đổi một phân phối xác suất đơn giản $p_Z(z)$ (như Gaussian) thành một phân phối phức tạp $p_X(x)$ thông qua một chuỗi các hàm biến đổi khả nghịch (invertible) và khả vi $f = f_1 \circ f_2 \circ \dots \circ f_K$.
- **Hình ảnh trực giác**: Giống như nặn một khối đất sét hình cầu thành một bức tượng phức tạp qua nhiều bước uốn nắn khả nghịch. Lúc nào cũng có thể làm ngược lại chính xác từng bước để đưa bức tượng về khối cầu ban đầu.
- **Công thức đổi biến (change of variables) và hàm mất mát**:

$$
p_X(x) = p_Z(f(x)) \cdot \left| \det J_f(x) \right|
$$

$$
L(D) = -\frac{1}{|D|} \sum_{x \in D} \left( \log p_Z(f(x)) + \log \left| \det J_f(x) \right| \right)
$$

*Giải thích ký hiệu*:

- $f(x)$: Hàm biến đổi khả nghịch từ dữ liệu $x$ sang biến ẩn $z$.
- $J_f(x) = \frac{\partial f(x)}{\partial x^T}$: Ma trận Jacobian chứa các đạo hàm riêng cấp 1 của $f$.
- $|\det J_f(x)|$: Trị tuyệt đối định thức của ma trận Jacobian, thể hiện mức thay đổi thể tích không gian khi biến đổi.
- $D$: Tập dữ liệu huấn luyện; $|D|$ là số mẫu trong tập.

## Coupling layer (Real NVP và Glow)

Để tính định thức Jacobian $\det J_f(x)$ nhanh, Real NVP và Glow dùng cấu trúc **affine coupling layer**. Đầu vào $x$ có $D$ chiều được chia thành hai phần: $x_{1:d}$ và $x_{d+1:D}$.

$$
y_{1:d} = x_{1:d}
$$

$$
y_{d+1:D} = x_{d+1:D} \odot \exp(s(x_{1:d})) + t(x_{1:d})
$$

- **Ma trận Jacobian của phép biến đổi này**: có dạng tam giác dưới. Định thức của ma trận tam giác bằng tích các phần tử trên đường chéo chính. Các phần tử trên đường chéo chính là $1$ (với phần giữ nguyên) và $\exp(s(x_{1:d}))$, nên định thức Jacobian bằng tích các $\exp(s)$. Khi lấy log, **log của định thức bằng tổng các $s$**:

$$
\log |\det J| = \sum_{i} s(x_{1:d})_i
$$

- **Sinh mẫu khi suy luận**: Lấy mẫu $z \sim \mathcal{N}(0, I)$, rồi tính ngược $x = f^{-1}(z)$. Quá trình này song song hoàn toàn và rất nhanh.
- **Khắc phục và hạn chế**: Normalizing Flow tối ưu trực tiếp log-likelihood chính xác (exact likelihood) và sinh mẫu song song. Hạn chế là kiến trúc mạng bị ràng buộc chặt bởi tính khả nghịch, cần rất nhiều tầng và tham số để học được dữ liệu phức tạp.
- **Nguồn nên đọc**: *Flow-based Deep Generative Models* (Lil'Log); *Density estimation using Real NVP*, Dinh và cộng sự (2016); *Glow: Generative Flow with Invertible 1x1 Convolutions*, Kingma và Dhariwal (2018). Xem [Nguồn tham khảo](../nguon-tham-khao.md).
