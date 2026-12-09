# Testlijst v0.41 - jouw test (versie 1, december 2026, voor app 0.41.0)

(Deze lijst gebruik je nu als deel B van `TESTLIJST-v0.42.md`. Begin bij die lijst.)

Dit is de lijst voor jouw test van v0.41. v0.41 bevat ook v0.38.2, v0.39 en v0.40 (die gingen nooit apart naar Google Play). Daarom heeft
deze lijst vier delen:
- **Deel A: nieuw in v0.41** (Plein 1 groeit, de Messenaanval op Plein 1, de Eetzaal op het plein, een duidelijkere Messenaanval en de
  testprofielen), hieronder in detail.
- **Deel B: v0.40** (de Messenaanval op Plein 2): kort hieronder, de testen zelf staan in `TESTLIJST-v0.40.md`, deel A.
- **Deel C: v0.39** (Het Plein): kort hieronder, de testen zelf staan in `TESTLIJST-v0.39.md`.
- **Deel D: v0.38.2** (het toernooi, de Fruitkatapult, de reclame, de hartjes): kort hieronder, de testen zelf staan in
  `TESTLIJST-v0.38.2.md`.

Elke test duurt een paar minuten. Zet na elke test **ok** of **niet ok** en stuur me de lijst. Wat niet ok is, maak ik eerst.

Wat er nieuw is in v0.41:
- **Plein 1 is groter.** Bovenaan kwam een stuk bij: een kanaal met een kade en een bouwplaats.
- **De Messenaanval begint op Plein 1**, als eerste les: aanval 1 tot 4. Na de Luifel ("Hang de luifel weer op") staat het label
  **"Messenaanval!"** op Plein 1. Aanval 5 tot 8 en de Dagaanval blijven op Plein 2.
- **De Eetzaal staat op Plein 1**, als gebouw bovenaan: eerst een steiger, daarna je Eetzaal, die mooier wordt met je koksrang. Met
  bolletjes om je geld op te halen, en een tik op het gebouw brengt je naar je Eetzaal.
- **Een duidelijkere Messenaanval**: "Zonnetjes" in plaats van "Nieuwe levels", eerst **"Stoppen?"** als je weg wilt, één knop **"Nog
  eens"** (de Herkansing is erin opgegaan), een sterrenteller, datums in woorden en geen code meer.
- **Klare testprofielen** (alleen in de testversie): naast "Nieuwe speler starten" nu ook **"Plein 1 aanval (nieuw)"**, **"Eetzaal
  steiger"** en **"Eetzaal Chef"**.

**Belangrijk.** Speel gewoon, op je eigen telefoon (de S26+). Verander je echte spel niet met trucjes.
- **Deel A doe je met de testprofielen.** Ze raken je echte spel niet en je kunt altijd terug. Zo zie je alles snel, ook als je echte
  spel nog niet zo ver is.
- Wil je snel door de aanvallen? Zet in De Hoeve **"Kriek mikt zelf"** op **Aan**. Aanval 1 tot 4 win je dan makkelijk, met hoogstens 2
  sterren.
- **Deel D** (de reclame) doe je op je **telefoon**: in Chrome op je pc komt geen reclame.

**Eerlijk vooraf: wat Claude niet kon testen.**
- Hoe het **voelt**: of de Messenaanval op Plein 1 een goede eerste les is, of het mikken met Kriek op je telefoon goed gaat, of Plein 1
  en je Eetzaal er mooi genoeg uitzien op je eigen scherm, en hoe vlot het loopt op een echte telefoon.
