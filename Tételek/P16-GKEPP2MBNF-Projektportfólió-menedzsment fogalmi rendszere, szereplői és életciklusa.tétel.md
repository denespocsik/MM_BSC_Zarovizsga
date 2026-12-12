## P16 – A projektportfólió-menedzsment fogalmi rendszere, szereplői és életciklusa

### Beszerzendő anyagok

| Szerző | Mű | Jelleg | Indoklás / érintett rész |
|---|---|---|---|
| Project Management Institute | *The Standard for Portfolio Management*, 4th ed. (2017) | a tárgy forrása | A portfólió életciklusa (4 fázis) és a 6 portfóliómenedzsment-terület ennek a szabványnak a szerkezetét követi; a tárgy ábrája innen származik. |
| Project Management Institute | *The Standard for Program Management*, 3rd/4th ed. | a tárgy forrása | A program definícióját a tárgy a 3. kiadásból idézi. |
| Proman Consulting | „A projektportfólió-menedzsment kihívásai” (online cikk) | a tárgy forrása | A PPM-bevezetés buktatóinak listája innen származik (a tárgy anyaga is ezt jelöli forrásként). |

**Tétel:** A projektportfólió-menedzsment fogalmi rendszere, szereplői és életciklusa: Mutassa be a projektportfólió-menedzsment (PPM) fogalmi rendszerét és helyét a szervezeti irányítás hierarchiájában! Fejtse ki, miben különbözik a projektmenedzsment, a programmenedzsment és a portfóliómenedzsment egymástól, és hogyan kapcsolódnak egymáshoz! Térjen ki arra, mikor válik szükségessé a PPM bevezetése, és melyek a bevezetés leggyakoribb buktatói!

---

### A fogalmi rendszer

**A portfólió szó** eredetileg aktatáskát, irattartót jelent; a pénzügyben olyan **kosár**, amelyben különböző kockázatú, hozamú és időtartamú eszközöket tartanak, és a kockázatvállalási hajlandóság szerint keverik őket a legnagyobb hozam érdekében. A **projektportfólió** értelmezése ehhez hasonló: célja **az üzleti érték maximalizálása**, ezért azok a projektek kerülnek bele, amelyeket erre érdemesnek tartanak (Dobos, é. n., 7. modul).

**Definíciók** (Dobos, é. n., 1. és 7. modul, PMI alapján):

| Fogalom | Meghatározás |
|---|---|
| **Projekt** | egyedi, időben korlátozott erőfeszítés specifikus célok elérésére; a projektmenedzsment a tervezést, végrehajtást, felügyeletet és lezárást foglalja magában |
| **Program** | kapcsolódó projektek, alprogramok és programtevékenységek csoportja, amelyet **összehangoltan** kezelnek, hogy olyan **előnyökhöz** jussanak, amelyek egyenkénti kezeléssel nem lennének elérhetők (PMI, Programmenedzsment Szabvány, 3. kiadás) |
| **Projektportfólió** | projektek, programok és egyéb, projektszerűen végrehajtott feladatok csoportja, amelyeket **valamilyen szempontrendszer szerint választanak ki** (PMI) |
| **Projektportfólió-menedzsment (PPM)** | több projekt, program és egyéb – akár portfólión kívüli – tevékenység halmazának **a vállalat stratégiai céljai érdekében rangsorolt**, hatékony menedzsmentje |

A PMI-definíció nem mondja meg a portfólió célját – **azt mindig az adott szervezet stratégiája határozza meg**. A PPM legnagyobb kihívása a rengeteg igény leszállítása **adott erőforráskapacitás mellett**; ezért a portfóliók egyik legfontosabb célja a **rendelkezésre álló erőforrások leghatékonyabb felhasználása** (Dobos, é. n., 7. modul).

**Rövid elhatárolás:** *ha a projekteknek közösek az erőforrásaik, portfóliómenedzsment kell; ha közösek a céljaik, programmenedzsment* (Dobos, é. n., 7. modul). Azokat a projekteket, amelyeknek nincs közös célja, csak közös erőforrás vagy technológia köti össze őket, jobb portfólióként kezelni, mint programként (Dobos, é. n., 1. modul).

