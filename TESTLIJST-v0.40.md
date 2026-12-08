# Testlijst v0.40 - jouw test (versie 1, december 2026, voor app 0.40.0)

(Deze lijst gebruik je nu als deel B van `TESTLIJST-v0.41.md`. Begin bij die lijst.)

Dit is de lijst voor jouw test van v0.40. v0.40 bevat ook v0.38.2 en v0.39 (die gingen nooit apart naar Google Play). Daarom heeft deze
lijst drie delen:
- **Deel A: nieuw in v0.40** (de Messenaanval op Plein 2, klanten die langer wachten, de testprofielen), hieronder in detail.
- **Deel B: de lijst van v0.39** (Het Plein): kort hieronder, de testen zelf staan in `TESTLIJST-v0.39.md`.
- **Deel C: de lijst van v0.38.2** (het toernooi, de Fruitkatapult, de reclame, de hartjes): kort hieronder, de testen zelf staan in
  `TESTLIJST-v0.38.2.md`.

Elke test duurt een paar minuten. Zet na elke test **ok** of **niet ok** en stuur me de lijst. Wat niet ok is, maak ik eerst.

Wat er nieuw is in v0.40:
- **De Messenaanval op Plein 2.** Een label **"Messenaanval!"** op Plein 2 (De Boomgaard). Messen vallen je fruitkratten aan; jij zet
  helpers neer (Kriek, Citroen, Pompoen, Bijenkast) en redt je kratten. 8 aanvallen van 3 golven, de baas in aanval 6 tot en met 8.
- **De Hoeve**: Zaadjes, je helpers sterker maken, de Pleinmeester en je plein.
- **De Dagaanval**: elke dag dezelfde aanval voor iedereen, na aanval 3.
- **Je plein helpt**: het Hek, de Schuur, de Hangmat en de Fruitkar van Plein 2 helpen in de aanvallen.
- **Klanten wachten langer** op de Fruitmarkt, als Plein 2 af is.
- **Testprofielen** (alleen in de testversie): opnieuw beginnen als nieuwe speler, en wisselen met je echte spel.
- In de Messenaanval komt **geen reclame**.

**Belangrijk.** Speel gewoon, op je eigen telefoon (de S26+). Verander je echte spel niet met trucjes.
- **De Messenaanval staat op Plein 2.** Plein 2 gaat pas open als Plein 1 helemaal af is (deel B, `TESTLIJST-v0.39.md`, test 9 en 10).
  Doe dus eerst deel B tot en met Plein 2, dan deel A. Een snellere weg is er niet: je herstelt Plein 1 helemaal met de Blaadjes uit je
  levels. Ter vergelijking: in een nieuw testprofiel (test 16) gaat Plein 2 open rond level 16, na ongeveer 5 tot 10 minuten spelen.
- **Testprofielen** (test 15 tot en met 20) mag je meteen doen: ze raken je echte spel niet. Een nieuwe speler begint wel helemaal opnieuw,
  dus de Messenaanval zie je daar pas als Plein 1 af is en je Plein 2 een eerste keer bezocht hebt.
- **Deel C** (de reclame) doe je op je **telefoon**: in Chrome op je pc komt geen reclame.

**Eerlijk vooraf: wat Claude niet kon testen.**
- Hoe het **voelt**: of de aanvallen leuk en niet te moeilijk zijn, of het mikken met Kriek op je telefoon goed gaat, of de prenten en de
  kratten er mooi genoeg uitzien op je eigen scherm, en hoe vlot het loopt op een echte telefoon.
