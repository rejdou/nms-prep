# NMS príprava – obsah (data/)

Obsah 12 prednášok NMPaŠ (Š. Berežný, J. Valiska, TUKE FEI, LS 2025/2026) vo formáte, ktorý načítava `js/content.js`.

## Súbory
- `course.js` – manifest kurzu (`NMSContent.defineCourse`), zoznam tém v poradí prednášok.
- `topics/01-chyby.js` … `topics/12-testovanie-hypotez.js` – jedna téma na prednášku (`NMSContent.addTopic`).
- `topics/chyby-vypoctov.js`, `topics/nelinearne-rovnice.js`, `topics/korelacia-regresia.js` sú pôvodné ukážky; manifest ich už nenačítava a možno ich zmazať.

## Schéma
Téma: `id, order, title, shortTitle, part (numerika | statistika), source, theory[], formulaSheet[], questions[]`.

Bloky teórie: `heading {id,text,level}`, `text {text}`, `list {ordered,items}`, `math {tex}`, `table {caption,columns,rows}`, `code {language,code}`, `callout {variant,title,text,blocks,tex,legend,steps,result}`.
Varianty callout: definition, theorem, formula, example, warning, summary. Riešené príklady majú `variant: "example"`, titulok `"<prednáška>.<číslo> · názov"`, zadanie a prípadnú tabuľku v `blocks`, `steps` a `result`.

Krok: reťazec alebo `{text, tex?, blocks?}`.
`formulaSheet[]`: `{name, tex}`.

Otázka: `id, kind (concept | calculation), format, section (id nadpisu), points, prompt, data?, answer, tolerance?, unit?, label?, steps?, explanation, source`.
- `single`: `options: string[]`, `answer` je index od 0.
- `multi`: `answer` je pole indexov od 0.
- `numeric` a `steps`: `answer` je číslo, `tolerance` absolútna tolerancia, `label` je LaTeX bez dolárov. Každá `steps` otázka má číselný výsledok, takže sa dá použiť v teste.
- `fill`: `answer` je pole akceptovaných odpovedí.

## Matematika
- KaTeX. Vložené vzorce v texte sú v `$...$`.
- Samostatné vzorce sú v poliach `tex` bez oddeľovačov.
- Desatinná čiarka v LaTeXu je `{,}`, v bunkách tabuliek obyčajná čiarka.
- Text podporuje `**tučné**`, `*kurzíva*` a inline kód v spätných apostrofoch.
- Súbory sú generované cez JSON serializáciu, spätné lomky sú korektne escapované.

## Počty
- 12 tém (6 numerika, 6 štatistika)
- 111 sekcií (nadpisov)
- 32 riešených príkladov
- 89 vzorcov v ťaháku
- 224 otázok: 114 single, 13 multi, 59 numeric, 33 steps, 5 fill (128 pojmových, 96 výpočtových) — vrátane 53 otázok na rozpoznávanie vzorcov a 46 ručne riešiteľných úloh z cvičení C-02, C-03, C-04, C-06-07, C-09, C-10, C-11 a C-12

Preklepy zo snímok sú opravené a označené upozornením POZOR! s číslom snímky.
