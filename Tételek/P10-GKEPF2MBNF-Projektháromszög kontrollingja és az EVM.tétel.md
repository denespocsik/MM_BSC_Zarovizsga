## P10 – A projektháromszög kontrollingja: az EVM módszertan helye és üzenetei

### Beszerzendő anyagok

| Szerző | Mű | Jelleg | Indoklás / érintett rész |
|---|---|---|---|
| Project Management Institute | *PMBOK® Guide*, 6th ed. (2017), 7.4.2.2. fejezet | a jegyzet forrása | A tárgy EVM-kiegészítése ennek a fejezetnek a kivonata; a kivonatban két képlet elírással szerepel (SV és CPI), ezek az eredetiben ellenőrizhetők. |
| Project Management Institute | *The Standard for Earned Value Management* (2019) | szakirodalom | Az EVM teljes módszertana (S-görbe, alaptervezés, előrehaladás-mérési technikák); a jegyzet ezeket nem részletezi. |
| Benz, J. | (2018) – a projekt tíz korlátjáról szóló forrás | a jegyzet forrása | A „háromszög mögötti valós szűkösségek” (10 korlát) ábrája erre épül. |

**Tétel:** A projektháromszög kontrollingja – az EVM módszertan helye és üzenetei a projektek kontrolljában.

---

### A projektháromszög

> A projektháromszög (vasháromszög – *iron triangle*) a projektek szűkösségeit jellemzi, azaz az **idő – költség – eredményesség** hármasságát szemlélteti (Csiszárik-Kocsir, é. n.-b, 1. fej.).

A háromszög **egyenlő szárú**: egyik lábát sem lehet úgy megváltoztatni, hogy a másik kettő ne sérülne. Szárai (Csiszárik-Kocsir, é. n.-b, 1. fej.):

* **Idő** – a projekt ideiglenes, kezdő és befejező időponttal; a határidő elmulasztása bevételkiesést okozhat.
* **Költség** – a humán és pénzügyi erőforrások költségkerete; a projekt költségminimalizálásra törekszik.
* **Eredményesség** (terjedelem/minőség) – mennyiségi (a kibocsátás volumene) és minőségi (az elvárásoknak való megfelelés) dimenzióban.

A szárak fontossági sorrendje projektenként változik (egy meghirdetett megnyitónál az idő, egy egészségügyi műszernél a minőség a döntő). Ezért kulcsfontosságú, hogy a három alaptényezőt (**baseline – alapterv**) már a kezdetkor jól határozzák meg; a jegyzet azt ajánlja, hogy **egy szárat tekintsenek fixnek, a másik kettőt rugalmasnak**, és változás esetén **változtatáskérelemmel** definiálják újra a projektet (Csiszárik-Kocsir, é. n.-b, 1. fej.).

```mermaid
flowchart TD
    T("<b>IDŐ</b><br/>ütemezés-alapterv"):::kek
    C("<b>KÖLTSÉG</b><br/>költségalapterv"):::narancs
    S("<b>EREDMÉNYESSÉG</b><br/>terjedelem-alapterv<br/>(mennyiség + minőség)"):::zold
    T <--> C
    C <--> S
    S <--> T
    PMB("<b>Teljesítésmérési alapterv (PMB)</b><br/>a három alapterv integrálva – az EVM viszonyítási alapja"):::lilaH
    T -.-> PMB
    C -.-> PMB
    S -.-> PMB

    classDef kek     fill:#e3f2fd,stroke:#1565c0,stroke-width:2px,color:#0d47a1,rx:10,ry:10;
    classDef zold    fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px,color:#1b5e20,rx:10,ry:10;
    classDef narancs fill:#fff3e0,stroke:#ef6c00,stroke-width:2px,color:#e65100,rx:10,ry:10;
    classDef lilaH   fill:#f3e5f5,stroke:#7b1fa2,stroke-width:3px,color:#4a148c,rx:10,ry:10;
    linkStyle default stroke:#546e7a,stroke-width:2px;
```

**Korrekciós lehetőségek, ha egy szárnál baj van** (Csiszárik-Kocsir, é. n.-b, 1. fej.):

| Szár | Lehetséges beavatkozások |
|---|---|
| **Idő** | tevékenységek rövidítése; átfedésbe hozásuk (párhuzamosítás); új erőforrás bevonása; tevékenységek törlése (ez a terjedelmet csökkenti) |
| **Költség** | terjedelem vagy idő csökkentése; erőforrások kivonása; bérek visszafogása; drága erőforrás olcsóbbra cserélése |
| **Terjedelem** | új erőforrás bevonása; tevékenységek elhagyása; új tevékenységek felvétele, ha van több idő és pénz; a határidő kitolása |

