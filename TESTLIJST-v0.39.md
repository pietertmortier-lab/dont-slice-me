# Testlijst v0.39 - jouw test (versie 1, december 2026, voor app 0.39.0)

Dit is de lijst voor jouw test van v0.39: **Het Plein**. Elke test duurt een paar minuten. Zet na elke test **ok** of **niet ok** en stuur
me de lijst. Wat niet ok is, maak ik eerst.

Wat er nieuw is:
- **Een nieuw tabblad: Plein.** Onder **Spelen**, meteen rechts van **Levels**.
- **Blaadjes.** Je verdient ze door levels te spelen. Daarmee herstel je het plein dat de messen kapot sloegen.
- **Plein 1 (het Marktplein) en Plein 2 (De Boomgaard)**, elk met 11 klusjes. Elk klusje geeft je iets: een bedje voor je fruit, hulp
  voor je katapult op de Fruitmarkt, de Fruitboek-schuur, of een feest.
- **Een balk bovenaan** telt wat je al herstelde. Is een plein af, dan zie je een kort filmpje en is het plein **voor altijd verdedigd**.
- **Elke dag een oogst** van je planten: een fooi voor je volgende Fruitmarkt.
- **Het Fruitboek**: een boek met een bladzijde per fruit dat je hebt (Verzamel > Fruit).
- Na Plein 2: **"Volgend hoofdstuk komt eraan!"**

**Belangrijk.** Speel gewoon, op je eigen telefoon (de S26+). Verander je echte spel niet met trucjes.
- Heb je al een hoog level, dan krijg je bij de eerste keer op het Plein meteen een cadeautje van Blaadjes (10, plus 1 per 5 levels,
  hoogstens 40). Daarmee kun je meteen beginnen.
- Elk nieuw level geeft daarna Blaadjes, en elke keukengang geeft er **3** extra.
- **Deel A tot en met D** doe je na elkaar. Plein 2 gaat pas open als Plein 1 helemaal af is.

**Eerlijk vooraf: wat Claude niet kon testen.**
- Hoe het **voelt**: of het herstellen leuk is, of het filmpje en het overvliegen niet te lang duren, of de prenten mooi genoeg zijn op
  je eigen scherm, en hoe snel het plein loopt op een echte telefoon.
- De echte server, twee echte telefoons via internet, echte reclame en aankopen.
- Wat wel getest is: De nieuwe controles van het Plein (de Blaadjes, de prenten, het scherm, beide pleinen, de klusjes, de bedjes, de gebouwen, de hulp voor de Fruitkatapult, de oogst, de balk met het filmpje, het Fruitboek en hoe alles samenwerkt): 197 controles, allemaal geslaagd op precies de versie die je uploadt, en de controles van het samenspel mislukken op een versie zonder die verandering, zoals het hoort. De oude controles van de tabbladen, de Fruitmarkt en de Fruitkatapult met alles van het Plein aan: 474 controles, allemaal geslaagd. Zes oude controles verwachtten Plein nog achteraan in de rij; ze zijn aangepast aan de nieuwe volgorde (Levels, Plein, Duels, Toernooi, Seizoen), en zonder die aanpassing mislukken precies die zes. De volledige automatische test van het spel (2.174 controles) in één keer doorlopen, zonder foutmeldingen op de pagina: alles klopt, behalve 8 controles die op deze pc altijd mislukken (ze vergelijken beelden tot op de pixel of hangen af van de datum; ze mislukken ook op v0.38.2). Oude spellen laden goed (7 oude gevallen en een spel van v0.38.2 op level 210, ook als twee toestellen samenkomen). De server is niet veranderd (versie 40, hetzelfde bestand als bij v0.38.2). Claude maakte 296 foto's op 320 en 390 pixels breed, in het Nederlands en het Engels, en bekeek van elk scherm er minstens één. Het spel is twee keer opnieuw gebouwd: beide keren precies hetzelfde, en een derde keer verandert er niets.

## Test 0. De telefoon naar 0.39.0 (eerst doen)

1. Doe eerst de stappen van **"Wat jij moet doen bij v0.39"** in `UITROL-STAPPEN.md`, deel 1 tot en met 3.
   Je ziet: in Play Console staat bij de interne test "Beschikbaar voor interne testers".
2. Op de **S26+**: open de **Play Store**, zoek **Don't Slice Me!** en tik **Bijwerken**.
   Je ziet: de knop wordt **Openen** als de update binnen is.
3. Open de app en tik op het **tandwiel**. Scrol helemaal naar beneden.
   Je ziet: **"Versie v0.39.0"**. Sluit met de terugknop.

**Test 0: ok / niet ok**

## Deel A. Het Plein openen

### Test 1. Na de update (ongeveer 2 minuten)