- Het wisselen van testprofielen op een echte telefoon. De echte server, twee echte telefoons via internet, echte reclame en aankopen.
- Wat wel getest is: De nieuwe controles van v0.40 (de Messenaanval, de Hoeve, de Dagaanval, de stukken van Plein 2, het label op het plein, het geduld van de klanten in de Fruitmarkt en de testprofielen): 166 controles, allemaal geslaagd op precies de versie die je uploadt, en ze mislukken op een versie zonder die verandering, zoals het hoort. De oude controles van de tabbladen, de Fruitmarkt en de Fruitkatapult: 474 controles, plus de 197 controles van v0.39, allemaal geslaagd, met v0.40 aan en met v0.40 uit. De volledige automatische test van het spel (2.340 controles) in één keer doorlopen, zonder foutmeldingen op de pagina: alles klopt, behalve één oude controle die op deze pc af en toe toevallig mislukt (ook zonder de nieuwe delen; ze wordt in v0.41 hersteld). Oude spellen laden goed: 9 oude gevallen van v0.32.16 tot en met v0.39 (ook een spel op level 210 met Plein 2 af), en een spel dat van v0.40 naar v0.39 en terug gaat, verliest niets. De server is niet veranderd (versie 40, dezelfde bestanden als bij v0.39). De productieversie heeft geen testprofielen: dat is apart nagekeken. Claude maakte 60 foto's op 320, 390 en 430 pixels breed, in het Nederlands en het Engels, en bekeek ze allemaal. Het spel is twee keer opnieuw gebouwd: beide keren precies hetzelfde, en een derde keer verandert er niets..

## Test 0. De server en je telefoon naar 0.40.0 (eerst doen)

1. Doe eerst de stappen van **"Wat jij moet doen bij v0.40 (bevat v0.38.2 en v0.39)"** in `UITROL-STAPPEN.md`, deel 1 tot en met 5
   (eerst de `firebase deploy` en de controle `v: 40`, dan het privacybeleid, dan de app en de interne test).
   Je ziet: in Play Console staat bij de interne test "Beschikbaar voor interne testers".
2. Op de **S26+**: open de **Play Store**, zoek **Don't Slice Me!** en tik **Bijwerken**.
   Je ziet: de knop wordt **Openen** als de update binnen is.
3. Open de app en tik op het **tandwiel**. Scrol helemaal naar beneden.
   Je ziet: **"Versie v0.40.0"**. Sluit met de terugknop.

**Test 0: ok / niet ok**

## Deel A. Nieuw in v0.40

### Test 1. Na de update (ongeveer 2 minuten)

1. Schrijf voor de update je level, je sap en je hartjes op.
2. Open de app na de update.
   Je ziet: dezelfde getallen. Er is niets weg.

**Test 1: ok / niet ok**

### Test 2. Het label op Plein 2 (ongeveer 3 minuten; Plein 2 moet open zijn)

1. Tik **Spelen** > **Plein** en ga naar **Plein 1**.
   Je ziet: geen label "Messenaanval!" op Plein 1.
2. Ga naar **Plein 2** (De Boomgaard). Is het je eerste keer, dan vliegt het spel eerst over het plein; wacht tot het klaar is.
   Je ziet: naast de hoeve een label **"Messenaanval!"**, met eronder **"Aanval 1"**. Tijdens het overvliegen is het label er nog niet.
3. Tik op een klusje van Plein 2 zodat het werkmomentje begint.
   Je ziet: tijdens het werkmomentje is het label weg; daarna is het er weer.

**Test 2: ok / niet ok**

### Test 3. De eerste keer: de uitleg en aanval 1 (ongeveer 5 minuten)

1. Tik op **"Messenaanval!"**.
   Je ziet: drie kaartjes na elkaar: **"De messen vallen je plein aan."**, **"Kies een helper, tik een geel plekje."** en **"Red je
   fruitkratten!"**. Tik **Verder**, en op het laatste kaartje **Spelen!**.
2. Kijk naar het scherm.
   Je ziet: het plein van Plein 2, paadjes, gele plekjes en een stapel **fruitkratten** (de echte prent, geen grijze vakken). Staat er kort
   **"Laden..."**, wacht dan even: de kratten komen.
3. Tik meteen op **Start**, zonder helper.
   Je ziet: **"Zet eerst een helper op een plekje."** De aanval begint niet.
4. Tik onderaan **Kriek** en dan een geel plekje. Tik **Start**.
   Je ziet: de les **"Trek Kriek naar achteren en laat los!"** (en kleiner: **"Of tik Kriek, dan het mes."**). Doe wat er staat.
5. Speel de aanval uit.
   Je ziet bovenaan **"Golf 1 van 3"**, daarna golf 2 en 3. Het hele speelveld past op je scherm; niets valt rechts weg.

**Test 3: ok / niet ok**

### Test 4. Winnen (ongeveer 5 minuten)