**A háromszög továbbfejlesztése.** A PMI már a PMBOK 4. kiadásában (2009) **projektcsillagról** beszél, amely két háromszög kombinációja, a klasszikus három mellé további három tényezővel – a csillag bármely ágának változása mind az öt másikra hat. A valóságban inkább **tíz korláttal** kell számolni: a vasháromszögön túl minőség, kockázat, erőforrások, fenntarthatóság, szervezet, módszertan és vevő (Csiszárik-Kocsir, é. n.-b, 1. fej., Benz, 2018 alapján).

### A projektháromszög kontrollingja

A kontrolling alapelve, hogy **a projektháromszög mindhárom szárát folyamatosan ellenőrizni kell** (Csiszárik-Kocsir, é. n.-b, 2. fej.). A három szár saját PMBOK-felügyeleti folyamattal rendelkezik (Csiszárik-Kocsir, é. n.-b, 6–8. fej.):

* **Terjedelemfelügyelet** – a projekt- és termékterjedelem státuszának követése, a terjedelem-alapterv változásainak kezelése; mellette a **terjedelem-validálás** a leszállítandók formális elfogadása.
* **Ütemezésfelügyelet** – a státusz követése az ütemterv frissítéséhez; feladata az ütemterv aktuális állapotának meghatározása, a változást okozó tényezők befolyásolása, az **ütemezési tartalék** felülvizsgálata, a változások felismerése és kezelése.
* **Költségfelügyelet** – a költségek frissítése és a költségalapterv változásainak kezelése; biztosítja, hogy a költségek ne lépjék túl a jóváhagyott kereteket, kimutatja az eltéréseket, és a várható túllépéseket elfogadható határon belül tartja. **Eszközei:** szakértői vélemény, **adatelemzés (EVM: eltérés-, tendencia-, tartalékelemzés)**, **befejezési teljesítménymutató (TCPI)** és projektmenedzsment-információs rendszer (PMIS). **Kimenetei:** munkateljesítési információ, **költség-előrejelzések (EAC, ETC)**, változtatáskérelmek, terv- és dokumentumfrissítések.

A szárak összefüggése miatt **bármilyen ütemtervet vagy költségvetést módosító döntés csak az integrált változtatásfelügyelet keretében hagyható jóvá** (Csiszárik-Kocsir, é. n.-b, 7. fej.).

**A probléma:** a hagyományos **terv–tény költségösszevetés** félrevezető lehet. Ha a projekt a tervezettnél kevesebbet költött, az jelentheti a megtakarítást, de azt is, hogy egyszerűen **lemaradt** a munkával. A három szárat **együtt** kell mérni – erre szolgál az EVM.

### Az EVM (megtermeltérték-elemzés) helye

> A megtermeltérték-elemzés (EVA – *earned value analysis*) a **teljesítésmérési alaptervet** hasonlítja a tényleges ütemezési és költségteljesítményhez; **integrálja a terjedelem-alaptervet a költség- és az ütemezés-alaptervvel** (PMBOK 6, 7.4.2.2., a tárgy kiegészítő anyaga alapján).

Az EVM tehát **a projektháromszög integrált kontrolleszköze**: egyetlen pénzben kifejezett mérőrendszerben méri a terjedelmet (mennyi munka készült el), az időt (a terv szerint mennyinek kellett volna elkészülnie) és a költséget (mennyibe került). A jegyzet a költségfelügyelet eszközei között, a költség-előrejelzés alapjaként helyezi el (Csiszárik-Kocsir, é. n.-b, 8. fej.).

**A három kulcsparaméter** – minden munkacsomagra és felügyeleti pontra:

| Jel | Név | Jelentés |
|---|---|---|
| **PV** | tervezett érték (planned value) | az **ütemezett** munka jóváhagyott költségvetése – amennyi munkát adott időpontig el kellett volna végezni (menedzsmenttartalék nélkül) |
| **EV** | megtermelt érték (earned value) | az **elvégzett** munka jóváhagyott költségvetése; nem lehet nagyobb a PV-nél; gyakran a készültségi százalék alapja |
| **AC** | tényleges költség (actual cost) | az elvégzett munkára **ténylegesen** felmerült költség; nincs felső korlátja |
| **BAC** | tervezett összköltség (budget at completion) | a PV teljes értéke a projekt végén = a teljesítésmérési alapterv (PMB) |