1. Schrijf voor de update je level, je sap en je hartjes op.
2. Open de app na de update.
   Je ziet: dezelfde getallen. Er is niets weg.

**Test 1: ok / niet ok**

### Test 2. Het tabblad Plein (ongeveer 3 minuten)

1. Tik **Spelen**.
   Je ziet bovenaan vijf tabbladen, in deze volgorde: **Levels, Plein, Duels, Toernooi, Seizoen**. Geen enkel woord is afgesneden.
2. Tik **Plein** (de eerste keer).
   Je ziet: het spel vliegt eerst langzaam over het hele plein, van boven naar beneden, en stopt onderaan bij het eerste klusje. Wil je
   niet wachten, tik dan op het scherm (**"Tik om over te slaan"**).
3. Daarna praten twee figuren in een wolkje: Perla Peer zegt **"Welkom op het plein! De messen sloegen alles stuk."** en Opa Rozijn
   **"Elk level geeft Blaadjes. Daarmee herstellen we alles."** Tik om verder te gaan.
4. Kijk bovenaan.
   Je ziet: een balk **"Plein 1: 0/11 hersteld"** en rechts je **Blaadjes**.
5. Ga naar een ander tabblad en dan terug naar **Plein**.
   Je ziet: het spel vliegt **niet** nog eens over het plein, en de figuren zeggen niet nog eens hetzelfde.

**Test 2: ok / niet ok**

### Test 3. Je eerste herstel, met het handje (ongeveer 3 minuten)

1. Je ziet een handje dat naar een label met een blaadje wijst, met **"Tik op het blaadje om te herstellen."** Tik op dat label (bij de
   kapotte kraam).
   Je ziet: het **Klusbord** met een kaartje: **"Je krijgt:"** **"Kraam: je fruitkraam is weer heel."** en de knop **"Herstel · 1
   Blaadje"**. Het handje wijst nu naar die knop: **"Tik op Herstel om te betalen."**
2. Tik **Herstel**.
   Je ziet: iemand werkt aan de kraam (stofwolkjes, ongeveer 2 seconden). Daarna veegt de herstelde kraam van onder naar boven over de
   kapotte. De balk zegt **"Plein 1: 1/11 hersteld"** en je hebt 1 Blaadje minder.
3. Doe zo ook het tweede en het derde klusje.
   Je ziet: het handje helpt bij de eerste drie klusjes, daarna niet meer. Je kunt het wolkje of het handje altijd wegtikken.

**Test 3: ok / niet ok**

### Test 4. Te weinig Blaadjes (ongeveer 5 minuten)

1. Gebruik je Blaadjes tot je er te weinig hebt voor het volgende klusje. Tik dat klusje aan.
   Je ziet: de knop is grijs, met **"Nog 2 Blaadjes nodig. Speel een level."** (het getal hangt af van wat je nog hebt).
2. Speel en kom op een **nieuw** level (een level waar je nog nooit was).
   Je ziet: tijdens de poging een groen tekstje boven je fruit, bijvoorbeeld **"+1 Blaadje"** of **"+2 Blaadjes"** (het getal hangt af
   van je level).
3. Haal je een keukengang (elke 5 levels)?
   Je ziet: op het kaartje van de keukengang een regel **"+... Blaadjes"** (de 3 extra van de keukengang zitten erin), en als er een
   klusje klaarstaat dat je nu kunt betalen ook **"· 1 klusje klaar"**. Tik je op die regel na de poging, dan ga je naar het Plein.

**Test 4: ok / niet ok**

## Deel B. Wat je herstelt, geeft je iets

### Test 5. Bedjes voor je fruit (ongeveer 3 minuten)

1. Herstel het **druivenbed**, het **aardbeienbed**, de **kersenboom** of de **citroenkuip**.
   Je ziet: op het kaartje bijvoorbeeld **"Druivenbed: je druif krijgt een thuis."** Had je dat fruit al toen je het Plein de eerste keer
   opende, dan is het bedje meteen klaar (je betaalt er niets voor) en staat je fruit er als plant.
2. Kijk naar een plant van een fruit dat je al lang hebt.
   Je ziet: hoe hoger de medaille van dat fruit, hoe groter en voller de plant.

**Test 5: ok / niet ok**

### Test 6. De Kassabel, de Luifel en de Werkplaats op de Fruitmarkt (ongeveer 10 minuten)

1. Herstel de **Kassabel** (klusje 5) en daarna de **Luifel** (klusje 3).
   Je ziet op de kaartjes: **"Kassabel: grotere kommen op de markt."** en **"Je katapult mikt makkelijker."**; **"Luifel: je katapult
   kan ketsen (Boem!)"**.
2. Herstel **Opa's werkplaats** (klusje 10): **"Werkplaats: hulp voor je katapult."** Tik daarna op de werkplaats op het plein.
   Je ziet: een kaartje van de Werkplaats met de drie levels, en een knop **"Bouw level 2, 8 Blaadjes"** (level 3 kost daarna **15**
   Blaadjes).
