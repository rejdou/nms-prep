# NMS príprava — visual & UX design handoff

Study website for **Numerická matematika a štatistika** (NMPaŠ, TUKE FEI).
Static HTML/CSS/JS for GitHub Pages. Slovak UI. Modeled on https://kikaaa151.github.io/isi-prep/.

Status: draft for Radko's review, before Coder implements.
Audience of this doc: Coder (implementation) and Math (content formatting). Design doc in English, UI copy in Slovak.

---

## 1. Overview

### 1.1 What the site is

A personal study space for one course. The student reads theory with rendered formulas, practises questions, runs timed or untimed practice tests, and sees what to repeat. All progress stays in the browser (\`localStorage\`). No accounts, no server, no build step.

### 1.2 Goals

1. **Formulas are the content.** Equations, fractions, sums, integrals, matrices and tables must be readable at a glance, on a phone as well as on a laptop.
2. **Support calculation practice, not only multiple choice.** NMS exercises end in numbers (a root approximation, a correlation coefficient, regression coefficients). The practice mode must handle "solve it on paper, then compare step by step".
3. **Same mental model as isi-prep.** Radko already knows that site: left sidebar on desktop, topic list with progress, theory per topic, practice rounds, test with results. Keep that, drop what NMS does not need.
4. **Lean and calm.** System fonts, one accent colour, flat cards, no images needed for the UI itself.

### 1.3 What the reference (isi-prep) does, and what changes

What the reference copy and the live CSS show:

| Area | isi-prep today | NMS príprava |
|---|---|---|
| Shell | Single \`index.html\`, hash routing (\`#/teoria/...\`), left sidebar ≥ 761 px, sticky top bar with horizontally scrolling nav ≤ 760 px | Same shell and routing idea. Fewer nav items. |
| Navigation | 9 items: Prehľad, Speed mód, Test, Otázky, Teória, Algoritmy, Kódy, Týždne, Nastavenia | 5 items: **Prehľad, Teória, Precvičovanie, Test, Postup**, plus Nastavenia as a small link in the sidebar footer. No code, algorithm, speed or week views. |
| Theme | \`auto / light / dark\`, applied before first paint by \`js/boot.js\`; later CSS layers add a dark sidebar and a serif display font | Same 3-way theme, one token file, sans-serif throughout (serif headings clash with math glyphs). |
| Storage | One versioned key \`isi-prep:v1\` holding theme, read topics, per-question stats, tests, last study position; export/import JSON in Settings | Same pattern under \`nms-prep:v1\` (section 10.3). |
| Questions | Multiple choice (single/multi), fill-in text, dropdowns inside code | Multiple choice (single/multi), **numeric answer with tolerance**, **step-by-step worked solution with self-assessment**, short fill-in. No code questions. |
| Test | Simulated zápočet: timer, "no going back" rule, weighted points | Configurable practice test: topics, count, optional timer, **free navigation, flagging, question grid**. Results and per-question review. |
| Math | Inline code and Python highlighting; no formula renderer | **KaTeX**, self-hosted, with readability rules (section 6). |
| Reading | Topic theory as HTML with a table of contents, "mark as read", prev/next topic, search, printable ťahák | Same, plus typed callout boxes (definition, theorem, formula, example, warning), formula sheet per topic. |

Key improvements for a math/statistics course:

- Formula blocks with their own background, spacing and horizontal scroll on small screens.
- Callouts that separate definitions, theorems, key formulas, worked examples and warnings.
- A practice flow for numeric and multi-step problems, with tolerance-aware checking and Slovak decimal comma input.
- A test question grid with flags, so a long calculation can be skipped and revisited.
- A progress view that separates *theory read*, *concept questions* and *calculation problems*.

### 1.4 Out of scope

Accounts, sync between devices, a MATLAB runner, symbolic grading of free-form derivations, a native app. Offline caching (service worker) is optional and can be copied from isi-prep later.

---

## 2. Information architecture

### 2.1 Content model (what Math delivers)

The design assumes content arrives as structured data (a JS file that sets a global, like \`window.ISI_DATA\` in the reference, or JSON loaded with \`fetch\`). Suggested shape, names negotiable with Coder and Math:

- **Course**: title, short name, semester.
- **Topics** (ordered, e.g. lectures): \`id\`, \`order\`, \`title\`, \`shortTitle\`, \`part\` (\`numerika\` | \`statistika\`), \`theory\` (ordered blocks), \`formulaSheet\` (list of key formulas). Optional bonus topics use \`part: "bonus"\`; questions and the formula sheet may be empty (section 12).
- **Theory blocks**: \`heading\`, \`text\` (paragraphs, lists), \`math\` (display formulas), \`callout\` (\`definition | theorem | formula | example | warning\`), \`table\`, \`figure\` (image + caption + alt text). Text may contain inline math delimited by \`$...$\`.
- **Questions**: \`id\`, \`topicId\`, \`kind\` (\`concept\` | \`calculation\`), \`format\` (\`single\` | \`multi\` | \`numeric\` | \`steps\` | \`fill\`), \`prompt\`, optional \`data\` (table or figure), \`answer\`, \`tolerance\`, \`steps[]\`, \`explanation\`, \`points\`, \`source\` (lecture / exercise sheet).

Topics seen in Radko's materials so far (Math decides the final list): chyby pri numerických výpočtoch; nelineárne rovnice (separácia koreňov, bisekcia, regula falsi, Newtonova metóda); aproximácia funkcií a interpolácia; numerická integrácia; opisná štatistika; korelačná a regresná analýza.

### 2.2 Views and routes

| Route | View | Purpose |
|---|---|---|
| \`#/\` | Prehľad (dashboard) | Continue where you left off, overall progress, topic overview table, weak spots, last tests |
| \`#/teoria\` | Teória — topic list | All topics grouped by part, read status, search |
| \`#/teoria/<topicId>\` | Teória — topic | Theory text, callouts, formulas, TOC, mark as read, links to practice |
| \`#/teoria/<topicId>?sekcia=<headingId>\` | deep link to a heading | From search results and review |
| \`#/teoria/vzorce\` | Ťahák / vzorce | Key formulas of all topics on one printable page |
| \`#/precvicovanie\` | Precvičovanie — setup | Choose topics, kind, format, state; start a round |
| \`#/precvicovanie/kolo\` | Precvičovanie — round | One question at a time with immediate feedback |
| \`#/test\` | Test — setup (+ history) | Configure a test, see previous attempts, resume a running test |
| \`#/test/riesenie\` | Test — active | Question, grid, flags, optional timer |
| \`#/test/vysledok/<attemptId>\` | Test — result & review | Score, breakdown by topic, review of every question |
| \`#/postup\` | Postup | Detailed stats per topic and kind, test history, export/import is in Settings |
| \`#/nastavenia\` | Nastavenia | Theme, text size for formulas, export/import/reset progress, content version |

Unknown route: show a small "Stránka sa nenašla" card with a link to Prehľad.

### 2.3 Navigation labels (Slovak)

\`Prehľad\` · \`Teória\` · \`Precvičovanie\` · \`Test\` · \`Postup\` · footer: \`Nastavenia\`, theme button.

Brand: mark **N** in a rounded square, name **NMS príprava**, subtitle **Študijný priestor**. Sidebar footer course line: \`Numerická matematika\` / \`a štatistika · TUKE FEI\`.

A running test shows a chip in the sidebar footer (desktop) or next to the theme button (mobile): \`Test beží · 23:41\` (or \`Test beží · 7/15\` when untimed), linking back to \`#/test/riesenie\`.

---

## 3. Layout and responsive grid

### 3.1 Breakpoints

| Name | Width | Shell |
|---|---|---|
| Mobile | < 760 px | Sticky top bar: brand + theme + test chip on row 1, horizontally scrollable nav on row 2. Content padding 16 px. |
| Tablet | 760–1099 px | Left sidebar 200 px. Content beside it. Theory TOC moves above the text as a collapsible block. Test grid moves above the question as a collapsible strip. |
| Desktop | ≥ 1100 px | Left sidebar 232 px. Content area max 1180 px, centred in the remaining space. Theory: TOC 220 px + text. Test: question + grid 240 px on the right. |

Reading width: theory text column max **72ch** (about 720 px). Question cards max **760 px**. Dashboard and progress use the full content width up to 1180 px.

### 3.2 Desktop wireframe — shell + dashboard (≥ 1100 px)

\`\`\`
┌──────────────┬──────────────────────────────────────────────────────────────┐
│ [N] NMS      │  NUMERICKÁ MATEMATIKA A ŠTATISTIKA                            │
│  príprava    │  Prehľad prípravy                                             │
│  Študijný    │                                                              │
│  priestor    │  ┌───────────────────────────────┐ ┌───────────────────────┐ │
│              │  │ POKRAČOVAŤ V UČENÍ            │ │ TEST NANEČISTO        │ │
│ ▸ Prehľad    │  │ Teória · Bisekcia             │ │ Vyskúšaj si test.     │ │
│   Teória     │  │ [Pokračovať →]                │ │ [Spustiť test]        │ │
│   Precvičov. │  └───────────────────────────────┘ └───────────────────────┘ │
│   Test       │                                                              │
│   Postup     │  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐             │
│              │  │ TEÓRIA  │ │ OTÁZKY  │ │ VÝPOČTY │ │ TESTY   │             │
│              │  │ 4 / 9   │ │ 62 %    │ │ 48 %    │ │ 71 %    │             │
│              │  └─────────┘ └─────────┘ └─────────┘ └─────────┘             │
│              │                                                              │
│              │  Prehľad tém                                                 │
│              │  Téma                 Teória     Otázky    Výpočty  Akcie    │
│              │  1 Chyby výpočtov     Prečítané   80 %      75 %    →        │
│              │  2 Nelineárne rovnice Prečítané   55 %      40 %    →        │
│              │  ...                                                         │
│              │  ┌──────────────────────┐ ┌──────────────────────┐           │
│              │  │ Posledné testy       │ │ Kde strácaš body     │           │
│              │  └──────────────────────┘ └──────────────────────┘           │
│ ───────────  │                                                              │
│ Nastavenia   │                                                              │
│ Vzhľad   ◐   │                                                              │
│ Numerická    │                                                              │
│ matematika…  │                                                              │
└──────────────┴──────────────────────────────────────────────────────────────┘
\`\`\`

### 3.3 Desktop wireframe — theory topic

\`\`\`
┌──────────────┬──────────────────────────────────────────────────────────────┐
│ sidebar      │  Teória / 2 Nelineárne rovnice                                │
│              │  ┌─────────────┐  ┌──────────────────────────────────────┐   │
│              │  │ OBSAH TÉMY  │  │ 2 · Nelineárne rovnice               │   │
│              │  │ Formulácia  │  │                                      │   │
│              │  │ Separácia   │  │ ┃ DEFINÍCIA                          │   │
│              │  │ Bisekcia    │  │ ┃ Koreň rovnice f(x) = 0 je …        │   │
│              │  │ Regula falsi│  │                                      │   │
│              │  │ Newton      │  │        ┌──────────────────────┐      │   │
│              │  │ Vzorce      │  │        │  c_k = (a_k+b_k)/2   │      │   │
│              │  └─────────────┘  │        └──────────────────────┘      │   │
│              │                   │ ┃ PRÍKLAD 2.1                       │   │
│              │                   │ ┃ …kroky…                           │   │
│              │                   │                                      │   │
│              │                   │ [✓ Označiť ako prečítané]            │   │
│              │                   │ [Precvičiť túto tému] [Vzorce témy]  │   │
│              │                   │ ← Predchádzajúca    Ďalšia →         │   │
│              │                   └──────────────────────────────────────┘   │
└──────────────┴──────────────────────────────────────────────────────────────┘
\`\`\`

### 3.4 Mobile wireframe (< 760 px)

\`\`\`
┌──────────────────────────────┐
│ [N] NMS príprava    ◐  ⏱7/15 │  sticky
│ Prehľad Teória Precvič… →    │  horizontal scroll nav, 44 px tall
├──────────────────────────────┤
│ Prehľad prípravy             │
│ ┌──────────────────────────┐ │
│ │ POKRAČOVAŤ V UČENÍ       │ │
│ │ [Pokračovať →]           │ │
│ └──────────────────────────┘ │
│ ┌──────────────────────────┐ │
│ │ TEST NANEČISTO           │ │
│ │ [Spustiť test]           │ │
│ └──────────────────────────┘ │
│ ┌────────────┐┌────────────┐ │
│ │ TEÓRIA 4/9 ││ OTÁZKY 62% │ │
│ ├────────────┤├────────────┤ │
│ │ VÝPOČTY48% ││ TESTY  71% │ │
│ └────────────┘└────────────┘ │
│ Prehľad tém                  │
│ ┌──────────────────────────┐ │
│ │ 2 · Nelineárne rovnice   │ │
│ │ Teória: Prečítané        │ │
│ │ Otázky 55 %  Výpočty 40% │ │
│ │ [Otvoriť tému]           │ │
│ └──────────────────────────┘ │
│ ...                          │
└──────────────────────────────┘
\`\`\`

Mobile theory: TOC becomes \`<details>\` "Obsah témy" above the text. Prev/next topic buttons stack full width. Display formulas scroll horizontally inside their box (section 6.3).

### 3.5 Spacing scale

\`--space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px; --space-5: 24px; --space-6: 32px; --space-7: 48px;\`

- Card padding: 24 px desktop, 16–20 px mobile.
- Gap between page sections: 24 px desktop, 20 px mobile.
- Gap between cards in a grid: 16 px.
- Radii: \`--radius: 12px\` cards, \`--radius-small: 8px\` buttons/inputs/callouts, \`999px\` pills/badges.

---

## 4. Colour and themes

### 4.1 Direction

Calm academic: cool light-grey page, white cards, **ink-blue accent**. Feedback colours are the usual green / red / amber, always paired with an icon and text. Dark theme is a blue-slate, not pure black, with lighter accent and feedback colours. KaTeX inherits \`currentColor\`, so formulas follow the text colour in both themes.

All text/background pairs below were checked with the WCAG contrast formula; every text pair is ≥ 4.5:1 (most ≥ 6:1). \`--border-strong\` is for input and control outlines and meets the 3:1 non-text minimum against \`--surface\`.

### 4.2 Tokens

See the ready-to-paste block in section 10.2. Summary:

| Token | Light | Dark | Use |
|---|---|---|---|
| \`--bg\` | \`#f5f6f8\` | \`#0f131a\` | Page background |
| \`--surface\` | \`#ffffff\` | \`#171c25\` | Cards, sidebar, inputs |
| \`--surface-2\` | \`#eef0f4\` | \`#212835\` | Subtle fills, table header, hover |
| \`--text\` | \`#1a2030\` | \`#e8ecf3\` | Body text, formulas |
| \`--muted\` | \`#4f5a6b\` | \`#aab4c4\` | Secondary text, captions |
| \`--border\` | \`#d9dde5\` | \`#2e3746\` | Decorative dividers, card borders |
| \`--border-strong\` | \`#7d8798\` | \`#6b7789\` | Input borders, unchecked option borders |
| \`--accent\` | \`#2f4fb3\` | \`#9db4ff\` | Links, primary buttons, active nav, focus ring |
| \`--accent-hover\` | \`#243f96\` | \`#b9c8ff\` | Hover |
| \`--accent-soft\` | \`#e7ecfb\` | \`#1f2a4a\` | Selected option, active nav background |
| \`--on-accent\` | \`#ffffff\` | \`#0d1530\` | Text on accent |
| \`--ok\` / \`--ok-soft\` | \`#166b3a\` / \`#e2f3e8\` | \`#74d99f\` / \`#14301f\` | Correct |
| \`--bad\` / \`--bad-soft\` | \`#b3261e\` / \`#fdebea\` | \`#ff9a92\` / \`#3d1d1b\` | Wrong |
| \`--warn\` / \`--warn-soft\` | \`#7a5200\` / \`#fff3d6\` | \`#f0c465\` / \`#362a0e\` | Partial, flagged, warnings, "Pozor!" |
| \`--info\` / \`--info-soft\` | \`#0f5f8a\` / \`#e3f1f9\` | \`#86c8f0\` / \`#12293a\` | Definitions, neutral hints |
| \`--formula-bg\` / \`--formula-border\` | \`#f3f5fb\` / \`#c9d2ea\` | \`#141a26\` / \`#34405a\` | Display formula blocks |
| \`--example-bg\` / \`--example-border\` | \`#f7f6f2\` / \`#d8d2c2\` | \`#1c1f24\` / \`#3d3f45\` | Worked examples |

Contrast notes (light / dark, text on its own background):

- text on surface 16.2 / 14.4; muted on surface 7.0 / 8.2; accent on surface 7.3 / 8.5.
- ok 6.6 / 9.9; bad 6.5 / 8.4; warn 6.9 / 10.4; info 6.9 / 9.4 (on surface).
- Badge text on soft backgrounds: ok 5.7 / 8.3, bad 5.7 / 7.4, warn 6.3 / 8.6, info 6.0 / 8.2, accent 6.2 / 7.0.
- on-accent on accent 7.3 / 8.9.
- border-strong on surface 3.6 / 3.8.

### 4.3 Theme behaviour

- Setting: \`Automaticky podľa systému\` (default) · \`Svetlá\` · \`Tmavá\`. Stored in the state object.
- A tiny blocking script in \`<head>\` (like isi-prep \`boot.js\`) sets \`data-theme="light|dark"\` on \`<html>\` before first paint. \`auto\` resolves from \`prefers-color-scheme\` and follows changes live.
- Set \`color-scheme\` on \`html\` to match, so native inputs and scrollbars follow the theme.
- Theme button cycles auto → light → dark; label \`Téma: automatická – zmeniť\` etc. Settings page offers the three options as a radio group.
- \`<meta name="theme-color">\`: \`#2f4fb3\` light, \`#0f131a\` dark (optional, nice on phones).

### 4.4 Colour is never the only signal

Correct/wrong states always add an icon (✓ / ✗) and a word (\`Správne\` / \`Nesprávne\`). Flagged questions add a flag icon and the text \`Označená\`. Progress bars have a text percentage next to them.

---

## 5. Typography

### 5.1 Families

- UI and body: system sans — \`system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif\`. No web-font download.
- Numbers in tables, timers, scores: same sans with \`font-variant-numeric: tabular-nums\`.
- Code / MATLAB snippets (if Math includes any): \`ui-monospace, "Cascadia Code", Consolas, Menlo, "DejaVu Sans Mono", monospace\`.
- Math: KaTeX's own fonts (bundled with KaTeX).

### 5.2 Type scale

| Role | Desktop | Mobile | Weight / line-height |
|---|---|---|---|
| Page title (h1) | 28 px | 24 px | 700 / 1.25 |
| Section heading (h2) | 22 px | 20 px | 650 / 1.3 |
| Subsection (h3) | 18 px | 17 px | 650 / 1.35 |
| Theory body | 17 px | 16 px | 400 / 1.7 |
| UI body, questions | 16 px | 16 px | 400 / 1.55 |
| Small / captions | 14 px | 14 px | 400–600 / 1.45 |
| Eyebrow labels | 12 px | 12 px | 700, uppercase, letter-spacing .08em |
| Stat number on tiles | 28 px | 24 px | 700, tabular |

Minimum text size anywhere: 12 px, and only for uppercase eyebrows. Nothing interactive below 14 px.

Inputs use at least 16 px font size so iOS does not zoom on focus.

---

## 6. Math formula readability

### 6.1 Rendering

- **KaTeX**, self-hosted under \`vendor/katex/\` (JS, CSS, fonts) so the site works without a CDN and stays fast. Load CSS in \`<head>\`; JS with \`defer\`.
- Inline math \`$...$\` and display math \`$$...$$\` (also \`\\(...\\)\` / \`\\[...\\]\` accepted). Render with \`throwOnError: false\`; a broken formula shows its source in \`--bad\` with a dotted underline and a \`title\` with the error, never a blank.
- Slovak decimal comma: content should write \`0{,}9325\` in LaTeX so the comma is not treated as punctuation with extra spacing. Math should follow this in the data.
- Slovak function names if used (\`tg\`, \`cotg\`, \`arctg\`) as \`\\operatorname{tg}\` etc.

### 6.2 Sizing

- Inline math: KaTeX default (about 1.21em of the surrounding text). Do not shrink inline math; fractions and indices get unreadable below that. Inline math must not change line spacing badly: set theory line-height to 1.7 so inline fractions fit.
- Display math: \`font-size: 1.15em\` relative to body (≥ 18 px effective), centred, inside a formula block.
- Optional user setting \`Veľkosť vzorcov\`: \`Normálna\` (default) / \`Väčšia\` (×1.15) / \`Najväčšia\` (×1.3), applied as a multiplier on \`.katex\`. Stored with preferences.
- Matrices, cases and aligned equations keep KaTeX spacing; do not override \`.katex\` internals except colour.

### 6.3 Formula block and overflow

\`\`\`
        ┌─────────────────────────────────────────────┐
        │                                             │
        │   x_{n+1} = x_n − f(x_n) / f′(x_n)          │
        │                                             │
        └─────────────────────────────────────────────┘
\`\`\`

- Wrapper \`.math-display\`: background \`--formula-bg\`, 1 px border \`--formula-border\`, radius 8 px, padding 12 px 16 px, margin 16 px 0.
- \`overflow-x: auto; overflow-y: hidden;\` so wide equations, long aligned derivations, matrices and big sums scroll **inside the box** instead of widening the page. \`-webkit-overflow-scrolling: touch\`.
- Make the wrapper focusable (\`tabindex="0"\`) **only when it actually overflows** (check \`scrollWidth > clientWidth\` after render and on resize), with \`role="region"\` and \`aria-label="Vzorec, dá sa posúvať vodorovne"\`.
- On overflow, show a subtle right-edge fade (gradient from transparent to \`--formula-bg\`) as a hint that more is off-screen. Remove the fade when scrolled to the end (optional polish).
- Mobile: display math may be left-aligned when it overflows, so the start of the equation is visible first.
- Multi-line derivations: prefer \`aligned\` with \`&\` at the equals sign; allow a line break rather than one very long line.

### 6.4 Tables and figures

- Data tables (e.g. iteration tables k, a_k, b_k, c_k, f(c_k); data pairs x_i, y_i): wrap in \`.table-wrap\` with \`overflow-x: auto\`, same focus rule as formulas. Header row \`--surface-2\`, numeric cells right-aligned, tabular numerals, decimal comma.
- Figures from lectures (graphs of functions, histograms): \`max-width: 100%\`, \`height: auto\`, caption below in \`--muted\` 14 px, meaningful \`alt\`. Lecture PNGs usually have a white background: in dark theme put images on a white rounded plate (padding 8 px, background \`#ffffff\`) so they stay readable, or Math supplies SVG. Click/tap opens the image larger in a dialog (optional).
- Plots drawn as inline SVG should use \`currentColor\` for axes and text.

### 6.5 Callout boxes

Each callout: left border 4 px, soft background, radius 8 px, padding 12 px 16 px, margin 16 px 0. A label row on top: small icon + uppercase label, in the callout's colour, 12–13 px, 700. Body text in \`--text\`.

| Type | Label (SK) | Colour | Border / background | Notes |
|---|---|---|---|---|
| Definition | \`DEFINÍCIA\` (+ optional name) | \`--info\` | \`--info\` / \`--info-soft\` | Term in bold at start |
| Theorem / rule | \`VETA\` or \`PRAVIDLO\` | \`--accent\` | \`--accent\` / \`--accent-soft\` | Conditions listed, conclusion after |
| Key formula | \`VZOREC\` | \`--accent\` | \`--formula-border\` / \`--formula-bg\` | Formula centred; symbol legend under it in 14 px muted |
| Worked example | \`PRÍKLAD 2.1\` | \`--muted\` label, text colour | \`--example-border\` / \`--example-bg\` | Steps as numbered list; result line bold or highlighted with \`--ok\` check |
| Warning | \`POZOR!\` | \`--warn\` | \`--warn\` / \`--warn-soft\` | Matches "Pozor!" notes in the lecture slides |
| Summary | \`ZHRNUTIE\` | \`--ok\` | \`--ok\` / \`--ok-soft\` | End of topic; bullet list |

Example (worked example, collapsed on mobile optional):

\`\`\`
┃ PRÍKLAD 2.1 · Bisekcia
┃ Zadanie: Nájdite koreň rovnice … s presnosťou ε = 0,01.
┃ 1. Separácia: f(1) < 0, f(2) > 0 ⇒ koreň leží v ⟨1, 2⟩.
┃ 2. c₁ = (1 + 2)/2 = 1,5 …
┃ ✓ Výsledok: c ≈ 1,32
\`\`\`

Long worked examples may be a \`<details>\` with summary \`Zobraziť postup\` — default **open** on desktop, **closed** on mobile only if the example is longer than ~12 lines (optional; default always open is fine).

---

## 7. Component specifications

Shared components: button (primary = accent fill, secondary = outline \`--border-strong\`, text/ghost), badge/pill, progress bar, card, tabs/segmented control, select, checkbox/radio, dialog (\`<dialog>\`), toast (\`#toasts\`, \`role="status"\`), note banner, empty state, breadcrumb.

Buttons: min-height 44 px, padding 10 px 16 px, radius 8 px, font 15–16 px 600. Focus ring on everything interactive: \`outline: 3px solid var(--accent); outline-offset: 2px;\`.

### 7.1 App shell

- Skip link \`Preskočiť na obsah\` visible on focus.
- \`<main id="app" tabindex="-1">\`; after each route change focus moves to main (as in isi-prep), and \`document.title\` updates: \`Teória · Bisekcia – NMS príprava\`.
- Active nav item: \`aria-current="page"\`, accent-soft background, accent text, and a 3 px accent bar on the left (desktop).
- Storage unavailable (private mode, quota): a dismissible note at the top of main: \`Postup sa v tomto prehliadači neukladá.\`

### 7.2 Dashboard / Prehľad

Sections top to bottom:

1. **Header**: eyebrow \`NUMERICKÁ MATEMATIKA A ŠTATISTIKA\`, h1 \`Prehľad prípravy\`.
2. **Continue + test cards** (2 columns desktop, stacked mobile):
   - Continue card: eyebrow \`POKRAČOVAŤ V UČENÍ\`, last place label (e.g. \`Teória · Bisekcia\`), button \`Pokračovať →\`. First visit: eyebrow \`ZAČNI S TEÓRIOU\`, button \`Otvoriť prvú tému →\`. If a test is running: eyebrow \`ROZPRACOVANÝ TEST\`, text \`Dokonči rozbehnutý test.\`, button \`Pokračovať v teste\`.
   - Test card: eyebrow \`TEST NANEČISTO\`, text \`Vyskúšaj si test z vybraných tém.\`, button \`Spustiť test\`.
3. **Stat tiles** (4): \`TEÓRIA\` (read topics, \`4 / 9\`), \`OTÁZKY\` (accuracy on concept questions), \`VÝPOČTY\` (share of calculation problems solved correctly or self-marked correct), \`TESTY\` (last test score in %). Each tile links to the relevant view. Exclude bonus topics from the theory count (section 12).
4. **Prehľad tém**: one row per topic: number + title, theory badge (\`Prečítané\` ok / \`Neprečítané\` neutral), concept accuracy, calculation success, progress bar of questions seen, link \`Otvoriť tému\`. Group rows under part headings \`Numerické metódy\` and \`Pravdepodobnosť a štatistika\` if topics carry \`part\`. Mobile: each row becomes a card (see 3.4). Add the **Bonus** group last; bonus topics and topics without questions follow section 12.
5. **Two columns**: \`Posledné testy\` (last 5 attempts: date, score %, topics; link \`Všetky pokusy\`) and \`Kde strácaš body\` (weakest topics and weakest questions with badges; button \`Precvičiť slabé miesta\`).

States:

- **Empty (first visit)**: tiles show \`—\` instead of 0 %; weak-spots card: \`Po niekoľkých odpovediach tu uvidíš, čo si zopakovať.\` + link \`Precvičiť otázky →\`; tests card: \`Po prvom teste tu nájdeš výsledok a históriu pokusov.\`
- **Loading**: content data is a local script, so normally instant. If JSON is fetched: skeleton bars in cards, text \`Načítavam obsah…\` in a visually hidden live region.
- **Error (content failed to load)**: note banner \`Obsah sa nepodarilo načítať. Skús stránku obnoviť.\` with button \`Obnoviť\`.
- **Topic without content yet**: badge \`Pripravuje sa\`, row not clickable for the missing part. Not applicable to missing questions or formulas on a bonus topic (section 12).

### 7.3 Theory

**Topic list (\`#/teoria\`)**

- h1 \`Teória\`, lead \`Teória ku každej téme s definíciami, vzorcami a riešenými príkladmi.\`
- Search field \`Hľadať v celej teórii\` (ignores diacritics, as in isi-prep). Results: topic, heading, snippet with match highlighted; math in snippets shown as rendered formula or plain source, never raw broken markup. Include bonus and reference topics (section 12).
- Topic cards grouped by part: number, title, short list of subheadings, badge read/unread, links \`Teória\`, \`Precvičiť\`. Include the **Bonus** group after the regular groups (section 12).
- Link card \`Ťahák – vzorce všetkých tém\`.

**Topic page (\`#/teoria/<topicId>\`)**

- Breadcrumb \`Teória / 2 Nelineárne rovnice\`.
- Left TOC \`Obsah témy\` (sticky on desktop, \`<details>\` on smaller screens), current heading highlighted on scroll (optional).
- Content: headings, paragraphs, lists, callouts (6.5), formula blocks, tables, figures.
- Footer actions: toggle button \`Označiť ako prečítané\` ↔ \`Prečítané ✓\` (pressed state \`aria-pressed\`), \`Precvičiť túto tému\` (opens practice setup prefiltered), \`Vzorce témy\` (scrolls to the topic's formula list), \`Vytlačiť\`. Show practice and formula actions only when that topic has questions or formulas (section 12).
- Pager: \`← Predchádzajúca téma\` / \`Ďalšia téma →\`.

**Formula sheet (\`#/teoria/vzorce\`)**

- One section per topic, each formula as a formula block with its name on the left (desktop) or above (mobile). Print-friendly: hide nav, black on white, avoid breaking a formula block across pages. Skip topics with no formulas (section 12).

States:

- **Empty**: topic exists but theory missing: card \`Teória k tejto téme sa ešte pripravuje.\` with links to practice if questions exist.
- **Not found**: \`Téma sa nenašla.\` + link \`Späť na teóriu\`.
- **Search no results**: \`Nič sa nenašlo. Hľadá sa bez ohľadu na diakritiku.\`
- **Math loading**: before KaTeX loads, formulas show their LaTeX source in a monospace, muted style; replaced when KaTeX is ready. If KaTeX fails to load, the source stays visible and a small note says \`Vzorce sa zobrazujú ako zápis, vykreslenie sa nenačítalo.\`
- **Formula error**: source in \`--bad\`, dotted underline (6.1).

### 7.4 Practice / Precvičovanie

**Setup (\`#/precvicovanie\`)**

- h1 \`Precvičovanie\`, lead \`Odpovedaj a hneď zisti prečo. Nevidené a chybné úlohy majú prednosť.\`
- Filters in a card: \`Téma\` (multi-select chips or select, default all), \`Druh úlohy\` (\`Všetky\` / \`Pojmové\` / \`Výpočtové\`), \`Forma\` (\`Všetky\` / \`Výberové\` / \`Číselná odpoveď\` / \`Postup krok za krokom\` / \`Doplňovacie\`), \`Stav\` (\`Všetky\` / \`Nevidené\` / \`Chybné\` / \`Zvládnuté\`). Omit topics without questions (section 12).
- Live count: \`Vo výbere: 42 úloh\`. Round length: \`10\` / \`20\` / \`Všetky\`.
- Button \`Začať precvičovanie\`.
- Empty filter: \`Tomuto filtru nevyhovuje žiadna úloha. Skús iný stav, tému alebo druh.\`

**Round (\`#/precvicovanie/kolo\`)** — one question card:

\`\`\`
┌──────────────────────────────────────────────────────────┐
│ Úloha 3 / 10        Výpočtová · Bisekcia      ●●●○○○○○○○ │
│                                                          │
│ Zadanie (text + vzorce + prípadne tabuľka/obrázok)        │
│                                                          │
│ [ answer area depends on format ]                        │
│                                                          │
│ [Skontrolovať]                          [Preskočiť]      │
│ ─────────────────────────────────────────────────────── │
│ ✓ Správne.  /  ✗ Nesprávne – správny výsledok: 1,3242    │
│ Postup riešenia (kroky) + vysvetlenie                     │
│                                   [Ďalšia úloha →]       │
└──────────────────────────────────────────────────────────┘
\`\`\`

Question header: \`Úloha 3 / 10\`, badges for kind and topic, dot progress (answered dots filled; correct/wrong colour after answering).

**Format A — multiple choice (concept or calculation)**

- Single answer: radio-style options; multiple answers: checkboxes with hint \`Označ všetky správne možnosti (jedna alebo viac).\`. Options may contain inline math.
- Option row: min-height 48 px, full-width clickable label, number key hint \`1\`…\`8\` on desktop.
- States: default; hover (\`--surface-2\`); selected (\`--accent-soft\` background, accent border); after check: correct option gets \`--ok\` border + ✓ + visually hidden "správna odpoveď"; wrongly chosen gets \`--bad\` border + ✗ + "tvoja nesprávna voľba"; missed correct gets ✓ outline. Inputs become disabled after checking.
- Multi-answer grading: all-or-nothing by default (matches strict exam marking); show \`Čiastočne správne\` only as information.

**Format B — numeric answer**

- Label \`Tvoja odpoveď\`, text input \`inputmode="decimal"\`, accepts decimal comma or dot, optional unit shown after the field (e.g. \`%\`). Optional second field if the question asks for two values (e.g. \`a₀\`, \`a₁\`), each labelled with its symbol rendered in math.
- Checking: correct if \`|answer − expected| ≤ tolerance\`. Tolerance comes from the question (absolute, or relative); if missing, default absolute \`0,0001\` for values given to 4 decimals — Math should set tolerance explicitly.
- Feedback: \`✓ Správne.\` or \`✗ Nesprávne – správny výsledok: 1,3242\` (+ \`tolerancia ±0,0005\` in muted text). Invalid input (empty, not a number): inline message \`Zadaj číslo, napr. 1,3242.\`, input gets \`aria-invalid="true"\`, no attempt counted.
- Enter in the input = \`Skontrolovať\`; Enter again = next question.

**Format C — step-by-step calculation (self-assessed)**

For problems where the student computes on paper (iteration tables, regression coefficients).

\`\`\`
┌──────────────────────────────────────────────────────────┐
│ Vypočítaj na papieri. Potom si skontroluj postup.         │
│                                                          │
│ [Zobraziť ďalší krok (1/5)]   [Zobraziť celý postup]      │
│                                                          │
│ 1. Separácia koreňa: …                                   │
│ 2. Tabuľka iterácií:  (table, scrollable)                 │
│                                                          │
│ Ako ti to išlo?   [✓ Mal som správne]  [✗ Urobil som chybu]│
└──────────────────────────────────────────────────────────┘
\`\`\`

- Steps revealed one at a time; each step can contain text, formulas, a table. Newly revealed step is announced politely to screen readers.
- After the last step (or \`Zobraziť celý postup\`), the self-assessment buttons appear. The choice is recorded as correct/wrong for progress.
- Optional numeric final-answer field before revealing steps: student types the result, it is checked with tolerance, then steps are shown for comparison. Recommended default: **on** when the question has a numeric final answer.
- Keyboard: \`Medzerník\` reveals next step when focus is not in an input.

**Format D — fill-in** (short term or symbol): text input, case-insensitive, diacritics-insensitive comparison, list of accepted answers.

**After answering (all formats)**

- Verdict banner with icon and text; \`aria-live="polite"\` region.
- Explanation block \`Vysvetlenie\` and, for calculations, the worked steps.
- Link \`Pozrieť teóriu k téme →\` (deep link to the relevant heading when the data has one).
- Buttons: \`Ďalšia úloha →\`; on the last one \`Dokončiť kolo\`.
- Skipped questions count as seen, not wrong.

**Round summary**

- \`Kolo dokončené\`, \`Správne 7 z 10\`, list of wrong questions, buttons \`Zopakovať chybné z tohto kola (3)\`, \`Nové kolo\`, \`Na prehľad\`.

Other states: no questions in content at all: \`Obsah zatiaľ neobsahuje žiadne úlohy.\`; question removed from content mid-round: skip it with toast \`Úloha už nie je v obsahu – pokračuj ďalej.\`

### 7.5 Test mode

**Setup (\`#/test\`)**

- If a test is running: banner \`Máš rozpracovaný test (úloha 7 / 15).\` buttons \`Pokračovať v teste\`, \`Zrušiť test\` (confirm dialog).
- Settings card:
  - \`Témy\`: checkboxes, default all; quick choices \`Celý semester\`, \`Numerické metódy\`, \`Štatistika\`. Omit topics without test questions; bonus topics are not needed for **Celý semester** (section 12).
  - \`Počet úloh\`: 10 / 15 / 20 / 30, default 15; capped by available questions with note \`K dispozícii je len N úloh.\`
  - \`Druh úloh\`: \`Pojmové aj výpočtové\` (default) / \`Len pojmové\` / \`Len výpočtové\`.
  - \`Časový limit\`: \`Bez limitu\` (default) / \`15 min\` / \`30 min\` / \`45 min\` / \`Vlastný\`.
  - \`Poradie\`: random (default).
- Rules note: \`Počas testu sa môžeš medzi úlohami voľne pohybovať a označovať si ich. Vyhodnotenie uvidíš až po odovzdaní.\`
- Button \`Spustiť test\`.
- Below: \`Predchádzajúce pokusy\` table (date, topics, score, time used), each row opens its result. Empty: \`Zatiaľ žiadne pokusy.\`

**Active test (\`#/test/riesenie\`)** — desktop:

\`\`\`
┌──────────────┬──────────────────────────────────────────┬──────────────────┐
│ sidebar      │ Úloha 4 / 15            ⏱ 23:41          │ PREHĽAD ÚLOH     │
│              │ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │ ┌──┐┌──┐┌──┐┌──┐ │
│              │ ┌──────────────────────────────────────┐ │ │1▪││2▪││3 ││4▣│ │
│              │ │ Výpočtová · Korelácia a regresia      │ │ └──┘└──┘└──┘└──┘ │
│              │ │                                      │ │ ┌──┐┌──┐┌──┐┌──┐ │
│              │ │ Zadanie …                            │ │ │5⚑││6 ││7▪││8 │ │
│              │ │                                      │ │ └──┘└──┘└──┘└──┘ │
│              │ │ [ answer area ]                      │ │ ...              │
│              │ │                                      │ │ ▪ zodpovedaná    │
│              │ │ [⚑ Označiť na kontrolu]              │ │ ⚑ označená       │
│              │ └──────────────────────────────────────┘ │ ▣ aktuálna       │
│              │ [← Predchádzajúca] [Ďalšia →]            │                  │
│              │                       [Odovzdať test]    │ Zodpovedané 6/15 │
└──────────────┴──────────────────────────────────────────┴──────────────────┘
\`\`\`

- Top bar of the test: \`Úloha 4 / 15\`, progress bar, timer if enabled (\`Zostávajúci čas 23:41\`, tabular numerals). Timer turns \`--warn\` at ≤ 5 min and announces \`Zostáva posledných 5 minút.\` once; at ≤ 1 min also \`--bad\`.
- Answer area by format, same components as practice, but **no feedback** until submission. Numeric input stores the typed value; step-by-step questions in a test show the prompt and ask for the final numeric answer (self-assessment is not used in tests; if a steps question has no numeric answer, it is excluded from tests — Math should give a numeric result where possible).
- Flag toggle \`Označiť na kontrolu\` / \`Označená na kontrolu\` (\`aria-pressed\`).
- Navigation: \`← Predchádzajúca\`, \`Ďalšia →\`, grid jump. Answers are saved on change.
- Question grid: buttons numbered 1…N, 40×40 px minimum (44×44 on touch). States: unanswered (outline), answered (filled accent-soft + dot), flagged (flag icon in corner, warn colour), current (\`aria-current="step"\`, accent ring). Legend under the grid. Each button has an accessible name like \`Úloha 5, zodpovedaná, označená\`.
- Tablet/mobile: grid becomes a collapsible \`Prehľad úloh (6/15)\` strip above the question; prev/next buttons stay visible, sticky at the bottom on mobile above the safe area.
- \`Odovzdať test\` opens a dialog: \`Odovzdať test?\` + \`Nezodpovedané úlohy: 3\` + \`Označené na kontrolu: 2\` + buttons \`Späť na test\` / \`Odovzdať\`.
- Time out: auto-submit, toast \`Čas vypršal – test bol odovzdaný.\`
- Leaving the page does not lose the test; it is stored as the active test and can be resumed. Timer uses timestamps, so it keeps running while the tab is closed (state this in the rules note when a limit is set: \`Čas beží aj keď stránku zatvoríš.\`).
- Reload restores the same question and answers.

**Results & review (\`#/test/vysledok/<attemptId>\`)**

\`\`\`
┌──────────────────────────────────────────────────────────┐
│ Výsledok testu                                           │
│        11 / 15 bodov        73 %        čas 21:08        │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ Podľa tém:  Bisekcia 3/4 · Newton 1/3 · Korelácia 4/4 …   │
│ [Precvičiť chybné (4)]  [Nový test]  [Na prehľad]         │
├──────────────────────────────────────────────────────────┤
│ Úloha 1  ✓ Správne                                       │
│ Úloha 2  ✗ Nesprávne – tvoja: 0,85 · správne: 0,93       │
│          Postup riešenia · Vysvetlenie · Teória →        │
│ Úloha 3  – Nezodpovedaná · správne: …                    │
└──────────────────────────────────────────────────────────┘
\`\`\`

- Score header: points, percent, time used, date. Pass mark is not assumed; if Radko later gives a zápočet threshold, show \`Nad hranicou zápočtu\` / \`Pod hranicou zápočtu\`.
- Filter chips for review: \`Všetky\` / \`Chybné\` / \`Nezodpovedané\` / \`Označené\`.
- Each reviewed question shows the student's answer, the correct answer, worked steps for calculations, explanation, link to theory.
- Missing attempt: \`Tento výsledok už nie je uložený.\` Content changed since attempt: note \`Úloha bola od tohto pokusu upravená – zobrazené vyhodnotenie nemusí sedieť.\`

### 7.6 Progress / Postup

- h1 \`Postup\`.
- Overall bars: \`Prečítaná teória\`, \`Pojmové otázky\`, \`Výpočtové úlohy\`. **Prečítaná teória** excludes bonus topics (section 12).
- Table per topic: read status, concept questions seen / correct, calculation problems attempted / correct, last practised date. Sort by weakest first via a toggle \`Zoradiť: podľa poradia / od najslabších\`.
- Test history: list or simple bar trend of last attempts (CSS bars, no chart library), each opens the result.
- Activity: \`Naposledy si sa učil: dnes\` (relative date in Slovak).
- Empty: \`Zatiaľ tu nie je žiadny postup. Začni teóriou alebo precvičovaním.\`

### 7.7 Settings / Nastavenia

- \`Vzhľad\`: theme radio group; \`Veľkosť vzorcov\` radio group.
- \`Záloha postupu\`: \`Exportovať do súboru\`, \`Importovať zo súboru\` (confirm: \`Import prepíše všetok postup uložený v tomto prehliadači.\`).
- \`Vymazať všetok postup\` with confirm dialog \`Naozaj vymazať všetok postup? Túto akciu nie je možné vrátiť.\` Theme is kept.
- \`Obsah\`: content version / build date.

### 7.8 Dialogs and toasts

- Native \`<dialog>\`, centred, max-width 460 px, backdrop dimmed; Esc closes = cancel; focus returns to the trigger.
- Toasts bottom-right desktop, bottom-centre mobile, auto-hide after ~4 s, \`role="status"\`.

---

## 8. Mobile layout and accessibility

### 8.1 Mobile rules

- Tap targets ≥ 44×44 px (nav links, options, grid buttons, icon buttons).
- Sticky top bar ≤ ~104 px tall so it does not eat the screen; \`scroll-padding-top\` matches it for anchor jumps in theory.
- No horizontal page scroll at 320 px width. Only formula boxes, tables and the nav strip scroll horizontally.
- Bottom action bars in practice/test (check / next) may be sticky on mobile; respect \`env(safe-area-inset-bottom)\`.
- Numeric inputs: \`inputmode="decimal"\`, 16 px font.
- Long topic titles wrap; badges wrap under the title.

### 8.2 Keyboard

| Key | Where | Action |
|---|---|---|
| \`Tab\` / \`Shift+Tab\` | everywhere | Move focus; visible focus ring |
| \`1\`–\`8\` | choice question | Toggle option |
| \`Enter\` | question | Check answer (practice) / next unanswered or next question (test) |
| \`Enter\` | numeric input | Check answer |
| \`Space\` | step-by-step | Reveal next step (when not typing) |
| \`←\` / \`→\` | test | Previous / next question (not while typing in an input) |
| \`F\` | test | Toggle flag |
| \`Esc\` | dialog | Close |

Shortcuts are ignored when focus is in a text field, except Enter. Show a small hint \`Klávesy: 1–8 označia možnosť, Enter potvrdí.\` on desktop only.

### 8.3 Accessibility checklist

- \`<html lang="sk">\`, page titles per view, one \`h1\` per view, headings in order.
- Landmarks: \`header\`, \`nav aria-label="Hlavná navigácia"\`, \`main\`.
- Skip link.
- Focus visible on all interactive elements, including formula/table scroll regions.
- Contrast ≥ 4.5:1 for text, ≥ 3:1 for control borders and focus ring (tokens in 4.2).
- Colour not the only indicator (4.4).
- Feedback regions \`aria-live="polite"\`: practice verdict, step reveal, round summary. Timer warnings announced once, not every second (timer itself \`aria-live="off"\`).
- Options grouped in \`fieldset\` with \`legend\` = question text.
- KaTeX output includes MathML (\`output: "htmlAndMathml"\` default), which screen readers can use; figures have alt text; tables use \`<th scope="col">\`.
- \`prefers-reduced-motion: reduce\`: no transitions, no smooth scrolling, no page fade.
- Zoom to 200 % keeps layout usable; text resize does not clip formulas (they scroll).
- Print styles for theory and formula sheet.

---

## 9. UI copy reference (Slovak)

| Key | Copy |
|---|---|
| App name | NMS príprava |
| Nav | Prehľad · Teória · Precvičovanie · Test · Postup · Nastavenia |
| Continue | Pokračovať v učení / Pokračovať → |
| First visit | Začni s teóriou / Otvoriť prvú tému → |
| Mark read | Označiť ako prečítané / Prečítané ✓ |
| Practice check | Skontrolovať |
| Practice skip | Preskočiť |
| Next | Ďalšia úloha → |
| Correct | Správne. |
| Wrong numeric | Nesprávne – správny výsledok: {x} |
| Invalid number | Zadaj číslo, napr. 1,3242. |
| Reveal step | Zobraziť ďalší krok ({i}/{n}) |
| Reveal all | Zobraziť celý postup |
| Self-assess | Ako ti to išlo? · Mal som správne · Urobil som chybu |
| Round done | Kolo dokončené · Správne {a} z {b} |
| Repeat wrong | Zopakovať chybné z tohto kola ({n}) |
| Start test | Spustiť test |
| Flag | Označiť na kontrolu / Označená na kontrolu |
| Submit | Odovzdať test |
| Submit dialog | Odovzdať test? · Nezodpovedané úlohy: {n} · Späť na test · Odovzdať |
| Timeout | Čas vypršal – test bol odovzdaný. |
| Running chip | Test beží · {mm:ss} |
| No storage | Postup sa v tomto prehliadači neukladá. |
| Content error | Obsah sa nepodarilo načítať. Skús stránku obnoviť. |
| Not found | Stránka sa nenašla. |

Tone: informal "ty" forms, same as isi-prep (\`Označ všetky správne možnosti\`).

---

## 10. Developer handoff

### 10.1 Suggested file split

\`\`\`
nms-prep/
  index.html
  manifest.webmanifest        (optional)
  css/
    tokens.css                colour, type, spacing, radii (section 10.2)
    base.css                  reset, shell, sidebar/top bar, typography
    components.css            buttons, cards, badges, forms, dialogs, toasts, tables
    math.css                  KaTeX tweaks, formula blocks, overflow wrappers, callouts
    views.css                 dashboard, theory, practice, test, progress layouts
  js/
    boot.js                   theme before first paint
    data.js                   content from Math (window.NMS_DATA)
    store.js                  localStorage state, export/import
    math.js                   KaTeX rendering helpers, overflow detection
    ui.js                     DOM helpers, shared components
    app.js                    hash router, nav, theme
    views/
      dashboard.js
      theory.js
      practice.js
      test.js
      progress.js
      settings.js
  vendor/katex/               katex.min.js, katex.min.css, fonts/
  content/img/                figures from lecture materials
  icons/
\`\`\`

Plain \`<script>\` tags in order, no modules required (works from \`file://\` too if data is a script). Relative paths only, so it works under \`https://<user>.github.io/nms-prep/\`.

### 10.2 CSS token block

\`\`\`css
:root {
  color-scheme: light;

  /* surfaces & text */
  --bg: #f5f6f8;
  --surface: #ffffff;
  --surface-2: #eef0f4;
  --text: #1a2030;
  --muted: #4f5a6b;
  --border: #d9dde5;
  --border-strong: #7d8798;

  /* accent */
  --accent: #2f4fb3;
  --accent-hover: #243f96;
  --accent-soft: #e7ecfb;
  --on-accent: #ffffff;

  /* feedback */
  --ok: #166b3a;
  --ok-soft: #e2f3e8;
  --bad: #b3261e;
  --bad-soft: #fdebea;
  --warn: #7a5200;
  --warn-soft: #fff3d6;
  --info: #0f5f8a;
  --info-soft: #e3f1f9;

  /* math & examples */
  --formula-bg: #f3f5fb;
  --formula-border: #c9d2ea;
  --example-bg: #f7f6f2;
  --example-border: #d8d2c2;
  --code-bg: #f4f5f8;

  /* type */
  --font: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --mono: ui-monospace, "Cascadia Code", Consolas, Menlo, "DejaVu Sans Mono", monospace;
  --math-scale: 1;            /* 1 | 1.15 | 1.3 from settings */

  /* spacing & shape */
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px; --space-4: 16px;
  --space-5: 24px; --space-6: 32px; --space-7: 48px;
  --radius: 12px;
  --radius-small: 8px;
  --shadow: 0 1px 2px rgba(20, 25, 40, 0.06), 0 4px 14px rgba(20, 25, 40, 0.05);

  /* layout */
  --sidebar-w: 232px;
  --content-max: 1180px;
  --reading-max: 72ch;
  --question-max: 760px;
}

[data-theme="dark"] {
  color-scheme: dark;

  --bg: #0f131a;
  --surface: #171c25;
  --surface-2: #212835;
  --text: #e8ecf3;
  --muted: #aab4c4;
  --border: #2e3746;
  --border-strong: #6b7789;

  --accent: #9db4ff;
  --accent-hover: #b9c8ff;
  --accent-soft: #1f2a4a;
  --on-accent: #0d1530;

  --ok: #74d99f;
  --ok-soft: #14301f;
  --bad: #ff9a92;
  --bad-soft: #3d1d1b;
  --warn: #f0c465;
  --warn-soft: #362a0e;
  --info: #86c8f0;
  --info-soft: #12293a;

  --formula-bg: #141a26;
  --formula-border: #34405a;
  --example-bg: #1c1f24;
  --example-border: #3d3f45;
  --code-bg: #12171f;

  --shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
}

@media (max-width: 1099px) { :root { --sidebar-w: 200px; } }

.katex { font-size: calc(1.21em * var(--math-scale)); }
.math-display .katex-display { margin: 0; font-size: calc(1.15em * var(--math-scale)); }

:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition: none !important; animation: none !important; scroll-behavior: auto !important; }
}
\`\`\`

KaTeX sets \`.katex { font-size: 1.21em }\` itself; load \`math.css\` after \`katex.min.css\` so the scale rule wins.

### 10.3 localStorage

One versioned key, same approach as isi-prep:

- \`nms-prep:v1\` — JSON object:

\`\`\`json
{
  "version": 1,
  "prefs": { "theme": "auto", "mathScale": 1 },
  "theoryRead": { "<topicId>": 1766900000000 },
  "questions": { "<questionId>": { "seen": 3, "right": 2, "wrong": 1, "last": "right", "lastAt": 0 } },
  "attempts": [ { "id": "…", "finishedAt": 0, "config": {}, "items": [], "score": 0, "max": 0, "reason": "submit" } ],
  "activeTest": null,
  "testConfig": null,
  "practiceConfig": null,
  "lastStudy": { "route": "#/teoria/bisekcia", "label": "Teória · Bisekcia", "at": 0 }
}
\`\`\`

- Keep at most 30 attempts, newest first.
- Sanitize on load (fill missing fields, drop broken tests), as isi-prep does.
- Listen to \`storage\` events to pick up changes from another tab.
- If saving throws, set a flag and show the "Postup sa v tomto prehliadači neukladá." note.
- Export file name \`nms-priprava-postup.json\`, with \`"app": "nms-prep"\` so imports from isi-prep are rejected with \`Súbor nie je export z aplikácie NMS príprava.\`
- UI-only transient state (open TOC, current filter before starting) does not need storage.

### 10.4 Notes for Math (content)

- Inline math in \`$...$\`, display math in \`$$...$$\`; decimal comma as \`{,}\`.
- Mark callouts by type (definition, theorem, formula, example, warning, summary).
- Calculation questions: give \`answer\` as a number with dot or comma, \`tolerance\`, \`steps[]\` in order, and a numeric final result when the question should appear in tests.
- Tables as structured rows, not images, where possible.
- Figures: PNG/SVG in \`content/img/\` with alt text and caption.

### 10.5 Acceptance checks for the design

- At 320 px, 768 px and 1280 px: no horizontal page scroll; wide formulas scroll inside their box.
- Theme switch persists after reload, no flash of the wrong theme.
- Every text colour pair ≥ 4.5:1 in both themes.
- Keyboard alone can complete a practice round and a test, including flags and submit.
- Progress survives reload; export then import restores it.

---

## 11. Optional preferences for Radko (defaults already chosen)

Coder can start with these defaults; change only if Radko prefers otherwise.

1. **Accent colour**: default **ink blue** (\`#2f4fb3\` light / \`#9db4ff\` dark). Alternative: the green reading style of the current isi-prep (\`#17664f\` / \`#7fdcb9\`), if he wants both study sites to look alike.
2. **Test timer default**: default **no limit**, with optional limits. Alternative: a fixed default (e.g. 30 min) if his real test is timed.

---

## 12. Bonus topics and topics with optional content

- **Placement**: bonus topics (\`part: "bonus"\`) appear under **Bonus** on Prehľad and Teória, after the regular parts. Show their title without a topic number. Topics with no part still use **Ostatné**. Example: the glossary **Bonus: Slovník pojmov**.
- **Dashboard and topic cards**: on Prehľad, show \`—\` instead of \`Pripravuje sa\` when a bonus topic has no questions of that kind. In all topic lists, show \`Precvičiť\` only if the topic has questions. Keep the link that opens the topic.
- **Theory**: show \`Precvičiť túto tému\` only when questions exist, and the topic's formulas and \`Vzorce témy\` only when \`formulaSheet\` is non-empty. The combined ťahák skips topics without formulas. Keep reading, printing and previous/next navigation.
- **Progress**: bonus topics do not count toward reading progress on Prehľad or Postup. They can still be marked as read individually and appear in the per-topic table on Postup.
- **Practice and tests**: topics without (test-eligible) questions are omitted from practice and test topic filters. **Celý semester** covers all topics with test questions, and a full-course test result is labelled as such without requiring bonus topics. Currently a bonus topic is excluded from tests because it has no questions; if a future bonus topic has questions, exclude those from the default whole-course test as a proposed default.
- **Reading and search**: bonus topics use the normal theory page, links and overflow rules, and their content is included in theory search.
