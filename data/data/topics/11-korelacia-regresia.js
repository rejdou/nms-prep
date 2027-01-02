// Prednáška 11: Korelačná a regresná analýza
NMSContent.addTopic({
 "id": "korelacia-regresia",
 "order": 11,
 "title": "Korelačná a regresná analýza",
 "shortTitle": "Korelácia a regresia",
 "part": "statistika",
 "source": "Prednáška 11 · Š. Berežný, J. Valiska · NMPaŠ, TUKE FEI (28 snímok)",
 "theory": [
  {
   "type": "text",
   "text": "Kovariancia, Pearsonov, Spearmanov a Kendallov koeficient, lineárna a nelineárna regresia a koeficient determinácie."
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
    "Medzi dvoma náhodnými premennými môže byť funkčná závislosť, stochastická závislosť alebo žiadna závislosť.",
    "**Korelačná analýza** skúma mieru (tesnosť) závislosti.",
    "**Regresná analýza** skúma tvar závislosti.",
    "Dáta sú usporiadané dvojice $(x_i,y_i)$; poradie v rámci dvojíc nemožno meniť."
   ]
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "Nezávislé premenné majú $\\rho=0$, ale $\\rho=0$ ešte neznamená nezávislosť. Výnimkou je dvojrozmerné normálne rozdelenie."
    }
   ]
  },
  {
   "type": "heading",
   "id": "kovariancia",
   "text": "Kovariancia",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Kovariancia",
   "blocks": [
    {
     "type": "math",
     "tex": "\\operatorname{cov}(X,Y)=E(XY)-E(X)E(Y)"
    },
    {
     "type": "math",
     "tex": "kv_{x,y}=\\frac1n\\sum_{i=1}^{n}(x_i-\\bar x)(y_i-\\bar y)"
    },
    {
     "type": "math",
     "tex": "kv^\\star_{x,y}=\\frac1{n-1}\\sum_{i=1}^{n}(x_i-\\bar x)(y_i-\\bar y)=\\frac{n}{n-1}kv_{x,y}"
    }
   ],
   "legend": "$kv^\\star_{x,y}$ je výberová kovariancia, bodový odhad $\\operatorname{cov}(X,Y)$."
  },
  {
   "type": "heading",
   "id": "pearson",
   "text": "Pearsonov korelačný koeficient",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Korelačný koeficient",
   "blocks": [
    {
     "type": "math",
     "tex": "\\rho(X,Y)=\\frac{\\operatorname{cov}(X,Y)}{\\sqrt{D(X)D(Y)}}"
    },
    {
     "type": "math",
     "tex": "r_{x,y}=\\frac{kv_{x,y}}{s_xs_y}=\\frac{kv^\\star_{x,y}}{s^\\star_xs^\\star_y}"
    }
   ],
   "legend": "$s_x,s_y$ sú smerodajné odchýlky (delené $n$), $s^\\star_x,s^\\star_y$ výberové (delené $n-1$)."
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "$-1\\le r\\le 1$; pri $|r|=1$ ležia všetky body na priamke.",
    "$r>0$ kladná, $r<0$ záporná asociácia, $r=0$ nekorelované.",
    "Meria iba silu lineárneho vzťahu.",
    "Nezávisí od jednotiek merania ani od zámeny $X$ a $Y$.",
    "Je citlivý na odľahlé hodnoty.",
    "Korelácia nedokazuje príčinnú súvislosť."
   ]
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "11.1 · Výška a hmotnosť študentov",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Pre nameranú výšku a hmotnosť desiatich študentov vypočítajte kovarianciu a Pearsonov korelačný koeficient."
    },
    {
     "type": "table",
     "columns": [
      "$i$",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10"
     ],
     "rows": [
      [
       "výška",
       "187",
       "170",
       "180",
       "184",
       "178",
       "180",
       "172",
       "176",
       "186",
       "177"
      ],
      [
       "hmotnosť",
       "72",
       "60",
       "73",
       "74",
       "72",
       "70",
       "62",
       "70",
       "80",
       "67"
      ]
     ]
    },
    {
     "type": "text",
     "text": "*Zdroj: Prednáška 11, snímka 11*"
    }
   ],
   "steps": [
    "$\\bar x=179$, $\\bar y=70$.",
    "$kv_{x,y}=25{,}9$, $kv^\\star_{x,y}\\approx 28{,}7778$.",
    "$s_x\\approx 5{,}3292$, $s_y\\approx 5{,}5317$.",
    "$r_{x,y}\\approx 0{,}8786$."
   ],
   "result": "$r\\approx 0{,}8786$ – silná kladná lineárna závislosť."
  },
  {
   "type": "heading",
   "id": "spearman",
   "text": "Spearmanov poradový koeficient",
   "level": 2
  },
  {
   "type": "text",
   "text": "Používa sa, keď nemožno predpokladať linearitu alebo normálne rozdelenie."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Spearmanov koeficient",
   "tex": "r_s=1-\\frac{6\\sum_{i=1}^{n}D_i^2}{n(n^2-1)}",
   "legend": "$D_i=I_{x,i}-I_{y,i}$ – rozdiel poradí. Zhodným hodnotám priradíme priemerné poradie. Rovnakých hodnôt nemá byť viac ako $\\frac15$."
  },
  {
   "type": "text",
   "text": "$r_s=\\pm 1$ znamená, že body ležia na rastúcej, resp. klesajúcej funkcii."
  },
  {
   "type": "heading",
   "id": "kendall",
   "text": "Kendallov poradový koeficient",
   "level": 2
  },
  {
   "type": "text",
   "text": "Dvojice usporiadame podľa $x$. **Konkordancia**: $y_j>y_i$ pre $j>i$; **diskordancia**: $y_j<y_i$."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Kendallovo tau",
   "tex": "t_k=\\frac{S}{D}=\\frac{P-Q}{\\frac{n(n-1)}{2}}",
   "legend": "$P$ – počet konkordancií, $Q$ – počet diskordancií, $S=P-Q$."
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "Snímka 19 tvrdí, že pri $\\tau_k=p$ je pravdepodobnosť zhodného usporiadania $p$. Presne platí $\\tau_k=P(\\text{konkordancia})-P(\\text{diskordancia})$, takže pravdepodobnosť konkordancie je $\\frac{1+\\tau_k}{2}$."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "11.2 · Poradové koeficienty",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Pre dvojice $(1,2)$, $(2,1)$, $(3,4)$, $(4,3)$, $(5,5)$ vypočítajte $r_s$ a $t_k$."
    },
    {
     "type": "text",
     "text": "*Zdroj: Vlastný príklad podľa prednášky 11*"
    }
   ],
   "steps": [
    "$I_x=(1,2,3,4,5)$, $I_y=(2,1,4,3,5)$, $\\sum D_i^2=4$.",
    "$r_s=1-\\frac{6\\cdot 4}{5\\cdot 24}=0{,}8$.",
    "$P=8$, $Q=2$, $D=10$, $t_k=0{,}6$."
   ],
   "result": "$r_s=0{,}8$, $t_k=0{,}6$."
  },
  {
   "type": "heading",
   "id": "regresia",
   "text": "Regresný model",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Regresná funkcia",
   "blocks": [
    {
     "type": "text",
     "text": "Podmienená stredná hodnota $E(Y\\mid X=x)=\\varphi(x;\\alpha_0,\\dots,\\alpha_k)$. Parametre $\\alpha_i$ sú regresné koeficienty."
    }
   ]
  },
  {
   "type": "text",
   "text": "V lineárnom prípade $\\varphi=\\sum_{i=0}^{k}\\alpha_i\\varphi_i(x)$, napr. priamka $\\alpha_0+\\alpha_1x$ alebo parabola $\\alpha_0+\\alpha_1x+\\alpha_2x^2$."
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Predpoklady regresného modelu",
   "blocks": [
    {
     "type": "list",
     "ordered": false,
     "items": [
      "$x$ je pevná premenná.",
      "Matica $A=(\\varphi_i(x_j))$ má hodnosť $k+1$ a $k+1<n$.",
      "$E(Y_i)=\\varphi(x_i)$.",
      "$D(Y_i)=\\sigma^2>0$ pre všetky $i$.",
      "$\\operatorname{cov}(Y_i,Y_j)=0$ pre $i\\ne j$."
     ]
    }
   ]
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Odhad koeficientov metódou najmenších štvorcov",
   "tex": "\\vec a=(AA^\\top)^{-1}A\\vec y",
   "legend": "Riadky matice $A$ zodpovedajú funkciám $\\varphi_0,\\dots,\\varphi_k$, stĺpce pozorovaniam."
  },
  {
   "type": "heading",
   "id": "linearna",
   "text": "Lineárna regresia",
   "level": 2
  },
  {
   "type": "text",
   "text": "Model $y_i=\\alpha_0+\\alpha_1x_i+\\varepsilon_i$, kde $\\varepsilon_i\\sim N(0,\\sigma^2)$. Odhad priamky je $\\hat Y=a_0+a_1x$."
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "Na snímke 25 je $\\varepsilon_i\\sim N(0,1)$. Podľa predpokladov modelu má chyba rozptyl $\\sigma^2$, teda $N(0,\\sigma^2)$."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Koeficienty regresnej priamky",
   "tex": "a_1=\\frac{kv_{x,y}}{s_x^2},\\qquad a_0=\\bar y-a_1\\bar x"
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Koeficient determinácie",
   "tex": "R^2=\\frac{SSR}{SST}=1-\\frac{SSE}{SST}",
   "legend": "$SST=\\sum(y_i-\\bar y)^2$ – celkový súčet štvorcov; $SSR=\\sum(\\hat Y_i-\\bar y)^2$ – súčet štvorcov modelu; $SSE=\\sum(y_i-\\hat Y_i)^2$ – reziduálny súčet štvorcov; $0\\le R^2\\le 1$; pre priamku $R^2=r^2$."
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "11.3 · Regresná priamka",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Pre dané dvojice určte korelačný koeficient, regresnú priamku a koeficient determinácie."
    },
    {
     "type": "table",
     "columns": [
      "$i$",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10"
     ],
     "rows": [
      [
       "$x$",
       "27",
       "61",
       "37",
       "23",
       "46",
       "58",
       "29",
       "36",
       "64",
       "40"
      ],
      [
       "$y$",
       "15",
       "6",
       "10",
       "18",
       "9",
       "7",
       "14",
       "11",
       "5",
       "8"
      ]
     ]
    },
    {
     "type": "text",
     "text": "*Zdroj: Cvičenie C-11, úloha 1*"
    }
   ],
   "steps": [
    "$\\bar x=42{,}1$, $\\bar y=10{,}3$, $kv_{x,y}=-51{,}93$.",
    "$r\\approx -0{,}9325$, $r_s\\approx -0{,}9879$, $t_k\\approx -0{,}9556$.",
    "$a_1\\approx -0{,}2681$, $a_0\\approx 21{,}5874$.",
    "$R^2\\approx 0{,}8696$."
   ],
   "result": "$\\hat Y=21{,}5874-0{,}2681x$, $R^2\\approx 0{,}8696$."
  },
  {
   "type": "heading",
   "id": "nelinearna",
   "text": "Nelineárna regresia",
   "level": 2
  },
  {
   "type": "table",
   "columns": [
    "Model",
    "Tvar",
    "Transformácia"
   ],
   "rows": [
    [
     "polynomická",
     "$\\varphi(x)=\\sum_{i=0}^{k}a_ix^i$",
     "$\\varphi_i(x)=x^i$"
    ],
    [
     "hyperbolická 1. druhu",
     "$y=a+\\frac bx$",
     "$(x_i,y_i)\\to\\left(\\frac1{x_i},y_i\\right)$"
    ],
    [
     "hyperbolická 2. druhu",
     "$y=\\frac1{a+bx}$",
     "$(x_i,y_i)\\to\\left(x_i,\\frac1{y_i}\\right)$"
    ],
    [
     "exponenciálna",
     "$y=A\\cdot B^x$",
     "$\\ln y=\\ln A+x\\ln B$, $A=e^{a_0}$, $B=e^{a_1}$"
    ]
   ]
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "Na snímke 27 je $\\ln y=\\ln A+\\ln Bx$ a $a_1=\\ln Bx$. Správne je $\\ln y=\\ln A+x\\ln B$ a $a_1=\\ln B$."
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
      "Pearson meria lineárnu závislosť, Spearman a Kendall poradovú.",
      "Regresné koeficienty odhadujeme MNŠ.",
      "$R^2=1-SSE/SST$.",
      "Nelineárne modely linearizujeme vhodnou substitúciou."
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
    "$n$ – počet dvojíc $(x_i,y_i)$",
    "$i$ – index dvojice, $i=1,\\dots,n$",
    "$x_i$, $y_i$ – hodnoty prvej a druhej premennej v $i$-tej dvojici",
    "$\\bar x$, $\\bar y$ – aritmetické priemery hodnôt $x_i$ a $y_i$",
    "$kv_{x,y}$ (kovariancia) – miera spoločnej variability $x$ a $y$, delená $n$",
    "$kv^\\star_{x,y}$ (výberová kovariancia) – kovariancia delená $n-1$, bodový odhad $\\operatorname{cov}(X,Y)$",
    "$r_{x,y}$ (Pearsonov korelačný koeficient) – miera sily lineárnej závislosti medzi $x$ a $y$",
    "$s_x$, $s_y$ (smerodajné odchýlky) – smerodajné odchýlky hodnôt $x$ a $y$, delené $n$",
    "$s_x^2$ – rozptyl hodnôt $x$, delený $n$",
    "$r_s$ (Spearmanov poradový koeficient) – korelačný koeficient vypočítaný z poradí",
    "$D_i$ – rozdiel poradí $i$-tej dvojice, $D_i=I_{x,i}-I_{y,i}$",
    "$t_k$ (Kendallov poradový koeficient) – korelačný koeficient založený na konkordanciách a diskordanciách",
    "$P$ – počet konkordancií, teda dvojíc dvojíc, ktoré sú usporiadané zhodne",
    "$Q$ – počet diskordancií, teda dvojíc dvojíc, ktoré sú usporiadané opačne",
    "$\\vec a$ (vektor odhadov regresných koeficientov) – odhady koeficientov regresnej funkcie získané metódou najmenších štvorcov",
    "$A$ (matica plánu) – matica s prvkami $\\varphi_i(x_j)$; jej riadky zodpovedajú funkciám $\\varphi_0,\\dots,\\varphi_k$ a stĺpce pozorovaniam",
    "$A^\\top$ (transponovaná matica) – matica $A$ s vymenenými riadkami a stĺpcami",
    "$\\vec y$ – vektor nameraných hodnôt $y_i$",
    "$a_0$, $a_1$ – odhady koeficientov regresnej priamky $\\hat Y=a_0+a_1x$; $a_0$ je posun, $a_1$ smernica",
    "$R^2$ (koeficient determinácie) – podiel variability $y$, ktorý vysvetľuje regresný model; pre priamku $R^2=r^2$",
    "$SSE$ (reziduálny súčet štvorcov) – $\\sum(y_i-\\hat Y_i)^2$, súčet štvorcov odchýlok nameraných hodnôt od modelu",
    "$SST$ (celkový súčet štvorcov) – $\\sum(y_i-\\bar y)^2$, súčet štvorcov odchýlok nameraných hodnôt od priemeru"
   ]
  }
 ],
 "formulaSheet": [
  {
   "name": "Kovariancia",
   "tex": "kv_{x,y}=\\frac1n\\sum(x_i-\\bar x)(y_i-\\bar y)"
  },
  {
   "name": "Výberová kovariancia",
   "tex": "kv^\\star_{x,y}=\\frac{n}{n-1}kv_{x,y}"
  },
  {
   "name": "Pearson",
   "tex": "r_{x,y}=\\frac{kv_{x,y}}{s_xs_y}"
  },
  {
   "name": "Spearman",
   "tex": "r_s=1-\\frac{6\\sum D_i^2}{n(n^2-1)}"
  },
  {
   "name": "Kendall",
   "tex": "t_k=\\frac{P-Q}{n(n-1)/2}"
  },
  {
   "name": "Odhad regresných koeficientov",
   "tex": "\\vec a=(AA^\\top)^{-1}A\\vec y"
  },
  {
   "name": "Regresná priamka",
   "tex": "a_1=\\frac{kv_{x,y}}{s_x^2},\\quad a_0=\\bar y-a_1\\bar x"
  },
  {
   "name": "Koeficient determinácie",
   "tex": "R^2=1-\\frac{SSE}{SST}"
  }
 ],
 "questions": [
  {
   "id": "korelacia-regresia-q01",
   "kind": "concept",
   "format": "single",
   "section": "pojmy",
   "points": 1,
   "prompt": "Čím sa zaoberá regresná analýza?",
   "options": [
    "Iba mierou závislosti.",
    "Testovaním rozptylov.",
    "Triedením do tried.",
    "Tvarom závislosti premenných."
   ],
   "answer": 3,
   "explanation": "Korelačná analýza skúma mieru, regresná tvar závislosti.",
   "source": "Prednáška 11"
  },
  {
   "id": "korelacia-regresia-q02",
   "kind": "calculation",
   "format": "numeric",
   "section": "pearson",
   "points": 2,
   "prompt": "$kv_{x,y}=6$, $s_x=2$, $s_y=4$. Vypočítajte $r_{x,y}$.",
   "answer": 0.75,
   "tolerance": 0.0001,
   "explanation": "$r=6/(2\\cdot 4)=0{,}75$.",
   "source": "Prednáška 11"
  },
  {
   "id": "korelacia-regresia-q03",
   "kind": "calculation",
   "format": "numeric",
   "section": "kovariancia",
   "points": 2,
   "prompt": "$n=5$, $kv_{x,y}=8$. Aká je výberová kovariancia $kv^\\star_{x,y}$?",
   "answer": 10,
   "tolerance": 0.0001,
   "explanation": "$\\frac54\\cdot 8=10$.",
   "source": "Prednáška 11"
  },
  {
   "id": "korelacia-regresia-q04",
   "kind": "concept",
   "format": "multi",
   "section": "pearson",
   "points": 1,
   "prompt": "Ktoré tvrdenia o Pearsonovom koeficiente sú pravdivé?",
   "options": [
    "Je citlivý na odľahlé hodnoty.",
    "Meria silu lineárneho vzťahu.",
    "Dokazuje príčinnú súvislosť.",
    "Nezávisí od jednotiek merania.",
    "$r=0$ vždy znamená nezávislosť."
   ],
   "answer": [
    0,
    1,
    3
   ],
   "explanation": "Korelácia nie je kauzalita.",
   "source": "Prednáška 11"
  },
  {
   "id": "korelacia-regresia-q05",
   "kind": "calculation",
   "format": "numeric",
   "section": "spearman",
   "points": 2,
   "prompt": "$n=5$, $\\sum D_i^2=10$. Vypočítajte Spearmanov koeficient.",
   "answer": 0.5,
   "tolerance": 0.0001,
   "explanation": "$r_s=1-\\frac{60}{120}=0{,}5$.",
   "source": "Prednáška 11"
  },
  {
   "id": "korelacia-regresia-q06",
   "kind": "calculation",
   "format": "numeric",
   "section": "kendall",
   "points": 2,
   "prompt": "$n=6$, $P=12$, $Q=3$. Vypočítajte Kendallov koeficient.",
   "answer": 0.6,
   "tolerance": 0.0001,
   "explanation": "$t_k=\\frac{9}{15}=0{,}6$.",
   "source": "Prednáška 11"
  },
  {
   "id": "korelacia-regresia-q07",
   "kind": "concept",
   "format": "single",
   "section": "spearman",
   "points": 1,
   "prompt": "Ako priradíme poradie dvom zhodným hodnotám na miestach 3 a 4?",
   "options": [
    "Obom 4.",
    "Obom $3{,}5$.",
    "Prvej 3 a druhej 4.",
    "Obom 3."
   ],
   "answer": 1,
   "explanation": "Použije sa priemerné poradie.",
   "source": "Prednáška 11"
  },
  {
   "id": "korelacia-regresia-q08",
   "kind": "calculation",
   "format": "numeric",
   "section": "linearna",
   "points": 2,
   "prompt": "$SST=200$, $SSE=50$. Vypočítajte $R^2$.",
   "answer": 0.75,
   "tolerance": 0.0001,
   "explanation": "$R^2=1-\\frac{50}{200}=0{,}75$.",
   "source": "Prednáška 11"
  },
  {
   "id": "korelacia-regresia-q09",
   "kind": "concept",
   "format": "single",
   "section": "nelinearna",
   "points": 1,
   "prompt": "Akú transformáciu použijeme pre $y=\\frac1{a+bx}$?",
   "options": [
    "$(x_i,y_i)\\to\\left(\\frac1{x_i},y_i\\right)$",
    "$(x_i,y_i)\\to(x_i,\\ln y_i)$",
    "$(x_i,y_i)\\to(x_i^2,y_i)$",
    "$(x_i,y_i)\\to\\left(x_i,\\frac1{y_i}\\right)$"
   ],
   "answer": 3,
   "explanation": "$\\frac1y=a+bx$.",
   "source": "Prednáška 11"
  },
  {
   "id": "korelacia-regresia-q10",
   "kind": "concept",
   "format": "multi",
   "section": "regresia",
   "points": 1,
   "prompt": "Ktoré sú predpoklady regresného modelu?",
   "options": [
    "$Y_i$ sú nekorelované.",
    "$k+1<n$.",
    "$Y_i$ majú rovnaký rozptyl $\\sigma^2$.",
    "Rozptyl $Y_i$ rastie s $x_i$."
   ],
   "answer": [
    0,
    1,
    2
   ],
   "explanation": "Model predpokladá konštantný rozptyl a nekorelované pozorovania.",
   "source": "Prednáška 11"
  },
  {
   "id": "korelacia-regresia-q11",
   "kind": "calculation",
   "format": "steps",
   "section": "linearna",
   "points": 3,
   "prompt": "Pre $x=(1,2,3,4,5)$ a $y=(2,4,5,4,5)$ vypočítajte smernicu $a_1$ regresnej priamky.",
   "answer": 0.6,
   "tolerance": 0.0001,
   "label": "a_1",
   "steps": [
    "$\\bar x=3$, $\\bar y=4$.",
    "$kv_{x,y}=1{,}2$, $s_x^2=2$.",
    "$a_1=0{,}6$, $a_0=2{,}2$."
   ],
   "explanation": "$a_1=kv_{x,y}/s_x^2$.",
   "source": "Prednáška 11"
  },
  {
   "id": "korelacia-regresia-q12",
   "kind": "concept",
   "format": "single",
   "section": "kovariancia",
   "points": 1,
   "prompt": "Ktorú veličinu definuje vzorec $$kv_{x,y} = \\frac{1}{n}\\sum_{i=1}^{n}(x_i - \\bar{x})(y_i - \\bar{y})?$$",
   "options": [
    "Kovarianciu veličín $X$ a $Y$",
    "Pearsonov korelačný koeficient",
    "Koeficient determinácie $R^2$",
    "Reziduálny súčet štvorcov $SSE$"
   ],
   "answer": 0,
   "explanation": "Priemer súčinov odchýlok od priemerov je **kovariancia** $kv_{x,y}$ (jej znamienko určuje, či ide o priamu alebo nepriamu lineárnu závislosť).",
   "source": "Prednáška 11 · Vzorce"
  },
  {
   "id": "korelacia-regresia-q13",
   "kind": "concept",
   "format": "single",
   "section": "pearson",
   "points": 1,
   "prompt": "Čo počíta vzorec $$r_{x,y} = \\frac{kv_{x,y}}{s_x\\,s_y}?$$",
   "options": [
    "Pearsonov korelačný koeficient (miera sily a smeru **lineárnej** závislosti)",
    "Smernicu regresnej priamky $a_1$",
    "Spearmanov poradový korelačný koeficient $r_s$",
    "Kendallov korelačný koeficient $t_k$"
   ],
   "answer": 0,
   "explanation": "Normovaním kovariancie súčinom smerodajných odchýlok $s_x s_y$ dostaneme bezrozmerný **Pearsonov korelačný koeficient** $r_{x,y} \\in \\langle -1, 1\\rangle$. (Pozor: smernica priamky $a_1 = kv_{x,y}/s_x^2$ má v menovateli $s_x^2$!)",
   "source": "Prednáška 11 · Vzorce"
  },
  {
   "id": "korelacia-regresia-q14",
   "kind": "concept",
   "format": "single",
   "section": "spearman",
   "points": 1,
   "prompt": "Ktorý korelačný koeficient je zapísaný vzorcom $$r_s = 1 - \\frac{6\\sum_{i=1}^{n} D_i^2}{n(n^2 - 1)}, \\quad D_i = I_{x,i} - I_{y,i}?$$",
   "options": [
    "Spearmanov poradový korelačný koeficient",
    "Kendallov korelačný koeficient",
    "Pearsonov korelačný koeficient",
    "Koeficient determinácie $R^2$"
   ],
   "answer": 0,
   "explanation": "Rozdiely poradí $D_i$ a faktor $6 / [n(n^2-1)]$ jednoznačne definujú **Spearmanov poradový korelačný koeficient** $r_s$.",
   "source": "Prednáška 11 · Vzorce"
  },
  {
   "id": "korelacia-regresia-q15",
   "kind": "concept",
   "format": "single",
   "section": "kendall",
   "points": 1,
   "prompt": "Ktorý koeficient vyjadruje vzorec $$t_k = \\frac{P - Q}{\\frac{n(n - 1)}{2}},$$ kde $P$ je počet súhlasných a $Q$ počet nesúhlasných dvojíc?",
   "options": [
    "Kendallov korelačný koeficient",
    "Spearmanov poradový korelačný koeficient",
    "Pearsonov korelačný koeficient",
    "Koeficient šikmosti"
   ],
   "answer": 0,
   "explanation": "Porovnávanie počtu súhlasných ($P$) a nesúhlasných ($Q$) dvojíc z celkového počtu $\\binom{n}{2} = \\frac{n(n-1)}{2}$ dvojíc definuje **Kendallov koeficient** $t_k$.",
   "source": "Prednáška 11 · Vzorce"
  },
  {
   "id": "korelacia-regresia-q16",
   "kind": "concept",
   "format": "single",
   "section": "regresia",
   "points": 1,
   "prompt": "Čo vyjadruje vzorec $$R^2 = 1 - \\frac{SSE}{SST}$$ v regresnej analýze?",
   "options": [
    "Koeficient determinácie (podiel variability $Y$ vysvetlený regresným modelom)",
    "Pearsonov korelačný koeficient (vrátane znamienka závislosti)",
    "Výberovú kovarianciu",
    "Odhad smerodajnej odchýlky rezíduí"
   ],
   "answer": 0,
   "explanation": "**Koeficient determinácie** $R^2 \\in \\langle 0, 1\\rangle$ udáva, akú časť celkovej variability $SST$ dokáže model vysvetliť ($1 - SSE/SST = SSR/SST$). Pre lineárny model platí $R^2 = r^2$.",
   "source": "Prednáška 11 · Vzorce"
  },
  {
   "id": "korelacia-regresia-q17",
   "kind": "calculation",
   "format": "numeric",
   "section": "linearna",
   "points": 2,
   "prompt": "V úlohe 01 (vek pracovníka $X$ vs. dni absencie $Y$, $n=10$) vyšiel Pearsonov korelačný koeficient $r = -0{,}9325$ a regresná priamka $\\hat{y} = 21{,}5874 - 0{,}2681x$. Koľko percent variability absencií vysvetľuje tento lineárny model ($100\\cdot R^2$)? Zadajte v percentách na 2 desatinné miesta.",
   "answer": 86.96,
   "tolerance": 0.1,
   "unit": "%",
   "label": "R^2",
   "explanation": "Pre lineárnu regresiu platí $R^2 = r^2 = (-0{,}9325)^2 \\approx 0{,}8696$, teda model vysvetľuje **$86{,}96\\,\\%$** variability počtu dní absencie (silná nepriama závislosť).",
   "source": "Cvičenie C-11 (úloha 01)"
  },
  {
   "id": "korelacia-regresia-q18",
   "kind": "calculation",
   "format": "steps",
   "section": "linearna",
   "points": 3,
   "prompt": "V úlohe 02 (výška otca $X$ a syna $Y$, $n=9$) má prvá regresná priamka $y = a_0 + a_1 x$ smernicu $a_1 = 0{,}8496$ a druhá regresná priamka $x = b_0 + b_1 y$ smernicu $b_1 = 1{,}0135$. Pomocou vzťahu $a_1\\cdot b_1 = r^2$ vypočítajte Pearsonov korelačný koeficient $r$ (na 4 desatinné miesta).",
   "answer": 0.9279,
   "tolerance": 0.001,
   "label": "r",
   "steps": [
    "Využijeme identitu $r^2 = a_1\\cdot b_1$:",
    {
     "text": "Výpočet $r^2$:",
     "tex": "r^2 = 0{,}8496 \\cdot 1{,}0135 \\approx 0{,}86107"
    },
    {
     "text": "Keďže $a_1 > 0$ a $b_1 > 0$, závislosť je priama ($r > 0$):",
     "tex": "r = +\\sqrt{0{,}86107} \\approx 0{,}9279"
    }
   ],
   "explanation": "Súčin smerníc prvej a druhej regresnej priamky sa vždy rovná $r^2$ a znamienko $r$ je rovnaké ako znamienko $a_1$ (a $b_1$).",
   "source": "Cvičenie C-11 (úloha 02)"
  },
  {
   "id": "korelacia-regresia-q19",
   "kind": "concept",
   "format": "single",
   "section": "spearman",
   "points": 2,
   "prompt": "V úlohe 03 (otáčky motora $X$ od $1\\,500$ do $9\\,000\\text{ min}^{-1}$ a výkon $Y$ od $20$ do $150\\text{ kW}$, $n=16$) s každým nárastom otáčok výkon motora rýdzo rastie. Aké hodnoty nadobúdajú Spearmanov $r_s$ a Kendallov $t_k$ koeficient (bez počítania sumy)?",
   "options": [
    "$r_s = 1{,}0$ a $t_k = 1{,}0$ (dokonalá rýdzo rastúca monotónna závislosť)",
    "$r_s = 0$ a $t_k = 0$",
    "$r_s = -1{,}0$ a $t_k = -1{,}0$",
    "$r_s = 0{,}9941$ a $t_k = 0{,}9883$"
   ],
   "answer": 0,
   "explanation": "Keď sú poradia $I_x$ a $I_y$ zhodné ($D_i = 0$ pre všetky $i$, všetky dvojice sú súhlasné $Q = 0$), okamžite platí $r_s = 1$ aj $t_k = 1$ (aj keď Pearsonov $r = 0{,}9941 < 1$, lebo krivka nie je presne priamka).",
   "source": "Cvičenie C-11 (úloha 03)"
  },
  {
   "id": "korelacia-regresia-q20",
   "kind": "concept",
   "format": "single",
   "section": "nelinearna",
   "points": 2,
   "prompt": "V úlohe 04 (Londýnsky smog 1952: znečistenie vzduchu $x$ vs. počet úmrtí $Y$) má lineárny model $R^2 = 0{,}5715$, zatiaľ čo kvadratický model $\\hat{y} = 207{,}05 - 9{,}98x + 16{,}24x^2$ má vyššie $R^2 \\approx 0{,}64$. Čo z toho vyplýva?",
   "options": [
    "Kvadratický model vysvetľuje väčší podiel variability počtu úmrtí a lepšie vystihuje dáta než lineárny",
    "Lineárny model je lepší, pretože má menšie $R^2$",
    "Oba modely sú rovnako dobré, lebo $r$ je rovnaké",
    "Medzi znečistením a úmrtiami neexistuje žiadny vzťah"
   ],
   "answer": 0,
   "explanation": "Pri porovnávaní regresných modelov na tých istých dátach uprednostňujeme model s vyšším koeficientom determinácie $R^2$ (menším $SSE$).",
   "source": "Cvičenie C-11 (úloha 04)"
  }
 ]
});