### A PPM helye a szervezeti irányítás hierarchiájában

```mermaid
flowchart TD
    S("<b>SZERVEZETI STRATÉGIA</b><br/>küldetés, jövőkép, stratégiai célok"):::lilaH
    PF("<b>PORTFÓLIÓ</b><br/>vállalati, stratégiai szint – <i>doing the right things</i><br/>üzleti értéket hoz létre"):::narancs
    PG("<b>PROGRAM</b><br/>több szervezeti egység – <i>doing it in the right order</i><br/>a stakeholderek számára teremt értéket"):::kek
    PJ1("<b>PROJEKT</b><br/>egy szervezeti egység – <i>doing it the right way</i><br/>leszállítandó eredményt hoz létre"):::zold
    PJ2("<b>PROJEKT</b>"):::zold
    PJ3("<b>PROJEKT</b><br/>(programon kívül)"):::zold
    OP("<b>Műveletek / egyéb</b><br/>projektszerű feladatok"):::szurke
    S --> PF
    PF --> PG
    PF --> PJ3
    PF --> OP
    PG --> PJ1
    PG --> PJ2
    PJ1 -.->|"teljesítési adatok"| PG
    PG -.->|"előnyök, státusz"| PF
    PF -.->|"visszacsatolás a stratégiára"| S

    classDef kek    fill:#e3f2fd,stroke:#1565c0,stroke-width:2px,color:#0d47a1,rx:10,ry:10;
    classDef zold   fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px,color:#1b5e20,rx:10,ry:10;
    classDef narancs fill:#fff3e0,stroke:#ef6c00,stroke-width:2px,color:#e65100,rx:10,ry:10;
    classDef szurke fill:#f7f9fa,stroke:#90a4ae,stroke-width:2px,color:#37474f,rx:10,ry:10;
    classDef lilaH  fill:#f3e5f5,stroke:#7b1fa2,stroke-width:3px,color:#4a148c,rx:10,ry:10;
    linkStyle default stroke:#546e7a,stroke-width:2px;
```

A **portfólió a legmagasabb szint**: a teljes projekt- és programkészletet kezeli, és összehangolja a kiválasztást és a végrehajtást a **hosszú távú stratégiai célokkal**; ide tartozik az erőforrás-allokáció, a kockázatkezelés és a döntéshozatal (Dobos, é. n., 1. modul). A portfólió **a stratégia és a megvalósítás közötti híd**: felülről a stratégiát fordítja le kiválasztott, rangsorolt elemekre, alulról a teljesítési adatokat összesíti, és visszajelzést ad a stratégiai döntések életképességéről (Dobos, é. n., 9. modul). A portfólió tartalmazhat alportfóliókat, programokat, projekteket és műveleteket; a portfóliók a szervezet méretétől függően egyesülhetnek és szétválhatnak (Dobos, é. n., 7. modul).

### A három szint különbségei

| Szempont | Projektmenedzsment | Programmenedzsment | Portfóliómenedzsment |
|---|---|---|---|
| **Mottó** | *doing it the right way* | *doing it in the right order* | *doing the right things* |
| **Eredmény** | teljesített output – idő, költség, minőség | jelentős változás, üzleti eredmény, a kölcsönhatások kezelése | a projekttevékenységek aggregált eredményessége, erőforrás-optimalizálás, dinamikus változáskezelés, folyamatos kapcsolat a stratégiával |
| **Gazda (owner)** | egy szervezeti egység | több szervezeti egység | vállalati, stratégiai szint |
| **Scope** | meghatározott célok, a scope fokozatosan pontosodik az életciklus alatt | magában foglalja a programelemek scope-ját | szervezeti scope, amely a stratégiai célkitűzésekkel együtt változik |
| **Időhorizont** | limitált, fixen definiált | tervezett, de folyamatos | folyamatos |
| **Változások elfogadása** | a projekten belül alacsony | elvárt és ösztönzött | a változás monitorozása szükséges |

(Dobos, é. n., 1. és 7. modul)

