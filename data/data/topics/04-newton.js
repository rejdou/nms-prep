// Prednáška 4: Newtonova metóda
NMSContent.addTopic({
 "id": "newton",
 "order": 4,
 "title": "Newtonova metóda",
 "shortTitle": "Newton",
 "part": "numerika",
 "source": "Prednáška 4 · Š. Berežný, J. Valiska · NMPaŠ, TUKE FEI (13 snímok)",
 "theory": [
  {
   "type": "text",
   "text": "Metóda dotyčníc, Fourierova podmienka pre voľbu $x_0$, odhad chyby a kvadratická konvergencia."
  },
  {
   "type": "heading",
   "id": "princip",
   "text": "Princíp metódy dotyčníc",
   "level": 2
  },
  {
   "type": "text",
   "text": "Newtonovu metódu (metódu dotyčníc) použijeme, ak je $f$ dvakrát diferencovateľná, $f''(x)$ v intervale separácie $\\langle a,b\\rangle$ nemení znamienko a je nenulová a $f(a)\\cdot f(b)<0$."
  },
  {
   "type": "text",
   "text": "Dotyčnica ku grafu v bode $T=[x_n,f(x_n)]$ má rovnicu"
  },
  {
   "type": "math",
   "tex": "y-f(x_n)=f'(x_n)(x-x_n)"
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Rekurentný vzťah Newtonovej metódy",
   "tex": "x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}",
   "legend": "$x_{n+1}$ je priesečník dotyčnice s osou $x$."
  },
  {
   "type": "heading",
   "id": "fourier",
   "text": "Fourierova podmienka",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Fourierova podmienka",
   "blocks": [
    {
     "type": "text",
     "text": "Nech na intervale separácie $\\langle a,b\\rangle$ platí:"
    },
    {
     "type": "list",
     "ordered": true,
     "items": [
      "$f(a)\\cdot f(b)<0$,",
      "$\\left|f''(x)\\right|>0$ pre všetky $x\\in\\langle a,b\\rangle$,",
      "$f(x_0)\\cdot f''(x_0)>0$ pre zvolené $x_0\\in\\langle a,b\\rangle$."
     ]
    },
    {
     "type": "text",
     "text": "Potom postupnosť aproximácií konverguje ku koreňu $c$."
    }
   ]
  },
  {
   "type": "text",
   "text": "Prakticky: ako $x_0$ zvolíme ten koniec intervalu, v ktorom majú $f$ a $f''$ rovnaké znamienko."
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "4.1 · Voľba počiatočnej aproximácie",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Zvoľte $x_0$ pre $f(x)=\\cos x-x$ na intervale $\\langle 0,1\\rangle$."
    },
    {
     "type": "text",
     "text": "*Zdroj: Vlastný príklad podľa prednášky 4*"
    }
   ],
   "steps": [
    "$f(0)=1>0$, $f(1)\\approx -0{,}4597<0$.",
    "$f''(x)=-\\cos x<0$ na celom intervale.",
    "Rovnaké znamienko $f$ a $f''$ je v bode $x=1$."
   ],
   "result": "$x_0=1$."
  },
  {
   "type": "heading",
   "id": "postup",
   "text": "Postup a ukončenie",
   "level": 2
  },
  {
   "type": "list",
   "ordered": true,
   "items": [
    "Zvolíme $x_0$ podľa Fourierovej podmienky.",
    "Počítame $x_k=x_{k-1}-\\frac{f(x_{k-1})}{f'(x_{k-1})}$ pre $k=1,2,\\dots$",
    "Skončíme, keď $f(x_k)=0$ alebo keď je splnený $\\pm\\varepsilon$-test $f(x_k-\\varepsilon)\\cdot f(x_k+\\varepsilon)<0$."
   ]
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "4.2 · Newtonova metóda",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Nájdite koreň $f(x)=x^2-2$ v $\\langle 1,2\\rangle$ s presnosťou $\\varepsilon=10^{-4}$."
    },
    {
     "type": "text",
     "text": "*Zdroj: Vlastný príklad podľa prednášky 4*"
    }
   ],
   "steps": [
    "$f'(x)=2x$, $f''(x)=2>0$. Keďže $f(2)=2>0$, zvolíme $x_0=2$.",
    {
     "text": "Prvý krok:",
     "tex": "x_1=2-\\frac{2}{4}=1{,}5"
    },
    {
     "text": "Iterácie:",
     "blocks": [
      {
       "type": "table",
       "columns": [
        "$k$",
        "$x_k$",
        "$f(x_k)$"
       ],
       "rows": [
        [
         "0",
         "2,000000",
         "2,000000"
        ],
        [
         "1",
         "1,500000",
         "0,250000"
        ],
        [
         "2",
         "1,416667",
         "0,006944"
        ],
        [
         "3",
         "1,414216",
         "0,000006"
        ]
       ]
      }
     ]
    }
   ],
   "result": "$c\\approx 1{,}414216$ po 3 krokoch."
  },
  {
   "type": "heading",
   "id": "odhad-chyby",
   "text": "Odhad chyby",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Odhad chyby Newtonovej metódy",
   "tex": "\\left|c-x^{(\\ast)}\\right|\\le \\frac{M_2}{m_1}(x_k-x_{k-1})^2",
   "legend": "$M_2=\\max_{x\\in I}\\left|f''(x)\\right|$, $m_1=\\min_{x\\in I}\\left|f'(x)\\right|$, $I=\\langle a,b\\rangle$."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Alternatívny odhad",
   "tex": "\\left|c-x^{(\\ast)}\\right|\\le \\frac{|f(x_k)|}{m_1}",
   "legend": "Platí, ak $0<m_1\\le \\left|f'(x)\\right|$ na celom $I$."
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "V literatúre sa často uvádza tesnejší odhad s $\\frac{M_2}{2m_1}$. Tvar z prednášky s $\\frac{M_2}{m_1}$ je tiež platná, len voľnejšia horná hranica."
    }
   ]
  },
  {
   "type": "heading",
   "id": "konvergencia",
   "text": "Konvergencia",
   "level": 2
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "Newtonova metóda nekonverguje vždy.",
    "Konvergencia je zaručená pri splnení Fourierovej podmienky.",
    "V blízkosti koreňa má kvadratickú rýchlosť konvergencie – je rýchlejšia ako bisekcia, regula falsi, prostá iterácia či metóda sečníc.",
    "Počet krokov závisí od predpisu $f$, presnosti $\\varepsilon$ aj dĺžky intervalu separácie."
   ]
  },
  {
   "type": "table",
   "columns": [
    "Metóda",
    "Nový bod",
    "Konvergencia",
    "Derivácia"
   ],
   "rows": [
    [
     "bisekcia",
     "stred intervalu",
     "vždy, pomalá",
     "nie"
    ],
    [
     "regula falsi",
     "priesečník sečnice",
     "vždy",
     "nie"
    ],
    [
     "Newton",
     "priesečník dotyčnice",
     "podmienená, kvadratická",
     "áno"
    ]
   ],
   "caption": "Porovnanie metód"
  },
  {
   "type": "heading",
   "id": "matlab",
   "text": "MATLAB",
   "level": 2
  },
  {
   "type": "text",
   "text": "**Symbolické derivácie**"
  },
  {
   "type": "code",
   "language": "matlab",
   "code": "syms g(x)\ng(x) = exp(x) + x.^2 - 9;\nDg1(x) = diff(g(x));\nDg2(x) = diff(g(x), 2);\nfd1 = matlabFunction(formula(Dg1));"
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "Na snímke 12 chýba znak ^ v zápise x.2; správne je x.^2 alebo x^2."
    }
   ]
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
      "$x_{n+1}=x_n-f(x_n)/f'(x_n)$.",
      "$x_0$ volíme tak, aby $f(x_0)f''(x_0)>0$.",
      "Konvergencia je kvadratická, ale nie vždy zaručená."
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
    "$f$ – funkcia, ktorej koreň hľadáme riešením rovnice $f(x)=0$",
    "$f'$ (prvá derivácia) – derivácia funkcie $f$; $f'(x_n)$ je smernica dotyčnice v bode $x_n$",
    "$f''$ (druhá derivácia) – derivácia funkcie $f'$",
    "$c$ (koreň) – presné riešenie rovnice $f(c)=0$",
    "$x^{(\\ast)}$ (aproximácia koreňa) – približná hodnota koreňa; v odhadoch chyby je $x^{(\\ast)}=x_k$",
    "$n$ – číslo kroku vo vzorci Newtonovej metódy",
    "$x_n$, $x_{n+1}$ – aproximácia koreňa v $n$-tom kroku a nasledujúca aproximácia",
    "$x_0$ (počiatočná aproximácia) – začiatočný bod, ktorý volíme podľa Fourierovej podmienky",
    "$k$ – číslo kroku v odhadoch chyby",
    "$x_k$, $x_{k-1}$ – aproximácia koreňa v $k$-tom kroku a v predchádzajúcom kroku",
    "$M_2$ – maximum $\\left|f''(x)\\right|$ na intervale separácie $I=\\langle a,b\\rangle$",
    "$m_1$ – minimum $\\left|f'(x)\\right|$ na intervale separácie $I$; v alternatívnom odhade kladná dolná hranica $\\left|f'(x)\\right|$ na $I$"
   ]
  }
 ],
 "formulaSheet": [
  {
   "name": "Newtonova metóda",
   "tex": "x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}"
  },
  {
   "name": "Fourierova podmienka",
   "tex": "f(x_0)\\cdot f''(x_0)>0"
  },
  {
   "name": "Odhad chyby",
   "tex": "\\left|c-x^{(\\ast)}\\right|\\le \\frac{M_2}{m_1}(x_k-x_{k-1})^2"
  },
  {
   "name": "Alternatívny odhad chyby",
   "tex": "\\left|c-x^{(\\ast)}\\right|\\le \\frac{|f(x_k)|}{m_1}"
  }
 ],
 "questions": [
  {
   "id": "newton-q01",
   "kind": "concept",
   "format": "fill",
   "section": "princip",
   "points": 1,
   "prompt": "Ako sa inak nazýva Newtonova metóda?",
   "answer": [
    "metóda dotyčníc",
    "metóda dotyčníc (Newtonova)"
   ],
   "explanation": "Nová aproximácia je priesečník dotyčnice s osou $x$.",
   "source": "Prednáška 4"
  },
  {
   "id": "newton-q02",
   "kind": "concept",
   "format": "single",
   "section": "princip",
   "points": 1,
   "prompt": "Ktorý rekurentný vzťah patrí Newtonovej metóde?",
   "options": [
    "$x_{n+1}=x_n+\\frac{f(x_n)}{f'(x_n)}$",
    "$x_{n+1}=\\frac{a_n+b_n}{2}$",
    "$x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}$",
    "$x_{n+1}=x_n-\\frac{f'(x_n)}{f(x_n)}$"
   ],
   "answer": 2,
   "explanation": "Dosadením $y=0$ do rovnice dotyčnice dostaneme tento vzťah.",
   "source": "Prednáška 4"
  },
  {
   "id": "newton-q03",
   "kind": "concept",
   "format": "single",
   "section": "fourier",
   "points": 1,
   "prompt": "Ako zvolíme počiatočnú aproximáciu $x_0$?",
   "options": [
    "Vždy ľavý koniec intervalu.",
    "Tak, aby $f(x_0)\\cdot f''(x_0)>0$.",
    "Tak, aby $f(x_0)\\cdot f''(x_0)<0$.",
    "Vždy stred intervalu."
   ],
   "answer": 1,
   "explanation": "To je Fourierova podmienka.",
   "source": "Prednáška 4"
  },
  {
   "id": "newton-q04",
   "kind": "calculation",
   "format": "single",
   "section": "fourier",
   "points": 2,
   "prompt": "$f(x)=x^2-4$ na $\\langle 1,3\\rangle$. Ktorý bod je vhodný ako $x_0$?",
   "options": [
    "$x_0=3$",
    "$x_0=1$",
    "$x_0=0$",
    "$x_0=-3$"
   ],
   "answer": 0,
   "explanation": "$f''=2>0$ a $f(3)=5>0$, zatiaľ čo $f(1)=-3<0$.",
   "source": "Prednáška 4"
  },
  {
   "id": "newton-q05",
   "kind": "calculation",
   "format": "numeric",
   "section": "postup",
   "points": 2,
   "prompt": "$f(x)=x^2-9$, $x_0=4$. Vypočítajte $x_1$.",
   "answer": 3.125,
   "tolerance": 0.0001,
   "explanation": "$x_1=4-\\frac{7}{8}=3{,}125$.",
   "source": "Prednáška 4"
  },
  {
   "id": "newton-q06",
   "kind": "calculation",
   "format": "numeric",
   "section": "odhad-chyby",
   "points": 2,
   "prompt": "$M_2=4$, $m_1=2$, $x_k-x_{k-1}=0{,}1$. Aký je odhad chyby podľa prednášky?",
   "answer": 0.02,
   "tolerance": 0.0001,
   "explanation": "$\\frac42\\cdot 0{,}1^2=0{,}02$.",
   "source": "Prednáška 4"
  },
  {
   "id": "newton-q07",
   "kind": "concept",
   "format": "multi",
   "section": "konvergencia",
   "points": 1,
   "prompt": "Ktoré tvrdenia o Newtonovej metóde sú pravdivé?",
   "options": [
    "V blízkosti koreňa má kvadratickú konvergenciu.",
    "Je pomalšia ako bisekcia.",
    "Potrebuje prvú deriváciu funkcie.",
    "Nekonverguje vždy.",
    "Konverguje vždy bez ohľadu na $x_0$."
   ],
   "answer": [
    0,
    2,
    3
   ],
   "explanation": "Newtonova metóda je rýchla, ale konvergencia závisí od voľby $x_0$ a vlastností funkcie.",
   "source": "Prednáška 4"
  },
  {
   "id": "newton-q08",
   "kind": "calculation",
   "format": "steps",
   "section": "postup",
   "points": 3,
   "prompt": "Pre $f(x)=x^3-x-2$ na $\\langle 1,2\\rangle$ zvoľte $x_0$ a vypočítajte $x_2$.",
   "answer": 1.5304,
   "tolerance": 0.0005,
   "label": "x_2",
   "steps": [
    "$f'(x)=3x^2-1$, $f''(x)=6x>0$. $f(2)=4>0$, preto $x_0=2$.",
    {
     "text": "Prvý krok:",
     "tex": "x_1=2-\\frac{4}{11}\\approx 1{,}6364"
    },
    {
     "text": "Druhý krok:",
     "tex": "x_2=x_1-\\frac{f(x_1)}{f'(x_1)}\\approx 1{,}5304"
    }
   ],
   "explanation": "Po dvoch krokoch je aproximácia blízko koreňa $c\\approx 1{,}5214$.",
   "source": "Prednáška 4"
  },
  {
   "id": "newton-q09",
   "kind": "concept",
   "format": "single",
   "section": "matlab",
   "points": 1,
   "prompt": "Ktorý príkaz MATLAB-u vypočíta symbolickú deriváciu?",
   "options": [
    "fplot",
    "readmatrix",
    "fminbnd",
    "diff"
   ],
   "answer": 3,
   "explanation": "diff(g(x)) vráti prvú deriváciu, diff(g(x), 2) druhú.",
   "source": "Prednáška 4"
  },
  {
   "id": "newton-q10",
   "kind": "concept",
   "format": "single",
   "section": "princip",
   "points": 1,
   "prompt": "Ktorú metódu vyjadruje rekurzívny vzorec $$x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}?$$",
   "options": [
    "Newtonovu metódu (metódu dotyčníc)",
    "Metódu regula falsi (metódu tetív)",
    "Metódu bisekcie",
    "Eulerovu metódu pre diferenciálne rovnice"
   ],
   "answer": 0,
   "explanation": "Vzorec určuje priesečník dotyčnice ku grafu funkcie $f$ v bode $[x_n, f(x_n)]$ s osou $x$, čo je **Newtonova metóda**.",
   "source": "Prednáška 4 · Vzorce"
  },
  {
   "id": "newton-q11",
   "kind": "concept",
   "format": "single",
   "section": "fourier",
   "points": 1,
   "prompt": "Ako sa nazýva podmienka $$f(x_0)\\cdot f''(x_0) > 0$$ pri voľbe počiatočného bodu $x_0 \\in \\{a, b\\}$?",
   "options": [
    "Fourierova podmienka (zaručuje monotónnu konvergenciu Newtonovej metódy z bodu $x_0$)",
    "Bolzanova podmienka separácie koreňa",
    "Podmienka ukončenia iterácií ($\\pm\\varepsilon$-test)",
    "Podmienka kvadratického odhadu chyby"
   ],
   "answer": 0,
   "explanation": "**Fourierova podmienka** $f(x_0)\\cdot f''(x_0) > 0$ vyberá ten krajný bod intervalu, z ktorého dotyčnice neprekročia koreň a postupnosť $x_n$ konverguje monotónne.",
   "source": "Prednáška 4 · Vzorce"
  },
  {
   "id": "newton-q12",
   "kind": "concept",
   "format": "single",
   "section": "odhad-chyby",
   "points": 1,
   "prompt": "Čo vyjadruje odhad $$\\left|c - x^{(\\ast)}\\right| \\le \\frac{M_2}{m_1}(x_k - x_{k-1})^2,$$ kde $m_1 = \\min |f'(x)|$ a $M_2 = \\max |f''(x)|$?",
   "options": [
    "Odhad chyby Newtonovej metódy (vyjadrujúci jej kvadratickú konvergenciu)",
    "Odhad chyby metódy bisekcie po $k$ krokoch",
    "Odhad chyby lichobežníkového pravidla numerickej integrácie",
    "Odhad chyby metódy regula falsi"
   ],
   "answer": 0,
   "explanation": "Kvadratická mocnina $(x_k - x_{k-1})^2$ charakterizuje **odhad chyby Newtonovej metódy**, kde sa počet presných desatinných miest v každom kroku zhruba zdvojnásobuje.",
   "source": "Prednáška 4 · Vzorce"
  },
  {
   "id": "newton-q13",
   "kind": "concept",
   "format": "fill",
   "section": "fourier",
   "points": 1,
   "prompt": "Doplňte názov podmienky $f(x_0)\\cdot f''(x_0) > 0$, ktorá určuje správnu voľbu počiatočného bodu $x_0$ v Newtonovej metóde (napr. *… podmienka* — stačí jedno prídavné meno):",
   "answer": [
    "Fourierova",
    "Fourierova podmienka"
   ],
   "explanation": "Podmienka $f(x_0)\\cdot f''(x_0) > 0$ sa nazýva **Fourierova podmienka**.",
   "source": "Prednáška 4 · Vzorce"
  },
  {
   "id": "newton-q14",
   "kind": "concept",
   "format": "single",
   "section": "fourier",
   "points": 2,
   "prompt": "Pre rovnicu $f(x) = x\\ln(x) - 2x - 1 = 0$ na intervale $\\langle 8, 9\\rangle$ platí $f(8) < 0$, $f(9) > 0$ a $f''(x) = \\frac{1}{x} > 0$. Ktorý krajný bod spĺňa Fourierovu podmienku ako počiatočný bod $x_0$ Newtonovej metódy?",
   "options": [
    "$x_0 = 9$, pretože $f(9)\\cdot f''(9) > 0$",
    "$x_0 = 8$, pretože $f(8)\\cdot f''(8) < 0$",
    "Oba body spĺňajú Fourierovu podmienku",
    "Ani jeden bod nespĺňa Fourierovu podmienku"
   ],
   "answer": 0,
   "explanation": "Keďže $f''(x) = \\frac{1}{x} > 0$ na $\\langle 8, 9\\rangle$, musíme zvoliť bod s $f(x_0) > 0$, aby platilo $f(x_0)f''(x_0) > 0$. To je pravý koniec $x_0 = 9$.",
   "source": "Cvičenie C-03 (úloha 01)"
  },
  {
   "id": "newton-q15",
   "kind": "calculation",
   "format": "steps",
   "section": "postup",
   "points": 3,
   "prompt": "Pre rovnicu $f(x) = x\\ln(x) - 2x - 1 = 0$ s deriváciou $f'(x) = \\ln(x) - 1$ vypočítajte prvú aproximáciu $x_1$ Newtonovej metódy zo začiatočného bodu $x_0 = 9$ (na 4 desatinné miesta).",
   "answer": 8.3527,
   "tolerance": 0.002,
   "label": "x_1",
   "steps": [
    "Hodnoty v bode $x_0 = 9$: $\\ln(9) \\approx 2{,}197225$, takže $f(9) = 9\\ln 9 - 19 \\approx 0{,}775021$ a $f'(9) = \\ln 9 - 1 \\approx 1{,}197225$.",
    {
     "text": "Krok Newtonovej metódy:",
     "tex": "x_1 = 9 - \\frac{0{,}775021}{1{,}197225} \\approx 9 - 0{,}647348 = 8{,}3527"
    }
   ],
   "explanation": "Už jediný krok Newtonovej metódy z $x_0 = 9$ dáva $x_1 \\approx 8{,}3527$ (skutočný koreň je $c \\approx 8{,}3314$).",
   "source": "Cvičenie C-03 (úloha 01)"
  }
 ]
});
