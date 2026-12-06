# Bài 6. Likelihood, entropy, cross-entropy và KL

Ở [Bài 4](04-xac-suat.md) và [Bài 5](05-doi-bien.md), một mô hình sinh được mô tả bằng một phân phối xác suất $p_\theta(x)$ có các tham số $\theta$ cần điều chỉnh. Bài này trình bày các thước đo mức độ khớp của mô hình $p_\theta$ với dữ liệu thực tế: **likelihood**, **entropy**, **cross-entropy** và **độ phân kỳ Kullback-Leibler** (KL divergence), cùng cách kết hợp chúng thành hàm mất mát ELBO của mô hình VAE.

## Likelihood và ước lượng hợp lý cực đại (MLE)

### Trực giác

Giả sử có một đồng xu không rõ có cân đối hay không, với xác suất tung ra mặt ngửa là tham số $\theta \in [0, 1]$. Tung đồng xu $3$ lần và quan sát được chuỗi kết quả: ngửa, ngửa, sấp.

Nếu đặt $\theta = 0.1$ (đồng xu rất hiếm khi ra ngửa), chuỗi kết quả trên khó xảy ra. Nếu đặt $\theta = 0.7$ (đồng xu thiên về mặt ngửa), chuỗi kết quả trên dễ xảy ra hơn nhiều. Giữ cố định dữ liệu đã quan sát và thay đổi tham số $\theta$ để tìm giá trị làm cho dữ liệu đó có khả năng xảy ra cao nhất là nguyên lý **ước lượng hợp lý cực đại** (Maximum Likelihood Estimation, viết tắt là MLE).

### Công thức

Cho tập dữ liệu gồm $N$ mẫu độc lập $D = \{x_1, x_2, \dots, x_N\}$ và một mô hình xác suất có mật độ (hoặc xác suất) $p_\theta(x)$ phụ thuộc tham số $\theta$. Hàm **likelihood** (hàm hợp lý) đo khả năng mô hình sinh ra đúng tập dữ liệu quan sát được:

$$
\mathcal{L}(\theta) = p_\theta(x_1, x_2, \dots, x_N) = \prod_{i=1}^{N} p_\theta(x_i)
$$

Tích của nhiều số nhỏ hơn $1$ nhanh chóng tiến về $0$ và vượt quá độ chính xác của máy tính (tràn số dưới, underflow). Vì vậy, người ta lấy logarit tự nhiên để biến tích thành tổng và thu được **log-likelihood**:

$$
\log \mathcal{L}(\theta) = \sum_{i=1}^{N} \log p_\theta(x_i)
$$

Trong học sâu, các thuật toán tối ưu thường tìm cực tiểu thay vì tìm cực đại. Vì vậy, người ta đổi dấu biểu thức trên để định nghĩa hàm mất mát **negative log-likelihood (NLL)**:

$$
L_{\text{NLL}}(\theta) = -\sum_{i=1}^{N} \log p_\theta(x_i)
$$

Giải thích ký hiệu:

- $\mathcal{L}(\theta)$: Hàm likelihood của tham số $\theta$ ứng với dữ liệu quan sát được.
- $p_\theta(x_i)$: Xác suất (hoặc mật độ xác suất) của mẫu dữ liệu $x_i$ dưới mô hình tham số $\theta$.
- $L_{\text{NLL}}(\theta)$: Hàm mất mát negative log-likelihood; cực tiểu hóa $L_{\text{NLL}}(\theta)$ tương đương với cực đại hóa $\log \mathcal{L}(\theta)$.

### Ví dụ tính tay

Quay lại bài toán tung đồng xu $3$ lần thu được $2$ mặt ngửa và $1$ mặt sấp. Với tham số $\theta$ là xác suất ra mặt ngửa:

$$
\mathcal{L}(\theta) = \theta \cdot \theta \cdot (1 - \theta) = \theta^2 (1 - \theta)
$$

Tính giá trị hàm likelihood tại hai ứng viên tham số $\theta = 0.2$ và $\theta = 0.7$:

- Với $\theta = 0.2$: $\mathcal{L}(0.2) = 0.2^2 \times 0.8 = 0.04 \times 0.8 = 0.032$.
- Với $\theta = 0.7$: $\mathcal{L}(0.7) = 0.7^2 \times 0.3 = 0.49 \times 0.3 = 0.147$.

Tham số $\theta = 0.7$ cho giá trị likelihood cao gấp hơn $4.5$ lần so với $\theta = 0.2$. Để tìm $\theta$ làm cực đại $\mathcal{L}(\theta)$, ta lấy log-likelihood rồi tính đạo hàm theo $\theta$:

$$
\log \mathcal{L}(\theta) = 2 \log \theta + \log(1 - \theta)
$$

$$
\frac{d}{d\theta} \log \mathcal{L}(\theta) = \frac{2}{\theta} - \frac{1}{1 - \theta} = 0 \implies 2(1 - \theta) = \theta \implies \theta = \frac{2}{3} \approx 0.667
$$

Tỉ lệ $\frac{2}{3}$ khớp với tần suất xuất hiện mặt ngửa trong $3$ lần tung.

### Liên hệ giữa NLL và sai số toàn phương trung bình (MSE)

Xét bài toán hồi quy: mô hình nhận đầu vào $x_i$, dự đoán giá trị $\hat{y}_i = f_\theta(x_i)$ và giả định giá trị thật $y_i$ tuân theo phân phối chuẩn với trung bình $\hat{y}_i$ và phương sai cố định $\sigma^2$:

$$
p_\theta(y_i \mid x_i) = \frac{1}{\sqrt{2\pi \sigma^2}} \exp\left( -\frac{(y_i - \hat{y}_i)^2}{2\sigma^2} \right)
$$

Tính negative log-likelihood trên $N$ mẫu dữ liệu:

$$
L_{\text{NLL}}(\theta) = -\sum_{i=1}^{N} \log p_\theta(y_i \mid x_i) = \frac{N}{2} \log(2\pi \sigma^2) + \frac{1}{2\sigma^2} \sum_{i=1}^{N} (y_i - \hat{y}_i)^2
$$

Số hạng $\frac{N}{2} \log(2\pi \sigma^2)$ và hệ số $\frac{1}{2\sigma^2}$ đều là hằng số không phụ thuộc vào $\theta$. Do đó, cực tiểu hóa $L_{\text{NLL}}(\theta)$ tương đương với cực tiểu hóa tổng bình phương sai số $\sum_{i=1}^{N} (y_i - \hat{y}_i)^2$ (tức hàm mất mát MSE). Nói cách khác, dùng hàm mất mát MSE đồng nghĩa với việc giả định sai số dự đoán tuân theo phân phối Gaussian.

### Ứng dụng trong các chặng

- **Chặng 1 (Autoencoder và VAE)**: Hàm mất mát tái tạo $\|x - f_\theta(z)\|^2$ (MSE) là negative log-likelihood $-\log p_\theta(x \mid z)$, sai khác một hằng số, khi decoder giả định dữ liệu đầu ra tuân theo phân phối Gaussian.
- **Chặng 4 (Normalizing Flow)**: Hàm mất mát $L(D) = -\frac{1}{|D|} \sum_{x \in D} (\log p_Z(f(x)) + \log|\det J_f(x)|)$ là trung bình negative log-likelihood của tập dữ liệu $D$.

## Entropy và cross-entropy

### Trực giác

**Entropy** đo mức độ bất định (độ bất ngờ trung bình) của một phân phối xác suất $p$. Nếu thời tiết ngày mai chắc chắn $100\%$ là trời nắng, thông tin dự báo không mang lại sự bất ngờ nào, nên entropy bằng $0$. Nếu trời có thể nắng, mưa hoặc râm với xác suất ngang nhau, mức độ bất định đạt cực đại và entropy lớn.

Trong lý thuyết thông tin, nếu dùng một mã hóa tối ưu thiết kế riêng cho phân phối thật $p$, độ dài trung bình của mỗi thông điệp bằng entropy $H(p)$. Nếu dùng nhầm bộ mã thiết kế cho một phân phối dự đoán $q$ để mã hóa dữ liệu sinh ra từ phân phối thật $p$, độ dài thông điệp trung bình sẽ dài hơn và được đo bằng **cross-entropy** $H(p, q)$.