- Het wisselen van testprofielen op een echte telefoon. De echte server, twee echte telefoons via internet, echte reclame en aankopen.
- Wat wel getest is: 130 nieuwe controles voor v0.41 (Plein 1 dat groeit, de Messenaanval op Plein 1, de Eetzaal op het plein, de duidelijkere Messenaanval met "Nog eens", en de klare testprofielen) slagen allemaal op precies de versie die je uploadt, en ze mislukken op een versie zonder die verandering. De oude controles met v0.41 uitgezet slagen allemaal (166 van v0.40, 474 van de oude tabbladen, de Fruitmarkt en de katapult, 197 van v0.39); met v0.41 aan zijn er alleen de 18 verschillen die we verwachtten. De volledige automatische test (2470 controles) slaagt op de definitieve versie, op één oude controle na die van de dag afhangt (een fout in de test zelf, niet in het spel; die herstel ik in v0.42). Negen oude spellen (v0.32.16 tot v0.39) en een gespeeld v0.40-spel laden in v0.41, ook heen en terug tussen v0.40 en v0.41 en via v0.39: er gaat niets verloren. De server blijft versie 40. De productieversie heeft geen testprofielen. Alles past op schermen van 320, 390 en 430 breed, in het Nederlands en in het Engels. De versie is twee keer gebouwd en is twee keer precies hetzelfde; een tweede ronde verandert niets.

## Test 0. De server en je telefoon naar 0.41.0 (eerst doen)

1. Doe eerst de stappen van **"Wat jij moet doen bij v0.41 (bevat v0.38.2, v0.39 en v0.40)"** in `UITROL-STAPPEN.md`, stap 1 tot en
   met 6g (eerst de `firebase deploy` en de controle `v: 40`, dan het privacybeleid en de push, dan de app en de interne test).
   Je ziet: in Play Console staat bij de interne test "Beschikbaar voor interne testers".
2. Op de **S26+**: open de **Play Store**, zoek **Don't Slice Me!** en tik **Bijwerken**.
   Je ziet: de knop wordt **Openen** als de update binnen is.
3. Open de app en tik op het **tandwiel**. Scrol helemaal naar beneden.
   Je ziet: **"Versie v0.41.0"**. Sluit met de terugknop.

**Test 0: ok / niet ok**

## Deel A. Nieuw in v0.41

### Test 1. Na de update (ongeveer 2 minuten)

1. Schrijf voor de update je level, je sap en je hartjes op.
2. Open de app na de update.
   Je ziet: dezelfde getallen. Er is niets weg. Je Plein en je Messenaanval staan zoals je ze liet.

**Test 1: ok / niet ok**

### De testprofielen (lees dit eerst)

Een **testprofiel** is een apart spel op hetzelfde toestel. Je echte spel wordt nooit aangeraakt; je kunt altijd terug.
- Je zet ze open met **5 snelle tikken** op de titel **"Instellingen en hulp"** (bij het tandwiel).
- Elk testprofiel **start als een nieuwe speler**: het spel vraagt je naam, zoals bij iedereen die voor het eerst speelt. Typ een
  verzonnen naam, bijvoorbeeld "Test 1".
- Een **klaar profiel** is een nieuwe speler die al verder in het spel is. Er zijn er drie:
  - **"Plein 1 aanval (nieuw)"**: level 1, de eerste drie klusjes van Plein 1 zijn klaar. Het volgende op Plein 1 is je eerste
    Messenaanval.
  - **"Eetzaal steiger"**: level 100, Plein 1 helemaal af. Naast je Keuken staat een steiger: je Eetzaal is nog niet gebouwd.
  - **"Eetzaal Chef"**: level 195, Plein 1 af, een volle keuken, en je Eetzaal is open met de rang **Chef**.
- Je **wisselt** tussen je echte spel en je testprofielen met **"Wissel"**. Je kunt hoogstens 5 testprofielen hebben.
- Wat **niet** meewisselt (dat hoort bij je toestel, niet bij een profiel): of je meldingen toestaat, geluid en taal, je keuze over
  reclame (de vraag van Google), je aankopen en het uitnodigen van vrienden.
- Een testprofiel kan **niet koppelen** met een ander toestel (in geen van beide richtingen).
- Speel je ook in Chrome op je pc: sluit dan eerst alle andere tabbladen met het spel, voor je wisselt.

### Test 2. Testprofielen openzetten (ongeveer 2 minuten)

