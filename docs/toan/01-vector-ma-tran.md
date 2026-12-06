# Bài 1. Vector và ma trận

Mọi dữ liệu trong xử lý tiếng nói và học sâu đều được biểu diễn bằng số. Một khung âm thanh mel-spectrogram 100 chiều là một danh sách 100 con số. Toàn bộ một câu nói gồm nhiều khung ghép lại tạo thành một bảng số. Đại số tuyến tính cung cấp ngôn ngữ để thao tác gọn gàng trên các danh sách số và bảng số đó.

## Vector

### Trực giác

Trong lập trình, một **vector** đơn giản là một mảng một chiều chứa các số thực. Trong hình học, một vector 2 chiều hay 3 chiều được hình dung như một mũi tên xuất phát từ gốc tọa độ và chỉ tới một điểm trong không gian. Hai cách nhìn này tương đương nhau: mỗi con số trong mảng là tọa độ trên một trục; số phần tử của mảng là số chiều của không gian.

### Định nghĩa và ký hiệu

Một vector $x$ có $n$ chiều được viết mặc định dưới dạng cột:

$$
x =
\begin{pmatrix}
x_1 \\
x_2 \\
\vdots \\
x_n
\end{pmatrix}
\in \mathbb{R}^n
$$

Giải thích ký hiệu:

- $x$: Tên vector, thường viết bằng chữ thường.
- $x_1, x_2, \dots, x_n$: Các phần tử (tọa độ) của vector.
- $\mathbb{R}^n$: Tập hợp tất cả các vector gồm $n$ số thực.

### Ứng dụng trong các chặng

- **Chặng 1 (Autoencoder, VAE)**: Dữ liệu đầu vào $x$ và biểu diễn nén $z$ trong không gian ẩn (latent space) đều là các vector.
- **Chặng 10 (F5-TTS)**: Đặc trưng âm thanh là log mel-filterbank 100 chiều; mỗi khung âm thanh tương ứng với một vector trong $\mathbb{R}^{100}$.

## Cộng vector và nhân vector với một số

### Trực giác

Cộng hai vector tương ứng với việc đi hết mũi tên thứ nhất, rồi từ ngọn mũi tên thứ nhất đi tiếp theo mũi tên thứ hai. Nhân một vector với một số thực (gọi là vô hướng, scalar) tương ứng với việc kéo dài hoặc thu ngắn mũi tên theo tỉ lệ đó; nếu số nhân âm, mũi tên quay ngược chiều.

### Công thức

Với hai vector cùng số chiều $u, v \in \mathbb{R}^n$ và một số thực $c \in \mathbb{R}$:

$$
u + v =
\begin{pmatrix}
u_1 + v_1 \\
u_2 + v_2 \\
\vdots \\
u_n + v_n
\end{pmatrix},
\qquad
c \cdot u =
\begin{pmatrix}
c u_1 \\
c u_2 \\
\vdots \\
c u_n
\end{pmatrix}
$$

Phép trừ hai vector là trường hợp riêng: $u - v = u + (-1)v$.

### Ví dụ tính tay

Cho hai vector $u$ và $v$:

$$
u =
\begin{pmatrix}
2 \\
-1
\end{pmatrix},
\qquad
v =
\begin{pmatrix}
3 \\
4
\end{pmatrix}
$$

Tổng hai vector:

$$
u + v =
\begin{pmatrix}
2 + 3 \\
-1 + 4
\end{pmatrix}
=
\begin{pmatrix}
5 \\
3
\end{pmatrix}
$$

Nhân $u$ với $2$:

$$
2u =
\begin{pmatrix}
2 \times 2 \\
2 \times (-1)
\end{pmatrix}
=
\begin{pmatrix}
4 \\
-2
\end{pmatrix}
$$

Tính điểm nằm chính giữa $u$ và $v$ bằng phép nội suy tuyến tính với $t = 0.5$:

$$
(1 - 0.5)u + 0.5v =
0.5
\begin{pmatrix}
2 \\
-1
\end{pmatrix}
+ 0.5
\begin{pmatrix}
3 \\
4
\end{pmatrix}
=
\begin{pmatrix}
1 \\
-0.5
\end{pmatrix}
+
\begin{pmatrix}
1.5 \\
2
\end{pmatrix}
=
\begin{pmatrix}
2.5 \\
1.5
\end{pmatrix}
$$

Khi $t = 0$, phép nội suy $(1 - t)u + tv$ cho lại đúng vector $u$. Khi $t = 1$, phép nội suy cho lại đúng vector $v$.

### Ứng dụng trong các chặng

- **Chặng 5 (Diffusion và CFG)**: Công thức thêm nhiễu $x_t = \sqrt{\bar{\alpha}_t}\,x_0 + \sqrt{1 - \bar{\alpha}_t}\,\epsilon$ và công thức hiệu chỉnh CFG $\tilde{\epsilon}_\theta(x_t, t, y) = \epsilon_\theta(x_t, t, \emptyset) + s \cdot (\epsilon_\theta(x_t, t, y) - \epsilon_\theta(x_t, t, \emptyset))$ đều là phép nhân vector với một số rồi cộng lại.
- **Chặng 6 (Flow Matching)**: Đường đi thẳng $x_t = (1 - t)\,x_0 + t\,x_1$ và vận tốc mục tiêu $x_1 - x_0$ dùng trực tiếp phép cộng, phép trừ và phép nhân vector với số thực $t$.

## Tích vô hướng (dot product)

### Trực giác

Tích vô hướng lấy vào hai vector cùng chiều và trả về một con số duy nhất. Con số này đo mức độ hai mũi tên cùng hướng với nhau. Nếu hai mũi tên chỉ gần cùng một phía, tích vô hướng dương và lớn. Nếu hai mũi tên vuông góc, tích vô hướng bằng $0$. Nếu hai mũi tên ngược hướng, tích vô hướng âm.

### Công thức

Với $u, v \in \mathbb{R}^n$:

$$
u \cdot v = \sum_{i=1}^{n} u_i v_i = u_1 v_1 + u_2 v_2 + \dots + u_n v_n
$$

Về mặt hình học, tích vô hướng liên hệ với góc $\theta$ giữa hai vector:

$$
u \cdot v = \|u\| \, \|v\| \cos\theta
$$

Giải thích ký hiệu:

- $\sum_{i=1}^{n}$: Tổng các số hạng khi chỉ số $i$ chạy từ $1$ đến $n$.
- $\|u\|, \|v\|$: Độ dài của vector $u$ và $v$.
- $\theta$: Góc tạo bởi hai vector.

### Ví dụ tính tay

Cho ba vector $u$, $v$ và $w$:

$$
u =
\begin{pmatrix}
2 \\
3
\end{pmatrix},
\qquad
v =
\begin{pmatrix}
4 \\
-1
\end{pmatrix},
\qquad
w =
\begin{pmatrix}
-3 \\
2
\end{pmatrix}
$$

Tính $u \cdot v$:

$$
u \cdot v = 2 \times 4 + 3 \times (-1) = 8 - 3 = 5
$$

Tính $u \cdot w$:

$$
u \cdot w = 2 \times (-3) + 3 \times 2 = -6 + 6 = 0
$$

Tích vô hướng $u \cdot w = 0$ cho thấy $u$ và $w$ vuông góc với nhau.

### Ứng dụng trong các chặng

- **Chặng 7 (Transformer)**: Trong cơ chế self-attention $\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V$, mỗi phần tử của $QK^T$ là tích vô hướng giữa một vector truy vấn (query) và một vector khóa (key), dùng để đo mức độ liên quan giữa hai vị trí trong chuỗi.

## Độ dài (chuẩn) và khoảng cách Euclid

### Trực giác