### Công thức

Cho biến ngẫu nhiên rời rạc $X$ nhận các giá trị thuộc tập $\mathcal{X}$ với phân phối xác suất thật $p(x)$ và phân phối dự đoán $q(x)$:

- **Entropy** của phân phối $p$:

$$
H(p) = -\sum_{x \in \mathcal{X}} p(x) \log p(x) = \mathbb{E}_{x \sim p}[-\log p(x)]
$$

- **Cross-entropy** giữa phân phối thật $p$ và phân phối dự đoán $q$:

$$
H(p, q) = -\sum_{x \in \mathcal{X}} p(x) \log q(x) = \mathbb{E}_{x \sim p}[-\log q(x)]
$$

Giải thích ký hiệu:

- $p(x)$: Xác suất thực tế của trạng thái $x$ (quy ước $0 \log 0 = 0$).
- $q(x)$: Xác suất do mô hình dự đoán cho trạng thái $x$.
- $H(p)$: Entropy của phân phối $p$, luôn thỏa mãn $H(p) \ge 0$.
- $H(p, q)$: Cross-entropy từ $p$ sang $q$, luôn thỏa mãn $H(p, q) \ge H(p)$.

### Ví dụ tính tay

Xét một bài toán dự đoán token kế tiếp với bộ từ vựng gồm $3$ token: `A`, `B`, `C`. Giả sử phân phối thực tế $p$ và phân phối dự đoán $q$ của mô hình có giá trị như sau (dùng logarit tự nhiên $\ln$):

| Token $x$ | $p(x)$ | $q(x)$ |
| :--- | :--- | :--- |
| `A` | $0.5$ | $0.4$ |
| `B` | $0.3$ | $0.4$ |
| `C` | $0.2$ | $0.2$ |

Tính entropy $H(p)$:

$$
H(p) = -\left( 0.5 \ln(0.5) + 0.3 \ln(0.3) + 0.2 \ln(0.2) \right)
$$

Thay giá trị xấp xỉ $\ln(0.5) \approx -0.693$, $\ln(0.3) \approx -1.204$, $\ln(0.2) \approx -1.609$:

$$
H(p) \approx -\left( 0.5 \times (-0.693) + 0.3 \times (-1.204) + 0.2 \times (-1.609) \right)
$$

$$
H(p) \approx -(-0.3465 - 0.3612 - 0.3218) = 1.0295
$$

Tính cross-entropy $H(p, q)$:

$$
H(p, q) = -\left( 0.5 \ln(0.4) + 0.3 \ln(0.4) + 0.2 \ln(0.2) \right)
$$

Thay giá trị xấp xỉ $\ln(0.4) \approx -0.916$ và $\ln(0.2) \approx -1.609$:

$$
H(p, q) \approx -\left( 0.8 \times (-0.916) + 0.2 \times (-1.609) \right) = -(-0.7328 - 0.3218) = 1.0546
$$

Kết quả $H(p, q) \approx 1.0546$ lớn hơn $H(p) \approx 1.0295$. Khi phân phối dự đoán $q$ trùng với $p$, cross-entropy giảm xuống bằng đúng entropy của $p$.

Trong huấn luyện mô hình ngôn ngữ hoặc mô hình âm thanh rời rạc, tại mỗi bước thời gian chỉ có một token đúng $x^*$ (tức $p(x^*) = 1$ và $p(x) = 0$ với các token khác). Khi đó, công thức cross-entropy rút gọn thành $-\log q(x^*)$, trùng với hàm mất mát negative log-likelihood.

### Ứng dụng trong các chặng

- **Chặng 3 (WaveNet)**: WaveNet lượng tử hóa biên độ âm thanh thành $256$ mức rời rạc và tối ưu hàm mất mát cross-entropy (tức NLL) để dự đoán mức biên độ tại thời điểm $t$.
- **Chặng 8 (HuBERT)**: HuBERT dự đoán nhãn cụm rời rạc tại các khung bị che bằng hàm mất mát cross-entropy.

