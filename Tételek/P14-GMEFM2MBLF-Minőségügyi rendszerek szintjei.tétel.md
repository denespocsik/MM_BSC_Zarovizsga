## P14 – A különböző szintű minőségügyi rendszerek összehasonlítása

### Beszerzendő anyagok

| Szerző | Mű | Jelleg | Indoklás / érintett rész |
|---|---|---|---|
| Turcsányi K. | *Minőségelmélet és -módszertan* (Nemzeti Közszolgálati és Tankönyv Kiadó), 28–47. o. | ajánlott irodalom | A tárgy a minőségügyi rendszerek fejlődéséhez erre utal; itt ellenőrizhető, hogyan viszonyul a „minőségirányítás” a minőségbiztosítás és a minőségmenedzsment szintjéhez. |
| MSZ EN ISO 9000:2015 | *Minőségirányítási rendszerek. Alapok és szótár* | szabvány | A minőségirányítás és a minőségbiztosítás hivatalos fogalmai. |

**Tétel:** Mutassa be a különböző szintű minőségügyi rendszereket: minőségellenőrzés; minőségbiztosítás; minőségirányítás; minőségmenedzsment. Hasonlítsa össze azokat az alábbi szempontok alapján: mi a rendszer célja?; mi a jellemző ellenőrzési módszer?; mire fókuszál a rendszer?; mit eredményez a rendszer megfelelő működése?; a szervezet mely részeit érinti közvetlenül a rendszer működése?

---

### Fogalmi megjegyzés a szintekről

A tárgy diasora a minőségügyi rendszerek fejlődését **négy egymásra épülő szinttel** mutatja: **minőségellenőrzés → minőségszabályozás → minőségbiztosítás (irányítás) → minőségmenedzsment** (Szilágyi, é. n., „Minőségügyi rendszerek”). A diasor a „minőségirányítást” a minőségbiztosítással egy szinten, zárójelben szerepelteti. A tétel négy fogalma tehát így feleltethető meg a tárgy szintjeinek:

| A tétel fogalma | A tárgy szintje |
|---|---|
| minőségellenőrzés | minőség-ellenőrzés |
| *(a tételben nem szerepel)* | minőség-szabályozás |
| minőségbiztosítás | minőség-biztosítás |
| minőségirányítás | minőség-biztosítás (irányítás) – az ISO 9001 szerinti minőségirányítási rendszer |
| minőségmenedzsment | minőség-menedzsment |

**Javaslat a vizsgára:** érdemes a tárgy négy szintjét bemutatni, és megjegyezni, hogy a minőségirányítás a szabványos (ISO 9001) rendszert jelöli, amely a minőségbiztosítás szintjén áll; a minőségszabályozást pedig az ellenőrzés és a biztosítás közötti átmeneti szintként kell említeni.

**A minőségirányítás tágabb, szabványos fogalma.** A tárgy szakkifejezései szerint a **minőségirányítás** az általános irányítási feladatkörök minden olyan tevékenysége, amely meghatározza a minőségpolitikát, a minőségcélokat és a feladatköröket, és a minőségügyi rendszeren belül megvalósítja azokat a **minőségtervezés, a minőségszabályozás, a minőségbiztosítás és a minőségfejlesztés** eszközeivel (Szilágyi, é. n., „A minőség fogalma” – Lean menedzsment előadás). Ebben az értelemben a minőségirányítás **gyűjtőfogalom**, amely a szabályozást és a biztosítást is magában foglalja.

### A szintek fejlődése

```mermaid
flowchart BT
    E("<b>MINŐSÉG-ELLENŐRZÉS</b><br/>QC – a hibás végtermék kiszűrése"):::piros
    SZ("<b>MINŐSÉG-SZABÁLYOZÁS</b><br/>SQC/SPC – a folyamathiba megelőzése"):::narancs
    B("<b>MINŐSÉG-BIZTOSÍTÁS (IRÁNYÍTÁS)</b><br/>QA, ISO 9001 – a rendszerhiba megelőzése"):::kek
    M("<b>MINŐSÉG-MENEDZSMENT</b><br/>TQM – a vevői elégedettség növelése"):::zold
    E --> SZ --> B --> M

    classDef kek     fill:#e3f2fd,stroke:#1565c0,stroke-width:2px,color:#0d47a1,rx:10,ry:10;
    classDef zold    fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px,color:#1b5e20,rx:10,ry:10;
    classDef narancs fill:#fff3e0,stroke:#ef6c00,stroke-width:2px,color:#e65100,rx:10,ry:10;
    classDef piros   fill:#ffebee,stroke:#c62828,stroke-width:2px,color:#b71c1c,rx:10,ry:10;
    linkStyle default stroke:#546e7a,stroke-width:2px;
```

