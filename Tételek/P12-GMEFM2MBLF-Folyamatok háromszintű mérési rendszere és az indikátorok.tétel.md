## P12 – A folyamatok háromszintű mérési rendszere és az indikátorok

### Beszerzendő anyagok

| Szerző | Mű | Jelleg | Indoklás / érintett rész |
|---|---|---|---|
| Tenner, A. R. – DeToro, I. J. | *BPR – vállalati folyamatok újraformálása* (Műszaki Könyvkiadó, 1998), 93–131. o. | ajánlott irodalom | A tárgy a „Folyamatok mérése, indikátorok” témához erre a 39 oldalas részre utal; az indikátorrendszer kialakításának részletes szempontjai itt találhatók. |
| — | „Folyamatok mérése” e-learning videó | előadás | A videó szövegét nem lehetett feldolgozni; a diasor csak vázlatot ad, ezért az indikátorrendszer kialakításának szempontjai részben a diasor logikájából vannak kifejtve. |

**Tétel:** Ismertesse a folyamatok háromszintű mérési rendszerét! Mutassa be, hogy a folyamatok méréséhez szükséges indikátorok milyen tulajdonságokkal kell, hogy rendelkezzenek! Vázolja fel az indikátorrendszer kialakításának szempontjait!

---

### Kiindulópont: mit mérjünk?

A folyamatmérés kérdése a diasor szerint: „Na jó, de mit mérjünk?” (Szilágyi, é. n., „Folyamatok mérése”). A válasz a vevői elégedettség felől indul: a vevő **igényei, elvárásai és a követelmények** teljesülése határozza meg az elégedettséget (0–100%), ezért a mérésnek azt kell megmutatnia, hogy a folyamat és kimenete mennyire szolgálja ezt (lásd P13). A mérés a folyamatmenedzsment életciklusában a **monitoring** szakasz lényege: folyamatok követése, teljesítménymutatók mérése, információ kinyerése, statisztikai módszerek, dokumentálás (Szilágyi, é. n., „Folyamatszemlélet, BPM-életciklus”), a tervezési szakaszban pedig meg kell határozni a folyamat **kulcsteljesítmény-mutatóit (KPI)**.

### A háromszintű mérési rendszer

A mérés három ponton történik: **a folyamaton belül, a kimeneten és a végeredménynél (a vevőnél)** (Szilágyi, é. n., „Folyamatok mérése”):

```mermaid
flowchart LR
    F("<b>FOLYAMAT</b><br/>HATÉKONYSÁG (process)<br/><i>Hogyan működik a folyamat?</i>"):::kek
    K("<b>KIMENET</b><br/>EREDMÉNYESSÉG (output)<br/><i>Létrejött-e a várt produktum?</i>"):::zold
    V("<b>VÉGEREDMÉNY</b><br/>HATÁSOSSÁG (outcome)<br/><i>Elérte-e a várt hatást a vevőnél?</i>"):::narancs
    F --> K --> V

    classDef kek     fill:#e3f2fd,stroke:#1565c0,stroke-width:2px,color:#0d47a1,rx:10,ry:10;
    classDef zold    fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px,color:#1b5e20,rx:10,ry:10;
    classDef narancs fill:#fff3e0,stroke:#ef6c00,stroke-width:2px,color:#e65100,rx:10,ry:10;
    linkStyle default stroke:#546e7a,stroke-width:3px;
```

| Szint | Kérdés | Hol mérünk? | Mit vizsgálunk? | Mihez viszonyítunk? |
|---|---|---|---|---|
| **Hatékonyság** (process) | Hogyan működik a folyamat? | **a folyamaton belül** | a folyamat **erőforrás-felhasználását** | a felhasznált erőforrásokat **a lehetséges minimumhoz** |
| **Eredményesség** (output) | Létrejött-e a várt produktum? | **a folyamat kimenetén** | a terméket, szolgáltatást – **megfelel-e a célnak** | a termék tulajdonságait **a követelményekhez** |
| **Hatásosság** (outcome) | Elérte-e a produktum a várt hatást? | **a vevőnél** | a külső vagy belső vevők **elégedettségét** | csak **az átadás után** állapítható meg |

(Szilágyi, é. n., „Folyamatok mérése”)

**A három szint viszonya.** A szintek egymásra épülnek, de egymástól függetlenül is sérülhetnek:

* egy folyamat lehet **hatékony, de nem eredményes** (olcsón, gyorsan készül, de nem felel meg a követelménynek);
* lehet **eredményes, de nem hatásos** (megfelel a specifikációnak, de a vevő mégsem elégedett, mert a követelmény nem fedte le az elvárásait);
* a cél, hogy mindhárom egyszerre teljesüljön.

