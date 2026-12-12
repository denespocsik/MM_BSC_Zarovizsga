## P18 – A portfóliómenedzsment végrehajtási folyamata (Aligning Process Group), monitoring és kontrolling

### Beszerzendő anyagok

| Szerző | Mű | Jelleg | Indoklás / érintett rész |
|---|---|---|---|
| Project Management Institute | *The Standard for Portfolio Management*, 3rd ed. (2013), „Aligning Process Group” | a tárgy forrása | A tárgy ábrája (Aligning Process Group) a szabvány 3. kiadásának folyamatcsoport-modelljéből származik; a lépések bemenetei és kimenetei itt ellenőrizhetők. |
| — | A 9. modul e-learning videói, esettanulmányai | előadás | A tárgy pontozási modelljeit (Company B, Company E) diasorok mutatják; a videók szövegét nem lehetett feldolgozni. |

**Tétel:** A portfóliómenedzsment végrehajtási folyamata (Aligning Process Group), monitoring és kontrolling: Mutassa be részletesen a portfóliómenedzsment végrehajtási (Aligning Process Group) folyamatának lépéseit! Fejtse ki az azonosítás, kategorizálás, értékelés, kiválasztás, priorizálás, kiegyensúlyozás és engedélyezés tartalmát! Ismertesse a monitoring és kontrolling szerepét, különös tekintettel az időszakos jelentéstételre és a stratégiai változások kezelésére!

---

### Kiindulópont: hol van az Aligning Process Group?

A portfóliómenedzsment folyamata a **stratégiai tervezéssel** indul (portfólióstratégiai terv, charter, roadmap – lásd P17). Ezt követi a **végrehajtási (kivitelezési) fázis**, amelyet a tárgy ábrája **Aligning Process Group**-ként, lépésről lépésre mutat be. Ez a folyamat lehetővé teszi, hogy a szervezet **értékelje az összes projektet és folyamatot, és csak azokat válassza ki, amelyek a legnagyobb értéket nyújtják és a legjobban illeszkednek az üzleti célokhoz** (Dobos, é. n., 9. modul).

A stratégiai tervezést követő folyamatban döntés születik arról, hogy **mely elemeket kezeljék a portfólióban, milyen kategóriákba sorolják őket, milyen mérőszámok alapján értékeljék, és hogyan válasszák ki vagy utasítsák el** őket. Ennek eredményeként létrejönnek a stratégiai célokra vonatkozó információk, a portfólióelemek értékelésének és kezelésének működési szabályai, valamint egy **strukturált, egyeztetett módszertan** az elemek bemutatására és osztályozására (Dobos, é. n., 9. modul).

```mermaid
flowchart TD
    ST("<b>Stratégiai terv, charter, roadmap</b><br/>(P17)"):::lilaH
    subgraph AL ["Aligning Process Group – a portfólió összehangolása"]
        direction TB
        A1("<b>1. Azonosítás</b> · Identification"):::kek
        A2("<b>2. Kategorizálás</b> · Categorization"):::kek
        A3("<b>3. Értékelés</b> · Evaluation"):::kek
        A4("<b>4. Kiválasztás</b> · Selection"):::zold
        A5("<b>5. Priorizálás</b> · Prioritization"):::zold
        A6("<b>6. Kiegyensúlyozás</b> · Portfolio balancing"):::zold
        A7("<b>7. Engedélyezés</b> · Authorization"):::narancs
        A1 --> A2 --> A3 --> A4 --> A5 --> A6 --> A7
    end
    MC("<b>Monitoring és kontrolling</b><br/>időszakos jelentéstétel és felülvizsgálat ·<br/>stratégiai változások kezelése"):::piros
    ST --> A1
    A7 --> MC
    MC -.->|"kis változás: újrakiegyensúlyozás"| A6
    MC -.->|"jelentős változás: a stratégiai terv módosítása"| ST

    classDef kek     fill:#e3f2fd,stroke:#1565c0,stroke-width:2px,color:#0d47a1,rx:10,ry:10;
    classDef zold    fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px,color:#1b5e20,rx:10,ry:10;
    classDef narancs fill:#fff3e0,stroke:#ef6c00,stroke-width:2px,color:#e65100,rx:10,ry:10;
    classDef piros   fill:#ffebee,stroke:#c62828,stroke-width:2px,color:#b71c1c,rx:10,ry:10;
    classDef lilaH   fill:#f3e5f5,stroke:#7b1fa2,stroke-width:3px,color:#4a148c,rx:10,ry:10;
    style AL fill:#f7f9fa,stroke:#b0bec5,stroke-width:1.5px,color:#546e7a;
    linkStyle default stroke:#546e7a,stroke-width:2px;
```

