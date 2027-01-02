// Prednáška 8: Popisná štatistika
NMSContent.addTopic({
 "id": "popisna-statistika",
 "order": 8,
 "title": "Popisná štatistika",
 "shortTitle": "Popisná štatistika",
 "part": "statistika",
 "source": "Prednáška 8 · Š. Berežný, J. Valiska · NMPaŠ, TUKE FEI (58 snímok)",
 "theory": [
  {
   "type": "text",
   "text": "Štatistické triedenie, charakteristiky polohy a variability, momenty, šikmosť, špicatosť a empirická distribučná funkcia."
  },
  {
   "type": "heading",
   "id": "pojmy",
   "text": "Základné pojmy",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Štatistická jednotka",
   "blocks": [
    {
     "type": "text",
     "text": "Základný prvok, na ktorom skúmame prejav hromadného javu (osoba, vozidlo, udalosť…)."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Štatistický súbor",
   "blocks": [
    {
     "type": "text",
     "text": "Dobre definovaná konečná množina štatistických jednotiek so spoločnými vlastnosťami. Počet jednotiek je **rozsah** $n$."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Štatistický znak",
   "blocks": [
    {
     "type": "text",
     "text": "Sledovaná vlastnosť štatistickej jednotky."
    }
   ]
  },
  {
   "type": "table",
   "columns": [
    "Kritérium merania",
    "Vlastnosť",
    "Príklad"
   ],
   "rows": [
    [
     "nominálne",
     "kategórie bez usporiadania",
     "farba očí"
    ],
    [
     "ordinálne",
     "kategórie s usporiadaním",
     "dosiahnuté vzdelanie"
    ],
    [
     "intervalové",
     "rovnaké vzdialenosti, dohodnutá nula",
     "teplota v °C"
    ],
    [
     "pomerové",
     "nula znamená neexistenciu vlastnosti",
     "hmotnosť, dĺžka"
    ]
   ]
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "Indexy ordinálneho znaku vyjadrujú iba poradie, nie vzdialenosť hodnôt."
    }
   ]
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "**Kvalitatívne** znaky sú nominálne alebo ordinálne.",
    "**Kvantitatívne** znaky sú intervalové alebo pomerové; delia sa na diskrétne a spojité."
   ]
  },
  {
   "type": "heading",
   "id": "zaklady",
   "text": "Základy jednoducho",
   "level": 2
  },
  {
   "type": "text",
   "text": "Táto časť vysvetľuje základné pojmy popisnej štatistiky na malých číslach. Presné vzorce a triedenie do tried sú v ďalších častiach. Hlavným príkladom je súbor piatich hodnôt $2,\\ 5,\\ 3,\\ 5,\\ 5$."
  },
  {
   "type": "text",
   "text": "**Rozsah súboru $n$** je počet hodnôt v súbore. V našom príklade je $n=5$."
  },
  {
   "type": "text",
   "text": "**Variačný rad** vznikne, keď hodnoty zoradíme od najmenšej po najväčšiu. Opakované hodnoty zapíšeme toľkokrát, koľkokrát sa vyskytli. Z $2,\\ 5,\\ 3,\\ 5,\\ 5$ dostaneme $2,\\ 3,\\ 5,\\ 5,\\ 5$."
  },
  {
   "type": "text",
   "text": "**Početnosti** hovoria, ako často sa ktorá hodnota vyskytuje:"
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "$n_i$ (absolútna početnosť) – koľkokrát sa hodnota $x_i$ v súbore vyskytuje,",
    "$f_i$ (relatívna početnosť) – akú časť súboru tvorí hodnota $x_i$, teda $f_i=\\frac{n_i}{n}$,",
    "$N_i$ (absolútna kumulatívna početnosť) – koľko hodnôt je menších alebo rovných $x_i$; sčítame $n_i$ od začiatku po $i$-ty riadok,",
    "$F_i$ (relatívna kumulatívna početnosť) – aká časť súboru je menšia alebo rovná $x_i$, teda $F_i=\\frac{N_i}{n}$."
   ]
  },
  {
   "type": "table",
   "caption": "Variačná tabuľka pre súbor $2,\\ 5,\\ 3,\\ 5,\\ 5$ ($n=5$)",
   "columns": [
    "$i$",
    "$x_i$",
    "$n_i$",
    "$f_i$",
    "$N_i$",
    "$F_i$"
   ],
   "rows": [
    [
     "1",
     "2",
     "1",
     "0,2",
     "1",
     "0,2"
    ],
    [
     "2",
     "3",
     "1",
     "0,2",
     "2",
     "0,4"
    ],
    [
     "3",
     "5",
     "3",
     "0,6",
     "5",
     "1,0"
    ]
   ]
  },
  {
   "type": "text",
   "text": "Napríklad hodnota $5$ sa vyskytuje $n_3=3$-krát, čo je $f_3=\\frac35=0{,}6$ súboru. Hodnoty menšie alebo rovné $3$ sú dve, preto $N_2=2$ a $F_2=0{,}4$."
  },
  {
   "type": "text",
   "text": "**Aritmetický priemer** $\\bar x$ je súčet všetkých hodnôt vydelený ich počtom: $\\bar x=\\frac{2+5+3+5+5}{5}=\\frac{20}{5}=4$. Je to hodnota, ktorú by mali všetky jednotky, keby sa súčet rozdelil medzi ne rovnomerne."
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "**Harmonický priemer** $\\bar x_h$ používame pri priemere veličín, ktoré sú podielmi, napríklad priemernej rýchlosti pri rovnakých úsekoch dráhy. Pre náš súbor je $\\bar x_h\\approx 3{,}4884$.",
    "**Geometrický priemer** $\\bar x_g$ používame pri priemernom raste, napríklad pri priemernom tempe rastu alebo priemernom koeficiente zmeny. Pre náš súbor je $\\bar x_g\\approx 3{,}7585$.",
    "Pre kladné hodnoty platí $\\bar x_h\\le \\bar x_g\\le \\bar x$."
   ]
  },
  {
   "type": "text",
   "text": "**Modus** $\\hat x$ je najčastejšia hodnota, teda hodnota s najväčšou početnosťou. V súbore $2,\\ 3,\\ 5,\\ 5,\\ 5$ je modus $5$, lebo sa vyskytuje trikrát. Súbor môže mať aj viac módov: v súbore $1,\\ 1,\\ 2,\\ 3,\\ 3$ sú módy $1$ aj $3$. Ak sa každá hodnota vyskytuje rovnako často, napríklad v súbore $1,\\ 2,\\ 3,\\ 4$, súbor nemá modus."
  },
  {
   "type": "text",
   "text": "**Medián** $\\tilde x$ je prostredná hodnota variačného radu. Rozdeľuje zoradené hodnoty na dve rovnako veľké časti."
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "Nepárne $n$: medián je hodnota presne v strede. Pre $2,\\ 3,\\ 5,\\ 5,\\ 5$ je to tretia hodnota, teda $\\tilde x=5$.",
    "Párne $n$: medián je priemer dvoch prostredných hodnôt. Pre $1,\\ 2,\\ 4,\\ 7$ je $\\tilde x=\\frac{2+4}{2}=3$."
   ]
  },
  {
   "type": "text",
   "text": "Medián je menej citlivý na odľahlé hodnoty ako priemer. V súbore $2,\\ 3,\\ 4,\\ 5,\\ 26$ je medián $4$, ale priemer $\\frac{40}{5}=8$. Jedna veľká hodnota $26$ posunula priemer, medián však zostal uprostred bežných hodnôt."
  },
  {
   "type": "text",
   "text": "**Charakteristiky variability** hovoria, ako veľmi sú hodnoty rozptýlené okolo priemeru. Počítame ich pre súbor $2,\\ 3,\\ 5,\\ 5,\\ 5$ s priemerom $\\bar x=4$:"
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "**Variačné rozpätie** $R$ je rozdiel najväčšej a najmenšej hodnoty: $R=5-2=3$. Je jednoduché, ale závisí len od dvoch krajných hodnôt.",
    "**Priemerná odchýlka** $\\bar d$ je priemer vzdialeností hodnôt od priemeru: $\\bar d=\\frac{|2-4|+|3-4|+|5-4|+|5-4|+|5-4|}{5}=\\frac{6}{5}=1{,}2$.",
    "**Rozptyl** $s^2$ je priemer štvorcov odchýlok od priemeru: $s^2=\\frac{(2-4)^2+(3-4)^2+(5-4)^2+(5-4)^2+(5-4)^2}{5}=\\frac{8}{5}=1{,}6$. Štvorce spôsobia, že veľké odchýlky majú väčšiu váhu.",
    "**Smerodajná odchýlka** $s$ je odmocnina z rozptylu: $s=\\sqrt{1{,}6}\\approx 1{,}2649$. Má rovnaké jednotky ako pôvodné hodnoty, preto sa ľahšie interpretuje."
   ]
  },
  {
   "type": "text",
   "text": "**Šikmosť** $\\gamma_3$ hovorí, či je rozdelenie hodnôt symetrické. Ak $\\gamma_3>0$, rozdelenie má dlhší chvost vpravo (niekoľko nezvyčajne veľkých hodnôt). Ak $\\gamma_3<0$, má dlhší chvost vľavo. Ak $\\gamma_3=0$, je symetrické. Pre súbor $2,\\ 3,\\ 5,\\ 5,\\ 5$ je $\\gamma_3\\approx -0{,}5929$, teda chvost je dlhší vľavo."
  },
  {
   "type": "text",
   "text": "**Špicatosť** $\\gamma_4$ porovnáva rozdelenie s normálnym rozdelením. Ak $\\gamma_4>0$, je špicatejšie a má ťažšie chvosty, ak $\\gamma_4<0$, je plochejšie. Ak $\\gamma_4=0$, má rovnakú špicatosť ako normálne rozdelenie. Pre súbor $2,\\ 3,\\ 5,\\ 5,\\ 5$ je $\\gamma_4\\approx -1{,}4375$, teda rozdelenie je plochejšie."
  },
  {
   "type": "heading",
   "id": "triedenie",
   "text": "Štatistické triedenie",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Variačný rad",
   "blocks": [
    {
     "type": "text",
     "text": "Hodnoty usporiadané vzostupne $x_{(1)}\\le x_{(2)}\\le\\dots\\le x_{(n)}$; opakované hodnoty sa zapisujú toľkokrát, koľkokrát sa vyskytli."
    }
   ]
  },
  {
   "type": "table",
   "columns": [
    "Veličina",
    "Označenie",
    "Vzťah"
   ],
   "rows": [
    [
     "absolútna početnosť",
     "$n_i$",
     "počet výskytov hodnoty $x_i$"
    ],
    [
     "absolútna kumulatívna početnosť",
     "$N_i$",
     "$N_i=\\sum_{j=1}^{i}n_j$"
    ],
    [
     "relatívna početnosť",
     "$f_i$",
     "$f_i=\\frac{n_i}{n}$"
    ],
    [
     "relatívna kumulatívna početnosť",
     "$F_i$",
     "$F_i=\\sum_{j=1}^{i}f_j=\\frac{N_i}{n}$"
    ]
   ],
   "caption": "Variačná tabuľka"
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "malý rozsah ($n\\le 30$): variačná tabuľka jednotlivých hodnôt,",
    "veľký rozsah ($n>30$): triedenie do tried."
   ]
  },
  {
   "type": "heading",
   "id": "triedy",
   "text": "Triedenie do tried",
   "level": 2
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "Každá hodnota patrí práve do jednej triedy.",
    "Intervaly $I_k=\\langle a_k,b_k)$ a $I_m=\\langle a_m,b_m\\rangle$, alebo $I_k=(a_k,b_k\\rangle$ a $I_1=\\langle a_1,b_1\\rangle$.",
    "Triedny znak je stred intervalu $x_k=\\frac{a_k+b_k}{2}$.",
    "$\\sum n_k=N_m=n$, $\\sum f_k=F_m=1$."
   ]
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Variačné rozpätie a dĺžka intervalu",
   "tex": "R=x_{(n)}-x_{(1)},\\qquad h\\approx\\frac Rm"
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Počet tried",
   "blocks": [
    {
     "type": "math",
     "tex": "m\\approx\\sqrt n\\quad (n\\le 900)"
    },
    {
     "type": "math",
     "tex": "0{,}55\\,n^{0{,}4}\\le m\\le 1{,}25\\,n^{0{,}4}"
    },
    {
     "type": "math",
     "tex": "m\\approx 1+3{,}322\\log_{10}n"
    }
   ],
   "legend": "Prednáška uvádza aj $m\\le 5\\ln n$ pre $n>900$. Počet tried zaokrúhľujeme nahor a $a_1$ nedávame ďalej ako $\\frac h2$ pred $x_{\\min}$."
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "Na snímke 25 je $m\\approx 1+3{,}322\\ln n$. Sturgesovo pravidlo používa dekadický logaritmus: $1+3{,}322\\log_{10}n=1+\\log_2 n$."
    }
   ]
  },
  {
   "type": "heading",
   "id": "poloha",
   "text": "Charakteristiky polohy",
   "level": 2
  },
  {
   "type": "table",
   "columns": [
    "Priemer",
    "Malý rozsah",
    "Veľký rozsah"
   ],
   "rows": [
    [
     "aritmetický",
     "$\\bar x=\\frac1n\\sum_{i=1}^{n}x_i$",
     "$\\bar x=\\frac1n\\sum_{k=1}^{m}n_kx_k$"
    ],
    [
     "harmonický",
     "$\\bar x_h=\\left(\\frac1n\\sum_{i=1}^{n}\\frac1{x_i}\\right)^{-1}$",
     "$\\bar x_h=\\left(\\frac1n\\sum_{k=1}^{m}\\frac{n_k}{x_k}\\right)^{-1}$"
    ],
    [
     "geometrický",
     "$\\bar x_g=\\sqrt[n]{\\prod_{i=1}^{n}x_i}$",
     "$\\bar x_g=\\sqrt[n]{\\prod_{k=1}^{m}x_k^{n_k}}$"
    ]
   ]
  },
  {
   "type": "text",
   "text": "Platí $\\bar x_h\\le\\bar x_g\\le\\bar x$."
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Modus",
   "blocks": [
    {
     "type": "text",
     "text": "Najpočetnejšia hodnota znaku. Pre veľký rozsah:"
    },
    {
     "type": "math",
     "tex": "\\hat x=a_o+h\\,\\frac{d_1}{d_1+d_2}"
    }
   ],
   "legend": "$a_o$ – začiatok modálneho intervalu; $d_1=n_o-n_{o-1}$, $d_2=n_o-n_{o+1}$"
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Medián",
   "blocks": [
    {
     "type": "text",
     "text": "Prostredná hodnota variačného radu:"
    },
    {
     "type": "math",
     "tex": "\\tilde x=x_{\\left(\\frac{n+1}{2}\\right)}\\quad (n\\ \\text{nepárne})"
    },
    {
     "type": "math",
     "tex": "\\tilde x=\\frac12\\left(x_{\\left(\\frac n2\\right)}+x_{\\left(\\frac{n+2}{2}\\right)}\\right)\\quad (n\\ \\text{párne})"
    }
   ]
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Medián pre veľký rozsah",
   "tex": "\\tilde x=a_e+h\\,\\frac{\\frac{n+1}{2}-N_{e-1}}{n_e}",
   "legend": "$a_e$ – začiatok mediánového intervalu, $n_e$ – jeho početnosť; $N_{e-1}$ – kumulatívna početnosť predchádzajúceho intervalu"
  },
  {
   "type": "heading",
   "id": "variabilita",
   "text": "Charakteristiky variability",
   "level": 2
  },
  {
   "type": "table",
   "columns": [
    "Charakteristika",
    "Malý rozsah",
    "Veľký rozsah"
   ],
   "rows": [
    [
     "priemerná odchýlka",
     "$\\bar d=\\frac1n\\sum_{i=1}^{n}|x_i-\\bar x|$",
     "$\\bar d=\\frac1n\\sum_{k=1}^{m}n_k|x_k-\\bar x|$"
    ],
    [
     "rozptyl",
     "$s^2=\\frac1n\\sum_{i=1}^{n}(x_i-\\bar x)^2$",
     "$s^2=\\frac1n\\sum_{k=1}^{m}n_k(x_k-\\bar x)^2$"
    ],
    [
     "smerodajná odchýlka",
     "$s=\\sqrt{s^2}$",
     "$s=\\sqrt{s^2}$"
    ]
   ]
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Výpočtový tvar rozptylu",
   "tex": "s^2=\\frac1n\\sum_{k=1}^{m}n_kx_k^2-\\bar x^2=\\overline{x^2}-\\bar x^2"
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "list",
     "ordered": false,
     "items": [
      "V popisnej štatistike delíme rozptyl číslom $n$. V MATLAB-e preto var(x, 1) a std(x, 1).",
      "Na snímke 41 je vo výpočtovom tvare rozptylu $\\frac12$ namiesto $\\frac1n$.",
      "$\\sum (x_i-\\bar x)=0$, preto priemerná odchýlka používa absolútne hodnoty.",
      "Variačné rozpätie $R=x_{\\max}-x_{\\min}$ je veľmi citlivé na extrémne hodnoty."
     ]
    }
   ]
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "8.1 · Súbor malého rozsahu",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Pre súbor $2,3,3,5,5,5,6,8,9,9$ zostavte variačnú tabuľku a vypočítajte základné charakteristiky."
    },
    {
     "type": "text",
     "text": "*Zdroj: Vlastný príklad podľa prednášky 8*"
    }
   ],
   "steps": [
    {
     "text": "Variačná tabuľka:",
     "blocks": [
      {
       "type": "table",
       "columns": [
        "$i$",
        "$x_i$",
        "$n_i$",
        "$N_i$",
        "$f_i$",
        "$F_i$"
       ],
       "rows": [
        [
         "1",
         "2",
         "1",
         "1",
         "0,1",
         "0,1"
        ],
        [
         "2",
         "3",
         "2",
         "3",
         "0,2",
         "0,3"
        ],
        [
         "3",
         "5",
         "3",
         "6",
         "0,3",
         "0,6"
        ],
        [
         "4",
         "6",
         "1",
         "7",
         "0,1",
         "0,7"
        ],
        [
         "5",
         "8",
         "1",
         "8",
         "0,1",
         "0,8"
        ],
        [
         "6",
         "9",
         "2",
         "10",
         "0,2",
         "1,0"
        ]
       ]
      }
     ]
    },
    "$\\bar x=\\frac{55}{10}=5{,}5$, medián $\\tilde x=\\frac{5+5}2=5$, modus $\\hat x=5$.",
    "$\\bar x_h\\approx 4{,}3849$, $\\bar x_g\\approx 4{,}9453$.",
    "$\\bar d=2$, $s^2=5{,}65$, $s\\approx 2{,}3770$, $R=7$.",
    "$\\gamma_3\\approx 0{,}2010$, $\\gamma_4\\approx -1{,}2219$."
   ],
   "result": "$\\bar x=5{,}5$, $s^2=5{,}65$."
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "8.2 · Súbor veľkého rozsahu",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Pre triedne rozdelenie 80 vzoriek vypočítajte aritmetický priemer, modus, medián a rozptyl."
    },
    {
     "type": "text",
     "text": "*Zdroj: Domáca úloha KMTI FEI TUKE, úloha 3*"
    }
   ],
   "steps": [
    {
     "text": "Tabuľka triednych početností:",
     "blocks": [
      {
       "type": "table",
       "columns": [
        "$k$",
        "$a_k$",
        "$b_k$",
        "$x_k$",
        "$n_k$",
        "$N_k$"
       ],
       "rows": [
        [
         "1",
         "1,5",
         "1,9",
         "1,7",
         "2",
         "2"
        ],
        [
         "2",
         "1,9",
         "2,3",
         "2,1",
         "12",
         "14"
        ],
        [
         "3",
         "2,3",
         "2,7",
         "2,5",
         "22",
         "36"
        ],
        [
         "4",
         "2,7",
         "3,1",
         "2,9",
         "29",
         "65"
        ],
        [
         "5",
         "3,1",
         "3,5",
         "3,3",
         "15",
         "80"
        ]
       ]
      }
     ]
    },
    "$\\bar x=\\frac1{80}\\sum n_kx_k=2{,}715$.",
    {
     "text": "Modus (4. trieda):",
     "tex": "\\hat x=2{,}7+0{,}4\\cdot\\frac{7}{7+14}\\approx 2{,}8333"
    },
    {
     "text": "Medián (4. trieda):",
     "tex": "\\tilde x=2{,}7+0{,}4\\cdot\\frac{40{,}5-36}{29}\\approx 2{,}7621"
    },
    "$s^2\\approx 0{,}1718$."
   ],
   "result": "$\\bar x=2{,}715$, $\\hat x\\approx 2{,}8333$, $\\tilde x\\approx 2{,}7621$, $s^2\\approx 0{,}1718$."
  },
  {
   "type": "heading",
   "id": "momenty",
   "text": "Momenty",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Všeobecný moment $r$-tého rádu",
   "tex": "\\nu_r=\\frac1n\\sum_{i=1}^{n}x_i^r,\\qquad \\nu_r=\\frac1n\\sum_{k=1}^{m}n_kx_k^r"
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Centrálny moment $r$-tého rádu",
   "tex": "\\mu_r=\\frac1n\\sum_{i=1}^{n}(x_i-\\bar x)^r,\\qquad \\mu_r=\\frac1n\\sum_{k=1}^{m}n_k(x_k-\\bar x)^r"
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Vzťah všeobecných a centrálnych momentov",
   "blocks": [
    {
     "type": "math",
     "tex": "\\mu_r=\\sum_{i=0}^{r}(-1)^i\\binom ri\\nu_1^i\\,\\nu_{r-i}"
    },
    {
     "type": "list",
     "ordered": false,
     "items": [
      "$\\nu_0=1$, $\\nu_1=\\bar x$",
      "$\\mu_0=1$, $\\mu_1=0$",
      "$\\mu_2=\\nu_2-\\nu_1^2=s^2$",
      "$\\mu_3=\\nu_3-3\\nu_1\\nu_2+2\\nu_1^3$",
      "$\\mu_4=\\nu_4-4\\nu_1\\nu_3+6\\nu_1^2\\nu_2-3\\nu_1^4$"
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
     "text": "Na snímke 44 chýbajú mocniny: má byť $2\\nu_1^3$ a $6\\nu_1^2\\nu_2$."
    }
   ]
  },
  {
   "type": "heading",
   "id": "sikmost-spicatost",
   "text": "Šikmosť a špicatosť",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Koeficient šikmosti",
   "tex": "\\gamma_3=\\frac{\\mu_3}{s^3}=\\frac{\\mu_3}{\\sqrt{\\mu_2^3}}",
   "legend": "$\\gamma_3>0$ – dlhší chvost vpravo; $\\gamma_3=0$ – symetrické rozdelenie; $\\gamma_3<0$ – dlhší chvost vľavo"
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "Snímka 45 uvádza, že pri $\\gamma_3>0$ leží väčšina hodnôt napravo od priemeru. V skutočnosti kladná šikmosť znamená dlhý pravý chvost a väčšina hodnôt býva naľavo od priemeru."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Koeficient špicatosti (excesu)",
   "tex": "\\gamma_4=\\frac{\\mu_4}{s^4}-3=\\frac{\\mu_4}{\\mu_2^2}-3",
   "legend": "$\\gamma_4<0$ – plochejšie ako normálne rozdelenie; $\\gamma_4=0$ – rovnaká špicatosť; $\\gamma_4>0$ – špicatejšie"
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "Na snímke 46 je v druhom tvare $\\mu_3$ namiesto $\\mu_4$."
    }
   ]
  },
  {
   "type": "heading",
   "id": "grafy",
   "text": "Grafické zobrazenie",
   "level": 2
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "bodový diagram, spojnicový graf, polygón, frekvenčná krivka",
    "histogram – stĺpcový diagram nad triednymi intervalmi"
   ]
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Empirická distribučná funkcia",
   "blocks": [
    {
     "type": "math",
     "tex": "F(x)=\\begin{cases}0 & x\\le x_1\\\\ F_1 & x_1<x\\le x_2\\\\ \\vdots & \\\\ F_{m-1} & x_{m-1}<x\\le x_m\\\\ F_m & x>x_m\\end{cases}"
    }
   ]
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Vlastnosti empirickej distribučnej funkcie",
   "blocks": [
    {
     "type": "list",
     "ordered": false,
     "items": [
      "neklesajúca",
      "$F(-\\infty)=0$, $F(+\\infty)=1$",
      "zľava spojitá",
      "graf je schodkovitá krivka"
     ]
    }
   ]
  },
  {
   "type": "heading",
   "id": "matlab",
   "text": "MATLAB",
   "level": 2
  },
  {
   "type": "table",
   "columns": [
    "Charakteristika",
    "MATLAB"
   ],
   "rows": [
    [
     "aritmetický priemer",
     "mean(x)"
    ],
    [
     "medián, modus",
     "median(x), mode(x)"
    ],
    [
     "harmonický, geometrický priemer",
     "harmmean(x), geomean(x)"
    ],
    [
     "rozptyl, smerodajná odchýlka",
     "var(x, 1), std(x, 1)"
    ],
    [
     "priemerná odchýlka",
     "mad(x, 0)"
    ],
    [
     "variačné rozpätie",
     "range(x)"
    ],
    [
     "centrálny moment",
     "moment(x, r)"
    ],
    [
     "šikmosť",
     "skewness(x)"
    ],
    [
     "špicatosť",
     "kurtosis(x) - 3"
    ],
    [
     "frekvenčná tabuľka",
     "tabulate(x)"
    ]
   ]
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "Na snímke 55 sú symboly $\\gamma_3$ a $\\gamma_4$ pri kurtosis a skewness vymenené. Funkcia kurtosis neodčítava 3."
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
      "Pre veľký rozsah počítame s triednymi znakmi $x_k$ váženými $n_k$.",
      "Rozptyl delíme $n$.",
      "$\\mu_1=0$, $\\mu_2=s^2$.",
      "$\\gamma_3=\\mu_3/s^3$, $\\gamma_4=\\mu_4/s^4-3$."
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
    "$n$ (rozsah súboru) – počet hodnôt v štatistickom súbore",
    "$m$ – počet tried pri triedení do tried",
    "$i$ – index hodnoty alebo riadku variačnej tabuľky",
    "$k$ – index triedy",
    "$x_i$ – $i$-ta hodnota znaku",
    "$x_k$ (triedny znak) – stred $k$-tej triedy",
    "$n_k$ – absolútna početnosť $k$-tej triedy",
    "$\\bar x$ (aritmetický priemer) – súčet hodnôt vydelený ich počtom",
    "$\\bar x_h$ (harmonický priemer) – prevrátená hodnota aritmetického priemeru prevrátených hodnôt",
    "$\\bar x_g$ (geometrický priemer) – $n$-tá odmocnina zo súčinu všetkých hodnôt",
    "$\\hat x$ (modus) – najpočetnejšia hodnota znaku",
    "$\\tilde x$ (medián) – prostredná hodnota variačného radu",
    "$h$ (dĺžka intervalu) – dĺžka triedneho intervalu",
    "$a_o$ – začiatok modálneho intervalu, teda triedy s najväčšou početnosťou",
    "$n_o$ – absolútna početnosť modálneho intervalu",
    "$d_1$ – rozdiel početnosti modálneho intervalu a predchádzajúceho intervalu, $d_1=n_o-n_{o-1}$",
    "$d_2$ – rozdiel početnosti modálneho intervalu a nasledujúceho intervalu, $d_2=n_o-n_{o+1}$",
    "$a_e$ – začiatok mediánového intervalu, teda triedy, v ktorej leží medián",
    "$n_e$ – absolútna početnosť mediánového intervalu",
    "$N_{e-1}$ – absolútna kumulatívna početnosť intervalu pred mediánovým",
    "$\\bar d$ (priemerná odchýlka) – priemer absolútnych odchýlok hodnôt od aritmetického priemeru",
    "$s^2$ (rozptyl) – priemer štvorcov odchýlok od aritmetického priemeru; v popisnej štatistike sa delí $n$",
    "$s$ (smerodajná odchýlka) – odmocnina z rozptylu",
    "$\\overline{x^2}$ – priemer štvorcov hodnôt, $\\overline{x^2}=\\frac1n\\sum n_kx_k^2$",
    "$r$ – rád momentu",
    "$\\nu_r$ (všeobecný moment $r$-tého rádu) – priemer $r$-tých mocnín hodnôt",
    "$\\mu_r$ (centrálny moment $r$-tého rádu) – priemer $r$-tých mocnín odchýlok od aritmetického priemeru",
    "$\\mu_2$, $\\mu_3$, $\\mu_4$ – centrálne momenty 2., 3. a 4. rádu; platí $\\mu_2=s^2$",
    "$\\gamma_3$ (koeficient šikmosti) – miera nesymetrie rozdelenia",
    "$\\gamma_4$ (koeficient špicatosti, excesu) – porovnanie špicatosti rozdelenia s normálnym rozdelením"
   ]
  }
 ],
 "formulaSheet": [
  {
   "name": "Aritmetický priemer",
   "tex": "\\bar x=\\frac1n\\sum x_i=\\frac1n\\sum n_kx_k"
  },
  {
   "name": "Harmonický priemer",
   "tex": "\\bar x_h=\\left(\\frac1n\\sum\\frac1{x_i}\\right)^{-1}"
  },
  {
   "name": "Geometrický priemer",
   "tex": "\\bar x_g=\\sqrt[n]{\\prod x_i}"
  },
  {
   "name": "Modus (triedy)",
   "tex": "\\hat x=a_o+h\\,\\frac{d_1}{d_1+d_2}"
  },
  {
   "name": "Medián (triedy)",
   "tex": "\\tilde x=a_e+h\\,\\frac{\\frac{n+1}{2}-N_{e-1}}{n_e}"
  },
  {
   "name": "Priemerná odchýlka",
   "tex": "\\bar d=\\frac1n\\sum|x_i-\\bar x|"
  },
  {
   "name": "Rozptyl",
   "tex": "s^2=\\frac1n\\sum(x_i-\\bar x)^2=\\overline{x^2}-\\bar x^2"
  },
  {
   "name": "Všeobecný moment",
   "tex": "\\nu_r=\\frac1n\\sum x_i^r"
  },
  {
   "name": "Centrálny moment",
   "tex": "\\mu_r=\\frac1n\\sum(x_i-\\bar x)^r"
  },
  {
   "name": "Šikmosť",
   "tex": "\\gamma_3=\\frac{\\mu_3}{s^3}"
  },
  {
   "name": "Špicatosť",
   "tex": "\\gamma_4=\\frac{\\mu_4}{s^4}-3"
  }
 ],
 "questions": [
  {
   "id": "popisna-statistika-q01",
   "kind": "concept",
   "format": "single",
   "section": "pojmy",
   "points": 1,
   "prompt": "Ktoré kritérium merania má teplota v stupňoch Celzia?",
   "options": [
    "nominálne",
    "ordinálne",
    "pomerové",
    "intervalové"
   ],
   "answer": 3,
   "explanation": "Nula je len dohodnutá.",
   "source": "Prednáška 8"
  },
  {
   "id": "popisna-statistika-q02",
   "kind": "concept",
   "format": "single",
   "section": "triedenie",
   "points": 1,
   "prompt": "Čo je $F_i$ vo variačnej tabuľke?",
   "options": [
    "relatívna početnosť",
    "absolútna kumulatívna početnosť",
    "relatívna kumulatívna početnosť",
    "absolútna početnosť"
   ],
   "answer": 2,
   "explanation": "$F_i=N_i/n$.",
   "source": "Prednáška 8"
  },
  {
   "id": "popisna-statistika-q03",
   "kind": "calculation",
   "format": "numeric",
   "section": "triedy",
   "points": 2,
   "prompt": "Súbor má $n=64$ hodnôt. Aký počet tried dáva odhad $m\\approx\\sqrt n$?",
   "answer": 8,
   "tolerance": 0,
   "explanation": "$\\sqrt{64}=8$.",
   "source": "Prednáška 8"
  },
  {
   "id": "popisna-statistika-q04",
   "kind": "concept",
   "format": "single",
   "section": "poloha",
   "points": 1,
   "prompt": "Ktoré usporiadanie priemerov platí?",
   "options": [
    "$\\bar x_h\\le\\bar x_g\\le\\bar x$",
    "$\\bar x\\le\\bar x_g\\le\\bar x_h$",
    "$\\bar x_g\\le\\bar x_h\\le\\bar x$",
    "$\\bar x_h\\le\\bar x\\le\\bar x_g$"
   ],
   "answer": 0,
   "explanation": "Harmonický je najmenší, aritmetický najväčší.",
   "source": "Prednáška 8"
  },
  {
   "id": "popisna-statistika-q05",
   "kind": "calculation",
   "format": "numeric",
   "section": "poloha",
   "points": 2,
   "prompt": "Určte medián súboru 7, 2, 9, 4.",
   "answer": 5.5,
   "tolerance": 0.0001,
   "explanation": "Variačný rad 2, 4, 7, 9: $\\tilde x=\\frac{4+7}2=5{,}5$.",
   "source": "Prednáška 8"
  },
  {
   "id": "popisna-statistika-q06",
   "kind": "calculation",
   "format": "numeric",
   "section": "poloha",
   "points": 2,
   "prompt": "Modálny interval začína v $a_o=10$, $h=5$, $n_{o-1}=6$, $n_o=12$, $n_{o+1}=10$. Vypočítajte modus.",
   "answer": 13.75,
   "tolerance": 0.0001,
   "explanation": "$d_1=6$, $d_2=2$, $\\hat x=10+5\\cdot\\frac68=13{,}75$.",
   "source": "Prednáška 8"
  },
  {
   "id": "popisna-statistika-q07",
   "kind": "calculation",
   "format": "numeric",
   "section": "variabilita",
   "points": 2,
   "prompt": "Vypočítajte rozptyl súboru 1, 3, 5.",
   "answer": 2.6667,
   "tolerance": 0.0005,
   "explanation": "$\\bar x=3$, $s^2=\\frac{4+0+4}{3}\\approx 2{,}6667$.",
   "source": "Prednáška 8"
  },
  {
   "id": "popisna-statistika-q08",
   "kind": "concept",
   "format": "single",
   "section": "momenty",
   "points": 1,
   "prompt": "Akú hodnotu má centrálny moment $\\mu_1$?",
   "options": [
    "$0$",
    "$\\bar x$",
    "$s^2$",
    "$1$"
   ],
   "answer": 0,
   "explanation": "Súčet odchýlok od priemeru je nulový.",
   "source": "Prednáška 8"
  },
  {
   "id": "popisna-statistika-q09",
   "kind": "concept",
   "format": "single",
   "section": "sikmost-spicatost",
   "points": 1,
   "prompt": "Čo znamená $\\gamma_4>0$?",
   "options": [
    "Rozdelenie je plochejšie ako normálne.",
    "Rozdelenie je zošikmené doprava.",
    "Rozptyl je nulový.",
    "Rozdelenie je špicatejšie ako normálne."
   ],
   "answer": 3,
   "explanation": "$\\gamma_4$ je koeficient špicatosti.",
   "source": "Prednáška 8"
  },
  {
   "id": "popisna-statistika-q10",
   "kind": "concept",
   "format": "multi",
   "section": "grafy",
   "points": 1,
   "prompt": "Ktoré vlastnosti má empirická distribučná funkcia?",
   "options": [
    "je neklesajúca",
    "je klesajúca",
    "je zľava spojitá",
    "je hladká krivka bez skokov",
    "$F(+\\infty)=1$"
   ],
   "answer": [
    0,
    2,
    4
   ],
   "explanation": "Je to schodkovitá neklesajúca funkcia.",
   "source": "Prednáška 8"
  },
  {
   "id": "popisna-statistika-q11",
   "kind": "concept",
   "format": "single",
   "section": "matlab",
   "points": 1,
   "prompt": "Ktorý príkaz MATLAB-u dá rozptyl delený $n$?",
   "options": [
    "mad(x)",
    "var(x, 1)",
    "var(x)",
    "std(x)"
   ],
   "answer": 1,
   "explanation": "var(x) delí $n-1$.",
   "source": "Prednáška 8"
  },
  {
   "id": "popisna-statistika-q12",
   "kind": "calculation",
   "format": "steps",
   "section": "poloha",
   "points": 3,
   "prompt": "$n=49$, mediánový interval začína v $a_e=20$, $h=4$, $N_{e-1}=15$, $n_e=20$. Vypočítajte medián.",
   "answer": 22,
   "tolerance": 0.0001,
   "label": "\\tilde x",
   "steps": [
    "$\\frac{n+1}{2}=25$.",
    {
     "text": "Dosadenie:",
     "tex": "\\tilde x=20+4\\cdot\\frac{25-15}{20}=22"
    }
   ],
   "explanation": "Použijeme interpolačný vzorec pre medián.",
   "source": "Prednáška 8"
  },
  {
   "id": "popisna-statistika-q13",
   "kind": "concept",
   "format": "single",
   "section": "poloha",
   "points": 1,
   "prompt": "Ktorý priemer je definovaný vzorcom $$\\bar{x}_h = \\left(\\frac{1}{n}\\sum_{i=1}^{n}\\frac{1}{x_i}\\right)^{-1}?$$",
   "options": [
    "Harmonický priemer",
    "Geometrický priemer",
    "Aritmetický priemer",
    "Kvadratický priemer"
   ],
   "answer": 0,
   "explanation": "Prevrátená hodnota aritmetického priemeru prevrátených hodnôt je **harmonický priemer** $\\bar{x}_h$ (používa sa napr. pre priemernú rýchlosť na rovnakých úsekoch).",
   "source": "Prednáška 8 · Vzorce"
  },
  {
   "id": "popisna-statistika-q14",
   "kind": "concept",
   "format": "single",
   "section": "poloha",
   "points": 1,
   "prompt": "Čo počíta interpolačný vzorec $$\\hat{x} = a_o + h\\,\\frac{d_1}{d_1 + d_2}, \\quad d_1 = n_o - n_{o-1},\\ d_2 = n_o - n_{o+1}$$ pre triedené (intervalové) dáta?",
   "options": [
    "Modus pre dáta zoskupené do tried",
    "Medián pre dáta zoskupené do tried",
    "Aritmetický priemer pre triedené dáta",
    "Kvartilové rozpätie"
   ],
   "answer": 0,
   "explanation": "Vzorec interpoluje vrchol (najčastejšiu hodnotu) v modálnej triede $\\langle a_o, b_o)$ pomocou rozdielov početností so susednými triedami — je to **modus pre triedené dáta**.",
   "source": "Prednáška 8 · Vzorce"
  },
  {
   "id": "popisna-statistika-q15",
   "kind": "concept",
   "format": "single",
   "section": "poloha",
   "points": 1,
   "prompt": "Ktorú charakteristiku polohy určuje vzorec $$\\tilde{x} = a_e + h\\,\\frac{\\frac{n+1}{2} - N_{e-1}}{n_e}$$ pre intervalové triedy?",
   "options": [
    "Medián pre dáta zoskupené do tried",
    "Modus pre dáta zoskupené do tried",
    "Vážený aritmetický priemer",
    "Priemernú absolútnu odchýlku"
   ],
   "answer": 0,
   "explanation": "Kumulatívna početnosť $N_{e-1}$ pred mediánovou triedou a pozícia $\\frac{n+1}{2}$ určujú **medián pre triedené dáta**.",
   "source": "Prednáška 8 · Vzorce"
  },
  {
   "id": "popisna-statistika-q16",
   "kind": "concept",
   "format": "single",
   "section": "variabilita",
   "points": 1,
   "prompt": "Ktorú charakteristiku vyjadruje vzorec $$s^2 = \\frac{1}{n}\\sum_{i=1}^{n}(x_i - \\bar{x})^2 = \\overline{x^2} - \\bar{x}^2?$$",
   "options": [
    "Rozptyl (disperzia) v popisnej štatistike (deliteľ $n$, t. j. $\\mu_2$)",
    "Výberový rozptyl v štatistických odhadoch (deliteľ $n-1$)",
    "Priemernú absolútnu odchýlku $\\bar{d}$",
    "Koeficient šikmosti $\\gamma_3$"
   ],
   "answer": 0,
   "explanation": "V popisnej štatistike (Prednáška 8) sa rozptyl definuje ako druhý centrálny moment $\\mu_2$ s deliteľom $n$ (v MATLABe `var(x, 1)`).",
   "source": "Prednáška 8 · Vzorce"
  },
  {
   "id": "popisna-statistika-q17",
   "kind": "concept",
   "format": "single",
   "section": "sikmost-spicatost",
   "points": 1,
   "prompt": "Čo vyjadruje koeficient $$\\gamma_4 = \\frac{\\mu_4}{s^4} - 3?$$",
   "options": [
    "Koeficient špicatosti (ekcesu) rozdelenia",
    "Koeficient šikmosti (asymetrie) rozdelenia",
    "Variačný koeficient",
    "Koeficient determinácie"
   ],
   "answer": 0,
   "explanation": "Podiel štvrtého centrálneho momentu $\\mu_4$ a $s^4$ zmenšený o $3$ (referenčná hodnota normálneho rozdelenia) je **koeficient špicatosti** $\\gamma_4$.",
   "source": "Prednáška 8 · Vzorce"
  },
  {
   "id": "popisna-statistika-q18",
   "kind": "calculation",
   "format": "steps",
   "section": "poloha",
   "points": 3,
   "prompt": "Pri kontrole odchýlok rozmerov súčiastok (C-09, úloha 4) má modálna trieda interval $\\langle -0{,}5;\\, 0{,}5)$ s početnosťou $n_o = 290$. Susedné triedy majú početnosti $n_{o-1} = 101$ a $n_{o+1} = 92$. Vypočítajte modus $\\hat{x}$ v mm (na 4 desatinné miesta).",
   "answer": -0.0116,
   "tolerance": 0.001,
   "label": "\\hat{x}",
   "steps": [
    "Parametre modálnej triedy: $a_o = -0{,}5$, šírka triedy $h = 0{,}5 - (-0{,}5) = 1$.",
    "Rozdiely početností: $d_1 = 290 - 101 = 189$, $d_2 = 290 - 92 = 198$.",
    {
     "text": "Dosadíme do vzorca pre modus:",
     "tex": "\\hat{x} = -0{,}5 + 1\\cdot\\frac{189}{189 + 198} = -0{,}5 + \\frac{189}{387} \\approx -0{,}0116\\text{ mm}"
    }
   ],
   "explanation": "Interpolovaný modus leží takmer presne v nule: $\\hat{x} \\approx -0{,}0116$ mm.",
   "source": "Cvičenie C-09 (úloha 04)"
  },
  {
   "id": "popisna-statistika-q19",
   "kind": "calculation",
   "format": "numeric",
   "section": "poloha",
   "points": 2,
   "prompt": "Boli namerané časy príchodov $16$ študentov pred začiatkom prednášky (v minútach): $5{,}1;\\, 0{,}5;\\, 2{,}2;\\, 2{,}5;\\, 7{,}1;\\, 1{,}6;\\, -2{,}3;\\, 2{,}8;\\, 4{,}0;\\, 3{,}3;\\, 6{,}7;\\, -3{,}9;\\, 1{,}9;\\, 2{,}4;\\, 1{,}6;\\, -1{,}1$. Vypočítajte výberový priemer $\\bar{x}$.",
   "answer": 2.15,
   "tolerance": 0.01,
   "unit": "min",
   "label": "\\bar{x}",
   "explanation": "Súčet všetkých 16 hodnôt je $\\sum x_i = 34{,}4$. Preto $\\bar{x} = \\frac{34{,}4}{16} = 2{,}15$ min.",
   "source": "Cvičenie C-09 (úloha 06)"
  },
  {
   "id": "popisna-statistika-q20",
   "kind": "calculation",
   "format": "steps",
   "section": "variabilita",
   "points": 3,
   "prompt": "V laboratóriu merali percentuálny obsah medi v zliatine: $x_i = (3{,}0;\\, 3{,}3;\\, 3{,}6;\\, 3{,}9;\\, 4{,}2;\\, 4{,}5;\\, 4{,}8)$ s početnosťami $n_i = (4, 7, 12, 18, 21, 13, 5)$ ($n = 80$). Vypočítajte výberový priemer $\\bar{x}$.",
   "answer": 3.99,
   "tolerance": 0.005,
   "unit": "%",
   "label": "\\bar{x}",
   "steps": [
    "Celkový počet meraní: $n = 4+7+12+18+21+13+5 = 80$.",
    "Vážený súčet: $\\sum n_i x_i = 4(3{,}0)+7(3{,}3)+12(3{,}6)+18(3{,}9)+21(4{,}2)+13(4{,}5)+5(4{,}8) = 319{,}2$.",
    {
     "text": "Výberový priemer:",
     "tex": "\\bar{x} = \\frac{319{,}2}{80} = 3{,}99\\,\\%"
    }
   ],
   "explanation": "Priemerný obsah medi je presne $\\bar{x} = 3{,}99\\,\\%$ (výberový rozptyl s deliteľom $n-1$ je $s^2 \\approx 0{,}2128$, smerodajná odchýlka $s \\approx 0{,}4613\\,\\%$).",
   "source": "Cvičenie C-09 (úloha 07)"
  }
 ]
});
