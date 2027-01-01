// Prednáška 9: Náhodná premenná a rozdelenia pravdepodobnosti
NMSContent.addTopic({
 "id": "nahodna-premenna",
 "order": 9,
 "title": "Náhodná premenná a rozdelenia pravdepodobnosti",
 "shortTitle": "Náhodná premenná",
 "part": "statistika",
 "source": "Prednáška 9 · Š. Berežný, J. Valiska · NMPaŠ, TUKE FEI (59 snímok)",
 "theory": [
  {
   "type": "text",
   "text": "Diskrétne a spojité náhodné premenné, distribučná funkcia, stredná hodnota, disperzia, kvantily a základné rozdelenia."
  },
  {
   "type": "heading",
   "id": "diskretna",
   "text": "Diskrétna náhodná premenná",
   "level": 2
  },
  {
   "type": "text",
   "text": "Náhodné premenné označujeme veľkými písmenami $X,Y,Z$, ich hodnoty malými. Diskrétne nadobúdajú hodnoty z konečnej alebo spočítateľnej množiny, spojité z intervalu."
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Diskrétna náhodná premenná",
   "blocks": [
    {
     "type": "text",
     "text": "Funkcia $X:\\Omega\\to\\mathbb R$ definovaná na konečnom alebo spočítateľnom priestore $\\Omega$."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Rozdelenie pravdepodobnosti",
   "tex": "p_j=P(X=x_j)=\\sum_{\\omega:\\,X(\\omega)=x_j}P(\\omega)",
   "legend": "$p_j\\ge 0$ a $\\sum_j p_j=1$. Pravdepodobnostná funkcia: $f(x_j)=p_j$, inak $0$."
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "9.1 · Autobus na Triede SNP",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Autobus prechádza 7 križovatkami. Na každej je zelená s pravdepodobnosťou $0{,}5$. $X$ je počet križovatiek prejdených na zelenú pred prvou červenou. Určte rozdelenie $X$."
    },
    {
     "type": "text",
     "text": "*Zdroj: Prednáška 9, snímka 17*"
    }
   ],
   "steps": [
    "$P(X=k)=0{,}5^{k+1}$ pre $k=0,\\dots,6$.",
    "$P(X=7)=0{,}5^7$, ak sú všetky križovatky zelené.",
    {
     "text": "Tabuľka rozdelenia:",
     "blocks": [
      {
       "type": "table",
       "columns": [
        "$x_j$",
        "0",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7"
       ],
       "rows": [
        [
         "$p_j$",
         "$1/2$",
         "$1/4$",
         "$1/8$",
         "$1/16$",
         "$1/32$",
         "$1/64$",
         "$1/128$",
         "$1/128$"
        ]
       ]
      }
     ]
    }
   ],
   "result": "Súčet pravdepodobností je $1$."
  },
  {
   "type": "heading",
   "id": "distribucna",
   "text": "Distribučná funkcia",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Distribučná funkcia",
   "blocks": [
    {
     "type": "math",
     "tex": "F(x)=P(X<x)\\quad \\forall x\\in\\mathbb R"
    }
   ]
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Vlastnosti distribučnej funkcie",
   "blocks": [
    {
     "type": "list",
     "ordered": false,
     "items": [
      "neklesajúca",
      "$\\lim_{x\\to-\\infty}F(x)=0$, $\\lim_{x\\to+\\infty}F(x)=1$",
      "$0\\le F(x)\\le 1$",
      "zľava spojitá: $\\lim_{x\\to x_i^-}F(x)=F(x_i)$, $\\lim_{x\\to x_i^+}F(x)=F(x_{i+1})$",
      "$P(x_1\\le X<x_2)=F(x_2)-F(x_1)$",
      "pre diskrétnu premennú $F(x)=\\sum_{x_i<x}p_i$"
     ]
    }
   ]
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "Prednáška definuje $F(x)=P(X<x)$ s ostrou nerovnosťou. Preto $F(x_i)$ ešte nezahŕňa $p_i$."
    }
   ]
  },
  {
   "type": "heading",
   "id": "spojita",
   "text": "Spojitá náhodná premenná",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Spojitá náhodná premenná",
   "blocks": [
    {
     "type": "text",
     "text": "$X$ je spojitá, ak existuje nezáporná funkcia $f$ (hustota pravdepodobnosti) taká, že"
    },
    {
     "type": "math",
     "tex": "F(x)=\\int_{-\\infty}^{x}f(t)\\,dt"
    }
   ]
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Vlastnosti spojitej náhodnej premennej",
   "blocks": [
    {
     "type": "list",
     "ordered": false,
     "items": [
      "$f(x)=F'(x)$",
      "$\\int_{-\\infty}^{\\infty}f(t)\\,dt=1$",
      "$P(X=x)=0$",
      "$P(a\\le X<b)=F(b)-F(a)=\\int_a^b f(t)\\,dt$",
      "$P(a\\le X<b)=P(a<X<b)=P(a<X\\le b)=P(a\\le X\\le b)$"
     ]
    }
   ]
  },
  {
   "type": "heading",
   "id": "charakteristiky",
   "text": "Stredná hodnota a disperzia",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Stredná hodnota",
   "blocks": [
    {
     "type": "math",
     "tex": "E(X)=\\sum_j x_jp_j"
    },
    {
     "type": "math",
     "tex": "E(X)=\\int_{-\\infty}^{\\infty}x\\,f(x)\\,dx"
    }
   ]
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Vlastnosti strednej hodnoty",
   "blocks": [
    {
     "type": "list",
     "ordered": false,
     "items": [
      "$E(c)=c$",
      "$E(cX)=c\\,E(X)$",
      "$E(aX+bY)=aE(X)+bE(Y)$"
     ]
    }
   ]
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Disperzia",
   "blocks": [
    {
     "type": "math",
     "tex": "D(X)=E\\left[(X-E(X))^2\\right]=E(X^2)-(E(X))^2"
    }
   ]
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Výpočet disperzie",
   "blocks": [
    {
     "type": "math",
     "tex": "D(X)=\\sum_j x_j^2p_j-\\left(\\sum_j x_jp_j\\right)^2"
    },
    {
     "type": "math",
     "tex": "D(X)=\\int_{-\\infty}^{\\infty}(x-E(X))^2f(x)\\,dx"
    }
   ],
   "legend": "$D(cX)=c^2D(X)$"
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Normovaná náhodná premenná",
   "tex": "Y=\\frac{X-E(X)}{\\sqrt{D(X)}}",
   "legend": "$E(Y)=0$, $D(Y)=1$."
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Kvantil",
   "blocks": [
    {
     "type": "text",
     "text": "Kvantilová funkcia je $F^{-1}(p)=\\inf\\{x\\in\\mathbb R: F(x)\\ge p\\}$, $0<p<1$. Pre spojitú premennú"
    },
    {
     "type": "math",
     "tex": "F(Q_p)=\\int_{-\\infty}^{Q_p}f(x)\\,dx=p"
    },
    {
     "type": "text",
     "text": "Medián je $Q_{0{,}5}$."
    }
   ]
  },
  {
   "type": "heading",
   "id": "diskretne-rozdelenia",
   "text": "Diskrétne rozdelenia",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Dvojbodové rozdelenie",
   "blocks": [
    {
     "type": "text",
     "text": "$P(X=x_1)=p$, $P(X=x_2)=1-p$, $x_1<x_2$."
    },
    {
     "type": "math",
     "tex": "E(X)=x_1p+x_2(1-p),\\qquad D(X)=p(1-p)(x_1-x_2)^2"
    }
   ]
  },
  {
   "type": "text",
   "text": "**Alternatívne rozdelenie** $X\\sim A(p)$: $P(X=1)=p$, $P(X=0)=1-p$, $E(X)=p$, $D(X)=p(1-p)$. Príkladom je indikátor javu $\\Xi_A$."
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "Snímka 33 priraďuje $p$ hodnote $x_1=0$, ale snímky 34 a 39 používajú $p=P(X=1)$. Tu používame druhý, obvyklý význam."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Rovnomerné diskrétne rozdelenie",
   "blocks": [
    {
     "type": "text",
     "text": "$X\\sim RoD(n)$: $P(X=x_i)=\\frac1n$."
    },
    {
     "type": "math",
     "tex": "E(X)=\\frac1n\\sum_{i=1}^{n}x_i,\\qquad D(X)=\\frac1n\\sum_{i=1}^{n}x_i^2-\\left(\\frac1n\\sum_{i=1}^{n}x_i\\right)^2"
    }
   ]
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Binomické rozdelenie",
   "blocks": [
    {
     "type": "text",
     "text": "$X\\sim Bi(n,p)$ – počet úspechov v $n$ nezávislých pokusoch."
    },
    {
     "type": "math",
     "tex": "P(X=x)=\\binom nx p^x(1-p)^{n-x}"
    },
    {
     "type": "math",
     "tex": "E(X)=np,\\qquad D(X)=np(1-p)"
    }
   ]
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Poissonovo rozdelenie",
   "blocks": [
    {
     "type": "text",
     "text": "$X\\sim Po(\\lambda)$, $\\lambda>0$."
    },
    {
     "type": "math",
     "tex": "P(X=x)=\\frac{\\lambda^x}{x!}e^{-\\lambda}"
    },
    {
     "type": "math",
     "tex": "E(X)=D(X)=\\lambda"
    },
    {
     "type": "text",
     "text": "Pre $n>30$ a $p<0{,}1$ možno $Bi(n,p)$ aproximovať $Po(np)$."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Hypergeometrické rozdelenie",
   "blocks": [
    {
     "type": "text",
     "text": "Z $N$ prvkov, z ktorých $M$ má daný znak, vyberáme $n$ bez vrátenia."
    },
    {
     "type": "math",
     "tex": "P(X=x)=\\frac{\\binom Mx\\binom{N-M}{n-x}}{\\binom Nn}"
    },
    {
     "type": "math",
     "tex": "E(X)=np,\\qquad D(X)=\\frac{N-n}{N-1}\\,np(1-p),\\quad p=\\frac MN"
    },
    {
     "type": "text",
     "text": "Ak $\\frac nN<0{,}1$, možno ho aproximovať $Bi(n,M/N)$."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "9.2 · Binomické rozdelenie",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Pri výrobe hrnčekov vzniká $5\\,\\%$ nepodarkov. Kontrolujeme 200 hrnčekov. Aká je pravdepodobnosť (a) práve 2, (b) najviac 4, (c) aspoň 5 nepodarkov?"
    },
    {
     "type": "text",
     "text": "*Zdroj: Prednáška 9, snímka 40*"
    }
   ],
   "steps": [
    "$X\\sim Bi(200;\\,0{,}05)$.",
    "(a) $P(X=2)=\\binom{200}{2}0{,}05^2\\,0{,}95^{198}\\approx 0{,}0019$.",
    "(b) $P(X\\le 4)=\\sum_{x=0}^{4}P(X=x)\\approx 0{,}0264$.",
    "(c) $P(X\\ge 5)=1-P(X\\le 4)\\approx 0{,}9736$."
   ],
   "result": "(a) $0{,}0019$, (b) $0{,}0264$, (c) $0{,}9736$."
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "9.3 · Poisťovňa",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Pravdepodobnosť, že 24-ročný muž prežije ďalší rok, je $0{,}998$. Poistné je 100 €, výplata pri úmrtí 15 000 €. Poistených je 1000 mužov. Aká je pravdepodobnosť zisku aspoň 40 000 €?"
    },
    {
     "type": "text",
     "text": "*Zdroj: Prednáška 9, snímka 40*"
    }
   ],
   "steps": [
    "Príjem je $100\\,000$ €. Zisk $100\\,000-15\\,000k\\ge 40\\,000$ dáva $k\\le 4$.",
    "Počet úmrtí $X\\sim Bi(1000;\\,0{,}002)$.",
    "$P(X\\le 4)\\approx 0{,}9475$."
   ],
   "result": "$P\\approx 0{,}9475$."
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "9.4 · Hypergeometrické rozdelenie",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** V dodávke 40 hrnčekov je 15 nepodarkov. Vyberieme 8 bez vrátenia. Aká je pravdepodobnosť (a) práve 2, (b) najviac 4, (c) aspoň 5 nepodarkov?"
    },
    {
     "type": "text",
     "text": "*Zdroj: Prednáška 9, snímka 46*"
    }
   ],
   "steps": [
    "$N=40$, $M=15$, $n=8$.",
    "(a) $P(X=2)=\\frac{\\binom{15}{2}\\binom{25}{6}}{\\binom{40}{8}}\\approx 0{,}2418$.",
    "(b) $P(X\\le 4)\\approx 0{,}8885$.",
    "(c) $P(X\\ge 5)\\approx 0{,}1115$."
   ],
   "result": "(a) $0{,}2418$, (b) $0{,}8885$, (c) $0{,}1115$."
  },
  {
   "type": "heading",
   "id": "spojite-rozdelenia",
   "text": "Spojité rozdelenia",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Rovnomerné rozdelenie",
   "blocks": [
    {
     "type": "math",
     "tex": "f(x)=\\begin{cases}\\frac1{b-a} & x\\in\\langle a,b\\rangle\\\\ 0 & \\text{inak}\\end{cases}"
    },
    {
     "type": "math",
     "tex": "E(X)=\\frac{a+b}{2},\\qquad D(X)=\\frac{(b-a)^2}{12}"
    }
   ]
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "Na snímke 48 je $D(X)=\\frac{(a+b)^2}{12}$; správne je $\\frac{(b-a)^2}{12}$. V príklade na snímke 47 je hustota $\\frac17$ na $\\langle -8,6\\rangle$, čo by dalo integrál 2; správna hustota je $\\frac1{14}$."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Exponenciálne rozdelenie",
   "blocks": [
    {
     "type": "text",
     "text": "$X\\sim \\exp(\\lambda)$, $\\lambda>0$ je stredná hodnota."
    },
    {
     "type": "math",
     "tex": "f(x)=\\begin{cases}\\frac1\\lambda e^{-x/\\lambda} & x\\ge 0\\\\ 0 & x<0\\end{cases}"
    },
    {
     "type": "math",
     "tex": "F(x)=\\begin{cases}1-e^{-x/\\lambda} & x\\ge 0\\\\ 0 & x<0\\end{cases}"
    },
    {
     "type": "math",
     "tex": "E(X)=\\lambda,\\qquad D(X)=\\lambda^2"
    }
   ]
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "9.5 · Rovnomerné rozdelenie",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** $X$ má rovnomerné rozdelenie na $\\langle -8,6\\rangle$. Vypočítajte $P(-1<X<3)$, $E(X)$ a $D(X)$."
    },
    {
     "type": "text",
     "text": "*Zdroj: Prednáška 9, snímky 47–48 (opravené)*"
    }
   ],
   "steps": [
    "$f(x)=\\frac1{14}$.",
    "$P(-1<X<3)=\\frac{4}{14}=\\frac27\\approx 0{,}2857$.",
    "$E(X)=\\frac{-8+6}{2}=-1$, $D(X)=\\frac{14^2}{12}\\approx 16{,}3333$."
   ],
   "result": "$P=\\frac27$, $E(X)=-1$, $D(X)=\\frac{49}{3}$."
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "9.6 · Exponenciálne rozdelenie",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Životnosť výrobku má exponenciálne rozdelenie so strednou hodnotou 200 h. Určte (a) pravdepodobnosť, že vydrží aspoň 300 h, (b) že nevydrží dlhšie ako priemer, (c) záručnú dobu pri najviac $5\\,\\%$ reklamácií."
    },
    {
     "type": "text",
     "text": "*Zdroj: Prednáška 9, snímka 51*"
    }
   ],
   "steps": [
    "$\\lambda=200$.",
    "(a) $P(X\\ge 300)=e^{-1{,}5}\\approx 0{,}2231$.",
    "(b) $P(X<200)=1-e^{-1}\\approx 0{,}6321$.",
    "(c) $F(z)=0{,}05\\Rightarrow z=-200\\ln 0{,}95\\approx 10{,}26$ h."
   ],
   "result": "(a) $0{,}2231$, (b) $0{,}6321$, (c) $z\\approx 10{,}26$ h."
  },
  {
   "type": "heading",
   "id": "normalne",
   "text": "Normálne rozdelenie",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Normálne rozdelenie",
   "blocks": [
    {
     "type": "text",
     "text": "$X\\sim N(\\mu,\\sigma^2)$:"
    },
    {
     "type": "math",
     "tex": "f(x)=\\frac1{\\sigma\\sqrt{2\\pi}}\\,e^{-\\frac12\\left(\\frac{x-\\mu}{\\sigma}\\right)^2}"
    }
   ]
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "Gaussova krivka má maximum $\\frac1{\\sigma\\sqrt{2\\pi}}$ v bode $x=\\mu$.",
    "Inflexné body sú $\\mu\\pm\\sigma$.",
    "$E(X)=\\mu$, $D(X)=\\sigma^2$.",
    "$Y=\\frac{X-\\mu}{\\sigma}\\sim N(0,1)$."
   ]
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Laplaceova funkcia",
   "blocks": [
    {
     "type": "math",
     "tex": "F(x)=\\Phi\\left(\\frac{x-\\mu}{\\sigma}\\right),\\qquad \\Phi(-y)=1-\\Phi(y)"
    },
    {
     "type": "math",
     "tex": "P(a\\le X<b)=\\Phi\\left(\\frac{b-\\mu}{\\sigma}\\right)-\\Phi\\left(\\frac{a-\\mu}{\\sigma}\\right)"
    }
   ]
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Pravidlo troch sigma",
   "blocks": [
    {
     "type": "math",
     "tex": "P(\\mu-3\\sigma\\le X<\\mu+3\\sigma)=0{,}9973"
    }
   ]
  },
  {
   "type": "text",
   "text": "Odvodené rozdelenia: $\\chi^2(k)$, Studentovo $t(k)$ a Fisherovo $F(k_1,k_2)$."
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "9.7 · Normálne rozdelenie",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Systematická chyba merania skracuje vzdialenosť o 50 m, náhodná chyba má smerodajnú odchýlku 100 m. Aká je pravdepodobnosť, že chyba bude medzi $-200$ m a $150$ m?"
    },
    {
     "type": "text",
     "text": "*Zdroj: Prednáška 9, snímka 58*"
    }
   ],
   "steps": [
    "$X\\sim N(-50,\\,100^2)$.",
    {
     "text": "Normovanie:",
     "tex": "P(-200\\le X<150)=\\Phi(2)-\\Phi(-1{,}5)"
    },
    "$\\Phi(2)\\approx 0{,}9772$, $\\Phi(-1{,}5)=1-\\Phi(1{,}5)\\approx 0{,}0668$."
   ],
   "result": "$P\\approx 0{,}9104$."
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
      "$F(x)=P(X<x)$.",
      "$D(X)=E(X^2)-(E(X))^2$.",
      "Binomické: $np$, $np(1-p)$; Poissonovo: $\\lambda$, $\\lambda$.",
      "Normálne rozdelenie počítame cez $\\Phi$."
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
    "$X$ (náhodná premenná) – premenná, ktorej hodnota závisí od výsledku náhodného pokusu",
    "$x$ – hodnota náhodnej premennej; v binomickom, Poissonovom a hypergeometrickom rozdelení počet úspechov alebo prvkov s daným znakom",
    "$F(x)$ (distribučná funkcia) – pravdepodobnosť, že $X$ nadobudne hodnotu menšiu ako $x$",
    "$f(x)$ (hustota pravdepodobnosti) – hustota spojitej náhodnej premennej",
    "$E(X)$ (stredná hodnota) – očakávaná priemerná hodnota náhodnej premennej",
    "$E$, $D$ – vo vzorcoch rozdelení skratky pre $E(X)$ a $D(X)$",
    "$D(X)$ (disperzia) – miera rozptýlenia hodnôt okolo strednej hodnoty",
    "$j$ – index hodnoty diskrétnej náhodnej premennej",
    "$x_j$ – $j$-ta hodnota diskrétnej náhodnej premennej",
    "$p_j$ – pravdepodobnosť $P(X=x_j)$",
    "$n$ – v binomickom rozdelení počet nezávislých pokusov; v hypergeometrickom rozdelení počet vybratých prvkov",
    "$p$ – pravdepodobnosť úspechu v jednom pokuse; v hypergeometrickom rozdelení $p=\\frac MN$",
    "$\\lambda$ – parameter Poissonovho rozdelenia; v exponenciálnom rozdelení jeho stredná hodnota",
    "$N$ – celkový počet prvkov v hypergeometrickom rozdelení",
    "$M$ – počet prvkov s daným znakom v hypergeometrickom rozdelení",
    "$\\binom nx$, $\\binom Mx$, $\\binom{N-M}{n-x}$, $\\binom Nn$ (kombinačné čísla) – počty spôsobov, ako vybrať daný počet prvkov bez ohľadu na poradie",
    "$a$, $b$ – dolná a horná hranica intervalu rovnomerného rozdelenia",
    "$\\mu$ – stredná hodnota normálneho rozdelenia",
    "$\\sigma$ (smerodajná odchýlka) – smerodajná odchýlka normálneho rozdelenia, $\\sigma^2$ je jeho disperzia",
    "$\\Phi$ (Laplaceova funkcia) – distribučná funkcia normovaného normálneho rozdelenia $N(0,1)$"
   ]
  }
 ],
 "formulaSheet": [
  {
   "name": "Distribučná funkcia",
   "tex": "F(x)=P(X<x)"
  },
  {
   "name": "Stredná hodnota",
   "tex": "E(X)=\\sum_j x_jp_j\\quad\\text{resp.}\\quad\\int_{-\\infty}^{\\infty}xf(x)\\,dx"
  },
  {
   "name": "Disperzia",
   "tex": "D(X)=E(X^2)-(E(X))^2"
  },
  {
   "name": "Binomické",
   "tex": "P(X=x)=\\binom nx p^x(1-p)^{n-x},\\ E=np,\\ D=np(1-p)"
  },
  {
   "name": "Poissonovo",
   "tex": "P(X=x)=\\frac{\\lambda^x}{x!}e^{-\\lambda},\\ E=D=\\lambda"
  },
  {
   "name": "Hypergeometrické",
   "tex": "P(X=x)=\\frac{\\binom Mx\\binom{N-M}{n-x}}{\\binom Nn}"
  },
  {
   "name": "Rovnomerné",
   "tex": "E=\\frac{a+b}2,\\ D=\\frac{(b-a)^2}{12}"
  },
  {
   "name": "Exponenciálne",
   "tex": "F(x)=1-e^{-x/\\lambda},\\ E=\\lambda,\\ D=\\lambda^2"
  },
  {
   "name": "Normálne",
   "tex": "F(x)=\\Phi\\left(\\frac{x-\\mu}{\\sigma}\\right)"
  }
 ],
 "questions": [
  {
   "id": "nahodna-premenna-q01",
   "kind": "concept",
   "format": "single",
   "section": "distribucna",
   "points": 1,
   "prompt": "Ako je v prednáške definovaná distribučná funkcia?",
   "options": [
    "$F(x)=P(X=x)$",
    "$F(x)=P(X>x)$",
    "$F(x)=P(X\\ge x)$",
    "$F(x)=P(X<x)$"
   ],
   "answer": 3,
   "explanation": "Prednáška používa ostrú nerovnosť.",
   "source": "Prednáška 9"
  },
  {
   "id": "nahodna-premenna-q02",
   "kind": "concept",
   "format": "single",
   "section": "spojita",
   "points": 1,
   "prompt": "Aká je pravdepodobnosť, že spojitá náhodná premenná nadobudne presne danú hodnotu?",
   "options": [
    "$f(x)$",
    "$F(x)$",
    "$0$",
    "$1$"
   ],
   "answer": 2,
   "explanation": "$P(X=x)=0$.",
   "source": "Prednáška 9"
  },
  {
   "id": "nahodna-premenna-q03",
   "kind": "calculation",
   "format": "numeric",
   "section": "charakteristiky",
   "points": 2,
   "prompt": "$P(X=0)=0{,}2$, $P(X=1)=0{,}5$, $P(X=2)=0{,}3$. Vypočítajte $E(X)$.",
   "answer": 1.1,
   "tolerance": 0.0001,
   "explanation": "$0\\cdot 0{,}2+1\\cdot 0{,}5+2\\cdot 0{,}3=1{,}1$.",
   "source": "Prednáška 9"
  },
  {
   "id": "nahodna-premenna-q04",
   "kind": "calculation",
   "format": "numeric",
   "section": "charakteristiky",
   "points": 2,
   "prompt": "$D(X)=4$. Aká je $D(3X)$?",
   "answer": 36,
   "tolerance": 0,
   "explanation": "$D(3X)=9\\cdot 4=36$.",
   "source": "Prednáška 9"
  },
  {
   "id": "nahodna-premenna-q05",
   "kind": "calculation",
   "format": "numeric",
   "section": "diskretne-rozdelenia",
   "points": 2,
   "prompt": "$X\\sim Bi(50;\\,0{,}2)$. Vypočítajte $D(X)$.",
   "answer": 8,
   "tolerance": 0.0001,
   "explanation": "$np(1-p)=50\\cdot 0{,}2\\cdot 0{,}8=8$.",
   "source": "Prednáška 9"
  },
  {
   "id": "nahodna-premenna-q06",
   "kind": "concept",
   "format": "single",
   "section": "diskretne-rozdelenia",
   "points": 1,
   "prompt": "Ktoré rozdelenie opisuje výber bez vrátenia?",
   "options": [
    "Poissonovo",
    "exponenciálne",
    "hypergeometrické",
    "binomické"
   ],
   "answer": 2,
   "explanation": "Hypergeometrické rozdelenie počíta s výberom bez vrátenia.",
   "source": "Prednáška 9"
  },
  {
   "id": "nahodna-premenna-q07",
   "kind": "calculation",
   "format": "numeric",
   "section": "diskretne-rozdelenia",
   "points": 2,
   "prompt": "$X\\sim Po(2)$. Vypočítajte $P(X=0)$.",
   "answer": 0.1353,
   "tolerance": 0.0005,
   "explanation": "$P(X=0)=e^{-2}\\approx 0{,}1353$.",
   "source": "Prednáška 9"
  },
  {
   "id": "nahodna-premenna-q08",
   "kind": "calculation",
   "format": "numeric",
   "section": "spojite-rozdelenia",
   "points": 2,
   "prompt": "$X$ má rovnomerné rozdelenie na $\\langle 0,6\\rangle$. Vypočítajte $D(X)$.",
   "answer": 3,
   "tolerance": 0.0001,
   "explanation": "$\\frac{6^2}{12}=3$.",
   "source": "Prednáška 9"
  },
  {
   "id": "nahodna-premenna-q09",
   "kind": "calculation",
   "format": "numeric",
   "section": "spojite-rozdelenia",
   "points": 2,
   "prompt": "$X\\sim \\exp(10)$. Vypočítajte $P(X<10)$.",
   "answer": 0.6321,
   "tolerance": 0.0005,
   "explanation": "$F(10)=1-e^{-1}\\approx 0{,}6321$.",
   "source": "Prednáška 9"
  },
  {
   "id": "nahodna-premenna-q10",
   "kind": "concept",
   "format": "multi",
   "section": "normalne",
   "points": 1,
   "prompt": "Ktoré tvrdenia o normálnom rozdelení $N(\\mu,\\sigma^2)$ sú pravdivé?",
   "options": [
    "$D(X)=\\sigma^2$",
    "Inflexné body hustoty sú $\\mu\\pm\\sigma$.",
    "$E(X)=\\mu$",
    "Hustota má vždy maximum v bode $x=0$."
   ],
   "answer": [
    0,
    1,
    2
   ],
   "explanation": "Maximum je v bode $x=\\mu$.",
   "source": "Prednáška 9"
  },
  {
   "id": "nahodna-premenna-q11",
   "kind": "calculation",
   "format": "steps",
   "section": "normalne",
   "points": 3,
   "prompt": "$X\\sim N(100,\\,15^2)$. Vypočítajte $P(85\\le X<130)$. Použite $\\Phi(1)=0{,}8413$ a $\\Phi(2)=0{,}9772$.",
   "answer": 0.8186,
   "tolerance": 0.001,
   "steps": [
    "$\\frac{85-100}{15}=-1$, $\\frac{130-100}{15}=2$.",
    {
     "text": "Výpočet:",
     "tex": "\\Phi(2)-\\Phi(-1)=0{,}9772-(1-0{,}8413)=0{,}8185"
    }
   ],
   "explanation": "Záporné hodnoty $\\Phi$ dopočítame cez $1-\\Phi(-y)$.",
   "source": "Prednáška 9"
  },
  {
   "id": "nahodna-premenna-q12",
   "kind": "calculation",
   "format": "numeric",
   "section": "diskretna",
   "points": 2,
   "prompt": "Mincou hádžeme, kým nepadne znak. $X$ je počet hodov. Vypočítajte $P(X=3)$.",
   "answer": 0.125,
   "tolerance": 0.0001,
   "explanation": "$P(X=k)=0{,}5^k$, teda $0{,}125$.",
   "source": "Prednáška 9, snímka 17"
  },
  {
   "id": "nahodna-premenna-q13",
   "kind": "concept",
   "format": "single",
   "section": "charakteristiky",
   "points": 1,
   "prompt": "Čo definuje integrál $$E(X) = \\int_{-\\infty}^{\\infty} x\\,f(x)\\,dx$$ pre spojitú náhodnú premennú $X$ s hustotou $f(x)$?",
   "options": [
    "Strednú hodnotu spojitej náhodnej premennej $X$",
    "Distribučnú funkciu $F(x)$",
    "Disperziu (rozptyl) $D(X)$",
    "Celkovú pravdepodobnosť (normovaciu podmienku hustoty)"
   ],
   "answer": 0,
   "explanation": "Integrál z $x\\,f(x)$ cez celú reálnu os je definícia **strednej hodnoty** $E(X)$ spojitej náhodnej premennej (samotný integrál $\\int f(x)\\,dx = 1$ je normovacia podmienka).",
   "source": "Prednáška 9 · Vzorce"
  },
  {
   "id": "nahodna-premenna-q14",
   "kind": "concept",
   "format": "single",
   "section": "charakteristiky",
   "points": 1,
   "prompt": "Ktorú charakteristiku náhodnej premennej $X$ počíta výpočtový vzorec $$D(X) = E(X^2) - \\big(E(X)\\big)^2?$$",
   "options": [
    "Disperziu (rozptyl) náhodnej premennej $X$",
    "Smerodajnú odchýlku $\\sigma(X)$",
    "Druhý všeobecný moment $E(X^2)$",
    "Koeficient šikmosti"
   ],
   "answer": 0,
   "explanation": "Vzorec $D(X) = E(X^2) - (E(X))^2$ je najpoužívanejší výpočtový tvar **disperzie (rozptylu)** náhodnej premennej.",
   "source": "Prednáška 9 · Vzorce"
  },
  {
   "id": "nahodna-premenna-q15",
   "kind": "concept",
   "format": "single",
   "section": "diskretne-rozdelenia",
   "points": 1,
   "prompt": "Ktoré diskrétne rozdelenie pravdepodobnosti má pravdepodobnostnú funkciu $$P(X = x) = \\frac{\\lambda^x}{x!}e^{-\\lambda}, \\quad x = 0, 1, 2, \\dots?$$",
   "options": [
    "Poissonovo rozdelenie (kde $E(X) = D(X) = \\lambda$)",
    "Binomické rozdelenie",
    "Hypergeometrické rozdelenie",
    "Exponenciálne rozdelenie"
   ],
   "answer": 0,
   "explanation": "Výraz $\\frac{\\lambda^x}{x!}e^{-\\lambda}$ charakterizuje **Poissonovo rozdelenie** (počet zriedkavých udalostí za časový úsek), pre ktoré platí $E(X) = D(X) = \\lambda$.",
   "source": "Prednáška 9 · Vzorce"
  },
  {
   "id": "nahodna-premenna-q16",
   "kind": "concept",
   "format": "single",
   "section": "diskretne-rozdelenia",
   "points": 1,
   "prompt": "Ktoré rozdelenie vyjadruje vzorec $$P(X = x) = \\frac{\\binom{M}{x}\\binom{N - M}{n - x}}{\\binom{N}{n}}?$$",
   "options": [
    "Hypergeometrické rozdelenie (výber $n$ prvkov bez vrátenia zo súboru $N$ prvkov s $M$ vyhovujúcimi)",
    "Binomické rozdelenie (výber s vrátením)",
    "Poissonovo rozdelenie",
    "Rovnomerné diskrétne rozdelenie"
   ],
   "answer": 0,
   "explanation": "Pomer súčinu kombinačných čísel v čitateli a $\\binom{N}{n}$ v menovateli je **hypergeometrické rozdelenie** (klasický model kontroly kvality bez vrátenia).",
   "source": "Prednáška 9 · Vzorce"
  },
  {
   "id": "nahodna-premenna-q17",
   "kind": "concept",
   "format": "single",
   "section": "spojite-rozdelenia",
   "points": 1,
   "prompt": "Ktoré spojité rozdelenie má strednú hodnotu $E(X) = \\frac{a + b}{2}$ a disperziu $D(X) = \\frac{(b - a)^2}{12}$?",
   "options": [
    "Rovnomerné rozdelenie $R(a, b)$ na intervale $\\langle a, b\\rangle$",
    "Normálne rozdelenie $N(\\mu, \\sigma^2)$",
    "Exponenciálne rozdelenie $\\text{Exp}(\\lambda)$",
    "Studentovo $t$-rozdelenie"
   ],
   "answer": 0,
   "explanation": "Stred intervalu $\\frac{a+b}{2}$ a rozptyl $\\frac{(b-a)^2}{12}$ patria **rovnomernému rozdeleniu** na intervale $\\langle a, b\\rangle$.",
   "source": "Prednáška 9 · Vzorce"
  }
 ]
});
