## P15 – A nemmegfelelő termék vagy szolgáltatás kezelése: javítás, helyesbítés, megelőzés

### Beszerzendő anyagok

| Szerző | Mű | Jelleg | Indoklás / érintett rész |
|---|---|---|---|
| MSZ EN ISO 9000:2015 és MSZ EN ISO 9001:2015 | *Minőségirányítási rendszerek – alapok és szótár; követelmények* | szabvány | A három fogalom definícióját a tárgy az ISO 9000:2015-ből idézi; az ISO 9001:2015 10.2 (nemmegfelelőség és helyesbítő intézkedés) és 6.1 (kockázatok és lehetőségek) pontja a gyakorlati követelményeket adja. |
| — | „Javítás, helyesbítés, megelőzés” e-learning videó | előadás | A videó szövegét nem lehetett feldolgozni; azt, hogy az egyes kezelési módok az üzleti folyamatok mely szintjén hatnak, a diasor nem mondja ki, ezért ez a rész a tárgy folyamatmodelljéből és a minőségügyi szintekből levezetett értelmezés. |
| — | FMEA-szakirodalom (pl. AIAG–VDA FMEA kézikönyv, 2019) | szakirodalom | A tematika a 7. hét témájaként nevezi meg az FMEA-t, de a mappában nincs róla anyag. |

**Tétel:** A nemmegfelelő termék vagy szolgáltatás kezelése: javítás; helyesbítés; megelőzés. Mutassa be, hogy a nemmegfelelőség kezelési módjai közül melyiknek mi a célja, mi a jellemző rájuk, és az üzleti folyamatok mely szintjén fejtik ki hatásukat!

---

### A nemmegfelelőség fogalma

A vevői elégedettség az igények, elvárások és követelmények teljesülésén múlik (lásd P13). **Ha egy követelmény nem teljesül, a termék nem megfelelő** (Szilágyi, é. n., „Javítás, helyesbítés, megelőzés”). A **hiba** az ISO 9000:2015 szerint **a szándék szerinti vagy előírt használattal kapcsolatos nemmegfelelőség** – vagyis minden hiba nemmegfelelőség, de nem minden nemmegfelelőség hiba (pl. egy csomagolási előírás be nem tartása nemmegfelelőség, de a használatot nem feltétlenül akadályozza).

Három dolgot tehetünk (Szilágyi, é. n., „Javítás, helyesbítés, megelőzés”, ISO 9000:2015 alapján):

```mermaid
flowchart LR
    NM("<b>NEMMEGFELELŐSÉG</b><br/>egy követelmény nem teljesül"):::piros
    J("<b>JAVÍTÁS</b><br/>a nem megfelelő terméken:<br/>elfogadhatóvá tenni"):::narancs
    H("<b>HELYESBÍTÉS</b><br/>a nemmegfelelőség okán:<br/>kiküszöbölni, ismétlődést megelőzni"):::kek
    M("<b>MEGELŐZÉS</b><br/>a lehetséges nemmegfelelőség okán:<br/>kiküszöbölni, mielőtt bekövetkezne"):::zold
    NM --> J
    NM --> H
    M -.->|"hogy ne is következzen be"| NM

    classDef kek     fill:#e3f2fd,stroke:#1565c0,stroke-width:2px,color:#0d47a1,rx:10,ry:10;
    classDef zold    fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px,color:#1b5e20,rx:10,ry:10;
    classDef narancs fill:#fff3e0,stroke:#ef6c00,stroke-width:2px,color:#e65100,rx:10,ry:10;
    classDef piros   fill:#ffebee,stroke:#c62828,stroke-width:2px,color:#b71c1c,rx:10,ry:10;
    linkStyle default stroke:#546e7a,stroke-width:2px;
```

### A három kezelési mód

**1. Javítás (correction)**

> Tevékenység egy nem megfelelő terméken vagy szolgáltatáson, hogy azt **elfogadhatóvá tegyék a szándék szerinti használatra** (ISO 9000:2015, idézi: Szilágyi, é. n., „Javítás, helyesbítés, megelőzés”).

* **Célja:** az adott, már elkészült nem megfelelő termék vagy szolgáltatás **használhatóvá tétele** (pl. utómunka, átdolgozás, csere, a szolgáltatás megismétlése).
* **Jellemzői:** **utólagos, tüneti** kezelés – a hiba már bekövetkezett, és a javítás csak a következményét szünteti meg, **az okát nem**; ezért a hiba megismétlődhet. Gyors, de költséges (minőségköltség), és a vevői elégedetlenség kezelésének első lépése – a gyors panaszkezelés az elégedetlen vevők 95%-át visszahozhatja (Szilágyi, é. n., „Vevői viselkedések a minőség függvényében”).
* **Hatásszintje:** a **folyamat kimenete**, vagyis a **termék / szolgáltatás** szintje.

**2. Helyesbítés (corrective action)**

> Tevékenység **a nemmegfelelőség okának kiküszöbölésére**, és **az ismétlődés megelőzésére** (ISO 9000:2015, idézi: Szilágyi, é. n., „Javítás, helyesbítés, megelőzés”).