3. Speel tot je volgende **Fruitmarkt** (na de volgende nieuwe keukengang). Trek je katapult naar achteren.
   Je ziet: de kommen van je klanten zijn wat groter. Met de Werkplaats zie je tijdens het trekken een dunne gouden lijn naar elke klant
   die het fruit wil dat je geladen hebt.
4. Lukt het om een stuk tegen de luifel te laten ketsen zodat het in een kom valt (dat is zeldzaam)?
   Je ziet: **"Boem!"** boven die kom, ook boven de kom helemaal rechts, en niet over het woord van de kassa.

**Test 6: ok / niet ok**

### Test 7. De Keukendeur (ongeveer 2 minuten)

1. Herstel de **Keukendeur** (klusje 8): **"Keukendeur: je keuken staat op het plein."**
   Je ziet: de keuken op het plein. Staat er in je keuken iets klaar, dan komt er rook uit de schoorsteen en staat er een label
   **"+... sap"** bij. (Is je keuken nog dicht, dan staat er **"Na level 5"**.)
2. Tik op de keuken op het plein.
   Je ziet: je keuken gaat open. Ga met de terugknop terug naar het Plein.

**Test 7: ok / niet ok**

### Test 8. De oogst: 1 keer per dag (ongeveer 3 minuten, op een dag dat het uitkomt)

1. Heb je een fruit met een plant op het plein en een medaille van minstens **zilver**? Kijk op het plein.
   Je ziet: boven de hoogste plant een label **"Oogst!"**.
2. Tik op dat label.
   Je ziet: drie stuks fruit springen uit de plant in een mandje, met sterretjes en **"+Fooi"** en **"voor je volgende markt"**.
