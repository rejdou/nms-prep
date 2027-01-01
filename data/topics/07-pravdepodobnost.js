// Prednáška 7: Pravdepodobnosť
NMSContent.addTopic({
 "id": "pravdepodobnost",
 "order": 7,
 "title": "Pravdepodobnosť",
 "shortTitle": "Pravdepodobnosť",
 "part": "statistika",
 "source": "Prednáška 7 · Š. Berežný, J. Valiska · NMPaŠ, TUKE FEI (48 snímok)",
 "theory": [
  {
   "type": "text",
   "text": "Náhodné javy a operácie s nimi, klasická a axiomatická pravdepodobnosť, podmienená pravdepodobnosť, Bayesov vzorec, nezávislosť a Bernoulliho pokusy."
  },
  {
   "type": "heading",
   "id": "pojmy",
   "text": "Pokus a jav",
   "level": 2
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "**Náhodný pokus** – činnosť opakovaná za rovnakých podmienok, ktorej výsledok je neistý.",
    "**Istý jav** $I$ nastane vždy, **nemožný jav** $\\emptyset$ nikdy, **náhodný jav** môže, ale nemusí nastať.",
    "**Elementárny jav** $\\omega$ sa už nedá rozložiť na ďalšie javy."
   ]
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Priestor elementárnych javov",
   "blocks": [
    {
     "type": "text",
     "text": "Konečná alebo spočítateľná množina všetkých elementárnych javov daného pokusu: $\\Omega=\\{\\omega_1,\\omega_2,\\dots\\}$."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Náhodný jav",
   "blocks": [
    {
     "type": "text",
     "text": "Ľubovoľná podmnožina $A\\subseteq\\Omega$ priestoru elementárnych javov."
    }
   ]
  },
  {
   "type": "heading",
   "id": "operacie",
   "text": "Operácie s javmi",
   "level": 2
  },
  {
   "type": "table",
   "columns": [
    "Operácia",
    "Zápis",
    "Význam"
   ],
   "rows": [
    [
     "podjav",
     "$A\\subseteq B$",
     "ak nastal $A$, nastal aj $B$"
    ],
    [
     "ekvivalentné javy",
     "$A=B$",
     "$A\\subseteq B$ a $B\\subseteq A$"
    ],
    [
     "opačný jav",
     "$A^c$",
     "nastane práve vtedy, keď nenastane $A$"
    ],
    [
     "prienik (súčin)",
     "$A\\cap B$",
     "nastanú oba javy"
    ],
    [
     "zjednotenie (súčet)",
     "$A\\cup B$",
     "nastane aspoň jeden z javov"
    ],
    [
     "rozdiel",
     "$A-B=A\\cap B^c$",
     "nastal $A$ a nenastal $B$"
    ]
   ]
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "De Morganove pravidlá",
   "blocks": [
    {
     "type": "math",
     "tex": "(A\\cup B)^c=A^c\\cap B^c,\\qquad (A\\cap B)^c=A^c\\cup B^c"
    }
   ]
  },
  {
   "type": "text",
   "text": "Platia aj distributívne zákony $A\\cap(B\\cup C)=(A\\cap B)\\cup(A\\cap C)$ a $A\\cup(B\\cap C)=(A\\cup B)\\cap(A\\cup C)$."
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Nezlučiteľné javy",
   "blocks": [
    {
     "type": "text",
     "text": "Javy $A$ a $B$ sú **nezlučiteľné** (disjunktné), ak $A\\cap B=\\emptyset$."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Úplný systém nezlučiteľných javov",
   "blocks": [
    {
     "type": "text",
     "text": "Javy $A_1,\\dots,A_n$, ktoré sú po dvojiciach nezlučiteľné a $\\bigcup_{i=1}^{n}A_i=\\Omega$."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Zložený jav",
   "blocks": [
    {
     "type": "text",
     "text": "Jav $B$, ktorý sa dá vyjadriť ako $B=A_1\\cup A_2$, kde $A_1,A_2$ sú rôzne od $B$ aj od $\\emptyset$."
    }
   ]
  },
  {
   "type": "heading",
   "id": "javove-pole",
   "text": "Javové pole",
   "level": 2
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "Jav $\\omega$ je elementárny, ak neexistuje jav $A\\ne\\emptyset$ taký, že $A\\subset\\omega$.",
    "Ku každému zloženému javu $A$ existuje elementárny jav $\\omega\\subset A$.",
    "Dva rôzne elementárne javy sú nezlučiteľné.",
    "Každý zložený jav je zjednotením elementárnych javov."
   ]
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "Na snímke 18 je v bode a) $A\\subseteq\\omega$. Keďže $\\omega\\subseteq\\omega$ platí vždy, správne je ostrá inklúzia $A\\subset\\omega$."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Javové pole",
   "blocks": [
    {
     "type": "text",
     "text": "Systém $\\mathcal P$ podmnožín $\\Omega$, pre ktorý platí:"
    },
    {
     "type": "list",
     "ordered": true,
     "items": [
      "$\\emptyset\\in\\mathcal P$,",
      "ak $A,B\\in\\mathcal P$, tak $A\\cap B$, $A\\cup B$ a $A^c$ patria do $\\mathcal P$,",
      "pre každú postupnosť $A_i\\in\\mathcal P$ aj $\\bigcap_{i=1}^{\\infty}A_i$ a $\\bigcup_{i=1}^{\\infty}A_i$ patria do $\\mathcal P$."
     ]
    },
    {
     "type": "text",
     "text": "Príkladom je potenčná množina $\\mathcal P(\\Omega)$."
    }
   ]
  },
  {
   "type": "heading",
   "id": "kombinatorika",
   "text": "Kombinatorika a základné vzorce",
   "level": 2
  },
  {
   "type": "text",
   "text": "Kombinatorika hovorí, **koľkými spôsobmi** vieme prvky usporiadať alebo vybrať. Ak sú všetky výsledky rovnako možné, klasickú pravdepodobnosť vypočítame ako podiel počtu priaznivých výsledkov $m$ a počtu všetkých možných výsledkov $n$."
  },
  {
   "type": "list",
   "ordered": true,
   "items": [
    "**Záleží na poradí?** Ak rôzne poradia tých istých prvkov považujeme za rôzne výsledky (knihy na poličke, trojciferné číslo), použijeme permutácie alebo variácie. Ak záleží len na tom, ktoré prvky vyberieme (gule vytiahnuté naraz), použijeme kombinácie.",
    "**Môžu sa prvky opakovať?** Pri výbere s vrátením alebo pri opakovaných hodoch kockou sa prvok môže objaviť viackrát. Pri výbere bez vrátenia sa neopakuje.",
    "**Vydeľte:** $m$ aj $n$ spočítajte **rovnakým spôsobom** (buď oba ako usporiadané, alebo oba ako neusporiadané) a potom ich vydeľte."
   ]
  },
  {
   "type": "table",
   "caption": "Ktorý vzorec použiť na počítanie možností",
   "columns": [
    "Situácia",
    "Prvky sa neopakujú",
    "Prvky sa môžu opakovať"
   ],
   "rows": [
    [
     "Záleží na poradí – usporadúvame všetkých $n$ prvkov",
     "Permutácie $P_n=n!$",
     "Permutácie s opakovaním $\\frac{n!}{n_1!\\,n_2!\\cdots n_k!}$"
    ],
    [
     "Záleží na poradí – vyberáme $k$ z $n$ prvkov",
     "Variácie bez opakovania $V_k(n)=\\frac{n!}{(n-k)!}$",
     "Variácie s opakovaním $V'_k(n)=n^k$"
    ],
    [
     "Nezáleží na poradí – vyberáme $k$ z $n$ prvkov",
     "Kombinácie $C_k(n)=\\binom nk$",
     "Pri výbere gúľ s vrátením použite Bernoulliho vzorec"
    ]
   ]
  },
  {
   "type": "math",
   "tex": "P(A)=\\frac mn"
  },
  {
   "type": "text",
   "text": "**Príklad:** Tri rôzne knihy náhodne uložíme na poličku. Konkrétna kniha bude prvá s pravdepodobnosťou $\\frac{2!}{3!}=\\frac{2}{6}=\\frac13$ – počet priaznivých aj počet všetkých možností počítame permutáciami."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Faktoriál",
   "text": "Faktoriál prirodzeného čísla $n$ je súčin všetkých prirodzených čísel od $1$ po $n$.",
   "tex": "n!=1\\cdot2\\cdots n,\\qquad 0!=1",
   "legend": "**Príklad:** Faktoriál čísla $4$ je $4!=1\\cdot2\\cdot3\\cdot4=24$."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Permutácie",
   "text": "Počet usporiadaní **všetkých** $n$ rôznych prvkov.",
   "tex": "P_n=n!",
   "legend": "**Príklad:** Tri rôzne knihy uložíme na poličku $P_3=3!=6$ spôsobmi."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Prvky, ktoré majú stáť vedľa seba",
   "blocks": [
    {
     "type": "text",
     "text": "Náhodne usporiadame $n$ rôznych prvkov. Pravdepodobnosť, že vybraných $k$ prvkov bude stáť vedľa seba, dostaneme tak, že tieto prvky spojíme do jedného bloku. Ostatných $n-k$ prvkov a tento blok tvorí spolu $n-k+1$ objektov."
    },
    {
     "type": "text",
     "text": "Prvky v bloku môžu byť v **ľubovoľnom poradí**:"
    },
    {
     "type": "math",
     "tex": "P(A)=\\frac{(n-k+1)!\\,k!}{n!}"
    },
    {
     "type": "text",
     "text": "**Príklad:** Z $22$ rôznych kníh budú tri diely románu vedľa seba v ľubovoľnom poradí s pravdepodobnosťou $\\frac{20!\\,3!}{22!}=\\frac{6}{462}=\\frac1{77}\\approx0{,}0130$."
    },
    {
     "type": "text",
     "text": "Prvky v bloku musia byť v **jednom pevnom poradí**:"
    },
    {
     "type": "math",
     "tex": "P(A)=\\frac{(n-k+1)!}{n!}"
    },
    {
     "type": "text",
     "text": "**Príklad:** Tie isté tri diely budú vedľa seba presne v poradí prvý, druhý, tretí diel s pravdepodobnosťou $\\frac{20!}{22!}=\\frac{1}{462}\\approx0{,}0022$."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Variácie bez opakovania",
   "text": "Vyberáme $k$ z $n$ rôznych prvkov, **záleží na poradí** a prvky sa **neopakujú**.",
   "tex": "V_k(n)=\\frac{n!}{(n-k)!}=n(n-1)\\cdots(n-k+1)",
   "legend": "**Príklad:** Z číslic $1,2,3,4,5$ vytvoríme bez opakovania $V_3(5)=5\\cdot4\\cdot3=60$ trojciferných čísel."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Variácie s opakovaním",
   "text": "Vyberáme $k$-krát z $n$ prvkov, **záleží na poradí** a prvky sa **môžu opakovať**.",
   "tex": "V'_k(n)=n^k",
   "legend": "**Príklad:** Pri dvoch hodoch hracou kockou je $V'_2(6)=6^2=36$ možných výsledkov."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Kombinácie",
   "text": "Vyberáme skupinu $k$ z $n$ rôznych prvkov a **nezáleží na poradí**. Číslo $\\binom nk$ sa nazýva kombinačné číslo.",
   "tex": "C_k(n)=\\binom nk=\\frac{n!}{k!\\,(n-k)!}",
   "legend": "**Príklad:** Z piatich gúľ vytiahneme naraz dve gule $\\binom52=\\frac{5!}{2!\\,3!}=10$ spôsobmi."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Permutácie s opakovaním",
   "text": "Usporiadame všetkých $n$ prvkov, medzi ktorými sú niektoré **navzájom nerozoznateľné**; $n_1,n_2,\\dots,n_k$ sú počty jednotlivých rovnakých prvkov.",
   "tex": "\\frac{n!}{n_1!\\,n_2!\\cdots n_k!}",
   "legend": "**Príklad:** Z písmen slova ANNA (dve A, dve N) vytvoríme $\\frac{4!}{2!\\,2!}=6$ rôznych usporiadaní."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Výber bez vrátenia",
   "text": "Z celkového počtu $N$ gúľ je $K$ gúľ vybranej farby. Naraz (alebo postupne bez vrátenia) vytiahneme $n$ gúľ a chceme, aby práve $k$ z nich malo vybranú farbu. Tu teda $n$ označuje počet vytiahnutých gúľ, nie počet všetkých možných výsledkov.",
   "tex": "P=\\frac{\\binom Kk\\binom{N-K}{n-k}}{\\binom Nn}",
   "legend": "**Príklad:** Vo vrecku sú $4$ biele a $3$ čierne gule; pravdepodobnosť, že z troch naraz vytiahnutých gúľ budú práve dve biele, je $\\frac{\\binom42\\binom31}{\\binom73}=\\frac{6\\cdot3}{35}=\\frac{18}{35}$."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Všetky tri gule rovnakej farby",
   "text": "Vo vrecku sú gule dvoch farieb: $K$ gúľ prvej farby a $N-K$ gúľ druhej farby. Naraz vytiahneme tri gule a chceme, aby mali všetky rovnakú farbu (nezáleží na tom, ktorú). Obe možnosti sa navzájom vylučujú, preto ich sčítame; ak má niektorá farba menej ako tri gule, jej kombinačné číslo považujeme za $0$.",
   "tex": "P=\\frac{\\binom K3+\\binom{N-K}3}{\\binom N3}",
   "legend": "**Príklad:** Zo $4$ bielych a $3$ čiernych gúľ vytiahneme naraz tri gule rovnakej farby s pravdepodobnosťou $\\frac{\\binom43+\\binom33}{\\binom73}=\\frac{4+1}{35}=\\frac{5}{35}=\\frac17$."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Výber s vrátením",
   "text": "Každú vytiahnutú guľu pred ďalším ťahom vrátime. Pravdepodobnosť $p=\\frac KN$ preto zostáva pri každom ťahu rovnaká a ťahy sú nezávislé, takže použijeme **Bernoulliho vzorec**: v $n$ ťahoch vytiahneme vybranú farbu práve $k$-krát.",
   "tex": "P_n(k)=\\binom nk p^k(1-p)^{n-k}",
   "legend": "**Príklad:** Z vrecka s $2$ bielymi a $3$ čiernymi guľami trikrát ťaháme s vrátením; práve dve biele gule dostaneme s pravdepodobnosťou $\\binom32\\left(\\frac25\\right)^2\\frac35=\\frac{36}{125}=0{,}288$."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Aspoň jeden",
   "text": "Pravdepodobnosť, že jav nastane **aspoň raz**, vypočítame cez opačný jav: nenastane ani raz.",
   "tex": "P(\\text{aspoň jeden})=1-P(\\text{ani jeden})",
   "legend": "**Príklad:** Pri dvoch hodoch kockou padne aspoň jedna šestka s pravdepodobnosťou $1-\\left(\\frac56\\right)^2=\\frac{11}{36}$."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Práve jeden z dvoch javov",
   "text": "Nastane jav $A$ alebo jav $B$, ale **nie oba súčasne**. Pravdepodobnosť prieniku odčítame dvakrát, pretože je započítaná v $P(A)$ aj v $P(B)$.",
   "tex": "P(\\text{práve jeden})=P(A)+P(B)-2P(A\\cap B)",
   "legend": "**Príklad:** Ak $P(A)=0{,}5$, $P(B)=0{,}4$ a $P(A\\cap B)=0{,}2$, práve jeden z javov nastane s pravdepodobnosťou $0{,}5+0{,}4-2\\cdot0{,}2=0{,}5$."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Ani jeden z dvoch javov",
   "text": "Nenastane ani jav $A$, ani jav $B$; je to opačný jav k zjednoteniu $A\\cup B$.",
   "tex": "P(A^c\\cap B^c)=1-P(A\\cup B)",
   "legend": "**Príklad:** Ak $P(A)=0{,}5$, $P(B)=0{,}4$ a $P(A\\cap B)=0{,}2$, ani jeden z javov nenastane s pravdepodobnosťou $1-(0{,}5+0{,}4-0{,}2)=0{,}3$."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Geometrická pravdepodobnosť",
   "text": "Ak náhodný bod vyberáme rovnomerne z nejakej oblasti, pravdepodobnosť je pomer priaznivej časti k celej oblasti. Okrem plochy to môže byť aj dĺžka alebo objem.",
   "tex": "P(A)=\\frac{\\text{priaznivá plocha}}{\\text{celková plocha}}",
   "legend": "**Príklad:** V štvorci s obsahom $100\\ \\mathrm{cm}^2$ náhodne vyberieme bod; do oblasti s obsahom $25\\ \\mathrm{cm}^2$ padne s pravdepodobnosťou $\\frac{25}{100}=0{,}25$."
  },
  {
   "type": "heading",
   "id": "klasicka",
   "text": "Klasická pravdepodobnosť",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Klasická definícia pravdepodobnosti",
   "blocks": [
    {
     "type": "text",
     "text": "Ak má $\\Omega$ $n$ rovnako možných elementárnych javov a javu $A$ je priaznivých $m$ z nich, potom"
    },
    {
     "type": "math",
     "tex": "P(A)=\\frac mn=\\frac{|A|}{|\\Omega|}"
    }
   ]
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Vlastnosti klasickej pravdepodobnosti",
   "blocks": [
    {
     "type": "list",
     "ordered": false,
     "items": [
      "$0\\le P(A)\\le 1$",
      "$P(\\emptyset)=0$, $P(I)=1$",
      "$P(A^c)=1-P(A)$",
      "ak $A\\cap B=\\emptyset$, tak $P(A\\cup B)=P(A)+P(B)$"
     ]
    }
   ]
  },
  {
   "type": "heading",
   "id": "axiomaticka",
   "text": "Axiomatická pravdepodobnosť",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Axiomatická definícia",
   "blocks": [
    {
     "type": "list",
     "ordered": false,
     "items": [
      "Ax1: každému $A\\in\\mathcal P$ je priradené nezáporné číslo $P(A)$.",
      "Ax2: $P(I)=1$.",
      "Ax3: pre systém disjunktných javov $P\\left(\\bigcup_i A_i\\right)=\\sum_i P(A_i)$."
     ]
    },
    {
     "type": "text",
     "text": "Trojicu $(\\Omega,\\mathcal P,P)$ nazývame **pravdepodobnostné pole**."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Vlastnosti pravdepodobnosti",
   "blocks": [
    {
     "type": "list",
     "ordered": false,
     "items": [
      "$P(\\emptyset)=0$, $P(A^c)=1-P(A)$, $0\\le P(A)\\le 1$",
      "$A\\subseteq B\\Rightarrow P(A)\\le P(B)$",
      "$P(A-B)=P(A)-P(A\\cap B)$",
      "$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$",
      "$P(A\\cup B\\cup C)=P(A)+P(B)+P(C)-P(A\\cap B)-P(A\\cap C)-P(B\\cap C)+P(A\\cap B\\cap C)$"
     ]
    }
   ]
  },
  {
   "type": "heading",
   "id": "podmienena",
   "text": "Podmienená pravdepodobnosť",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Podmienená pravdepodobnosť",
   "blocks": [
    {
     "type": "text",
     "text": "Pravdepodobnosť javu $A$ za predpokladu, že nastal jav $B$ ($P(B)\\ne 0$):"
    },
    {
     "type": "math",
     "tex": "P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}"
    }
   ]
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Pravidlo o násobení pravdepodobností",
   "tex": "P(A\\cap B)=P(B)\\,P(A\\mid B)=P(A)\\,P(B\\mid A)"
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Zovšeobecnenie",
   "tex": "P(A_1\\cap\\dots\\cap A_n)=P(A_1)\\,P(A_2\\mid A_1)\\cdots P(A_n\\mid A_1\\cap\\dots\\cap A_{n-1})"
  },
  {
   "type": "heading",
   "id": "bayes",
   "text": "Úplná pravdepodobnosť a Bayesov vzorec",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Veta o úplnej pravdepodobnosti",
   "blocks": [
    {
     "type": "text",
     "text": "Ak $H_1,\\dots,H_n$ sú hypotézy (úplný systém disjunktných javov), potom"
    },
    {
     "type": "math",
     "tex": "P(A)=\\sum_{i=1}^{n}P(H_i)\\,P(A\\mid H_i)"
    }
   ]
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Bayesov vzorec",
   "blocks": [
    {
     "type": "text",
     "text": "Pre $P(A)\\ne 0$ platí"
    },
    {
     "type": "math",
     "tex": "P(H_k\\mid A)=\\frac{P(H_k)\\,P(A\\mid H_k)}{\\sum_{i=1}^{n}P(H_i)\\,P(A\\mid H_i)}"
    }
   ]
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "7.1 · Úplná pravdepodobnosť a Bayes",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Stroj $H_1$ vyrába $60\\,\\%$ výrobkov s $2\\,\\%$ nepodarkov, stroj $H_2$ zvyšok s $5\\,\\%$ nepodarkov. Aká je pravdepodobnosť nepodarku? Ak je náhodný výrobok nepodarok, aká je pravdepodobnosť, že ho vyrobil $H_2$?"
    },
    {
     "type": "text",
     "text": "*Zdroj: Vlastný príklad podľa prednášky 7*"
    }
   ],
   "steps": [
    {
     "text": "Úplná pravdepodobnosť:",
     "tex": "P(A)=0{,}6\\cdot 0{,}02+0{,}4\\cdot 0{,}05=0{,}032"
    },
    {
     "text": "Bayesov vzorec:",
     "tex": "P(H_2\\mid A)=\\frac{0{,}4\\cdot 0{,}05}{0{,}032}=0{,}625"
    }
   ],
   "result": "$P(A)=0{,}032$, $P(H_2\\mid A)=0{,}625$."
  },
  {
   "type": "heading",
   "id": "nezavisle",
   "text": "Nezávislé javy",
   "level": 2
  },
  {
   "type": "callout",
   "variant": "definition",
   "title": "Nezávislé javy",
   "blocks": [
    {
     "type": "text",
     "text": "Javy $A$ a $B$ sú nezávislé, ak sa pravdepodobnosť jedného nemení nastatím druhého, alebo ak je pravdepodobnosť jedného z nich nulová."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Veta o nezávislých javoch",
   "blocks": [
    {
     "type": "math",
     "tex": "P(A\\cap B)=P(A)\\cdot P(B)"
    },
    {
     "type": "text",
     "text": "Potom sú nezávislé aj dvojice $A^c$ a $B$, $A$ a $B^c$, $A^c$ a $B^c$."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "theorem",
   "title": "Celkove nezávislý systém javov",
   "blocks": [
    {
     "type": "text",
     "text": "Pre každú podskupinu $A_{i_1},\\dots,A_{i_k}$ musí platiť"
    },
    {
     "type": "math",
     "tex": "P\\left(\\bigcap_{j=1}^{k}A_{i_j}\\right)=\\prod_{j=1}^{k}P(A_{i_j})"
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
      "Nezávislosť po dvojiciach nezaručuje celkovú nezávislosť.",
      "Na snímke 38 je ako alternatíva uvedená len rovnosť pre prienik všetkých $n$ javov. Samotná táto rovnosť celkovú nezávislosť nezaručuje; musí platiť pre všetky podskupiny.",
      "Nezlučiteľné javy s nenulovou pravdepodobnosťou nie sú nezávislé."
     ]
    }
   ]
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Zjednotenie celkove nezávislých javov",
   "tex": "P(A_1\\cup\\dots\\cup A_n)=1-P(A_1^c)\\cdots P(A_n^c)"
  },
  {
   "type": "heading",
   "id": "bernoulli",
   "text": "Bernoulliho pokusy",
   "level": 2
  },
  {
   "type": "text",
   "text": "Bernoulliho pokusy sú nezávislé opakovania pokusu s dvoma výsledkami a stálou pravdepodobnosťou úspechu $p$; $q=1-p$."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Bernoulliho vzorec",
   "tex": "P_n(k)=\\binom nk p^k q^{n-k},\\quad k=0,1,\\dots,n",
   "legend": "$\\sum_{k=0}^{n}P_n(k)=1$"
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Aspoň $m$-krát",
   "tex": "R_n(m)=\\sum_{k=m}^{n}P_n(k)=1-\\sum_{k=0}^{m-1}P_n(k),\\qquad R_n(1)=1-q^n"
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Potrebný počet pokusov",
   "tex": "n\\ge \\frac{\\ln(1-P)}{\\ln(1-p)}",
   "legend": "aby jav nastal aspoň raz s pravdepodobnosťou aspoň $P$."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Najpravdepodobnejší počet úspechov",
   "tex": "k_0\\in\\langle np-q,\\, np+p\\rangle"
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "7.2 · Bernoulliho vzorec",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Desaťkrát hodíme spravodlivou mincou. Aká je pravdepodobnosť práve troch znakov a aspoň jedného znaku?"
    },
    {
     "type": "text",
     "text": "*Zdroj: Vlastný príklad podľa prednášky 7*"
    }
   ],
   "steps": [
    {
     "text": "Práve tri:",
     "tex": "P_{10}(3)=\\binom{10}{3}0{,}5^{10}\\approx 0{,}1172"
    },
    {
     "text": "Aspoň jeden:",
     "tex": "R_{10}(1)=1-0{,}5^{10}\\approx 0{,}9990"
    }
   ],
   "result": "$P_{10}(3)\\approx 0{,}1172$, $R_{10}(1)\\approx 0{,}9990$."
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
    "Príkaz",
    "Význam"
   ],
   "rows": [
    [
     "factorial(n)",
     "$n!$"
    ],
    [
     "nchoosek(n, k)",
     "$\\binom nk$"
    ],
    [
     "prod(v)",
     "súčin prvkov vektora"
    ],
    [
     "binopdf(k, n, p)",
     "$P_n(k)$"
    ],
    [
     "hygepdf(x, M, K, N)",
     "$\\frac{\\binom Kx\\binom{M-K}{N-x}}{\\binom MN}$"
    ]
   ]
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "nchoosek(v, k) s vektorom v vráti maticu všetkých kombinácií prvkov vektora, nie kombinačné čísla."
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
      "Klasická pravdepodobnosť $P(A)=m/n$.",
      "$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$.",
      "$P(A\\mid B)=P(A\\cap B)/P(B)$.",
      "Nezávislé javy: $P(A\\cap B)=P(A)P(B)$.",
      "Bernoulli: $P_n(k)=\\binom nk p^k q^{n-k}$."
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
    "$P(A)$ (pravdepodobnosť javu $A$) – pravdepodobnosť, že jav $A$ nastane",
    "$P$ – vo vzorci pre výber bez vrátenia pravdepodobnosť; vo vzorci pre počet pokusov požadovaná pravdepodobnosť, že jav nastane aspoň raz",
    "$A$, $B$ – náhodné javy",
    "$m$ – počet elementárnych javov priaznivých javu $A$",
    "$n$ – v klasickej pravdepodobnosti počet všetkých rovnako možných elementárnych javov; v kombinatorike počet prvkov, z ktorých vyberáme alebo ktoré usporadúvame; vo výbere bez vrátenia počet vytiahnutých gúľ; v úplnej pravdepodobnosti a Bayesovom vzorci počet hypotéz; v Bernoulliho vzorcoch počet pokusov",
    "$k$ – v kombinatorike počet vyberaných prvkov; vo výbere bez vrátenia počet vytiahnutých gúľ vybranej farby; v Bernoulliho vzorci počet úspechov",
    "$n!$ (faktoriál) – súčin $1\\cdot 2\\cdots n$, pričom $0!=1$",
    "$P_n$ (počet permutácií) – počet usporiadaní všetkých $n$ rôznych prvkov",
    "$V_k(n)$ (počet variácií bez opakovania) – počet usporiadaných výberov $k$ z $n$ prvkov bez opakovania",
    "$V'_k(n)$ (počet variácií s opakovaním) – počet usporiadaných výberov $k$ z $n$ prvkov s opakovaním",
    "$C_k(n)$ (počet kombinácií) – počet výberov $k$ z $n$ prvkov, pri ktorých nezáleží na poradí",
    "$\\binom nk$ (kombinačné číslo) – počet spôsobov, ako vybrať $k$ prvkov z $n$ bez ohľadu na poradie",
    "$N$ – celkový počet gúľ vo výbere bez vrátenia",
    "$K$ – počet gúľ vybranej farby vo výbere bez vrátenia",
    "$A\\cap B$ (prienik) – jav, že nastanú oba javy $A$ aj $B$",
    "$A\\cup B$ (zjednotenie) – jav, že nastane aspoň jeden z javov $A$, $B$",
    "$A-B$ (rozdiel) – jav, že nastane $A$ a nenastane $B$",
    "$A\\mid B$ – podmienka „za predpokladu, že nastal jav $B$“",
    "$H_i$, $H_k$ (hypotézy) – javy tvoriace úplný systém disjunktných javov",
    "$i$ – index hypotézy v súčte, $i=1,\\dots,n$",
    "$A_1,\\dots,A_n$ – celkove nezávislé javy",
    "$A_i^c$ (opačný jav) – jav, ktorý nastane práve vtedy, keď nenastane $A_i$",
    "$p$ (pravdepodobnosť úspechu) – pravdepodobnosť úspechu v jednom Bernoulliho pokuse",
    "$q$ (pravdepodobnosť neúspechu) – pravdepodobnosť neúspechu v jednom pokuse, $q=1-p$",
    "$P_n(k)$ – pravdepodobnosť práve $k$ úspechov v $n$ Bernoulliho pokusoch",
    "$R_n(1)$ – pravdepodobnosť, že jav nastane aspoň raz v $n$ pokusoch"
   ]
  }
 ],
 "formulaSheet": [
  {
   "name": "Klasická pravdepodobnosť",
   "tex": "P(A)=\\frac mn"
  },
  {
   "name": "Permutácie",
   "tex": "P_n=n!"
  },
  {
   "name": "Variácie bez opakovania",
   "tex": "V_k(n)=\\frac{n!}{(n-k)!}"
  },
  {
   "name": "Variácie s opakovaním",
   "tex": "V'_k(n)=n^k"
  },
  {
   "name": "Kombinácie",
   "tex": "C_k(n)=\\binom nk=\\frac{n!}{k!\\,(n-k)!}"
  },
  {
   "name": "Výber bez vrátenia",
   "tex": "P=\\frac{\\binom Kk\\binom{N-K}{n-k}}{\\binom Nn}"
  },
  {
   "name": "Aspoň jeden",
   "tex": "P(\\text{aspoň jeden})=1-P(\\text{ani jeden})"
  },
  {
   "name": "Práve jeden z dvoch javov",
   "tex": "P(\\text{práve jeden})=P(A)+P(B)-2P(A\\cap B)"
  },
  {
   "name": "Zjednotenie",
   "tex": "P(A\\cup B)=P(A)+P(B)-P(A\\cap B)"
  },
  {
   "name": "Rozdiel",
   "tex": "P(A-B)=P(A)-P(A\\cap B)"
  },
  {
   "name": "Podmienená pravdepodobnosť",
   "tex": "P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}"
  },
  {
   "name": "Úplná pravdepodobnosť",
   "tex": "P(A)=\\sum_{i=1}^{n}P(H_i)\\,P(A\\mid H_i)"
  },
  {
   "name": "Bayesov vzorec",
   "tex": "P(H_k\\mid A)=\\frac{P(H_k)\\,P(A\\mid H_k)}{P(A)}"
  },
  {
   "name": "Nezávislé javy",
   "tex": "P(A\\cap B)=P(A)\\cdot P(B)"
  },
  {
   "name": "Zjednotenie nezávislých javov",
   "tex": "P(A_1\\cup\\dots\\cup A_n)=1-P(A_1^c)\\cdots P(A_n^c)"
  },
  {
   "name": "Bernoulliho vzorec",
   "tex": "P_n(k)=\\binom nk p^k(1-p)^{n-k}"
  },
  {
   "name": "Aspoň raz",
   "tex": "R_n(1)=1-q^n"
  },
  {
   "name": "Počet pokusov",
   "tex": "n\\ge \\frac{\\ln(1-P)}{\\ln(1-p)}"
  }
 ],
 "questions": [
  {
   "id": "pravdepodobnost-q01",
   "kind": "concept",
   "format": "single",
   "section": "operacie",
   "points": 1,
   "prompt": "Čomu sa rovná $(A\\cup B)^c$?",
   "options": [
    "$A^c\\cup B^c$",
    "$A\\cap B$",
    "$A-B$",
    "$A^c\\cap B^c$"
   ],
   "answer": 3,
   "explanation": "De Morganovo pravidlo.",
   "source": "Prednáška 7"
  },
  {
   "id": "pravdepodobnost-q02",
   "kind": "concept",
   "format": "single",
   "section": "operacie",
   "points": 1,
   "prompt": "Kedy sú javy $A$ a $B$ nezlučiteľné?",
   "options": [
    "Keď $P(A\\cap B)=P(A)P(B)$.",
    "Keď $A\\subseteq B$.",
    "Keď $A\\cap B=\\emptyset$.",
    "Keď $A\\cup B=\\Omega$."
   ],
   "answer": 2,
   "explanation": "Nezlučiteľné javy nemôžu nastať súčasne.",
   "source": "Prednáška 7"
  },
  {
   "id": "pravdepodobnost-q03",
   "kind": "calculation",
   "format": "numeric",
   "section": "klasicka",
   "points": 2,
   "prompt": "Aká je pravdepodobnosť, že pri hode kockou padne číslo väčšie ako 4?",
   "answer": 0.3333,
   "tolerance": 0.0005,
   "explanation": "Priaznivé sú 5 a 6: $2/6\\approx 0{,}3333$.",
   "source": "Prednáška 7"
  },
  {
   "id": "pravdepodobnost-q04",
   "kind": "concept",
   "format": "multi",
   "section": "axiomaticka",
   "points": 1,
   "prompt": "Ktoré tvrdenia patria medzi axiómy pravdepodobnosti?",
   "options": [
    "$P(A)\\ge 0$",
    "$P(A\\cap B)=P(A)P(B)$ pre ľubovoľné javy.",
    "$P(I)=1$",
    "Pravdepodobnosť zjednotenia disjunktných javov je súčet ich pravdepodobností."
   ],
   "answer": [
    0,
    2,
    3
   ],
   "explanation": "Axiómy sú nezápornosť, istý jav s pravdepodobnosťou 1 a aditivita.",
   "source": "Prednáška 7"
  },
  {
   "id": "pravdepodobnost-q05",
   "kind": "calculation",
   "format": "numeric",
   "section": "axiomaticka",
   "points": 2,
   "prompt": "$P(A)=0{,}5$, $P(B)=0{,}4$, $P(A\\cap B)=0{,}2$. Vypočítajte $P(A\\cup B)$.",
   "answer": 0.7,
   "tolerance": 0.0001,
   "explanation": "$0{,}5+0{,}4-0{,}2=0{,}7$.",
   "source": "Prednáška 7"
  },
  {
   "id": "pravdepodobnost-q06",
   "kind": "calculation",
   "format": "numeric",
   "section": "podmienena",
   "points": 2,
   "prompt": "$P(B)=0{,}4$, $P(A\\cap B)=0{,}1$. Vypočítajte $P(A\\mid B)$.",
   "answer": 0.25,
   "tolerance": 0.0001,
   "explanation": "$0{,}1/0{,}4=0{,}25$.",
   "source": "Prednáška 7"
  },
  {
   "id": "pravdepodobnost-q07",
   "kind": "calculation",
   "format": "steps",
   "section": "bayes",
   "points": 3,
   "prompt": "$P(H_1)=0{,}3$, $P(H_2)=0{,}7$, $P(A\\mid H_1)=0{,}1$, $P(A\\mid H_2)=0{,}2$. Nastal jav $A$. Vypočítajte $P(H_1\\mid A)$.",
   "answer": 0.1765,
   "tolerance": 0.0005,
   "steps": [
    {
     "text": "Úplná pravdepodobnosť:",
     "tex": "P(A)=0{,}3\\cdot 0{,}1+0{,}7\\cdot 0{,}2=0{,}17"
    },
    {
     "text": "Bayesov vzorec:",
     "tex": "P(H_1\\mid A)=\\frac{0{,}03}{0{,}17}\\approx 0{,}1765"
    }
   ],
   "explanation": "Najprv úplná pravdepodobnosť, potom Bayesov vzorec.",
   "source": "Prednáška 7"
  },
  {
   "id": "pravdepodobnost-q08",
   "kind": "calculation",
   "format": "single",
   "section": "nezavisle",
   "points": 2,
   "prompt": "$P(A)=0{,}5$, $P(B)=0{,}2$, $P(A\\cap B)=0{,}1$. Javy $A$ a $B$ sú",
   "options": [
    "nezávislé",
    "nezlučiteľné",
    "ekvivalentné",
    "opačné"
   ],
   "answer": 0,
   "explanation": "$0{,}5\\cdot 0{,}2=0{,}1$.",
   "source": "Prednáška 7"
  },
  {
   "id": "pravdepodobnost-q09",
   "kind": "calculation",
   "format": "numeric",
   "section": "nezavisle",
   "points": 2,
   "prompt": "Tri nezávislé zariadenia fungujú s pravdepodobnosťami $0{,}9$, $0{,}8$ a $0{,}5$. Aká je pravdepodobnosť, že funguje aspoň jedno?",
   "answer": 0.99,
   "tolerance": 0.0001,
   "explanation": "$1-0{,}1\\cdot 0{,}2\\cdot 0{,}5=0{,}99$.",
   "source": "Prednáška 7"
  },
  {
   "id": "pravdepodobnost-q10",
   "kind": "calculation",
   "format": "numeric",
   "section": "bernoulli",
   "points": 2,
   "prompt": "Pravdepodobnosť zásahu je $0{,}8$. Aká je pravdepodobnosť práve dvoch zásahov z troch výstrelov?",
   "answer": 0.384,
   "tolerance": 0.0001,
   "explanation": "$\\binom32 0{,}8^2\\cdot 0{,}2=0{,}384$.",
   "source": "Prednáška 7"
  },
  {
   "id": "pravdepodobnost-q11",
   "kind": "calculation",
   "format": "numeric",
   "section": "bernoulli",
   "points": 2,
   "prompt": "Jav nastáva s pravdepodobnosťou $p=0{,}2$. Koľko najmenej pokusov treba, aby nastal aspoň raz s pravdepodobnosťou aspoň $0{,}95$?",
   "answer": 14,
   "tolerance": 0,
   "explanation": "$n\\ge \\frac{\\ln 0{,}05}{\\ln 0{,}8}\\approx 13{,}43$, teda $n=14$.",
   "source": "Prednáška 7"
  },
  {
   "id": "pravdepodobnost-q12",
   "kind": "concept",
   "format": "fill",
   "section": "axiomaticka",
   "points": 1,
   "prompt": "Ako sa nazýva usporiadaná trojica (priestor elementárnych javov, javové pole, pravdepodobnosť)?",
   "answer": [
    "pravdepodobnostné pole"
   ],
   "explanation": "Je to pravdepodobnostné pole.",
   "source": "Prednáška 7"
  },
  {
   "id": "pravdepodobnost-q13",
   "kind": "concept",
   "format": "single",
   "section": "operacie",
   "points": 1,
   "prompt": "Ktoré pravidlo vyjadruje vzťah $$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)?$$",
   "options": [
    "Pravidlo pre pravdepodobnosť zjednotenia (disjunkcie) dvoch všeobecných javov",
    "Pravidlo pre pravdepodobnosť prieniku nezávislých javov",
    "Vetu o úplnej pravdepodobnosti",
    "Definíciu podmienenej pravdepodobnosti"
   ],
   "answer": 0,
   "explanation": "Ide o **všeobecné pravidlo sčítania (zjednotenia)**: od súčtu $P(A)+P(B)$ musíme odpočítať prekryv $P(A\\cap B)$, aby nebol započítaný dvakrát.",
   "source": "Prednáška 7 · Vzorce"
  },
  {
   "id": "pravdepodobnost-q14",
   "kind": "concept",
   "format": "single",
   "section": "podmienena",
   "points": 1,
   "prompt": "Čo definuje vzorec $$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}, \\quad P(B) > 0?$$",
   "options": [
    "Podmienenú pravdepodobnosť javu $A$ za predpokladu, že nastal jav $B$",
    "Bayesovu vetu pre pravdepodobnosť hypotézy $B$",
    "Pravdepodobnosť nezávislých javov $A$ a $B$",
    "Pravdepodobnosť rozdielu javov $A - B$"
   ],
   "answer": 0,
   "explanation": "Pomer $P(A\\cap B)/P(B)$ je definíciou **podmienenej pravdepodobnosti** $P(A\\mid B)$.",
   "source": "Prednáška 7 · Vzorce"
  },
  {
   "id": "pravdepodobnost-q15",
   "kind": "concept",
   "format": "single",
   "section": "bayes",
   "points": 1,
   "prompt": "Ako sa nazýva vzorec $$P(A) = \\sum_{i=1}^{n} P(H_i)\\,P(A \\mid H_i),$$ kde $H_1, \\dots, H_n$ tvoria úplný systém hypotéz?",
   "options": [
    "Veta o úplnej pravdepodobnosti",
    "Bayesov vzorec",
    "Bernoulliho vzorec",
    "Pravidlo zjednotenia nezávislých javov"
   ],
   "answer": 0,
   "explanation": "Rozklad pravdepodobnosti javu $A$ cez úplný systém navzájom disjunktných hypotéz $H_1, \\dots, H_n$ je **veta o úplnej pravdepodobnosti**.",
   "source": "Prednáška 7 · Vzorce"
  },
  {
   "id": "pravdepodobnost-q16",
   "kind": "concept",
   "format": "single",
   "section": "bayes",
   "points": 1,
   "prompt": "Ktorý vzorec je zapísaný vzťahom $$P(H_k \\mid A) = \\frac{P(H_k)\\,P(A \\mid H_k)}{\\sum_{i=1}^{n} P(H_i)\\,P(A \\mid H_i)}?$$",
   "options": [
    "Bayesov vzorec (aposteriórna pravdepodobnosť hypotézy $H_k$ po nastatí javu $A$)",
    "Veta o úplnej pravdepodobnosti",
    "Bernoulliho vzorec pre $k$ úspechov",
    "Hypergeometrické rozdelenie"
   ],
   "answer": 0,
   "explanation": "**Bayesov vzorec** umožňuje po pozorovaní výsledku $A$ spätne aktualizovať pravdepodobnosť príčiny (hypotézy) $H_k$.",
   "source": "Prednáška 7 · Vzorce"
  },
  {
   "id": "pravdepodobnost-q17",
   "kind": "concept",
   "format": "single",
   "section": "bernoulli",
   "points": 1,
   "prompt": "Čo počíta vzorec $$P_n(k) = \\binom{n}{k} p^k (1 - p)^{n - k}?$$",
   "options": [
    "Bernoulliho vzorec: pravdepodobnosť práve $k$ úspechov v $n$ nezávislých pokusoch",
    "Pravdepodobnosť aspoň $k$ úspechov v $n$ pokusoch",
    "Pravdepodobnosť výberu bez vrátenia (hypergeometrické rozdelenie)",
    "Najmenší potrebný počet pokusov $n$"
   ],
   "answer": 0,
   "explanation": "**Bernoulliho vzorec** (binomická pravdepodobnosť) dáva pravdepodobnosť, že v $n$ nezávislých pokusoch s pravdepodobnosťou úspechu $p$ nastane jav práve $k$-krát.",
   "source": "Prednáška 7 · Vzorce"
  },
  {
   "id": "pravdepodobnost-q18",
   "kind": "calculation",
   "format": "numeric",
   "section": "klasicka",
   "points": 2,
   "prompt": "Určte pravdepodobnosť toho, že pri hode dvoma hracími kockami je súčet počtu padnutých bodov rovný $4$ (zadajte na 4 desatinné miesta).",
   "answer": 0.0833,
   "tolerance": 0.0005,
   "label": "P(A)",
   "explanation": "Všetkých výsledkov je $6^2 = 36$. Priaznivé dvojice so súčtom 4 sú $(1,3), (2,2), (3,1)$, teda $m = 3$. $P(A) = \\frac{3}{36} = \\frac{1}{12} \\approx 0{,}0833$.",
   "source": "Cvičenie C-06-07 (úloha 01)"
  },
  {
   "id": "pravdepodobnost-q19",
   "kind": "calculation",
   "format": "numeric",
   "section": "klasicka",
   "points": 2,
   "prompt": "Určte pravdepodobnosť toho, že pri hode troma hracími kockami je súčin počtu padnutých bodov rovný $6$ (na 4 desatinné miesta).",
   "answer": 0.0417,
   "tolerance": 0.0005,
   "label": "P(A)",
   "explanation": "Všetkých výsledkov je $6^3 = 216$. Súčin 6 dávajú permutácie trojice $(1,1,6)$ (3 možnosti) a permutácie trojice $(1,2,3)$ ($3! = 6$ možností), spolu $m = 9$. $P(A) = \\frac{9}{216} = \\frac{1}{24} \\approx 0{,}0417$.",
   "source": "Cvičenie C-06-07 (úloha 02)"
  },
  {
   "id": "pravdepodobnost-q20",
   "kind": "calculation",
   "format": "numeric",
   "section": "operacie",
   "points": 2,
   "prompt": "Určte pravdepodobnosť toho, že náhodne zvolené celé číslo od $1$ do $1\\,500$ je deliteľné dvojkou alebo trojkou (na 4 desatinné miesta).",
   "answer": 0.6667,
   "tolerance": 0.0005,
   "label": "P(A\\cup B)",
   "explanation": "Deliteľných 2 je $750$, deliteľných 3 je $500$, deliteľných 6 je $250$. Podľa princípu inklúzie a exklúzie: $P = \\frac{750 + 500 - 250}{1500} = \\frac{1000}{1500} = \\frac{2}{3} \\approx 0{,}6667$.",
   "source": "Cvičenie C-06-07 (úloha 05)"
  },
  {
   "id": "pravdepodobnost-q21",
   "kind": "calculation",
   "format": "numeric",
   "section": "operacie",
   "points": 2,
   "prompt": "Určte pravdepodobnosť toho, že náhodne zvolené celé číslo od $1$ do $1\\,000$ je deliteľné trojkou, štvorkou alebo päťkou.",
   "answer": 0.6,
   "tolerance": 0.001,
   "label": "P",
   "explanation": "Počty deliteľných: $|A_3|=333$, $|A_4|=250$, $|A_5|=200$; prieniky po dvoch: $|A_{12}|=83$, $|A_{15}|=66$, $|A_{20}|=50$; trojitý prienik: $|A_{60}|=16$. Spolu $333+250+200-83-66-50+16 = 600$, teda $P = \\frac{600}{1000} = 0{,}6$.",
   "source": "Cvičenie C-06-07 (úloha 06)"
  },
  {
   "id": "pravdepodobnost-q22",
   "kind": "calculation",
   "format": "numeric",
   "section": "klasicka",
   "points": 2,
   "prompt": "Číslice $1, 2, 3, 4, 5$ sú napísané na piatich lístkoch. Náhodne vyberieme tri lístky bez opakovania a uložíme ich vedľa seba. Aká je pravdepodobnosť, že vzniknuté trojciferné číslo je párne?",
   "answer": 0.4,
   "tolerance": 0.001,
   "label": "P(A)",
   "explanation": "Všetkých variácií je $5\\cdot 4\\cdot 3 = 60$. Aby bolo číslo párne, posledná cifra musí byť $2$ alebo $4$ ($2$ možnosti), zvyšné dve pozície obsadíme $4\\cdot 3 = 12$ spôsobmi. Teda $P = \\frac{2\\cdot 12}{60} = \\frac{24}{60} = 0{,}4$ (alebo priamo $\\frac{2}{5} = 0{,}4$).",
   "source": "Cvičenie C-06-07 (úloha 08)"
  },
  {
   "id": "pravdepodobnost-q23",
   "kind": "calculation",
   "format": "numeric",
   "section": "klasicka",
   "points": 2,
   "prompt": "Na poličke je náhodne položených $22$ rôznych kníh, medzi ktorými je trojdielny román. Určte pravdepodobnosť, že všetky tri diely románu stoja vedľa seba (v ľubovoľnom poradí, na 4 desatinné miesta).",
   "answer": 0.013,
   "tolerance": 0.0005,
   "label": "P(A)",
   "explanation": "Trojdielny román zviažeme do jedného bloku: spolu máme $20$ objektov ($20!$ poradí) a vnútri bloku $3!$ poradí. $P = \\frac{20!\\cdot 3!}{22!} = \\frac{6}{22\\cdot 21} = \\frac{1}{77} \\approx 0{,}0130$.",
   "source": "Cvičenie C-06-07 (úloha 11)"
  },
  {
   "id": "pravdepodobnost-q24",
   "kind": "calculation",
   "format": "steps",
   "section": "klasicka",
   "points": 3,
   "prompt": "Kontrolóri posudzujú zásielku $50$ výrobkov náhodným výberom $5$ kusov (bez vrátenia). Zásielka sa vráti, ak nájdu aspoň jeden chybný kus. Aká je pravdepodobnosť vrátenia zásielky, ak obsahuje $10\\,\\%$ ($5$) chybných výrobkov? (na 4 desatinné miesta)",
   "answer": 0.4234,
   "tolerance": 0.001,
   "label": "P(\\text{vrátenie})",
   "steps": [
    "Použijeme opačný jav: všetkých 5 vybraných výrobkov je bezchybných (zo $45$ dobrých).",
    {
     "text": "Pravdepodobnosť opačného javu:",
     "tex": "P(A^c) = \\frac{\\binom{45}{5}}{\\binom{50}{5}} = \\frac{1\\,221\\,759}{2\\,118\\,760} \\approx 0{,}5766"
    },
    {
     "text": "Pravdepodobnosť aspoň jedného chybného:",
     "tex": "P(A) = 1 - P(A^c) \\approx 1 - 0{,}5766 = 0{,}4234"
    }
   ],
   "explanation": "Prechodom k opačnému javu (žiadny chybný vo výbere 5 kusov) dostaneme $1 - \\binom{45}{5}/\\binom{50}{5} \\approx 0{,}4234$.",
   "source": "Cvičenie C-06-07 (úloha 14)"
  },
  {
   "id": "pravdepodobnost-q25",
   "kind": "calculation",
   "format": "numeric",
   "section": "bayes",
   "points": 2,
   "prompt": "Štyri stroje vyrábajú výrobky v pomere $4 : 6 : 5 : 5$. Pravdepodobnosti prvej akosti pre jednotlivé stroje sú postupne $0{,}7;\\, 0{,}6;\\, 0{,}8$ a $0{,}7$. Aká je pravdepodobnosť, že náhodne vybraný výrobok je prvej akosti?",
   "answer": 0.695,
   "tolerance": 0.001,
   "label": "P(A)",
   "explanation": "Súčet dielov je $4+6+5+5 = 20$. Podľa vety o úplnej pravdepodobnosti: $P(A) = \\frac{4}{20}\\cdot 0{,}7 + \\frac{6}{20}\\cdot 0{,}6 + \\frac{5}{20}\\cdot 0{,}8 + \\frac{5}{20}\\cdot 0{,}7 = \\frac{13{,}9}{20} = 0{,}695$.",
   "source": "Cvičenie C-06-07 (úloha 29)"
  },
  {
   "id": "pravdepodobnost-q26",
   "kind": "calculation",
   "format": "numeric",
   "section": "bayes",
   "points": 2,
   "prompt": "V urne je $8$ čiernych a $12$ bielych gulí. Vytiahneme jednu guľu, vrátime ju a pridáme ešte $9$ gulí tej istej farby. Aká je pravdepodobnosť, že v druhom ťahu vytiahneme bielu guľu?",
   "answer": 0.6,
   "tolerance": 0.001,
   "label": "P(B_2)",
   "explanation": "Podľa vety o úplnej pravdepodobnosti: $P(B_2) = \\frac{12}{20}\\cdot\\frac{21}{29} + \\frac{8}{20}\\cdot\\frac{12}{29} = \\frac{12(21+8)}{20\\cdot 29} = \\frac{12}{20} = 0{,}6$. (V Pólyovej urne sa bezpodmienečná pravdepodobnosť farby nemení!)",
   "source": "Cvičenie C-06-07 (úloha 30)"
  },
  {
   "id": "pravdepodobnost-q27",
   "kind": "calculation",
   "format": "steps",
   "section": "bayes",
   "points": 3,
   "prompt": "Vieme, že $50\\,\\%$ študentov študuje priebežne a z nich $90\\,\\%$ urobí skúšku v riadnom termíne. Celkovo skúšku v riadnom termíne urobí $55\\,\\%$ všetkých študentov. Aká je pravdepodobnosť, že úspešný študent študoval priebežne? (na 4 desatinné miesta)",
   "answer": 0.8182,
   "tolerance": 0.001,
   "label": "P(H_1\\mid A)",
   "steps": [
    "Označíme $H_1$: priebežné štúdium ($P(H_1)=0{,}5$), $A$: úspech v riadnom termíne ($P(A)=0{,}55$, $P(A\\mid H_1)=0{,}9$).",
    {
     "text": "Dosadíme do Bayesovho vzorca:",
     "tex": "P(H_1\\mid A) = \\frac{P(H_1)\\cdot P(A\\mid H_1)}{P(A)} = \\frac{0{,}5\\cdot 0{,}9}{0{,}55} = \\frac{0{,}45}{0{,}55} = \\frac{9}{11} \\approx 0{,}8182"
    }
   ],
   "explanation": "Priame použitie Bayesovho vzorca dáva $P(H_1\\mid A) = 9/11 \\approx 0{,}8182$.",
   "source": "Cvičenie C-06-07 (úloha 31)"
  },
  {
   "id": "pravdepodobnost-q28",
   "kind": "calculation",
   "format": "numeric",
   "section": "nezavisle",
   "points": 2,
   "prompt": "Štyria študenti sa nezávisle snažia vyriešiť úlohu s pravdepodobnosťami $0{,}6;\\, 0{,}55;\\, 0{,}45$ a $0{,}5$. Aká je pravdepodobnosť, že úlohu vyrieši aspoň jeden z nich? (na 4 desatinné miesta)",
   "answer": 0.9505,
   "tolerance": 0.0005,
   "label": "P(\\ge 1)",
   "explanation": "Opačný jav (nikto nevyrieši): $0{,}4\\cdot 0{,}45\\cdot 0{,}55\\cdot 0{,}5 = 0{,}0495$. Preto $P(\\text{aspoň jeden}) = 1 - 0{,}0495 = 0{,}9505$.",
   "source": "Cvičenie C-06-07 (úloha 36)"
  },
  {
   "id": "pravdepodobnost-q29",
   "kind": "calculation",
   "format": "steps",
   "section": "bayes",
   "points": 3,
   "prompt": "Tri pracovné skupiny vyrobia za deň $450$, $550$ a $600$ výrobkov s nepodarkovosťou $1\\,\\%$, $3\\,\\%$ a $2\\,\\%$. Náhodne vybraný výrobok je nepodarok. Aká je pravdepodobnosť, že pochádza z tretej skupiny? (na 4 desatinné miesta)",
   "answer": 0.3636,
   "tolerance": 0.001,
   "label": "P(H_3\\mid D)",
   "steps": [
    "Celková produkcia je $450 + 550 + 600 = 1\\,600$ ks.",
    "Očakávané počty nepodarkov: $450\\cdot 0{,}01 = 4{,}5$; $550\\cdot 0{,}03 = 16{,}5$; $600\\cdot 0{,}02 = 12$. Spolu $33$ nepodarkov.",
    {
     "text": "Bayesov vzorec (menovateľ $1\\,600$ sa vykráti):",
     "tex": "P(H_3\\mid D) = \\frac{12}{4{,}5 + 16{,}5 + 12} = \\frac{12}{33} = \\frac{4}{11} \\approx 0{,}3636"
    }
   ],
   "explanation": "Pravdepodobnosť, že nepodarok vyrobila tretia skupina, je $12/33 = 4/11 \\approx 0{,}3636$.",
   "source": "Cvičenie C-06-07 (úloha 39)"
  },
  {
   "id": "pravdepodobnost-q30",
   "kind": "calculation",
   "format": "numeric",
   "section": "bernoulli",
   "points": 2,
   "prompt": "Pravdepodobnosť, že basketbalista trafí do koša, je $0{,}7$. Vypočítajte najpravdepodobnejší počet trafení v sérii $20$ nezávislých hodov.",
   "answer": 14,
   "tolerance": 0,
   "label": "k_0",
   "explanation": "Najpravdepodobnejší počet úspechov v Bernoulliho schéme spĺňa $np - q \\le k_0 \\le np + p$, teda $20\\cdot 0{,}7 - 0{,}3 = 13{,}7 \\le k_0 \\le 14{,}7 \\implies k_0 = 14$.",
   "source": "Cvičenie C-06-07 (úloha 46)"
  },
  {
   "id": "pravdepodobnost-q31",
   "kind": "calculation",
   "format": "steps",
   "section": "bernoulli",
   "points": 3,
   "prompt": "Z urny s $20$ bielymi a $2$ čiernymi guľkami ťaháme po jednej guľke s vrátením. Vypočítajte najmenší počet ťahov $n$, pri ktorom je pravdepodobnosť vytiahnutia aspoň jednej čiernej guľky väčšia ako $0{,}5$.",
   "answer": 8,
   "tolerance": 0,
   "label": "n",
   "steps": [
    "Pravdepodobnosť čiernej guľky v jednom ťahu je $p = \\frac{2}{22} = \\frac{1}{11}$, bielej $q = \\frac{10}{11}$.",
    "Podmienka $1 - \\left(\\frac{10}{11}\\right)^n > 0{,}5 \\iff \\left(\\frac{10}{11}\\right)^n < 0{,}5$.",
    {
     "text": "Zlogaritmujeme (pozor, $\\ln(10/11) < 0$ mení smer nerovnosti):",
     "tex": "n > \\frac{\\ln(0{,}5)}{\\ln(10/11)} \\approx \\frac{-0{,}6931}{-0{,}0953} \\approx 7{,}27 \\implies n = 8"
    }
   ],
   "explanation": "Pre $n = 7$ je $1 - (10/11)^7 \\approx 0{,}4868 < 0{,}5$, zatiaľ čo pre $n = 8$ je $1 - (10/11)^8 \\approx 0{,}5335 > 0{,}5$.",
   "source": "Cvičenie C-06-07 (úloha 50)"
  }
 ]
});
