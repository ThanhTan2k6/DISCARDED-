# Vanguard-07 · Người thức sau tôi

Chương mở đầu chơi ở góc nhìn thứ nhất. Thời lượng dự kiến 10–15 phút cho lượt khám phá đầu, cần đo với người chơi mới. Cả tầng nằm trong một scene. Cửa sổ nhìn ra trạm phế thải là điểm kết của bản thử.

## Kịch bản

Vanguard-07 vẫn neo ở bến 07. Lúc 05:44 hệ thống lái tự động tiếp quản sau khi Kepler-B hỏi về bốn kén không trả lời liên lạc. Lúc 05:58 đường hồi nước rò vào tủ phân phối. Cửa kỹ thuật khóa. Lúc 06:10 buồng ấp mở sớm. Người chơi điều khiển #409 đi nhận hồ sơ y tế.

Hồ sơ trùng số giường và những ký ức về khung cửa xanh và con thuyền đỏ dẫn người chơi qua khu ở. Nhật ký của #408 chỉ tới ô kính số bốn. Cả bốn ổ kén đều trống nhưng dấu sáp ở tay phóng khẩn cấp vẫn còn. Muốn xem ai đã phát lệnh, người chơi cần lên buồng lái.

## Sơ đồ khi nhìn từ buồng ấp về mũi tàu

```text
  Vật tư · động lực · bàn bảo trì ── cửa phụ ── Buồng lái / cửa kính
                  │                               Bản ghi phóng
            Nhánh điện 07
             ╱          ╲
        Bảo trì       Lối chính
             ╲          ╱
         Cửa cách ly 07 và ba van
                  │
     Khu ngủ ─────┼───── Thoát hiểm
        │         │
     Nhà ăn ──────┼───── Nhà kính / dưỡng khí
                  │
             Sơ đồ tầng
                  │
                Y tế
                  │
             Buồng ấp
```

## Route và trạng thái

1. Nắp kính hiện số 409, tự mở. Tới y tế, đọc phiếu bàn giao và bài kiểm tra trí nhớ. Sổ điện tử có thẻ E và dải cam. Nhìn vào sổ rồi bấm E để đọc, E hoặc Esc để đóng.
2. Đọc sơ đồ ở đầu hành lang. Hai cửa bên trái tạo vòng nhà ăn → giường B-12 → hành lang. Bên phải có hai nhánh độc lập tới nhà kính và khoang thoát hiểm. Có thể bỏ qua hoặc quay lại từng tài liệu.
3. Đối chiếu đường hồi ba vạch ở nhà kính với bảng van bên phải cửa kỹ thuật. Chọn sai vẫn thử lại được. Đóng đúng van sẽ ngắt nước và mở cửa. Tủ điện đã nhiễm nước vẫn nguy hiểm.
4. Hai lối bảo trì và lối chính gặp nhau ở thanh dẫn. #409 tử nạn. Mạch bảo vệ ngắt, #410 thức dậy ở buồng ấp. Cửa kỹ thuật vẫn mở. Xác #409 có collider và lõi pin tháo được.
5. Lấy pin từ giáp #409, hoặc xem phiếu bảo trì rồi quay lại lấy. Cấp nguồn cho cửa buồng lái. Có thể đọc bộ nhớ đệm gần hai ghế điều khiển. Terminal giữa cửa kính phát lại đợt phóng 405–408 và hiển thị lượt 409 mất tín hiệu. Đối chiếu bốn kén với bốn ổ trống và tín hiệu Kepler-B. Người chơi có thể quay lại, phát lại, bấm R chơi lại hoặc Q thoát.

## Luật triển khai

- Điều khiển góc nhìn thứ nhất bằng WASD và chuột, có nhảy và chạy bằng Shift. Người chơi nhìn vào vật trong tầm với để tương tác. Vách và cửa chặn cả đường đi lẫn tương tác xuyên phòng.
- Sự cố điện xảy ra một lần mỗi lượt. Đi, chạy và nhảy qua vùng hồ quang đều phải kích hoạt cùng trạng thái ngắt mạch. Trong 0,84 giây đầu, thân hạ xuống theo hoạt ảnh và bốn chi dùng khớp vật lý. Trước khi #410 tỉnh, xác trở về tư thế ổn định. Collider chính giữ nguyên, pin tháo được từ cả hai phía.
- Pin đi theo một chiều `trên xác → người chơi mang → ổ nguồn`. Tương tác lại không nhân đôi pin hoặc chạy lại hoạt ảnh cửa. Tài liệu, xác và ổ nguồn đều tiếp cận được khi người chơi quay lại.
- Một lần hồi sinh trong cùng scene. R đặt lại cả lượt. Terminal cho phép phát lại bằng E, chơi lại bằng R hoặc thoát bằng Q.
- Asset cần cho slice gồm clone dùng chung mô hình tĩnh, buồng ấp, sàn/vách công nghiệp, vùng hồ quang, đồ đạc trong từng khoang, chín tài liệu, bảng ba van, xác nền, pin, cửa, phiếu bảo trì, cửa kính/cụm kén và terminal. Dùng lại module giữa các khoang.