3. Tik nog eens op een plant.
   Je ziet: er gebeurt niets meer; de oogst kan maar **1 keer per dag** (de dag wisselt om 7 uur 's ochtends).
4. Speel tot je volgende **Fruitmarkt** en maak ze af.
   Je ziet bij de uitslag van de markt: **"Fooi van je plein: +... sap"**.

**Test 8: ok / niet ok**

## Deel C. Plein 1 af

### Test 9. Het Marktfeest en het filmpje (ongeveer 3 minuten)

1. Herstel alle 10 andere klusjes en daarna het laatste: **Marktfeest**.
   Je ziet op het kaartje: **"Marktfeest met confetti!"**, **"Je krijgt 1 reeksschild."** en **"Kiwibed: je kiwi krijgt een thuis."**
2. Tik **Herstel**.
   Je ziet een kort filmpje (ongeveer 7 seconden): de herstelde plekken lichten een voor een op, het fruit juicht, de bel, confetti en
   een vaandel met een schild: **"Plein 1 is heel! Voor altijd verdedigd."** Daarna het kaartje van het feest. Tikken slaat het filmpje
   over (**"Tik om over te slaan"**).
3. Kijk bovenaan.
   Je ziet: de balk is goud: **"Plein 1 is heel! Voor altijd verdedigd."** Het plein blijft feestelijk (vlaggetjes en lampjes).
4. Ga weg en kom terug naar het Plein.
   Je ziet: een kort vrolijk welkom, maar niet nog eens het hele filmpje.

**Test 9: ok / niet ok**

### Test 10. Naar Plein 2 (ongeveer 2 minuten)

1. Scrol op het Plein helemaal naar boven.
   Je ziet in de mist: **"Plein 2 is open! Tik hier."**
2. Tik daarop.
   Je ziet: Plein 2, De Boomgaard (een oude hoeve met witte muren in de lente). Het spel vliegt er eerst eens over (tik om over te
   slaan). Daarna zegt Kees **"Achter dit hek lag vroeger de boomgaard van Opa."** en Perla **"Dan maken we hem samen weer mooi!"**
3. Kijk bovenaan.
   Je ziet: **"Plein 2: 0/11 hersteld"** (of meer, als bedjes van fruit dat je al hebt meteen klaar zijn).

**Test 10: ok / niet ok**

## Deel D. Plein 2: De Boomgaard

### Test 11. De klusjes van Plein 2 (ongeveer 10 minuten, verspreid over een paar levels)

1. Herstel het **Hek** (**"Hek: Plein 2 gaat open."**) en daarna de andere klusjes zodra je genoeg Blaadjes hebt.
   Je ziet: zoals op Plein 1 een kaartje met wat je krijgt, bijvoorbeeld **"Appelboom: je appel krijgt een thuis."** of
   **"Pruimengat: je pruim krijgt een thuis."**
2. Zet de taal even op **English** (tandwiel > taal) en tik het pruimenklusje aan.
   Je ziet: **"Plum patch: your plum gets a home."** Zet de taal terug op Nederlands.
3. Herstel de **Schuur** (**"Schuur: tik erop voor het Fruitboek."**) en tik daarna op de schuur.
   Je ziet: het **Fruitboek** gaat open, over het Plein. De terugknop sluit alleen het boek.

**Test 11: ok / niet ok**

### Test 12. Heen en weer tussen de pleinen (ongeveer 2 minuten)

1. Zoek op Plein 2 het label van de deur naar Plein 1 en tik erop.
   Je ziet: Plein 1, gouden balk.
2. Ga via de deur weer naar Plein 2. Ga daarna naar een ander tabblad en terug naar **Plein**.
   Je ziet: het spel opent het plein waar je het laatst was.

**Test 12: ok / niet ok**

### Test 13. Het Bloesemfeest en "Volgend hoofdstuk komt eraan!" (ongeveer 3 minuten)

1. Herstel alle 10 andere klusjes van Plein 2 en daarna het laatste: **Bloesemfeest**.
   Je ziet op het kaartje: **"Bloesemfeest met confetti!"**, **"Je krijgt 1 reeksschild."** en **"Plein 2 voor altijd verdedigd."**
2. Tik **Herstel**.
   Je ziet: het filmpje van Plein 2, daarna het kaartje. De balk: **"Plein 2 is heel! Voor altijd verdedigd."**
3. Scrol helemaal naar boven.
   Je ziet in de mist: **"Volgend hoofdstuk komt eraan!"** Tikken doet niets (er is nog geen derde plein).
4. Zet de taal op **English**.
   Je ziet: **"Next chapter coming soon!"** en de balk **"Square 2 is whole! Defended forever."** Zet de taal terug op Nederlands.

**Test 13: ok / niet ok**

## Deel E. Het Fruitboek

### Test 14. Het boek bladeren (ongeveer 3 minuten)

1. Tik **Verzamel** > **Fruit**.
   Je ziet: boven je fruit een knop **"Fruitboek"** met een boekje en het aantal bladzijden.
2. Tik **Fruitboek**.
   Je ziet: de bladzijde van je gekozen fruit: de naam, "1 / ..." (welke bladzijde), de plant, de medaille (of **"Nog geen
   medaille"**), het gerecht en een stukje **Verhaal** (of **"Nog geen verhaal."**).
3. Veeg naar links en naar rechts, of tik **Vorige** en **Volgende**.
   Je ziet: de bladzijden schuiven. Alleen fruit dat je echt hebt, heeft een bladzijde.
4. Sluit met het kruisje en open het opnieuw; sluit daarna met de terugknop.
   Je ziet: beide keren gaat het boek dicht en zie je het Fruit-scherm.

**Test 14: ok / niet ok**

## Deel F. Engels, een smal scherm en alles samen

### Test 15. Engels (ongeveer 3 minuten)

1. Zet de taal op **English** (tandwiel > taal). Tik **Play** > **Square**.
   Je ziet: de balk in het Engels, bijvoorbeeld **"Square 1: 4/11 repaired"**, en de kaartjes in het Engels (bijvoorbeeld **"Repair · 2
   Leaves"**). Nergens staat nog Nederlands op het Plein.
2. Zet de taal terug op Nederlands.

**Test 15: ok / niet ok**

### Test 16. Een smal scherm (ongeveer 5 minuten, op je pc)

1. Open je testpagina in Chrome op je pc (dezelfde link als bij v0.38.2) en druk op **Ctrl+F5**.
2. Druk op **F12** en daarna op **Ctrl+Shift+M**. Bovenaan het spel verschijnt een balk met twee getallen (de breedte en de hoogte).
3. Klik op het eerste getal, typ `320` en druk op **Enter**. Klik op het tweede getal, typ `568` en druk op **Enter**.
4. Tik **Spelen** > **Plein**.
   Je ziet: de vijf tabbladen passen, de balk bovenaan past naast je Blaadjes, en de tekst in de mist staat niet onder het
   Blaadjes-vakje.
5. Druk op **Ctrl+Shift+M** en dan op **F12** om alles weer gewoon te zetten.

**Test 16: ok / niet ok**

### Test 17. Je pc en je telefoon samen (ongeveer 3 minuten)

1. Speel een klusje op de S26+. Open daarna je testpagina in Chrome op je pc (met hetzelfde spel gekoppeld) en druk op **Ctrl+F5**.
   Je ziet op het Plein dezelfde klusjes klaar en dezelfde Blaadjes.
2. Speel één **willekeurig duel** (Spelen > Duels).
   Je ziet: het duel speelt zoals vroeger. Duels, het toernooi en de minispelletjes geven geen Blaadjes.

**Test 17: ok / niet ok**

Klaar? Stuur me je lijst met "ok" en "niet ok". Wat niet ok is, maak ik eerst.
