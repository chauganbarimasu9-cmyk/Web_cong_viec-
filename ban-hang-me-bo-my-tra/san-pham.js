/* Mê Bồ Mỹ Trà: cấu hình liên hệ + dữ liệu sản phẩm.
   Sửa số điện thoại, Zalo, địa chỉ, giá ở file này; không cần sửa index.html.
   Ảnh: đặt vào thư mục anh/ rồi ghi tên file vào "anh". Để "" sẽ hiện nền đan tre thay ảnh. */
window.MEBO_CAU_HINH = {
  thuongHieu: "Mê Bồ Mỹ Trà - Chú Út",
  khauHieu: "Giữ lửa nghề xưa, lan tỏa giá trị Việt",
  dienThoai: "0795 855 822",
  zalo: "0795 855 822",
  diaChi: "Làng nghề mê bồ Mỹ Trà, Đồng Tháp", // chờ chị gửi địa chỉ chính xác
  gioMo: "7:00 – 17:00, tất cả các ngày",
  banDo: "https://www.google.com/maps/search/?api=1&query=10.4736236,105.6437174"
};

window.MEBO_SAN_PHAM = [
  {
    ma: "MB-C01", ten: "Mê bồ cuộn", loai: "cuon",
    anh: "anh/cuon-1.jpg", gia: "Liên hệ",
    kichThuoc: "Nhiều kích thước, đan theo yêu cầu",
    quyCach: "Cuộn, buộc dây",
    moTa: "Đa dạng kích thước, bền chắc, sử dụng linh hoạt: quây bồ lúa, làm vách, che chắn."
  },
  {
    ma: "MB-D01", ten: "Mê bồ đan thủ công", loai: "dan",
    anh: "anh/dan-mau.jpg", gia: "Liên hệ",
    kichThuoc: "Theo đơn đặt",
    quyCach: "Đan tay theo mẫu",
    moTa: "Sợi đan chắc, đều, giữ được vẻ mộc mạc tự nhiên. Nhận đan theo hoa văn, kích thước riêng."
  },
  {
    ma: "MB-T01", ten: "Mê bồ tấm", loai: "tam",
    anh: "anh/tam.jpg", gia: "Liên hệ",
    kichThuoc: "Nhiều kích thước, cắt theo yêu cầu",
    quyCach: "Tấm, xếp chồng",
    moTa: "Phù hợp lót sàn, làm vách, che nắng, trang trí nhà vườn, quán xá."
  }
];

window.MEBO_LOAI = [
  { ma: "tat-ca", ten: "Tất cả" },
  { ma: "cuon", ten: "Mê bồ cuộn" },
  { ma: "dan", ten: "Đan thủ công" },
  { ma: "tam", ten: "Mê bồ tấm" }
];

/* Ảnh chung: điền tên file trong anh/ khi có (VD "anh/hero.jpg"). */
window.MEBO_ANH = {
  hero: "anh/cuon-3.jpg",        // ảnh lớn đầu trang
  cauChuyen: "anh/dan-1.jpg", // nghệ nhân đan mê
  thuVien: ["anh/dan-2.jpg","anh/xuong.jpg","anh/cuon-2.jpg","anh/dan-3.jpg","anh/dan-4.jpg","anh/cuon-1.jpg","anh/dan-5.jpg","anh/tam.jpg","anh/cuon-3.jpg"]      // VD ["anh/1.jpg","anh/2.jpg", ...]
};
