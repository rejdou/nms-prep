# NMS príprava – obsah (data/)

Obsah 12 prednášok NMPaŠ (Š. Berežný, J. Valiska, TUKE FEI, LS 2025/2026) vo formáte, ktorý načítava `js/content.js`.

## Súbory
- `course.js` – manifest kurzu (`NMSContent.defineCourse`), zoznam tém v poradí prednášok.
- `topics/01-chyby.js` … `topics/12-testovanie-hypotez.js` – jedna téma na prednášku (`NMSContent.addTopic`).
- `topics/13-slovnik.js` – bonusová téma **Bonus: Slovník pojmov**: 149 pojmov z tém 1 až 12, vysvetlených jednoducho po slovensky. Nemá otázky ani vzorce v ťaháku (`questions: []`, `formulaSheet: []`) a má `part: "bonus"`, preto sa na stránkach Teória a Prehľad zobrazí v skupine „Bonus“ za témami 1–12. Bonusové témy sa nepočítajú do celkového postupu v teórii.
- `topics/chyby-vypoctov.js`, `topics/nelinearne-rovnice.js`, `topics/korelacia-regresia.js` sú pôvodné ukážky; manifest ich už nenačítava a možno ich zmazať.

## Schéma
Téma: `id, order, title, shortTitle, part (numerika | statistika | bonus), source, theory[], formulaSheet[], questions[]`.

Verzia obsahu: 1.4 (2027-01-02).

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
- 13 tém (6 numerika, 6 štatistika, 1 bonus – slovník)
- slovník: 7 sekcií, 149 pojmov (Základné matematické pojmy 24, Numerická matematika 31, Pravdepodobnosť 21, Popisná štatistika 26, Náhodná premenná a rozdelenia 18, Odhady a testovanie hypotéz 18, Korelácia a regresia 11)
- 111 sekcií (nadpisov) v témach 1–12 + 7 sekcií slovníka
- 32 riešených príkladov
- 89 vzorcov v ťaháku
- 224 otázok: 114 single, 13 multi, 59 numeric, 33 steps, 5 fill (128 pojmových, 96 výpočtových) — vrátane 53 otázok na rozpoznávanie vzorcov a 46 ručne riešiteľných úloh z cvičení C-02, C-03, C-04, C-06-07, C-09, C-10, C-11 a C-12

Preklepy zo snímok sú opravené a označené upozornením POZOR! s číslom snímky.