### A hét lépés részletesen

**1. Azonosítás (Identification)**

**Célja:** naprakész (up-to-date) lista készítése a meglévő és az új portfólióelemekkel kapcsolatos fontos információkról (Dobos, é. n., 9. modul).

Tevékenységei:
* a meglévő elemek és az új komponensjavaslatok **összehasonlítása előre definiált szempontok** alapján;
* az előre meghatározott definícióba **nem illeszkedő komponensek elutasítása**;
* a beazonosított komponensek **osztályozása komponenscsoportokba** (projekt, program, portfólió).

**2. Kategorizálás (Categorization)**

**Célja:** az azonosított komponenseket olyan **releváns üzleti csoportokba** rendezni, amelyekre **közös döntési kritériumok** alkalmazhatók az értékelés, a kiválasztás, a rangsorolás és a kiegyensúlyozás során (Dobos, é. n., 9. modul).

Tevékenységei:
* a **stratégiailag fontos kategóriák** meghatározása a stratégiai terv alapján;
* a komponensek összevetése a kategorizálási kritériumokkal;
* a komponensek hozzárendelése a kategóriákhoz, így **egy csoporton belül azonos a cél és ugyanazon az alapon mérhetők**.

Tipikus kategóriák: innováció, költségmegtakarítás, növekedés, karbantartás és működés (Dobos, é. n., 9. modul); a tárgy esettanulmányában a „szabályozási, karbantartási, stay-in-business”, a „termékfejlesztési” és az „új termék” kategória (Dobos, é. n., 10. modul, Company E).

**3. Értékelés (Evaluation)**

**Célja:** az értékelési szempontok meghatározása és a komponensek értékelése (Dobos, é. n., 9. modul).

Tevékenységei:
* az elemek értékelése **súlyozott kulcskritériumokat tartalmazó pontozási modellel**;
* **grafikus ábrázolások** készítése a kiválasztási döntés megkönnyítésére;
* **ajánlások** megfogalmazása a kiválasztáshoz.

**A tárgy pontozási példái** (Dobos, é. n., 10. modul, esettanulmányok):
* *Company B (szoftverfejlesztő):* stratégiai illeszkedés, a kulcskompetenciák kihasználása, pénzügyi előrejelzés, piaci vonzerő, szinergia más projektekkel. A stratégiai illeszkedés pontozása: egy kritériumnak felel meg – 1 pont, kettőnek – 5 pont, háromnak vagy többnek – 10 pont.
* *Company E (élelmiszer-csomagoló):* stratégiai illeszkedés, piacra jutási idő, piaci vonzerő, műszaki megvalósíthatóság, versenyelőny, illeszkedés a meglévő ellátási lánchoz.

A kiválasztás ma már nem kizárólag pénzügyi kérdés: a pénzügyi jellemzők mellett a **stratégiai fontosság**, a projektből szerezhető **tanulás és kompetencianövekedés**, valamint a **stakeholderek elfogadása** is szempont, egy értékteremtő projekt pedig etikai okból vagy erőforráshiány miatt is elvethető (Dobos, é. n., 8. modul).

**4. Kiválasztás (Selection)**

**Célja:** az értékelés ajánlásai és a **szervezet erőforrás-kapacitása** alapján a portfólióelemek **szűkített listájának (short list)** elkészítése (Dobos, é. n., 9. modul).

* Az **értékelés** meghatározza az elemek **értékét**, a **kapacitás** pedig azt, hogy **hány elemet engedélyezhet** végül a szervezet.
* Erőforrás lehet belső vagy külső emberi erőforrás, pénzügyi erőforrás, berendezés és egyéb eszköz.
* Eredménye: **a rendelkezésre álló kapacitások mellett a legnagyobb értéket képviselő komponensek listája**.

Itt kapcsolódik a folyamathoz a **kapacitás- és képességmenedzsment** (P20): a kiválasztás határa nem az ötletek száma, hanem a szervezet kapacitása.

**5. Priorizálás (Prioritization)**

**Célja:** a portfólióelemek **rangsorolása** a megállapított kritériumok szerint (Dobos, é. n., 9. modul):

* **stratégiai vagy finanszírozási kategóriák** szerint (innováció, költségmegtakarítás, növekedés, karbantartás és működés);
* **befektetési időkeret** szerint (rövid, közép- és hosszú táv);
* **kockázat–megtérülés profil** szerint;
* **szervezeti fókusz** szerint (ügyfél, beszállító, belső folyamat).

Ezek a szempontok kellenek a portfólió **validálásához és kiegyensúlyozásához**.

**6. Kiegyensúlyozás (Portfolio balancing)**

