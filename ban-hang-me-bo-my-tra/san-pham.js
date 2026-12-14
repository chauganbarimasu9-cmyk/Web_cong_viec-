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
    ma: "MB-CAT", ten: "Mê bồ cật (mê vỏ)", loai: "cat",
    anh: "anh/cuon-2.jpg", gia: "Liên hệ",
    kichThuoc: "Có sẵn 1,2 m · 1 m · 0,5 m",
    quyCach: "Cuộn, buộc dây",
    moTa: "Đan từ lớp vỏ ngoài của tre, trúc nên rất cứng cáp, bề mặt bóng đẹp, chịu nắng mưa tốt. Chuyên làm trần nhà, ốp tường trang trí quán xá, khu du lịch sinh thái."
  },
  {
    ma: "MB-RUOT", ten: "Mê bồ ruột", loai: "ruot",
    anh: "anh/tam.jpg", gia: "Liên hệ",
    kichThuoc: "Có sẵn 1,2 m · 1 m · 0,5 m",
    quyCach: "Cuộn, buộc dây",
    moTa: "Đan từ phần ruột tre, trúc, mềm dẻo, giá thành rẻ. Thường dùng lót sàn, làm vách ngăn tạm hoặc bầu cây."
  },
  {
    ma: "MB-DAT", ten: "Mê bồ đan theo yêu cầu", loai: "dat",
    anh: "anh/dan-mau.jpg", gia: "Liên hệ",
    kichThuoc: "Theo đơn đặt",
    quyCach: "Đan tay theo mẫu",
    moTa: "Nhận đan theo kích thước, hoa văn riêng cho công trình, nhà vườn, quán xá."
  }
];

window.MEBO_LOAI = [
  { ma: "tat-ca", ten: "Tất cả" },
  { ma: "cat", ten: "Mê bồ cật" },
  { ma: "ruot", ten: "Mê bồ ruột" },
  { ma: "dat", ten: "Đan theo yêu cầu" }
];

/* Ảnh chung: điền tên file trong anh/ khi có (VD "anh/hero.jpg"). */
window.MEBO_ANH = {
  hero: "anh/cuon-3.jpg",        // ảnh lớn đầu trang
  cauChuyen: "anh/dan-1.jpg", // nghệ nhân đan mê
  thuVien: ["anh/dan-2.jpg","anh/xuong.jpg","anh/cuon-2.jpg","anh/dan-3.jpg","anh/dan-4.jpg","anh/cuon-1.jpg","anh/dan-5.jpg","anh/tam.jpg","anh/cuon-3.jpg"]      // VD ["anh/1.jpg","anh/2.jpg", ...]
};
