# Bài 2. Định thức

Ở [Bài 1](01-vector-ma-tran.md), một ma trận vuông được hiểu là một phép biến đổi không gian: ma trận kéo giãn, xoay, nén hoặc làm nghiêng các vector. Khi không gian bị biến đổi, diện tích (trong không gian 2 chiều) hoặc thể tích (trong không gian nhiều chiều) của mọi hình khối cũng thay đổi theo một tỉ lệ cố định. Con số đo tỉ lệ co giãn đó là **định thức** (determinant).

## Từ hình vuông đơn vị đến hình bình hành

### Trực giác

Xét mặt phẳng tọa độ 2 chiều. Hình vuông đơn vị được tạo bởi hai vector cơ sở là $e_1$ (dài $1$ đơn vị theo trục ngang) và $e_2$ (dài $1$ đơn vị theo trục dọc):

$$
e_1 =
\begin{pmatrix}
1 \\
0
\end{pmatrix},
\qquad
e_2 =
\begin{pmatrix}
0 \\
1
\end{pmatrix}
$$

Hình vuông đơn vị có diện tích bằng $1 \times 1 = 1$. Bây giờ, áp dụng một ma trận $A$ cỡ $2 \times 2$ lên toàn bộ mặt phẳng:

$$
A =
\begin{pmatrix}
a & b \\
c & d
\end{pmatrix}
$$

Khi nhân $A$ với $e_1$ và $e_2$, hai cạnh của hình vuông biến thành hai cột của ma trận $A$:

$$
A e_1 =
\begin{pmatrix}
a \\
c
\end{pmatrix},
\qquad
A e_2 =
\begin{pmatrix}
b \\
d
\end{pmatrix}
$$

Hình vuông đơn vị ban đầu bị kéo giãn và nghiêng đi thành một hình bình hành có hai cạnh là hai vector cột của $A$.

### Tính diện tích hình bình hành bằng tay

Giả sử $a, b, c, d$ đều là các số dương và mũi tên $A e_1$ nằm thấp hơn mũi tên $A e_2$. Để tính diện tích hình bình hành mà không cần công thức có sẵn, ta bao quanh hình bình hành đó bằng một hình chữ nhật lớn có chiều rộng $a + b$ và chiều cao $c + d$.

Diện tích hình chữ nhật lớn:

$$
S_{\text{lớn}} = (a + b)(c + d) = ac + ad + bc + bd
$$

Phần nằm bên ngoài hình bình hành nhưng bên trong hình chữ nhật lớn gồm ba cặp hình đơn giản:

- Hai tam giác vuông có hai cạnh góc vuông là $a$ và $c$: tổng diện tích là $2 \times \frac{1}{2}ac = ac$.
- Hai tam giác vuông có hai cạnh góc vuông là $b$ và $d$: tổng diện tích là $2 \times \frac{1}{2}bd = bd$.
- Hai hình chữ nhật nhỏ có hai cạnh là $b$ và $c$: tổng diện tích là $2bc$.

Lấy diện tích hình chữ nhật lớn trừ đi toàn bộ phần bên ngoài, ta thu được diện tích hình bình hành:

$$
S = (ac + ad + bc + bd) - ac - bd - 2bc = ad - bc
$$

### Kiểm tra bằng ví dụ số

Xét ma trận $A$ với $a = 3, b = 1, c = 1, d = 2$:

$$
A =
\begin{pmatrix}
3 & 1 \\
1 & 2
\end{pmatrix}
$$

Tính diện tích hình bình hành bằng cách cắt ghép hình chữ nhật bao ngoài:

- Hình chữ nhật lớn có chiều rộng $3 + 1 = 4$ và chiều cao $1 + 2 = 3$, nên $S_{\text{lớn}} = 4 \times 3 = 12$.
- Hai tam giác vuông cạnh $3$ và $1$ có tổng diện tích $3 \times 1 = 3$.
- Hai tam giác vuông cạnh $1$ và $2$ có tổng diện tích $1 \times 2 = 2$.
- Hai hình chữ nhật nhỏ cạnh $1$ và $1$ có tổng diện tích $2 \times 1 \times 1 = 2$.
- Diện tích hình bình hành là $S = 12 - 3 - 2 - 2 = 5$.

Tính trực tiếp theo biểu thức $ad - bc$:

$$
ad - bc = 3 \times 2 - 1 \times 1 = 6 - 1 = 5
$$

