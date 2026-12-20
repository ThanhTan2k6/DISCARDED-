# Git và asset

- `dev` chứa phần đang làm. Có thể tách `feat/*` cho code hoặc `art/*` cho asset từ `dev` khi cần làm riêng, rồi merge trở lại `dev`.
- `main` giữ bản đã test. Với scaffold hiện tại, xác nhận project mở được trong Unity trước khi đưa `dev` lên `main`.
- Commit `.meta` cùng file Unity tương ứng. Đặt asset nguồn trong `assets/source/` và asset đã import trong `game/Assets/` theo [pipeline asset](docs/asset_pipeline.md).

Khi bản `dev` đã test đạt và `main` chưa có thay đổi riêng, cập nhật `main` bằng fast-forward:

```powershell
git fetch origin
git switch main
git pull --ff-only origin main
git merge --ff-only origin/dev
git push origin main
```