## Độ phân kỳ Kullback-Leibler (KL divergence)

### Trực giác

**Độ phân kỳ Kullback-Leibler** (KL divergence) đo lượng thông tin bị mất đi khi dùng phân phối xấp xỉ $q$ để thay thế cho phân phối mục tiêu $p$. Đại lượng này bằng phần cross-entropy $H(p, q)$ vượt quá mức tối ưu lý thuyết $H(p)$.

### Công thức và tính chất

Với hai phân phối rời rạc $p$ và $q$ trên cùng tập giá trị $\mathcal{X}$:

$$
D_{KL}(p \parallel q) = H(p, q) - H(p) = \sum_{x \in \mathcal{X}} p(x) \log \frac{p(x)}{q(x)} = \mathbb{E}_{x \sim p}\left[ \log \frac{p(x)}{q(x)} \right]
$$

Với hai phân phối liên tục có hàm mật độ $p(x)$ và $q(x)$, tổng chuyển thành tích phân:

$$
D_{KL}(p \parallel q) = \int p(x) \log \frac{p(x)}{q(x)} \, dx
$$

Giải thích ký hiệu:

- $D_{KL}(p \parallel q)$: Độ phân kỳ KL từ phân phối tham chiếu $p$ đến phân phối xấp xỉ $q$.
- $\log \frac{p(x)}{q(x)}$: Logarit của tỉ số giữa hai xác suất tại cùng một điểm $x$.

Hai tính chất cơ bản của độ phân kỳ KL:

1. **Luôn không âm**: $D_{KL}(p \parallel q) \ge 0$ với mọi cặp phân phối $p, q$ và dấu bằng xảy ra khi và chỉ khi $p(x) = q(x)$ tại mọi điểm.
2. **Không đối xứng**: Nói chung $D_{KL}(p \parallel q) \neq D_{KL}(q \parallel p)$. Vì lý do này, KL divergence được gọi là độ phân kỳ (divergence) chứ không phải khoảng cách (distance).

### Ví dụ tính tay

Sử dụng lại bảng số liệu của $3$ token `A`, `B`, `C` ở mục trên với $p = (0.5, 0.3, 0.2)$ và $q = (0.4, 0.4, 0.2)$.

Tính trực tiếp $D_{KL}(p \parallel q)$:

$$
D_{KL}(p \parallel q) = 0.5 \ln \frac{0.5}{0.4} + 0.3 \ln \frac{0.3}{0.4} + 0.2 \ln \frac{0.2}{0.2}
$$

Thay giá trị $\ln(1.25) \approx 0.2231$, $\ln(0.75) \approx -0.2877$ và $\ln(1) = 0$:

$$
D_{KL}(p \parallel q) \approx 0.5 \times 0.2231 + 0.3 \times (-0.2877) + 0.2 \times 0 = 0.1116 - 0.0863 = 0.0253
$$

Kiểm tra lại bằng hiệu $H(p, q) - H(p)$ đã tính ở mục trước: $1.0546 - 1.0295 = 0.0251$ (sai lệch $0.0002$ do làm tròn số thập phân).

Bây giờ tính theo chiều ngược lại $D_{KL}(q \parallel p)$:

$$
D_{KL}(q \parallel p) = 0.4 \ln \frac{0.4}{0.5} + 0.4 \ln \frac{0.4}{0.3} + 0.2 \ln \frac{0.2}{0.2}
$$

Thay giá trị $\ln(0.8) \approx -0.2231$ và $\ln(1.3333) \approx 0.2877$:

$$
D_{KL}(q \parallel p) \approx 0.4 \times (-0.2231) + 0.4 \times 0.2877 + 0 = -0.0892 + 0.1151 = 0.0259
$$

Kết quả $D_{KL}(p \parallel q) \approx 0.0253$ khác với $D_{KL}(q \parallel p) \approx 0.0259$, minh họa tính không đối xứng của KL divergence.

### KL divergence giữa hai phân phối chuẩn (công thức đóng)