Hai cách tính cho cùng kết quả là $5$. Hình vuông diện tích $1$ đã bị ma trận $A$ phóng to thành hình bình hành diện tích $5$.

## Định nghĩa định thức

### Công thức

**Định thức** (determinant) của một ma trận vuông $A$, ký hiệu là $\det(A)$, là một số thực cho biết hệ số co giãn diện tích (trong không gian 2 chiều) hoặc thể tích (trong không gian 3 chiều trở lên) khi áp dụng phép biến đổi $A$.

Với ma trận $A$ cỡ $2 \times 2$:

$$
A =
\begin{pmatrix}
a & b \\
c & d
\end{pmatrix}
$$

Công thức tính định thức là:

$$
\det(A) = ad - bc
$$

Giải thích ký hiệu:

- $\det(A)$: Định thức của ma trận vuông $A$.
- $a, d$: Hai phần tử trên đường chéo chính.
- $b, c$: Hai phần tử trên đường chéo phụ.

### Ví dụ tính tay

Cho ma trận $B$:

$$
B =
\begin{pmatrix}
4 & 2 \\
1 & 3
\end{pmatrix}
$$

Tính định thức của $B$:

$$
\det(B) = 4 \times 3 - 2 \times 1 = 12 - 2 = 10
$$

Ý nghĩa hình học: bất kỳ hình phẳng nào có diện tích $S$, sau khi biến đổi qua ma trận $B$, sẽ trở thành một hình mới có diện tích $10S$.

## Định thức bằng 0, dấu âm và trị tuyệt đối

### Định thức bằng 0

Nếu $\det(A) = 0$, diện tích của hình vuông đơn vị sau khi biến đổi bằng $0$. Điều này xảy ra khi ma trận $A$ ép dẹt toàn bộ mặt phẳng 2 chiều thành một đường thẳng hoặc một điểm duy nhất.

Khi nhiều điểm khác nhau bị ép trùng vào cùng một vị trí, không thể khôi phục lại điểm ban đầu. Do đó, một ma trận có $\det(A) = 0$ thì **không khả nghịch** (không có ma trận nghịch đảo). Kết quả này khớp với công thức ma trận nghịch đảo cỡ $2 \times 2$ ở Bài 1, trong đó mẫu số chính là $ad - bc$.

Ví dụ tính tay với ma trận $C$:

$$
C =
\begin{pmatrix}
2 & 4 \\
1 & 2
\end{pmatrix}
$$

Tính định thức:

$$
\det(C) = 2 \times 2 - 4 \times 1 = 4 - 4 = 0
$$

Cột thứ hai của $C$ bằng đúng $2$ lần cột thứ nhất, nên hai mũi tên nằm chồng lên cùng một đường thẳng và không tạo thành hình bình hành có diện tích dương.

### Dấu âm và trị tuyệt đối

Định thức có thể nhận giá trị âm. Về mặt hình học, dấu âm nghĩa là không gian bị **lật hướng**, giống như lật một tờ giấy từ mặt trước sang mặt sau.

Ví dụ với ma trận $R$ thực hiện phép đối xứng qua trục dọc:

$$
R =
\begin{pmatrix}
-1 & 0 \\
0 & 1
\end{pmatrix}
$$

Tính định thức:

$$
\det(R) = (-1) \times 1 - 0 \times 0 = -1
$$

Diện tích hình vuông đơn vị vẫn bằng $1$, nhưng hướng của mặt phẳng đã bị lật ngược nên định thức mang dấu âm.

Khi chỉ quan tâm đến tỉ lệ co giãn diện tích hoặc thể tích mà không quan tâm đến việc không gian có bị lật hướng hay không, ta lấy **trị tuyệt đối của định thức**, ký hiệu $|\det(A)|$. Với ma trận $R$ ở trên, $|\det(R)| = |-1| = 1$.

### Ứng dụng trong các chặng

- **Chặng 4 (Normalizing Flow)**: Trong công thức đổi biến $p_X(x) = p_Z(f(x)) \cdot |\det J_f(x)|$, đại lượng $|\det J_f(x)|$ đo tỉ lệ co giãn thể tích cục bộ của không gian. Mật độ xác suất luôn là số không âm nên bắt buộc phải lấy trị tuyệt đối.

## Ma trận tam giác

### Trực giác

