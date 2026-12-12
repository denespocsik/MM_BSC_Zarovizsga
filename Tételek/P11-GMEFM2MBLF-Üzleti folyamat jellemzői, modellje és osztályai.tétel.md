## P11 – Az üzleti folyamat jellemzői, modellje és osztályai

### Beszerzendő anyagok

| Szerző | Mű | Jelleg | Indoklás / érintett rész |
|---|---|---|---|
| Tenner, A. R. – DeToro, I. J. | *BPR – vállalati folyamatok újraformálása* (Műszaki Könyvkiadó, 1998), 75–92. o. | ajánlott irodalom | A tárgy az üzleti folyamat fogalmához (75–81. o.) és a folyamatok azonosításához (83–92. o.) erre utal; a modell elemeinek eredeti leírása itt található. |
| Chikán A. – Demeter K. | *Értékteremtő folyamatok menedzsmentje* (Aula, 2003) | kötelező irodalom | A tematika kötelező irodalomként nevezi meg; a folyamatok osztályozása és a hozzáadott érték fogalma innen bővíthető. |
| — | A tárgy e-learning videói | előadás | A „Az üzleti folyamat fogalma” és „Az üzleti folyamatok azonosítása és feltérképezése” videók szövegét nem lehetett feldolgozni; a tétel a diasorokra és a kiegészítő PDF-ekre épül. |

**Tétel:** Ismertesse az üzleti folyamat általános jellemzőit! Mutassa be az üzleti folyamat modelljét, és ismertesse annak egyes elemeit! Milyen osztályokba sorolhatók az üzleti folyamatok a szervezeti folyamatrendszerben betöltött funkciójuk szerint, és mi jellemző az egyes folyamatosztályokra?

---

### A folyamat és az üzleti folyamat fogalma

**Folyamat:** tevékenységek sorozata, amely **bemeneteket alakít át kimenetekké, erőforrások felhasználásával** (Szilágyi, é. n., „Az üzleti folyamat fogalma és modellje”).

**Üzleti folyamat:** a jegyzet lépésenként bővíti a definíciót, ezért érdemes az elemeit külön is megjegyezni (Szilágyi, é. n., „Az üzleti folyamat fogalma és modellje”):

> Az üzleti folyamat **valamilyen cél elérése érdekében** végrehajtott **tevékenységek sorozata**, amely **értéket növel** oly módon, hogy **bemeneteket alakít át kimenetekké** (termékké vagy szolgáltatássá) **egy másik személy, a vevő, illetve felhasználó számára**, **emberek, módszerek és eszközök** felhasználásával.

### Az üzleti folyamat általános jellemzői

A definícióból és a tárgy anyagaiból az alábbi jellemzők következnek (Szilágyi, é. n., „Az üzleti folyamat fogalmai”, „A folyamatok azonosítása, feltérképezése”):

1. **Célirányos** – mindig valamilyen cél (vevői igény) érdekében működik.
2. **Tevékenységek sorozata** – időben egymást követő tevékenységekből áll (tevékenység 1 → 2 → 3).
3. **Átalakít (transzformál)** – a bemeneteket kimenetekké alakítja; az átalakítás lehet **elhelyezésbeli, ügyintézés jellegű vagy információs**.
4. **Értéket ad hozzá** – a **hozzáadott érték** a kimenetek és a bemenetek közötti különbség, az az értéknövekedés, amelyet a folyamat a bemenetekhez tesz.
5. **Vevőre irányul** – a kimenet mindig valakinek (külső vagy belső vevőnek) készül.
6. **Erőforrást használ** – emberek, módszerek, anyagok és eszközök (4M-szerű tényezők).
7. **Határai vannak** – a folyamat ott kezdődik, ahol a szállító átadja a bemenetet, és ott végződik, ahol a vevő átveszi a kimenetet.
8. **Van gazdája** – egy személy felel a működéséért és javításáért.
9. **Visszacsatolt** – a vevők és a megvalósítók visszajelzései szabályozzák.
10. **Hálózatba kapcsolódik** – egy folyamat kimenete lehet egy másik folyamat bemenete, a szállító lehet egy másik folyamat is (Szilágyi, é. n., „A folyamatok azonosítása, feltérképezése”).