1. Win een aanval.
   Je ziet: **"Gewonnen!"**, 1 tot 3 sterren, **"Alle kratten heel!"** of **"N kratten over"**, en **"+40 Zaadjes"** (1 ster), **"+60
   Zaadjes"** (2 sterren) of **"+90 Zaadjes"** (3 sterren).
2. Kijk naar de knoppen.
   Je ziet: **"Volgende: aanval N"**, **"Naar de hoeve"** en **"Nog eens"**.
3. Tik **"Naar de hoeve"**.
   Je ziet: **De Hoeve** met je Zaadjes (meer dan voor de aanval).

**Test 4: ok / niet ok**

### Test 5. Verliezen, de Herkansing en "Iets makkelijker" (ongeveer 10 minuten)

1. Verlies een aanval (zet bijvoorbeeld maar één helper neer en mik niet).
   Je ziet: **"Net niet!"** en een knop **"Herkansing"** (1 keer per dag gratis). De regel erbij zegt **"Herkansing: meteen opnieuw, je
   helpers blijven staan."** Er staat ook een knop **"Laat Kriek zelf mikken"** (tik daar nu nog niet op) en één tip, bijvoorbeeld **"Tip:
   trek Kriek naar achteren en laat los."**
2. Tik **"Herkansing"**.
   Je ziet: dezelfde aanval opnieuw. Je helpers staan nog op hun plek.
3. Verlies dezelfde aanval nog een keer.
   Je ziet: **"Net niet!"** met **"Probeer het nog eens!"** (je Herkansing van vandaag is op) en **"Volgende keer iets makkelijker!"**,
   de knop **"Laat Kriek zelf mikken"** en één tip. Onderaan staat **"Nog eens"**: opnieuw spelen kan altijd, je hoeft niet tot morgen te
   wachten. Tik **"Laat Kriek zelf mikken"**: dan staat er **"Kriek mikt nu zelf. Uitzetten kan in de Hoeve."**
4. Speel die aanval opnieuw.
   Je ziet: bovenaan **"Iets makkelijker"** (op een smal scherm mag het op twee regels staan of **"Makkelijker"** zeggen, maar het is nooit
   afgesneden). In De Hoeve staat: **"Aanval N is nu iets makkelijker."**

**Test 5: ok / niet ok**

### Test 6. Nieuw fruit in aanval 2, 3 en 4 (verspreid over een paar aanvallen)

1. Begin aanval 2.
   Je ziet: een kaartje **"Nieuw: Citroen!"** met **"Citroen spat zuur op groepjes."** en **"Tik Citroen, dan een pad."**
2. Begin aanval 3.
   Je ziet: **"Nieuw: Pompoen!"** met **"Pompoen is een muur op het pad."** en **"Duwt een mes? Tik: Duw!"**
3. Begin aanval 4.
   Je ziet: **"Nieuw: Bijenkast!"** met **"Bijenkast maakt messen traag."** en **"Zet hem vlak bij een pad."**
4. Tik onderaan op een helper die nog op slot is (in aanval 2 bijvoorbeeld Pompoen).
   Je ziet: **"Op slot"** en **"Na aanval N"**.
5. Kijk naar een plekje met **"Op slot"** op het speelveld (dat plekje krijg je later van de Pleinmeester).
   Je ziet: de tekst "Op slot" ligt niet over de kratten, niet over "Laden..." en niet over een ander plekje.

**Test 6: ok / niet ok**

### Test 7. De Hoeve (ongeveer 5 minuten)

1. Tik op het plein op **"Messenaanval!"** (na de eerste keer).
   Je ziet: **De Hoeve** op het plein, met **Zaadjes**, je **Helpers**, **"Kriek mikt zelf"** (Aan/Uit), de **Pleinmeester** en **"Je
   plein"**.
2. Maak een helper sterker (bijvoorbeeld Kriek naar level 2, 40 Zaadjes).
   Je ziet: **"Kriek is nu level 2."** en minder Zaadjes.
3. Wil je een helper naar level 3 of hoger en heb je geen nieuw level gespeeld, dan zie je: **"Nieuw level nodig. Speel een level."**
4. Kijk bij de **Pleinmeester**.
   Je ziet: opdrachtjes zoals **"Zet 3 verschillende helpers neer"** en **"Win aanval 3"**. Doe je er een, dan zie je **"Pleinmeester:
   ...!"** met de beloning.
