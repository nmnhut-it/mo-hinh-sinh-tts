# Bài 4. Xác suất

Các mô hình sinh như VAE, GAN, diffusion hay flow matching không học cách ghi nhớ từng mẫu dữ liệu rời rạc mà học một **phân phối xác suất** (probability distribution) của dữ liệu. Khi đã có phân phối đó, mô hình có thể lấy mẫu để tạo ra những âm thanh hay hình ảnh hoàn toàn mới. Bài này xây dựng các khái niệm xác suất nền tảng từ đầu để đọc hiểu các công thức trong các chặng.

## Biến ngẫu nhiên, phân phối rời rạc và phân phối liên tục

### Trực giác

Một **biến ngẫu nhiên** (random variable) là một đại lượng nhận các giá trị khác nhau kèm theo mức độ may rủi. Giống như khi tung một con xúc xắc hay đo biên độ của một mẫu âm thanh có lẫn nhiễu, trước khi thực hiện phép đo, ta chưa biết giá trị cụ thể sẽ xuất hiện là bao nhiêu.

Biến ngẫu nhiên chia làm hai loại dựa trên tập giá trị có thể nhận:

- **Biến ngẫu nhiên rời rạc** (discrete): nhận các giá trị tách biệt đếm được, chẳng hạn kết quả tung xúc xắc $\{1, 2, 3, 4, 5, 6\}$ hoặc chỉ số của một token âm thanh trong bảng mã $K$ phần tử.
- **Biến ngẫu nhiên liên tục** (continuous): nhận mọi giá trị thực trong một khoảng hoặc toàn bộ trục số, chẳng hạn thời điểm $t$ nằm trong đoạn $[0, 1]$ hoặc giá trị của một đặc trưng mel-spectrogram.

### Phân phối rời rạc và hàm khối xác suất

Với biến ngẫu nhiên rời rạc $X$, mỗi giá trị $x$ đi kèm với một xác suất $P(X = x)$. Bảng hoặc hàm gán xác suất cho từng giá trị gọi là **hàm khối xác suất** (probability mass function, PMF).

Hai quy tắc bắt buộc của xác suất rời rạc:

$$
0 \le P(X = x) \le 1, \qquad \sum_{x} P(X = x) = 1
$$

Giải thích ký hiệu:

- $X$: Biến ngẫu nhiên (viết chữ in hoa).
- $x$: Một giá trị cụ thể của biến ngẫu nhiên (viết chữ thường).
- $P(X = x)$: Xác suất để biến $X$ nhận đúng giá trị $x$.
- $\sum_{x}$: Phép cộng trên toàn bộ các giá trị $x$ có thể xảy ra.

Ví dụ tính tay: xét một đồng xu không cân đối cho mặt ngửa ($x = 1$) với xác suất $0.7$ và mặt sấp ($x = 0$) với xác suất $0.3$. Cả hai số đều nằm trong đoạn $[0, 1]$ và tổng xác suất bằng $0.7 + 0.3 = 1$.

### Phân phối liên tục và hàm mật độ xác suất

Với biến ngẫu nhiên liên tục $X$, trên một đoạn $[0, 1]$ có vô số điểm thực. Nếu gán cho mỗi điểm một xác suất dương dù rất nhỏ, tổng xác suất của vô số điểm sẽ vượt quá $1$. Vì vậy, xác suất tại đúng một điểm luôn bằng $0$:

$$
P(X = x) = 0
$$

Thay vì hỏi xác suất tại một điểm, với biến liên tục ta chỉ tính xác suất để $X$ rơi vào một **khoảng** $[a, b]$. Đại lượng đo mức độ tập trung của xác suất quanh điểm $x$ là **hàm mật độ xác suất** (probability density function, PDF), ký hiệu là $p(x)$.

Xác suất rơi vào khoảng $[a, b]$ bằng diện tích phần hình phẳng nằm dưới đường cong $p(x)$ từ $a$ đến $b$:

$$
P(a \le X \le b) = \int_{a}^{b} p(x)\,dx
$$

Hai quy tắc bắt buộc của hàm mật độ $p(x)$:

$$
p(x) \ge 0, \qquad \int_{-\infty}^{+\infty} p(x)\,dx = 1
$$

Giải thích ký hiệu:

- $p(x)$: Hàm mật độ xác suất tại điểm $x$.
- $\int_{a}^{b} p(x)\,dx$: Tích phân từ $a$ đến $b$, tức diện tích dưới đường cong $p(x)$ trên đoạn $[a, b]$.

### Mật độ lớn hơn 1 và xác suất không vượt quá 1

Một nhầm lẫn phổ biến là coi $p(x)$ là xác suất nên nghĩ $p(x)$ phải nhỏ hơn hoặc bằng $1$. Thực tế, **xác suất** là diện tích dưới đường cong (luôn nằm trong $[0, 1]$), còn **mật độ** $p(x)$ là chiều cao của đường cong tại điểm $x$.

Mật độ dân số là một phép so sánh gần gũi: một khu phố nhỏ rộng $0.1\text{ km}^2$ có $500$ người sinh sống thì mật độ lên tới $5000$ người/km², dù tổng số dân chỉ có $500$ người. Tương tự, nếu toàn bộ xác suất $1$ bị nén vào một khoảng có chiều rộng nhỏ hơn $1$, chiều cao $p(x)$ bắt buộc phải lớn hơn $1$ để diện tích vẫn bằng $1$.

Ví dụ tính tay với **phân phối đều** (uniform distribution) trên đoạn $[0, 0.2]$, ký hiệu $U[0, 0.2]$: mọi điểm trong đoạn $[0, 0.2]$ đều có mật độ bằng nhau là hằng số $c$; bên ngoài đoạn này mật độ bằng $0$.

Để tổng diện tích hình chữ nhật bằng $1$:

$$
\text{Chiều rộng} \times \text{Chiều cao} = 0.2 \times c = 1 \implies c = \frac{1}{0.2} = 5
$$

Tại điểm $x = 0.1$, hàm mật độ có giá trị $p(0.1) = 5 > 1$. Tuy nhiên, xác suất để $X$ rơi vào một đoạn con bên trong, chẳng hạn $[0.05, 0.15]$, chỉ bằng diện tích hình chữ nhật có chiều rộng $0.15 - 0.05 = 0.1$ và chiều cao $5$:

$$
P(0.05 \le X \le 0.15) = 0.1 \times 5 = 0.5 \le 1
$$

Diện tích không bao giờ vượt quá $1$, dù chiều cao mật độ có thể lớn tùy ý.

### Phân phối đều trên đoạn $[0, 1]$

Trường hợp hay gặp nhất là phân phối đều trên đoạn $[0, 1]$, ký hiệu $U[0, 1]$. Chiều rộng của đoạn này bằng $1 - 0 = 1$, nên chiều cao mật độ cũng bằng $1$ trên toàn đoạn $[0, 1]$:

$$
p(t) =
\begin{cases}
1 & \text{nếu } 0 \le t \le 1 \\
0 & \text{nếu } t < 0 \text{ hoặc } t > 1
\end{cases}
$$

Với $t \sim U[0, 1]$, xác suất rơi vào bất kỳ đoạn con $[a, b]$ nào bên trong $[0, 1]$ đều bằng đúng độ dài đoạn con đó: $P(a \le t \le b) = b - a$.

### Ứng dụng trong các chặng

- **Chặng 6 (Flow Matching)**: Trong hàm mất mát $L_{CFM}(\theta)$, thời điểm $t \sim U[0, 1]$ được lấy ngẫu nhiên đều trên đoạn từ $0$ đến $1$ để mô hình học trường vận tốc tại mọi mốc thời gian dọc đường đi từ nhiễu đến dữ liệu.
- **Chặng 4 (Normalizing Flow) và Chặng 5 (Score-based SDE)**: Hàm $p_X(x)$ và $p_t(x)$ đều là hàm mật độ xác suất liên tục, nên giá trị của $p_X(x)$ có thể lớn hơn $1$ và $\log p_X(x)$ có thể nhận giá trị dương.

## Kỳ vọng và phương sai

### Trực giác

Nếu lặp lại một thí nghiệm ngẫu nhiên rất nhiều lần rồi lấy trung bình cộng của tất cả các kết quả thu được, giá trị trung bình đó tiến tới **kỳ vọng** (expectation). Kỳ vọng cho biết vị trí trung tâm của phân phối.

Tuy nhiên, hai phân phối có cùng vị trí trung tâm vẫn có thể khác nhau về độ phân tán: một phân phối tập trung sát trung tâm, phân phối kia trải rộng ra hai bên. Con số đo mức độ trải rộng quanh giá trị trung bình gọi là **phương sai** (variance).

