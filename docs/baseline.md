# **GAME DESIGN DOCUMENT: DISCARDED (Bản 3D Full Production & Real Assets)**

Tài liệu đặc tả thiết kế và kiến trúc kỹ thuật toàn diện cho dự án DISCARDED, tích hợp toàn bộ hệ thống cơ chế giải đố, cốt truyện hoàn chỉnh, khảo sát tàu không gian và quy trình sản xuất mô hình 3D thực tế.

# **1\. Tổng quan & Quy trình sản xuất (Overview & Production Scope)**

| Thuộc tính | Chi tiết triển khai |
| :---- | :---- |
| **Tên dự án** | **DISCARDED** (Những kẻ bị đào thải) |
| **Thể loại** | 2.5D / 3D Atmospheric Puzzle-Platformer kết hợp Trinh thám vũ trụ — giao thoa sự bức bối của *Inside / Limbo* với triết lý phiêu lưu giải mã của *Outer Wilds* và *Return of the Obra Dinn*. |
| **Phương thức dẫn truyện** | Không lời thoại (Silent Environmental Storytelling), không hiển thị văn bản UI nổi trên màn hình. |
| **Quy trình sản xuất** | Full Production với Real Assets 3D ngay từ giai đoạn đầu. Sử dụng **Astra 6.3 / Blender** cho 3D Modeling, Texturing PBR, Rigging, Ánh sáng; kết hợp **Codex** cho Engine Scripts, Physics, Radar Volume Shader, Clue Node Graph và System Logic. |

## **Lợi thế kỹ thuật**

* **Loại bỏ giai đoạn Greybox kéo dài:** Thiết lập không gian với các asset module 3D chính thức ngay từ đầu giúp căn chỉnh tỉ lệ thị giác và tính chân thực của ánh sáng ngay trong engine.  
* **Tái sử dụng mô hình tối đa:** Khung xương (rig) và model nhân vật dùng chung cho cả thực thể điều khiển lẫn cơ chế vật lý xác chết (ragdoll).

# **2\. Cốt truyện hoàn chỉnh: "Chuyến tàu của những bản sao" (Lore & Narrative)**

## **2.1 Lớp vỏ bọc sự thật (The Cover Story)**

Khi Trái Đất kiệt quệ tài nguyên sinh quyển, nhân loại thành lập dự án nhân bản vô tính quy mô lớn nhằm xây dựng hạ tầng ngoài không gian và chuẩn bị hạm đội di cư đến miền đất hứa mang tên **EDEN-09**. Sau khi hạm đội rời bệ phóng, vì lo ngại sự thật phi nhân tính bị phát giác và rủi ro tranh chấp quyền công dân, toàn bộ các cơ sở clone cùng hàng triệu cá thể nhân bản đang hoạt động lẫn trong kén ấp đã bị cô lập và phóng thẳng ra không gian sâu như những bãi rác vô danh.

## **2.2 Cú Twist trung tâm (The Real Truth)**

**EDEN-09 chưa bao giờ tồn tại.** Trước khi bất kỳ hạm đội nào kịp hoàn tất, xung đột nội bộ dữ dội và sự sụp đổ tầng khí quyển đã quét sạch nền văn minh loài người nguyên bản trên Trái Đất. Toàn bộ các tàu di cư thực chất đã tự phát nổ hoặc quay đầu tự diệt. Thứ duy nhất còn vận hành ngoài không gian sâu là một **Hệ thống Tự động Khảo sát Lặp vòng** — một siêu máy tính tiếp tục ấp nở và phóng các clone ra vũ trụ để tìm kiếm một vùng đất có thể sinh tồn trong vô vọng.  
Nhân vật chính là **Clone \#409**, thức tỉnh sớm hơn dự kiến do một lỗi chập điện trên xác con tàu vận tải **Vanguard-07**, đối mặt với sự thật rằng hàng vạn bản sao trước đó đã chết để tìm kiếm một đích đến ảo vọng.

## **2.3 Hành trình 3 Chương chi tiết**

