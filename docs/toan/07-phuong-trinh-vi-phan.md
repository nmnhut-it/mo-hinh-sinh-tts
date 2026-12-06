# Bài 7. Phương trình vi phân

Ở [Bài 4](04-xac-suat.md) và [Bài 5](05-doi-bien.md), phép biến đổi từ nhiễu sang dữ liệu được thực hiện qua một hoặc vài bước rời rạc. Tuy nhiên, quá trình biến đổi cũng có thể diễn ra liên tục theo thời gian, giống như một hạt bụi trôi dần từ vị trí nhiễu ban đầu về đúng vị trí của một mẫu dữ liệu thật. Công cụ toán học mô tả chuyển động liên tục này là **phương trình vi phân** (differential equation).

## Phương trình vi phân thường (ODE) và trường vector

### Trực giác

Hình dung mặt nước đang chảy trên một dòng sông. Tại mọi vị trí $x$ trên mặt sông và tại mọi thời điểm $t$, dòng nước đều có một hướng chảy và một tốc độ nhất định, biểu diễn bằng một mũi tên vận tốc. Tập hợp tất cả các mũi tên vận tốc tại mọi điểm trong không gian và theo thời gian được gọi là **trường vector** (vector field).

Nếu thả một chiếc lá tại vị trí ban đầu $x_0$ ở thời điểm $t = 0$, chiếc lá sẽ trôi theo các mũi tên vận tốc đó và vạch ra một đường đi liên tục gọi là **quỹ đạo** (trajectory). Khi biết vị trí xuất phát và biết mũi tên vận tốc ở mọi nơi, ta xác định được vị trí của chiếc lá tại bất kỳ thời điểm nào.

### Công thức

**Phương trình vi phân thường** (ordinary differential equation, viết tắt là **ODE**) mô tả mối liên hệ giữa tốc độ thay đổi của trạng thái $x(t)$ theo thời gian $t$ và trường vận tốc $v(x, t)$:

$$
\frac{dx(t)}{dt} = v(x(t), t), \qquad x(0) = x_0
$$

Giải thích ký hiệu:

- $t$: Biến thời gian (trong các mô hình sinh, thường chạy từ $t = 0$ đến $t = 1$).
- $x(t)$ (còn viết gọn là $x_t$): Vị trí của điểm dữ liệu trong không gian tại thời điểm $t$.
- $\frac{dx(t)}{dt}$: Đạo hàm của vị trí theo thời gian, tức là vector vận tốc tức thời của điểm tại thời điểm $t$.
- $v(x, t)$: Trường vận tốc (hoặc trường vector), là hàm nhận đầu vào là vị trí $x$ và thời điểm $t$, trả về vector vận tốc tại điểm đó.
- $x_0$: Điều kiện ban đầu (vị trí xuất phát tại $t = 0$).

### Ví dụ tính tay

Xét chuyển động một chiều với phương trình vi phân đơn giản:

$$
\frac{dx}{dt} = 2t, \qquad x(0) = 1
$$

Trường vận tốc ở đây là $v(x, t) = 2t$, nghĩa là tốc độ tăng tỉ lệ thuận với thời gian $t$.

Để tìm hàm vị trí $x(t)$ có đạo hàm bằng $2t$, ta lấy nguyên hàm theo biến $t$:

$$
x(t) = t^2 + C
$$

Thay điều kiện ban đầu $x(0) = 1$ vào công thức trên:

$$
0^2 + C = 1 \implies C = 1
$$

Vậy nghiệm chính xác của phương trình là $x(t) = t^2 + 1$. Kiểm tra lại bằng cách lấy đạo hàm: $\frac{d}{dt}(t^2 + 1) = 2t$ và tại $t = 0$ ta có $x(0) = 1$.

### Ứng dụng trong các chặng

- **Chặng 5 (Score-based SDE và DDIM)**: Quá trình khử nhiễu xác định được viết dưới dạng probability flow ODE.
- **Chặng 6 (Flow Matching và Rectified Flow)** và **Chặng 10 (F5-TTS)**: Mô hình học một mạng nơ-ron $v_\theta(t, x_t)$ làm trường vận tốc. Khi sinh âm thanh, mô hình giải phương trình $\frac{dx_t}{dt} = v_\theta(t, x_t)$ từ $t = 0$ đến $t = 1$ để biến nhiễu $x_0$ thành đặc trưng âm thanh $x_1$.

