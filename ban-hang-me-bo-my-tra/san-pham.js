/* Mê Bồ Mỹ Trà: cấu hình liên hệ + dữ liệu sản phẩm.
   Sửa số điện thoại, Zalo, địa chỉ, giá ở file này; không cần sửa index.html.
   Ảnh: đặt vào thư mục anh/ rồi ghi tên file vào "anh". Để "" sẽ hiện nền đan tre thay ảnh. */
window.MEBO_CAU_HINH = {
  thuongHieu: "Mê Bồ Mỹ Trà",
  khauHieu: "Giữ lửa nghề xưa, lan tỏa giá trị Việt",
  dienThoai: "0795 855 822",
  zalo: "0795 855 822",
  diaChi: "Làng nghề mê bồ Mỹ Trà, Đồng Tháp", // chờ chị gửi địa chỉ chính xác
  gioMo: "7:00 – 17:00, tất cả các ngày",
  banDo: "https://www.google.com/maps/search/?api=1&query=10.4736236,105.6437174"
};

window.MEBO_SAN_PHAM = [
  {
    ma: "MB-C01", ten: "Mê bồ cuộn đan nong mốt", loai: "cuon",
    anh: "", gia: "Liên hệ",
    kichThuoc: "Nhiều kích thước, đan theo yêu cầu",
    quyCach: "Cuộn, buộc dây",
    moTa: "Nan tre chẻ đều, đan nong mốt truyền thống, dùng quây bồ lúa, làm vách, che chắn."
  },
  {
    ma: "MB-C02", ten: "Mê bồ cuộn nan to", loai: "cuon",
    anh: "", gia: "Liên hệ",
    kichThuoc: "Nhiều kích thước, đan theo yêu cầu",
    quyCach: "Cuộn, buộc dây",
    moTa: "Nan bản to, dày chắc, chịu lực tốt cho vách nhà, chuồng trại, nhà vườn."
  },
  {
    ma: "MB-T01", ten: "Mê bồ tấm", loai: "tam",
    anh: "", gia: "Liên hệ",
    kichThuoc: "Nhiều kích thước, đan theo yêu cầu",
    quyCach: "Tấm phẳng, xếp chồng",
    moTa: "Tấm đan phẳng, làm trần, vách trang trí, quán cà phê, homestay phong cách miền Tây."
  },
  {
    ma: "MB-TT01", ten: "Mê bồ trang trí nội thất", loai: "trangtri",
    anh: "", gia: "Liên hệ",
    kichThuoc: "Theo đơn đặt",
    quyCach: "Làm theo mẫu khách",
    moTa: "Đan theo hoa văn riêng cho nhà hàng, resort, quầy kệ trưng bày."
  }
];

window.MEBO_LOAI = [
  { ma: "tat-ca", ten: "Tất cả" },
  { ma: "cuon", ten: "Mê bồ cuộn" },
  { ma: "tam", ten: "Mê bồ tấm" },
  { ma: "trangtri", ten: "Trang trí" }
];

/* Ảnh chung: điền tên file trong anh/ khi có (VD "anh/hero.jpg"). */
window.MEBO_ANH = {
  hero: "",        // ảnh lớn đầu trang
  cauChuyen: "",   // ảnh người thợ đan
  thuVien: []      // VD ["anh/1.jpg","anh/2.jpg", ...]
};
