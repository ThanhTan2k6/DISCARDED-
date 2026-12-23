# Vanguard-07 và khám phá các điểm đến

**Trạng thái:** Thiết kế nháp cho phần sau lát cắt mở đầu. Tuyến truyện toàn game, chi tiết chuyến bay và các lời giải bên dưới còn có thể thay đổi. Xem [GDD](baseline.md) và [spec lát cắt đầu](vertical-slice.md).

## Vanguard-07

Vanguard-07 là tàu Clone #409 tỉnh dậy và quay về giữa các chuyến thám hiểm. Ban đầu, người chơi khám phá phần tàu hư hỏng tại trạm phế thải quỹ đạo. Sau phần mở đầu, sửa các hệ thống trên tàu sẽ biến nó thành nơi chọn điểm đến, nâng cấp thiết bị và đối chiếu những gì đã tìm thấy.

| Vị trí trên tàu | Việc người chơi làm |
| --- | --- |
| Bàn radar | Bắt tín hiệu lạ, kiểm tra hướng và phân biệt điểm đến đã phát hiện với tín hiệu còn yếu. |
| Bản đồ sao và buồng lái | Chọn một tín hiệu đã định vị, xem tàu tiếp cận điểm đến và chuẩn bị hạ cánh. |
| Khoang kỹ thuật | Gắn lõi nguồn, chip radar hoặc linh kiện bước nhảy. Hệ thống hoạt động trở lại có thể mở đường tới địa điểm xa hơn. |
| Terminal và nhật ký tàu | Xem lại báo cáo, ghi âm và hologram. Đối chiếu chúng với các dấu vết ngoài thực địa để theo dõi câu chuyện. |

## Một chuyến khám phá

1. **Dò tín hiệu trên tàu.** Người chơi tìm một tín hiệu đủ rõ trên radar rồi mở vị trí tương ứng trên bản đồ sao.
2. **Bay và hạ cánh.** Sau khi chọn điểm đến, phát video visual nhìn qua kính buồng lái. Cảnh tiếp theo đưa người chơi tới bãi đáp để rời tàu và đi bộ khám phá. Chi tiết cắt cảnh và thời điểm nạp màn vẫn cần chốt.
3. **Rời tàu và đi bộ khám phá.** Mỗi điểm đến có bãi đáp, tuyến dẫn vào khu vực chính và những nhánh nhỏ để lần dấu hoặc tìm thêm manh mối. Radar cầm tay cho hướng hoặc phản hồi khi đến gần. Địa hình, kiến trúc và âm thanh giúp người chơi chọn đường tiếp.
4. **Điều tra một bí ẩn tại chỗ.** Đối chiếu báo cáo, phiếu bảo trì, bản ghi, ký hiệu hoặc di tích với máy móc và hiện trường. Đưa thông tin vào vật thể trong cảnh theo [spec manh mối](clues.md). Khi hợp với câu đố, dùng lại cơ chế clone và vật lý đã học trên tàu.
5. **Mang kết quả về Vanguard-07.** Mỗi điểm đến chính dự kiến cho một linh kiện hoặc quyền truy cập mở đường đi tiếp, cùng một manh mối làm thay đổi cách người chơi hiểu câu chuyện. Quay lại tàu để gắn linh kiện, xem lại chứng cứ và tìm điểm đến tiếp theo.

## Các điểm đến dự kiến

| Địa điểm | Khám phá và giải đố | Thứ mang về hoặc phát hiện |
| --- | --- | --- |
| **The Orbital Dump · Trạm phế thải quỹ đạo** | Tỉnh dậy trên Vanguard-07, tìm hiểu lệnh phóng kén và dùng pin từ xác #409 để mở cửa. Ở phần Chương 1 mở rộng, tiếp tục điều tra khoang hỏng và khôi phục radar. | Cụm kén ngoài cửa kính và hologram hé lộ chuyện thải bỏ. Radar về sau bắt được tín hiệu từ Kepler-B và Mặt Trăng Băng. |
| **Kepler-B · Hành tinh muối** | Rời bãi đáp giữa bão muối, dùng radar cầm tay lần theo các trụ cộng hưởng đến xác tàu bị vùi. Đối chiếu sơ đồ, thiết bị và bản ghi để mở khoang động lực. | Đề xuất thu hồi **Warp Coil** và tìm nhật ký điều hướng cho thấy đoàn tàu di cư từng nhận lệnh quay đầu. |
| **The Archive · Mặt Trăng Băng** | Từ bãi đáp trên băng, tìm đường vào kho lưu trữ. Đối chiếu ký hiệu, tần số và dữ liệu từ kén ấp để tiếp cận khu máy chủ. | Hồ sơ và hologram hé lộ thêm về dự án clone. Nội dung tiết lộ cụ thể và liên hệ với kết thúc vẫn đang viết. |

