// Per-meal extras keyed by `${weekNum}-${day}`:
//   nameVn   — Vietnamese name (or Vietnamized description for Western dishes)
//   calories — kcal per single eating session (the recipe yields 1 serving;
//              cook 2× for solo dinner-then-tomorrow-lunch; 4× with brother; 6× with family)
//
// Calorie targets: aiming for ~3000 kcal/day with daily gym.
//   Breakfast: 700–900   ·   Lunch (= last night's dinner): 800–1000
//   Snacks/protein: 400–500   ·   Dinner: 800–1000

export const MEAL_EXTRAS = {
  // ── Week 1: Foundation ──────────────────────────────────────
  "1-Mon": { nameVn: "Bít tết áp chảo, cơm trắng, cải thìa luộc",      calories: 900 },
  "1-Tue": { nameVn: "Gà xào sả ớt nước mắm",                          calories: 800 },
  "1-Wed": { nameVn: "Gà luộc chấm mắm gừng",                          calories: 750 },
  "1-Thu": { nameVn: "Tôm rim tỏi bơ trên cơm",                        calories: 800 },
  "1-Fri": { nameVn: "Cơm trứng ốp la kiểu Việt",                      calories: 700 },

  // ── Week 2: Vietnamese greens ───────────────────────────────
  "2-Mon": { nameVn: "Cải làn xào dầu hào, cơm, trứng ốp la",          calories: 800 },
  "2-Tue": { nameVn: "Rau muống luộc, thịt luộc, mắm chấm",            calories: 750 },
  "2-Wed": { nameVn: "Bò xào hành tây cà chua",                        calories: 850 },
  "2-Thu": { nameVn: "Trứng hấp vân, cơm, dưa leo",                    calories: 700 },
  "2-Fri": { nameVn: "Cơm chiên thịt thừa, cải thìa xào dầu hào",      calories: 850 },

  // ── Week 3: Vietnamese classics ─────────────────────────────
  "3-Mon": { nameVn: "Thịt kho trứng (mẻ nhỏ), cơm, cải luộc",          calories: 950 },
  "3-Tue": { nameVn: "Thịt kho hâm + canh rau + cơm",                  calories: 850 },
  "3-Wed": { nameVn: "Cá kho tộ, cơm, dưa leo",                        calories: 800 },
  "3-Thu": { nameVn: "Nem nướng, cơm, đồ chua",                        calories: 850 },
  "3-Fri": { nameVn: "Phở bò nhanh dùng nước hầm thừa",                calories: 750 },

  // ── Week 4: Mixed noodle bowls (was all-pasta) ──────────────
  "4-Mon": { nameVn: "Mì Ý xào tỏi ớt (Aglio e olio)",                 calories: 750 },
  "4-Tue": { nameVn: "Bún thịt nướng",                                 calories: 850 },
  "4-Wed": { nameVn: "Mì xào xì dầu kiểu Hồng Kông",                   calories: 800 },
  "4-Thu": { nameVn: "Mì Ý carbonara (sốt trứng phô mai thịt xông khói)", calories: 850 },
  "4-Fri": { nameVn: "Gyudon - Cơm thịt bò Nhật",                      calories: 800 },

  // ── Week 5: Asian noodles & broths ──────────────────────────
  "5-Mon": { nameVn: "Mì Shin Ramyun nâng cấp với trứng + rau",        calories: 750 },
  "5-Tue": { nameVn: "Udon nước dùng dashi với gà",                    calories: 700 },
  "5-Wed": { nameVn: "Mì xào trứng kiểu Tàu (Lo mein) gà",             calories: 800 },
  "5-Thu": { nameVn: "Mì hoành thánh nhanh kiểu Việt",                 calories: 750 },
  "5-Fri": { nameVn: "Indomie Mi Goreng + trứng + dưa leo",            calories: 800 },

  // ── Week 6: Recap + family prep ─────────────────────────────
  "6-Mon": { nameVn: "Bít tết, cơm, cải thìa (làm lại Tuần 1)",         calories: 900 },
  "6-Tue": { nameVn: "Thịt kho trứng — mẻ kép cho tuần gia đình",       calories: 950 },
  "6-Wed": { nameVn: "Mì Ý sốt pesto + cà chua",                       calories: 800 },
  "6-Thu": { nameVn: "Tôm tỏi, cơm, cải làn xào",                      calories: 850 },
  "6-Fri": { nameVn: "Cơm trứng + canh — bữa nhẹ trước khi gia đình tới", calories: 700 },

  // ── Week 7: Family visit ────────────────────────────────────
  "7-Mon": { nameVn: "Mâm cơm chào gia đình: thịt kho + rau muống xào + canh bí + cơm", calories: 950 },
  "7-Tue": { nameVn: "Sườn nướng sả + canh chua đơn giản + cơm",       calories: 900 },
  "7-Wed": { nameVn: "Bò xào tiêu, trứng hấp, cải thìa, cơm",          calories: 900 },
  "7-Thu": { nameVn: "Cá hồi kho, cải xào, cơm + canh thừa",           calories: 850 },
  "7-Fri": { nameVn: "Bún chả Hà Nội",                                  calories: 950 },

  // ── Week 8: Settling in with brother ────────────────────────
  "8-Mon": { nameVn: "Bulgogi (bò Hàn Quốc) trên cơm + dưa leo muối",   calories: 900 },
  "8-Tue": { nameVn: "Mì Ý carbonara x2 + salad rau xanh",             calories: 850 },
  "8-Wed": { nameVn: "Cà ri gà Việt trên cơm",                         calories: 950 },
  "8-Thu": { nameVn: "Đậu hũ Mapo Sichuan + cơm + cải thìa xào",        calories: 850 },
  "8-Fri": { nameVn: "Phở nhanh (có thể dùng hũ phở Quốc Việt)",        calories: 800 },

  // ── Week 9: Japanese week ───────────────────────────────────
  "9-Mon": { nameVn: "Gà chiên giòn katsu + bắp cải bào + cơm",        calories: 950 },
  "9-Tue": { nameVn: "Cá hồi sốt teriyaki + cơm + cải bó xôi mè",      calories: 850 },
  "9-Wed": { nameVn: "Oyakodon - Cơm gà sốt trứng Nhật",               calories: 850 },
  "9-Thu": { nameVn: "Mì ramen shoyu (kiểu thật)",                     calories: 900 },
  "9-Fri": { nameVn: "Yaki udon - Mì udon xào Nhật",                   calories: 850 },

  // ── Week 10: Vietnamese deep cuts ───────────────────────────
  "10-Mon": { nameVn: "Bún bò Nam Bộ (bò xào trên bún)",               calories: 900 },
  "10-Tue": { nameVn: "Cá kho tộ + rau muống + cơm",                   calories: 850 },
  "10-Wed": { nameVn: "Cháo gà",                                       calories: 750 },
  "10-Thu": { nameVn: "Rau muống xào tỏi + sườn nướng + cơm",          calories: 900 },
  "10-Fri": { nameVn: "Bánh mì thịt nguội tự làm",                      calories: 800 },

  // ── Week 11: Pasta level-up ─────────────────────────────────
  "11-Mon": { nameVn: "Mì Ý sốt bolognese (sốt thịt bò Ý)",            calories: 900 },
  "11-Tue": { nameVn: "Mì Ý gà sốt kem chanh",                         calories: 850 },
  "11-Wed": { nameVn: "Mì Ý sốt bơ nâu lá xô thơm + thịt nguội giòn",  calories: 850 },
  "11-Thu": { nameVn: "Mì Ý puttanesca (cà chua, ô liu, cá cơm)",      calories: 800 },
  "11-Fri": { nameVn: "Mì Ý cacio e pepe (chỉ phô mai và tiêu)",       calories: 800 },

  // ── Week 12: Chinese home cooking ───────────────────────────
  "12-Mon": { nameVn: "Trứng xào cà chua kiểu Tàu trên cơm",           calories: 700 },
  "12-Tue": { nameVn: "Thịt cừu (hoặc bò) xào thì là Tân Cương",       calories: 900 },
  "12-Wed": { nameVn: "Mì Lo mein tôm tỏi",                            calories: 800 },
  "12-Thu": { nameVn: "Bò xào tiêu đen kiểu Tàu trên cơm",             calories: 900 },
  "12-Fri": { nameVn: "Canh trứng vân + bánh hành (mua đông lạnh) + cơm", calories: 700 },

  // ── Week 13: Comfort + cookout ──────────────────────────────
  "13-Mon": { nameVn: "Smashburger phô mai + khoai tây chiên + slaw",   calories: 1100 },
  "13-Tue": { nameVn: "Cơm chiên Dương Châu (tôm, thịt, đậu Hà Lan, trứng)", calories: 850 },
  "13-Wed": { nameVn: "Bò kho ăn với bánh mì hoặc cơm",                calories: 950 },
  "13-Thu": { nameVn: "Há cảo áp chảo + dưa leo trộn + nước chấm",      calories: 800 },
  "13-Fri": { nameVn: "Cá hồi sốt miso + cải thìa + cơm (nướng lò)",    calories: 850 },

  // ── Week 14: Korean + Thai sampler ──────────────────────────
  "14-Mon": { nameVn: "Cơm thịt ba chỉ cay kiểu Hàn (Jeyuk Bokkeum)",   calories: 950 },
  "14-Tue": { nameVn: "Pad krapow gà - Gà xào húng quế Thái + trứng giòn", calories: 850 },
  "14-Wed": { nameVn: "Canh kim chi đậu hũ thịt heo (Kimchi Jjigae) + cơm", calories: 800 },
  "14-Thu": { nameVn: "Cà ri đỏ Thái gà với rau củ + cơm",             calories: 900 },
  "14-Fri": { nameVn: "Bát thừa kiểu Hàn — cơm, rau, thịt, trứng, kim chi", calories: 800 },

  // ── Week 15: Brother's last week ────────────────────────────
  "15-Mon": { nameVn: "Bún chả Hà Nội (làm lại Tuần 7)",                calories: 950 },
  "15-Tue": { nameVn: "Mì Ý sốt bolognese (làm lại Tuần 11)",          calories: 900 },
  "15-Wed": { nameVn: "Cà ri đỏ Thái (làm lại Tuần 14)",               calories: 900 },
  "15-Thu": { nameVn: "Phở đầy đủ rau thơm + chanh ớt",                calories: 800 },
  "15-Fri": { nameVn: "Smashburger — bữa tiễn em trai",                calories: 1100 },

  // ── Week 16: Solo confident ─────────────────────────────────
  "16-Mon": { nameVn: "Bít tết bơ nâu + đậu cô-ve + cơm",              calories: 900 },
  "16-Tue": { nameVn: "Pad krapow + trứng giòn (1 phần)",              calories: 850 },
  "16-Wed": { nameVn: "Cá kho + canh + cơm — bộ 3 Việt cổ điển",       calories: 800 },
  "16-Thu": { nameVn: "Mì Ý carbonara (1 phần)",                       calories: 850 },
  "16-Fri": { nameVn: "Indomie nâng cấp + trứng lòng đào + cải thìa",  calories: 800 },

  // ── Week 17: Try one new thing ──────────────────────────────
  "17-Mon": { nameVn: "Risotto Milanese nhuỵ nghệ tây",                calories: 750 },
  "17-Tue": { nameVn: "Cá hấp gừng hành kiểu Tàu",                     calories: 800 },
  "17-Wed": { nameVn: "Há cảo nhà làm (vỏ mua sẵn, nhân tự làm)",       calories: 850 },
  "17-Thu": { nameVn: "Canh há cảo (dùng há cảo đông lạnh hôm trước)",  calories: 750 },
  "17-Fri": { nameVn: "Bít tết kiểu Pháp + khoai chiên + salad",        calories: 1000 },

  // ── Week 18: Greens week ────────────────────────────────────
  "18-Mon": { nameVn: "Bông cải xanh cháy tỏi + đậu hũ giòn + cơm",     calories: 800 },
  "18-Tue": { nameVn: "Mì Ý nấm + cải bó xôi",                         calories: 800 },
  "18-Wed": { nameVn: "Cà tím nướng sốt miso + đậu hũ + cải thìa + cơm (lò)", calories: 800 },
  "18-Thu": { nameVn: "Mì xào rau (Lo mein chay)",                     calories: 750 },
  "18-Fri": { nameVn: "Rau xanh xào tỏi ớt + trứng lòng đào + cơm",     calories: 750 },

  // ── Week 19: Final week ─────────────────────────────────────
  "19-Mon": { nameVn: "Bít tết, cơm, cải thìa luộc (vòng lại Tuần 1)",  calories: 900 },
  "19-Tue": { nameVn: "Bún chả Hà Nội (1 phần)",                       calories: 950 },
  "19-Wed": { nameVn: "Mì Ý carbonara — pasta đặc trưng",              calories: 850 },
  "19-Thu": { nameVn: "Phở gà nhanh",                                  calories: 800 },
  "19-Fri": { nameVn: "Cơm trứng — bữa tối Oakland cuối cùng",          calories: 700 },
};

