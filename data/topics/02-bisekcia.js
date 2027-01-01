// Prednáška 2: Nelineárne rovnice a metóda bisekcie
NMSContent.addTopic({
 "id": "bisekcia",
 "order": 2,
 "title": "Nelineárne rovnice a metóda bisekcie",
 "shortTitle": "Bisekcia",
 "part": "numerika",
 "source": "Prednáška 2 · Š. Berežný, J. Valiska · NMPaŠ, TUKE FEI (16 snímok)",
 "theory": [
  {
   "type": "text",
   "text": "Koreň rovnice $f(x)=0$, separácia koreňov, Bolzanova veta, $\\pm\\varepsilon$-test a metóda polovičného delenia intervalu."
  },
  {
   "type": "heading",
   "id": "formulacia",
   "text": "Formulácia problému",
   "level": 2
  },
  {
   "type": "text",
   "text": "Úlohou je určiť reálne korene rovnice $f(x)=0$, kde $f$ je reálna funkcia jednej reálnej premennej. Ak je $f$ polynóm, ide o **algebraickú rovnicu**."
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Koreň rovnice",
   "blocks": [
    {
     "type": "text",
     "text": "Reálne číslo $c$, pre ktoré platí $f(c)=0$, nazývame (reálnym) **koreňom rovnice** $f(x)=0$."
    }
   ]
  },
  {
   "type": "text",
   "text": "Rovnica môže mať jeden koreň, viacero rôznych koreňov, viacnásobné korene alebo žiadny reálny koreň."
  },
  {
   "type": "heading",
   "id": "postup",
   "text": "Všeobecný postup",
   "level": 2
  },
  {
   "type": "list",
   "ordered": true,
   "items": [
    "Určíme interval $(a,b)$, v ktorom ležia všetky reálne korene.",
    "Určíme počet koreňov v tomto intervale.",
    "Nájdeme intervaly $(a_i,b_i)$, z ktorých každý obsahuje práve jeden koreň $c_i$ – **separácia koreňov**.",
    "Použijeme približné metódy na výpočet koreňov.",
    "Odhadneme absolútnu chybu vypočítaného koreňa."
   ]
  },
  {
   "type": "heading",
   "id": "separacia",
   "text": "Separácia koreňov a Bolzanova veta",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Bolzanova veta",
   "blocks": [
    {
     "type": "text",
     "text": "Nech je funkcia $f$ spojitá na intervale $\\langle a,b\\rangle$ a $f(a)\\cdot f(b)<0$. Potom existuje aspoň jedno $c\\in(a,b)$ také, že $f(c)=0$."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "$\\pm\\varepsilon$-test",
   "blocks": [
    {
     "type": "text",
     "text": "Ak platí"
    },
    {
     "type": "math",
     "tex": "f\\left(x^{(\\ast)}-\\varepsilon\\right)\\cdot f\\left(x^{(\\ast)}+\\varepsilon\\right)<0"
    },
    {
     "type": "text",
     "text": "potom v intervale $\\left(x^{(\\ast)}-\\varepsilon,\\,x^{(\\ast)}+\\varepsilon\\right)$ leží reálny koreň a $x^{(\\ast)}$ je riešenie s presnosťou $\\varepsilon$."
    }
   ]
  },
  {
   "type": "text",
   "text": "**Grafický odhad:** korene sú $x$-ové súradnice priesečníkov grafu $y=f(x)$ s osou $x$. Ak je to výhodné, prepíšeme rovnicu na $g(x)=h(x)$ a hľadáme priesečníky grafov $g$ a $h$."
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "Bolzanova veta zaručuje **aspoň jeden** koreň. Ak $f(a)\\cdot f(b)>0$, koreň v intervale stále môže byť (napr. dva korene alebo dotyk s osou)."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "2.1 · Separácia koreňa",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Overte, že rovnica $x^3+x-1=0$ má koreň v intervale $\\langle 0,1\\rangle$."
    },
    {
     "type": "text",
     "text": "*Zdroj: Vlastný príklad podľa prednášky 2*"
    }
   ],
   "steps": [
    "$f(x)=x^3+x-1$ je spojitá.",
    "$f(0)=-1<0$, $f(1)=1>0$, teda $f(0)\\cdot f(1)<0$.",
    "$f'(x)=3x^2+1>0$, funkcia je rastúca, preto je koreň jediný."
   ],
   "result": "V intervale $(0,1)$ leží práve jeden koreň."
  },
  {
   "type": "heading",
   "id": "odhad-chyby",
   "text": "Odhad absolútnej chyby koreňa",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Odhad chyby pomocou derivácie",
   "blocks": [
    {
     "type": "text",
     "text": "Nech koreň $c$ aj aproximácia $x^{(\\ast)}$ ležia v $(a,b)$ a $\\left|f'(x)\\right|\\ge m>0$ pre všetky $x\\in\\langle a,b\\rangle$. Potom"
    },
    {
     "type": "math",
     "tex": "\\left|c-x^{(\\ast)}\\right|\\le \\frac{\\left|f\\left(x^{(\\ast)}\\right)\\right|}{m}"
    }
   ]
  },
  {
   "type": "heading",
   "id": "bisekcia",
   "text": "Metóda bisekcie",
   "level": 2
  },
  {
   "type": "text",
   "text": "Predpokladáme, že rovnica $f(x)=0$ má v intervale $(a,b)$ práve jeden koreň $c$ a $f(a)\\cdot f(b)<0$."
  },
  {
   "type": "list",
   "ordered": true,
   "items": [
    "Začneme s $\\langle a_0,b_0\\rangle=\\langle a,b\\rangle$ a $c_0=\\frac{a_0+b_0}{2}$.",
    "Ak $f(c_k)=0$, našli sme presný koreň.",
    "Inak zvolíme ďalší interval: $\\langle a_{k+1},b_{k+1}\\rangle=\\langle a_k,c_k\\rangle$, ak $f(a_k)\\cdot f(c_k)<0$, inak $\\langle c_k,b_k\\rangle$.",
    "Nová aproximácia je $c_{k+1}=\\frac{a_{k+1}+b_{k+1}}{2}$."
   ]
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Odhad chyby bisekcie",
   "tex": "\\left|x^{(\\ast)}-c\\right|\\le \\frac{b-a}{2^{k+1}}=\\overline{ER}\\left(x^{(\\ast)}\\right)",
   "legend": "$x^{(\\ast)}=c_k$, pričom indexovanie začína od $k=0$."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Ukončovacia podmienka",
   "tex": "|b_k-a_k|<2\\varepsilon",
   "legend": "Potom $x^{(\\ast)}=c_k=\\frac{a_k+b_k}{2}$."
  },
  {
   "type": "text",
   "text": "Postupnosť $\\{c_k\\}$ konverguje ku koreňu: $\\lim_{k\\to\\infty}c_k=c$."
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "2.2 · Bisekcia",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Nájdite koreň rovnice $x^2-2=0$ v intervale $\\langle 1,2\\rangle$ s presnosťou $\\varepsilon=0{,}1$."
    },
    {
     "type": "text",
     "text": "*Zdroj: Vlastný príklad podľa prednášky 2*"
    }
   ],
   "steps": [
    "$f(1)=-1<0$, $f(2)=2>0$, teda $f(a)\\cdot f(b)<0$.",
    {
     "text": "Iterujeme, kým $|b_k-a_k|<0{,}2$.",
     "blocks": [
      {
       "type": "table",
       "columns": [
        "$k$",
        "$a_k$",
        "$b_k$",
        "$c_k$",
        "$f(c_k)$"
       ],
       "rows": [
        [
         "0",
         "1",
         "2",
         "1,5",
         "0,2500"
        ],
        [
         "1",
         "1",
         "1,5",
         "1,25",
         "-0,4375"
        ],
        [
         "2",
         "1,25",
         "1,5",
         "1,375",
         "-0,1094"
        ],
        [
         "3",
         "1,375",
         "1,5",
         "1,4375",
         "0,0664"
        ]
       ]
      }
     ]
    },
    "Pri $k=3$ je $|b_k-a_k|=0{,}125<0{,}2$."
   ],
   "result": "$c\\approx 1{,}4375$ (presná hodnota $\\sqrt2\\approx 1{,}4142$)."
  },
  {
   "type": "heading",
   "id": "konvergencia",
   "text": "Konvergencia bisekcie",
   "level": 2
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "Bisekcia konverguje vždy ku koreňu (pri splnených predpokladoch).",
    "Konvergencia je dosť pomalá.",
    "Hodí sa na zmenšenie intervalu separácie pred použitím rýchlejšej metódy.",
    "Počet krokov nezávisí od predpisu $f$, iba od dĺžky intervalu a požadovanej presnosti.",
    "Na spresnenie o jedno desatinné miesto treba 3 až 4 kroky."
   ]
  },
  {
   "type": "heading",
   "id": "matlab",
   "text": "MATLAB",
   "level": 2
  },
  {
   "type": "text",
   "text": "**Definovanie a kreslenie funkcie**"
  },
  {
   "type": "code",
   "language": "matlab",
   "code": "f = @(x) x.^2 - 2;\nfplot(f, [-3 3]); grid on;\nm = fminbnd(f, -2, 2);   % minimum na intervale\ng = @(x) 3*x; h = @(x) g(f(x));   % zložená funkcia"
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "Na snímke 13 je funkcia $f$ definovaná ako `@(x)` a potom volaná ako `f(x, a, b, c)`. Ak má funkcia prijímať parametre, treba ju definovať ako `f = @(x, a, b, c) a*x.^2 + b*x + c`."
    }
   ]
  },
  {
   "type": "text",
   "text": "Na prácu so súbormi slúžia save, load, fopen, fprintf, fclose, readmatrix, readtable, writematrix a fscanf."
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
      "Koreň $c$ spĺňa $f(c)=0$.",
      "Ak je $f$ spojitá a $f(a)f(b)<0$, v $(a,b)$ je aspoň jeden koreň.",
      "Bisekcia berie stred intervalu a ponecháva polovicu so zmenou znamienka.",
      "Chyba po kroku $k$ je najviac $\\frac{b-a}{2^{k+1}}$."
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
    "$x$ – premenná funkcie $f$",
    "$c$ (koreň) – presné riešenie rovnice $f(c)=0$",
    "$x^{(\\ast)}$ (aproximácia koreňa) – približná hodnota koreňa; pri bisekcii je $x^{(\\ast)}=c_k$",
    "$\\varepsilon$ (presnosť) – požadovaná presnosť aproximácie koreňa",
    "$m$ – kladná dolná hranica $\\left|f'(x)\\right|$ na intervale, v ktorom leží koreň",
    "$a$, $b$ – ľavý a pravý koniec počiatočného intervalu $\\langle a,b\\rangle$",
    "$k$ – číslo kroku bisekcie; indexovanie začína od $k=0$",
    "$a_k$, $b_k$ – ľavý a pravý koniec intervalu v $k$-tom kroku",
    "$c_k$ – stred intervalu $\\langle a_k,b_k\\rangle$, aproximácia koreňa v $k$-tom kroku"
   ]
  }
 ],
 "formulaSheet": [
  {
   "name": "$\\pm\\varepsilon$-test",
   "tex": "f\\left(x^{(\\ast)}-\\varepsilon\\right)\\cdot f\\left(x^{(\\ast)}+\\varepsilon\\right)<0"
  },
  {
   "name": "Odhad chyby koreňa",
   "tex": "\\left|c-x^{(\\ast)}\\right|\\le \\frac{\\left|f\\left(x^{(\\ast)}\\right)\\right|}{m}"
  },
  {
   "name": "Stred intervalu",
   "tex": "c_k=\\frac{a_k+b_k}{2}"
  },
  {
   "name": "Chyba bisekcie",
   "tex": "\\left|c_k-c\\right|\\le \\frac{b-a}{2^{k+1}}"
  },
  {
   "name": "Ukončenie bisekcie",
   "tex": "|b_k-a_k|<2\\varepsilon"
  }
 ],
 "questions": [
  {
   "id": "bisekcia-q01",
   "kind": "concept",
   "format": "fill",
   "section": "postup",
   "points": 1,
   "prompt": "Ako sa nazýva krok, v ktorom hľadáme intervaly obsahujúce práve jeden koreň?",
   "answer": [
    "separácia koreňov",
    "separácia"
   ],
   "explanation": "Je to separácia koreňov.",
   "source": "Prednáška 2"
  },
  {
   "id": "bisekcia-q02",
   "kind": "concept",
   "format": "single",
   "section": "separacia",
   "points": 1,
   "prompt": "Spojitá funkcia má $f(0)=-2$ a $f(3)=5$. Čo zaručuje Bolzanova veta?",
   "options": [
    "Koreň je v bode $x=1{,}5$.",
    "Funkcia nemá v intervale $(0,3)$ koreň.",
    "V intervale $(0,3)$ leží aspoň jeden koreň.",
    "V intervale $(0,3)$ leží práve jeden koreň."
   ],
   "answer": 2,
   "explanation": "Zmena znamienka spojitej funkcie zaručuje existenciu aspoň jedného koreňa.",
   "source": "Prednáška 2"
  },
  {
   "id": "bisekcia-q03",
   "kind": "concept",
   "format": "single",
   "section": "separacia",
   "points": 1,
   "prompt": "Čo znamená, že $x^{(\\ast)}$ prešlo $\\pm\\varepsilon$-testom?",
   "options": [
    "$f'\\left(x^{(\\ast)}\\right)<\\varepsilon$",
    "$f\\left(x^{(\\ast)}-\\varepsilon\\right)\\cdot f\\left(x^{(\\ast)}+\\varepsilon\\right)<0$",
    "$f\\left(x^{(\\ast)}\\right)=0$",
    "$\\left|f\\left(x^{(\\ast)}\\right)\\right|<\\varepsilon$"
   ],
   "answer": 1,
   "explanation": "Zmena znamienka medzi $x^{(\\ast)}-\\varepsilon$ a $x^{(\\ast)}+\\varepsilon$ znamená, že koreň je bližšie ako $\\varepsilon$.",
   "source": "Prednáška 2"
  },
  {
   "id": "bisekcia-q04",
   "kind": "calculation",
   "format": "numeric",
   "section": "odhad-chyby",
   "points": 2,
   "prompt": "$f\\left(x^{(\\ast)}\\right)=0{,}04$ a $\\left|f'(x)\\right|\\ge 2$ na celom intervale. Aká je horná hranica absolútnej chyby koreňa?",
   "answer": 0.02,
   "tolerance": 0.0001,
   "explanation": "$\\left|c-x^{(\\ast)}\\right|\\le 0{,}04/2=0{,}02$.",
   "source": "Prednáška 2"
  },
  {
   "id": "bisekcia-q05",
   "kind": "concept",
   "format": "single",
   "section": "bisekcia",
   "points": 1,
   "prompt": "Pri bisekcii je $f(a_k)<0$ a $f(c_k)>0$. Ktorý interval zvolíme ďalej?",
   "options": [
    "$\\langle c_k,b_k\\rangle$",
    "$\\langle a_k,b_k\\rangle$",
    "$\\langle c_k-1,c_k+1\\rangle$",
    "$\\langle a_k,c_k\\rangle$"
   ],
   "answer": 3,
   "explanation": "$f(a_k)\\cdot f(c_k)<0$, takže koreň leží v ľavej polovici.",
   "source": "Prednáška 2"
  },
  {
   "id": "bisekcia-q06",
   "kind": "calculation",
   "format": "numeric",
   "section": "bisekcia",
   "points": 2,
   "prompt": "Interval separácie má dĺžku $b-a=1$. Aká je najväčšia možná chyba aproximácie $c_3$ pri bisekcii?",
   "answer": 0.0625,
   "tolerance": 0.00001,
   "explanation": "$\\frac{b-a}{2^{k+1}}=\\frac{1}{2^4}=0{,}0625$.",
   "source": "Prednáška 2"
  },
  {
   "id": "bisekcia-q07",
   "kind": "concept",
   "format": "single",
   "section": "bisekcia",
   "points": 1,
   "prompt": "Kedy podľa prednášky ukončíme bisekciu pri požadovanej presnosti $\\varepsilon$?",
   "options": [
    "Keď $k>\\varepsilon$.",
    "Keď $|b_k-a_k|<2\\varepsilon$.",
    "Keď $|b_k-a_k|>2\\varepsilon$.",
    "Keď $|f(c_k)|>\\varepsilon$."
   ],
   "answer": 1,
   "explanation": "Stred intervalu kratšieho ako $2\\varepsilon$ je od koreňa vzdialený menej ako $\\varepsilon$.",
   "source": "Prednáška 2"
  },
  {
   "id": "bisekcia-q08",
   "kind": "concept",
   "format": "multi",
   "section": "konvergencia",
   "points": 1,
   "prompt": "Ktoré tvrdenia o bisekcii sú pravdivé?",
   "options": [
    "Vyžaduje výpočet prvej derivácie.",
    "Na jedno ďalšie desatinné miesto treba 3 až 4 kroky.",
    "Konverguje vždy ku koreňu, ak sú splnené predpoklady.",
    "Má kvadratickú rýchlosť konvergencie.",
    "Počet krokov nezávisí od predpisu funkcie."
   ],
   "answer": [
    1,
    2,
    4
   ],
   "explanation": "Bisekcia je spoľahlivá, ale pomalá a nepotrebuje deriváciu.",
   "source": "Prednáška 2"
  },
  {
   "id": "bisekcia-q09",
   "kind": "calculation",
   "format": "steps",
   "section": "bisekcia",
   "points": 3,
   "prompt": "Vykonajte bisekciu pre $f(x)=x^3-x-2$ na $\\langle 1,2\\rangle$. Aká je hodnota $c_2$?",
   "answer": 1.625,
   "tolerance": 0.0001,
   "label": "c_2",
   "steps": [
    {
     "text": "Tabuľka iterácií:",
     "blocks": [
      {
       "type": "table",
       "columns": [
        "$k$",
        "$a_k$",
        "$b_k$",
        "$c_k$",
        "$f(c_k)$"
       ],
       "rows": [
        [
         "0",
         "1",
         "2",
         "1,5",
         "-0,1250"
        ],
        [
         "1",
         "1,5",
         "2",
         "1,75",
         "1,6094"
        ],
        [
         "2",
         "1,5",
         "1,75",
         "1,625",
         "0,6660"
        ]
       ]
      }
     ]
    },
    "Výsledná aproximácia $c_2=1{,}625$."
   ],
   "explanation": "V každom kroku ponecháme polovicu, na ktorej koncoch má funkcia opačné znamienka.",
   "source": "Prednáška 2"
  },
  {
   "id": "bisekcia-q10",
   "kind": "concept",
   "format": "single",
   "section": "matlab",
   "points": 1,
   "prompt": "Ktorý príkaz v MATLAB-e nájde minimum funkcie na danom intervale?",
   "options": [
    "fopen",
    "fscanf",
    "fminbnd",
    "fplot"
   ],
   "answer": 2,
   "explanation": "fminbnd(f, a, b) hľadá minimum funkcie f na intervale od a do b.",
   "source": "Prednáška 2"
  },
  {
   "id": "bisekcia-q11",
   "kind": "concept",
   "format": "single",
   "section": "odhad-chyby",
   "points": 1,
   "prompt": "Čo testuje podmienka $$f\\left(x^{(\\ast)} - \\varepsilon\\right)\\cdot f\\left(x^{(\\ast)} + \\varepsilon\\right) < 0?$$",
   "options": [
    "$\\pm\\varepsilon$-test: overenie, či aproximácia $x^{(\\ast)}$ leží od koreňa $c$ najviac o $\\varepsilon$ (pri spojitej funkcii)",
    "Fourierovu podmienku výberu počiatočného bodu v Newtonovej metóde",
    "Podmienku jednoznačnosti koreňa na intervale $\\langle a, b\\rangle$",
    "Podmienku pre počet krokov v metóde bisekcie"
   ],
   "answer": 0,
   "explanation": "Ak funkcia $f$ zmení znamienko medzi $x^{(\\ast)}-\\varepsilon$ a $x^{(\\ast)}+\\varepsilon$, podľa Bolzanovej vety leží koreň v $(x^{(\\ast)}-\\varepsilon, x^{(\\ast)}+\\varepsilon)$, teda $|c - x^{(\\ast)}| < \\varepsilon$.",
   "source": "Prednáška 2 · Vzorce"
  },
  {
   "id": "bisekcia-q12",
   "kind": "concept",
   "format": "single",
   "section": "odhad-chyby",
   "points": 1,
   "prompt": "Aký vzorec je zapísaný vzťahom $$\\left|c - x^{(\\ast)}\\right| \\le \\frac{\\left|f\\left(x^{(\\ast)}\\right)\\right|}{m}, \\quad m = \\min_{x\\in\\langle a,b\\rangle}|f'(x)| > 0?$$",
   "options": [
    "Všeobecný odhad absolútnej chyby aproximácie koreňa $x^{(\\ast)}$ pomocou dolného odhadu derivácie $m$",
    "Apriórny odhad chyby metódy bisekcie po $k$ krokoch",
    "Vzorec pre výpočet nového bodu v Newtonovej metóde",
    "Chybu Lagrangeovej interpolácie"
   ],
   "answer": 0,
   "explanation": "Z Lagrangeovej vety o strednej hodnote $|f(x^{(\\ast)}) - f(c)| = |f'(\\xi)|\\cdot|x^{(\\ast)} - c|$ vyplýva všeobecný odhad chyby koreňa $\\left|c - x^{(\\ast)}\\right| \\le \\frac{|f(x^{(\\ast)})|}{m}$.",
   "source": "Prednáška 2 · Vzorce"
  },
  {
   "id": "bisekcia-q13",
   "kind": "concept",
   "format": "single",
   "section": "bisekcia",
   "points": 1,
   "prompt": "Ktorý vzorec vyjadruje nerovnosť $$\\left|c_k - c\\right| \\le \\frac{b - a}{2^{k+1}}?$$",
   "options": [
    "Apriórny odhad chyby $k$-tej aproximácie $c_k$ v metóde bisekcie (pri $c_0 = \\frac{a+b}{2}$)",
    "Odhad chyby v metóde regula falsi",
    "Odhad chyby lichobežníkovej metódy na $k$ podintervaloch",
    "Kvadratický odhad chyby Newtonovej metódy"
   ],
   "answer": 0,
   "explanation": "V metóde bisekcie sa dĺžka intervalu v každom kroku zmenší na polovicu; stred $c_k$ má preto chybu najviac polovicu aktuálnej dĺžky intervalu, t. j. $\\frac{b-a}{2^{k+1}}$.",
   "source": "Prednáška 2 · Vzorce"
  },
  {
   "id": "bisekcia-q14",
   "kind": "concept",
   "format": "single",
   "section": "bisekcia",
   "points": 1,
   "prompt": "Na čo slúži nerovnosť $$|b_k - a_k| < 2\\varepsilon$$ v metóde bisekcie?",
   "options": [
    "Ako ukončovacia podmienka zaručujúca, že stred $c_k = \\frac{a_k+b_k}{2}$ má chybu menšiu ako $\\varepsilon$",
    "Ako podmienka separácie koreňa (Bolzanova veta)",
    "Ako odhad minimálnej prvej derivácie $m$",
    "Ako test konvergencie metódy regula falsi"
   ],
   "answer": 0,
   "explanation": "Keďže koreň $c \\in (a_k, b_k)$ a stred $c_k$ leží presne v polovici intervalu, platí $|c_k - c| \\le \\frac{|b_k - a_k|}{2}$. Podmienka $|b_k - a_k| < 2\\varepsilon$ preto zaručí $|c_k - c| < \\varepsilon$.",
   "source": "Prednáška 2 · Vzorce"
  },
  {
   "id": "bisekcia-q15",
   "kind": "concept",
   "format": "single",
   "section": "separacia",
   "points": 2,
   "prompt": "Koľko reálnych koreňov má rovnica $\\ln(x) - x - 4 = 0$?",
   "options": [
    "$0$ (rovnica nemá žiadny reálny koreň)",
    "$1$ reálny koreň v intervale $(0, 1)$",
    "$2$ reálne korene v intervale $(0, \\infty)$",
    "Nekonečne veľa reálnych koreňov"
   ],
   "answer": 0,
   "explanation": "Definičný obor je $x > 0$. Derivácia $f'(x) = \\frac{1}{x} - 1 = 0 \\implies x = 1$ je bod maxima. Keďže maximum je $f(1) = \\ln(1) - 1 - 4 = -5 < 0$, funkcia je všade záporná a nemá žiadny reálny koreň.",
   "source": "Cvičenie C-02 (úloha 00)"
  },
  {
   "id": "bisekcia-q16",
   "kind": "calculation",
   "format": "single",
   "section": "separacia",
   "points": 2,
   "prompt": "Koľko reálnych koreňov má rovnica $x^4 + 15x^2 - 16 = 0$ a aké sú?",
   "options": [
    "$2$ reálne korene: $x_1 = -1$ a $x_2 = 1$",
    "$4$ reálne korene: $\\pm 1$ a $\\pm 4$",
    "$1$ reálny koreň: $x = 1$",
    "$0$ reálnych koreňov"
   ],
   "answer": 0,
   "explanation": "Substitúciou $t = x^2 \\ge 0$ dostaneme $t^2 + 15t - 16 = (t + 16)(t - 1) = 0$. Keďže $t = -16$ nevyhovuje ($x^2 \\ge 0$), jediné reálne riešenie dáva $x^2 = 1 \\implies x = \\pm 1$.",
   "source": "Cvičenie C-02 (úloha 02)"
  },
  {
   "id": "bisekcia-q17",
   "kind": "concept",
   "format": "single",
   "section": "separacia",
   "points": 2,
   "prompt": "Koľko reálnych koreňov má rovnica $6\\ln(x) - x + 2 = 0$ na definičnom obore $(0, \\infty)$?",
   "options": [
    "$2$ reálne korene (jeden v $(0, 1)$ a druhý v $(19, 20)$)",
    "$1$ reálny koreň v $(1, 6)$",
    "$0$ reálnych koreňov",
    "$3$ reálne korene"
   ],
   "answer": 0,
   "explanation": "Derivácia $f'(x) = \\frac{6}{x} - 1 = 0$ dáva jediné lokálne maximum v $x = 6$, kde $f(6) = 6\\ln 6 - 4 \\approx 6{,}75 > 0$. Pre $x \\to 0^+$ aj $x \\to +\\infty$ platí $f(x) \\to -\\infty$, takže graf pretne os $x$ práve dvakrát ($x_1 \\approx 0{,}82$, $x_2 \\approx 19{,}96$).",
   "source": "Cvičenie C-02 (úloha 03)"
  },
  {
   "id": "bisekcia-q18",
   "kind": "concept",
   "format": "single",
   "section": "separacia",
   "points": 2,
   "prompt": "Rozhodnite, koľko reálnych koreňov má rovnica $e^{-x} - \\cos(x) - 3 = 0$.",
   "options": [
    "Práve $1$ reálny koreň (leží v intervale $(-2, -1)$)",
    "$0$ reálnych koreňov",
    "$2$ reálne korene",
    "Nekonečne veľa reálnych koreňov (kvôli $\\cos x$)"
   ],
   "answer": 0,
   "explanation": "Pre $x \\ge 0$ platí $e^{-x} \\le 1$ a $-\\cos x \\le 1$, takže $f(x) \\le 1 + 1 - 3 = -1 < 0$ (žiadny koreň). Pre $x < 0$ je $f'(x) = -e^{-x} + \\sin x < 0$, lebo $e^{-x} > 1 \\ge \\sin x$. Funkcia je teda na $(-\\infty, 0)$ rýdzo klesajúca z $+\\infty$ do $f(0) = -3$, takže má práve jeden reálny koreň ($c \\approx -1{,}21$).",
   "source": "Cvičenie C-02 (úloha 04)"
  },
  {
   "id": "bisekcia-q19",
   "kind": "calculation",
   "format": "steps",
   "section": "bisekcia",
   "points": 3,
   "prompt": "Rovnica $x^3 + 4x + 2 = 0$ má jediný reálny koreň v intervale $\\langle -1, 0\\rangle$. Aký je apriórny horný odhad chyby po $10$ poleniach intervalu ($\\frac{b-a}{2^{10}}$)? Zadajte na 6 desatinných miest.",
   "answer": 0.000977,
   "tolerance": 0.00001,
   "label": "\\frac{b-a}{2^{10}}",
   "steps": [
    "Overenie separácie: $f(-1) = -3 < 0$, $f(0) = 2 > 0$ a $f'(x) = 3x^2 + 4 > 0$ všade, takže koreň v $(-1, 0)$ je jediný.",
    "Dĺžka počiatočného intervalu je $b - a = 0 - (-1) = 1$.",
    {
     "text": "Po 10 poleniach je dĺžka intervalu (horný odhad chyby):",
     "tex": "\\frac{b - a}{2^{10}} = \\frac{1}{1024} \\approx 0{,}000977"
    }
   ],
   "explanation": "Každé polenie zmenší interval na polovicu; po 10 krokoch je dĺžka intervalu $1/2^{10} = 1/1024 \\approx 0{,}000977$ (stred intervalu má dokonca polovičnú chybu $\\le 1/2^{11}$).",
   "source": "Cvičenie C-02 (bisekcia 01)"
  }
 ]
});