## Giải số ODE: phương pháp Euler và phương pháp midpoint

### Trực giác

Trong học sâu, trường vận tốc $v_\theta(x, t)$ là một mạng nơ-ron phức tạp nên không thể tìm công thức nghiệm chính xác bằng tay. Thay vào đó, máy tính chia khoảng thời gian từ $t = 0$ đến $t = 1$ thành $N$ bước nhỏ có độ dài $h = \frac{1}{N}$ và bước dần từng đoạn ngắn.

- **Phương pháp Euler**: Tại vị trí hiện tại $x_t$, ta nhìn mũi tên vận tốc $v(x_t, t)$ và đi thẳng theo hướng mũi tên đó trong khoảng thời gian $h$. Cách làm này giả định vận tốc không đổi suốt cả bước đi.
- **Phương pháp midpoint (điểm giữa)**: Đi thẳng suốt cả bước theo vận tốc đầu bước sẽ bị lệch nếu đường đi bị cong. Để chính xác hơn, ta đi thử một nửa bước để đến điểm giữa, đo lại mũi tên vận tốc tại điểm giữa đó, rồi dùng vận tốc ở điểm giữa để đi trọn cả bước từ vị trí ban đầu.

### Công thức

Cho kích thước bước thời gian là $h > 0$. Từ vị trí $x_t$ tại thời điểm $t$, vị trí tiếp theo $x_{t+h}$ được tính như sau.

**Phương pháp Euler**:

$$
x_{t+h} = x_t + h \cdot v(x_t, t)
$$

**Phương pháp midpoint**:

$$
x_{\text{mid}} = x_t + \frac{h}{2} \cdot v(x_t, t)
$$

$$
x_{t+h} = x_t + h \cdot v\left(x_{\text{mid}}, t + \frac{h}{2}\right)
$$

Giải thích ký hiệu:

- $h$: Kích thước bước thời gian (step size). Nếu chia đoạn $[0, 1]$ thành $N$ bước đều nhau thì $h = \frac{1}{N}$.
- $x_{\text{mid}}$: Vị trí ước lượng tại thời điểm giữa bước $t + \frac{h}{2}$.
- **NFE (Number of Function Evaluations)**: Số lần gọi hàm vận tốc $v(x, t)$ trong toàn bộ quá trình giải ODE. Mỗi lần gọi $v$ tương ứng với một lượt chạy suy luận (forward pass) qua mạng nơ-ron. Với $N$ bước thời gian, phương pháp Euler cần $N$ NFE, còn phương pháp midpoint cần $2N$ NFE vì mỗi bước phải tính $v$ hai lần.

### Ví dụ tính tay

Xét phương trình vi phân đã giải ở mục trước:

$$
\frac{dx}{dt} = 2t, \qquad x(0) = 1
$$

Ta cần ước lượng giá trị $x(1)$ (nghiệm đúng là $x(1) = 1^2 + 1 = 2$) bằng cách chia đoạn $[0, 1]$ thành $N = 2$ bước, mỗi bước có độ dài $h = 0.5$.

**Cách 1: Dùng phương pháp Euler ($2$ bước, $2$ NFE)**

- Bước 1 (từ $t = 0$ đến $t = 0.5$):
    - Vận tốc tại $t = 0$: $v(x_0, 0) = 2 \times 0 = 0$.
    - Vị trí mới: $x_{0.5} = 1 + 0.5 \times 0 = 1$.
- Bước 2 (từ $t = 0.5$ đến $t = 1$):
    - Vận tốc tại $t = 0.5$: $v(x_{0.5}, 0.5) = 2 \times 0.5 = 1$.
    - Vị trí mới: $x_1 = 1 + 0.5 \times 1 = 1.5$.

Kết quả xấp xỉ của Euler là $1.5$, sai lệch $0.5$ đơn vị so với nghiệm đúng $2$.

**Cách 2: Dùng phương pháp midpoint ($2$ bước, $4$ NFE)**

