# Testlijst v0.38 - jouw test (versie 1, 3 december 2026, voor app 0.38.0)

Dit is de lijst voor jouw test van v0.38 "Na level 200". Elke test duurt een paar minuten. Zet na elke test **ok** of **niet ok**
en stuur me de lijst.

Wat er nieuw is (wat je op 1 december koos):
- **De Meesterreeks**: na level 200 gaan de levels door, steeds moeilijker, met elke 10 levels een **meesterster**
  (+25.000 sap) en een **Meesterlijst** "wie komt het verst" (zonder prijzen).
- **De Meesterkist**: vijf regels die de levels na 200 een beetje makkelijker maken. De eerste stap kost 20.000 sap.
- **Fruitsterren**: geef je fruit tot vijf sterren met sap (10.000, 20.000, 40.000, 70.000 en 110.000 sap). Elke ster maakt dat fruit sterker.
- **Proviand**: neem een Reserveschil, een Noodschild of een Kokspauze mee in een poging (onder **Spelen**).
- Alles werkt **alleen in je eigen gewone pogingen**. Duels, toernooien en De Grote Redding blijven gelijk.

**Belangrijk: alles wat nieuw is, begint pas op level 200.** Onder level 200 verandert er niets, met opzet (jouw keuze 3B): een nieuwe
speler krijgt niet te veel tegelijk. (Eén zin is wel duidelijker: de Proefschil, zie test 3 stap 4.) In deze testversie zit **geen knop om naar level 200 te springen**, en verander je echte spel
niet met trucjes (dat is je echte spel, met je echte sap). Daarom:
- **Deel A** doe je nu, op je eigen spel (je bent ongeveer level 120). Je kijkt na dat er onder level 200 niets verandert en dat je
  spel goed bewaard blijft.
- **Deel B** kan pas vanaf level 200: later met je eigen spel, of nu door een tester die al voorbij level 200 is. Weet je zo iemand,
  stuur hem deel B.
- **Deel C**: wat na level 200 komt, kun je nu al **zien** op de schermafbeeldingen die Claude maakte met een nagebootst spel voorbij
  level 200 (niet jouw spel).

**Eerlijk vooraf: wat Claude niet kon testen.**
- Hoe het **voelt**: of de Meesterreeks na level 200 echt merkbaar moeilijker wordt, en of de sterren, het Proviand en de kist genoeg
  helpen. Dat kan alleen een speler boven level 200 zien.
- Hoe **vlot** het loopt op je eigen telefoons (vooral de OnePlus 5), en of de nieuwe **tekeningen** (de sterren, de meesterster) mooi
  zijn.
- **De echte server** (de Meesterlijst), twee echte telefoons via internet, echte reclame en aankopen.
- Wat wel getest is: De volledige automatische test van het spel (1.795 controles) op precies de versie die je uploadt: alles geslaagd, zonder foutmeldingen op de pagina. Dat lukte in twee stukken: de eerste ronde slaagde tot en met controle 1507 en stopte bij controle 1508 (een gevaar op level 250). Die controle heeft zelf een klein foutje: soms kiest het spel toevallig de deegrol, en die komt als een snee en niet als een gevaar, zoals het hoort; de test telt dan nul gevaren. Het spel doet het daar goed. De herhaling vanaf 1508 tot het einde slaagde helemaal. Daarbij zit de nieuwe controle voor de Proefschil-zin: de zin, de Engelse vertaling, en dat de zin op het scherm blijft. De server op een nagebootste server (niet op jouw Firebase-project) met versie 39: alle testen geslaagd. Oude spellen laden goed (19 gevallen, van v0.32.16 tot en met v0.37.1, ook een spel op level 200). Het spel is twee keer opnieuw gebouwd: beide keren precies hetzelfde, en een derde keer verandert er niets.

## Test 0. Beide telefoons naar 0.38.0 (eerst doen)

1. Doe eerst de stappen van **"Wat jij moet doen bij v0.38"** in `UITROL-STAPPEN.md`, deel 1 tot en met 3 (eerst de server en de
   controle, waarbij de server `v: 39` en `"mr1"` zegt, dan de app en de interne test).
   Je ziet: in Play Console staat bij de interne test "Beschikbaar voor interne testers".
2. Op de **S26+**: open de **Play Store**, zoek **Don't Slice Me!** en tik **Bijwerken**.
   Je ziet: de knop wordt **Openen** als de update binnen is.
3. Open de app en tik op het **tandwiel**. Scrol helemaal naar beneden.
   Je ziet: **"Versie v0.38.0"**. Sluit met de terugknop.
4. Doe stap 2 en 3 ook op de **OnePlus 5** (allebei tegelijk bijwerken).
   Je ziet: ook daar **"Versie v0.38.0"**.

**Test 0: ok / niet ok**

## Deel A. Je eigen spel onder level 200 (je eigen telefoon)

### Test 1. Na de update: niets nieuws onder level 200 (ongeveer 3 minuten)