### Công thức

Kỳ vọng của biến ngẫu nhiên $X$, ký hiệu $\mathbb{E}[X]$, là trung bình có trọng số của mọi giá trị có thể xảy ra:

- Với biến rời rạc:

$$
\mathbb{E}[X] = \sum_{x} x \cdot P(X = x)
$$

- Với biến liên tục:

$$
\mathbb{E}[X] = \int_{-\infty}^{+\infty} x \cdot p(x)\,dx
$$

Tổng quát hơn, với một hàm $g(X)$ bất kỳ, kỳ vọng của $g(X)$ theo phân phối $p$ được ký hiệu là $\mathbb{E}_{x \sim p}[g(x)]$:

$$
\mathbb{E}_{x \sim p}[g(x)] = \int g(x)\,p(x)\,dx
$$

Phương sai của $X$, ký hiệu $\text{Var}(X)$ hoặc $\sigma^2$, là kỳ vọng của bình phương độ lệch so với kỳ vọng $\mu = \mathbb{E}[X]$:

$$
\text{Var}(X) = \mathbb{E}\left[(X - \mu)^2\right] = \mathbb{E}[X^2] - \mu^2
$$

Căn bậc hai của phương sai là **độ lệch chuẩn** (standard deviation), ký hiệu $\sigma = \sqrt{\text{Var}(X)}$, có cùng đơn vị đo với $X$.

Giải thích ký hiệu:

- $\mathbb{E}_{x \sim p}[\cdot]$: Kỳ vọng tính theo biến $x$ tuân theo phân phối $p$ (dấu $\sim$ đọc là "được lấy mẫu từ" hoặc "tuân theo phân phối").
- $\mu$: Giá trị trung bình (kỳ vọng) của phân phối.
- $\sigma^2$ và $\sigma$: Phương sai và độ lệch chuẩn.

Tính chất tuyến tính của kỳ vọng: với mọi hằng số $a, b$, ta luôn có $\mathbb{E}[aX + b] = a\mathbb{E}[X] + b$.

### Ví dụ tính tay

Xét biến ngẫu nhiên rời rạc $X$ nhận ba giá trị $-1$, $0$ và $2$ với xác suất lần lượt là $0.2$, $0.5$ và $0.3$ (tổng xác suất $0.2 + 0.5 + 0.3 = 1$).

Tính kỳ vọng $\mu = \mathbb{E}[X]$:

$$
\mu = (-1) \times 0.2 + 0 \times 0.5 + 2 \times 0.3 = -0.2 + 0 + 0.6 = 0.4
$$

Tính phương sai $\text{Var}(X)$:

- Trước hết tính $\mathbb{E}[X^2]$:

$$
\mathbb{E}[X^2] = (-1)^2 \times 0.2 + 0^2 \times 0.5 + 2^2 \times 0.3 = 0.2 + 0 + 1.2 = 1.4
$$

- Sau đó áp dụng công thức $\text{Var}(X) = \mathbb{E}[X^2] - \mu^2$:

$$
\text{Var}(X) = 1.4 - (0.4)^2 = 1.4 - 0.16 = 1.24
$$

Kiểm tra lại bằng định nghĩa $\mathbb{E}[(X - \mu)^2]$:

$$
(-1 - 0.4)^2 \times 0.2 + (0 - 0.4)^2 \times 0.5 + (2 - 0.4)^2 \times 0.3 = 1.96 \times 0.2 + 0.16 \times 0.5 + 2.56 \times 0.3 = 0.392 + 0.08 + 0.768 = 1.24
$$

Hai cách tính cho cùng kết quả $1.24$.

### Ứng dụng trong các chặng

- **Chặng 1 (VAE)**: Hàm mất mát chứa số hạng kỳ vọng $-\mathbb{E}_{z \sim q_\phi(z|x)}[\log p_\theta(x|z)]$, nghĩa là lấy trung bình của $\log p_\theta(x|z)$ khi $z$ được lấy mẫu từ phân phối $q_\phi(z|x)$.
- **Chặng 2 (GAN, WGAN)**, **Chặng 5 (DDPM)** và **Chặng 6 (Flow Matching)**: Các hàm mất mát đều viết dưới dạng kỳ vọng $\mathbb{E}[\cdot]$ trên dữ liệu thật và phân phối nhiễu. Khi huấn luyện, kỳ vọng được xấp xỉ bằng trung bình cộng trên một mini-batch.