**Projekt és program további különbségei** (Dobos, é. n., 1. modul): a projekt inkább **taktikai**, egyszeri célú, szűk változást hoz, alacsony komplexitású eredménnyel, merev időtartammal; a program **stratégiai**, több célt szolgál, tág változást és egymásra épülő értéket hoz, magas komplexitású, több területet érint, és a scope-változás **elvárt**. A program szorosabban kapcsolódik a vállalati pénzügyi tervezéshez, és sikerét **a vállalatnak nyújtott gyakorlati előny** méri – hiba a programot csak egy nagy projektnek tekinteni.

**Az életciklus különbsége:** a projektek és programok egy adott időpontban véget érnek, a **portfóliókezelés állandó, visszatérően ismétlődő feladat** (Dobos, é. n., 7. modul). A portfólió csak akkor zárul, ha már nincs rá szükség, elérte céljait, vagy elemeit leállítják, áthelyezik.

### Hogyan kapcsolódnak egymáshoz?

* **A projektmenedzsment** terméket vagy szolgáltatást hoz létre; kezeli a költséget, ütemtervet, scope-ot, erőforrásokat. **Egy leszállítandó eredményt** állít elő (Dobos, é. n., 7. modul).
* **A programmenedzsment** a stratégiai kezdeményezéseket priorizálja, a projektek közötti **kölcsönhatásokat** kezeli, és felügyeli, hogy a kapacitások elegendőek legyenek; **a stakeholderek számára teremt értéket**. A programvezető a projektek és az igazgatóság közötti közvetlen interfész, a projektmenedzserek így a csapatukra koncentrálhatnak (Dobos, é. n., 1. és 7. modul).
* **A portfóliómenedzsment** a portfóliót optimalizálja, az üzleti célokhoz igazítja (esetleg az üzleti célokat módosítja), kiválasztja a programokat is; **üzleti értéket hoz létre** (Dobos, é. n., 7. modul).

Az információáramlás kétirányú: lefelé a stratégia, a prioritások, az erőforrások és a governance-döntések, felfelé a teljesítménymutatók, a kockázatok és az elért előnyök. A projektmenedzserek teljesítménymutatói alapján dönt a portfólió arról, hogy mely projektet kell **folytatni, módosítani, felfüggeszteni vagy megszüntetni** (Dobos, é. n., 8. modul).

### A PPM szereplői

| Szereplő | Fő feladat (Dobos, é. n., 8. és 10. modul) |
|---|---|
| **Portfóliómenedzser** | információt gyűjt az elemek előrehaladásáról és teljesítményéről, meghatározza, hogyan igazodnak a stratégiához; kidolgozza a portfóliókezelési keretrendszert és a kiválasztás, kiegyensúlyozás, rangsorolás, lezárás kritériumait; csatorna a stakeholderek és az elemek menedzserei között; mutatókkal (NPV, ROI, IRR) követi az előrehaladást |
| **Szponzor** | személy vagy csoport, aki biztosítja az erőforrásokat; a governance testület tagja, felel az erőforrás-allokációért |
| **Portfolio governance testület** | felhatalmazott, tapasztalt testület, amely biztosítja az elemek és a stratégia összhangját; értékeli a teljesítményt, dönt az erőforrásokról, befektetésekről és prioritásokról, engedélyezi a változásokat |
| **PMO (portfólió, program, projekt)** | azonosítja, elemzi, koordinálja, monitorozza az elemeket; kezeli a keretrendszert és a módszertant; mutatókat ad; részt vesz a kockázatkezelésben; képzést tart |
| **Programmenedzserek** | a programstruktúra és -folyamatok összhangja a portfóliókezelési tervvel |
| **Projektmenedzserek** | a projektek elindítása, tervezése, végrehajtása, lezárása; teljesítménymutatókat adnak a portfóliónak |
| **További szereplők** | portfólióelemzők, change control board, szakértők, üzleti elemzők, operatív menedzserek, portfólió audit szervezet |

A kutatások szerint a PPM sikerére két belső érintett csoport hat a legjobban: a **funkcionális vezetők** (ők kötik össze a működést a stratégiával, ők adják az erőforrásokat és a szakértelmet, és politikai befolyásuk van) és a **projektmenedzserek** (Dobos, é. n., 8. modul).