1. Schrijf voor de update je level en je sap op (bovenaan in het menu).
2. Open de app na de update.
   Je ziet: **geen** kaartje **"Nieuw in v0.38"**. (Een gewoon kaartje van elke dag mag wel komen: dat is niet nieuw.)
3. Kijk naar je level en je sap.
   Je ziet: precies hetzelfde als in stap 1.

**Test 1: ok / niet ok**

### Test 2. Het menu en je fruitblad (ongeveer 3 minuten)

1. Kijk in het menu onder de grote knop **Spelen**.
   Je ziet: **geen** rij **Proviand**. Het menu ziet eruit zoals in 0.37.1.
2. Scrol het menu naar beneden.
   Je ziet: **geen** rij **Meesterreeks**.
3. Open je fruitblad en tik op het fruit waarmee je speelt.
   Je ziet: zijn uitleg zoals vroeger, **geen** "Fruitsterren" en **geen** knop **"Koop ster ..."**.

**Test 2: ok / niet ok**

### Test 3. Een gewone poging (ongeveer 5 minuten)

1. Tik **Spelen** > **Levels** en speel een gewone poging.
   Je ziet: het spel zoals vroeger. Rechtsboven naast de pauze staat **geen** nieuwe knop.
2. Kijk naar het eindscherm.
   Je ziet: je rekening zoals vroeger, **zonder** "(sterren +...)" achter je fruitbonus en zonder regel over Proviand.
3. Haal je een nieuwe keukengang, speel dan de Fruitmarkt zoals vroeger.
   Je ziet: de markt en je aankopen werken zoals in 0.37.1.

4. Heb je deze week de keuring **Heerlijk** of **Verrukkelijk** in je Eetzaal? Dan staat er een gele stippellijn rond je fruit (de
   Proefschil). Laat het mes je één keer raken.
   Je ziet: **"Proefschil van (naam van een vriend) vangt het mes!"**. Vroeger stond er alleen "(naam) vangt het mes!". Proefde nog geen
   vriend met een naam bij je, dan staat er gewoon **"Proefschil!"**. Heb je geen Heerlijk of Verrukkelijk, sla deze stap dan over.

**Test 3: ok / niet ok** [niet door Claude getest: hoe het voelt]

### Test 4. Je spel blijft bewaard (ongeveer 2 minuten)

1. Sluit de app helemaal (veeg hem weg bij de recente apps) en open hem opnieuw.
   Je ziet: je level, je sap, je fruit, je hartjes, je stempels en je aankopen op de Fruitmarkt zijn zoals voor de update.
2. Open dezelfde app op de **OnePlus 5** (met hetzelfde spel, als je het daar ook speelt).
   Je ziet: hetzelfde level en hetzelfde sap.

**Test 4: ok / niet ok**

### Test 5. Een duel en het toernooi (ongeveer 5 minuten)

1. Tik **Spelen** > **Duels** en speel één **willekeurig duel**.
   Je ziet: het duel zoals vroeger, geen foutmelding.
2. Tik **Spelen** > **Toernooi** en speel één ronde.
   Je ziet: je score staat in de stand van het toernooi.

**Test 5: ok / niet ok**

### Test 6. Het privacybeleid (ongeveer 2 minuten)

1. Open Chrome op je pc en ga naar https://pietertmortier-lab.github.io/dont-slice-me/privacy.html (de nieuwe versie staat er zodra
   Claude v0.38 in je repo zette).
   Je ziet: het privacybeleid van Don't Slice Me!, eerst in het Nederlands, daaronder in het Engels.
2. Druk op **Ctrl+F**, typ `spelversie` en druk op **Enter**.
   Je ziet: **"spelversie 0.38.0"**.
3. Druk op **Ctrl+F**, typ `Meesterlijst` en druk op **Enter**.
   Je ziet: de zin dat vanaf level 201 je level en je aantal Meesterkist-stappen in de Meesterlijst staan, met je spelersnaam als
   anderen je op naam mogen vinden, anders als "Speler". In het Engelse deel staat **"Master list"**.

**Test 6: ok / niet ok**

## Deel B. Vanaf level 200 (later met je eigen spel, of nu door een tester boven level 200)

Doe deze testen pas als je spel op level 200 of hoger staat. Gebruik geen trucjes om er te komen.

### Test 7. Het kaartje "Nieuw in v0.38" (ongeveer 2 minuten)

1. Schrijf je sap op. Open het menu (de eerste keer op level 200 of hoger, of na de update als je al boven 200 was).
   Je ziet: één kaartje **"Nieuw in v0.38"** met drie regels: Meesterreeks, Fruitsterren en Proviand.
2. Tik **Oké** en kijk naar je sap.
   Je ziet: je sap is nog precies hetzelfde. Er komen geen drie losse kaartjes meer na elkaar. Had je level 210 al uitgespeeld, dan komt
   bij een volgend bezoek nog een kaartje met de meestersterren die je al verdiende.

**Test 7: ok / niet ok**

### Test 8. Fruitsterren (ongeveer 5 minuten en één poging)

1. Open je fruitblad en tik op het fruit waarmee je het meest speelt.
   Je ziet: **Fruitsterren 0/5** en een knop **"Koop ster 1 · 10.000 sap"**.