A **folyamatszemlélet** lényege, hogy a szervezetet nem hierarchiaként, hanem a vevőtől a szállítóig ívelő folyamatok **hálózataként** nézzük: a vevőre koncentrál, a piaci versenyt a folyamatok versenyének tekinti, és **a folyamatok, nem az emberek hibáit** mutatja meg (Szilágyi, é. n., „Folyamatszemlélet, BPM-életciklus”). Gerald Shea mondása szerint: „A terméket kijavítani már túl késő; e helyett javítsuk a folyamatot!”

### Az üzleti folyamat modellje

A tárgy az alábbi modellt használja (Szilágyi, é. n., „Az üzleti folyamat fogalma és modellje”, Tenner–DeToro, 1998 alapján):

```mermaid
flowchart LR
    G("<b>FOLYAMATGAZDA</b><br/>hatáskör + felelősség a működésért és a javításért"):::lilaH
    subgraph H ["A folyamat határai"]
        direction TB
        SZ("<b>SZÁLLÍTÓK</b>"):::narancs
        F("<b>A FOLYAMAT TEVÉKENYSÉGEI<br/>ÉS MEGVALÓSÍTÓI</b><br/>átalakítás, hozzáadott érték"):::kek
        V("<b>VEVŐK</b>"):::zold
        SZ -->|"BEMENET<br/>(követelmények a bemenetre)"| F
        F -->|"KIMENET<br/>(követelmények a kimenetre)"| V
        V -.->|"visszajelzés"| F
        F -.->|"visszajelzés"| SZ
    end
    G --- F

    classDef kek     fill:#e3f2fd,stroke:#1565c0,stroke-width:2px,color:#0d47a1,rx:10,ry:10;
    classDef zold    fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px,color:#1b5e20,rx:10,ry:10;
    classDef narancs fill:#fff3e0,stroke:#ef6c00,stroke-width:2px,color:#e65100,rx:10,ry:10;
    classDef lilaH   fill:#f3e5f5,stroke:#7b1fa2,stroke-width:3px,color:#4a148c,rx:10,ry:10;
    style H fill:#f7f9fa,stroke:#b0bec5,stroke-width:1.5px,color:#546e7a;
    linkStyle default stroke:#546e7a,stroke-width:2px;
```

### A modell elemei

| Elem | Meghatározás (Szilágyi, é. n., „Az üzleti folyamat fogalmai”) |
|---|---|
| **Szállítók** | azok a személyek (egyének), akik a bemeneteket adják a folyamat elvégzéséhez |
| **Bemenetek** | áruk vagy szolgáltatások, amelyekről a szállítók gondoskodnak, és amelyek a folyamat során kimenetté alakulnak |
| **Megvalósítók (elvégzők)** | azok az egyének, akik részt vesznek a folyamatban, a bemenetek kimenetekké alakításában |
| **Átalakítás** | a folyamaton belüli feladatok, tevékenységek, eljárások, amelyek értéket adnak a bemenetekhez; lehet elhelyezésbeli, ügyintézési vagy információs |
| **Kimenetek** | termékek vagy szolgáltatások, amelyek a vevők számára készülnek; a vevők felhasználják, elfogyasztják vagy saját folyamataikban továbbfeldolgozzák |
| **Vevők** | azok a személyek, akik számára a kimeneteket szállítjuk; lehetőleg személyként kell meghatározni őket, mert egy szervezetet nem lehet megkérdezni a követelményeiről |
| **Követelmények** | a vevők által várt kimenetek tulajdonságai, illetve a megvalósító által a szállítóktól várt bemenetek tulajdonságai |
| **Visszajelzések** | a vevő nyilatkozata a kimenettel, illetve a megvalósító (folyamatgazda) nyilatkozata a bemenettel kapcsolatos elégedettségéről vagy elégedetlenségéről |
| **Folyamatgazda (tulajdonos)** | az a személy, aki hatáskörrel rendelkezik és felelősséggel tartozik a folyamat működéséért és javításáért; **mindig egy személy, nem szervezet vagy csoport** |
| **Határvonalak** | behatárolják a folyamatot alkotó tevékenységeket; az a találkozási pont, ahol a szállítók átadják a bemenetet, illetve a vevők átveszik a kimenetet |
| **Hozzáadott érték** | a kimenetek és a bemenetek közötti különbség, az értéknövekedés |

