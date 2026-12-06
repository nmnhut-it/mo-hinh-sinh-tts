# Bài 5. Công thức đổi biến cho mật độ

Ở [Bài 4](04-xac-suat.md), một biến ngẫu nhiên liên tục được mô tả bởi hàm mật độ xác suất $p_Z(z)$ và xác suất rơi vào một vùng bằng diện tích hoặc thể tích dưới đường cong mật độ trên vùng đó. Khi đưa biến ngẫu nhiên qua một phép biến đổi $x = g(z)$ (hoặc đi theo chiều ngược lại $z = f(x)$), không gian bị kéo giãn hoặc nén lại. **Công thức đổi biến cho mật độ** (change of variables formula) cho biết cách tính hàm mật độ mới $p_X(x)$ sao cho tổng xác suất vẫn bằng $1$.

## Trường hợp một chiều

### Trực giác từ ví dụ kéo giãn

Xét biến ngẫu nhiên $Z$ tuân theo phân phối đều trên đoạn $[0, 1]$, ký hiệu $Z \sim U[0, 1]$. Hàm mật độ của $Z$ là:

$$
p_Z(z) = 1 \quad \text{với } z \in [0, 1]
$$

Bây giờ nhân đôi giá trị của $Z$ để tạo ra biến ngẫu nhiên mới $X = 2Z$. Khi $Z$ nằm đều trong $[0, 1]$, biến $X$ nằm đều trong đoạn $[0, 2]$.

Chiều dài đoạn chứa $X$ tăng gấp $2$ lần (từ độ dài $1$ thành độ dài $2$). Vì tổng diện tích dưới đường cong mật độ của $X$ bắt buộc phải bằng $1$, chiều cao của hàm mật độ phải giảm đi một nửa:

$$
p_X(x) = \frac{1}{2} \quad \text{với } x \in [0, 2]
$$

Nếu xét theo chiều ngược lại từ $x$ về $z$, ta có hàm biến đổi $z = f(x) = \frac{1}{2}x$. Đạo hàm của $f$ là $f'(x) = \frac{1}{2}$. Khi đó:

$$
p_X(x) = p_Z(f(x)) \cdot |f'(x)| = 1 \cdot \frac{1}{2} = \frac{1}{2}
$$

Nói cách khác, không gian bị kéo giãn bao nhiêu lần thì mật độ xác suất giảm đi bấy nhiêu lần.

### Dẫn công thức bằng bảo toàn xác suất

Xét một biến đổi khả nghịch (invertible) và khả vi (differentiable) $z = f(x)$ đưa điểm $x$ ở không gian dữ liệu sang điểm $z$ ở không gian ẩn.

Lấy một khoảng rất nhỏ quanh $x$ có độ dài $\Delta x > 0$, từ $x$ đến $x + \Delta x$. Qua hàm $f$, khoảng này biến thành một khoảng nhỏ quanh $z = f(x)$ có độ dài $\Delta z > 0$.

Xác suất để biến ngẫu nhiên $X$ rơi vào khoảng nhỏ độ dài $\Delta x$ phải bằng đúng xác suất để biến ngẫu nhiên $Z$ rơi vào khoảng ảnh độ dài $\Delta z$:

$$
P(X \in [x, x + \Delta x]) = P(Z \in [z, z + \Delta z])
$$

Khi $\Delta x$ rất nhỏ, hàm mật độ gần như không đổi trên từng khoảng, nên xác suất xấp xỉ bằng mật độ nhân độ dài khoảng:

$$
p_X(x) \cdot \Delta x \approx p_Z(z) \cdot \Delta z
$$

Chia cả hai vế cho $\Delta x$ rồi cho $\Delta x \to 0$:

$$
p_X(x) = p_Z(z) \cdot \lim_{\Delta x \to 0} \frac{\Delta z}{\Delta x}
$$

Theo định nghĩa đạo hàm ở [Bài 3](03-dao-ham-jacobian.md), tỉ số $\frac{\Delta z}{\Delta x}$ tiến tới $|f'(x)|$. Dấu trị tuyệt đối xuất hiện vì độ dài khoảng $\Delta z$ và $\Delta x$ luôn dương, ngay cả khi hàm $f$ nghịch biến (có đạo hàm $f'(x) < 0$).

