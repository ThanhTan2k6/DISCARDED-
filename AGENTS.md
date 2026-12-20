# Hướng dẫn làm việc trong DISCARDED

- Đọc `README.md` và spec liên quan trong `docs/` trước khi sửa gameplay, scene hoặc nội dung.
- Project Unity nằm trong `game/`. Giữ cùng phiên bản Editor với `game/ProjectSettings/ProjectVersion.txt`. Commit `.meta` với file hoặc thư mục Unity tương ứng.
- Dùng `docs/vertical-slice.md`, `docs/clues.md` và `docs/production-plan.md` làm chuẩn triển khai cho lát cắt hiện tại. Khi quyết định một thay đổi thiết kế, cập nhật spec liên quan trong cùng thay đổi.
- Giữ cảnh mở đầu chơi được từ buồng ấp đến terminal. Cái chết phải để lại xác có tác dụng vật lý và sinh clone mới trong cùng scene.
- Đưa hướng dẫn và thông tin vào đạo cụ, terminal, ánh sáng và âm thanh trong thế giới game. Giữ câu đố chính giải được bằng các tín hiệu thị giác.
- Dùng scene hoặc dữ liệu cấu hình phù hợp cho vị trí, tham chiếu asset và ngưỡng gameplay. Tránh hard-code tên hay tọa độ của đạo cụ vào logic dùng chung.
- Sau khi sửa gameplay, chạy từ đầu và thử chết, rút pin, mở cửa, kích hoạt terminal theo checklist trong `docs/vertical-slice.md`. Ghi phần chưa kiểm tra nếu thiếu engine hoặc asset.
- Theo `CONTRIBUTING.md` khi thay đổi scene, asset nguồn hoặc quy trình import.
