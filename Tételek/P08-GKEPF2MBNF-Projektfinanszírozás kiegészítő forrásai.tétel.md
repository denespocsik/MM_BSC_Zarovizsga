## P08 – A projektfinanszírozás kiegészítő forrásai: szállítói, eszköz- és értékpapír-finanszírozás

### Beszerzendő anyagok

| Szerző | Mű | Jelleg | Indoklás / érintett rész |
|---|---|---|---|
| — | GKEPF2MBNF tantárgyi adatlap / tematika | syllabus | A tárgy mappájában nincs; az „eszközfinanszírozás” tartalma a jegyzetben csak a lízing és a strukturált formák felsorolásaként jelenik meg. |
| Nádasdy B. – Horvát Á. – Koltai Z. | *Strukturált finanszírozás* (Alinea, 2011) | szakirodalom | Az eszközfinanszírozás és az értékpapírosítás részletes leírása; a jegyzet ezeket csak megnevezi. |
| Fabozzi, F. J. – Nevitt, P. K. | *Project Financing* (1997) | a jegyzet forrása | A kiegészítő források (hátrasorolt hitel, lízing, szállítói és állami finanszírozás) leírásának nemzetközi háttere. |

**Tétel:** A projektfinanszírozás kiegészítő forrásai: szállítói finanszírozás, eszközfinanszírozás, értékpapír-finanszírozás.

---

### Miért kellenek kiegészítő források?

A projektfinanszírozás fő pillére a szindikált banki hitel. Vannak azonban projektek, amelyek **kockázatosságuk vagy méretük miatt nem finanszírozhatók teljes egészében** projektfinanszírozási hitelből vagy kötvénykibocsátásból – ilyenkor további forrásokra van szükség (Csiszárik-Kocsir, é. n.-a, 2. és 7. fej.). A finanszírozási csomag így rétegzett:

```mermaid
flowchart TB
    subgraph R ["A projekt forrásszerkezete"]
        direction TB
        S("<b>Saját tőke</b> – szponzorok<br/>legolcsóbb, legrugalmasabb, de rendszerint nem elég"):::narancs
        HH("<b>Hátrasorolt hitel</b><br/>tulajdonosok, partnerek, biztosítók"):::narancs
        PF("<b>Projektfinanszírozási hitel</b> – szindikátus<br/>a finanszírozás gerince, hosszú lejárat"):::kek
        KO("<b>Értékpapír-finanszírozás</b><br/>projektkötvény, garantált kötvény, értékpapírosítás"):::zold
        KI("<b>Kiegészítő források</b><br/>szállítói finanszírozás · eszközfinanszírozás/lízing · állami finanszírozás"):::zold
        S ~~~ HH ~~~ PF ~~~ KO ~~~ KI
    end

    classDef kek     fill:#e3f2fd,stroke:#1565c0,stroke-width:2px,color:#0d47a1,rx:10,ry:10;
    classDef zold    fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px,color:#1b5e20,rx:10,ry:10;
    classDef narancs fill:#fff3e0,stroke:#ef6c00,stroke-width:2px,color:#e65100,rx:10,ry:10;
    style R fill:#f7f9fa,stroke:#b0bec5,stroke-width:1.5px,color:#546e7a;
```

A hitelezők megkövetelik a **megfelelő saját tőke hozzájárulást**, mert csak így biztosak abban, hogy a szponzor nehézség esetén is érdekelt marad a projektben (Csiszárik-Kocsir, é. n.-a, 6. fej.). A jegyzet a forrásokat így értékeli (Csiszárik-Kocsir, é. n.-a, 8. fej.):

| Forrás | Előnyök | Hátrányok |
|---|---|---|
| Saját tőke | legolcsóbb, legrugalmasabb, nincs függés a finanszírozótól | sokszor nem elegendő, más beruházásokat veszélyeztet |
| Rövid lejáratú idegen tőke | nem kell nagy fedezet, átmeneti likviditáshiányt kezel | sorozatos felvétele adósságcsapdába vihet |
| Hosszú lejáratú idegen tőke | a projektfinanszírozás színtere, kiszámítható | drága, folyamatos ellenőrzés, kötött felhasználás |
| Kötvénykibocsátás | rugalmas feltételek, amelyeket a társaság diktál, nincs banki kontroll, nincs kamatfelár | kis volumenben magas költség, nem biztos a teljes forrásigény kielégítése |