Độ dài của một vector là khoảng cách thẳng từ gốc tọa độ đến đầu mũi tên, tính theo định lý Pythagoras. Trong toán học, độ dài này gọi là **chuẩn** (norm, cụ thể là chuẩn $L_2$ hay chuẩn Euclid). Khoảng cách Euclid giữa hai vector $u$ và $v$ là độ dài của mũi tên nối từ điểm $v$ đến điểm $u$, tức là chuẩn của hiệu $u - v$.

### Công thức

Chuẩn của vector $u \in \mathbb{R}^n$:

$$
\|u\| = \sqrt{u_1^2 + u_2^2 + \dots + u_n^2} = \sqrt{u \cdot u}
$$

Khoảng cách Euclid giữa $u$ và $v$:

$$
d(u, v) = \|u - v\| = \sqrt{\sum_{i=1}^{n} (u_i - v_i)^2}
$$

Trong hàm mất mát (loss) của học sâu, người ta thường dùng bình phương khoảng cách $\|u - v\|^2$ để bỏ dấu căn, giúp việc tính đạo hàm đơn giản hơn.

### Ví dụ tính tay

Cho hai vector $u$ và $v$:

$$
u =
\begin{pmatrix}
3 \\
4
\end{pmatrix},
\qquad
v =
\begin{pmatrix}
6 \\
0
\end{pmatrix}
$$

Độ dài của $u$:

$$
\|u\| = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5
$$

Hiệu hai vector:

$$
u - v =
\begin{pmatrix}
3 - 6 \\
4 - 0
\end{pmatrix}
=
\begin{pmatrix}
-3 \\
4
\end{pmatrix}
$$

Khoảng cách Euclid giữa $u$ và $v$:

$$
\|u - v\| = \sqrt{(-3)^2 + 4^2} = \sqrt{9 + 16} = 5
$$

Bình phương khoảng cách là $\|u - v\|^2 = 25$.

### Ứng dụng trong các chặng

- **Chặng 1 (Autoencoder)**: Hàm mất mát tái tạo $L_{AE}(\theta, \phi) = \|x - f_\theta(g_\phi(x))\|^2$.
- **Chặng 5 (Diffusion)**: Hàm mất mát dự đoán nhiễu $L_{simple}(\theta) = \mathbb{E}_{t, x_0, \epsilon}\left[\|\epsilon - \epsilon_\theta(x_t, t)\|^2\right]$.
- **Chặng 6 (Flow Matching)**: Hàm mất mát dự đoán vận tốc $L_{CFM}(\theta) = \mathbb{E}_{t, x_0, x_1}\left[\|v_\theta(t, x_t) - u_t(x_t \mid x_0, x_1)\|^2\right]$.
- **Chặng 8 (VQ-VAE)**: Tìm vector gần nhất trong bảng mã (codebook) bằng công thức $z_q(x) = \arg\min_{e_i} \|z_e(x) - e_i\|$.

## Độ tương đồng cosine (cosine similarity)

### Trực giác

Khoảng cách Euclid phụ thuộc vào độ dài của vector. Nếu muốn so sánh hai vector chỉ dựa trên hướng (bỏ qua độ lớn), người ta dùng **cosine similarity** (độ tương đồng cosine), tức là giá trị $\cos\theta$ của góc giữa hai vector. Giá trị này luôn nằm trong đoạn $[-1, 1]$: bằng $1$ khi cùng hướng hoàn toàn, bằng $0$ khi vuông góc và bằng $-1$ khi ngược hướng hoàn toàn.

### Công thức

Từ công thức hình học của tích vô hướng, với $u, v \neq 0$:

$$
\text{cosine\_similarity}(u, v) = \cos\theta = \frac{u \cdot v}{\|u\| \, \|v\|}
$$

### Ví dụ tính tay

Cho ba vector $u$, $v$ và $w$:

$$
u =
\begin{pmatrix}
3 \\
4
\end{pmatrix},
\qquad
v =
\begin{pmatrix}
6 \\
8
\end{pmatrix},
\qquad
w =
\begin{pmatrix}
4 \\
-3
\end{pmatrix}
$$

Độ dài từng vector: $\|u\| = 5$, $\|v\| = \sqrt{36 + 64} = 10$, $\|w\| = \sqrt{16 + 9} = 5$.

Tính độ tương đồng cosine giữa $u$ và $v$:

$$
\cos\theta_{u, v} = \frac{3 \times 6 + 4 \times 8}{5 \times 10} = \frac{18 + 32}{50} = \frac{50}{50} = 1
$$

Vì $v = 2u$, hai vector cùng hướng hoàn toàn nên cosine similarity bằng $1$.

Tính độ tương đồng cosine giữa $u$ và $w$:

$$
\cos\theta_{u, w} = \frac{3 \times 4 + 4 \times (-3)}{5 \times 5} = \frac{12 - 12}{25} = 0
$$

### Ứng dụng trong các chặng

- **Chặng 10 (F5-TTS)**: Bài báo F5-TTS đo độ giống giọng (chỉ số SIM-o) bằng cosine similarity giữa vector đặc trưng giọng nói (speaker embedding) của âm thanh sinh ra và vector đặc trưng giọng nói của âm thanh gốc. Các vector đặc trưng này được trích bằng một mô hình xác minh người nói dựa trên WavLM-large.

## Ma trận và phép nhân ma trận với vector

### Trực giác

Một **ma trận** (matrix) là một bảng chữ nhật gồm các số sắp theo hàng và cột. Tuy nhiên, cách hiểu hữu ích nhất trong học sâu là xem ma trận như một **hàm biến đổi vector**: đưa một vector đầu vào $x$, nhân với ma trận $A$, ta thu được một vector đầu ra $y = Ax$. Phép biến đổi này có thể xoay, kéo giãn, nén hoặc chiếu vector sang một không gian có số chiều khác.

### Công thức

Ma trận $A$ cỡ $m \times n$ (có $m$ hàng và $n$ cột) nhân với vector $x \in \mathbb{R}^n$ tạo ra vector $y \in \mathbb{R}^m$:

$$
A =
\begin{pmatrix}
a_{11} & a_{12} & \dots & a_{1n} \\
a_{21} & a_{22} & \dots & a_{2n} \\
\vdots & \vdots & \ddots & \vdots \\
a_{m1} & a_{m2} & \dots & a_{mn}
\end{pmatrix},
\qquad
y_i = \sum_{j=1}^{n} a_{ij} x_j
$$

Giải thích ký hiệu:

- $a_{ij}$: Phần tử nằm ở hàng $i$, cột $j$ của ma trận $A$.
- $y_i$: Phần tử thứ $i$ của vector kết quả $y$, bằng tích vô hướng của hàng thứ $i$ trong $A$ với vector $x$.
- Điều kiện để nhân được: số cột của $A$ phải bằng số chiều của $x$.

### Ví dụ tính tay

Cho ma trận $A$ và vector $x$:

$$
A =
\begin{pmatrix}
2 & 1 \\
0 & 3
\end{pmatrix},
\qquad
x =
\begin{pmatrix}
4 \\
5
\end{pmatrix}
$$

Tính từng phần tử của $Ax$:

$$
Ax =
\begin{pmatrix}
2 & 1 \\
0 & 3
\end{pmatrix}
\begin{pmatrix}
4 \\
5
\end{pmatrix}
=
\begin{pmatrix}
2 \times 4 + 1 \times 5 \\
0 \times 4 + 3 \times 5
\end{pmatrix}
=
\begin{pmatrix}
8 + 5 \\
0 + 15
\end{pmatrix}
=
\begin{pmatrix}
13 \\
15
\end{pmatrix}
$$

Kiểm tra bằng cách nhìn theo cột: $Ax$ bằng $4$ lần cột thứ nhất cộng $5$ lần cột thứ hai:

$$
4
\begin{pmatrix}
2 \\
0
\end{pmatrix}
+ 5
\begin{pmatrix}
1 \\
3
\end{pmatrix}
=
\begin{pmatrix}
8 \\
0
\end{pmatrix}
+
\begin{pmatrix}
5 \\
15
\end{pmatrix}
=
\begin{pmatrix}
13 \\
15
\end{pmatrix}
$$

### Ứng dụng trong các chặng

- **Mọi chặng (mạng nơ-ron)**: Mỗi tầng tuyến tính (linear layer) trong Encoder, Decoder, Transformer hay DiT thực hiện phép biến đổi $y = Wx + b$, trong đó $W$ là ma trận trọng số và $b$ là vector độ lệch (bias).

## Nhân hai ma trận

### Trực giác

Nếu ma trận $B$ là một phép biến đổi và ma trận $A$ là một phép biến đổi khác, tích $AB$ biểu diễn phép biến đổi gộp: áp dụng $B$ trước, rồi áp dụng $A$ lên kết quả. Vì thứ tự thực hiện các phép biến đổi (ví dụ xoay trước rồi kéo giãn, so với kéo giãn trước rồi xoay) cho kết quả khác nhau, phép nhân ma trận **không có tính giao hoán**: nói chung $AB \neq BA$.

### Công thức

Với ma trận $A$ cỡ $m \times k$ và ma trận $B$ cỡ $k \times n$, tích $C = AB$ là ma trận cỡ $m \times n$ có phần tử ở hàng $i$, cột $j$ là:

$$
c_{ij} = \sum_{p=1}^{k} a_{ip} b_{pj}
$$

Điều kiện để nhân được: số cột của ma trận đứng trước ($k$) phải bằng số hàng của ma trận đứng sau ($k$).

### Ví dụ tính tay

Cho hai ma trận $A$ và $B$:

$$
A =
\begin{pmatrix}
1 & 2 \\
3 & 4
\end{pmatrix},
\qquad
B =
\begin{pmatrix}
2 & 0 \\
1 & 5
\end{pmatrix}
$$

Tính $AB$:

$$
AB =
\begin{pmatrix}
1 \times 2 + 2 \times 1 & 1 \times 0 + 2 \times 5 \\
3 \times 2 + 4 \times 1 & 3 \times 0 + 4 \times 5
\end{pmatrix}
=
\begin{pmatrix}
4 & 10 \\
10 & 20
\end{pmatrix}
$$

Tính $BA$ để kiểm tra tính giao hoán:

$$
BA =
\begin{pmatrix}
2 \times 1 + 0 \times 3 & 2 \times 2 + 0 \times 4 \\
1 \times 1 + 5 \times 3 & 1 \times 2 + 5 \times 4
\end{pmatrix}
=
\begin{pmatrix}
2 & 4 \\
16 & 22
\end{pmatrix}
$$

Kết quả $AB \neq BA$.

### Ứng dụng trong các chặng

- **Chặng 7 (Transformer)**: Công thức self-attention $\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V$ gồm hai phép nhân ma trận liên tiếp: $Q$ nhân với $K^T$, sau đó ma trận trọng số attention nhân với $V$.

## Ma trận đơn vị và ma trận nghịch đảo

### Trực giác

Trong phép nhân số thực, số $1$ giữ nguyên mọi số khi nhân với $1$; số nghịch đảo $a^{-1}$ hoàn tác phép nhân với $a$ vì $a \cdot a^{-1} = 1$. Với ma trận vuông (số hàng bằng số cột), **ma trận đơn vị** (identity matrix) đóng vai trò như số $1$: khi nhân với bất kỳ vector nào, ma trận đơn vị giữ nguyên vector đó. **Ma trận nghịch đảo** (inverse matrix) $A^{-1}$ đóng vai trò phép biến đổi ngược lại của $A$: nếu $A$ biến $x$ thành $y$, thì $A^{-1}$ đưa $y$ về đúng $x$ ban đầu.

