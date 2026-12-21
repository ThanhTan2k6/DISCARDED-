# Pipeline asset 3D

[Bộ asset mẫu Vanguard-07](../assets/source/vanguard07/README.md) có file Blender, ảnh render và thông số lắp module để đối chiếu khi dựng asset mới.

## Nguồn, đơn vị và trục

- Giữ file chỉnh sửa từ Blender/Astra 6.3 trong `assets/source/`. Đưa kết quả xuất vào đúng nhóm trong `game/Assets/Models/`. Đặt texture dùng chung trong `game/Assets/Textures/` và material Unity trong `game/Assets/Materials/`.
- Giữ phần mở rộng lowercase. Git LFS quản lý `.glb`, `.fbx`, `.blend`, `.png`, `.tga`, `.exr`, `.hdr`, `.psd`, `.wav`, `.ogg`, `.mp3` và `.mp4`. Chạy `git lfs ls-files` sau khi stage lô asset để xác nhận các file đã qua LFS.
- Blender dùng Metric, Unit Scale **1.0**, **1 unit = 1 m**. Unity dùng **1 unit = 1 m** cho mục đích dựng màn. Kiểm tra bằng khối 1 m sau khi import. Đặt pivot theo vị trí lắp ráp. Với mesh tĩnh, apply rotation/scale trước khi xuất. Với asset đã rig, kiểm tra skin và animation sau mọi thay đổi transform.
- Quy ước trong Unity là **+Y lên**, **+Z hướng trước của model**, mặt phẳng gameplay là **X–Y**. Thay đổi lane theo Z chỉ tại điểm chuyển chiều sâu được thiết kế sẵn. Kiểm tra một mẫu có dấu hướng trước khi xuất hàng loạt.

| Định dạng | Thiết lập xuất | Kiểm tra trong Unity |
| --- | --- | --- |
| FBX | Scale 1.0, Forward **-Z**, Up **Y**, Selected Objects. Tắt Add Leaf Bones cho rig. | Dùng Model Importer có sẵn. Kiểm tra chuyển đổi đơn vị, chiều cao và forward của prefab. Chỉ chỉnh trục xuất/import tại một nơi. |
| GLB | glTF 2.0 binary, **+Y Up**. Dùng quy ước forward của glTF; Blender thực hiện chuyển trục khi xuất. Xuất mesh, rig, animation và texture cần thiết. | Unity cần package import glTF như glTFast. Khi dùng file GLB đầu tiên, chốt và commit phiên bản importer cùng manifest và lockfile. Kiểm tra trục và mặt trước bằng mẫu chuẩn. |

Kiểm tra PBR với Base Color ở sRGB, Normal dạng normal map, Metallic/Roughness/AO dạng dữ liệu tuyến tính. Với shader dùng Smoothness, chuyển Roughness theo quy ước shader. Kiểm tra vật liệu, pivot, collider proxy, rig và socket trong prefab test trước khi merge. Với clone, kiểm tra thêm socket pin ở ngực và tư thế rig.

## Tên asset

Dùng snake_case, viết thường, không dấu. Tiền tố `chr_` cho nhân vật, `env_` cho module môi trường, `prop_` cho đạo cụ, `tool_` cho công cụ, `item_` cho linh kiện. Giữ tên `ship_cockpit_hub` theo GDD. Dùng hai chữ số cho biến thể, ví dụ `env_wall_panel_01`.

| Thư mục dưới `game/Assets/Models/` | Danh sách |
| --- | --- |
| `Characters/` | `chr_clone_worker` |
| `Environment/` | `env_wall_panel_01`, `env_floor_grate_01`, `env_pipe_system_lg`, `env_pod_dispenser`, `env_resonance_pillar` |
| `ShipHub/` | `ship_cockpit_hub` |
| `Props/` | `prop_pressure_pad`, `prop_blast_door`, `prop_energy_core`, `prop_hologram_terminal`, `prop_radar_console`, `prop_star_map_holo`, `tool_hand_scanner` |
| `Items/` | `item_warp_coil`, `item_radar_chip`, `item_freq_module` |

Tham khảo [Blender FBX](https://docs.blender.org/manual/en/latest/addons/import_export/scene_fbx.html), [Blender glTF](https://docs.blender.org/manual/en/latest/addons/import_export/scene_gltf2.html) và [Unity glTFast](https://docs.unity3d.com/Packages/com.unity.cloud.gltfast@6.0/manual/index.html).