## Recovery v0.4

- ECHO nằm bên phải cửa y tế. Bộ nhớ giữ bước đầu qua lần chết. Có thể giải cả hai bước sau khi #410 tỉnh. Hoàn thành bảng này cho biết thêm về lượt phóng, không cấp nguồn cho cửa. Xem [quy tắc và lời giải](clues.md#echo).
- Prefab `Assets/Prefabs/RecoveryDeck.prefab` chứa các điểm đặt, bảng ký ức, mô hình, vùng nhìn xa, đèn và âm thanh. Hai mô hình xác cũ trong scene được tắt. Nếu cần tháo prefab, bật lại cả hai đối tượng Static suit pose trước khi thử.
- Kiểm tra ảnh từ buồng ấp, cửa y tế và ổ nguồn ở cùng kích thước. Đảm bảo thấy vạch ở y tế, không đi xuyên kén, đủ chỗ đứng trước ECHO. Thử nhập sai từng bước và nhấn R sau khi giải xong. Chạy lượt khác bỏ qua ECHO. Khi mở sổ hoặc radar, găng tay và hiệu ứng kính phải ẩn.

## Phạm vi về sau

Radar, du hành, sửa tàu nhiều module, Kepler-B, Archive, hai ending, nhiều buồng ấp, sinh khối hữu hạn, leo xác tự do, điều tra phân nhánh và bảng Clue Graph nằm trong lộ trình sau slice. Bảng câu đố sửa tàu trong baseline thuộc Chương 1 mở rộng.

Xem [thiết kế Vanguard-07 và khám phá các điểm đến](space-exploration.md) cho vòng lặp sau lát cắt.

## Nghiệm thu

- Từ buồng ấp, đi hết hai cánh theo sơ đồ. Mở và đóng đủ chín bản ghi, kiểm tra chữ tiếng Anh trên cả hai trang, hình minh họa riêng của từng sổ và khả năng xem lại.
- Thử cửa trước khi đóng van, chọn sai rồi chọn đúng. Xác nhận cửa mở sau hồi sinh và khóa lại khi bấm R.

- Đi hết tuyến từ scene sạch, thấy xác tiền nhiệm, chết ở vùng hồ quang, hồi sinh, vượt đoạn mất điện, lắp pin và kích hoạt terminal.
- Thử cả lối chính và lối kỹ thuật vào vùng hồ quang, đi vòng bàn bảo trì, sau đó kiểm tra góc nhìn khi rẽ vào phòng quan sát. Mỗi khoang cần đọc được ở tầm mắt bằng hình khối, ánh sáng và biển trên tàu.
- Thử đi, chạy và nhảy vào vùng hồ quang. Mỗi lần thử từ scene sạch chỉ sinh một clone và để lại một lối qua được.
- Đọc phiếu nhiều lần, thử mở cửa trước khi có pin và tương tác lại sau khi cửa mở. Xác nhận pin và cửa luôn có trạng thái nhất quán.
- Từ cả hai phía của xác, ngắm vào mặt sáng của pin và bấm E. Sau khi rút, thẻ trên giáp chỉ còn số 409. Bảng trong buồng ấp và hành lang chuyển từ gợi ý tìm pin sang chỉ dẫn tới AUX.
- Đứng sát cột điện khi cầm pin, kiểm tra pin vẫn thấy rõ ở góc phải. Từ lối vào buồng lái phải đọc được biển BRIDGE và bảng ổ nguồn. Thử khi tay trống để thấy NO CELL. Sau khi lắp, pin nằm giữa đế, mặt sáng quay ra ngoài và bảng báo ONLINE.
- Chơi lại từ đầu và xác nhận đoạn mất điện, xác, pin, cửa và terminal trở về trạng thái mặc định.
- Cho ít nhất hai người lần đầu tự chơi. Ghi thời gian, vị trí mắc và cách họ hiểu xác clone cũng như chuỗi phiếu → pin → cửa. Điều chỉnh tín hiệu trong scene trước khi thêm hướng dẫn.

## Kiểm thử PixelFX

- Mở lại sổ, kiểm tra quét từ đầu và tự dừng. Thử đóng ngay và sau khi quét xong. Dấu ba vạch và sơ đồ vẫn đọc được.
- Quan sát bảng đầu tàu, bảng hướng bay và terminal. Phát đến SIGNAL LOST, phát lại rồi reset. Hình nhiễu chỉ xuất hiện ở trạng thái mất tín hiệu.

## Kiểm thử Jovian Sim

- N mở từ buồng ấp, Esc trở lại. Ở buồng lái bấm E vào màn hình bên phải. Không cho bay trước khi quét, không trừ tài nguyên khi bị từ chối.
- Quét và phóng đầu dò ở từng đích. Chọn Coast cho cả vòng Callisto → Europa → Ganymede → Io → Callisto. Kiểm tra 90 L nước, 48 kg hợp kim và Survey Complete. Không thu hai lần ở cùng điểm.
- Kiểm tra Direct khi thiếu nhiên liệu, phóng đầu dò sau khi đến, cảnh cửa kính khi thoát và R thiết lập lại chuyến bay.