Tính định thức của một ma trận tổng quát cỡ $n \times n$ (với $n$ lớn, chẳng hạn $n = 1000$) đòi hỏi lượng phép tính rất lớn. Tuy nhiên, có một loại ma trận đặc biệt giúp tính định thức rất nhanh là **ma trận tam giác** (triangular matrix).

Ma trận tam giác dưới có mọi phần tử nằm phía trên đường chéo chính đều bằng $0$. Ma trận tam giác trên có mọi phần tử nằm phía dưới đường chéo chính đều bằng $0$.

Khi một ma trận tam giác biến đổi không gian, mỗi trục tọa độ chỉ bị kéo giãn theo phần tử trên đường chéo chính và bị đẩy nghiêng (trượt) theo các trục khác. Phép đẩy nghiêng một hình chữ nhật thành hình bình hành có cùng đáy và cùng chiều cao không làm thay đổi diện tích hay thể tích. Vì vậy, các phần tử nằm ngoài đường chéo chính không ảnh hưởng đến định thức.

### Công thức

Với ma trận tam giác $A$ cỡ $n \times n$ (tam giác trên hoặc tam giác dưới), định thức bằng tích các phần tử trên đường chéo chính:

$$
\det(A) = \prod_{i=1}^{n} a_{ii} = a_{11} \cdot a_{22} \cdots a_{nn}
$$

Giải thích ký hiệu:

- $\prod_{i=1}^{n}$: Tích các thừa số khi chỉ số $i$ chạy từ $1$ đến $n$.
- $a_{ii}$: Phần tử nằm ở hàng $i$, cột $i$ (trên đường chéo chính).

### Ví dụ tính tay

Xét ma trận tam giác dưới $L$ cỡ $3 \times 3$:

$$
L =
\begin{pmatrix}
2 & 0 & 0 \\
5 & 3 & 0 \\
-1 & 4 & 4
\end{pmatrix}
$$

Các phần tử trên đường chéo chính là $2$, $3$ và $4$. Mọi phần tử phía trên đường chéo chính đều bằng $0$.

Áp dụng công thức định thức ma trận tam giác:

$$
\det(L) = 2 \times 3 \times 4 = 24
$$

Các phần tử nằm dưới đường chéo chính ($5$, $-1$, $4$) chỉ gây ra phép đẩy nghiêng và không làm thay đổi giá trị định thức. Nếu đổi $5$ thành $100$, định thức của $L$ vẫn bằng $24$.

### Ứng dụng trong các chặng

- **Chặng 4 (Real NVP và Glow)**: Cấu trúc **affine coupling layer** được thiết kế có chủ ý để ma trận Jacobian của phép biến đổi có dạng tam giác dưới. Nhờ tính chất này, mô hình không phải tính định thức trên toàn bộ ma trận mà chỉ cần nhân các phần tử trên đường chéo chính.

## Định thức của tích ma trận và logarit của tích

### Định thức của tích hai ma trận

Nếu áp dụng phép biến đổi $B$ (làm thể tích thay đổi theo tỉ lệ $\det(B)$), rồi áp dụng tiếp phép biến đổi $A$ (làm thể tích thay đổi thêm theo tỉ lệ $\det(A)$), thì tổng tỉ lệ thay đổi thể tích là tích của hai tỉ lệ đó:

$$
\det(AB) = \det(A) \cdot \det(B)
$$

### Ví dụ tính tay

Cho hai ma trận $A$ và $B$:

$$
A =
\begin{pmatrix}
2 & 1 \\
0 & 3
\end{pmatrix},
\qquad
B =
\begin{pmatrix}
1 & 2 \\
1 & 4
\end{pmatrix}
$$

Tính định thức từng ma trận:

$$
\det(A) = 2 \times 3 - 1 \times 0 = 6
$$

$$
\det(B) = 1 \times 4 - 2 \times 1 = 2
$$

Tích hai định thức là $\det(A) \cdot \det(B) = 6 \times 2 = 12$.

Kiểm tra bằng cách nhân hai ma trận trước rồi mới tính định thức:

$$
AB =
\begin{pmatrix}
2 \times 1 + 1 \times 1 & 2 \times 2 + 1 \times 4 \\
0 \times 1 + 3 \times 1 & 0 \times 2 + 3 \times 4
\end{pmatrix}
=
\begin{pmatrix}
3 & 8 \\
3 & 12
\end{pmatrix}
$$

