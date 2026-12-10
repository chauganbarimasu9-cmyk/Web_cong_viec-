# Nối app Thiên Thanh với Google Sheets (làm 1 lần, khoảng 10 phút)

1. Vào sheets.new, đặt tên file **"App Thiên Thanh – dữ liệu"**.
2. Trong file đó: **Tiện ích mở rộng → Apps Script**. Xóa hết chữ có sẵn, dán toàn bộ nội dung file `Code.gs`, bấm **Lưu**.
3. Ở ô chọn hàm phía trên, chọn **khoiTao** rồi bấm **Chạy**. Google hỏi quyền thì bấm Cho phép. Quay lại Sheets sẽ thấy 5 trang: SanPham, Nhom, TaiKhoan, DonHang, CaiDat.
4. Trang **TaiKhoan**: đổi mật khẩu của tài khoản `ttp` (đang là `doi-mat-khau-nay`).
5. Trang **CaiDat**: điền số Zalo nhận đơn, hotline.
6. Trong Apps Script: **Triển khai → Tùy chọn triển khai mới → Ứng dụng web**.
   - Thực thi với tư cách: **Tôi**
   - Người có quyền truy cập: **Bất kỳ ai**
   Bấm Triển khai, chép **URL ứng dụng web** (dạng https://script.google.com/macros/s/.../exec) gửi cho Claude, hoặc tự dán vào `API_URL` trong file `cau-hinh.js`.

## Sửa hằng ngày (trang SanPham)

| Cột | Ý nghĩa |
|---|---|
| Giá lẻ | giá khách lẻ thấy |
| Giá đại lý | chỉ TTP thấy sau khi đăng nhập |
| Tồn kho | TTP thấy số; khách lẻ chỉ thấy Còn hàng / Sắp hết / Hết hàng |
| Kèm theo | dòng phụ, ví dụ "Chân treo PT03: 470.000 đ" |
| Ảnh Drive | link hoặc ID ảnh trên Drive (ảnh phải chia sẻ "Bất kỳ ai có đường liên kết"), nhiều ảnh cách nhau dấu phẩy |
| Ẩn | ghi `x` để tạm ẩn mẫu |

- **Thêm mẫu mới:** thêm 1 dòng, điền Mã, Tên, Nhóm (1K, 2K, XOM, LVB, TIEU, BONG, GKS, SALE), giá, ảnh.
- Ô Tên, Mô tả, Kích thước, Ảnh để trống thì app dùng thông tin có sẵn trong catalogue.
- Sửa xong là app tự đổi theo khi mở lại, không cần triển khai lại.

## Đơn hàng (trang DonHang)

Mỗi đơn đặt trên app tự ghi 1 dòng. Chị sửa cột **Trạng thái** (Mới, Đã xác nhận, Đang giao, Đã giao, Hủy) thì TTP thấy trạng thái mới trong mục Đơn hàng của app.

## Chỉ khi sửa file Code.gs
Triển khai → Quản lý các bản triển khai → bút chì → Phiên bản: **Phiên bản mới** → Triển khai. (Giữ nguyên URL.)
