import React from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";
import htm from "https://esm.sh/htm@3.1.1";

import { PANTRY, PANTRY_CATEGORIES_ORDER, STORES } from "./data/pantry.js";
import { MEAL_PLAN, PHASES } from "./data/mealplan.js";
import { IMAGES, MEAL_IMG, PANTRY_IMG } from "./data/images.js";
import { MEAL_EXTRAS, WEEK_EXTRAS } from "./data/meal_extras.js";
import { BREAKFASTS } from "./data/breakfasts.js";
import { MEAL_TRANS, BREAKFAST_TRANS } from "./data/meal_translations.js";

// Route all third-party images through images.weserv.nl: a free public proxy that
// resizes, re-encodes to WebP, and caches at the edge. ~90% byte reduction vs raw originals.
// Also collapses ~50 third-party hosts into one, killing per-host TLS/DNS overhead.
const proxy = (url, w, h) => {
  if (!url) return null;
  // Strip protocol — weserv accepts both forms; shorter URL.
  const stripped = url.replace(/^https?:\/\//, "");
  const params = new URLSearchParams({ url: stripped, output: "webp", q: "75", w: String(w) });
  if (h) { params.set("h", String(h)); params.set("fit", "cover"); }
  return `https://images.weserv.nl/?${params.toString()}`;
};

// 2× the rendered size for retina displays.
const mealImageUrl = (week, day) => proxy(IMAGES[MEAL_IMG[`${week.num}-${day}`]], 200, 200);
const pantryImageUrl = (item) => proxy(IMAGES[PANTRY_IMG[item.id] || item.id], 160, 160);
const breakfastImageUrl = (id) => proxy(IMAGES[id], 200, 200);
const mealExtras = (week, day) => MEAL_EXTRAS[`${week.num}-${day}`] || {};

// Fuzzy-match a shopping ingredient name → image-category slug.
// First match wins. Patterns are intentionally broad so "Ribeye or NY strip"
// and "Sirloin or flank" both land on a beef image.
const INGREDIENT_RULES = [
  // proteins (most-specific first)
  [/\bground (beef|sirloin|chuck)/i,             "beef-ground"],
  [/\bground pork/i,                              "pork-ground"],
  [/\bground (lamb|chicken)/i,                   "lamb-ground"],
  [/thin[- ]sliced beef|korean bbq|beef.*shabu/i,"beef-thin-sliced"],
  [/thin[- ]sliced pork|pork shoulder.*sliced/i, "pork-shoulder-sliced"],
  [/(ribeye|ny strip|sirloin|flank|chuck|beef)/i,"beef-raw"],
  [/(boneless.*chicken|chicken thigh)/i,         "chicken-thigh-raw"],
  [/chicken (drumstick|leg)/i,                   "chicken-drumstick"],
  [/chicken breast/i,                             "chicken-breast-raw"],
  [/pork belly/i,                                 "pork-belly-raw"],
  [/pork chop/i,                                  "pork-chop-raw"],
  [/(salmon|fillet)/i,                           "salmon-raw"],
  [/(catfish)/i,                                 "catfish-raw"],
  [/whole fish|branzino|rockfish/i,              "whole-fish-raw"],
  [/shrimp/i,                                    "shrimp-raw"],
  [/(pancetta)/i,                                "pancetta"],
  [/(bacon)/i,                                   "bacon-strips"],
  [/(char siu|chinese.*pork)/i,                  "char-siu"],
  [/diced ham|ham\b/i,                           "ham-diced"],
  // vegetables
  [/bok choy/i,                                  "bok-choy"],
  [/napa cabbage/i,                              "napa-cabbage"],
  [/cabbage/i,                                   "green-cabbage"],
  [/spinach/i,                                   "spinach"],
  [/broccoli|gai lan|chinese broccoli/i,         "broccoli-head"],
  [/water spinach|rau muống/i,                   "rau-muong"],
  [/(cremini|button) mushroom|mushroom/i,        "mushrooms-cremini"],
  [/bell pepper|red pepper|green pepper/i,       "bell-pepper-red"],
  [/yellow onion|onion(?! ring)/i,               "onion-yellow"],
  [/cherry tomato/i,                             "cherry-tomato"],
  [/tomato/i,                                    "tomato-fresh"],
  [/cucumber/i,                                  "cucumber-fresh"],
  [/asian eggplant|japanese eggplant/i,          "eggplant-asian"],
  [/eggplant/i,                                  "eggplant-globe"],
  [/sweet potato/i,                              "sweet-potato"],
  [/zucchini/i,                                  "zucchini"],
  [/snap peas/i,                                 "snap-peas"],
  [/(butter|iceberg|romaine).*lettuce|lettuce/i, "lettuce-butter"],
  [/mint/i,                                      "mint-bunch"],
  [/cilantro|coriander/i,                        "cilantro-bunch"],
  [/thai basil/i,                                "thai-basil"],
  [/basil/i,                                     "basil-fresh"],
  [/parsley/i,                                   "parsley-bunch"],
  [/sage/i,                                      "sage-fresh"],
  [/bean sprouts?/i,                             "bean-sprouts"],
  [/scallion|green onion/i,                      "scallions"],
  [/lemongrass/i,                                "lemongrass-stalk"],
  [/jalape[ñn]o|chili pepper/i,                  "jalapeno"],
  [/green beans?/i,                              "green-beans"],
  [/celery/i,                                    "celery-stalk"],
  [/(apple|pear)/i,                              "apple-fuji"],
  [/(carrot)/i,                                  "carrot-fresh"],
  [/daikon/i,                                    "daikon"],
  [/kabocha|squash/i,                            "sweet-potato"], // visual stand-in
  // dairy & western pantry
  [/lemon/i,                                     "lemons"],
  [/lime/i,                                      "limes"],
  [/eggs?\b/i,                                   "eggs"],
  [/heavy cream/i,                               "heavy-cream-carton"],
  [/whole milk|milk\b/i,                         "whole-milk"],
  [/parmesan|parmigiano/i,                       "parmesan"],
  [/pecorino/i,                                  "pecorino-romano"],
  [/cheddar|cheese slice/i,                      "cheese-slices"],
  [/butter/i,                                    "butter"],
  [/mixed greens?/i,                             "mixed-greens-box"],
  // asian pantry & specialty
  [/coconut milk/i,                              "coconut-milk"],
  [/coconut water/i,                             "coconut-water"],
  [/tofu/i,                                      "tofu-block"],
  [/(panko)/i,                                   "panko-breadcrumbs"],
  [/tonkatsu/i,                                  "tonkatsu-sauce"],
  [/tomato paste/i,                              "tomato-paste-can"],
  [/star anise|cinnamon stick/i,                 "star-anise"],
  [/(red curry paste|maesri)/i,                  "thai-red-curry-paste"],
  [/(beni shoga|pickled.*ginger)/i,              "pickled-ginger"],
  [/(gochugaru)/i,                               "gochugaru"],
  [/kimchi/i,                                    "kimchi-jar"],
  [/frozen dumpling/i,                           "frozen-dumplings-pack"],
  [/wonton/i,                                    "wonton-frozen"],
  [/scallion pancake/i,                          "scallion-pancake"],
  [/pho concentrate|quoc viet/i,                 "pho-concentrate"],
  [/(vietnamese )?p[âa]t[ée]/i,                  "vietnamese-pate"],
  [/fried shallot|crispy shallot/i,              "crispy-shallots"],
  [/peanut/i,                                    "crushed-peanuts"],
  [/nori/i,                                      "nori-sheets"],
  [/dumpling wrapper/i,                          "dumpling-wrappers"],
  [/fresh ramen|ramen.*noodle/i,                 "fresh-ramen-noodles"],
  [/dijon|mustard/i,                             "dijon-mustard"],
  [/frozen.*fries|french fries/i,                "fries-frozen"],
  [/frozen.*peas/i,                              "peas-frozen"],
  [/brioche|burger bun/i,                        "brioche-buns"],
  [/baguette/i,                                  "demi-baguette"],
  [/arborio/i,                                   "arborio-rice"],
  [/mirin/i,                                     "mirin-bottle"],
  [/(white miso|miso)/i,                         "miso-white"],
  [/saffron/i,                                   "saffron"],
  [/white wine|wine/i,                           "white-wine-bottle"],
  [/anchov/i,                                    "anchovy-fillets"],
  [/caper/i,                                     "capers-jar"],
  [/(kalamata|olive)/i,                          "olives-kalamata"],
  [/pickle(s|d cucumber)/i,                      "pickles-jar"],
  [/(canned.*tomato|crushed tomato|san marzano)/i,"canned-tomatoes"],
  [/tamarind/i,                                  "tamarind-paste"],
  [/(rice vermicelli|bún|bun)\b/i,               "rice-vermicelli"],
  [/pho.*noodle|banh pho/i,                      "pho-noodles"],
  [/(pineapple)/i,                               "apple-fuji"], // visual stand-in
  [/sirloin|beef/i,                              "beef-raw"],   // catch-all
];

const ingredientImageUrl = (name) => {
  for (const [re, slug] of INGREDIENT_RULES) {
    if (re.test(name)) return proxy(IMAGES[slug], 120, 120);
  }
  return null;
};

const html = htm.bind(React.createElement);
const { useState, useEffect, useMemo } = React;

// ───────── Persistent state hook ─────────
const STORAGE_KEY = "cooking-wen-v1";

function loadState() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); }
  catch { return {}; }
}
function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function usePersistentState() {
  const [state, setState] = useState(() => ({
    pantry: {},          // { itemId: true }
    cooked: {},          // { weekNum-Day: true }
    shopped: {},         // { weekNum-itemKey: true }
    notes: {},           // { weekNum-Day: 'note' }
    activeTab: "plan",   // 'pantry' | 'shop' | 'plan'
    activeWeek: null,    // number or null (= auto from today)
    ...loadState(),
  }));

  useEffect(() => { saveState(state); }, [state]);

  return [state, setState];
}