## Phân phối chuẩn một chiều và nhiều chiều

### Trực giác

**Phân phối chuẩn** (normal distribution hay Gaussian distribution) có đồ thị hình quả chuông đối xứng: tập trung cao nhất ở giá trị trung bình $\mu$ và giảm dần rất nhanh về hai phía. Khi cộng nhiều nguồn nhiễu nhỏ độc lập lại với nhau, kết quả gần đúng tuân theo phân phối chuẩn. Vì lý do này, hầu hết các mô hình sinh đều chọn phân phối chuẩn làm phân phối nhiễu nền.

### Phân phối chuẩn một chiều

Phân phối chuẩn một chiều có trung bình $\mu$ và phương sai $\sigma^2$, ký hiệu là $\mathcal{N}(\mu, \sigma^2)$. Hàm mật độ xác suất là:

$$
p(x) = \frac{1}{\sqrt{2\pi\sigma^2}} \exp\left( -\frac{(x - \mu)^2}{2\sigma^2} \right)
$$

Giải thích ký hiệu:

- $\mathcal{N}(\mu, \sigma^2)$: Ký hiệu phân phối chuẩn với trung bình $\mu$ và phương sai $\sigma^2$.
- $\exp(u)$: Hàm lũy thừa cơ số tự nhiên $e^u$ (với $e \approx 2.718$).
- $\frac{1}{\sqrt{2\pi\sigma^2}}$: Hằng số chuẩn hóa giúp tổng diện tích dưới đường cong hình chuông bằng đúng $1$.

Trường hợp đặc biệt với $\mu = 0$ và $\sigma = 1$, ký hiệu $\mathcal{N}(0, 1)$, gọi là **phân phối chuẩn tắc** (standard normal distribution).

### Ví dụ tính tay mật độ phân phối chuẩn

Xét phân phối chuẩn có trung bình $\mu = 0$ và độ lệch chuẩn $\sigma = 0.1$ (tức phương sai $\sigma^2 = 0.01$). Ta tính chiều cao của hàm mật độ ngay tại đỉnh $\mu = 0$:

$$
p(0) = \frac{1}{\sqrt{2\pi \times 0.01}} \exp\left( -\frac{(0 - 0)^2}{2 \times 0.01} \right) = \frac{1}{0.1\sqrt{2\pi}} \cdot \exp(0)
$$

Với $\sqrt{2\pi} \approx 2.5066$ và $\exp(0) = 1$:

$$
p(0) \approx \frac{1}{0.25066} \approx 3.99
$$

Đây là một ví dụ nữa cho thấy mật độ xác suất tại đỉnh chuông hẹp có thể lớn hơn $1$ ($p(0) \approx 3.99$), trong khi tích phân toàn bộ đường cong từ $-\infty$ đến $+\infty$ vẫn bằng đúng $1$.

### Phân phối chuẩn nhiều chiều

Khi dữ liệu là một vector $x \in \mathbb{R}^D$ gồm $D$ chiều, phân phối chuẩn được mở rộng thành **phân phối chuẩn nhiều chiều** (multivariate Gaussian), ký hiệu $\mathcal{N}(\mu, \Sigma)$:

- $\mu \in \mathbb{R}^D$: Vector trung bình gồm $D$ thành phần.
- $\Sigma \in \mathbb{R}^{D \times D}$: **Ma trận hiệp phương sai** (covariance matrix). Phần tử nằm trên đường chéo chính $\Sigma_{ii}$ là phương sai của chiều thứ $i$. Phần tử ngoài đường chéo $\Sigma_{ij}$ đo mức độ biến thiên cùng chiều hay ngược chiều giữa thành phần thứ $i$ và thành phần thứ $j$.

Hàm mật độ của phân phối chuẩn $D$ chiều có dạng:

$$
p(x) = \frac{1}{(2\pi)^{D/2} \sqrt{\det(\Sigma)}} \exp\left( -\frac{1}{2}(x - \mu)^T \Sigma^{-1} (x - \mu) \right)
$$

