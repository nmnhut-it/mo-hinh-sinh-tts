# Chặng 7: Các kiến trúc mạng nền tảng (Transformer, BERT, U-Net, MaskGIT, DiT)

!!! tip "Toán cần biết trước"
    [Vector và ma trận](../toan/01-vector-ma-tran.md).

## Transformer

Cơ chế quan trọng nhất là **self-attention** (tự chú ý), cho phép mỗi phần tử trong chuỗi tính trọng số liên quan với tất cả các phần tử khác:

$$
\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V
$$

## BERT

Phần Encoder của Transformer được huấn luyện hai chiều với nhiệm vụ **masked language modeling (MLM)**: che ngẫu nhiên một số từ trong câu và bắt mạng dự đoán lại các từ bị che dựa vào ngữ cảnh toàn câu.

## U-Net

Kiến trúc hình chữ U gồm nhánh thu nhỏ (contracting path) để lấy ngữ cảnh và nhánh mở rộng (expanding path) để khôi phục độ phân giải. Đặc trưng chính là các **kết nối tắt (skip connection)** nối trực tiếp các tầng encoder sang decoder cùng mức, giữ lại chi tiết tần số cao.

## MaskGIT

Mô hình sinh ảnh dùng Transformer với cơ chế che (Masked Generative Image Transformer). Khi suy luận, mô hình bắt đầu với toàn bộ token bị che, dự đoán song song, giữ lại các token có độ tin cậy cao nhất và che lại phần còn lại, lặp qua một số ít bước theo lịch che (masking schedule).

## DiT (Diffusion Transformer)

- Thay backbone U-Net truyền thống trong các mô hình diffusion hoặc flow matching bằng kiến trúc Transformer chuẩn.
- **Cơ chế adaLN-zero (adaptive layer normalization with zero initialization)**: Đưa thông tin thời điểm $t$ và điều kiện $y$ vào từng khối Transformer bằng cách điều chỉnh hệ số chuẩn hóa (scale và shift). Trọng số khởi tạo bằng 0 giúp mỗi khối hoạt động như hàm đồng nhất (identity) lúc bắt đầu huấn luyện, nhờ đó huấn luyện ổn định.
- **Nguồn nên đọc**: *The Illustrated Transformer* (Jay Alammar); *Attention Is All You Need*, Vaswani và cộng sự (2017); *U-Net: Convolutional Networks for Biomedical Image Segmentation*, Ronneberger và cộng sự (2015); *Scalable Diffusion Models with Transformers*, Peebles và Xie (2022). Xem [Nguồn tham khảo](../nguon-tham-khao.md).