**Vevők típusai.** A **külső vevő** megvásárolja a terméket vagy szolgáltatást; a **belső vevő** a szervezet saját munkatársa vagy egysége, aki részt vesz az előállításban (Szilágyi, é. n., „A minőség fogalma”). A folyamatmodellben a vevő és a szállító egyaránt lehet külső vagy belső – így a szervezet folyamatai **vevő–szállító láncokká** kapcsolódnak.

**A folyamat elemei időben** (Szilágyi, é. n., „A folyamatok azonosítása, feltérképezése”): a szállítóktól a vevőkig tartó tevékenységsor, amelyet **emberek, módszerek, anyagok és eszközök** támogatnak.

### A folyamatok azonosítása: folyamatleltár és folyamattérkép

A szervezet folyamatait **folyamatleltárba** gyűjtik, kapcsolataikat **folyamattérképen** ábrázolják, majd **osztályozzák** őket (Szilágyi, é. n., „A folyamatok azonosítása, feltérképezése”). A folyamattérkép megmutatja, melyik folyamat kimenete melyik folyamat bemenete.

### Az üzleti folyamatok osztályai

A szervezeti folyamatrendszerben betöltött funkció szerint (Szilágyi, é. n., „A folyamatok azonosítása, feltérképezése”):

```mermaid
flowchart TD
    VZ("<b>VEZETÉSI FOLYAMATOK</b><br/>a célok meghatározása és megvalósítása"):::lilaH
    subgraph FO ["Főfolyamatok – az alaptevékenység, közvetlen vevői hatás"]
        direction LR
        F1("vevői igény"):::zold --> F2("főfolyamat 1"):::zold --> F3("főfolyamat 2"):::zold --> F4("vevői elégedettség"):::zold
    end
    TA("<b>TÁMOGATÓ FOLYAMATOK</b><br/>kísérik a főfolyamatokat, adatot és információt szolgáltatnak"):::kek
    KI("<b>KIEGÉSZÍTŐ FOLYAMATOK</b><br/>lazán kapcsolódnak, de a hatékonysághoz nélkülözhetetlenek"):::szurke
    VZ --> FO
    TA --> FO
    KI --> FO

    classDef kek    fill:#e3f2fd,stroke:#1565c0,stroke-width:2px,color:#0d47a1,rx:10,ry:10;
    classDef zold   fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px,color:#1b5e20,rx:10,ry:10;
    classDef szurke fill:#f7f9fa,stroke:#90a4ae,stroke-width:2px,color:#37474f,rx:10,ry:10;
    classDef lilaH  fill:#f3e5f5,stroke:#7b1fa2,stroke-width:3px,color:#4a148c,rx:10,ry:10;
    style FO fill:#f4fbf5,stroke:#a5d6a7,stroke-width:1.5px,color:#2e7d32;
    linkStyle default stroke:#546e7a,stroke-width:2px;
```

| Osztály | Jellemzők | Példa (szemléltető) |
|---|---|---|
| **Főfolyamatok** | a szervezet **alaptevékenységéhez** tartoznak; befolyásolják a vevői igények kielégítését; jelentősen hozzájárulnak a szervezeti célokhoz; **bemenetük vagy kimenetük külső vevőhöz** kapcsolódik; **közvetlen hatással vannak a vevőkre** | ajánlatadás, gyártás, kiszállítás |
| **Támogató folyamatok** | a főfolyamatokat **kísérik**, adatokat és információkat szolgáltatnak | beszerzés, karbantartás, HR, informatika |
| **Kiegészítő folyamatok** | az alaptevékenységhez **lazán** kapcsolódnak, de a **hatékonyság** szempontjából nélkülözhetetlenek | takarítás, étkeztetés, őrzés |
| **Vezetési folyamatok** | a szervezet **céljainak meghatározásával és megvalósításával** kapcsolatosak | stratégiai tervezés, vezetői átvizsgálás, erőforrás-allokáció |
| **Kulcsfolyamatok** | a szervezet **sikerét alapvetően befolyásoló** folyamatok – *nem csak főfolyamat lehet kulcsfolyamat!* | pl. egy fejlesztés-intenzív cégnél a termékfejlesztés |

