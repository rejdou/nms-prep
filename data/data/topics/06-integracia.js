// Prednáška 6: Numerická integrácia
NMSContent.addTopic({
 "id": "integracia",
 "order": 6,
 "title": "Numerická integrácia",
 "shortTitle": "Integrácia",
 "part": "numerika",
 "source": "Prednáška 6 · Š. Berežný, J. Valiska · NMPaŠ, TUKE FEI (33 snímok)",
 "theory": [
  {
   "type": "text",
   "text": "Určitý integrál, Newton-Cotesove vzorce a obdĺžniková, lichobežníková a Simpsonova metóda s odhadmi chýb."
  },
  {
   "type": "heading",
   "id": "urcity-integral",
   "text": "Určitý integrál",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Určitý integrál",
   "blocks": [
    {
     "type": "text",
     "text": "Interval $\\langle a,b\\rangle$ rozdelíme delením $D_n=\\{x_0,\\dots,x_n\\}$, $a=x_0<\\dots<x_n=b$, s dĺžkami $\\Delta x_i=x_i-x_{i-1}$. Norma delenia je $\\|D_n\\|=\\max_i\\Delta x_i$. Integrálny súčet pre $\\xi_i\\in\\langle x_{i-1},x_i\\rangle$ je"
    },
    {
     "type": "math",
     "tex": "S(f,D_n)=\\sum_{i=1}^{n}f(\\xi_i)\\,\\Delta x_i"
    },
    {
     "type": "text",
     "text": "Určitý integrál $\\int_a^b f(x)\\,dx$ je limita $\\lim_{n\\to\\infty}S(f,D_n)$ pre normálnu postupnosť delení ($\\|D_n\\|\\to 0$), ak existuje."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Integrovateľná funkcia",
   "blocks": [
    {
     "type": "text",
     "text": "Ohraničená funkcia $f$ je integrovateľná na $\\langle a,b\\rangle$, ak pre každú normálnu postupnosť delení a ľubovoľné $\\xi_i$ postupnosť integrálnych súčtov konverguje."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Newtonova-Leibnizova formula",
   "blocks": [
    {
     "type": "text",
     "text": "Ak má integrovateľná funkcia $f$ primitívnu funkciu $F$, potom"
    },
    {
     "type": "math",
     "tex": "\\int_a^b f(x)\\,dx=[F(x)]_a^b=F(b)-F(a)"
    }
   ]
  },
  {
   "type": "text",
   "text": "Ak primitívnu funkciu nepoznáme alebo je jej nájdenie komplikované, integrál aproximujeme numericky."
  },
  {
   "type": "heading",
   "id": "newton-cotes",
   "text": "Newton-Cotesove kvadratúrne vzorce",
   "level": 2
  },
  {
   "type": "text",
   "text": "Newton-Cotesove vzorce vzniknú integrovaním interpolačného polynómu s ekvidištančnými uzlami."
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "**uzavreté** – krajné body intervalu sú uzlami (lichobežníková, Simpsonova metóda),",
    "**otvorené** – krajné body nie sú uzlami (obdĺžniková metóda)."
   ]
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Ekvidištančné delenie",
   "tex": "h=\\frac{b-a}{n},\\qquad x_i=x_0+i\\cdot h"
  },
  {
   "type": "table",
   "columns": [
    "Metóda",
    "Polynóm",
    "Vzorec na $\\langle a,b\\rangle$"
   ],
   "rows": [
    [
     "obdĺžniková",
     "0. stupňa (konštanta)",
     "$(b-a)\\,f(s)$"
    ],
    [
     "lichobežníková",
     "1. stupňa (priamka)",
     "$\\frac{b-a}{2}\\left(f(a)+f(b)\\right)$"
    ],
    [
     "Simpsonova",
     "2. stupňa (parabola)",
     "$\\frac{b-a}{6}\\left(f(a)+4f(s)+f(b)\\right)$"
    ]
   ],
   "caption": "Jednoduché vzorce, $s=\\frac{a+b}{2}$"
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "Na snímke 17 je pri jednoduchom Simpsonovom vzorci $\\frac{b-a}{3}$. Správne je $\\frac{b-a}{6}$, čo zodpovedá $\\frac{h}{3}$ pri $h=\\frac{b-a}{2}$. Zložený Simpsonov vzorec na snímke 30 je správny."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Všeobecný uzavretý Newton-Cotesov vzorec",
   "tex": "\\int_a^b f(x)\\,dx\\approx (b-a)\\sum_{i=0}^{n}C_i f(x_i)",
   "legend": "$C_i$ sú Cotesove koeficienty."
  },
  {
   "type": "heading",
   "id": "obdlznikova",
   "text": "Obdĺžniková metóda",
   "level": 2
  },
  {
   "type": "text",
   "text": "Na každom $\\langle x_i,x_{i+1}\\rangle$ nahradíme $f$ konštantou $f(c_i)$, kde $c_i=\\frac{x_i+x_{i+1}}{2}$."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Obdĺžniková metóda",
   "tex": "\\int_a^b f(x)\\,dx\\approx s(n)=h\\sum_{i=0}^{n-1}f\\left(x_i+\\frac h2\\right)"
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Odhad chyby",
   "tex": "\\left|s(n)-\\int_a^b f(x)\\,dx\\right|\\le \\frac{(b-a)^2}{2n}M_1=\\frac{b-a}{2}\\,h\\,M_1",
   "legend": "$M_1\\ge \\max_{x\\in\\langle a,b\\rangle}|f'(x)|$"
  },
  {
   "type": "heading",
   "id": "lichobeznikova",
   "text": "Lichobežníková metóda",
   "level": 2
  },
  {
   "type": "text",
   "text": "Na každom podintervale nahradíme $f$ úsečkou medzi $[x_i,f(x_i)]$ a $[x_{i+1},f(x_{i+1})]$."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Lichobežníková metóda",
   "tex": "\\int_a^b f(x)\\,dx\\approx s(n)=\\frac h2\\left[f(a)+f(b)+2\\sum_{i=1}^{n-1}f(x_i)\\right]"
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Odhad chyby",
   "tex": "\\left|s(n)-\\int_a^b f(x)\\,dx\\right|\\le \\frac{(b-a)^3}{12n^2}M_2=\\frac{b-a}{12}\\,h^2M_2",
   "legend": "$M_2\\ge \\max_{x\\in\\langle a,b\\rangle}|f''(x)|$"
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "6.1 · Potrebný počet dielikov",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Koľko dielikov $n$ treba pri lichobežníkovej metóde, aby chyba aproximácie $\\int_0^1 e^x\\,dx$ bola najviac $10^{-3}$?"
    },
    {
     "type": "text",
     "text": "*Zdroj: Vlastný príklad podľa prednášky 6*"
    }
   ],
   "steps": [
    "$M_2=\\max|e^x|=e\\approx 2{,}7183$.",
    {
     "text": "Podmienka:",
     "tex": "\\frac{1^3}{12n^2}\\,e\\le 10^{-3}\\Rightarrow n\\ge \\sqrt{\\frac{e}{12\\cdot 10^{-3}}}\\approx 15{,}05"
    }
   ],
   "result": "$n=16$."
  },
  {
   "type": "heading",
   "id": "simpson",
   "text": "Simpsonova metóda",
   "level": 2
  },
  {
   "type": "text",
   "text": "Na každej dvojici podintervalov $\\langle x_{2i},x_{2i+2}\\rangle$ nahradíme $f$ parabolou cez tri body. Obsah pod parabolou je $\\frac h3\\left(f(x_{2i})+4f(x_{2i+1})+f(x_{2i+2})\\right)$."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Simpsonova metóda",
   "tex": "\\int_a^b f(x)\\,dx\\approx \\frac h3\\left[f(a)+f(b)+4\\sum_{i=1}^{n/2}f(x_{2i-1})+2\\sum_{i=1}^{n/2-1}f(x_{2i})\\right]"
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "Počet podintervalov $n$ musí byť pri Simpsonovej metóde **párny**. Uzly s nepárnym indexom majú váhu 4, vnútorné s párnym indexom váhu 2."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Odhad chyby",
   "tex": "\\left|s(n)-\\int_a^b f(x)\\,dx\\right|\\le \\frac{(b-a)^5}{180n^4}M_4=\\frac{b-a}{180}\\,h^4M_4",
   "legend": "$M_4\\ge \\max_{x\\in\\langle a,b\\rangle}\\left|f^{(4)}(x)\\right|$"
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "6.2 · Porovnanie troch metód",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Aproximujte $\\int_0^2 x^3\\,dx$ pri $n=4$ všetkými tromi metódami."
    },
    {
     "type": "text",
     "text": "*Zdroj: Vlastný príklad podľa prednášky 6*"
    }
   ],
   "steps": [
    "$h=\\frac{2}{4}=0{,}5$.",
    {
     "text": "Uzly a hodnoty:",
     "blocks": [
      {
       "type": "table",
       "columns": [
        "$i$",
        "0",
        "1",
        "2",
        "3",
        "4"
       ],
       "rows": [
        [
         "$x_i$",
         "0",
         "0,5",
         "1",
         "1,5",
         "2"
        ],
        [
         "$f(x_i)$",
         "0",
         "0,125",
         "1",
         "3,375",
         "8"
        ]
       ]
      }
     ]
    },
    {
     "text": "Obdĺžniková:",
     "tex": "0{,}5\\left(0{,}25^3+0{,}75^3+1{,}25^3+1{,}75^3\\right)=3{,}875"
    },
    {
     "text": "Lichobežníková:",
     "tex": "0{,}25\\left[0+8+2\\left(0{,}125+1+3{,}375\\right)\\right]=4{,}25"
    },
    {
     "text": "Simpsonova:",
     "tex": "\\frac{0{,}5}{3}\\left[0+8+4\\left(0{,}125+3{,}375\\right)+2\\cdot 1\\right]=4"
    }
   ],
   "result": "Obdĺžniková $s=3{,}875$, lichobežníková $s=4{,}25$, Simpsonova $s=4$; presná hodnota je $4$."
  },
  {
   "type": "heading",
   "id": "zhrnutie",
   "text": "Zhrnutie",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "summary",
   "blocks": [
    {
     "type": "list",
     "ordered": false,
     "items": [
      "Obdĺžniková metóda používa stredy podintervalov.",
      "Lichobežníková: $\\frac h2[f(a)+f(b)+2\\sum f(x_i)]$.",
      "Simpsonova vyžaduje párne $n$ a váhy $1,4,2,4,\\dots,4,1$.",
      "Odhad chyby je úmerný $h$ (obdĺžniková), $h^2$ (lichobežníková) a $h^4$ (Simpsonova)."
     ]
    }
   ]
  },
  {
   "type": "heading",
   "id": "oznacenia",
   "text": "Označenia vo vzorcoch",
   "level": 2
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "$f$ – integrovaná funkcia",
    "$F$ (primitívna funkcia) – funkcia, ktorej derivácia je $f$",
    "$x$ – integračná premenná",
    "$a$, $b$ – dolná a horná hranica integrálu",
    "$I$ – presná hodnota integrálu $\\int_a^b f(x)\\,dx$ v odhadoch chyby",
    "$n$ – počet podintervalov, na ktoré delíme $\\langle a,b\\rangle$; pri Simpsonovej metóde musí byť párny",
    "$h$ (krok) – dĺžka jedného podintervalu, $h=\\frac{b-a}{n}$",
    "$i$ – index uzla",
    "$x_i$ (uzol) – deliaci bod $x_i=a+i\\cdot h$",
    "$s(n)$ – aproximácia integrálu pri delení na $n$ podintervalov",
    "$M_1$ – horná hranica $\\left|f'(x)\\right|$ na $\\langle a,b\\rangle$, v chybe obdĺžnikovej metódy",
    "$M_2$ – horná hranica $\\left|f''(x)\\right|$ na $\\langle a,b\\rangle$, v chybe lichobežníkovej metódy",
    "$M_4$ – horná hranica $\\left|f^{(4)}(x)\\right|$ na $\\langle a,b\\rangle$, v chybe Simpsonovej metódy"
   ]
  }
 ],
 "formulaSheet": [
  {
   "name": "Newton-Leibniz",
   "tex": "\\int_a^b f(x)\\,dx=F(b)-F(a)"
  },
  {
   "name": "Krok",
   "tex": "h=\\frac{b-a}{n}"
  },
  {
   "name": "Obdĺžniková metóda",
   "tex": "s(n)=h\\sum_{i=0}^{n-1}f\\left(x_i+\\frac h2\\right)"
  },
  {
   "name": "Chyba obdĺžnikovej metódy",
   "tex": "\\left|s(n)-I\\right|\\le \\frac{(b-a)^2}{2n}M_1"
  },
  {
   "name": "Lichobežníková metóda",
   "tex": "s(n)=\\frac h2\\left[f(a)+f(b)+2\\sum_{i=1}^{n-1}f(x_i)\\right]"
  },
  {
   "name": "Chyba lichobežníkovej metódy",
   "tex": "\\left|s(n)-I\\right|\\le \\frac{(b-a)^3}{12n^2}M_2"
  },
  {
   "name": "Simpsonova metóda",
   "tex": "s(n)=\\frac h3\\left[f(a)+f(b)+4\\sum_{i=1}^{n/2}f(x_{2i-1})+2\\sum_{i=1}^{n/2-1}f(x_{2i})\\right]"
  },
  {
   "name": "Chyba Simpsonovej metódy",
   "tex": "\\left|s(n)-I\\right|\\le \\frac{(b-a)^5}{180n^4}M_4"
  }
 ],
 "questions": [
  {
   "id": "integracia-q01",
   "kind": "concept",
   "format": "single",
   "section": "newton-cotes",
   "points": 1,
   "prompt": "Ktorá z metód je otvorený Newton-Cotesov vzorec?",
   "options": [
    "lichobežníková metóda",
    "Simpsonova metóda",
    "žiadna",
    "obdĺžniková metóda"
   ],
   "answer": 3,
   "explanation": "Obdĺžniková metóda používa stredy intervalov, nie krajné body.",
   "source": "Prednáška 6"
  },
  {
   "id": "integracia-q02",
   "kind": "concept",
   "format": "single",
   "section": "newton-cotes",
   "points": 1,
   "prompt": "Akým polynómom nahrádza Simpsonova metóda podintegrálnu funkciu?",
   "options": [
    "polynómom 1. stupňa",
    "polynómom 3. stupňa",
    "polynómom 2. stupňa",
    "polynómom 0. stupňa"
   ],
   "answer": 2,
   "explanation": "Simpsonova metóda používa parabolu.",
   "source": "Prednáška 6"
  },
  {
   "id": "integracia-q03",
   "kind": "calculation",
   "format": "numeric",
   "section": "newton-cotes",
   "points": 2,
   "prompt": "Interval $\\langle 1,3\\rangle$ delíme na $n=8$ častí. Aký je krok $h$?",
   "answer": 0.25,
   "tolerance": 0.0001,
   "explanation": "$h=\\frac{3-1}{8}=0{,}25$.",
   "source": "Prednáška 6"
  },
  {
   "id": "integracia-q04",
   "kind": "calculation",
   "format": "numeric",
   "section": "obdlznikova",
   "points": 2,
   "prompt": "Obdĺžnikovou metódou s $n=2$ aproximujte $\\int_0^2 x^2\\,dx$.",
   "answer": 2.5,
   "tolerance": 0.0001,
   "explanation": "$h=1$, stredy $0{,}5$ a $1{,}5$: $0{,}25+2{,}25=2{,}5$.",
   "source": "Prednáška 6"
  },
  {
   "id": "integracia-q05",
   "kind": "calculation",
   "format": "numeric",
   "section": "lichobeznikova",
   "points": 2,
   "prompt": "Lichobežníkovou metódou s $n=2$ aproximujte $\\int_0^2 x^2\\,dx$.",
   "answer": 3,
   "tolerance": 0.0001,
   "explanation": "$\\frac12[0+4+2\\cdot 1]=3$.",
   "source": "Prednáška 6"
  },
  {
   "id": "integracia-q06",
   "kind": "concept",
   "format": "single",
   "section": "simpson",
   "points": 1,
   "prompt": "Akú podmienku musí spĺňať $n$ pri Simpsonovej metóde?",
   "options": [
    "Musí byť prvočíslo.",
    "Musí byť väčšie ako 100.",
    "Musí byť párne.",
    "Musí byť nepárne."
   ],
   "answer": 2,
   "explanation": "Každá parabola pokrýva dva podintervaly.",
   "source": "Prednáška 6"
  },
  {
   "id": "integracia-q07",
   "kind": "concept",
   "format": "single",
   "section": "lichobeznikova",
   "points": 1,
   "prompt": "Koľkokrát sa zmenší odhad chyby lichobežníkovej metódy, ak zdvojnásobíme $n$?",
   "options": [
    "16-krát",
    "4-krát",
    "2-krát",
    "8-krát"
   ],
   "answer": 1,
   "explanation": "Chyba je úmerná $1/n^2$.",
   "source": "Prednáška 6"
  },
  {
   "id": "integracia-q08",
   "kind": "concept",
   "format": "multi",
   "section": "simpson",
   "points": 1,
   "prompt": "Ktoré priradenia sú správne?",
   "options": [
    "obdĺžniková – $M_1$ z $|f'|$",
    "Simpsonova – $M_2$ z $|f''|$",
    "lichobežníková – $M_2$ z $|f''|$",
    "Simpsonova – $M_4$ z $\\left|f^{(4)}\\right|$"
   ],
   "answer": [
    0,
    2,
    3
   ],
   "explanation": "Každá metóda má odhad chyby založený na inej derivácii.",
   "source": "Prednáška 6"
  },
  {
   "id": "integracia-q09",
   "kind": "calculation",
   "format": "steps",
   "section": "simpson",
   "points": 3,
   "prompt": "Simpsonovou metódou s $n=4$ aproximujte $\\int_0^1 \\frac{1}{1+x}\\,dx$.",
   "answer": 0.6933,
   "tolerance": 0.0005,
   "steps": [
    "$h=0{,}25$.",
    {
     "text": "Hodnoty v uzloch:",
     "blocks": [
      {
       "type": "table",
       "columns": [
        "$i$",
        "$x_i$",
        "$f(x_i)$"
       ],
       "rows": [
        [
         "0",
         "0",
         "1,0000"
        ],
        [
         "1",
         "0,25",
         "0,8000"
        ],
        [
         "2",
         "0,5",
         "0,6667"
        ],
        [
         "3",
         "0,75",
         "0,5714"
        ],
        [
         "4",
         "1",
         "0,5000"
        ]
       ]
      }
     ]
    },
    {
     "text": "Dosadenie:",
     "tex": "s(4)=\\frac{0{,}25}{3}\\left[1+0{,}5+4\\left(0{,}8000+0{,}5714\\right)+2\\cdot 0{,}6667\\right]\\approx 0{,}6933"
    }
   ],
   "explanation": "Presná hodnota je $\\ln 2\\approx 0{,}6931$.",
   "source": "Prednáška 6"
  },
  {
   "id": "integracia-q10",
   "kind": "calculation",
   "format": "numeric",
   "section": "lichobeznikova",
   "points": 2,
   "prompt": "Lichobežníková metóda na $\\langle 0,1\\rangle$ s $n=10$ a $M_2=12$. Aký je odhad chyby?",
   "answer": 0.01,
   "tolerance": 0.0001,
   "explanation": "$\\frac{1^3}{12\\cdot 100}\\cdot 12=0{,}01$.",
   "source": "Prednáška 6"
  },
  {
   "id": "integracia-q11",
   "kind": "concept",
   "format": "single",
   "section": "obdlznikova",
   "points": 1,
   "prompt": "Ktorú kvadratúrnu metódu vyjadruje vzorec $$s(n) = h\\sum_{i=0}^{n-1} f\\left(x_i + \\frac{h}{2}\\right), \\quad h = \\frac{b-a}{n}?$$",
   "options": [
    "Obdĺžnikovú metódu (stredový obdĺžnik)",
    "Lichobežníkovú metódu",
    "Simpsonovu metódu",
    "Newtonovu-Leibnizovu vetu"
   ],
   "answer": 0,
   "explanation": "Súčet plôch $n$ obdĺžnikov so šírkou $h$ a výškou rovnou funkčnej hodnote v strede podintervalu $x_i + h/2$ je **obdĺžniková metóda**.",
   "source": "Prednáška 6 · Vzorce"
  },
  {
   "id": "integracia-q12",
   "kind": "concept",
   "format": "single",
   "section": "lichobeznikova",
   "points": 1,
   "prompt": "Ktorú metódu numerickej integrácie vyjadruje vzorec $$s(n) = \\frac{h}{2}\\left[f(a) + f(b) + 2\\sum_{i=1}^{n-1} f(x_i)\\right]?$$",
   "options": [
    "Zloženú lichobežníkovú metódu",
    "Zloženú obdĺžnikovú metódu",
    "Zloženú Simpsonovu metódu",
    "Lagrangeovu interpoláciu"
   ],
   "answer": 0,
   "explanation": "Krajné body majú váhu $1$, vnútorné uzly váhu $2$ a celé sa násobí $h/2$ — to je **lichobežníková metóda**.",
   "source": "Prednáška 6 · Vzorce"
  },
  {
   "id": "integracia-q13",
   "kind": "concept",
   "format": "single",
   "section": "simpson",
   "points": 1,
   "prompt": "Ktorá metóda má vzorec $$s(n) = \\frac{h}{3}\\left[f(a) + f(b) + 4\\sum_{i=1}^{n/2} f(x_{2i-1}) + 2\\sum_{i=1}^{n/2 - 1} f(x_{2i})\\right]$$ pre párne $n$?",
   "options": [
    "Simpsonova metóda (aproximácia parabolami)",
    "Lichobežníková metóda",
    "Obdĺžniková metóda",
    "Metóda najmenších štvorcov"
   ],
   "answer": 0,
   "explanation": "Koeficient $\\frac{h}{3}$ a striedanie váh $1, 4, 2, 4, \\dots, 2, 4, 1$ pri párnom počte podintervalov $n$ jednoznačne určuje **Simpsonovu metódu**.",
   "source": "Prednáška 6 · Vzorce"
  },
  {
   "id": "integracia-q14",
   "kind": "concept",
   "format": "single",
   "section": "lichobeznikova",
   "points": 1,
   "prompt": "Ktorý odhad chyby je zapísaný vzťahom $$\\left|s(n) - I\\right| \\le \\frac{(b - a)^3}{12 n^2} M_2, \\quad M_2 = \\max_{\\langle a,b\\rangle}|f''(x)|?$$",
   "options": [
    "Odhad chyby lichobežníkovej metódy",
    "Odhad chyby obdĺžnikovej metódy",
    "Odhad chyby Simpsonovej metódy",
    "Odhad chyby Newtonovej metódy"
   ],
   "answer": 0,
   "explanation": "Menovateľ $12 n^2$ a maximum druhej derivácie $M_2$ patria k **lichobežníkovej metóde** (obdĺžniková má $\\frac{(b-a)^2}{2n}M_1$, Simpsonova $\\frac{(b-a)^5}{180 n^4}M_4$).",
   "source": "Prednáška 6 · Vzorce"
  },
  {
   "id": "integracia-q15",
   "kind": "concept",
   "format": "single",
   "section": "simpson",
   "points": 1,
   "prompt": "Ku ktorej metóde patrí odhad chyby $$\\left|s(n) - I\\right| \\le \\frac{(b - a)^5}{180 n^4} M_4, \\quad M_4 = \\max_{\\langle a,b\\rangle}|f^{(4)}(x)|?$$",
   "options": [
    "Simpsonova metóda",
    "Lichobežníková metóda",
    "Obdĺžniková metóda",
    "Lagrangeova interpolácia 4. stupňa"
   ],
   "answer": 0,
   "explanation": "Konštanta $180$, štvrtá mocnina $n^4$ v menovateli a maximum štvrtej derivácie $M_4$ patria **Simpsonovej metóde** (pre polynómy do 3. stupňa je $M_4 = 0$, takže je presná).",
   "source": "Prednáška 6 · Vzorce"
  }
 ]
});