Történetileg: a XIX. század végén **mindendarabos minőség-ellenőrzés** (QC) a hibás termék kiszűrésére; a tömegtermelés miatt **mintavételes** ellenőrzés és **statisztikai minőség-ellenőrzés (SQC)**, majd **statisztikai folyamatszabályozás (SPC)** és **szabályozási körök**; ebből lett a teljes körű minőségszabályozás, majd a **minőségbiztosítás** (QA, célja a **bizalomkeltés**) és a minőségügyi rendszer; végül a **TQM** és az integrált irányítási rendszerek (IMS) (Szilágyi, é. n., „A minőség fogalma” – Lean menedzsment előadás). A hadiipari szabványok (MIL-Q-9858, AQAP), a BS 5750 (1979) után az **ISO 9000** szabványcsalád első tagjai 1987-ben léptek életbe, 1994-ben és 2000-ben módosították őket, nagyobb hangsúlyt adva a megelőzésnek.

### Az egyes szintek bemutatása

**1. Minőség-ellenőrzés.** A **végtermék** ellenőrzésére, minősítésére fókuszál; a feladatot önálló, független minőségellenőrök, a felelősséget egy **önálló minőség-ellenőrzési osztály** viseli. A termelés és a minőség felelősei között **érdekellentét** keletkezik; a felső vezetés eltávolodik a minőségtől, kevés és késve érkező információt kap. Módszere a szabványosítás és a mérés, de ezek a hibát vagy a hibás személyt csak **a folyamat végén** azonosítják; mivel **nincs folyamatközi visszacsatolás, a minőség-ellenőrzés nem biztosítja a fejlődést** (Szilágyi, é. n., „A minőségügyi rendszerek fejlődése”).

**2. Minőség-szabályozás.** A **tömegtermelés** megindulásával alakult ki; a matematikai statisztikai elveken alapuló ellenőrzés került előtérbe. Már nem csak a végterméket ellenőrzik, hanem **kézben akarják tartani a folyamatot**, és **visszacsatolásokat** építenek be – minden ellenőrzés és visszacsatolás egy szabályozási kör. A valószínűségelméleti módszerek miatt nem kell minden darabot vizsgálni: a mintából következtetnek a sokaságra. A minőségért a **termelő részlegek** felelnek (Szilágyi, é. n., „A minőségügyi rendszerek fejlődése”).

**3. Minőség-biztosítás (minőségirányítás).** Magasabb szint, mert nem csak a gyártásra, hanem **a szervezet valamennyi folyamatára** kiterjed; vállalati szinten minden folyamatot bevonnak és szabályoznak, a fókuszban a külső és belső vevői igények állnak. Középpontjában **a teljes rendszer szabályozottságának megteremtése és működési optimumának elérése** áll (Szilágyi, é. n., „A minőségügyi rendszerek fejlődése”). A szakkifejezések szerint a minőségbiztosítás a minőségügyi rendszerben alkalmazott, szükség esetén igazolt minden tervezett és módszeres tevékenység, amely **bizalmat kelt** arra, hogy a követelmények teljesülnek (Szilágyi, é. n., „A minőség fogalma” – Lean menedzsment előadás). Működését **auditokkal** ellenőrzik, alapja jellemzően az **ISO 9001** szabvány szerinti minőségirányítási rendszer.

**4. Minőség-menedzsment.** A **TQM** szemlélete hatja át: a teljes szervezet működésére, nemcsak a folyamatokra, hanem **a vezetésre és az erőforrásokra** is kiterjed. Célja a **teljes és folyamatos vevői elégedettség** és a szervezet **folyamatos fejlesztése a partneri visszajelzések alapján**. Célja nem egy szabványnak való megfelelés, hanem **a teljes szervezetet meghatározó minőségszemlélet** létrehozása – ha a tevékenység miatt szabványnak is meg kell felelni, a rendszer azt is magában foglalja (Szilágyi, é. n., „A minőségügyi rendszerek fejlődése”).

### Összehasonlítás a tétel szempontjai szerint

| Szempont | Minőség-ellenőrzés | Minőség-szabályozás | Minőség-biztosítás (irányítás) | Minőség-menedzsment |
|---|---|---|---|---|
| **Mi a célja?** | a **hibás végtermék kiszűrése** | a **folyamathiba megelőzése** | a **rendszerhiba megelőzése** | a **vevői elégedettség növelése** |
| **Jellemző ellenőrzési módszer** | **mérés és összehasonlítás** az előírt értékekkel | **statisztikai módszerek, visszacsatolások** | **audit alapú** ellenőrzés | **önértékelés alapú** fejlesztés |
| **Mire fókuszál?** | az egyes **emberekre, gépekre** | a **termelő folyamatokra** | a **teljes szervezetre** | a **vevőre** |
| **Mit eredményez megfelelő működése?** | a hibás termék kiadásának megelőzése | **stabil folyamatműködés** | **stabil rendszerműködés** | **folyamatos vevői elégedettség** |
| **Kit érint közvetlenül? (felelős)** | a **minőség-ellenőrzési részleget** | a **termelésben érintett részlegeket** | **minden részleget** | a **teljes szervezetet és minden partnerét** |
| **Jellemző** | folyamat utáni ellenőrzés | folyamatszabályozás | rendszerszintű szabályozás | integrált minőségügyi rendszer |