(A példák szemléltetők, nem a tárgy anyagából valók.)

**A kulcsfolyamatok azonosításának kérdései** (Szilágyi, é. n., „A folyamatok azonosítása, feltérképezése”):

* Melyek a vevői követelmények szempontjából legfontosabb termékek, szolgáltatások, és mely folyamatok tartoznak hozzájuk?
* Mely tényezők határozzák meg a szervezet eredményességét, és mely folyamatok befolyásolják ezeket?
* Mely folyamatok vannak leginkább a vevő látókörében?
* Mely folyamatokban vannak a legnagyobb fejlesztési lehetőségek?

### Kapcsolódás: a folyamatmenedzsment életciklusa

Az azonosított és osztályozott folyamatokat a **BPM-életciklus** szerint menedzselik: **tervezés** (folyamatok, érintettek, KPI-k azonosítása) → **modellezés** („mi történik, ha…?”) → **végrehajtás** (szabályok, oktatás, automatizálás) → **monitoring** (követés, mérés, statisztika) → **optimalizálás** (problémák javítása, fejlesztési lehetőségek) (Szilágyi, é. n., „Folyamatszemlélet, BPM-életciklus”). Az üzleti folyamatok menedzsmentjének célja a folyamatok fokozatos és folyamatos optimalizálása, hogy a szervezet minél hatékonyabban és gyorsabban elégítse ki a külső vagy belső vevő igényeit.

---

### Várható vizsgáztatói kérdések

1. **Mi az üzleti folyamat?** — Cél érdekében végrehajtott tevékenységsor, amely értéket növel úgy, hogy a bemeneteket egy vevő számára kimenetekké (termékké, szolgáltatássá) alakítja emberek, módszerek és eszközök felhasználásával (Szilágyi, é. n., „Az üzleti folyamat fogalma és modellje”).
2. **Sorolja fel az üzleti folyamat modelljének elemeit!** — Szállítók, bemenetek, a folyamat tevékenységei és megvalósítói, kimenetek, vevők, követelmények (bemeneti és kimeneti), visszajelzések, folyamatgazda, a folyamat határai (Szilágyi, é. n., „Az üzleti folyamat fogalmai”).
3. **Miért kell a folyamatgazdának egy személynek lennie?** — Mert ő rendelkezik hatáskörrel és viseli a felelősséget a működésért és a javításért; csoportra vagy szervezetre ez nem ruházható át (Szilágyi, é. n., „Az üzleti folyamat fogalmai”).
4. **Mi a hozzáadott érték?** — A kimenetek és a bemenetek közötti különbség, az értéknövekedés, amelyet a folyamat hozzáad (Szilágyi, é. n., „Az üzleti folyamat fogalmai”).
5. **Milyen folyamatosztályokat ismer?** — Fő-, támogató, kiegészítő és vezetési folyamatok, valamint a kulcsfolyamatok, amelyek nem csak főfolyamatok lehetnek (Szilágyi, é. n., „A folyamatok azonosítása, feltérképezése”).
6. **Miben különbözik a fő- és a támogató folyamat?** — A főfolyamat az alaptevékenység része, külső vevőhöz kapcsolódik és közvetlenül hat rá; a támogató folyamat a főfolyamatokat kíséri és információt szolgáltat (Szilágyi, é. n., „A folyamatok azonosítása, feltérképezése”).

---

## Irodalom

* Szilágyi, Gy. A. (é. n.). *Folyamatmenedzsment és minőségbiztosítás (GMEFM2MBLF)* [E-learning diasorok és kiegészítő anyagok: „Az üzleti folyamat fogalma és modellje”, „Az üzleti folyamat fogalmai”, „A folyamatok azonosítása, feltérképezése”, „Folyamatszemlélet, BPM-életciklus”, „A minőség fogalma”]. Óbudai Egyetem, Keleti Károly Gazdasági Kar.
* Tenner, A. R., & DeToro, I. J. (1998). *BPR – vállalati folyamatok újraformálása*. Műszaki Könyvkiadó. [a tárgy anyagán keresztül hivatkozva]
