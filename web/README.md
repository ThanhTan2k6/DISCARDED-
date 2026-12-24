# DISCARDED · 0.3 Kepler-B

Trò chơi 3D góc nhìn ngang cho trình duyệt có WebGL. Chơi trên màn hình ngang với bàn phím và tai nghe. Chọn chương ở màn hình đầu hoặc nhấn 1 để vào Vanguard-07 và 2 để tới Kepler-B. Mỗi chương có mốc lưu riêng trên trình duyệt hiện tại.

## Biển muối

Tuyến Kepler-B dài 234 m, xuyên qua bờ muối, khe nứt, mắt bão, xác tàu Atlas và lõi động cơ. 24 mốc phục hồi ghi nhớ trụ đã quét, dữ liệu, các khóa đã giải và cuộn cảm. Các thao tác trong câu đố chưa hoàn thành chỉ được giữ trong lượt hiện tại.

- Dùng Q gần ba trụ để ghi tần số. Năm máy ghi màu hổ phách chứa nhật ký phụ.
- E mở trạm. Chọn bằng chuột hoặc các phím mũi tên, nhấn E để xác nhận. H hiện gợi ý và U hoàn tác trong bốn câu đầu. Esc đóng bảng.
- Chạy lấy đà bằng Shift trước khi nhảy bằng Space. Giữa bão muối, tìm mái trú có dải sáng xanh. Đợi thanh gió hạ rồi chạy sang mái tiếp theo. Đèn xanh bên vòi báo khoảng an toàn, đèn hổ phách báo sắp phun.
- Z chuyển góc gần hoặc xa, G thay chất lượng hình ảnh, B hiển thị FPS và độ phân giải dựng hình. Tab mở bản đồ và tạm dừng. Nhấn J để xem nhật ký.
- Dùng E để thu cuộn cảm ở 221 m, rồi tới cột truyền ở 234 m. Mở lại nhật ký hoa tiêu ở trạm này bằng E.
- Hai chế độ Tự động và Chi tiết cao dùng hiệu ứng hậu kỳ khi có WebGL2 và bộ đệm dấu phẩy động. Ưu tiên mượt giảm độ phân giải và giảm số mẫu ánh sáng hậu kỳ từ 7 xuống 2. Bầu trời và đường chân trời sử dụng ảnh dựng sẵn. Ánh phản chiếu trên kính mũ được mô phỏng từ ảnh theo khu vực. Vật thể ở tiền cảnh và nhân vật dùng mô hình 3D thời gian thực.

## Điều khiển

- Dùng A / D hoặc hai phím mũi tên để đi, giữ Shift để chạy và nhấn Space để nhảy. Tiếp tục giữ hướng vào gờ để leo.
- Nhấn E để tương tác với thiết bị. Đi sát xe để đẩy. Giữ E khi đi để kéo xe hoặc di chuyển bộ đồ ở nhà kính.
- Nhấn Q để quét. Máy ghi có vòng vàng chuyển xanh khi đã thu hồi dữ liệu. Đọc bằng J. Các bản ghi là tùy chọn.
- Tab mở bản đồ, gợi ý theo tình huống và các thao tác với lượt chơi. Phím H cũng mở bản đồ. M tắt tiếng, F toàn màn hình, P tạm dừng. Dùng Esc để rời bảng điều khiển.
- Nhấn C để tiếp tục từ mốc đã lưu trong trình duyệt này, R để bắt đầu lại. Bản mới sẽ thay mốc cũ khi tới lần lưu tiếp theo.
- Nhấn V để chạy mẫu từ đầu. Nhấn V lần nữa để tự điều khiển. Khi tự chạy, trò chơi không ghi đè mốc của bạn.

## Hành trình trên Vanguard-07

Khoang phế thải dẫn đến trạm ký ức ở 44 m. Từ đó, tới thang ở 61 m để đi tầng trên hoặc tiếp tục đi bộ trên tầng dưới. Hai tầng dùng chung các mốc chiều dài. Có thể giải bất cứ tầng nào trước. Tầng trên có hồ quang điện, van xả luân phiên và mạng ống làm mát. Tầng dưới có khóa trọng lượng và chuỗi xung âm thanh. Hai nhánh gặp nhau ở cửa khoang hở.

Khi nhảy ngoài thân tàu, hãy quan sát đèn đánh dấu mép sàn và lấy đà. Nếu bỏ quên chip, bạn có thể quay lại nhặt. Khi khôi phục liên lạc, nhấn E để tới Kepler-B hoặc Esc để quay lại tìm bản ghi còn thiếu. Hình ảnh đường chân trời sử dụng bốn hậu cảnh dựng sẵn. Các sàn, máy, nhân vật, ánh sáng và vật thể tương tác được dựng trong không gian 3D.

## Chạy từ mã nguồn

Dùng Git LFS và Node.js từ 20.9.0. Bản web dùng Three.js 0.160.0 và esbuild 0.28.2. Chạy các lệnh sau từ thư mục gốc của nhánh có thư mục `web/`.

```powershell
git lfs install
git lfs pull --include="web/assets/**,assets/source/web/**"
Set-Location web
npm ci
npm test
npm run build
npm start
```

Mở [bản chạy cục bộ](http://127.0.0.1:57409/) hoặc mở trực tiếp `web/build/DISCARDED.html`. Để tạo bản có tệp rời cho máy chủ HTTP, chạy `npm run web` trong thư mục `web/`. Đưa toàn bộ nội dung `web/build/web/` lên cùng một đường dẫn. Cả hai bản build đều chứa thông tin tác giả và giấy phép. Git bỏ qua thư mục build.

Chạy `npm test` để kiểm tra 32 tài nguyên, các trạng thái của clone, tuyến mở cửa bằng pin, hành trình Vanguard-07 và năm câu đố trên Kepler-B. Hãy thử thêm góc nhìn gần bằng Z và kiểm tra chuyển động trên trình duyệt khi thay mô hình.

Việc lắp ráp bản đồ nằm ở `src/vanguard.js` và `src/extension.js`. Kepler-B dùng `src/saltworld.js`, `src/salt.mjs` và `src/kpad.js`. Các mô hình đã được đóng gói sẵn. Xem [tệp Blender và cách nhập lại asset](../assets/source/web/README.md) cùng [nguồn và giấy phép](CREDITS.txt) trước khi phân phối. [Tài liệu sản xuất 0.1](01-San-xuat.md) được giữ để đối chiếu.