**Célja:** a **legnagyobb potenciállal rendelkező portfóliómix** kiválasztása, hogy az elemek **együttesen** támogassák a stratégiai célokat (Dobos, é. n., 9. modul).

Tevékenységei:
* az előzetesen kiválasztott, rangsorolt, engedélyezett **új komponensek hozzáadása**;
* a felülvizsgálat alapján **nem engedélyezett elemek azonosítása**;
* a felfüggesztendő, újrapriorizálásra javasolt vagy megszüntetendő **komponensek törlése**.

A kiegyensúlyozás lényege, hogy nem az egyenként legjobb projekteket, hanem **a legjobb együttest** választják. Eszközei a tárgy esettanulmányában: a **„kockázat vs. megtérülés” buborékdiagram** és az **erőforrás-vödrök** (pl. 20% szabályozási és fenntartási, 40% termékfejlesztési, 40% új termék projekt) „top-down, bottom-up” összehangolással (Dobos, é. n., 10. modul, Company E).

**7. Engedélyezés (Authorization)**

**Célja:** a kiegyensúlyozás eredményeinek **hivatalos kommunikálása** és a kiválasztott elemekhez szükséges **pénzügyi és emberi erőforrások hivatalos hozzárendelése** (Dobos, é. n., 9. modul).

Teendők:
* a kiegyensúlyozási döntések közlése a kulcsfontosságú stakeholderekkel – **a be nem vont elemek esetében is**;
* a kiválasztott komponensek **engedélyezése, inaktiválása vagy megszüntetése**;
* az inaktív és megszüntetett elemek **költségvetésének és erőforrásainak átcsoportosítása**;
* pénzügyi és emberi erőforrások hozzárendelése a kiválasztott elemekhez;
* minden elemnél az **elvárt eredmények kommunikálása** (felülvizsgálati ciklusok, idővonal, teljesítménymutatók).

### Összefoglaló táblázat

| Lépés | Kérdés | Kimenet |
|---|---|---|
| Azonosítás | Mi tartozik egyáltalán a portfólióba? | naprakész elemlista, osztályozva (projekt / program / portfólió) |
| Kategorizálás | Mely elemek mérhetők közös alapon? | stratégiai kategóriák és besorolás |
| Értékelés | Mennyit ér az egyes elem? | pontszámok, grafikonok, ajánlások |
| Kiválasztás | Mi fér bele a kapacitásba? | short list |
| Priorizálás | Milyen sorrendben? | rangsor kategóriák, időkeret, kockázat–megtérülés, fókusz szerint |
| Kiegyensúlyozás | Melyik együttes a legjobb? | optimális portfóliómix |
| Engedélyezés | Ki kap erőforrást, és mi az elvárás? | hivatalos döntés, erőforrás-allokáció, kommunikáció |

### Monitoring és kontrolling

A nyomon követés és ellenőrzés célja **annak megértése, mikor kell változtatni a portfólión vagy a portfóliómenedzsment-folyamatokon**; magában foglalja a változtatások kivitelezését, **dokumentálását és kommunikációját** is (Dobos, é. n., 9. modul). A tárgy ábrája a monitoring és kontrolling folyamatokat külön színnel jelöli – ezek az Aligning-lépésekkel párhuzamosan, folyamatosan működnek.

**1. Időszakos jelentéstétel és felülvizsgálat**

* **Célja:** a teljesítménymutatók alapján, **előre meghatározott gyakorisággal** beszámolók készüljenek arról, hogy a portfólió **igazodik-e az üzleti stratégiához**, és **elég hatékony-e az erőforrás-felhasználás** (Dobos, é. n., 9. modul).
* A felülvizsgálati ciklust a szervezet **előre rögzíti**, és esedékességkor **az összes elemet érinti**.
* **A felülvizsgálat valódi célja**, hogy a portfólió **csak olyan elemeket tartalmazzon, amelyek támogatják a stratégiai célokat**. A teljesítmény és a stratégiai összhang alapján születik döntés új elemek felvételéről vagy meglévők eltávolításáról.
* A portfólió állapotát rendszeres **állapotjelentésekkel** követik, amelyek alapja a tervezéskor meghatározott teljesítménymutató (Dobos, é. n., 8. modul); a portfóliómenedzser olyan mutatókat használ, mint a **nettó jelenérték (NPV), a megtérülés (ROI) és a belső megtérülési ráta (IRR)** (Dobos, é. n., 8. modul).
* A projektmenedzserek **teljesítménymutatói** alapján dől el, mely projekteket kell folytatni, módosítani, felfüggeszteni vagy megszüntetni (Dobos, é. n., 8. modul).

**2. A stratégiai változások kezelése**

