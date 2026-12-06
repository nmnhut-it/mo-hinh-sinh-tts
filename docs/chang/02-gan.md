# Chặng 2: Generative Adversarial Networks (GAN và WGAN)

!!! tip "Toán cần biết trước"
    [Xác suất](../toan/04-xac-suat.md), [Likelihood, entropy và KL](../toan/06-likelihood-entropy-kl.md).

## Generative Adversarial Network (GAN)

- **Ý tưởng chính**: Tạo ra một cuộc tranh tài đối kháng giữa hai mạng: Generator ($G$) đóng vai người làm giả dữ liệu và Discriminator ($D$) đóng vai cảnh sát phân biệt dữ liệu thật và dữ liệu giả.
- **Hình ảnh trực giác**: Kẻ in tiền giả ($G$) tìm cách nâng cao tay nghề để qua mặt viên cảnh sát ($D$), còn viên cảnh sát liên tục soi lỗi để không bị lừa.
- **Hàm mất mát (minimax loss)**:

$$
\min_G \max_D V(D,G) = \mathbb{E}_{x \sim p_r}[\log D(x)] + \mathbb{E}_{z \sim p_z}[\log(1 - D(G(z)))]
$$

*Giải thích ký hiệu*:

- $p_r$: Phân phối dữ liệu thật.
- $p_z$: Phân phối nhiễu đầu vào ngẫu nhiên.
- $D(x)$: Xác suất $D$ đánh giá $x$ là dữ liệu thật (từ 0 đến 1).
- $G(z)$: Mẫu giả do $G$ tạo ra từ nhiễu $z$.

- **Sinh mẫu khi suy luận**: Truyền vector nhiễu $z \sim p_z$ qua Generator $G(z)$ để có mẫu mới, chỉ trong một bước.
- **Hạn chế**: Khó hội tụ khi huấn luyện, dễ mất gradient (vanishing gradient) và đặc biệt là hiện tượng sụp mode (mode collapse): Generator chỉ sinh ra một vài loại mẫu giống nhau.

## Wasserstein GAN (WGAN)

- **Ý tưởng chính**: Thay độ phân kỳ Jensen-Shannon (JS divergence) bằng khoảng cách Wasserstein (Earth Mover's Distance) để đo chênh lệch giữa phân phối thật và giả, giúp gradient mượt ngay cả khi hai phân phối không chồng lấp.
- **Hình ảnh trực giác**: Khoảng cách Wasserstein đo lượng công tối thiểu cần để di chuyển một đống đất (phân phối giả) thành hình dạng của đống đất khác (phân phối thật).
- **Hàm mất mát**:

$$
\min_G \max_{D \in \mathcal{D}_L} \mathbb{E}_{x \sim p_r}[D(x)] - \mathbb{E}_{z \sim p_z}[D(G(z))]
$$

*Giải thích ký hiệu*:

- $\mathcal{D}_L$: Tập hợp các hàm Critic (thay cho Discriminator) thỏa mãn điều kiện 1-Lipschitz (được ép bằng kỹ thuật kẹp trọng số, weight clipping, trong khoảng $[-c, c]$).

- **Khắc phục và hạn chế**: WGAN giảm mạnh hiện tượng mất gradient và giúp quá trình huấn luyện ổn định hơn nhiều. WGAN giảm hiện tượng mode collapse nhưng không loại bỏ hoàn toàn hiện tượng này.
- **Nguồn nên đọc**: *From GAN to WGAN* (Lil'Log); *Generative Adversarial Nets*, Goodfellow và cộng sự (2014). Xem [Nguồn tham khảo](../nguon-tham-khao.md).