### Công thức

Ma trận đơn vị cỡ $n \times n$, ký hiệu $I$ (hoặc $I_n$), có các phần tử bằng $1$ trên đường chéo chính và bằng $0$ ở mọi vị trí khác:

$$
I_2 =
\begin{pmatrix}
1 & 0 \\
0 & 1
\end{pmatrix},
\qquad
I_3 =
\begin{pmatrix}
1 & 0 & 0 \\
0 & 1 & 0 \\
0 & 0 & 1
\end{pmatrix}
$$

Ma trận nghịch đảo $A^{-1}$ của ma trận vuông $A$ thỏa mãn:

$$
A A^{-1} = A^{-1} A = I
$$

Với ma trận $A$ cỡ $2 \times 2$:

$$
A =
\begin{pmatrix}
a & b \\
c & d
\end{pmatrix}
$$

Nếu $ad - bc \neq 0$, ma trận nghịch đảo có công thức:

$$
A^{-1} =
\frac{1}{ad - bc}
\begin{pmatrix}
d & -b \\
-c & a
\end{pmatrix}
$$

Nếu $ad - bc = 0$, ma trận $A$ không có nghịch đảo. Đại lượng $ad - bc$ chính là định thức, được trình bày ở [Bài 2](02-dinh-thuc.md).

### Ví dụ tính tay

Cho ma trận $A$:

$$
A =
\begin{pmatrix}
4 & 7 \\
2 & 6
\end{pmatrix}
$$

Tính $ad - bc = 4 \times 6 - 7 \times 2 = 24 - 14 = 10 \neq 0$.

Áp dụng công thức nghịch đảo:

$$
A^{-1} =
\frac{1}{10}
\begin{pmatrix}
6 & -7 \\
-2 & 4
\end{pmatrix}
=
\begin{pmatrix}
0.6 & -0.7 \\
-0.2 & 0.4
\end{pmatrix}
$$

Kiểm tra lại bằng phép nhân $A A^{-1}$:

$$
A A^{-1} =
\begin{pmatrix}
4 & 7 \\
2 & 6
\end{pmatrix}
\begin{pmatrix}
0.6 & -0.7 \\
-0.2 & 0.4
\end{pmatrix}
=
\begin{pmatrix}
2.4 - 1.4 & -2.8 + 2.8 \\
1.2 - 1.2 & -1.4 + 2.4
\end{pmatrix}
=
\begin{pmatrix}
1 & 0 \\
0 & 1
\end{pmatrix}
= I_2
$$

### Ứng dụng trong các chặng

- **Chặng 1, 4, 5, 6 (phân phối chuẩn nhiều chiều)**: Ký hiệu $\mathcal{N}(0, I)$ dùng ma trận đơn vị $I$ làm ma trận hiệp phương sai: mỗi chiều độc lập và có phương sai bằng $1$ (xem [Bài 4](04-xac-suat.md)).
- **Chặng 4 (Normalizing Flow)**: Mô hình yêu cầu hàm biến đổi $f$ phải khả nghịch để khi suy luận có thể tính ngược $x = f^{-1}(z)$.
- **Chặng 7 (DiT)**: Cơ chế adaLN-zero khởi tạo trọng số bằng $0$ để mỗi khối Transformer ban đầu hoạt động như hàm đồng nhất (identity), giữ nguyên đầu vào.

## Phép nhân từng phần tử ($\odot$)

### Trực giác

Khác với tích vô hướng hay nhân ma trận, **phép nhân từng phần tử** (element-wise product, còn gọi là tích Hadamard) nhân trực tiếp hai phần tử ở cùng vị trí với nhau. Trong lập trình Python với NumPy hoặc PyTorch, đây chính là toán tử `*` giữa hai mảng cùng kích thước.

### Công thức

