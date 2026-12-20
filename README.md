# DISCARDED

Puzzle-platformer 2.5D/3D kết hợp trinh thám vũ trụ. Clone #409 tỉnh dậy trên Vanguard-07. Xác các clone đã chết ở lại trong môi trường và trở thành một phần lời giải.

## Mở trên máy thứ hai

1. Clone repo khi hai nhánh đã được đưa lên GitHub. Dùng nhánh `dev` để phát triển.
2. Cài **[Unity 6.3 LTS 6000.3.10f1](https://unity.com/releases/editor/whats-new/6000.3.10f1)** trong Unity Hub. Chọn **Add project from disk** và trỏ vào thư mục `game/`.
3. Mở `Assets/Scenes/VerticalSlice/VerticalSlice.unity` rồi bấm **Play**. Đây là scene kiểm tra scaffold, có root `VerticalSlice`. Các script đang ở dạng skeleton Phase 0.

```powershell
git clone https://github.com/ThanhTan2k6/DISCARDED-.git
Set-Location DISCARDED-
git switch dev
```

Kiểm tra import và biên dịch từ thư mục repo bằng PowerShell. Sửa đường dẫn Editor theo máy.

```powershell
$unity = 'C:\Program Files\Unity\Hub\Editor\6000.3.10f1\Editor\Unity.exe'
$log = Join-Path ([IO.Path]::GetTempPath()) 'discarded-unity.log'
$check = Start-Process -FilePath $unity -ArgumentList @(
    '-batchmode', '-nographics', '-quit',
    '-projectPath', ('"' + (Resolve-Path .\game).Path + '"'),
    '-logFile', ('"' + $log + '"')
) -WindowStyle Hidden -Wait -PassThru
$check.ExitCode
Get-Content -LiteralPath $log -Tail 30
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

`main` giữ bản đã duyệt. `dev` dùng để tích hợp. Tạo `feat/*` hoặc `art/*` từ `dev`, squash merge PR về `dev`, rồi merge PR `dev → main` bằng merge commit sau khi kiểm thử. Xem [lệnh Git, xử lý conflict và quy tắc review](CONTRIBUTING.md).