Trường hợp quan trọng nhất trong học sâu là **phân phối chuẩn đẳng hướng** (isotropic Gaussian) $\mathcal{N}(0, I)$, trong đó vector trung bình $\mu = 0$ và ma trận hiệp phương sai là ma trận đơn vị $I$. Khi $\Sigma = I$, các phần tử ngoài đường chéo đều bằng $0$ và đường chéo toàn số $1$, nghĩa là $D$ chiều của vector $x$ độc lập với nhau và mỗi chiều tuân theo $\mathcal{N}(0, 1)$.

### Ứng dụng trong các chặng

- **Chặng 1 (VAE)**, **Chặng 4 (Normalizing Flow)**, **Chặng 5 (Diffusion)** và **Chặng 6 (Flow Matching)**: Các phương pháp này đều dùng $\mathcal{N}(0, I)$ làm phân phối nhiễu ở không gian ẩn hoặc ở thời điểm xuất phát của dòng chảy.

## Lấy mẫu và mẹo tái tham số hóa

### Lấy mẫu (sampling)

**Lấy mẫu** (sampling) là quá trình sinh ra một giá trị cụ thể $x$ từ phân phối $p$, ký hiệu $x \sim p$. Trong lập trình, máy tính thường dùng bộ sinh số giả ngẫu nhiên (như `torch.randn`) để tạo ra các số tuân theo $\mathcal{N}(0, 1)$, rồi biến đổi chúng thành phân phối mong muốn.

Để lấy mẫu $z$ từ phân phối chuẩn một chiều $\mathcal{N}(\mu, \sigma^2)$, ta lấy một mẫu nhiễu chuẩn tắc $\epsilon \sim \mathcal{N}(0, 1)$ rồi nhân với $\sigma$ và cộng thêm $\mu$:

$$
z = \mu + \sigma \cdot \epsilon
$$

Kiểm tra lại kỳ vọng và phương sai của $z$:

$$
\mathbb{E}[z] = \mu + \sigma \mathbb{E}[\epsilon] = \mu + \sigma \cdot 0 = \mu
$$

$$
\text{Var}(z) = \sigma^2 \text{Var}(\epsilon) = \sigma^2 \cdot 1 = \sigma^2
$$

Vậy $z$ tuân theo đúng phân phối $\mathcal{N}(\mu, \sigma^2)$.

### Mẹo tái tham số hóa (reparameterization trick)

Trong mạng nơ-ron (như VAE), tham số $\mu_\phi(x)$ và $\sigma_\phi(x)$ là đầu ra của mạng Encoder phụ thuộc vào trọng số $\phi$. Khi huấn luyện bằng lan truyền ngược (backpropagation), ta cần tính đạo hàm của hàm mất mát qua biến $z$ để cập nhật trọng số $\phi$.

Nếu lấy mẫu trực tiếp $z \sim \mathcal{N}(\mu_\phi(x), \sigma_\phi(x)^2)$, bước lấy mẫu là một thao tác ngẫu nhiên nên không có đạo hàm theo $\phi$. Dòng gradient bị đứt ngay tại nút lấy mẫu.

Giải pháp là viết lại $z$ dưới dạng biểu thức tất định của $\mu_\phi(x)$, $\sigma_\phi(x)$ và một nguồn nhiễu độc lập $\epsilon \sim \mathcal{N}(0, I)$:

$$
z = \mu_\phi(x) + \sigma_\phi(x) \odot \epsilon
$$

Giải thích ký hiệu:

- $\odot$: Phép nhân từng phần tử (tích Hadamard, xem [Bài 1](01-vector-ma-tran.md)).
- $\epsilon \sim \mathcal{N}(0, I)$: Vector nhiễu chuẩn tắc được lấy mẫu từ bên ngoài, không phụ thuộc vào trọng số $\phi$.

Nhờ tách riêng sự ngẫu nhiên vào biến $\epsilon$, phép toán nối từ $\phi$ sang $z$ chỉ còn là phép nhân và phép cộng thông thường. Gradient đi qua $z$ về $\mu_\phi(x)$ và $\sigma_\phi(x)$ mà không bị chặn.

### Ví dụ tính tay

Giả sử với một đầu vào $x$ trong không gian ẩn $2$ chiều, mạng Encoder xuất ra:

$$
\mu =
\begin{pmatrix}
2.0 \\
-1.0
\end{pmatrix},
\qquad
\sigma =
\begin{pmatrix}
0.5 \\
0.2
\end{pmatrix}
$$

