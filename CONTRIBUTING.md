# Git và asset

- `dev` ghép code và art. Tạo `feat/*`, `art/*` hoặc `fix/*` từ `dev` và mở PR về `dev`. Xem [checklist PR](.github/PULL_REQUEST_TEMPLATE.md).
- `main` giữ bản đã test. Với scaffold hiện tại, xác nhận project mở được trong Unity trước khi đưa `dev` lên `main`.
- Commit `.meta` cùng file Unity tương ứng. Đặt asset nguồn trong `assets/source/` và asset đã import trong `game/Assets/` theo [pipeline asset](docs/asset_pipeline.md). Dựng thử trong scene riêng ở `game/Assets/Scenes/Test/` trước khi ghép vào scene chung.

Khi bản `dev` đã test đạt và `main` chưa có thay đổi riêng, cập nhật `main` bằng fast-forward:

```powershell
git fetch origin
git switch main
git pull --ff-only origin main
git merge --ff-only origin/dev
git push origin main
```