Khi hai phân phối đều là phân phối chuẩn (Gaussian), tích phân trong định nghĩa của KL divergence giải được chính xác thành một công thức đóng (closed-form), không cần lấy mẫu xấp xỉ.

Trong trường hợp 1 chiều, xét $q = \mathcal{N}(\mu, \sigma^2)$ và phân phối chuẩn tắc $p = \mathcal{N}(0, 1)$:

$$
D_{KL}\left(\mathcal{N}(\mu, \sigma^2) \parallel \mathcal{N}(0, 1)\right) = \frac{1}{2} \left( \mu^2 + \sigma^2 - \log(\sigma^2) - 1 \right)
$$

Trong trường hợp $D$ chiều với $q = \mathcal{N}(\mu, \text{diag}(\sigma_1^2, \dots, \sigma_D^2))$ và $p = \mathcal{N}(0, I)$, độ phân kỳ KL bằng tổng trên từng chiều độc lập:

$$
D_{KL}(q \parallel p) = \frac{1}{2} \sum_{j=1}^{D} \left( \mu_j^2 + \sigma_j^2 - \log(\sigma_j^2) - 1 \right)
$$

Ví dụ tính tay trong 1 chiều: cho $q = \mathcal{N}(1, 2^2)$ (tức $\mu = 1, \sigma = 2$) và $p = \mathcal{N}(0, 1)$. Thay vào công thức trên với $\ln(4) \approx 1.386$:

$$
D_{KL}(q \parallel p) = \frac{1}{2} \left( 1^2 + 2^2 - \ln(2^2) - 1 \right) = \frac{1}{2} \left( 1 + 4 - 1.386 - 1 \right) = \frac{2.614}{2} = 1.307
$$

Nếu $\mu = 0$ và $\sigma = 1$, biểu thức trong ngoặc là $0 + 1 - \ln(1) - 1 = 0$, nên $D_{KL} = 0$.

### Ứng dụng trong các chặng

- **Chặng 1 (VAE)**: Thành phần điều chuẩn $D_{KL}(q_\phi(z|x) \parallel p_\theta(z))$ trong hàm mất mát VAE dùng trực tiếp công thức đóng ở trên vì $q_\phi(z|x) = \mathcal{N}(\mu_\phi(x), \text{diag}(\sigma_\phi^2(x)))$ và $p_\theta(z) = \mathcal{N}(0, I)$.
- **Chặng 2 (GAN)**: Độ phân kỳ Jensen-Shannon (JS divergence) dùng trong phân tích lý thuyết của GAN là trung bình cộng của hai độ phân kỳ KL, từ $p$ và từ $q$ đến phân phối trung bình $m = \frac{1}{2}(p + q)$.

## Bất đẳng thức Jensen và dẫn xuất ELBO của VAE

### Bất đẳng thức Jensen

Hàm số $f(x) = \log x$ là một hàm lõm (đồ thị uốn cong xuống dưới, đoạn thẳng nối hai điểm bất kỳ trên đồ thị luôn nằm bên dưới đường cong). Với mọi hàm lõm $f$ và biến ngẫu nhiên $X$, **bất đẳng thức Jensen** phát biểu rằng giá trị của hàm tại điểm trung bình luôn lớn hơn hoặc bằng trung bình của các giá trị hàm:

$$
f(\mathbb{E}[X]) \ge \mathbb{E}[f(X)]
$$

Áp dụng cho hàm $f(x) = \log x$ với biến ngẫu nhiên dương $X$:

$$
\log \mathbb{E}[X] \ge \mathbb{E}[\log X]
$$

Ví dụ kiểm tra bằng số: xét biến ngẫu nhiên $X$ nhận hai giá trị $1$ và $9$ với xác suất đều bằng $0.5$.

- Tính vế trái: $\mathbb{E}[X] = 0.5 \times 1 + 0.5 \times 9 = 5$, suy ra $\ln \mathbb{E}[X] = \ln(5) \approx 1.609$.
- Tính vế phải: $\mathbb{E}[\ln X] = 0.5 \ln(1) + 0.5 \ln(9) = 0 + 0.5 \times 2.197 \approx 1.099$.