1. Tik op het **tandwiel**. Tik **5 keer snel** (binnen 3 seconden) op de titel **"Instellingen en hulp"**.
   Je ziet: onderaan een deel **"Testprofielen"**, met **"Mijn echte spel"** en de knop **"Nieuwe speler starten"**. Daaronder een stuk
   **"Klare profielen"** met **"Start een nieuw testprofiel dat al verder in het spel is."** en drie knoppen: **"Plein 1 aanval
   (nieuw)"**, **"Eetzaal steiger"** en **"Eetzaal Chef"**.

**Test 2: ok / niet ok**

### Test 3. Het klare profiel "Plein 1 aanval (nieuw)" (ongeveer 3 minuten)

1. Schrijf je level, je sap en je hartjes op (van je echte spel).
2. Tik **"Plein 1 aanval (nieuw)"**.
   Je ziet: een kaartje **"Klaar profiel starten?"** met **"Je start een nieuw testprofiel: Plein 1 aanval (nieuw). Je echte spel blijft
   veilig bewaard op dit toestel. Je kunt altijd terug."** Tik **"Start dit profiel"**.
3. Het spel laadt opnieuw en vraagt je naam. Typ een verzonnen naam.
   Je ziet: bovenaan op de menuschermen **"Testprofiel 1"** (of een ander getal). In de lijst "Testprofielen" staat bij dat profiel de
   naam **"Plein 1 aanval (nieuw)"**.
4. Zie je ooit **"Klaar profiel lukte niet"**? Dan start het profiel als een gewone nieuwe speler. Stuur me een schermafbeelding.

**Test 3: ok / niet ok**

### Test 4. Plein 1 is groter (ongeveer 3 minuten; in "Plein 1 aanval (nieuw)")

1. Tik **Spelen** > **Plein** en ga naar **Plein 1**.
   Je ziet: Plein 1 begint onderaan, bij de klusjes, zoals vroeger. Geen grijze vakken.
2. Scrol helemaal naar boven.
   Je ziet: bovenaan een nieuw stuk plein: een kanaal met een kade en een lege bouwplaats. Het past bij de rest van het plein (dezelfde
   kleuren, geen harde naad).
3. Kijk naar het Klusbord.
   Je ziet: het staat op zijn plaats, onderaan het plein, zoals vroeger.
4. (In een testprofiel van "Nieuwe speler starten", als je het Plein de eerste keer opent.) Het spel vliegt eerst over het plein.
   Je ziet: het overvliegen duurt wat langer dan vroeger, want het plein is groter. Tikken slaat het over.

**Test 4: ok / niet ok**

### Test 5. Het label "Messenaanval!" op Plein 1 (ongeveer 2 minuten; in "Plein 1 aanval (nieuw)")

1. Kijk op Plein 1.
   Je ziet: een label **"Messenaanval!"**, met eronder **"Aanval 1"**. Het label staat niet over een ander label of een blaadje.
2. Tik op een klusje zodat het werkmomentje begint.
   Je ziet: tijdens het werkmomentje is het label weg; daarna is het er weer.

**Test 5: ok / niet ok**

### Test 6. Aanval 1 op Plein 1: de eerste les (ongeveer 5 minuten)

1. Tik op **"Messenaanval!"**.
   Je ziet: drie kaartjes na elkaar: **"De messen vallen je plein aan."**, **"Kies een helper, tik een geel plekje."** en **"Red je
   fruitkratten!"**. Tik **Verder**, en op het laatste kaartje **Spelen!**.
2. Kijk naar het scherm.
   Je ziet: een stuk van Plein 1 (niet van Plein 2), paadjes, gele plekjes en een stapel **fruitkratten**. Staat er kort **"Laden..."**,
   wacht dan even: de kratten komen.
3. Tik meteen op **Start**, zonder helper.
   Je ziet: **"Zet eerst een helper op een plekje."** De aanval begint niet.
