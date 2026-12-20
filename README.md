# DISCARDED

Puzzle-platformer 2.5D/3D kết hợp trinh thám vũ trụ. Clone #409 tỉnh dậy trên Vanguard-07. Xác các clone đã chết ở lại trong môi trường và trở thành một phần lời giải.

## Mở project

Clone nhánh `dev`, mở thư mục `game/` bằng **[Unity 6.3 LTS 6000.3.10f1](https://unity.com/releases/editor/whats-new/6000.3.10f1)**, rồi mở `Assets/Scenes/VerticalSlice/VerticalSlice.unity`. Scene và script hiện ở dạng scaffold Phase 0.

```powershell
git clone --branch dev https://github.com/ThanhTan2k6/DISCARDED-.git
```

## Cấu trúc

| Thư mục | Nội dung |
| --- | --- |
| `docs/` | GDD, specs, pipeline asset và phân công |
| `assets/source/` | File Blender/Astra, texture và audio nguồn |
| `game/Assets/` | Models, Textures, Materials, Audio, Shaders, Scenes và Scripts |
| `game/Packages/`, `game/ProjectSettings/` | Phụ thuộc và cấu hình dùng chung của Unity |

- [GDD trong repo](docs/baseline.md) · [Google Docs gốc](https://docs.google.com/document/d/1vWsWxXD490iaQ9hZpghjD7VdCZ34X4hd3x707LqpkuU/edit?tab=t.0)
- [Pipeline asset](docs/asset_pipeline.md) · [Spec lát cắt](docs/vertical-slice.md) · [Manh mối](docs/clues.md) · [Các phase](docs/production-plan.md)

## Git

Làm trên `dev`. Chỉ merge vào `main` sau khi xác nhận project mở được trong Unity. Xem [cách dùng nhánh và merge](CONTRIBUTING.md).