### 1. Szállítói finanszírozás

**Lényege:** a berendezések **gyártói, szállítói a bankok kiiktatásával** vesznek részt a projekt finanszírozásában (Csiszárik-Kocsir, é. n.-a, 7. fej.).

* **Előnye:** a szállítók jobban ismerik az adott szakterület kockázatait, ezért **előnyösebb feltételeket** tudnak adni; a kockázat nem a banké, hanem **a szállítóé**.
* **Elterjedtsége:** nem elterjedt forma, szinte csak **távközlési projekteknél** alkalmazzák.
* **Formái:** hitel (a berendezés hitelre értékesítése), **eszközlízing**, banki hitelre vállalt **kezesség**.
* **Követelmények** a biztonság érdekében: világos pénzügyi struktúra; a szállító nem vállalhat túlzott vagy szokatlan kockázatot; a szállítói finanszírozásnak alkalmas időpontban **hagyományos pénzügyi eszközökkel refinanszírozhatónak** kell lennie.

A szállító érdeke egyértelmű: a finanszírozás révén eladja a berendezést, ezért gyakran a szponzori körbe is belép – a jegyzet szerint szponzor lehet a beszállító is (Csiszárik-Kocsir, é. n.-a, 4–5. fej.). A szállítói finanszírozás rokona a kereskedelmi hitelezés klasszikus formája, a **váltóleszámítolás** és a **követelésvásárlás (faktorálás, forfetírozás)**, amelyeket a jegyzet a banki pénzkihelyezések között sorol fel (Csiszárik-Kocsir, é. n.-a, 2. fej.).

### 2. Eszközfinanszírozás (lízing)

A jegyzet a strukturált finanszírozás projektfinanszírozási szempontból fontos formái között sorolja fel az **eszközfinanszírozást** és a **lízinget** (Csiszárik-Kocsir, é. n.-a, 2. fej.). Az eszközfinanszírozás lényege, hogy a forrás **egy konkrét eszköz megszerzéséhez** kötődik, és a fedezetet maga az eszköz adja; a projektfinanszírozásban ez jellemzően **lízing** formájában jelenik meg.

**A lízingfinanszírozás lényege** (Csiszárik-Kocsir, é. n.-a, 7. fej.):

* a lízingelt eszköz **nem a projekttársaság tulajdona**, hanem végig a lízingbeadóé;
* a használatért **lízingdíjat** fizetnek, amely **nem minősül adósságszolgálatnak**;
* általában **drágább** a hagyományos hiteleknél, ezért a költségek emelése miatt önmagában nem elfogadott eszköz a projektfinanszírozásban – csak akkor kapcsolják hozzá, ha **adókedvezmény** jár utána;
* **csak kiegészítő módszer** lehet.

**Két projektfinanszírozási formája:**

| Forma | Lényeg |
|---|---|
| **Tőkeáttételes lízing** (leveraged lease) | a konstrukció után adómegtakarítás vagy adókedvezmény jár |
| **Garantált lízing** | a hitelhez hasonlít: a lízingbeadó kockázata azonos a hitelnyújtóéval |

A lízing a szállítói finanszírozás egyik formájaként (**eszközlízing**) is megjelenik, a lízingtársaságok pedig a projekt hitelezői között is szerepelnek (Csiszárik-Kocsir, é. n.-a, 5. és 7. fej.). A jegyzet a szindikált hitelezésnél megjegyzi, hogy szindikált hitel **nagy összegű lízingügyleteket** is finanszírozhat (Csiszárik-Kocsir, é. n.-a, 3. fej.).

### 3. Értékpapír-finanszírozás

**A kötvény** klasszikus formájában **hosszú lejáratú, fix kamatozású, hitelviszonyt megtestesítő értékpapír**; vásárlója hitelt nyújt a kibocsátónak, aki meghatározott időpontban a névértéket és a kamatokat visszafizeti. A kötvénnyel nem szerezhető tulajdonosi jog (Csiszárik-Kocsir, é. n.-a, 2. fej.). A kötvényfinanszírozás lényegében **hitelfinanszírozás**, de a kibocsátó maga alakíthatja a kamat mértékét – figyelembe véve a bankhitelek kamatát, a várható jövedelmezőséget, az alternatív befektetések hozamát, a konjunktúrát és az árfolyam-várakozásokat.