4. Tik onderaan **Kriek** en dan een geel plekje. Tik **Start**.
   Je ziet: de les **"Trek Kriek naar achteren en laat los!"**. In het hulpvak staan twee regels **tegelijk** (ze wisselen niet meer
   af): **"Trek Kriek naar achteren en laat los."** en **"Of: tik Kriek, dan een mes."**
5. Tik Kriek en dan een mes, maar tik net een beetje naast het mes.
   Je ziet: Kriek gooit toch. (Raken met een kleine vinger gaat nu makkelijker.)
6. Speel de aanval uit.
   Je ziet bovenaan **"Golf 1 van 3"**, daarna golf 2 en 3. Het hele speelveld past op je scherm.

**Test 6: ok / niet ok**

### Test 7. Aanval 2 tot 4 op Plein 1, en terug (verspreid over een paar aanvallen)

1. Begin aanval 2, 3 en 4 (op Plein 1).
   Je ziet: bij aanval 2 **"Nieuw: Citroen!"**, bij aanval 3 **"Nieuw: Pompoen!"** en bij aanval 4 **"Nieuw: Bijenkast!"**.
2. Tik tijdens een aanval op **"‹"** en kies **"Stoppen"** (zie test 9).
   Je ziet: je komt terug op **Plein 1** (niet op Plein 2).
3. Win aanval 4.
   Je ziet: **"Gewonnen!"**, je sterren en je Zaadjes, en de regel **"Aanval 5 is op Plein 2."** In dit profiel is Plein 2 nog niet open:
   de grote knop is **"Naar de hoeve"**.
4. Kijk op Plein 1 naar het label.
   Je ziet: **"Messenaanval!"** zonder tweede regel. Op Plein 1 staat nooit "Aanval 5" of "Dagaanval klaar".

**Test 7: ok / niet ok**

### Test 8. De Hoeve op Plein 1 (ongeveer 3 minuten)

1. Tik op Plein 1 op **"Messenaanval!"** (na de eerste keer).
   Je ziet: **De Hoeve**, op het plein. Bij **"Zonnetjes"** staat een getal (vroeger heette dat "Nieuwe levels"), met **"Speel een level
   in het spel: +1 zonnetje."**
2. Kijk bij de aanvallen.
   Je ziet: alleen **aanval 1 tot 4** met hun sterren, daaronder **"Aanval 5 tot 8 zijn op Plein 2."** en **"Sterren x / 12"** (x = je
   sterren van aanval 1 tot 4 samen).
3. Kijk bij de **Dagaanval**.
   Je ziet: vóór je aanval 3 won **"Na aanval 3"**; daarna **"De Dagaanval is op Plein 2."** Op Plein 1 is er geen knop om de Dagaanval
   te spelen.
4. Kijk bij de **Pleinmeester**.
   Je ziet: zijn opdrachtjes. Gaat het om de Dagaanval of de stukken van Plein 2, dan staat er **"(Plein 2)"** achter.

**Test 8: ok / niet ok**

### Test 9. "Stoppen?" (ongeveer 2 minuten)

1. Begin een aanval en tik **tijdens een golf** op **"‹"** (of op de terugknop van je telefoon).
   Je ziet: een kaartje **"Stoppen?"** met **"Deze aanval telt dan niet."**, een grote knop **"Doorgaan"** en een kleine knop
   **"Stoppen"**. Het spel staat stil.
2. Tik **"Doorgaan"**.
   Je ziet: de aanval gaat verder waar hij was.
3. Doe stap 1 opnieuw en tik **"Stoppen"**.
   Je ziet: je bent weg uit de aanval, zonder uitslag. Er telt niets: geen verlies, geen Zaadjes.

**Test 9: ok / niet ok**

### Test 10. Verliezen: één knop "Nog eens" (ongeveer 5 minuten)

1. Verlies een aanval (zet bijvoorbeeld maar één helper neer en mik niet).
   Je ziet: **"Net niet!"**, **"Probeer het nog eens!"** en **"Je hield het vol tot golf N van 3."** De grote knop is **"Nog eens"**.
   Er is **geen** knop "Herkansing" meer.
