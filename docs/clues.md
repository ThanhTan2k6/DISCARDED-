# Hệ thống manh mối

Người chơi điều tra bằng những vật họ tìm được trong môi trường. Manh mối có thể phục vụ giải đố, kể chuyện hoặc cả hai. Đặt vật mang tin cạnh nơi nó được dùng hoặc cạnh hậu quả nó mô tả để người chơi có thứ đối chiếu.

| Dạng | Cách thể hiện | Ví dụ |
| --- | --- | --- |
| Báo cáo và log | Hồ sơ giấy, CRT, bản ghi hoặc hologram. | Nhật ký điều hướng ghi lệnh quay đầu của tàu. |
| Giấy tờ và ký hiệu | Phiếu bảo trì, sơ đồ lắp, số hiệu dập nổi, nhãn trên thiết bị. | Sơ đồ ngực clone và ổ nguồn dùng chung biểu tượng pin. |
| Di tích và dấu vết | Xác, vết cháy, cụm kén, xác tàu hoặc công trình bỏ lại. | Các kén ngoài cửa kính đối chiếu với hologram ở phòng quan sát. |

## Tương tác trong slice

- Phiếu bảo trì dùng nút tương tác chung. Camera đưa phiếu vào cận cảnh. Bấm lại hoặc dùng nút quay về để tiếp tục điều khiển. Biểu tượng pin phải rõ trên phiếu, ngực xác và ổ nguồn. Chữ in trên vật có thể bổ sung ngữ cảnh.
- Cụm kén là manh mối quan sát được qua bố cục và ánh sáng. Terminal dùng tương tác chung để phát hologram ngắn. Người chơi có thể kích hoạt lại.
- Kiểm tra câu đố pin khi tắt tiếng và khi không đọc chữ trên phiếu. Dùng hình dạng, biểu tượng và vị trí làm tín hiệu chính, với màu và âm thanh hỗ trợ.
- Ghi nhận việc đã xem trong trạng thái scene nếu cần cho kiểm thử hoặc phản hồi. Cửa kiểm tra pin đã lắp. Người chơi có thể suy luận từ môi trường và giải đố trước khi mở phiếu.

## Dữ liệu

Khi cần nhiều manh mối, mỗi đầu mối có ID ổn định, vật mang tin, cách tiếp cận, nội dung hoặc tín hiệu quan sát, và sự kiện/câu đố liên quan. Ví dụ `maintenance_slip`, `discarded_pods`, `disposal_hologram`. Lát cắt chỉ cần tham chiếu cục bộ trong scene. Ship Log, liên kết manh mối và trạng thái lưu qua nhiều scene thuộc phase mở rộng.
