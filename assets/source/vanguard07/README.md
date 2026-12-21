# Vanguard-07 · Bộ asset mẫu

Mở `vanguard07_starter_kit.blend` bằng Blender 5.3. Mỗi asset có collection và root riêng. Collection `Preview` chứa bố cục, bản sao sàn và ánh sáng dùng để render ảnh mẫu. Trong Unity, mở `Assets/Scenes/Test/Vanguard07AssetKit.unity` để xem các FBX đã import và ghép thử.

![Bộ mẫu Vanguard-07](preview.png)

| Asset | Kích thước và điểm đặt |
| --- | --- |
| `env_wall_panel_01` | Ô vách rộng 4 m, cao 3,2 m. Pivot giữa chân vách. Các vách nối theo X cách nhau 4 m. |
| `env_floor_grate_01` | Ô sàn 4 × 3,2 m. Pivot ở tâm mặt đi. Gờ, thanh grating và khay bên dưới có mesh riêng. |
| `prop_blast_door` | Chung ô lắp 4 × 3,2 m với vách. Pivot giữa ngưỡng cửa. Hai phần cánh, khung và mặt ổ pin có thể chỉnh riêng trong Blender. |
| `prop_energy_core` | Cao khoảng 0,39 m, rộng 0,25 m. Pivot giữa đáy. Cửa trong scene mẫu đặt pin vào vị trí ổ để minh họa hình ảnh. |

## Hướng dựng tiếp

- **Hình khối:** Tấm dập góc vát, gân nổi, vít dễ thấy và ống dẫn lộ thiên. Giữ một vài chi tiết lớn đọc được từ camera đi cảnh trước khi tăng mật độ chi tiết nhỏ.
- **Màu và vật liệu:** Thép xám xanh cho thân tàu, xám sáng hơn cho tấm tháo lắp, hổ phách cho trạng thái máy và xanh ngọc cho lõi có điện. Bộ mẫu dùng material kim loại/độ nhám và emissive, với bảng vật liệu Unity ở `Assets/Materials/Vanguard07Starter/`.
- **Asset thử kế tiếp:** Dựng một module dùng cùng tỉ lệ 4 m và bảng màu, rồi đặt cạnh vách và cửa trong scene thử để so độ lớn, đường nối và khả năng đọc hình. Dùng [pipeline xuất FBX](../../../docs/asset_pipeline.md) để giữ scale và trục.

Bộ mẫu là mốc thống nhất hình khối và màu. Collider, hoạt ảnh cửa và cơ chế pin thuộc bước tích hợp gameplay. Bố cục thử dùng để xem asset trong scene riêng.