// ───────── Date helpers ─────────
const TODAY = new Date(); // resolved at load

function formatDate(iso) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function currentWeekNum() {
  const today = TODAY.toISOString().slice(0, 10);
  for (const w of MEAL_PLAN) {
    if (today >= w.start && today <= w.end) return w.num;
    if (today < w.start) return w.num; // before plan starts
  }
  return MEAL_PLAN[MEAL_PLAN.length - 1].num;
}

// ───────── Root App ─────────
function App() {
  const [state, setState] = usePersistentState();
  const set = (patch) => setState((s) => ({ ...s, ...patch }));

  const tabs = [
    { id: "plan",      label: "Dinners",   icon: "📅" },
    { id: "breakfast", label: "Breakfast", icon: "🍳" },
    { id: "shop",      label: "Shopping",  icon: "🛒" },
    { id: "pantry",    label: "Pantry",    icon: "🧂" },
  ];

  return html`
    <div class="min-h-screen bg-stone-50 text-stone-900">
      <${Header} />
      <${TabBar} tabs=${tabs} active=${state.activeTab} onSelect=${(id) => set({ activeTab: id })} />
      <main class="max-w-5xl mx-auto px-4 md:px-6 py-4 md:py-8">
        ${state.activeTab === "plan"      && html`<${MealPlanView}  state=${state} set=${set} />`}
        ${state.activeTab === "breakfast" && html`<${BreakfastView} state=${state} set=${set} />`}
        ${state.activeTab === "shop"      && html`<${ShoppingView}  state=${state} set=${set} />`}
        ${state.activeTab === "pantry"    && html`<${PantryView}    state=${state} set=${set} />`}
      </main>
    </div>
  `;
}

