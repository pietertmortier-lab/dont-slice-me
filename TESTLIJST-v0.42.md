# Testlijst v0.42 - jouw test (versie 1, december 2026, voor app 0.42.0)

(Deze lijst hoort bij de testversie v0.42. Voor v0.43, de productieversie, gebruik je `TESTLIJST-v0.43.md`. Begin bij die lijst.)

Dit is de lijst voor jouw test van v0.42. Ze heeft twee delen:
- **Deel A: nieuw in v0.42** (Plein 3 tot 6, de Messenaanval tot aanval 24, de grotere welkomstgift, de tip na drie keer hetzelfde verlies
  en het Plein op een breed scherm), hieronder in detail.
- **Deel B: v0.41**: de lijst `TESTLIJST-v0.41.md`, voor de testen die je nog niet deed, met de verschillen hieronder.

Elke test duurt een paar minuten, tenzij er iets anders staat. Zet na elke test **ok** of **niet ok** en stuur me de lijst. Wat niet ok is,
maak ik eerst.

Wat er nieuw is in v0.42:
- **Vier nieuwe pleinen.** Na het feest van Plein 2 gaan de pleinen verder: **Plein 3, De Moestuin** (Sjef Zuurkool), **Plein 4, De
  Tropenkas** (Lien), **Plein 5, Het Terras** (Pien) en **Plein 6, De Heuvel** (Opa Rozijn). Elk heeft 11 klusjes, nieuwe planten en een
  feest. Na Plein 6: **"Volgend hoofdstuk komt eraan!"**.
- **De Messenaanval gaat verder tot aanval 24**: vier aanvallen per nieuw plein, elk plein met een nieuwe helper, een nieuw mes en een baas
  met een eigen waarschuwing.
- **Een grotere welkomstgift Blaadjes** voor wie al ver was toen het Plein kwam (tot 70 in plaats van 40).
- **Een tip**: verlies je drie keer na elkaar dezelfde aanval met je helpers op dezelfde plek, dan zegt het spel **"Zet je helpers eens op
  een andere plek."**
- **Het Plein op een breed scherm** (je pc): het pilletje met je Blaadjes en de balk blijven bij het plein.

**Belangrijk.** Speel gewoon, op je eigen telefoon (de S26+). Verander je echte spel niet met trucjes.
- **De nieuwe pleinen test je met de testprofielen.** Ze raken je echte spel niet en je kunt altijd terug.
- Wil je snel door de aanvallen? Zet in De Hoeve **"Kriek mikt zelf"** op **Aan**.
- De Messenaanval van Plein 3 tot 6 (aanval 9 tot 24) haal je pas na aanval 1 tot 8. Daarom zijn er twee nieuwe klare profielen:
  **"Plein 3 klaar"** (aanval 9 is de volgende) en **"Plein 6 klaar"** (aanval 21 is de volgende).

**Eerlijk vooraf: wat Claude niet kon testen.**
- Hoe het **voelt**: of de nieuwe pleinen leuk zijn om te herstellen, of aanval 9 tot 24 en hun bazen eerlijk zijn met je vingers, of de
  pleinen er mooi genoeg uitzien op je eigen scherm, en hoe vlot het loopt op een echte telefoon.
- Het wisselen van testprofielen op een echte telefoon. De echte server, echte reclame en aankopen.
- Wat wel getest is: 132 nieuwe controles voor v0.42 (de vier nieuwe pleinen, de Messenaanval tot aanval 24, de welkomstgift, de tip, het
  brede scherm en de twee nieuwe klare profielen) slagen allemaal op precies de versie die je uploadt. De oude controles slagen ook (130 van
  v0.41, 166 van v0.40, 474 van de oude tabbladen, de Fruitmarkt en de katapult, 197 van v0.39); met alles van v0.42 aan zijn er alleen de
  verschillen die we verwachtten. De volledige automatische test (2602 controles) slaagt op de definitieve versie; één controle liep één
  keer vast bij het laden en slaagde daarna wel. Tien oude spellen (v0.32.16 tot v0.41) laden in v0.42 en er gaat niets verloren, ook heen
  en terug tussen v0.42 en v0.41. Aanval 9 tot 24 zijn duizenden keren nagespeeld met alle echte helpers: met helpers op Lv5 wint bijna elke
  opstelling, ook tegen de bazen; met helpers op Lv3 is aanval 12 het moeilijkst (twee op drie opstellingen winnen). De server blijft versie
  40. De productieversie heeft geen testprofielen. De pleinen en de lijst "Pleinen" passen op schermen van 320, 390, 430 en 768 breed. De
  versie is twee keer gebouwd en is twee keer precies hetzelfde; een tweede ronde verandert niets. De versiecontroles slagen op v0.42;
  zonder de versiestap mislukken precies de controles die de versie vastleggen.

