## P19 – Programmenedzsment: stratégiai összehangolás, benefits menedzsment és stakeholder engagement

### Beszerzendő anyagok

| Szerző | Mű | Jelleg | Indoklás / érintett rész |
|---|---|---|---|
| Project Management Institute | *The Standard for Program Management*, 4th ed. (2017), 3–5. fejezet | a tárgy forrása | A tárgy 2–4. modulja ennek a három fejezetnek a szerkezetét követi (Strategy Alignment, Benefits Management, Stakeholder Engagement). |
| — | A 2–4. modul e-learning videói | előadás | A videók szövegét nem lehetett feldolgozni; a tétel az előadásanyagra és a diasorokra épül. |
| Mendelow, A. | *Environmental scanning: The impact of the stakeholder concept* (1981) | kiegészítő | A hatalom/érdek (power/interest) rács eredeti forrása; a tárgy anyaga szerző nélkül használja. |

**Tétel:** Programmenedzsment: stratégiai összehangolás, benefits menedzsment és stakeholder engagement: Mutassa be a programmenedzsment öt fő területét, és fejtse ki részletesen a Program Strategy Alignment és a Program Benefits Management tartalmát! Ismertesse a program stakeholder engagement folyamatát és eszközeit, különös tekintettel a stakeholder elemzésre és a kommunikáció menedzselésére!

---

### 1. A programmenedzsment öt fő területe

A program egymáshoz kapcsolódó projektek, alprogramok és programtevékenységek összehangoltan irányított csoportja, amely olyan **eredményeket (benefits)** hoz, amelyeket az elemek külön-külön irányítva nem érnének el. A programmenedzsment öt, egymással kölcsönhatásban álló területen működik; ezeket **támogató programfolyamatok** (supporting program processes) szolgálják ki (Dobos, é. n., 1–2. modul).

```mermaid
flowchart TD
    SA("<b>Program Strategy Alignment</b><br/>a program a szervezeti<br/>stratégiához igazodik"):::lilaH
    BM("<b>Program Benefits<br/>Management</b><br/>az eredmények meghatározása,<br/>tervezése, mérése, követése"):::zold
    SE("<b>Program Stakeholder<br/>Engagement</b><br/>az érintettek azonosítása,<br/>elemzése, bevonása"):::kek
    GOV("<b>Program Governance</b><br/>meghatározás, engedélyezés,<br/>monitoring, felügyelet"):::narancs
    LC("<b>Program Life Cycle<br/>Management</b><br/>hatékony megvalósítás,<br/>zárási kritériumok"):::narancs
    SP("<b>Supporting Program Processes</b>"):::szurke
    SA --- BM
    SA --- SE
    SA --- GOV
    BM --- SE
    GOV --- LC
    BM --- LC
    SP -.-> SA
    SP -.-> BM
    SP -.-> SE
    SP -.-> GOV
    SP -.-> LC

    classDef kek     fill:#e3f2fd,stroke:#1565c0,stroke-width:2px,color:#0d47a1,rx:10,ry:10;
    classDef zold    fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px,color:#1b5e20,rx:10,ry:10;
    classDef narancs fill:#fff3e0,stroke:#ef6c00,stroke-width:2px,color:#e65100,rx:10,ry:10;
    classDef szurke  fill:#f7f9fa,stroke:#90a4ae,stroke-width:2px,color:#37474f,rx:10,ry:10;
    classDef lilaH   fill:#f3e5f5,stroke:#7b1fa2,stroke-width:3px,color:#4a148c,rx:10,ry:10;
    linkStyle default stroke:#546e7a,stroke-width:2px;
```

| Terület | Tartalma (Dobos, é. n., 2. modul) |
|---|---|
| **Program Strategy Alignment** | azonosítja a program outputjait és eredményeit, hogy azok a **szervezet stratégiai céljaihoz** igazodjanak; a programot úgy tervezik, hogy a szervezeti eredmények megvalósítását segítse |
| **Program Benefits Management** | az eredmények **meghatározása, tervezése, mérése és nyomon követése** a kezdettől az utolsó tervezett eredmény megvalósulásáig; cél, hogy az eredmények **specifikusak, mérhetőek, reálisak és időhöz kötöttek** legyenek |
| **Program Stakeholder Engagement** | a stakeholderek bevonását célzó intézkedések rendszerszintű **azonosítása, elemzése, tervezése és végrehajtása**; elkészül a **stakeholder engagement stratégia** |
| **Program Governance** | a program és stratégiáinak **meghatározása, engedélyezése és monitorozása**; azok a rendszerek, amelyekkel a programmenedzser ellenőrzi a végrehajtást, és amelyekkel a **program governance board** felügyeli a teljes programot |
| **Program Life Cycle Management** | a program hatékony megvalósítását teszi lehetővé; meghatározza az elérni kívánt eredményt és a **program zárásának kritériumait** |