* **Célja:** a **már bekövetkezett** nemmegfelelőség **gyökerének** megszüntetése, hogy **ne ismétlődjön meg**.
* **Jellemzői:** **reaktív, de oki** kezelés – a hiba után indul, de nem a tünetet, hanem az okot kezeli. Alapja az **okfeltárás**: a tárgy módszerei közül az **5W+1H (Kipling-módszer)** – mi történt, ki érintett (*nem a felelős keresése!*), hol, mikor, hogyan, miért –, az **5 miért** gyökérok-elemzés, az **Ishikawa-diagram** és a **Pareto-elemzés** (Szilágyi, é. n., „Javítás, helyesbítés, megelőzés”, „Minőségtechnikák – Ishikawa-diagram”). A minőségirányítási **feljegyzések** fontos információt adnak a helyesbítő és megelőző intézkedésekhez (Szilágyi, é. n., „Minőségügyi dokumentumok”).
* **Hatásszintje:** a **folyamat** szintje – a folyamat tevékenységeit, módszereit, bemeneteit vagy erőforrásait kell megváltoztatni, amelyek a hibát okozták („javítsuk a folyamatot, ne a terméket” – Gerald Shea, idézi: Szilágyi, é. n., „Folyamatszemlélet, BPM-életciklus”).

**A tárgy 5 miért példája** – egy munkavállaló elkésett (Szilágyi, é. n., „Javítás, helyesbítés, megelőzés”):

| Szint | Kérdés | Válasz | Megoldás |
|---|---|---|---|
| 1. | Miért késtél? | Nem indult az autóm. | Holnap behozlak. |
| 2. | Miért nem indult? | Nem volt benne benzin. | Adok benzint. |
| 3. | Miért nincs benzin? | Nincs pénzem benzinre. | Adok pénzt. |
| 4. | Miért nincs pénzed? | Eljátszottam. | Megtiltom, hogy játssz. |
| 5. | Miért játszottad el? | Játékszenvedélyem van. | **Kezeljük a játékszenvedélyt.** |

A példa jól mutatja a különbséget: az első szintek „megoldásai” **javítások** (a tünetet kezelik, a probléma holnap visszatér), csak az ötödik szinten születik **helyesbítés**, amely a gyökérokot szünteti meg.

**3. Megelőzés (preventive action)**

> Tevékenység **egy lehetséges nemmegfelelőség** vagy más lehetséges nem kívánt helyzet **okának kiküszöbölésére** (ISO 9000:2015, idézi: Szilágyi, é. n., „Javítás, helyesbítés, megelőzés”).

* **Célja:** megakadályozni, hogy egy **még be nem következett**, de lehetséges nemmegfelelőség **egyáltalán bekövetkezzen**.
* **Jellemzői:** **proaktív, előretekintő** kezelés; a kockázatok előzetes azonosításán és értékelésén alapul. Eszközei a **kockázatelemzési módszerek**, köztük az **FMEA** (hibamód- és hatáselemzés), amelyet a tematika e témához rendel (Szilágyi, é. n., tantárgyi tematika, 7. hét); továbbá a **PDCA-ciklus** és a folyamatfejlesztés. A legolcsóbb kezelés, mert nem keletkezik selejt és vevői elégedetlenség.
* **Hatásszintje:** a **folyamatrendszer / irányítási rendszer** szintje – a tervezésben, a folyamatok kialakításában és a rendszerszintű szabályozásban hat, sokszor olyan folyamatokra is, ahol még nem volt hiba.

> *Megjegyzés (nem a tárgy anyagából):* az ISO 9001:2015 már nem tartalmaz külön „megelőző intézkedés” fejezetet; helyette a **kockázatalapú gondolkodás** (6.1 pont: kockázatok és lehetőségek kezelése) épül be a teljes rendszerbe – a megelőzés tehát rendszerszintű elvvé vált.

### Összehasonlítás

| Szempont | Javítás | Helyesbítés | Megelőzés |
|---|---|---|---|
| **Mire irányul?** | a nem megfelelő **termékre / szolgáltatásra** | a **bekövetkezett** nemmegfelelőség **okára** | egy **lehetséges** nemmegfelelőség **okára** |
| **Célja** | a termék elfogadhatóvá tétele a szándék szerinti használatra | az ok kiküszöbölése, **az ismétlődés megelőzése** | a nemmegfelelőség **bekövetkezésének** megakadályozása |
| **Időzítés** | utólag | utólag | előre |
| **Jellege** | tüneti, reaktív | oki, reaktív | oki, proaktív |
| **Jellemző eszközök** | utómunka, csere, átdolgozás | 5W+1H, 5 miért, Ishikawa, Pareto | kockázatelemzés, FMEA, PDCA |
| **Hatásszint az üzleti folyamatban** | **kimenet (termék)** | **folyamat** | **folyamatrendszer, irányítási rendszer** |
| **Megfelelő minőségügyi szint** | minőség-ellenőrzés | minőség-szabályozás | minőség-biztosítás / -menedzsment |