## Test 0. Je telefoon naar 0.42.0 (eerst doen)

1. Doe eerst de stappen van **"Wat jij moet doen bij v0.42"** in `UITROL-STAPPEN.md`, stap 1 tot en met 6d (de commit nakijken, de push,
   de controle `v: 40`, de app bouwen, de upload en de releaseopmerkingen).
   Je ziet: in Play Console staat bij de interne test "Beschikbaar voor interne testers".
2. Op de **S26+**: open de **Play Store**, zoek **Don't Slice Me!** en tik **Bijwerken**.
   Je ziet: de knop wordt **Openen** als de update binnen is.
3. Open de app en tik op het **tandwiel**. Scrol helemaal naar beneden.
   Je ziet: **"Versie v0.42.0"**. Sluit met de terugknop.

**Test 0: ok / niet ok**

## Deel A. Nieuw in v0.42

### Test 1. Na de update: je echte spel en je Blaadjes (ongeveer 3 minuten)

1. Schrijf vóór de update je level, je sap en je hartjes op. Tik ook **Spelen** > **Plein** en schrijf op hoeveel **Blaadjes** er in het
   pilletje bovenaan staat.
2. Open de app na de update.
   Je ziet: hetzelfde level, sap en hartjes. Er is niets weg.
3. Tik **Spelen** > **Plein**.
   Je ziet: **30 Blaadjes meer** dan in stap 1 (de grotere welkomstgift: wie al ver was toen het Plein kwam, krijgt nu 70 in plaats van 40).
   Speelde je tussendoor een level, dan komen daar nog de Blaadjes van dat level bij.

**Test 1: ok / niet ok**

### De testprofielen (lees dit eerst)

Een **testprofiel** is een apart spel op hetzelfde toestel. Je echte spel wordt nooit aangeraakt; je kunt altijd terug.
- Je zet ze open met **5 snelle tikken** op de titel **"Instellingen en hulp"** (bij het tandwiel).
- Elk testprofiel **start als een nieuwe speler**: het spel vraagt je naam, zoals bij iedereen die voor het eerst speelt. Typ een
  verzonnen naam, bijvoorbeeld "Test 1".
- Naast **"Nieuwe speler starten"** zijn er vijf **klare profielen** (nieuwe spelers die al verder in het spel zijn):
  - **"Plein 1 aanval (nieuw)"**: level 1, je eerste Messenaanval wacht.
  - **"Eetzaal steiger"**: level 100, Plein 1 af, Plein 2 open.
  - **"Eetzaal Chef"**: level 195, Plein 1 af, je Eetzaal open, ongeveer 748 Blaadjes. Hiermee herstel je Plein 2 tot 6 (test 4 tot 9).
  - **"Plein 3 klaar"** (nieuw): level 45, Plein 1 en 2 af, aanval 1 tot 8 gewonnen. **Aanval 9** (op Plein 3) is de volgende. Plein 3
    is open, maar nog niets is hersteld; je hebt 10 Blaadjes en 720 Zaadjes.
  - **"Plein 6 klaar"** (nieuw): level 160, Plein 1 tot 5 af, aanval 1 tot 20 gewonnen. **Aanval 21** (op Plein 6) is de volgende. Plein 6
    is open, maar nog niets is hersteld; je hebt 66 Blaadjes en 1800 Zaadjes.
- Zo **start** je een klaar profiel: tik op zijn naam bij **"Klare profielen"**, dan op **"Start dit profiel"**, en typ een verzonnen naam.
  Je **wisselt** tussen je echte spel en je testprofielen met **"Wissel"** (in **"Testprofielen"**). Je kunt hoogstens 5 testprofielen
  hebben: heb je er 5, dan staan de knoppen van de klare profielen uit; tik eerst bij een oud testprofiel op **"Verwijder"**.
