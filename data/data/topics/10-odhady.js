// Prednáška 10: Matematická štatistika: bodové a intervalové odhady
NMSContent.addTopic({
 "id": "odhady",
 "order": 10,
 "title": "Matematická štatistika: bodové a intervalové odhady",
 "shortTitle": "Odhady parametrov",
 "part": "statistika",
 "source": "Prednáška 10 · Š. Berežný, J. Valiska · NMPaŠ, TUKE FEI (27 snímok)",
 "theory": [
  {
   "type": "text",
   "text": "Náhodný výber, výberové charakteristiky, bodové odhady a intervaly spoľahlivosti pre strednú hodnotu a rozptyl."
  },
  {
   "type": "heading",
   "id": "pojmy",
   "text": "Základné pojmy",
   "level": 2
  },
  {
   "type": "text",
   "text": "Znak zistíme na náhodnom výbere a výsledok zovšeobecníme na celý základný súbor."
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "**Hladina významnosti** $\\alpha\\in(0,1)$ – pravdepodobnosť chybného záveru.",
    "**Koeficient spoľahlivosti** $\\gamma=1-\\alpha$."
   ]
  },
  {
   "type": "heading",
   "id": "vyber",
   "text": "Náhodný výber",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Náhodný výber",
   "blocks": [
    {
     "type": "text",
     "text": "$V_n=(X_1,\\dots,X_n)$ je $n$-tica nezávislých náhodných premenných s rovnakou distribučnou funkciou $F$. Čísla $(x_1,\\dots,x_n)$ sú jeho realizáciou a $n$ je rozsah výberu."
    }
   ]
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "Každá jednotka základného súboru má mať rovnakú šancu dostať sa do výberu.",
    "Výber má byť dostatočne veľký."
   ]
  },
  {
   "type": "heading",
   "id": "charakteristiky",
   "text": "Výberové charakteristiky",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Výberový priemer",
   "tex": "\\bar x=\\frac1n\\sum_{i=1}^{n}x_i=\\frac1n\\sum_{k=1}^{m}n_kx_k"
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Výberový rozptyl",
   "tex": "s^2=\\frac1{n-1}\\sum_{i=1}^{n}(x_i-\\bar x)^2=\\frac1{n-1}\\sum_{k=1}^{m}n_k(x_k-\\bar x)^2"
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Výberová smerodajná odchýlka",
   "tex": "s=\\sqrt{s^2}"
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "Výberový rozptyl delíme $n-1$, na rozdiel od popisnej štatistiky, kde sa delí $n$. V MATLAB-e je to var(x)."
    }
   ]
  },
  {
   "type": "text",
   "text": "Výberové charakteristiky sú samy náhodné premenné."
  },
  {
   "type": "heading",
   "id": "bodove",
   "text": "Bodové odhady",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Bodový odhad",
   "blocks": [
    {
     "type": "text",
     "text": "Bodový odhad parametra $\\theta$ je hodnota výberovej charakteristiky $t_n=T(x_1,\\dots,x_n)$. Je **nevychýlený**, ak $E(T_n)=\\theta$."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Nevychýlené odhady",
   "blocks": [
    {
     "type": "text",
     "text": "$\\bar x$ je nevychýlený odhad $\\mu$ a výberový rozptyl $s^2$ je nevychýlený odhad $\\sigma^2$."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Kvantil",
   "blocks": [
    {
     "type": "text",
     "text": "$\\alpha$-kvantil $c=F^{-1}(\\alpha)$ je najmenšie číslo, pre ktoré $F(c)\\ge\\alpha$."
    }
   ]
  },
  {
   "type": "table",
   "columns": [
    "Rozdelenie",
    "Kvantil",
    "MATLAB"
   ],
   "rows": [
    [
     "normované normálne",
     "$u_\\alpha$",
     "norminv(α)"
    ],
    [
     "chí-kvadrát",
     "$\\chi^2_\\alpha(n)$",
     "chi2inv(α, n)"
    ],
    [
     "Studentovo",
     "$t_\\alpha(n)$",
     "tinv(α, n)"
    ],
    [
     "Fisherovo",
     "$F_\\alpha(n_1,n_2)$",
     "finv(α, n1, n2)"
    ]
   ]
  },
  {
   "type": "heading",
   "id": "intervalove",
   "text": "Intervalové odhady",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Intervalový odhad",
   "blocks": [
    {
     "type": "text",
     "text": "Interval $\\langle T_1,T_2\\rangle$, pre ktorý"
    },
    {
     "type": "math",
     "tex": "P(T_1\\le\\theta\\le T_2)=1-\\alpha"
    },
    {
     "type": "text",
     "text": "Je to $100(1-\\alpha)\\,\\%$ obojstranný interval spoľahlivosti."
    }
   ]
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "ľavostranný $\\langle T_1,\\infty)$: $P(T_1\\le\\theta)=1-\\alpha$",
    "pravostranný $(-\\infty,T_2\\rangle$: $P(\\theta\\le T_2)=1-\\alpha$"
   ]
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "Prednáška používa $u_\\alpha$ v dvoch významoch: ako kvantil (snímka 13) a ako obojstrannú kritickú hodnotu $P(|Y|>u_\\alpha)=\\alpha$ (snímka 16). Vo vzorcoch intervalov sa všade používajú **kvantily** $u_{1-\\alpha/2}$ a $u_{1-\\alpha}$."
    }
   ]
  },
  {
   "type": "heading",
   "id": "mu-zname",
   "text": "Interval pre strednú hodnotu pri známom rozptyle",
   "level": 2
  },
  {
   "type": "text",
   "text": "Ak $V_n$ pochádza z $N(\\mu,\\sigma^2)$, potom $\\bar X\\sim N\\left(\\mu,\\frac{\\sigma^2}{n}\\right)$ a $Y=\\frac{\\bar X-\\mu}{\\sigma}\\sqrt n\\sim N(0,1)$."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Obojstranný interval",
   "tex": "\\mu\\in\\left\\langle \\bar x-u_{1-\\alpha/2}\\frac{\\sigma}{\\sqrt n},\\ \\bar x+u_{1-\\alpha/2}\\frac{\\sigma}{\\sqrt n}\\right\\rangle"
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Jednostranné intervaly",
   "blocks": [
    {
     "type": "math",
     "tex": "\\mu\\in\\left\\langle \\bar x-u_{1-\\alpha}\\frac{\\sigma}{\\sqrt n},\\ \\infty\\right)"
    },
    {
     "type": "math",
     "tex": "\\mu\\in\\left(-\\infty,\\ \\bar x+u_{1-\\alpha}\\frac{\\sigma}{\\sqrt n}\\right\\rangle"
    }
   ]
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "10.1 · Interval spoľahlivosti pre hmotnosť",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Z 100 výrobkov je priemerná hmotnosť $2{,}2$ kg, známa smerodajná odchýlka je $0{,}6$ kg. Určte $95\\,\\%$ interval spoľahlivosti pre $\\mu$."
    },
    {
     "type": "text",
     "text": "*Zdroj: Prednáška 10, snímka 26*"
    }
   ],
   "steps": [
    "$\\alpha=0{,}05$, $u_{0{,}975}\\approx 1{,}9600$.",
    "Polšírka: $u_{0{,}975}\\frac{0{,}6}{10}\\approx 0{,}1176$."
   ],
   "result": "$\\mu\\in\\langle 2{,}0824,\\ 2{,}3176\\rangle$ kg."
  },
  {
   "type": "heading",
   "id": "mu-nezname",
   "text": "Interval pre strednú hodnotu pri neznámom rozptyle",
   "level": 2
  },
  {
   "type": "text",
   "text": "Štatistika $T=\\frac{\\bar X-\\mu}{S}\\sqrt n\\sim t(n-1)$."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Obojstranný interval",
   "tex": "\\mu\\in\\left\\langle \\bar x-t_{1-\\alpha/2}(n-1)\\frac{s}{\\sqrt n},\\ \\bar x+t_{1-\\alpha/2}(n-1)\\frac{s}{\\sqrt n}\\right\\rangle"
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Jednostranné intervaly",
   "blocks": [
    {
     "type": "math",
     "tex": "\\mu\\in\\left\\langle \\bar x-t_{1-\\alpha}(n-1)\\frac{s}{\\sqrt n},\\ \\infty\\right)"
    },
    {
     "type": "math",
     "tex": "\\mu\\in\\left(-\\infty,\\ \\bar x+t_{1-\\alpha}(n-1)\\frac{s}{\\sqrt n}\\right\\rangle"
    }
   ]
  },
  {
   "type": "heading",
   "id": "rozptyl",
   "text": "Interval pre rozptyl",
   "level": 2
  },
  {
   "type": "text",
   "text": "Štatistika $\\chi^2=(n-1)\\frac{S^2}{\\sigma^2}\\sim\\chi^2(n-1)$."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Obojstranný interval",
   "tex": "\\sigma^2\\in\\left\\langle \\frac{(n-1)s^2}{\\chi^2_{1-\\alpha/2}(n-1)},\\ \\frac{(n-1)s^2}{\\chi^2_{\\alpha/2}(n-1)}\\right\\rangle"
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Jednostranné intervaly",
   "blocks": [
    {
     "type": "math",
     "tex": "\\sigma^2\\in\\left\\langle \\frac{(n-1)s^2}{\\chi^2_{1-\\alpha}(n-1)},\\ \\infty\\right)"
    },
    {
     "type": "math",
     "tex": "\\sigma^2\\in\\left(-\\infty,\\ \\frac{(n-1)s^2}{\\chi^2_{\\alpha}(n-1)}\\right\\rangle"
    }
   ],
   "legend": "Keďže rozptyl je nezáporný, pravostranný interval sa prakticky chápe od 0."
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "Väčší kvantil $\\chi^2_{1-\\alpha/2}$ je v menovateli **dolnej** hranice."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "10.2 · Intervaly pri neznámom rozptyle",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Výber rozsahu $n=16$ z normálneho rozdelenia má $\\bar x=50$ a $s=4$. Určte $95\\,\\%$ intervaly pre $\\mu$ a $\\sigma^2$."
    },
    {
     "type": "text",
     "text": "*Zdroj: Vlastný príklad podľa prednášky 10*"
    }
   ],
   "steps": [
    "$t_{0{,}975}(15)\\approx 2{,}1314$, polšírka $\\approx 2{,}1314$.",
    "$\\mu\\in\\langle 47{,}8686,\\ 52{,}1314\\rangle$.",
    "$\\chi^2_{0{,}975}(15)\\approx 27{,}4884$, $\\chi^2_{0{,}025}(15)\\approx 6{,}2621$, $(n-1)s^2=240$.",
    "$\\sigma^2\\in\\langle 8{,}7310,\\ 38{,}3256\\rangle$."
   ],
   "result": "$\\mu\\in\\langle 47{,}8686,\\ 52{,}1314\\rangle$, $\\sigma^2\\in\\langle 8{,}7310,\\ 38{,}3256\\rangle$."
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
      "Výberový rozptyl delíme $n-1$.",
      "Známe $\\sigma$: kvantil $u$; neznáme $\\sigma$: kvantil $t(n-1)$.",
      "Rozptyl: kvantily $\\chi^2(n-1)$.",
      "Obojstranný interval používa $1-\\alpha/2$, jednostranný $1-\\alpha$."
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
    "$n$ (rozsah výberu) – počet hodnôt v náhodnom výbere",
    "$i$ – index hodnoty výberu, $i=1,\\dots,n$",
    "$x_i$ – $i$-ta hodnota výberu",
    "$\\bar x$ (výberový priemer) – aritmetický priemer hodnôt výberu",
    "$s^2$ (výberový rozptyl) – odhad rozptylu základného súboru; delí sa $n-1$",
    "$s$ (výberová smerodajná odchýlka) – odmocnina z výberového rozptylu",
    "$\\mu$ (stredná hodnota) – stredná hodnota základného súboru, ktorú odhadujeme",
    "$\\sigma$ (smerodajná odchýlka) – smerodajná odchýlka základného súboru; $\\sigma^2$ je jeho rozptyl",
    "$\\alpha$ (hladina významnosti) – pravdepodobnosť chybného záveru; $1-\\alpha$ je koeficient spoľahlivosti",
    "$u_{1-\\alpha/2}$ (kvantil normovaného normálneho rozdelenia) – kvantil rádu $1-\\frac{\\alpha}{2}$, používa sa pri známom $\\sigma$",
    "$t_{1-\\alpha/2}(n-1)$ (kvantil Studentovho rozdelenia) – kvantil rádu $1-\\frac{\\alpha}{2}$ Studentovho rozdelenia s $n-1$ stupňami voľnosti, používa sa pri neznámom $\\sigma$",
    "$\\chi^2_{1-\\alpha/2}(n-1)$, $\\chi^2_{\\alpha/2}(n-1)$ (kvantily rozdelenia chí-kvadrát) – kvantily rozdelenia $\\chi^2$ s $n-1$ stupňami voľnosti; väčší kvantil je v menovateli dolnej hranice"
   ]
  }
 ],
 "formulaSheet": [
  {
   "name": "Výberový rozptyl",
   "tex": "s^2=\\frac1{n-1}\\sum_{i=1}^{n}(x_i-\\bar x)^2"
  },
  {
   "name": "$\\mu$ pri známom $\\sigma$",
   "tex": "\\bar x\\pm u_{1-\\alpha/2}\\frac{\\sigma}{\\sqrt n}"
  },
  {
   "name": "$\\mu$ pri neznámom $\\sigma$",
   "tex": "\\bar x\\pm t_{1-\\alpha/2}(n-1)\\frac{s}{\\sqrt n}"
  },
  {
   "name": "$\\sigma^2$",
   "tex": "\\left\\langle \\frac{(n-1)s^2}{\\chi^2_{1-\\alpha/2}(n-1)},\\ \\frac{(n-1)s^2}{\\chi^2_{\\alpha/2}(n-1)}\\right\\rangle"
  }
 ],
 "questions": [
  {
   "id": "odhady-q01",
   "kind": "calculation",
   "format": "numeric",
   "section": "pojmy",
   "points": 2,
   "prompt": "Hladina významnosti je $\\alpha=0{,}05$. Aký je koeficient spoľahlivosti $\\gamma$?",
   "answer": 0.95,
   "tolerance": 0.0001,
   "explanation": "$\\gamma=1-\\alpha=0{,}95$.",
   "source": "Prednáška 10"
  },
  {
   "id": "odhady-q02",
   "kind": "calculation",
   "format": "numeric",
   "section": "charakteristiky",
   "points": 2,
   "prompt": "Vypočítajte výberový rozptyl výberu 2, 4, 6.",
   "answer": 4,
   "tolerance": 0.0001,
   "explanation": "$\\bar x=4$, $s^2=\\frac{4+0+4}{2}=4$.",
   "source": "Prednáška 10"
  },
  {
   "id": "odhady-q03",
   "kind": "concept",
   "format": "single",
   "section": "bodove",
   "points": 1,
   "prompt": "Kedy je bodový odhad nevychýlený?",
   "options": [
    "Keď $n>30$.",
    "Keď $E(T_n)=\\theta$.",
    "Keď $D(T_n)=0$.",
    "Keď $T_n=\\theta$ v každom výbere."
   ],
   "answer": 1,
   "explanation": "Stredná hodnota odhadu sa rovná parametru.",
   "source": "Prednáška 10"
  },
  {
   "id": "odhady-q04",
   "kind": "concept",
   "format": "single",
   "section": "bodove",
   "points": 1,
   "prompt": "Ktorý príkaz MATLAB-u vráti kvantil Studentovho rozdelenia?",
   "options": [
    "tinv",
    "norminv",
    "chi2inv",
    "finv"
   ],
   "answer": 0,
   "explanation": "tinv(α, n).",
   "source": "Prednáška 10"
  },
  {
   "id": "odhady-q05",
   "kind": "concept",
   "format": "single",
   "section": "mu-zname",
   "points": 1,
   "prompt": "Ktorý kvantil použijeme pre obojstranný interval pre $\\mu$ pri známom $\\sigma$ a $\\alpha=0{,}05$?",
   "options": [
    "$u_{0{,}95}$",
    "$u_{0{,}05}$",
    "$u_{0{,}025}$",
    "$u_{0{,}975}$"
   ],
   "answer": 3,
   "explanation": "$1-\\alpha/2=0{,}975$.",
   "source": "Prednáška 10"
  },
  {
   "id": "odhady-q06",
   "kind": "calculation",
   "format": "numeric",
   "section": "mu-zname",
   "points": 2,
   "prompt": "$n=25$, $\\bar x=10$, $\\sigma=2$, $u_{0{,}975}=1{,}96$. Určte hornú hranicu $95\\,\\%$ intervalu pre $\\mu$.",
   "answer": 10.784,
   "tolerance": 0.001,
   "explanation": "$10+1{,}96\\cdot\\frac25=10{,}784$.",
   "source": "Prednáška 10"
  },
  {
   "id": "odhady-q07",
   "kind": "concept",
   "format": "single",
   "section": "mu-nezname",
   "points": 1,
   "prompt": "Koľko stupňov voľnosti má $t$-rozdelenie pri intervale pre $\\mu$ z výberu rozsahu $n=20$?",
   "options": [
    "21",
    "19",
    "20",
    "18"
   ],
   "answer": 1,
   "explanation": "$n-1=19$.",
   "source": "Prednáška 10"
  },
  {
   "id": "odhady-q08",
   "kind": "concept",
   "format": "single",
   "section": "rozptyl",
   "points": 1,
   "prompt": "Ktoré rozdelenie sa používa pre intervalový odhad rozptylu?",
   "options": [
    "$\\chi^2$",
    "$t$",
    "$N(0,1)$",
    "binomické"
   ],
   "answer": 0,
   "explanation": "$(n-1)S^2/\\sigma^2\\sim\\chi^2(n-1)$.",
   "source": "Prednáška 10"
  },
  {
   "id": "odhady-q09",
   "kind": "calculation",
   "format": "steps",
   "section": "rozptyl",
   "points": 3,
   "prompt": "$n=10$, $s^2=5$, $\\chi^2_{0{,}975}(9)=19{,}023$, $\\chi^2_{0{,}025}(9)=2{,}700$. Vypočítajte dolnú hranicu $95\\,\\%$ intervalu pre $\\sigma^2$.",
   "answer": 2.3656,
   "tolerance": 0.001,
   "steps": [
    "$(n-1)s^2=45$.",
    {
     "text": "Dolná hranica:",
     "tex": "\\frac{45}{19{,}023}\\approx 2{,}3656"
    }
   ],
   "explanation": "Dolnú hranicu dostaneme delením väčším kvantilom.",
   "source": "Prednáška 10"
  },
  {
   "id": "odhady-q10",
   "kind": "concept",
   "format": "multi",
   "section": "intervalove",
   "points": 1,
   "prompt": "Ktoré tvrdenia sú pravdivé?",
   "options": [
    "Pri neznámom $\\sigma$ používame Studentovo rozdelenie.",
    "Zväčšenie rozsahu výberu zužuje interval spoľahlivosti.",
    "Výberový priemer je nevychýlený odhad $\\mu$.",
    "Výberový rozptyl delíme $n$."
   ],
   "answer": [
    0,
    1,
    2
   ],
   "explanation": "Polšírka je úmerná $1/\\sqrt n$.",
   "source": "Prednáška 10"
  },
  {
   "id": "odhady-q11",
   "kind": "concept",
   "format": "single",
   "section": "charakteristiky",
   "points": 1,
   "prompt": "Ktorý odhad je zapísaný vzorcom $$s^2 = \\frac{1}{n - 1}\\sum_{i=1}^{n}(x_i - \\bar{x})^2?$$",
   "options": [
    "Výberový rozptyl (nevychýlený bodový odhad rozptylu $\\sigma^2$ základného súboru)",
    "Rozptyl v popisnej štatistike (centrálny moment $\\mu_2$)",
    "Výberová kovariancia",
    "Testová štatistika pre rozptyl"
   ],
   "answer": 0,
   "explanation": "Deliteľ $n - 1$ (Besselova korekcia) robí z **výberového rozptylu** $s^2$ nevychýlený bodový odhad neznámeho rozptylu $\\sigma^2$.",
   "source": "Prednáška 10 · Vzorce"
  },
  {
   "id": "odhady-q12",
   "kind": "concept",
   "format": "single",
   "section": "mu-zname",
   "points": 1,
   "prompt": "Čo vyjadruje interval $$\\left\\langle \\bar{x} - u_{1 - \\alpha/2}\\frac{\\sigma}{\\sqrt{n}},\\ \\bar{x} + u_{1 - \\alpha/2}\\frac{\\sigma}{\\sqrt{n}}\\right\\rangle?$$",
   "options": [
    "Obojstranný $(1-\\alpha)$-interval spoľahlivosti pre strednú hodnotu $\\mu$ pri **známom** rozptyle $\\sigma^2$",
    "Obojstranný interval spoľahlivosti pre $\\mu$ pri **neznámom** rozptyle $\\sigma^2$",
    "Jednostranný interval spoľahlivosti pre $\\mu$",
    "Interval spoľahlivosti pre smerodajnú odchýlku $\\sigma$"
   ],
   "answer": 0,
   "explanation": "Kvantil normovaného normálneho rozdelenia $u_{1-\\alpha/2}$ a známa hodnota $\\sigma$ určujú **obojstranný IS pre $\\mu$ pri známom $\\sigma^2$**.",
   "source": "Prednáška 10 · Vzorce"
  },
  {
   "id": "odhady-q13",
   "kind": "concept",
   "format": "single",
   "section": "mu-nezname",
   "points": 1,
   "prompt": "Kedy použijeme vzorec $$\\bar{x} \\pm t_{1 - \\alpha/2}(n - 1)\\frac{s}{\\sqrt{n}}?$$",
   "options": [
    "Na obojstranný interval spoľahlivosti pre strednú hodnotu $\\mu$ pri **neznámom** rozptyle $\\sigma^2$",
    "Na interval spoľahlivosti pre $\\mu$ pri **známom** rozptyle $\\sigma^2$",
    "Na interval spoľahlivosti pre rozptyl $\\sigma^2$",
    "Na testovanie rovnosti dvoch rozptylov"
   ],
   "answer": 0,
   "explanation": "Keď $\\sigma$ nepoznáme a nahradíme ho výberovou smerodajnou odchýlkou $s$, normálny kvantil $u$ sa nahradí **Studentovým kvantilom** $t_{1-\\alpha/2}(n-1)$.",
   "source": "Prednáška 10 · Vzorce"
  },
  {
   "id": "odhady-q14",
   "kind": "concept",
   "format": "single",
   "section": "rozptyl",
   "points": 1,
   "prompt": "Pre ktorý parameter základného súboru slúži interval spoľahlivosti $$\\left\\langle \\frac{(n - 1)s^2}{\\chi^2_{1 - \\alpha/2}(n - 1)},\\ \\frac{(n - 1)s^2}{\\chi^2_{\\alpha/2}(n - 1)}\\right\\rangle?$$",
   "options": [
    "Pre rozptyl $\\sigma^2$ normálneho rozdelenia",
    "Pre smerodajnú odchýlku $\\sigma$ (bez odmocnenia)",
    "Pre strednú hodnotu $\\mu$",
    "Pre koeficient korelácie $\\rho$"
   ],
   "answer": 0,
   "explanation": "Vzorec dáva obojstranný interval spoľahlivosti pre **rozptyl $\\sigma^2$** (pozor na poradie kvantilov: väčší kvantil $\\chi^2_{1-\\alpha/2}$ je v menovateli dolnej hranice!). Pre $\\sigma$ stačí obe hranice odmocniť.",
   "source": "Prednáška 10 · Vzorce"
  },
  {
   "id": "odhady-q15",
   "kind": "calculation",
   "format": "steps",
   "section": "mu-zname",
   "points": 3,
   "prompt": "Koncentrácia chemickej látky v roztoku bola meraná $n = 32$ ráz s výsledkom $\\bar{x} = 15{,}3438$. Poznáme rozptyl $\\sigma^2 = 5{,}4$ ($\\sigma \\approx 2{,}3238$). Vypočítajte **dolnú hranicu** $99\\,\\%$ obojstranného intervalu spoľahlivosti pre $\\mu$, ak $u_{0{,}995} = 2{,}5758$ (na 4 desatinné miesta).",
   "answer": 14.2857,
   "tolerance": 0.002,
   "label": "D",
   "steps": [
    "Smerodajná odchýlka priemeru: $\\frac{\\sigma}{\\sqrt{n}} = \\frac{\\sqrt{5{,}4}}{\\sqrt{32}} = \\frac{2{,}3238}{5{,}6569} \\approx 0{,}41079$.",
    "Polovica šírky intervalu: $2{,}5758 \\cdot 0{,}41079 \\approx 1{,}0581$.",
    {
     "text": "Dolná hranica:",
     "tex": "D = 15{,}3438 - 1{,}0581 = 14{,}2857"
    }
   ],
   "explanation": "99 % obojstranný interval spoľahlivosti je $\\langle 14{,}2857;\\, 16{,}4019\\rangle$. (Pre 90 % ľavostranný IS s $u_{0{,}9}=1{,}2816$ je dolná hranica $14{,}8173$.)",
   "source": "Cvičenie C-10 (úloha 1)"
  },
  {
   "id": "odhady-q16",
   "kind": "calculation",
   "format": "steps",
   "section": "mu-nezname",
   "points": 3,
   "prompt": "Z výberu $n = 200$ ložísk bol zistený priemerný rozmer $\\bar{x} = 4{,}004$ a výberová smerodajná odchýlka $s = 0{,}12675$ (rozptyl $\\sigma^2$ nepoznáme). Vypočítajte **hornú hranicu** $95\\,\\%$ obojstranného IS pre $\\mu$, ak $t_{0{,}975}(199) = 1{,}972$ (na 4 desatinné miesta).",
   "answer": 4.0217,
   "tolerance": 0.001,
   "label": "H",
   "steps": [
    "$\\sqrt{n} = \\sqrt{200} \\approx 14{,}1421$.",
    "Polovica šírky intervalu: $1{,}972\\cdot\\frac{0{,}12675}{14{,}1421} \\approx 0{,}01767$.",
    {
     "text": "Horná hranica:",
     "tex": "H = 4{,}004 + 0{,}01767 \\approx 4{,}0217"
    }
   ],
   "explanation": "95 % obojstranný interval spoľahlivosti pre priemerný rozmer ložiska je $\\langle 3{,}9863;\\, 4{,}0217\\rangle$.",
   "source": "Cvičenie C-10 (úloha 2)"
  },
  {
   "id": "odhady-q17",
   "kind": "concept",
   "format": "single",
   "section": "rozptyl",
   "points": 2,
   "prompt": "Pri kontrole pevnosti priadze ($n = 100$) máme zostrojiť $95\\,\\%$ obojstranný interval spoľahlivosti pre **smerodajnú odchýlku $\\sigma$**. Ak sme najprv vypočítali IS pre rozptyl $\\sigma^2 \\in \\langle D;\\, H\\rangle$ pomocou $\\chi^2_{0{,}975}(99)$ a $\\chi^2_{0{,}025}(99)$, ako dostaneme IS pre $\\sigma$?",
   "options": [
    "$\\sigma \\in \\langle \\sqrt{D};\\, \\sqrt{H}\\rangle$",
    "$\\sigma \\in \\langle D/2;\\, H/2\\rangle$",
    "$\\sigma \\in \\langle D^2;\\, H^2\\rangle$",
    "$\\sigma \\in \\langle \\sqrt{H};\\, \\sqrt{D}\\rangle$"
   ],
   "answer": 0,
   "explanation": "Keďže funkcia $\\sqrt{\\cdot}$ je na kladných číslach rýdzo rastúca, platí $D \\le \\sigma^2 \\le H \\iff \\sqrt{D} \\le \\sigma \\le \\sqrt{H}$.",
   "source": "Cvičenie C-10 (úloha 3)"
  },
  {
   "id": "odhady-q18",
   "kind": "calculation",
   "format": "steps",
   "section": "mu-nezname",
   "points": 3,
   "prompt": "Pri $n = 100$ meraniach teploty mechanicky namáhanej časti zariadenia vyšlo $\\bar{x} = 185{,}03\\,^\\circ\\text{C}$ a $s^2 = 6{,}2112$ (neznáme $\\sigma^2$). Vypočítajte **dolnú hranicu** $90\\,\\%$ obojstranného IS pre $\\mu$, ak $t_{0{,}95}(99) = 1{,}6604$ (na 2 desatinné miesta).",
   "answer": 184.62,
   "tolerance": 0.02,
   "unit": "°C",
   "label": "D",
   "steps": [
    "Výberová smerodajná odchýlka: $s = \\sqrt{6{,}2112} \\approx 2{,}4922$ (POZOR! Na tabuli C-10 je drobný preklep v zápise $s=2{,}2492$, samotný výsledok intervalu však používa správne $2{,}4922$).",
    "Polovica šírky intervalu: $1{,}6604\\cdot\\frac{2{,}4922}{\\sqrt{100}} = 1{,}6604\\cdot 0{,}24922 \\approx 0{,}4138$.",
    {
     "text": "Dolná hranica:",
     "tex": "D = 185{,}03 - 0{,}4138 \\approx 184{,}62\\,^\\circ\\text{C}"
    }
   ],
   "explanation": "90 % obojstranný interval spoľahlivosti pre priemernú teplotu je $\\langle 184{,}62;\\, 185{,}44\\rangle\\,^\\circ\\text{C}$.",
   "source": "Cvičenie C-10 (úloha 4)"
  }
 ]
});