* **Chương 1 — Trạm Phế Thải Quỹ Đạo (The Orbital Dump):** Clone \#409 hồi sinh trên Vanguard-07 trong tình trạng hỏng động cơ, mất nguồn radar và bảng điện tê liệt. Người chơi giải mã các mạch cầu chì cháy, hy sinh bản sao để nối thông dòng điện cao áp, rút lõi pin từ xác clone thế hệ trước, phục hồi Radar tầm trung và bắt được 2 dải tín hiệu lạ từ Kepler-B và Mặt Trăng Băng.  
* **Chương 2 — Hành Tinh Muối Trắng (The Salt Crust / Kepler-B):** Bề mặt sa mạc muối chói lòa với bão muối cản trở tầm nhìn. Sử dụng radar cầm tay định vị các trụ cộng hưởng sóng âm và xác tàu mẹ di cư bị vùi lấp. Giải mã dao động tần số âm thanh từ cuộn băng ghi âm vỡ nát để mở buồng động cơ, thu hồi **Cuộn cảm Bước nhảy (Warp Coil)** và phát hiện nhật ký hoa tiêu xác nhận mọi con tàu rời Trái Đất đều bị chuyển hướng quay ngược trở lại.  
* **Chương 3 — Hầm Lưu Trữ Ký Ức (The Archive / Mặt Trăng Băng):** Cụm kiến trúc bê tông khối Brutalist đông cứng trong băng tuyết vũ trụ. Người chơi giải tổ hợp mã 3 lớp gồm: Ký hiệu hình học cổ, Tần số cộng hưởng 432.5 MHz và Tọa độ tinh vân đối chiếu từ xác các kén ấp để thâm nhập lõi siêu máy chủ. Hologram tối cao phát lại cuộc họp cuối cùng của Hội đồng Nhân loại, xác nhận vòng lặp vô tận được lập trình như một lời thú tội tự động.

## **2.4 Kết thúc phân nhánh (Multiple Endings)**

* **Ending A — Tái tạo vòng lặp (Reset Protocol):** Người chơi lựa chọn tuân thủ thuật toán, cắm Lõi dữ liệu vào buồng ấp của trạm trung tâm để reset hệ thống. Một chu kỳ clone mới lại bắt đầu rơi ra từ trạm phế thải với niềm tin mơ hồ về EDEN-09.  
* **Ending B — Phá vỡ vòng lặp (Uncharted Flight):** Clone \#409 ngắt cáp kết nối máy chủ, ghi đè mã chỉ huy lên tàu Vanguard-07, tải toàn bộ ký ức lưu trữ của nền văn minh loài người lên tàu và kích hoạt động cơ Warp bay thẳng vào khoảng tối vô định của vũ trụ — tự định đoạt số phận của thế hệ nhân bản.

## **2.5 Thủ pháp Environmental Storytelling**

* **Không thoại, không UI text nổi:** Tuyệt đối không sử dụng hội thoại hoặc bảng hướng dẫn giao diện dạng chữ nổi.  
* **Terminal Hologram 3D:** Các đài phát phát tín hiệu chập chờn, hiển thị mô hình biểu đồ sự kiện và trích đoạn ký ức tàn dư.  
* **Băng từ & Bản ghi tương tác:** Thiết bị lưu trữ bị hỏng hóc rải rác phát ra các đoạn âm thanh méo mó, nhiễu sóng vô tuyến.  
* **Xác đồng dạng:** Dấu vết của hàng trăm clone đi trước nằm rải rác trong môi trường, phản ánh chính xác kết cục của những thử nghiệm thất bại và bẫy rập xung quanh.

# **3\. Lối chơi cốt lõi & Cơ chế đặc trưng (Core Gameplay & Mechanics)**

## **3.1 Vòng lặp 4 bước (Core Loop)**

