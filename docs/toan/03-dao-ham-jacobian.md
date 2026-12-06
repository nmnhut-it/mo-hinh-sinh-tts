# Bài 3. Đạo hàm, gradient và Jacobian

Ở [Bài 2](02-dinh-thuc.md), định thức của một ma trận vuông đo hệ số co giãn diện tích hoặc thể tích của một phép biến đổi tuyến tính. Tuy nhiên, các mạng nơ-ron sâu và các hàm biến đổi trong mô hình sinh đều là các hàm phi tuyến (cong). Khi phóng to đủ gần vào một điểm bất kỳ, một hàm cong trông gần giống như một đường thẳng hoặc một phép biến đổi tuyến tính. Công cụ toán học để tìm ra phép xấp xỉ tuyến tính cục bộ đó là **đạo hàm** (derivative) và tổng quát hơn là **ma trận Jacobian**.

## Đạo hàm một biến

### Trực giác

Xét một hàm số một biến $y = f(x)$. Khi đầu vào $x$ nhích đi một lượng rất nhỏ $\Delta x$, đầu ra $y$ cũng thay đổi một lượng tương ứng $\Delta y = f(x + \Delta x) - f(x)$.

Nếu nhìn vào đồ thị của hàm số, đạo hàm tại điểm $x$ chính là **độ dốc** của đường tiếp tuyến tại điểm đó. Nếu nhìn theo góc độ biến đổi không gian một chiều, đạo hàm là **hệ số co giãn cục bộ**: đầu ra dịch chuyển gấp khoảng bao nhiêu lần so với độ dịch chuyển nhỏ của đầu vào.

### Công thức

Đạo hàm của hàm số $f(x)$ tại điểm $x$, ký hiệu $f'(x)$ hoặc $\frac{df}{dx}$, được định nghĩa là giới hạn của tỉ số biến thiên khi độ dịch chuyển $\Delta x$ tiến về $0$:

$$
f'(x) = \frac{df}{dx} = \lim_{\Delta x \to 0} \frac{f(x + \Delta x) - f(x)}{\Delta x}
$$

Khi $\Delta x$ đủ nhỏ, ta có công thức xấp xỉ tuyến tính:

$$
\Delta y \approx f'(x) \cdot \Delta x
$$

Giải thích ký hiệu:

- $f'(x)$ hoặc $\frac{df}{dx}$: Đạo hàm của $f$ theo biến $x$.
- $\Delta x$: Độ dịch chuyển nhỏ ở đầu vào.
- $\Delta y$: Độ dịch chuyển tương ứng ở đầu ra.

### Ví dụ tính tay

Xét hàm số $f(x) = x^2$. Theo quy tắc đạo hàm lũy thừa, $f'(x) = 2x$. Tại điểm $x = 3$, đạo hàm bằng:

$$
f'(3) = 2 \times 3 = 6
$$

Giá trị $6$ có nghĩa là xung quanh vị trí $x = 3$, nếu dịch $x$ đi một lượng nhỏ thì $f(x)$ sẽ dịch gấp khoảng $6$ lần lượng đó. Kiểm tra bằng cách tăng $x$ thêm $\Delta x = 0.01$ (từ $3$ lên $3.01$):

- Giá trị ban đầu: $f(3) = 3^2 = 9$.
- Giá trị mới: $f(3.01) = (3.01)^2 = 9.0601$.
- Độ dịch chuyển thực tế của đầu ra: $\Delta y = 9.0601 - 9 = 0.0601$.
- Độ dịch chuyển ước lượng bằng đạo hàm: $f'(3) \cdot \Delta x = 6 \times 0.01 = 0.06$.

Hai con số $0.0601$ và $0.06$ gần như trùng khớp. Khi $\Delta x$ càng nhỏ, phép xấp xỉ tuyến tính bằng đạo hàm càng chính xác.

## Đạo hàm riêng và gradient

### Đạo hàm riêng

Trong học máy, một hàm thường nhận đầu vào là một vector gồm nhiều biến số $x = (x_1, x_2, \dots, x_n)^T$ và trả về một số thực duy nhất $y = f(x_1, x_2, \dots, x_n)$, chẳng hạn như hàm mất mát (loss function).