* Ha a felülvizsgálat megállapítja, hogy **változtatásra van szükség, a stratégiai tervet módosítani kell** (Dobos, é. n., 9. modul).
* **A stratégiai terv kismértékű módosításai** gyakran **nem igényelnek** változtatást a portfólióban.
* **A jelentős stratégiai változások** új stratégiai irányt eredményeznek, amely hat a portfólióra: **a stratégia változása befolyásolja az elemek kategorizálását, ami megköveteli a portfólió kiegyensúlyozását** – vagyis az Aligning-folyamat részben újra lefut.
* A változáskezelés részleteit – a jelenlegi és jövőbeli állapot összevetését, a stakeholder-elemzést, a charter, a roadmap és a terv frissítését – a P17 tétel mutatja be.

```mermaid
flowchart LR
    R("<b>Időszakos felülvizsgálat</b><br/>KPI-k, NPV, ROI, IRR"):::kek
    Q{"Változtatás<br/>szükséges?"}:::szurke
    N("<b>Nem</b><br/>folytatás, jelentés"):::zold
    K("<b>Kis módosítás</b><br/>elemek módosítása,<br/>újrakiegyensúlyozás"):::narancs
    J("<b>Jelentős stratégiai változás</b><br/>stratégiai terv módosítása →<br/>újrakategorizálás → kiegyensúlyozás"):::piros
    R --> Q
    Q -->|"nem"| N
    Q -->|"kicsi"| K
    Q -->|"jelentős"| J

    classDef kek     fill:#e3f2fd,stroke:#1565c0,stroke-width:2px,color:#0d47a1,rx:10,ry:10;
    classDef zold    fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px,color:#1b5e20,rx:10,ry:10;
    classDef narancs fill:#fff3e0,stroke:#ef6c00,stroke-width:2px,color:#e65100,rx:10,ry:10;
    classDef piros   fill:#ffebee,stroke:#c62828,stroke-width:2px,color:#b71c1c,rx:10,ry:10;
    classDef szurke  fill:#f7f9fa,stroke:#90a4ae,stroke-width:2px,color:#37474f;
    linkStyle default stroke:#546e7a,stroke-width:2px;
```

**A gyakorlati buktató:** az „év eleji priorizálás és egyszeri PPM-folyamat” – a portfóliót egyszer, előre megtervezik, holott a monitoring és a felülvizsgálat lényege a **folyamatos, gördülő** újratervezés (Dobos, é. n., 12. modul).

---

### Várható vizsgáztatói kérdések

1. **Sorolja fel az Aligning Process Group lépéseit!** — Azonosítás, kategorizálás, értékelés, kiválasztás, priorizálás, kiegyensúlyozás, engedélyezés (Dobos, é. n., 9. modul).
2. **Mi a különbség a kiválasztás és a priorizálás között?** — A kiválasztás az érték és a kapacitás alapján elkészíti a short listet; a priorizálás ezt rangsorolja kategóriák, időkeret, kockázat–megtérülés profil és szervezeti fókusz szerint (Dobos, é. n., 9. modul).
3. **Miért kell kategorizálni?** — Hogy az egy csoportba tartozó, azonos célú elemekre közös döntési kritériumokat lehessen alkalmazni (Dobos, é. n., 9. modul).
4. **Mi a kiegyensúlyozás lényege?** — Nem az egyenként legjobb elemeket, hanem a legnagyobb potenciálú portfóliómixet választani, amely együttesen támogatja a stratégiát; eszköze pl. a kockázat–megtérülés buborékdiagram (Dobos, é. n., 9. és 10. modul).
5. **Mi történik az engedélyezés során?** — A döntéseket hivatalosan kommunikálják, a kiválasztott elemekhez pénzügyi és emberi erőforrást rendelnek, a kimaradt elemek erőforrásait átcsoportosítják (Dobos, é. n., 9. modul).
6. **Mi az időszakos felülvizsgálat célja, és mi történik stratégiai változáskor?** — Hogy a portfólió csak a stratégiát támogató elemeket tartalmazza; jelentős stratégiai változáskor módosul a stratégiai terv, újrakategorizálják az elemeket és újra kiegyensúlyozzák a portfóliót (Dobos, é. n., 9. modul).

---

## Irodalom

* Dobos, O. (é. n.). *Program és portfólió menedzsment (GKEPP2MBNF)* [Előadásanyagok, e-learning diasorok és esettanulmányok, 8–10. és 12. modul]. Óbudai Egyetem, Keleti Károly Gazdasági Kar.
* Project Management Institute (2013). *The standard for portfolio management* (3rd ed.). PMI. [a tárgy anyagán keresztül hivatkozva]