Thay $z = f(x)$ vào biểu thức trên, ta thu được công thức đổi biến một chiều:

$$
p_X(x) = p_Z(f(x)) \cdot |f'(x)|
$$

Giải thích ký hiệu:

- $p_X(x)$: Hàm mật độ xác suất của biến ngẫu nhiên $X$ tại điểm $x$.
- $p_Z(z)$: Hàm mật độ xác suất của biến ngẫu nhiên $Z$ tại điểm $z = f(x)$.
- $f(x)$: Hàm biến đổi khả nghịch đi từ $x$ sang $z$.
- $|f'(x)|$: Trị tuyệt đối đạo hàm của $f$ tại $x$, đo hệ số co giãn độ dài cục bộ.

### Ví dụ tính tay một chiều

Giả sử $Z \sim U[0, 1]$ nên $p_Z(z) = 1$ với $z \in [0, 1]$ và $p_Z(z) = 0$ ở ngoài đoạn này. Xét phép biến đổi ngược chiều từ $x$ sang $z$:

$$
z = f(x) = 3 - 2x
$$

Tính hàm mật độ $p_X(x)$ theo các bước sau:

1. **Tìm miền giá trị của $x$**: Điều kiện $0 \le z \le 1$ tương đương với $0 \le 3 - 2x \le 1$, giải ra được $1 \le x \le 1.5$.
2. **Tính đạo hàm**: $f'(x) = -2$, suy ra $|f'(x)| = |-2| = 2$.
3. **Áp dụng công thức đổi biến**: Với $x \in [1, 1.5]$, ta có $p_Z(f(x)) = 1$, nên:

$$
p_X(x) = 1 \times 2 = 2
$$

Kiểm tra lại kết quả: đoạn $[1, 1.5]$ có độ dài $1.5 - 1 = 0.5$. Tích phân hàm mật độ trên toàn miền là $2 \times 0.5 = 1$, đúng bằng tổng xác suất của một phân phối hợp lệ.

## Mở rộng sang không gian nhiều chiều

### Trực giác và công thức

Trong không gian $D$ chiều, biến ngẫu nhiên $x \in \mathbb{R}^D$ được ánh xạ sang $z = f(x) \in \mathbb{R}^D$.

Thay cho đoạn thẳng nhỏ độ dài $\Delta x$, ta xét một hình hộp rất nhỏ quanh $x$ có thể tích $\Delta V_x$. Qua hàm $f$, hình hộp này biến thành một vùng nhỏ quanh $z = f(x)$ có thể tích $\Delta V_z$.

Theo [Bài 3](03-dao-ham-jacobian.md), tại lân cận điểm $x$, hàm phi tuyến $f$ được xấp xỉ bởi ma trận Jacobian $J_f(x)$. Theo [Bài 2](02-dinh-thuc.md), tỉ lệ thay đổi thể tích của một phép biến đổi tuyến tính bằng trị tuyệt đối định thức của ma trận đó:

$$
\frac{\Delta V_z}{\Delta V_x} \approx |\det J_f(x)|
$$

Áp dụng lại lập luận bảo toàn xác suất $p_X(x) \cdot \Delta V_x \approx p_Z(z) \cdot \Delta V_z$, ta thu được công thức đổi biến nhiều chiều:

$$
p_X(x) = p_Z(f(x)) \cdot |\det J_f(x)|
$$

Giải thích ký hiệu:

- $x \in \mathbb{R}^D$: Vector dữ liệu đầu vào.
- $z = f(x) \in \mathbb{R}^D$: Vector ẩn tương ứng qua ánh xạ khả nghịch $f$.
- $J_f(x) = \frac{\partial f(x)}{\partial x^T}$: Ma trận Jacobian cỡ $D \times D$ của hàm $f$ tại điểm $x$.
- $|\det J_f(x)|$: Trị tuyệt đối định thức của ma trận Jacobian, đóng vai trò hệ số hiệu chỉnh thể tích cục bộ.

Chú ý về chiều của hàm $f$: trong bài toán ước lượng mật độ và huấn luyện normalizing flow, ta cần tính mật độ $p_X(x)$ của một mẫu dữ liệu thật $x$. Vì vậy, hàm $f$ đi từ dữ liệu $x$ sang biến ẩn $z$ (có phân phối đơn giản đã biết như Gaussian chuẩn), còn quá trình sinh mẫu mới đi theo chiều ngược lại $x = f^{-1}(z)$.

