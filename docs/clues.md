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

## ECHO

Đây là manh mối phụ về #408. Mỗi phím có một đến bốn vạch. Dải cam bên trái là điểm bắt đầu của từng mẫu. Có thể đối chiếu hình dạng khi tắt âm thanh.

1. Từ cửa y tế nhìn sang giường trái. Đọc ba nhóm vạch trên tường từ trái sang phải rồi quay về bảng ECHO, nhập **1 · 2 · 4**. Nhập đúng với #409 sẽ lưu bước đầu và đợi clone tiếp theo.
2. Khi #410 tỉnh, trên lối ra khỏi buồng ấp xuất hiện mẫu **3 · 1 · 2**. Nhập mẫu này sau bước đầu để xem lời khai của #408. Nếu đã hồi sinh trước khi tìm thấy bảng, vẫn giải được theo cùng thứ tự.
3. Nhập sai chỉ xóa chuỗi đang nhập. Nhấn R để xóa cả hai bước cùng tuyến chính. Các mảng trên MemoryRelay là nguồn dữ liệu của thứ tự phím. Khi chỉnh thứ tự trong prefab, bố trí lại các nhóm vạch tương ứng.

## Dữ liệu

Khi cần nhiều manh mối, mỗi đầu mối có ID ổn định, vật mang tin, cách tiếp cận, nội dung hoặc tín hiệu quan sát, và sự kiện/câu đố liên quan. Ví dụ `maintenance_slip`, `discarded_pods`, `disposal_hologram`. Lát cắt chỉ cần tham chiếu cục bộ trong scene. Ship Log, liên kết manh mối và trạng thái lưu qua nhiều scene thuộc phase mở rộng.

## Chín tài liệu trên tầng 07

| Nơi đặt | Tài liệu | Dữ kiện |
|---|---|---|
| Y tế, bàn trái | Early release | #408 từng nằm cùng giường B-12 |
| Y tế, bàn phải | The blue window | Khung cửa xanh, thuyền đỏ và mẹ lặp lại giữa các lượt |
| Đầu hành lang | Deck 07 | Hai nhánh bên phải và vòng đi bên trái |
| Quầy bếp | Thirty-two trays | Hai người cùng tên giữa một nhà ăn trống |
| Bàn khu ngủ | To the next one | #408 để lại chỉ dẫn tới ổ số bốn |
| Thoát hiểm | Who launched them? | Kén rời tàu khi chốt tay còn niêm sáp |
| Nhà kính | Water below deck | Dấu ba vạch chỉ nhánh hồi |
| Cạnh van | Containment order | Nước đã vào tủ điện. Pin giáp mở cửa buồng lái |
| Buồng lái | The empty chair | Kepler-B, ghế trống và quyền điều khiển tự động |

Mỗi ShipRecord trỏ đến một hình minh họa riêng. Sổ điện tử mở thành hai trang. Bên trái là mã hồ sơ và hình minh họa, bên phải là nội dung tiếng Anh và nguồn ghi. E hoặc Esc đóng sổ. Khi mở một tài liệu, camera đọc trang tại chỗ riêng. Đóng trang trả lại góc nhìn cũ. Người chơi có thể suy luận bằng biểu tượng trên ống, van, phiếu, xác và ổ nguồn khi bỏ qua văn bản.

## PixelFX trên màn hình

Mỗi lần mở Cyber Book, vệt quét chạy một lượt trên hình bên trái trong khoảng hai giây. Nội dung bên phải đọc được ngay. E và Esc vẫn đóng trang trong lúc quét. Bảng cạnh lối vào Medical quét hình người. Màn hình hướng bay và terminal phát lại hiển thị hologram. Khi terminal báo SIGNAL LOST, hình clone nhiễu thay hologram. Phát lại khôi phục hologram. Các hiệu ứng chỉ minh họa trạng thái, không quyết định lời giải.

Bảng bên phải buồng lái mở Jovian Sim bằng E. Dòng N / FLIGHT SIM ở buồng ấp mở cùng chức năng. Tín hiệu nhân tạo của trạm Ganymede và dữ liệu băng Europa là manh mối mô phỏng độc lập với Kepler-B.
