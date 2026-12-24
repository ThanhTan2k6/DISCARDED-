# DISCARDED · Những kẻ bị đào thải

## 01 / Tổng quan và quy trình sản xuất

**Bản chơi 0.1 · Vanguard-07 · Khoang phế thải**

Đối chiếu với [bản thiết kế gốc](https://docs.google.com/document/d/1vWsWxXD490iaQ9hZpghjD7VdCZ34X4hd3x707LqpkuU/edit?tab=t.0). Tài liệu này đặc tả đoạn mở màn, có tiết lộ lời giải.

> Khi mở mắt lần thứ hai, người chơi phải nhìn thấy chính mình nằm bên kia khoang. Thứ họ tưởng là một lần chơi hỏng vừa thay đổi con tàu.

### 1.1. Trải nghiệm cần đạt

Game giải đố đi cảnh một người. Người chơi di chuyển trên một mặt phẳng trong không gian 3D. Cơ thể, thiết bị và những gì còn lại sau một lần thất bại là bằng chứng để suy luận. Mục tiêu đầu tiên là đến trạm cuối khoang và tái tạo một ký ức quỹ đạo. Đoạn này kết thúc khi người chơi có thể bật và tắt hình chiếu.

**Ba quyết định chi phối thiết kế**

1. Mỗi cái chết phải để lại một thay đổi người chơi có thể kiểm chứng. Lần này, người kế tiếp đi qua đúng nơi người trước ngã xuống. Nếu chỉ đổi số hiệu rồi dựng lại căn phòng, cơ chế mất ý nghĩa.
2. Dành khoảng trống cho người chơi quan sát. Khi kén mở, camera lùi ra để lộ mép sàn. Tới máy ép, khung hình mở rộng để giữ cả nguyên nhân lẫn kết quả. Ở trạm cuối, camera nhường chỗ cho hình chiếu. Tránh cắt đen giữa hai thế hệ.
3. Thông tin thuộc về vật thể. Số hiệu được in trên kén, đèn báo gắn vào khóa, lõi phát sáng di chuyển theo người cầm. Không dùng hộp thoại giải thích quy luật. Đọc thử cảnh khi tắt âm để kiểm tra dấu hiệu thị giác.

### 1.2. Nhịp của một lượt chơi

| Vị trí trong khoang | Điều người chơi nhìn thấy | Hành động và phản hồi cần đọc được |
|---|---|---|
| 0–7 m · Thức tỉnh | Bộ đồ sáng trước kén 409, cửa sổ nhìn ra Trái Đất, vạch sơn trên máy phát thấp | Thử di chuyển, nhảy qua máy. Tiếng chân và độ khuỵu gối khi đáp cho biết trọng lượng bộ đồ. |
| 8–14 m · Dấu vết | Một bộ đồ giống hệt mình nằm trước kén thứ hai | Bước qua mốc 10,48 m sẽ chọn kén tại 11,55 m. Đèn trên kén thay đổi trước khi máy ép chiếm khung hình. |
| 15–20 m · Cái giá | Hố nông, đèn báo đỏ, bàn ép phía trên | Vượt ngưỡng kích hoạt. Còi báo, máy ép hạ, chốt đổi màu, sàn nâng theo thân thể. Kén gần nhất sinh ra 410. Trở lại hố để xác nhận 409 vẫn ở đó. |
| 21–30 m · Tự giải | Xe hàng thấp, vách cao, mép sơn vàng | Đẩy xe về phía vách, nhảy lên xe rồi bám gờ. Mặt bên kia có bậc để leo ngược. Có thể kéo xe để sửa vị trí. |
| 31–37 m · Cấp nguồn | Lõi sáng cạnh một bản sao đã chết, ổ cắm và cửa liền kề | Nhận lõi, mang đến ổ cắm, cấp điện. Đèn khóa đổi màu và cửa di chuyển trước khi lối qua có hiệu lực. |
| 38–44 m · Ký ức | Hành lang mở ra khoảng nhìn thứ hai, một trạm chiếu im lìm | Bật trạm. Hình cầu và đường bay xuất hiện theo nhịp. Người chơi tự quyết định thời điểm quay đi hoặc xem lại. |

Lần đầu kích hoạt máy ép là một sự kiện bắt buộc trong bản chơi này. Tất cả thao tác sau đó đều dùng bộ điều khiển thông thường. Mục tiêu thử nghiệm là người mới tự khám phá trong 3–5 phút. Đây là giả thuyết cần đo với người chơi thật. Tuyến tự chạy biết trước lời giải mất khoảng 23 giây mô phỏng, chưa tính thời gian xem hình chiếu.

### 1.3. Quy ước chuyển động và vòng đời

| Thành phần | Giá trị hiện dùng | Lý do và cách kiểm tra |
|---|---|---|
| Tỉ lệ | 1 đơn vị bằng 1 m. Trục X đi dọc khoang, Y thẳng đứng trong trình duyệt | Đo độ cao và vị trí tiếp xúc sau khi xuất GLB. Giữ Z cho chiều sâu khung cảnh. |
| Điều khiển | Đi 3,14 m/s, chạy 4,65 m/s. Gia tốc rơi 14,8 m/s². Vận tốc nhảy 5,98 m/s | Đỉnh nhảy xấp xỉ 1,18 m theo mô phỏng. Vượt được máy 0,62 m và xe 1,037 m. Cần điểm tựa để leo vách 2,36 m từ bên trái. |
| Dung sai | Ghi nhớ phím nhảy 155 ms, cho phép nhảy trễ 106 ms sau mép sàn | Thử nhấn ngay trước lúc chạm đất và ngay sau lúc rời mép. Không cộng dồn hai lần nhảy. |
| Vật lý | Bước cố định 1/120 giây. Hạn chế thời gian bù sau một khung hình chậm | Tần số mô phỏng độc lập với số hình vẽ mỗi giây. Tạm dừng mô phỏng khi ẩn thẻ trình duyệt. |
| Máy ép | Một thân thể 78 kg trên công tắc 70 kg. Chốt khóa sau 0,72 giây. Sàn nâng 0,59 m | Máy ép chỉ chạy một chu kỳ. Thân thể và mặt sàn nhận cùng độ nâng. Bản này xử lý riêng công tắc một thân thể. |
| Sinh lại | Kén cấp 410 sau khoảng 1,68 giây. Dự trữ giảm từ 3 xuống 2 | Mất quyền điều khiển 409 ngay khi va chạm. 410 nhận bộ điều khiển mới. Cơ cấu máy và thân thể cũ vẫn ở nguyên trạng thái. |
| Thân thể cũ | 14 điểm mô phỏng có ràng buộc khoảng cách. Dừng tính sau khoảng 2,64 giây tuổi vật thể | Dùng cùng bộ xương cho hoạt họa và tư thế ngã. Vùng đỡ đơn giản giúp nhân vật đi qua ổn định. Cần thay bộ đếm tuổi bằng đo thời gian nằm yên khi thử nhiều thân thể. |
| Lõi pin | Một lõi đi qua ba trạng thái, nằm trên sàn → đang mang → đã cắm | Không được nhân đôi lõi khi bấm liên tiếp. Cửa chỉ cho đi qua khi đã mở ít nhất 79% hành trình. |

### 1.4. Sản xuất hình ảnh và âm thanh

| Bộ phận | Tệp và trách nhiệm |
|---|---|
| Mô-đun riêng | `Vanguard-07.blend` chứa sàn, khung sườn, máy ép và xe. `tools/foundry.py` tạo bộ mô-đun và xuất `assets/foundry.glb`. Cảnh chơi được lắp trong `src/vanguard.js`. |
| Nhân vật | `assets/clone.glb` và `src/rig.js`. Lấy pha bước chân từ quãng đường, chỉnh khớp khi nhảy, đáp, kéo xe và bám gờ. Chuyển cùng nhân vật sang mô phỏng lúc ngã. |
| Thiết bị | Các tệp GLB cho kén, hai bộ vách, máy phát, cửa, lõi và màn hình. Giữ điểm đặt vật thể nhất quán giữa hình ảnh và vùng tương tác. |
| Bề mặt và hậu cảnh | Kim loại sơn, gỉ và lưới thép có bản đồ màu, pháp tuyến và độ nhám. `src/orbit.js` dựng Trái Đất, tầng mây và quỹ đạo. Nguồn và giấy phép từng tài sản nằm trong `CREDITS.txt`. |
| Ánh sáng và camera | `src/main.js`, `src/lens.js` và `src/vanguard.js`. Nền xanh lạnh tách khỏi màu báo động. Bóng tiếp xúc neo nhân vật xuống sàn. Dùng sương theo chiều sâu và quầng sáng có kiểm soát. |
| Âm thanh | `src/sound.js` tổng hợp tiếng thân tàu, hơi kén, bước chân, cảnh báo, va chạm, xung quét và hợp âm ký ức. Âm thanh bắt đầu sau tương tác đầu tiên. Định hướng stereo theo vị trí trên màn hình. |

**Quy trình thay một mô-đun.** Sao lưu tệp Blender trước khi sửa. Giữ tên gốc và điểm đặt ở mặt chịu lực. Xuất GLB theo quy ước Y hướng lên, kiểm tra kích thước thực, rồi chạy lại hai tuyến đi và về. So sánh một ảnh đứng yên, một lần tiếp đất và một lần máy ép hạ ở cùng góc máy. Cập nhật nguồn và quyền sử dụng khi thay tài sản. Chạy lại `foundry.py` sẽ tạo mới bộ mô-đun và ghi đè tệp Blender cùng GLB tương ứng.

### 1.5. Kiểm thử và điều kiện nâng cấp

- **Đã kiểm tra bằng mã.** Đi từ kén đến trạm, quay lại điểm đầu, kéo xe, nhảy sau khi vướng chướng ngại, khóa cửa khi thiếu pin, quét rồi hồi, sinh lại đúng một lần. Bài thử bổ sung chạy 160 lượt × 12.500 bước với chuỗi phím có thể tái lập, kiểm tra giới hạn vị trí và số thân thể phát sinh. Bài thử này không phát hiện được mọi lỗi xuyên hình.
- **Kiểm tra bằng mắt.** Khi sàn nâng, nhìn rõ bộ đồ 409 nằm trên sàn. Ở lần qua thứ hai, máy ép giữ nguyên trạng thái mở. So sánh kích thước nhân vật với kén và xe. Thử xoay hướng khi cầm pin, quan sát khe cửa và xem hình chiếu đủ một vòng.
- **Trước khi chốt chất lượng.** Cho 5 người chưa biết lời giải chơi từ đầu. Ghi thời gian và vị trí họ dừng quá 20 giây. Mục tiêu là ít nhất 4 người đến được trạm không cần gợi ý và nói được vì sao máy ép đã khóa. Nếu họ bỏ qua thân thể cũ, chỉnh thời gian giữ khung hình và ánh sáng trên sàn trước khi thêm chỉ dẫn.
- **Hiệu năng cần đo.** Mục tiêu trên máy đích ở 1080p là 60 hình/giây, 95% khung hình dưới 20 ms trong ba lượt liên tiếp. Ghi riêng lần tải đầu và lúc bật hình chiếu. Trình dựng đã giới hạn số điểm ảnh, điều chỉnh độ phân giải, dùng chung hình học và cập nhật bóng theo nhịp. Chưa có kết quả đo xác nhận mục tiêu này.
- **Ngoài phạm vi bản 0.1.** Chưa có mô phỏng chồng nhiều thân thể, âm thanh không gian đầy đủ, lưu tiến độ qua lần tải trang, radar thiên thể, đồ thị manh mối, du hành, hai địa điểm tiếp theo và các kết thúc. Mục 02 sẽ đặc tả thứ tự hé lộ cốt truyện và những bằng chứng cần xuất hiện ở mỗi nơi.

### 1.6. Chạy và bàn giao

Mở `build/DISCARDED.html` trong trình duyệt có WebGL. Tệp đã nhúng các tài sản cần thiết. Với gói mã nguồn, dùng Node.js 20 trở lên và chạy trong thư mục chứa `package.json`.

```sh
npm install
npm test
npm run build
npm start
```

Truy cập [Vanguard-07](http://127.0.0.1:57409/) khi máy chủ đang chạy. Nếu cổng này đang được sử dụng bởi bản xem trước, có thể mở trực tiếp tệp HTML vừa tạo.

| Thao tác | Phím |
|---|---|
| Đi, chạy | A / D hoặc ← / →, giữ Shift để chạy |
| Nhảy, leo | Space, W hoặc ↑. Giữ hướng về phía gờ để trèo, nhấn hướng ngược để thả tay khi đang bám. |
| Di chuyển xe | Đi vào xe để đẩy. Giữ E và đi lùi để kéo. |
| Dùng thiết bị | Nhấn E cạnh lõi, ổ cắm hoặc trạm. Nhấn Q để phát xung quét gần. |
| Xem tuyến mẫu | V chạy lại từ đầu. Nhấn V lần nữa hoặc dùng phím di chuyển để tiếp quản. |
| Điều khiển phiên | P hoặc Esc tạm dừng, R chơi lại, M bật/tắt tiếng, F toàn màn hình nếu trình duyệt cho phép. |