* **Bước 1: Quét & Định vị (Radar Scan):** Ngồi vào Bàn Radar trên buồng lái hoặc sử dụng máy quét cầm tay ngoài thực địa để phát xung siêu âm 3D. Xung sóng phản hồi giúp đánh dấu các di tích bị vùi lấp, các xác clone mang thẻ dữ liệu (Data Drive) và định vị tần số nhiễu vô tuyến bí mật (chẳng hạn 432.5 MHz).  
* **Bước 2: Du hành & Hạ cánh (Space Travel):** Tiếp cận Ghế lái chính, chọn tọa độ thiên thể trên Bàn đồ sao 3D từ tàu Vanguard-07. Engine chuyển cảnh mượt qua góc nhìn buồng lái khi tàu khởi động Warp Drive và hạ cánh xuống môi trường mới mà không qua màn hình tải đen.  
* **Bước 3: Khám phá & Giải mã (Investigation & Decoding):** Kết hợp cơ chế vật lý Clone Sacrifice (dùng xác clone chặn bẫy cơ học, đè bàn cân trọng lực, làm dây dẫn điện) với các câu đố phân tích: điều chỉnh biểu đồ sóng (Oscilloscope) để nghe đoạn băng thoại méo mó, đối chiếu số hiệu dập nổi trên visor của xác chết với sơ đồ cửa khóa.  
* **Bước 4: Sửa tàu & Nâng cấp (Ship Repair):** Mang linh kiện công nghệ thu hồi (Lõi nguồn, Cuộn cảm Warp, Vi mạch mảng pha) về Khoang kỹ thuật Vanguard-07 để lắp vào các hốc máy tương ứng, trực tiếp mở khóa các tính năng quét sâu và năng lực bay đến các phân khu xa hơn.

## **3.2 Hệ thống điều khiển (Locomotion)**

* **Trục di chuyển:** Di chuyển 2.5D (trục X, Y) kết hợp chuyển dịch chiều sâu (trục Z) tại các góc quay hoặc ngã rẽ chuyển cảnh cố định.  
* **Bộ thao tác cơ bản:** Chạy bước ngắn, nhảy vượt chướng ngại vật, bám mép gờ tường (ledge-grab), kéo/đẩy khối vật lý công nghiệp.  
* **Môi trường không trọng lực cục bộ:** Tại các khoang hở vũ trụ, gia tốc rơi giảm, nhân vật có khả năng đẩy người khỏi bề mặt để trôi dạt có định hướng.

## **3.3 Cơ chế đặc trưng: Clone Sacrifice (Tái sử dụng xác)**

Mỗi cái chết không dẫn đến màn hình "Game Over" hay tải lại màn chơi. Thay vào đó, nó là một giải pháp cơ học để vượt qua câu đố:

* **Bảo toàn hiện trường:** Khi nhân vật tử nạn (va đập, bẫy laser, nghiền nát, thiếu khí oxy), xác chết chuyển sang trạng thái ragdoll và đóng băng thành vật thể tĩnh (static collider) có khối lượng và độ cản vật lý.  
* **Tái tạo tức thời:** Buồng ấp (Re-cloning Pod) gần nhất sẽ tự động xả khí và phóng ra một bản sao mới hoàn toàn đồng nhất.  
* **Ứng dụng giải đố thực địa:**  
  * *Bắc cầu vật lý:* Chồng nhiều xác để tạo bậc thang leo qua gờ tường cao.  
  * *Chèn công tắc & Vô hiệu bẫy:* Đặt hoặc ném xác đè lên các nút kích hoạt sàn, hoặc dùng xác hứng trọn luồng điện/laser để ngắt mạch tạm thời.  
  * *Rút lõi năng lượng:* Tiếp cận xác của chính mình để tháo pin nguồn (Energy Cell) còn sót lại trong giáp, dùng khởi động máy móc bị ngắt điện.  
* **Giới hạn sinh khối hữu hạn:** Cân đối việc hy sinh bản sao; mỗi buồng ấp chỉ có một lượng tài nguyên sinh khối hữu hạn, việc lạm dụng cái chết để giải đố mà không tính toán sẽ dẫn đến cạn kiệt nguồn nhân bản tại trạm đó.

# **4\. Thiết kế màn chơi & Câu đố (Level Design & Puzzles — Chương 1 / Vertical Slice)**

Màn mở đầu được thiết kế theo cấu trúc nhịp điệu tự nhiên (3–5 phút), dẫn dắt người chơi nắm bắt toàn bộ luật chơi hoàn toàn thông qua bố cục không gian và thị giác không cần chữ viết:

