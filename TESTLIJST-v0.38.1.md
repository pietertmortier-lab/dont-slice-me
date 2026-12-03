# Testlijst v0.38.1 - jouw test (versie 1, 3 december 2026, voor app 0.38.1)

Dit is de lijst voor jouw test van v0.38.1. Elke test duurt een paar minuten. Zet na elke test **ok** of **niet ok** en stuur me de
lijst.

Wat er nieuw is (de dingen uit jouw test van v0.38.0):
- **De Menukaart toont medailles** in plaats van sterren, met op elk kaartje hoeveel levels je nog nodig hebt voor de volgende medaille.
  Bovenaan staat wat een medaille doet en hoe je hem verdient. Dat zie je al in je Eetzaal (vanaf level 120).
- **Fruitsterren** (vanaf level 200): een gekochte ster gloeit geel en is groter dan een lege. Ze staan ook op je Menukaart.
- **De Meesterkist** (vanaf level 200) staat in je keuken meteen onder de Gereedschapskist.
- **Vijf nieuwe regels in de Meesterkist**: Kalme keuken, Meesterschil, Snelle pluk, Goudader en Sapkracht. De prijzen blijven (de eerste
  stap 20.000 sap). De schakelaar "Meesterkist tijdelijk uit" is weg.

**Belangrijk.** Er is nog altijd **geen knop om naar level 200 te springen**, en verander je echte spel niet met trucjes (dat is je echte
spel, met je echte sap). Daarom:
- **Deel A** doe je nu, op je eigen spel. Het is deel A van de lijst van v0.38, gemaakt voor 0.38.1, plus twee nieuwe testen over de
  medailles op je Menukaart (test 7 en 8). Speel je nog onder level 200 (in de lijst van v0.38 was dat ongeveer level 120), dan verandert
  er onder level 200 verder niets.
- **Deel B** kan pas vanaf level 200. Ben je daar al, doe het dan nu; anders later, of laat het een tester doen die al voorbij level 200
  is.
- **Deel C**: de schermafbeeldingen die Claude met 0.38.1 opnieuw maakte (met een nagebootst spel voorbij level 200, niet jouw spel).

**Eerlijk vooraf: wat Claude niet kon testen.**
- Hoe het **voelt**: of de nieuwe regels van de Meesterkist genoeg helpen, en of de gloed van de sterren en de medailles mooi zijn op je
  eigen telefoons (vooral de OnePlus 5).
- **De echte server**, twee echte telefoons via internet, echte reclame en aankopen.
- Wat wel getest is: De volledige automatische test van het spel (1.823 controles) op precies de versie die je uploadt: alles geslaagd in één keer, zonder foutmeldingen op de pagina. Daarbij zitten de nieuwe controles voor de medailles, de sterren en de Meesterkist. De server op een nagebootste server (niet op jouw Firebase-project) met versie 39: alle testen geslaagd. Oude spellen laden goed: 19 gevallen van v0.32.16 tot en met v0.37.1, en 4 gevallen met een spel van v0.38.0 (met Fruitsterren, Proviand en een Meesterkist). Daarbij krijg je sap terug voor stappen boven het nieuwe maximum van een regel, één keer. Het spel is twee keer opnieuw gebouwd: beide keren precies hetzelfde, en een derde keer verandert er niets.

## Test 0. Beide telefoons naar 0.38.1 (eerst doen)

1. Doe eerst de stappen van **"Wat jij moet doen bij v0.38.1"** in `UITROL-STAPPEN.md`, deel 1 tot en met 3 (geen `firebase deploy`,
   alleen de controle van de server, dan de app en de interne test).
   Je ziet: in Play Console staat bij de interne test "Beschikbaar voor interne testers".
2. Op de **S26+**: open de **Play Store**, zoek **Don't Slice Me!** en tik **Bijwerken**.
   Je ziet: de knop wordt **Openen** als de update binnen is.
3. Open de app en tik op het **tandwiel**. Scrol helemaal naar beneden.
   Je ziet: **"Versie v0.38.1"**. Sluit met de terugknop.
4. Doe stap 2 en 3 ook op de **OnePlus 5** (allebei tegelijk bijwerken).
   Je ziet: ook daar **"Versie v0.38.1"**.

**Test 0: ok / niet ok**

## Deel A. Je eigen spel (je eigen telefoon)

### Test 1. Na de update (ongeveer 3 minuten)

1. Schrijf voor de update je level en je sap op (bovenaan in het menu).
2. Open de app na de update.
   Je ziet: **geen** kaartje **"Nieuw in v0.38"** onder level 200. Zag je dat kaartje al in 0.38.0, dan komt het ook boven level 200
   **niet** opnieuw. (Een gewoon kaartje van elke dag mag wel komen.)
3. Kijk naar je level en je sap.
   Je ziet: precies hetzelfde als in stap 1.

**Test 1: ok / niet ok**

### Test 2. Het menu en je fruitblad (ongeveer 3 minuten)