A governance feladatai közé tartozik a governance plan, a jövőkép és célok, a jóváhagyás, a sikerkritériumok, a monitoring és riportolás, a kockázat- és ügykezelés, a minőség, a változások, a felülvizsgálatok, az elemek elindítása és becsatornázása, valamint a program lezárása (Dobos, é. n., 2. modul).

### 2. Program Strategy Alignment

**Kiindulás.** A szervezet a stratégia kidolgozásakor – a portfóliókezelés részeként – értékeli és kiválasztja a kezdeményezéseket (jóváhagyja, elutasítja vagy elhalasztja őket). Minél **érettebb** a szervezet, annál valószínűbb, hogy a programkiválasztás **formalizált**, és egy *portfolio review board* vagy *program governance board* vezeti; a döntéshozó szerv adja ki a **program chartert** (Dobos, é. n., 2. modul).

**A három kulcsdokumentum** – a programformálási (program formulation) tevékenységek részeként készülnek:

```mermaid
flowchart LR
    BC("<b>Business case</b><br/>megvalósíthatósági tanulmány:<br/>igazolja a program szükségességét<br/>és a stratégiához való hozzájárulást"):::kek
    PC("<b>Program charter</b><br/>felhatalmazza a programteamet;<br/>scope, cél, korlátok, magas<br/>szintű kockázatok és előnyök"):::zold
    RM("<b>Program roadmap</b><br/>időrendi, grafikus kép:<br/>mérföldkövek, döntési pontok,<br/>az eredmények üteme"):::narancs
    BC -->|"input"| PC
    BC -->|"input"| RM
    PC --> RM

    classDef kek     fill:#e3f2fd,stroke:#1565c0,stroke-width:2px,color:#0d47a1,rx:10,ry:10;
    classDef zold    fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px,color:#1b5e20,rx:10,ry:10;
    classDef narancs fill:#fff3e0,stroke:#ef6c00,stroke-width:2px,color:#e65100,rx:10,ry:10;
    linkStyle default stroke:#546e7a,stroke-width:2px;
```

* **Business case** – megvalósíthatósági tanulmány, amely megmutatja, hogyan támogatják a program várható eredményei a szervezet stratégiai céljait; a program által nyújtandó eredmények megállapítására szolgál, és **input a program charterhez és a roadmaphez**.
* **Program charter** – a business case jóváhagyása után **felhatalmazza** a programmenedzsment-teamet a szervezeti erőforrások használatára, és összekapcsolja a programot a stratégiai célokkal. Meghatározza a scope-ot és a célt (az irányító szerv jóváhagyásához és finanszírozásához), eldönti, hogy a program-e a legmegfelelőbb megközelítés, és **elindítja a definíciós fázist**. Fő elemei: *scope, feltételek, korlátok, magas szintű kockázatok, magas szintű előnyök, célok, sikertényezők, időzítés, legfontosabb stakeholderek*.
* **Program roadmap** – a program tervezett irányának **időrendi, grafikus** megjelenítése a főbb mérföldkövekkel és döntési pontokkal; tükrözi az üzleti stratégia és a programmunka kapcsolatát, mutatja az eredmények megvalósulásának ütemét, és alapja az új képességek becsatornázásának (Dobos, é. n., 2. modul).

**Folyamatos összehangolás.** A stratégiai összehangolás a programformálási alfázisban indul, és **a program életciklusának végéig tart**. Ezalatt a program governance framework segítségével azonosítják és számszerűsítik a **környezeti tényezőket** (üzleti környezet, piac, finanszírozás, erőforrások, iparág, egészség–biztonság–környezet, gazdaság, kulturális sokszínűség, szabályozás, technológia, politikai befolyás), és kezelik a **programkockázatokat** (Dobos, é. n., 2. modul).