Ta lấy mẫu một vector nhiễu chuẩn tắc $\epsilon \sim \mathcal{N}(0, I)$ và nhận được:

$$
\epsilon =
\begin{pmatrix}
0.4 \\
-1.5
\end{pmatrix}
$$

Áp dụng công thức tái tham số hóa $z = \mu + \sigma \odot \epsilon$:

$$
z =
\begin{pmatrix}
2.0 \\
-1.0
\end{pmatrix}
+
\begin{pmatrix}
0.5 \times 0.4 \\
0.2 \times (-1.5)
\end{pmatrix}
=
\begin{pmatrix}
2.0 + 0.2 \\
-1.0 - 0.3
\end{pmatrix}
=
\begin{pmatrix}
2.2 \\
-1.3
\end{pmatrix}
$$

Khi tính đạo hàm riêng của thành phần thứ nhất $z_1 = \mu_1 + \sigma_1 \epsilon_1$ theo $\mu_1$ và $\sigma_1$, ta thu được các giá trị xác định: $\frac{\partial z_1}{\partial \mu_1} = 1$ và $\frac{\partial z_1}{\partial \sigma_1} = \epsilon_1 = 0.4$.

### Ứng dụng trong các chặng

- **Chặng 1 (VAE)**: Mục "Kỹ thuật reparameterization trick" dùng chính công thức $z = \mu_\phi(x) + \sigma_\phi(x) \odot \epsilon$ để huấn luyện Encoder bằng lan truyền ngược.
- **Chặng 5 (DDPM)**: Công thức tạo mẫu nhiễu $x_t = \sqrt{\bar{\alpha}_t}\,x_0 + \sqrt{1 - \bar{\alpha}_t}\,\epsilon$ với $\epsilon \sim \mathcal{N}(0, I)$ cũng là một dạng tái tham số hóa từ phân phối chuẩn $\mathcal{N}(\sqrt{\bar{\alpha}_t}\,x_0, (1 - \bar{\alpha}_t)I)$.

## Phân phối đồng thời, biên, có điều kiện, độc lập và quy tắc Bayes

### Trực giác

Khi làm việc với dữ liệu và biến ẩn, ta thường xét đồng thời hai biến ngẫu nhiên $X$ (ví dụ dữ liệu âm thanh) và $Z$ (ví dụ vector ẩn). Quan hệ giữa $X$ và $Z$ được mô tả qua các phân phối sau:

- **Phân phối đồng thời** (joint distribution) $p(x, z)$: Xác suất (hoặc mật độ) để $X = x$ và $Z = z$ xảy ra **cùng một lúc**.
- **Phân phối biên** (marginal distribution) $p(x)$: Xác suất của riêng $X = x$ khi cộng gộp trên mọi khả năng của $Z$.
- **Phân phối có điều kiện** (conditional distribution) $p(x \mid z)$: Xác suất của $X = x$ khi **đã biết chắc** $Z$ nhận giá trị $z$ (dấu gạch đứng $\mid$ đọc là "với điều kiện").

### Công thức liên hệ và quy tắc Bayes

Các phân phối trên liên hệ với nhau qua quy tắc tổng và quy tắc nhân:

1. **Quy tắc tổng (tính phân phối biên)**: Muốn tìm $p(x)$, ta cộng (hoặc lấy tích phân) phân phối đồng thời trên toàn bộ các giá trị có thể có của $z$:

$$
p(x) = \sum_{z} p(x, z) \qquad \text{hoặc} \qquad p(x) = \int p(x, z)\,dz
$$

2. **Quy tắc nhân**: Xác suất hai sự kiện xảy ra đồng thời bằng xác suất sự kiện thứ nhất nhân với xác suất sự kiện thứ hai khi đã biết sự kiện thứ nhất:

$$
p(x, z) = p(x \mid z)\,p(z) = p(z \mid x)\,p(x)
$$