- Een testprofiel kan **niet koppelen** met een ander toestel (in geen van beide richtingen).
- Speel je ook in Chrome op je pc: sluit dan eerst alle andere tabbladen met het spel, voor je wisselt.

### Test 2. Een nieuwe speler starten (ongeveer 3 minuten)

1. Tik op het **tandwiel**. Tik **5 keer snel** (binnen 3 seconden) op de titel **"Instellingen en hulp"**.
   Je ziet: onderaan **"Testprofielen"**, met **"Mijn echte spel"**, de knop **"Nieuwe speler starten"** en de **"Klare profielen"**: vijf
   knoppen, van **"Plein 1 aanval (nieuw)"** tot **"Plein 6 klaar"**.
2. Tik **"Nieuwe speler starten"** en bevestig.
   Je ziet: het spel laadt opnieuw en vraagt je naam, zoals bij een nieuwe speler. Typ een verzonnen naam.
3. Kijk bovenaan op de menuschermen.
   Je ziet: **"Testprofiel 1"** (of een ander getal), level 1 en geen sap van je echte spel.
4. Open **"Testprofielen"** en tik bij **"Mijn echte spel"** op **"Wissel"**.
   Je ziet: het spel laadt opnieuw, je echte spel is terug, met dezelfde getallen als in test 1.
5. Tik in **"Testprofielen"** bij dit testprofiel op **"Verwijder"**. (Je kunt hoogstens 5 testprofielen hebben, en voor de testen
   hierna heb je er vijf nodig.)

**Test 2: ok / niet ok**

### Test 3. De tip na drie keer hetzelfde verlies (ongeveer 10 minuten; in "Plein 1 aanval (nieuw)")

1. Start het klare profiel **"Plein 1 aanval (nieuw)"** (tik erop en dan **"Start dit profiel"**). Typ een verzonnen naam.
2. Speel aanval 1 (de les) gewoon uit en win. Zet daarna in De Hoeve **"Kriek mikt zelf"** op **Uit** (als hij aan staat).
3. Begin aanval 2. Zet maar **één** helper neer en mik niet, zodat je verliest.
   Je ziet: **"Net niet!"** en de grote knop **"Nog eens"**.
4. Tik **"Nog eens"** (je helper blijft staan) en verlies nog eens, zonder iets te verplaatsen. Doe dat een derde keer.
   Je ziet: na het **derde** verlies op het kaartje een groene regel **"Zet je helpers eens op een andere plek."** Na het eerste en het
   tweede verlies staat die regel er niet.
5. Zet je helper op een ander plekje en verlies nog eens.
   Je ziet: de groene regel staat er niet (met een andere opstelling begint het tellen opnieuw).

**Test 3: ok / niet ok**

### Test 4. "Eetzaal Chef": Plein 2 afmaken en Plein 3 openen (ongeveer 15 minuten)

1. Start het klare profiel **"Eetzaal Chef"**. Typ een verzonnen naam. Tik **Spelen** > **Plein**.
   Je ziet: in het pilletje bovenaan ongeveer **748 Blaadjes**.
2. Ga naar **Plein 2** (De Boomgaard) en doe op het Klusbord alle klusjes, tot en met het feest.
   Je ziet na het feest, bij de mist: **"Plein 3 is open! Tik hier."** (vroeger stond daar "Volgend hoofdstuk komt eraan!").
3. Tik op **"Plein 3 is open! Tik hier."**
   Je ziet: het spel vliegt over **Plein 3, De Moestuin** (een kapotte moestuin) en Sjef zegt **"Wat doen jullie in mijn moestuin? Alles
   ligt kapot."** Tikken slaat het overvliegen over.

**Test 4: ok / niet ok**

### Test 5. Plein 3, De Moestuin (ongeveer 10 minuten; in "Eetzaal Chef")

1. Kijk op het Klusbord van Plein 3.
   Je ziet: als eerste **"Open de poort van Sjefs moestuin"**. Daarna gaan er telkens drie klusjes tegelijk open.
