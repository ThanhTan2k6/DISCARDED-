# Các phase sản xuất cho hai người

Một người phụ trách **Gameplay & tích hợp**, một người phụ trách **Art & thiết kế màn**. Hai người cùng chơi thử để kiểm tra các mốc của lát cắt.

| Phase | Gameplay & tích hợp | Art & thiết kế màn | Đầu ra |
| --- | --- | --- | --- |
| 0 — Setup | Mở project Unity 6.3 LTS theo phiên bản trong README. Kiểm tra collider, ragdoll và import một model đã rig khi có asset mẫu. | Dùng quy ước đơn vị, trục, pivot và naming trong spec pipeline. Xuất một module và một mẫu rig kiểm tra. | Checkout sạch mở được trên hai máy, asset mẫu đúng tỷ lệ, scene mẫu chạy được. |
| 1 — Đường chơi và clone | Làm controller góc nhìn thứ nhất, đi tự do, buồng ấp, tử nạn, hồi sinh, sự cố điện và collider xác. | Dựng các khoang kín, hai lối vào nhánh cấp nguồn 07 và nhánh bảo trì. Kiểm tra tỷ lệ, bố cục và ánh sáng từ tầm mắt. | Đi qua nhánh đã ngắt điện từ scene sạch ổn định qua các cách tiếp cận trong spec. |
| 2 — Pin và manh mối | Làm tương tác chung, xem phiếu, lấy/lắp pin, cửa, terminal và chơi lại. | Làm phiếu, biểu tượng pin, xác tiền nhiệm, cụm kén và hologram. Bố trí biển, ánh sáng và dấu vết. | Đi trọn tuyến và thử các thứ tự tương tác trong checklist. |
| 3 — Hoàn thiện slice | Sửa lỗi va chạm, trạng thái, nhập liệu và camera. Tạo bản build cho người thử. | Hoàn thiện asset trực tiếp lên hình, vật liệu, ánh sáng và âm thanh. | Build độc lập chạy hết tuyến trên máy thứ hai. |
| 4 — Playtest và bàn giao | Ghi nhận lỗi, sửa blocker, cập nhật spec và cách chạy. | Quan sát người chơi mới, chỉnh bố cục và tín hiệu khi họ mắc. | Hai lượt chơi lần đầu được ghi nhận, checklist đạt và có bản build bàn giao. |

Bản chơi tầng 07 mở rộng Phase 1–2 với khu y tế, vòng sinh hoạt, nhà kính, khoang thoát hiểm, bảng van và buồng lái. Chữ trong game dùng tiếng Anh. Chín sổ điện tử có hình minh họa, mã số và nội dung riêng. Kiểm thử theo [tuyến hiện hành](vertical-slice.md) và [vị trí chín tài liệu](clues.md).

## Điểm phối hợp

Bản thử Recovery v0.4 thuộc Phase 3. Chạy [phiếu playtest](playtest-recovery.md) với hai người chưa biết lời giải trên máy khác trước khi đánh giá Phase 4. Ghi riêng thời gian qua cửa đầu tiên, thời gian từ lúc hồi sinh đến khi rút pin, tỷ lệ hoàn thành tự lực và chỗ người chơi hiểu sai tín hiệu. Không tính lượt kiểm thử tự động vào số người chơi.

- Người làm gameplay cung cấp mô hình tương tác, thông số va chạm và vị trí gắn pin. Người làm art xác nhận tầm với, pivot, tỷ lệ, chi tiết nhìn thấy từ camera và vị trí socket.
- Phase 1 dùng một bộ module có thể tái sử dụng và proxy đúng kích thước cho phần đang dựng. Chốt chi tiết bề mặt, ánh sáng và chuyển động phụ sau khi camera và chiều dài đường chạy ổn định.
- Ưu tiên ba nhịp bắt buộc khi cần cắt khối lượng sản xuất: hồi sinh và tìm xác #409, lắp pin, và hé lộ qua cửa kính/terminal. Giảm biến thể vật liệu, cảnh phụ và hoạt ảnh trang trí trước.
- Sau bàn giao, dùng kết quả playtest để chọn mở rộng Chương 1. Thiết kế radar, ship hub và di chuyển giữa biome theo các mốc sau.

## Xuất lại hiệu ứng

Dùng Node 18+ tại gốc [PixelFX](https://github.com/patch-gg/pixelfx/tree/5294518ce7c72e48b6100a744596e0acf57f2826) phiên bản 0.3.1, commit 5294518ce7c72e48b6100a744596e0acf57f2826. Chạy lệnh dưới đây sau khi thay đường dẫn kho DISCARDED nếu cần.

    node D:/DISCARDED/assets/source/PixelFX/export.mjs D:/DISCARDED/game/Assets/Textures/PixelFX

Giữ PNG không nén, Point, Clamp, không mipmap, giữ kích thước gốc. Cấu hình cột, hàng, số khung và tốc độ trong PixelDisplay ở scene. Bản build kèm giấy phép MIT trong StreamingAssets/PixelFX.txt.

Jovian Sim thử radar, chi phí hai tuyến và thu hồi tài nguyên. Xem [quy tắc và nguồn dữ liệu](space-exploration.md). Tài nguyên mô phỏng tách khỏi tiến độ truyện.