// Per-week Vietnamese translations of theme + goal.
export const WEEK_EXTRAS = {
  1: {
    themeVn: "Tuần nền tảng",
    goalVn: "Lấy lại tự tin với những món bạn đã biết + thành thạo MỘT kỹ năng mới: luộc rau xanh đúng cách (không lò vi sóng).",
  },
  2: {
    themeVn: "Thuần thục rau xanh xào và luộc kiểu Việt",
    goalVn: "Hai kỹ thuật: xào rau châu Á trên lửa lớn với tỏi, và combo rau luộc + nước chấm.",
  },
  3: {
    themeVn: "Các món gia đình Việt cổ điển",
    goalVn: "Hai món kho biểu tượng (thịt kho, cá kho) + món canh đầu tiên. Đây là những món mẹ sẽ nhận ra ngay.",
  },
  4: {
    themeVn: "Tuần mì nhanh — pasta gặp châu Á",
    goalVn: "Năm bữa mì nhanh dưới 30 phút — hai mì Ý cổ điển và ba bát mì châu Á.",
  },
  5: {
    themeVn: "Mì và nước dùng châu Á",
    goalVn: "Năm bữa mì nhanh — mì gói nâng cấp, udon thật, lo mein, và một món mì Việt.",
  },
  6: {
    themeVn: "Ôn lại + chuẩn bị đón gia đình",
    goalVn: "Nấu lại các món yêu thích từ tuần 1–5 với sự tự tin; chuẩn bị tủ đông/pantry cho tuần đón gia đình.",
  },
  7: {
    themeVn: "Mâm cơm Việt kiểu gia đình — nhiều món chia nhau",
    goalVn: "Nấu như mẹ: 1 món chính + 1 rau + 1 canh, dọn lên cùng lúc để chia nhau với cơm. Ba người = nồi to hơn, nhiều món hơn, nhiều tình thương hơn.",
  },
  8: {
    themeVn: "Vào nhịp 2 người với em trai",
    goalVn: "Nấu phần cho hai người dựa trên các món đã thuần thục; em trai phụ chuẩn bị cuối tuần.",
  },
  9: {
    themeVn: "Tuần Nhật Bản",
    goalVn: "Năm bữa tối Nhật. Thuần thục pantry Nhật: dashi, xì dầu, mirin, sake.",
  },
  10: {
    themeVn: "Các món Việt sâu hơn",
    goalVn: "Năm món bạn từng ăn từ nhỏ nhưng chưa tự nấu. Xây cơ bắp tay nghề.",
  },
  11: {
    themeVn: "Pasta nâng cấp",
    goalVn: "Vượt cơ bản: bolognese, sốt kem chanh, bơ nâu lá xô thơm, baked ziti, sốt cá cơm-bánh mì vụn.",
  },
  12: {
    themeVn: "Bếp Trung Hoa tại nhà",
    goalVn: "Năm bữa Hoa kiểu gia đình. Công thức 'cơm + 1 đạm + 1 rau + 1 món ướt'.",
  },
  13: {
    themeVn: "Đồ ăn an ủi + tiệc nướng",
    goalVn: "Năm món no nê được lòng cả hai — burger, cơm chiên thịnh soạn, bò kho, mapo + há cảo, cá hồi sốt miso.",
  },
  14: {
    themeVn: "Tuần thử Hàn + Thái",
    goalVn: "Năm món Đông Nam Á / Đông Á ngoài lõi Việt-Trung-Nhật.",
  },
  15: {
    themeVn: "Tuần cuối của em trai — món yêu thích + tiễn đưa",
    goalVn: "Nấu lại những món hai anh em thích nhất mùa hè này; em trai về vào cuối tuần.",
  },
  16: {
    themeVn: "Quay lại độc thân — tinh chỉnh món yêu thích",
    goalVn: "Một mình nhưng giờ bạn đã biết nấu. Năm món yêu thích ở đẳng cấp mà tháng 5 bạn chưa làm được.",
  },
  17: {
    themeVn: "Thử một thứ mới mỗi tối",
    goalVn: "Chọn năm kỹ thuật hoặc món chưa thử. Tham vọng nhưng phần nhỏ = ít rủi ro.",
  },
  18: {
    themeVn: "Tuần của rau xanh",
    goalVn: "Năm bữa tối lấy rau làm chính. Bốn tháng gần như không chạm rau đông lạnh quay vi sóng — ăn mừng bằng cách để rau làm ngôi sao.",
  },
  19: {
    themeVn: "Tuần cuối — món hit của bạn, dọn dẹp về nhà",
    goalVn: "Nấu những món yêu thích nhất từ hành trình 4 tháng này. Bạn về với một cuốn sổ tay.",
  },
};