// ───────── Header ─────────
function Header() {
  return html`
    <header class="bg-white border-b border-stone-200 print:hidden">
      <div class="max-w-5xl mx-auto px-4 md:px-6 py-3 flex items-baseline gap-3">
        <h1 class="text-lg md:text-xl font-bold tracking-tight">Cooking, Oakland</h1>
        <span class="text-xs text-stone-500">May 3 – Sept 11, 2026</span>
      </div>
    </header>
  `;
}

// ───────── Bottom Tab Bar (mobile) / top (desktop) ─────────
function TabBar({ tabs, active, onSelect }) {
  return html`
    <nav class="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-stone-200 print:hidden">
      <div class="max-w-5xl mx-auto px-1 md:px-6 grid grid-cols-4 md:flex md:gap-2 md:py-2">
        ${tabs.map((t) => {
          const isActive = active === t.id;
          return html`
            <button
              key=${t.id}
              onClick=${() => onSelect(t.id)}
              class=${`flex flex-row items-center justify-center gap-1.5 md:gap-2 py-2.5 md:py-2 md:px-4 md:rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "text-emerald-700 md:bg-emerald-100 md:text-emerald-800 border-b-2 border-emerald-600 md:border-b-0"
                  : "text-stone-500 hover:text-stone-900 md:hover:bg-stone-200 border-b-2 border-transparent md:border-b-0"
              }`}
            >
              <span class="text-base">${t.icon}</span>
              <span>${t.label}</span>
            </button>
          `;
        })}
      </div>
    </nav>
  `;
}

// ═══════════════════════ MEAL PLAN VIEW ═══════════════════════
function MealPlanView({ state, set }) {
  const auto = currentWeekNum();
  const activeWeekNum = state.activeWeek || auto;
  const week = MEAL_PLAN.find((w) => w.num === activeWeekNum) || MEAL_PLAN[0];
  const phase = PHASES[week.phase];
  const weekExtras = WEEK_EXTRAS[week.num] || {};

  const totalCooked = useMemo(
    () => MEAL_PLAN.reduce((sum, w) => sum + w.dinners.filter((d) => state.cooked[`${w.num}-${d.day}`]).length, 0),
    [state.cooked]
  );

  return html`
    <div class="space-y-4">
      <${WeekSelector}
        weeks=${MEAL_PLAN}
        active=${activeWeekNum}
        onSelect=${(num) => set({ activeWeek: num })}
        autoNum=${auto}
        totalCooked=${totalCooked}
      />

      <section class="bg-white rounded-2xl border border-stone-200 p-5 md:p-6">
        <div class="flex flex-wrap items-center gap-2 mb-1">
          <span class=${`text-xs font-semibold px-2 py-1 rounded-full bg-${phase.color}-100 text-${phase.color}-800`}>
            ${phase.label}
          </span>
          <span class="text-xs text-stone-500">${formatDate(week.start)} – ${formatDate(week.end)}</span>
          <span class="text-xs text-stone-500">• ${phase.household} ${phase.household === 1 ? "person" : "people"}</span>
        </div>
        <h2 class="text-xl md:text-2xl font-bold text-stone-900">Week ${week.num} — ${week.theme}</h2>
        ${weekExtras.themeVn && html`<p class="text-sm italic text-emerald-700 mb-2">Tuần ${week.num} — ${weekExtras.themeVn}</p>`}
        <p class="text-sm text-stone-600 leading-relaxed mt-2">${week.goal}</p>
        ${weekExtras.goalVn && html`<p class="text-sm italic text-stone-500 leading-relaxed mt-1.5">${weekExtras.goalVn}</p>`}
        <p class="text-xs text-stone-500 mt-3 pt-3 border-t border-stone-100">
          🍱 Cook 2× the listed amounts (×${phase.household * 2} for ${phase.household} ${phase.household === 1 ? "person" : "people"} ÷ 2 sittings = dinner + tomorrow's lunch).
        </p>
      </section>

      <div class="space-y-3">
        ${week.dinners.map((dinner) => html`
          <${DinnerCard}
            key=${`${week.num}-${dinner.day}`}
            week=${week}
            dinner=${dinner}
            extras=${mealExtras(week, dinner.day)}
            imgUrl=${mealImageUrl(week, dinner.day)}
            cooked=${!!state.cooked[`${week.num}-${dinner.day}`]}
            note=${state.notes[`${week.num}-${dinner.day}`] || ""}
            onCookedToggle=${() => set({ cooked: { ...state.cooked, [`${week.num}-${dinner.day}`]: !state.cooked[`${week.num}-${dinner.day}`] } })}
            onNoteChange=${(text) => set({ notes: { ...state.notes, [`${week.num}-${dinner.day}`]: text } })}
          />
        `)}
      </div>
    </div>
  `;
}