**Programkockázat-kezelési stratégia:** a kockázati **küszöbértékek** meghatározása → a kezdeti **kockázatértékelés** → magas szintű **kockázatreagálási stratégia**, amely egy tervben egyesíti a küszöbértékeket és a kezdeti értékelést. Ha eltérést fedeznek fel, a **programmenedzsment-tervet vagy a szervezet stratégiai céljait** felül kell vizsgálni (Dobos, é. n., 2. modul).

### 3. Program Benefits Management

A benefits menedzsment **öt fázisból** áll, és **ciklikus**: a feltételek változásával folyamatosan felül kell vizsgálni (Dobos, é. n., 3. modul).

```mermaid
flowchart LR
    B1("<b>1. Identification</b><br/>az eredmények<br/>meghatározása<br/>→ benefit register"):::kek
    B2("<b>2. Analysis &<br/>planning</b><br/>→ benefit management<br/>plan, metrikák"):::kek
    B3("<b>3. Delivery</b><br/>az eredmények<br/>leszállítása,<br/>monitoring"):::zold
    B4("<b>4. Transition</b><br/>becsatornázás a<br/>működésbe<br/>→ transition plan"):::narancs
    B5("<b>5. Sustainment</b><br/>fenntartás a<br/>program után<br/>→ fenntartási terv"):::narancs
    B1 --> B2 --> B3 --> B4 --> B5
    B3 -.->|"register frissítése"| B1

    classDef kek     fill:#e3f2fd,stroke:#1565c0,stroke-width:2px,color:#0d47a1,rx:10,ry:10;
    classDef zold    fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px,color:#1b5e20,rx:10,ry:10;
    classDef narancs fill:#fff3e0,stroke:#ef6c00,stroke-width:2px,color:#e65100,rx:10,ry:10;
    linkStyle default stroke:#546e7a,stroke-width:2px;
```

**1. Benefits identification (meghatározás).** A szervezeti és üzleti stratégiák, a belső és külső hatások elemzése, hogy azonosítsák és minősítsék a stakeholderek által elvárt eredményeket. Elkészül a **benefit register**, amely a business case, a stratégiai terv és a programcélok alapján felsorolja a tervezett eredményeket, és a teljes időtartam alatt a mérés és a kommunikáció alapja. Kötelező tartalma: a tervezett eredmények; az eredmények hozzárendelése a programelemekhez (a roadmap szerint); a mérési módszerek; **KPI-k és küszöbértékek**; kockázatértékelés és a megvalósulás valószínűsége; státusz- és haladási indikátorok; céldátumok és mérföldkövek; a **felelős** személy/csoport; a mérési és a jelentési folyamatok (Dobos, é. n., 3. modul).

**2. Benefits analysis & planning (elemzés és tervezés).** Elkészül a **benefit management plan**, kidolgozzák az eredménymetrikákat, a monitoring- és kontrollingkeretet. Feladatok: a terv kidolgozása (iránymutatás a program hátralévő részére); a programelemek és összefüggéseik meghatározása és **rangsorolása**; KPI-k és kapcsolódó intézkedések; az eredményekre vonatkozó **pozitív és negatív kockázatok** frissítése. A terv rögzíti, **hogyan és mikor** érik el az eredményeket, a szükséges rendszerváltozásokat, a becsatornázás módját és idejét, az elemek outputjainak kapcsolatát a program outputjával, a mérőszámokat, szerepeket és felelősségeket (Dobos, é. n., 3. modul).

**3. Benefits delivery (leszállítás).** Biztosítja, hogy a program elérje a tervben vállalt eredményeket: a környezet, a programcélok és az eredmények **monitorozása** (a stratégiai illeszkedés megőrzésére); az elemek indítása, kivitelezése, becsatornázása, lezárása és kölcsönhatásaik kezelése; lehetőségek és kockázatok értékelése, a register **aktualizálása**; a pénzügyi, megfelelőségi, minőségi, biztonsági és elégedettségi mutatók értékelése; beszámolás a stakeholdereknek a kommunikációs terv szerint (Dobos, é. n., 3. modul).

**4. Benefits transition (becsatornázás).** Az eredményeket **át kell ültetni a működési területekre**: akkor valósultak meg, ha a szervezet vagy a haszonélvezők **hasznosítani tudják** őket. Előfeltételek: meghatározott átviteli scope; azonosított és bevont átviteli stakeholderek; megmért eredmények és kidolgozott fenntartási tervek. A **befogadó szervezet** felel az előkészítésért, világosan látnia kell, mit vesz át és mit kell tennie a fenntartáshoz; a fennmaradó kockázatokat figyelni kell. Eszköze a **transition plan**. Feladatok: teljesítményértékelés az elfogadási kritériumok alapján, a dokumentáció, a tréning- és karbantartási anyagok és a szerződések felülvizsgálata, a változás elfogadását erősítő workshopok és tréningek, a kockázatok és erőforrások átadása, a befogadó felkészültségének felmérése (Dobos, é. n., 3. modul).