2. Tik de knop.
   Je ziet: **"Zeker? Tik nog eens"**. Tik nog eens. Er staat nu **Fruitsterren 1/5** en je sap is 10.000 lager.
3. Speel een gewone poging met dat fruit.
   Je ziet: op het eindscherm staat **"(sterren +4%)"** achter je fruitbonus. Voel je zijn eigenschap sterker worden? (Met meer
   sterren merk je het beter.)

**Test 8: ok / niet ok** [niet door Claude getest: hoe het voelt]

### Test 9. Proviand (ongeveer 10 minuten en twee pogingen)

1. Tik in het menu op de rij **Proviand** onder **Spelen**. Kies **Reserveschil** en **Noodschild**.
   Je ziet: de prijzen (op level 200: 5.500 en 4.200 sap). Je sap gaat nog niet omlaag.
2. Speel een poging. Tik rechtsboven op de nieuwe knop naast de pauze als het spannend wordt.
   Je ziet: bij de start **"Proviand mee: ..."**; na de knop even een schild.
3. Raakt het mes je, dan vangt de Reserveschil het eerste mes op. Kijk op het eindscherm.
   Je ziet: een regel over je Proviand, met **"Proviand wijzigen"**. Gebruikte je iets niet, dan krijg je dat sap terug
   (**"Proviand: ... niet gebruikt, +... sap terug."**).
4. Kies nu **Noodschild** en **Kokspauze** samen en speel een poging.
   Je ziet: na de eerste knop komt de tweede pas als de eerste voorbij is.

**Test 9: ok / niet ok**

### Test 10. De Meesterreeks en de Meesterkist (een paar avonden)

1. Speel level 200 uit en begin aan level 201.
   Je ziet: **"MEESTERREEKS!"** bij het begin van het level.
2. Speel tot ongeveer level 230.
   Je ziet: het wordt merkbaar moeilijker dan level 200 (vanaf level 220 vier messen tegelijk).
3. Tik in het menu op de rij **Meesterreeks** > tabblad **Kist** en koop een paar stappen (elke keer **"Zeker? Tik nog eens"**).
   Je ziet: bij elke regel (Vroege lijn, Kalme kok, Later drukte, Trage gevaren, Diepe adem) **"niveau .../..."** en de prijs.
4. Speel een paar pogingen op hetzelfde level, de ene keer met de kist en de andere keer met de schakelaar **"Meesterkist tijdelijk
   uit"** (op het tabblad Kist, alleen in deze testversie).
   Je ziet: met de kist is het iets makkelijker. Rond level 201 tot 210 voel je de kist nog nauwelijks: één stap van 1% alleen merk je
   niet.

**Test 10: ok / niet ok** [niet door Claude getest: hoe het voelt]

### Test 11. Niets hiervan in duels en toernooien (ongeveer 5 minuten)

1. Speel een duel en een ronde van het toernooi met het fruit met sterren.
   Je ziet: geen Proviand-knop, geen "(sterren +...)" en het duel en het toernooi spelen zoals vroeger.

**Test 11: ok / niet ok**

### Test 12. De meesterster en de Meesterlijst (als je level 210 uitspeelt)

1. Speel level 210 uit.
   Je ziet: na het level **"Meesterster 1! +25.000 sap"**, en je sap is 25.000 hoger.
2. Open de rij **Meesterreeks** > tabblad **Kist**.
   Je ziet: je kunt per regel één stap meer kopen dan voordien.
3. Tik op het tabblad **Lijst**.
   Je ziet: de **Meesterlijst** met jouw level en je aantal kist-stappen. Onderaan staat dat Fruitsterren, Proviand en de Meesterkist
   in je eigen pogingen helpen en dat er geen prijzen zijn.

**Test 12: ok / niet ok**

### Test 13. Een week vastzitten (een week)

1. Blijf een week op ongeveer hetzelfde level hangen terwijl je Meesterreeks speelt (zonder een nieuwe meesterster).
   Je ziet: na een week gaat de Meesterkist één stap verder open; bij **Nu te doen** staat **"Meesterkist: niveau ... is open"**.

**Test 13: ok / niet ok** [niet door Claude getest op een echte week]

## Deel C. Kijken zonder level 200 (op je pc)

### Test 14. De schermafbeeldingen van na level 200 (ongeveer 2 minuten)

1. Druk op de **Windows-toets**, typ `explorer C:\Users\piete\dont-slice-me\promo\screens` en druk op **Enter**.
   Je ziet: de map met de schermafbeeldingen.
2. Dubbelklik op `v0.38-1-nl.png` (het fruitblad met sterren) en `v0.38-2-nl.png` (de Meesterreeks met de kist), en daarna op de
   Engelse `v0.38-1-en.png` en `v0.38-2-en.png`.
   Je ziet: het echte spel op een nagebootst level 200. Vind je de tekeningen en de teksten goed?

**Test 14: ok / niet ok**

Klaar? Stuur me je lijst met "ok" en "niet ok". Wat niet ok is, maak ik eerst.
