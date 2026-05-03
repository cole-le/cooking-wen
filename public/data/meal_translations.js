// Vietnamese translations of recipe ingredients, steps, and tips.
// Keyed by `${weekNum}-${day}`. Each entry has parallel arrays — Vietnamese[i]
// corresponds to English ingredients[i] / steps[i] in mealplan.js.
//
// Style: natural conversational Vietnamese using common cooking verbs (xào,
// luộc, kho, nấu, nướng, áp chảo, hấp, etc.), idiomatic measurements, and
// retained English brand names where standard.

export const MEAL_TRANS = {

// ═══════════════════════ WEEK 1 — Foundation ═══════════════════════

"1-Mon": {
  ingredients: [
    "1 miếng bít tết ribeye hoặc NY strip (~225g)",
    "2 cây cải thìa baby",
    "1 cup gạo jasmine",
    "Muối, tiêu, nước mắm, dầu bơ, dầu hào",
  ],
  steps: [
    "Vo gạo 2 lần đến khi nước bớt đục; nấu trong nồi cơm điện mini (1 cup gạo + 1¼ cup nước).",
    "Lau khô bít tết bằng giấy ăn cho thật ráo. Ướp đẫm muối + tiêu hai mặt; để nghỉ 10 phút trong lúc nấu cơm.",
    "Bổ đôi cải thìa theo chiều dọc, rửa sạch gốc. Luộc trong nước muối 2 phút. Vớt ra, rưới 1 thìa cà phê dầu hào.",
    "Đun 1 tbsp dầu bơ trong chảo xào đến khi vừa bốc khói. Áp chảo bít tết 2½ phút mỗi mặt cho vừa chín tái. Tắt bếp, cho 1 thìa cà phê nước mắm vào chảo, rưới lên thịt một lần. Để nghỉ 5 phút.",
    "Cắt bít tết ngược thớ. Bày lên cơm cùng cải thìa.",
  ],
  tip: "Lau bít tết THẬT KHÔ là điểm khác biệt lớn nhất giữa bít tết bình thường và bít tết ngon. Thịt ướt sẽ bị hấp thay vì cháy cạnh.",
},
"1-Tue": {
  ingredients: [
    "1 miếng đùi gà phi lê, thái mỏng",
    "½ củ hành tây vàng, thái lát",
    "2 tép tỏi băm",
    "1 cup gạo",
    "1 tbsp nước mắm, ½ tsp đường, tiêu, dầu thực vật",
  ],
  steps: [
    "Ướp gà: nước mắm + đường + tiêu + tỏi băm, 10 phút.",
    "Bắt đầu nấu cơm.",
    "Đun 1 tbsp dầu trong chảo xào lửa lớn. Cho gà vào dàn đều một lớp; đừng đảo trong 1 phút (cho gà lên màu).",
    "Xào 3 phút đến khi gà chín. Cho hành tây, đảo 90 giây cho vừa mềm.",
    "Bày lên cơm. Tùy thích rưới Maggi.",
  ],
  tip: "Nếu chảo còn ướt, gà sẽ hấp thành màu xám thay vì vàng nâu. Chảo lạnh + gà khô + đừng đảo trong 60 giây đầu.",
},
"1-Wed": {
  ingredients: [
    "2 đùi gà tỏi (drumstick)",
    "2 inch (5cm) gừng",
    "1 cup gạo",
    "Dưa leo để bày dĩa",
    "Nước mắm, đường, chanh, ớt",
  ],
  steps: [
    "Luộc đùi gà trong nước có muối + gừng đập dập 22 phút. Thử: xiên vào chỗ dày nhất — nước trong = chín.",
    "Pha mắm gừng: 2 tbsp nước mắm + 1 tbsp đường + 1 tbsp nước cốt chanh + 1 tbsp gừng băm thật nhỏ + 1 tsp nước ấm. Khuấy đều.",
    "Thái dưa leo. Nấu cơm song song.",
    "Bày gà với dưa leo, cơm, mắm gừng để chấm.",
  ],
  tip: "Giữ lại nước luộc gà trong tủ lạnh — nước dùng miễn phí cho mì ngày mai hoặc canh thứ Sáu.",
},
"1-Thu": {
  ingredients: [
    "½ pound (225g) tôm bóc vỏ (đông lạnh rã đông OK)",
    "4 tép tỏi",
    "1 cup gạo",
    "Bơ, nước mắm, hành lá, chanh",
  ],
  steps: [
    "Bắt đầu nấu cơm. Lau khô tôm thật kỹ, ướp muối + tiêu.",
    "Đun chảy 1 tbsp bơ + 1 tbsp dầu thực vật trong chảo. Cho tỏi băm, xèo 20 giây.",
    "Cho tôm vào dàn đều một lớp; lật sau 90 giây. Tổng nấu ~3 phút.",
    "Tắt bếp: 1 tsp nước mắm, hành lá, vắt nhiều chanh. Bày lên cơm.",
  ],
  tip: "Tôm chuyển từ sống → vừa chín → cao su trong 60 giây. Vớt ra khi tôm vừa cong thành chữ C (không phải chữ O).",
},
"1-Fri": {
  ingredients: [
    "2 quả trứng",
    "1 cup gạo",
    "1 quả cà chua",
    "Dưa leo",
    "Maggi hoặc xì dầu, nước mắm, hành lá",
  ],
  steps: [
    "Nấu cơm (nồi cơm mini). Thái cà chua + dưa leo.",
    "Đun dầu thực vật trong chảo lửa vừa-lớn. Đập trứng; tưới dầu nóng lên trên cho lòng đỏ chảy + lòng trắng chín trong 2 phút.",
    "Bày cơm; xếp cà chua + dưa leo. Đặt trứng lên trên.",
    "Rưới 1 tsp Maggi (hoặc xì dầu + ½ tsp nước mắm). Rắc hành lá. Tùy thích thêm thìa ớt giòn (chili crisp).",
  ],
  tip: "Lòng đỏ chảy CHÍNH LÀ nước sốt. Trộn vào cơm. Đây là món 'tan ca trễ' của người Việt và nó hoàn hảo.",
},

// ═══════════════════════ WEEK 2 — Vietnamese greens ═══════════════════════

"2-Mon": {
  ingredients: [
    "1 bó cải làn (Chinese broccoli)",
    "3 tép tỏi",
    "1 quả trứng",
    "1 cup gạo",
    "Dầu hào, xì dầu, đường",
  ],
  steps: [
    "Sơ chế cải làn: tách thân và lá. Cắt thân chéo thành đoạn 5cm.",
    "Chần thân 90 giây, cho lá vào 30 giây cuối. Vớt ra, làm lạnh nhanh dưới vòi nước.",
    "Pha sốt: 1 tbsp dầu hào + 1 tsp xì dầu + ½ tsp đường + 2 tbsp nước.",
    "Đun dầu trong chảo lửa lớn; phi tỏi băm 15 giây; cho cải làn; đổ sốt; xào 60 giây.",
    "Chiên trứng ốp la. Bày cải làn + trứng lên cơm.",
  ],
  tip: "Chần trước là bí quyết giữ rau xanh kiểu nhà hàng — rau hoàn thành xanh tươi thay vì màu xanh lính.",
},
"2-Tue": {
  ingredients: [
    "1 bó rau muống",
    "½ pound (225g) thịt ba chỉ HOẶC tiếp tục dùng đùi gà",
    "1 cup gạo",
    "Chanh, nước mắm, ớt",
  ],
  steps: [
    "Luộc thịt heo trong nước muối + gừng đập dập 25 phút. Giữ lại nước dùng.",
    "Tách rau muống: lấy phần đọt + lá; bỏ thân già. Rửa 3 lần (nhiều cát).",
    "Trong nồi nước đang sôi: thả rau muống 90 giây; vớt ra bằng kẹp. Vắt chanh lên rau.",
    "Thái thịt mỏng ngược thớ.",
    "Pha nước chấm: 2 tbsp nước mắm + 1 tbsp chanh + 1 tsp đường + ớt băm + 1 tbsp nước ấm + ½ tsp tỏi băm.",
    "Bày: cơm, thịt thái lát, rau, nước chấm để bên.",
  ],
  tip: "Nước luộc tối nay (nước rau muống + nước thịt) nêm chút muối CHÍNH LÀ canh — uống kèm như món canh.",
},
"2-Wed": {
  ingredients: [
    "½ pound (225g) thăn ngoại bò hoặc nạc vai, thái mỏng ngược thớ",
    "1 củ hành tây vàng",
    "2 quả cà chua",
    "Tỏi",
    "Cơm",
    "Dầu hào, nước mắm, xì dầu",
  ],
  steps: [
    "Ướp bò: 1 tsp dầu hào + 1 tsp xì dầu + ½ tsp nước mắm + 1 tsp đường + chút tiêu + 1 tsp dầu + tỏi băm. 10 phút.",
    "Thái hành tây thành múi cau. Cắt cà chua thành 8 miếng.",
    "Chảo xào thật nóng. Áp bò một lớp 60 giây, lật 30 giây; vớt ra (vẫn hơi hồng).",
    "Cùng chảo: hành 90 giây, cà chua 60 giây, muối.",
    "Cho bò + nước thịt trở lại. Đảo 30 giây. Bày lên cơm.",
  ],
  tip: "Thái thịt mỏng ngược thớ = mềm. Tìm các đường vân chạy trong thịt; cắt vuông góc.",
},
"2-Thu": {
  ingredients: [
    "3 quả trứng",
    "1 cây hành lá",
    "1 cup gạo",
    "Dưa leo",
    "Hondashi HOẶC bột gà Knorr, xì dầu",
  ],
  steps: [
    "Đánh 3 trứng với ½ cup nước ấm, ½ tsp Hondashi (hoặc ½ tsp bột gà Knorr), ½ tsp xì dầu. Lọc qua rây nếu có (cho mịn hơn).",
    "Đổ vào tô nhỏ; đậy bằng giấy bạc hoặc đĩa.",
    "Đặt tô vào nồi có 2.5cm nước đang sôi nhẹ; đậy nắp nồi. Hấp 12 phút.",
    "Rắc hành lá + rưới xì dầu + dầu mè.",
    "Bày với cơm + dưa leo thái lát.",
  ],
  tip: "Hấp-không-luộc: hơi nước nhẹ đều = trứng mịn. Sôi mạnh = bị rỗ như cao su.",
},
"2-Fri": {
  ingredients: [
    "2 cup cơm nguội (nấu thừa hôm thứ Tư)",
    "Thịt thừa của tuần",
    "2 quả trứng",
    "Cải thìa",
    "Tỏi, hành lá, xì dầu, nước mắm",
  ],
  steps: [
    "Chần nhanh 2 cây cải thìa baby 90 giây; rưới dầu hào.",
    "Đun 2 tbsp dầu trong chảo lửa lớn. Đập trứng, đảo nhanh 30 giây, đẩy sang một bên.",
    "Cho tỏi băm, rồi thịt thừa thái nhỏ. Đảo.",
    "Cho cơm nguội (làm tơi các cục). Đảo cơm trải đều khắp chảo 3 phút.",
    "Nêm: 1 tbsp xì dầu + ½ tsp nước mắm + chút đường + tiêu. Hành lá cuối cùng.",
  ],
  tip: "Cơm nguội ướp lạnh qua đêm = các hạt rời sạch. Cơm mới = bị nhão thành cục. Luôn nấu gấp đôi khi định làm cơm chiên.",
},

// ═══════════════════════ WEEK 3 — Vietnamese classics ═══════════════════════

"3-Mon": {
  ingredients: [
    "¾ pound (340g) thịt ba chỉ thái khối",
    "3 trứng luộc chín (đã bóc vỏ)",
    "1 tbsp đường",
    "Nước dừa (1 cup) hoặc nước",
    "3 tbsp nước mắm",
    "Tỏi, hành tím, tiêu",
    "Cơm",
    "Cải thìa",
  ],
  steps: [
    "Luộc 3 trứng (12 phút từ nước lạnh). Bóc vỏ.",
    "Trong nồi nhỏ: 1 tbsp đường + 1 tsp nước; nấu lửa vừa đến khi caramel màu hổ phách (~3 phút). Đừng để cháy.",
    "Cho thịt ba chỉ + hành tím băm + tỏi; đảo cho ngấm. Cho nước dừa (hoặc nước) vừa ngập thịt.",
    "Cho 3 tbsp nước mắm, ½ tsp tiêu, trứng đã bóc.",
    "Hầm đậy nắp 45 phút, mở nắp 15 phút cuối cho rút sốt thành nước sệt.",
    "Bày lên cơm với cải thìa luộc nhanh.",
  ],
  tip: "Đây là MÓN ăn an ủi của người Việt. Ngon hơn vào ngày 2 và ngày 3. Kế hoạch nấu sẵn Chủ Nhật: nấu nguyên nồi, ăn cả tuần.",
},
"3-Tue": {
  ingredients: [
    "Thịt kho thừa",
    "Cải thìa hoặc cải thảo",
    "Nước hầm thịt heo hoặc gà (hoặc nước + Knorr)",
    "Hành lá, nước mắm",
  ],
  steps: [
    "Hâm nóng thịt kho lửa nhỏ.",
    "Canh: 3 cup nước + 1 tsp Knorr gà + ½ tsp nước mắm + chút bột ngọt, đun sôi.",
    "Cho cải thìa hoặc cải thảo thái; hầm 4 phút. Tắt bếp, hành lá + tiêu.",
    "Bày: cơm + thịt kho lên trên, canh trong tô bên cạnh.",
  ],
  tip: "Quy tắc Việt Nam: bữa nào cũng có món khô + món ướt (canh). Ngay cả những đêm thịt thừa, nấu canh chỉ mất 8 phút.",
},
"3-Wed": {
  ingredients: [
    "2 khúc cá basa hoặc 2 phi lê cá hồi (~225g tổng)",
    "1 tbsp đường",
    "2 tbsp nước mắm",
    "Hành tím, tỏi, hành lá",
    "1 trái ớt (tùy chọn)",
    "Cơm",
    "Dưa leo",
  ],
  steps: [
    "Lau khô cá. Ướp hai mặt với muối + tiêu.",
    "Nồi nhỏ: 1 tbsp đường + 1 tsp nước → caramel hổ phách.",
    "Cho hành tím + tỏi băm; xèo 20 giây.",
    "Đặt cá vào. Cho 2 tbsp nước mắm + ½ cup nước + ớt nếu dùng.",
    "Hầm đậy nắp 12 phút, mở nắp rưới sốt 5 phút.",
    "Rắc hành lá + tiêu vỡ. Bày lên cơm với dưa leo.",
  ],
  tip: "Cá hồi rất hợp ở đây dù không truyền thống. Caramel + nước mắm là phiên bản teriyaki Việt.",
},
"3-Thu": {
  ingredients: [
    "½ pound (225g) thịt heo xay",
    "2 cây sả (hoặc 1 tbsp sả băm sẵn)",
    "Hành tím, tỏi",
    "Nước mắm, đường, tiêu",
    "Cơm",
    "Cà rốt + củ cải để muối nhanh, HOẶC dưa leo",
  ],
  steps: [
    "Đồ chua nhanh: bào ½ củ cà rốt + ¼ củ cải (hoặc 1 quả dưa leo). Trộn với 1 tbsp giấm gạo + 1 tsp đường + chút muối. Để riêng.",
    "Băm phần trắng sả thật nhỏ; trộn với ½ pound thịt heo, 1 tbsp nước mắm, 1 tsp đường, 1 tsp hành tím băm, 1 tép tỏi băm, ½ tsp tiêu.",
    "Vo thành 8 viên dẹt nhỏ (mỏng = chín nhanh).",
    "Áp chảo 1 tbsp dầu lửa vừa-lớn, 3 phút mỗi mặt cho lên màu vàng nâu.",
    "Bày lên cơm với đồ chua. Rưới nước chấm (công thức Tuần 2 thứ Ba).",
  ],
  tip: "Băm sả như băm tỏi — chỉ phần dưới trắng 10cm, thật nhỏ. Cục lớn sẽ dai và khó chịu.",
},
"3-Fri": {
  ingredients: [
    "Bánh phở khô (1 viên)",
    "Nước hầm gà hoặc heo thừa + tăng cường",
    "Bò sirloin thái lát HOẶC gà luộc của tuần",
    "Hành tây, gừng (đốt)",
    "Hồi (tùy chọn)",
    "Quế (tùy chọn)",
    "Hành lá, ngò, chanh, tương ớt sriracha, hoisin",
    "Giá đỗ (tùy chọn)",
  ],
  steps: [
    "Ngâm bánh phở trong nước nóng 25 phút đến khi mềm; chắt nước.",
    "Đốt ½ củ hành tây + 5cm gừng trên lửa hoặc chảo khô đến khi đen.",
    "Trong nồi: 4 cup nước hầm + hành tây gừng đốt + 1 hoa hồi + 1 thanh quế + 1 tbsp nước mắm + ½ tsp đường + 1 tsp Knorr gà. Hầm 12 phút, vớt gia vị.",
    "Thái bò sống mỏng như giấy (cho vào ngăn đông 20 phút trước thì dễ thái).",
    "Trụng bánh phở 30 giây trong nồi nước dùng; cho vào tô. Đặt thịt bò sống lên.",
    "Đổ nước dùng đang sôi để chín thịt. Trang trí: hành lá, ngò, chanh, sriracha + hoisin để bên.",
  ],
  tip: "Phở 30 giây > phở 12 giờ trong 80% trường hợp khi sống một mình. Hành/gừng đốt + Knorr + nước mắm đưa bạn đến 90% cảm giác phở.",
},

// ═══════════════════════ WEEK 4 — Mixed noodle bowls ═══════════════════════

"4-Mon": {
  ingredients: [
    "100g spaghetti",
    "4 tép tỏi",
    "Ớt khô vảy",
    "Ngò tây HOẶC hành lá",
    "Dầu olive, muối, parmesan, chanh",
  ],
  steps: [
    "Luộc pasta trong nước muối THẬT MẶN (vị như nước biển) đến khi còn 1 phút trước thời gian hộp ghi.",
    "Đồng thời: 3 tbsp dầu olive + tỏi thái mỏng vào chảo, lửa nhỏ. Dụ tỏi đến vàng nhạt (4 phút). Tắt bếp cho chút ớt vảy.",
    "Giữ lại 1 cup nước luộc pasta. Chắt nước (đừng rửa).",
    "Cho pasta vào dầu tỏi + ¼ cup nước pasta. Đảo mạnh 60 giây — sốt sẽ kết dính và phủ đều.",
    "Tắt bếp: ngò tây băm, vắt chanh nhiều, rắc parmesan.",
  ],
  tip: "Nước luộc pasta là vàng lỏng — tinh bột trong đó giúp dầu bám vào sợi mì thay vì đọng lại.",
},
"4-Tue": {
  ingredients: [
    "½ pound (225g) thịt nạc vai heo thái mỏng (hoặc sườn)",
    "Ướp: 2 cây sả + 3 tép tỏi + hành tím + 2 tbsp nước mắm + 2 tbsp đường + 1 tbsp xì dầu + 1 tbsp dầu + tiêu",
    "1 gói bún tươi",
    "Xà lách, dưa leo, húng lủi, ngò",
    "Đồ chua cà rốt + củ cải (giấm + đường + muối)",
    "Đậu phộng giã (KP)",
    "Hành phi",
    "Nước chấm (4 tbsp nước mắm + 4 tbsp chanh + 4 tbsp đường + 8 tbsp nước ấm + tỏi băm + ớt)",
  ],
  steps: [
    "Ướp thịt tối thiểu 15 phút (lâu hơn = ngon hơn). Băm phần trắng sả siêu nhỏ.",
    "Luộc bún 4 phút; xả lạnh; ráo. Muối nhanh cà rốt + củ cái bào.",
    "Chảo xào thật nóng. 1 tbsp dầu. Áp thịt một lớp 90 giây/mặt cho caramel. Đừng chen chúc — chia nhiều mẻ.",
    "Bày tô: bún → xà lách + dưa leo + rau thơm xếp quanh → thịt lên trên → đồ chua.",
    "Rưới nước chấm + đậu phộng giã + hành phi. Trộn ngay tại bàn.",
  ],
  tip: "Bún thịt nướng là tô Sài Gòn cho buổi tối thường nhật. Nhiều kết cấu, tự làm, đủ nhẹ để không buồn ngủ. Em trai sẽ xin món này nữa.",
},
"4-Wed": {
  ingredients: [
    "170g mì trứng Tàu khô (sợi mảnh)",
    "½ pound (225g) đùi gà thái mỏng",
    "1 cup giá đỗ",
    "3 cây hành lá cắt khúc 5cm",
    "1 tsp gừng nạo",
    "Sốt: 2 tbsp xì dầu nhạt + 1 tbsp xì dầu đậm + 1 tsp dầu mè + 1 tsp đường + ¼ cup nước hầm gà (nước + Knorr)",
  ],
  steps: [
    "Ướp gà: 1 tsp xì dầu + 1 tsp bột bắp + ½ tsp tiêu + 1 tsp dầu + gừng băm. 5 phút.",
    "Luộc nhanh mì 90 giây (al dente — sẽ chín thêm trong chảo); chắt nước; trộn 1 tsp dầu cho khỏi dính.",
    "Pha sốt trong chén nhỏ.",
    "Chảo nóng bốc khói. 1 tbsp dầu. Trải mì thành lớp phẳng; ép xuống; đừng đảo 90 giây cho đáy vàng + giòn. Lật; thêm 60 giây. Đẩy ra dĩa.",
    "Cùng chảo, 1 tbsp dầu. Áp gà 90 giây; đảo 90 giây cho chín.",
    "Cho phần trắng hành + giá đỗ; đảo 30 giây.",
    "Cho mì lại + đổ sốt; đảo 30 giây cho ngấm. Phần xanh hành lên trên.",
  ],
  tip: "Mì giòn dưới đáy + mềm trên là dấu hiệu Hồng Kông. Bí quyết là đừng động vào khi đã ép xuống — chỉ nghe tiếng xèo nhỏ dần.",
},
"4-Thu": {
  ingredients: [
    "100g spaghetti",
    "60g pancetta hoặc thịt xông khói dày, thái hạt lựu",
    "1 trứng nguyên + 1 lòng đỏ",
    "30g phô mai parmesan bào + thêm",
    "Tiêu đen, muối",
  ],
  steps: [
    "Đánh 1 trứng + 1 lòng đỏ + 30g parm bào + thật nhiều tiêu vỡ trong tô lớn.",
    "Ép mỡ pancetta trong chảo khô, lửa nhỏ-vừa, đến khi mỡ chảy + miếng giòn (5 phút). Tắt bếp.",
    "Luộc spaghetti trong nước muối; giữ lại 1 cup nước; chắt.",
    "Đổ pasta vào chảo pancetta (đã tắt bếp) — đảo cho ngấm mỡ.",
    "Đổ vào tô trứng-phô mai + 3 tbsp nước pasta. Đảo NHANH liên tục 90 giây — sốt mịn sẽ thành hình.",
    "Nếu đặc quá, thêm nước pasta. Rắc thêm parm + tiêu.",
  ],
  tip: "Pasta nóng làm chín trứng thành sốt; nếu chảo nóng quá, sẽ thành trứng bác. Tin vào phương pháp dùng nhiệt dư từ pasta + nước.",
},
"4-Fri": {
  ingredients: [
    "½ pound (225g) bò thái mỏng (kiểu Hàn BBQ ở KP)",
    "1 củ hành tây vàng, thái lát mỏng",
    "Sốt: ¾ cup nước + 1 tsp Hondashi + 3 tbsp xì dầu + 3 tbsp mirin + 1 tbsp đường + 1 tsp gừng nạo",
    "2 cup cơm nấu chín",
    "Hành lá, tùy chọn trứng lòng đào, tùy chọn gừng đỏ ngâm (beni shoga, KP)",
  ],
  steps: [
    "Nấu 2 cup cơm. Thái hành tây mỏng nửa vầng trăng.",
    "Trong chảo: trộn các thành phần sốt + hành tây. Đun sôi; nấu đậy nắp 5 phút cho hành trong và mềm.",
    "Cho bò, tách các lát rời ra. Hầm 3 phút — bò vừa chín tới, không sôi mạnh.",
    "Múc bò + hành + vài thìa sốt lên cơm. Rắc hành lá + trứng lòng đào + gừng ngâm nếu có.",
  ],
  tip: "Gyudon là câu trả lời Nhật cho 'bữa tối rẻ - nhanh - no'. 15 phút là xong. Yoshinoya trong tô — nhưng ngon hơn vì thịt tươi và bạn kiểm soát được vị mặn.",
},

// ═══════════════════════ WEEK 5 — Asian noodles ═══════════════════════

"5-Mon": {
  ingredients: [
    "1 gói Shin Ramyun (hoặc bất kỳ mì cay nào)",
    "1 quả trứng",
    "Cải thìa baby hoặc rau xanh nào đó",
    "Hành lá",
    "Dầu mè, thìa chili crisp",
  ],
  steps: [
    "Đun 2½ cup nước (ít hơn gói ghi — không thì nước dùng nhạt).",
    "Cho gói gia vị + mì. Sau 90 giây, thả 1 quả trứng + cải thìa bổ đôi.",
    "Nấu thêm 90 giây; tắt bếp khi lòng đỏ vẫn mềm.",
    "Múc ra tô. Rắc hành lá thái, ¼ tsp dầu mè, thìa chili crisp.",
  ],
  tip: "Ít nước hơn gói ghi = nước dùng đậm hơn. Trứng vào sống ở phút 90 — lòng đỏ vẫn lòng đào.",
},
"5-Tue": {
  ingredients: [
    "1 gói udon tươi (200g)",
    "Gà luộc thừa HOẶC đùi gà thái lát",
    "Hành lá",
    "1 tsp Hondashi",
    "Xì dầu, mirin (hoặc giấm gạo + đường), trứng (tùy chọn)",
  ],
  steps: [
    "Nước dùng: 2½ cup nước + 1 tsp Hondashi + 1 tbsp xì dầu + 1 tsp đường + ½ tsp muối. Hầm 3 phút.",
    "Nếu dùng gà sống: thái mỏng, hầm trong nước dùng 4 phút cho chín.",
    "Cho udon tươi, hầm 90 giây cho nóng.",
    "Đập trứng lòng đào hoặc lòng đỏ sống vào tô (tùy chọn). Rắc hành lá thái.",
  ],
  tip: "Nước dùng udon Hondashi là công thức tha thứ nhất trong cả kế hoạch — không thể làm hỏng được. Nhớ tỷ lệ: 2½ cup nước + 1 tsp Hondashi + 1 tbsp xì dầu.",
},
"5-Wed": {
  ingredients: [
    "1 gói mì trứng Tàu khô (~170g)",
    "1 đùi gà, thái lát",
    "1 cup rau hỗn hợp (cà rốt, cải thìa, nấm, gì cũng được)",
    "Tỏi, gừng",
    "Xì dầu, dầu hào, dầu mè, đường",
  ],
  steps: [
    "Sốt: 1 tbsp xì dầu + 1 tbsp dầu hào + 1 tsp đường + ½ tsp xì dầu đậm nếu có + 1 tsp dầu mè + ¼ cup nước.",
    "Luộc mì theo gói — thường 3 phút; chắt; trộn 1 tsp dầu để khỏi dính.",
    "Chảo xào thật nóng. 1 tbsp dầu. Áp gà một lớp 90 giây; đảo 60 giây cho chín.",
    "Cho tỏi + gừng băm 20 giây; cho rau, đảo 90 giây.",
    "Cho mì + sốt; đảo 60 giây cho ngấm. Rắc hành lá.",
  ],
  tip: "Xì dầu đậm (dark soy) cho lo mein màu nâu. Nếu không có, món sẽ nhạt màu hơn nhưng vẫn ngon.",
},
"5-Thu": {
  ingredients: [
    "1 gói mì trứng khô",
    "Nước hầm gà thừa HOẶC nước + Knorr",
    "Hoành thánh đông lạnh HOẶC thịt heo thái lát thừa",
    "Cải thìa",
    "Hành lá, hành phi, tiêu trắng",
    "Nước mắm, xì dầu",
  ],
  steps: [
    "Nước dùng: 3 cup nước + 1 tbsp Knorr gà + 1 tsp nước mắm + ½ tsp đường + ¼ tsp tiêu trắng. Hầm.",
    "Nấu 4 hoành thánh đông lạnh trong nước dùng 4 phút (hoặc hầm thịt thừa cho nóng).",
    "Trong nồi khác, luộc mì trứng 3 phút. Chắt, cho vào tô.",
    "Chần nhanh cải thìa trong nước dùng 1 phút.",
    "Đổ nước dùng + hoành thánh + cải thìa lên mì. Rắc hành lá + hành phi.",
  ],
  tip: "Hành phi (lọ nhỏ ở KP, $4) là cách nâng cấp tức thì cho mọi món súp Việt. Đáng giữ trong tủ.",
},
"5-Fri": {
  ingredients: [
    "1 gói Indomie Mi Goreng",
    "1 quả trứng",
    "Dưa leo",
    "Chanh, hành lá, chili crisp tùy chọn",
  ],
  steps: [
    "Luộc mì 3 phút; chắt nước.",
    "Trong nồi đã chắt: đổ tất cả 5 gói gia vị. Cho mì lại, trộn đều.",
    "Trứng ốp la trong chảo khác.",
    "Bày mì, đặt trứng, hành lá, vắt chanh. Dưa leo thái lát bên cạnh.",
  ],
  tip: "Indomie ngon đến mức không thể đùa được. Bộ 5 gói gia vị đáng giá sự kỳ quặc — xì dầu ngọt + dầu ớt + tỏi phi + hành phi + hành bột.",
},

// ═══════════════════════ WEEK 6 — Recap ═══════════════════════

"6-Mon": {
  ingredients: ["Giống Tuần 1 Thứ Hai"],
  steps: ["Xem Tuần 1 Thứ Hai — làm lại từ trí nhớ."],
  tip: "Nếu bạn có thể làm món này mà không cần xem công thức, bạn đã 'gửi tiết kiệm' được một bữa tối ngày thường vững chắc mãi mãi.",
},
"6-Tue": {
  ingredients: [
    "1.5 pound (680g) thịt ba chỉ",
    "5 trứng luộc chín",
    "Caramel + nước mắm + nước dừa như Tuần 3",
  ],
  steps: [
    "Cùng phương pháp như Tuần 3 Thứ Hai — nhưng GẤP ĐÔI công thức.",
    "Để nguội hoàn toàn; cất tủ lạnh. Món hâm rất ngon suốt cuối tuần và Thứ Hai cho khách.",
    "Tối nay: bày lên cơm với rau luộc nhanh.",
  ],
  tip: "Thịt kho giữ 5+ ngày trong tủ lạnh, đông lạnh 1 tháng. Nấu Thứ Ba có nghĩa nó NGON HƠN khi gia đình đến Chủ Nhật/Thứ Hai.",
},
"6-Wed": {
  ingredients: ["Xem Tuần 4 Thứ Sáu (món pesto-tomato)"],
  steps: ["Làm lại từ trí nhớ."],
  tip: "Nhanh + dùng hũ pesto trong tủ lạnh.",
},
"6-Thu": {
  ingredients: [
    "½ pound tôm",
    "1 bó cải làn",
    "Cơm",
    "Tất cả gia vị có sẵn",
  ],
  steps: [
    "Kết hợp kỹ thuật Tuần 1 Thứ Năm (tôm tỏi) + Tuần 2 Thứ Hai (cải làn).",
    "Xào cải làn trước, để ấm. Sau đó tôm.",
    "Bày lên cơm.",
  ],
  tip: "Nấu hai món cùng lúc trên bếp 2 lò là một kỹ năng thực thụ. Đây là bài tập tốt cho tuần đón gia đình.",
},
"6-Fri": {
  ingredients: ["Xem Tuần 1 Thứ Sáu + canh Tuần 3 Thứ Ba"],
  steps: ["Nấu cơm + trứng ốp la + canh đơn giản."],
  tip: "Nhẹ và dễ — giữ sức cho ngày mai đón gia đình ở sân bay và đi chợ cho tuần gia đình.",
},

// ═══════════════════════ WEEK 7 — Family visit ═══════════════════════

"7-Mon": {
  ingredients: [
    "Thịt kho thừa từ Tuần 6",
    "1 bó rau muống",
    "1 trái bí kabocha hoặc bí ngòi nhỏ",
    "Xương heo hoặc nước hầm gà",
    "Tỏi, hành lá",
  ],
  steps: [
    "Hâm thịt kho lửa nhỏ.",
    "Canh bí: 4 cup nước hầm + bí thái khối, hầm 15 phút. Nêm nước mắm + Knorr + chút bột ngọt. Rắc hành lá.",
    "Rau muống xào tỏi: dầu nóng, phi 4 tép tỏi, cho rau muống, ½ tsp muối + 1 tsp nước mắm + ½ tsp đường; đảo 90 giây.",
    "Nấu 3 cup gạo.",
    "Bày tất cả vào tô lớn ở giữa; cơm trong tô riêng từng người.",
  ],
  tip: "Mẹ sẽ cười khi thấy thịt kho đã sẵn sàng đêm đầu tiên. Mùi hương CHÍNH là tuổi thơ.",
},
"7-Tue": {
  ingredients: [
    "3 miếng sườn heo thái mỏng",
    "Sả, tỏi, hành tím",
    "Nước mắm, đường, xì dầu",
    "Nước cốt me HOẶC chanh",
    "Cà chua, dứa hộp, giá đỗ",
    "Cơm",
  ],
  steps: [
    "Ướp sườn: 2 cây sả băm + 3 tép tỏi + hành tím + 2 tbsp nước mắm + 2 tbsp đường + 1 tbsp xì dầu + 1 tbsp dầu + tiêu. 20 phút.",
    "Áp chảo sườn 3 phút mỗi mặt cho caramel. Để nghỉ.",
    "Canh chua: 4 cup nước hầm + 1 tbsp nước cốt me (hoặc 2 tbsp chanh + ½ tsp đường). Cho cà chua + dứa + giá đỗ 60 giây cuối. Nêm nước mắm + đường + Knorr.",
    "Salad dưa leo nhanh: dưa leo thái + 1 tbsp giấm gạo + ½ tsp đường + chút muối + ớt.",
    "Bày tất cả kiểu gia đình.",
  ],
  tip: "Canh chua thật có cá + đậu bắp + bạc hà, nhưng phiên bản 3 nguyên liệu này (cà chua + dứa + giá) là gì mẹ nấu khi mệt. Vẫn ngon.",
},
"7-Wed": {
  ingredients: [
    "1 pound (450g) thăn ngoại bò",
    "1 ớt chuông, 1 hành tây",
    "5 trứng (hấp vân)",
    "1 bó cải thìa lớn hoặc 4 baby",
    "Tỏi, dầu hào, xì dầu, nước mắm",
  ],
  steps: [
    "Ướp bò (công thức Tuần 2 Thứ Tư), tăng tỷ lệ.",
    "Đánh 5 trứng + 1 cup nước ấm + 1 tsp Hondashi + 1 tsp xì dầu. Hấp tô lớn 18 phút đậy nắp.",
    "Xào cải thìa với tỏi + dầu hào.",
    "Xào bò với hành tây + ớt chuông.",
    "Bày 3 món vào 3 tô lớn ở giữa; cơm từng người.",
  ],
  tip: "Bày kiểu gia đình Việt nghĩa là đặt tất cả món ở giữa và để mọi người tự lấy lên cơm. Cảm giác hào phóng.",
},
"7-Thu": {
  ingredients: [
    "3 phi lê cá hồi",
    "Caramel kho như Tuần 3 Thứ Tư (nhân lên)",
    "1 bó cải thảo",
    "Tỏi, hành lá",
  ],
  steps: [
    "Làm caramel + cho cá + kho 15 phút.",
    "Xào cải thảo với tỏi + 1 tbsp nước mắm + ½ tsp đường.",
    "Hâm canh thừa nếu có.",
    "Cơm gia đình + 3 món.",
  ],
  tip: "Cá hồi kho cầu nối giữa cá Tây (mà bố/em trai ăn ở căng tin văn phòng) và vị Việt (mà mẹ thích). Được lòng tất cả.",
},
"7-Fri": {
  ingredients: [
    "1 pound thịt heo xay",
    "1 pound thăn vai heo thái mỏng",
    "Sả, tỏi, hành tím, nước mắm, đường, xì dầu đậm",
    "1 gói bún (rice vermicelli)",
    "Xà lách, dưa leo, húng, ngò, đồ chua cà rốt+củ cải",
    "Chanh, ớt",
  ],
  steps: [
    "Chả: thịt xay + sả băm + hành tím + 1 tbsp nước mắm + 1 tsp đường + tiêu. Vo 12 viên dẹt nhỏ.",
    "Ướp thịt thái: 2 tbsp nước mắm + 2 tbsp đường + 1 tbsp xì dầu đậm + hành tím băm + tỏi + 1 tbsp dầu. 30 phút.",
    "Áp chảo cả hai theo mẻ cho caramel (3 phút/mặt cho chả; 90 giây/mặt cho lát).",
    "Luộc bún theo gói; xả lạnh; ráo.",
    "Đồ chua cà rốt + củ cải nhanh (giấm gạo + đường + muối).",
    "Nước chấm: 4 tbsp nước mắm + 4 tbsp chanh + 4 tbsp đường + 8 tbsp nước ấm + tỏi băm + ớt. Khuấy tan.",
    "Bày: tô đồ chua + thịt nóng + nước chấm ở giữa; bún + xà lách + rau thơm để tự gắp.",
  ],
  tip: "Bún chả là món bạn muốn cho gia đình ăn. Nhiều kết cấu, tự xếp tô, có chuyện trò. Đáng dành thời gian cho món này.",
},

// ═══════════════════════ WEEK 8 — Settling with brother ═══════════════════════

"8-Mon": {
  ingredients: [
    "¾ pound (340g) ribeye hoặc thăn ngoại bò thái mỏng",
    "Xì dầu, đường, dầu mè, tỏi, gừng, lê hoặc táo bào",
    "Kim chi (lọ ở KP) HOẶC dưa leo muối nhanh",
    "2 cup gạo",
    "Hành lá, mè",
  ],
  steps: [
    "Ướp bò: ¼ cup xì dầu + 2 tbsp đường + 1 tbsp dầu mè + 4 tép tỏi + 1 tbsp gừng nạo + ½ trái táo bào + tiêu. 15 phút.",
    "Nấu cơm (2 cup).",
    "Chảo xào thật nóng. Áp bò một lớp theo mẻ (đừng chen). 90 giây/mặt.",
    "Bày lên cơm với kim chi hoặc dưa leo muối. Rắc hành lá + mè.",
  ],
  tip: "Lê châu Á hoặc táo Fuji bào vào ướp là mẹo Hàn Quốc — enzyme phân giải protein.",
},
"8-Tue": {
  ingredients: [
    "200g spaghetti",
    "120g pancetta",
    "2 trứng nguyên + 2 lòng đỏ",
    "60g parmesan",
    "Rau xanh trộn, chanh, dầu olive",
  ],
  steps: [
    "Mở rộng carbonara Tuần 4 Thứ Năm thành 2 phần.",
    "Salad: rau xanh + dầu olive + chanh + muối + parm bào.",
  ],
  tip: "Carbonara hợp với em trai — nhanh, đậm vị, không cần rau cũng cảm giác đầy đủ.",
},
"8-Wed": {
  ingredients: [
    "1 pound (450g) đùi gà có xương",
    "1 củ khoai lang",
    "1 củ hành tây vàng",
    "1 cây sả",
    "1 hộp nhỏ nước cốt dừa",
    "Bột cà ri Việt (cà ri Madras ở KP)",
    "Nước mắm, đường, muối",
    "2 cup gạo",
  ],
  steps: [
    "Ướp gà: 1 tbsp bột cà ri + 1 tbsp nước mắm + 1 tsp đường + sả băm + ½ tsp muối. 15 phút.",
    "Khoai lang + hành tây thái khối.",
    "Phi gà trong 1 tbsp dầu 4 phút/mặt; vớt ra.",
    "Cùng nồi: hành tây 3 phút, khoai lang 2 phút, 1 tbsp bột cà ri 30 giây.",
    "Cho gà lại; thêm nước cốt dừa + 1 cup nước. Hầm 25 phút cho khoai mềm.",
    "Nêm: 1 tsp nước mắm + ½ tsp đường. Bày lên cơm (hoặc với bánh mì).",
  ],
  tip: "Cà ri Việt ngọt và nhẹ hơn cà ri Ấn — sả + dừa nổi bật, không nặng gia vị.",
},
"8-Thu": {
  ingredients: [
    "1 hộp đậu hũ mềm",
    "¼ pound (110g) thịt heo xay",
    "Đậu bản (doubanjiang)",
    "Hạt tiêu Tứ Xuyên (tùy chọn)",
    "Tỏi, gừng, hành lá",
    "Xì dầu, đường, bột bắp",
    "2 cây cải thìa baby",
    "Cơm",
  ],
  steps: [
    "Đậu hũ thái khối 2cm. Chần trong nước muối nóng 5 phút (cho cứng hơn); chắt.",
    "Xào thịt heo trong 1 tbsp dầu cho chín + nâu, đánh tơi.",
    "Cho 1 tbsp đậu bản + tỏi băm + gừng; xèo 30 giây cho đỏ dầu.",
    "Cho 1 cup nước + 1 tbsp xì dầu + ½ tsp đường + đậu hũ. Hầm 4 phút.",
    "Bột năng: 1 tsp bột bắp + 1 tbsp nước; khuấy vào. Hầm 1 phút cho bóng.",
    "Rắc hành lá + tiêu Tứ Xuyên giã (nếu có).",
    "Xào cải thìa ở chảo khác với tỏi + dầu hào.",
  ],
  tip: "Đậu bản Doubanjiang là linh hồn mapo. KP có Pixian Doubanjiang — đó là loại đúng. Một thìa cũng tăng độ đậm cho mọi món Tứ Xuyên.",
},
"8-Fri": {
  ingredients: ["Xem Tuần 3 Thứ Sáu nhưng nhân đôi. Hũ phở Quốc Việt cũng được lúc kẹt."],
  steps: ["Tăng phần gấp đôi. Tùy chọn dùng hũ phở."],
  tip: "Hũ phở Quốc Việt ngon đáng kinh ngạc so với cái giá. Không xấu hổ khi dùng vào những thứ Sáu mệt.",
},

// ═══════════════════════ WEEK 9 — Japanese ═══════════════════════

"9-Mon": {
  ingredients: [
    "2 ức gà (hoặc đùi)",
    "Bột Panko",
    "Bột mì, 1 trứng",
    "Tonkatsu sauce (Bull-Dog ở KP)",
    "½ bắp cải xanh",
    "Chanh, cơm",
  ],
  steps: [
    "Đập gà cho đều dày 1.3cm. Muối + tiêu.",
    "Lăn 3 bước: bột mì → trứng đánh → panko. Ấn panko cho chắc.",
    "Đun ½ inch dầu trong chảo, ~170°C (panko thả vào sẽ xèo ngay). Chiên 3 phút/mặt cho vàng đậm.",
    "Để ráo trên giấy ăn. Thái sợi.",
    "Bào bắp cải mỏng như giấy (dùng dao). Bày với gà + cơm + tonkatsu sauce + chanh.",
  ],
  tip: "Bắp cải bào mỏng như giấy có vị khác hoàn toàn so với thái thô. Đáng công dao.",
},
"9-Tue": {
  ingredients: [
    "2 phi lê cá hồi",
    "Xì dầu, mirin, sake (hoặc giấm gạo + đường), đường",
    "1 bó cải bó xôi",
    "Mè rang giã, đường, xì dầu",
    "Cơm",
  ],
  steps: [
    "Lau khô cá hồi. Áp chảo da xuống 4 phút, lật 2 phút.",
    "Cùng chảo, lửa nhỏ: ¼ cup xì dầu + 3 tbsp mirin + 2 tbsp đường; rút 90 giây thành sốt sánh.",
    "Phủ sốt lên cá, nhúng 3 lần.",
    "Gomaae: chần cải bó xôi 60 giây; vắt khô; thái. Trộn với 2 tbsp mè giã + 1 tbsp xì dầu + 1 tsp đường.",
    "Bày dĩa.",
  ],
  tip: "Sốt teriyaki thật = xì dầu + mirin + đường rút lại. Loại đóng chai cũng được nhưng tự làm chỉ mất 90 giây.",
},
"9-Wed": {
  ingredients: [
    "2 đùi gà phi lê, thái lát",
    "1 củ hành tây vàng, thái lát",
    "4 trứng (đánh nhẹ, vừa thôi)",
    "Dashi (1 cup) — nước + 1 tsp Hondashi",
    "2 tbsp xì dầu + 2 tbsp mirin + 1 tsp đường",
    "Hành lá, cơm",
  ],
  steps: [
    "Nấu 2 cup gạo. Thái hành tây.",
    "Trong chảo: dashi + xì dầu + mirin + đường + hành tây. Hầm 4 phút cho hành mềm.",
    "Cho gà, hầm 5 phút cho chín.",
    "Đổ trứng đã đánh thành dòng mỏng lên trên. Đậy nắp; nấu 90 giây — trứng vừa đông, vẫn bóng.",
    "Trượt lên cơm nóng trong tô. Rắc hành lá.",
  ],
  tip: "Đừng đánh trứng kỹ — nên có vết mềm chưa kết. Nhiệt dư sẽ làm chín.",
},
"9-Thu": {
  ingredients: [
    "2 gói mì ramen tươi (KP)",
    "Đùi gà thừa hoặc lát thịt nguội/xông khói làm 'chashu' tắt",
    "Hondashi hoặc nước hầm gà",
    "Xì dầu, mirin, dầu mè",
    "1 tờ rong biển nori",
    "Hành lá, trứng lòng đào (6½ phút trong nước sôi)",
  ],
  steps: [
    "Trứng lòng đào: 6½ phút trong nước sôi sẵn. Ngâm đá. Bóc. Bổ đôi.",
    "Tare (gia vị): 3 tbsp xì dầu + 1 tbsp mirin + 1 tsp dầu mè + ½ tsp đường ở mỗi tô.",
    "Nước dùng: 4 cup nước + 2 tsp Hondashi + 1 tsp Knorr gà; hầm 5 phút.",
    "Luộc mì 90 giây; chắt.",
    "Đổ nước dùng lên tare ở mỗi tô. Cho mì, thịt thái, trứng nửa, hành lá, tờ nori.",
  ],
  tip: "'Tare' (gia vị cô đặc) ở đáy tô là nền vị thật của ramen. Nước dùng chủ yếu là phương tiện chuyển muối.",
},
"9-Fri": {
  ingredients: [
    "2 gói udon tươi",
    "½ pound (225g) thịt heo thái lát (hoặc bò)",
    "1 ớt chuông, ½ hành tây, 1 cup bắp cải",
    "Tỏi",
    "Xì dầu, mirin, dầu hào, Worcestershire (hoặc xì dầu thêm)",
  ],
  steps: [
    "Sốt: 2 tbsp xì dầu + 2 tbsp mirin + 1 tbsp dầu hào + 1 tbsp Worcestershire + 1 tsp đường.",
    "Xào thịt heo trong dầu nóng 2 phút; vớt ra.",
    "Cùng chảo: tỏi 15 giây, hành tây 90 giây, ớt chuông 60 giây, bắp cải 90 giây.",
    "Quay vi sóng udon 30 giây cho rời; cho vào chảo.",
    "Cho thịt lại + sốt; đảo mạnh 90 giây. Bày dĩa.",
  ],
  tip: "Yaki udon vs. yakisoba: cùng món, mì khác. Yaki udon dai hơn và có lẽ ngon hơn.",
},

// ═══════════════════════ WEEK 10 — Vietnamese deep cuts ═══════════════════════

"10-Mon": {
  ingredients: [
    "¾ pound (340g) thăn ngoại hoặc bò flank, thái mỏng",
    "Sả, tỏi, hành tím, nước mắm, đường, dầu hào",
    "Bún (rice vermicelli)",
    "Xà lách, dưa leo, rau thơm (húng, ngò)",
    "Đồ chua cà rốt + củ cải",
    "Đậu phộng giã (KP)",
    "Hành phi",
    "Nước chấm",
  ],
  steps: [
    "Ướp bò: 1 tbsp nước mắm + 1 tbsp đường + 1 tbsp dầu hào + 1 tsp xì dầu đậm + sả băm (1 cây) + 3 tép tỏi + hành tím + 1 tbsp dầu. 15 phút.",
    "Luộc bún 4 phút; xả lạnh; ráo.",
    "Muối nhanh cà rốt + củ cải.",
    "Chảo bốc khói. Áp bò một lớp 60 giây, lật 30 giây. Vớt ra (vẫn hơi hồng giữa).",
    "Tô: bún dưới đáy, xà lách + dưa leo + rau thơm xếp quanh, bò lên trên, đậu phộng + hành phi, rưới nước chấm.",
  ],
  tip: "Bún bò Nam Bộ là món bạn gọi ở quán Việt khi không muốn ăn súp. Tự làm tô, tươi, nhanh. Em trai sẽ mê.",
},
"10-Tue": {
  ingredients: ["Xem Tuần 3 Thứ Tư — nhân đôi. Dùng cá basa nếu tìm thấy ở KP."],
  steps: ["Giống Tuần 3 Thứ Tư, mở rộng thành 2 phần, kèm rau muống xào."],
  tip: "Cá kho ngày 2 còn ngon hơn. Nấu dư.",
},
"10-Wed": {
  ingredients: [
    "2 đùi gà có xương HOẶC đùi gà tỏi",
    "1 cup gạo jasmine",
    "1 inch (2.5cm) gừng",
    "Hành lá, ngò",
    "Nước mắm, tiêu trắng, hành phi",
    "Chanh, ớt",
  ],
  steps: [
    "Rang 1 cup gạo trong nồi khô 2 phút cho thơm bùi.",
    "Cho 8 cup nước + gà + gừng đập + 1 tsp muối. Hầm đậy 35 phút, thỉnh thoảng đảo.",
    "Vớt gà ra; xé thịt khỏi xương; cho lại vào nồi.",
    "Nêm: 2 tbsp nước mắm + ½ tsp Knorr + ¼ tsp tiêu trắng.",
    "Múc tô. Rắc hành lá, ngò, hành phi, chanh, ớt.",
  ],
  tip: "Cháo là món Việt khi ốm nhưng cũng là món ngon thật vào ngày bình thường. Rang gạo trước tạo vị sâu hơn.",
},
"10-Thu": {
  ingredients: [
    "1 bó rau muống",
    "2 sườn heo mỏng",
    "Sả, tỏi, nước mắm, đường, dầu hào",
  ],
  steps: [
    "Ướp sườn (công thức Tuần 7 Thứ Ba).",
    "Xào rau muống với 4 tép tỏi + nước mắm.",
    "Áp chảo sườn 3 phút/mặt.",
    "Bày lên cơm với sườn + rau.",
  ],
  tip: "Hai món + cơm = bữa Việt đơn giản nhất. Bạn đã sẵn sàng cho điều này không cần xem công thức rồi.",
},
"10-Fri": {
  ingredients: [
    "2 ổ bánh mì baguette nhỏ (Whole Foods)",
    "Pâté Việt (lon nhỏ ở KP) HOẶC liverwurst",
    "Thịt nguội + giò lụa (hoặc chỉ thịt nguội)",
    "Mayo (Kewpie là lý tưởng)",
    "Đồ chua cà rốt+củ cải (vẫn còn từ Thứ Hai)",
    "Ngò, ớt jalapeño, dưa leo",
    "Maggi",
  ],
  steps: [
    "Nướng baguette nhanh trong chảo khô hoặc lò.",
    "Cắt ngang; phết pâté ở dưới + Kewpie mayo ở trên.",
    "Xếp: thịt nguội → đồ chua → dưa leo → ngò → jalapeño thái lát.",
    "Rưới Maggi vào trong. Đóng lại. Ăn.",
  ],
  tip: "Pâté Việt đóng lon ($3 ở KP) là bí mật. Bánh mì + pâté + Maggi + đồ chua là phương trình thiêng liêng của bánh mì.",
},

// ═══════════════════════ WEEK 11 — Pasta level-up ═══════════════════════

"11-Mon": {
  ingredients: [
    "¾ pound (340g) thịt bò xay (hoặc bò+heo)",
    "1 cà rốt, 1 cần tây, ½ hành tây (soffritto)",
    "Tỏi",
    "1 cup sữa tươi nguyên kem",
    "1 cup cà chua nghiền",
    "Vỏ phô mai parmesan",
    "Pasta",
    "Dầu olive, bơ, muối, tiêu, parm",
  ],
  steps: [
    "Băm cà rốt + cần tây + hành tây THẬT NHỎ. Xào trong dầu olive + bơ, lửa nhỏ, 8 phút cho mềm và ngọt.",
    "Cho thịt xay; xào nâu 5 phút, đánh tơi.",
    "Cho 1 cup sữa; hầm 10 phút cho bay hơi.",
    "Cho 1 cup cà chua + vỏ parm + chút muối; hầm 20 phút lửa nhỏ (nắp hé).",
    "Luộc pasta trong nước muối; chắt giữ nước.",
    "Trộn vào sốt + chút nước pasta + bơ + parm.",
  ],
  tip: "Bolognese thật có sữa (nấu trước cà chua) — cho thịt cảm giác mềm và ngậy. Đừng bỏ qua.",
},
"11-Tue": {
  ingredients: [
    "1 ức gà, thái mỏng",
    "200g pasta (linguine/penne)",
    "1 quả chanh (vỏ + nước cốt)",
    "½ cup heavy cream",
    "Tỏi, parm, ngò tây",
    "Bơ, muối, tiêu",
  ],
  steps: [
    "Muối lát gà. Áp chảo trong bơ + dầu lửa lớn 90 giây/mặt; vớt ra.",
    "Cùng chảo: tỏi băm 20 giây; cream + vỏ chanh + ¼ cup nước pasta + ½ tsp muối; hầm 3 phút.",
    "Luộc pasta trong nước muối; chắt giữ nước.",
    "Trộn pasta vào sốt + cho gà lại. Tắt bếp: nước cốt chanh + parm + ngò tây.",
  ],
  tip: "Vỏ chanh TRƯỚC kem + nước cốt chanh SAU. Nhiệt giết hương cam quýt; vỏ cho hương hoa, nước cốt cho axit.",
},
"11-Wed": {
  ingredients: [
    "200g penne hoặc rigatoni",
    "4 tbsp bơ",
    "Lá xô thơm tươi (gói nhỏ)",
    "60g prosciutto xé",
    "Parmesan, chanh, muối, tiêu",
  ],
  steps: [
    "Luộc pasta.",
    "Phi prosciutto xé trong chảo khô 3 phút cho giòn; vớt ra.",
    "Cùng chảo: 4 tbsp bơ + 8 lá xô thơm lửa vừa. Lắc nhẹ 4 phút cho bơ thơm bùi + có vết nâu vàng.",
    "Chắt pasta giữ ½ cup nước; trộn vào bơ nâu + 3 tbsp nước pasta + nhiều parm + vắt chanh.",
    "Rắc prosciutto giòn lên trên.",
  ],
  tip: "Bơ nâu là cách nâng cấp ít được đánh giá đúng. Rút vị sâu như cà phê đặc từ chất rắn sữa trong 4 phút.",
},
"11-Thu": {
  ingredients: [
    "200g spaghetti",
    "3 phi lê cá cơm trong dầu",
    "2 tbsp nụ bạch hoa (capers)",
    "½ cup ô liu (Kalamata)",
    "1 hộp cà chua nghiền",
    "Tỏi, ớt vảy, ngò tây",
    "Dầu olive",
  ],
  steps: [
    "Luộc pasta trong nước muối.",
    "Chảo: dầu olive + tỏi thái + cá cơm thái + ớt. Xèo cho cá cơm tan (90 giây).",
    "Cho capers + ô liu + cà chua; hầm 8 phút.",
    "Trộn pasta vào sốt + chút nước pasta. Rắc ngò tây. KHÔNG parm (người Ý nhăn mặt — nhưng cứ thêm nếu muốn).",
  ],
  tip: "Cá cơm trong sốt pasta không có vị tanh — chúng tan thành umami mặn thuần khiết. Đừng bỏ qua.",
},
"11-Fri": {
  ingredients: [
    "200g spaghetti hoặc tonnarelli",
    "100g pecorino romano (hoặc 50/50 pecorino + parm)",
    "Nhiều tiêu đen vỡ tươi",
    "Muối",
  ],
  steps: [
    "Luộc pasta trong nước muối.",
    "Rang 1 tbsp tiêu vỡ trong chảo khô 60 giây.",
    "Cho ½ cup nước pasta vào chảo; hầm.",
    "Khi pasta còn 1 phút, dùng kẹp chuyển sang chảo.",
    "Tắt bếp: nắm pecorino bào, đảo mạnh. Thêm nước pasta nếu cần. Sốt phải bóng và bám sợi.",
    "Bày dĩa với pecorino + tiêu thêm.",
  ],
  tip: "Cacio e pepe thất bại khi cho phô mai vào chảo đang sôi (sẽ vón). Tắt bếp trước. Kiên nhẫn + đảo = phép lạ kem từ 3 nguyên liệu.",
},

// ═══════════════════════ WEEK 12 — Chinese ═══════════════════════

"12-Mon": {
  ingredients: [
    "4 trứng",
    "3 cà chua",
    "Hành lá",
    "Đường, muối, xì dầu, dầu mè",
    "Cơm",
  ],
  steps: [
    "Cà chua thái khối. Đánh trứng với chút muối.",
    "Chảo thật nóng, 2 tbsp dầu. Đổ trứng, đảo 30 giây, để riêng khi vẫn còn ướt.",
    "Cùng chảo, 1 tbsp dầu. Cà chua + 1 tsp đường + ½ tsp muối; nấu 4 phút cho vỡ.",
    "Cho trứng lại; đảo 30 giây. Rưới 1 tsp xì dầu + dầu mè. Rắc hành lá.",
    "Bày lên cơm.",
  ],
  tip: "Đây là bữa 'mệt và nghèo' của Trung Quốc — và bằng cách nào đó cũng là một trong những thứ thỏa mãn nhất bạn từng ăn.",
},
"12-Tue": {
  ingredients: [
    "¾ pound (340g) cừu xay hoặc bò thái mỏng",
    "1 hành tây, 1 ớt chuông",
    "1 tbsp thì là xay + 1 tsp hạt thì là nguyên",
    "Ớt vảy",
    "Xì dầu, dầu hào, đường",
    "Tỏi, hành lá",
    "Cơm + dưa leo",
  ],
  steps: [
    "Áp thịt trong dầu nóng 3 phút cho nâu.",
    "Cho hành tây + ớt chuông; đảo 2 phút.",
    "Cho 1 tbsp thì là + 1 tsp hạt thì là + 1 tsp ớt vảy + tỏi băm; đảo 30 giây.",
    "Sốt: 1 tbsp xì dầu + 1 tbsp dầu hào + ½ tsp đường + 2 tbsp nước. Đổ vào; đảo 30 giây.",
    "Rắc hành lá. Bày lên cơm với dưa leo.",
  ],
  tip: "Hạt thì là nguyên VÀ thì là xay cùng nhau = vị Tân Cương sâu. Hạt cho giòn + nổ; xay cho nền.",
},
"12-Wed": {
  ingredients: [
    "½ pound tôm",
    "1 gói mì trứng khô",
    "1 cup rau hỗn hợp (đậu Hà Lan, cà rốt, nấm)",
    "Tỏi, gừng",
    "Xì dầu, dầu hào, dầu mè, đường",
  ],
  steps: [
    "Sốt: 2 tbsp xì dầu + 2 tbsp dầu hào + 1 tsp đường + 1 tsp dầu mè + ¼ cup nước.",
    "Luộc mì 3 phút; chắt; trộn 1 tsp dầu.",
    "Chảo nóng. 1 tbsp dầu. Áp tôm 90 giây/mặt; vớt ra.",
    "Cùng chảo: tỏi + gừng 20 giây; rau, đảo 90 giây.",
    "Cho mì + sốt; đảo. Cho tôm lại. Bày dĩa.",
  ],
  tip: "Lo mein là ngựa tải. Khi đã có công thức sốt (2 xì dầu + 2 dầu hào + 1 đường + 1 mè), bạn có thể đổi đạm + rau vô hạn.",
},
"12-Thu": {
  ingredients: [
    "¾ pound (340g) thăn ngoại bò thái mỏng",
    "1 ớt chuông, 1 hành tây",
    "Tỏi, gừng",
    "Tiêu đen (NHIỀU, vỡ tươi)",
    "Xì dầu, dầu hào, xì dầu đậm, đường, bột bắp",
    "Cơm",
  ],
  steps: [
    "Ướp bò: 1 tsp xì dầu + 1 tsp bột bắp + 1 tsp dầu + ½ tsp tiêu. 10 phút.",
    "Sốt: 2 tbsp xì dầu + 1 tbsp dầu hào + 1 tsp xì dầu đậm + 1 tsp đường + 1 tbsp tiêu vỡ + ¼ cup nước.",
    "Chảo bốc khói. Áp bò 90 giây, vớt ra hồng.",
    "Hành tây + ớt 90 giây. Tỏi + gừng 20 giây.",
    "Cho bò lại + sốt; đảo 30 giây cho bóng.",
    "Bày lên cơm.",
  ],
  tip: "Bò xào tiêu đen ở quán Trung Quốc Mỹ rất ngon — và 90% khác biệt chỉ là TIÊU NHIỀU HƠN bạn nghĩ là hợp lý.",
},
"12-Fri": {
  ingredients: [
    "3 trứng",
    "4 cup nước hầm gà (nước + 2 tsp Knorr)",
    "Bột bắp, xì dầu, tiêu trắng, dầu mè",
    "Hành lá",
    "1 bánh hành đông lạnh",
    "Cơm để ăn kèm",
  ],
  steps: [
    "Áp chảo bánh hành theo gói (5 phút).",
    "Canh: đun sôi nước hầm + 1 tsp xì dầu + ¼ tsp tiêu trắng + ½ tsp đường + 1 tsp dầu mè.",
    "Bột năng: 1 tbsp bột bắp + 2 tbsp nước; khuấy vào, hầm 60 giây cho đặc.",
    "Tắt bếp. Đánh trứng trong cốc đong, rưới thành dòng mỏng trong khi khuấy nhẹ bằng đũa (tạo dải 'trứng vân').",
    "Rắc hành lá. Bày với bánh hành thái lát.",
  ],
  tip: "Tắt bếp TRƯỚC khi rưới trứng, rưới chậm trong khi khuấy một lần. Canh sôi = trứng vón cục. Tắt bếp + dòng mỏng = dải vân.",
},

// ═══════════════════════ WEEK 13 — Comfort + cookout ═══════════════════════

"13-Mon": {
  ingredients: [
    "1 pound (450g) thịt bò xay (80/20)",
    "Bánh mì brioche hoặc khoai tây",
    "Lát phô mai cheddar",
    "Dưa chua",
    "Xà lách iceberg, cà chua",
    "Sốt đặc biệt: mayo + ketchup + nước dưa chua + paprika xông khói",
    "Khoai tây chiên đông lạnh",
    "½ bắp cải cho slaw, giấm, đường, muối",
  ],
  steps: [
    "Lò 220°C cho khoai chiên; nướng 18 phút lật một lần.",
    "Slaw: bào bắp cải; trộn với 2 tbsp giấm gạo + 1 tsp đường + ½ tsp muối + 1 tbsp mayo.",
    "Vo 4 viên thịt bò lỏng 110g (đừng nhồi quá). Muối + tiêu.",
    "Chảo inox bốc khói. Đặt viên; ÉP DẸT bằng spatula ngay. Muối lại. Nấu 90 giây — đừng động.",
    "Lật; cho phô mai lên; phết bơ; 60 giây.",
    "Nướng nhẹ bánh. Xếp: bánh + sốt + xà lách + thịt + dưa chua + cà chua + bánh trên.",
  ],
  tip: "Việc ép DẸT phải xảy ra trong 30 giây đầu khi viên còn sống. Sau đó, vỏ giòn đã hình thành và ép thêm chỉ làm khô.",
},
"13-Tue": {
  ingredients: [
    "3 cup cơm nguội",
    "¼ pound (110g) tôm (nhỏ, đã bóc)",
    "¼ pound (110g) thịt nguội thái khối hoặc xá xíu (KP)",
    "3 trứng",
    "½ cup đậu Hà Lan đông lạnh",
    "Tỏi, hành lá, xì dầu, nước mắm, tiêu trắng, dầu mè",
  ],
  steps: [
    "Nấu 1.5 cup cơm tối hôm trước; cất tủ lạnh.",
    "Chảo thật nóng. 2 tbsp dầu. Đảo trứng 30 giây, để riêng.",
    "Cùng chảo: tôm 90 giây cho hồng; thịt nguội 30 giây; đậu 30 giây.",
    "Cho cơm nguội; trải + đảo 3 phút, làm tơi cục.",
    "Cho trứng lại. Nêm: 1 tbsp xì dầu + ½ tsp nước mắm + ¼ tsp tiêu trắng + ½ tsp dầu mè. Đảo.",
    "Hành lá cuối.",
  ],
  tip: "Cơm chiên Dương Châu là món thử cho đầu bếp Trung Quốc. Mỗi hạt rời + bóng + đậm. Không khó, chỉ cụ thể: cơm nguội, chảo nóng, nhanh.",
},
"13-Wed": {
  ingredients: [
    "1 pound (450g) gân hoặc nạm bò thái khối",
    "1 cà rốt lớn",
    "1 hành tây",
    "Sả + hồi + lá nguyệt quế + thanh quế",
    "Tomato paste, nước mắm, đường, bột cà ri",
    "Nước dừa (1 cup)",
    "Bánh mì HOẶC cơm",
  ],
  steps: [
    "Ướp bò: 1 tbsp nước mắm + 1 tsp đường + 1 tbsp bột cà ri + 1 tbsp tomato paste + sả băm + tỏi. 20 phút.",
    "Phi bò trong dầu, từng mẻ. Vớt ra.",
    "Cùng nồi: hành tây thái 4 phút; hồi + nguyệt quế + quế 30 giây.",
    "Cho bò lại + 3 cup nước + 1 cup nước dừa + 1 tbsp tomato paste + 1 tsp muối. Hầm đậy 50 phút.",
    "Cho cà rốt thái 20 phút cuối.",
    "Bày lên cơm hoặc với bánh mì để chấm.",
  ],
  tip: "Bò kho là câu trả lời Việt cho beef bourguignon. Ngon hơn ngày sau. Cũng làm thành tô bún cực ngon nếu còn dư + bún.",
},
"13-Thu": {
  ingredients: [
    "1 gói há cảo đông lạnh (KP)",
    "Xì dầu, giấm gạo, chili crisp, dầu mè, hành lá",
    "1 dưa leo",
  ],
  steps: [
    "Salad dưa leo đập: đập dưa leo bằng cạnh dao, thái. Trộn với 1 tbsp giấm gạo + ½ tsp đường + ½ tsp muối + 1 tsp dầu mè + 1 tsp chili crisp + tỏi băm. 10 phút trong tủ lạnh.",
    "Chảo: 1 tbsp dầu lửa vừa-lớn. Đặt há cảo mặt phẳng xuống; chiên 2 phút cho vàng.",
    "Cho ⅓ cup nước + đậy nắp; hấp 5 phút.",
    "Mở nắp; thêm 2 phút cho nước cạn và đáy giòn lại.",
    "Chấm: 2 tbsp xì dầu + 1 tbsp giấm gạo + 1 tsp chili crisp + hành lá.",
  ],
  tip: "Đập dưa leo thay vì thái tạo cạnh răng cưa giữ sốt. Khác biệt thật.",
},
"13-Fri": {
  ingredients: [
    "2 phi lê cá hồi",
    "1 tbsp miso trắng + 1 tbsp mirin + 1 tbsp xì dầu + 1 tsp đường + 1 tsp dầu mè",
    "4 cây cải thìa baby bổ đôi",
    "Dầu mè, cơm, hành lá",
  ],
  steps: [
    "Lò 220°C.",
    "Đánh miso + mirin + xì dầu + đường. Phết một nửa lên cá hồi (da ở dưới, da xuống khay).",
    "Trộn cải thìa với dầu mè + muối; xếp quanh cá.",
    "Nướng 12 phút. Phết phần sốt còn lại lên cá 2 phút cuối.",
    "Bày với cơm.",
  ],
  tip: "Bữa tối khay nướng + cuộc sống bếp cảm ứng: lò là bạn của bạn. Cho phép nấu 2 thứ trong khi không làm gì.",
},

// ═══════════════════════ WEEK 14 — Korean + Thai sampler ═══════════════════════

"14-Mon": {
  ingredients: [
    "¾ pound (340g) thịt ba chỉ heo thái mỏng",
    "Gochujang, xì dầu, đường, dầu mè, tỏi, gừng",
    "1 hành tây",
    "1 cà rốt, thái sợi",
    "1 cup cải bó xôi",
    "2 trứng ốp la",
    "Cơm, mè",
  ],
  steps: [
    "Ướp heo: 2 tbsp gochujang + 1 tbsp xì dầu + 1 tbsp đường + 1 tsp dầu mè + 3 tép tỏi + 1 tsp gừng. 15 phút.",
    "Nấu cơm. Chần cải bó xôi 30 giây; vắt; trộn dầu mè + muối + mè.",
    "Xào cà rốt trong 1 tsp dầu 2 phút, nêm muối.",
    "Áp heo trong chảo nóng 3 phút; cho hành tây 2 phút cho heo caramel.",
    "Tô: cơm + heo + cà rốt + cải bó xôi + trứng ốp la trên cùng. Mè, rưới dầu mè.",
  ],
  tip: "Bibimbap chỉ là 'trộn + ăn lên cơm'. Các thành phần rau giữ riêng nên đồ thừa hâm tốt.",
},
"14-Tue": {
  ingredients: [
    "¾ pound (340g) gà xay (hoặc đùi, băm)",
    "Húng quế Thái HOẶC húng quế Ý",
    "5 tép tỏi + 2 ớt Thái (hoặc jalapeño)",
    "Dầu hào, xì dầu, xì dầu đậm, nước mắm, đường",
    "2 trứng",
    "Cơm",
  ],
  steps: [
    "Nấu cơm.",
    "Giã tỏi + ớt trong tô bằng cạnh dao (hoặc cối giã). Phải thành hỗn hợp thô.",
    "Sốt: 1 tbsp dầu hào + 1 tbsp xì dầu + 1 tsp xì dầu đậm + 1 tbsp nước mắm + 1 tsp đường + 1 tbsp nước.",
    "Chảo xào thật nóng. 2 tbsp dầu. Hỗn hợp tỏi-ớt 15 giây.",
    "Cho gà, đánh tơi + đảo 3 phút cho chín.",
    "Cho sốt; đảo 30 giây.",
    "Tắt bếp: nắm húng quế (sẽ héo).",
    "Chiên giòn 2 trứng (nhiều dầu, mép phồng rộp).",
    "Bày: cơm + gà + trứng giòn lên trên.",
  ],
  tip: "Pad krapow là tương đương Thái của bữa tối an ủi. Mép giòn của trứng ốp la là không thể thương lượng.",
},
"14-Wed": {
  ingredients: [
    "1.5 cup kim chi lên men kỹ (càng cũ càng ngon)",
    "¼ pound (110g) thịt ba chỉ, thái lát",
    "1 hộp đậu hũ",
    "1 hành tây",
    "Gochujang, gochugaru (ớt vảy Hàn), tỏi",
    "Dầu mè, xì dầu",
    "Hành lá",
    "Cơm",
  ],
  steps: [
    "Xào ba chỉ trong 1 tsp dầu mè 3 phút cho mỡ ra.",
    "Cho kim chi (cả nước) + 1 tbsp gochujang + 1 tsp gochugaru + hành tây thái + tỏi. Đảo 3 phút.",
    "Cho 3 cup nước + 1 tsp xì dầu. Hầm 15 phút.",
    "Cho đậu hũ thái khối; hầm 5 phút.",
    "Rắc hành lá. Bày với cơm.",
  ],
  tip: "Kim chi cũ và chua (3+ tháng trong tủ) làm jjigae NGON NHẤT. Kim chi mới quá giòn và chưa đủ chua. KP bán 'kim chi ủ kỹ' riêng.",
},
"14-Thu": {
  ingredients: [
    "1 pound (450g) đùi gà thái khối",
    "1 hộp nước cốt dừa",
    "2 tbsp tương cà ri đỏ (Maesri)",
    "1 ớt chuông, 1 bí ngòi, 1 cà tím nhỏ",
    "Nước mắm, đường, chanh, húng quế Thái",
    "Cơm",
  ],
  steps: [
    "Mở hộp nước cốt dừa; lấy phần đặc trên cùng vào nồi, hầm 4 phút cho dầu tách.",
    "Cho tương cà ri; chiên 90 giây cho thơm.",
    "Cho gà; đảo 3 phút.",
    "Cho phần nước cốt dừa còn lại + ½ cup nước + 1 tbsp nước mắm + 1 tbsp đường.",
    "Cho ớt chuông + bí ngòi + cà tím; hầm 12 phút cho rau mềm.",
    "Tắt bếp: nước cốt chanh + húng quế. Bày lên cơm.",
  ],
  tip: "Tương cà ri đỏ Maesri (lon 4 oz, $1.50 ở KP) là bí mật — tốt hơn các lọ lớn. Chiên tương trong kem dừa trước là bước then chốt.",
},
"14-Fri": {
  ingredients: [
    "Cơm thừa + thịt thừa + rau thừa",
    "Trứng",
    "Kim chi",
    "Dầu mè + mè + xì dầu + chili crisp",
  ],
  steps: [
    "Hâm cơm bằng vi sóng. Cho thịt thừa + trứng ốp la + kim chi lên trên.",
    "Rưới dầu mè + xì dầu + chili crisp. Trộn và ăn.",
  ],
  tip: "Thứ Sáu là ngày tô đồ thừa. Dùng bất cứ gì có trong tủ lạnh. Công thức dầu-mè-và-trứng làm mọi thứ vị ngon hài hòa.",
},

// ═══════════════════════ WEEK 15 — Brother's last week ═══════════════════════

"15-Mon": { ingredients: ["Xem Tuần 7 Thứ Sáu — mở rộng 2 phần"], steps: ["Lặp lại Tuần 7 Thứ Sáu ở mức 2 phần."], tip: "Chắc em trai đòi món này lại. Bún chả là món tuyệt." },
"15-Tue": { ingredients: ["Xem Tuần 11 Thứ Hai"], steps: ["Lặp lại Tuần 11 Thứ Hai."], tip: "Bạn đã làm món này rồi — làm không cần xem công thức." },
"15-Wed": { ingredients: ["Xem Tuần 14 Thứ Năm"], steps: ["Lặp lại với rau nào đẹp ở WF."], tip: "Đến giờ bạn thuộc kỹ thuật rồi." },
"15-Thu": { ingredients: ["Xem Tuần 3 Thứ Sáu / Tuần 9 Thứ Hai"], steps: ["Nấu phở, đúng cách, với tất cả rau thơm và đồ ăn kèm trên bàn."], tip: "Phở cuối cùng với em trai — làm cho thật đẹp. Bày rau thơm và chanh trên đĩa riêng." },
"15-Fri": { ingredients: ["Xem Tuần 13 Thứ Hai"], steps: ["Bữa cuối trước khi em trai bay. Bữa Mỹ kết thúc."], tip: "Kết thúc mùa hè ồn ào. Burger + khoai chiên + bia là bữa tiễn hoàn hảo." },

// ═══════════════════════ WEEK 16 — Solo confident ═══════════════════════

"16-Mon": {
  ingredients: [
    "1 NY strip",
    "1 nắm đậu cô ve",
    "Bơ, tỏi, cơm",
    "Muối, tiêu, nước mắm, chanh",
  ],
  steps: [
    "Ướp muối bít tết + để 15 phút.",
    "Luộc đậu cô ve 3 phút, chắt nước.",
    "Nấu cơm.",
    "Áp chảo bít tết trong dầu bơ 2½ phút/mặt. Tắt bếp: cho 1 tbsp bơ + tỏi thái + 1 tsp nước mắm + vắt chanh. Rưới 30 giây. Để bít tết nghỉ.",
    "Đảo đậu cô ve trong chảo bơ-tỏi-nâu sau khi bít tết nghỉ. Bày dĩa.",
  ],
  tip: "Phết bơ-tỏi-nước mắm là động tác đặc trưng của bạn rồi. Đó là phong cách.",
},
"16-Tue": { ingredients: ["Xem Tuần 14 Thứ Ba, chia đôi"], steps: ["Một nửa phần. Bây giờ bạn không cần đọc công thức."], tip: "Pad krapow là bữa tối chạy nhanh giữa tuần — 15 phút từ bắt đầu đến bày dĩa." },
"16-Wed": { ingredients: ["Cá kho nửa phần + canh nhỏ"], steps: ["Bạn nhắm mắt cũng làm được."], tip: "Bộ ba 'cơm + thịt + canh' là bữa an ủi mạnh nhất của bạn rồi." },
"16-Thu": { ingredients: ["100g pasta + 60g pancetta + 1 trứng nguyên + 1 lòng đỏ"], steps: ["Cùng công thức, 1 phần."], tip: "Bạn đã làm món này 3-4 lần rồi. Thời gian trứng-phô mai-nước pasta đã thành ký ức cơ bắp." },
"16-Fri": { ingredients: ["1 Indomie + 1 trứng + cải thìa"], steps: ["Giống Tuần 5 Thứ Sáu nhưng với trứng lòng đào 6½ phút thay vì ốp la."], tip: "Thứ Sáu lười xứng đáng. Tuần này bạn làm tốt." },

// ═══════════════════════ WEEK 17 — Try one new thing ═══════════════════════

"17-Mon": {
  ingredients: [
    "¾ cup gạo arborio",
    "Chút nhụy nghệ tây (saffron)",
    "3 cup nước hầm gà ấm (nước + 2 tsp Knorr)",
    "½ hành tây băm nhuyễn",
    "¼ cup rượu vang trắng HOẶC giấm gạo+nước",
    "Bơ, parm, muối",
  ],
  steps: [
    "Đun ấm nước hầm với chút saffron trong nồi nhỏ.",
    "Xào hành tây trong 1 tbsp bơ lửa nhỏ 5 phút cho trong.",
    "Cho gạo; rang 90 giây cho mép trong.",
    "Cho rượu; khuấy đến khi rút.",
    "Cho nước hầm 1 vá mỗi lần, khuấy liên tục cho rút trước khi cho vá tiếp. Tổng ~20 phút.",
    "Tắt bếp: 2 tbsp bơ lạnh + ¼ cup parm. Đánh mạnh.",
    "Nêm muối. Bày ngay — phải chảy khi lắc.",
  ],
  tip: "Risotto không khó, chỉ cần chăm chú. Đứng cạnh bếp và khuấy. Đổ rượu, nghe tiếng xèo, cho nước hầm. Tin vào gạo.",
},
"17-Tue": {
  ingredients: [
    "1 con cá nguyên (450g branzino hoặc cá tráp, đã đánh vảy & moi ruột tại WF)",
    "Gừng, hành lá",
    "Xì dầu, đường, dầu nóng",
    "Ngò, cơm",
  ],
  steps: [
    "Khía cá 3 nhát mỗi mặt. Muối trong + ngoài.",
    "Đặt lên đĩa với gừng thái sợi; đặt đĩa vào xửng (ứng biến: rãnh trong nồi với 2.5cm nước sôi).",
    "Hấp 10 phút cho cá 450g (mắt trắng, thịt tách lớp).",
    "Trong khi hấp: sốt = 3 tbsp xì dầu + 1 tsp đường + 2 tbsp nước + ¼ tsp tiêu trắng, hầm nhanh.",
    "Đổ nước trong đĩa cá. Rắc hành lá thái sợi + ngò.",
    "Đổ sốt quanh (không lên) cá. Đun 2 tbsp dầu + ½ tsp dầu mè đến bốc khói; rưới lên cá — sẽ xèo.",
    "Bày với cơm.",
  ],
  tip: "Cá nguyên đáng sợ cho đến khi bạn làm 1 lần. Nhờ quầy cá WF đánh vảy + moi ruột + làm sạch. Sau đó chỉ là hấp một miếng thịt 10 phút.",
},
"17-Wed": {
  ingredients: [
    "1 gói vỏ há cảo (KP)",
    "½ pound thịt heo xay + 1 cup bắp cải băm",
    "Tỏi, gừng, xì dầu, dầu mè, đường, tiêu trắng",
    "Sốt chấm như Tuần 13 Thứ Năm",
  ],
  steps: [
    "Muối bắp cải băm; để 10 phút; vắt khô.",
    "Trộn heo + bắp cải + 1 tbsp xì dầu + 1 tsp dầu mè + 1 tsp đường + 1 tsp gừng nạo + 2 tép tỏi + ½ tsp tiêu trắng + ¼ cup nước (khuấy theo một chiều cho dính).",
    "Gói: 1 tsp nhân mỗi vỏ, ướt mép bằng nước, gấp xếp ly hoặc chỉ ép. Đừng nhồi quá.",
    "Áp chảo theo phương pháp Tuần 13 Thứ Năm.",
    "Đông lạnh phần dư trên khay (sẽ không dính) rồi cho vào túi để dùng sau.",
  ],
  tip: "Lần đầu sẽ xấu. Đến cái thứ 30 bạn sẽ có nhịp. Làm 50, đông 30 — bữa tối tương lai miễn phí.",
},
"17-Thu": {
  ingredients: [
    "10 cái há cảo đông lạnh tự làm",
    "4 cup nước dùng (nước + Knorr + Hondashi)",
    "Cải thìa hoặc cải thảo",
    "Hành lá, dầu mè",
  ],
  steps: [
    "Nước dùng: 4 cup nước + 1 tbsp Knorr + 1 tsp Hondashi + 1 tsp xì dầu + ½ tsp đường + dầu mè.",
    "Thả há cảo đông lạnh; hầm 6 phút cho nổi.",
    "Cho rau 60 giây cuối.",
    "Múc tô. Hành lá.",
  ],
  tip: "Dự án của hôm qua thành bữa tối 15 phút hôm nay. Đây là phần thưởng của há cảo tự làm.",
},
"17-Fri": {
  ingredients: [
    "1 NY strip",
    "1 cup khoai chiên đông lạnh (hoặc miếng khoai luộc trước)",
    "Rau xanh trộn, sốt mù tạt giấm",
    "Bơ, tỏi, ngò tây",
  ],
  steps: [
    "Nướng khoai theo gói (220°C, 18 phút).",
    "Salad: rau xanh + 1 tsp Dijon + 1 tbsp giấm rượu đỏ + 3 tbsp dầu olive + muối + tiêu, đánh.",
    "Áp bít tết với phết bơ+tỏi+ngò tây cuối. Để nghỉ.",
    "Bày kiểu bistro Pháp: bít tết + khoai chiên + salad nhỏ.",
  ],
  tip: "Bữa tối kiểu châu Âu — bistro hoàn hảo. Salad rau xanh sốt mù tạt cắt qua vị béo.",
},

// ═══════════════════════ WEEK 18 — Greens ═══════════════════════

"18-Mon": {
  ingredients: [
    "1 cây bông cải xanh",
    "1 hộp đậu hũ chắc",
    "Tỏi, hành lá",
    "Xì dầu, dầu hào, gochujang, dầu mè, giấm gạo, đường",
    "Cơm",
  ],
  steps: [
    "Ép đậu hũ 15 phút giữa giấy ăn. Thái khối 2cm.",
    "Trộn đậu hũ với 1 tbsp bột bắp + ½ tsp muối.",
    "Chảo: 3 tbsp dầu. Chiên đậu hũ một lớp 2 phút/mặt cho vàng 4 mặt. Để ráo trên giấy.",
    "Cắt bông cải thành nhánh. Cùng chảo: bốc khói. Trộn bông cải với 1 tbsp dầu + ½ tsp muối; trải; đừng động 2 phút cho cháy. Đảo; thêm 90 giây.",
    "Sốt: 1 tbsp xì dầu + 1 tbsp dầu hào + 1 tsp gochujang + 1 tsp giấm gạo + 1 tsp đường + 1 tsp dầu mè + 2 tép tỏi.",
    "Cho đậu hũ lại + sốt; đảo 30 giây. Bày lên cơm. Hành lá.",
  ],
  tip: "Bông cải cháy là bí mật — bạn muốn ngọn cháy đen, không 'xanh tươi hấp'. Chảo nóng + đừng đảo 2 phút.",
},
"18-Tue": {
  ingredients: [
    "100g pasta",
    "230g nấm cremini",
    "1 bó cải bó xôi",
    "Tỏi, bơ, rượu vang trắng HOẶC nước",
    "Parmesan, chanh",
  ],
  steps: [
    "Luộc pasta trong nước muối.",
    "Thái nấm. Chảo: 1 tbsp bơ + 1 tbsp dầu. Nấm một lớp; đừng đảo 3 phút cho đáy nâu; đảo 2 phút.",
    "Cho 1 tbsp bơ + tỏi băm 30 giây.",
    "Cho 2 tbsp rượu hoặc nước; cho cải bó xôi từng nắm; héo.",
    "Trộn pasta + ¼ cup nước pasta + parm + chanh. Bày dĩa.",
  ],
  tip: "Nấm cần KHÔNG GIAN trong chảo. Nấm chen chúc hấp xám; nấm trải đều nâu vàng.",
},
"18-Wed": {
  ingredients: [
    "1 cà tím lớn (hoặc 2 cà tím Á)",
    "1 hộp đậu hũ chắc thái khối",
    "2 cây cải thìa",
    "Sốt miso: 2 tbsp miso + 1 tbsp mirin + 1 tbsp xì dầu + 1 tsp dầu mè + 1 tsp đường",
    "Cơm, hành lá",
  ],
  steps: [
    "Lò 220°C.",
    "Thái đậu hũ + cà tím. Trộn với dầu mè + muối; trải lên khay.",
    "Nướng 18 phút cho cà tím mềm + đậu hũ vàng.",
    "Phết sốt miso; nướng 3 phút.",
    "Xào cải thìa trên bếp với tỏi + dầu hào.",
    "Bày lên cơm.",
  ],
  tip: "Cà tím hút sốt như không gì khác. Miso + cà tím là một trong những cặp đôi đáng lẽ phải bị cấm.",
},
"18-Thu": { ingredients: ["Xem Tuần 12 Thứ Tư nhưng bỏ tôm; gấp đôi rau"], steps: ["Nấm, đậu Hà Lan, cà rốt, cải thìa, hành lá."], tip: "Lo mein chay đánh trúng khi bạn ăn thịt cả tuần." },
"18-Fri": {
  ingredients: [
    "1 bó cải làn + 1 bó rau muống (hoặc gì có ở KP)",
    "5 tép tỏi",
    "1 trái ớt",
    "Xì dầu, dầu hào, nước mắm",
    "1 trứng, lòng đào (6½ phút)",
    "Cơm",
  ],
  steps: [
    "Luộc trứng lòng đào.",
    "Luộc rau 90 giây; chắt.",
    "Chảo: 2 tbsp dầu + tỏi thái + ớt. Xèo 30 giây cho tỏi vàng.",
    "Cho rau + 1 tbsp dầu hào + 1 tsp nước mắm + 1 tsp xì dầu + 1 tsp đường. Đảo 60 giây.",
    "Bày lên cơm. Bổ đôi trứng lên trên.",
  ],
  tip: "Ngày 3 tháng 5 bạn sẽ quay vi sóng rau đông lạnh. Ngày 4 tháng 9 bạn làm món này từ trí nhớ. Sự tiến bộ đó là thật.",
},

// ═══════════════════════ WEEK 19 — Final ═══════════════════════

"19-Mon": { ingredients: ["Xem Tuần 1 Thứ Hai"], steps: ["Cùng Thứ Hai như Tuần 1 — nhưng được nấu bởi một đầu bếp khác."], tip: "Nấu cùng Thứ Hai như Tuần 1. Để ý xem bạn nhanh hơn, bình tĩnh hơn, tự tin hơn bao nhiêu. Đó là hành trình." },
"19-Tue": { ingredients: ["Xem Tuần 7 Thứ Sáu, chia 1 phần"], steps: ["½ phần. Làm dư cho bữa trưa mai."], tip: "Món yêu thích của bạn từ cả kế hoạch này. Phiên bản 1 người. Cuốn sổ tay là của bạn." },
"19-Wed": { ingredients: ["Xem Tuần 4 Thứ Năm"], steps: ["1 phần."], tip: "Carbonara cuối ở Oakland. Ăn chậm thôi." },
"19-Thu": { ingredients: ["Xem Tuần 3 Thứ Sáu"], steps: ["Một nửa phần."], tip: "Súp cho tâm hồn. Đặc biệt ngon nếu trời sương." },
"19-Fri": { ingredients: ["Xem Tuần 1 Thứ Sáu"], steps: ["Cùng bữa tối như Tuần 1 Thứ Sáu."], tip: "Kết thúc nơi bạn bắt đầu: cơm + trứng ốp la + chút Maggi. Bữa đơn giản nhất là bữa thật lòng nhất. Dọn đồ, bay về, bạn đã nấu." },

};