5. Kijk bij **"Je plein"**.
   Je ziet: **"Herstellingen op Plein 2 helpen hier mee."** met het Hek, de Schuur, de Hangmat en de Fruitkar, elk **"Hersteld"** of **"Nog
   niet"**.
6. Zet **"Kriek mikt zelf"** op **Aan** en speel een aanval. Zet het daarna terug zoals jij het wilt.
   Je ziet: Kriek gooit ook als jij niet mikt.

**Test 7: ok / niet ok**

### Test 8. De baas (aanval 6, 7 of 8)

1. Begin aanval 6.
   Je ziet tijdens de aanval **"De baas komt!"** en **"Grote hakbijl: de baas! Raak hem vaak."** Ook op een smal scherm zie je de baas
   helemaal.

**Test 8: ok / niet ok**

### Test 9. De Dagaanval (na aanval 3; ongeveer 5 minuten)

1. Open De Hoeve vóór je aanval 3 won.
   Je ziet bij de Dagaanval: **"Na aanval 3"**.
2. Win aanval 3 en open de **Dagaanval**.
   Je ziet: **"Vandaag dezelfde aanval voor iedereen."**, **"Zet je helpers neer. Ze werken zelf."** en **"1 poging telt. Oefenen mag
   altijd."** Je helpers zijn vandaag allemaal level 3.
3. Tik **"Speel de Dagaanval"** en speel hem.
   Je ziet: **"Dagaanval klaar!"**, een **code** en **"+30 Zaadjes"**, en **"Morgen een nieuwe Dagaanval."** In De Hoeve: **"Vandaag: N
   van 10 kratten gered."**
4. Tik **"Oefenen"** en speel nog eens.
   Je ziet: **"Oefenen klaar!"** en **"Oefenen telt niet mee."** Je Zaadjes blijven hetzelfde.
5. Kijk de volgende dag na 7 uur 's ochtends.
   Je ziet: een nieuwe Dagaanval, en op het label op het plein **"Dagaanval klaar"**. Heb je de Dagaanval van die dag gespeeld, dan staat
   er weer je volgende aanval, bijvoorbeeld **"Aanval 4"**.

**Test 9: ok / niet ok**

### Test 10. Je plein helpt mee (tijdens aanvallen, als je die klusjes van Plein 2 al herstelde)

1. Speel een aanval met het **Hek** hersteld.
   Je ziet bij het eerste mes dat bij je kratten komt: **"Hek: dat mes mist!"**
2. Met de **Hangmat** hersteld: in de laatste golf **"Hangmat: dat mes slaapt!"**
3. Met de **Fruitkar** hersteld: **"Fruitkar: 1 krat gered!"**
4. Met de **Schuur** hersteld: win een aanval waarin je een krat verloor. Je ziet op het einde: **"Schuur: 1 krat weer heel!"**
5. Kijk op de uitslag van zo'n aanval.
   Je ziet: **"Je plein redt 1 krat."** (of **"Je plein redt N kratten."**).
6. Open het **Klusbord** van Plein 2 bij een van die klusjes.
   Je ziet: één regel extra, bijvoorbeeld bij het Hek **"Bij een aanval: 1e mes breekt niets."** (onder "Je krijgt:"). Open je De Hoeve op
   het plein en sluit je ze weer, dan glinstert er op de plekjes van die klusjes een sterretje, nog ongeveer 2 seconden na het sluiten.

**Test 10: ok / niet ok**

### Test 11. Plein 2 af: een veilig plein (als Plein 2 helemaal af is)

1. Maak het **Bloesemfeest** van Plein 2.
2. Open De Hoeve.
   Je ziet: **"Plein 2 is veilig. De messen oefenen nog."** en **"Veilig plein"**.
3. Win een aanval.
   Je ziet: je krijgt nog altijd Zaadjes. De Dagaanval telt ook nog.

**Test 11: ok / niet ok**

### Test 12. Klanten wachten langer (bij je volgende Fruitmarkt, als Plein 2 af is)

1. Open het **Klusbord** bij het **Bloesemfeest** van Plein 2.
   Je ziet een regel **"Klanten wachten langer."**