2. Doe de klusjes, één voor één. Kijk tijdens het werkmomentje van **"Wied Sjefs groentebedden"**.
   Je ziet: **Sjef** werkt mee (met een hark), getekend zoals de andere figuurtjes van het plein.
3. Doe **"Leg het meloenbed aan"** en **"Zet de avocado in een grote pot"**.
   Je ziet: op die plekken de watermeloen en de avocado. (Heb je die vrucht nog niet, dan staat er een label in de plaats.)
4. Doe **"Herstel de serre"**.
   Je ziet: Sjef zegt **"Mijn serre is weer heel. Wortel helpt nu tegen de messen."** Tik daarna op de serre: **De Hoeve** opent, bij
   **Wortel**.
5. Kijk op het Klusbord bij het **Zomerfeest** (het laatste klusje).
   Je ziet: **"Zomerfeest met confetti!"**, **"Je krijgt 1 reeksschild."** en **"Plein 3 voor altijd verdedigd."**
6. Doe het Zomerfeest.
   Je ziet: confetti en je reeksschild. De balk zegt **"Plein 3 is heel! Voor altijd verdedigd."** Bij de mist staat daarna **"Plein 4 is
   open! Tik hier."**

**Test 5: ok / niet ok**

### Test 6. Plein 4, De Tropenkas (ongeveer 10 minuten; in "Eetzaal Chef")

1. Tik op **"Plein 4 is open! Tik hier."**
   Je ziet: het overvliegen van Plein 4 (een kapotte tropische serre) en Lien zegt **"Hier is het altijd warm. Perfect voor tropisch
   fruit!"**
2. Doe de klusjes, van **"Open het witte ijzeren hek"** tot het **Tropenfeest**.
   Je ziet: bij **"Plant de bananenplant"**, **"Zet de ananas in een verhoogd bed"**, **"Plant de kokospalm"** en **"Zet een paal voor de
   drakenvrucht"** de **nieuwe planten**: een bananenplant, een ananas, een palmboom en een cactus met drakenvruchten. Ze passen bij de
   tekening van het plein.
3. Na **"Herstel de grote tropenkas"**: tik op de kas.
   Je ziet: De Hoeve, bij **Kokosnoot**.
4. Na het **Tropenfeest**.
   Je ziet: confetti, 1 reeksschild en **"Plein 5 is open! Tik hier."**

**Test 6: ok / niet ok**

### Test 7. Plein 5, Het Terras (ongeveer 15 minuten; in "Eetzaal Chef")

1. Tik op **"Plein 5 is open! Tik hier."**
   Je ziet: Plein 5 (een kapot caféterras) en Pien zegt **"Welkom op mijn terras! Nou ja, wat ervan over is."**
2. Doe de klusjes, van **"Open het smeedijzeren hek"** tot het **Terrasfeest**.
   Je ziet: de granaatappel, de stervrucht en de passievrucht op hun plek.
3. Na **"Herstel het Sapcafé"**: tik op het Sapcafé.
   Je ziet: De Hoeve, bij **Granaatappel**.
4. Na het **Terrasfeest**.
   Je ziet: confetti, 1 reeksschild en **"Plein 6 is open! Tik hier."**

**Test 7: ok / niet ok**

### Test 8. Plein 6, De Heuvel, en het volgende hoofdstuk (ongeveer 20 minuten; in "Eetzaal Chef")

1. Tik op **"Plein 6 is open! Tik hier."**
   Je ziet: Plein 6 (een tuin op een heuvel) en Opa Rozijn zegt **"Hier boven woonde ik toen ik jong was."**
2. Doe de klusjes, van **"Open het tuinhek op de heuvel"** tot het **Herfstfeest**.
   Je ziet: bij **"Plant de mirakelbes"** en **"Plant de bosbessen"** een **struik** (een nieuwe plant), en de lampionvrucht op haar plek.
   Heb je te weinig Blaadjes voor de laatste klusjes? Speel dan eerst een paar levels: Plein 2 tot 6 kosten samen 784 Blaadjes, en in dit
   profiel geeft een level ongeveer 7 tot 10 Blaadjes.
3. Na **"Herstel Opa's villa"**: tik op de villa.
   Je ziet: De Hoeve, bij **Walnoot**.
