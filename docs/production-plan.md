# Các phase sản xuất cho hai người

Một người phụ trách **Gameplay & tích hợp**, một người phụ trách **Art & thiết kế màn**. Hai người cùng chơi thử để kiểm tra các mốc của lát cắt.

Người làm **Art & thiết kế màn** viết bản nháp cốt truyện mở đầu và nội dung người chơi tìm thấy trong cảnh. Người làm **Gameplay & tích hợp** rà thứ tự khám phá, đưa manh mối vào luồng tương tác và kiểm tra khi chơi. Cả hai cùng chốt nội dung mở đầu. Tuyến truyện toàn game trong GDD vẫn là bản nháp.

| Phase | Gameplay & tích hợp | Art & thiết kế màn | Đầu ra |
| --- | --- | --- | --- |
| 0 — Setup | Mở project Unity 6.3 LTS theo phiên bản trong README. Kiểm tra collider, ragdoll và import một model đã rig khi có asset mẫu. | Dùng quy ước đơn vị, trục, pivot và naming trong spec pipeline. Xuất một module và một mẫu rig kiểm tra. | Checkout sạch mở được trên hai máy, asset mẫu đúng tỷ lệ, scene mẫu chạy được. |
| 1 — Đường chơi, clone và kịch bản mở đầu | Làm controller, camera, buồng ấp, tử nạn, hồi sinh, bẫy và collider xác. Rà điểm nào người chơi biết được thông tin khi đang di chuyển hoặc giải đố. | Dựng luồng buồng ấp → máy dập → cửa → terminal. Viết đề cương mở đầu theo từng khoang, gồm động cơ trước mắt của #409 và điều người chơi sẽ nhận ra ở phòng quan sát. | Vượt bẫy ổn định từ scene sạch. Có đề cương một trang và mốc tiết lộ đã được hai người thống nhất. |
| 2 — Pin và manh mối | Làm tương tác chung, xem phiếu, lấy/lắp pin, cửa, terminal và chơi lại. Kiểm tra trình tự phát hiện khi người chơi bỏ qua phiếu. | Viết và dựng phiếu bảo trì, dấu vết trên xác clone và nội dung hologram. Bố trí cụm kén, biểu tượng pin, biển và ánh sáng. | Đi trọn tuyến. Tài liệu, dấu vết và hologram thể hiện đúng thông tin đã chốt cho mở đầu. |
| 3 — Hoàn thiện slice | Sửa lỗi va chạm, trạng thái, nhập liệu và camera. Tạo bản build cho người thử. | Hoàn thiện asset trực tiếp lên hình, vật liệu, ánh sáng và âm thanh. | Build độc lập chạy hết tuyến trên máy thứ hai. |
| 4 — Playtest và bàn giao | Ghi nhận lỗi, sửa blocker, cập nhật spec và cách chạy. | Hỏi người chơi mới họ hiểu gì về clone và cụm kén. Chỉnh bố cục hoặc nội dung manh mối theo chỗ họ hiểu sai. | Hai lượt chơi lần đầu được ghi nhận, gồm cách người chơi hiểu phần hé lộ. Checklist đạt và có bản build bàn giao. |

## Điểm phối hợp

- Người làm gameplay cung cấp mô hình tương tác, thông số va chạm và vị trí gắn pin. Người làm art xác nhận tầm với, pivot, tỷ lệ, chi tiết nhìn thấy từ camera và vị trí socket.
- Phase 1 dùng một bộ module có thể tái sử dụng và proxy đúng kích thước cho phần đang dựng. Chốt chi tiết bề mặt, ánh sáng và chuyển động phụ sau khi camera và chiều dài đường chạy ổn định.
- Ưu tiên ba nhịp bắt buộc khi cần cắt khối lượng sản xuất: vượt bẫy bằng xác, lắp pin, và hé lộ qua cửa kính/terminal. Giảm biến thể vật liệu, cảnh phụ và hoạt ảnh trang trí trước.
- Sau bàn giao, dùng kết quả playtest để chọn mở rộng Chương 1. Thiết kế radar, ship hub và di chuyển giữa biome theo các mốc sau.