**Előnyök és hátrányok a kibocsátónak** (Csiszárik-Kocsir, é. n.-a, 2. fej.):

* **előnyök:** előre pontosan meghatározott tőkeköltség, amely általában alacsonyabb, mint a részvénykibocsátásé; a kötvénytulajdonos nem szól bele az irányításba; a kamat ráfordításként elszámolható; visszahívhatósági joggal rugalmasabb pénzügyi szerkezet;
* **hátrányok:** hosszú elkötelezettség; az eladósodás kockázata leszoríthatja a részvények értékét; fix lejárat; a fix kamatteher ingadozó jövedelem mellett kockázatos.

**A kötvények típusai:** konzol (lejárat nélküli), diszkont (kamatszelvény nélküli), prémium, kamatos kamatozású, kamatszelvényes (standard), amortizálódó, átváltható, visszahívható, fix és változó kamatozású kötvény (Csiszárik-Kocsir, é. n.-a, 2. fej.).

**A projektfinanszírozó kötvények** külön szegmenst képeznek, mert (Csiszárik-Kocsir, é. n.-a, 2. fej.):

1. nem a bankszektort, hanem **intézményi befektetőket** céloznak;
2. hosszú távú forrást adnak;
3. a feltételek szabadabban alakíthatók;
4. **biztosítók és nyugdíjalapok** vásárolják, amelyek hosszú lejáratú, fix kamatozású papírt keresnek;
5. **magasabb hozamot** adnak, mint az állam- vagy vállalati kötvények (de kockázatosabbak);
6. főleg a fejlett tőkepiacokon a megfelelő projektfinanszírozási eszköz.

**Garantált kötvények:** a projektkötvényre egy kizárólagos tevékenységű **monoline biztosító** vállal garanciát, amelynek legalább AAA besorolása van; előnye a biztonság, gyorsaság, rugalmasság és a kedvező törlesztés. PPP-beruházásnál létezik **dupla garantálás** is, ahol az állami garancia viszontbiztosítja a monoline biztosító kötelezettségét (Csiszárik-Kocsir, é. n.-a, 2. fej.).

**A kötvények minősítése.** Mivel a befektető nem lát bele a kibocsátó működésébe, a **hitelminősítők** mérik a kockázatot; a hitelező négyféle pénzügyi kockázattal számol: ország-, gazdasági/pénzügyi, árfolyam- és kamatkockázat, ezek közül a legjelentősebb az **országkockázat**. A legfontosabb minősítők a Moody's (a befektetési kategória határa Baa3), a Standard & Poor's (határ BBB–), a Fitch, valamint az Institutional Investor és az Euromoney országértékelései (Csiszárik-Kocsir, é. n.-a, 2. fej.).

**Értékpapírosítás.** A jegyzet a strukturált finanszírozás projektfinanszírozási szempontból fontos formái között sorolja fel, és megjegyzi, hogy a PPP-projekteknél a hitel mellett **az értékpapírosítás is szóba jöhet** (Csiszárik-Kocsir, é. n.-a, 2. és 11. fej.). Lényege, hogy a projekt jövőbeli, kiszámítható pénzáramaira (pl. díjbevételekre) épülő értékpapírokat bocsátanak ki befektetőknek.

**Bankhitel vs. kötvénykibocsátás** – a jegyzet összevetése alapján (Csiszárik-Kocsir, é. n.-a, 2. fej.):

| Szempont | Bankhitel | Kötvénykibocsátás |
|---|---|---|
| Hozzáférhetőség | bármely piacon, ahol az igénylő hitelképes | csak bizonyos piacokon |
| Hitelkeret | kimerítheti a szponzor vállalati hitelkeretét | más befektetői bázis, nem köti le a banki keretet |
| Kamat, lejárat | fix kamat csak fedezeti ügylettel; egyes piacokon nincs hosszú lejárat | fix kamat, hosszú lejárat |
| Lehívás | csak szükség szerint | a teljes összeget egyszerre kell lehívni és letétbe tenni – kamatveszteség |
| Feltételek ismerete | a bank korán rögzíti és tartja | csak a jegyzés végén derül ki |
| Titkosság | a szerződések bizalmasak | a projektszerződéseket a prospektusban nyilvánosságra kell hozni – a szponzoroknak gyakran elfogadhatatlan |
| Ellenőrzés | a bank szorosan ellenőriz | a befektetők csak a pénzáramlásukat érintő kérdésekben |
| Válsághelyzet | titokban, rugalmasan tárgyalható | nyilvános, a passzív kötvénytulajdonosokkal nehéz módosítani |
| Előtörlesztés | kisebb díj | súlyosabb büntetés |

