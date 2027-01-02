# NMS príprava – data schema (v1)

Content for the site lives in `data/` as plain JavaScript files. The app reads them at runtime, so adding or changing content never needs changes to `index.html` or `js/`.

## 1. Files

```
data/
  course.js                 course manifest: NMSContent.defineCourse({...})
  topics/<name>.js          one topic per file: NMSContent.addTopic({...})
content/img/                figures referenced by figure blocks
tools/check-data.js         validator: node tools/check-data.js
```

Only files listed in `course.js` → `topics` are loaded. Each entry is a filename inside `data/topics/` without (or with) the `.js` extension. The filename does not have to equal the topic `id`.

### Writing LaTeX in these files

Both styles work:

```js
// JSON-style string: every backslash is doubled
tex: "\\frac{a}{b}"
// String.raw template: backslashes are literal (no backticks or ${ inside)
tex: String.raw`\frac{a}{b}`
```

A single backslash in a normal string is a bug: `"\frac"` becomes a form-feed character. The validator catches this.

## 2. Course manifest – data/course.js

```js
NMSContent.defineCourse({
  schemaVersion: 1,                       // required, always 1
  contentVersion: "1.0",                  // shown in Nastavenia
  updatedAt: "2026-12-28",                // optional
  title: "Numerická matematika a štatistika", // required
  shortName: "NMPaŠ",                     // optional
  school: "TUKE FEI",                     // optional
  semester: "Letný semester 2025/2026",   // optional
  passMark: 50,                           // optional, percent; enables the zápočet badge on test results
  topics: ["01-chyby", "02-bisekcia"]     // required, files in data/topics/
});
```

## 3. Topic – data/topics/<name>.js

```js
NMSContent.addTopic({
  id: "bisekcia",               // required, unique, [a-z0-9-], not "vzorce"; used in URLs and saved progress
  order: 2,                     // number used for sorting
  title: "Metóda bisekcie",     // required, plain text
  shortTitle: "Bisekcia",       // optional, plain text for badges and chips
  part: "numerika",             // "numerika" | "statistika" | "bonus" (optional)
  source: "Prednáška 2",        // optional, plain text
  theory: [],                   // array of blocks (section 5); empty = "Pripravuje sa"
  formulaSheet: [],             // [{ name, tex, legend? }]
  questions: []                 // array of questions (section 6)
});
```

Topics with `part: "bonus"` appear in a **Bonus** group after the regular topics. They are excluded from overall theory progress and are not required for a test attempt to be labelled **Celý semester**. A bonus topic may have no questions or formula sheet (for example, a glossary); its theory is still included in search. Topics without questions do not appear in practice or test topic filters.

Keep topic and question ids stable once people use the site: progress is stored by id.

## 4. Rich text and math

Fields marked *rich* are strings with this markup. Everything else is shown literally (HTML is never interpreted).

| Syntax | Result |
|---|---|
| `$x^2$` or `\(x^2\)` | inline math |
| `$$x^2$$` or `\[x^2\]` | display formula box |
| `\$` | literal dollar sign |
| `**bold**` | bold |
| `*italic*` | italic |
| `` `code` `` | inline code |
| `[label](https://…)` or `[label](#/teoria/bisekcia)` | link |
| blank line | new paragraph |

Rules:
- No space directly inside single-dollar delimiters: `$x$`, not `$ x $`.
- Fields named `tex` and the question `label` hold bare LaTeX **without** delimiters.
- Decimal comma in LaTeX: `0{,}9325`. Slovak functions: `\operatorname{tg}`.
- Long derivations: use `\begin{aligned} … &= … \\ … \end{aligned}`.
- Only KaTeX-supported commands. `\href` and other HTML commands are disabled.

## 5. Theory blocks

```js
{ type: "heading", id: "separacia", text: "Separácia koreňov", level: 2 }
// id optional (derived from text if missing), unique in the topic; level 2 (default) or 3.
// Only top-level headings in theory[] appear in the table of contents.

{ type: "text", text: "Koreň rovnice $f(x)=0$ je …" }
// A bare string inside a blocks array is treated as a text block.

{ type: "list", ordered: false, items: ["Prvá položka", { text: "Druhá", blocks: [/* nested blocks */] }] }

{ type: "math", tex: "c_k = \\frac{a_k+b_k}{2}", caption: "optional rich caption" }

{ type: "table", caption: "optional",
  columns: ["$k$", "$c_k$", { label: "Poznámka", align: "left" }],  // align: left | right | center
  rows: [["1", "1,5", "začiatok"]] }                                 // each row has columns.length cells
// Numeric columns are right-aligned automatically. Write cells with a decimal comma.

{ type: "figure", src: "content/img/graf.svg", alt: "Popis obrázka", caption: "optional", width: 520, height: 240 }
// src is relative to index.html; alt is required.

{ type: "code", language: "matlab", code: "x = pi;\ny = round(x, 2);" }
```

### Callouts

