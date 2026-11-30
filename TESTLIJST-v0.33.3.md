# Testlijst v0.33.3 - de vier fouten van je testers en de reclameteller

Wat er nieuw is:
- **Een tweede vinger pakt het fruit niet meer af.** Sleep je met je duim (bijvoorbeeld naar de hoek van de balk "Krimp") en raakt
  je handpalm het scherm, dan blijft het fruit bij je duim.
- **Niets wat je moet pakken, zit nog achter een balk.** Kersen, klontjes en bonussen van een minigame komen onder de balken
  bovenaan, en wat toch onder een balk ligt, zie je erbovenop.
- **Lange teksten passen in hun balk**, zoals die van Honingpot, ook op een smalle telefoon en in het Engels.
- **De Android-knoppen hebben een eigen strook.** In de app eindigt het speelveld boven de Android-knoppen en begint het onder de
  klok. Die stroken zijn effen donker; het fruit en alles wat je moet pakken, komen er nooit in.
- **De reclameteller**: op je pagina stats.html zie je hoeveel reclame de app echt toonde (ook de testreclame).
- Op je pc zegt `npm run sync` nu of de regel voor tablets in je `AndroidManifest.xml` staat.

**v0.33.3 bevat alles van v0.33.2 en ouder.** Je uploadt alleen deze nieuwste versie.

**Eerlijk vooraf: wat werkt wanneer.**
- Meteen, zonder iets extra: test 1 tot en met 4 (de vier fouten).
- Pas na de **`firebase deploy`**: de reclameteller op stats.html (test 5). Zonder de nieuwe server bewaart de app de aantallen en
  stuurt ze later, als de server bijgewerkt is.
- Test 6 doe je op je pc, bij het bouwen.
- Ik kon geen echte telefoon testen: hoe het voelt met je duim en je handpalm, en de stroken van Android, zie je alleen op je eigen
  telefoons. De game zelf is automatisch getest (1019 controles, allemaal geslaagd), de server op een testserver op mijn computer
  (niet op jouw project).

Hoe je test: elke test duurt een paar minuten. Doe de stappen één voor één. Bij elke stap staat wat je moet zien. Onderaan elke test
staat "ok / niet ok". Stuur me daarna **"test N ok"**, of beschrijf wat je ziet (liefst met een schermafbeelding en het nummer van de
stap). Ik label niets als af voor jij het gespeeld hebt.

## Test 0. Beide telefoons naar versie 0.33.3 (eerst doen)

1. Doe eerst alle stappen van **"Wat jij moet doen bij v0.33.3"** in `UITROL-STAPPEN.md`: de server (`firebase deploy`), de regel
   in `AndroidManifest.xml`, `npm run sync`, bouwen en uploaden.
2. Op de **S26+**: open de **Play Store**, zoek **Don't Slice Me!** en tik **Bijwerken**. (Zie je nog geen update, wacht dan een
   paar minuten en kijk opnieuw.)
3. Open de app op de S26+ en tik op het **tandwiel**. Scrol helemaal naar beneden: onderaan staat **"Versie v0.33.3"**. Sluit het
   venster met de terugknop.
4. Op de **OnePlus 5**: open de **Play Store**, zoek **Don't Slice Me!** en tik **Bijwerken**.
5. Open de app op de OnePlus 5 en tik op het **tandwiel**. Scrol helemaal naar beneden: onderaan staat **"Versie v0.33.3"**. Sluit
   met de terugknop.
   (Andere manier: telefoon met een kabel aan de pc en vanuit Android Studio installeren. Ook dan moet er "Versie v0.33.3" staan.)

**Test 0: ok / niet ok**

## Test 1. Je handpalm pakt het fruit niet af (ongeveer 4 minuten)

