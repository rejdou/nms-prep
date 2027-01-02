// Bonus: Slovník pojmov (vysvetlenia pojmov z tém 1 až 12)
NMSContent.addTopic({
 "id": "slovnik",
 "order": 13,
 "title": "Bonus: Slovník pojmov",
 "shortTitle": "Slovník pojmov",
 "part": "bonus",
 "source": "Bonus · vysvetlenia pojmov z tém 1 až 12",
 "theory": [
  {
   "type": "text",
   "text": "Bonusový slovník vysvetľuje pojmy, ktoré sa používajú v témach 1 až 12, jednoducho a krátko. Pojmy sú rozdelené do oblastí a v každej oblasti zoradené podľa abecedy. Pri každom pojme je jeho označenie, ak ho má, vysvetlenie, niekedy krátky príklad a v zátvorke odkaz na tému, kde sa pojem vyskytuje. Pojem nájdeš aj vyhľadávaním v teórii."
  },
  {
   "type": "callout",
   "variant": "warning",
   "title": "Často zamieňané dvojice",
   "blocks": [
    {
     "type": "list",
     "ordered": false,
     "items": [
      "**Súčet** je výsledok sčítania, **súčin** je výsledok násobenia.",
      "**Nezlučiteľné** javy nemôžu nastať súčasne; **nezávislé** javy sa navzájom neovplyvňujú.",
      "**Rozptyl** v popisnej štatistike sa delí $n$, **výberový rozptyl** v odhadoch sa delí $n-1$.",
      "**Výberový priemer** je to isté ako aritmetický priemer výberu.",
      "**Kombinácie**: na poradí nezáleží; **variácie** a **permutácie**: na poradí záleží."
     ]
    }
   ]
  },
  {
   "type": "heading",
   "level": 2,
   "text": "Základné matematické pojmy"
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "**Absolútna hodnota** – $|x|$ – vzdialenosť čísla od nuly, teda číslo bez znamienka. $|-3|=3$ a $|3|=3$. Používa sa napríklad pri chybe, kde nás zaujíma veľkosť odchýlky, nie jej smer. ([téma 1](#/teoria/chyby))",
    "**Derivácia** – $f'(x)$ – hovorí, ako rýchlo sa hodnota funkcie mení, keď sa mení $x$. Geometricky je to smernica dotyčnice ku grafu v danom bode. Pre $f(x)=x^2$ je $f'(x)=2x$, takže v bode $x=3$ má dotyčnica smernicu 6. ([téma 4](#/teoria/newton))",
    "**Druhá derivácia** – $f''(x)$ – derivácia derivácie. Hovorí, či je graf funkcie ohnutý nahor alebo nadol. Pri Newtonovej metóde sa používa vo Fourierovej podmienke. ([téma 4](#/teoria/newton))",
    "**Exponent (mocniteľ)** – Číslo napísané hore pri mocnine $a^n$. V $2^3$ je exponent 3 a znamená, že 2 násobíme trikrát: $2^3=8$. Platí $a^0=1$ pre $a\\ne 0$, napríklad $2^0=1$.",
    "**Faktoriál** – $n!$ – súčin všetkých celých čísel od 1 po $n$. $5!=1\\cdot 2\\cdot 3\\cdot 4\\cdot 5=120$. Podľa definície $0!=1$. Používa sa v kombinatorike a v Poissonovom rozdelení. ([téma 7](#/teoria/pravdepodobnost), [téma 9](#/teoria/nahodna-premenna))",
    "**Funkcia** – $f(x)$ – pravidlo, ktoré každému $x$ priradí práve jednu hodnotu. Zápis $f(2)$ znamená hodnotu funkcie pre $x=2$. Ak $f(x)=x^2-1$, tak $f(2)=3$.",
    "**Index** – Malé číslo alebo písmeno dole pri symbole, napríklad $i$ v $x_i$. Rozlišuje jednotlivé hodnoty: $x_1$, $x_2$, $x_3$ sú tri rôzne čísla. V súbore $4, 7, 9$ je $x_1=4$, $x_2=7$, $x_3=9$.",
    "**Integrál (určitý)** – $\\int_a^b f(x)\\,dx$ – obsah plochy medzi grafom funkcie $f$ a osou $x$ od $a$ po $b$ (časť pod osou sa počíta so záporným znamienkom). $\\int_0^2 x^2\\,dx=\\frac{8}{3}$. Keď sa nedá vypočítať presne, používame numerické metódy. ([téma 6](#/teoria/integracia))",
    "**Interval** – Množina všetkých čísel medzi dvoma krajnými hodnotami. $\\langle a,b\\rangle$ je uzavretý interval, ktorý obsahuje aj konce $a$ a $b$; $(a,b)$ je otvorený a konce neobsahuje. $\\langle 1,2\\rangle$ obsahuje napríklad $1$, $1{,}5$ aj $2$. ([téma 2](#/teoria/bisekcia))",
    "**Kombinačné číslo** – $\\binom nk$ (čítame „$n$ nad $k$“) – počet spôsobov, ako vybrať $k$ prvkov z $n$, keď nezáleží na poradí. $\\binom nk=\\frac{n!}{k!(n-k)!}$. Napríklad $\\binom 52=10$. ([téma 7](#/teoria/pravdepodobnost))",
    "**Limita** – $\\lim_{x\\to a} f(x)$ – hodnota, ku ktorej sa $f(x)$ blíži, keď sa $x$ blíži k $a$. Pri postupnosti hovorí, ku ktorému číslu sa blížia jej členy, keď ich poradové číslo rastie. Napríklad $\\frac{1}{n}$ sa pre veľké $n$ blíži k 0.",
    "**Logaritmus** – $\\log$ – opačná operácia k mocneniu: $\\log_a b$ je číslo, na ktoré treba umocniť $a$, aby sme dostali $b$. $\\log_{10} 100=2$, lebo $10^2=100$.",
    "**Maximum a minimum** – Najväčšia a najmenšia hodnota. Vo vzorcoch chýb $M$ často znamená hornú hranicu nejakej hodnoty na intervale a $m$ jej dolnú hranicu. V súbore $2, 3, 5, 5, 5$ je maximum 5 a minimum 2.",
    "**Odmocnina** – $\\sqrt{a}$ – opačná operácia k umocneniu na druhú: $\\sqrt{a}$ je nezáporné číslo, ktorého druhá mocnina je $a$. $\\sqrt{9}=3$. $n$-tá odmocnina $\\sqrt[n]{a}$ je opačná k umocneniu na $n$.",
    "**Parciálna derivácia** – $\\frac{\\partial f}{\\partial x_i}$ – derivácia funkcie viacerých premenných podľa jednej z nich, pričom ostatné považujeme za konštanty. Používa sa pri chybe funkčnej hodnoty. ([téma 1](#/teoria/chyby))",
    "**Podiel** – Výsledok delenia. Podiel $12:3$ je 4, zapísaný aj ako $\\frac{12}{3}$. Pri chybách sa pri podiele sčítavajú relatívne chyby. ([téma 1](#/teoria/chyby))",
    "**Polynóm (mnohočlen)** – Súčet členov tvaru $a_k x^k$, napríklad $x^2+x+1$. Stupeň polynómu je najvyšší exponent. Cez $n+1$ bodov s rôznymi $x$ prechádza práve jeden polynóm stupňa nanajvýš $n$. ([téma 5](#/teoria/aproximacia))",
    "**Prirodzený logaritmus** – $\\ln x$ – logaritmus so základom $e\\approx 2{,}718$. V Pythone ho počíta `math.log(x)`. Napríklad $\\ln 0{,}5\\approx -0{,}6931$. Používa sa vo vzorci pre potrebný počet Bernoulliho pokusov. ([téma 7](#/teoria/pravdepodobnost))",
    "**Rovnica** – Rovnosť s neznámou, napríklad $f(x)=0$. Riešiť rovnicu znamená nájsť hodnoty neznámej, pre ktoré rovnosť platí. Riešenie sa nazýva **koreň**.",
    "**Rozdiel** – Výsledok odčítania. Rozdiel $7-3$ je 4. Pri javoch $A-B$ znamená „nastane $A$ a nenastane $B$“. Pri chybách sa pri rozdiele (aj pri súčte) sčítavajú absolútne chyby. ([téma 1](#/teoria/chyby), [téma 7](#/teoria/pravdepodobnost))",
    "**Suma (sumačný znak)** – $\\sum$ – skratka pre súčet viacerých členov. $\\sum_{i=1}^{n} x_i = x_1+x_2+\\dots+x_n$. Pre hodnoty $2, 3, 5$ je $\\sum_{i=1}^{3} x_i = 10$. Dolný index hovorí, kde sčítanie začína, horný, kde končí.",
    "**Súčet** – Výsledok sčítania. Súčet $2+3+4=9$. **Nepliesť so súčinom**, ktorý je výsledok násobenia. Pri chybách sa pri súčte sčítavajú absolútne chyby. ([téma 1](#/teoria/chyby))",
    "**Súčin** – Výsledok násobenia, znak $\\cdot$ alebo $\\prod$. Súčin $2\\cdot 3\\cdot 4=24$. **Nepliesť so súčtom:** súčin bodov na troch kockách $(1,1,6)$ je $1\\cdot 1\\cdot 6=6$, ale ich súčet je $8$.",
    "**Zaokrúhľovanie** – Nahradenie čísla číslom s menším počtom desatinných miest. Číslo zaokrúhlené na $d$ desatinných miest sa líši od pôvodného najviac o $\\frac12\\cdot 10^{-d}$. Napríklad $3{,}14159$ zaokrúhlené na 2 miesta je $3{,}14$. ([téma 1](#/teoria/chyby))"
   ]
  },
  {
   "type": "heading",
   "level": 2,
   "text": "Numerická matematika"
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "**Absolútna chyba** – $ER\\left(x^{(\\ast)}\\right)=\\left|x-x^{(\\ast)}\\right|$ – o koľko sa aproximácia líši od presnej hodnoty, bez ohľadu na smer. Ak je presná hodnota $3{,}1416$ a aproximácia $3{,}14$, absolútna chyba je $0{,}0016$. ([téma 1](#/teoria/chyby))",
    "**Aproximácia** – $x^{(\\ast)}$ – približná hodnota použitá namiesto presnej. Vzniká zaokrúhlením, meraním alebo numerickou metódou. Napríklad $3{,}14$ je aproximácia čísla $\\pi$. ([téma 1](#/teoria/chyby))",
    "**Bisekcia (metóda polenia intervalu)** – Metóda hľadania koreňa: interval, na ktorého koncoch má funkcia rôzne znamienka, stále delíme na polovicu a ponecháme tú polovicu, v ktorej koreň leží. Po $k$ krokoch (číslovaných od $k=0$) je chyba najviac $\\frac{b-a}{2^{k+1}}$. ([téma 2](#/teoria/bisekcia))",
    "**Bolzanova veta** – Ak je $f$ spojitá na $\\langle a,b\\rangle$ a $f(a)\\cdot f(b)<0$, tak v intervale leží aspoň jeden koreň rovnice $f(x)=0$. Používa sa na separáciu koreňov. ([téma 2](#/teoria/bisekcia))",
    "**Dotyčnica** – Priamka, ktorá sa grafu funkcie v jednom bode dotýka a má tam rovnakú smernicu ako graf. Newtonova metóda hľadá priesečník dotyčnice s osou $x$. ([téma 4](#/teoria/newton))",
    "**$\\pm\\varepsilon$-test** – Test, či je aproximácia koreňa dostatočne presná: ak $f$ na intervale $\\langle x^{(\\ast)}-\\varepsilon,\\ x^{(\\ast)}+\\varepsilon\\rangle$ zmení znamienko, koreň je od $x^{(\\ast)}$ vzdialený najviac o $\\varepsilon$. ([téma 2](#/teoria/bisekcia))",
    "**Fourierova podmienka** – Podmienka pre voľbu počiatočnej aproximácie v Newtonovej metóde: $f(a)f(b)<0$, $f''\\ne 0$ a $f(x_0)f''(x_0)>0$. Pomáha zabezpečiť, že aproximácie smerujú ku koreňu. ([téma 4](#/teoria/newton))",
    "**Interpolácia** – Nájdenie funkcie (zvyčajne polynómu), ktorá prechádza presne cez zadané body. Medzi bodmi ju potom používame na odhad hodnoty funkcie. Nepliesť s metódou najmenších štvorcov, ktorá cez body prechádzať nemusí. ([téma 5](#/teoria/aproximacia))",
    "**Inverzný Lagrangeov polynóm** – $L_n^{-1}(y)$ – Lagrangeov polynóm, v ktorom sme vymenili úlohy $x$ a $y$, takže hľadáme $x$ k zadanej hodnote $y$. **Nie je** to inverzná funkcia k $L_n(x)$. ([téma 5](#/teoria/aproximacia))",
    "**Iterácia (krok)** – Jedno zopakovanie výpočtového postupu. Metódy ako bisekcia alebo Newtonova metóda počítajú krok za krokom stále lepšie aproximácie; číslo kroku sa označuje $k$ alebo $n$.",
    "**Konvergencia** – Vlastnosť, že postupnosť aproximácií sa s rastúcim počtom krokov blíži k presnému výsledku. Bisekcia konverguje vždy, keď je splnená Bolzanova veta; Newtonova metóda pri zlej voľbe $x_0$ konvergovať nemusí. ([téma 2](#/teoria/bisekcia), [téma 4](#/teoria/newton))",
    "**Koreň rovnice** – $c$ – hodnota, pre ktorú platí $f(c)=0$, teda riešenie rovnice. Graf funkcie tam pretína os $x$. Pre $f(x)=x^2-4$ sú korene $2$ a $-2$. ([téma 2](#/teoria/bisekcia))",
    "**Krok delenia** – $h=\\frac{b-a}{n}$ – dĺžka jedného podintervalu pri numerickej integrácii. Pre $\\langle 0,2\\rangle$ a $n=4$ je $h=0{,}5$. ([téma 6](#/teoria/integracia))",
    "**Lagrangeov interpolačný polynóm** – $L_n(x)$ – polynóm stupňa nanajvýš $n$, ktorý prechádza cez $n+1$ zadaných bodov. Cez body $[0,1]$, $[1,3]$, $[2,7]$ prechádza $L_2(x)=x^2+x+1$. ([téma 5](#/teoria/aproximacia))",
    "**Lichobežníková metóda** – Numerická integrácia, pri ktorej plochu pod grafom nahradíme lichobežníkmi. Pre $\\int_0^2 x^2\\,dx$ s $n=2$ dáva 3 (presná hodnota je $\\frac{8}{3}\\approx 2{,}6667$). ([téma 6](#/teoria/integracia))",
    "**Metóda najmenších štvorcov** – MNŠ – nájdenie funkcie (napríklad priamky), ktorá nemusí prechádzať cez zadané body, ale má najmenší súčet štvorcov odchýlok od nich. Koeficienty sa počítajú zo sústavy normálnych rovníc. Pre body $(0,1)$, $(1,3)$, $(2,4)$ vyjde priamka $1{,}1667+1{,}5x$. ([téma 5](#/teoria/aproximacia), [téma 11](#/teoria/korelacia-regresia))",
    "**Newton-Cotesove vzorce** – Vzorce na približný výpočet integrálu, ktoré na rovnako dlhých podintervaloch nahradia funkciu polynómom. Patria sem obdĺžniková, lichobežníková a Simpsonova metóda. ([téma 6](#/teoria/integracia))",
    "**Newtonova metóda (metóda dotyčníc)** – Metóda hľadania koreňa: z bodu $x_n$ vedieme dotyčnicu a jej priesečník s osou $x$ je ďalšia aproximácia, $x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}$. Konverguje rýchlo, ale potrebuje dobrý začiatok. ([téma 4](#/teoria/newton))",
    "**Numerická integrácia** – Približný výpočet určitého integrálu, keď primitívnu funkciu nepoznáme alebo je zložitá. ([téma 6](#/teoria/integracia))",
    "**Obdĺžniková metóda** – Numerická integrácia, pri ktorej plochu pod grafom nahradíme obdĺžnikmi s výškou rovnou hodnote funkcie v strede podintervalu. Pre $\\int_0^2 x^2\\,dx$ s $n=2$ dáva $1\\cdot(0{,}5^2+1{,}5^2)=2{,}5$ (presne $\\frac{8}{3}$). ([téma 6](#/teoria/integracia))",
    "**Odhad chyby (hraničná chyba)** – $\\overline{ER}\\left(x^{(\\ast)}\\right)$ – horná hranica chyby, teda číslo, ktoré chyba určite neprekročí. Čiara nad symbolom znamená horný odhad. ([téma 1](#/teoria/chyby))",
    "**Počiatočná aproximácia** – $x_0$ – prvý bod, od ktorého začína Newtonova metóda. Volí sa podľa Fourierovej podmienky. ([téma 4](#/teoria/newton))",
    "**Presnosť** – $\\varepsilon$ – najväčšia chyba, ktorú sme ochotní prijať. Výpočet ukončíme, keď je chyba aproximácie menšia ako $\\varepsilon$. ([téma 2](#/teoria/bisekcia))",
    "**Primitívna funkcia** – $F$ – funkcia, ktorej derivácia je $f$, teda $F'=f$. Pre $f(x)=x^2$ je $F(x)=\\frac{x^3}{3}$. Používa sa v Newtonovej-Leibnizovej formule $\\int_a^b f(x)\\,dx=F(b)-F(a)$. ([téma 6](#/teoria/integracia))",
    "**Regula falsi (metóda tetív)** – Metóda hľadania koreňa podobná bisekcii, ale interval nedelí v strede. Nový bod $c_k$ je priesečník tetivy (sečnice) cez body $[a_k,f(a_k)]$ a $[b_k,f(b_k)]$ s osou $x$. ([téma 3](#/teoria/regula-falsi))",
    "**Relatívna chyba** – $ER_r\\left(x^{(\\ast)}\\right)=\\frac{\\left|x-x^{(\\ast)}\\right|}{\\left|x^{(\\ast)}\\right|}$ – absolútna chyba vydelená absolútnou hodnotou aproximácie; často sa udáva v percentách. Pri súčine a podiele sa relatívne chyby sčítavajú. ([téma 1](#/teoria/chyby))",
    "**Sečnica (tetiva)** – Priamka, ktorá prechádza dvoma bodmi grafu funkcie. Používa ju metóda regula falsi. ([téma 3](#/teoria/regula-falsi))",
    "**Separácia koreňov** – Nájdenie intervalu, v ktorom leží práve jeden koreň, zvyčajne pomocou Bolzanovej vety alebo z grafu. ([téma 2](#/teoria/bisekcia))",
    "**Simpsonova metóda** – Numerická integrácia, pri ktorej funkciu na dvojiciach podintervalov nahradíme parabolou. Počet podintervalov $n$ musí byť párny. Pre $\\int_0^2 x^2\\,dx$ s $n=2$ dáva presne $\\frac{8}{3}$. ([téma 6](#/teoria/integracia))",
    "**Ukončovacia podmienka** – Pravidlo, kedy prestať s iteráciami, napríklad pri bisekcii $|b_k-a_k|<2\\varepsilon$. Zaručuje, že výsledok má požadovanú presnosť $\\varepsilon$. ([téma 2](#/teoria/bisekcia))",
    "**Uzol (uzlový bod)** – $x_i$ – bod, v ktorom poznáme hodnotu funkcie. Pri interpolácii polynóm prechádza cez uzly, pri integrácii sú uzly deliace body intervalu. ([téma 5](#/teoria/aproximacia), [téma 6](#/teoria/integracia))"
   ]
  },
  {
   "type": "heading",
   "level": 2,
   "text": "Pravdepodobnosť"
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "**Bayesov vzorec** – Vzorec, ktorý „otočí“ podmienenú pravdepodobnosť: z $P(A\\mid H_i)$ vypočíta $P(H_i\\mid A)$, teda pravdepodobnosť príčiny, keď poznáme následok. V menovateli je úplná pravdepodobnosť $P(A)$. Ak $P(H_1)=0{,}3$, $P(H_2)=0{,}7$, $P(A\\mid H_1)=0{,}1$, $P(A\\mid H_2)=0{,}2$, tak $P(H_1\\mid A)=\\frac{0{,}03}{0{,}17}\\approx 0{,}1765$. ([téma 7](#/teoria/pravdepodobnost))",
    "**Bernoulliho pokusy** – Nezávislé opakovania toho istého pokusu, ktorý má len dva výsledky: úspech s pravdepodobnosťou $p$ a neúspech s pravdepodobnosťou $q=1-p$. Pravdepodobnosť práve $k$ úspechov v $n$ pokusoch dáva Bernoulliho vzorec $P_n(k)=\\binom nk p^k q^{n-k}$. ([téma 7](#/teoria/pravdepodobnost))",
    "**Elementárny jav** – Najjednoduchší možný výsledok pokusu, ktorý sa už nedá rozložiť. Pri hode kockou je elementárnym javom napríklad „padne 3“. ([téma 7](#/teoria/pravdepodobnost))",
    "**Geometrická pravdepodobnosť** – Pravdepodobnosť vyjadrená pomerom dĺžok, obsahov alebo objemov, keď náhodne vyberáme bod z nejakej oblasti. Bod náhodne vybraný v štvorci s obsahom $100\\ \\mathrm{cm}^2$ padne do oblasti s obsahom $25\\ \\mathrm{cm}^2$ s pravdepodobnosťou $\\frac{25}{100}=0{,}25$. ([téma 7](#/teoria/pravdepodobnost))",
    "**Istý jav** – $\\Omega$ – jav, ktorý nastane pri každom vykonaní pokusu, jeho pravdepodobnosť je 1. Pri hode kockou je istý jav „padne číslo od 1 do 6“. ([téma 7](#/teoria/pravdepodobnost))",
    "**Jav opačný** – $A^c$ (aj $\\overline{A}$) – jav, ktorý nastane práve vtedy, keď nenastane $A$. Platí $P(A^c)=1-P(A)$. Ak je pravdepodobnosť zásahu $0{,}7$, pravdepodobnosť minutia je $0{,}3$. ([téma 7](#/teoria/pravdepodobnost))",
    "**Klasická pravdepodobnosť** – $P(A)=\\frac{m}{n}$ – ak má pokus $n$ rovnako možných výsledkov a $m$ z nich je priaznivých javu $A$. Pri hode kockou je pravdepodobnosť párneho čísla $\\frac{3}{6}=0{,}5$. ([téma 7](#/teoria/pravdepodobnost))",
    "**Kombinácie** – $C_k(n)=\\binom nk$ – počet spôsobov, ako vybrať $k$ prvkov z $n$, keď **nezáleží** na poradí. Výber 2 kariet z 5 bez ohľadu na poradie má $\\binom 52=10$ možností. Nepliesť s variáciami, kde na poradí záleží. ([téma 7](#/teoria/pravdepodobnost))",
    "**Náhodný jav** – $A$ – tvrdenie o výsledku náhodného pokusu, ktoré môže, ale nemusí nastať. Napríklad „na kocke padne párne číslo“. ([téma 7](#/teoria/pravdepodobnost))",
    "**Náhodný pokus** – Dej, ktorý môžeme opakovať za rovnakých podmienok a ktorého výsledok vopred nepoznáme, napríklad hod kockou alebo ťahanie gule z urny. ([téma 7](#/teoria/pravdepodobnost))",
    "**Nemožný jav** – $\\emptyset$ – jav, ktorý nemôže nastať, jeho pravdepodobnosť je 0. Pri hode kockou je nemožný jav „padne 7“. ([téma 7](#/teoria/pravdepodobnost))",
    "**Nezávislé javy** – Javy, pri ktorých nastatie jedného nemení pravdepodobnosť druhého: $P(A\\cap B)=P(A)\\cdot P(B)$. **Nepliesť s nezlučiteľnými javmi:** dva nezlučiteľné javy s nenulovou pravdepodobnosťou nezávislé nie sú, lebo keď nastane jeden, druhý už nastať nemôže. ([téma 7](#/teoria/pravdepodobnost))",
    "**Nezlučiteľné (disjunktné) javy** – Javy, ktoré nemôžu nastať súčasne: $A\\cap B=\\emptyset$. Pri jednom hode kockou sú „padne 1“ a „padne 2“ nezlučiteľné. Pre ne platí $P(A\\cup B)=P(A)+P(B)$. **Nepliesť s nezávislými javmi.** ([téma 7](#/teoria/pravdepodobnost))",
    "**Permutácie** – $P_n=n!$ – počet spôsobov, ako usporiadať všetkých $n$ rôznych prvkov. Tri rôzne knihy možno zoradiť $3!=6$ spôsobmi. Ak sa niektoré prvky opakujú, použijeme permutácie s opakovaním $\\frac{n!}{n_1!\\,n_2!\\cdots}$; trojica $(1,1,6)$ má $\\frac{3!}{2!}=3$ usporiadania. ([téma 7](#/teoria/pravdepodobnost))",
    "**Podmienená pravdepodobnosť** – $P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}$ – pravdepodobnosť javu $A$, keď už vieme, že nastal jav $B$. Ak $P(B)=0{,}4$ a $P(A\\cap B)=0{,}1$, tak $P(A\\mid B)=\\frac{0{,}1}{0{,}4}=0{,}25$. ([téma 7](#/teoria/pravdepodobnost))",
    "**Pravdepodobnosť** – $P(A)$ – číslo od 0 do 1, ktoré vyjadruje, ako veľmi očakávame, že jav $A$ nastane. 0 znamená nemožný jav, 1 istý jav. Často sa udáva v percentách: $0{,}25=25\\,\\%$. ([téma 7](#/teoria/pravdepodobnost))",
    "**Prienik javov** – $A\\cap B$ – jav, že nastanú **oba** javy $A$ aj $B$ súčasne. Pri dvoch hodoch mincou je prienik „prvý hod hlava“ a „druhý hod hlava“ výsledok hlava, hlava. ([téma 7](#/teoria/pravdepodobnost))",
    "**Priestor elementárnych javov** – $\\Omega$ – množina všetkých možných výsledkov pokusu. Pri hode kockou je $\\Omega=\\{1,2,3,4,5,6\\}$. ([téma 7](#/teoria/pravdepodobnost))",
    "**Úplná pravdepodobnosť** – Vzorec na výpočet $P(A)$, keď jav $A$ môže nastať cez niekoľko možností (hypotéz) $H_1,\\dots,H_n$: $P(A)=\\sum_{i=1}^{n} P(H_i)\\,P(A\\mid H_i)$. Sčítame príspevky všetkých ciest, ktorými môže $A$ nastať. Pri $P(H_1)=0{,}3$, $P(H_2)=0{,}7$, $P(A\\mid H_1)=0{,}1$, $P(A\\mid H_2)=0{,}2$ je $P(A)=0{,}03+0{,}14=0{,}17$. ([téma 7](#/teoria/pravdepodobnost))",
    "**Variácie** – Počet spôsobov, ako vybrať $k$ prvkov z $n$, keď **záleží** na poradí. Bez opakovania $V_k(n)=\\frac{n!}{(n-k)!}$, s opakovaním $V'_k(n)=n^k$. Nepliesť s kombináciami, kde na poradí nezáleží. ([téma 7](#/teoria/pravdepodobnost))",
    "**Zjednotenie javov** – $A\\cup B$ – jav, že nastane **aspoň jeden** z javov $A$, $B$. Všeobecne $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$; prienik odčítame, lebo by bol započítaný dvakrát. ([téma 7](#/teoria/pravdepodobnost))"
   ]
  },
  {
   "type": "heading",
   "level": 2,
   "text": "Popisná štatistika"
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "**Absolútna početnosť** – $n_i$ – koľkokrát sa hodnota $x_i$ v súbore vyskytuje. Ak sa hodnota 5 vyskytla trikrát, jej absolútna početnosť je 3. ([téma 8](#/teoria/popisna-statistika))",
    "**Aritmetický priemer** – $\\bar x=\\frac1n\\sum_{i=1}^{n} x_i$ – súčet všetkých hodnôt vydelený ich počtom. Pre $1, 3, 5$ je $\\bar x=\\frac{9}{3}=3$. Nazýva sa aj **výberový priemer**. ([téma 8](#/teoria/popisna-statistika), [téma 10](#/teoria/odhady))",
    "**Empirická distribučná funkcia** – Funkcia, ktorá pre každé $x$ udáva, aká časť súboru má hodnotu menšiu alebo rovnú $x$. Je to vlastne relatívna kumulatívna početnosť. ([téma 8](#/teoria/popisna-statistika))",
    "**Geometrický priemer** – $\\bar x_g$ – $n$-tá odmocnina zo súčinu všetkých $n$ hodnôt. Hodí sa napríklad pre priemerné tempo rastu. Pre $2$ a $8$ je $\\bar x_g=\\sqrt{16}=4$. ([téma 8](#/teoria/popisna-statistika))",
    "**Harmonický priemer** – $\\bar x_h$ – prevrátená hodnota aritmetického priemeru prevrátených hodnôt. Hodí sa napríklad pre priemernú rýchlosť. Pre $2$ a $8$ je $\\bar x_h=\\frac{2}{\\frac12+\\frac18}=3{,}2$. ([téma 8](#/teoria/popisna-statistika))",
    "**Charakteristiky polohy** – Čísla, ktoré hovoria, okolo akej hodnoty sa súbor sústreďuje: priemery, medián a modus. ([téma 8](#/teoria/popisna-statistika))",
    "**Charakteristiky variability** – Čísla, ktoré hovoria, ako veľmi sú hodnoty rozptýlené: variačné rozpätie, priemerná odchýlka, rozptyl a smerodajná odchýlka. ([téma 8](#/teoria/popisna-statistika))",
    "**Kumulatívna početnosť** – $N_i$ – koľko hodnôt je menších alebo rovných $x_i$; početnosti sčítavame od začiatku. Relatívna kumulatívna početnosť $F_i=\\frac{N_i}{n}$ udáva, aká časť súboru to je. ([téma 8](#/teoria/popisna-statistika))",
    "**Medián** – $\\tilde x$ – prostredná hodnota variačného radu: polovica hodnôt je menšia alebo rovná a polovica väčšia alebo rovná. Pri nepárnom $n$ je to hodnota na pozícii $\\frac{n+1}{2}$. Pre $2, 3, 5, 5, 5$ je medián tretia hodnota, teda 5. Pri párnom $n$ je to priemer dvoch prostredných hodnôt. ([téma 8](#/teoria/popisna-statistika))",
    "**Modus** – $\\hat x$ – hodnota, ktorá sa v súbore vyskytuje najčastejšie. Pre $2, 5, 3, 5, 5$ je modus 5, lebo sa vyskytuje trikrát. ([téma 8](#/teoria/popisna-statistika))",
    "**Moment** – Priemer mocnín hodnôt. Všeobecný moment $\\nu_r$ je priemer $r$-tých mocnín hodnôt, centrálny moment $\\mu_r$ je priemer $r$-tých mocnín odchýlok od priemeru. Platí $\\mu_2=s^2$. ([téma 8](#/teoria/popisna-statistika))",
    "**Priemerná odchýlka** – $\\bar d=\\frac1n\\sum |x_i-\\bar x|$ – priemer absolútnych odchýlok hodnôt od aritmetického priemeru. Pre $1, 3, 5$ je $\\bar d=\\frac{2+0+2}{3}\\approx 1{,}3333$. ([téma 8](#/teoria/popisna-statistika))",
    "**Relatívna početnosť** – $f_i=\\frac{n_i}{n}$ – akú časť súboru tvorí hodnota $x_i$. Ak sa hodnota vyskytla 4-krát v súbore s $n=80$, jej relatívna početnosť je $\\frac{4}{80}=0{,}05$. ([téma 8](#/teoria/popisna-statistika))",
    "**Rozptyl** – $s^2$ – miera rozptýlenia hodnôt okolo priemeru: priemer štvorcov odchýlok od priemeru. Pre $1, 3, 5$ je $s^2=\\frac{4+0+4}{3}=\\frac{8}{3}\\approx 2{,}6667$. V popisnej štatistike sa delí $n$; **výberový rozptyl** v odhadoch sa delí $n-1$. ([téma 8](#/teoria/popisna-statistika), [téma 10](#/teoria/odhady))",
    "**Rozsah súboru** – $n$ – počet hodnôt (štatistických jednotiek) v súbore. Súbor $2, 5, 3, 5, 5$ má rozsah $n=5$. ([téma 8](#/teoria/popisna-statistika))",
    "**Smerodajná odchýlka** – $s=\\sqrt{s^2}$ – odmocnina z rozptylu. Má rovnaké jednotky ako pôvodné hodnoty, preto sa ľahšie interpretuje. Pre $1, 3, 5$ je $s=\\sqrt{\\frac{8}{3}}\\approx 1{,}6330$. ([téma 8](#/teoria/popisna-statistika))",
    "**Šikmosť** – $\\gamma_3=\\frac{\\mu_3}{s^3}$ – hovorí, či je rozdelenie hodnôt nesymetrické. Ak $\\gamma_3>0$, rozdelenie má dlhší chvost vpravo (niekoľko nezvyčajne veľkých hodnôt). Ak $\\gamma_3<0$, má dlhší chvost vľavo. Ak $\\gamma_3=0$, je symetrické. Pre $2, 3, 5, 5, 5$ je $\\gamma_3\\approx -0{,}5929$. ([téma 8](#/teoria/popisna-statistika))",
    "**Špicatosť (exces)** – $\\gamma_4=\\frac{\\mu_4}{s^4}-3$ – porovnáva špicatosť rozdelenia s normálnym rozdelením. Ak $\\gamma_4>0$, je špicatejšie a má ťažšie chvosty, ak $\\gamma_4<0$, je plochejšie. Pre $2, 3, 5, 5, 5$ je $\\gamma_4\\approx -1{,}4375$. ([téma 8](#/teoria/popisna-statistika))",
    "**Štatistická jednotka** – Jeden prvok, na ktorom sledujeme vlastnosť, napríklad osoba, výrobok alebo meranie. ([téma 8](#/teoria/popisna-statistika))",
    "**Štatistický súbor** – Množina štatistických jednotiek, ktoré skúmame. Počet jednotiek je rozsah $n$. ([téma 8](#/teoria/popisna-statistika))",
    "**Štatistický znak** – Vlastnosť, ktorú na jednotkách sledujeme, napríklad výška alebo farba. ([téma 8](#/teoria/popisna-statistika))",
    "**Trieda (triedny interval)** – Pri veľkom súbore zoskupíme blízke hodnoty do intervalov, ktorým hovoríme triedy. Stred triedy je **triedny znak** $x_k$. ([téma 8](#/teoria/popisna-statistika))",
    "**Variačné rozpätie** – $R=x_{\\max}-x_{\\min}$ – rozdiel najväčšej a najmenšej hodnoty. Pre $2, 3, 5, 5, 5$ je $R=3$. Je citlivé na extrémne hodnoty. ([téma 8](#/teoria/popisna-statistika))",
    "**Variačný rad** – Hodnoty súboru zoradené od najmenšej po najväčšiu. Z $2, 5, 3, 5, 5$ vznikne $2, 3, 5, 5, 5$. ([téma 8](#/teoria/popisna-statistika))",
    "**Vážený priemer** – Priemer, pri ktorom má každá hodnota váhu podľa toho, koľkokrát sa vyskytla: $\\bar x=\\frac1n\\sum n_i x_i$. Pre hodnoty $3{,}0$ až $4{,}8$ s početnosťami $4, 7, 12, 18, 21, 13, 5$ ($n=80$) je $\\bar x=\\frac{319{,}2}{80}=3{,}99$. ([téma 8](#/teoria/popisna-statistika))",
    "**Výberový priemer** – $\\bar x$ – aritmetický priemer hodnôt výberu, teda **aritmetický priemer výberu**. Počíta sa rovnako ako aritmetický priemer. ([téma 10](#/teoria/odhady), [téma 8](#/teoria/popisna-statistika))"
   ]
  },
  {
   "type": "heading",
   "level": 2,
   "text": "Náhodná premenná a rozdelenia"
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "**Binomické rozdelenie** – $X\\sim Bi(n;p)$ – počet úspechov v $n$ nezávislých pokusoch s pravdepodobnosťou úspechu $p$. Platí $E(X)=np$ a $D(X)=npq$. Pre $X\\sim Bi(50;0{,}2)$ je $D(X)=50\\cdot 0{,}2\\cdot 0{,}8=8$. ([téma 9](#/teoria/nahodna-premenna))",
    "**Diskrétna náhodná premenná** – Náhodná premenná, ktorá nadobúda len oddelené hodnoty, zvyčajne celé čísla, napríklad počet bodov na kocke. Jej rozdelenie udáva pravdepodobnosti $p_j=P(X=x_j)$. ([téma 9](#/teoria/nahodna-premenna))",
    "**Disperzia** – $D(X)$ – miera rozptýlenia hodnôt náhodnej premennej okolo strednej hodnoty. Je to obdoba rozptylu pre náhodnú premennú. Platí $D(aX+b)=a^2 D(X)$, napríklad ak $D(X)=4$, tak $D(3X)=9\\cdot 4=36$. ([téma 9](#/teoria/nahodna-premenna))",
    "**Distribučná funkcia** – $F(x)=P(X<x)$ – pravdepodobnosť, že náhodná premenná nadobudne hodnotu menšiu ako $x$. Je neklesajúca, s hodnotami od 0 do 1. ([téma 9](#/teoria/nahodna-premenna))",
    "**Dvojbodové (alternatívne) rozdelenie** – Rozdelenie náhodnej premennej, ktorá má len dve hodnoty, napríklad 0 (neúspech) a 1 (úspech) s pravdepodobnosťami $q$ a $p$. ([téma 9](#/teoria/nahodna-premenna))",
    "**Exponenciálne rozdelenie** – Spojité rozdelenie času čakania na udalosť, napríklad životnosti súčiastky. V prednáške je parameter $\\lambda$ jeho stredná hodnota, $E(X)=\\lambda$, a $F(x)=1-e^{-x/\\lambda}$ pre $x\\ge 0$. ([téma 9](#/teoria/nahodna-premenna))",
    "**Hustota pravdepodobnosti** – $f(x)$ – funkcia, ktorá opisuje rozdelenie spojitej náhodnej premennej. Pravdepodobnosť, že $X$ padne do intervalu, je obsah plochy pod hustotou nad týmto intervalom. Samotná hodnota $f(x)$ nie je pravdepodobnosť. ([téma 9](#/teoria/nahodna-premenna))",
    "**Hypergeometrické rozdelenie** – Počet prvkov s danou vlastnosťou pri výbere bez vrátenia z konečnej množiny. Na rozdiel od binomického rozdelenia sa pravdepodobnosť po každom ťahu mení. ([téma 9](#/teoria/nahodna-premenna))",
    "**Kvantil** – Hodnota, pod ktorou leží daná časť rozdelenia. Pod 0,975-kvantilom leží 97,5 % hodnôt. Medián je 0,5-kvantil. Kvantily $u$, $t$ a $\\chi^2$ sa používajú pri intervaloch spoľahlivosti a testoch; hľadáme ich v tabuľkách. ([téma 9](#/teoria/nahodna-premenna), [téma 10](#/teoria/odhady))",
    "**Laplaceova funkcia** – $\\Phi$ – distribučná funkcia normovaného normálneho rozdelenia $N(0,1)$. Pomocou nej počítame pravdepodobnosti pre normálne rozdelenie. ([téma 9](#/teoria/nahodna-premenna))",
    "**Náhodná premenná** – $X$ – premenná, ktorej hodnota závisí od výsledku náhodného pokusu. Napríklad počet hláv pri troch hodoch mincou. ([téma 9](#/teoria/nahodna-premenna))",
    "**Normálne rozdelenie** – $N(\\mu,\\sigma^2)$ – najdôležitejšie spojité rozdelenie, ktorého hustota má tvar zvona symetrického okolo $\\mu$. Podľa pravidla troch sigma je $P(\\mu-3\\sigma\\le X<\\mu+3\\sigma)=0{,}9973$. ([téma 9](#/teoria/nahodna-premenna))",
    "**Normovaná náhodná premenná** – Náhodná premenná upravená tak, aby mala strednú hodnotu 0 a disperziu 1: $\\frac{X-E(X)}{\\sqrt{D(X)}}$. ([téma 9](#/teoria/nahodna-premenna))",
    "**Poissonovo rozdelenie** – $X\\sim Po(\\lambda)$ – počet zriedkavých udalostí za určitý čas alebo v určitej oblasti. $P(X=x)=\\frac{\\lambda^x}{x!}e^{-\\lambda}$. Pre $\\lambda=2$ je $P(X=0)=\\frac{2^0}{0!}e^{-2}=e^{-2}\\approx 0{,}1353$, lebo $2^0=1$ a $0!=1$. ([téma 9](#/teoria/nahodna-premenna))",
    "**Rovnomerné rozdelenie** – Rozdelenie, pri ktorom sú všetky hodnoty rovnako pravdepodobné. Diskrétne: napríklad hod kockou. Spojité na $\\langle a,b\\rangle$: hustota je konštantná. ([téma 9](#/teoria/nahodna-premenna))",
    "**Rozdelenie pravdepodobnosti** – Pravidlo, ktoré udáva, s akými pravdepodobnosťami nadobúda náhodná premenná svoje hodnoty. ([téma 9](#/teoria/nahodna-premenna))",
    "**Spojitá náhodná premenná** – Náhodná premenná, ktorá môže nadobudnúť ktorúkoľvek hodnotu z intervalu, napríklad čas alebo hmotnosť. Opisuje ju hustota pravdepodobnosti. ([téma 9](#/teoria/nahodna-premenna))",
    "**Stredná hodnota** – $E(X)$ – očakávaná priemerná hodnota náhodnej premennej pri veľkom počte opakovaní. Pre diskrétnu premennú $E(X)=\\sum x_j p_j$. Je to obdoba aritmetického priemeru. ([téma 9](#/teoria/nahodna-premenna))"
   ]
  },
  {
   "type": "heading",
   "level": 2,
   "text": "Odhady a testovanie hypotéz"
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "**Alternatívna hypotéza** – $H_1$ – tvrdenie, ktoré prijímame, ak zamietneme $H_0$. Môže byť obojstranná ($\\mu\\ne\\mu_0$) alebo jednostranná ($\\mu>\\mu_0$ alebo $\\mu<\\mu_0$). ([téma 12](#/teoria/testovanie-hypotez))",
    "**Bodový odhad** – Jedno číslo vypočítané z výberu, ktoré použijeme ako odhad neznámeho parametra základného súboru. Napríklad $\\bar x$ je bodový odhad strednej hodnoty $\\mu$. ([téma 10](#/teoria/odhady))",
    "**F-test** – Test zhody dvoch rozptylov. Testovacia charakteristika je podiel výberových rozptylov $TCH=\\frac{s_1^2}{s_2^2}$, pričom väčší rozptyl dávame do čitateľa. ([téma 12](#/teoria/testovanie-hypotez))",
    "**Hladina významnosti** – $\\alpha$ – pravdepodobnosť, že zamietneme nulovú hypotézu, hoci platí. Najčastejšie $\\alpha=0{,}05$. ([téma 10](#/teoria/odhady), [téma 12](#/teoria/testovanie-hypotez))",
    "**Interval spoľahlivosti (intervalový odhad)** – Interval vypočítaný z výberu, ktorý s pravdepodobnosťou $1-\\alpha$ obsahuje neznámy parameter. Pre 95 % interval je $\\alpha=0{,}05$. Čím väčší výber, tým je interval užší. ([téma 10](#/teoria/odhady))",
    "**Koeficient spoľahlivosti** – $1-\\alpha$ – pravdepodobnosť, s ktorou interval spoľahlivosti pokrýva odhadovaný parameter. Pre $\\alpha=0{,}05$ je to $0{,}95$, teda 95 %. ([téma 10](#/teoria/odhady))",
    "**Kritická oblasť** – KO – množina hodnôt testovacej charakteristiky, pri ktorých zamietame $H_0$. Ak $TCH\\in KO$, zamietame $H_0$. ([téma 12](#/teoria/testovanie-hypotez))",
    "**Kvantil normálneho rozdelenia** – $u_{1-\\alpha/2}$ – kvantil normovaného normálneho rozdelenia. Pre 95 % obojstranný interval je $u_{0{,}975}\\approx 1{,}96$. Používa sa, keď poznáme $\\sigma$. ([téma 10](#/teoria/odhady))",
    "**Kvantil rozdelenia chí-kvadrát** – $\\chi^2_{\\alpha}(n-1)$ – kvantil rozdelenia $\\chi^2$ s $n-1$ stupňami voľnosti. Používa sa pri intervale a teste pre rozptyl. ([téma 10](#/teoria/odhady), [téma 12](#/teoria/testovanie-hypotez))",
    "**Kvantil Studentovho rozdelenia** – $t_{1-\\alpha/2}(n-1)$ – kvantil Studentovho $t$-rozdelenia s $n-1$ stupňami voľnosti. Používa sa, keď $\\sigma$ nepoznáme a nahrádzame ho výberovou smerodajnou odchýlkou $s$. ([téma 10](#/teoria/odhady))",
    "**Náhodný výber** – Časť základného súboru vybraná náhodne, z ktorej usudzujeme o celom súbore. Jeho rozsah je $n$. ([téma 10](#/teoria/odhady))",
    "**Nevychýlený odhad** – Odhad, ktorého stredná hodnota sa rovná odhadovanému parametru; v priemere teda netrafí vedľa. Výberový rozptyl delený $n-1$ je nevychýlený odhad rozptylu. ([téma 10](#/teoria/odhady))",
    "**Nulová hypotéza** – $H_0$ – tvrdenie o parametri základného súboru, ktoré testujeme, napríklad $H_0:\\mu=\\mu_0$. Test rozhodne, či ju zamietneme. ([téma 12](#/teoria/testovanie-hypotez))",
    "**Stupne voľnosti** – Počet nezávislých hodnôt, ktoré môžeme vo výpočte voliť. Pri výberovom rozptyle je ich $n-1$, lebo odchýlky od priemeru sú viazané tým, že ich súčet je nula. ([téma 10](#/teoria/odhady), [téma 12](#/teoria/testovanie-hypotez))",
    "**Testovacia charakteristika** – TCH – hodnota vypočítaná z výberu, ktorú porovnávame s kritickou oblasťou. Napríklad pri teste strednej hodnoty so známym $\\sigma$ je $TCH=\\frac{\\bar x-\\mu_0}{\\sigma}\\sqrt n$. ([téma 12](#/teoria/testovanie-hypotez))",
    "**Výberová smerodajná odchýlka** – $s$ – odmocnina z výberového rozptylu (deleného $n-1$). ([téma 10](#/teoria/odhady))",
    "**Výberový rozptyl** – $s^2=\\frac{1}{n-1}\\sum_{i=1}^{n}(x_i-\\bar x)^2$ – odhad rozptylu základného súboru, delí sa $n-1$. Pre $1, 3, 5$ je $s^2=\\frac{8}{2}=4$. **Nepliesť s rozptylom v popisnej štatistike**, ktorý sa delí $n$ a pre ten istý súbor je $\\frac{8}{3}$. ([téma 10](#/teoria/odhady), [téma 8](#/teoria/popisna-statistika))",
    "**Základný súbor** – Celá množina jednotiek, o ktorej chceme niečo zistiť. Skúmame z nej zvyčajne len náhodný výber. ([téma 10](#/teoria/odhady))"
   ]
  },
  {
   "type": "heading",
   "level": 2,
   "text": "Korelácia a regresia"
  },
  {
   "type": "list",
   "ordered": false,
   "items": [
    "**Diskordancia** – Dve dvojice pozorovaní, ktoré sú usporiadané opačne: pri väčšom $x$ je menšie $y$. Počet diskordancií sa označuje $Q$ a používa sa v Kendallovom koeficiente. ([téma 11](#/teoria/korelacia-regresia))",
    "**Kendallov poradový koeficient** – $t_k$ – korelačný koeficient založený na počte konkordancií $P$ a diskordancií $Q$. ([téma 11](#/teoria/korelacia-regresia))",
    "**Koeficient determinácie** – $R^2$ – podiel variability $y$, ktorý vysvetľuje regresný model. Nadobúda hodnoty od 0 do 1; čím bližšie k 1, tým lepšie model sedí. Pre regresnú priamku platí $R^2=r^2$. ([téma 11](#/teoria/korelacia-regresia))",
    "**Konkordancia** – Dve dvojice pozorovaní, ktoré sú usporiadané zhodne: pri väčšom $x$ je aj väčšie $y$. Počet konkordancií sa označuje $P$. ([téma 11](#/teoria/korelacia-regresia))",
    "**Korelácia** – Štatistická závislosť medzi dvoma premennými. Kladná korelácia znamená, že s rastom jednej rastie aj druhá, záporná, že s rastom jednej druhá klesá. ([téma 11](#/teoria/korelacia-regresia))",
    "**Kovariancia** – $kv_{x,y}$ – miera toho, ako sa dve premenné menia spoločne. Kladná znamená, že rastú spolu, záporná, že jedna rastie a druhá klesá. V popisnom tvare sa delí $n$; výberová kovariancia $kv^\\star_{x,y}$ sa delí $n-1$. ([téma 11](#/teoria/korelacia-regresia))",
    "**Pearsonov korelačný koeficient** – $r_{x,y}$ – miera sily **lineárnej** závislosti medzi $x$ a $y$. Nadobúda hodnoty od $-1$ do $1$: blízko $1$ alebo $-1$ je silná lineárna závislosť, blízko 0 slabá. ([téma 11](#/teoria/korelacia-regresia))",
    "**Regresia** – Hľadanie funkcie (regresnej funkcie), ktorá opisuje závislosť jednej premennej od druhej. Koeficienty sa odhadujú metódou najmenších štvorcov. ([téma 11](#/teoria/korelacia-regresia))",
    "**Regresná priamka** – $\\hat Y=a_0+a_1 x$ – priamka, ktorá najlepšie vystihuje závislosť $y$ od $x$. $a_0$ je posun (hodnota pre $x=0$) a $a_1$ je smernica (o koľko sa zmení $y$, keď $x$ vzrastie o 1). ([téma 11](#/teoria/korelacia-regresia))",
    "**Rezíduum** – Rozdiel medzi nameranou hodnotou $y_i$ a hodnotou $\\hat Y_i$ vypočítanou z modelu. Súčet štvorcov rezíduí je $SSE$. ([téma 11](#/teoria/korelacia-regresia))",
    "**Spearmanov poradový koeficient** – $r_s$ – korelačný koeficient vypočítaný z poradí hodnôt. Zachytí aj nelineárnu, ale monotónnu závislosť. ([téma 11](#/teoria/korelacia-regresia))"
   ]
  }
 ],
 "formulaSheet": [],
 "questions": []
});