**5. Benefits sustainment (fenntartás).** A program utáni munka **ugyanolyan fontos**, és ugyanúgy vezetői támogatást igényel. A program lezárása előtt **fenntartási terv** készül: kire száll át a felelősség, milyen folyamatok, mérőszámok, kockázatok és eszközök kellenek. A fenntartás a befogadó feladata, de **a terv elkészítéséért a programmenedzser és a projektmenedzserek felelnek**. A váratlanul létrejövő, **„kialakulóban lévő” eredményeket** dokumentálni kell, és fel lehet venni a registerbe. Tevékenységei: a befogadói oldal operatív, pénzügyi és magatartásbeli változásainak tervezése, a teljesítmény (KPI-k) tervhez mérése, az ügyfél-visszajelzések kezelése, a műszaki információk frissítése, a termék kivezetésének tervezése, a kockázatok figyelése, szükség esetén **új business case** és új projekt kezdeményezése (Dobos, é. n., 3. modul).

**Szerepek és felelősségek a benefits menedzsmentben** (Dobos, é. n., 3. modul):

| Szerep | Felelősség |
|---|---|
| **Senior Responsible Owner (SRO)** | felelős és elszámoltatható a program sikeréért, amelyet a várható eredmények támasztanak alá |
| **Programmenedzser / projektmenedzser** | napi irányítás, különös tekintettel az eredmények megvalósítására |
| **Változásmenedzser / benefits menedzser** | az eredmények becsatornázása a szokásos üzletmenetbe, az új kapacitások bevonása |
| **PMO** | az eredménydokumentáció (verziókezelés), támogatás, tanácsadás, jelentéstétel |
| **Cégvezetés** | az előrevetített eredmények teljes körű (portfóliószintű) stratégiai felügyelete |

### 4. Program Stakeholder Engagement

**A stakeholder** olyan személy, csoport vagy szervezet, amely hatással lehet a programra, vagy érintett lehet benne (elsődleges–másodlagos, belső–külső, junior–senior stb.). A bevonás az a folyamat, amelyben meghatározzuk a legfontosabb stakeholdereket, elemezzük igényeiket és elvárásaikat, és azt, hogyan nyerhető el a támogatásuk (Dobos, é. n., 4. modul).

**A folyamat** – a diasor körkörös ábrája szerint:

```mermaid
flowchart LR
    S1("<b>Identify &<br/>document</b><br/>azonosítás,<br/>stakeholder register"):::kek
    S2("<b>Analyze</b><br/>igények, befolyás,<br/>power/interest rács"):::kek
    S3("<b>Develop<br/>strategies</b><br/>engagement<br/>stratégia"):::zold
    S4("<b>Plan approach</b><br/>engagement terv,<br/>mérőszámok"):::zold
    S5("<b>Engage</b><br/>folyamatos bevonás,<br/>kommunikáció"):::narancs
    S6("<b>Watch, listen,<br/>review & act</b><br/>a mutatók<br/>felülvizsgálata"):::narancs
    S1 --> S2 --> S3 --> S4 --> S5 --> S6
    S6 -.-> S1

    classDef kek     fill:#e3f2fd,stroke:#1565c0,stroke-width:2px,color:#0d47a1,rx:10,ry:10;
    classDef zold    fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px,color:#1b5e20,rx:10,ry:10;
    classDef narancs fill:#fff3e0,stroke:#ef6c00,stroke-width:2px,color:#e65100,rx:10,ry:10;
    linkStyle default stroke:#546e7a,stroke-width:2px;
```

*Megjegyzés: a diasor ábrájának feliratai a kinyert szövegben töredezettek; a lépések neve a felismerhető részekből (Identify & document, Analyze, Develop strategies, Plan approach, Engage, Watch/review) rekonstruált. A jegyzet a szöveges részben az azonosítás–elemzés–tervezés–bevonás–kommunikáció sorrendet követi.*

#### 4.1 Azonosítás – a stakeholder register