### Ví dụ tính tay hai chiều

Giả sử $z \in \mathbb{R}^2$ tuân theo phân phối đều trên hình vuông đơn vị $[0, 1] \times [0, 1]$, tức là $p_Z(z) = 1$ khi $0 \le z_1 \le 1$ và $0 \le z_2 \le 1$.

Xét phép biến đổi tuyến tính khả nghịch $z = f(x)$ từ $\mathbb{R}^2$ sang $\mathbb{R}^2$:

$$
\begin{pmatrix}
z_1 \\
z_2
\end{pmatrix}
= f(x) =
\begin{pmatrix}
2 & 1 \\
0 & 3
\end{pmatrix}
\begin{pmatrix}
x_1 \\
x_2
\end{pmatrix}
=
\begin{pmatrix}
2x_1 + x_2 \\
3x_2
\end{pmatrix}
$$

Tính mật độ $p_X(x)$ tại điểm $x = \begin{pmatrix} 0.2 \\ 0.3 \end{pmatrix}$ theo từng bước:

1. **Tính giá trị $z = f(x)$**:

$$
z_1 = 2(0.2) + 0.3 = 0.7, \qquad z_2 = 3(0.3) = 0.9
$$

Vì $0.7 \in [0, 1]$ và $0.9 \in [0, 1]$, điểm $z$ nằm trong hình vuông đơn vị nên $p_Z(f(x)) = 1$.

2. **Tính ma trận Jacobian $J_f(x)$**:

$$
J_f(x) =
\begin{pmatrix}
\frac{\partial z_1}{\partial x_1} & \frac{\partial z_1}{\partial x_2} \\
\frac{\partial z_2}{\partial x_1} & \frac{\partial z_2}{\partial x_2}
\end{pmatrix}
=
\begin{pmatrix}
2 & 1 \\
0 & 3
\end{pmatrix}
$$

3. **Tính định thức Jacobian và trị tuyệt đối**:

$$
\det J_f(x) = 2 \times 3 - 1 \times 0 = 6 \implies |\det J_f(x)| = 6
$$

4. **Tính mật độ $p_X(x)$**:

$$
p_X(x) = p_Z(f(x)) \cdot |\det J_f(x)| = 1 \times 6 = 6
$$

Kiểm tra bằng hình học: hình vuông đơn vị bên không gian $z$ có diện tích bằng $1$. Khi biến đổi ngược về không gian $x$, vùng tương ứng là một hình bình hành có diện tích nhỏ hơn $6$ lần, chỉ còn $\frac{1}{6}$. Mật độ đều trên vùng diện tích $\frac{1}{6}$ phải bằng $6$ để tổng xác suất bằng $6 \times \frac{1}{6} = 1$.

## Log-likelihood và ghép nhiều lớp biến đổi

### Log-likelihood của công thức đổi biến

Khi huấn luyện mô hình xác suất, ta tối đa hóa logarit của hàm mật độ (log-likelihood) thay vì làm việc trực tiếp với tích số. Lấy logarit tự nhiên hai vế của công thức đổi biến:

$$
\log p_X(x) = \log \left( p_Z(f(x)) \cdot |\det J_f(x)| \right)
$$

Áp dụng tính chất $\log(a \cdot b) = \log(a) + \log(b)$:

$$
\log p_X(x) = \log p_Z(f(x)) + \log |\det J_f(x)|
$$

### Ghép nhiều lớp biến đổi liên tiếp

Một hàm biến đổi đơn giản thường không đủ sức biến một phân phối phức tạp (như phân phối giọng nói hay hình ảnh) thành phân phối chuẩn. Thay vào đó, mô hình ghép nối tiếp $K$ lớp biến đổi khả nghịch đơn giản:

$$
x = h_0 \xrightarrow{f_1} h_1 \xrightarrow{f_2} h_2 \cdots \xrightarrow{f_K} h_K = z
$$

Viết gọn dưới dạng hàm hợp: $z = f(x) = (f_K \circ \dots \circ f_2 \circ f_1)(x)$, với ký hiệu $h_k = f_k(h_{k-1})$ và $h_0 = x$.