### Az EVM mutatói és üzenetei

**Eltérések (abszolút):**

* **Ütemezéseltérés: SV = EV – PV** – mennyivel jár a projekt a terv előtt vagy után (pénzben). Negatív = késés. A projekt végén nullára fut, mert minden tervezett érték megtermelődik; ezért a kritikus út módszerével együtt érdemes használni.
* **Költségeltérés: CV = EV – AC** – költségtöbblet vagy -megtakarítás. Negatív = túllépés. **A negatív CV-t általában nehéz helyrehozni.**

**Teljesítménymutatók (relatív):**

* **Ütemterv-teljesülési mutató: SPI = EV / PV** – SPI < 1: a tervezettnél kevesebb munka készült el; SPI > 1: több.
* **Költséghatékonysági mutató: CPI = EV / AC** – CPI < 1: költségtúllépés; CPI > 1: kevesebb költség a tervezettnél. **A legkritikusabb EVM-mérőszám.**

> *Megjegyzés: a tárgy EVM-kivonatában az ütemezéseltérés „SC = EV – PV”, a CPI képlete pedig „SPI = EV / AC” alakban, elírással szerepel; a helyes jelölés SV, illetve CPI.*

**Előrejelzés:**

* **EAC** (estimate at completion) – a becsült összköltség; **ETC** (estimate to complete) – a befejezésig hátralévő becsült költség; **VAC = BAC – EAC** – a várható végső eltérés.
* **Alulról felfelé becslés:** EAC = AC + alulról becsült ETC – a leggyakoribb módszer.
* **Ha a hátralévő munka az eredeti költségvetés szerint teljesül:** EAC = AC + (BAC – EV).
* **Ha az eddigi költséghatékonyság folytatódik:** EAC = BAC / CPI.
* **Ha az ütemezés is hat a költségekre:** EAC = AC + (BAC – EV) / (CPI × SPI).

**Befejezési teljesítménymutató:** **TCPI = (BAC – EV) / (BAC – AC)** – milyen költséghatékonyságot kell elérni a hátralévő munkán ahhoz, hogy a BAC tartható legyen; ha a BAC már nem reális, a jóváhagyott EAC-vel számolnak: TCPI = (BAC – EV) / (EAC – AC).

```mermaid
%%{init: {"themeVariables": {"quadrant1Fill": "#e8f5e9", "quadrant2Fill": "#e3f2fd", "quadrant3Fill": "#ffebee", "quadrant4Fill": "#fff3e0", "quadrantPointFill": "#4a148c", "quadrantPointTextFill": "#4a148c"}}}%%
quadrantChart
    title Az EVM négy üzenete
    x-axis "SPI 1 alatt · késik" --> "SPI 1 felett · terv szerint"
    y-axis "CPI: drága" --> "hatékony"
    quadrant-1 "Rendben"
    quadrant-2 "Késik, de olcsó"
    quadrant-3 "Késik és drága"
    quadrant-4 "Halad, de drága"
    Számpélda: [0.33, 0.40]
```

### Számpélda (szemléltető, saját számítás)

Egy projekt tervezett összköltsége **BAC = 100 M Ft**. A 6. hónap végén: **PV = 60 M Ft**, **EV = 50 M Ft**, **AC = 55 M Ft**.

| Mutató | Számítás | Eredmény | Üzenet |
|---|---|---|---|
| SV | 50 – 60 | **–10 M Ft** | 10 M Ft értékű munkával le van maradva |
| CV | 50 – 55 | **–5 M Ft** | az elvégzett munka 5 M Ft-tal többe került |
| SPI | 50 / 60 | **0,83** | a tervezett munka 83%-a készült el |
| CPI | 50 / 55 | **0,91** | 1 Ft ráfordításért 0,91 Ft értékű munka készül |
| EAC (CPI-vel) | 100 / 0,91 | **110 M Ft** | a jelenlegi hatékonysággal ennyi lesz a végösszeg |
| EAC (eredeti költségvetés szerint) | 55 + (100 – 50) | **105 M Ft** | ha a hátralévő munka már terv szerint megy |
| EAC (CPI × SPI) | 55 + 50 / (0,91 × 0,83) | **121 M Ft** | ha a késés a költségeket is növeli |
| VAC (CPI-vel) | 100 – 110 | **–10 M Ft** | várható végső túllépés |
| TCPI (BAC-ra) | (100 – 50) / (100 – 55) | **1,11** | a hátralévő munkán 11%-kal jobb hatékonyság kellene a BAC tartásához |