- Bước 1 (từ $t = 0$ đến $t = 0.5$, điểm giữa ở $t = 0.25$):
    - Vận tốc tại đầu bước $t = 0$: $v(x_0, 0) = 2 \times 0 = 0$.
    - Vị trí điểm giữa: $x_{\text{mid}} = 1 + 0.25 \times 0 = 1$.
    - Vận tốc tại điểm giữa $t = 0.25$: $v(x_{\text{mid}}, 0.25) = 2 \times 0.25 = 0.5$.
    - Vị trí cuối bước: $x_{0.5} = 1 + 0.5 \times 0.5 = 1.25$.
- Bước 2 (từ $t = 0.5$ đến $t = 1$, điểm giữa ở $t = 0.75$):
    - Vận tốc tại đầu bước $t = 0.5$: $v(x_{0.5}, 0.5) = 2 \times 0.5 = 1$.
    - Vị trí điểm giữa: $x_{\text{mid}} = 1.25 + 0.25 \times 1 = 1.5$.
    - Vận tốc tại điểm giữa $t = 0.75$: $v(x_{\text{mid}}, 0.75) = 2 \times 0.75 = 1.5$.
    - Vị trí cuối bước: $x_1 = 1.25 + 0.5 \times 1.5 = 1.25 + 0.75 = 2$.

Phương pháp midpoint cho kết quả bằng $2$, khớp với nghiệm đúng chỉ sau $2$ bước.

### Quỹ đạo thẳng và quỹ đạo cong

Sai số của bộ giải ODE phụ thuộc trực tiếp vào độ cong của quỹ đạo:

- **Quỹ đạo cong**: Vận tốc $v(x_t, t)$ liên tục đổi hướng và độ lớn dọc đường đi. Nếu dùng phương pháp Euler với bước $h$ lớn, điểm đi thẳng theo tiếp tuyến ban đầu sẽ văng ra khỏi đường cong. Muốn giảm sai số, mô hình buộc phải chia nhỏ $h$ thành hàng trăm bước, kéo theo NFE rất lớn và thời gian sinh mẫu chậm.
- **Quỹ đạo thẳng**: Nếu điểm di chuyển dọc theo một đường thẳng với vận tốc không đổi $v(x_t, t) = c$, mũi tên vận tốc ở đầu bước giống hệt mũi tên vận tốc ở mọi điểm còn lại. Khi đó, công thức Euler cho ra $x_{t+h} = x_t + h \cdot c$, trùng với đường đi thực tế. Chỉ cần **một bước Euler duy nhất** ($N = 1, h = 1$) là đi tới đích chính xác mà không có sai số rời rạc hóa.

### Ứng dụng trong các chặng

- **Chặng 6 (Rectified Flow)**: Kỹ thuật reflow làm thẳng các quỹ đạo dòng chảy để giảm số bước giải ODE khi suy luận.
- **Chặng 10 (F5-TTS)**: Khi suy luận, F5-TTS dùng bộ giải ODE Euler với $32$ bước mặc định ($16$ bước ở chế độ nhanh). Nhờ quỹ đạo gần thẳng của flow matching, số bước này nhỏ hơn rất nhiều so với mức $1000$ bước của DDPM truyền thống.

## SDE, hàm score và probability flow ODE

### Chuyển động Brown và phương trình vi phân ngẫu nhiên (SDE)

Nếu ODE mô tả chuyển động xác định (biết vị trí đầu là biết chắc chắn quỹ đạo), thì **phương trình vi phân ngẫu nhiên** (stochastic differential equation, viết tắt là **SDE**) mô tả chuyển động vừa có xu hướng trôi có hướng, vừa bị nhiễu ngẫu nhiên xô đẩy liên tục tại mọi thời điểm.

Hình ảnh trực giác là một hạt phấn hoa lơ lửng trong cốc nước: hạt phấn vừa trôi theo dòng chảy nhẹ của nước, vừa rung lắc hỗn loạn do va chạm với các phân tử nước. Chuyển động rung lắc ngẫu nhiên liên tục đó được mô hình hóa bằng **chuyển động Brown** (Brownian motion), ký hiệu là $w$.

Một SDE có dạng tổng quát:

$$
dx = f(x, t)\,dt + g(t)\,dw
$$

Giải thích ký hiệu:

- $f(x, t)\,dt$: Thành phần trôi xác định (drift), giống với vận tốc trong ODE.
- $dw$: Gia số nhiễu Gaussian vô cùng nhỏ trong khoảng thời gian $dt$ (có phương sai bằng $dt$).
- $g(t)$: Hệ số khuếch tán (diffusion coefficient), điều chỉnh độ mạnh của nhiễu tại thời điểm $t$.

### Hàm score và phương trình liên tục

Để đảo ngược quá trình thêm nhiễu (đi từ nhiễu về dữ liệu), mô hình cần biết hướng nào dẫn về vùng có mật độ dữ liệu cao. Hướng đó được đo bằng **hàm score** (score function), ký hiệu là $\nabla_x \log p_t(x)$:

- $p_t(x)$ là hàm mật độ xác suất của dữ liệu tại thời điểm $t$.
- $\nabla_x \log p_t(x)$ là gradient (đạo hàm riêng theo tọa độ không gian $x$, xem [Bài 3](03-dao-ham-jacobian.md)) của logarit mật độ. Tại mỗi điểm, mũi tên này chỉ theo hướng mật độ tăng nhanh nhất, tức là hướng về vùng dữ liệu tập trung dày đặc.

Khi một đám mây điểm di chuyển trong không gian dưới tác động của trường vận tốc $v(x, t)$, mật độ xác suất $p_t(x)$ tại mỗi vùng cũng thay đổi theo. Nếu các mũi tên vận tốc hội tụ vào một vùng, mật độ tại vùng đó tăng lên; nếu các mũi tên tỏa ra xa, mật độ giảm xuống. Nguyên lý bảo toàn tổng xác suất (tổng xác suất toàn không gian luôn bằng $1$, không tự sinh ra hay mất đi) được diễn tả bằng **phương trình liên tục** (continuity equation):

$$
\frac{\partial p_t(x)}{\partial t} + \nabla_x \cdot \left( p_t(x)\, v(x, t) \right) = 0
$$

Trong đó $\nabla_x \cdot (\cdot)$ là toán tử phân kỳ (divergence), đo mức độ tỏa ra hay tụ lại của dòng chảy mật độ tại điểm $x$. Phương trình này khẳng định tốc độ tăng mật độ tại một điểm bằng đúng lượng mật độ chảy dồn vào điểm đó.

### Probability flow ODE

Từ phương trình liên tục, một kết quả quan trọng của mô hình diffusion liên tục cho thấy: với mọi quá trình khuếch tán ngẫu nhiên dạng SDE, luôn tồn tại một phương trình vi phân thường xác định gọi là **probability flow ODE** tạo ra cùng một phân phối xác suất $p_t(x)$ tại mọi thời điểm $t$:

$$
dx = \left[ f(x, t) - \frac{1}{2} g(t)^2 \nabla_x \log p_t(x) \right] dt
$$

Nhờ có probability flow ODE, quá trình sinh dữ liệu không cần bơm thêm nhiễu ngẫu nhiên ở từng bước như SDE, mà có thể giải như một bài toán ODE thông thường bằng các bộ giải như Euler hoặc midpoint.

### Ứng dụng trong các chặng

- **Chặng 5 (Diffusion và Score-based SDE)**: Bài này giải thích mối liên hệ giữa việc thêm nhiễu theo SDE, mạng dự đoán nhiễu (tỉ lệ với hàm score $\nabla_x \log p_t(x)$ nhưng ngược dấu) và cách lấy mẫu nhanh không nhiễu bằng probability flow ODE (cơ sở toán học của DDIM).

## Flow Matching trong F5-TTS

### Trực giác

Thay vì bắt đầu từ việc thêm nhiễu dần rồi tìm cách đảo ngược SDE phức tạp, **Flow Matching** tiếp cận trực tiếp bài toán nối hai phân phối: một đầu là nhiễu chuẩn $x_0 \sim \mathcal{N}(0, I)$ tại $t = 0$, đầu kia là dữ liệu thật $x_1$ tại $t = 1$.

Cách nối đơn giản nhất giữa hai điểm $x_0$ và $x_1$ là một đoạn thẳng. Khi cho thời gian $t$ chạy đều từ $0$ đến $1$, điểm $x_t$ trượt đều trên đoạn thẳng nối từ $x_0$ đến $x_1$ với vận tốc không đổi.