Với hai vector cùng chiều $a, b \in \mathbb{R}^n$:

$$
a \odot b =
\begin{pmatrix}
a_1 b_1 \\
a_2 b_2 \\
\vdots \\
a_n b_n
\end{pmatrix}
$$

### Ví dụ tính tay

Cho hai vector $a$ và $b$:

$$
a =
\begin{pmatrix}
2 \\
5 \\
-1
\end{pmatrix},
\qquad
b =
\begin{pmatrix}
3 \\
0 \\
4
\end{pmatrix}
$$

Tính $a \odot b$:

$$
a \odot b =
\begin{pmatrix}
2 \times 3 \\
5 \times 0 \\
(-1) \times 4
\end{pmatrix}
=
\begin{pmatrix}
6 \\
0 \\
-4
\end{pmatrix}
$$

### Ứng dụng trong các chặng

- **Chặng 1 (VAE)**: Mẹo tái tham số hóa $z = \mu_\phi(x) + \sigma_\phi(x) \odot \epsilon$ nhân độ lệch chuẩn của từng chiều với nhiễu $\epsilon$.
- **Chặng 4 (Normalizing Flow)**: Công thức affine coupling layer $y_{d+1:D} = x_{d+1:D} \odot \exp(s(x_{1:d})) + t(x_{1:d})$ co giãn từng chiều của $x_{d+1:D}$ theo hệ số $\exp(s(x_{1:d}))$.

## Chuyển vị ($^T$)

### Trực giác

**Chuyển vị** (transpose) của một ma trận là phép lật bảng số qua đường chéo chính: hàng thứ nhất trở thành cột thứ nhất, hàng thứ hai trở thành cột thứ hai. Nếu ma trận ban đầu có cỡ $m \times n$, ma trận chuyển vị có cỡ $n \times m$. Với một vector cột, chuyển vị biến vector cột thành vector hàng.

### Công thức

Với ma trận $A$ có phần tử $a_{ij}$, ma trận chuyển vị $A^T$ có phần tử ở hàng $i$, cột $j$ là:

$$
(A^T)_{ij} = a_{ji}
$$

Nhờ ký hiệu chuyển vị, tích vô hướng của hai vector cột $u, v \in \mathbb{R}^n$ thường được viết gọn dưới dạng tích ma trận:

$$
u \cdot v = u^T v
$$

### Ví dụ tính tay

Cho ma trận $A$ cỡ $2 \times 3$:

$$
A =
\begin{pmatrix}
1 & 2 & 3 \\
4 & 5 & 6
\end{pmatrix}
$$

Ma trận chuyển vị $A^T$ (cỡ $3 \times 2$):

$$
A^T =
\begin{pmatrix}
1 & 4 \\
2 & 5 \\
3 & 6
\end{pmatrix}
$$

Với hai vector $u$ và $v$:

$$
u =
\begin{pmatrix}
2 \\
3
\end{pmatrix},
\qquad
v =
\begin{pmatrix}
4 \\
-1
\end{pmatrix}
$$

Tính $u^T v$:

$$
u^T v =
\begin{pmatrix}
2 & 3
\end{pmatrix}
\begin{pmatrix}
4 \\
-1
\end{pmatrix}
= 2 \times 4 + 3 \times (-1) = 5
$$

### Ứng dụng trong các chặng

- **Chặng 4 (Normalizing Flow)**: Ma trận Jacobian được ký hiệu $J_f(x) = \frac{\partial f(x)}{\partial x^T}$; ký hiệu $x^T$ (vector hàng) cho biết các đạo hàm riêng theo từng biến $x_j$ được xếp theo cột (xem [Bài 3](03-dao-ham-jacobian.md)).
- **Chặng 7 (Transformer)**: Trong công thức $\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V$, phép chuyển vị $K^T$ giúp khớp kích thước để nhân được với $Q$.

## Tự kiểm tra