```js
{ type: "callout",
  variant: "definition",   // definition | theorem | formula | example | warning | summary
  label: "PRAVIDLO",       // optional override of the default label (DEFINÍCIA, VETA, VZOREC, PRÍKLAD, POZOR!, ZHRNUTIE)
  title: "Koreň rovnice",  // optional; for examples use "2.1 · Bisekcia"
  text: "…",               // optional rich text
  blocks: [],              // optional nested blocks
  tex: "…",                // optional display formula (bare LaTeX)
  legend: "$x$ – …",       // optional symbol legend under the formula
  steps: [],               // optional numbered steps (same shape as question steps)
  result: "…",             // optional result line with a check mark
  collapsible: false }     // optional: wraps the body in <details>, closed on mobile
```

Rendered in the order text, blocks, tex, legend, steps, result.

### Steps

A step is a rich string or an object:

```js
"$f(1)=-2$"
{ title: "optional", text: "Dosadíme:", tex: "x_1 = 1{,}5", blocks: [/* e.g. a table */] }
```

### Formula sheet

```js
formulaSheet: [{ name: "Bisekcia", tex: "c_k=\\frac{a_k+b_k}{2}", legend: "optional" }]
```

## 6. Questions

Common fields:

| Field | Required | Meaning |
|---|---|---|
| `id` | yes | unique across the whole course |
| `kind` | yes | `concept` (pojmová) or `calculation` (výpočtová) |
| `format` | yes | `single`, `multi`, `numeric`, `steps`, `fill` |
| `prompt` | yes | rich string or array of blocks |
| `data` | no | a table/figure block or an array of blocks shown under the prompt |
| `explanation` | no | rich string or array of blocks |
| `steps` | for `steps` | worked solution steps |
| `points` | no | test points, default 1 |
| `section` | no | heading id in this topic for the theory link |
| `source` | no | plain text |
| `inTest` | no | `false` excludes the question from tests |

### A. Multiple choice – single and multi

```js
{ id: "bisekcia-q01", kind: "concept", format: "single", section: "separacia",
  prompt: "Ktorá podmienka zaručuje koreň v $(a,b)$?",
  options: ["$f(a)f(b)>0$", "$f(a)f(b)<0$", "$f(a)=f(b)$"],
  answer: 1,                       // 0-based index
  explanation: "Bolzanova veta." }

{ id: "newton-q02", kind: "concept", format: "multi",
  prompt: "Čo platí o Newtonovej metóde?",
  options: ["Potrebuje deriváciu.", "Vždy konverguje.", "Konverguje kvadraticky."],
  answer: [0, 2] }                 // 0-based indices, graded all-or-nothing
```

### B. Numeric answer

```js
{ id: "newton-q04", kind: "calculation", format: "numeric", points: 2,
  prompt: "Urobte jeden krok Newtonovej metódy z $x_0=1{,}5$.",
  answer: 1.5217,                  // number, or a string like "1,5217"
  tolerance: 0.0005,               // absolute; or { type: "relative", value: 0.01 } for 1 %
  unit: "",                        // optional, e.g. "%"
  label: "x_1",                    // optional bare LaTeX
  steps: ["$f(1{,}5)=-0{,}125$"],
  explanation: "…" }

// Several values:
{ id: "regresia-q04", kind: "calculation", format: "numeric",
  prompt: "Určte koeficienty priamky $\\hat{y}=a_0+a_1x$.",
  data: { type: "table", columns: ["$x_i$", "1", "2"], rows: [["$y_i$", "2", "4"]] },
  answer: [
    { label: "a_0", answer: 2.2, tolerance: 0.01 },
    { label: "a_1", answer: 0.6, tolerance: 0.01 }
  ] }
```

Correct when `|answer − expected| ≤ tolerance`. Missing tolerance defaults to absolute 0.0001, so set it explicitly. Users may type a comma or a dot.

### C. Step-by-step – steps

```js
{ id: "bisekcia-q05", kind: "calculation", format: "steps", points: 3,
  prompt: "Aká je hodnota $c_4$ pri bisekcii?",
  answer: 1.5625, tolerance: 0.0001, label: "c_4",   // optional final answer, same shape as numeric
  steps: [
    "$f(1)=-2$, $f(2)=4$",
    { text: "Tabuľka iterácií:", blocks: [{ type: "table", columns: ["$k$", "$c_k$"], rows: [["1", "1,5"]] }] }
  ],
  explanation: "…" }
```

In practice the student may enter the final answer, reveals steps and self-assesses. In tests only the final numeric answer is asked. A `steps` question without `answer` is left out of tests.

### D. Fill-in – fill

```js
{ id: "bisekcia-q07", kind: "concept", format: "fill",
  prompt: "Ako sa nazýva metóda, ktorá delí interval na polovicu?",
  answer: ["bisekcia", "metóda bisekcie"],   // string or array; the first is shown as the solution
  placeholder: "optional" }
```

Comparison ignores case, diacritics, extra spaces and trailing punctuation.

## 7. Validation

```sh
node tools/check-data.js
```

Checks ids, required fields, option indices, tolerances, section references, image paths and every KaTeX formula. In the browser, an invalid question is skipped and the problems are listed in the console and counted in Nastavenia.