// Vietnamese translations of breakfast ingredients, steps, tips.
// Keyed by breakfast.id.
export const BREAKFAST_TRANS = {

"banh-mi-op-la": {
  ingredients: [
    "3 quả trứng",
    "1 ổ baguette nhỏ (hoặc 2 ổ bánh nhỏ)",
    "1 tbsp bơ",
    "Maggi",
    "Tùy chọn: pâté Việt (KP), ngò, dưa leo thái lát, jalapeño",
  ],
  steps: [
    "Nướng baguette trong chảo khô hoặc lò nướng cho mép giòn.",
    "Đun 1 tbsp bơ trong chảo lửa vừa-lớn. Đập 3 trứng vào. Nghiêng chảo, tưới bơ nóng lên trên 90 giây — lòng đỏ chảy, lòng trắng chín.",
    "Bày trứng. Rưới 1 tsp Maggi.",
    "Ăn với bánh; chấm bánh vào lòng đỏ và bơ. Thêm pâté và rau thơm nếu có.",
  ],
  tip: "Bữa sáng ngày làm việc của người Việt. Lòng đỏ + Maggi + bánh giòn là vô địch. 3 trứng cho 30g đạm; thêm lát giăm bông lên 40g.",
},

"steak-egg-rice": {
  ingredients: [
    "Bít tết thừa thái lát (110-140g)",
    "1 cup cơm nấu chín",
    "2 trứng",
    "Xì dầu hoặc Maggi, hành lá",
    "Tùy chọn: chili crisp, dầu mè",
  ],
  steps: [
    "Quay vi sóng cơm 60 giây có giấy ăn ẩm phủ.",
    "Chần bít tết thừa trong chảo khô nóng 60 giây mỗi mặt; vớt ra.",
    "Cùng chảo, chiên 2 trứng ốp la, tưới dầu nóng.",
    "Tô: cơm → bít tết → trứng. Rưới Maggi hoặc xì dầu + chili crisp + hành lá.",
  ],
  tip: "Bữa sáng giàu đạm nhất trong vòng quay. Ăn vào ngày tập nặng. Hợp với bất kỳ thịt thừa nào, không chỉ bít tết.",
},

"chicken-rice-bowl": {
  ingredients: [
    "Gà thừa (kiểu nào cũng được, 140-170g xé hoặc thái)",
    "1 cup cơm nấu chín",
    "2 trứng",
    "Hành lá, xì dầu, dầu mè",
  ],
  steps: [
    "Quay vi sóng cơm. Chiên 2 trứng theo ý.",
    "Hâm gà (vi sóng 45 giây hoặc áp chảo nhanh).",
    "Bày tô. Rưới xì dầu + dầu mè + hành lá.",
  ],
  tip: "Gà thừa từ bữa nào cũng được — heo bún chả, gà oyakodon, heo jeyuk, đều ngon ở đây.",
},

"egg-cheese-sandwich": {
  ingredients: [
    "1 ổ bagel (hoặc bánh muffin Anh)",
    "3 lát thịt xông khói",
    "3 trứng",
    "1 lát phô mai cheddar hoặc American",
    "Bơ, muối, tiêu, sriracha hoặc chili crisp",
  ],
  steps: [
    "Nấu thịt xông khói trong chảo lạnh lửa vừa cho giòn (~5 phút); để ráo.",
    "Nướng bagel.",
    "Cùng chảo: đảo 3 trứng trong 1 tbsp bơ — tắt bếp khi vẫn còn bóng.",
    "Xếp: bagel + phô mai + trứng (phô mai chảy) + thịt xông khói + sriracha + nắp bagel.",
  ],
  tip: "Bữa sáng nhàn nhã ngon nhất. Phô mai chảy lên trứng nóng = phép màu. Làm 2 nếu nấu cùng em trai.",
},

"protein-smoothie": {
  ingredients: [
    "1 quả chuối đông lạnh",
    "2 muỗng whey protein (chocolate hoặc vani)",
    "2 tbsp bơ đậu phộng",
    "½ cup yến mạch cán",
    "1 cup sữa tươi nguyên kem",
    "1 tbsp mật ong hoặc maple",
    "Chút muối, chút nước nếu đặc quá",
  ],
  steps: [
    "Đổ tất cả vào máy xay.",
    "Xay 45 giây cho mịn.",
    "Đổ vào ly. Uống + nhai chút yến mạch.",
  ],
  tip: "Chia trước nguyên liệu khô vào túi vào Chủ Nhật cho buổi sáng vội. Yến mạch làm chậm tiêu hóa nên thật sự no đến trưa.",
},

"overnight-oats": {
  ingredients: [
    "½ cup yến mạch cán",
    "1 muỗng whey protein (hoặc sữa chua Hy Lạp: ¾ cup)",
    "1 cup sữa tươi nguyên kem",
    "1 quả chuối thái lát",
    "2 tbsp bơ đậu phộng",
    "1 tbsp hạt chia",
    "Chút muối, chút mật ong",
  ],
  steps: [
    "Tối hôm trước: trộn tất cả trong hũ. Cất tủ lạnh.",
    "Sáng: khuấy, ăn từ hũ bằng thìa.",
  ],
  tip: "Làm 3 hũ tối Chủ Nhật, ăn sáng Thứ Hai/Ba/Tư. Bữa sáng không công sức trong những ngày bận.",
},

"yogurt-parfait": {
  ingredients: [
    "1.5 cup sữa chua Hy Lạp nguyên kem (Fage 5% hoặc Stonyfield)",
    "½ cup granola",
    "½ cup quả mọng hỗn hợp (đông lạnh OK)",
    "2 tbsp bơ hạnh nhân hoặc bơ đậu phộng",
    "Chút mật ong",
  ],
  steps: [
    "Xếp tầng trong tô: sữa chua → granola → quả mọng → bơ hạt lên trên → mật ong.",
    "Ăn.",
  ],
  tip: "Mua sữa chua Hy Lạp nguyên kem, đừng mua không béo — chất béo giữ no. Fage 5% có 18g đạm trong ¾ cup.",
},

"cottage-cheese-bowl": {
  ingredients: [
    "1.5 cup phô mai cottage nguyên kem (4% béo)",
    "½ cup granola",
    "1 quả chuối thái lát",
    "2 tbsp hạnh nhân lát",
    "1 tbsp mật ong, chút quế",
  ],
  steps: [
    "Múc phô mai cottage vào tô.",
    "Rắc granola, chuối, hạnh nhân, mật ong, quế.",
  ],
  tip: "Phô mai cottage bị đánh giá thấp một cách tội lỗi cho việc lấy đạm — 28g mỗi cup. Mua Good Culture hoặc Whole Foods 365 4%.",
},

"egg-muffin": {
  ingredients: [
    "Chuẩn bị Chủ Nhật — làm 12 cái (3 bữa sáng):",
    "10 trứng lớn",
    "1 cup phô mai cottage (chất kết dính + tăng đạm)",
    "1 cup cải bó xôi thái",
    "1 cup phô mai cheddar bào",
    "½ cup thịt xông khói hoặc giăm bông thái khối",
    "Muối, tiêu, bột tỏi",
  ],
  steps: [
    "CHỦ NHẬT: Lò 190°C. Đánh trứng + cottage + gia vị.",
    "Cho cải bó xôi, phô mai, thịt vào.",
    "Đổ vào khay muffin 12 ô đã phết dầu (¾ mỗi ô).",
    "Nướng 22 phút cho đông. Để nguội, cất tủ lạnh.",
    "NGÀY THƯỜNG: Quay vi sóng 4 cái 75 giây. Ăn với bánh mì nướng hoặc trái cây.",
  ],
  tip: "MVP của chuẩn bị bữa. 4 cái = ~30g đạm. Thêm lát bánh mì + bơ cho đủ calo.",
},

"protein-pancakes": {
  ingredients: [
    "1 quả chuối nghiền",
    "2 trứng",
    "1 muỗng whey protein",
    "¼ cup yến mạch cán (hoặc bột yến mạch)",
    "1 tsp bột nở",
    "Chút muối, chút sữa nếu khô",
    "Topping: maple syrup + 2 tbsp bơ đậu phộng + quả mọng",
  ],
  steps: [
    "Xay (hoặc nghiền + đánh) chuối + trứng + protein + yến mạch + bột nở + muối.",
    "Đun bơ trong chảo lửa vừa-nhỏ. Đổ 3 cái pancake nhỏ; lật khi nổi bong bóng (~90 giây).",
    "Xếp chồng, phủ bơ đậu phộng + quả mọng + syrup.",
  ],
  tip: "Lửa nhỏ hơn pancake thường — protein cháy nhanh hơn. Đợi bong bóng rồi mới lật.",
},

"avocado-toast": {
  ingredients: [
    "2 lát bánh mì sourdough dày",
    "1 quả bơ trái chín",
    "3 trứng (ốp la hoặc đảo)",
    "3 lát thịt xông khói",
    "Chanh, muối, ớt vảy, dầu olive",
  ],
  steps: [
    "Nấu thịt xông khói trong chảo lạnh lửa vừa ~5 phút cho giòn; để ráo.",
    "Nướng sourdough.",
    "Nghiền bơ với vắt chanh + muối; phết lên bánh mì.",
    "Cùng chảo, làm trứng theo ý.",
    "Phủ bánh mì với trứng, thịt xông khói vụn, ớt vảy, rưới dầu olive.",
  ],
  tip: "Dùng bánh mì chịu được topping ướt — sourdough hoặc country loaf, không phải bánh sandwich thái sẵn.",
},

"bagel-lox": {
  ingredients: [
    "1 ổ bagel everything",
    "85g cá hồi xông khói (lox)",
    "3 tbsp phô mai kem nguyên kem",
    "1 tbsp nụ bạch hoa (capers)",
    "Hành tím thái lát mỏng, thì là tươi, chanh, tiêu đen",
  ],
  steps: [
    "Nướng đôi bagel.",
    "Phết phô mai kem hai mặt.",
    "Xếp: lox → hành tím → capers → thì là → tiêu đen → vắt chanh.",
  ],
  tip: "Không nấu, toàn đạm. Lox giữ 3 tuần chưa mở. Quầy deli Whole Foods có lox khá ngon.",
},

};
