# Lát cắt đầu tiên — 3–5 phút

**Đích bàn giao** là một bản chơi được từ buồng ấp đến terminal trên Vanguard-07, với một tuyến chơi, một buồng hồi sinh và một lần hy sinh bắt buộc. Mục tiêu thời lượng tính theo lượt chơi đầu chưa biết lời giải.

**Góc nhìn và mặt bằng hiện hành:** Góc nhìn thứ nhất, đi tự do trong các khoang 3D. Từ khoang hồi sinh có hai lối vào khu máy dập. Qua bẫy, người chơi có thể vòng hai bên bàn bảo trì để khám phá, sau đó rẽ ngang qua cửa cách ly vào phòng quan sát. Khoang và vật thể được bố trí theo tầm mắt người chơi. Mô tả camera 2.5D trong GDD là ghi chép của hướng cũ.

## Cốt truyện của đoạn mở đầu

Clone #409 tỉnh dậy trong khoang hồi sinh của Vanguard-07. Tiếng máy chạy và cửa cách ly mất điện cho thấy con tàu vẫn còn hoạt động từng phần. Dọc đường có một người mặc cùng bộ đồ, và cái chết ở máy dập xác nhận rằng buồng ấp có thể tạo ra một clone mới trong khi thi thể trước vẫn còn đó. Mục tiêu trước mắt là cấp điện cho cửa phòng quan sát để tìm hiểu tình trạng của tàu.

Phiếu bảo trì minh họa lõi pin ngực và ổ nguồn bằng cùng một hình. Tại phòng quan sát, bản ghi phóng kén hiện trên terminal cho người chơi đối chiếu với các kén đang trôi bên ngoài. Đây là manh mối đầu tiên rằng các clone đã bị đưa ra khỏi tàu. Lý do vì sao và cú twist toàn game vẫn thuộc bản nháp cốt truyện.

## Tuyến chơi

| Nhịp | Hành động và phản hồi |
| --- | --- |
| Buồng ấp và hành lang | Clone tỉnh dậy, học di chuyển qua một chướng ngại thấp, rồi thấy một xác mặc cùng bộ đồ. |
| Máy dập | Máy dập giết clone đầu. Xác nằm ở vị trí chèn máy. Buồng ấp sinh clone mới trong cùng scene. Tay dập dừng, đèn đổi màu và khe mở báo đường đã thông. |
| Cửa mất điện | Phiếu bảo trì minh họa pin ở ngực clone và ổ nguồn cửa. Người chơi rút pin từ xác tiền nhiệm đặt cạnh bảng điện, rồi lắp vào ổ để mở cửa. |
| Phòng quan sát | Cửa kính cho thấy các kén trôi trong quỹ đạo. Terminal phát hologram gợi ý chúng đã bị thải bỏ. Đây là điểm kết thúc slice. |

## Luật triển khai

- Điều khiển góc nhìn thứ nhất bằng WASD và chuột, có nhảy. Người chơi nhìn vào vật trong tầm với để tương tác. Vách và cửa chặn cả đường đi lẫn tương tác xuyên phòng.
- Máy dập ghi nhận cái chết đúng một lần và sinh đúng một clone mới. Bản prototype dùng tư thế xác và collider cố định để thử độ rõ của câu đố. Ragdoll được tích hợp sau khi thông số bẫy và rig nhân vật ổn định. Đi hay nhảy vào bẫy đều mở cùng một lối. Xác và trạng thái bẫy được giữ xuyên qua hồi sinh.
- Pin đi theo một chiều `trên xác → người chơi mang → ổ nguồn`. Tương tác lại không nhân đôi pin hoặc chạy lại hoạt ảnh cửa. Tài liệu, xác và ổ nguồn đều tiếp cận được khi người chơi quay lại.
- Buồng ấp có lượt hồi sinh lặp lại trong slice. Thao tác chơi lại đưa cả scene về trạng thái ban đầu. Chốt collider, logic hồi sinh và camera trước khi hoàn thiện art.
- Asset cần cho slice gồm clone dùng chung rig, buồng ấp, sàn/vách công nghiệp, máy dập, xác nền, pin, cửa, phiếu bảo trì, cửa kính/cụm kén và terminal. Dùng lại module giữa các khoang.

## Phạm vi về sau

Radar, du hành, sửa tàu nhiều module, Kepler-B, Archive, hai ending, nhiều buồng ấp, sinh khối hữu hạn, leo xác tự do, điều tra phân nhánh và bảng Clue Graph nằm trong lộ trình sau slice. Bảng câu đố sửa tàu trong baseline thuộc Chương 1 mở rộng.

Xem [thiết kế Vanguard-07 và khám phá các điểm đến](space-exploration.md) cho vòng lặp sau lát cắt.

## Nghiệm thu

- Đi hết tuyến từ scene sạch, thấy xác tiền nhiệm, chết ở máy dập, hồi sinh, vượt bẫy, lắp pin và kích hoạt terminal.
- Thử cả lối chính và lối kỹ thuật vào máy dập, đi vòng bàn bảo trì, sau đó kiểm tra góc nhìn khi rẽ vào phòng quan sát. Mỗi khoang cần đọc được ở tầm mắt bằng hình khối, ánh sáng và biển trên tàu.
- Thử đi, chạy và nhảy vào máy dập. Mỗi lần thử từ scene sạch chỉ sinh một clone và để lại một lối qua được.
- Đọc phiếu nhiều lần, thử mở cửa trước khi có pin và tương tác lại sau khi cửa mở. Xác nhận pin và cửa luôn có trạng thái nhất quán.
- Chơi lại từ đầu và xác nhận bẫy, xác, pin, cửa và terminal trở về trạng thái mặc định.
- Cho ít nhất hai người lần đầu tự chơi. Ghi thời gian, vị trí mắc và cách họ hiểu xác clone cũng như chuỗi phiếu → pin → cửa. Điều chỉnh tín hiệu trong scene trước khi thêm hướng dẫn.