### Công thức

Trong F5-TTS (trường hợp $\sigma_{\min} = 0$), đường đi nội suy tuyến tính giữa mẫu nhiễu $x_0$ và mẫu dữ liệu $x_1$ được định nghĩa là:

$$
x_t = (1 - t)\,x_0 + t\,x_1, \qquad t \in [0, 1]
$$

Lấy đạo hàm của $x_t$ theo thời gian $t$, ta thu được trường vận tốc mục tiêu (target velocity):

$$
u_t(x_t \mid x_0, x_1) = \frac{dx_t}{dt} = -x_0 + x_1 = x_1 - x_0
$$

Giải thích ký hiệu:

- $t \in [0, 1]$: Thời điểm lấy mẫu ngẫu nhiên từ phân phối đều $U[0, 1]$ khi huấn luyện.
- $x_0$: Mẫu nhiễu nguồn lấy từ phân phối chuẩn $\mathcal{N}(0, I)$.
- $x_1$: Mẫu đặc trưng âm thanh thật (log mel-filterbank) trong tập huấn luyện.
- $x_t$: Điểm trung gian nằm trên đoạn thẳng nối $x_0$ và $x_1$ tại thời điểm $t$.
- $x_1 - x_0$: Vector vận tốc hằng số hướng thẳng từ điểm nhiễu $x_0$ tới điểm dữ liệu $x_1$.

Mạng nơ-ron $v_\theta(t, x_t)$ được huấn luyện để dự đoán vector vận tốc này bằng hàm mất mát bình phương sai số (MSE):

$$
L_{\text{CFM}}(\theta) = \mathbb{E}_{t, x_0, x_1} \left[ \left\| v_\theta(t, x_t) - (x_1 - x_0) \right\|^2 \right]
$$

### Ví dụ tính tay

Giả sử dữ liệu có $2$ chiều. Tại một bước huấn luyện, ta lấy được mẫu nhiễu $x_0$ và mẫu dữ liệu thật $x_1$:

$$
x_0 =
\begin{pmatrix}
2 \\
-1
\end{pmatrix},
\qquad
x_1 =
\begin{pmatrix}
6 \\
7
\end{pmatrix}
$$

Chọn thời điểm ngẫu nhiên $t = 0.25$.

**Bước 1: Tính vị trí trung gian $x_t$**

$$
x_{0.25} = (1 - 0.25)
\begin{pmatrix}
2 \\
-1
\end{pmatrix}
+ 0.25
\begin{pmatrix}
6 \\
7
\end{pmatrix}
= 0.75
\begin{pmatrix}
2 \\
-1
\end{pmatrix}
+ 0.25
\begin{pmatrix}
6 \\
7
\end{pmatrix}
=
\begin{pmatrix}
1.5 + 1.5 \\
-0.75 + 1.75
\end{pmatrix}
=
\begin{pmatrix}
3 \\
1
\end{pmatrix}
$$

**Bước 2: Tính vector vận tốc mục tiêu $u_t$**

$$
u_{0.25} = x_1 - x_0 =
\begin{pmatrix}
6 - 2 \\
7 - (-1)
\end{pmatrix}
=
\begin{pmatrix}
4 \\
8
\end{pmatrix}
$$

**Bước 3: Kiểm tra bằng cách giải ODE với phương pháp Euler**

Giả sử mạng nơ-ron đã học hoàn hảo trường vận tốc này và luôn dự đoán đúng $v_\theta(t, x_t) = \begin{pmatrix} 4 \\ 8 \end{pmatrix}$ dọc theo quỹ đạo. Khi suy luận từ điểm xuất phát $x_0 = \begin{pmatrix} 2 \\ -1 \end{pmatrix}$ chỉ với **một bước Euler** ($N = 1, h = 1$):

$$
x_1^{\text{dự đoán}} = x_0 + 1 \cdot v_\theta(0, x_0) =
\begin{pmatrix}
2 \\
-1
\end{pmatrix}
+
\begin{pmatrix}
4 \\
8
\end{pmatrix}
=
\begin{pmatrix}
6 \\
7
\end{pmatrix}
$$