1. Start een gewone poging en pak een bonus, bijvoorbeeld **Krimp** (bovenaan staat dan de balk "Krimp").
2. Sleep het fruit met je duim naar de **linkerbovenhoek van die balk** en houd je duim daar stil.
3. Leg nu je **handpalm rechtsonder** op het scherm (zoals wanneer je de telefoon met één hand vasthoudt) en schuif er een beetje mee.
   Je ziet: het fruit blijft bij je duim. Het vliegt niet naar rechtsonder.
4. Stuur heel langzaam en precies met je duim, terwijl je handpalm rechtsonder over het scherm schuift.
   Je ziet: het fruit blijft bij je duim.
5. Stuur met je duim **helemaal links** (tegen de rand) of **helemaal onderaan**, en leg je handpalm weer rechtsonder.
   Je ziet: het fruit blijft bij je duim.
6. Til je duim op terwijl je handpalm blijft liggen.
   Je ziet: het fruit blijft staan waar het is; het springt niet naar je handpalm.
7. Wil je met twee duimen spelen: leg je tweede duim ergens in het midden en beweeg hem een stuk (minstens een vingerbreedte),
   terwijl de eerste duim even stil ligt. Je ziet: het fruit volgt nu je tweede duim (zonder sprong).
8. Goed om te weten (zo bedoeld): als **geen** vinger het fruit stuurt (je tilde je duim op) en je raakt daarna eerst met je handpalm
   het scherm, dan stuurt je handpalm. De eerste aanraking stuurt altijd. Gebeurt het terwijl je duim op het veld blijft, dan is het
   een fout: meld het.

**Test 1: ok / niet ok**

## Test 2. Niets verdwijnt achter de balken (ongeveer 5 minuten)

1. Speel tot er een bonus loopt, bijvoorbeeld **Magneet**, en wacht tot ook het minigame **Kersen plukken** komt (de balken staan dan
   onder elkaar bovenaan).
   Je ziet: het latje met de kersen hangt **onder** de balken. Je kunt elke kers bereiken.
2. Kijk bij andere minigames (bijvoorbeeld **Suikerstorm** of **Confettiregen**): de klontjes beginnen onder de balken.
3. Ligt er toch een klontje of een bonus onder een balk, dan zie je het **erbovenop**.
4. Kom je met je fruit onder een balk, dan wordt die balk doorzichtig.
5. Speel je met de **Stervrucht** (die legt elke 20 seconden een ster neer waar ze staat): blijf bovenaan staan, onder een bonusbalk,
   tot er een ster komt. Je ziet: de ster blijft zichtbaar (ze ligt over de balk).

**Test 2: ok / niet ok**

## Test 3. Lange teksten passen in hun balk (ongeveer 4 minuten, liefst op de OnePlus 5)

1. Speel tot je een **Honingpot** pakt (een bonus vanaf level 95).
   Je ziet: bovenaan "Alles staat stil en de klontjes drijven / naar je toe." op **twee regels**, helemaal binnen de balk. De balk
   is iets hoger dan anders.
2. Zet het spel op **Engels** (tandwiel > **Taal: Nederlands** > **English**) en pak nog een Honingpot (in het Engels heet hij
   **Honey pot**). Je ziet: "Everything freezes and the cubes drift to / you." ook binnen de balk.
3. Let tijdens het spelen ook op de andere balken (bonussen, je keuken, minigames): geen enkele tekst loopt buiten zijn balk.
4. Zet het spel terug op **Nederlands** (tandwiel > **Language: English** > **Nederlands**).

**Test 3: ok / niet ok**

## Test 4. De Android-knoppen op een eigen strook (ongeveer 5 minuten, op beide telefoons)

1. Start een gewone poging.
   Je ziet: onderaan een **effen donkere strook** achter de Android-knoppen, en bovenaan een donkere strook achter de klok. Het
   speelveld zit daartussen.
2. Sleep het fruit zo laag als je kan.
   Je ziet: het fruit gaat nooit in de onderste strook. Je raakt de Android-knoppen niet als je naar onderen sleept.
3. Sleep je vinger tot **net boven** de donkere strook onderaan.
   Je ziet: het fruit komt tot bij de laagste klontjes en bonussen. Het fruit blijft boven je vinger (vlak boven de strook zweeft
   het iets minder hoog dan elders).