**A tárgy példája – egy autós utazás** (Szilágyi, é. n., „Folyamatok mérése”):

| Szint | Kérdés az utazásra |
|---|---|
| Hatékonyság | Mennyi volt az autó fogyasztása? |
| Eredményesség | Időben a megadott helyre értünk? |
| Hatásosság | Kényelmesen utaztunk? |

### Az indikátorok fajtái

A három szintnek három indikátortípus felel meg (Szilágyi, é. n., „Folyamatok mérése”):

* **Folyamatindikátorok (process)** – *Hogyan teljesít a folyamat?* (pl. átfutási idő, anyagfelhasználás, selejtarány, egységköltség)
* **Eredményindikátorok (output)** – *Létrejött-e a produktum?* (pl. legyártott mennyiség, megfelelőségi arány, határidőre teljesített szállítások aránya)
* **Hatásindikátorok (outcome)** – *Elérte-e a produktum a várt hatást?* (pl. vevői elégedettségi index, reklamációk száma, visszatérő vevők aránya)

(A zárójeles példák szemléltetők, nem a tárgy anyagából valók.)

### Az indikátorok tulajdonságai: SMART

A célok és a mutatók kapcsolatában a tárgy a **SMART** követelményeket írja elő (Szilágyi, é. n., „Folyamatok mérése”):

| Betű | Tulajdonság | Jelentés |
|---|---|---|
| **S** | Specific – specifikus | mennyiség és minőség tekintetében pontosan meghatározott |
| **M** | Measurable – mérhető | objektív módon mérhető |
| **A** | Achievable – teljesíthető | reálisan elérhető célértékhez kötött |
| **R** | Relevant – releváns | **releváns, szelektív, független** – a céllal összefügg, kiválasztja a lényeges információt, és nem fedi át más mutatóval |
| **T** | Time-based – időhöz kötött | meghatározott időszakra vagy határidőre vonatkozik |

A mérés **megbízhatóságához** a mérőeszközöknek is meg kell felelniük. A tárgy kiegészítő anyaga szerint a mérőeszköz jellemzői: **pontosság, linearitás, ismételhetőség, reprodukálhatóság, stabilitás és mérőeszköz-képesség** (a mérőeszköz ingadozása a folyamat ingadozásának 10–15%-a); általános szabály, hogy a mérőeszköz pontossága háromszor akkora legyen, mint az eredménytől elvárt pontosság; a mérési eredményeknek pedig **kalibrálással visszavezethetőknek** kell lenniük az országos etalonra (Szilágyi, é. n., „Mérés és ellenőrzés. Kalibrálás, hitelesítés”).

### Az indikátorrendszer kialakításának szempontjai

A tárgy diasora alapján az indikátorrendszer kialakításának logikája (Szilágyi, é. n., „Folyamatok mérése”, „Folyamatszemlélet, BPM-életciklus”, „6 lépéses folyamatfejlesztés”):

```mermaid
flowchart TD
    A("<b>1. Kiindulás a vevőből</b><br/>igények, elvárások, követelmények"):::narancs
    B("<b>2. Célok meghatározása</b><br/>a folyamat céljai a vevői követelményekből"):::lilaH
    C("<b>3. Mindhárom szint lefedése</b><br/>folyamat- · eredmény- · hatásindikátorok"):::kek
    D("<b>4. SMART mutatók kiválasztása</b><br/>célérték, mérési mód, időszak, felelős"):::kek
    E("<b>5. Adatgyűjtés és mérés</b><br/>adatgyűjtő rendszer, megbízható mérőeszközök"):::zold
    F("<b>6. Értékelés és visszacsatolás</b><br/>eltérések okai, fejlesztés (PDCA)"):::zold
    A --> B --> C --> D --> E --> F
    F -.->|"új célok"| B

    classDef kek     fill:#e3f2fd,stroke:#1565c0,stroke-width:2px,color:#0d47a1,rx:10,ry:10;
    classDef zold    fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px,color:#1b5e20,rx:10,ry:10;
    classDef narancs fill:#fff3e0,stroke:#ef6c00,stroke-width:2px,color:#e65100,rx:10,ry:10;
    classDef lilaH   fill:#f3e5f5,stroke:#7b1fa2,stroke-width:3px,color:#4a148c,rx:10,ry:10;
    linkStyle default stroke:#546e7a,stroke-width:2px;
```