Để đo độ nhạy của đầu ra đối với riêng một biến $x_j$, ta giữ cố định tất cả các biến còn lại như hằng số và tính đạo hàm theo $x_j$. Kết quả thu được gọi là **đạo hàm riêng** (partial derivative), ký hiệu $\frac{\partial f}{\partial x_j}$ (dùng ký hiệu $\partial$ thay cho $d$ để phân biệt với đạo hàm một biến).

### Gradient

Khi gom tất cả các đạo hàm riêng của hàm số $f$ theo từng biến đầu vào thành một vector cột, ta thu được **gradient**, ký hiệu $\nabla_x f(x)$ hoặc $\nabla f(x)$:

$$
\nabla_x f(x) =
\begin{pmatrix}
\frac{\partial f}{\partial x_1} \\
\frac{\partial f}{\partial x_2} \\
\vdots \\
\frac{\partial f}{\partial x_n}
\end{pmatrix}
$$

Giải thích ký hiệu:

- $\nabla$: Ký hiệu toán tử gradient (đọc là nabla).
- $\frac{\partial f}{\partial x_j}$: Đạo hàm riêng của hàm $f$ theo thành phần thứ $j$ của vector $x$.

Về mặt hình học, vector gradient $\nabla_x f(x)$ chỉ theo **hướng mà hàm số $f$ tăng nhanh nhất** tại điểm $x$. Độ dài của vector gradient cho biết tốc độ tăng theo hướng đó.

### Ví dụ tính tay

Xét hàm hai biến $f(x_1, x_2) = x_1^2 + 3 x_1 x_2 + 2 x_2^2$.

Tính từng đạo hàm riêng:

- Đạo hàm riêng theo $x_1$ (coi $x_2$ là hằng số): $\frac{\partial f}{\partial x_1} = 2x_1 + 3x_2$.
- Đạo hàm riêng theo $x_2$ (coi $x_1$ là hằng số): $\frac{\partial f}{\partial x_2} = 3x_1 + 4x_2$.

Tại điểm $x = (1, 2)^T$, thay $x_1 = 1$ và $x_2 = 2$ vào các biểu thức trên:

$$
\frac{\partial f}{\partial x_1}(1, 2) = 2(1) + 3(2) = 8
$$

$$
\frac{\partial f}{\partial x_2}(1, 2) = 3(1) + 4(2) = 11
$$

Vector gradient tại điểm $(1, 2)^T$ là:

$$
\nabla f(1, 2) =
\begin{pmatrix}
8 \\
11
\end{pmatrix}
$$

Kết quả này cho biết tại điểm $(1, 2)^T$, hàm $f$ nhạy với sự thay đổi của $x_2$ (hệ số $11$) hơn so với $x_1$ (hệ số $8$).

### Ứng dụng trong các chặng

- **Chặng 5 (Score-based SDE)**: Hàm score $\nabla_x \log p_t(x)$ là gradient của logarit mật độ xác suất theo biến dữ liệu $x$. Vector này chỉ hướng từ vùng xác suất thấp về vùng có mật độ dữ liệu cao (xem thêm [Bài 7](07-phuong-trinh-vi-phan.md)).

## Quy tắc chuỗi (chain rule)

### Trực giác

Một mạng nơ-ron sâu là chuỗi nhiều hàm lồng vào nhau: đầu ra của lớp trước làm đầu vào cho lớp sau. Nếu lớp thứ nhất khuếch đại độ dịch chuyển lên $3$ lần và lớp thứ hai tiếp tục khuếch đại độ dịch chuyển đó lên $4$ lần, thì cả hai lớp khuếch đại tổng cộng $3 \times 4 = 12$ lần.

### Công thức

Với hàm hợp một biến $y = g(u)$ và $u = h(x)$, đạo hàm của $y$ theo $x$ bằng tích các đạo hàm từng chặng:

$$
\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx}
$$

Trường hợp biến $x$ ảnh hưởng đến $y$ thông qua nhiều nhánh trung gian $u_1, u_2, \dots, u_m$, ta cộng đóng góp của tất cả các nhánh:

$$
\frac{\partial y}{\partial x} = \sum_{k=1}^{m} \frac{\partial y}{\partial u_k} \cdot \frac{\partial u_k}{\partial x}
$$

### Ví dụ tính tay

Cho $u = 2x + 1$ và $y = u^3$. Tính $\frac{dy}{dx}$ tại $x = 1$.

- Tính đạo hàm từng bước: $\frac{du}{dx} = 2$ và $\frac{dy}{du} = 3u^2$.
- Tại $x = 1$, ta có $u = 2(1) + 1 = 3$, nên $\frac{dy}{du} = 3(3^2) = 27$.
- Áp dụng quy tắc chuỗi: $\frac{dy}{dx} = 27 \times 2 = 54$.

