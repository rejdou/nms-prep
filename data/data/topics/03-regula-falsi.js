// Prednáška 3: Metóda regula falsi
NMSContent.addTopic({
 "id": "regula-falsi",
 "order": 3,
 "title": "Metóda regula falsi",
 "shortTitle": "Regula falsi",
 "part": "numerika",
 "source": "Prednáška 3 · Š. Berežný, J. Valiska · NMPaŠ, TUKE FEI (10 snímok)",
 "theory": [
  {
   "type": "text",
   "text": "Aproximácia koreňa pomocou priesečníka sečnice s osou $x$, ukončenie $\\pm\\varepsilon$-testom a odhad chyby."
  },
  {
   "type": "heading",
   "id": "princip",
   "text": "Princíp metódy",
   "level": 2
  },
  {
   "type": "text",
   "text": "Regula falsi je podobná bisekcii. Deliacim bodom však nie je stred intervalu, ale priesečník úsečky $AB$ s osou $x$, kde $A=[a,f(a)]$ a $B=[b,f(b)]$."
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Priesečník sečnice s osou $x$",
   "tex": "x=b-\\frac{b-a}{f(b)-f(a)}\\cdot f(b)",
   "legend": "Priesečník je bod $P=[x,0]$."
  },
  {
   "type": "heading",
   "id": "postup",
   "text": "Postup",
   "level": 2
  },
  {
   "type": "list",
   "ordered": true,
   "items": [
    "Vyberieme interval separácie $\\langle a_0,b_0\\rangle$ s práve jedným koreňom a $f(a_0)\\cdot f(b_0)<0$.",
    "Vypočítame $c_k=b_k-\\frac{b_k-a_k}{f(b_k)-f(a_k)}\\cdot f(b_k)$.",
    "Ak $f(c_k)=0$, našli sme koreň.",
    "Inak $\\langle a_{k+1},b_{k+1}\\rangle=\\langle a_k,c_k\\rangle$, ak $f(a_k)\\cdot f(c_k)<0$, inak $\\langle c_k,b_k\\rangle$.",
    "Opakujeme, kým nie je splnený $\\pm\\varepsilon$-test."
   ]
  },
  {
   "type": "callout",
   "variant": "formula",
   "title": "Ukončovacia podmienka",
   "tex": "f(c_k-\\varepsilon)\\cdot f(c_k+\\varepsilon)<0",
   "legend": "Potom sa $x^{(\\ast)}=c_k$ líši od koreňa o menej ako $\\varepsilon$."
  },
  {
   "type": "callout",
   "variant": "warning",
   "blocks": [
    {
     "type": "text",
     "text": "Pri regula falsi často zostáva jeden koniec intervalu pevný, takže dĺžka intervalu nemusí klesnúť pod $2\\varepsilon$. Preto sa používa $\\pm\\varepsilon$-test."
    }
   ]
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "3.1 · Regula falsi",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Nájdite koreň rovnice $x^2-2=0$ v $\\langle 1,2\\rangle$ s presnosťou $\\varepsilon=0{,}01$."
    },
    {
     "type": "text",
     "text": "*Zdroj: Vlastný príklad podľa prednášky 3*"
    }
   ],
   "steps": [
    {
     "text": "Prvá aproximácia:",
     "tex": "c_0=2-\\frac{2-1}{2-(-1)}\\cdot 2=\\frac43\\approx 1{,}3333"
    },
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
         "1,0000",
         "2,0000",
         "1,3333",
         "-0,2222"
        ],
        [
         "1",
         "1,3333",
         "2,0000",
         "1,4000",
         "-0,0400"
        ],
        [
         "2",
         "1,4000",
         "2,0000",
         "1,4118",
         "-0,0069"
        ]
       ]
      }
     ]
    },
    "Pri $k=2$ platí $f(c_k-0{,}01)\\cdot f(c_k+0{,}01)<0$."
   ],
   "result": "$c\\approx 1{,}4118$."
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
    "Regula falsi konverguje vždy ku koreňu.",
    "Zvyčajne je rýchlejšia ako bisekcia, ale existujú prípady, keď je pomalšia.",
    "Hodí sa na zmenšenie intervalu separácie aj na samotnú aproximáciu koreňa.",
    "Počet krokov závisí od predpisu $f$ aj od dĺžky intervalu separácie."
   ]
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
   "title": "Odhad absolútnej chyby",
   "tex": "\\left|c-x^{(\\ast)}\\right|\\le \\left|\\frac{f(c_k)}{f(c_k)-f(c_{k-1})}\\cdot(c_k-c_{k-1})\\right|",
   "legend": "$x^{(\\ast)}=c_k$, $c_{k-1}$ je predchádzajúca aproximácia."
  },
  {
   "type": "text",
   "text": "Možno použiť aj všeobecný odhad $\\left|c-x^{(\\ast)}\\right|\\le \\frac{\\left|f\\left(x^{(\\ast)}\\right)\\right|}{m}$ z predchádzajúcej prednášky."
  },
  {
   "type": "callout",
   "variant": "example",
   "title": "3.2 · Odhad chyby regula falsi",
   "blocks": [
    {
     "type": "text",
     "text": "**Zadanie:** Pre $f(x)=x^2-2$ odhadnite chybu aproximácie $c_1$ z predchádzajúceho príkladu."
    },
    {
     "type": "text",
     "text": "*Zdroj: Vlastný príklad podľa prednášky 3*"
    }
   ],
   "steps": [
    "$c_0\\approx 1{,}3333$, $f(c_0)\\approx -0{,}2222$; $c_1\\approx 1{,}4000$, $f(c_1)\\approx -0{,}0400$.",
    {
     "text": "Dosadenie:",
     "tex": "\\left|\\frac{f(c_1)}{f(c_1)-f(c_0)}(c_1-c_0)\\right|\\approx 0{,}0146"
    }
   ],
   "result": "Odhad chyby je $\\approx 0{,}0146$."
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
      "Nový bod je priesečník sečnice cez koncové body s osou $x$.",
      "Ponechávame časť intervalu so zmenou znamienka.",
      "Ukončujeme $\\pm\\varepsilon$-testom."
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
    "$c$ (koreň) – presné riešenie rovnice $f(c)=0$",
    "$x^{(\\ast)}$ (aproximácia koreňa) – približná hodnota koreňa; pri regula falsi je $x^{(\\ast)}=c_k$",
    "$\\varepsilon$ (presnosť) – požadovaná presnosť aproximácie koreňa v $\\pm\\varepsilon$-teste",
    "$k$ – číslo kroku metódy",
    "$a_k$, $b_k$ – ľavý a pravý koniec intervalu v $k$-tom kroku",
    "$c_k$ – priesečník sečnice cez body $[a_k,f(a_k)]$ a $[b_k,f(b_k)]$ s osou $x$, aproximácia koreňa v $k$-tom kroku",
    "$c_{k-1}$ – aproximácia koreňa z predchádzajúceho kroku"
   ]
  }
 ],
 "formulaSheet": [
  {
   "name": "Regula falsi",
   "tex": "c_k=b_k-\\frac{b_k-a_k}{f(b_k)-f(a_k)}\\cdot f(b_k)"
  },
  {
   "name": "Ukončenie",
   "tex": "f(c_k-\\varepsilon)\\cdot f(c_k+\\varepsilon)<0"
  },
  {
   "name": "Odhad chyby",
   "tex": "\\left|c-x^{(\\ast)}\\right|\\le \\left|\\frac{f(c_k)}{f(c_k)-f(c_{k-1})}\\cdot(c_k-c_{k-1})\\right|"
  }
 ],
 "questions": [
  {
   "id": "regula-falsi-q01",
   "kind": "concept",
   "format": "single",
   "section": "princip",
   "points": 1,
   "prompt": "Čo je deliacim bodom pri metóde regula falsi?",
   "options": [
    "Stred intervalu.",
    "Priesečník dotyčnice v bode $a$ s osou $x$.",
    "Minimum funkcie na intervale.",
    "Priesečník úsečky spájajúcej body $[a,f(a)]$ a $[b,f(b)]$ s osou $x$."
   ],
   "answer": 3,
   "explanation": "Regula falsi používa sečnicu cez koncové body.",
   "source": "Prednáška 3"
  },
  {
   "id": "regula-falsi-q02",
   "kind": "calculation",
   "format": "numeric",
   "section": "princip",
   "points": 2,
   "prompt": "$a=0$, $f(a)=-1$, $b=2$, $f(b)=3$. Vypočítajte prvú aproximáciu metódou regula falsi.",
   "answer": 0.5,
   "tolerance": 0.0001,
   "explanation": "$c_0=2-\\frac{2}{4}\\cdot 3=0{,}5$.",
   "source": "Prednáška 3"
  },
  {
   "id": "regula-falsi-q03",
   "kind": "concept",
   "format": "single",
   "section": "postup",
   "points": 1,
   "prompt": "Akú ukončovaciu podmienku používa prednáška pre regula falsi?",
   "options": [
    "$c_k=c_{k-1}$",
    "$f(c_k-\\varepsilon)\\cdot f(c_k+\\varepsilon)<0$",
    "$|b_k-a_k|<2\\varepsilon$",
    "$f(c_k)>\\varepsilon$"
   ],
   "answer": 1,
   "explanation": "Používa sa $\\pm\\varepsilon$-test.",
   "source": "Prednáška 3"
  },
  {
   "id": "regula-falsi-q04",
   "kind": "concept",
   "format": "multi",
   "section": "konvergencia",
   "points": 1,
   "prompt": "Ktoré tvrdenia o regula falsi sú pravdivé?",
   "options": [
    "Niekedy môže byť pomalšia ako bisekcia.",
    "Konverguje vždy ku koreňu.",
    "Vyžaduje druhú deriváciu.",
    "Počet krokov závisí od predpisu funkcie.",
    "Počet krokov závisí iba od dĺžky intervalu."
   ],
   "answer": [
    0,
    1,
    3
   ],
   "explanation": "Na rozdiel od bisekcie závisí počet krokov aj od tvaru funkcie.",
   "source": "Prednáška 3"
  },
  {
   "id": "regula-falsi-q05",
   "kind": "calculation",
   "format": "numeric",
   "section": "odhad-chyby",
   "points": 2,
   "prompt": "$c_{k-1}=1{,}0$, $f(c_{k-1})=-0{,}4$, $c_k=1{,}2$, $f(c_k)=-0{,}1$. Vypočítajte odhad absolútnej chyby.",
   "answer": 0.0667,
   "tolerance": 0.0005,
   "explanation": "$\\left|\\frac{-0{,}1}{-0{,}1+0{,}4}\\cdot 0{,}2\\right|\\approx 0{,}0667$.",
   "source": "Prednáška 3"
  },
  {
   "id": "regula-falsi-q06",
   "kind": "calculation",
   "format": "steps",
   "section": "postup",
   "points": 3,
   "prompt": "Pre $f(x)=x^3-2$ na $\\langle 1,2\\rangle$ vypočítajte $c_1$ metódou regula falsi.",
   "answer": 1.2097,
   "tolerance": 0.0005,
   "label": "c_1",
   "steps": [
    {
     "text": "Iterácie:",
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
         "1,0000",
         "2,0000",
         "1,1429",
         "-0,5073"
        ],
        [
         "1",
         "1,1429",
         "2,0000",
         "1,2097",
         "-0,2299"
        ]
       ]
      }
     ]
    },
    "$c_1\\approx 1{,}2097$."
   ],
   "explanation": "$f(c_0)<0$, preto sa mení ľavý koniec a pravý koniec $b=2$ zostáva.",
   "source": "Prednáška 3"
  },
  {
   "id": "regula-falsi-q07",
   "kind": "concept",
   "format": "single",
   "section": "postup",
   "points": 1,
   "prompt": "Ktorý predpoklad musí platiť pre počiatočný interval $\\langle a_0,b_0\\rangle$?",
   "options": [
    "$a_0=0$",
    "$f(a_0)\\cdot f(b_0)<0$",
    "$f(a_0)=f(b_0)$",
    "$f'(a_0)=0$"
   ],
   "answer": 1,
   "explanation": "Koncové body musia mať funkčné hodnoty opačných znamienok.",
   "source": "Prednáška 3"
  },
  {
   "id": "regula-falsi-q08",
   "kind": "concept",
   "format": "single",
   "section": "konvergencia",
   "points": 1,
   "prompt": "Ktorá z metód má počet krokov nezávislý od predpisu funkcie?",
   "options": [
    "bisekcia",
    "regula falsi",
    "Newtonova metóda",
    "žiadna"
   ],
   "answer": 0,
   "explanation": "Pri bisekcii sa interval vždy delí na polovicu.",
   "source": "Prednáška 3"
  },
  {
   "id": "regula-falsi-q09",
   "kind": "concept",
   "format": "single",
   "section": "princip",
   "points": 1,
   "prompt": "Ktorú numerickú metódu definuje iteračný vzorec $$c_k = b_k - \\frac{b_k - a_k}{f(b_k) - f(a_k)}\\cdot f(b_k)?$$",
   "options": [
    "Metódu regula falsi (metódu tetív)",
    "Metódu bisekcie (polenia intervalu)",
    "Newtonovu metódu (metódu dotyčníc)",
    "Lagrangeovu lineárnu interpoláciu pre $f(c_k)$"
   ],
   "answer": 0,
   "explanation": "Vzorec počíta priesečník tetivy spájajúcej body $[a_k, f(a_k)]$ a $[b_k, f(b_k)]$ s osou $x$, čo je definícia **metódy regula falsi**.",
   "source": "Prednáška 3 · Vzorce"
  },
  {
   "id": "regula-falsi-q10",
   "kind": "concept",
   "format": "single",
   "section": "odhad-chyby",
   "points": 1,
   "prompt": "Čo vyjadruje vzorec $$\\left|c - x^{(\\ast)}\\right| \\le \\left|\\frac{f(c_k)}{f(c_k) - f(c_{k-1})}\\cdot (c_k - c_{k-1})\\right|?$$",
   "options": [
    "Aposteriórny odhad chyby aproximácie $c_k$ v metóde regula falsi",
    "Apriórny odhad chyby v metóde bisekcie",
    "Odhad chyby Newtonovej metódy pomocou $M_2$ a $m_1$",
    "Odhad chyby Simpsonovho pravidla"
   ],
   "answer": 0,
   "explanation": "Keď sa aproximácie $c_k$ blížia ku koreňu jednostranne, rozdiel $|c_k - c_{k-1}|$ sám nestačí — tento vzorec využíva pomer funkčných hodnôt na spoľahlivejší odhad chyby v metóde regula falsi.",
   "source": "Prednáška 3 · Vzorce"
  },
  {
   "id": "regula-falsi-q11",
   "kind": "concept",
   "format": "single",
   "section": "postup",
   "points": 1,
   "prompt": "Aký je význam podmienky $f(a_k)\\cdot f(c_k) < 0$ v kroku metódy regula falsi?",
   "options": [
    "Koreň leží v ľavom podintervale $(a_k, c_k)$, preto položíme $b_{k+1} = c_k$ a $a_{k+1} = a_k$",
    "Koreň leží v pravom podintervale $(c_k, b_k)$, preto položíme $a_{k+1} = c_k$",
    "Metóda nekonverguje a treba zvoliť iný interval",
    "Aproximácia $c_k$ je presným koreňom rovnice"
   ],
   "answer": 0,
   "explanation": "Rovnako ako pri bisekcii, záporný súčin $f(a_k)f(c_k) < 0$ znamená zmenu znamienka medzi $a_k$ a $c_k$, takže nový interval separácie je $\\langle a_k, c_k\\rangle$.",
   "source": "Prednáška 3 · Vzorce"
  },
  {
   "id": "regula-falsi-q12",
   "kind": "concept",
   "format": "single",
   "section": "konvergencia",
   "points": 1,
   "prompt": "Ktorý koniec intervalu $\\langle a, b\\rangle$ ostáva v metóde regula falsi pevný (nepohyblivý), ak $f'$ a $f''$ nemenia znamienko?",
   "options": [
    "Ten koniec, v ktorom má $f$ rovnaké znamienko ako $f''$ (t. j. $f(x)\\cdot f''(x) > 0$)",
    "Ten koniec, v ktorom má $f$ opačné znamienko ako $f''$ (t. j. $f(x)\\cdot f''(x) < 0$)",
    "Vždy ľavý koniec $a$",
    "Žiadny — v každom kroku sa posúvajú oba konce"
   ],
   "answer": 0,
   "explanation": "Geometricky tetiva leží nad konvexným grafom ($f'' > 0$) a pod konkávnym ($f'' < 0$), preto priesečníky $c_k$ sa približujú jednostranne z opačnej strany než koniec s $f\\cdot f'' > 0$, ktorý ostáva pevný.",
   "source": "Prednáška 3 · Vzorce"
  },
  {
   "id": "regula-falsi-q13",
   "kind": "calculation",
   "format": "steps",
   "section": "postup",
   "points": 3,
   "prompt": "Rovnica $x\\ln(x) - 2x - 1 = 0$ má koreň v intervale $\\langle 8, 9\\rangle$, kde $f(8) \\approx -0{,}3645$ a $f(9) \\approx 0{,}7750$. Vypočítajte prvú aproximáciu $c_0$ metódou regula falsi (na 4 desatinné miesta).",
   "answer": 8.3199,
   "tolerance": 0.002,
   "label": "c_0",
   "steps": [
    "Dosadíme $a_0 = 8$, $b_0 = 9$, $f(8) \\approx -0{,}364468$, $f(9) \\approx 0{,}775021$.",
    {
     "text": "Vzorec metódy regula falsi:",
     "tex": "c_0 = 9 - \\frac{9 - 8}{0{,}775021 - (-0{,}364468)}\\cdot 0{,}775021 \\approx 9 - 0{,}680148 = 8{,}3199"
    }
   ],
   "explanation": "Jediný krok metódy regula falsi na $\\langle 8, 9\\rangle$ dá $c_0 \\approx 8{,}3199$ (presný koreň je $c \\approx 8{,}3314$).",
   "source": "Cvičenie C-03 (úloha 01)"
  },
  {
   "id": "regula-falsi-q14",
   "kind": "concept",
   "format": "single",
   "section": "princip",
   "points": 2,
   "prompt": "Pri pokuse o separáciu koreňov rovnice $x\\cdot e^x - x + 1 = 0$ (úloha 02 z C-03) vyšetríme jej extrémy. Koľko reálnych koreňov má táto rovnica?",
   "options": [
    "$0$ (minimum funkcie je $f(0) = 1 > 0$, takže rovnica nemá reálny koreň)",
    "$1$ reálny koreň v intervale $(-1, 0)$",
    "$2$ reálne korene v intervale $(-2, 1)$",
    "Nekonečne veľa koreňov"
   ],
   "answer": 0,
   "explanation": "Derivácia $f'(x) = (x+1)e^x - 1$ je nula práve v bode $x = 0$ (pre $x > 0$ je $f'(x) > 0$, pre $x < 0$ je $f'(x) < 0$). Globálne minimum je teda $f(0) = 0\\cdot 1 - 0 + 1 = 1 > 0$, preto rovnica nemá žiadny reálny koreň!",
   "source": "Cvičenie C-03 (úloha 02)"
  }
 ]
});