function WeekSelector({ weeks, active, onSelect, autoNum, totalCooked }) {
  // Horizontal scroll on mobile, grid on desktop
  return html`
    <div class="bg-white rounded-2xl border border-stone-200 p-3 md:p-4">
      <div class="flex items-center justify-between mb-3 px-1">
        <div class="text-xs text-stone-500 font-medium">19 weeks • ${totalCooked}/95 dinners cooked</div>
        <button
          class="text-xs text-emerald-700 font-semibold hover:underline"
          onClick=${() => onSelect(autoNum)}
        >Today (W${autoNum})</button>
      </div>
      <div class="overflow-x-auto -mx-1 pb-1">
        <div class="flex gap-1.5 px-1 md:flex-wrap">
          ${weeks.map((w) => {
            const isActive = w.num === active;
            const phase = PHASES[w.phase];
            return html`
              <button
                key=${w.num}
                onClick=${() => onSelect(w.num)}
                class=${`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  isActive
                    ? `bg-${phase.color}-600 text-white`
                    : `bg-${phase.color}-50 text-${phase.color}-800 hover:bg-${phase.color}-100`
                }`}
              >W${w.num}</button>
            `;
          })}
        </div>
      </div>
    </div>
  `;
}

function DinnerCard({ week, dinner, extras, imgUrl, cooked, note, onCookedToggle, onNoteChange }) {
  const [expanded, setExpanded] = useState(false);
  const [showNotes, setShowNotes] = useState(!!note);

  const vnName = extras.nameVn || dinner.vn;
  const calories = extras.calories;

  return html`
    <article class=${`bg-white rounded-2xl border ${cooked ? "border-emerald-300 bg-emerald-50/40" : "border-stone-200"} overflow-hidden transition-colors`}>
      <button
        onClick=${() => setExpanded(!expanded)}
        class="w-full text-left p-3 md:p-4 flex items-start gap-3 hover:bg-stone-50 transition-colors"
      >
        <div
          onClick=${(e) => { e.stopPropagation(); onCookedToggle(); }}
          class=${`mt-1 shrink-0 w-6 h-6 rounded-md border-2 flex items-center justify-center cursor-pointer transition-colors ${
            cooked ? "bg-emerald-600 border-emerald-600" : "border-stone-300 hover:border-stone-400"
          }`}
        >
          ${cooked && html`<svg class="w-4 h-4 text-white" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>`}
        </div>
        ${imgUrl && html`
          <img
            src=${imgUrl}
            alt=${dinner.name}
            loading="lazy"
            class=${`w-16 h-16 md:w-20 md:h-20 shrink-0 rounded-lg object-cover bg-stone-100 ${cooked ? "opacity-60 grayscale" : ""}`}
            onError=${(e) => { e.target.style.display = "none"; }}
          />
        `}
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-xs font-bold text-stone-500">${dinner.day}</span>
            <span class="text-xs text-stone-400">· ${dinner.time}</span>
            ${calories && html`<span class="text-[10px] font-semibold bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">~${calories} cal</span>`}
          </div>
          <h3 class=${`font-semibold text-stone-900 leading-snug mt-0.5 ${cooked ? "line-through opacity-60" : ""}`}>${dinner.name}</h3>
          ${vnName && html`<p class="text-xs italic text-emerald-700 mt-0.5 leading-snug">${vnName}</p>`}
        </div>
        <svg class=${`w-5 h-5 text-stone-400 shrink-0 transition-transform ${expanded ? "rotate-180" : ""}`} viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd"/>
        </svg>
      </button>

      ${expanded && (() => {
        const trans = MEAL_TRANS[`${week.num}-${dinner.day}`] || {};
        return html`
        <div class="px-4 md:px-5 pb-5 pt-1 space-y-4 border-t border-stone-100">
          <div>
            <h4 class="text-xs font-bold uppercase tracking-wide text-stone-500 mb-1.5">Ingredients <span class="text-stone-400 font-normal normal-case">· Nguyên liệu</span></h4>
            <ul class="text-sm text-stone-700 space-y-1.5">
              ${dinner.ingredients.map((i, idx) => html`
                <li key=${idx}>
                  <div>• ${i}</div>
                  ${trans.ingredients?.[idx] && html`<div class="text-xs italic text-emerald-700 ml-3">${trans.ingredients[idx]}</div>`}
                </li>
              `)}
            </ul>
          </div>
          <div>
            <h4 class="text-xs font-bold uppercase tracking-wide text-stone-500 mb-1.5">Steps <span class="text-stone-400 font-normal normal-case">· Cách làm</span></h4>
            <ol class="text-sm text-stone-700 space-y-3 list-decimal list-inside marker:text-stone-400 marker:font-semibold">
              ${dinner.steps.map((s, idx) => html`
                <li key=${idx} class="leading-relaxed">
                  ${s}
                  ${trans.steps?.[idx] && html`<div class="text-xs italic text-emerald-700 mt-0.5 ml-5">${trans.steps[idx]}</div>`}
                </li>
              `)}
            </ol>
          </div>
          ${dinner.tip && html`
            <div class="bg-amber-50 border border-amber-200 rounded-lg p-3">
              <div class="text-[10px] font-bold uppercase tracking-wide text-amber-800 mb-1">💡 The point · Mẹo</div>
              <p class="text-sm text-amber-900 leading-relaxed">${dinner.tip}</p>
              ${trans.tip && html`<p class="text-xs italic text-amber-700 leading-relaxed mt-1.5">${trans.tip}</p>`}
            </div>
          `}
          ${dinner.shopping && dinner.shopping.length > 0 && html`
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wide text-stone-500 mb-1.5">Buy fresh</h4>
              <ul class="text-sm text-stone-700 space-y-1">
                ${dinner.shopping.map((s, idx) => html`
                  <li key=${idx} class="flex items-center gap-2">
                    <span class=${`text-[10px] font-bold px-1.5 py-0.5 rounded ${s.s === "kp" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"}`}>${s.s === "kp" ? "KP" : "WF"}</span>
                    <span>${s.n} <span class="text-stone-500">(${s.q})</span></span>
                  </li>
                `)}
              </ul>
            </div>
          `}
          <div>
            <button
              class="text-xs font-semibold text-stone-500 hover:text-stone-700"
              onClick=${() => setShowNotes(!showNotes)}
            >${showNotes ? "− Hide" : "+ Add"} cooking notes</button>
            ${showNotes && html`
              <textarea
                class="mt-2 w-full text-sm border border-stone-200 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                rows=${2}
                placeholder="Too salty? Cooked too fast? Note for next time."
                value=${note}
                onChange=${(e) => onNoteChange(e.target.value)}
              ></textarea>
            `}
          </div>
        </div>
      `;
      })()}
    </article>
  `;
}