Theo quy tắc chuỗi (chain rule) ở [Bài 3](03-dao-ham-jacobian.md), ma trận Jacobian của hàm hợp bằng tích các ma trận Jacobian của từng lớp:

$$
J_f(x) = J_{f_K}(h_{K-1}) \cdots J_{f_2}(h_1) \cdot J_{f_1}(h_0)
$$

Theo tính chất định thức của tích ma trận ở [Bài 2](02-dinh-thuc.md), định thức của tích bằng tích các định thức:

$$
|\det J_f(x)| = \prod_{k=1}^{K} |\det J_{f_k}(h_{k-1})|
$$

Lấy logarit hai vế, tích các định thức biến thành tổng các log-det:

$$
\log |\det J_f(x)| = \sum_{k=1}^{K} \log |\det J_{f_k}(h_{k-1})|
$$

Thay vào công thức log-likelihood, ta thu được biểu thức tính chính xác log-likelihood qua $K$ lớp biến đổi:

$$
\log p_X(x) = \log p_Z(z) + \sum_{k=1}^{K} \log |\det J_{f_k}(h_{k-1})|
$$

### Ví dụ tính tay ghép hai lớp

Xét biến ngẫu nhiên một chiều $x$ đi qua hai lớp biến đổi liên tiếp:

- Lớp 1: $h_1 = f_1(x) = 2x + 1$
- Lớp 2: $z = f_2(h_1) = 3h_1 - 4$

Giả sử $z \sim \mathcal{N}(0, 1)$ có mật độ $p_Z(z) = \frac{1}{\sqrt{2\pi}} \exp\left(-\frac{z^2}{2}\right)$, suy ra $\log p_Z(z) = -\frac{1}{2}\log(2\pi) - \frac{z^2}{2}$.

Tính $\log p_X(x)$ tại $x = 1$ theo từng bước:

1. **Truyền xuôi qua từng lớp**:

$$
h_1 = f_1(1) = 2(1) + 1 = 3
$$

$$
z = f_2(3) = 3(3) - 4 = 5
$$

2. **Tính đạo hàm và log-det từng lớp**:

- Ở lớp 1: $f_1'(x) = 2 \implies \log |f_1'(1)| = \log(2)$.
- Ở lớp 2: $f_2'(h_1) = 3 \implies \log |f_2'(3)| = \log(3)$.

3. **Cộng các thành phần để tính $\log p_X(1)$**:

$$
\log p_X(1) = \log p_Z(5) + \log(2) + \log(3) = -\frac{1}{2}\log(2\pi) - \frac{25}{2} + \log(6)
$$

Kiểm tra lại bằng cách gộp hai lớp thành một hàm duy nhất: $z = f(x) = 3(2x + 1) - 4 = 6x - 1$. Đạo hàm của hàm hợp là $f'(x) = 6$, cho log-det bằng $\log(6)$, khớp với tổng $\log(2) + \log(3)$.

## Ứng dụng trong các chặng

- **Chặng 4 (Normalizing Flow)**: Công thức đổi biến $p_X(x) = p_Z(f(x)) \cdot |\det J_f(x)|$ là cơ sở của họ mô hình normalizing flow (Real NVP, Glow, Glow-TTS, phần prior của VITS). Khi huấn luyện trên tập dữ liệu $D$, mô hình cực tiểu hóa negative log-likelihood trung bình, chính là hàm mất mát ở Chặng 4:

$$
L(D) = -\frac{1}{|D|} \sum_{x \in D} \left( \log p_Z(f(x)) + \log \left| \det J_f(x) \right| \right)
$$

- **Chặng 6 (Flow Matching và continuous normalizing flow)**: Khi số lớp biến đổi $K$ tiến ra vô hạn với mỗi bước biến đổi rất nhỏ, chuỗi biến đổi rời rạc trở thành một dòng chảy liên tục (continuous normalizing flow) mô tả bởi phương trình vi phân thường. Nguyên lý bảo toàn xác suất dọc theo dòng chảy dẫn sang phương trình liên tục (continuity equation) ở [Bài 7](07-phuong-trinh-vi-phan.md).

## Tự kiểm tra