(Szilágyi, é. n., „Minőségügyi rendszerek”)

A Lean menedzsment előadás kiegészítő összevetése (Szilágyi, é. n., „A minőség fogalma” – Lean menedzsment előadás):

| | Ellenőrzés | Szabályozás | Biztosítás | Menedzsment |
|---|---|---|---|---|
| A tevékenység hangsúlya | homogén termék | homogén termék, kevesebb ellenőrzés mellett | hibamegelőzés | folyamatos piaci versenyképesség |
| A minőség elérésének útja | a problémák azonosítása | a problémák azonosítása | a problémák azonosítása | **szervezeti kultúra** |
| A szakemberek célja | ellenőrzés, minősítés | hibaelhárítás, folyamatjavítás | a minőségügyi rendszer felépítése és működtetése | folyamatos interakció az érintettekkel |
| A minőség megközelítése | „ellenőrzése” | „szabályozása” | minőségügyi „rendszer” | minőségügyi „vezetési” rendszer |
| Módszerek | szabványosítás, mérés | statisztikai módszerek | minőségprojektek, auditok | stratégiai tervezés, oktatás, önértékelés |

### Az összehasonlítás tanulságai

1. **A fókusz kitágul:** a végterméktől (ember, gép) a folyamaton és a teljes szervezeten át a vevőig.
2. **Az ellenőrzésből megelőzés lesz:** a hiba **utólagos kiszűrésétől** a folyamathiba, majd a rendszerhiba **megelőzéséig**, végül a folyamatos **fejlesztésig** jut el a rendszer.
3. **A felelősség szétterül:** egy részlegtől a termelésen és minden részlegen át a teljes szervezetig és a partnerekig.
4. **Az ellenőrzés módszere is változik:** mérés → statisztika → audit → önértékelés (pl. EFQM-modell, amelyet a tematika a TQM-hez kapcsol).
5. **A magasabb szint magában foglalja az alacsonyabbat:** a minőség-menedzsment rendszerben is van végellenőrzés, folyamatszabályozás és auditált rendszer, de ezek egy vevőközpontú, fejlődő szemléletbe illeszkednek.

---

### Várható vizsgáztatói kérdések

1. **Milyen szintjei vannak a minőségügyi rendszereknek?** — Minőség-ellenőrzés, minőség-szabályozás, minőség-biztosítás (irányítás), minőség-menedzsment (Szilágyi, é. n., „Minőségügyi rendszerek”).
2. **Miért nem biztosítja a fejlődést a minőség-ellenőrzés?** — Mert csak a folyamat végén szűri ki a hibát, nincs folyamatközi visszacsatolás, és a hibás személyt keresi, nem az okot (Szilágyi, é. n., „A minőségügyi rendszerek fejlődése”).
3. **Mi a különbség a minőség-szabályozás és a minőség-biztosítás között?** — A szabályozás a termelő folyamatokra, statisztikai módszerekkel, a folyamathiba megelőzésére irányul; a biztosítás a teljes szervezetre, auditokkal, a rendszerhiba megelőzésére (Szilágyi, é. n., „Minőségügyi rendszerek”).
4. **Mire fókuszál a minőség-menedzsment, és mi a módszere?** — A vevőre; önértékelés alapú fejlesztéssel, a teljes szervezet és a partnerek bevonásával (Szilágyi, é. n., „Minőségügyi rendszerek”).
5. **Mi a minőségbiztosítás célja egyetlen szóval?** — A bizalomkeltés: annak igazolása, hogy a szervezet teljesíti a minőségi követelményeket (Szilágyi, é. n., „A minőség fogalma” – Lean menedzsment előadás).
6. **Hogyan viszonyul a minőségirányítás a többi fogalomhoz?** — Tágabb értelemben gyűjtőfogalom (minőségtervezés, -szabályozás, -biztosítás, -fejlesztés); a rendszerek szintjei között az ISO 9001 szerinti minőségirányítási rendszer a minőségbiztosítás szintjén áll (Szilágyi, é. n., „Minőségügyi rendszerek”, „A minőség fogalma”).

---

## Irodalom

* Szilágyi, Gy. A. (é. n.). *Folyamatmenedzsment és minőségbiztosítás (GMEFM2MBLF)* [E-learning diasorok és kiegészítő anyagok: „Minőségügyi rendszerek”, „A minőségügyi rendszerek fejlődése”, valamint „A minőség fogalma” (Lean menedzsment előadás)]. Óbudai Egyetem, Keleti Károly Gazdasági Kar.
* Turcsányi, K. (é. n.). *Minőségelmélet és -módszertan*. Nemzeti Közszolgálati és Tankönyv Kiadó. [a tárgy anyagán keresztül hivatkozva]