4. Na **"Zet de uitkijkpost weer op"**: tik op de uitkijkpost.
   Je ziet: de lijst **"Pleinen"** (zie test 9).
5. Doe als laatste het **Herfstfeest**.
   Je ziet: confetti en 1 reeksschild, en daarna bij de mist **"Volgend hoofdstuk komt eraan!"**. Er is geen Plein 7.

**Test 8: ok / niet ok**

### Test 9. De lijst "Pleinen" en de deuren (ongeveer 3 minuten; in "Eetzaal Chef")

1. Tik op een plein op de **balk** bovenaan (met je voortgang).
   Je ziet: de lijst **"Pleinen"**, met één regel per plein, bijvoorbeeld **"Plein 3 · De Moestuin · 11/11"**. (Doe je deze test vóór
   test 8, dan zegt een plein dat nog niet open is **"Eerst Plein N heel maken."**)
2. Tik **"Sluiten"**. Open de lijst nog eens en druk op de terugknop van je telefoon.
   Je ziet: beide keren gaat de lijst dicht en blijf je op het plein.
3. Zoek op Plein 4 het label **"Naar Plein 3"** en tik erop.
   Je ziet: je gaat terug naar Plein 3.

**Test 9: ok / niet ok**

### Test 10. "Plein 3 klaar": de Messenaanval op Plein 3 (ongeveer 5 minuten)

1. Start het klare profiel **"Plein 3 klaar"** (zie "De testprofielen" hierboven). Typ een verzonnen naam.
2. Tik **Spelen** > **Plein** en ga naar **Plein 3**.
   Je ziet: het label **"Messenaanval!"** met **"Aanval 9"**.
3. Open De Hoeve op Plein 3.
   Je ziet: bovenaan **"Plein 3 · Aanval 9-12"** en alleen aanval 9 tot 12. Bij **"Je plein"** staat **"Herstellingen op Plein 3 helpen
   hier mee."** (niet meer Plein 2).