Az üzenet: a projekt **késik és drágább** (4. negyed); a TCPI = 1,11 azt mutatja, hogy a BAC tartása irreális, ezért **változtatáskérelemmel** EAC-alapú új költségkeretet vagy terjedelemcsökkentést kell kezdeményezni az integrált változtatásfelügyeleten.

![Az EVM-görbék a számpélda adataival](abrak/P10-evm-gorbek.jpg)

*Ábra: a PV-, EV- és AC-görbe a számpélda adataival. A 6. hónapban az EV a PV alatt van (késés, SV = –10), az AC az EV fölött (túlköltés, CV = –5); a CPI-vel számolt előrejelzés EAC = 110 M Ft, és SPI = 0,83 mellett a befejezés a 10. helyett kb. a 12. hónapra csúszik (saját szerkesztés).*

### Az EVM üzenetei összefoglalva

1. **Integrál:** a projektháromszög három szárát egyetlen, pénzben kifejezett rendszerben méri, így kiküszöböli a puszta terv–tény költségösszevetés félrevezető voltát.
2. **Korai figyelmeztetés:** a CPI és az SPI már a projekt elején jelzi a trendet; a negatív CV nehezen hozható helyre, ezért időben kell beavatkozni.
3. **Előrejelez:** az EAC, ETC és VAC megmutatja, hova fut ki a projekt – ezeket a költség-előrejelzések formájában kommunikálni kell az érintetteknek (Csiszárik-Kocsir, é. n.-b, 8. fej.).
4. **Döntést támogat:** a TCPI megmutatja, reális-e még a keret; ha nem, a változtatáskérelem és az alaptervek frissítése következik.
5. **Korlátai:** jó WBS-t, minden komponensre definiált előrehaladás-mérési kritériumot és következetes AC-definíciót igényel (PMBOK 6, 7.4.2.2. alapján); az SPI a teljes munkát méri, ezért a kritikus út külön elemzést kíván.

---

### Várható vizsgáztatói kérdések

1. **Mi a projektháromszög, és miért egyenlő szárú?** — Az idő–költség–eredményesség hármasa; egyik szár sem változtatható a többi sérülése nélkül (Csiszárik-Kocsir, é. n.-b, 1. fej.).
2. **Mit javasol a jegyzet, ha a háromszög egyik szára sérül?** — Egy szárat fixnek, kettőt rugalmasnak kell tekinteni, és változtatáskérelemmel újradefiniálni a projektet; időnél párhuzamosítás, erőforrás-bevonás, költségnél erőforrás-csere, terjedelemnél tevékenységek elhagyása (Csiszárik-Kocsir, é. n.-b, 1. fej.).
3. **Mi a PV, EV és AC?** — Az ütemezett munka költségvetése, az elvégzett munka költségvetése és az elvégzett munka tényleges költsége (PMBOK 6, 7.4.2.2. alapján).
4. **Mit jelent, ha CPI = 0,9 és SPI = 1,1?** — A projekt a tervezettnél gyorsabban halad, de minden ráfordított forintért csak 0,9 Ft értékű munka készül, vagyis költségtúllépés van (PMBOK 6, 7.4.2.2. alapján).
5. **Miért jobb az EVM, mint a puszta terv–tény költségösszevetés?** — Mert a megtermelt érték révén figyelembe veszi, mennyi munka készült el; így elválasztja a lemaradást a valódi megtakarítástól, és integráltan méri a háromszöget.
6. **Mire szolgál a TCPI?** — Megmutatja, milyen költséghatékonyság kell a hátralévő munkán a BAC (vagy a jóváhagyott EAC) tartásához; ha jóval 1 fölött van, a keret nem reális (PMBOK 6, 7.4.2.2. alapján).

---

## Irodalom

* Csiszárik-Kocsir, Á. (é. n.-b). *Projektkontrolling* [Elektronikus jegyzet, 1–14. fejezet, valamint „Az EVM elemzés” kiegészítő anyag]. Óbudai Egyetem, Keleti Károly Gazdasági Kar.
* Project Management Institute (2017). *A guide to the project management body of knowledge (PMBOK® Guide)* (6th ed.), 7.4.2.2. fejezet. PMI. [a tárgy kiegészítő anyagán keresztül hivatkozva]