2. Tik **"Nog eens"**.
   Je ziet: dezelfde aanval opnieuw. Je helpers staan nog op hun plek. Opnieuw spelen kan altijd, zo vaak je wilt.
3. Open De Hoeve.
   Je ziet: geen regel meer over de Herkansing.

**Test 10: ok / niet ok**

### Test 11. Zonnetjes en je helpers sterker maken (ongeveer 3 minuten)

1. Tik in De Hoeve op een helper, bijvoorbeeld **Kriek**.
   Je ziet: Kriek met **"Lv"** (Lv = het level van je helper), wat er beter wordt, bijvoorbeeld **"Worp a → b · Bereik c → d"**, en
   de knop **"Lv 2 - 40 Zaadjes"**.
2. Maak Kriek sterker.
   Je ziet: **"Kriek is nu Lv 2."**
3. Wil je Kriek naar Lv 3 en heb je geen zonnetje?
   Je ziet: **"1 zonnetje nodig. Speel een level."** en **"Vanaf Lv3: 1 zonnetje per stap."**, in gewone letters (niet meer in het rood).

**Test 11: ok / niet ok**

### Test 12. Kriek mikt zelf, en de hulp (ongeveer 5 minuten)

1. Zet in De Hoeve **"Kriek mikt zelf"** op **Aan** en begin een aanval.
   Je ziet: op Kriek een klein labeltje **"auto"**.
2. Win die aanval zonder zelf een helper te tikken.
   Je ziet: hoogstens 2 sterren en de regel **"Tik zelf een helper voor 3 sterren."**
3. Tik in een aanval op **"?"** (de uitleg).
   Je ziet: ook de regel **"Moeilijk mikken? Zet in de hoeve ‘Kriek mikt zelf’ aan."** Zet "Kriek mikt zelf" daarna terug zoals jij het
   wilt.

**Test 12: ok / niet ok**

### Test 13. Naar Plein 2, de sterren en de Dagaanval (ongeveer 15 minuten; in "Eetzaal steiger", met "Kriek mikt zelf" aan)

1. Start het klare profiel **"Eetzaal steiger"** (zoals in test 3). Speel op Plein 1 aanval 1 tot 4 en win ze.
   Je ziet na aanval 4: **"Aanval 5 is op Plein 2."** en de grote knop **"Naar Plein 2"** (in dit profiel is Plein 2 open).
2. Tik **"Naar Plein 2"**.
   Je ziet: Plein 2 (De Boomgaard), met het label **"Messenaanval!"** en **"Aanval 5"** (of **"Dagaanval klaar"**).
3. Open De Hoeve op Plein 2.
   Je ziet: aanval 1 tot 8 en **"Sterren x / 24"**. Bij de Dagaanval staat de datum **in woorden**, bijvoorbeeld **"Dagaanval · woensdag
   9 december"** (geen getallen met streepjes).
4. Speel de Dagaanval.
   Je ziet tijdens de aanval bovenaan alleen **"Golf 1/3"** (geen datum). Op het einde **"Dagaanval klaar!"** en **"+30 Zaadjes"**, maar
   **geen "Code"**, ook niet in De Hoeve.
5. (Alleen als je zover geraakt.) Kies in De Hoeve van Plein 2 aanval 6, 7 of 8 met minder dan 3 sterren.
   Je ziet: **"3 sterren? Maak je helpers sterker."**

**Test 13: ok / niet ok**

### Test 14. "Eetzaal steiger": de steiger en een veilig Plein 1 (ongeveer 5 minuten)

1. Ga in het profiel **"Eetzaal steiger"** naar **Plein 1** en scrol naar boven.
   Je ziet: bovenaan, op de bouwplaats aan het kanaal, een **steiger** van palen en planken. Op de steiger een label **"Na level
   120"**.
2. Tik op dat label (of op de steiger).
   Je ziet kort: **"Vanaf level 120 bouw je hier je Eetzaal."**
3. Open op Plein 1 De Hoeve. Plein 1 is af in dit profiel.
   Je ziet: **"Plein 1 is veilig. Dit is een oefenaanval. Winnen geeft nog Zaadjes."** (Plein **1**, niet Plein 2.)
