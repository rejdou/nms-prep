// Prednáška 1: Chyby pri numerických výpočtoch
NMSContent.addTopic({
 "id": "chyby",
 "order": 1,
 "title": "Chyby pri numerických výpočtoch",
 "shortTitle": "Chyby výpočtov",
 "part": "numerika",
 "source": "Prednáška 1 · Š. Berežný, J. Valiska · NMPaŠ, TUKE FEI (13 snímok)",
 "theory": [
  {
   "type": "text",
   "text": "Absolútna a relatívna chyba, ich odhady, zaokrúhľovanie a šírenie chýb pri aritmetických operáciách a výpočte funkčnej hodnoty."
  },
  {
   "type": "heading",
   "id": "zdroje",
   "text": "Zdroje chýb",
   "level": 2
  },
  {
   "type": "text",
   "text": "Pri numerických výpočtoch rozlišujeme štyri typy chýb:"
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "chyby matematického modelu,",
    "chyby vstupných údajov (namerané dáta),",
    "chyby numerickej metódy,",
    "chyby spojené so zaokrúhľovaním (šírenie chyby)."
   ]
  },
  {
   "type": "heading",
   "id": "absolutna-relativna",
   "text": "Absolútna a relatívna chyba",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Absolútna chyba",
   "blocks": [
    {
     "type": "text",
     "text": "Nech $x$ je presná hodnota čísla a $x^{(\\ast)}$ jej aproximácia. **Absolútna chyba** aproximácie je"
    },
    {
     "type": "math",
     "tex": "ER\\left(x^{(\\ast)}\\right)=\\left|x-x^{(\\ast)}\\right|"
    }
   ]
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Relatívna chyba",
   "blocks": [
    {
     "type": "text",
     "text": "**Relatívna chyba** aproximácie je podiel absolútnej chyby a absolútnej hodnoty aproximácie:"
    },
    {
     "type": "math",
     "tex": "ER_r\\left(x^{(\\ast)}\\right)=\\frac{\\left|x-x^{(\\ast)}\\right|}{\\left|x^{(\\ast)}\\right|}"
    }
   ]
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "Relatívna chyba sa často vyjadruje v percentách.",
    "Relatívnu chybu uprednostňujeme, keď je presná hodnota $x$ veľmi malá alebo veľmi veľká."
   ]
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "V tejto prednáške sa pri relatívnej chybe delí **aproximáciou** $\\left|x^{(\\ast)}\\right|$, nie presnou hodnotou $x$."
    }
   ]
  },
  {
   "type": "heading",
   "id": "odhad",
   "text": "Odhad chyby",
   "level": 2
  },
  {
   "type": "text",
   "text": "Presnú hodnotu $x$ zvyčajne nepoznáme, preto namiesto skutočnej chyby pracujeme s jej horným odhadom (označuje sa čiarou nad symbolom)."
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Odhad absolútnej chyby",
   "blocks": [
    {
     "type": "text",
     "text": "**Odhad absolútnej chyby** (hraničná absolútna chyba) je každé nezáporné číslo $\\overline{ER}\\left(x^{(\\ast)}\\right)$, pre ktoré platí"
    },
    {
     "type": "math",
     "tex": "\\left|x-x^{(\\ast)}\\right|\\le \\overline{ER}\\left(x^{(\\ast)}\\right)"
    },
    {
     "type": "math",
     "tex": "x\\in\\left\\langle x^{(\\ast)}-\\overline{ER}\\left(x^{(\\ast)}\\right),\\, x^{(\\ast)}+\\overline{ER}\\left(x^{(\\ast)}\\right)\\right\\rangle"
    },
    {
     "type": "text",
     "text": "Symbolický zápis: $x=x^{(\\ast)}\\pm\\overline{ER}\\left(x^{(\\ast)}\\right)$."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Odhad relatívnej chyby",
   "blocks": [
    {
     "type": "text",
     "text": "**Odhad relatívnej chyby** (hraničná relatívna chyba) je každé nezáporné číslo $\\overline{ER}_r\\left(x^{(\\ast)}\\right)$, pre ktoré pri $x^{(\\ast)}\\ne 0$ platí"
    },
    {
     "type": "math",
     "tex": "\\frac{\\left|x-x^{(\\ast)}\\right|}{\\left|x^{(\\ast)}\\right|}\\le \\overline{ER}_r\\left(x^{(\\ast)}\\right)"
    },
    {
     "type": "text",
     "text": "Symbolický zápis: $x=x^{(\\ast)}\\cdot\\left(1\\pm\\overline{ER}_r\\left(x^{(\\ast)}\\right)\\right)$."
    }
   ]
  },
  {
   "type": "heading",
   "id": "zaokruhlovanie",
   "text": "Zaokrúhľovanie",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Zaokrúhľovanie",
   "blocks": [
    {
     "type": "text",
     "text": "Nech $x$ je reálne číslo s nekonečným desatinným zápisom a $x^{(d)}$ má $d$ desatinných miest. Číslo $x^{(d)}$ je **správne zaokrúhlenou hodnotou** čísla $x$, ak"
    },
    {
     "type": "math",
     "tex": "\\left|x-x^{(d)}\\right|\\le \\frac12\\cdot 10^{-d}"
    }
   ]
  },
  {
   "type": "text",
   "text": "Napríklad pri zaokrúhlení na 3 desatinné miesta sa $x$ od $x^{(3)}$ nesmie líšiť o viac ako $\\frac12\\cdot 10^{-3}=0{,}0005$."
  },
  {
   "type": "heading",
   "id": "sirenie",
   "text": "Šírenie chýb pri aritmetických operáciách",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Chyba súčtu a rozdielu",
   "blocks": [
    {
     "type": "text",
     "text": "Nech $x^{(\\ast)}$ a $y^{(\\ast)}$ sú aproximácie čísel $x$ a $y$. Potom"
    },
    {
     "type": "math",
     "tex": "\\left|ER\\left(x^{(\\ast)}\\pm y^{(\\ast)}\\right)\\right|\\le \\overline{ER}\\left(x^{(\\ast)}\\right)+\\overline{ER}\\left(y^{(\\ast)}\\right)"
    }
   ]
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Absolútna chyba súčinu",
   "blocks": [
    {
     "type": "math",
     "tex": "\\left|ER\\left(x^{(\\ast)}\\cdot y^{(\\ast)}\\right)\\right|\\le \\left|x^{(\\ast)}\\right|\\overline{ER}\\left(y^{(\\ast)}\\right)+\\left|y^{(\\ast)}\\right|\\overline{ER}\\left(x^{(\\ast)}\\right)+\\overline{ER}\\left(x^{(\\ast)}\\right)\\overline{ER}\\left(y^{(\\ast)}\\right)"
    }
   ]
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Absolútna chyba podielu",
   "blocks": [
    {
     "type": "math",
     "tex": "\\left|ER\\left(\\frac{x^{(\\ast)}}{y^{(\\ast)}}\\right)\\right|\\le \\frac{\\left|x^{(\\ast)}\\right|\\overline{ER}\\left(y^{(\\ast)}\\right)+\\left|y^{(\\ast)}\\right|\\overline{ER}\\left(x^{(\\ast)}\\right)}{\\left|y^{(\\ast)}\\right|\\left(\\left|y^{(\\ast)}\\right|-\\overline{ER}\\left(y^{(\\ast)}\\right)\\right)}"
    }
   ]
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Relatívna chyba súčinu a podielu",
   "blocks": [
    {
     "type": "math",
     "tex": "\\left|ER_r\\left(x^{(\\ast)}\\cdot y^{(\\ast)}\\right)\\right|\\le \\overline{ER}_r\\left(x^{(\\ast)}\\right)+\\overline{ER}_r\\left(y^{(\\ast)}\\right)"
    },
    {
     "type": "math",
     "tex": "\\left|ER_r\\left(\\frac{x^{(\\ast)}}{y^{(\\ast)}}\\right)\\right|\\le \\overline{ER}_r\\left(x^{(\\ast)}\\right)+\\overline{ER}_r\\left(y^{(\\ast)}\\right)"
    },
    {
     "type": "text",
     "text": "Ide o približné odhady; sú presné, ak sú relatívne chyby malé."
    }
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
      "Pri súčte aj **rozdieli** sa absolútne chyby sčítavajú.",
      "Pri súčine a podiele sa sčítavajú relatívne chyby.",
      "Odčítanie dvoch takmer rovnakých čísel dáva malý výsledok s veľkou relatívnou chybou."
     ]
    }
   ]
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "1.1 · Šírenie chyby",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Dané sú $x=2{,}5\\pm 0{,}01$ a $y=1{,}2\\pm 0{,}02$. Odhadnite chybu súčtu, súčinu a podielu $x/y$."
    },
    {
     "type": "text",
     "text": "*Zdroj: Vlastný príklad podľa prednášky 1*"
    }
   ],
   "steps": [
    {
     "text": "Súčet:",
     "tex": "x+y=3{,}7\\pm 0{,}03"
    },
    {
     "text": "Súčin:",
     "tex": "\\overline{ER}(x^{(\\ast)}y^{(\\ast)})=2{,}5\\cdot 0{,}02+1{,}2\\cdot 0{,}01+0{,}01\\cdot 0{,}02=0{,}0622"
    },
    {
     "text": "Podiel:",
     "tex": "\\overline{ER}\\!\\left(\\tfrac{x^{(\\ast)}}{y^{(\\ast)}}\\right)=\\frac{2{,}5\\cdot 0{,}02+1{,}2\\cdot 0{,}01}{1{,}2\\cdot(1{,}2-0{,}02)}\\approx 0{,}0438"
    },
    {
     "text": "Relatívna chyba súčinu aj podielu:",
     "tex": "\\frac{0{,}01}{2{,}5}+\\frac{0{,}02}{1{,}2}\\approx 0{,}0207"
    }
   ],
   "result": "$x+y=3{,}7\\pm 0{,}03$, $x\\cdot y=3\\pm 0{,}0622$, $x/y\\approx 2{,}0833\\pm 0{,}0438$."
  },
  {
   "type": "heading",
   "id": "funkcna-hodnota",
   "text": "Chyba funkčnej hodnoty",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Chyba pri výpočte funkčnej hodnoty",
   "blocks": [
    {
     "type": "text",
     "text": "Nech $x_i^{(\\ast)}$ sú aproximácie čísel $x_i$, $i=1,\\dots,n$, a $ER(i)$ je chyba $i$-tej premennej. Pre $y=f(x_1,\\dots,x_n)$ platí"
    },
    {
     "type": "math",
     "tex": "f(x_1,\\dots,x_n)-f\\left(x_1^{(\\ast)},\\dots,x_n^{(\\ast)}\\right)\\approx \\sum_{i=1}^{n} ER(i)\\,\\frac{\\partial f}{\\partial x_i}"
    }
   ]
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Odhad absolútnej chyby funkčnej hodnoty",
   "tex": "\\overline{ER}(f)\\approx \\sum_{i=1}^{n}\\left|\\frac{\\partial f}{\\partial x_i}\\right|\\overline{ER}(i)",
   "legend": "Parciálne derivácie vyčíslime v bode $\\left(x_1^{(\\ast)},\\dots,x_n^{(\\ast)}\\right)$. Absolútne hodnoty zabezpečia, že sa chyby navzájom nevyrušia."
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "1.2 · Chyba funkcie dvoch premenných",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Funkcia $f(x,y)=x^2y$, $x=2\\pm 0{,}01$, $y=3\\pm 0{,}02$. Odhadnite absolútnu chybu hodnoty $f$."
    },
    {
     "type": "text",
     "text": "*Zdroj: Vlastný príklad podľa prednášky 1*"
    }
   ],
   "steps": [
    "Hodnota funkcie: $f(2,3)=12$.",
    {
     "text": "Parciálne derivácie:",
     "tex": "\\frac{\\partial f}{\\partial x}=2xy=12,\\qquad \\frac{\\partial f}{\\partial y}=x^2=4"
    },
    {
     "text": "Odhad chyby:",
     "tex": "\\overline{ER}(f)\\approx 12\\cdot 0{,}01+4\\cdot 0{,}02=0{,}2"
    }
   ],
   "result": "$f=12\\pm 0{,}2$."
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
      "Absolútna chyba je $\\left|x-x^{(\\ast)}\\right|$, relatívna ju delí $\\left|x^{(\\ast)}\\right|$.",
      "Správne zaokrúhlenie na $d$ desatinných miest má chybu najviac $\\frac12\\cdot 10^{-d}$.",
      "Súčet a rozdiel: sčítavame absolútne chyby. Súčin a podiel: sčítavame relatívne chyby.",
      "Chyba funkčnej hodnoty sa odhaduje pomocou parciálnych derivácií."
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
    "$x$ – presná hodnota čísla",
    "$x^{(\\ast)}$ (aproximácia) – približná hodnota čísla $x$",
    "$y$, $y^{(\\ast)}$ – presná hodnota a aproximácia druhého čísla",
    "$ER\\left(x^{(\\ast)}\\right)$ (absolútna chyba) – absolútna hodnota rozdielu presnej hodnoty a aproximácie",
    "$ER_r\\left(x^{(\\ast)}\\right)$ (relatívna chyba) – absolútna chyba vydelená absolútnou hodnotou aproximácie $\\left|x^{(\\ast)}\\right|$",
    "$\\overline{ER}\\left(x^{(\\ast)}\\right)$ (odhad absolútnej chyby, hraničná absolútna chyba) – horná hranica absolútnej chyby; čiara nad symbolom znamená horný odhad",
    "$\\overline{ER}_r\\left(x^{(\\ast)}\\right)$ (odhad relatívnej chyby, hraničná relatívna chyba) – horná hranica relatívnej chyby",
    "$ER_r$ – vo vzorci pre relatívnu chybu súčinu a podielu relatívna chyba výsledku",
    "$d$ – počet desatinných miest, na ktoré zaokrúhľujeme",
    "$x^{(d)}$ – hodnota $x$ zaokrúhlená na $d$ desatinných miest",
    "$f$ – funkcia viacerých premenných, ktorej hodnotu počítame",
    "$n$ – počet premenných funkcie $f$",
    "$i$ – index premennej, $i=1,\\dots,n$",
    "$x_i$, $x_i^{(\\ast)}$ – presná hodnota a aproximácia $i$-tej premennej",
    "$ER(i)$ – chyba $i$-tej premennej",
    "$\\frac{\\partial f}{\\partial x_i}$ (parciálna derivácia) – derivácia funkcie $f$ podľa premennej $x_i$"
   ]
  }
 ],
 "formulaSheet": [
  {
   "name": "Absolútna chyba",
   "tex": "ER\\left(x^{(\\ast)}\\right)=\\left|x-x^{(\\ast)}\\right|"
  },
  {
   "name": "Relatívna chyba",
   "tex": "ER_r\\left(x^{(\\ast)}\\right)=\\frac{\\left|x-x^{(\\ast)}\\right|}{\\left|x^{(\\ast)}\\right|}"
  },
  {
   "name": "Zaokrúhlenie na $d$ miest",
   "tex": "\\left|x-x^{(d)}\\right|\\le \\frac12\\cdot 10^{-d}"
  },
  {
   "name": "Chyba súčtu a rozdielu",
   "tex": "\\left|ER\\left(x^{(\\ast)}\\pm y^{(\\ast)}\\right)\\right|\\le \\overline{ER}\\left(x^{(\\ast)}\\right)+\\overline{ER}\\left(y^{(\\ast)}\\right)"
  },
  {
   "name": "Absolútna chyba súčinu",
   "tex": "\\left|ER\\left(x^{(\\ast)}y^{(\\ast)}\\right)\\right|\\le \\left|x^{(\\ast)}\\right|\\overline{ER}\\left(y^{(\\ast)}\\right)+\\left|y^{(\\ast)}\\right|\\overline{ER}\\left(x^{(\\ast)}\\right)+\\overline{ER}\\left(x^{(\\ast)}\\right)\\overline{ER}\\left(y^{(\\ast)}\\right)"
  },
  {
   "name": "Absolútna chyba podielu",
   "tex": "\\left|ER\\left(\\frac{x^{(\\ast)}}{y^{(\\ast)}}\\right)\\right|\\le \\frac{\\left|x^{(\\ast)}\\right|\\overline{ER}\\left(y^{(\\ast)}\\right)+\\left|y^{(\\ast)}\\right|\\overline{ER}\\left(x^{(\\ast)}\\right)}{\\left|y^{(\\ast)}\\right|\\left(\\left|y^{(\\ast)}\\right|-\\overline{ER}\\left(y^{(\\ast)}\\right)\\right)}"
  },
  {
   "name": "Relatívna chyba súčinu a podielu",
   "tex": "\\left|ER_r\\right|\\le \\overline{ER}_r\\left(x^{(\\ast)}\\right)+\\overline{ER}_r\\left(y^{(\\ast)}\\right)"
  },
  {
   "name": "Chyba funkčnej hodnoty",
   "tex": "f(x_1,\\dots,x_n)-f\\left(x_1^{(\\ast)},\\dots,x_n^{(\\ast)}\\right)\\approx \\sum_{i=1}^{n} ER(i)\\,\\frac{\\partial f}{\\partial x_i}"
  }
 ],
 "questions": [
  {
   "id": "chyby-q01",
   "kind": "concept",
   "format": "multi",
   "section": "zdroje",
   "points": 1,
   "prompt": "Ktoré z uvedených patria medzi zdroje chýb pri numerických výpočtoch?",
   "options": [
    "chyby spôsobené použitím presnej analytickej hodnoty",
    "chyby vstupných údajov",
    "chyby numerickej metódy",
    "chyby zaokrúhľovania",
    "chyby matematického modelu"
   ],
   "answer": [
    1,
    2,
    3,
    4
   ],
   "explanation": "Prednáška uvádza štyri zdroje: model, vstupné údaje, numerická metóda a zaokrúhľovanie.",
   "source": "Prednáška 1"
  },
  {
   "id": "chyby-q02",
   "kind": "concept",
   "format": "single",
   "section": "absolutna-relativna",
   "points": 1,
   "prompt": "Ktorý výraz je podľa prednášky relatívna chyba aproximácie $x^{(\\ast)}$?",
   "options": [
    "$\\frac{\\left|x^{(\\ast)}\\right|}{\\left|x-x^{(\\ast)}\\right|}$",
    "$x^{(\\ast)}-x$",
    "$\\frac{\\left|x-x^{(\\ast)}\\right|}{\\left|x^{(\\ast)}\\right|}$",
    "$\\left|x-x^{(\\ast)}\\right|$"
   ],
   "answer": 2,
   "explanation": "Relatívna chyba je absolútna chyba vydelená absolútnou hodnotou aproximácie.",
   "source": "Prednáška 1"
  },
  {
   "id": "chyby-q03",
   "kind": "concept",
   "format": "single",
   "section": "absolutna-relativna",
   "points": 1,
   "prompt": "Kedy sa uprednostňuje relatívna chyba pred absolútnou?",
   "options": [
    "Keď poznáme presnú hodnotu a chceme ju zväčšiť.",
    "Keď je presná hodnota veľmi malá alebo veľmi veľká.",
    "Keď je aproximácia rovná nule.",
    "Len pri sčítavaní dvoch čísel."
   ],
   "answer": 1,
   "explanation": "Pri veľmi malých alebo veľmi veľkých číslach samotná absolútna chyba nevystihuje kvalitu aproximácie.",
   "source": "Prednáška 1"
  },
  {
   "id": "chyby-q04",
   "kind": "concept",
   "format": "fill",
   "section": "odhad",
   "points": 1,
   "prompt": "Ako sa inak nazýva odhad absolútnej chyby? (… absolútna chyba)",
   "answer": [
    "hraničná",
    "hraničná absolútna chyba"
   ],
   "explanation": "Odhad absolútnej chyby sa nazýva aj hraničná absolútna chyba.",
   "source": "Prednáška 1"
  },
  {
   "id": "chyby-q05",
   "kind": "calculation",
   "format": "numeric",
   "section": "odhad",
   "points": 2,
   "prompt": "Číslo $x=4{,}0\\pm 0{,}02$. Aký je odhad relatívnej chyby v percentách?",
   "answer": 0.5,
   "tolerance": 0.001,
   "unit": "%",
   "explanation": "$\\overline{ER}_r=0{,}02/4{,}0=0{,}005=0{,}5\\,\\%$.",
   "source": "Prednáška 1"
  },
  {
   "id": "chyby-q06",
   "kind": "calculation",
   "format": "numeric",
   "section": "zaokruhlovanie",
   "points": 2,
   "prompt": "O koľko najviac sa môže číslo líšiť od svojej správne zaokrúhlenej hodnoty na 2 desatinné miesta?",
   "answer": 0.005,
   "tolerance": 0.00001,
   "explanation": "$\\frac12\\cdot 10^{-2}=0{,}005$.",
   "source": "Prednáška 1"
  },
  {
   "id": "chyby-q07",
   "kind": "concept",
   "format": "single",
   "section": "sirenie",
   "points": 1,
   "prompt": "Čo platí pre chybu rozdielu dvoch aproximácií?",
   "options": [
    "Chyba rozdielu je vždy nulová.",
    "Absolútne chyby oboch aproximácií sa sčítavajú.",
    "Absolútne chyby sa odčítavajú.",
    "Relatívne chyby sa násobia."
   ],
   "answer": 1,
   "explanation": "$\\left|ER\\left(x^{(\\ast)}\\pm y^{(\\ast)}\\right)\\right|\\le \\overline{ER}\\left(x^{(\\ast)}\\right)+\\overline{ER}\\left(y^{(\\ast)}\\right)$.",
   "source": "Prednáška 1"
  },
  {
   "id": "chyby-q08",
   "kind": "calculation",
   "format": "numeric",
   "section": "sirenie",
   "points": 2,
   "prompt": "$x=10\\pm 0{,}1$, $y=5\\pm 0{,}2$. Určte odhad absolútnej chyby súčinu $x\\cdot y$.",
   "answer": 2.52,
   "tolerance": 0.001,
   "explanation": "$10\\cdot 0{,}2+5\\cdot 0{,}1+0{,}1\\cdot 0{,}2=2{,}52$.",
   "source": "Prednáška 1"
  },
  {
   "id": "chyby-q09",
   "kind": "calculation",
   "format": "numeric",
   "section": "sirenie",
   "points": 2,
   "prompt": "Relatívna chyba čísla $x$ je $1\\,\\%$ a čísla $y$ je $2\\,\\%$. Aká je približne relatívna chyba podielu $x/y$ v percentách?",
   "answer": 3,
   "tolerance": 0.01,
   "unit": "%",
   "explanation": "Pri podiele sa relatívne chyby sčítavajú: $1\\,\\%+2\\,\\%=3\\,\\%$.",
   "source": "Prednáška 1"
  },
  {
   "id": "chyby-q10",
   "kind": "calculation",
   "format": "steps",
   "section": "funkcna-hodnota",
   "points": 3,
   "prompt": "Obsah obdĺžnika je $S=ab$, kde $a=5\\pm 0{,}01$ a $b=4\\pm 0{,}02$. Pomocou parciálnych derivácií odhadnite absolútnu chybu $S$.",
   "answer": 0.14,
   "tolerance": 0.001,
   "label": "\\overline{ER}(S)",
   "steps": [
    "$\\frac{\\partial S}{\\partial a}=b=4$, $\\frac{\\partial S}{\\partial b}=a=5$.",
    {
     "text": "Dosadíme do odhadu:",
     "tex": "\\overline{ER}(S)\\approx 4\\cdot 0{,}01+5\\cdot 0{,}02=0{,}14"
    }
   ],
   "explanation": "Chyba funkčnej hodnoty je súčet súčinov absolútnych hodnôt parciálnych derivácií a chýb premenných.",
   "source": "Prednáška 1"
  },
  {
   "id": "chyby-q11",
   "kind": "calculation",
   "format": "steps",
   "section": "sirenie",
   "points": 3,
   "prompt": "$x=6\\pm 0{,}1$, $y=3\\pm 0{,}1$. Vypočítajte odhad absolútnej chyby podielu $x/y$.",
   "answer": 0.1034,
   "tolerance": 0.0005,
   "steps": [
    {
     "text": "Čitateľ:",
     "tex": "6\\cdot 0{,}1+3\\cdot 0{,}1=0{,}9"
    },
    {
     "text": "Menovateľ:",
     "tex": "3\\cdot(3-0{,}1)=8{,}7"
    },
    {
     "text": "Výsledok:",
     "tex": "\\frac{0{,}9}{8{,}7}\\approx 0{,}1034"
    }
   ],
   "explanation": "Použijeme vzorec pre absolútnu chybu podielu.",
   "source": "Prednáška 1"
  },
  {
   "id": "chyby-q12",
   "kind": "concept",
   "format": "single",
   "section": "absolutna-relativna",
   "points": 1,
   "prompt": "Ktorý vzorec je zapísaný vzťahom $$ER_r\\left(x^{(\\ast)}\\right) = \\frac{\\left|x - x^{(\\ast)}\\right|}{\\left|x^{(\\ast)}\\right|}?$$",
   "options": [
    "Relatívna chyba aproximácie $x^{(\\ast)}$",
    "Absolútna chyba aproximácie $x^{(\\ast)}$",
    "Odhad chyby zaokrúhlenia na $d$ desatinných miest",
    "Absolútna chyba podielu dvoch čísel"
   ],
   "answer": 0,
   "explanation": "Podiel absolútnej chyby $\\left|x - x^{(\\ast)}\\right|$ a veľkosti aproximácie $\\left|x^{(\\ast)}\\right|$ definuje **relatívnu chybu** $ER_r(x^{(\\ast)})$.",
   "source": "Prednáška 1 · Vzorce"
  },
  {
   "id": "chyby-q13",
   "kind": "concept",
   "format": "single",
   "section": "zaokruhlovanie",
   "points": 1,
   "prompt": "Čo vyjadruje nerovnosť $$\\left|x - x^{(d)}\\right| \\le \\frac{1}{2}\\cdot 10^{-d}?$$",
   "options": [
    "Horný odhad chyby pri korektnom zaokrúhlení čísla $x$ na $d$ desatinných miest",
    "Relatívnu chybu pri zaokrúhlení na $d$ platných cifier",
    "Podmienku ukončenia metódy bisekcie s presnosťou $d$",
    "Chybu aproximácie pri sekaní (truncation) na $d$ desatinných miest"
   ],
   "answer": 0,
   "explanation": "Pri správnom zaokrúhlení na $d$ desatinných miest nepresiahne absolútna chyba polovicu posledného miesta, t. j. $\\frac{1}{2}\\cdot 10^{-d}$. (Pri obyčajnom sekaní je odhad až $10^{-d}$.)",
   "source": "Prednáška 1 · Vzorce"
  },
  {
   "id": "chyby-q14",
   "kind": "concept",
   "format": "single",
   "section": "sirenie",
   "points": 1,
   "prompt": "Aký vzorec predstavuje odhad $$\\left|ER\\left(\\frac{x^{(\\ast)}}{y^{(\\ast)}}\\right)\\right| \\le \\frac{\\left|x^{(\\ast)}\\right|\\overline{ER}\\left(y^{(\\ast)}\\right) + \\left|y^{(\\ast)}\\right|\\overline{ER}\\left(x^{(\\ast)}\\right)}{\\left|y^{(\\ast)}\\right|\\left(\\left|y^{(\\ast)}\\right| - \\overline{ER}\\left(y^{(\\ast)}\\right)\\right)}?$$",
   "options": [
    "Odhad absolútnej chyby podielu $x^{(\\ast)} / y^{(\\ast)}$",
    "Odhad relatívnej chyby podielu $x^{(\\ast)} / y^{(\\ast)}$",
    "Odhad absolútnej chyby súčinu $x^{(\\ast)} \\cdot y^{(\\ast)}$",
    "Odhad absolútnej chyby rozdielu $x^{(\\ast)} - y^{(\\ast)}$"
   ],
   "answer": 0,
   "explanation": "Toto je horný odhad **absolútnej chyby podielu** dvoch približných čísel (pre relatívnu chybu podielu sa horné odhady relatívnych chýb jednoducho sčítajú).",
   "source": "Prednáška 1 · Vzorce"
  },
  {
   "id": "chyby-q15",
   "kind": "concept",
   "format": "single",
   "section": "funkcna-hodnota",
   "points": 1,
   "prompt": "Čo vyjadruje lineárny aproximačný vzťah $$f(x_1,\\dots,x_n) - f\\left(x_1^{(\\ast)},\\dots,x_n^{(\\ast)}\\right) \\approx \\sum_{i=1}^{n} ER(i)\\,\\frac{\\partial f}{\\partial x_i}?$$",
   "options": [
    "Šírenie chyby pri výpočte funkčnej hodnoty funkcie $n$ premenných (pomocou parciálnych derivácií)",
    "Lagrangeov interpolačný polynóm v $n$ uzloch",
    "Normálne rovnice metódy najmenších štvorcov",
    "Newtonovu metódu pre sústavu $n$ nelineárnych rovníc"
   ],
   "answer": 0,
   "explanation": "Z Taylorovho rozvoja 1. rádu dostávame odhad chyby funkčnej hodnoty ako vážený súčet chýb vstupných premenných s váhami $\\frac{\\partial f}{\\partial x_i}$.",
   "source": "Prednáška 1 · Vzorce"
  }
 ]
});