Az utolsó sor értelmezés: a három kezelési mód logikája megfelel a minőségügyi rendszerek fejlődésének (P14) – az ellenőrzés a **hibás termék kiszűrésére**, a szabályozás a **folyamathiba**, a biztosítás a **rendszerhiba megelőzésére** irányul (Szilágyi, é. n., „Minőségügyi rendszerek”).

```mermaid
flowchart TB
    subgraph R ["Irányítási rendszer – MEGELŐZÉS (lehetséges okok, kockázatok)"]
        subgraph P ["Folyamat – HELYESBÍTÉS (a bekövetkezett hiba oka)"]
            direction LR
            SZ("Szállító /<br/>bemenet"):::szurke --> T("Tevékenységek,<br/>megvalósítók"):::kek --> K("<b>Kimenet – JAVÍTÁS</b><br/>(a nem megfelelő termék)"):::narancs
        end
    end
    K --> V("Vevő"):::zold

    classDef kek     fill:#e3f2fd,stroke:#1565c0,stroke-width:2px,color:#0d47a1,rx:10,ry:10;
    classDef zold    fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px,color:#1b5e20,rx:10,ry:10;
    classDef narancs fill:#fff3e0,stroke:#ef6c00,stroke-width:2px,color:#e65100,rx:10,ry:10;
    classDef szurke  fill:#f7f9fa,stroke:#90a4ae,stroke-width:2px,color:#37474f,rx:10,ry:10;
    style R fill:#f4fbf5,stroke:#a5d6a7,stroke-width:1.5px,color:#2e7d32;
    style P fill:#f5f9ff,stroke:#90caf9,stroke-width:1.5px,color:#1565c0;
    linkStyle default stroke:#546e7a,stroke-width:2px;
```

### A három mód együttes alkalmazása

A gyakorlatban a három nem alternatíva, hanem **egymásra épülő lépéssor**:

1. **Javítás** – a vevő védelme érdekében a nem megfelelő terméket azonnal elkülönítik, javítják vagy cserélik.
2. **Helyesbítés** – 5W+1H-val leírják az eseményt, 5 miért / Ishikawa segítségével feltárják a gyökérokot, és megváltoztatják a folyamatot.
3. **Megelőzés** – a tanulságot kiterjesztik a hasonló folyamatokra és termékekre, a kockázatelemzést (FMEA) frissítik, hogy máshol se következhessen be.

Ez a sorrend a PDCA-ciklusba illeszkedik: a helyesbítés és a megelőzés a „Check” és „Act” lépésben épül be a folyamatba, a folyamatos fejlesztés részeként.

---

### Várható vizsgáztatói kérdések

1. **Mi a különbség a javítás és a helyesbítés között?** — A javítás a nem megfelelő terméket teszi elfogadhatóvá, az okot nem szünteti meg; a helyesbítés a nemmegfelelőség okát küszöböli ki és megelőzi az ismétlődést (Szilágyi, é. n., „Javítás, helyesbítés, megelőzés”).
2. **Mi a különbség a helyesbítés és a megelőzés között?** — A helyesbítés egy már bekövetkezett, a megelőzés egy lehetséges nemmegfelelőség okát szünteti meg (Szilágyi, é. n., „Javítás, helyesbítés, megelőzés”).
3. **Mi a hiba az ISO 9000:2015 szerint?** — A szándék szerinti vagy előírt használattal kapcsolatos nemmegfelelőség (Szilágyi, é. n., „Javítás, helyesbítés, megelőzés”).
4. **Milyen módszerekkel tárható fel a nemmegfelelőség oka?** — 5W+1H (Kipling-módszer), 5 miért, Ishikawa-diagram, Pareto-elemzés (Szilágyi, é. n., „Javítás, helyesbítés, megelőzés”, „Minőségtechnikák – Ishikawa-diagram”).
5. **Az üzleti folyamat mely szintjén hat az egyes kezelési mód?** — A javítás a kimeneten (terméken), a helyesbítés a folyamaton, a megelőzés a folyamatrendszer, irányítási rendszer szintjén.
6. **Miért fontos az 5W+1H-ban, hogy a „Ki?” nem a felelős keresése?** — Mert a cél az ok feltárása; a folyamatszemlélet a folyamatok, nem az emberek hibáit keresi (Szilágyi, é. n., „Javítás, helyesbítés, megelőzés”, „Folyamatszemlélet, BPM-életciklus”).

---

## Irodalom

* MSZ EN ISO 9000:2015. *Minőségirányítási rendszerek. Alapok és szótár*. Magyar Szabványügyi Testület. [a tárgy anyagán keresztül hivatkozva]
* Szilágyi, Gy. A. (é. n.). *Folyamatmenedzsment és minőségbiztosítás (GMEFM2MBLF)* [E-learning diasorok és kiegészítő anyagok: „Javítás, helyesbítés, megelőzés”, „Minőségtechnikák – Ishikawa-diagram”, „Minőségügyi rendszerek”, „Minőségügyi dokumentumok”, „Folyamatszemlélet, BPM-életciklus”, „Vevői viselkedések a minőség függvényében”, tantárgyi tematika]. Óbudai Egyetem, Keleti Károly Gazdasági Kar.