4. Win op Plein 1 nog een aanval.
   Je ziet: je krijgt nog altijd Zaadjes, en op het kaartje staat dezelfde regel met **"Plein 1"**.

**Test 14: ok / niet ok**

### Test 15. "Eetzaal Chef": je Eetzaal op het plein (ongeveer 5 minuten)

1. Start het klare profiel **"Eetzaal Chef"** en ga naar **Plein 1**. Scrol naar boven.
   Je ziet: je **Eetzaal** als gebouw aan het kanaal, met een **zilveren dak**, een **bar**, een **schoorsteen met rook** en **extra
   tafels**. (Zo ziet de rang Chef eruit.)
2. Wacht een paar minuten tot er gasten betaald hebben.
   Je ziet: boven de Eetzaal een **bolletje**, bijvoorbeeld **"+N sap"**, **"+1 hartje"** of **"+N pluimen"**.
3. Tik op dat bolletje.
   Je ziet: **één** kaartje **"Uit je Eetzaal"** met **"Je gasten betalen rechtstreeks: geen verdubbelaar en geen Plus erbij."** Het
   bolletje is weg. (Je krijgt precies wat **Vandaag** > **Ontvang alles** zou geven.)
4. Staat er een bolletje boven de **Keuken**? Tik erop.
   Je ziet: **één** kaartje **"Uit je keuken"** (met het hartje van de Koelkast, als dat klaarstaat).
5. Staat er een **cadeautje** bij de Keuken? Tik erop.
   Je ziet: je cadeautje gaat open, zoals in je keuken.

**Test 15: ok / niet ok**

### Test 16. Tik op je Eetzaal (ongeveer 5 minuten; in "Eetzaal Chef")

1. Tik op het gebouw van je Eetzaal (niet op een bolletje).
   Je ziet: je keuken, meteen bij het deel van je Eetzaal. Bovenaan een **kleine prent van je Eetzaal op het plein**, met dezelfde
   bolletjes, en de knop **"Bekijk op het plein"** (goed leesbaar, donkere letters).
2. Tik **"Bekijk op het plein"**.
   Je ziet: Plein 1, bij je Eetzaal (zonder overvliegen). Tik **"‹"**: je bent terug in je keuken.
3. Ga op de gewone manier naar je keuken (niet via het plein).
   Je ziet: bovenaan je keuken een smalle balk **"Je Eetzaal op het plein ▸"**, dicht. Tik erop: hij gaat open.
4. Staat er een **pijltje ▲** boven je Eetzaal op het plein? (Dat staat er alleen als je een rang hoger kunt; in dit profiel meestal
   niet.) Tik erop.
   Je ziet: je keuken, bij je rang.
5. Tik op het **tandwiel** en dan bij de hulp op **"Jouw Keuken"**.
   Je ziet: ook de regels over je Eetzaal op Plein 1, onder meer **"Vanaf level 100 staat er een steiger naast je Keuken op Plein
   1."**

**Test 16: ok / niet ok**

### Test 17. Engels (ongeveer 3 minuten)

1. Zet de taal op **English** (tandwiel > taal). Ga naar Plein 1.
   Je ziet: **"Knife Raid!"**. In De Hoeve: **"Suns"**, **"Raids 5 to 8 are on Square 2."**, **"Stars x / 12"**. Tik in een aanval op
   **"‹"**: **"Stop?"**, **"Keep playing"**, **"Stop"**.
2. In "Eetzaal Chef": je keuken toont **"Your Dining Room on the square ▸"** en **"See it on the square"**.
   Je ziet: nergens nog Nederlands in de Messenaanval of bij je Eetzaal, en voor "plein" staat overal **"Square"**. (De namen van de
   testprofielen blijven Nederlands: dat hoort zo.)
3. Zet de taal terug op Nederlands.

**Test 17: ok / niet ok**

### Test 18. Een smal scherm (ongeveer 5 minuten, op je pc)