4. Kijk naar de stroken: de klok, de batterij en de drie Android-knoppen zijn **licht** en goed te zien. Zet je telefoon in de
   **lichte modus** (Instellingen > Scherm) en kijk opnieuw: ook dan licht en goed te zien. Zet daarna je gewone modus terug.
5. Tik onderaan op **Spelen**, **Vrienden** en **Vandaag**, en bij Vandaag bovenaan op **Keuken**.
   Je ziet: ook daar boven en onder een effen donkere strook; niets schuift erdoor.
6. Open het **tandwiel** en scrol naar beneden.
   Je ziet: de lijst stopt boven de onderste strook; niets schuift onder de Android-knoppen. Sluit met de terugknop.

**Test 4: ok / niet ok**

## Test 5. De reclameteller op stats.html (ongeveer 10 minuten, pas na de `firebase deploy`)

1. Speel in de app tot je **0 hartjes** hebt. Tik op **Filmpje: +1 hartje** en kijk het filmpje helemaal uit.
2. Kijk nog één of twee andere filmpjes, bijvoorbeeld na een snee **Verder vanaf level ... · filmpje**, of op het eindscherm
   **Filmpje: nog eens +... sap**. Onthoud hoeveel je er keek.
3. Laat de app daarna minstens **3 minuten** open staan (met internet). Dan stuurt de app de aantallen naar de server.
4. Open op je pc of telefoon **https://pietertmortier-lab.github.io/dont-slice-me/stats.html** en log in zoals altijd.
   Je ziet bij "Vandaag tot nu toe" een vakje **Reclame**: het grote getal is alle reclame van vandaag. Daaronder "filmpjes N ·
   M volledig bekeken" en "tussenreclames N · niet beschikbaar N". Jouw filmpjes zitten erbij (ook die van je testers).
5. Scrol naar **Reclame per plek (30 dagen)**.
   Je ziet: bij **Extra hartje bij 0 hartjes (filmpje)** staat in de kolom **Getoond** minstens 1.
6. Scrol naar de grafiek **Reclame (getoond in de app)** en tik op de staaf van vandaag.
   Je ziet: de cijfers van vandaag.
7. Goed om te weten: de webversie telt niet mee, wie Reclamevrij of Plus heeft, krijgt geen reclame, en een speler zonder
   spelersnaam stuurt de aantallen pas als hij een naam kiest. Dagen van vóór v0.33.3 tonen 0.

**Test 5: ok / niet ok**

## Test 6. `npm run sync` zegt of de regel voor tablets er staat (op je pc, bij het bouwen)

1. Doe je de stappen van "Wat jij moet doen bij v0.33.3": na `npm run sync` staat er
   `large screens (screen.portrait optional): ON`.
   (Staat er `OFF`, dan staat de regel niet of niet precies zo in `AndroidManifest.xml`. De sync gaat toch gewoon verder.)
2. Na de upload van 0.33.3: de waarschuwing over `android.hardware.screen.portrait` in Play Console verdwijnt. Dat kan een tijdje
   duren.

**Test 6: ok / niet ok**

## Test 7. Wat vind je ervan?

Schrijf er gerust een paar woorden over, het hoeft niet lang:
- Spelen met je duim en een handpalm op het scherm: voelt het goed? Met twee duimen: neemt de tweede duim het fruit vlot genoeg over?
- De balken die doorzichtig worden, en klontjes of een ster bovenop een balk: goed zo, of liever kleinere balken?
- De donkere stroken boven en onder: goed zo? Vlak boven de onderste strook zweeft het fruit iets minder hoog boven je vinger: merk
  je dat, en is het goed?
- Mag de app ook op tablets en Chromebooks staan (het spel blijft staand, in het midden van het scherm)?
- De reclameteller: zie je genoeg op stats.html?

Stuur na elke test **"test N ok"**, of beschrijf wat je ziet.