1. Cho biến ngẫu nhiên $Z$ có mật độ $p_Z(z) = 2z$ trên đoạn $[0, 1]$ (và bằng $0$ ở ngoài). Đặt $z = f(x) = \frac{x}{4}$. Tính mật độ $p_X(x)$ tại $x = 2$ và kiểm tra tích phân của $p_X(x)$ trên toàn miền.

??? note "Đáp án"
    - Miền giá trị: $0 \le \frac{x}{4} \le 1 \implies 0 \le x \le 4$.
    - Đạo hàm: $f'(x) = \frac{1}{4} \implies |f'(x)| = \frac{1}{4}$.
    - Công thức mật độ với $x \in [0, 4]$:

    $$
    p_X(x) = p_Z\left(\frac{x}{4}\right) \cdot \frac{1}{4} = 2\left(\frac{x}{4}\right) \cdot \frac{1}{4} = \frac{x}{8}
    $$

    - Tại $x = 2$: $p_X(2) = \frac{2}{8} = 0.25$.
    - Kiểm tra tích phân trên $[0, 4]$: diện tích tam giác đáy $4$, cao $\frac{4}{8} = 0.5$ bằng $\frac{1}{2} \times 4 \times 0.5 = 1$.

2. Vì sao trong hàm mất mát của normalizing flow bắt buộc phải có hạng tử $\log |\det J_f(x)|$ bên cạnh hạng tử $\log p_Z(f(x))$?

??? note "Đáp án"
    Nếu chỉ tối đa hóa $\log p_Z(f(x))$ với $p_Z = \mathcal{N}(0, I)$, mạng nơ-ron sẽ học cách nén mọi điểm dữ liệu $x$ về gần vector $0$ (nơi $p_Z$ đạt cực đại), làm sụp đổ phân phối. Hạng tử $\log |\det J_f(x)|$ phạt việc nén thể tích (khi $|\det J_f(x)| < 1$ thì $\log |\det J_f(x)| < 0$), buộc mô hình phải bảo toàn khối lượng xác suất và phản ánh đúng mật độ thật của dữ liệu.

3. Xét phép biến đổi hai chiều $z = f(x)$ định nghĩa bởi:

$$
\begin{pmatrix}
z_1 \\
z_2
\end{pmatrix}
=
\begin{pmatrix}
x_1 \\
x_2 \cdot \exp(2x_1) + 5
\end{pmatrix}
$$

Tính $\log |\det J_f(x)|$ tại điểm $x = \begin{pmatrix} 3 \\ 1 \end{pmatrix}$.

??? note "Đáp án"
    - Tính ma trận Jacobian của $f$:

    $$
    J_f(x) =
    \begin{pmatrix}
    \frac{\partial z_1}{\partial x_1} & \frac{\partial z_1}{\partial x_2} \\
    \frac{\partial z_2}{\partial x_1} & \frac{\partial z_2}{\partial x_2}
    \end{pmatrix}
    =
    \begin{pmatrix}
    1 & 0 \\
    2x_2 \exp(2x_1) & \exp(2x_1)
    \end{pmatrix}
    $$

    - Đây là ma trận tam giác dưới nên định thức bằng tích đường chéo chính: $\det J_f(x) = 1 \cdot \exp(2x_1) = \exp(2x_1)$.
    - Tại $x_1 = 3$: $\log |\det J_f(x)| = \log(\exp(2 \times 3)) = 6$.

4. Một mô hình normalizing flow gồm $3$ lớp biến đổi liên tiếp $f_1, f_2, f_3$. Tại một điểm đầu vào $x$, các định thức Jacobian của từng lớp lần lượt là $\det J_1 = 2$, $\det J_2 = -0.5$ và $\det J_3 = 4$. Tính $|\det J_f(x)|$ và $\log |\det J_f(x)|$ của toàn bộ mô hình (dùng logarit tự nhiên; có thể để kết quả ở dạng $\log$).

??? note "Đáp án"
    - Trị tuyệt đối định thức tổng bằng tích trị tuyệt đối định thức từng lớp:

    $$
    |\det J_f(x)| = |2| \times |-0.5| \times |4| = 2 \times 0.5 \times 4 = 4
    $$

    - Lấy logarit:

    $$
    \log |\det J_f(x)| = \log(2) + \log(0.5) + \log(4) = \log(4)
    $$
