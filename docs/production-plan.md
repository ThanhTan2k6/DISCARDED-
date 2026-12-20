# Các phase sản xuất cho hai người

Phân công theo vai trò mặc định. Một người phụ trách **Gameplay & tích hợp**, một người phụ trách **Art & thiết kế màn**. Cả hai cùng chơi thử và review vào cuối mỗi phase. Chỉ sang phase kế tiếp khi đạt đầu ra trong bảng.

| Phase | Gameplay & tích hợp | Art & thiết kế màn | Đầu ra |
| --- | --- | --- | --- |
| 0 — Setup | Mở project Unity 6.3 LTS theo phiên bản trong README. Kiểm tra collider, ragdoll và import một model đã rig khi có asset mẫu. | Dùng quy ước đơn vị, trục, pivot và naming trong spec pipeline. Xuất một module và một mẫu rig kiểm tra. | Checkout sạch mở được trên hai máy, asset mẫu đúng tỷ lệ, scene mẫu chạy được. |
| 1 — Đường chơi và clone | Làm controller, camera, buồng ấp, tử nạn, hồi sinh, bẫy và collider xác. | Dựng luồng buồng ấp → máy dập → cửa → terminal bằng module đúng kích thước. Chốt tầm nhìn và vị trí camera. | Đi qua bẫy từ scene sạch ổn định qua các cách tiếp cận trong spec. |
| 2 — Pin và manh mối | Làm tương tác chung, xem phiếu, lấy/lắp pin, cửa, terminal và chơi lại. | Làm phiếu, biểu tượng pin, xác tiền nhiệm, cụm kén và hologram. Bố trí biển, ánh sáng và dấu vết. | Đi trọn tuyến và thử các thứ tự tương tác trong checklist. |
| 3 — Hoàn thiện slice | Sửa lỗi va chạm, trạng thái, nhập liệu và camera. Tạo bản build cho người thử. | Hoàn thiện asset trực tiếp lên hình, vật liệu, ánh sáng và âm thanh. | Build độc lập chạy hết tuyến trên máy thứ hai. |
| 4 — Playtest và bàn giao | Ghi nhận lỗi, sửa blocker, cập nhật spec và cách chạy. | Quan sát người chơi mới, chỉnh bố cục và tín hiệu khi họ mắc. | Hai lượt chơi lần đầu được ghi nhận, checklist đạt và có bản build bàn giao. |

## Điểm phối hợp

- Người làm gameplay cung cấp mô hình tương tác, thông số va chạm và vị trí gắn pin. Người làm art xác nhận tầm với, pivot, tỷ lệ, chi tiết nhìn thấy từ camera và vị trí socket.
- Phase 1 dùng một bộ module có thể tái sử dụng và proxy đúng kích thước cho phần đang dựng. Chốt chi tiết bề mặt, ánh sáng và chuyển động phụ sau khi camera và chiều dài đường chạy ổn định.
- Ưu tiên ba nhịp bắt buộc khi cần cắt khối lượng sản xuất: vượt bẫy bằng xác, lắp pin, và hé lộ qua cửa kính/terminal. Giảm biến thể vật liệu, cảnh phụ và hoạt ảnh trang trí trước.
- Sau bàn giao, dùng kết quả playtest để chọn mở rộng Chương 1. Thiết kế radar, ship hub và di chuyển giữa biome theo các mốc sau.