// ═══════════════════════ SHOPPING VIEW ═══════════════════════
// Generates a shopping list from any 2-week period.
function ShoppingView({ state, set }) {
  // 2-week blocks, starting from week 1
  const blocks = useMemo(() => {
    const out = [];
    for (let i = 0; i < MEAL_PLAN.length; i += 2) {
      const a = MEAL_PLAN[i];
      const b = MEAL_PLAN[i + 1];
      out.push({
        id: `block-${a.num}`,
        label: b ? `Weeks ${a.num}–${b.num}` : `Week ${a.num}`,
        weeks: [a, b].filter(Boolean),
        start: a.start,
        end: b ? b.end : a.end,
      });
    }
    return out;
  }, []);

  const auto = currentWeekNum();
  const autoBlock = blocks.find((b) => b.weeks.some((w) => w.num === auto)) || blocks[0];
  const [activeBlockId, setActiveBlockId] = useState(autoBlock.id);
  const block = blocks.find((b) => b.id === activeBlockId) || autoBlock;

  // Aggregate items across both weeks
  const aggregated = useMemo(() => {
    const map = new Map(); // key = lowercased name → { name, store, qtyList }
    for (const w of block.weeks) {
      for (const dinner of w.dinners) {
        if (!dinner.shopping) continue;
        for (const s of dinner.shopping) {
          const key = s.n.toLowerCase();
          if (!map.has(key)) {
            map.set(key, { name: s.n, store: s.s, qtyList: [], meals: [] });
          }
          const entry = map.get(key);
          entry.qtyList.push(s.q);
          entry.meals.push(`W${w.num} ${dinner.day}`);
        }
      }
    }
    return Array.from(map.values()).sort((a, b) => {
      if (a.store !== b.store) return a.store === "wf" ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
  }, [block]);

  const byStore = {
    wf: aggregated.filter((i) => i.store === "wf"),
    kp: aggregated.filter((i) => i.store === "kp"),
  };

  const phase = block.weeks[0] ? PHASES[block.weeks[0].phase] : null;
  const household = phase ? phase.household : 1;

  const itemKey = (item) => `${block.id}-${item.name.toLowerCase()}`;

  return html`
    <div class="space-y-4">
      <section class="bg-white rounded-2xl border border-stone-200 p-4 md:p-5">
        <div class="flex items-center justify-between mb-3">
          <div>
            <h2 class="text-lg md:text-xl font-bold">Shopping list</h2>
            <p class="text-xs text-stone-500">2-week run from the meal plan, split by store.</p>
          </div>
          <button
            class="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 font-semibold print:hidden"
            onClick=${() => window.print()}
          >Print</button>
        </div>
        <div class="overflow-x-auto -mx-1 pb-1 print:hidden">
          <div class="flex gap-1.5 px-1">
            ${blocks.map((b) => html`
              <button
                key=${b.id}
                onClick=${() => setActiveBlockId(b.id)}
                class=${`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  b.id === activeBlockId ? "bg-stone-900 text-white" : "bg-stone-100 hover:bg-stone-200"
                }`}
              >${b.label}</button>
            `)}
          </div>
        </div>
        <div class="mt-3 text-xs text-stone-500">
          ${formatDate(block.start)} – ${formatDate(block.end)} • Cooking for ${household} ${household === 1 ? "person" : "people"}
        </div>
      </section>

      <${ShoppingStore}
        title=${STORES.wf.name}
        subtitle=${STORES.wf.note}
        color="emerald"
        items=${byStore.wf}
        state=${state}
        set=${set}
        itemKey=${itemKey}
      />

      <${ShoppingStore}
        title=${STORES.kp.name}
        subtitle=${STORES.kp.note}
        color="amber"
        items=${byStore.kp}
        state=${state}
        set=${set}
        itemKey=${itemKey}
      />

      <p class="text-xs text-stone-400 italic px-1">
        This list shows fresh ingredients only. Pantry items (sauces, oils, rice, noodles) come from the Pantry tab.
      </p>
    </div>
  `;
}

function ShoppingStore({ title, subtitle, color, items, state, set, itemKey }) {
  if (items.length === 0) return null;
  return html`
    <section class="bg-white rounded-2xl border border-stone-200 overflow-hidden">
      <header class=${`px-4 md:px-5 py-3 border-b border-stone-100 bg-${color}-50`}>
        <div class="flex items-baseline justify-between gap-2">
          <h3 class=${`font-bold text-${color}-900`}>${title}</h3>
          <span class=${`text-xs text-${color}-700`}>${items.length} item${items.length === 1 ? "" : "s"}</span>
        </div>
        <p class=${`text-xs text-${color}-700/80 mt-0.5`}>${subtitle}</p>
      </header>
      <ul class="divide-y divide-stone-100">
        ${items.map((item) => {
          const key = itemKey(item);
          const checked = !!state.shopped[key];
          const allQty = item.qtyList.length > 1 ? item.qtyList.join(" + ") : item.qtyList[0];
          const img = ingredientImageUrl(item.name);
          return html`
            <li
              key=${key}
              class=${`flex items-center gap-3 px-4 md:px-5 py-3 cursor-pointer hover:bg-stone-50 transition-colors ${checked ? "opacity-50" : ""}`}
              onClick=${() => set({ shopped: { ...state.shopped, [key]: !checked } })}
            >
              <div class=${`shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                checked ? `bg-${color}-600 border-${color}-600` : "border-stone-300"
              }`}>
                ${checked && html`<svg class="w-3 h-3 text-white" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>`}
              </div>
              ${img ? html`
                <img
                  src=${img}
                  alt=${item.name}
                  loading="lazy"
                  class=${`w-12 h-12 shrink-0 rounded-md object-cover bg-stone-100 ${checked ? "grayscale" : ""}`}
                  onError=${(e) => { e.target.style.display = "none"; }}
                />
              ` : html`<div class="w-12 h-12 shrink-0 rounded-md bg-stone-100 flex items-center justify-center text-stone-300">🥬</div>`}
              <div class="flex-1 min-w-0">
                <div class=${`text-sm font-medium text-stone-900 ${checked ? "line-through" : ""}`}>${item.name}</div>
                <div class="text-xs text-stone-500 mt-0.5">${allQty} <span class="text-stone-400">— for ${item.meals.join(", ")}</span></div>
              </div>
            </li>
          `;
        })}
      </ul>
    </section>
  `;
}

// ═══════════════════════ BREAKFAST VIEW ═══════════════════════
// Rotation menu — pick whatever fits the morning. Targeting 700–900 cal,
// 30g+ protein each, ≤10 min active prep. Daily-gym-fueling.
function BreakfastView({ state, set }) {
  return html`
    <div class="space-y-4">
      <section class="bg-white rounded-2xl border border-stone-200 p-5 md:p-6">
        <h2 class="text-xl md:text-2xl font-bold text-stone-900">Breakfast rotation</h2>
        <p class="text-sm italic text-emerald-700 mb-2">Bữa sáng xoay vòng</p>
        <p class="text-sm text-stone-600 leading-relaxed">
          Fast (mostly &lt; 10 min), high-protein (30g+), 700–900 cal each. Pick whichever fits the morning.
          Day target: <span class="font-semibold">~3000 kcal</span> = ~750 breakfast + ~900 lunch (last night's dinner)
          + ~400 snacks + ~950 dinner.
        </p>
        <p class="text-xs italic text-stone-500 leading-relaxed mt-1.5">
          Mục tiêu ngày: ~3000 kcal — bữa sáng nhanh, đủ đạm cho lịch tập gym 3 ngày tập / 1 ngày nghỉ.
        </p>
      </section>

      <div class="space-y-3">
        ${BREAKFASTS.map((b) => html`
          <${BreakfastCard}
            key=${b.id}
            breakfast=${b}
            tried=${!!state.cooked[`bf-${b.id}`]}
            onToggle=${() => set({ cooked: { ...state.cooked, [`bf-${b.id}`]: !state.cooked[`bf-${b.id}`] } })}
          />
        `)}
      </div>
    </div>
  `;
}

function BreakfastCard({ breakfast: b, tried, onToggle }) {
  const [expanded, setExpanded] = useState(false);
  const img = breakfastImageUrl(b.id);
  return html`
    <article class=${`bg-white rounded-2xl border ${tried ? "border-emerald-300 bg-emerald-50/40" : "border-stone-200"} overflow-hidden`}>
      <button onClick=${() => setExpanded(!expanded)} class="w-full text-left p-3 md:p-4 flex items-start gap-3 hover:bg-stone-50">
        <div
          onClick=${(e) => { e.stopPropagation(); onToggle(); }}
          class=${`mt-1 shrink-0 w-6 h-6 rounded-md border-2 flex items-center justify-center cursor-pointer ${tried ? "bg-emerald-600 border-emerald-600" : "border-stone-300"}`}
        >
          ${tried && html`<svg class="w-4 h-4 text-white" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>`}
        </div>
        ${img && html`
          <img src=${img} alt=${b.name} loading="lazy"
               class=${`w-16 h-16 md:w-20 md:h-20 shrink-0 rounded-lg object-cover bg-stone-100 ${tried ? "opacity-60 grayscale" : ""}`}
               onError=${(e) => { e.target.style.display = "none"; }} />
        `}
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="text-xs text-stone-400">${b.time}</span>
            <span class="text-[10px] font-semibold bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">~${b.calories} cal</span>
            <span class="text-[10px] font-semibold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">${b.protein}g protein</span>
          </div>
          <h3 class=${`font-semibold text-stone-900 leading-snug mt-0.5 ${tried ? "line-through opacity-60" : ""}`}>${b.name}</h3>
          ${b.nameVn && html`<p class="text-xs italic text-emerald-700 mt-0.5 leading-snug">${b.nameVn}</p>`}
        </div>
        <svg class=${`w-5 h-5 text-stone-400 shrink-0 transition-transform ${expanded ? "rotate-180" : ""}`} viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd"/>
        </svg>
      </button>
      ${expanded && (() => {
        const trans = BREAKFAST_TRANS[b.id] || {};
        return html`
        <div class="px-4 md:px-5 pb-5 pt-1 space-y-4 border-t border-stone-100">
          <div>
            <h4 class="text-xs font-bold uppercase tracking-wide text-stone-500 mb-1.5">Ingredients <span class="text-stone-400 font-normal normal-case">· Nguyên liệu</span></h4>
            <ul class="text-sm text-stone-700 space-y-1.5">
              ${b.ingredients.map((i, idx) => html`
                <li key=${idx}>
                  <div>• ${i}</div>
                  ${trans.ingredients?.[idx] && html`<div class="text-xs italic text-emerald-700 ml-3">${trans.ingredients[idx]}</div>`}
                </li>
              `)}
            </ul>
          </div>
          <div>
            <h4 class="text-xs font-bold uppercase tracking-wide text-stone-500 mb-1.5">Steps <span class="text-stone-400 font-normal normal-case">· Cách làm</span></h4>
            <ol class="text-sm text-stone-700 space-y-3 list-decimal list-inside marker:text-stone-400 marker:font-semibold">
              ${b.steps.map((s, idx) => html`
                <li key=${idx} class="leading-relaxed">
                  ${s}
                  ${trans.steps?.[idx] && html`<div class="text-xs italic text-emerald-700 mt-0.5 ml-5">${trans.steps[idx]}</div>`}
                </li>
              `)}
            </ol>
          </div>
          ${b.tip && html`
            <div class="bg-amber-50 border border-amber-200 rounded-lg p-3">
              <div class="text-[10px] font-bold uppercase tracking-wide text-amber-800 mb-1">💡 The point · Mẹo</div>
              <p class="text-sm text-amber-900 leading-relaxed">${b.tip}</p>
              ${trans.tip && html`<p class="text-xs italic text-amber-700 leading-relaxed mt-1.5">${trans.tip}</p>`}
            </div>
          `}
        </div>
      `;
      })()}
    </article>
  `;
}

// ═══════════════════════ PANTRY VIEW ═══════════════════════
function PantryView({ state, set }) {
  const [storeFilter, setStoreFilter] = useState("all"); // all | wf | kp

  const filtered = useMemo(() => {
    return PANTRY.filter((p) => storeFilter === "all" || p.store === storeFilter);
  }, [storeFilter]);

  // group by category
  const byCategory = useMemo(() => {
    const map = new Map();
    for (const c of PANTRY_CATEGORIES_ORDER) map.set(c, []);
    for (const p of filtered) {
      if (!map.has(p.category)) map.set(p.category, []);
      map.get(p.category).push(p);
    }
    return Array.from(map.entries()).filter(([, items]) => items.length > 0);
  }, [filtered]);

  const totalAll = PANTRY.length;
  const purchasedAll = PANTRY.filter((p) => state.pantry[p.id]).length;

  const toggle = (id) => set({ pantry: { ...state.pantry, [id]: !state.pantry[id] } });

  return html`
    <div class="space-y-4">
      <section class="bg-white rounded-2xl border border-stone-200 p-4 md:p-5">
        <div class="flex items-baseline justify-between gap-2 mb-3">
          <div>
            <h2 class="text-lg md:text-xl font-bold">Pantry essentials</h2>
            <p class="text-xs text-stone-500">One-time setup. ${purchasedAll}/${totalAll} purchased.</p>
          </div>
          <div class="text-right">
            <div class="text-xs text-stone-500 font-semibold">${Math.round(100 * purchasedAll / totalAll)}%</div>
          </div>
        </div>
        <div class="h-2 bg-stone-100 rounded-full overflow-hidden">
          <div
            class="h-full bg-emerald-500 transition-all"
            style=${{ width: `${100 * purchasedAll / totalAll}%` }}
          ></div>
        </div>

        <div class="mt-4 flex gap-1.5">
          ${[
            { id: "all", label: "All",          color: "stone" },
            { id: "wf",  label: "Whole Foods",  color: "emerald" },
            { id: "kp",  label: "KP Asian",     color: "amber" },
          ].map((f) => html`
            <button
              key=${f.id}
              onClick=${() => setStoreFilter(f.id)}
              class=${`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                storeFilter === f.id
                  ? `bg-${f.color}-600 text-white`
                  : "bg-stone-100 hover:bg-stone-200 text-stone-700"
              }`}
            >${f.label}</button>
          `)}
        </div>
      </section>

      ${byCategory.map(([category, items]) => html`
        <section key=${category} class="bg-white rounded-2xl border border-stone-200 overflow-hidden">
          <h3 class="px-4 md:px-5 py-3 border-b border-stone-100 font-bold text-stone-800 text-sm">${category}</h3>
          <ul class="divide-y divide-stone-100">
            ${items.map((p) => {
              const checked = !!state.pantry[p.id];
              const img = pantryImageUrl(p);
              return html`
                <li
                  key=${p.id}
                  class=${`px-4 md:px-5 py-4 flex gap-3 cursor-pointer hover:bg-stone-50 transition-colors ${checked ? "opacity-60" : ""}`}
                  onClick=${() => toggle(p.id)}
                >
                  <div class=${`mt-1 shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                    checked ? "bg-emerald-600 border-emerald-600" : "border-stone-300"
                  }`}>
                    ${checked && html`<svg class="w-3 h-3 text-white" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>`}
                  </div>
                  ${img && html`
                    <img
                      src=${img}
                      alt=${p.name}
                      loading="lazy"
                      class="w-14 h-14 md:w-16 md:h-16 shrink-0 rounded-lg object-cover bg-stone-100"
                      onError=${(e) => { e.target.style.display = "none"; }}
                    />
                  `}
                  <div class="flex-1 min-w-0">
                    <div class="flex items-baseline justify-between gap-2 flex-wrap">
                      <h4 class=${`font-semibold text-stone-900 ${checked ? "line-through" : ""}`}>${p.name}</h4>
                      <span class=${`text-[10px] font-bold px-1.5 py-0.5 rounded ${p.store === "kp" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"}`}>${p.store === "kp" ? "KP" : "Whole Foods"}</span>
                    </div>
                    <p class="text-xs text-stone-700 mt-1"><span class="font-semibold">Brand:</span> ${p.brand}</p>
                    <p class="text-xs text-stone-600 mt-1 leading-relaxed">${p.why}</p>
                    <p class="text-[11px] text-stone-400 mt-1.5">~${p.price}</p>
                  </div>
                </li>
              `;
            })}
          </ul>
        </section>
      `)}
    </div>
  `;
}

// ───────── Mount ─────────
const root = createRoot(document.getElementById("root"));
root.render(html`<${App} />`);
