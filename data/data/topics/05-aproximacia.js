// Prednáška 5: Aproximácia funkcií: interpolácia a metóda najmenších štvorcov
NMSContent.addTopic({
 "id": "aproximacia",
 "order": 5,
 "title": "Aproximácia funkcií: interpolácia a metóda najmenších štvorcov",
 "shortTitle": "Aproximácia funkcií",
 "part": "numerika",
 "source": "Prednáška 5 · Š. Berežný, J. Valiska · NMPaŠ, TUKE FEI (25 snímok)",
 "theory": [
  {
   "type": "text",
   "text": "Lagrangeov interpolačný polynóm, inverzná interpolácia, chyba interpolácie a metóda najmenších štvorcov."
  },
  {
   "type": "heading",
   "id": "uvod",
   "text": "Aproximácia funkcií",
   "level": 2
  },
  {
   "type": "text",
   "text": "Aproximovať funkciu $f$ znamená nahradiť ju funkciou $g$. Tú zvyčajne hľadáme v tvare"
  },
  {
   "type": "math",
   "tex": "g(x)=\\sum_{i=0}^{n} c_i\\, g_i(x)"
  },
  {
   "type": "text",
   "text": "kde $g_i$ sú najčastejšie mocniny $1,x,x^2,\\dots$ alebo goniometrické funkcie."
  },
  {
   "type": "text",
   "text": "Podľa kritéria voľby koeficientov $c_i$ rozlišujeme:"
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "**Interpolácia** – napr. Lagrangeov interpolačný polynóm, Čebyševov polynóm, splajny.",
    "**Metóda najmenších štvorcov** (MNŠ) – lineárna aj nelineárna; je základom regresnej analýzy."
   ]
  },
  {
   "type": "heading",
   "id": "interpolacia",
   "text": "Interpolácia",
   "level": 2
  },
  {
   "type": "text",
   "text": "Funkcia $f$ je zadaná hodnotami v $n+1$ bodoch $x_0,\\dots,x_n$. Hľadáme polynóm $P(x)$ najviac $n$-tého stupňa taký, že $P(x_i)=f(x_i)$ pre $i=0,\\dots,n$."
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Existencia a jednoznačnosť interpolačného polynómu",
   "blocks": [
    {
     "type": "text",
     "text": "Pre body $[x_i,y_i]$, $i=0,\\dots,n$, s navzájom rôznymi $x_i$ existuje práve jeden polynóm $P_n(x)$ stupňa nanajvýš $n$ taký, že $P_n(x_i)=y_i$."
    }
   ]
  },
  {
   "type": "heading",
   "id": "lagrange",
   "text": "Lagrangeov interpolačný polynóm",
   "level": 2
  },
  {
   "type": "text",
   "text": "Body $x_i$ nazývame **uzlové body**. Polynóm má tvar $L_n(x)=\\sum_{i=0}^{n} f(x_i)\\,g_i(x)$, kde"
  },
  {
   "type": "math",
   "tex": "g_i(x_j)=\\begin{cases}1, & i=j\\\\ 0, & i\\ne j\\end{cases}"
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Bázový polynóm",
   "tex": "g_i(x)=\\prod_{\\substack{j=0\\\\ j\\ne i}}^{n}\\frac{x-x_j}{x_i-x_j}"
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Lagrangeov interpolačný polynóm",
   "tex": "L_n(x)=\\sum_{i=0}^{n}\\left(\\prod_{\\substack{j=0\\\\ j\\ne i}}^{n}\\frac{x-x_j}{x_i-x_j}\\right)f(x_i)"
  },
  {
   "type": "text",
   "text": "Algoritmus výpočtu hodnoty:"
  },
  {
   "type": "list",
   "ordered": true,
   "items": [
    "Vstup: $n$, $x$, uzly $x_0,\\dots,x_n$ a hodnoty $f(x_0),\\dots,f(x_n)$.",
    "Polož $L_n=0$.",
    "Pre každé $i=0,\\dots,n$: polož $G=1$; pre každé $j\\ne i$ vynásob $G$ výrazom $\\frac{x-x_j}{x_i-x_j}$; pripočítaj $G\\cdot f(x_i)$ k $L_n$.",
    "Výstup: $f(x)\\approx L_n(x)$."
   ]
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "5.1 · Lagrangeov polynóm",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Dané sú body $[0,1]$, $[1,3]$, $[2,7]$. Aproximujte hodnotu v bode $x=1{,}5$."
    },
    {
     "type": "text",
     "text": "*Zdroj: Vlastný príklad podľa prednášky 5*"
    }
   ],
   "steps": [
    {
     "text": "Bázové polynómy v bode $1{,}5$:",
     "tex": "g_0=\\frac{(1{,}5-1)(1{,}5-2)}{(0-1)(0-2)}=-0{,}125,\\quad g_1=\\frac{1{,}5\\cdot(-0{,}5)}{1\\cdot(-1)}=0{,}75,\\quad g_2=\\frac{1{,}5\\cdot 0{,}5}{2\\cdot 1}=0{,}375"
    },
    {
     "text": "Súčet:",
     "tex": "L_2(1{,}5)=-0{,}125\\cdot 1+0{,}75\\cdot 3+0{,}375\\cdot 7=4{,}75"
    }
   ],
   "result": "$f(1{,}5)\\approx 4{,}75$."
  },
  {
   "type": "heading",
   "id": "inverzny",
   "text": "Inverzný Lagrangeov polynóm",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Inverzný Lagrangeov polynóm",
   "tex": "L_n^{-1}(y)=\\sum_{i=0}^{n}\\left(\\prod_{\\substack{j=0\\\\ j\\ne i}}^{n}\\frac{y-y_j}{y_i-y_j}\\right)x_i",
   "legend": "Vznikne výmenou $x$ a $y$. Pre zadané $y^\\ast$ je $x^\\ast=L_n^{-1}(y^\\ast)$."
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "$L_n^{-1}(y)$ **nie je** inverzná funkcia k $L_n(x)$."
    }
   ]
  },
  {
   "type": "heading",
   "id": "chyba",
   "text": "Chyba interpolácie",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Odhad chyby Lagrangeovej interpolácie",
   "tex": "|f(x)-L_n(x)|\\le \\frac{M_{n+1}}{(n+1)!}\\,|\\omega_{n+1}(x)|",
   "legend": "$\\omega_{n+1}(x)=\\prod_{i=0}^{n}(x-x_i)$; $M_{n+1}=\\max_{x\\in I}\\left|f^{(n+1)}(x)\\right|$; Predpokladá sa, že $f$ má na intervale $I$ ohraničenú deriváciu rádu $n+1$."
  },
  {
   "type": "heading",
   "id": "mns",
   "text": "Metóda najmenších štvorcov",
   "level": 2
  },
  {
   "type": "text",
   "text": "Pre namerané dvojice $(x_i,y_i)$, $i=0,\\dots,n$, hľadáme priamku $\\varphi(x)=a_0+a_1x$, ktorá minimalizuje súčet štvorcov odchýlok"
  },
  {
   "type": "math",
   "tex": "S(a_0,a_1)=\\sum_{i=0}^{n}(a_0+a_1x_i-y_i)^2"
  },
  {
   "type": "text",
   "text": "Minimum nájdeme z podmienok $\\frac{\\partial S}{\\partial a_0}=0$ a $\\frac{\\partial S}{\\partial a_1}=0$."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Sústava normálnych rovníc",
   "tex": "\\begin{aligned} a_0(n+1)+a_1\\sum_{i=0}^{n}x_i&=\\sum_{i=0}^{n}y_i\\\\ a_0\\sum_{i=0}^{n}x_i+a_1\\sum_{i=0}^{n}x_i^2&=\\sum_{i=0}^{n}x_iy_i\\end{aligned}",
   "legend": "Počet bodov je $n+1$, lebo indexujeme od $0$."
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "5.2 · Priamka metódou najmenších štvorcov",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Nájdite priamku $y=a_0+a_1x$ pre body $(0,1)$, $(1,3)$, $(2,4)$, $(3,6)$."
    },
    {
     "type": "text",
     "text": "*Zdroj: Vlastný príklad podľa prednášky 5*"
    }
   ],
   "steps": [
    "$n+1=4$, $\\sum x_i=6$, $\\sum x_i^2=14$, $\\sum y_i=14$, $\\sum x_iy_i=29$.",
    {
     "text": "Sústava:",
     "tex": "\\begin{aligned}4a_0+6a_1&=14\\\\ 6a_0+14a_1&=29\\end{aligned}"
    },
    "Riešením je $a_1=1{,}6$ a $a_0=1{,}1$."
   ],
   "result": "$y=1{,}1+1{,}6x$."
  },
  {
   "type": "heading",
   "id": "zovseobecnenie",
   "text": "Zovšeobecnenie MNŠ",
   "level": 2
  },
  {
   "type": "text",
   "text": "Nech $\\varphi_0,\\dots,\\varphi_k$ sú lineárne nezávislé funkcie a $\\varphi(x)=\\sum_{j=0}^{k}a_j\\varphi_j(x)$. Minimalizujeme"
  },
  {
   "type": "math",
   "tex": "S(a_0,\\dots,a_k)=\\sum_{i=0}^{n}\\left(\\varphi(x_i)-y_i\\right)^2 v_i=\\delta^2(\\varphi)"
  },
  {
   "type": "text",
   "text": "kde $v_i$ sú váhy a $\\delta(\\varphi)$ je kvadratická odchýlka. Koeficienty určíme zo sústavy $\\frac{\\partial S}{\\partial a_j}=0$, $j=0,\\dots,k$."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Linearizácia exponenciálnej závislosti",
   "tex": "\\psi(x)=A\\,e^{\\alpha x}\\quad\\Rightarrow\\quad \\ln\\psi(x)=\\ln A+\\alpha x",
   "legend": "$y_i=\\ln\\psi_i$, $a_0=\\ln A$, $a_1=\\alpha$. Po vyriešení sústavy $A=e^{a_0}$ a $\\alpha=a_1$."
  },
  {
   "type": "heading",
   "id": "matlab",
   "text": "MATLAB",
   "level": 2
  },
  {
   "type": "text",
   "text": "**Vetvenie switch**"
  },
  {
   "type": "code",
   "language": "matlab",
   "code": "switch n\n    case 0\n        disp('zero')\n    case 1\n        disp('positive one')\n    otherwise\n        disp('other value')\nend"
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
      "Interpolačný polynóm prechádza všetkými uzlami; MNŠ minimalizuje súčet štvorcov odchýlok.",
      "Pre $n+1$ uzlov je interpolačný polynóm stupňa nanajvýš $n$ jediný.",
      "Exponenciálnu závislosť linearizujeme logaritmovaním."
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
    "$f$ – aproximovaná funkcia; $f(x_i)$ sú jej hodnoty v uzloch",
    "$x$ – bod, v ktorom aproximujeme hodnotu funkcie",
    "$n$ – pri interpolácii je počet uzlov $n+1$ (uzly $x_0,\\dots,x_n$) a stupeň polynómu je nanajvýš $n$; v normálnych rovniciach MNŠ je počet bodov tiež $n+1$",
    "$i$, $j$ – indexy uzlov",
    "$x_i$, $x_j$ (uzlové body) – pri interpolácii body, v ktorých poznáme hodnoty funkcie; v normálnych rovniciach MNŠ sú $(x_i,y_i)$ namerané dvojice",
    "$L_n(x)$ (Lagrangeov interpolačný polynóm) – polynóm stupňa nanajvýš $n$, ktorý prechádza všetkými uzlami",
    "$y$ – zadaná hodnota funkcie pri inverznej interpolácii",
    "$y_i$, $y_j$ – hodnoty funkcie v uzloch, $y_i=f(x_i)$; v normálnych rovniciach MNŠ namerané hodnoty",
    "$L_n^{-1}(y)$ (inverzný Lagrangeov polynóm) – polynóm, ktorý vznikne výmenou $x$ a $y$; nie je to inverzná funkcia k $L_n(x)$",
    "$\\omega_{n+1}(x)$ – súčin $\\prod_{i=0}^{n}(x-x_i)$ vo vzorci pre chybu interpolácie",
    "$M_{n+1}$ – maximum $\\left|f^{(n+1)}(x)\\right|$, teda absolútnej hodnoty derivácie rádu $n+1$, na intervale $I$",
    "$a_0$, $a_1$ – koeficienty priamky $y=a_0+a_1x$ z metódy najmenších štvorcov; pri linearizácii exponenciály je $a_0=\\ln A$ a $a_1=\\alpha$",
    "$\\psi$ (resp. $\\psi(x)$) – exponenciálna závislosť $\\psi(x)=A\\,e^{\\alpha x}$",
    "$A$ – koeficient exponenciálnej závislosti; po vyriešení sústavy $A=e^{a_0}$",
    "$\\alpha$ – exponent exponenciálnej závislosti; po vyriešení sústavy $\\alpha=a_1$"
   ]
  }
 ],
 "formulaSheet": [
  {
   "name": "Lagrangeov polynóm",
   "tex": "L_n(x)=\\sum_{i=0}^{n}\\left(\\prod_{j\\ne i}\\frac{x-x_j}{x_i-x_j}\\right)f(x_i)"
  },
  {
   "name": "Inverzný Lagrangeov polynóm",
   "tex": "L_n^{-1}(y)=\\sum_{i=0}^{n}\\left(\\prod_{j\\ne i}\\frac{y-y_j}{y_i-y_j}\\right)x_i"
  },
  {
   "name": "Chyba interpolácie",
   "tex": "|f(x)-L_n(x)|\\le \\frac{M_{n+1}}{(n+1)!}\\left|\\prod_{i=0}^{n}(x-x_i)\\right|"
  },
  {
   "name": "Normálne rovnice MNŠ",
   "tex": "\\begin{aligned} a_0(n+1)+a_1\\sum x_i&=\\sum y_i\\\\ a_0\\sum x_i+a_1\\sum x_i^2&=\\sum x_iy_i\\end{aligned}"
  },
  {
   "name": "Linearizácia exponenciály",
   "tex": "\\ln\\psi=\\ln A+\\alpha x,\\quad A=e^{a_0}"
  }
 ],
 "questions": [
  {
   "id": "aproximacia-q01",
   "kind": "concept",
   "format": "single",
   "section": "interpolacia",
   "points": 1,
   "prompt": "Aký najväčší stupeň má interpolačný polynóm pre $n+1$ uzlov?",
   "options": [
    "$n+1$",
    "$2n$",
    "$n-1$",
    "$n$"
   ],
   "answer": 3,
   "explanation": "Existuje práve jeden polynóm stupňa nanajvýš $n$.",
   "source": "Prednáška 5"
  },
  {
   "id": "aproximacia-q02",
   "kind": "concept",
   "format": "single",
   "section": "lagrange",
   "points": 1,
   "prompt": "Akú hodnotu má bázový polynóm $g_i(x)$ v uzle $x_i$?",
   "options": [
    "$f(x_i)$",
    "$n$",
    "$1$",
    "$0$"
   ],
   "answer": 2,
   "explanation": "$g_i(x_i)=1$ a v ostatných uzloch $g_i(x_j)=0$.",
   "source": "Prednáška 5"
  },
  {
   "id": "aproximacia-q03",
   "kind": "calculation",
   "format": "numeric",
   "section": "lagrange",
   "points": 2,
   "prompt": "Uzly sú $[1,2]$ a $[3,6]$. Pomocou Lagrangeovho polynómu vypočítajte hodnotu v $x=2$.",
   "answer": 4,
   "tolerance": 0.0001,
   "explanation": "$L_1(2)=\\frac{2-3}{1-3}\\cdot 2+\\frac{2-1}{3-1}\\cdot 6=1+3=4$.",
   "source": "Prednáška 5"
  },
  {
   "id": "aproximacia-q04",
   "kind": "concept",
   "format": "single",
   "section": "inverzny",
   "points": 1,
   "prompt": "Čo platí o inverznom Lagrangeovom polynóme?",
   "options": [
    "Vznikne výmenou $x$ a $y$ a nie je inverznou funkciou k $L_n(x)$.",
    "Je presnou inverznou funkciou k $L_n(x)$.",
    "Je to derivácia $L_n(x)$.",
    "Nepoužíva hodnoty $y_i$."
   ],
   "answer": 0,
   "explanation": "Inverzná funkcia k polynómu zvyčajne nie je polynóm.",
   "source": "Prednáška 5"
  },
  {
   "id": "aproximacia-q05",
   "kind": "calculation",
   "format": "numeric",
   "section": "chyba",
   "points": 2,
   "prompt": "Uzly sú $x_0=0$ a $x_1=1$, $M_2=4$. Aká je horná hranica chyby interpolácie v bode $x=0{,}5$?",
   "answer": 0.5,
   "tolerance": 0.0001,
   "explanation": "$\\frac{M_2}{2!}|0{,}5\\cdot(-0{,}5)|=2\\cdot 0{,}25=0{,}5$.",
   "source": "Prednáška 5"
  },
  {
   "id": "aproximacia-q06",
   "kind": "concept",
   "format": "single",
   "section": "mns",
   "points": 1,
   "prompt": "Čo minimalizuje metóda najmenších štvorcov?",
   "options": [
    "Počet uzlových bodov.",
    "Stupeň polynómu.",
    "Súčet štvorcov odchýlok medzi aproximáciou a nameranými hodnotami.",
    "Súčet odchýlok bez umocnenia."
   ],
   "answer": 2,
   "explanation": "$S(a_0,a_1)=\\sum (a_0+a_1x_i-y_i)^2$.",
   "source": "Prednáška 5"
  },
  {
   "id": "aproximacia-q07",
   "kind": "concept",
   "format": "single",
   "section": "zovseobecnenie",
   "points": 1,
   "prompt": "Akú hodnotu dosadíme za $A$ po linearizácii $\\psi(x)=A e^{\\alpha x}$?",
   "options": [
    "$A=e^{a_1}$",
    "$A=e^{a_0}$",
    "$A=\\ln a_0$",
    "$A=a_0$"
   ],
   "answer": 1,
   "explanation": "$a_0=\\ln A$, teda $A=e^{a_0}$.",
   "source": "Prednáška 5"
  },
  {
   "id": "aproximacia-q08",
   "kind": "calculation",
   "format": "steps",
   "section": "mns",
   "points": 3,
   "prompt": "Pre body $(1,2)$, $(2,4)$, $(3,5)$ určte smernicu $a_1$ priamky MNŠ.",
   "answer": 1.5,
   "tolerance": 0.0005,
   "label": "a_1",
   "steps": [
    "$\\sum x_i=6$, $\\sum x_i^2=14$, $\\sum y_i=11$, $\\sum x_iy_i=25$.",
    {
     "text": "Sústava:",
     "tex": "\\begin{aligned}3a_0+6a_1&=11\\\\ 6a_0+14a_1&=25\\end{aligned}"
    },
    "$a_1=1{,}5$, $a_0\\approx 0{,}6667$."
   ],
   "explanation": "Riešime sústavu dvoch normálnych rovníc.",
   "source": "Prednáška 5"
  },
  {
   "id": "aproximacia-q09",
   "kind": "concept",
   "format": "multi",
   "section": "uvod",
   "points": 1,
   "prompt": "Ktoré tvrdenia sú pravdivé?",
   "options": [
    "Pre dané uzly existuje nekonečne veľa interpolačných polynómov stupňa nanajvýš $n$.",
    "MNŠ je základom regresnej analýzy.",
    "Priamka MNŠ nemusí prechádzať žiadnym nameraným bodom.",
    "Interpolačný polynóm prechádza uzlovými bodmi."
   ],
   "answer": [
    1,
    2,
    3
   ],
   "explanation": "Interpolácia a MNŠ používajú odlišné kritériá.",
   "source": "Prednáška 5"
  },
  {
   "id": "aproximacia-q10",
   "kind": "concept",
   "format": "single",
   "section": "lagrange",
   "points": 1,
   "prompt": "Ktorý vzorec je zapísaný vzťahom $$L_n(x) = \\sum_{i=0}^{n}\\left(\\prod_{j\\ne i}\\frac{x - x_j}{x_i - x_j}\\right)f(x_i)?$$",
   "options": [
    "Lagrangeov interpolačný polynóm (LIP) stupňa najviac $n$",
    "Aproximácia metódou najmenších štvorcov (MNŠ)",
    "Inverzný Lagrangeov interpolačný polynóm",
    "Simpsonovo pravidlo pre numerickú integráciu"
   ],
   "answer": 0,
   "explanation": "Každý bázový polynóm $l_i(x) = \\prod_{j\\ne i}\\frac{x-x_j}{x_i-x_j}$ nadobúda v uzle $x_i$ hodnotu $1$ a v ostatných uzloch $0$, takže $L_n(x)$ presne prechádza všetkými bodmi $[x_i, f(x_i)]$.",
   "source": "Prednáška 5 · Vzorce"
  },
  {
   "id": "aproximacia-q11",
   "kind": "concept",
   "format": "single",
   "section": "chyba",
   "points": 1,
   "prompt": "Čo vyjadruje nerovnosť $$|f(x) - L_n(x)| \\le \\frac{M_{n+1}}{(n+1)!}\\left|\\prod_{i=0}^{n}(x - x_i)\\right|,$$ kde $M_{n+1} = \\max|f^{(n+1)}(\\xi)|$?",
   "options": [
    "Horný odhad chyby Lagrangeovej interpolácie v bode $x$",
    "Odhad chyby Simpsonovho pravidla",
    "Odhad reziduálneho súčtu štvorcov v MNŠ",
    "Odhad chyby Newtonovej metódy"
   ],
   "answer": 0,
   "explanation": "Ide o **odhad chyby interpolácie** polynómom stupňa $n$: v uzloch $x_i$ je súčin $\\prod(x-x_i)=0$, teda chyba interpolácie v uzloch je nulová.",
   "source": "Prednáška 5 · Vzorce"
  },
  {
   "id": "aproximacia-q12",
   "kind": "concept",
   "format": "single",
   "section": "mns",
   "points": 1,
   "prompt": "Ako sa nazýva sústava rovníc $$\\begin{aligned} a_0(n+1) + a_1\\sum x_i &= \\sum y_i\\\\ a_0\\sum x_i + a_1\\sum x_i^2 &= \\sum x_i y_i \\end{aligned}$$ pre lineárnu aproximáciu $y = a_0 + a_1 x$?",
   "options": [
    "Normálne rovnice metódy najmenších štvorcov (MNŠ)",
    "Lagrangeove interpolačné rovnice",
    "Fourierove podmienky konvergencie",
    "Newtonove-Cotesove kvadratúrne rovnice"
   ],
   "answer": 0,
   "explanation": "Položením parciálnych derivácií súčtu štvorcov odchýlok $\\Phi(a_0, a_1) = \\sum(y_i - a_0 - a_1 x_i)^2$ rovných nule dostaneme **normálne rovnice MNŠ**.",
   "source": "Prednáška 5 · Vzorce"
  },
  {
   "id": "aproximacia-q13",
   "kind": "concept",
   "format": "single",
   "section": "inverzny",
   "points": 1,
   "prompt": "Na čo slúži vzorec $$L_n^{-1}(y) = \\sum_{i=0}^{n}\\left(\\prod_{j\\ne i}\\frac{y - y_j}{y_i - y_j}\\right)x_i?$$",
   "options": [
    "Inverzná Lagrangeova interpolácia (nájdenie $x$ pre zadanú hodnotu $y$, napr. koreňa $y = 0$)",
    "Linearizácia exponenciálneho modelu v MNŠ",
    "Výpočet derivácie interpolačného polynómu",
    "Priama Lagrangeova interpolácia hodnoty $y = f(x)$"
   ],
   "answer": 0,
   "explanation": "Výmenou úloh premenných $x$ a $y$ dostávame **inverzný Lagrangeov polynóm**, ktorým možno odhadnúť argument $x$ pre danú funkčnú hodnotu $y$ (ak je $f$ rýdzo monotónna).",
   "source": "Prednáška 5 · Vzorce"
  },
  {
   "id": "aproximacia-q14",
   "kind": "calculation",
   "format": "single",
   "section": "lagrange",
   "points": 2,
   "prompt": "Ktorý Lagrangeov interpolačný polynóm $L_3(x)$ zodpovedá tabuľke bodov $(0, 1)$, $(1, 6)$, $(2, 15)$, $(3, 28)$?",
   "options": [
    "$L_3(x) = 2x^2 + 3x + 1$",
    "$L_3(x) = x^3 + 2x^2 + 2x + 1$",
    "$L_3(x) = 3x^2 + 2x + 1$",
    "$L_3(x) = 2x^2 + 4x + 1$"
   ],
   "answer": 0,
   "explanation": "Priame overenie v uzloch: pre $2x^2 + 3x + 1$ platí $x=0\\to 1$, $x=1\\to 6$, $x=2\\to 15$, $x=3\\to 28$. Keďže interpolačný polynóm stupňa $\\le 3$ je jednoznačný, člen s $x^3$ má koeficient $0$.",
   "source": "Cvičenie C-04 (LIP 01)"
  },
  {
   "id": "aproximacia-q15",
   "kind": "calculation",
   "format": "steps",
   "section": "lagrange",
   "points": 3,
   "prompt": "Funkcia $f$ je daná tabuľkou bodov $(-2, 40)$, $(-1, -7)$, $(1, -11)$, $(3, -55)$, $(5, 5)$. Vypočítajte hodnotu Lagrangeovho interpolačného polynómu $L_4(x)$ v bode $x_0 = 0$.",
   "answer": -10,
   "tolerance": 0.01,
   "label": "L_4(0)",
   "steps": [
    "Bázové polynómy v bode $x = 0$:",
    "$l_0(0) = \\frac{1\\cdot(-1)\\cdot(-3)\\cdot(-5)}{(-1)(-3)(-5)(-7)} = \\frac{15}{105} = \\frac{1}{7}$, $l_1(0) = \\frac{2\\cdot(-1)\\cdot(-3)\\cdot(-5)}{1\\cdot(-2)(-4)(-6)} = \\frac{30}{-48} = -\\frac{5}{8}$.",
    "$l_2(0) = \\frac{2\\cdot 1\\cdot(-3)\\cdot(-5)}{3\\cdot 2\\cdot(-2)(-4)} = \\frac{30}{48} = \\frac{5}{8}$, $l_3(0) = \\frac{2\\cdot 1\\cdot(-1)\\cdot(-5)}{5\\cdot 4\\cdot 2\\cdot(-2)} = -\\frac{1}{8}$, $l_4(0) = \\frac{2\\cdot 1\\cdot(-1)\\cdot(-3)}{7\\cdot 6\\cdot 4\\cdot 2} = \\frac{1}{56}$.",
    {
     "text": "Súčet $L_4(0) = \\sum y_i l_i(0)$:",
     "tex": "L_4(0) = 40\\cdot\\frac{1}{7} + (-7)\\left(-\\frac{5}{8}\\right) + (-11)\\cdot\\frac{5}{8} + (-55)\\left(-\\frac{1}{8}\\right) + 5\\cdot\\frac{1}{56} = -10"
    }
   ],
   "explanation": "Presný interpolačný polynóm je $L_4(x) = x^4 - 5x^3 + 3x - 10$, takže $L_4(0) = -10$.",
   "source": "Cvičenie C-04 (LIP 02)"
  },
  {
   "id": "aproximacia-q16",
   "kind": "calculation",
   "format": "numeric",
   "section": "mns",
   "points": 2,
   "prompt": "Metódou najmenších štvorcov aproximujeme merania $(0, 1)$, $(1, 6)$, $(2, 15)$, $(3, 28)$ kvadratickou funkciou $f(x) = ax^2 + bx + c$. Aký je koeficient $a$?",
   "answer": 2,
   "tolerance": 0.01,
   "label": "a",
   "explanation": "Sústava normálnych rovníc je $\\begin{pmatrix}98 & 36 & 14\\\\36 & 14 & 6\\\\14 & 6 & 4\\end{pmatrix}\\begin{pmatrix}a\\\\b\\\\c\\end{pmatrix} = \\begin{pmatrix}318\\\\120\\\\50\\end{pmatrix}$, ktorej riešením je $(a, b, c) = (2, 3, 1)$.",
   "source": "Cvičenie C-04 (MNŠ 01)"
  },
  {
   "id": "aproximacia-q17",
   "kind": "calculation",
   "format": "steps",
   "section": "zovseobecnenie",
   "points": 3,
   "prompt": "Pre funkciu $g(x) = d\\sin(x) + e\\ln(x)$ aproximujúcu merania v bodoch $x = 1;\\, 1{,}5;\\, 2;\\, 2{,}5$ vedie MNŠ na normálnu sústavu $2{,}8881\\,d + 1{,}5831\\,e = 1{,}8302$ a $1{,}5831\\,d + 1{,}4844\\,e = 1{,}4348$. Vypočítajte koeficient $e$ (na 2 desatinné miesta).",
   "answer": 0.7,
   "tolerance": 0.01,
   "label": "e",
   "steps": [
    "Determinant sústavy: $D = 2{,}8881\\cdot 1{,}4844 - 1{,}5831^2 \\approx 4{,}2871 - 2{,}5062 = 1{,}7809$.",
    "Determinant pre $e$: $D_e = 2{,}8881\\cdot 1{,}4348 - 1{,}5831\\cdot 1{,}8302 \\approx 4{,}1438 - 2{,}8974 = 1{,}2465$.",
    {
     "text": "Riešenie:",
     "tex": "e = \\frac{D_e}{D} \\approx \\frac{1{,}2465}{1{,}7809} \\approx 0{,}70"
    }
   ],
   "explanation": "Riešením normálnej sústavy $2\\times 2$ dostaneme $(d, e) = (0{,}25;\\, 0{,}70)$.",
   "source": "Cvičenie C-04 (MNŠ 02)"
  },
  {
   "id": "aproximacia-q18",
   "kind": "calculation",
   "format": "steps",
   "section": "mns",
   "points": 3,
   "prompt": "Pre 10 meraní $x_i = 1, 2, \\dots, 10$ s hodnotami $\\sum x_i = 55$, $\\sum x_i^2 = 385$, $\\sum y_i = 28{,}7$ a $\\sum x_i y_i = 197{,}8$ určte smernicu $a_1$ lineárnej aproximácie $y = a_0 + a_1 x$ pomocou MNŠ (na 4 desatinné miesta).",
   "answer": 0.4842,
   "tolerance": 0.002,
   "label": "a_1",
   "steps": [
    "Normálne rovnice: $10 a_0 + 55 a_1 = 28{,}7$ a $55 a_0 + 385 a_1 = 197{,}8$.",
    "Z prvej rovnice: $a_0 = 2{,}87 - 5{,}5 a_1$. Dosadíme do druhej:",
    {
     "text": "Vyriešime pre $a_1$:",
     "tex": "55(2{,}87 - 5{,}5 a_1) + 385 a_1 = 197{,}8 \\implies 82{,}5\\,a_1 = 39{,}95 \\implies a_1 = \\frac{39{,}95}{82{,}5} \\approx 0{,}4842"
    }
   ],
   "explanation": "Riešenie normálnej sústavy je $a_1 \\approx 0{,}4842$ a $a_0 = 2{,}87 - 5{,}5\\cdot 0{,}4842 \\approx 0{,}2067$.",
   "source": "Cvičenie C-04 (MNŠ 03)"
  }
 ]
});