```
[Khoang phế thải] ──> [Bẫy ép đầu tiên] ──> [Phòng máy ngắt điện] ──> [Terminal Hologram]
 (Nhận diện bản thể)    (Cơ chế Clone Sacrifice)    (Khai thác pin xác chết)    (Mở khóa lịch sử)
```

## **Bước 1: Nhận diện bản thể (Giai đoạn quan sát)**

* Nhân vật rơi ra từ một buồng thả phế phẩm trên trạm quỹ đạo hoang tàn.  
* Đi về bên phải khoảng 10 mét, người chơi bắt gặp một xác chết mặc bộ đồ bảo hộ giống hệt mình đang kẹt trong một khe thép. Camera tự động lia chậm lại để tạo cảm giác bất an và nhận thức về thân phận.

## **Bước 2: Dạy cơ chế Clone Sacrifice (Thử nghiệm & Sai số)**

* Người chơi gặp một hố chông/máy dập công nghiệp chắn ngang đường với một công tắc áp lực ở phía đối diện.  
* Nhân vật không thể nhảy qua do khoảng cách quá xa. Người chơi buộc phải bước vào bẫy hoặc rơi xuống hố.  
* Nhân vật tử nạn. Máy quay giữ nguyên tiêu cự tại vị trí chết; buồng xả clone phía sau kích hoạt ngay lập tức.  
* Người chơi điều khiển clone mới bước tới, thấy xác cũ đang lấp đầy rãnh chông hoặc chèn cứng lưỡi máy dập, tạo thành lối đi an toàn để bước qua.

## **Bước 3: Nâng cao tương tác (Rút lõi năng lượng)**

* Đến một cửa cách ly hạng nặng bị mất điện hoàn toàn.  
* Một xác clone tiền nhiệm đã chết do sốc điện nằm cạnh bảng mạch hở. Người chơi tiếp cận, thực hiện thao tác tương tác (E / Square) để rút lõi pin phát sáng từ ngực của xác chết cũ và cắm vào ổ nguồn cửa để mở lối đi.

## **Bước 4: Cao trào & Hé lộ ký ức (Narrative Climax)**

* Lối đi dẫn vào một gian phòng kính nhìn thẳng ra khoảng không vũ trụ, nơi có hàng ngàn buồng kén trôi nổi không định hướng.  
* Kích hoạt đài Terminal trung tâm: Một mô hình Hologram 3D xanh lam hiện lên thể hiện hình ảnh Trái Đất bị bỏ lại phía sau và hạm đội di cư đã rời đi từ lâu, xác nhận thân phận rác thải của người chơi.

## **Bảng thiết kế câu đố giải mã & Sửa tàu chi tiết (Chương 1 — Vertical Slice)**

| Hệ thống hỏng / Cửa khóa | Vị trí | Manh mối & Nguồn dữ liệu | Cơ chế giải mã | Phần thưởng / Mở khóa |
| :---- | :---- | :---- | :---- | :---- |
| **Lõi năng lượng phụ (Auxiliary Core)** | Khoang kỹ thuật tàu Vanguard-07 | Đèn đỏ nhấp nháy 3 nhịp; vết cháy xém dẫn ra cửa rác khoang số 3\. | Hy sinh 1 bản sao lao vào buồng phóng hồ quang điện hở để hạ cầu dao quá tải; clone kế tiếp rút lõi pin nguyên vẹn từ ngực xác clone cũ cắm vào hốc socket tàu. | Khôi phục lưới điện sơ cấp; mở khóa Bàn Radar và hệ thống đèn cabin. |
| **Bảng mạch Radar (Mid-Range Radar)** | Tháp ăng-ten ngoài thân tàu | Ký hiệu sơ đồ đấu dây mờ trên vách thép; xác clone thợ điện \#382 ôm hộp cầu chì. | Xếp 3 xác clone làm bệ thang vượt qua luồng khí xả động cơ; tháo chip vi mạch từ tay clone \#382 và xoay đúng khớp chốt 4 cực vào khe cắm ăng-ten. | Mở rộng tầm quét radar trong bán kính 100 AU; phát hiện tọa độ Kepler-B. |
| **Bộ giải mã tín hiệu (Signal Decoder — 432.5 MHz)** | Bàn điều khiển liên lạc buồng lái | Tiếng rít vô tuyến chập chờn; vạch sóng dao động trên màn hình CRT cũ. | Xoay núm tần số về mốc **432.5 MHz** và căn chỉnh biên độ sóng triệt tiêu tạp âm, đối chiếu với chuỗi mã Morse từ ngọn hải đăng vũ trụ. | Mở khóa đoạn ghi âm hộp đen tàu Vanguard và tọa độ bãi đáp Hành tinh Muối. |
| **Cửa khoang chứa Warp Coil** | Phòng bảo quản động lực đuôi tàu | Dòng chữ cảnh báo áp suất; 2 công tắc áp lực cách xa nhau 6 mét. | Đặt xác clone cũ nằm đè lên công tắc số 1, người chơi đứng lên công tắc số 2 trong vòng 3 giây để cân bằng áp suất mở cửa thép. | Tiếp cận khe gắn Warp Coil chuẩn bị cho bước nhảy sang Chương 2\. |