2. Speel een **Fruitmarkt**.
   Je ziet: je klanten wachten wat langer dan vroeger (10 %). Het blijft een gewone markt. (In duels, het toernooi en de arena verandert
   er niets.)

**Test 12: ok / niet ok**

### Test 13. Engels (ongeveer 3 minuten)

1. Zet de taal op **English** (tandwiel > taal). Tik **Play** > **Square** > Plein 2.
   Je ziet: **"Knife Raid!"** op het plein. In De Hoeve: **"The Farm"**, **"Seeds"**, **"Square master"**, **"Daily Raid"**. Nergens staat
   nog Nederlands in de Messenaanval.
2. Zet de taal terug op Nederlands.

**Test 13: ok / niet ok**

### Test 14. Een smal scherm (ongeveer 5 minuten, op je pc)

1. Open je testpagina in Chrome op je pc en druk op **Ctrl+F5**.
2. Druk op **F12** en daarna op **Ctrl+Shift+M**. Bovenaan het spel verschijnt een balk met twee getallen (de breedte en de hoogte).
3. Klik op het eerste getal, typ `320` en druk op **Enter**. Klik op het tweede getal, typ `568` en druk op **Enter**.
4. Open de Messenaanval op Plein 2 en speel een stukje van een aanval.
   Je ziet: het hele speelveld past (het mes en de ring van de les vallen niet weg), de kaartjes en hun knoppen passen, het label op het
   plein staat niet over iets anders.
5. Druk op **Ctrl+Shift+M** en dan op **F12** om alles weer gewoon te zetten.

**Test 14: ok / niet ok**

### Testprofielen (test 15 tot en met 20)

Een testprofiel is een apart spel op hetzelfde toestel. Je echte spel wordt nooit aangeraakt; je kunt altijd terug. Wat **niet** meewisselt
(dat hoort bij je toestel, niet bij een profiel): of je meldingen toestaat, de meldingen van je browser, je keuze over reclame (de vraag
van Google), je aankopen en het uitnodigen van vrienden. Een testprofiel kan **niet koppelen** met een ander toestel.
Speel je ook in Chrome op je pc: sluit dan eerst alle andere tabbladen met het spel, voor je wisselt.

### Test 15. Testprofielen openzetten (ongeveer 2 minuten)

1. Tik op het **tandwiel**. Tik **5 keer snel** (binnen 3 seconden) op de titel **"Instellingen en hulp"**.
   Je ziet: onderaan een deel **"Testprofielen"**, met **"Mijn echte spel"** en de knop **"Nieuwe speler starten"**.

**Test 15: ok / niet ok**

### Test 16. Nieuwe speler starten (ongeveer 10 minuten)

1. Schrijf je level, je sap en je hartjes op.
2. Tik **"Nieuwe speler starten"**.
   Je ziet: een kaartje **"Nieuwe speler starten?"**. Tik **"Start als nieuwe speler"**.
   Je ziet: het spel start opnieuw, zoals voor iemand die het voor het eerst speelt (level 1, de eerste uitleg).
3. Speel een paar levels zoals een nieuwe speler.
   Je ziet: bovenaan op de menuschermen **"Testprofiel 1"**. Tik daarop: het tandwiel opent bij "Testprofielen".

**Test 16: ok / niet ok**

### Test 17. Terug naar je echte spel (ongeveer 2 minuten)

1. Open **"Testprofielen"** (tandwiel, of tik op **"Testprofiel 1"**). Tik bij **"Mijn echte spel"** op **"Wissel"**.
   Je ziet: het spel laadt opnieuw. Geen "Testprofiel" meer bovenaan.
2. Kijk naar je level, je sap en je hartjes.
   Je ziet: dezelfde getallen als in test 16, stap 1. Je Plein en je Messenaanval staan zoals je ze liet.
3. Wissel nog eens naar **"Testprofiel 1"** en terug.
   Je ziet: in het testprofiel staat je nieuwe speler nog zoals je hem liet.

**Test 17: ok / niet ok**

### Test 18. Duels en het toernooi in een testprofiel (ongeveer 5 minuten)

1. Speel in **"Testprofiel 1"** een **willekeurig duel** of een ronde van het toernooi.
   Je ziet: het werkt zoals in je echte spel.