1. Tính $u \cdot v$, $\|u\|$, $\|v\|$ và khoảng cách Euclid $\|u - v\|$ với hai vector sau:

$$
u =
\begin{pmatrix}
1 \\
-2 \\
2
\end{pmatrix},
\qquad
v =
\begin{pmatrix}
3 \\
0 \\
-4
\end{pmatrix}
$$

??? note "Đáp án"
    - Tích vô hướng: $u \cdot v = 1 \times 3 + (-2) \times 0 + 2 \times (-4) = 3 + 0 - 8 = -5$.
    - Chuẩn của $u$: $\|u\| = \sqrt{1^2 + (-2)^2 + 2^2} = \sqrt{1 + 4 + 4} = 3$.
    - Chuẩn của $v$: $\|v\| = \sqrt{3^2 + 0^2 + (-4)^2} = \sqrt{9 + 0 + 16} = 5$.
    - Hiệu $u - v$:

    $$
    u - v =
    \begin{pmatrix}
    -2 \\
    -2 \\
    6
    \end{pmatrix}
    $$

    Khoảng cách Euclid: $\|u - v\| = \sqrt{(-2)^2 + (-2)^2 + 6^2} = \sqrt{4 + 4 + 36} = \sqrt{44} \approx 6.63$.

2. So sánh kết quả của tích vô hướng $a \cdot b$ và phép nhân từng phần tử $a \odot b$ với hai vector sau:

$$
a =
\begin{pmatrix}
2 \\
3
\end{pmatrix},
\qquad
b =
\begin{pmatrix}
4 \\
-1
\end{pmatrix}
$$

??? note "Đáp án"
    - Tích vô hướng trả về một số: $a \cdot b = 2 \times 4 + 3 \times (-1) = 5$.
    - Phép nhân từng phần tử trả về một vector cùng chiều:

    $$
    a \odot b =
    \begin{pmatrix}
    2 \times 4 \\
    3 \times (-1)
    \end{pmatrix}
    =
    \begin{pmatrix}
    8 \\
    -3
    \end{pmatrix}
    $$

3. Tính ma trận nghịch đảo $M^{-1}$ và kiểm tra lại bằng phép nhân $M M^{-1}$ với ma trận $M$ sau:

$$
M =
\begin{pmatrix}
3 & 1 \\
5 & 2
\end{pmatrix}
$$

??? note "Đáp án"
    - Tính $ad - bc = 3 \times 2 - 1 \times 5 = 6 - 5 = 1$.
    - Ma trận nghịch đảo:

    $$
    M^{-1} =
    \frac{1}{1}
    \begin{pmatrix}
    2 & -1 \\
    -5 & 3
    \end{pmatrix}
    =
    \begin{pmatrix}
    2 & -1 \\
    -5 & 3
    \end{pmatrix}
    $$

    - Kiểm tra:

    $$
    M M^{-1} =
    \begin{pmatrix}
    3 & 1 \\
    5 & 2
    \end{pmatrix}
    \begin{pmatrix}
    2 & -1 \\
    -5 & 3
    \end{pmatrix}
    =
    \begin{pmatrix}
    6 - 5 & -3 + 3 \\
    10 - 10 & -5 + 6
    \end{pmatrix}
    =
    \begin{pmatrix}
    1 & 0 \\
    0 & 1
    \end{pmatrix}
    = I_2
    $$

4. Trong công thức self-attention của Transformer, nếu ma trận $Q$ có cỡ $10 \times 64$ và ma trận $K$ có cỡ $10 \times 64$, ma trận $QK^T$ có cỡ bao nhiêu?

??? note "Đáp án"
    Ma trận $K$ có cỡ $10 \times 64$ nên ma trận chuyển vị $K^T$ có cỡ $64 \times 10$. Khi nhân $Q$ (cỡ $10 \times 64$) với $K^T$ (cỡ $64 \times 10$), kết quả $QK^T$ có cỡ $10 \times 10$.