# **5\. Hình ảnh & Danh mục 3D Assets Thống nhất (Visuals & Real Assets — Astra 6.3 / Blender)**

## **5.1 Định hướng thẩm mỹ & Ánh sáng**

* **Không khí nghệ thuật:** Brutalist Industrial Sci-Fi kết hợp Cosmic Dread. Không gian đổ nát, bề mặt thô ráp, kích thước kiến trúc áp chế hoàn toàn sự nhỏ bé của nhân vật.  
* **Chất liệu thực tế (PBR Materials):** Thép rỉ oxy hóa, sàn hợp kim grating thủng lỗ, bê tông tiền chế nứt nẻ, bề mặt kính bảo hộ mờ đục bám bụi băng.  
* **Thiết lập bảng màu (Color Palette):**  
  * *Chủ đạo:* Xám chì (`#2B2D42`), Đen sắt rỉ (`#1A1A1D`), Nâu oxit kim loại.  
  * *Điểm nhấn tương phản:* Xanh lam huỳnh quang (`#4CC9F0`) cho các màn hình Hologram/Dữ liệu; Đỏ cảnh báo (`#E63946`) cho khu vực nguy hiểm, bẫy rập và buồng ấp đang tái tạo.  
  * *Kỹ thuật chiếu sáng:* Rim-light góc hẹp từ các khe nứt ngoài không gian chiếu vào để tách bạch biên dạng nhân vật khỏi các mảng tường tối phía sau.

## **5.2 Danh mục 3D Assets sản xuất thống nhất (.glb / .fbx)**

| Phân loại | Tên tệp Asset (.glb / .fbx) | Mô tả kỹ thuật & Kết cấu PBR |
| :---- | :---- | :---- |
| **Nhân vật** | `chr_clone_worker` | Model 3D người nhân bản, đồ bảo hộ sờn rách, visor nứt. Rigged toàn thân, hỗ trợ Blendshapes cho mặt nạ và socket gắn pin ngực. Dùng chung cho cả điều khiển và Ragdoll. |
| **Kiến trúc Modular** | `env_wall_panel_01` `env_floor_grate_01` `env_pipe_system_lg` `env_pod_dispenser` `env_resonance_pillar` | Module vách thép 4x4m ngàm nối liền mạch; sàn lưới kim loại grating ánh sáng xuyên kẽ; ống uốn cong bán kính 2m; buồng xả nhân bản có cửa trượt tự động; trụ đá/hợp kim cổ cao 8m phát sáng theo tần số. |
| **Không gian tàu** | `ship_cockpit_hub` | Nội thất buồng lái Vanguard-07 hoàn chỉnh gồm kính vòm nứt, ghế phi công xoay, dây cáp lộ thiên và các hốc socket cho module kỹ thuật. |
| **Trạm tương tác & Đạo cụ** | `prop_pressure_pad` `prop_blast_door` `prop_energy_core` `prop_hologram_terminal` `prop_radar_console` `prop_star_map_holo` | Bàn đạp sàn nén lò xo; cửa thép thủy lực dày 0.5m; pin ngực phát sáng Point Light; thiết bị đầu cuối hologram; bàn radar CRT màn hình lồi; bàn chiếu 3D quả cầu sao. |
| **Công cụ & Linh kiện** | `tool_hand_scanner` `item_warp_coil` `item_radar_chip` `item_freq_module` | Máy quét cầm tay màn hình LCD tần số MHz; cuộn cảm bước nhảy Warp Coil phát quang xanh; chip mảng pha chân rết vàng bóng; module thạch anh vặn kim loại. |

