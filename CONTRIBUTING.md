# Quy tắc Git và tích hợp

## Nhánh

| Nhánh | Vai trò | Cách đưa thay đổi vào |
| --- | --- | --- |
| `main` | Mốc đã duyệt, dùng để bàn giao | PR từ `dev`, chọn **Create a merge commit** |
| `dev` | Tích hợp công việc của hai người | PR từ `feat/*` hoặc `art/*`, chọn **Squash and merge** |
| `feat/*` | Gameplay, code, công cụ hoặc tài liệu | Tạo từ `dev`, ví dụ `feat/clone-respawn` |
| `art/*` | Model, texture, âm thanh hoặc bố cục màn | Tạo từ `dev`, ví dụ `art/maintenance-slip` |

### Một vòng làm việc

```powershell
git switch dev
git pull --ff-only origin dev
git switch -c feat/clone-respawn
# Sửa và kiểm tra, rồi stage đúng file thuộc việc này.
git add -- game/Assets/Scripts/Player/CloneSpawner.cs
git commit -m "Implement clone respawn"
git push -u origin feat/clone-respawn
```

1. Mở PR trên GitHub với **base `dev`**, **compare `feat/clone-respawn`**. Người làm art cũng theo quy trình này với `art/*`.
2. Ghi mục tiêu, file scene hoặc asset liên quan và cách kiểm tra. Đính kèm ảnh hay clip nếu có thay đổi nhìn thấy trong màn chơi. Người còn lại review và mở project trên máy mình khi PR thay đổi scene hoặc import.
3. Sau khi xử lý review, chọn **Squash and merge**. Xóa nhánh ngắn khi PR đã merge, rồi cập nhật `dev` bằng `git pull --ff-only origin dev`.

### Nếu PR bị conflict

Trên nhánh PR, cập nhật từ `dev`, giải quyết conflict rồi chạy lại kiểm tra.

```powershell
git fetch origin
git merge origin/dev
# Giải quyết conflict, stage từng file đã xử lý, rồi hoàn tất merge.
git status
git merge --continue
git push
```

Báo trước khi sửa cùng một scene, prefab hoặc `.blend`. Xử lý conflict scene/prefab trong Unity hoặc UnityYAMLMerge rồi mở lại scene để kiểm tra liên kết. Với file nhị phân như `.blend`, hai người chọn bản gốc và áp lại phần chỉnh sửa cần giữ. Commit `.meta` cùng asset để giữ GUID.

### Đưa bản đã test lên `main`

1. Chốt đầu commit trên `dev` dùng để kiểm thử. Cả hai chạy project từ checkout sạch. Với bản lát cắt, chạy checklist và bản build trên máy thứ hai.
2. Mở PR **base `main`**, **compare `dev`**, ghi nội dung mốc và kết quả kiểm tra. Merge bằng **Create a merge commit**, giữ nhánh `dev` cho đợt tiếp theo.
3. Khi khởi tạo GitHub từ repo cục bộ lần đầu, đưa hai nhánh dài hạn lên bằng `git push -u origin main` và `git push -u origin dev`. Quy trình trên dùng các thiết lập GitHub cho phép cả merge commit và squash merge.

Nếu Git báo `dubious ownership` khi dùng bản cục bộ ở `D:/DISCARDED`, kiểm tra đúng đường dẫn repo rồi dùng tùy chọn theo từng lệnh, ví dụ `git -c safe.directory=D:/DISCARDED status`. Repo clone mới theo hướng dẫn README dùng các lệnh Git thông thường.

## Asset

- Lưu nguồn chỉnh sửa trong `assets/source/`, tài nguyên để engine chạy trong `game/Assets/`. Dùng [quy ước asset](docs/asset_pipeline.md) cho tên, định dạng và trục.
- Khi đưa asset vào game, ghi đường dẫn nguồn, đường dẫn import, tỷ lệ, pivot và các socket/collider liên quan nếu asset có tương tác. Với asset bên ngoài, ghi nguồn và giấy phép trong PR hoặc cạnh asset.
- Commit metadata và cấu hình import engine cần để mở project trên máy thứ hai. Bỏ qua cache cá nhân, bản build và file tạm. Hai người thống nhất cách lưu file nhị phân lớn ở Phase 0 trước khi đưa lô asset đầu tiên vào Git.

## Trước khi merge

- Kiểm tra `git status` và xác nhận diff chỉ chứa file thuộc thay đổi.
- Nếu sửa gameplay hoặc scene, chạy đường chính và các tình huống liên quan trong [checklist lát cắt](docs/vertical-slice.md).
- Khi nâng phiên bản engine hoặc thay cấu hình import, xác nhận project mở được từ checkout sạch trên máy thứ hai và cập nhật hướng dẫn chạy.
