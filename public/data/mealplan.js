// 19-week meal plan: May 4 – Sept 11, 2026.
// Rules: cook dinner Mon–Fri (5 dinners/week). Each dinner = double portion (eat half, pack half as next-day lunch).
// `shopping` = FRESH items needed for that meal. Pantry items (sauces, oils, rice, etc.) assumed on hand.
//
// Phases:
//   solo-beginner  : Weeks 1–6 (you, alone, learning)
//   family-visit   : Week 7    (you + parents + brother, 3 people)
//   with-brother   : Weeks 8–15 (you + brother, 2 people)
//   solo-confident : Weeks 16–19 (you alone again)

export const PHASES = {
  "solo-beginner": { label: "Solo • Beginner", color: "sky", household: 1 },
  "family-visit":  { label: "Family visit", color: "rose", household: 3 },
  "with-brother":  { label: "With brother", color: "violet", household: 2 },
  "solo-confident":{ label: "Solo • Confident", color: "emerald", household: 1 },
};

// Convenience helper: every meal ships with its fresh-ingredient shopping list.
const m = (day, name, vn, time, ingredients, steps, tip, shopping) =>
  ({ day, name, vn, time, ingredients, steps, tip, shopping });

export const MEAL_PLAN = [

// ═══════════════════════════════════════════════════════════════════
// PHASE 1 — SOLO BEGINNER (Weeks 1–6)
// ═══════════════════════════════════════════════════════════════════

{
  num: 1, start: "2026-05-04", end: "2026-05-08", phase: "solo-beginner",
  theme: "Foundation week",
  goal: "Rebuild confidence on what you already know + master ONE new skill: properly boiling leafy greens (no microwave).",
  dinners: [
    m("Mon", "Pan-seared steak, jasmine rice, boiled bok choy", "", "25 min",
      ["1 ribeye or NY strip (~8oz)", "2 heads baby bok choy", "1 cup jasmine rice", "Salt, pepper, fish sauce, avocado oil, oyster sauce"],
      [
        "Rinse rice 2× until water runs less cloudy; cook in mini cooker (1 cup rice + 1¼ cup water).",
        "Pat steak BONE-dry with paper towel. Season heavily with salt + pepper both sides; rest 10 min while rice cooks.",
        "Halve bok choy lengthwise, rinse grit out of base. Boil in salted water 2 min. Drain, drizzle 1 tsp oyster sauce.",
        "Heat 1 tbsp avocado oil in stir-fry pan until just smoking. Sear steak 2½ min per side for medium-rare. Splash 1 tsp fish sauce into pan off-heat, baste once. Rest 5 min.",
        "Slice steak against the grain. Plate over rice with bok choy."
      ],
      "Patting the steak DRY is the biggest single thing separating an OK steak from a great one. Wet meat steams instead of searing.",
      [{ n: "Ribeye or NY strip steak", q: "8oz", s: "wf" }, { n: "Baby bok choy", q: "2 heads", s: "wf" }]
    ),
    m("Tue", "Lemongrass-fish-sauce chicken stir-fry, rice", "", "20 min",
      ["1 chicken thigh, boneless skinless, sliced thin", "½ yellow onion, sliced", "2 cloves garlic minced", "1 cup rice", "1 tbsp fish sauce, ½ tsp sugar, pepper, vegetable oil"],
      [
        "Marinate chicken: fish sauce + sugar + pepper + minced garlic, 10 min.",
        "Start rice in mini cooker.",
        "Heat 1 tbsp veg oil in stir-fry pan over high. Add chicken in single layer; don't stir for 1 min (let it color).",
        "Stir-fry 3 min until cooked through. Add onion, toss 90 sec until just soft.",
        "Plate over rice. Optional drizzle of Maggi."
      ],
      "If your stir-fry pan is wet inside, the chicken steams gray instead of browning. Cold pan + dry chicken + don't stir for first 60 seconds.",
      [{ n: "Boneless chicken thigh", q: "1 lb pack", s: "wf" }, { n: "Yellow onion", q: "1", s: "wf" }]
    ),
    m("Wed", "Vietnamese boiled chicken legs, ginger fish sauce, rice", "Gà luộc chấm mắm gừng", "30 min",
      ["2 chicken drumsticks", "2 inches ginger", "1 cup rice", "Cucumber for plating", "Fish sauce, sugar, lime, chili"],
      [
        "Boil drumsticks in salted water with smashed ginger 22 min. Test: pierce thickest part — clear juice = done.",
        "Make ginger fish sauce: 2 tbsp fish sauce + 1 tbsp sugar + 1 tbsp lime juice + 1 tbsp finely minced ginger + 1 tsp warm water. Stir.",
        "Slice cucumber. Cook rice (in parallel).",
        "Plate chicken with cucumber, rice, dipping sauce on side."
      ],
      "Save the chicken broth in the fridge — it's free stock for tomorrow's noodles or Friday's canh.",
      [{ n: "Chicken drumsticks", q: "2 pack", s: "wf" }, { n: "Cucumber", q: "1", s: "wf" }]
    ),
    m("Thu", "Garlic shrimp over rice", "", "15 min",
      ["½ lb peeled shrimp (frozen-thawed fine)", "4 cloves garlic", "1 cup rice", "Butter, fish sauce, scallion, lime"],
      [
        "Start rice. Pat shrimp very dry, season with salt + pepper.",
        "Melt 1 tbsp butter + 1 tbsp veg oil in pan. Add minced garlic; sizzle 20 sec.",
        "Add shrimp in single layer; flip after 90 sec. Total cook ~3 min.",
        "Off heat: 1 tsp fish sauce, scallion, big lime squeeze. Serve over rice."
      ],
      "Shrimp goes from raw to perfect to rubber in 60 seconds. Pull them off when they JUST curl into C-shape (not O-shape).",
      [{ n: "Peeled shrimp (frozen ok)", q: "½ lb", s: "wf" }, { n: "Scallion", q: "1 bunch", s: "wf" }]
    ),
    m("Fri", "Vietnamese cơm trứng — fried egg rice plate", "Cơm trứng ốp la", "10 min",
      ["2 eggs", "1 cup rice", "1 tomato", "Cucumber", "Maggi or soy, fish sauce, scallion"],
      [
        "Cook rice (mini cooker). Slice tomato + cucumber.",
        "Heat veg oil in pan moderate-high. Crack eggs; baste tops with hot oil for runny-yolk-set-white in 2 min.",
        "Plate rice; arrange tomato + cucumber. Top with egg.",
        "Drizzle 1 tsp Maggi (or soy + ½ tsp fish sauce). Sprinkle scallion. Optional: spoonful chili crisp."
      ],
      "The runny yolk IS the sauce. Mix it into the rice. This is Vietnamese 'I worked late' food and it's perfect.",
      [{ n: "Tomato", q: "1", s: "wf" }]
    ),
  ]
},

{
  num: 2, start: "2026-05-11", end: "2026-05-15", phase: "solo-beginner",
  theme: "Master Vietnamese stir-fried & boiled greens",
  goal: "Two techniques: high-heat stir-fry of leafy Asian greens with garlic, and the boiled-vegetable + dipping-sauce combo.",
  dinners: [
    m("Mon", "Stir-fried gai lan with oyster sauce, rice, fried egg", "Cải làn xào dầu hào", "15 min",
      ["1 bunch gai lan (Chinese broccoli)", "3 cloves garlic", "1 egg", "1 cup rice", "Oyster sauce, soy sauce, sugar"],
      [
        "Trim gai lan: separate stems from leaves. Cut stems on bias into 2-inch pieces.",
        "Boil stems 90 sec, add leaves last 30 sec. Drain, shock under cold water briefly.",
        "Mix sauce: 1 tbsp oyster + 1 tsp soy + ½ tsp sugar + 2 tbsp water.",
        "Heat oil in pan high; sizzle minced garlic 15 sec; add gai lan; pour sauce; toss 60 sec.",
        "Fry egg sunny-side. Serve gai lan + egg over rice."
      ],
      "The pre-blanch is the secret to restaurant-style green vegetables — they finish bright green instead of dull army-green.",
      [{ n: "Gai lan (Chinese broccoli)", q: "1 bunch", s: "kp" }]
    ),
    m("Tue", "Boiled water spinach + meat dipping plate", "Rau muống luộc, thịt luộc, mắm tôm/mắm nêm", "30 min",
      ["1 bunch water spinach", "½ lb pork shoulder OR keep using chicken thigh", "1 cup rice", "Lime, fish sauce, chili"],
      [
        "Boil pork in salted water with smashed ginger 25 min. Reserve broth.",
        "Strip water spinach: pull tender tips + leaves; discard tough lower stems. Wash 3× (sandy).",
        "In same pot of boiling broth: drop water spinach 90 sec; remove with tongs. Squeeze lemon over greens.",
        "Slice pork thin against grain.",
        "Dipping sauce: 2 tbsp fish sauce + 1 tbsp lime + 1 tsp sugar + minced chili + 1 tbsp warm water + ½ tsp minced garlic.",
        "Plate: rice, sliced pork, greens, dipping sauce on side."
      ],
      "Tonight's broth (rau muống cooking water + pork water) seasoned with a pinch of salt IS the canh — sip it as a side soup.",
      [{ n: "Water spinach (rau muống)", q: "1 bunch", s: "kp" }, { n: "Pork shoulder", q: "1 lb", s: "wf" }]
    ),
    m("Wed", "Stir-fried beef with onion + tomato over rice", "Bò xào cà chua hành tây", "20 min",
      ["½ lb sirloin or flank, sliced thin against grain", "1 yellow onion", "2 tomatoes", "Garlic", "Rice", "Oyster sauce, fish sauce, soy"],
      [
        "Marinate beef: 1 tsp oyster + 1 tsp soy + ½ tsp fish sauce + 1 tsp sugar + pinch pepper + 1 tsp oil + minced garlic. 10 min.",
        "Slice onion in wedges. Cut tomatoes in 8ths.",
        "Stir-fry pan very hot. Sear beef in single layer 60 sec, flip, 30 sec; remove (still slightly pink).",
        "Same pan: onion 90 sec, tomato 60 sec, salt.",
        "Return beef + any juices. Toss 30 sec. Serve over rice."
      ],
      "Slicing meat thin against the grain = tenderness. Look for the lines running through the meat; cut perpendicular.",
      [{ n: "Sirloin or flank steak", q: "½ lb", s: "wf" }, { n: "Tomatoes", q: "2", s: "wf" }, { n: "Yellow onion", q: "1", s: "wf" }]
    ),
    m("Thu", "Steamed three-egg savory custard, rice, cucumber", "Trứng hấp", "20 min",
      ["3 eggs", "1 scallion", "1 cup rice", "Cucumber", "Hondashi OR Knorr chicken bouillon, soy sauce"],
      [
        "Beat 3 eggs with ½ cup warm water, ½ tsp Hondashi (or ½ tsp Knorr chicken), ½ tsp soy. Strain through fine mesh if you have one (smoother texture).",
        "Pour into a small bowl; cover with foil or plate.",
        "Set bowl in pot with 1 inch simmering water; cover pot. Steam 12 min.",
        "Top with chopped scallion + drizzle of soy + drizzle of sesame oil.",
        "Serve with rice + sliced cucumber."
      ],
      "Steam-don't-boil: low gentle steam = silky custard. Aggressive boil = pockmarked rubber.",
      [{ n: "Cucumber", q: "1", s: "wf" }]
    ),
    m("Fri", "Bok choy with oyster sauce + leftover-meat fried rice", "Cơm chiên", "15 min",
      ["2 cups day-old cooked rice (cook extra Wednesday)", "Any leftover meat from this week", "2 eggs", "Bok choy", "Garlic, scallion, soy, fish sauce"],
      [
        "Quick-blanch 2 baby bok choy 90 sec; drizzle oyster sauce.",
        "Heat 2 tbsp oil in pan high. Crack eggs, scramble 30 sec, push to side.",
        "Add minced garlic, then chopped leftover meat. Toss.",
        "Add cold rice (break up clumps). Stir-fry 3 min spreading rice across pan.",
        "Season: 1 tbsp soy + ½ tsp fish sauce + pinch sugar + pepper. Scallion last."
      ],
      "Day-old refrigerated rice = grains separate cleanly. Fresh rice = clumpy mush. Always cook a double batch when planning fried rice.",
      []
    ),
  ]
},

{
  num: 3, start: "2026-05-18", end: "2026-05-22", phase: "solo-beginner",
  theme: "Vietnamese family classics",
  goal: "Two iconic Vietnamese braises (thịt kho, cá kho) + your first canh (clear soup). These are dishes your mom would recognize.",
  dinners: [
    m("Mon", "Caramel-pork-belly braise with eggs, rice, boiled greens", "Thịt kho trứng (small batch)", "60 min (30 active)",
      ["¾ lb pork belly cubed", "3 hard-boiled eggs (peeled)", "1 tbsp sugar", "Coconut water (1 cup) or water", "3 tbsp fish sauce", "Garlic, shallot, pepper", "Rice", "Bok choy"],
      [
        "Hard-boil 3 eggs (12 min cold start). Peel.",
        "In small pot: 1 tbsp sugar + 1 tsp water; cook on medium until amber-caramel (~3 min). Don't burn.",
        "Add pork belly + minced shallot + garlic; toss to coat. Add coconut water (or water) until pork is just submerged.",
        "Add 3 tbsp fish sauce, ½ tsp pepper, peeled eggs.",
        "Simmer covered 45 min, uncover last 15 min to reduce sauce to glaze.",
        "Serve over rice with quick-boiled bok choy."
      ],
      "This is THE Vietnamese comfort dish. Tastes better day 2 and day 3. Make-ahead Sunday plan: cook full pot, eat all week.",
      [{ n: "Pork belly", q: "1 lb", s: "wf" }, { n: "Coconut water", q: "1 can", s: "kp" }, { n: "Baby bok choy", q: "1 head", s: "wf" }]
    ),
    m("Tue", "Leftover thịt kho + canh rau (clear vegetable soup) + rice", "", "15 min (leftover meat)",
      ["Leftover thịt kho", "Bok choy or napa cabbage", "Pork or chicken broth (or water + Knorr)", "Scallion, fish sauce"],
      [
        "Reheat thịt kho on low.",
        "Canh: 3 cups water + 1 tsp Knorr chicken + ½ tsp fish sauce + pinch MSG, bring to boil.",
        "Add chopped bok choy or napa; simmer 4 min. Off heat, scallion + pepper.",
        "Plate: rice + thịt kho on top, canh in a bowl on the side.",
      ],
      "The Vietnamese rule: every meal has dry dish + wet dish (canh). Even on leftover nights, the canh takes 8 minutes.",
      [{ n: "Napa cabbage", q: "small head", s: "kp" }]
    ),
    m("Wed", "Caramel-fish braise with rice + cucumber", "Cá kho tộ", "30 min",
      ["2 catfish steaks or salmon fillets (~½ lb total)", "1 tbsp sugar", "2 tbsp fish sauce", "Shallot, garlic, scallion", "1 chili (optional)", "Rice", "Cucumber"],
      [
        "Pat fish dry. Season both sides with salt + pepper.",
        "In small pot: 1 tbsp sugar + 1 tsp water → amber caramel.",
        "Add minced shallot + garlic; sizzle 20 sec.",
        "Lay fish in. Add 2 tbsp fish sauce + ½ cup water + chili if using.",
        "Simmer covered 12 min, uncover and baste 5 min.",
        "Top with scallion + cracked pepper. Serve over rice with cucumber."
      ],
      "Salmon works beautifully here even though it's not traditional. The caramel + fish sauce combo is the Vietnamese version of teriyaki.",
      [{ n: "Salmon fillet or catfish steak", q: "½ lb", s: "wf" }, { n: "Cucumber", q: "1", s: "wf" }]
    ),
    m("Thu", "Lemongrass-pork meatballs over rice + pickled veg", "Nem nướng tại nhà (lazy)", "25 min",
      ["½ lb ground pork", "2 stalks lemongrass (or 1 tbsp paste)", "Shallot, garlic", "Fish sauce, sugar, pepper", "Rice", "Carrot + daikon for quick pickle, OR cucumber"],
      [
        "Quick pickle: shred ½ carrot + ¼ daikon (or 1 cucumber). Toss with 1 tbsp rice vinegar + 1 tsp sugar + pinch salt. Set aside.",
        "Mince white parts of lemongrass extremely fine; mix with ½ lb pork, 1 tbsp fish sauce, 1 tsp sugar, 1 tsp minced shallot, 1 clove garlic minced, ½ tsp pepper.",
        "Form 8 small patties (flatter = faster cook).",
        "Pan-fry 1 tbsp oil over medium-high, 3 min per side until caramelized.",
        "Plate over rice with pickled veg. Drizzle nước chấm (recipe Week 2 Tue)."
      ],
      "Mince lemongrass like garlic — the white bottom 4 inches only, super fine. Big chunks are stringy and unpleasant.",
      [{ n: "Ground pork", q: "1 lb", s: "wf" }, { n: "Lemongrass stalks", q: "2", s: "kp" }, { n: "Carrot", q: "1", s: "wf" }, { n: "Daikon", q: "small piece", s: "kp" }]
    ),
    m("Fri", "Pho-style quick noodle soup using leftover broth", "Phở gà nhanh", "20 min",
      ["Pho rice noodles (1 brick)", "Leftover chicken or pork broth + boost", "Sliced beef sirloin OR poached chicken from week", "Onion, ginger (charred)", "Star anise (optional)", "Cinnamon stick (optional)", "Scallion, cilantro, lime, sriracha, hoisin", "Bean sprouts (optional)"],
      [
        "Soak noodles in hot tap water 25 min until pliable; drain.",
        "Char ½ onion + 2-inch ginger over open flame or dry pan until blackened.",
        "In pot: 4 cups broth + charred aromatics + 1 star anise + 1 cinnamon stick + 1 tbsp fish sauce + ½ tsp sugar + 1 tsp Knorr chicken. Simmer 12 min, fish out aromatics.",
        "Slice raw beef paper-thin (freezer 20 min first makes slicing easy).",
        "Boil noodles 30 sec in soup pot; transfer to bowl. Top with raw beef slices.",
        "Pour boiling soup over to cook beef. Garnish: scallion, cilantro, lime, sriracha + hoisin on side."
      ],
      "30-second pho > 12-hour pho 80% of the time when you live alone. The aromatic char + Knorr + fish sauce gets you 90% of the way there.",
      [{ n: "Beef sirloin (very thin slice)", q: "¼ lb", s: "wf" }, { n: "Cilantro", q: "1 bunch", s: "wf" }, { n: "Bean sprouts (optional)", q: "small bag", s: "kp" }]
    ),
  ]
},

{
  num: 4, start: "2026-05-25", end: "2026-05-29", phase: "solo-beginner",
  theme: "Quick noodle bowls — pasta meets Asian",
  themeVn: "Tuần mì nhanh — pasta gặp châu Á",
  goal: "Five fast noodle dinners under 30 min — two Italian pastas (aglio-olio, carbonara) and three Asian noodle bowls. Build a 'tired-Wednesday' repertoire.",
  goalVn: "Năm bữa mì nhanh dưới 30 phút — hai mì Ý cổ điển và ba bát mì châu Á. Xây vốn các bữa tối 'mệt giữa tuần'.",
  dinners: [
    m("Mon", "Aglio e olio (garlic-oil spaghetti)", "", "15 min",
      ["100 g spaghetti", "4 cloves garlic", "Red pepper flakes", "Parsley OR scallion", "Olive oil, salt, parmesan, lemon"],
      [
        "Boil pasta in HEAVILY salted water (tastes like ocean) until 1 min before package time.",
        "Meanwhile: 3 tbsp olive oil + thinly sliced garlic in pan, low heat. Coax garlic to pale gold (4 min). Add pinch chili flakes off heat.",
        "Reserve 1 cup pasta water. Drain pasta (don't rinse).",
        "Add pasta to garlic oil + ¼ cup pasta water. Toss vigorously 60 sec — sauce should emulsify and coat.",
        "Off heat: chopped parsley, big squeeze lemon, grated parmesan."
      ],
      "Pasta water is liquid gold — its starch is what makes the oil cling to noodles instead of pooling.",
      [{ n: "Parsley (or use scallion)", q: "1 small bunch", s: "wf" }]
    ),
    m("Tue", "Bún thịt nướng — Vietnamese grilled pork rice noodle bowl", "Bún thịt nướng", "30 min (15 marinate)",
      ["½ lb pork shoulder thin-sliced (or pork chops)", "Marinade: 2 stalks lemongrass + 3 cloves garlic + shallot + 2 tbsp fish sauce + 2 tbsp sugar + 1 tbsp soy + 1 tbsp oil + pepper", "1 pack rice vermicelli (bún)", "Lettuce, cucumber, mint, cilantro", "Pickled carrot+daikon (rice vinegar+sugar+salt)", "Crushed peanuts (KP)", "Fried shallots", "Nước chấm (4 tbsp fish sauce + 4 tbsp lime + 4 tbsp sugar + 8 tbsp warm water + minced garlic + chili)"],
      [
        "Marinate pork 15 min minimum (longer = better). Mince lemongrass white parts ultra-fine.",
        "Boil bún 4 min; rinse cold; drain. Quick-pickle shredded carrot+daikon.",
        "Stir-fry pan very hot. 1 tbsp oil. Sear pork in single layer 90 sec/side until caramelized. Don't crowd — work in batches.",
        "Bowl: bún → lettuce + cucumber + herbs around the edge → pork on top → pickled veg.",
        "Drizzle nước chấm + crushed peanuts + fried shallots. Mix at the table."
      ],
      "Bún thịt nướng is the Saigon weeknight bowl. Multiple textures, build-your-own, light enough that you don't food-coma. Brother will ask for this.",
      [{ n: "Pork shoulder thin-sliced", q: "½ lb", s: "kp" }, { n: "Rice vermicelli (bún)", q: "1 pack", s: "kp" }, { n: "Lemongrass", q: "2 stalks", s: "kp" }, { n: "Lettuce", q: "1 head", s: "wf" }, { n: "Mint", q: "1 bunch", s: "wf" }, { n: "Cilantro", q: "1 bunch", s: "wf" }, { n: "Cucumber", q: "1", s: "wf" }, { n: "Carrot", q: "1", s: "wf" }, { n: "Limes", q: "2", s: "wf" }]
    ),
    m("Wed", "Hong Kong soy-sauce chow mein with chicken", "Mì xào xì dầu kiểu Hồng Kông", "20 min",
      ["6 oz dried Chinese egg noodles (thin)", "½ lb chicken thigh, sliced thin", "1 cup bean sprouts", "3 scallions cut in 2-inch lengths", "1 tsp grated ginger", "Sauce: 2 tbsp light soy + 1 tbsp dark soy + 1 tsp sesame oil + 1 tsp sugar + ¼ cup chicken broth (water + Knorr)"],
      [
        "Marinate chicken: 1 tsp soy + 1 tsp cornstarch + ½ tsp pepper + 1 tsp oil + minced ginger. 5 min.",
        "Par-boil noodles 90 sec (al dente — they finish in the pan); drain; toss with 1 tsp oil to prevent sticking.",
        "Whisk sauce ingredients in a small bowl.",
        "Pan smoking-hot. 1 tbsp oil. Spread noodles in flat layer; press down; don't move 90 sec until bottoms golden + crisp. Flip; another 60 sec. Slide onto plate.",
        "Same pan, 1 tbsp oil. Sear chicken 90 sec; toss 90 sec until cooked.",
        "Add scallion whites + bean sprouts; toss 30 sec.",
        "Return noodles + pour sauce; toss 30 sec to coat. Scallion greens on top."
      ],
      "Crispy noodles on the bottom + soft on top is the HK signature. The trick is don't move them once you press them down — just listen for the sizzle drop.",
      [{ n: "Chicken thigh (boneless)", q: "½ lb", s: "wf" }, { n: "Bean sprouts", q: "small bag", s: "kp" }, { n: "Scallion", q: "1 bunch", s: "wf" }]
    ),
    m("Thu", "Spaghetti carbonara (real, no cream)", "Mì Ý carbonara", "25 min",
      ["100 g spaghetti", "2 oz pancetta or thick bacon, diced", "1 whole egg + 1 yolk", "30 g grated parmesan + extra", "Black pepper, salt"],
      [
        "Whisk 1 egg + 1 yolk + 30 g grated parm + lots of cracked pepper in a big bowl.",
        "Render pancetta in dry pan, low-medium, until fat releases and bits crisp (5 min). Off heat.",
        "Cook spaghetti in salted water; reserve 1 cup water; drain.",
        "Tip pasta into pancetta pan (still off heat) — toss to coat in fat.",
        "Pour into egg-cheese bowl + 3 tbsp pasta water. Toss FAST and continuously 90 sec — silky sauce forms.",
        "If too thick, splash more pasta water. Top with more parm + pepper."
      ],
      "The hot pasta cooks the eggs into a sauce; if the pan is too hot, you get scrambled eggs. Trust the pasta-water-residual-heat method.",
      [{ n: "Pancetta or thick bacon", q: "4 oz", s: "wf" }]
    ),
    m("Fri", "Gyudon — Japanese beef rice bowl", "Gyudon - Cơm thịt bò Nhật", "15 min",
      ["½ lb thinly-sliced beef (Korean BBQ cut at KP works)", "1 yellow onion, sliced thin", "Sauce: ¾ cup water + 1 tsp Hondashi + 3 tbsp soy + 3 tbsp mirin + 1 tbsp sugar + 1 tsp grated ginger", "2 cups cooked rice", "Scallion, optional soft-boiled egg, optional pickled red ginger (beni shoga, KP)"],
      [
        "Cook 2 cups rice. Slice onion thin half-moons.",
        "In pan: combine sauce ingredients + onion. Bring to simmer; cook covered 5 min until onion is translucent and soft.",
        "Add beef, separating slices into the broth. Simmer 3 min — beef should JUST cook through, not boil hard.",
        "Ladle beef + onion + a few spoons of sauce over rice. Top with scallion + soft-boiled egg + pickled ginger if you have it."
      ],
      "Gyudon is the Japanese answer to 'cheap fast filling weeknight dinner.' 15 minutes flat. Yoshinoya in a bowl — but better because the meat is fresher and you control the salt.",
      [{ n: "Thin-sliced beef (Korean BBQ cut)", q: "½ lb", s: "kp" }, { n: "Yellow onion", q: "1", s: "wf" }, { n: "Pickled red ginger (beni shoga)", q: "1 small jar (optional)", s: "kp" }]
    ),
  ]
},

{
  num: 5, start: "2026-06-01", end: "2026-06-05", phase: "solo-beginner",
  theme: "Asian noodles & broths",
  goal: "Five quick noodle dinners — instant ramen done right, real udon, lo mein, and a Vietnamese egg-noodle soup.",
  dinners: [
    m("Mon", "Upgraded Shin Ramyun with egg + bok choy + scallion", "", "10 min",
      ["1 pack Shin Ramyun (or any spicy instant ramen)", "1 egg", "Baby bok choy or any leafy green", "Scallion", "Sesame oil, drizzle of chili crisp"],
      [
        "Boil 2½ cups water (a bit less than package — the broth gets too thin otherwise).",
        "Add seasoning packets + noodles. After 90 sec, slide in 1 egg + halved bok choy.",
        "Cook 90 more sec; turn off heat with the egg yolk still soft.",
        "Bowl up. Top with sliced scallion, ¼ tsp sesame oil, spoon of chili crisp."
      ],
      "Less water than the package says = better broth. Egg goes in raw at 90 seconds — yolk stays jammy.",
      []
    ),
    m("Tue", "Hondashi udon with chicken + scallion", "Kake udon", "15 min",
      ["1 pack fresh udon (200g)", "Leftover poached chicken OR sliced chicken thigh", "Scallion", "1 tsp Hondashi", "Soy sauce, mirin (or rice vinegar + sugar), egg (optional)"],
      [
        "Broth: 2½ cups water + 1 tsp Hondashi + 1 tbsp soy + 1 tsp sugar + ½ tsp salt. Simmer 3 min.",
        "If using raw chicken: thinly slice, simmer in broth 4 min until cooked.",
        "Add fresh udon, simmer 90 sec to heat through.",
        "Crack a soft-cooked egg or raw egg yolk into bowl (optional). Top with sliced scallion."
      ],
      "Hondashi udon broth is the most forgiving recipe in this whole plan — you cannot mess it up. Memorize the ratio: 2½ cups water + 1 tsp Hondashi + 1 tbsp soy.",
      [{ n: "Scallion", q: "1 bunch", s: "wf" }]
    ),
    m("Wed", "Chicken lo mein", "", "20 min",
      ["1 pack dried egg noodles (~6 oz)", "1 chicken thigh, sliced", "1 cup mixed veg (carrot, bok choy, mushroom, whatever)", "Garlic, ginger", "Soy sauce, oyster sauce, sesame oil, sugar"],
      [
        "Sauce: 1 tbsp soy + 1 tbsp oyster + 1 tsp sugar + ½ tsp dark soy if you have it + 1 tsp sesame oil + ¼ cup water. Whisk.",
        "Boil noodles per package — usually 3 min; drain, toss with 1 tsp oil so they don't stick.",
        "Stir-fry pan very hot. 1 tbsp oil. Sear chicken in single layer 90 sec; toss 60 sec until cooked.",
        "Add minced garlic + ginger 20 sec; add veg, toss 90 sec.",
        "Add noodles + sauce; toss 60 sec to coat. Top with scallion."
      ],
      "Dark soy sauce (kecap manis adjacent) gives lo mein the brown color. If you don't have it, the dish is paler but still tastes great.",
      [{ n: "Chicken thigh", q: "1 lb", s: "wf" }, { n: "Mixed veg (carrot, bok choy, mushroom)", q: "as you like", s: "wf" }]
    ),
    m("Thu", "Vietnamese egg-noodle soup", "Mì hoành thánh nhanh", "20 min",
      ["1 pack dried egg noodles", "Leftover chicken broth OR water + Knorr", "Frozen wontons OR leftover sliced pork", "Bok choy", "Scallion, fried shallot (KP), white pepper", "Fish sauce, soy"],
      [
        "Broth: 3 cups water + 1 tbsp Knorr chicken + 1 tsp fish sauce + ½ tsp sugar + ¼ tsp white pepper. Simmer.",
        "Cook 4 frozen wontons in the broth 4 min (or simmer leftover meat to heat).",
        "In separate pot, boil egg noodles 3 min. Drain, place in bowl.",
        "Quick-blanch bok choy in broth 1 min.",
        "Pour broth + wontons + bok choy over noodles. Top with scallion + crispy fried shallot."
      ],
      "Crispy fried shallots (a small jar at KP, $4) is the instant flavor upgrade for any Vietnamese soup. Worth keeping in pantry.",
      [{ n: "Frozen wontons (small bag)", q: "1 bag", s: "kp" }, { n: "Crispy fried shallots (jar)", q: "1 small jar", s: "kp" }]
    ),
    m("Fri", "Indomie Mi Goreng + fried egg + cucumber salad", "", "8 min",
      ["1 pack Indomie Mi Goreng", "1 egg", "Cucumber", "Lime, scallion, optional chili crisp"],
      [
        "Boil noodles 3 min; drain.",
        "In drained pot: empty all 5 seasoning packets. Add noodles back, toss to coat.",
        "Fried egg sunny-side in separate pan.",
        "Plate noodles, top with egg, scallion, lime squeeze. Sliced cucumber on side."
      ],
      "Indomie is unironically incredible. The 5-packet seasoning is worth the silliness — sweet soy + chili oil + fried garlic + fried onion + onion powder.",
      [{ n: "Cucumber", q: "1", s: "wf" }]
    ),
  ]
},

{
  num: 6, start: "2026-06-08", end: "2026-06-12", phase: "solo-beginner",
  theme: "Recap & prep for family arrival",
  goal: "Cook your favorites from weeks 1–5 with confidence; freezer/pantry prep for the family week ahead.",
  dinners: [
    m("Mon", "Steak + rice + bok choy (re-do, no notes)", "", "25 min",
      ["Same as Week 1 Mon"],
      ["See Week 1 Monday — re-execute from memory."],
      "If you can do this without consulting the recipe, you've banked one solid weeknight dinner forever.",
      [{ n: "Ribeye or NY strip", q: "8oz", s: "wf" }, { n: "Baby bok choy", q: "2", s: "wf" }]
    ),
    m("Tue", "Thịt kho — DOUBLE BATCH for family week", "", "75 min (mostly hands-off)",
      ["1.5 lb pork belly", "5 hard-boiled eggs", "Caramel + fish sauce + coconut water as Week 3"],
      [
        "Same method as Week 3 Mon — but DOUBLE the recipe.",
        "Cool fully; refrigerate. The braise reheats beautifully through the weekend and Monday for guests.",
        "Tonight: serve over rice with quick-boiled greens."
      ],
      "Thịt kho keeps 5+ days fridge, freezes 1 month. Cooking Tuesday means it tastes EVEN BETTER when family arrives Sunday/Monday.",
      [{ n: "Pork belly", q: "1.5 lb", s: "wf" }, { n: "Coconut water", q: "1 can", s: "kp" }, { n: "Bok choy", q: "1", s: "wf" }]
    ),
    m("Wed", "Pesto-tomato pasta (Week 4 Fri re-do)", "", "12 min",
      ["See Week 4 Fri"],
      ["Re-execute from memory."],
      "Quick + uses the jar of pesto in your fridge.",
      [{ n: "Cherry tomatoes", q: "1 pint", s: "wf" }]
    ),
    m("Thu", "Garlic shrimp + rice + stir-fried gai lan", "", "25 min",
      ["½ lb shrimp", "1 bunch gai lan", "Rice", "All pantry"],
      [
        "Combine Week 1 Thu (garlic shrimp) + Week 2 Mon (gai lan) techniques.",
        "Stir-fry gai lan first, set aside warm. Then shrimp.",
        "Plate over rice."
      ],
      "Cooking two dishes simultaneously on a 2-burner cooktop is a real skill. This is good practice for next week's family meals.",
      [{ n: "Shrimp", q: "½ lb", s: "wf" }, { n: "Gai lan", q: "1 bunch", s: "kp" }]
    ),
    m("Fri", "Cơm trứng + canh — light night before family arrives", "", "15 min",
      ["See Week 1 Fri + Week 3 Tue canh"],
      ["Make rice + fried egg + simple canh."],
      "Light and easy — save energy for tomorrow's airport pickup and shopping run for the family week.",
      []
    ),
  ]
},

// ═══════════════════════════════════════════════════════════════════
// PHASE 2 — FAMILY VISIT (Week 7) — 3 PEOPLE
// ═══════════════════════════════════════════════════════════════════

{
  num: 7, start: "2026-06-15", end: "2026-06-19", phase: "family-visit",
  theme: "Family-style Vietnamese — multi-dish shared meals",
  goal: "Cook the way mom does: 1 main + 1 vegetable + 1 canh, all served at once on the table to share over rice. Three people = bigger pot, more dishes, more love.",
  dinners: [
    m("Mon", "Family welcome dinner: thịt kho + rau muống xào + canh bí (squash soup) + rice", "", "40 min (thịt kho is leftover)",
      ["Leftover thịt kho from Week 6", "1 bunch water spinach", "1 small kabocha or zucchini", "Pork bones or chicken broth", "Garlic, scallion"],
      [
        "Reheat thịt kho on low.",
        "Canh bí: 4 cups broth + chunks of squash, simmer 15 min. Season with fish sauce + Knorr + pinch MSG. Top with scallion.",
        "Rau muống xào tỏi: heat oil hot, sizzle 4 cloves garlic, add water spinach, ½ tsp salt + 1 tsp fish sauce + ½ tsp sugar; toss 90 sec.",
        "Cook 3 cups rice.",
        "Plate everything in shared bowls in the center; rice in individual bowls."
      ],
      "Mom will smile when she sees thịt kho ready on her first night. The smell IS childhood.",
      [{ n: "Water spinach", q: "1 bunch", s: "kp" }, { n: "Kabocha or zucchini", q: "1", s: "wf" }, { n: "Scallion", q: "1 bunch", s: "wf" }]
    ),
    m("Tue", "Lemongrass grilled pork chops + cucumber salad + rice + canh chua basics", "Sườn nướng + canh chua đơn giản", "45 min",
      ["3 thin-cut pork chops", "Lemongrass, garlic, shallot", "Fish sauce, sugar, soy", "Tamarind paste OR lime", "Tomato, pineapple chunks (canned ok), bean sprouts", "Rice"],
      [
        "Marinate chops: 2 stalks lemongrass minced + 3 cloves garlic + shallot + 2 tbsp fish sauce + 2 tbsp sugar + 1 tbsp soy + 1 tbsp oil + pepper. 20 min.",
        "Pan-sear chops 3 min per side until caramelized. Rest.",
        "Canh chua: 4 cups broth + 1 tbsp tamarind (or 2 tbsp lime juice + ½ tsp sugar). Add tomato chunks + pineapple + bean sprouts last 60 sec. Season fish sauce + sugar + Knorr.",
        "Quick cucumber salad: sliced cucumber + 1 tbsp rice vinegar + ½ tsp sugar + pinch salt + chili.",
        "Plate everything family-style."
      ],
      "Real canh chua has fish + okra + bạc hà, but this 3-ingredient version (tomato + pineapple + sprouts) is what your mom probably makes when she's tired. It's still delicious.",
      [{ n: "Pork chops (thin-cut)", q: "1 lb", s: "wf" }, { n: "Lemongrass", q: "3 stalks", s: "kp" }, { n: "Tamarind paste OR extra limes", q: "1", s: "kp" }, { n: "Pineapple chunks (canned)", q: "1 small can", s: "kp" }, { n: "Bean sprouts", q: "small bag", s: "kp" }, { n: "Tomatoes", q: "2", s: "wf" }, { n: "Cucumber", q: "2", s: "wf" }]
    ),
    m("Wed", "Family stir-fry beef with pepper + steamed eggs (large) + bok choy + rice", "Bò xào, trứng hấp", "30 min",
      ["1 lb beef sirloin", "1 bell pepper, 1 onion", "5 eggs (steamed custard)", "1 large bunch bok choy or 4 baby", "Garlic, oyster, soy, fish sauce"],
      [
        "Marinate beef (Week 2 Wed recipe), scaled up.",
        "Beat 5 eggs + 1 cup warm water + 1 tsp Hondashi + 1 tsp soy. Steam in big bowl 18 min covered.",
        "Stir-fry bok choy with garlic + oyster sauce.",
        "Stir-fry beef with onion + bell pepper.",
        "Plate everything in 3 bowls in center; rice individually."
      ],
      "Plating Vietnamese family-style means putting all dishes in the middle and letting people serve themselves over their own rice. It feels generous.",
      [{ n: "Beef sirloin", q: "1 lb", s: "wf" }, { n: "Bell pepper", q: "1", s: "wf" }, { n: "Yellow onion", q: "1", s: "wf" }, { n: "Bok choy", q: "1 large", s: "wf" }]
    ),
    m("Thu", "Salmon cá kho + rau cải xào + rice + leftover canh", "", "30 min",
      ["3 salmon fillets", "Caramel braise as Week 3 Wed (scaled up)", "1 bunch napa cabbage", "Garlic, scallion"],
      [
        "Make caramel + add fish + braise 15 min.",
        "Stir-fry napa with garlic + 1 tbsp fish sauce + ½ tsp sugar.",
        "Reheat any leftover canh.",
        "Family rice + 3 dishes."
      ],
      "Salmon cá kho bridges Western fish (which dad/brother eat at the office cafeteria) and Vietnamese flavor (which mom prefers). Crowd-pleaser.",
      [{ n: "Salmon fillet", q: "1 lb", s: "wf" }, { n: "Napa cabbage", q: "1 small head", s: "kp" }]
    ),
    m("Fri", "Bún chả Hà Nội (lazy) — grilled pork + rice noodles + lettuce + nước chấm", "Bún chả", "45 min",
      ["1 lb ground pork", "1 lb pork shoulder thin-sliced", "Lemongrass, garlic, shallot, fish sauce, sugar, dark soy", "1 pack rice vermicelli (bún)", "Lettuce, cucumber, mint, cilantro, pickled carrot+daikon", "Limes, chili"],
      [
        "Patties: ground pork + minced lemongrass + shallot + 1 tbsp fish sauce + 1 tsp sugar + pepper. Form 12 small flat patties.",
        "Marinate sliced pork: 2 tbsp fish sauce + 2 tbsp sugar + 1 tbsp dark soy + minced shallot + garlic + 1 tbsp oil. 30 min.",
        "Pan-sear both in batches until caramelized (3 min/side patties; 90 sec/side slices).",
        "Boil bún rice vermicelli per package; rinse cold; drain.",
        "Quick pickle carrot + daikon (rice vinegar + sugar + salt).",
        "Nước chấm: 4 tbsp fish sauce + 4 tbsp lime + 4 tbsp sugar + 8 tbsp warm water + minced garlic + chili. Stir to dissolve.",
        "Serve: bowl of pickled veg + warm pork + nước chấm in center; bún + lettuce + herbs to assemble."
      ],
      "Bún chả is the dish you want to feed family. Multiple textures, build-your-own bowl, conversational. Spend the time on this one.",
      [{ n: "Ground pork", q: "1 lb", s: "wf" }, { n: "Pork shoulder thin-sliced", q: "1 lb", s: "kp" }, { n: "Rice vermicelli (bún)", q: "1 pack", s: "kp" }, { n: "Butter lettuce", q: "1 head", s: "wf" }, { n: "Mint", q: "1 bunch", s: "wf" }, { n: "Cilantro", q: "1 bunch", s: "wf" }, { n: "Carrot", q: "1", s: "wf" }, { n: "Daikon", q: "small piece", s: "kp" }, { n: "Lemongrass", q: "3 stalks", s: "kp" }, { n: "Limes", q: "4", s: "wf" }]
    ),
  ]
},

// ═══════════════════════════════════════════════════════════════════
// PHASE 3 — WITH BROTHER (Weeks 8–15) — 2 PEOPLE
// ═══════════════════════════════════════════════════════════════════

{
  num: 8, start: "2026-06-22", end: "2026-06-26", phase: "with-brother",
  theme: "Settling into 2-person rhythm",
  goal: "Two-portion versions of your strongest dishes; brother helps with prep on weekends.",
  dinners: [
    m("Mon", "Korean-style beef bulgogi over rice + cucumber kimchi", "", "30 min (15 min marinate)",
      ["¾ lb thin-sliced ribeye or sirloin", "Soy, sugar, sesame oil, garlic, ginger, pear or apple grated", "Kimchi (jar from KP) OR cucumber quick pickle", "2 cups rice", "Scallion, sesame seeds"],
      [
        "Marinate beef: ¼ cup soy + 2 tbsp sugar + 1 tbsp sesame oil + 4 cloves garlic + 1 tbsp grated ginger + ½ apple grated + pepper. 15 min.",
        "Cook rice (2 cups).",
        "Stir-fry pan very hot. Sear beef in single layer batches (don't crowd). 90 sec/side.",
        "Plate over rice with kimchi or cucumber pickle. Top with scallion + sesame seeds."
      ],
      "Asian pear or fuji apple grated into the marinade is the Korean tenderizer trick — enzymes that break down proteins.",
      [{ n: "Thin-sliced beef (Korean BBQ cut)", q: "1 lb", s: "kp" }, { n: "Kimchi (jar)", q: "1 small", s: "kp" }, { n: "Apple or pear", q: "1", s: "wf" }]
    ),
    m("Tue", "Carbonara x2 servings + simple side salad", "", "25 min",
      ["200 g spaghetti", "4 oz pancetta", "2 whole eggs + 2 yolks", "60 g parmesan", "Mixed greens, lemon, olive oil"],
      [
        "Scale Week 4 Thu carbonara to 2 portions.",
        "Salad: greens + olive oil + lemon + salt + parm shavings."
      ],
      "Carbonara is brother-friendly — fast, savory, doesn't need vegetables to feel complete.",
      [{ n: "Pancetta", q: "4 oz", s: "wf" }, { n: "Mixed greens", q: "1 box", s: "wf" }]
    ),
    m("Wed", "Vietnamese chicken curry over rice", "Cà ri gà", "40 min",
      ["1 lb bone-in chicken thighs", "1 sweet potato", "1 yellow onion", "1 lemongrass stalk", "1 small can coconut milk", "Vietnamese curry powder (cà ri Madras at KP)", "Fish sauce, sugar, salt", "2 cups rice"],
      [
        "Marinate chicken: 1 tbsp curry powder + 1 tbsp fish sauce + 1 tsp sugar + minced lemongrass + ½ tsp salt. 15 min.",
        "Cube sweet potato. Cube onion.",
        "Brown chicken in 1 tbsp oil 4 min/side; remove.",
        "Same pot: onion 3 min, sweet potato 2 min, 1 tbsp curry powder 30 sec.",
        "Return chicken; add coconut milk + 1 cup water. Simmer 25 min until potato tender.",
        "Adjust: 1 tsp fish sauce + ½ tsp sugar. Serve over rice (or with bread)."
      ],
      "Vietnamese curry is sweeter and lighter than Indian curry — coconut + lemongrass forward, not heavy with spices.",
      [{ n: "Bone-in chicken thighs", q: "1 lb", s: "wf" }, { n: "Sweet potato", q: "1 large", s: "wf" }, { n: "Yellow onion", q: "1", s: "wf" }, { n: "Coconut milk", q: "1 can", s: "kp" }, { n: "Vietnamese curry powder", q: "1 packet", s: "kp" }, { n: "Lemongrass", q: "1 stalk", s: "kp" }]
    ),
    m("Thu", "Mapo tofu + rice + sautéed bok choy", "", "25 min",
      ["1 block soft tofu", "¼ lb ground pork", "Doubanjiang (fermented chili bean paste)", "Sichuan peppercorns (optional)", "Garlic, ginger, scallion", "Soy, sugar, cornstarch", "2 baby bok choy", "Rice"],
      [
        "Cube tofu into ¾-inch blocks. Slip into salted hot water 5 min (firms it up); drain.",
        "Stir-fry pork in 1 tbsp oil until cooked + browned, breaking up.",
        "Add 1 tbsp doubanjiang + minced garlic + ginger; sizzle 30 sec until red oil.",
        "Add 1 cup water + 1 tbsp soy + ½ tsp sugar + tofu. Simmer 4 min.",
        "Slurry: 1 tsp cornstarch + 1 tbsp water; stir in. Simmer 1 min until glossy.",
        "Top with scallion + crushed Sichuan peppercorns (if you have them).",
        "Stir-fry bok choy in another pan with garlic + oyster."
      ],
      "Doubanjiang is the soul of mapo. KP carries Pixian Doubanjiang — that's the right one. Spoonful adds savory depth to every Sichuan dish.",
      [{ n: "Soft tofu", q: "1 block", s: "kp" }, { n: "Ground pork", q: "½ lb", s: "wf" }, { n: "Doubanjiang (Pixian)", q: "1 jar", s: "kp" }, { n: "Sichuan peppercorns (optional)", q: "small bag", s: "kp" }, { n: "Bok choy", q: "2", s: "wf" }]
    ),
    m("Fri", "Quick pho dinner (use pho cubes if tired)", "Phở", "25 min",
      ["See Week 3 Fri but doubled. Pho concentrate cubes (Quoc Viet brand at KP) work in a pinch."],
      ["Doubled portions. Optionally use store concentrate."],
      "Quoc Viet brand pho concentrate is shockingly good for what it is. No shame in using it on tired Fridays.",
      [{ n: "Beef sirloin", q: "½ lb", s: "wf" }, { n: "Cilantro", q: "1 bunch", s: "wf" }, { n: "Bean sprouts", q: "1 bag", s: "kp" }, { n: "Pho concentrate (optional)", q: "1 jar", s: "kp" }]
    ),
  ]
},

{
  num: 9, start: "2026-06-29", end: "2026-07-03", phase: "with-brother",
  theme: "Japanese week",
  goal: "Five Japanese-leaning dinners. Master the Japanese pantry: dashi, soy, mirin, sake.",
  dinners: [
    m("Mon", "Chicken katsu + cabbage slaw + rice", "", "30 min",
      ["2 chicken breasts (or thighs)", "Panko breadcrumbs", "Flour, 1 egg", "Tonkatsu sauce (Bull-Dog brand at KP)", "½ head green cabbage", "Lemon, rice"],
      [
        "Pound chicken to even ½-inch thickness. Salt + pepper.",
        "3-station bread: flour → beaten egg → panko. Press panko on firmly.",
        "Heat ½ inch veg oil in pan, ~340°F (panko sizzles immediately when dropped). Fry 3 min/side until deep gold.",
        "Drain on paper towel. Slice into strips.",
        "Shred cabbage paper-thin (use chef's knife). Plate with chicken + rice + tonkatsu sauce + lemon."
      ],
      "Cabbage shredded paper-thin tastes like a different vegetable than coarsely chopped cabbage. Worth the extra knife work.",
      [{ n: "Chicken breasts or thighs", q: "1 lb", s: "wf" }, { n: "Panko breadcrumbs", q: "1 bag", s: "kp" }, { n: "Tonkatsu sauce (Bull-Dog)", q: "1 bottle", s: "kp" }, { n: "Green cabbage", q: "½ head", s: "wf" }]
    ),
    m("Tue", "Salmon teriyaki + rice + spinach gomaae", "", "25 min",
      ["2 salmon fillets", "Soy, mirin, sake (or rice vinegar + sugar), sugar", "1 bunch spinach", "Toasted sesame seeds, sugar, soy", "Rice"],
      [
        "Pat salmon dry. Pan-sear skin-side down 4 min, flip 2 min.",
        "Same pan, lower heat: ¼ cup soy + 3 tbsp mirin + 2 tbsp sugar; reduce 90 sec to syrup.",
        "Glaze salmon, baste 3×.",
        "Gomaae: blanch spinach 60 sec; squeeze dry; chop. Toss with 2 tbsp ground sesame + 1 tbsp soy + 1 tsp sugar.",
        "Plate."
      ],
      "Real teriyaki sauce = soy + mirin + sugar reduced together. The bottled stuff is fine but you can make it in 90 seconds.",
      [{ n: "Salmon fillet", q: "¾ lb (2 fillets)", s: "wf" }, { n: "Spinach", q: "1 bunch", s: "wf" }, { n: "Mirin", q: "1 bottle", s: "kp" }]
    ),
    m("Wed", "Oyakodon (chicken & egg over rice)", "親子丼", "20 min",
      ["2 chicken thighs, sliced", "1 yellow onion, sliced", "4 eggs (lightly beaten, just barely)", "Dashi (1 cup) — water + 1 tsp Hondashi", "2 tbsp soy + 2 tbsp mirin + 1 tsp sugar", "Scallion, rice"],
      [
        "Cook 2 cups rice. Slice onion.",
        "In pan: dashi + soy + mirin + sugar + onion. Simmer 4 min until onion soft.",
        "Add chicken, simmer 5 min until cooked.",
        "Pour beaten eggs in a thin stream over the top. Cover; cook 90 sec — eggs should be just set, still glossy.",
        "Slide over hot rice in bowl. Top with scallion."
      ],
      "Don't fully scramble the eggs — they should look soft and unset. Residual heat finishes them.",
      [{ n: "Chicken thighs", q: "1 lb", s: "wf" }, { n: "Yellow onion", q: "1", s: "wf" }]
    ),
    m("Thu", "Shoyu ramen (real-ish, with leftover roast chicken or chashu shortcut)", "", "30 min",
      ["2 packs fresh ramen noodles (KP)", "Leftover chicken thigh or sliced ham/bacon as 'chashu' shortcut", "Hondashi or chicken broth", "Soy, mirin, sesame oil", "1 sheet nori", "Scallion, soft-boiled eggs (6½ min in boiling water)"],
      [
        "Soft-boil 2 eggs: 6½ min in already-boiling water. Ice bath. Peel. Halve.",
        "Tare (seasoning): 3 tbsp soy + 1 tbsp mirin + 1 tsp sesame oil + ½ tsp sugar in each bowl.",
        "Broth: 4 cups water + 2 tsp Hondashi + 1 tsp Knorr chicken; simmer 5 min.",
        "Boil noodles 90 sec; drain.",
        "Pour broth over tare in each bowl. Add noodles, sliced meat, halved egg, scallion, nori sheet."
      ],
      "The 'tare' (seasoning concentrate) at the bottom of the bowl is the actual flavor base for ramen. The broth is mostly the salt delivery vehicle.",
      [{ n: "Fresh ramen noodles", q: "2 packs", s: "kp" }, { n: "Nori sheets", q: "small pack", s: "kp" }]
    ),
    m("Fri", "Yaki udon (stir-fried udon with veg & meat)", "焼きうどん", "20 min",
      ["2 packs fresh udon", "½ lb sliced pork (or beef)", "1 bell pepper, ½ onion, 1 cup cabbage", "Garlic", "Soy, mirin, oyster sauce, Worcestershire (or extra soy)"],
      [
        "Sauce: 2 tbsp soy + 2 tbsp mirin + 1 tbsp oyster + 1 tbsp Worcestershire + 1 tsp sugar.",
        "Stir-fry pork in hot oil 2 min; remove.",
        "Same pan: garlic 15 sec, onion 90 sec, bell pepper 60 sec, cabbage 90 sec.",
        "Microwave udon to loosen 30 sec; add to pan.",
        "Add pork back + sauce; toss vigorously 90 sec. Plate."
      ],
      "Yaki udon vs. yakisoba: same dish, different noodle. Yaki udon is chewier and arguably better.",
      [{ n: "Sliced pork", q: "½ lb", s: "kp" }, { n: "Bell pepper", q: "1", s: "wf" }, { n: "Cabbage", q: "¼ head", s: "wf" }]
    ),
  ]
},

{
  num: 10, start: "2026-07-06", end: "2026-07-10", phase: "with-brother",
  theme: "Vietnamese deep cuts",
  goal: "Five dishes you grew up eating but haven't made yet. Build the muscle memory.",
  dinners: [
    m("Mon", "Bún bò Nam Bộ — grilled beef over rice noodles", "Bún bò Nam Bộ", "30 min",
      ["¾ lb sirloin or flank, sliced thin", "Lemongrass, garlic, shallot, fish sauce, sugar, oyster", "Rice vermicelli (bún)", "Lettuce, cucumber, herbs (mint, cilantro)", "Pickled carrot+daikon", "Crushed peanuts (KP)", "Crispy fried shallots", "Nước chấm"],
      [
        "Marinate beef: 1 tbsp fish sauce + 1 tbsp sugar + 1 tbsp oyster + 1 tsp dark soy + minced lemongrass (1 stalk) + 3 cloves garlic + minced shallot + 1 tbsp oil. 15 min.",
        "Boil bún 4 min; rinse cold; drain.",
        "Quick pickle carrot+daikon.",
        "Stir-fry pan smoking. Sear beef in single layer 60 sec, flip 30 sec. Remove (slightly pink in middle).",
        "Bowl: bun on bottom, lettuce + cucumber + herbs around, beef on top, peanuts + fried shallots, drizzle nước chấm."
      ],
      "Bún bò Nam Bộ is what you order at a Vietnamese restaurant when you don't want soup. Build-your-own-bowl, fresh, fast. Brother will love this.",
      [{ n: "Sirloin or flank", q: "¾ lb", s: "wf" }, { n: "Rice vermicelli", q: "1 pack", s: "kp" }, { n: "Lettuce", q: "1 head", s: "wf" }, { n: "Mint", q: "1 bunch", s: "wf" }, { n: "Cilantro", q: "1 bunch", s: "wf" }, { n: "Cucumber", q: "1", s: "wf" }, { n: "Crushed peanuts", q: "small bag", s: "kp" }, { n: "Lemongrass", q: "1 stalk", s: "kp" }]
    ),
    m("Tue", "Vietnamese clay-pot fish + rau muống + rice", "Cá kho tộ", "35 min",
      ["See Week 3 Wed — doubled. Use catfish steaks if you can find them at KP."],
      ["Same as Week 3 Wed, scaled to 2 portions, plus a side of stir-fried rau muống."],
      "Cá kho is even better day 2. Make extra.",
      [{ n: "Catfish steaks (or salmon)", q: "1 lb", s: "kp" }, { n: "Water spinach", q: "1 bunch", s: "kp" }]
    ),
    m("Wed", "Vietnamese chicken porridge", "Cháo gà", "45 min (mostly hands-off)",
      ["2 bone-in chicken thighs OR drumsticks", "1 cup jasmine rice", "1 inch ginger", "Scallion, cilantro", "Fish sauce, white pepper, fried shallots", "Lime, chili"],
      [
        "Toast 1 cup rice in dry pot 2 min until smelling nutty.",
        "Add 8 cups water + chicken + smashed ginger + 1 tsp salt. Simmer 35 min covered, occasional stir.",
        "Remove chicken; shred meat off bones; return to pot.",
        "Adjust: 2 tbsp fish sauce + ½ tsp Knorr + ¼ tsp white pepper.",
        "Bowl up. Top with scallion, cilantro, fried shallots, lime wedge, chili."
      ],
      "Cháo is Vietnamese sick-day food but it's also genuinely great any day. Toasting the rice first makes it taste deeper.",
      [{ n: "Bone-in chicken thighs", q: "1 lb", s: "wf" }, { n: "Cilantro", q: "1 bunch", s: "wf" }]
    ),
    m("Thu", "Stir-fried morning glory with garlic + grilled pork chops + rice", "Rau muống xào tỏi + sườn nướng", "30 min",
      ["1 bunch water spinach", "2 thin pork chops", "Lemongrass, garlic, fish sauce, sugar, oyster"],
      [
        "Marinate chops (Week 7 Tue recipe).",
        "Stir-fry rau muống with 4 cloves garlic + fish sauce.",
        "Pan-sear chops 3 min/side.",
        "Plate over rice with chops + greens."
      ],
      "Two dishes + rice = the simplest Vietnamese family meal structure. You're ready for this without consulting recipes by now.",
      [{ n: "Pork chops", q: "¾ lb", s: "wf" }, { n: "Water spinach", q: "1 bunch", s: "kp" }, { n: "Lemongrass", q: "2 stalks", s: "kp" }]
    ),
    m("Fri", "Bánh mì at home — bread, pâté, cold cuts, pickled veg, herbs", "Bánh mì thịt nguội", "15 min",
      ["2 demi baguettes (Whole Foods)", "Vietnamese pâté (small can at KP) OR liverwurst", "Sliced ham + headcheese (or just ham)", "Mayo (Kewpie ideal)", "Pickled carrot+daikon (still in fridge from Mon)", "Cilantro, jalapeño, cucumber", "Maggi"],
      [
        "Toast baguettes briefly in dry pan or oven.",
        "Slice horizontally; spread pâté on bottom + Kewpie mayo on top.",
        "Layer: cold cuts → pickled veg → cucumber → cilantro → jalapeño slices.",
        "Drizzle Maggi inside. Close. Eat."
      ],
      "Vietnamese pâté in a can ($3 at KP) is the secret. The bread + pâté + Maggi + pickled veg is the holy bánh mì equation.",
      [{ n: "Demi baguettes", q: "2", s: "wf" }, { n: "Vietnamese pâté (can)", q: "1 small", s: "kp" }, { n: "Sliced ham + headcheese", q: "small pack", s: "kp" }, { n: "Kewpie mayo", q: "1 bottle", s: "kp" }, { n: "Jalapeño", q: "1", s: "wf" }]
    ),
  ]
},

{
  num: 11, start: "2026-07-13", end: "2026-07-17", phase: "with-brother",
  theme: "Pasta level-up",
  goal: "Beyond the basics: bolognese, lemon-cream, browned-butter sage, baked ziti, anchovy-bread-crumb.",
  dinners: [
    m("Mon", "Quick weeknight bolognese over pappardelle (or penne)", "", "45 min",
      ["¾ lb ground beef (or beef-pork blend)", "1 carrot, 1 celery, ½ onion (soffritto)", "Garlic", "1 cup whole milk", "1 cup crushed tomato", "Parmesan rind", "Pasta", "Olive oil, butter, salt, pepper, parm"],
      [
        "Mince carrot + celery + onion FINE. Sweat in olive oil + butter, low, 8 min until soft and sweet.",
        "Add ground meat; brown 5 min, breaking up.",
        "Add 1 cup milk; simmer 10 min until evaporated.",
        "Add 1 cup tomato + parm rind + pinch salt; simmer 20 min on low (lid ajar).",
        "Cook pasta in salted water; drain reserving water.",
        "Toss in sauce + splash pasta water + butter + parm."
      ],
      "Real bolognese has milk in it (cooks before tomato) — gives the meat a tender, lush quality. Don't skip.",
      [{ n: "Ground beef (or blend)", q: "1 lb", s: "wf" }, { n: "Carrot", q: "1", s: "wf" }, { n: "Celery", q: "1 stalk", s: "wf" }, { n: "Whole milk", q: "1 small", s: "wf" }, { n: "Pappardelle or penne", q: "1 box", s: "wf" }]
    ),
    m("Tue", "Lemon-cream chicken pasta", "", "25 min",
      ["1 chicken breast, sliced thin", "200g pasta (linguine/penne)", "1 lemon (zest + juice)", "½ cup heavy cream", "Garlic, parm, parsley", "Butter, salt, pepper"],
      [
        "Salt chicken slices. Sear in butter + oil over high 90 sec/side; remove.",
        "Same pan: minced garlic 20 sec; cream + zest + ¼ cup pasta water + ½ tsp salt; simmer 3 min.",
        "Boil pasta in salted water; drain reserving water.",
        "Toss pasta in sauce + chicken back in. Off heat: lemon juice + parm + parsley."
      ],
      "Lemon zest BEFORE cream + lemon juice AFTER. Heat kills citrus aroma; the zest gives floral, the juice gives acid.",
      [{ n: "Chicken breast", q: "¾ lb", s: "wf" }, { n: "Lemon", q: "2", s: "wf" }, { n: "Parsley", q: "small bunch", s: "wf" }]
    ),
    m("Wed", "Browned-butter sage pasta with crispy prosciutto", "", "20 min",
      ["200g penne or rigatoni", "4 tbsp butter", "Fresh sage (small package)", "2 oz prosciutto torn", "Parmesan, lemon, salt, pepper"],
      [
        "Boil pasta.",
        "Crisp torn prosciutto in dry pan 3 min until crackly; remove.",
        "Same pan: 4 tbsp butter + 8 sage leaves over medium. Swirl 4 min until butter smells nutty + golden brown bits form.",
        "Drain pasta reserving ½ cup water; toss in browned butter + 3 tbsp pasta water + lots of parm + lemon squeeze.",
        "Top with crispy prosciutto."
      ],
      "Brown butter is the most underrated weeknight upgrade. Pulls espresso-deep flavor from milk solids in 4 minutes.",
      [{ n: "Fresh sage", q: "1 small package", s: "wf" }, { n: "Prosciutto", q: "2 oz", s: "wf" }]
    ),
    m("Thu", "Spaghetti puttanesca", "", "20 min",
      ["200 g spaghetti", "3 anchovy fillets in oil", "2 tbsp capers", "½ cup olives (Kalamata)", "1 can crushed tomato", "Garlic, chili flake, parsley", "Olive oil"],
      [
        "Boil pasta in salted water.",
        "Pan: olive oil + sliced garlic + chopped anchovies + chili. Sizzle until anchovy melts (90 sec).",
        "Add capers + olives + tomato; simmer 8 min.",
        "Toss pasta in sauce + splash pasta water. Parsley on top. NO parmesan (Italians frown — but go ahead if you want)."
      ],
      "Anchovies in pasta sauce don't taste fishy — they melt into pure salty umami. Don't skip.",
      [{ n: "Anchovy fillets in oil", q: "1 small jar", s: "wf" }, { n: "Capers", q: "1 small jar", s: "wf" }, { n: "Kalamata olives", q: "small container", s: "wf" }]
    ),
    m("Fri", "Cacio e pepe (just cheese + pepper + pasta)", "", "15 min",
      ["200 g spaghetti or tonnarelli", "100 g pecorino romano (or 50/50 pecorino + parm)", "Lots of black peppercorns, freshly cracked", "Salt"],
      [
        "Boil pasta in salted water.",
        "Toast 1 tbsp cracked peppercorns in dry pan 60 sec.",
        "Add ½ cup pasta water to pan; simmer.",
        "When pasta is 1 min from done, transfer to pan with tongs.",
        "Off heat: handful grated pecorino, toss vigorously. Splash more pasta water as needed. The sauce should be glossy and clinging.",
        "Plate with extra pecorino + pepper."
      ],
      "Cacio e pepe fails when you add cheese to boiling-hot pan (curdles). Pull pan off heat first. Patience + tossing = creamy magic from 3 ingredients.",
      [{ n: "Pecorino Romano", q: "small wedge", s: "wf" }]
    ),
  ]
},

{
  num: 12, start: "2026-07-20", end: "2026-07-24", phase: "with-brother",
  theme: "Chinese home cooking",
  goal: "Five Chinese-American family-style dinners. The rice + 1 protein + 1 veg + 1 sauce-y dish formula.",
  dinners: [
    m("Mon", "Chinese tomato-egg stir-fry over rice", "番茄炒蛋", "15 min",
      ["4 eggs", "3 tomatoes", "Scallion", "Sugar, salt, soy, sesame oil", "Rice"],
      [
        "Cube tomatoes. Beat eggs with pinch salt.",
        "Pan very hot, 2 tbsp oil. Pour in eggs, stir-scramble 30 sec, set aside while still moist.",
        "Same pan, 1 tbsp oil. Tomatoes + 1 tsp sugar + ½ tsp salt; cook 4 min until breaking down.",
        "Return eggs; toss 30 sec. Drizzle 1 tsp soy + sesame oil. Top with scallion.",
        "Spoon over rice."
      ],
      "This is the Chinese 'I'm tired and broke' dinner — and it's somehow also one of the most satisfying things you'll ever eat.",
      [{ n: "Tomatoes", q: "4", s: "wf" }]
    ),
    m("Tue", "Cumin-lamb stir-fry (or beef) + rice + cucumber", "孜然羊肉", "25 min",
      ["¾ lb ground lamb or thin-sliced beef", "1 onion, 1 bell pepper", "1 tbsp ground cumin + 1 tsp whole cumin seed", "Chili flake", "Soy, oyster, sugar", "Garlic, scallion", "Rice + cucumber"],
      [
        "Sear meat in hot oil 3 min until browned.",
        "Add onion + bell pepper; toss 2 min.",
        "Add 1 tbsp cumin + 1 tsp whole cumin + 1 tsp chili flake + minced garlic; toss 30 sec.",
        "Sauce: 1 tbsp soy + 1 tbsp oyster + ½ tsp sugar + 2 tbsp water. Pour in; toss 30 sec.",
        "Scallion on top. Serve over rice with sliced cucumber."
      ],
      "Whole cumin seed AND ground cumin together = the deep Xinjiang flavor. Whole gives crunch + bursts; ground gives base.",
      [{ n: "Ground lamb or beef", q: "¾ lb", s: "wf" }, { n: "Bell pepper", q: "1", s: "wf" }, { n: "Cumin (whole + ground)", q: "small jars", s: "wf" }]
    ),
    m("Wed", "Garlic shrimp lo mein", "", "20 min",
      ["½ lb shrimp", "1 pack dried egg noodles", "1 cup mixed veg (snap peas, carrot, mushroom)", "Garlic, ginger", "Soy, oyster, sesame oil, sugar"],
      [
        "Sauce: 2 tbsp soy + 2 tbsp oyster + 1 tsp sugar + 1 tsp sesame oil + ¼ cup water.",
        "Boil noodles 3 min; drain; toss with 1 tsp oil.",
        "Pan hot. 1 tbsp oil. Sear shrimp 90 sec/side; remove.",
        "Same pan: garlic + ginger 20 sec; veg, toss 90 sec.",
        "Add noodles + sauce; toss. Add shrimp back. Plate."
      ],
      "Lo mein is a workhorse. Once you have the sauce ratio (2 soy + 2 oyster + 1 sugar + 1 sesame), you can vary protein + veg infinitely.",
      [{ n: "Shrimp", q: "½ lb", s: "wf" }, { n: "Snap peas", q: "small bag", s: "wf" }, { n: "Mushrooms", q: "small pack", s: "wf" }]
    ),
    m("Thu", "Black-pepper beef stir-fry over rice", "黑椒牛", "25 min",
      ["¾ lb sirloin sliced thin", "1 bell pepper, 1 onion", "Garlic, ginger", "Black pepper (LOTS, freshly cracked)", "Soy, oyster, dark soy, sugar, cornstarch", "Rice"],
      [
        "Marinate beef: 1 tsp soy + 1 tsp cornstarch + 1 tsp oil + ½ tsp pepper. 10 min.",
        "Sauce: 2 tbsp soy + 1 tbsp oyster + 1 tsp dark soy + 1 tsp sugar + 1 tbsp cracked pepper + ¼ cup water.",
        "Pan smoking. Sear beef 90 sec, remove just-pink.",
        "Onion + pepper 90 sec. Garlic + ginger 20 sec.",
        "Beef back + sauce; toss 30 sec until glossy.",
        "Plate over rice."
      ],
      "Black pepper beef from American Chinese restaurants is great — and 90% of the difference is just MORE pepper than you think is reasonable.",
      [{ n: "Sirloin", q: "¾ lb", s: "wf" }, { n: "Bell pepper", q: "1", s: "wf" }]
    ),
    m("Fri", "Egg drop soup + scallion pancake (frozen, KP) + rice", "", "20 min",
      ["3 eggs", "4 cups chicken broth (water + 2 tsp Knorr)", "Cornstarch, soy, white pepper, sesame oil", "Scallion", "1 frozen scallion pancake", "Rice for sides"],
      [
        "Pan-fry scallion pancake per package (5 min).",
        "Soup: bring broth to boil + 1 tsp soy + ¼ tsp white pepper + ½ tsp sugar + 1 tsp sesame oil.",
        "Slurry: 1 tbsp cornstarch + 2 tbsp water; stir into broth, simmer 60 sec to thicken.",
        "Pull off heat. Beat eggs in a measuring cup, drizzle in a thin stream while gently stirring with chopsticks (creates 'egg drop' ribbons).",
        "Top with scallion. Serve with sliced scallion pancake."
      ],
      "Pull soup off heat BEFORE drizzling egg, drizzle slowly while stirring once. Boiling soup = scrambled clumps. Off-heat + thin stream = ribbons.",
      [{ n: "Frozen scallion pancake", q: "1 box", s: "kp" }]
    ),
  ]
},

{
  num: 13, start: "2026-07-27", end: "2026-07-31", phase: "with-brother",
  theme: "Comfort + cookout",
  goal: "Five hearty crowd-pleasers — burgers, fried rice extravaganza, stew, mapo + dumplings, fish & chips.",
  dinners: [
    m("Mon", "Smashburgers + oven fries + simple slaw", "", "30 min",
      ["1 lb ground beef (80/20)", "Brioche or potato buns", "Cheddar slices", "Pickles", "Iceberg lettuce, tomato", "Special sauce: mayo + ketchup + pickle juice + smoked paprika", "Frozen fries", "½ cabbage for slaw, vinegar, sugar, salt"],
      [
        "Heat oven 425°F for fries; bake 18 min flipping once.",
        "Slaw: shred cabbage; toss with 2 tbsp rice vinegar + 1 tsp sugar + ½ tsp salt + 1 tbsp mayo.",
        "Form 4 loose 4 oz beef balls (don't over-handle). Salt + pepper.",
        "Stainless pan smoking-hot. Place balls; SMASH flat with spatula immediately. Salt again. Cook 90 sec — don't move.",
        "Flip; cheese on top; baste with butter; 60 sec.",
        "Toast buns. Build: bun + sauce + lettuce + patty + pickle + tomato + bun."
      ],
      "The smash MUST happen in the first 30 seconds while the patty is still raw. After that, the crust is set and smashing just makes it dry.",
      [{ n: "Ground beef 80/20", q: "1 lb", s: "wf" }, { n: "Brioche buns", q: "4-pack", s: "wf" }, { n: "Cheddar slices", q: "1 pack", s: "wf" }, { n: "Pickles", q: "1 jar", s: "wf" }, { n: "Iceberg lettuce", q: "1 head", s: "wf" }, { n: "Frozen fries", q: "1 bag", s: "wf" }, { n: "Cabbage", q: "½ head", s: "wf" }]
    ),
    m("Tue", "Yangzhou fried rice with shrimp, pork, peas, eggs", "扬州炒饭", "20 min",
      ["3 cups day-old rice", "¼ lb shrimp (small, peeled)", "¼ lb diced ham or char siu (KP)", "3 eggs", "½ cup frozen peas", "Garlic, scallion, soy, fish sauce, white pepper, sesame oil"],
      [
        "Cook 1.5 cups rice the night before; refrigerate.",
        "Pan very hot. 2 tbsp oil. Scramble eggs 30 sec, set aside.",
        "Same pan: shrimp 90 sec until just pink; ham 30 sec; peas 30 sec.",
        "Add cold rice; spread + toss 3 min, breaking clumps.",
        "Add eggs back. Season: 1 tbsp soy + ½ tsp fish sauce + ¼ tsp white pepper + ½ tsp sesame oil. Toss.",
        "Scallion last."
      ],
      "Yangzhou fried rice is the test dish for Chinese chefs. Each grain separate + glossy + savory. It's not hard, it's just specific: cold rice, hot pan, fast.",
      [{ n: "Small peeled shrimp", q: "¼ lb", s: "wf" }, { n: "Diced ham or char siu", q: "¼ lb", s: "kp" }, { n: "Frozen peas", q: "small bag", s: "wf" }]
    ),
    m("Wed", "Vietnamese beef stew over baguette or rice", "Bò kho", "75 min (60 hands-off)",
      ["1 lb beef chuck cubed", "1 large carrot", "1 onion", "Lemongrass + star anise + bay + cinnamon stick", "Tomato paste, fish sauce, sugar, curry powder", "Coconut water (1 cup)", "Baguette OR rice"],
      [
        "Marinate beef: 1 tbsp fish sauce + 1 tsp sugar + 1 tbsp curry powder + 1 tbsp tomato paste + minced lemongrass + garlic. 20 min.",
        "Brown beef in oil, working in batches. Remove.",
        "Same pot: chopped onion 4 min; star anise + bay + cinnamon 30 sec.",
        "Beef back + 3 cups water + 1 cup coconut water + 1 tbsp tomato paste + 1 tsp salt. Simmer covered 50 min.",
        "Add carrot chunks last 20 min.",
        "Serve over rice or with toasted baguette for dipping."
      ],
      "Bò kho is the Vietnamese answer to beef bourguignon. Better the next day. Also makes an unreal noodle soup if you have leftovers + bún.",
      [{ n: "Beef chuck", q: "1 lb", s: "wf" }, { n: "Carrots", q: "2 large", s: "wf" }, { n: "Star anise + cinnamon stick + bay", q: "small jars", s: "wf" }, { n: "Tomato paste", q: "1 small can", s: "wf" }, { n: "Coconut water", q: "1 can", s: "kp" }, { n: "Vietnamese curry powder", q: "1 packet (if you used last)", s: "kp" }, { n: "Baguette", q: "1", s: "wf" }]
    ),
    m("Thu", "Pan-fried dumplings + dipping sauce + cucumber salad", "锅贴", "20 min",
      ["1 bag frozen dumplings (KP, any flavor)", "Soy, rice vinegar, chili crisp, sesame oil, scallion", "1 cucumber"],
      [
        "Cucumber smash salad: smash cucumber with side of knife, chop. Toss with 1 tbsp rice vinegar + ½ tsp sugar + ½ tsp salt + 1 tsp sesame oil + 1 tsp chili crisp + minced garlic. 10 min in fridge.",
        "Pan: 1 tbsp oil over medium-high. Place dumplings flat-side down; fry 2 min until golden.",
        "Add ⅓ cup water + cover; steam 5 min.",
        "Uncover; cook 2 more min until water evaporates and bottoms recrisp.",
        "Dip: 2 tbsp soy + 1 tbsp rice vinegar + 1 tsp chili crisp + scallion."
      ],
      "Smashing cucumber instead of slicing creates jagged edges that grip the dressing. Real difference.",
      [{ n: "Frozen dumplings", q: "1 bag", s: "kp" }, { n: "Cucumber", q: "2", s: "wf" }]
    ),
    m("Fri", "Sheet-pan crispy salmon with miso glaze + bok choy + rice", "", "25 min",
      ["2 salmon fillets", "1 tbsp white miso + 1 tbsp mirin + 1 tbsp soy + 1 tsp sugar", "4 baby bok choy halved", "Sesame oil, rice"],
      [
        "Oven 425°F.",
        "Whisk miso + mirin + soy + sugar. Brush half on salmon (skin-on, skin down on tray).",
        "Toss bok choy with sesame oil + salt; arrange around salmon.",
        "Bake 12 min. Brush remaining glaze on salmon last 2 min.",
        "Serve with rice."
      ],
      "Sheet-pan dinners + induction-cooktop life: the oven is your friend. Lets you cook 2 things while doing nothing.",
      [{ n: "Salmon fillet", q: "¾ lb", s: "wf" }, { n: "Baby bok choy", q: "4", s: "wf" }, { n: "White miso", q: "small tub", s: "kp" }]
    ),
  ]
},

{
  num: 14, start: "2026-08-03", end: "2026-08-07", phase: "with-brother",
  theme: "Korean + Thai sampler",
  goal: "Five SE/E Asian dishes outside the Vietnamese-Chinese-Japanese core.",
  dinners: [
    m("Mon", "Korean spicy pork belly bibimbap-ish bowls", "Jeyuk Bokkeum", "30 min",
      ["¾ lb thin-sliced pork belly", "Gochujang, soy, sugar, sesame oil, garlic, ginger", "1 onion", "1 carrot, julienned", "1 cup spinach", "2 fried eggs", "Rice, sesame seeds"],
      [
        "Marinate pork: 2 tbsp gochujang + 1 tbsp soy + 1 tbsp sugar + 1 tsp sesame oil + 3 cloves garlic + 1 tsp ginger. 15 min.",
        "Cook rice. Blanch spinach 30 sec; squeeze; toss with sesame oil + salt + sesame seeds.",
        "Sauté carrot in 1 tsp oil 2 min, season salt.",
        "Sear pork in hot pan 3 min; add onion 2 min until pork caramelized.",
        "Bowl: rice + pork + carrot + spinach + fried egg on top. Sesame seeds, sesame oil drizzle."
      ],
      "Bibimbap is just 'mix + eat over rice'. The veg components store separately so leftovers reheat well.",
      [{ n: "Thin-sliced pork belly", q: "1 lb", s: "kp" }, { n: "Spinach", q: "1 bunch", s: "wf" }]
    ),
    m("Tue", "Thai basil chicken (pad krapow gai) over rice + fried egg", "ผัดกระเพรา", "15 min",
      ["¾ lb ground chicken (or thigh, chopped)", "Thai holy basil OR Italian basil", "5 cloves garlic + 2 Thai chilies (or jalapeño)", "Oyster, soy, dark soy, fish sauce, sugar", "2 eggs", "Rice"],
      [
        "Cook rice.",
        "Pound garlic + chili in a bowl with side of knife (or mortar). It should be a rough paste.",
        "Sauce: 1 tbsp oyster + 1 tbsp soy + 1 tsp dark soy + 1 tbsp fish sauce + 1 tsp sugar + 1 tbsp water.",
        "Stir-fry pan very hot. 2 tbsp oil. Garlic-chili paste 15 sec.",
        "Add chicken, break up + toss 3 min until cooked.",
        "Add sauce; toss 30 sec.",
        "Off heat: handful basil (it wilts).",
        "Crispy fry 2 eggs (lots of oil, edges blistered).",
        "Plate: rice + chicken + crispy egg on top."
      ],
      "Pad krapow is the Thai equivalent of comfort dinner. The crispy edge of the fried egg is non-negotiable.",
      [{ n: "Ground chicken", q: "1 lb", s: "wf" }, { n: "Thai basil OR regular basil", q: "1 bunch", s: "kp" }, { n: "Thai chili or jalapeño", q: "2", s: "wf" }]
    ),
    m("Wed", "Korean kimchi jjigae (kimchi stew) + rice", "김치찌개", "30 min",
      ["1.5 cups well-fermented kimchi (the older the better)", "¼ lb pork belly, sliced", "1 block tofu", "1 onion", "Gochujang, gochugaru (Korean chili flake), garlic", "Sesame oil, soy", "Scallion", "Rice"],
      [
        "Sauté pork in 1 tsp sesame oil 3 min until fat renders.",
        "Add kimchi (with juice) + 1 tbsp gochujang + 1 tsp gochugaru + sliced onion + garlic. Toss 3 min.",
        "Add 3 cups water + 1 tsp soy. Simmer 15 min.",
        "Slide tofu in (cubed); simmer 5 min.",
        "Top with scallion. Serve with rice."
      ],
      "Old, sour kimchi (3+ months in fridge) makes the BEST jjigae. Fresh kimchi is too crunchy and not funky enough. KP sells 'aged kimchi' specifically.",
      [{ n: "Aged kimchi", q: "1 jar (1 lb)", s: "kp" }, { n: "Pork belly", q: "¼ lb", s: "wf" }, { n: "Soft tofu", q: "1 block", s: "kp" }, { n: "Gochugaru", q: "1 small bag", s: "kp" }]
    ),
    m("Thu", "Thai red curry chicken with vegetables + jasmine rice", "แกงเผ็ดไก่", "30 min",
      ["1 lb chicken thighs cubed", "1 can coconut milk", "2 tbsp red curry paste (Maesri brand)", "1 bell pepper, 1 zucchini, 1 small eggplant", "Fish sauce, sugar, lime, Thai basil", "Rice"],
      [
        "Open coconut milk; spoon thick top into pot, simmer 4 min until oil separates.",
        "Add curry paste; fry 90 sec until fragrant.",
        "Add chicken; toss 3 min.",
        "Add rest of coconut milk + ½ cup water + 1 tbsp fish sauce + 1 tbsp sugar.",
        "Add bell pepper + zucchini + eggplant; simmer 12 min until veg tender.",
        "Off heat: lime juice + basil. Serve over rice."
      ],
      "Maesri brand red curry paste (4 oz can, $1.50 at KP) is the secret — better than the bigger jars. Frying the paste in coconut cream first is the key step.",
      [{ n: "Chicken thighs", q: "1 lb", s: "wf" }, { n: "Coconut milk", q: "1 can", s: "kp" }, { n: "Red curry paste (Maesri)", q: "1 can", s: "kp" }, { n: "Bell pepper", q: "1", s: "wf" }, { n: "Zucchini", q: "1", s: "wf" }, { n: "Asian eggplant", q: "1 small", s: "kp" }, { n: "Thai basil", q: "1 bunch", s: "kp" }]
    ),
    m("Fri", "Korean kimbap or bibimbap leftover bowl", "", "15 min",
      ["Leftover rice + leftover pork + any leftover veg", "Eggs", "Kimchi", "Sesame oil + sesame seeds + soy + chili crisp"],
      [
        "Microwave-warm rice. Top with whatever leftovers + a fried egg + kimchi.",
        "Drizzle sesame oil + soy + chili crisp. Mix and eat."
      ],
      "Friday is leftover bowl day. Use whatever's in the fridge. The sesame-oil-and-egg formula makes anything taste cohesive.",
      []
    ),
  ]
},

{
  num: 15, start: "2026-08-10", end: "2026-08-14", phase: "with-brother",
  theme: "Brother's last week — favorites + send-off",
  goal: "Cook the dishes you both like best from this summer; brother leaves end of week.",
  dinners: [
    m("Mon", "Bún chả Hà Nội (Week 7 Fri re-do for brother specifically)", "", "45 min",
      ["See Week 7 Fri — scaled to 2 portions"],
      ["Repeat Week 7 Fri at 2-portion scale."],
      "Brother probably asked for this again. Bún chả is a banger.",
      [{ n: "Ground pork", q: "½ lb", s: "wf" }, { n: "Pork shoulder thin-sliced", q: "½ lb", s: "kp" }, { n: "Rice vermicelli", q: "1 pack", s: "kp" }, { n: "Lettuce + mint + cilantro", q: "1 each", s: "wf" }, { n: "Carrot + daikon", q: "1 + small", s: "wf" }, { n: "Lemongrass", q: "2 stalks", s: "kp" }]
    ),
    m("Tue", "Bolognese (Week 11 Mon re-do)", "", "45 min",
      ["See Week 11 Mon"],
      ["Repeat Week 11 Mon."],
      "You've made this before — make it without the recipe.",
      [{ n: "Ground beef", q: "1 lb", s: "wf" }, { n: "Carrot + celery", q: "1 each", s: "wf" }, { n: "Pasta", q: "1 box", s: "wf" }]
    ),
    m("Wed", "Thai red curry (Week 14 Thu re-do)", "", "30 min",
      ["See Week 14 Thu"],
      ["Repeat with whichever vegetables look best at WF."],
      "By now you know the technique cold.",
      [{ n: "Chicken thighs", q: "1 lb", s: "wf" }, { n: "Coconut milk", q: "1 can", s: "kp" }, { n: "Vegetables (any)", q: "as you like", s: "wf" }]
    ),
    m("Thu", "Pho dinner (Week 9-style with all the trimmings)", "", "30 min",
      ["See Week 3 Fri / Week 9 Mon"],
      ["Make pho, the right way, with all the herbs and fixings on the table."],
      "Last pho with brother — make it nice. Lay out herbs and lime on a separate plate.",
      [{ n: "Beef sirloin", q: "½ lb", s: "wf" }, { n: "Pho noodles", q: "1 pack", s: "kp" }, { n: "Herbs (basil, cilantro)", q: "1 bunch each", s: "wf" }, { n: "Bean sprouts", q: "1 bag", s: "kp" }, { n: "Limes", q: "4", s: "wf" }]
    ),
    m("Fri", "Brother's send-off — smashburgers (Week 13 Mon)", "", "30 min",
      ["See Week 13 Mon"],
      ["Last dinner before brother flies. American comfort food finale."],
      "End the summer loud. Burgers + fries + a beer is a perfect goodbye dinner.",
      [{ n: "Ground beef 80/20", q: "1 lb", s: "wf" }, { n: "Brioche buns", q: "4-pack", s: "wf" }, { n: "Cheddar + pickles + lettuce", q: "1 each", s: "wf" }]
    ),
  ]
},

// ═══════════════════════════════════════════════════════════════════
// PHASE 4 — SOLO CONFIDENT (Weeks 16–19)
// ═══════════════════════════════════════════════════════════════════

{
  num: 16, start: "2026-08-17", end: "2026-08-21", phase: "solo-confident",
  theme: "Back to solo — favorites refined",
  goal: "Solo, but now you can cook. Five favorites at the level you couldn't do in May.",
  dinners: [
    m("Mon", "Steak + brown butter + green beans + rice (solo refined)", "", "25 min",
      ["1 NY strip", "1 handful green beans", "Butter, garlic, rice", "Salt, pepper, fish sauce, lemon"],
      [
        "Salt steak + rest 15 min.",
        "Boil green beans 3 min, drain.",
        "Cook rice.",
        "Sear steak in avocado oil 2½ min/side. Off heat: add 1 tbsp butter + sliced garlic + 1 tsp fish sauce + lemon squeeze. Baste 30 sec. Rest steak.",
        "Toss beans in the brown-butter-garlic pan after steak rests. Plate."
      ],
      "Brown-butter-fish-sauce baste is your signature steak move now. It's the move.",
      [{ n: "NY strip steak", q: "1", s: "wf" }, { n: "Green beans", q: "small bag", s: "wf" }]
    ),
    m("Tue", "Solo pad krapow + crispy egg (Week 14 Tue)", "", "15 min",
      ["See Week 14 Tue, halved"],
      ["Half portion. By now you don't need to read."],
      "Pad krapow is your weeknight sprint dinner — 15 min start to plate.",
      [{ n: "Ground chicken", q: "½ lb", s: "wf" }, { n: "Thai basil", q: "small bunch", s: "kp" }]
    ),
    m("Wed", "Cá kho (Week 3 Wed) + canh + rice — full Vietnamese trio", "", "30 min",
      ["Half-portion cá kho + small canh"],
      ["You can make this with eyes closed."],
      "The Vietnamese 'rice + meat + canh' triangle is your strongest comfort meal now.",
      [{ n: "Salmon fillet", q: "1 small", s: "wf" }, { n: "Bok choy", q: "1", s: "wf" }]
    ),
    m("Thu", "Carbonara (Week 4 Thu) — 1 person", "", "20 min",
      ["100g pasta + 2 oz pancetta + 1 whole egg + 1 yolk"],
      ["Same recipe, 1 portion."],
      "You've made this 3-4 times now. The egg-cheese-pasta-water timing is muscle memory.",
      [{ n: "Pancetta", q: "2 oz", s: "wf" }]
    ),
    m("Fri", "Upgraded Indomie + soft-boiled egg + bok choy + chili crisp", "", "10 min",
      ["1 Indomie + 1 egg + bok choy"],
      ["Same as Week 5 Fri but with a 6½-min soft-boiled egg instead of fried."],
      "Lazy Friday earned. You did good this week.",
      []
    ),
  ]
},

{
  num: 17, start: "2026-08-24", end: "2026-08-28", phase: "solo-confident",
  theme: "Try one new thing each night",
  goal: "Pick five techniques or dishes you haven't tried. Ambition, but small portions = low risk.",
  dinners: [
    m("Mon", "Risotto Milanese (saffron) — first risotto", "", "35 min",
      ["¾ cup arborio rice", "Pinch saffron", "3 cups warm chicken stock (water + 2 tsp Knorr)", "½ onion fine-diced", "¼ cup white wine OR rice vinegar+water", "Butter, parm, salt"],
      [
        "Warm stock with saffron pinch in small pot.",
        "Sauté onion in 1 tbsp butter low 5 min until translucent.",
        "Add rice; toast 90 sec until edges translucent.",
        "Add wine; stir until absorbed.",
        "Add stock 1 ladle at a time, stirring constantly until absorbed before next ladle. Total ~20 min.",
        "Off heat: 2 tbsp cold butter + ¼ cup parm. Beat in vigorously.",
        "Salt to taste. Plate immediately — should flow when shaken."
      ],
      "Risotto isn't hard, it's just attentive. Stand at the stove and stir. Pour wine, listen for the sizzle, add stock. Trust the rice.",
      [{ n: "Arborio rice", q: "small box", s: "wf" }, { n: "Saffron", q: "tiny jar", s: "wf" }, { n: "White wine (small bottle)", q: "1", s: "wf" }]
    ),
    m("Tue", "Chinese steamed whole fish — first whole fish", "清蒸鱼", "25 min",
      ["1 small whole fish (1 lb branzino or rockfish, scaled & gutted at WF counter)", "Ginger, scallion", "Soy, sugar, hot oil", "Cilantro, rice"],
      [
        "Score fish 3 slashes per side. Salt inside + out.",
        "Lay on plate with julienned ginger; place plate in steamer (improvise: rack in pot with 1 inch boiling water).",
        "Steam 10 min for a 1-lb fish (eyes go white, flesh flakes).",
        "While steaming: sauce = 3 tbsp soy + 1 tsp sugar + 2 tbsp water + ¼ tsp white pepper, simmered briefly.",
        "Drain plate juices. Top fish with julienned scallion + cilantro.",
        "Pour sauce around (not on) fish. Heat 2 tbsp oil + ½ tsp sesame oil until smoking; pour over fish — it sizzles.",
        "Serve with rice."
      ],
      "Whole fish is intimidating until you do it once. Ask the WF fish counter to scale + gut + clean. Then it's just steaming a piece of meat for 10 minutes.",
      [{ n: "Whole fish (branzino, rockfish, or sea bream — scaled+gutted)", q: "1 lb", s: "wf" }, { n: "Cilantro", q: "1 bunch", s: "wf" }]
    ),
    m("Wed", "Homemade dumplings (just folding — fillings simple)", "饺子", "60 min (fun)",
      ["1 pack dumpling wrappers (KP)", "½ lb ground pork + 1 cup minced cabbage", "Garlic, ginger, soy, sesame oil, sugar, white pepper", "Dipping sauce as Week 13 Thu"],
      [
        "Salt minced cabbage; rest 10 min; squeeze dry.",
        "Mix pork + cabbage + 1 tbsp soy + 1 tsp sesame oil + 1 tsp sugar + 1 tsp grated ginger + 2 cloves garlic + ½ tsp white pepper + ¼ cup water (stir in one direction until sticky).",
        "Wrap: 1 tsp filling per wrapper, wet edge with water, fold pleat or just press. Don't overfill.",
        "Pan-fry per Week 13 Thu method.",
        "Freeze any extras on a tray (they don't stick) then bag for later."
      ],
      "First time will be ugly. By the 30th dumpling you'll have a rhythm. Make 50, freeze 30 — instant future dinners.",
      [{ n: "Dumpling wrappers", q: "1 pack", s: "kp" }, { n: "Ground pork", q: "½ lb", s: "wf" }, { n: "Napa cabbage", q: "1 small head", s: "kp" }]
    ),
    m("Thu", "Frozen-dumpling soup with leftover dumplings", "", "15 min",
      ["10 of your frozen dumplings", "4 cups broth (water + Knorr + Hondashi)", "Bok choy or napa", "Scallion, sesame oil"],
      [
        "Broth: 4 cups water + 1 tbsp Knorr + 1 tsp Hondashi + 1 tsp soy + ½ tsp sugar + sesame oil.",
        "Drop frozen dumplings; simmer 6 min until they float.",
        "Add greens last 60 sec.",
        "Bowl. Scallion."
      ],
      "Yesterday's project becomes today's 15-minute dinner. This is the homemade-dumpling payoff.",
      [{ n: "Bok choy", q: "1", s: "wf" }]
    ),
    m("Fri", "Steak frites + green salad", "", "30 min",
      ["1 NY strip", "1 cup frozen fries (or par-boiled potato wedges)", "Mixed greens, mustard vinaigrette", "Butter, garlic, parsley"],
      [
        "Bake fries per package (425°F, 18 min).",
        "Salad: greens + 1 tsp Dijon + 1 tbsp red wine vinegar + 3 tbsp olive oil + salt + pepper, whisked.",
        "Sear steak with butter+garlic+parsley baste at end. Rest.",
        "Plate French-bistro style: steak + frites + small salad."
      ],
      "European weeknight dinner — bistro-perfect. The mustard-vinaigrette greens cut through the richness.",
      [{ n: "NY strip", q: "1", s: "wf" }, { n: "Mixed greens", q: "1 box", s: "wf" }, { n: "Dijon mustard", q: "1 jar", s: "wf" }]
    ),
  ]
},

{
  num: 18, start: "2026-08-31", end: "2026-09-04", phase: "solo-confident",
  theme: "The week of greens",
  goal: "Five vegetable-forward dinners. Almost zero microwaved frozen vegetables for 4 months — celebrate by making veg the star.",
  dinners: [
    m("Mon", "Garlic-charred broccoli + crispy tofu over rice", "", "25 min",
      ["1 head broccoli", "1 block firm tofu", "Garlic, scallion", "Soy, oyster, gochujang, sesame oil, rice vinegar, sugar", "Rice"],
      [
        "Press tofu 15 min between paper towels. Cube ¾-inch.",
        "Toss tofu in 1 tbsp cornstarch + ½ tsp salt.",
        "Pan: 3 tbsp oil. Fry tofu in single layer 2 min/side until golden 4 sides. Drain on paper towel.",
        "Cut broccoli into florets. Same pan: get smoking. Toss broccoli with 1 tbsp oil + ½ tsp salt; spread; don't move 2 min until charred. Toss; 90 more sec.",
        "Sauce: 1 tbsp soy + 1 tbsp oyster + 1 tsp gochujang + 1 tsp rice vinegar + 1 tsp sugar + 1 tsp sesame oil + 2 cloves garlic.",
        "Add tofu back + sauce; toss 30 sec. Plate over rice. Scallion."
      ],
      "Charred broccoli is the secret — you want black-edged tips, not 'bright green steamed.' Hot pan + don't stir for 2 minutes.",
      [{ n: "Broccoli", q: "1 head", s: "wf" }, { n: "Firm tofu", q: "1 block", s: "kp" }]
    ),
    m("Tue", "Mushroom + spinach pasta", "", "25 min",
      ["100g pasta", "8 oz cremini mushrooms", "1 bunch spinach", "Garlic, butter, white wine OR water", "Parmesan, lemon"],
      [
        "Boil pasta in salted water.",
        "Slice mushrooms. Pan: 1 tbsp butter + 1 tbsp oil. Mushrooms in single layer; don't stir 3 min until brown bottom; toss 2 min.",
        "Add 1 tbsp butter + minced garlic 30 sec.",
        "Splash 2 tbsp wine or water; add spinach in handfuls; wilt.",
        "Toss pasta in + ¼ cup pasta water + parm + lemon. Plate."
      ],
      "Mushrooms need SPACE in the pan. Crowded mushrooms steam gray; spread-out mushrooms brown gold.",
      [{ n: "Cremini mushrooms", q: "8 oz", s: "wf" }, { n: "Spinach", q: "1 bunch", s: "wf" }]
    ),
    m("Wed", "Sheet-pan miso-glazed eggplant + tofu + bok choy + rice", "", "25 min",
      ["1 large eggplant (or 2 Asian)", "1 block firm tofu cubed", "2 bok choy", "Miso glaze: 2 tbsp miso + 1 tbsp mirin + 1 tbsp soy + 1 tsp sesame oil + 1 tsp sugar", "Rice, scallion"],
      [
        "Oven 425°F.",
        "Cube tofu + eggplant. Toss with sesame oil + salt; spread on tray.",
        "Bake 18 min until eggplant soft + tofu golden.",
        "Brush with miso glaze; broil 3 min.",
        "Stir-fry bok choy on stovetop with garlic + oyster.",
        "Plate over rice."
      ],
      "Eggplant absorbs sauce like nothing else. Miso + eggplant is one of those food-pairings that should be illegal.",
      [{ n: "Globe or Asian eggplant", q: "1 large or 2 small", s: "wf" }, { n: "Firm tofu", q: "1 block", s: "kp" }, { n: "Bok choy", q: "2", s: "wf" }]
    ),
    m("Thu", "Vegetable lo mein (Week 12 Wed without shrimp)", "", "20 min",
      ["See Week 12 Wed but skip shrimp; double the vegetables"],
      ["Mushrooms, snap peas, carrot, bok choy, scallion."],
      "Vegetable-forward lo mein hits when you've been eating meat all week.",
      [{ n: "Mixed veg (mushroom, snap pea, carrot)", q: "as you like", s: "wf" }]
    ),
    m("Fri", "Big garlic-chili greens + soft-boiled egg over rice", "", "15 min",
      ["1 bunch gai lan + 1 bunch water spinach (or whatever's at KP)", "5 cloves garlic", "1 chili", "Soy, oyster, fish sauce", "1 egg, soft-boiled (6½ min)", "Rice"],
      [
        "Soft-boil egg.",
        "Boil greens 90 sec; drain.",
        "Pan: 2 tbsp oil + sliced garlic + chili. Sizzle 30 sec until garlic gold.",
        "Add greens + 1 tbsp oyster + 1 tsp fish sauce + 1 tsp soy + 1 tsp sugar. Toss 60 sec.",
        "Plate over rice. Halve soft egg on top."
      ],
      "May 3 you would have microwaved frozen veg. September 4 you make this from memory. That progress is real.",
      [{ n: "Gai lan", q: "1 bunch", s: "kp" }, { n: "Water spinach", q: "1 bunch", s: "kp" }]
    ),
  ]
},

{
  num: 19, start: "2026-09-07", end: "2026-09-11", phase: "solo-confident",
  theme: "Final week — your hits, packing up",
  goal: "Cook your absolute favorites from this whole 4-month journey. You leave with a playbook.",
  dinners: [
    m("Mon", "Steak + jasmine rice + boiled bok choy (Week 1 callback)", "", "25 min",
      ["See Week 1 Mon"],
      ["Same Monday as Week 1 — but cooked by a different cook now."],
      "Cook the same Monday you cooked your first week. Notice how much faster, calmer, more confident you are. That's the journey.",
      [{ n: "Ribeye or NY strip", q: "1", s: "wf" }, { n: "Baby bok choy", q: "2", s: "wf" }]
    ),
    m("Tue", "Bún chả Hà Nội (Week 7 Fri) — solo half portion", "", "40 min",
      ["See Week 7 Fri, scaled to 1 portion"],
      ["½ portion. Make extra for tomorrow's lunch."],
      "Your favorite dish from this whole plan. Solo version. The playbook is yours.",
      [{ n: "Ground pork", q: "½ lb", s: "wf" }, { n: "Rice vermicelli", q: "1 pack", s: "kp" }, { n: "Lettuce + herbs", q: "small", s: "wf" }, { n: "Lemongrass", q: "1 stalk", s: "kp" }]
    ),
    m("Wed", "Carbonara — your signature pasta", "", "20 min",
      ["See Week 4 Thu"],
      ["1 portion."],
      "Last carbonara in Oakland. Eat slowly.",
      [{ n: "Pancetta", q: "2 oz", s: "wf" }]
    ),
    m("Thu", "Pho gà nhanh (quick chicken pho)", "", "30 min",
      ["See Week 3 Fri"],
      ["Half portion."],
      "Soup for the soul. Especially good if it's foggy out.",
      [{ n: "Chicken thigh", q: "1", s: "wf" }, { n: "Pho noodles", q: "1 pack", s: "kp" }, { n: "Cilantro + bean sprouts", q: "1 each", s: "wf" }]
    ),
    m("Fri", "Cơm trứng — your last Oakland dinner", "Cơm trứng ốp la", "10 min",
      ["See Week 1 Fri"],
      ["Same exact dinner as Week 1 Friday."],
      "End where you started: rice + fried egg + a drizzle of Maggi. The simplest dinner is the most honest one. Pack up, fly home, you cooked.",
      []
    ),
  ]
},

];