2. Probeer in het testprofiel te **koppelen** met een ander toestel.
   Je ziet: dat kan niet in een testprofiel.

**Test 18: ok / niet ok**

### Test 19. De noodknop (alleen als het gebeurt)

Zie je ooit een kaartje **"Online staat uit"**? Dan is er bij het wisselen iets misgelopen. Tik op **"Terug naar mijn echte spel"**.
Je ziet: **"Terug in je echte spel"** en **"Je echte spel is veilig. Online staat weer aan."** Lukt dat niet, dan zegt het kaartje
**"Stuur een schermafbeelding naar de maker"**: doe dat, met de code die erbij staat. Er wordt nooit iets gewist.

**Test 19: niet gebeurd / ok / niet ok**

### Test 20. Opruimen (als je klaar bent met testen)

1. Ga naar **"Mijn echte spel"** (test 17). Tik in **"Testprofielen"** bij elk testprofiel op **"Verwijder"**.
   Je ziet: alleen **"Mijn echte spel"** blijft over.
2. Doe dit zeker **vóór de productie**: in de productieversie zijn de testprofielen uit.

**Test 20: ok / niet ok**

### Uitkijkpunten (geen test; zeg het als het je stoort)

- **W1. "Boem!" is zeldzaam.** Op de Fruitmarkt kan je katapult via de Luifel ketsen ("Boem!"), maar alleen in een smalle hoek (ongeveer 5
  graden). Het komt dus niet vaak voor. Zo is het gebouwd; er verandert niets, tenzij jij het vraagt.
- **W2. De Dagaanval is vrij makkelijk.** Op Plein 2 redt een rustige speler meestal 8 à 9 van de 10 kratten (op het bord van Plein 1 zou
  dat ongeveer 6 zijn). Zo aanvaard, want alleen Plein 2 heeft aanvallen. Vind je hem te makkelijk, zeg het.
- **W3. Een smal scherm (320 pixels breed).** De kaartjes, de knoppen en het hele speelveld zijn nagekeken op 320, 360, 390, 412 en 430
  pixels breed. Zie je op je eigen telefoon toch iets dat afgesneden is of over iets anders staat, stuur een schermafbeelding.

## Deel B. De lijst van v0.39 (Het Plein)

Doe de testen van `TESTLIJST-v0.39.md` (Het Plein, de Blaadjes, Plein 1 en Plein 2, de oogst, het Fruitboek), met twee verschillen:
- **Test 0 van die lijst sla je over**: test 0 hierboven vervangt hem. Waar die lijst **"Versie v0.39.0"** zegt, zie je nu **"Versie
  v0.40.0"**.
- Op Plein 2 staat nu ook het label **"Messenaanval!"** (deel A). Bij het Hek, de Schuur, de Hangmat en de Fruitkar van Plein 2 en bij het
  Bloesemfeest staat op het Klusbord één regel meer dan in die lijst.

Typ in het zwarte venster `notepad %USERPROFILE%\dont-slice-me\TESTLIJST-v0.39.md` en druk op **Enter**.

**Deel B: ok / niet ok** (zet bij elke test van die lijst ok of niet ok)

## Deel C. De lijst van v0.38.2 (het toernooi, de Fruitkatapult, de reclame, de hartjes)

Doe de testen van `TESTLIJST-v0.38.2.md` (elke week De Grote Redding, de Fruitmarkt met de Fruitkatapult, de korte reclame vóór je
uitslag, minder gratis hartjes), met twee verschillen:
- **Test 0 van die lijst sla je over**: test 0 hierboven vervangt hem (de `firebase deploy` en de controle `v: 40` staan in
  `UITROL-STAPPEN.md`, "Wat jij moet doen bij v0.40", deel 1). Waar die lijst **0.38.2** zegt, zie je nu **0.40.0**.
- De reclame (deel C van die lijst) test je op je **telefoon**.

Typ in het zwarte venster `notepad %USERPROFILE%\dont-slice-me\TESTLIJST-v0.38.2.md` en druk op **Enter**.

**Deel C: ok / niet ok** (zet bij elke test van die lijst ok of niet ok)

Klaar? Stuur me je lijst met "ok" en "niet ok". Wat niet ok is, maak ik eerst.
