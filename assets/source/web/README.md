# Nguồn đồ họa của DISCARDED Web v0.3

[Chạy bản web](../../../web/README.md) dùng trực tiếp các tệp trong [web/assets](../../../web/assets). Thư mục này lưu nguồn để chỉnh sửa hoặc xuất lại. Chỉ các tệp của bản Three.js được xử lý bởi các công cụ dưới đây. Các scene, prefab và GUID trong Unity được quản lý riêng.

## Mô hình

Đường dẫn nguồn tính từ thư mục này. Cột đầu ra tính từ `web/assets/`. Xem [tác giả, liên kết gốc và giấy phép](../../../web/CREDITS.txt) cho từng mô hình, gồm tám mẫu qua Objaverse theo CC BY 4.0 và dữ liệu Poly Haven theo CC0.

| Nguồn | Đầu ra | Cách đặt trong cảnh web |
| --- | --- | --- |
| `Vanguard-07.blend` | `foundry.glb` | Các module sàn, sườn, xe đẩy và máy dập giữ gốc lắp ráp của từng mesh. |
| `models/chr_clone_worker.glb` | `clone.glb` ở thư mục nguồn rồi `suit.glb` | Giữ skin và animation. Rig bám xương Center, chân căn theo sàn. |
| `models/env_cryopod.glb` | `pod.glb` | Kén cao 3,57 m tại phòng mở đầu. |
| `models/env_wall.glb` và `models/env_panels.glb` | `wall.glb` và `panels.glb` | Vách cao 2,8 m và tấm kỹ thuật cao 3,9 m ở hành lang. |
| `models/prop_blast_door.glb` | `door.glb` | Cửa đầu cao 4,12 m, di chuyển theo trạng thái nguồn. |
| `models/item_power_cell.glb` | `cell.glb` | Pin cao 0,47 m. Vị trí đi từ xác ở 32 m qua tay clone tới ổ nguồn ở 35,36 m. |
| `models/prop_generator.glb` | `gen.glb` | Máy phát trong hành lang và tại các trạm, tỷ lệ theo từng vị trí. |
| `models/prop_hologram_terminal.glb` | `monitor.glb` | Màn hình cao 1,2 m tại terminal 44 m. |
| `terrain/moon_rock_01.gltf`, `terrain/coastal_cliff_02.gltf` | `k_rock.glb`, `k_cliff.glb` | Đặt tâm ở giữa hộp bao, chuẩn hóa kích thước rồi nhân tỷ lệ từng cụm đá. Giữ các tệp BIN và đường dẫn texture cạnh glTF. |
| `terrain/textures/snow_04_*`, `terrain/textures/mud_cracked_dry_03_*` | `k_salt*.jpg`, `k_cracks*.jpg` | Trộn màu sRGB và pháp tuyến tuyến tính theo UV địa hình. |

Đơn vị dựng màn là mét, trục +Y hướng lên, nhân vật di chuyển trên mặt phẳng X–Y. Đạo cụ GLB rời được căn giữa đáy hộp bao. [Rig](../../../web/src/rig.js) điều khiển khớp và kính mũ. [Vanguard](../../../web/src/vanguard.js) đặt pin theo trạng thái mang hoặc lắp, dùng điểm gắn tương đối với clone. [Vật lý](../../../web/src/physics.mjs) xử lý va chạm, xác chèn máy dập và cửa. [Kepler-B](../../../web/src/salt.mjs) định nghĩa các bệ, trạm và vùng nguy hiểm.

Các ảnh chân trời tạo cho game, ảnh Trái Đất và mây của NASA cùng vật liệu kim loại Poly Haven được giữ trực tiếp ở `web/assets/`. Giữ nguyên tên và chữ hoa của các kênh vật liệu do trình nạp dùng chính các tên này. Âm thanh của bản web nằm trong `web/src/sound.js`.

## Xuất lại khi cần

Sau `git lfs pull` và `npm ci`, chạy `npm run assets` từ `web/` khi cần tái tạo mô hình và vật liệu. Lệnh này ghi lại các GLB đã xử lý, `clone.glb` và bốn texture địa hình. Các file đầu vào đã có trong Git LFS. Kiểm tra thay đổi bằng `git diff --stat`, `git lfs status` và `npm test` trước khi commit.

Khi cần dựng lại bộ module từ mã, chạy `blender --background --factory-startup --python tools/foundry.py` từ `web/`. Script ghi đè cả tệp Blender và `foundry.glb`. Giữ lại các chỉnh sửa thủ công trước khi chạy.