### A portfólió életciklusa

A portfólió életciklusa olyan **folytatólagos** folyamatok és funkciók összessége, amelyekre a portfóliók, programok, projektek és műveletek létrehozása miatt van szükség; négy fázisa van (Dobos, é. n., 8. modul):

```mermaid
flowchart LR
    I("<b>1. Kezdeményezés</b><br/>Initiation<br/>stratégia validálása, elemek azonosítása,<br/>roadmap, governance-keretrendszer"):::kek
    P("<b>2. Tervezés</b><br/>Planning<br/>portfóliómenedzsment-terv: elemek, pénzügy,<br/>kockázat, erőforrás, prioritás, mérőszámok"):::kek
    E("<b>3. Végrehajtás</b><br/>Execution<br/>eredmények leszállítása, kockázatok,<br/>prioritások átalakítása, státuszriportok"):::zold
    O("<b>4. Optimalizálás</b><br/>Optimization<br/>az erőforrások legjobb alkalmazása<br/>új elem felvételekor vagy lezáráskor"):::narancs
    I --> P --> E --> O
    O -.->|"folyamatos ciklus"| P

    classDef kek     fill:#e3f2fd,stroke:#1565c0,stroke-width:2px,color:#0d47a1,rx:10,ry:10;
    classDef zold    fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px,color:#1b5e20,rx:10,ry:10;
    classDef narancs fill:#fff3e0,stroke:#ef6c00,stroke-width:2px,color:#e65100,rx:10,ry:10;
    linkStyle default stroke:#546e7a,stroke-width:2px;
```

* **Kezdeményezés:** az üzleti és működési stratégia validálása, a portfólió elemeinek azonosítása, hosszú távú roadmap; leegyeztetik az irányítási keretrendszert, a kommunikációs tervet, a priorizálási kritériumokat, a teljesítménymutatókat és a kockázatkezelést.
* **Tervezés:** a **portfóliómenedzsment-terv** és megállapodás az elemekről, a pénzügyi tervezésről, a kölcsönhatásokról, a kockázatokról, az erőforrásigényekről, a priorizálásról, a felelősségekről és a sikermutatókról. A kiválasztás ma már nem kizárólag pénzügyi: a **stratégiai illeszkedés**, a tanulási potenciál és a **stakeholderek elfogadása** is szempont.
* **Végrehajtás:** az összes eredmény leszállítása; a kockázatok és kölcsönhatások aktív kezelése, a prioritások szükség szerinti átalakítása, rendszeres állapotjelentések a tervezéskor rögzített mutatók alapján.
* **Optimalizálás:** a portfólió a lehető leghatékonyabbá tétele; a rendelkezésre álló emberi, anyagi és pénzügyi források legjobb alkalmazása, jellemzően új elem felvételekor vagy egy elem lezárásakor.

Az életciklushoz **hat portfóliómenedzsment-terület** igazodik: stratégiai menedzsment, governance, kapacitás- és képességmenedzsment, stakeholder engagement, értékmenedzsment, kockázatmenedzsment (Dobos, é. n., 8–12. modul) – ezeket a P17 és a P20 tétel részletezi.

### Mikor válik szükségessé a PPM?

A tárgy anyaga szerint a PPM iránti igény **akkor jelenik meg, amikor megnő a projektek száma**, és szükség lesz egy teljes körű rendszerre, amelyben a projektek kezelhetők, és látható az egyes projektek **üzleti hozzáadott értéke** (Dobos, é. n., 7. modul). Tipikus jelek:

* sok párhuzamos projekt verseng ugyanazokért az erőforrásokért;
* nem látszik, melyik projekt mennyit tesz hozzá a stratégiához;
* túl sok alacsony értékű projekt köti le az erőforrásokat;
* a portfólió és az erőforrások nincsenek összehangolva a célokkal, és nehézkes a változtatás (Dobos, é. n., 9. modul – az optimalizálás szükségességének jelei).

**Előfeltételek:** a PPM csak akkor működik, ha megteremtik a feltételeit – **módszertanilag egységesen kezelt projektek**, működő alapvető projektmenedzsment, tudatos projektindítás és **egységes adattartalom** (Dobos, é. n., 7. modul).