1. Speel je onder level 200? Kijk dan in het menu onder de grote knop **Spelen** en scrol naar beneden.
   Je ziet: **geen** rij **Proviand** en **geen** rij **Meesterreeks**, zoals in 0.37.1. (Ben je al op level 200 of hoger, sla deze stap
   over.)
2. Open je fruitblad en tik op het fruit waarmee je speelt. Kijk naar de regel onder zijn uitleg (met "levels uitgespeeld").
   Je ziet: achter je medaille staat nu ook hoeveel levels je nog nodig hebt, bijvoorbeeld **"... levels uitgespeeld · zilver · nog 15
   tot goud"**. Heeft dat fruit nog geen medaille, dan staat er bijvoorbeeld "· nog 4 tot brons". Onder level 200 staan er **geen**
   Fruitsterren en is er **geen** knop **"Koop ster ..."**.

**Test 2: ok / niet ok**

### Test 3. Een gewone poging (ongeveer 5 minuten)

1. Tik **Spelen** > **Levels** en speel een gewone poging.
   Je ziet: het spel zoals vroeger.
2. Kijk naar het eindscherm.
   Je ziet: je rekening zoals vroeger. (Onder level 200 staat er geen "(sterren +...)" achter je fruitbonus en geen regel over Proviand.)
3. Heb je deze week de keuring **Heerlijk** of **Verrukkelijk** in je Eetzaal? Dan staat er een gele stippellijn rond je fruit (de
   Proefschil). Laat het mes je één keer raken.
   Je ziet: **"Proefschil van (naam van een vriend) vangt het mes!"**, of gewoon **"Proefschil!"** als nog geen vriend met een naam bij je
   proefde. Heb je geen Heerlijk of Verrukkelijk, sla deze stap dan over.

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
   Claude v0.38.1 in je repo zette).
2. Druk op **Ctrl+F**, typ `spelversie` en druk op **Enter**.
   Je ziet: **"spelversie 0.38.1"**. De rest van het privacybeleid is niet veranderd.

**Test 6: ok / niet ok**

### Test 7. De Menukaart met medailles (ongeveer 5 minuten; je Eetzaal is open)

1. Tik onderaan op **Vandaag** en dan bovenaan op **Eetzaal**. Scrol naar **Menukaart**.
   Je ziet: bovenaan de Menukaart twee zinnen: **"Per medaille groeit je balk 5% sneller en krijg je 10% meer sap ..."** en
   **"Een medaille verdien je met levels die je uitspeelt met dat fruit: brons bij 10, zilver bij 25, goud bij 50, diamant bij 100. ..."**
2. Kijk naar de kaartjes van je gerechten.
   Je ziet: **geen** sterren meer bij een gerecht, maar een kleine ronde medaille in zijn kleur met het woord erbij (**brons**,
   **zilver**, **goud** of **diamant**), en daaronder bijvoorbeeld "balk +10% · sap +20%".
3. Kijk onderaan een kaartje zonder diamant.
   Je ziet: een balkje en bijvoorbeeld **"Nog 7 levels tot goud"**. Een gerecht zonder medaille zegt bijvoorbeeld "Nog 4 levels tot
   brons". Een gerecht met diamant zegt **"Meestergerecht"** en heeft geen balkje; de Drakenbowl zegt **"geen speelbonus"**.
4. Vergelijk één kaartje met je fruitblad (tik op het kaartje).
   Je ziet: hetzelfde aantal levels: wat het kaartje zegt ("Nog 7 levels tot goud") klopt met "nog 7 tot goud" op het fruitblad.
5. Alleen als je wilt: tandwiel > **Taal: Nederlands** > **English**.
   Je ziet: "Menu", "bronze", "silver", "gold", "diamond" en bijvoorbeeld "7 more levels to gold". Zet de taal terug.

**Test 7: ok / niet ok**

### Test 8. Overal medailles (ongeveer 3 minuten; je Eetzaal is open)

1. Kijk in je Eetzaal naar de **Chefspecial** van deze week (als je er een hebt).
   Je ziet: bijvoorbeeld **"Geef de ... zijn zilveren medaille"** in plaats van "... ster".
2. Scrol in je Eetzaal naar de rij **Zo krijg je pluimen** en tik erop.
   Je ziet: bovenaan **"Medailles:"** met "10 per medaille". Tik **Oké**. (Je rang in de Eetzaal heeft nog altijd sterren: dat is iets anders.)
3. Speel een poging met een fruit dat bijna een nieuwe medaille haalt, en open daarna je Eetzaal.
   Je ziet: **"+1 nieuwe medaille sinds je vorige bezoek."** (alleen als je echt een nieuwe medaille haalde).

**Test 8: ok / niet ok**

## Deel B. Vanaf level 200 (nu als je er al bent, anders later of door een tester boven level 200)

Doe deze testen pas als je spel op level 200 of hoger staat. Gebruik geen trucjes om er te komen. Deel B van de lijst van v0.38
(Proviand, de Meesterreeks, de meesterster en de Meesterlijst) geldt ook nog, met twee verschillen: de regels van de kist hebben nieuwe
namen (test 12 hieronder) en er is geen schakelaar meer.