Tính $\det(AB)$:

$$
\det(AB) = 3 \times 12 - 8 \times 3 = 36 - 24 = 12
$$

Kết quả $\det(AB) = \det(A) \cdot \det(B) = 12$.

### Logarit của tích bằng tổng các logarit

Trong học sâu, ký hiệu $\log$ thường chỉ logarit tự nhiên (cơ số $e$, còn viết là $\ln$), thỏa mãn $\log(\exp(s)) = s$. Logarit biến phép nhân thành phép cộng:

$$
\log(a \cdot b) = \log(a) + \log(b)
$$

Mở rộng cho tích nhiều số dương $x_1, x_2, \dots, x_n$:

$$
\log\left(\prod_{i=1}^{n} x_i\right) = \sum_{i=1}^{n} \log(x_i)
$$

Ví dụ tính tay: giả sử một ma trận tam giác cỡ $3 \times 3$ có các phần tử trên đường chéo chính là $\exp(2)$, $\exp(-1)$ và $\exp(3)$. Định thức là tích của ba số dương này:

$$
\det = \exp(2) \cdot \exp(-1) \cdot \exp(3)
$$

Khi lấy logarit của định thức:

$$
\log|\det| = \log(\exp(2)) + \log(\exp(-1)) + \log(\exp(3)) = 2 + (-1) + 3 = 4
$$

### Ứng dụng trong các chặng

- **Chặng 4 (Normalizing Flow)**: Trong affine coupling layer, các phần tử trên đường chéo chính của Jacobian gồm các số $1$ và các giá trị $\exp(s(x_{1:d}))$. Vì $\log(1) = 0$ và $\log(\exp(s)) = s$, ta thu được trực tiếp công thức ở Chặng 4:

$$
\log |\det J| = \sum_{i} s(x_{1:d})_i
$$

- **Chặng 4 (ghép nhiều lớp)**: Khi ghép $K$ lớp biến đổi liên tiếp $f = f_1 \circ f_2 \circ \dots \circ f_K$, định thức tổng bằng tích các định thức của từng lớp. Khi lấy logarit trong hàm mất mát $L(D)$, tích đó biến thành tổng các $\log |\det|$ của từng lớp, giúp tính toán ổn định và tránh tràn số.

## Tự kiểm tra

1. Tính định thức của ma trận $M$ sau. Phép biến đổi $M$ làm tăng hay giảm diện tích và có làm lật hướng mặt phẳng hay không?

$$
M =
\begin{pmatrix}
1 & 3 \\
2 & 4
\end{pmatrix}
$$

??? note "Đáp án"
    - Định thức: $\det(M) = 1 \times 4 - 3 \times 2 = 4 - 6 = -2$.
    - Trị tuyệt đối $|\det(M)| = 2$, nên diện tích tăng lên $2$ lần.
    - Định thức mang dấu âm nên phép biến đổi $M$ làm lật hướng mặt phẳng.

2. Tìm giá trị $k$ để ma trận $A$ sau đây không có ma trận nghịch đảo:

$$
A =
\begin{pmatrix}
3 & 6 \\
2 & k
\end{pmatrix}
$$

??? note "Đáp án"
    Ma trận $A$ không có nghịch đảo khi và chỉ khi $\det(A) = 0$:

    $$
    3 \times k - 6 \times 2 = 0 \implies 3k - 12 = 0 \implies k = 4
    $$

3. Tính định thức của ma trận tam giác trên $U$ cỡ $3 \times 3$ sau:

$$
U =
\begin{pmatrix}
-2 & 7 & 11 \\
0 & 5 & -3 \\
0 & 0 & 3
\end{pmatrix}
$$

??? note "Đáp án"
    Ma trận $U$ là ma trận tam giác trên nên định thức bằng tích các phần tử trên đường chéo chính:

    $$
    \det(U) = (-2) \times 5 \times 3 = -30
    $$

4. Cho hai ma trận vuông $A$ và $B$ cùng cỡ thỏa mãn $\det(A) = 3$ và $\det(B) = -4$. Tính $\det(AB)$ và $|\det(AB)|$.

??? note "Đáp án"
    - Theo tính chất định thức của tích: $\det(AB) = \det(A) \cdot \det(B) = 3 \times (-4) = -12$.
    - Trị tuyệt đối: $|\det(AB)| = |-12| = 12$.