1. Open je testpagina in Chrome op je pc en druk op **Ctrl+F5**.
2. Druk op **F12** en daarna op **Ctrl+Shift+M**. Bovenaan het spel verschijnt een balk met twee getallen (de breedte en de hoogte).
3. Klik op het eerste getal, typ `320` en druk op **Enter**. Klik op het tweede getal, typ `568` en druk op **Enter**.
4. Kijk op Plein 1, in een testprofiel met je Eetzaal.
   Je ziet: het label "Messenaanval!" en de labels en bolletjes van je Eetzaal staan niet over elkaar (zie W2 hieronder voor een
   uitzondering die er al was).
5. Begin een aanval op Plein 1 en tik **"‹"**.
   Je ziet: het kaartje **"Stoppen?"** en zijn knoppen passen. De Hoeve en het kaartje na aanval 4 passen ook.
6. Druk op **Ctrl+Shift+M** en dan op **F12** om alles weer gewoon te zetten.

**Test 18: ok / niet ok**

### Test 19. Terug naar je echte spel (ongeveer 5 minuten)

1. Open **"Testprofielen"** (tandwiel, of tik op **"Testprofiel N"** bovenaan). Tik bij **"Mijn echte spel"** op **"Wissel"**.
   Je ziet: het spel laadt opnieuw. Geen "Testprofiel" meer bovenaan.
2. Kijk naar je level, je sap en je hartjes.
   Je ziet: dezelfde getallen als in test 3, stap 1.
3. Wissel nog eens naar een testprofiel en probeer daar te **koppelen** met een ander toestel (tandwiel > "Je voortgang meenemen").
   Je ziet: dat kan niet in een testprofiel. Een **duel** of een ronde van het **toernooi** werkt wel, zoals in je echte spel.
4. Zie je ooit een kaartje **"Online staat uit"**? Tik dan op **"Terug naar mijn echte spel"**.
   Je ziet: **"Terug in je echte spel"** en **"Je echte spel is veilig. Online staat weer aan."** Er wordt nooit iets gewist.

**Test 19: ok / niet ok**

### Test 20. Opruimen (als je klaar bent met testen)

1. Ga naar **"Mijn echte spel"** (test 19). Tik in **"Testprofielen"** bij elk testprofiel op **"Verwijder"**.
   Je ziet: alleen **"Mijn echte spel"** blijft over. (Heb je 5 testprofielen, dan kun je geen nieuw meer starten; na een "Verwijder"
   kan het weer.)
2. Doe dit zeker **vóór de productie**: in de productieversie zijn de testprofielen er niet.

**Test 20: ok / niet ok**

### Uitkijkpunten (geen test; zeg het als het je stoort)

- **W1. Aanval 5 kan lastig zijn.** Aanval 5 (de eerste op Plein 2) kan lastig zijn voor iemand die zijn helpers telkens op dezelfde
  slechte plek zet. Dat was in v0.40 ook al zo. Er verandert nu niets; na een speelsessie kan er een tip komen.
- **W2. Twee labels op een smal scherm.** Op 320 pixels breed liggen de labels van het druivenbed en het aardbeienbed op Plein 1 dicht
  tegen elkaar. Dat was in v0.40 ook al zo; het komt niet door het grotere plein.
- **W3. Geen brug.** Er is (nog) geen voetbrug naar je Eetzaal. De tekening lukte niet mooi; ze kan later komen.

## Deel B. v0.40 (de Messenaanval op Plein 2)

Doe **deel A** van `TESTLIJST-v0.40.md`, **test 1 tot en met 14**. Sla **test 0** over (test 0 hierboven vervangt hem) en ook **test 15
tot en met 20** (de testprofielen staan nu in deel A hierboven). Waar die lijst **"Versie v0.40.0"** zegt, zie je nu **"Versie
v0.41.0"**. Wat in v0.41 anders is dan in die lijst:
- **Test 2, stap 1:** op Plein 1 staat nu wel een label "Messenaanval!" (vanaf de Luifel). Dat hoort zo.
- **Test 3 en 6:** de uitleg, de les en de kaartjes "Nieuw: ...!" komen maar één keer. Zag je ze al op Plein 1, dan komen ze op Plein 2
  niet meer. Het hulpvak toont de twee regels tegelijk.
