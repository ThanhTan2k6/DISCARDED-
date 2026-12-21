# Lát cắt đầu tiên — 3–5 phút

**Đích bàn giao** là một bản chơi được từ buồng ấp đến terminal trên Vanguard-07, với một tuyến chơi, một buồng hồi sinh và một lần hy sinh bắt buộc. Mục tiêu thời lượng tính theo lượt chơi đầu chưa biết lời giải.

## Tuyến chơi

| Nhịp | Hành động và phản hồi |
| --- | --- |
| Buồng ấp và hành lang | Clone tỉnh dậy, học di chuyển qua một chướng ngại thấp, rồi thấy một xác mặc cùng bộ đồ. |
| Máy dập | Máy dập giết clone đầu. Xác chuyển sang ragdoll rồi giữ máy ở trạng thái an toàn. Buồng ấp sinh clone mới trong cùng scene. Tiếng máy khựng và khe mở cho thấy đường đã thông. |
| Cửa mất điện | Phiếu bảo trì minh họa pin ở ngực clone và ổ nguồn cửa. Người chơi rút pin từ xác tiền nhiệm đặt cạnh bảng điện, rồi lắp vào ổ để mở cửa. |
| Phòng quan sát | Cửa kính cho thấy các kén trôi trong quỹ đạo. Terminal phát hologram gợi ý chúng đã bị thải bỏ. Đây là điểm kết thúc slice. |

## Cốt truyện mở đầu

GDD là bản nháp cho tuyến truyện toàn game. Trong lát cắt này, đề cương cần xác định vì sao #409 đi tiếp từ buồng ấp, người chơi hiểu gì khi thấy clone tiền nhiệm, và cụm kén cùng hologram hé lộ điều gì. Chốt các chi tiết này trước khi hoàn thiện nội dung đạo cụ và terminal. Các bí mật lớn, diễn biến những chương sau và kết thúc được phát triển riêng trong GDD.

## Luật triển khai

- Điều khiển 2.5D trên một mặt phẳng, có đi/chạy, nhảy và tương tác theo ngữ cảnh. Camera bám nhân vật và cho thấy vị trí bẫy cùng lối thoát.
- Máy dập ghi nhận cái chết đúng một lần, cố định collider xác ở vị trí chèn khi ragdoll ổn định và sinh đúng một clone mới. Ca đi chậm, chạy và nhảy vào bẫy phải mở cùng một lối. Giữ xác và trạng thái bẫy xuyên qua hồi sinh.
- Pin đi theo một chiều `trên xác → người chơi mang → ổ nguồn`. Tương tác lại không nhân đôi pin hoặc chạy lại hoạt ảnh cửa. Tài liệu, xác và ổ nguồn đều tiếp cận được khi người chơi quay lại.
- Buồng ấp có lượt hồi sinh lặp lại trong slice. Thao tác chơi lại đưa cả scene về trạng thái ban đầu. Chốt collider, logic hồi sinh và camera trước khi hoàn thiện art.
- Asset cần cho slice gồm clone dùng chung rig, buồng ấp, sàn/vách công nghiệp, máy dập, xác nền, pin, cửa, phiếu bảo trì, cửa kính/cụm kén và terminal. Dùng lại module giữa các khoang.

## Phạm vi về sau

Radar, du hành, sửa tàu nhiều module, Kepler-B, Archive, hai ending, nhiều buồng ấp, sinh khối hữu hạn, leo xác tự do, điều tra phân nhánh và bảng Clue Graph nằm trong lộ trình sau slice. Bảng câu đố sửa tàu trong baseline thuộc Chương 1 mở rộng.

## Nghiệm thu

- Đi hết tuyến từ scene sạch, thấy xác tiền nhiệm, chết ở máy dập, hồi sinh, vượt bẫy, lắp pin và kích hoạt terminal.
- Thử đi, chạy và nhảy vào máy dập. Mỗi lần thử từ scene sạch chỉ sinh một clone và để lại một lối qua được.
- Đọc phiếu nhiều lần, thử mở cửa trước khi có pin và tương tác lại sau khi cửa mở. Xác nhận pin và cửa luôn có trạng thái nhất quán.
- Chơi lại từ đầu và xác nhận bẫy, xác, pin, cửa và terminal trở về trạng thái mặc định.
- Cho ít nhất hai người lần đầu tự chơi. Ghi thời gian, vị trí mắc và cách họ hiểu xác clone cũng như chuỗi phiếu → pin → cửa. Điều chỉnh tín hiệu trong scene trước khi thêm hướng dẫn.