### Ví dụ lượt chơi ở Kepler-B

Từ bãi đáp, radar bắt một tín hiệu yếu xuyên bão muối. Người chơi lần tới một trụ cộng hưởng để xác định hướng tiếp, rồi phát hiện xác tàu dưới lớp muối. Trong khoang tàu, họ dùng sơ đồ và bản ghi để hiểu cách cấp quyền vào buồng động lực. Khi quay về Vanguard-07, họ có linh kiện để lắp vào tàu và một câu hỏi mới: vì sao đoàn tàu từng được lệnh quay đầu?

## Phạm vi và điểm cần chốt

- **Chương mở đầu hiện tại** kết thúc ở phòng quan sát trên Vanguard-07 sau câu đố pin. Radar và bay thử hiện có ở Jovian Sim. Bay trong truyện và hạ cánh thuộc các mốc sau.
- **Quy mô khám phá dự kiến** là từng khu đặt chân được, có các nhánh để dò tìm và một bí ẩn chính, với góc nhìn thứ nhất. Phạm vi mỗi khu sẽ chốt sau khi thử tuyến đầu.
- **Tuyến sau MVP dự kiến.** Tìm nguồn lệnh phóng ở buồng lái, phục hồi radar và động cơ thường để tới Kepler-B. Nhật ký quay đầu dẫn tới Archive. Mang Warp Coil về lắp trên tàu để tới Mặt Trăng Băng. Tại Archive, truy nguồn lệnh và chọn khởi động lại chu kỳ hoặc đưa ký ức rời hệ thống.

## Jovian Sim · bản thử độc lập trên Vanguard-07

N mở mô phỏng ngay khi điều khiển được nhân vật. Ở buồng lái có thể bấm E tại màn hình phải. Thời gian của câu chuyện tạm dừng. Khi đóng mô phỏng, hình ngoài cửa kính theo quỹ đạo vừa đến. Hàng thu được chỉ thuộc mô phỏng. Chưa có hạ cánh hoặc trao đổi với khoang trồng trọt.

Mục tiêu là thu ba kho và về Callisto. A/D chọn đích. E quét sâu tốn 6 kWh để mở tuyến và đọc phổ. E lần hai tốn 9 kWh để gửi đầu dò. Thu hàng một lần khi đã có kết quả đầu dò và tàu đã ở quỹ đạo tương ứng. Tab đổi giữa Direct (4 kWh, 6 giây) và Coast (18 kWh, 8,7 giây, dùng 68% delta-v). Enter bay. Esc hoặc N đóng sau khi tác vụ kết thúc. R trong mô phỏng đặt lại riêng chuyến đi. R ngoài mô phỏng đặt lại toàn bộ.

| Điểm đến | Tác dụng trong game |
|---|---|
| Callisto | Bến xuất phát, tiếp đầy 820 kg nhiên liệu và 80 kWh |
| Europa | 90 L nước, chưa đủ bằng chứng kết luận có sự sống |
| Ganymede | Trạm tiếp tế 360 kg nhiên liệu và 24 kWh |
| Io | 48 kg hợp kim và 36 kWh |

Dữ liệu tĩnh của [NASA/JPL Horizons](https://ssd.jpl.nasa.gov/horizons/) lưu ở assets/source/Jovian. Dùng dòng đầu sau $$SOE trong 501–504.txt, hệ tâm Sao Mộc 500@599, hoàng đạo J2000, 01/01/2025 00:00 TDB. Khoảng cách là độ dài hiệu hai vector vị trí. Bản đồ chiếu trên mặt phẳng XY. Ảnh và tác giả trong game/Assets/StreamingAssets/Jovian.txt. Shader dựng đĩa thiên thể từ ảnh, mô phỏng ánh sáng, nền sao và chuyển động. Kích thước hiển thị được phóng đại.

Quy ước trò chơi cho delta-v trực tiếp là khoảng cách km / 650000 cộng 0,14 lần độ lớn vận tốc tương đối km/s. Chi phí làm tròn lên từ khối lượng hiện tại nhân (1 − exp(−delta-v / 21)). Khối lượng khô 1400 kg, cộng nhiên liệu, hợp kim và nước quy đổi 1 kg/L. Đây là cơ chế cân bằng với điểm đến cố định. Chuyến bay không giải bài toán quỹ đạo. Kho hàng, năng lượng thu được và tín hiệu sinh học là hư cấu.