### A bevezetés leggyakoribb buktatói

**A tárgy alapanyaga szerint** (Dobos, é. n., 7. modul): hiányos alapvető projektmenedzsment; nem tudatos projektindítás; nem egységes adattartalom (hibás adatokból hibás döntés); és **a legnagyobb buktató: az erőforrások – különösen a humán erőforrások és kompetenciák – kapacitástervezésének elmaradása**.

**A Proman Consulting által összegzett kihívások** (Dobos, é. n., 12. modul):

| Buktató | Lényege |
|---|---|
| Egységes szemlélet erőltetése | nem minden feladatot érdemes ugyanúgy menedzselni – különben több idő megy el a tervezésre, mint a megvalósításra |
| Vegyes (agilis + hagyományos) portfóliók | hogyan priorizálható azonos szempontok szerint egy részletesen specifikált és egy változó követelményű agilis projekt? |
| Kapacitás csak projektekre | ugyanazok végzik az üzemeltetést (BAU) és a projekteket – mennyi idő marad projektre? |
| Nem megfelelő döntési, priorizálási szempontok | a priorizálásnak több szempontú és a stratégiával összhangban lévő kell legyen |
| KPI hiánya az igényeknél | az igénylők nem tudják számszerűsíteni a megtérülést – alacsony projektérettség, üzleti elemzői kompetencia hiánya |
| Év eleji, egyszeri PPM | a portfóliót egyszer, előre tervezik (CAPEX-tervezés) – helyette gördülő tervezés kellene |
| Kompetenciahiány | erős portfóliómenedzser mellett is kudarc, ha a projektvezetők nem bírják a projekteket |
| Tisztázatlan folyamatok, felelősségek, szóhasználat | a folyamatot oktatni, a bevezetést támogatni kell, közös nyelv kell |
| Eszközhiány vagy túl sok eszköz | Excelből nem menedzselhető, de a túl sok rendszer és interfész is hátrány |
| Lassú döntések | heteket várni a bizottságokra – automatizálás, virtuális döntéshozatal kell |
| Mikromenedzsment | nem kell minden döntést eszkalálni; proaktív, felelősségvállaló munkatársak kellenek |

---

### Várható vizsgáztatói kérdések

1. **Mi a projektportfólió a PMI szerint?** — Projektek, programok és egyéb projektszerű feladatok csoportja, amelyeket valamilyen szempontrendszer szerint választanak ki; célját a szervezet stratégiája határozza meg (Dobos, é. n., 7. modul).
2. **Mi a három szint mottója?** — Projekt: *doing it the right way*; program: *doing it in the right order*; portfólió: *doing the right things* (Dobos, é. n., 1. és 7. modul).
3. **Mikor kell programmenedzsment és mikor portfóliómenedzsment?** — Közös cél esetén program, közös erőforrás esetén portfólió (Dobos, é. n., 7. modul).
4. **Miben különbözik a portfólió életciklusa a projektétől?** — A portfóliókezelés folyamatos, ismétlődő; a projekt és a program egy adott időpontban véget ér (Dobos, é. n., 7. modul).
5. **Milyen fázisai vannak a portfólió életciklusának?** — Kezdeményezés, tervezés, végrehajtás, optimalizálás (Dobos, é. n., 8. modul).
6. **Mi a PPM bevezetésének legnagyobb buktatója?** — Az erőforrások, különösen a humán kapacitások és kompetenciák tervezésének elmaradása; továbbá a hiányos projektmenedzsment-alapok és az egységes adatok hiánya (Dobos, é. n., 7. modul).

---

## Irodalom

* Dobos, O. (é. n.). *Program és portfólió menedzsment (GKEPP2MBNF)* [Előadásanyagok és e-learning diasorok, 1–12. modul]. Óbudai Egyetem, Keleti Károly Gazdasági Kar.
* Project Management Institute (2017). *The standard for portfolio management* (4th ed.). PMI. [a tárgy anyagán keresztül hivatkozva]
* Proman Consulting (é. n.). *A projektportfólió-menedzsment kihívásai*. [a tárgy anyagán keresztül hivatkozva]
