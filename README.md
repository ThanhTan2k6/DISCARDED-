# DISCARDED

Game trinh thám và giải đố 3D góc nhìn thứ nhất. Clone #409 tỉnh dậy trên Vanguard-07. Xác các clone đã chết ở lại trong môi trường và trở thành một phần lời giải.

## Mở project

Mở thư mục `game/` bằng **[Unity 6.3 LTS 6000.3.10f1](https://unity.com/releases/editor/whats-new/6000.3.10f1)**. Mở `Assets/Scenes/VerticalSlice/VerticalSlice.unity` rồi bấm Play. Dùng **WASD** để đi, **chuột** để nhìn, **Space** để nhảy, **E** khi nhìn vào vật tương tác và **R** để chơi lại. **Esc** thoát xem manh mối hoặc thả chuột. Bản mở đầu hiện nằm trên nhánh `feat/vertical-slice-opening`.

```powershell
git lfs install
git clone --branch dev https://github.com/ThanhTan2k6/DISCARDED-.git
Set-Location DISCARDED-
git lfs pull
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
- [Vanguard-07, du hành và khám phá hành tinh](docs/space-exploration.md)
- [Trailer lát cắt mở đầu](docs/previews/vanguard07/opening-trailer.mp4)

## Git

`dev` ghép code và art. Tách `feat/*` cho gameplay, `art/*` cho asset hoặc màn, `fix/*` cho sửa lỗi. `main` giữ bản ổn định. Chỉ merge scaffold vào `main` sau khi xác nhận project mở được trong Unity. Xem [cách dùng nhánh và merge](CONTRIBUTING.md).

Gameplay và Art dựng thử trong [scene riêng ở `Scenes/Test/`](game/Assets/Scenes/Test/README.md). Khi cần ghép vào scene chung, thống nhất một người lưu scene đó. Commit các file `.meta` cùng asset để giữ liên kết Unity.
