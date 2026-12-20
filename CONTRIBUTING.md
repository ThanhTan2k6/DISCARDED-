# Quy tắc Git và tích hợp

## Nhánh và review

- Giữ `main` ở trạng thái mở được bằng phiên bản engine ghi trong README sau Phase 0. Tạo nhánh ngắn từ `main`, ví dụ `feat/clone-respawn` hoặc `art/maintenance-slip`.
- Mỗi commit giải quyết một thay đổi có thể mô tả rõ. PR ghi mục tiêu, cách kiểm tra, scene hoặc asset bị ảnh hưởng. Với thay đổi gameplay hoặc hình ảnh, đính kèm ảnh hay clip khi cần để người còn lại review.
- Báo trước khi sửa cùng một file scene hoặc `.blend`. Tách đạo cụ và khoang thành các scene/module riêng để giảm xung đột khi hai người làm song song.

## Asset

- Lưu nguồn chỉnh sửa trong `assets/source/`, tài nguyên để engine chạy trong `game/`. Thống nhất tên `snake_case` và tiền tố `chr_`, `env_`, `prop_`, `item_` theo baseline.
- Khi đưa asset vào game, ghi đường dẫn nguồn, đường dẫn import, tỷ lệ, pivot và các socket/collider liên quan nếu asset có tương tác. Với asset bên ngoài, ghi nguồn và giấy phép trong PR hoặc cạnh asset.
- Commit metadata và cấu hình import engine cần để mở project trên máy thứ hai. Bỏ qua cache cá nhân, bản build và file tạm. Hai người thống nhất cách lưu file nhị phân lớn ở Phase 0 trước khi đưa lô asset đầu tiên vào Git.

## Trước khi merge

- Kiểm tra `git status` và xác nhận diff chỉ chứa file thuộc thay đổi.
- Nếu sửa gameplay hoặc scene, chạy đường chính và các tình huống liên quan trong [checklist lát cắt](docs/vertical-slice.md).
- Khi nâng phiên bản engine hoặc thay cấu hình import, xác nhận project mở được từ checkout sạch trên máy thứ hai và cập nhật hướng dẫn chạy.