## **5.3 Ba phân vùng không gian mở rộng (Biomes)**

1. **Trạm rác quỹ đạo (The Orbital Dump):** Khung cảnh các mô-đun trạm vũ trụ bị vỡ nát, các thanh xà thép vặn xoắn trôi nổi ngoài không gian không trọng lực.  
2. **Hành tinh bụi muối (The Salt Crust):** Bề mặt hành tinh cằn cỗi màu trắng xóa, bão muối liên tục làm giảm tầm nhìn, rải rác các container vận tải bị chôn vùi.  
3. **Hầm lưu trữ ký ức (The Archive):** Kiến trúc hình học lạnh lẽo bằng bê tông nguyên khối chứa các siêu máy chủ ngủ đông của nền văn minh cũ.

# **6\. Âm thanh, Camera & Game Feel (Audio & Juice)**

## **6.1 Thiết kế âm thanh (Sound Design)**

* **Âm nền (Ambience):** Tiếng vo ve điện từ thấp tần (low-frequency drone), tiếng kim loại co giãn do nhiệt độ ngoài không gian, tiếng rít nhẹ của khí oxy thoát qua khe nứt giáp.  
* **Hiệu ứng động (SFX):**  
  * Tiếng bước chân bọc kim loại va chạm với sàn thép lưới vang nhẹ.  
  * Tiếng piston thủy lực nặng nề khi cửa cách ly kích hoạt.  
  * Tiếng xả áp "xì" khô khốc kèm tiếng cơ học nhả khóa khi clone mới rơi ra khỏi buồng cấp đông.  
  * Tiếng nhiễu sóng tĩnh điện (glitch static) kèm âm thanh tần số cao khi khởi động thiết bị đầu cuối hologram.

## **6.2 Camera & Game Feel (Juice)**

* **Hành vi Camera:** Camera 2.5D phối cảnh với thuật toán làm mượt vị trí (Position Lerp) nhẹ, chủ động lùi xa (Zoom-out) ở các không gian hùng vĩ để nhấn mạnh sự nhỏ bé của clone, và thu hẹp (Zoom-in) tại các hành lang hẹp.  
* **Tác động lực (Screen Shake):** Rung máy ngẫu nhiên theo xung lực chấn động khi rơi từ độ cao lớn hoặc khi các khối kim loại nặng đóng sập.  
* **Chuyển cảnh ký ức:** Khi trích xuất dữ liệu, khung hình xuất hiện viền quang sai (Chromatic Aberration) nhẹ và hiệu ứng quét quét sọc (Scanlines) của thiết bị analog cũ.

# **7\. Kiến trúc Kỹ thuật & Lộ trình tích hợp Engine (Engineering — Codex)**

## **7.1 Các hệ thống kiến trúc chính**

* **Không gian Ship Hub (Vanguard-07 Interior):** Mô hình hóa trọn vẹn buồng lái với 3 trạm vật lý tương tác: Ghế lái (Bản đồ sao 3D tương tác), Bàn Radar (màn hình CRT kèm 2 con lăn xoay tần số sóng âm), và Khoang kỹ thuật (hệ thống các socket tương thích để cắm module phần cứng).  
* **Custom Radar Pulse Shader (3D Volume Scan):** Shader mặt cầu lan tỏa từ tâm nhân vật hoặc tàu. Khi quét qua các mesh có tag dữ liệu, shader tự động tính toán pháp tuyến hiển thị viền neon sáng (Rim Highlight) và đính kèm Point of Interest (POI) 3D trong không gian thực tế.  
* **Bảng điều tra tự động (Ship Log / Clue Node Graph):** Màn hình chiếu hologram trên tàu tự động liên kết các manh mối đã thu thập theo sơ đồ mạng nhện: Nốt màu xanh (Đã giải mã), Nốt màu vàng (Còn bí mật chưa khám phá), Nốt màu xám (Tọa độ mới ghi nhận qua radar).  
* **Quản lý nạp màn chơi (Additive Biome Loader):** Áp dụng cơ chế nạp bất đồng bộ ngầm khi tàu thực hiện bước nhảy không gian. Mỗi biome (Orbital Dump, Salt Crust, Archive) sở hữu cấu hình ánh sáng PBR độc lập, volume sương mù riêng biệt và soundscape chuyên biệt nhằm bảo đảm FPS mượt mà.