1. **A célokból kell kiindulni.** A diasor a „célok és mutatók (indikátorok) kapcsolatát” állítja a középpontba: minden mutató egy célhoz tartozik, a célok pedig a vevői követelményekből származnak.
2. **Mindhárom mérési szintet le kell fedni.** Egy jó indikátorrendszer folyamat-, eredmény- és hatásindikátort is tartalmaz – csak így látszik, hol romlik el a lánc (a folyamaton, a kimeneten vagy a vevőnél). A hatásosságot csak az átadás után lehet mérni, ezért ehhez külön adatgyűjtés (elégedettségmérés, kérdőív, interjú) kell.
3. **SMART tulajdonságok.** Minden mutató legyen specifikus, mérhető, teljesíthető, releváns (szelektív, független) és időhöz kötött.
4. **Kevés, de lényeges mutató.** A „szelektív, független” követelményből következik, hogy a rendszer ne legyen redundáns: minden mutató új információt adjon.
5. **A mérést meg kell tervezni.** A hatékonyság mérésének első lépése az **adatgyűjtő rendszerek tervezése**, a folyamat költség-, idő- és erőforrás-értékeinek elemzése, új hatékonysági célok és mérési lehetőségek kijelölése; a teljesítmény mérésénél a vevői elégedettséget, a termékjellemzőket, az output-paramétereket és a **minőségköltségeket** kell mérni (Szilágyi, é. n., „6 lépéses folyamatfejlesztés”).
6. **A folyamat KPI-jait már a tervezéskor** meg kell határozni, a BPM-életciklus tervezési szakaszában (Szilágyi, é. n., „Folyamatszemlélet, BPM-életciklus”).
7. **Megbízható mérés:** megfelelő pontosságú, kalibrált mérőeszközök (lásd fent).
8. **Visszacsatolás:** a mérés célja a fejlesztés – a „háromszintű folyamatmérés” a 6 lépéses folyamatfejlesztés 3. (a teljesítmény mérése) és 4. (a miértek megértése) lépésének kifejezett módszere (Szilágyi, é. n., „6 lépéses folyamatfejlesztés”).

### Mintapélda: indikátorrendszer egy belső folyamatra (szemléltető, saját példa)

Folyamat: **termékminták előkészítése vizsgálatra** (fejlesztési részleg → belső vevő: vizsgálólabor).

| Szint | Cél | Indikátor (SMART) |
|---|---|---|
| Hatékonyság | erőforrás-takarékos előkészítés | átlagos előkészítési idő mintánként ≤ 2 munkaóra, havi átlagban |
| Eredményesség | követelménynek megfelelő minta | a labor által elsőre elfogadott minták aránya ≥ 95%, negyedévente |
| Hatásosság | elégedett belső vevő | a labor elégedettsége ≥ 4,5 / 5 a negyedéves belső felmérésen |

---

### Várható vizsgáztatói kérdések

1. **Mi a három mérési szint, és hol mérünk?** — Hatékonyság (a folyamaton belül, erőforrás-felhasználás a minimumhoz képest), eredményesség (a kimeneten, a követelményekhez képest), hatásosság (a vevőnél, elégedettség, csak átadás után) (Szilágyi, é. n., „Folyamatok mérése”).
2. **Lehet egy folyamat eredményes, de nem hatásos?** — Igen: ha a kimenet megfelel a követelményeknek, de a vevő mégsem elégedett, mert a követelmények nem fedték le az elvárásait vagy a látens igényeit.
3. **Milyen tulajdonságokkal kell rendelkeznie egy indikátornak?** — SMART: specifikus, mérhető, teljesíthető, releváns (szelektív, független), időhöz kötött (Szilágyi, é. n., „Folyamatok mérése”).
4. **Milyen indikátortípusokat ismer?** — Folyamat-, eredmény- és hatásindikátorokat (Szilágyi, é. n., „Folyamatok mérése”).
5. **Mondjon példát mindhárom szintre!** — Az utazás példája: fogyasztás (hatékonyság), időben odaértünk-e (eredményesség), kényelmes volt-e (hatásosság) (Szilágyi, é. n., „Folyamatok mérése”).
6. **Milyen követelmények vonatkoznak a mérőeszközre?** — Pontosság, linearitás, ismételhetőség, reprodukálhatóság, stabilitás, mérőeszköz-képesség, valamint a kalibrálással biztosított visszavezethetőség (Szilágyi, é. n., „Mérés és ellenőrzés. Kalibrálás, hitelesítés”).

---

## Irodalom

* Szilágyi, Gy. A. (é. n.). *Folyamatmenedzsment és minőségbiztosítás (GMEFM2MBLF)* [E-learning diasorok és kiegészítő anyagok: „Folyamatok mérése”, „Folyamatszemlélet, BPM-életciklus”, „6 lépéses folyamatfejlesztés”, „Mérés és ellenőrzés. Kalibrálás, hitelesítés”]. Óbudai Egyetem, Keleti Károly Gazdasági Kar.
* Tenner, A. R., & DeToro, I. J. (1998). *BPR – vállalati folyamatok újraformálása*. Műszaki Könyvkiadó. [a tárgy anyagán keresztül hivatkozva]