4. (Speel je in een ander profiel aanval 8 en win je hem, dan zegt het kaartje **"Aanval 9 is op Plein 3."** met de grote knop **"Naar
   Plein 3"**.)

**Test 10: ok / niet ok**

### Test 11. Aanval 9 tot 24: de nieuwe helpers, messen en bazen (een uur of meer; in "Plein 3 klaar" en "Plein 6 klaar")

1. In **"Plein 3 klaar"**: doe op Plein 3 de klusjes tot en met **"Herstel de serre"**. Je 10 Blaadjes zijn genoeg voor de eerste drie
   klusjes; speel daarna twee of drie levels voor de rest (een level geeft hier ongeveer 4 Blaadjes). Maak gerust je helpers sterker in
   De Hoeve: je hebt 720 Zaadjes. Begin dan aanval 9.
   Je ziet: **Wortel** bij je helpers, met **"Zet hem op een pad."** en **"Hij springt op en verdooft een mes."** Tik Wortel en dan een
   geel **pad** (geen plekje): daar wacht hij op een mes.
2. Kijk naar de messen.
   Je ziet: het **Zakmes**, met de eerste keer **"Zakmes: de eerste klap klapt hem dicht."**
3. Speel tot **aanval 12** (de baas van Plein 3).
   Je ziet: de waarschuwing **"De Zeis komt eraan!"**, en boven de Zeis een **brede** levensbalk.
4. Start het klare profiel **"Plein 6 klaar"**. Maak je helpers sterker in De Hoeve (je hebt 1800 Zaadjes) en speel op Plein 6 aanval 21
   tot 24.
   Je ziet: het **Fileermes**, en bij aanval 24 **"De Grote snoeischaar komt!"**. De Grote snoeischaar valt bij de laatste klap in **twee
   helften**.
5. (Langer, ongeveer een half uur.) De helper **Walnoot** helpt pas na **"Herstel Opa's villa"** op Plein 6. Je 66 Blaadjes zijn genoeg
   voor de eerste drie klusjes; voor de villa heb je er nog ongeveer 84 nodig: speel een tiental levels (een level geeft hier ongeveer 9
   Blaadjes).
   Je ziet: na de villa **Walnoot** bij je helpers in aanval 21 tot 24.
6. Geraak je in een profiel ook op Plein 4 en 5 (alleen als je zover geraakt)? Dan zie je op Plein 4 de helper **Kokosnoot** en bij aanval
   16 **"Het kapmes komt!"**, en op Plein 5 de helper **Granaatappel** en bij aanval 20 **"Het grote vleesmes komt!"**.
7. Ga in **"Plein 3 klaar"** naar Plein 2 en begin daar een aanval (bijvoorbeeld aanval 5).
   Je ziet: Wortel staat daar niet bij je helpers. Een nieuwe helper helpt alleen op zijn eigen plein en de pleinen erna.

**Test 11: ok / niet ok**

### Test 12. Oefenen op een veilig plein (ongeveer 15 minuten; in "Eetzaal steiger", met "Kriek mikt zelf" aan)

1. Start het klare profiel **"Eetzaal steiger"**. Speel op **Plein 1** aanval 1 tot 4 en win ze. (Plein 1 is af in dit profiel, en Plein 2
   is open.)
2. Open De Hoeve op Plein 1.
   Je ziet: **"Plein 1 is veilig. Oefenen hier geeft geen Zaadjes meer. Zaadjes verdien je nu op Plein 2."**
3. Speel op Plein 1 nog eens aanval 2 en win.
   Je ziet: **"Oefenen telt niet mee."** en geen Zaadjes. Aanval 5 tot 8 op Plein 2 geven wel Zaadjes.

**Test 12: ok / niet ok**

### Test 13. Een breed scherm (ongeveer 3 minuten, op je pc)

1. Open je testpagina in Chrome op je pc, met het venster zo groot als je scherm. Druk op **Ctrl+F5**.
2. Tik **Spelen** > **Plein**.
   Je ziet: het pilletje **"N Blaadjes"** en de balk staan **bij het plein** (de geschilderde strook in het midden), net binnen de rand van
   het plein, en niet meer helemaal rechts of over de hele breedte van je venster.
3. Maak het venster smaller en weer breder.
   Je ziet: het pilletje en de balk blijven bij het plein.
4. Op je telefoon.
   Je ziet: alles zoals vroeger.

**Test 13: ok / niet ok**

### Test 14. Engels (ongeveer 5 minuten; in "Eetzaal Chef")

1. Zet de taal op **English** (tandwiel > taal). Ga naar het Plein en open de lijst (de balk bovenaan).
   Je ziet: **"Squares"**, met regels zoals **"Square 3 · The Kitchen Garden · 11/11"**. Nergens "Plein" of een ander Nederlands woord, behalve
   de namen van de testprofielen (dat hoort zo).
2. Kijk bij de mist bovenaan Plein 5 en Plein 6.
   Je ziet: op Plein 5 **"Square 6 is open! Tap here."**, op Plein 6 **"Next chapter coming soon!"**.
3. (Alleen als je zover geraakt.) In de Messenaanval: **"Carrot"**, **"The Scythe is coming!"**, en na het derde verlies met dezelfde
   opstelling **"Try putting your helpers somewhere else."**
4. Zet de taal terug op Nederlands.

**Test 14: ok / niet ok**

### Test 15. Een smal scherm (ongeveer 5 minuten, op je pc)

1. Open je testpagina in Chrome op je pc en druk op **Ctrl+F5**.
2. Druk op **F12** en daarna op **Ctrl+Shift+M**. Bovenaan het spel verschijnt een balk met twee getallen (de breedte en de hoogte).
3. Klik op het eerste getal, typ `320` en druk op **Enter**. Klik op het tweede getal, typ `568` en druk op **Enter**.
4. Kijk op Plein 3, 4, 5 en 6 (in "Eetzaal Chef") en open de lijst **"Pleinen"**.
   Je ziet: de labels staan niet over elkaar en de lijst past op het scherm.
5. Druk op **Ctrl+Shift+M** en dan op **F12** om alles weer gewoon te zetten.

**Test 15: ok / niet ok**

### Test 16. Terug naar je echte spel (ongeveer 3 minuten)

1. Open **"Testprofielen"** (tandwiel, of tik op **"Testprofiel N"** bovenaan). Tik bij **"Mijn echte spel"** op **"Wissel"**.
   Je ziet: het spel laadt opnieuw. Geen "Testprofiel" meer bovenaan.
2. Kijk naar je level, je sap, je hartjes en je Blaadjes.
   Je ziet: dezelfde getallen als na test 1.
3. Wissel nog eens naar een testprofiel en probeer daar te **koppelen** met een ander toestel (tandwiel > "Je voortgang meenemen").
   Je ziet: dat kan niet in een testprofiel.

**Test 16: ok / niet ok**

### Test 17. Opruimen (als je klaar bent met testen)

1. Ga naar **"Mijn echte spel"** (test 16). Tik in **"Testprofielen"** bij elk testprofiel op **"Verwijder"**.
   Je ziet: alleen **"Mijn echte spel"** blijft over.
2. Doe dit zeker **vóór de productie**: in de productieversie zijn de testprofielen er niet.

**Test 17: ok / niet ok**

### Uitkijkpunten (geen test; zeg het als het je stoort)

- **W1. Het voorproefje van de golven.** Vóór een aanval toont het voorproefje alleen de oude messen; de nieuwe messen (zoals het Zakmes)
  zie je pas als ze komen. De baas krijgt wel zijn eigen waarschuwing.
- **W2. "plekje" op een smal scherm.** Met 8 helpers kan het woord "plekje" in de balk onderaan op een smalle telefoon in twee breken
  ("plekj" en "e"). Dat vraag ik je nog apart.
- **W3. "Seeds" in het Engels.** In het Engels heten de Zaadjes "Seeds", en Granaatappel "shoots seeds at three knives". Twee keer hetzelfde
  woord voor iets anders: dat vraag ik je nog apart.
- **W4. Aanval 20 tot 24 kunnen makkelijk aanvoelen.** Met je helpers op Lv5 win je de laatste aanvallen bijna altijd. Zeg me of het te
  makkelijk is (dat vraag ik je ook nog apart).

## Deel B. v0.41 (Plein 1 groeit, de Messenaanval op Plein 1, de Eetzaal op het plein)

Deed je de lijst van v0.41 nog niet (helemaal)? Doe dan de testen van `TESTLIJST-v0.41.md` die je nog niet deed. Sla **test 0** van die lijst
over (test 0 hierboven vervangt hem). Wat in v0.42 anders is dan in die lijst:
- Waar die lijst **"Versie v0.41.0"** zegt, zie je nu **"Versie v0.42.0"**.
- **De Hoeve:** bovenaan de aanvallen staat nu ook een regel zoals **"Plein 1 · Aanval 1-4"** of **"Plein 2 · Aanval 1-8"**.
- **Test 10 (verliezen):** na het derde verlies na elkaar met dezelfde opstelling staat er ook de groene regel **"Zet je helpers eens op een
  andere plek."** (deel A, test 3).
- **Test 14 (veilig Plein 1):** heb je aanval 1 tot 4 al gewonnen, dan is nog eens spelen op Plein 1 nu **oefenen**: **"Oefenen telt niet
  mee."**, geen Zaadjes, en in De Hoeve **"Plein 1 is veilig. Oefenen hier geeft geen Zaadjes meer. Zaadjes verdien je nu op Plein 2."**
  (deel A, test 12).
- **Na het feest van Plein 2** staat er **"Plein 3 is open! Tik hier."** in plaats van "Volgend hoofdstuk komt eraan!".
- **Na aanval 8** zegt het kaartje **"Aanval 9 is op Plein 3."** met **"Naar Plein 3"** (of **"Herstel eerst Plein 2."** als Plein 3 nog
  niet open is).
- **Je echte spel** heeft 30 Blaadjes meer (deel A, test 1).
- Deel B, C en D van die lijst verwijzen naar de lijsten van v0.40, v0.39 en v0.38.2. Doe die ook, als je ze nog niet deed.

Typ in het zwarte venster `notepad %USERPROFILE%\dont-slice-me\TESTLIJST-v0.41.md` en druk op **Enter**.

**Deel B: ok / niet ok** (zet bij elke test van die lijst ok of niet ok)

Klaar? Stuur me je lijst met "ok" en "niet ok". Wat niet ok is, maak ik eerst.
