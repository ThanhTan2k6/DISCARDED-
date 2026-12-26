# DISCARDED

Game trinh thám và giải đố 3D góc nhìn thứ nhất. Clone #409 tỉnh dậy trên Vanguard-07. Xác các clone đã chết ở lại trong môi trường và trở thành một phần lời giải.

## Bản web v0.3 · Kepler-B

[Chơi trên trình duyệt](https://discarded-vanguard07-playtest-409.h-ak-3228.chatgpt.site/) hoặc [dựng và chạy bản web](web/README.md) bằng Node.js. Bản Three.js góc nhìn ngang có hai chương Vanguard-07 và Kepler-B. Mã web, tài nguyên và bộ kiểm thử chạy độc lập với project Unity bên dưới.

## Unity v0.4 · Người thức sau tôi

Mở scene `VerticalSlice` để chơi bản thử Recovery. Trong buồng ấp, bảng ECHO bên phải cửa y tế lưu một phần ký ức qua lần hồi sinh. Đếm các vạch sáng trên tàu và bấm E vào từng phím. Có thể bỏ qua bảng này để đi hết tuyến chính. Xem [phiếu thử bản Windows không tiết lộ lời giải](docs/playtest-recovery.md).

Nắp buồng ấp tự mở. Đi theo đèn sàn đến y tế. Toàn bộ chữ trong game dùng tiếng Anh. Nhìn vào sổ điện tử viền cam có thẻ E để đọc. E hoặc Esc đóng tài liệu. Sơ đồ tầng đặt ở đầu hành lang bên phải sau khu y tế. [Kịch bản và bản đồ có lời giải](docs/vertical-slice.md).

## Mở project

Mở thư mục `game/` bằng **[Unity 6.3 LTS 6000.3.10f1](https://unity.com/releases/editor/whats-new/6000.3.10f1)**. Mở `Assets/Scenes/VerticalSlice/VerticalSlice.unity` rồi bấm Play. Dùng **WASD** để đi, **chuột** để nhìn, **Shift** để chạy, **Space** để nhảy, **E** khi nhìn vào vật tương tác và **R** để chơi lại. **Esc** thoát xem manh mối hoặc thả chuột. Bấm chuột trái để chơi tiếp, **Q** để thoát sau khi thả chuột hoặc kích hoạt terminal.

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
| `web/` | Mã nguồn Three.js, tài nguyên chạy trên trình duyệt, công cụ và kiểm thử v0.3 |
| [`assets/source/web/`](assets/source/web/README.md) | Mô hình trước khi nén, tệp Blender, địa hình và texture gốc của bản web |

- [GDD trong repo](docs/baseline.md) · [Google Docs gốc](https://docs.google.com/document/d/1vWsWxXD490iaQ9hZpghjD7VdCZ34X4hd3x707LqpkuU/edit?tab=t.0)
- [Pipeline asset](docs/asset_pipeline.md) · [Spec lát cắt](docs/vertical-slice.md) · [Manh mối](docs/clues.md) · [Các phase](docs/production-plan.md)
- [Vanguard-07, du hành và khám phá hành tinh](docs/space-exploration.md)
- [Trailer prototype cũ](docs/previews/vanguard07/opening-trailer.mp4)

## Git

`dev` ghép code và art. Tách `feat/*` cho gameplay, `art/*` cho asset hoặc màn, `fix/*` cho sửa lỗi. `main` giữ bản ổn định. Chỉ merge scaffold vào `main` sau khi xác nhận project mở được trong Unity. Xem [cách dùng nhánh và merge](CONTRIBUTING.md).

Gameplay và Art dựng thử trong [scene riêng ở `Scenes/Test/`](game/Assets/Scenes/Test/README.md). Khi cần ghép vào scene chung, thống nhất một người lưu scene đó. Commit các file `.meta` cùng asset để giữ liên kết Unity.

## Jovian Sim

Nhấn **N** ngay khi tỉnh dậy hoặc **E** ở radar bên phải buồng lái. Dùng **A/D** chọn, **E** quét và gửi đầu dò, **Tab** đổi tuyến, **Enter** bay. Thu ba kho rồi về Callisto. **R** trong radar đặt lại mô phỏng. **Esc** quay lại tàu. Xem [thiết kế và dữ liệu](docs/space-exploration.md).