Kiểm tra bằng cách khai triển trực tiếp $y = (2x + 1)^3 = 8x^3 + 12x^2 + 6x + 1$. Lấy đạo hàm theo $x$ được $y'(x) = 24x^2 + 24x + 6$. Thay $x = 1$ cho kết quả $24 + 24 + 6 = 54$, trùng khớp hoàn toàn.

## Ma trận Jacobian

### Trực giác

Đạo hàm áp dụng cho hàm từ $1$ số ra $1$ số. Gradient áp dụng cho hàm từ nhiều số ra $1$ số. Khi hàm nhận đầu vào là một vector $n$ chiều $x = (x_1, \dots, x_n)^T$ và trả về đầu ra cũng là một vector $m$ chiều $y = f(x) = (f_1(x), \dots, f_m(x))^T$, ta cần một bảng ghi lại toàn bộ đạo hàm riêng của từng thành phần đầu ra theo từng thành phần đầu vào. Bảng hình chữ nhật đó là **ma trận Jacobian**.

Tại một điểm $x$ cố định, ma trận Jacobian $J_f(x)$ đóng vai trò là **ma trận của phép biến đổi tuyến tính xấp xỉ hàm $f$** xung quanh điểm đó:

$$
f(x + \Delta x) \approx f(x) + J_f(x) \Delta x
$$

Khi $m = n$ (số chiều đầu vào bằng số chiều đầu ra), $J_f(x)$ là một ma trận vuông. Kết hợp với [Bài 2](02-dinh-thuc.md): trị tuyệt đối định thức của ma trận Jacobian $|\det J_f(x)|$ chính là **hệ số co giãn diện tích hoặc thể tích cục bộ** của hàm phi tuyến $f$ tại điểm $x$.

### Công thức

Với hàm vector $f: \mathbb{R}^n \to \mathbb{R}^m$, ma trận Jacobian $J_f(x)$ có kích thước $m \times n$ (số hàng bằng số chiều đầu ra, số cột bằng số chiều đầu vào):

$$
J_f(x) = \frac{\partial f(x)}{\partial x^T} =
\begin{pmatrix}
\frac{\partial f_1}{\partial x_1} & \frac{\partial f_1}{\partial x_2} & \cdots & \frac{\partial f_1}{\partial x_n} \\
\frac{\partial f_2}{\partial x_1} & \frac{\partial f_2}{\partial x_2} & \cdots & \frac{\partial f_2}{\partial x_n} \\
\vdots & \vdots & \ddots & \vdots \\
\frac{\partial f_m}{\partial x_1} & \frac{\partial f_m}{\partial x_2} & \cdots & \frac{\partial f_m}{\partial x_n}
\end{pmatrix}
$$

Giải thích ký hiệu:

- $J_{ij} = \frac{\partial f_i}{\partial x_j}$: Phần tử ở hàng $i$, cột $j$ là đạo hàm riêng của đầu ra thứ $i$ theo đầu vào thứ $j$.
- Hàng thứ $i$ của ma trận Jacobian chính là chuyển vị của vector gradient $\nabla_x f_i(x)$.

### Ví dụ tính tay

Xét hàm $f: \mathbb{R}^2 \to \mathbb{R}^2$ biến vector $(x_1, x_2)^T$ thành vector $(y_1, y_2)^T$:

$$
f_1(x_1, x_2) = x_1^2 + x_2
$$

$$
f_2(x_1, x_2) = 3 x_1 x_2
$$

Tính bốn đạo hàm riêng:

- $\frac{\partial f_1}{\partial x_1} = 2x_1$, $\frac{\partial f_1}{\partial x_2} = 1$.
- $\frac{\partial f_2}{\partial x_1} = 3x_2$, $\frac{\partial f_2}{\partial x_2} = 3x_1$.

Ma trận Jacobian tại điểm $(x_1, x_2)^T$ bất kỳ là:

$$
J_f(x_1, x_2) =
\begin{pmatrix}
2x_1 & 1 \\
3x_2 & 3x_1
\end{pmatrix}
$$

Xét tại điểm $x = (2, 1)^T$. Thay $x_1 = 2$ và $x_2 = 1$ vào ma trận trên:

$$
J_f(2, 1) =
\begin{pmatrix}
4 & 1 \\
3 & 6
\end{pmatrix}
$$

Tính định thức của $J_f(2, 1)$ theo công thức $ad - bc$:

$$
\det J_f(2, 1) = 4 \times 6 - 1 \times 3 = 24 - 3 = 21
$$

Kết quả cho thấy xung quanh điểm $(2, 1)^T$, phép biến đổi phi tuyến $f$ phóng to diện tích của một vùng nhỏ lên khoảng $21$ lần.

### Ứng dụng trong các chặng

- **Chặng 4 (Normalizing Flow)**: Công thức đổi biến $p_X(x) = p_Z(f(x)) \cdot |\det J_f(x)|$ dùng trị tuyệt đối định thức của ma trận Jacobian để hiệu chỉnh mật độ xác suất theo mức độ co giãn thể tích cục bộ của hàm $f$ (xem [Bài 5](05-doi-bien.md)).

## Jacobian của affine coupling layer

### Cấu trúc của affine coupling layer

Trong các mô hình normalizing flow như Real NVP và Glow (Chặng 4), tính định thức của một ma trận Jacobian đầy đủ cỡ lớn tốn rất nhiều phép tính. Để giải quyết vấn đề này, kiến trúc **affine coupling layer** chia vector đầu vào $x \in \mathbb{R}^D$ thành hai phần: phần đầu $x_{1:d}$ và phần sau $x_{d+1:D}$.

Phép biến đổi được định nghĩa như sau:

$$
y_{1:d} = x_{1:d}
$$

$$
y_{d+1:D} = x_{d+1:D} \odot \exp(s(x_{1:d})) + t(x_{1:d})
$$

Trong đó $s(\cdot)$ (hệ số tỉ lệ, scale) và $t(\cdot)$ (độ dịch chuyển, translation) là hai mạng nơ-ron tùy ý chỉ nhận đầu vào là nửa đầu $x_{1:d}$, còn $\odot$ là phép nhân từng phần tử.

### Cấu trúc tam giác của Jacobian

Khi lập ma trận Jacobian của phép biến đổi trên, ta chia bảng đạo hàm riêng thành bốn khối tương ứng với hai phần của đầu vào và đầu ra:

1. Đạo hàm của $y_{1:d}$ theo $x_{1:d}$: vì $y_{1:d} = x_{1:d}$ nên khối này là ma trận đơn vị $I_d$ (đường chéo gồm toàn số $1$).
2. Đạo hàm của $y_{1:d}$ theo $x_{d+1:D}$: vì $y_{1:d}$ không phụ thuộc vào $x_{d+1:D}$ nên toàn bộ khối góc trên bên phải bằng ma trận $0$.
3. Đạo hàm của $y_{d+1:D}$ theo $x_{1:d}$: đây là một khối phức tạp chứa đạo hàm của hai mạng $s$ và $t$, ký hiệu là $M$.
4. Đạo hàm của $y_{d+1:D}$ theo $x_{d+1:D}$: khi lấy đạo hàm riêng theo từng phần tử của $x_{d+1:D}$, thành phần $t(x_{1:d})$ là hằng số nên đạo hàm bằng $0$, còn mỗi phần tử thứ $i$ của $x_{d+1:D}$ chỉ nhân với $\exp(s(x_{1:d})_i)$. Khối này là một ma trận đường chéo $\text{diag}(\exp(s(x_{1:d})))$.

Gom bốn khối lại, ma trận Jacobian có dạng:

$$
J =
\begin{pmatrix}
I_d & 0 \\
M & \text{diag}(\exp(s(x_{1:d})))
\end{pmatrix}
$$

Vì khối góc trên bên phải toàn là số $0$, ma trận Jacobian này là một **ma trận tam giác dưới**. Theo tính chất đã học ở [Bài 2](02-dinh-thuc.md), định thức của ma trận tam giác bằng tích các phần tử trên đường chéo chính, hoàn toàn không phụ thuộc vào khối phức tạp $M$. Nhờ đó, ta không cần tính đạo hàm của hai mạng $s$ và $t$ khi tính định thức.

### Ví dụ tính tay trong không gian 2 chiều

Xét một affine coupling layer 2 chiều biến vector $(x_1, x_2)^T$ thành $(y_1, y_2)^T$. Ở đây $D = 2$ và $d = 1$. Chọn hai hàm đơn giản $s(x_1) = 2x_1$ và $t(x_1) = x_1^2$. Công thức biến đổi là:

$$
y_1 = x_1
$$

$$
y_2 = x_2 \cdot \exp(2x_1) + x_1^2
$$

Tính từng phần tử của ma trận Jacobian:

- Hàng 1: $\frac{\partial y_1}{\partial x_1} = 1$ và $\frac{\partial y_1}{\partial x_2} = 0$.
- Hàng 2: $\frac{\partial y_2}{\partial x_1} = 2x_2 \exp(2x_1) + 2x_1$ và $\frac{\partial y_2}{\partial x_2} = \exp(2x_1)$.

Ma trận Jacobian đầy đủ là:

$$
J(x_1, x_2) =
\begin{pmatrix}
1 & 0 \\
2x_2 \exp(2x_1) + 2x_1 & \exp(2x_1)
\end{pmatrix}
$$

Đây là một ma trận tam giác dưới. Tính định thức bằng cách nhân hai phần tử trên đường chéo chính:

$$
\det J(x_1, x_2) = 1 \times \exp(2x_1) = \exp(2x_1)
$$

Lấy logarit của trị tuyệt đối định thức (lưu ý $\exp(2x_1) > 0$):

$$
\log |\det J(x_1, x_2)| = \log(\exp(2x_1)) = 2x_1 = s(x_1)
$$

Đánh giá tại điểm $x = (1, 3)^T$:

- $\det J(1, 3) = \exp(2 \times 1) = \exp(2) \approx 7.389$.
- $\log |\det J(1, 3)| = 2$.

Kết quả khớp với công thức tổng quát $\log |\det J| = \sum_i s(x_{1:d})_i$ ở Chặng 4.

## Gradient descent và lan truyền ngược

### Gradient descent

Mục tiêu khi huấn luyện mạng nơ-ron là tìm bộ tham số $\theta$ sao cho hàm mất mát $L(\theta)$ đạt giá trị nhỏ nhất. Vì vector gradient $\nabla_\theta L(\theta)$ chỉ hướng làm $L(\theta)$ tăng nhanh nhất, nên muốn giảm hàm mất mát, ta cập nhật tham số đi theo **hướng ngược lại với gradient**. Thuật toán này gọi là **gradient descent** (hạ gradient):

$$
\theta_{\text{mới}} = \theta_{\text{cũ}} - \eta \, \nabla_\theta L(\theta_{\text{cũ}})
$$

Giải thích ký hiệu:

- $\theta$: Vector chứa toàn bộ trọng số và độ lệch (bias) của mạng nơ-ron.
- $\eta$: Tốc độ học (learning rate), là một số dương nhỏ kiểm soát độ dài mỗi bước cập nhật.
- $\nabla_\theta L(\theta)$: Gradient của hàm mất mát theo bộ tham số $\theta$.

### Ý tưởng của lan truyền ngược (backpropagation)

Một mạng nơ-ron sâu gồm hàng chục đến hàng trăm lớp ghép nối tiếp nhau, từ dữ liệu đầu vào $x$, qua các lớp ẩn $h_1, h_2, \dots, h_K$, đến đầu ra dự đoán và cuối cùng là một số thực duy nhất $L$ (giá trị mất mát).

Để chạy thuật toán gradient descent, ta cần tính đạo hàm riêng của hàm mất mát $L$ theo từng tham số ở mọi lớp. **Lan truyền ngược** (backpropagation) là cách áp dụng **quy tắc chuỗi** có hệ thống từ cuối mạng ngược về đầu mạng:

1. **Lan truyền thuận (forward pass)**: Đưa dữ liệu qua từng lớp từ đầu đến cuối để tính đầu ra và giá trị mất mát $L$, đồng thời lưu lại các giá trị trung gian ở mỗi lớp.
2. **Lan truyền ngược (backward pass)**: Bắt đầu từ cuối mạng với $\frac{\partial L}{\partial L} = 1$. Tại mỗi lớp, nhận tín hiệu gradient truyền từ lớp phía sau về, nhân với đạo hàm cục bộ của lớp hiện tại theo quy tắc chuỗi để tính ra gradient của các tham số tại lớp đó và gradient truyền tiếp về lớp phía trước.

Nhờ tái sử dụng kết quả trung gian từ sau ra trước, lan truyền ngược tính được gradient cho hàng triệu tham số chỉ trong một lượt duyệt ngược.

### Ứng dụng trong các chặng