- **Test 5:** er is geen "Herkansing" meer. Na een verlies staan er **"Probeer het nog eens!"**, **"Je hield het vol tot golf N van 3."**
  en één grote knop **"Nog eens"** (je helpers blijven staan). "Volgende keer iets makkelijker!", "Laat Kriek zelf mikken" en de tip
  blijven. In De Hoeve staat geen regel meer over de Herkansing.
- **Test 7:** "Kriek is nu **Lv** 2." in plaats van "level 2"; **"1 zonnetje nodig. Speel een level."** in plaats van "Nieuw level
  nodig. Speel een level."; in De Hoeve **"Zonnetjes"** in plaats van "Nieuwe levels", en **"Sterren x / 24"** onder de aanvallen.
- **Test 9:** **geen code** meer, op geen enkel scherm. In De Hoeve staat de datum in woorden ("Dagaanval · woensdag 9 december").
- **Test 11:** **"Plein 2 is veilig. Dit is een oefenaanval. Winnen geeft nog Zaadjes."** in plaats van "Plein 2 is veilig. De messen
  oefenen nog."
- **Test 13:** in het Engels zie je ook **"Suns"** en **"Stop?"**.

Typ in het zwarte venster `notepad %USERPROFILE%\dont-slice-me\TESTLIJST-v0.40.md` en druk op **Enter**.

**Deel B: ok / niet ok** (zet bij elke test van die lijst ok of niet ok)

## Deel C. v0.39 (Het Plein)

Doe de testen van `TESTLIJST-v0.39.md` (Het Plein, de Blaadjes, Plein 1 en Plein 2, de oogst, het Fruitboek), met deze verschillen:
- **Test 0 van die lijst sla je over**: test 0 hierboven vervangt hem. Waar die lijst **"Versie v0.39.0"** zegt, zie je nu **"Versie
  v0.41.0"**.
- **Plein 1 is groter**: bovenaan staat een kanaal met een bouwplaats (later een steiger of je Eetzaal). Het overvliegen van Plein 1
  duurt daardoor wat langer.
- Vanaf de Luifel staat op Plein 1 ook het label **"Messenaanval!"**, en op Plein 2 ook (deel A en B). Bij het Hek, de Schuur, de
  Hangmat en de Fruitkar van Plein 2 en bij het Bloesemfeest staat op het Klusbord één regel meer dan in die lijst.

Typ in het zwarte venster `notepad %USERPROFILE%\dont-slice-me\TESTLIJST-v0.39.md` en druk op **Enter**.

**Deel C: ok / niet ok** (zet bij elke test van die lijst ok of niet ok)

## Deel D. v0.38.2 (het toernooi, de Fruitkatapult, de reclame, de hartjes)

Doe de testen van `TESTLIJST-v0.38.2.md` (elke week De Grote Redding, de Fruitmarkt met de Fruitkatapult, de korte reclame vóór je
uitslag, minder gratis hartjes), met deze verschillen:
- **Test 0 van die lijst sla je over**: test 0 hierboven vervangt hem (de `firebase deploy` en de controle `v: 40` staan in
  `UITROL-STAPPEN.md`, "Wat jij moet doen bij v0.41", stap 1). Waar die lijst **0.38.2** zegt, zie je nu **0.41.0**.
- De reclame (deel C van die lijst) test je op je **telefoon**. In de Messenaanval komt geen reclame.

Typ in het zwarte venster `notepad %USERPROFILE%\dont-slice-me\TESTLIJST-v0.38.2.md` en druk op **Enter**.

**Deel D: ok / niet ok** (zet bij elke test van die lijst ok of niet ok)

Klaar? Stuur me je lijst met "ok" en "niet ok". Wat niet ok is, maak ik eerst.
