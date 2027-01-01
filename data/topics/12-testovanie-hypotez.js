// Prednáška 12: Testovanie štatistických hypotéz
NMSContent.addTopic({
 "id": "testovanie-hypotez",
 "order": 12,
 "title": "Testovanie štatistických hypotéz",
 "shortTitle": "Testovanie hypotéz",
 "part": "statistika",
 "source": "Prednáška 12 · Š. Berežný, J. Valiska · NMPaŠ, TUKE FEI (28 snímok)",
 "theory": [
  {
   "type": "text",
   "text": "Nulová a alternatívna hypotéza, kritická oblasť a jednovýberové aj dvojvýberové testy stredných hodnôt a rozptylov."
  },
  {
   "type": "heading",
   "id": "pojmy",
   "text": "Základné pojmy",
   "level": 2
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "**Štatistická hypotéza** je domnienka o rozdelení náhodnej premennej.",
    "**Nulová hypotéza** $H_0$ je overovaná hypotéza, napr. $H_0:Q=Q_0$.",
    "**Alternatívna hypotéza** $H_1$ sa prijíma pri zamietnutí $H_0$: pravostranná $Q>Q_0$, ľavostranná $Q<Q_0$, obojstranná $Q\\ne Q_0$.",
    "**Testovacia charakteristika** $TCH$ je funkcia náhodného výberu so známym rozdelením pri platnosti $H_0$.",
    "**Kritická oblasť** $KO$ je oblasť zamietnutia určená kvantilom $TCH$."
   ]
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Rozhodovacie pravidlo",
   "blocks": [
    {
     "type": "text",
     "text": "$H_0$ zamietame na hladine $\\alpha$, ak $TCH\\in KO$."
    }
   ]
  },
  {
   "type": "heading",
   "id": "postup",
   "text": "Postup testovania",
   "level": 2
  },
  {
   "type": "list",
   "ordered": true,
   "items": [
    "Formulujeme predpoklady.",
    "Zvolíme hladinu významnosti $\\alpha$.",
    "Formulujeme $H_0$ a $H_1$.",
    "Vypočítame $TCH$.",
    "Určíme kritickú oblasť $KO$.",
    "Urobíme záver: $H_0$ zamietame alebo nezamietame."
   ]
  },
  {
   "type": "heading",
   "id": "jednovyberovy-mu",
   "text": "Jednovýberový test strednej hodnoty",
   "level": 2
  },
  {
   "type": "text",
   "text": "Predpokladáme $X\\sim N(\\mu,\\sigma^2)$ a $H_0:\\mu=\\mu_0$."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "$\\sigma^2$ poznáme",
   "tex": "TCH=\\frac{\\bar x-\\mu_0}{\\sigma}\\sqrt n"
  },
  {
   "type": "table",
   "columns": [
    "$H_1$",
    "Kritická oblasť $KO$"
   ],
   "rows": [
    [
     "$\\mu>\\mu_0$",
     "$(u_{1-\\alpha},\\infty)$"
    ],
    [
     "$\\mu<\\mu_0$",
     "$(-\\infty,-u_{1-\\alpha})$"
    ],
    [
     "$\\mu\\ne \\mu_0$",
     "$(-\\infty,-u_{1-\\alpha/2})\\cup(u_{1-\\alpha/2},\\infty)$"
    ]
   ]
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "$\\sigma^2$ nepoznáme",
   "tex": "TCH=\\frac{\\bar x-\\mu_0}{s}\\sqrt n"
  },
  {
   "type": "table",
   "columns": [
    "$H_1$",
    "Kritická oblasť $KO$"
   ],
   "rows": [
    [
     "$\\mu>\\mu_0$",
     "$(t_{1-\\alpha}(n-1),\\infty)$"
    ],
    [
     "$\\mu<\\mu_0$",
     "$(-\\infty,-t_{1-\\alpha}(n-1))$"
    ],
    [
     "$\\mu\\ne \\mu_0$",
     "$(-\\infty,-t_{1-\\alpha/2}(n-1))\\cup(t_{1-\\alpha/2}(n-1),\\infty)$"
    ]
   ]
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "12.1 · Obsah cínu v rude",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Z 74 meraní obsahu cínu otestujte na hladine $\\alpha=0{,}05$, či sa priemer (a) líši od $52\\,\\%$ a (b) je menší než $56\\,\\%$. Najprv so známou disperziou $\\sigma^2=85$, potom bez nej."
    },
    {
     "type": "table",
     "columns": [
      "Obsah Sn",
      "30",
      "35",
      "40",
      "45",
      "50",
      "55",
      "60",
      "65",
      "70",
      "75"
     ],
     "rows": [
      [
       "$n_i$",
       "1",
       "3",
       "4",
       "10",
       "15",
       "20",
       "11",
       "5",
       "3",
       "2"
      ]
     ]
    },
    {
     "type": "text",
     "text": "*Zdroj: Prednáška 12, snímky 12 a 14*"
    }
   ],
   "steps": [
    "$\\bar x\\approx 53{,}2432$, $s\\approx 9{,}1574$.",
    "Známe $\\sigma^2$, (a): $TCH\\approx 1{,}1600$, $KO=(-\\infty,-1{,}9600)\\cup(1{,}9600,\\infty)$ – $H_0$ nezamietame.",
    "Známe $\\sigma^2$, (b): $TCH\\approx -2{,}5722$, $KO=(-\\infty,-1{,}6449)$ – $H_0$ zamietame.",
    "Neznáme $\\sigma^2$, (a): $TCH\\approx 1{,}1679$, hranica $t_{0{,}975}(73)\\approx 1{,}9930$ – $H_0$ nezamietame.",
    "Neznáme $\\sigma^2$, (b): $TCH\\approx -2{,}5897$, $KO=(-\\infty,-1{,}6660)$ – $H_0$ zamietame."
   ],
   "result": "(a) $H_0$ nezamietame; (b) $H_0$ zamietame."
  },
  {
   "type": "heading",
   "id": "jednovyberovy-rozptyl",
   "text": "Jednovýberový test rozptylu",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "$\\chi^2$-test",
   "tex": "TCH=(n-1)\\frac{s^2}{\\sigma_0^2}",
   "legend": "$H_0:\\sigma^2=\\sigma_0^2$"
  },
  {
   "type": "table",
   "columns": [
    "$H_1$",
    "Kritická oblasť $KO$"
   ],
   "rows": [
    [
     "$\\sigma^2>\\sigma_0^2$",
     "$(\\chi^2_{1-\\alpha}(n-1),\\infty)$"
    ],
    [
     "$\\sigma^2<\\sigma_0^2$",
     "$(0,\\chi^2_{\\alpha}(n-1))$"
    ],
    [
     "$\\sigma^2\\ne\\sigma_0^2$",
     "$(0,\\chi^2_{\\alpha/2}(n-1))\\cup(\\chi^2_{1-\\alpha/2}(n-1),\\infty)$"
    ]
   ]
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "12.2 · Test rozptylu",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Časové pauzy robotickej ruky sú v tabuľke. Overte, či je disperzia väčšia než 18 pri $\\gamma=0{,}1$ a pri $\\gamma=0{,}6$."
    },
    {
     "type": "table",
     "columns": [
      "Čas [s]",
      "16–20",
      "20–24",
      "24–28",
      "28–32",
      "32–36"
     ],
     "rows": [
      [
       "$n_i$",
       "2",
       "7",
       "5",
       "4",
       "1"
      ]
     ]
    },
    {
     "type": "text",
     "text": "*Zdroj: Prednáška 12, snímka 16*"
    }
   ],
   "steps": [
    "Triedne znaky 18, 22, 26, 30, 34; $n=19$, $\\bar x\\approx 24{,}9474$, $s^2\\approx 19{,}2749$.",
    "$H_1:\\sigma^2>18$, $TCH=18\\cdot\\frac{s^2}{18}\\approx 19{,}2749$.",
    "$\\gamma=0{,}1$ ($\\alpha=0{,}9$): $KO=(10{,}8649,\\infty)$ – $H_0$ zamietame.",
    "$\\gamma=0{,}6$ ($\\alpha=0{,}4$): $KO=(18{,}8679,\\infty)$ – $H_0$ zamietame."
   ],
   "result": "$TCH\\approx 19{,}2749$."
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "Hodnoty $\\gamma=0{,}1$ a $\\gamma=0{,}6$ na snímke 16 sú nezvyčajne nízke. Riešenie ich berie doslovne, teda $\\alpha=1-\\gamma$."
    }
   ]
  },
  {
   "type": "heading",
   "id": "dvojvyberovy-mu",
   "text": "Dvojvýberový test stredných hodnôt",
   "level": 2
  },
  {
   "type": "text",
   "text": "Predpokladáme nezávislé $X_1\\sim N(\\mu_1,\\sigma_1^2)$ a $X_2\\sim N(\\mu_2,\\sigma_2^2)$, $H_0:\\mu_1=\\mu_2$."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "$\\sigma_1^2$ a $\\sigma_2^2$ poznáme",
   "tex": "TCH=\\frac{\\bar x_1-\\bar x_2}{\\sqrt{n_2\\sigma_1^2+n_1\\sigma_2^2}}\\sqrt{n_1n_2}"
  },
  {
   "type": "table",
   "columns": [
    "$H_1$",
    "Kritická oblasť $KO$"
   ],
   "rows": [
    [
     "$\\mu_1>\\mu_2$",
     "$(u_{1-\\alpha},\\infty)$"
    ],
    [
     "$\\mu_1<\\mu_2$",
     "$(-\\infty,-u_{1-\\alpha})$"
    ],
    [
     "$\\mu_1\\ne \\mu_2$",
     "$(-\\infty,-u_{1-\\alpha/2})\\cup(u_{1-\\alpha/2},\\infty)$"
    ]
   ]
  },
  {
   "type": "text",
   "text": "Ak rozptyly nepoznáme a $n_1>30$ aj $n_2>30$, dosadíme $\\sigma_1=s_1$, $\\sigma_2=s_2$ a použijeme test so známymi rozptylmi."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Neznáme, rovnaké rozptyly ($n_1\\le 30$ alebo $n_2\\le 30$)",
   "tex": "TCH=\\frac{(\\bar x_1-\\bar x_2)\\sqrt{\\frac{n_1n_2(n_1+n_2-2)}{n_1+n_2}}}{\\sqrt{(n_1-1)s_1^2+(n_2-1)s_2^2}}",
   "legend": "$n_0=n_1+n_2-2$"
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Neznáme, rôzne rozptyly",
   "tex": "TCH=\\frac{\\bar x_1-\\bar x_2}{\\sqrt{n_2s_1^2+n_1s_2^2}}\\sqrt{n_1n_2}",
   "legend": "$n_0=\\dfrac{\\left(\\frac{s_1^2}{n_1}+\\frac{s_2^2}{n_2}\\right)^2}{\\frac1{n_1-1}\\left(\\frac{s_1^2}{n_1}\\right)^2+\\frac1{n_2-1}\\left(\\frac{s_2^2}{n_2}\\right)^2}$"
  },
  {
   "type": "table",
   "columns": [
    "$H_1$",
    "Kritická oblasť $KO$"
   ],
   "rows": [
    [
     "$\\mu_1>\\mu_2$",
     "$(t_{1-\\alpha}(n_0),\\infty)$"
    ],
    [
     "$\\mu_1<\\mu_2$",
     "$(-\\infty,-t_{1-\\alpha}(n_0))$"
    ],
    [
     "$\\mu_1\\ne \\mu_2$",
     "$(-\\infty,-t_{1-\\alpha/2}(n_0))\\cup(t_{1-\\alpha/2}(n_0),\\infty)$"
    ]
   ]
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "list",
     "ordered": false,
     "items": [
      "Na snímkach 21 a 22 sú hypotézy omylom zapísané ako $\\mu=\\mu_0$; správne je $\\mu_1=\\mu_2$.",
      "Na snímke 22 sú vo vzorci $\\sigma_1^2,\\sigma_2^2$; keďže sú neznáme, dosadzujeme $s_1^2,s_2^2$.",
      "Rovnosť rozptylov overíme F-testom."
     ]
    }
   ]
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "12.3 · Spotreba dvoch typov áut",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Na hladine $\\alpha=0{,}01$ overte, či sa priemerná spotreba typov A a B líši. Najprv pri známych $\\sigma_A^2=0{,}04$ a $\\sigma_B^2=0{,}0225$, potom pri neznámych rozptyloch."
    },
    {
     "type": "table",
     "columns": [
      "Spotreba",
      "6,8",
      "6,9",
      "7",
      "7,2",
      "7,3",
      "7,4",
      "7,5",
      "7,6",
      "7,7",
      "7,9"
     ],
     "rows": [
      [
       "A",
       "1",
       "0",
       "3",
       "6",
       "14",
       "10",
       "5",
       "2",
       "0",
       "1"
      ],
      [
       "B",
       "0",
       "1",
       "2",
       "7",
       "20",
       "14",
       "7",
       "2",
       "1",
       "0"
      ]
     ]
    },
    {
     "type": "text",
     "text": "*Zdroj: Prednáška 12, snímky 20 a 23*"
    }
   ],
   "steps": [
    "$n_1=42$, $\\bar x_1\\approx 7{,}3286$, $s_1^2\\approx 0{,}0338$; $n_2=54$, $\\bar x_2\\approx 7{,}3389$, $s_2^2\\approx 0{,}0205$.",
    "$KO=(-\\infty,-2{,}5758)\\cup(2{,}5758,\\infty)$.",
    "Známe rozptyly: $TCH\\approx -0{,}2788$ – $H_0$ nezamietame.",
    "Neznáme rozptyly: oba výbery majú $n>30$, preto dosadíme $s_1^2,s_2^2$. $TCH\\approx -0{,}2997$ – $H_0$ nezamietame."
   ],
   "result": "Známe rozptyly: $H_0$ nezamietame; neznáme rozptyly: $H_0$ nezamietame."
  },
  {
   "type": "heading",
   "id": "f-test",
   "text": "F-test zhody rozptylov",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "F-test",
   "tex": "TCH=\\frac{s_1^2}{s_2^2},\\quad s_1^2>s_2^2",
   "legend": "$H_0:\\sigma_1^2=\\sigma_2^2$; väčší výberový rozptyl dávame do čitateľa."
  },
  {
   "type": "table",
   "columns": [
    "$H_1$",
    "Kritická oblasť $KO$"
   ],
   "rows": [
    [
     "$\\sigma_1^2>\\sigma_2^2$",
     "$(F_{1-\\alpha}(n_1-1,n_2-1),\\infty)$"
    ],
    [
     "$\\sigma_1^2\\ne\\sigma_2^2$",
     "$(F_{1-\\alpha/2}(n_1-1,n_2-1),\\infty)$"
    ]
   ]
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "12.4 · Dva technologické postupy",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Väčšia hodnota znamená kvalitnejší výrobok. Overte na hladine $10\\,\\%$, či sa rozptyly líšia, a na hladine $5\\,\\%$, či postup B dosahuje vyššiu kvalitu než A."
    },
    {
     "type": "table",
     "columns": [
      "$x_i$",
      "30",
      "31",
      "32",
      "33",
      "34",
      "35",
      "36"
     ],
     "rows": [
      [
       "A",
       "1",
       "0",
       "3",
       "7",
       "4",
       "1",
       "0"
      ],
      [
       "B",
       "0",
       "1",
       "3",
       "6",
       "5",
       "0",
       "1"
      ]
     ]
    },
    {
     "type": "text",
     "text": "*Zdroj: Prednáška 12, snímky 24 a 26*"
    }
   ],
   "steps": [
    "A: $n_1=16$, $\\bar x_1=33$, $s_1^2\\approx 1{,}3333$. B: $n_2=16$, $\\bar x_2=33{,}1875$, $s_2^2\\approx 1{,}3625$.",
    "F-test: $TCH\\approx 1{,}0219$, $KO=(2{,}4034,\\infty)$ – $H_0$ nezamietame, rozptyly považujeme za rovnaké.",
    "$H_1:\\mu_1<\\mu_2$, $TCH\\approx -0{,}4568$, $KO=(-\\infty,-1{,}6973)$ s $n_0=30$ – $H_0$ nezamietame."
   ],
   "result": "Rozptyly sa významne nelíšia a vyššia kvalita postupu B sa nepreukázala."
  },
  {
   "type": "heading",
   "id": "dalsie",
   "text": "Ďalšie testy",
   "level": 2
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "testy zhody rozdelení: Pearsonov, Kolmogorovov, Kolmogorovov-Smirnovov",
    "testy extrémnych odchýlok: Grubbsov, Dixonov",
    "testy regresných a korelačných koeficientov",
    "neparametrické testy"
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
      "$H_0$ zamietame, ak $TCH\\in KO$.",
      "Stredná hodnota: $u$ pri známom $\\sigma^2$, $t$ pri neznámom.",
      "Rozptyl: $\\chi^2$; dva rozptyly: $F$.",
      "Jednostranný test používa kvantil $1-\\alpha$, obojstranný $1-\\alpha/2$."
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
    "$TCH$ (testovacia charakteristika) – hodnota vypočítaná z výberu, ktorú porovnávame s kritickou oblasťou",
    "$n$ – rozsah výberu v jednovýberových testoch",
    "$n_1$, $n_2$ – rozsahy prvého a druhého výberu v dvojvýberových testoch",
    "$\\bar x$ (výberový priemer) – priemer hodnôt výberu",
    "$\\bar x_1$, $\\bar x_2$ – výberové priemery prvého a druhého výberu",
    "$\\mu_0$ – hodnota strednej hodnoty predpokladaná nulovou hypotézou $H_0:\\mu=\\mu_0$",
    "$\\sigma$ (smerodajná odchýlka) – známa smerodajná odchýlka základného súboru; $\\sigma^2$ je jeho rozptyl",
    "$\\sigma_1^2$, $\\sigma_2^2$ – známe rozptyly prvého a druhého základného súboru",
    "$\\sigma_0^2$ – hodnota rozptylu predpokladaná nulovou hypotézou $H_0:\\sigma^2=\\sigma_0^2$",
    "$s$ (výberová smerodajná odchýlka) – odmocnina z výberového rozptylu, deleného $n-1$",
    "$s^2$ (výberový rozptyl) – výberový rozptyl delený $n-1$",
    "$s_1^2$, $s_2^2$ – výberové rozptyly prvého a druhého výberu; pri F-teste dávame väčší do čitateľa"
   ]
  }
 ],
 "formulaSheet": [
  {
   "name": "$\\mu=\\mu_0$, známe $\\sigma^2$",
   "tex": "TCH=\\frac{\\bar x-\\mu_0}{\\sigma}\\sqrt n"
  },
  {
   "name": "$\\mu=\\mu_0$, neznáme $\\sigma^2$",
   "tex": "TCH=\\frac{\\bar x-\\mu_0}{s}\\sqrt n"
  },
  {
   "name": "$\\sigma^2=\\sigma_0^2$",
   "tex": "TCH=(n-1)\\frac{s^2}{\\sigma_0^2}"
  },
  {
   "name": "$\\mu_1=\\mu_2$, známe rozptyly",
   "tex": "TCH=\\frac{\\bar x_1-\\bar x_2}{\\sqrt{n_2\\sigma_1^2+n_1\\sigma_2^2}}\\sqrt{n_1n_2}"
  },
  {
   "name": "$\\mu_1=\\mu_2$, neznáme rovnaké rozptyly",
   "tex": "TCH=\\frac{(\\bar x_1-\\bar x_2)\\sqrt{\\frac{n_1n_2(n_1+n_2-2)}{n_1+n_2}}}{\\sqrt{(n_1-1)s_1^2+(n_2-1)s_2^2}}"
  },
  {
   "name": "F-test",
   "tex": "TCH=\\frac{s_1^2}{s_2^2},\\ s_1^2>s_2^2"
  }
 ],
 "questions": [
  {
   "id": "testovanie-hypotez-q01",
   "kind": "concept",
   "format": "single",
   "section": "pojmy",
   "points": 1,
   "prompt": "Kedy zamietame $H_0$?",
   "options": [
    "Keď $TCH\\notin KO$.",
    "Keď $\\alpha>0{,}05$.",
    "Keď $H_1$ je obojstranná.",
    "Keď $TCH\\in KO$."
   ],
   "answer": 3,
   "explanation": "Kritická oblasť je oblasť zamietnutia.",
   "source": "Prednáška 12"
  },
  {
   "id": "testovanie-hypotez-q02",
   "kind": "concept",
   "format": "single",
   "section": "jednovyberovy-mu",
   "points": 1,
   "prompt": "Aká je kritická oblasť pre $H_1:\\mu>\\mu_0$ pri známom $\\sigma^2$?",
   "options": [
    "$(u_{\\alpha},\\infty)$",
    "$(-u_{1-\\alpha},u_{1-\\alpha})$",
    "$(u_{1-\\alpha},\\infty)$",
    "$(-\\infty,-u_{1-\\alpha})$"
   ],
   "answer": 2,
   "explanation": "Pravostranná alternatíva má pravostrannú kritickú oblasť.",
   "source": "Prednáška 12"
  },
  {
   "id": "testovanie-hypotez-q03",
   "kind": "calculation",
   "format": "numeric",
   "section": "jednovyberovy-mu",
   "points": 2,
   "prompt": "$n=36$, $\\bar x=52$, $\\sigma=6$, $H_0:\\mu=50$. Vypočítajte $TCH$.",
   "answer": 2,
   "tolerance": 0.0001,
   "explanation": "$\\frac{52-50}{6}\\cdot 6=2$.",
   "source": "Prednáška 12"
  },
  {
   "id": "testovanie-hypotez-q04",
   "kind": "concept",
   "format": "single",
   "section": "jednovyberovy-mu",
   "points": 1,
   "prompt": "Ktoré rozdelenie má $TCH$ pri teste $\\mu=\\mu_0$ s neznámym $\\sigma^2$?",
   "options": [
    "$t(n-1)$",
    "$N(0,1)$",
    "$\\chi^2(n-1)$",
    "$F(n-1,n-1)$"
   ],
   "answer": 0,
   "explanation": "Používame Studentovo rozdelenie.",
   "source": "Prednáška 12"
  },
  {
   "id": "testovanie-hypotez-q05",
   "kind": "calculation",
   "format": "numeric",
   "section": "jednovyberovy-rozptyl",
   "points": 2,
   "prompt": "$n=11$, $s^2=6$, $H_0:\\sigma^2=4$. Vypočítajte $TCH$.",
   "answer": 15,
   "tolerance": 0.0001,
   "explanation": "$10\\cdot\\frac64=15$.",
   "source": "Prednáška 12"
  },
  {
   "id": "testovanie-hypotez-q06",
   "kind": "concept",
   "format": "single",
   "section": "jednovyberovy-rozptyl",
   "points": 1,
   "prompt": "Aká je kritická oblasť pre $H_1:\\sigma^2<\\sigma_0^2$?",
   "options": [
    "$(-\\infty,-u_{1-\\alpha})$",
    "$(0,\\chi^2_{1-\\alpha}(n-1))$",
    "$(0,\\chi^2_\\alpha(n-1))$",
    "$(\\chi^2_{1-\\alpha}(n-1),\\infty)$"
   ],
   "answer": 2,
   "explanation": "Ľavostranná alternatíva používa dolný kvantil $\\chi^2_\\alpha$.",
   "source": "Prednáška 12"
  },
  {
   "id": "testovanie-hypotez-q07",
   "kind": "calculation",
   "format": "numeric",
   "section": "dvojvyberovy-mu",
   "points": 2,
   "prompt": "Pri dvojvýberovom $t$-teste s rovnakými rozptylmi je $n_1=10$ a $n_2=12$. Koľko je stupňov voľnosti $n_0$?",
   "answer": 20,
   "tolerance": 0,
   "explanation": "$n_0=n_1+n_2-2=20$.",
   "source": "Prednáška 12"
  },
  {
   "id": "testovanie-hypotez-q08",
   "kind": "concept",
   "format": "single",
   "section": "dvojvyberovy-mu",
   "points": 1,
   "prompt": "Čo urobíme podľa prednášky pri dvojvýberovom teste s neznámymi rozptylmi, ak oba výbery majú viac ako 30 prvkov?",
   "options": [
    "Dosadíme $\\sigma_1=s_1$, $\\sigma_2=s_2$ a použijeme test so známymi rozptylmi.",
    "Použijeme F-test.",
    "Použijeme $\\chi^2$-test.",
    "Test nemožno vykonať."
   ],
   "answer": 0,
   "explanation": "Takto to uvádza snímka 21.",
   "source": "Prednáška 12"
  },
  {
   "id": "testovanie-hypotez-q09",
   "kind": "concept",
   "format": "single",
   "section": "f-test",
   "points": 1,
   "prompt": "Ktorý kvantil určuje kritickú oblasť obojstranného F-testu, ak je väčší rozptyl v čitateli?",
   "options": [
    "$F_{1-\\alpha}(n_1-1,n_2-1)$",
    "$F_{\\alpha}(n_1,n_2)$",
    "$t_{1-\\alpha/2}(n_1+n_2-2)$",
    "$F_{1-\\alpha/2}(n_1-1,n_2-1)$"
   ],
   "answer": 3,
   "explanation": "Pre obojstrannú alternatívu sa používa $1-\\alpha/2$.",
   "source": "Prednáška 12"
  },
  {
   "id": "testovanie-hypotez-q10",
   "kind": "calculation",
   "format": "steps",
   "section": "jednovyberovy-mu",
   "points": 3,
   "prompt": "$n=16$, $\\bar x=103$, $s=4$, $H_0:\\mu=100$, $H_1:\\mu>100$, $\\alpha=0{,}05$, $t_{0{,}95}(15)=1{,}753$. Vypočítajte $TCH$ a rozhodnite.",
   "answer": 3,
   "tolerance": 0.0001,
   "label": "TCH",
   "steps": [
    {
     "text": "Testovacia charakteristika:",
     "tex": "TCH=\\frac{103-100}{4}\\cdot 4=3"
    },
    "$KO=(1{,}753,\\infty)$.",
    "$3>1{,}753$, teda $H_0$ zamietame."
   ],
   "explanation": "Stredná hodnota je významne väčšia ako 100.",
   "source": "Prednáška 12"
  },
  {
   "id": "testovanie-hypotez-q11",
   "kind": "concept",
   "format": "multi",
   "section": "dalsie",
   "points": 1,
   "prompt": "Ktoré priradenia sú správne?",
   "options": [
    "F-test – zhoda dvoch rozptylov",
    "Grubbsov test – extrémne odchýlky",
    "F-test – extrémne odchýlky",
    "Kolmogorovov test – zhoda rozdelení"
   ],
   "answer": [
    0,
    1,
    3
   ],
   "explanation": "Pozri prehľad ďalších testov.",
   "source": "Prednáška 12"
  },
  {
   "id": "testovanie-hypotez-q12",
   "kind": "concept",
   "format": "single",
   "section": "jednovyberovy-mu",
   "points": 1,
   "prompt": "Kedy použijeme testovú štatistiku $$TCH = \\frac{\\bar{x} - \\mu_0}{\\sigma}\\sqrt{n} \\sim N(0, 1)?$$",
   "options": [
    "Pri jednovýberovom teste o strednej hodnote $H_0: \\mu = \\mu_0$ so **známym** rozptylom $\\sigma^2$",
    "Pri jednovýberovom teste o strednej hodnote s **neznámym** rozptylom $\\sigma^2$",
    "Pri teste o rozptyle $H_0: \\sigma^2 = \\sigma_0^2$",
    "Pri dvojvýberovom $F$-teste"
   ],
   "answer": 0,
   "explanation": "Prítomnosť známej smerodajnej odchýlky $\\sigma$ v menovateli a normované normálne rozdelenie $N(0,1)$ charakterizujú **jednovýberový $Z$-test ($U$-test) o $\\mu$ pri známom $\\sigma^2$**.",
   "source": "Prednáška 12 · Vzorce"
  },
  {
   "id": "testovanie-hypotez-q13",
   "kind": "concept",
   "format": "single",
   "section": "jednovyberovy-mu",
   "points": 1,
   "prompt": "Aké rozdelenie má pri platnosti $H_0: \\mu = \\mu_0$ testová štatistika $$TCH = \\frac{\\bar{x} - \\mu_0}{s}\\sqrt{n}$$ pri neznámom rozptyle $\\sigma^2$?",
   "options": [
    "Studentovo $t$-rozdelenie s $n - 1$ stupňami voľnosti",
    "Normované normálne rozdelenie $N(0, 1)$",
    "Chí-kvadrát rozdelenie $\\chi^2(n - 1)$",
    "Fisherovo-Snedecorovo $F$-rozdelenie"
   ],
   "answer": 0,
   "explanation": "Ak neznáme $\\sigma$ nahradíme výberovou smerodajnou odchýlkou $s$, štatistika má **Studentovo $t$-rozdelenie** s $n - 1$ stupňami voľnosti (jednovýberový $t$-test).",
   "source": "Prednáška 12 · Vzorce"
  },
  {
   "id": "testovanie-hypotez-q14",
   "kind": "concept",
   "format": "single",
   "section": "jednovyberovy-rozptyl",
   "points": 1,
   "prompt": "Ktorú hypotézu testuje štatistika $$TCH = (n - 1)\\frac{s^2}{\\sigma_0^2} \\sim \\chi^2(n - 1)?$$",
   "options": [
    "Jednovýberovú hypotézu o rozptyle $H_0: \\sigma^2 = \\sigma_0^2$",
    "Jednovýberovú hypotézu o strednej hodnote $H_0: \\mu = \\mu_0$",
    "Dvojvýberovú hypotézu o rovnosti dvoch rozptylov $H_0: \\sigma_1^2 = \\sigma_2^2$",
    "Hypotézu o nezávislosti dvoch premenných"
   ],
   "answer": 0,
   "explanation": "Štatistika $(n-1)s^2/\\sigma_0^2$ má $\\chi^2(n-1)$ rozdelenie a testuje **jednovýberovú hypotézu o rozptyle** $H_0: \\sigma^2 = \\sigma_0^2$.",
   "source": "Prednáška 12 · Vzorce"
  },
  {
   "id": "testovanie-hypotez-q15",
   "kind": "concept",
   "format": "single",
   "section": "f-test",
   "points": 1,
   "prompt": "Na čo slúži testová štatistika $$TCH = \\frac{s_1^2}{s_2^2} \\quad (s_1^2 > s_2^2)$$ porovnávaná s kvantilom Fisherovho-Snedecorovho rozdelenia $F$?",
   "options": [
    "$F$-test rovnosti dvoch rozptylov $H_0: \\sigma_1^2 = \\sigma_2^2$ (často pred dvojvýberovým $t$-testom)",
    "Jednovýberový test rozptylu $H_0: \\sigma^2 = \\sigma_0^2$",
    "Dvojvýberový test rovnosti stredných hodnôt $H_0: \\mu_1 = \\mu_2$",
    "Test významnosti korelačného koeficientu"
   ],
   "answer": 0,
   "explanation": "Podiel dvoch výberových rozptylov (väčší v čitateli) je **$F$-test rovnosti rozptylov** dvoch nezávislých normálnych výberov.",
   "source": "Prednáška 12 · Vzorce"
  },
  {
   "id": "testovanie-hypotez-q16",
   "kind": "calculation",
   "format": "steps",
   "section": "jednovyberovy-mu",
   "points": 3,
   "prompt": "Čistá váha čokolády má byť $\\mu_0 = 125\\text{ g}$. Zákazníci tvrdia, že je nižšia ($H_1: \\mu < 125$). U $n = 50$ kusov vyšlo $\\bar{x} = 122\\text{ g}$ pri známom $\\sigma = 8{,}6\\text{ g}$. Vypočítajte testovú štatistiku $TCH$ (na 4 desatinné miesta).",
   "answer": -2.4667,
   "tolerance": 0.005,
   "label": "TCH",
   "steps": [
    "Ide o jednovýberový ľavostranný $Z$-test ($\\sigma$ je známe).",
    {
     "text": "Výpočet testovej štatistiky:",
     "tex": "TCH = \\frac{122 - 125}{8{,}6}\\sqrt{50} = \\frac{-3}{8{,}6}\\cdot 7{,}0711 \\approx -2{,}4667"
    },
    "Porovnanie na hladine $\\alpha = 0{,}01$: kritická hodnota $-u_{0{,}99} = -2{,}3263$. Keďže $-2{,}4667 \\le -2{,}3263$, hypotézu $H_0$ **zamietame** — sťažnosti sú opodstatnené."
   ],
   "explanation": "$TCH \\approx -2{,}4667$ padá do ľavostranného kritického oboru $(-\\infty, -2{,}3263\\rangle$, preto na hladine $\\alpha = 0{,}01$ zamietame $H_0$.",
   "source": "Cvičenie C-12 (úloha 02)"
  },
  {
   "id": "testovanie-hypotez-q17",
   "kind": "calculation",
   "format": "numeric",
   "section": "jednovyberovy-mu",
   "points": 2,
   "prompt": "Doručovacia firma tvrdí, že doručí zásielku v priemere za $\\mu_0 = 28$ minút. U $n = 100$ zásielok bol priemer $\\bar{x} = 31{,}5$ min pri známom $\\sigma = 5$ min. Vypočítajte hodnotu testovej štatistiky $TCH$ pre overenie prekročenia času ($H_1: \\mu > 28$).",
   "answer": 7,
   "tolerance": 0.01,
   "label": "TCH",
   "explanation": "$TCH = \\frac{31{,}5 - 28}{5}\\sqrt{100} = \\frac{3{,}5}{5}\\cdot 10 = 7{,}0$. Keďže $7{,}0 \\ge u_{0{,}95} = 1{,}6449$, so spoľahlivosťou 95 % zamietame $H_0$ (garantovaný čas je prekračovaný).",
   "source": "Cvičenie C-12 (úloha 03)"
  },
  {
   "id": "testovanie-hypotez-q18",
   "kind": "calculation",
   "format": "steps",
   "section": "jednovyberovy-rozptyl",
   "points": 3,
   "prompt": "Automat treba znovu nastaviť, ak rozptyl dĺžky súčiastok presahuje $\\sigma_0^2 = 400\\,\\mu\\text{m}^2$ ($H_1: \\sigma^2 > 400$). Pre $n = 15$ súčiastok vyšlo $s^2 = 680\\,\\mu\\text{m}^2$. Vypočítajte testovú štatistiku $\\chi^2$ (kritická hodnota $\\chi^2_{0{,}99}(14) = 29{,}14$).",
   "answer": 23.8,
   "tolerance": 0.05,
   "label": "\\chi^2",
   "steps": [
    "Pravostranný $\\chi^2$-test o rozptyle s $n - 1 = 14$ stupňami voľnosti.",
    {
     "text": "Výpočet testovej štatistiky:",
     "tex": "TCH = (n - 1)\\frac{s^2}{\\sigma_0^2} = 14\\cdot\\frac{680}{400} = 23{,}8"
    },
    "Keďže $23{,}8 < 29{,}14$, na hladine $\\alpha = 0{,}01$ hypotézu $H_0$ **nezamietame** — nové nastavenie stroja nie je štatisticky preukázané."
   ],
   "explanation": "$TCH = 23{,}8 < \\chi^2_{0{,}99}(14) = 29{,}14$, preto so spoľahlivosťou 99 % $H_0$ nezamietame.",
   "source": "Cvičenie C-12 (úloha 04)"
  },
  {
   "id": "testovanie-hypotez-q19",
   "kind": "calculation",
   "format": "steps",
   "section": "jednovyberovy-mu",
   "points": 3,
   "prompt": "Pri kontrole baliaceho automatu ($n = 5$ balíčkov cukru) boli odchýlky v gramoch: $-3,\\, 2,\\, -2,\\, 0,\\, -1$. Testujeme $H_0: \\mu = 0$ proti $H_1: \\mu \\ne 0$ ($\\alpha = 0{,}05$, $t_{0{,}975}(4) = 2{,}776$). Vypočítajte testovú štatistiku $T$ (na 2 desatinné miesta).",
   "answer": -0.93,
   "tolerance": 0.02,
   "label": "T",
   "steps": [
    "Priemer: $\\bar{x} = \\frac{-3+2-2+0-1}{5} = -0{,}8\\text{ g}$.",
    "Výberový rozptyl: $s^2 = \\frac{(-2{,}2)^2 + (2{,}8)^2 + (-1{,}2)^2 + (0{,}8)^2 + (-0{,}2)^2}{4} = \\frac{14{,}8}{4} = 3{,}7 \\implies s \\approx 1{,}9235$.",
    {
     "text": "Testová štatistika:",
     "tex": "T = \\frac{-0{,}8 - 0}{1{,}9235}\\sqrt{5} \\approx -0{,}93"
    }
   ],
   "explanation": "$|T| = 0{,}93 < t_{0{,}975}(4) = 2{,}776$, takže $H_0$ nezamietame — systematická odchýlka sa nepreukázala.",
   "source": "Cvičenie C-12 (úloha 05)"
  },
  {
   "id": "testovanie-hypotez-q20",
   "kind": "calculation",
   "format": "numeric",
   "section": "jednovyberovy-mu",
   "points": 2,
   "prompt": "Horná hranica koncentrácie vinylchloridu je $\\mu_0 = 50\\text{ mg}$. Zo $100$ meraní vyšiel priemer $\\bar{x} = 54\\text{ mg}$ a výberová smerodajná odchýlka $s = 20\\text{ mg}$. Vypočítajte hodnotu testovej štatistiky $T$ pre overenie prekročenia limitu ($H_1: \\mu > 50$, $\\alpha = 0{,}10$).",
   "answer": 2,
   "tolerance": 0.01,
   "label": "T",
   "explanation": "$T = \\frac{54 - 50}{20}\\sqrt{100} = \\frac{4}{20}\\cdot 10 = 2{,}0$. Keďže $2{,}0 \\ge t_{0{,}90}(99) \\approx 1{,}290$, na hladine 10 % zamietame $H_0$ — podnik nariadenie nedodržiava.",
   "source": "Cvičenie C-12 (úloha 06)"
  },
  {
   "id": "testovanie-hypotez-q21",
   "kind": "calculation",
   "format": "steps",
   "section": "jednovyberovy-rozptyl",
   "points": 3,
   "prompt": "Prípustná smerodajná odchýlka napätia mikroprocesora je $\\sigma_0 = 0{,}025\\text{ V}$ ($\\sigma_0^2 = 0{,}000625$). U $n = 9$ kusov boli namerané napätia $1{,}02;\\, 1{,}05;\\, 0{,}97;\\, 1{,}01;\\, 0{,}98;\\, 1{,}03;\\, 0{,}96;\\, 1{,}00;\\, 0{,}98\\text{ V}$ ($\\bar{x} = 1{,}00$, $s^2 = 0{,}0009$). Vypočítajte testovú štatistiku $\\chi^2$ pre $H_1: \\sigma^2 > \\sigma_0^2$.",
   "answer": 11.52,
   "tolerance": 0.05,
   "label": "\\chi^2",
   "steps": [
    "Stupne voľnosti: $n - 1 = 8$, nulový rozptyl $\\sigma_0^2 = 0{,}025^2 = 0{,}000625$.",
    {
     "text": "Testová štatistika:",
     "tex": "TCH = 8\\cdot\\frac{0{,}0009}{0{,}000625} = 11{,}52"
    },
    "Porovnanie s $\\chi^2_{0{,}95}(8) = 15{,}51$: keďže $11{,}52 < 15{,}51$, na hladine 5 % hypotézu $H_0$ **nezamietame** (variabilita je v norme)."
   ],
   "explanation": "$TCH = 11{,}52 < 15{,}51$, teda na hladine významnosti 5 % sa vyššia variabilita nepreukázala.",
   "source": "Cvičenie C-12 (úloha 10)"
  },
  {
   "id": "testovanie-hypotez-q22",
   "kind": "concept",
   "format": "single",
   "section": "jednovyberovy-mu",
   "points": 2,
   "prompt": "Pre novú trasu autobusu ($n = 10$, $\\mu_0 = 8\\text{ km/h}$, $H_1: \\mu > 8$) vyšlo $\\bar{x} = 8{,}4$, $s \\approx 0{,}6289$ a testová štatistika $T = 2{,}0112$. Kritické hodnoty sú $t_{0{,}95}(9) = 1{,}8331$ a $t_{0{,}99}(9) = 2{,}8214$. Aký je správny záver?",
   "options": [
    "Na hladine $\\alpha = 0{,}05$ hypotézu $H_0$ **zamietame** (rýchlosť sa zvýšila), ale na hladine $\\alpha = 0{,}01$ ju **nezamietame**",
    "Hypotézu $H_0$ zamietame na oboch hladinách významnosti ($0{,}05$ aj $0{,}01$)",
    "Hypotézu $H_0$ nezamietame na žiadnej z týchto hladín",
    "Na hladine $\\alpha = 0{,}01$ zamietame $H_0$, ale na hladine $\\alpha = 0{,}05$ ju nezamietame"
   ],
   "answer": 0,
   "explanation": "Keďže platí $1{,}8331 \\le 2{,}0112 < 2{,}8214$, výsledok je štatisticky významný na hladine $5\\,\\%$, ale nestačí na prísnejšiu hladinu $1\\,\\%$.",
   "source": "Cvičenie C-12 (úloha 11)"
  }
 ]
});