### Test 9. Het kaartje "Nieuw in v0.38" (ongeveer 2 minuten)

1. Zag je het kaartje **"Nieuw in v0.38"** al in 0.38.0? Open dan het menu.
   Je ziet: het kaartje komt **niet** opnieuw.
2. Kwam je pas na de update op level 200? Open dan het menu.
   Je ziet: één keer het kaartje **"Nieuw in v0.38"**; na **Oké** is je sap nog precies hetzelfde, en het komt niet terug.

**Test 9: ok / niet ok**

### Test 10. Gloeiende Fruitsterren (ongeveer 3 minuten)

1. Open je fruitblad en tik op een fruit met minstens één ster (of koop er een met **"Koop ster 1 · 10.000 sap"** en tik nog eens bij
   **"Zeker? Tik nog eens"**).
   Je ziet: een gekochte ster is **fel geel met een gele gloed**, in elk fruit dezelfde kleur. Een lege ster is **kleiner** en doffer
   (alleen een lichte rand). Een rij van vijf springt niet als er een ster bij komt.
2. Kijk in het fruitrooster (alle fruit naast elkaar) naar het kleine sterretje met een getal bij elk fruit met sterren.
   Je ziet: ook daar een gele ster.

**Test 10: ok / niet ok** [niet door Claude getest: hoe de gloed eruitziet op je telefoons]

### Test 11. Fruitsterren op de Menukaart (ongeveer 2 minuten)

1. Tik **Vandaag** > **Eetzaal** en scrol naar **Menukaart**.
   Je ziet: op het kaartje van elk fruit dat je bezit vijf kleine Fruitsterren, met even veel gele sterren als op zijn fruitblad. Fruit
   dat je niet bezit, heeft geen sterren.
2. Tik op zo'n kaartje.
   Je ziet: het fruitblad met dezelfde sterren.

**Test 11: ok / niet ok**

### Test 12. De Meesterkist onder de Gereedschapskist (ongeveer 3 minuten)

1. Tik **Vandaag** > **Eetzaal** (of **Keuken**) en scrol naar **Gereedschapskist**.
   Je ziet: meteen daaronder een stukje **"Meesterkist"** met **"Blijvende hulp voor de levels na 200."**, en als je al stappen kocht
   "... stappen gekocht". Daaronder de knop **"Open de Meesterkist"**.
2. Tik **"Open de Meesterkist"**.
   Je ziet: het blad van de Meesterreeks op het tabblad **Kist**, bovenaan **"Meer sap en een kalmere keuken in de Meesterreeks. ..."**
3. Kijk naar de vijf regels.
   Je ziet: **Kalme keuken**, **Meesterschil**, **Snelle pluk**, **Goudader** en **Sapkracht**, elk met **"... · niveau 0/5"** (of je
   eigen getal), één zin uitleg en een knop **"Koop · 20.000 sap"** voor de eerste stap (daarna elke stap een kwart duurder: 20.000, 25.000, 31.300, 39.100 en 48.800 sap).
   Er staat **geen** schakelaar "Meesterkist tijdelijk uit" meer.
4. Koop één stap **Sapkracht**: tik de knop en dan nog eens bij **"Zeker? Tik nog eens"**.
   Je ziet: "Sapkracht · niveau 1/5", je sap is 20.000 lager, en onder de regel **"Elk klontje: 2% meer sap, ook op je levelbalk"**.

**Test 12: ok / niet ok**

### Test 13. Spelen met de nieuwe kist (een paar pogingen boven level 200)

1. Speel een paar gewone pogingen boven level 200.
   Je ziet: met **Sapkracht** krijg je per klontje iets meer sap. Met **Meesterschil** zie je soms bij de start **"Meesterschil: +1
   schil"**. Met **Snelle pluk** komen de klontjes iets sneller, met **Goudader** zijn er iets meer gouden klontjes, en met **Kalme keuken**
   komen de rode lijnen iets eerder, is er iets meer tijd tussen de messen en zijn de gevaren iets trager.
2. Speel een duel of een ronde van het toernooi.
   Je ziet: daar doet de Meesterkist niets; het duel en het toernooi spelen zoals vroeger.

**Test 13: ok / niet ok** [niet door Claude getest: hoe het voelt]

## Deel C. Kijken zonder level 200 (op je pc)

### Test 14. De nieuwe schermafbeeldingen (ongeveer 2 minuten)

1. Druk op de **Windows-toets**, typ `explorer C:\Users\piete\dont-slice-me\promo\screens` en druk op **Enter**.
   Je ziet: de map met de schermafbeeldingen.
2. Dubbelklik op `v0.38-1-nl.png` (het fruitblad met gloeiende sterren) en `v0.38-2-nl.png` (de Meesterkist met de nieuwe regels), en
   daarna op de Engelse `v0.38-1-en.png` en `v0.38-2-en.png`.
   Je ziet: het echte spel van 0.38.1 op een nagebootst level voorbij 200. Vind je de sterren en de teksten goed?

**Test 14: ok / niet ok**

Klaar? Stuur me je lijst met "ok" en "niet ok". Wat niet ok is, maak ik eerst.