A **stakeholder register** rögzíti a stakeholderek kapcsolódási pontjait a programhoz, **befolyásukat** a program eredményére, **támogatásuk mértékét** és minden más fontos jellemzőjüket. **Folyamatosan változik** (új szereplők, változó érdekek), és **politikailag és jogilag érzékeny** adatokat tartalmazhat, ezért a programmenedzser **korlátozza a hozzáférést** (Dobos, é. n., 4. modul).

**Tipikus stakeholderek:** programszponzor (forrást és támogatást biztosít, gyakran a program „bajnoka”, arca); programirányító bizottság (governance board); portfóliómenedzser; programmenedzser; projektmenedzserek; program- és projektteamtagok; támogató (finanszírozó) szervezet; kivitelező szervezet; PMO; **vevők** – ők a legfontosabbak, ők döntik el, sikeres volt-e a program; lehetséges vevők; ellátók; szabályozó testületek; érintett személyek és szervezetek; egyéb érdekcsoportok és a támogató funkciók (HR, jog, adminisztráció, infrastruktúra) (Dobos, é. n., 4. modul).

#### 4.2 Stakeholder elemzés

Az elemzés megmutatja, miben különböznek a stakeholderek **szükségletei, elvárásai és befolyása**. Kérdőívek, kutatások, interjúk alapján meghatározható, kik a legnagyobb hatású szereplők, és **hogyan és mikor** kell bevonni őket – érdekeik, befolyásuk, bevonódásuk, kölcsönhatásaik és támogatási hajlandóságuk alapján (Dobos, é. n., 4. modul).

**Eszköze a hatalom/érdek (power/interest) rács** (Dobos, é. n., 4. modul):

```mermaid
quadrantChart
    title Power/interest rács
    x-axis "Alacsony érdek" --> "Magas érdek"
    y-axis "Alacsony hatalom" --> "Magas hatalom"
    quadrant-1 "Szorosan bevonni"
    quadrant-2 "Elégedetten tartani"
    quadrant-3 "Figyelni"
    quadrant-4 "Tájékoztatni"
```

| Csoport | Kezelés |
|---|---|
| **Nagy hatalom, erős érdek** | a legfontosabbak – szorosan bevonni, aktívan befolyásolni, fokozottan ügyelni elégedettségükre |
| **Nagy hatalom, csekély érdek** | elégedetten tartani, de **nem túlterhelni** kommunikációval |
| **Csekély hatalom, erős érdek** | tájékoztatni és rendszeresen egyeztetni, hogy nem tapasztalnak-e problémát |
| **Csekély hatalom, csekély érdek** | figyelni, rendszeresen tájékoztatni – minimális erőfeszítéssel, túlzás nélkül |

#### 4.3 Engagement tervezés

A stakeholder registert és a stakeholder mapet a **stratégiai terv, a program charter és a business case** fényében elemzik, hogy megértsék a program környezetét. Minden szereplőnél vizsgálni kell, mennyire fogadja el a **szervezeti kultúrát és a változást**, hogyan áll a programhoz és a szponzorhoz, mik az elvárásai az eredménnyel szemben, mennyire támogatja vagy utasítja el, és mennyire tudja befolyásolni a kimenetet; ki kell jelölni azokat a **fázisokat**, ahol a bevonás különösen fontos. Az **engagement terv** iránymutatást ad a bevonás módjára és a **mérőszámokra** (pl. meetingrészvétel, kommunikációs csatornák, a támogatás vagy elutasítás mértéke), és a programelemekre is vonatkozik (Dobos, é. n., 4. modul).

#### 4.4 Bevonás (engagement)

A bevonás **folyamatos** tevékenység, mert a stakeholderek köre, hozzáállása és lehetőségei változnak. A programmenedzser egyik elsődleges szerepe, hogy minden stakeholder megfelelően be legyen vonva. **Elsődleges mutatók:** pozitív hozzáállás a célokhoz, részvétel, a kommunikáció gyakorisága és minősége. A programmenedzser **naplózza** az összes interakciót (értekezletek, meghívások, jelenlét, jegyzőkönyvek), és rendszeresen felülvizsgálja a mutatókat, hogy azonosítsa a **részvétel hiányából eredő kockázatokat** (Dobos, é. n., 4. modul).

#### 4.5 A kommunikáció menedzselése