- **Mọi chặng**: Mọi mô hình học sâu (VAE, GAN, WaveNet, normalizing flow, diffusion, flow matching, DiT) đều được huấn luyện bằng các biến thể của gradient descent kết hợp lan truyền ngược trên hàm mất mát tương ứng.
- **Chặng 1 (VAE)**: Khi lấy mẫu ngẫu nhiên $z \sim q_\phi(z|x)$, bước chọn ngẫu nhiên không có đạo hàm nên làm đứt chuỗi lan truyền ngược về mạng Encoder. Kỹ thuật tái tham số hóa $z = \mu_\phi(x) + \sigma_\phi(x) \odot \epsilon$ chuyển yếu tố ngẫu nhiên sang biến $\epsilon$ độc lập, nhờ đó gradient từ Decoder đi qua $\mu_\phi(x)$ và $\sigma_\phi(x)$ về được Encoder.

## Tự kiểm tra

1. Cho hàm số $f(x) = x^3$. Tính đạo hàm $f'(2)$ và ước lượng độ dịch chuyển của $f(x)$ khi $x$ tăng từ $2$ lên $2.02$.

??? note "Đáp án"
    - Đạo hàm của $f(x) = x^3$ là $f'(x) = 3x^2$.
    - Tại $x = 2$, $f'(2) = 3 \times 2^2 = 12$.
    - Khi $\Delta x = 0.02$, độ dịch chuyển ước lượng là $\Delta y \approx f'(2) \cdot \Delta x = 12 \times 0.02 = 0.24$. Giá trị thực tế là $2.02^3 - 2^3 = 8.242408 - 8 = 0.242408$.

2. Tính vector gradient của hàm số $g(x_1, x_2) = 4x_1^2 - 2x_1 x_2 + 5x_2$ tại điểm $(x_1, x_2)^T = (1, -1)^T$.

??? note "Đáp án"
    - Đạo hàm riêng theo $x_1$: $\frac{\partial g}{\partial x_1} = 8x_1 - 2x_2$. Thay $(1, -1)$ được $8(1) - 2(-1) = 10$.
    - Đạo hàm riêng theo $x_2$: $\frac{\partial g}{\partial x_2} = -2x_1 + 5$. Thay $(1, -1)$ được $-2(1) + 5 = 3$.
    - Vector gradient là:

    $$
    \nabla g(1, -1) =
    \begin{pmatrix}
    10 \\
    3
    \end{pmatrix}
    $$

3. Cho hàm biến đổi $f: \mathbb{R}^2 \to \mathbb{R}^2$ xác định bởi $f_1(x_1, x_2) = x_1 + 2x_2$ và $f_2(x_1, x_2) = x_1 x_2^2$. Viết ma trận Jacobian $J_f(x_1, x_2)$ và tính định thức của ma trận này tại điểm $(3, 1)^T$.

??? note "Đáp án"
    - Các đạo hàm riêng: $\frac{\partial f_1}{\partial x_1} = 1$, $\frac{\partial f_1}{\partial x_2} = 2$, $\frac{\partial f_2}{\partial x_1} = x_2^2$, $\frac{\partial f_2}{\partial x_2} = 2x_1 x_2$.
    - Ma trận Jacobian:

    $$
    J_f(x_1, x_2) =
    \begin{pmatrix}
    1 & 2 \\
    x_2^2 & 2x_1 x_2
    \end{pmatrix}
    $$

    - Thay $x_1 = 3$ và $x_2 = 1$:

    $$
    J_f(3, 1) =
    \begin{pmatrix}
    1 & 2 \\
    1 & 6
    \end{pmatrix}
    $$

    - Định thức: $\det J_f(3, 1) = 1 \times 6 - 2 \times 1 = 4$.

4. Vì sao kiến trúc affine coupling layer trong Real NVP và Glow giữ nguyên nửa đầu $x_{1:d}$ và chỉ biến đổi nửa sau $x_{d+1:D}$ dựa trên $x_{1:d}$?

??? note "Đáp án"
    Cách chia đôi và giữ nguyên nửa đầu làm cho khối góc trên bên phải của ma trận Jacobian bằng $0$, biến ma trận Jacobian thành ma trận tam giác dưới. Nhờ đó, định thức của Jacobian bằng tích các phần tử trên đường chéo chính mà không cần tính đạo hàm của hai mạng phức tạp $s(x_{1:d})$ và $t(x_{1:d})$.