Từ hai vế bằng nhau của quy tắc nhân, chia hai vế cho $p(x)$ (với $p(x) > 0$), ta thu được **quy tắc Bayes** (Bayes' rule):

$$
p(z \mid x) = \frac{p(x \mid z)\,p(z)}{p(x)}
$$

Giải thích ký hiệu:

- $p(z)$: Phân phối tiên nghiệm (prior), niềm tin ban đầu về $z$ trước khi quan sát dữ liệu $x$.
- $p(x \mid z)$: Hàm hợp lý (likelihood), khả năng sinh ra dữ liệu $x$ nếu biến ẩn là $z$.
- $p(z \mid x)$: Phân phối hậu nghiệm (posterior), phân phối cập nhật của biến ẩn $z$ sau khi đã quan sát dữ liệu $x$.
- $p(x)$: Bằng chứng (evidence), hằng số chuẩn hóa.

### Độc lập thống kê

Hai biến ngẫu nhiên $X$ và $Z$ gọi là **độc lập** (independent) nếu việc biết giá trị của biến này không làm thay đổi phân phối của biến kia, tức $p(x \mid z) = p(x)$. Khi đó, phân phối đồng thời tách thành tích hai phân phối biên:

$$
p(x, z) = p(x)\,p(z)
$$

Mở rộng cho $D$ biến độc lập $x_1, x_2, \dots, x_D$:

$$
p(x_1, x_2, \dots, x_D) = \prod_{i=1}^{D} p(x_i)
$$

### Ví dụ tính tay

Một hộp chứa hai loại micro: loại A chiếm $60\%$ số lượng ($P(Z = A) = 0.6$) và loại B chiếm $40\%$ ($P(Z = B) = 0.4$). Tỉ lệ thu âm bị nhiễu ($X = 1$) của micro loại A là $0.1$, còn của micro loại B là $0.3$:

$$
P(X = 1 \mid Z = A) = 0.1, \qquad P(X = 1 \mid Z = B) = 0.3
$$

Lấy ngẫu nhiên một micro và thấy bản thu bị nhiễu ($X = 1$). Ta tính xác suất micro đó thuộc loại B, tức $P(Z = B \mid X = 1)$:

- Bước 1: Tính hai xác suất đồng thời bằng quy tắc nhân:

$$
P(X = 1, Z = A) = P(X = 1 \mid Z = A) \cdot P(Z = A) = 0.1 \times 0.6 = 0.06
$$

$$
P(X = 1, Z = B) = P(X = 1 \mid Z = B) \cdot P(Z = B) = 0.3 \times 0.4 = 0.12
$$

- Bước 2: Tính xác suất biên $P(X = 1)$ bằng quy tắc tổng:

$$
P(X = 1) = P(X = 1, Z = A) + P(X = 1, Z = B) = 0.06 + 0.12 = 0.18
$$

- Bước 3: Áp dụng quy tắc Bayes để tìm phân phối hậu nghiệm:

$$
P(Z = B \mid X = 1) = \frac{P(X = 1 \mid Z = B) \cdot P(Z = B)}{P(X = 1)} = \frac{0.12}{0.18} = \frac{2}{3} \approx 0.667
$$

Kiểm tra lại: tương tự ta có $P(Z = A \mid X = 1) = \frac{0.06}{0.18} = \frac{1}{3}$. Tổng hai xác suất hậu nghiệm bằng $\frac{1}{3} + \frac{2}{3} = 1$. Ban đầu micro loại B chỉ chiếm $40\%$, nhưng sau khi quan sát thấy bản thu bị nhiễu, xác suất micro đó là loại B tăng lên $66.7\%$.

### Ứng dụng trong các chặng

- **Chặng 1 (VAE)**: Mô hình giải mã định nghĩa likelihood $p_\theta(x \mid z)$ và prior $p_\theta(z) = \mathcal{N}(0, I)$. Theo quy tắc Bayes, phân phối hậu nghiệm đúng là $p_\theta(z \mid x) = \frac{p_\theta(x \mid z)p_\theta(z)}{p_\theta(x)}$. Vì tích phân $p_\theta(x) = \int p_\theta(x \mid z)p_\theta(z)\,dz$ không tính trực tiếp được, VAE dùng mạng Encoder $q_\phi(z \mid x)$ để xấp xỉ $p_\theta(z \mid x)$.
- **Chặng 3 (Mô hình tự hồi quy và WaveNet)**: Áp dụng lặp lại quy tắc nhân xác suất để phân rã phân phối đồng thời của cả chuỗi âm thanh thành tích các xác suất có điều kiện nối tiếp nhau:

$$
p(x) = \prod_{t=1}^{T} p(x_t \mid x_1, x_2, \dots, x_{t-1})
$$

- **Chặng 5 (Classifier-Free Guidance)**: Phân biệt giữa dự đoán không điều kiện $\epsilon_\theta(x_t, t, \emptyset)$ (tương ứng phân phối biên) và dự đoán có điều kiện $\epsilon_\theta(x_t, t, y)$ (tương ứng phân phối có điều kiện theo văn bản $y$).

## Tự kiểm tra

1. Một biến ngẫu nhiên liên tục $X$ tuân theo phân phối đều $U[0, 0.5]$. Giá trị của hàm mật độ $p(x)$ tại $x = 0.2$ bằng bao nhiêu và xác suất $P(0.1 \le X \le 0.3)$ bằng bao nhiêu?

??? note "Đáp án"
    - Đoạn $[0, 0.5]$ có chiều rộng $0.5 - 0 = 0.5$. Để tổng diện tích bằng $1$, chiều cao mật độ trên đoạn này là:

    $$
    p(x) = \frac{1}{0.5} = 2
    $$

    Vậy tại $x = 0.2$, hàm mật độ có giá trị $p(0.2) = 2$.

    - Xác suất $P(0.1 \le X \le 0.3)$ bằng diện tích hình chữ nhật có chiều rộng $0.3 - 0.1 = 0.2$ và chiều cao $2$:

    $$
    P(0.1 \le X \le 0.3) = 0.2 \times 2 = 0.4
    $$

2. Cho biến ngẫu nhiên $X$ nhận hai giá trị $1$ và $5$ với xác suất lần lượt là $0.75$ và $0.25$. Tính kỳ vọng $\mathbb{E}[X]$ và phương sai $\text{Var}(X)$.

??? note "Đáp án"
    - Kỳ vọng:

    $$
    \mathbb{E}[X] = 1 \times 0.75 + 5 \times 0.25 = 0.75 + 1.25 = 2
    $$

    - Tính $\mathbb{E}[X^2]$:

    $$
    \mathbb{E}[X^2] = 1^2 \times 0.75 + 5^2 \times 0.25 = 0.75 + 6.25 = 7
    $$

    - Phương sai:

    $$
    \text{Var}(X) = \mathbb{E}[X^2] - (\mathbb{E}[X])^2 = 7 - 2^2 = 3
    $$

3. Encoder của một VAE xuất ra vector trung bình $\mu$ và vector độ lệch chuẩn $\sigma$ như dưới đây; vector nhiễu lấy mẫu được là $\epsilon$. Tính $z$ theo mẹo tái tham số hóa.

$$
\mu =
\begin{pmatrix}
-1.0 \\
3.0
\end{pmatrix},
\qquad
\sigma =
\begin{pmatrix}
0.5 \\
1.5
\end{pmatrix},
\qquad
\epsilon =
\begin{pmatrix}
2.0 \\
-0.4
\end{pmatrix}
$$

??? note "Đáp án"
    Áp dụng $z = \mu + \sigma \odot \epsilon$:

    $$
    z =
    \begin{pmatrix}
    -1.0 \\
    3.0
    \end{pmatrix}
    +
    \begin{pmatrix}
    0.5 \times 2.0 \\
    1.5 \times (-0.4)
    \end{pmatrix}
    =
    \begin{pmatrix}
    -1.0 + 1.0 \\
    3.0 - 0.6
    \end{pmatrix}
    =
    \begin{pmatrix}
    0.0 \\
    2.4
    \end{pmatrix}
    $$

4. Cho phân phối tiên nghiệm $P(Z = 1) = 0.2$ và $P(Z = 0) = 0.8$. Biết xác suất có điều kiện $P(X = 1 \mid Z = 1) = 0.9$ và $P(X = 1 \mid Z = 0) = 0.1$. Tính xác suất hậu nghiệm $P(Z = 1 \mid X = 1)$ bằng quy tắc Bayes.

??? note "Đáp án"
    - Tính xác suất biên $P(X = 1)$:

    $$
    P(X = 1) = P(X = 1 \mid Z = 1)P(Z = 1) + P(X = 1 \mid Z = 0)P(Z = 0) = 0.9 \times 0.2 + 0.1 \times 0.8 = 0.18 + 0.08 = 0.26
    $$

    - Áp dụng quy tắc Bayes:

    $$
    P(Z = 1 \mid X = 1) = \frac{0.9 \times 0.2}{0.26} = \frac{0.18}{0.26} = \frac{9}{13} \approx 0.692
    $$
