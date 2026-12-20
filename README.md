# DISCARDED

Game giải đố đi cảnh 2.5D trong môi trường 3D. Clone #409 tỉnh dậy giữa khu phế thải quỹ đạo. Khi một clone chết, xác vẫn nằm lại và có thể thay đổi cách clone tiếp theo vượt qua căn phòng.

## Mốc đầu tiên

Lát cắt chơi được trong khoảng 3–5 phút cho đội hai người. Người chơi thoát khỏi buồng ấp, dùng xác clone để vượt máy dập, đọc phiếu bảo trì để tìm pin mở cửa, rồi kích hoạt hologram và nhìn thấy các kén trôi ngoài cửa kính.

- [Baseline thiết kế](https://docs.google.com/document/d/1vWsWxXD490iaQ9hZpghjD7VdCZ34X4hd3x707LqpkuU/edit?tab=t.0)
- [Spec lát cắt](docs/vertical-slice.md)
- [Spec hệ thống manh mối](docs/clues.md)
- [Các phase và phân công](docs/production-plan.md)
- [Quy tắc Git và tích hợp](CONTRIBUTING.md)
- [Hướng dẫn cho agent trong repo](AGENTS.md)

## Cấu trúc

| Thư mục | Nội dung |
| --- | --- |
| `docs/` | Spec sản xuất và tiêu chí nghiệm thu |
| `game/` | Project engine, scene, scripts và tài nguyên đã import |
| `assets/source/` | File nguồn Blender, texture và âm thanh trước khi import |

Repo hiện có khung sản xuất. Project engine, phiên bản và hướng dẫn chạy sẽ được thêm khi hoàn thành Phase 0.