Ta có $1.609 \ge 1.099$, đúng như bất đẳng thức $\log \mathbb{E}[X] \ge \mathbb{E}[\log X]$.

### Dẫn xuất ELBO từng bước

Mục tiêu của mô hình VAE là cực đại hóa log-likelihood biên của dữ liệu $\log p_\theta(x)$. Tuy nhiên, $p_\theta(x) = \int p_\theta(x, z) \, dz$ đòi hỏi tích phân trên toàn bộ không gian ẩn $z$ nên không tính trực tiếp được. Ta đưa phân phối xấp xỉ $q_\phi(z|x)$ của encoder vào để tìm một cận dưới tính được.

Quá trình biến đổi $\log p_\theta(x)$ gồm các bước sau:

1. Viết xác suất biên $p_\theta(x)$ dưới dạng tích phân của phân phối đồng thời $p_\theta(x, z)$:

$$
\log p_\theta(x) = \log \int p_\theta(x, z) \, dz
$$

2. Nhân cả tử và mẫu trong dấu tích phân với phân phối xấp xỉ $q_\phi(z|x) > 0$:

$$
\log p_\theta(x) = \log \int q_\phi(z|x) \frac{p_\theta(x, z)}{q_\phi(z|x)} \, dz
$$

3. Viết lại tích phân theo $q_\phi(z|x)$ thành kỳ vọng $\mathbb{E}_{z \sim q_\phi(z|x)}[\cdot]$:

$$
\log p_\theta(x) = \log \mathbb{E}_{z \sim q_\phi(z|x)}\left[ \frac{p_\theta(x, z)}{q_\phi(z|x)} \right]
$$

4. Áp dụng bất đẳng thức Jensen ($\log \mathbb{E}[\cdot] \ge \mathbb{E}[\log(\cdot)]$) để đưa dấu $\log$ vào trong kỳ vọng:

$$
\log p_\theta(x) \ge \mathbb{E}_{z \sim q_\phi(z|x)}\left[ \log \frac{p_\theta(x, z)}{q_\phi(z|x)} \right]
$$

5. Khai triển phân phối đồng thời theo quy tắc nhân xác suất $p_\theta(x, z) = p_\theta(x|z) p_\theta(z)$:

$$
\log p_\theta(x) \ge \mathbb{E}_{z \sim q_\phi(z|x)}\left[ \log \frac{p_\theta(x|z) p_\theta(z)}{q_\phi(z|x)} \right]
$$

6. Tách logarit của tích thành tổng hai logarit ($\log(ab) = \log a + \log b$) và dùng tính tuyến tính của kỳ vọng:

$$
\log p_\theta(x) \ge \mathbb{E}_{z \sim q_\phi(z|x)}[\log p_\theta(x|z)] + \mathbb{E}_{z \sim q_\phi(z|x)}\left[ \log \frac{p_\theta(z)}{q_\phi(z|x)} \right]
$$

7. Đảo phân số trong logarit thứ hai ($\log \frac{a}{b} = -\log \frac{b}{a}$) để nhận ra định nghĩa của $D_{KL}(q_\phi(z|x) \parallel p_\theta(z))$:

$$
\log p_\theta(x) \ge \mathbb{E}_{z \sim q_\phi(z|x)}[\log p_\theta(x|z)] - D_{KL}\left(q_\phi(z|x) \parallel p_\theta(z)\right)
$$

Vế phải của bất đẳng thức cuối cùng là **Evidence Lower Bound (ELBO)**, cận dưới của log-likelihood (log-evidence) của dữ liệu.

### Nối với hàm mất mát VAE ở Chặng 1

Vì ELBO là cận dưới của $\log p_\theta(x)$, đẩy ELBO lên cao thường kéo $\log p_\theta(x)$ tăng theo. Để huấn luyện bằng thuật toán hạ gradient (gradient descent), ta đổi dấu ELBO để thu được hàm mất mát cần cực tiểu hóa của VAE:

$$
L_{VAE}(\theta, \phi) = -\text{ELBO} = -\mathbb{E}_{z \sim q_\phi(z|x)}[\log p_\theta(x|z)] + D_{KL}\left(q_\phi(z|x) \parallel p_\theta(z)\right)
$$

Công thức này khớp với biểu thức ở [Chặng 1](../chang/01-autoencoder-vae.md):

- Số hạng thứ nhất $-\mathbb{E}_{z \sim q_\phi(z|x)}[\log p_\theta(x|z)]$ là mất mát tái tạo (reconstruction loss), buộc decoder khôi phục chính xác dữ liệu $x$ từ mã ẩn $z$.
- Số hạng thứ hai $D_{KL}(q_\phi(z|x) \parallel p_\theta(z))$ là thành phần điều chuẩn, buộc phân phối của encoder $q_\phi(z|x)$ bám sát phân phối chuẩn $\mathcal{N}(0, I)$ để không gian ẩn liên tục và không có lỗ hổng.

## Tự kiểm tra

1. Một mô hình ngôn ngữ dự đoán xác suất cho token tiếp theo trên bộ từ vựng gồm $2$ ký tự `0` và `1`. Tại một bước, ký tự thực tế là `0` (tức $p(0) = 1, p(1) = 0$), còn mô hình dự đoán $q(0) = 0.8$ và $q(1) = 0.2$. Tính cross-entropy $H(p, q)$ theo logarit tự nhiên.

??? note "Đáp án"
    Áp dụng công thức cross-entropy:

    $$
    H(p, q) = -p(0) \ln q(0) - p(1) \ln q(1) = -1 \times \ln(0.8) - 0 \times \ln(0.2) = -\ln(0.8) \approx 0.2231
    $$

2. Cho hai phân phối rời rạc trên hai trạng thái: $p = (0.5, 0.5)$ và $q = (0.25, 0.75)$. Tính $D_{KL}(p \parallel q)$ theo logarit tự nhiên (lấy $\ln(2) \approx 0.6931$ và $\ln(1.5) \approx 0.4055$).

??? note "Đáp án"
    Áp dụng công thức độ phân kỳ KL:

    $$
    D_{KL}(p \parallel q) = 0.5 \ln \frac{0.5}{0.25} + 0.5 \ln \frac{0.5}{0.75} = 0.5 \ln(2) - 0.5 \ln(1.5)
    $$

    Thay giá trị xấp xỉ:

    $$
    D_{KL}(p \parallel q) \approx 0.5 \times 0.6931 - 0.5 \times 0.4055 = 0.3466 - 0.2028 = 0.1438
    $$

3. Trong mô hình VAE 1 chiều, encoder xuất ra $\mu = 0$ và $\sigma = 1$ cho một điểm dữ liệu $x$. Giá trị của số hạng $D_{KL}(q_\phi(z|x) \parallel \mathcal{N}(0, 1))$ bằng bao nhiêu?

??? note "Đáp án"
    Thay $\mu = 0$ và $\sigma = 1$ vào công thức đóng:

    $$
    D_{KL} = \frac{1}{2} \left( 0^2 + 1^2 - \ln(1^2) - 1 \right) = \frac{1}{2} (1 - 0 - 1) = 0
    $$

    Phân phối dự đoán $q_\phi(z|x)$ trùng với phân phối tiên nghiệm $\mathcal{N}(0, 1)$ nên độ phân kỳ KL bằng $0$.

4. Vì sao trong hàm mất mát của VAE, ta cộng thêm $+D_{KL}(q_\phi(z|x) \parallel p_\theta(z))$ trong khi biểu thức ELBO ban đầu có dấu trừ trước $D_{KL}$?

??? note "Đáp án"
    Mục tiêu ban đầu là cực đại hóa $\text{ELBO} = \mathbb{E}[\log p_\theta(x|z)] - D_{KL}$. Khi chuyển sang bài toán cực tiểu hóa hàm mất mát $L_{VAE} = -\text{ELBO}$, dấu của cả hai số hạng đều bị đảo ngược, do đó $-D_{KL}$ trở thành $+D_{KL}$.