### További kiegészítő források

* **Hátrasorolt hitelek** – nem bankok nyújtják, hanem tulajdonosok, partnerek, biztosítók vagy más befektetők; akkor kellenek, ha az elsődleges hitelezők nem fedezik a teljes költséget; **sosem részei a projektfinanszírozási csomagnak**, külön megállapodás kell rájuk (Csiszárik-Kocsir, é. n.-a, 7. fej.). Költségtúllépésnél a szponzor pótlólagos tőkéje is hátrasorolt hitelként működik (Csiszárik-Kocsir, é. n.-a, 8. fej.).
* **Állami finanszírozás** – egyfajta állami támogatás, csőd esetén a kereskedelmi banki hitelek mögé sorolódik; nem preferált, mert pazarlásra ösztönözhet; a fejlett országokban szinte csak az **Európai Beruházási Bank** finanszírozását jelenti; formái: állami finanszírozás, vissza nem térítendő és visszatérítendő (csak siker esetén visszafizetendő) támogatás (Csiszárik-Kocsir, é. n.-a, 7. fej.).
* **Készenléti hitel** – költségtúllépés esetére a hitelezők által fedezet mellett biztosított hitelkeret (Csiszárik-Kocsir, é. n.-a, 8. fej.).

---

### Várható vizsgáztatói kérdések

1. **Mikor van szükség kiegészítő forrásokra?** — Ha a projekt kockázata vagy mérete miatt nem finanszírozható teljesen projektfinanszírozási hitelből vagy kötvényből (Csiszárik-Kocsir, é. n.-a, 7. fej.).
2. **Mi a szállítói finanszírozás lényege és fő előnye?** — A berendezésgyártók a bankok kiiktatásával finanszíroznak; jobban ismerik a szakterület kockázatait, ezért kedvezőbb feltételeket adnak, a kockázat a szállítóé; formái a hitel, az eszközlízing és a kezességvállalás (Csiszárik-Kocsir, é. n.-a, 7. fej.).
3. **Miért csak kiegészítő eszköz a lízing a projektfinanszírozásban?** — Mert drágább a hitelnél; csak akkor kapcsolják hozzá, ha adókedvezmény jár utána (tőkeáttételes lízing), vagy ha hitelhez hasonló garantált lízingről van szó (Csiszárik-Kocsir, é. n.-a, 7. fej.).
4. **Miben különbözik a projektkötvény a hagyományos vállalati kötvénytől?** — Intézményi befektetőket (biztosítók, nyugdíjalapok) céloz, hosszú lejáratú, magasabb hozamú és kockázatú, szabadabb feltételekkel (Csiszárik-Kocsir, é. n.-a, 2. fej.).
5. **Mi a garantált kötvény?** — Olyan projektkötvény, amelyre AAA minősítésű monoline biztosító vállal garanciát; PPP-nél az állam viszontbiztosíthatja (dupla garantálás) (Csiszárik-Kocsir, é. n.-a, 2. fej.).
6. **Mondjon két hátrányt a kötvényfinanszírozásra a bankhitellel szemben!** — A teljes összeget egyszerre kell lehívni (kamatveszteség), és a projektszerződéseket nyilvánosságra kell hozni; válsághelyzetben a kötvénytulajdonosokkal nehéz tárgyalni (Csiszárik-Kocsir, é. n.-a, 2. fej.).

---

## Irodalom

* Csiszárik-Kocsir, Á. (é. n.-a). *Projektfinanszírozás* [Elektronikus jegyzet, 1–11. fejezet]. Óbudai Egyetem, Keleti Károly Gazdasági Kar.
* Fabozzi, F. J., & Nevitt, P. K. (1997). *Project financing* (6th ed.). Euromoney Publications. [a jegyzeten keresztül hivatkozva]