## **7.2 Lộ trình 4 giai đoạn triển khai kỹ thuật**

## **Giai đoạn 1: Lập trình Bộ điều khiển & Quản lý vòng đời Clone**

* Xây dựng bộ điều khiển nhân vật vật lý 2.5D (Character Controller) đáp ứng chuyển động nhảy, rơi, bám gờ tường và tương tác lực đẩy vật thể.  
* Thiết lập hệ thống `CloneSpawner`: Khi cá thể hiện tại nhận tín hiệu `Die()`, ngắt kết nối Controller, kích hoạt `RagdollPhysics` trên cá thể đó, giữ nguyên trạng thái Collider và kích hoạt hàm sinh sản cá thể mới tại buồng `ActivePod` gần nhất.

## **Giai đoạn 2: Lập trình logic câu đố & Tương tác vật thể**

* Triển khai hệ thống Trigger và Khối lượng (Mass-based triggers) cho công tắc sàn: Công tắc chỉ kích hoạt khi tổng khối lượng đè lên (kể cả xác clone) vượt ngưỡng quy định.  
* Tạo cấu trúc Socket tương tác: Cho phép người chơi tháo gỡ lõi năng lượng từ xác tiền nhiệm và cắm vào bảng mạch đích (Destination Socket) để chuyển trạng thái cửa từ `Locked` sang `Open`.

## **Giai đoạn 3: Import Real Assets & Xây dựng Ánh sáng PBR**

* Nhập trực tiếp danh mục file `.glb`/`.fbx` từ Blender vào Engine; gán kết cấu chuẩn PBR (Albedo, Normal Map, Metallic, Roughness, Ambient Occlusion).  
* Bố trí hệ thống ánh sáng thực tế: Ánh sáng hướng chính (Directional Light) mô phỏng mặt trời xa xăm, kết hợp Point Lights phát ra từ các thiết bị máy móc.  
* Cấu hình Post-Processing: Volumetric Fog (sương mù thể tích), Motion Blur tốc độ thấp, Bloom nhẹ tại các nguồn sáng pin năng lượng, và Color Grading với sắc thái xanh xám điện ảnh.

## **Giai đoạn 4: Tích hợp âm thanh, Kiểm thử & Tối ưu hóa va chạm**

* Tích hợp AudioManager quản lý Spatial Audio 3D (âm thanh định hướng không gian dựa trên vị trí nhân vật).  
* Kiểm soát lỗi vật lý: Xử lý triệt để hiện tượng kẹt lưới va chạm (mesh clipping) khi nhiều xác clone chồng chất lên nhau tại không gian hẹp bằng cách cố định chuyển động (Freeze Rigidbody) sau khi xác ragdoll ngừng dao động trong 2 giây.

# **8\. Phạm vi sản xuất lát cắt đầu tiên**

Mục này chốt phạm vi triển khai cho đội hai người. Tuyến bốn nhịp ở mục 4 là lát cắt 3–5 phút. Các câu đố sửa tàu trong bảng mục 4 thuộc Chương 1 mở rộng. Lộ trình mục 7.2 áp dụng cho toàn dự án.

## **8.1. Hệ thống manh mối trong môi trường**