| Szempont | Tartalom (Dobos, é. n., 4. modul) |
|---|---|
| **Milyen információ kell?** | az igények az életciklus alatt változnak, a kommunikált információ nem lehet statikus – rendszeresen rá kell kérdezni az igényekre |
| **Módszer** | három fő típus: **interaktív**, **push** és **pull**; ahhoz kell igazodni, ahogyan a stakeholder információt szeretne kapni |
| **Érthetőség** | világos, könnyen érthető, **zsargonmentes** (kivéve, ha mindenki érti) |
| **Eszköz** | személyes találkozó, írásos megállapodás, online meeting – a helyzettől függően; a feltételekről szóló megállapodás legjobb formája a **mindkét fél által aláírt írásos szerződés**, egy informális kávézás viszont a teamtagok felzárkózását segíti |
| **Elérhetőség** | az információ legyen **könnyen megtalálható** – a projektmenedzsment-szoftver tömör, egyértelmű kommunikációt tesz lehetővé, nem kell e-mailekben keresgélni |

*Megjegyzés (általános szakirodalom):* **interaktív** = többirányú, valós idejű (megbeszélés, videohívás); **push** = a küldő célzottan eljuttatja (e-mail, jelentés), de nem biztos, hogy megértik; **pull** = a fogadó maga éri el, nagy közönségnek (intranet, tudástár).

### 5. Összefüggések

* A **strategy alignment** adja a program létjogosultságát (business case → charter → roadmap); a **benefits management** biztosítja, hogy a stratégiai célok valóban mérhető eredményként jelenjenek meg, és a működésbe kerüljenek; a **stakeholder engagement** nélkül az eredményeket nem fogadják el – a vevők döntik el a sikerességet (Dobos, é. n., 2–4. modul).
* A **benefit register** és a **stakeholder register** párhuzamos, élő dokumentumok: az első a „mit”, a második a „kinek, kivel” kérdésre felel; a benefits delivery fázisban a beszámolók a kommunikációs terv szerint mennek a stakeholdereknek (Dobos, é. n., 3. modul).
* A transition fázis lényegében **változásmenedzsment**: a befogadó szervezet felkészítése, workshopok, tréningek – itt találkozik a benefits menedzsment és a stakeholder engagement.

---

### Várható vizsgáztatói kérdések

1. **Sorolja fel a programmenedzsment öt fő területét!** — Program Strategy Alignment, Program Benefits Management, Program Stakeholder Engagement, Program Governance, Program Life Cycle Management (Dobos, é. n., 2. modul).
2. **Mi a business case, a program charter és a roadmap viszonya?** — A business case igazolja a program szükségességét és input a charterhez és a roadmaphez; a charter felhatalmazza a teamet és elindítja a definíciós fázist; a roadmap időrendben, grafikusan mutatja a mérföldköveket és döntési pontokat (Dobos, é. n., 2. modul).
3. **Melyek a benefits menedzsment fázisai?** — Identification, analysis & planning, delivery, transition, sustainment (Dobos, é. n., 3. modul).
4. **Mit tartalmaz a benefit register?** — A tervezett eredményeket, hozzárendelésüket az elemekhez, mérési módszereket, KPI-ket és küszöbértékeket, kockázatot, státuszt, céldátumokat, felelősöket, mérési és jelentési folyamatokat (Dobos, é. n., 3. modul).
5. **Mikor mondhatjuk, hogy egy eredmény megvalósult?** — Ha a szervezet vagy a haszonélvezők hasznosítani tudják; ezt a transition fázis biztosítja (Dobos, é. n., 3. modul).
6. **Hogyan kezeli a négy csoportot a power/interest rács?** — Nagy hatalom–erős érdek: szorosan bevonni; nagy hatalom–csekély érdek: elégedetten tartani; csekély hatalom–erős érdek: tájékoztatni; csekély–csekély: figyelni (Dobos, é. n., 4. modul).
7. **Milyen kommunikációs típusokat ismer?** — Interaktív, push és pull; a stakeholder igényéhez kell igazítani (Dobos, é. n., 4. modul).

---

## Irodalom

* Dobos, O. (é. n.). *Program és portfólió menedzsment (GKEPP2MBNF)* [Előadásanyagok és e-learning diasorok, 1–4. modul]. Óbudai Egyetem, Keleti Károly Gazdasági Kar.
* Mendelow, A. (1981). Environmental scanning: The impact of the stakeholder concept. In *Proceedings of the Second International Conference on Information Systems* (pp. 407–418). [kiegészítő]
* Project Management Institute (2017). *The standard for program management* (4th ed.). PMI. [a tárgy anyagán keresztül hivatkozva]