Kết quả thu được khớp chính xác với mẫu dữ liệu $x_1$. Khi huấn luyện trên nhiều cặp $(x_0, x_1)$, các đoạn thẳng nối từng cặp có thể cắt nhau trong không gian; trường vận tốc mà mạng học được là trung bình của các hướng tại mỗi điểm nên quỹ đạo khi suy luận hơi cong. Vì vậy F5-TTS dùng $16$ đến $32$ bước Euler để bám sát quỹ đạo.

### Ứng dụng trong các chặng

- **Chặng 6 (Flow Matching)** và **Chặng 10 (F5-TTS)**: Cơ chế huấn luyện và suy luận của F5-TTS dựa trực tiếp trên công thức nội suy $x_t = (1 - t)\,x_0 + t\,x_1$, mục tiêu vận tốc $x_1 - x_0$ và bộ giải ODE Euler.

## Tự kiểm tra

1. Xét phương trình vi phân $\frac{dx}{dt} = 3x$ với điều kiện ban đầu $x(0) = 2$. Dùng phương pháp Euler với $2$ bước đều nhau ($h = 0.5$) để ước lượng giá trị $x(1)$.

??? note "Đáp án"
    - Bước 1 (từ $t = 0$ đến $t = 0.5$):
        - Vận tốc tại $x_0 = 2$: $v(2, 0) = 3 \times 2 = 6$.
        - Vị trí mới: $x_{0.5} = 2 + 0.5 \times 6 = 5$.
    - Bước 2 (từ $t = 0.5$ đến $t = 1$):
        - Vận tốc tại $x_{0.5} = 5$: $v(5, 0.5) = 3 \times 5 = 15$.
        - Vị trí mới: $x_1 = 5 + 0.5 \times 15 = 12.5$.

2. Một mô hình sinh giải ODE trên đoạn thời gian $[0, 1]$ bằng cách chia thành $16$ bước đều nhau. Tính số lần chạy mạng nơ-ron (NFE) nếu dùng phương pháp Euler và nếu dùng phương pháp midpoint.

??? note "Đáp án"
    - Với phương pháp Euler, mỗi bước gọi hàm vận tốc $1$ lần nên tổng số NFE là $16 \times 1 = 16$.
    - Với phương pháp midpoint, mỗi bước gọi hàm vận tốc $2$ lần (tại đầu bước và tại điểm giữa) nên tổng số NFE là $16 \times 2 = 32$.

3. Trong Flow Matching của F5-TTS, cho mẫu nhiễu $x_0 = \begin{pmatrix} -2 \\ 4 \end{pmatrix}$ và mẫu dữ liệu $x_1 = \begin{pmatrix} 4 \\ 10 \end{pmatrix}$. Tính vị trí $x_t$ tại thời điểm $t = 0.5$ và vector vận tốc mục tiêu $u_t$.

??? note "Đáp án"
    - Vị trí tại $t = 0.5$:

    $$
    x_{0.5} = (1 - 0.5)
    \begin{pmatrix}
    -2 \\
    4
    \end{pmatrix}
    + 0.5
    \begin{pmatrix}
    4 \\
    10
    \end{pmatrix}
    =
    \begin{pmatrix}
    -1 + 2 \\
    2 + 5
    \end{pmatrix}
    =
    \begin{pmatrix}
    1 \\
    7
    \end{pmatrix}
    $$

    - Vector vận tốc mục tiêu:

    $$
    u_t = x_1 - x_0 =
    \begin{pmatrix}
    4 - (-2) \\
    10 - 4
    \end{pmatrix}
    =
    \begin{pmatrix}
    6 \\
    6
    \end{pmatrix}
    $$

4. Vì sao kỹ thuật Rectified Flow (reflow) giúp giảm đáng kể số bước giải ODE khi suy luận so với các mô hình có quỹ đạo cong?

??? note "Đáp án"
    Reflow làm cho quỹ đạo di chuyển từ nhiễu sang dữ liệu trở nên thẳng hơn. Khi quỹ đạo gần thẳng, vector vận tốc hầu như không đổi hướng dọc đường đi, nên phương pháp Euler với kích thước bước lớn (ít bước) vẫn bám sát quỹ đạo thật mà không gây ra sai số rời rạc hóa đáng kể.