* **Báo cáo và bản ghi:** Hồ sơ, nhật ký, terminal CRT và hologram cung cấp dữ kiện để người chơi đối chiếu. Ví dụ ở phần mở rộng, báo cáo xác nhận tàu đã rời Trái Đất và nhật ký điều hướng ghi lệnh quay đầu.  
* **Giấy tờ và ký hiệu:** Phiếu bảo trì, sơ đồ, nhãn và số hiệu nằm trên đạo cụ thật. Phiếu bảo trì trong slice có hình pin ngực và ổ nguồn cửa dùng chung một biểu tượng. Nút tương tác đưa phiếu vào cận cảnh rồi trả camera về nhân vật.  
* **Di tích và dấu vết:** Xác clone, vết cháy, kén trôi và xác tàu là chứng cứ quan sát được. Ở cuối slice, cụm kén ngoài cửa kính và hologram bổ sung ý nghĩa cho nhau.

Giữ cách kể chuyện không thoại và không chữ hướng dẫn nổi. Chữ có thể nằm trên vật mang tin. Câu đố pin cần giải được bằng sơ đồ, hình dạng và vị trí, kể cả khi tắt tiếng hoặc không đọc chữ. Người chơi có thể suy luận và lắp pin trước khi mở phiếu. Ship Log và Clue Node Graph thuộc mốc mở rộng.

## **8.2. Lát cắt chơi được trong 3–5 phút**

1. **Buồng ấp → hành lang:** Clone \#409 học di chuyển và nhảy, rồi bắt gặp một xác mặc cùng bộ đồ.  
2. **Máy dập:** Clone đầu chết và để lại xác chèn máy. Buồng ấp sinh clone mới trong cùng scene. Tiếng máy khựng và khe mở cho người chơi thấy đường đã thông. Các cách tiếp cận bẫy đều phải tạo ra lối đi ổn định.  
3. **Cửa mất điện:** Phiếu bảo trì dẫn tới lõi pin trên xác tiền nhiệm bên bảng điện. Người chơi rút pin và lắp vào ổ để mở cửa.  
4. **Phòng quan sát:** Người chơi thấy các kén trôi ngoài cửa kính, rồi kích hoạt hologram gợi ý chúng đã bị thải bỏ. Đây là điểm kết thúc slice.

Slice có một tuyến, một buồng hồi sinh có thể dùng lặp lại, một lần hy sinh bắt buộc, một câu đố pin và một điểm hé lộ. Dùng chung rig clone và bộ module thân tàu. Radar, du hành, sửa tàu nhiều module, sinh khối hữu hạn, leo xác tự do, hai biome sau và các ending thuộc các mốc tiếp theo.

## **8.3. Các phase và phân công**

1. **Phase 0 — Setup:** Gameplay & tích hợp thử engine, ragdoll và import model. Art & thiết kế màn chốt quy ước Blender, tỷ lệ và xuất mẫu. Đầu ra là project mở được trên cả hai máy.  
2. **Phase 1 — Đường chơi và clone:** Gameplay làm controller, camera, chết và hồi sinh, bẫy và collider xác. Art dựng tuyến bằng module đúng kích thước. Đầu ra là vượt máy dập ổn định.  
3. **Phase 2 — Pin và manh mối:** Gameplay làm tương tác, phiếu, pin, cửa, terminal và chơi lại. Art làm đạo cụ, cụm kén và hologram. Đầu ra là đi hết tuyến từ đầu đến cuối.  
4. **Phase 3 — Hoàn thiện:** Gameplay sửa lỗi và tạo build. Art hoàn thiện asset lên hình, ánh sáng, vật liệu và âm thanh. Đầu ra là build độc lập chạy trên máy thứ hai.  
5. **Phase 4 — Playtest và bàn giao:** Cả hai quan sát ít nhất hai người chơi mới. Ghi thời lượng, vị trí mắc và cách họ tự hiểu chuỗi xác → lối đi và phiếu → pin → cửa. Sửa lỗi chặn tiến trình và chốt build.

**Nghiệm thu kỹ thuật:** Một lần chết chỉ sinh một clone và giữ nguyên xác/bẫy trong cùng scene. Pin không nhân đôi khi tương tác lại. Cửa chỉ mở sau khi lắp pin. Chơi lại khôi phục toàn bộ scene.