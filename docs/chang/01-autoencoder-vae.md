# Chặng 1: Autoencoder và Variational Autoencoder (VAE)

!!! tip "Toán cần biết trước"
    [Vector và ma trận](../toan/01-vector-ma-tran.md), [Xác suất](../toan/04-xac-suat.md), [Likelihood, entropy và KL](../toan/06-likelihood-entropy-kl.md).

## Autoencoder (AE)

- **Ý tưởng chính**: Nén dữ liệu đầu vào cao chiều $x$ thành một vector biểu diễn nén $z$ ở không gian ẩn (latent space) thông qua mạng Encoder, sau đó giải nén từ $z$ để tái tạo lại $x'$ thông qua mạng Decoder.
- **Hình ảnh trực giác**: Giống như việc tóm tắt một cuốn sách 500 trang thành một bản tóm tắt 1 trang, rồi đưa cho một người khác viết lại thành cuốn sách mới dựa trên bản tóm tắt đó.
- **Hàm mất mát (training loss)**:

$$
L_{AE}(\theta, \phi) = \|x - f_\theta(g_\phi(x))\|^2
$$

*Giải thích ký hiệu*:

- $x$: Dữ liệu đầu vào gốc.
- $g_\phi(\cdot)$: Hàm mã hóa (Encoder) với tham số $\phi$.
- $f_\theta(\cdot)$: Hàm giải mã (Decoder) với tham số $\theta$.
- $\|\cdot\|^2$: Mất mát tái tạo (reconstruction loss), thường dùng bình phương khoảng cách Euclid (MSE).

- **Sinh mẫu khi suy luận**: Truyền dữ liệu mới qua Encoder để lấy vector $z$, hoặc đưa $z$ qua Decoder. Autoencoder thuần túy không thể sinh dữ liệu mới ngẫu nhiên vì không gian ẩn $z$ không liên tục và có nhiều lỗ hổng (gaps).
- **Hạn chế**: AE chỉ nén điểm dữ liệu chứ không học phân phối xác suất, do đó chọn ngẫu nhiên một $z$ bất kỳ sẽ tạo ra đầu ra không có nghĩa.

## Variational Autoencoder (VAE)

- **Ý tưởng chính**: Đặt điều kiện cho không gian ẩn tuân theo một phân phối xác suất chuẩn (thường là Gaussian $\mathcal{N}(0, I)$). Thay vì ép Encoder xuất ra một điểm $z$, ta ép Encoder xuất ra các tham số của phân phối (giá trị trung bình $\mu$ và độ lệch chuẩn $\sigma$).
- **Hình ảnh trực giác**: Thay vì vẽ một điểm cố định trên bản đồ không gian ẩn, VAE tạo ra một vùng mây xác suất xung quanh điểm đó.
- **Hàm mất mát (ELBO, Evidence Lower Bound)**:

$$
L_{VAE}(\theta, \phi) = -\mathbb{E}_{z \sim q_\phi(z|x)}[\log p_\theta(x|z)] + D_{KL}(q_\phi(z|x) \parallel p_\theta(z))
$$

*Giải thích ký hiệu*:

- $q_\phi(z|x)$: Phân phối ẩn xấp xỉ do Encoder dự đoán.
- $p_\theta(x|z)$: Phân phối dữ liệu tạo ra do Decoder dự đoán (thành phần tái tạo, reconstruction term).
- $D_{KL}(\cdot \parallel \cdot)$: Độ phân kỳ Kullback-Leibler (KL divergence), đo sự chênh lệch giữa phân phối $q_\phi(z|x)$ và phân phối prior $p_\theta(z) = \mathcal{N}(0, I)$.

- **Kỹ thuật reparameterization trick**: Do bước lấy mẫu $z \sim q_\phi(z|x)$ ngẫu nhiên làm đứt gãy lan truyền ngược (backpropagation), VAE tách sự ngẫu nhiên ra ngoài: $z = \mu_\phi(x) + \sigma_\phi(x) \odot \epsilon$, với $\epsilon \sim \mathcal{N}(0, I)$.
- **Sinh mẫu khi suy luận**: Lấy mẫu ngẫu nhiên $z \sim \mathcal{N}(0, I)$, truyền qua Decoder $f_\theta(z)$ để sinh dữ liệu hoàn toàn mới $x_{new}$.
- **Khắc phục và hạn chế**: VAE khắc phục điểm yếu của AE: có thể lấy mẫu ngẫu nhiên $z$ để sinh dữ liệu mới. Hạn chế còn lại là đầu ra (ảnh hoặc dạng sóng) thường bị mờ (blurry) do các giả định phân phối Gaussian và mất mát trung bình MSE.
- **Nguồn nên đọc**: *From Autoencoder to Beta-VAE* (Lil'Log); *Auto-Encoding Variational Bayes*, Kingma và Welling (2014). Xem [Nguồn tham khảo](../nguon-tham-khao.md).
