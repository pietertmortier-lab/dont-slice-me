# Testlijst v0.36 - jouw lange test (versie 2, 1 december 2026, voor app 0.36.0)

Dit is de lijst voor jouw eigen lange test van v0.36. Neem er je tijd voor: een paar avonden is goed.
Je mag de delen in elke volgorde doen. Deel F heeft twee telefoons nodig.

Wat er nieuw is (alles wat je op 29 november en daarna koos):
- **Keukengangen**: elke 5 levels is een keukengang. Aan het einde krijg je 20 keer het level in sap en kies je
  **Speel door** of **Stop hier · je hartje komt terug**. Stoppen via de pauze heet nu **Gestopt**.
- **Uitleg**: een rondleiding langs de tabbladen, een kaartje met filmpje bij elk nieuw keukengevaar, en tips na een poging.
- **Rustiger schermen**: lijstjes, een rustig eindscherm met één grote knop en een kassabonnetje.
- **Je keuken groeit mee** met je level, is een bewegend tafereel en heeft soms een **cadeautje** (sap of een hartje).
- **Tussenspellen** met sterren en records, **Rijpe kersen** met de merel, en **Pannenkoeken**.
- **Duels**: geen schimduels en geen 5/5 meer. **Willekeurig duel** met iemand die ook wil duelleren, of na 3 minuten een
  oefenduel tegen een bot. **Extra rondje**, **Rivalentrofee** en **Trofeesleutel**.
- **Een vriend daagt je uit terwijl je speelt**: je gewone poging pauzeert, en na het duel ga je verder waar je was.
- **Vriendschapsverzoeken komen meteen binnen**, waar je ook bent. Bovenaan Vrienden staat de **Vriendenstand**.
- **Reclame**: je eerste 3 pogingen zijn gratis en zonder reclame. Daarna een korte reclame na elke **2** verloren hartjes
  (jouw keuze van 1 december) en na een keukengang, met minstens 3 minuten ertussen. Hartjesfilmpje 3 per dag, Verder 2 per dag.
- **Goudklontjes** (de oude Kandijklontjes) zien er nu goud uit.

**Eerlijk vooraf: wat Claude niet kon testen.**
- Hoe het **voelt** met je eigen vinger: de snellere messen van level 4 tot 59, of 1 ster haalbaar is, of het niet te veel
  kaartjes zijn. Dat kan alleen jij zien.
- Hoe **vlot** het loopt op je eigen telefoons (vooral de OnePlus 5): de keuken die beweegt, de filmpjes in de kaartjes.
  Op een computer liep het spel even vlot als v0.33.3, maar dat zegt weinig over je telefoon.
- Of de **tekeningen** mooi zijn: de keuken ("een pareltje"), het goudklontje, de filmpjes van de gevaren, de trofeeën.
- **Echte reclame van Google**: in de test zie je alleen voorbeeldreclame. Claude testte met een nagemaakte reclame.
- **Twee echte telefoons via internet**: Claude speelde een willekeurig duel met twee browsers op één computer, met een
  testserver (niet jouw Firebase-project). Het duel eindigde 0-0, want niemand stuurde het fruit.
- **Echte aankopen** van Google Play (Plus, Fruitpas).
- Wat wel getest is: de automatische test van het spel (1369 controles, allemaal geslaagd in één keer, op precies de versie
  die je uploadt), de server op een testserver, het laden
  van oude spellen (v0.32.16 tot en met v0.33.3, en spellen op level 1, 45 en 190), en bots die het spel speelden.

Bij elke test waar Claude het niet kon nagaan, staat **[niet door Claude getest]**. Ik label niets als af voordat jij het
gespeeld hebt.

Hoe je test: doe de stappen één voor één. Bij elke stap staat wat je moet zien ("Je ziet:"). Onderaan elke test staat
"ok / niet ok". Stuur me daarna **"test N ok"**, of beschrijf wat je ziet (liefst met een schermafbeelding en het nummer van
de stap).

## Test 0. Server eerst, dan beide telefoons naar 0.36.0 (eerst doen)

1. Doe eerst alle stappen van **"Wat jij moet doen bij v0.36"** in `UITROL-STAPPEN.md`: eerst de server (`firebase deploy`),
   dan de app bouwen en uploaden.
2. Op de **S26+**: open de **Play Store**, zoek **Don't Slice Me!** en tik **Bijwerken**.
3. Open de app en tik op het **tandwiel**. Scrol helemaal naar beneden.
   Je ziet: **"Versie v0.36.0"**. Sluit met de terugknop.
4. Doe stap 2 en 3 ook op de **OnePlus 5**.

**Test 0: ok / niet ok**

## Deel A. Een nieuwe speler (een nieuwe installatie)

Voor dit deel heb je een **nieuw spel** nodig. Wis de app **niet** op je eigen telefoons: dan ben je je spel kwijt, tenzij
het gekoppeld is aan een ander toestel. Kies een van deze twee:
- **De emulator op je pc** (het veiligst): open het project in Android Studio, kies bovenaan het toestel
  **Medium Phone API 37.0** en klik op het groene **Run**-driehoekje. De app start daar als een nieuw spel.
- **Een andere telefoon** (van een tester of een oude telefoon) waarop het spel nog nooit stond.

### Test 1. De eerste 3 pogingen zijn gratis (ongeveer 10 minuten)

1. Start de app voor het eerst. Tik op **Spelen**.
2. Speel een poging tot je gesneden wordt.
   Je ziet op het eindscherm: **"Gratis poging: deze kostte geen hartje."** Je hartjes zijn niet minder geworden.
3. Verlaat het eindscherm. Je ziet: geen reclame.
4. Speel poging 2 en poging 3 op dezelfde manier.
   Je ziet: telkens geen hartje minder. Na poging 3 staat er: "Je 3 gratis pogingen zijn op. Vanaf nu kost een poging een
   hartje; je krijgt er elk uur een terug." en **"Als je dit scherm verlaat, komt er eerst een korte reclame."**
5. Verlaat het eindscherm. Je ziet: de eerste (voorbeeld)reclame.
6. Speel poging 4. Je ziet: nu kost de poging wel een hartje.

**Test 1: ok / niet ok**

### Test 2. De rondleiding (ongeveer 4 minuten)

1. Na poging 1 komt op Spelen een kaartje **"Even rondkijken?"** met **Toon maar** en **Later**. Tik **Later**.
2. Na poging 3 komt het kaartje nog één keer. Tik nu **Toon maar**.
   Je ziet: een kaartje "RONDLEIDING 1/4" met een korte uitleg. Tik **Volgende**.
   Daarna licht een tabblad op met **"Tik hier"**. Tik erop.
3. Volg de rondleiding tot het einde.
   Je ziet: de **Winkel** licht nooit op. Op het einde staat **"Klaar!"**.
4. Daarna komt "Even rondkijken?" nooit meer vanzelf. Tandwiel > **Rondleiding** start ze opnieuw.
5. Druk tijdens de rondleiding eens op de **terugknop**: het kaartje sluit.

**Test 2: ok / niet ok**

### Test 3. De eerste keukengang (ongeveer 10 minuten)

1. Haal level 5 in een **gratis poging** (poging 1, 2 of 3).
   Je ziet: bovenaan kort **"Eerste keukengang gehaald! +100 sap"**. Het spel stopt niet en er komt geen kaartje.
2. Haal later level 10 in een poging die **wel een hartje kostte**.
   Je ziet: het spel pauzeert voor een kaartje "TWEEDE KEUKENGANG GEHAALD! · LEVEL 6 TOT 10" met **+200 sap**, je nieuwe
   blijvende bonus, en wat er nieuw is (bijvoorbeeld een nieuw fruit en wat het beter doet dan jouw fruit).
3. Onderaan het kaartje staat: **"Na deze kaart komt eerst een korte reclame."** De knoppen werken pas na een korte tel
   (0,7 seconde), zodat je niet per ongeluk tikt. (Kwam de vorige reclame minder dan 3 minuten geleden, dan staat die zin er
   niet en komt er in stap 4 geen reclame. Wacht dan de volgende keer 3 minuten na een reclame.)
4. Tik **Speel door**. Je ziet: eerst de korte reclame, dan speel je verder op het volgende level. De messen raken je de
   eerste anderhalve seconde niet.
5. Haal de volgende keukengang (level 15) en tik nu **Stop hier · je hartje komt terug**.
   Je ziet: het eindscherm **"Derde keukengang gehaald!"**. Je hartje is terug (tel je hartjes). Kwam de vorige reclame
   minder dan 3 minuten geleden, dan komt er nu geen reclame en staat de zin over reclame ook niet op het kaartje.
6. Kijk op Spelen. Je ziet: een kaartje met je keukengang, 5 bolletjes en je volgend doel. Ook tijdens een poging staan er 5
   kleine bolletjes naast het level.

**Test 3: ok / niet ok**

### Test 4. Gestopt (ongeveer 3 minuten)

1. Start een gewone poging en speel even.
2. Tik op **pauze** en dan op **Stoppen**.
   Je ziet: het eindscherm met de titel **"Gestopt"**. Er is geen Verder met een filmpje. Je sap en je bonussen krijg je
   zoals na een snee.
3. Tik tijdens een poging op het **huisje**. Je ziet: **"Poging stoppen?"** en "Je level en je balk blijven bewaard."
   Tik **Nee**: je speelt verder.

**Test 4: ok / niet ok**

### Test 5. Het eerste keukengevaar met filmpje (ongeveer 10 minuten)

1. Haal **level 10** voor het eerst.
   Je ziet: het spel pauzeert. Een kaartje "NIEUW KEUKENGEVAAR · LEVEL 10" met een filmpje in 3 stukjes:
   **Wat doet het?**, **Zo ontwijk je het** en **Zo snijdt het je**. In het filmpje speelt je eigen fruit.
2. Tik **Begrepen, verder!**.
   Je ziet: het spel gaat verder en dat gevaar komt binnen een paar seconden, met een langere waarschuwing dan gewoon.
3. In één poging komen hoogstens 2 zulke kaartjes.
4. Tandwiel > **Keukengevaren**. Je ziet: alle 14 gevaren; die je nog niet tegenkwam, zijn wat donkerder. Tik er een aan:
   het kaartje met het filmpje opent. Terugknop sluit het.
5. Speel het **Mes van de dag** met een gevaar dat je nog niet kent. Je ziet: de eerste keer dat het komt, pauzeert het spel
   voor het kaartje.

**[niet door Claude getest]**: of de filmpjes duidelijk en mooi zijn, en of ze vlot lopen op je telefoon.

**Test 5: ok / niet ok**

### Test 6. De keuken gaat stap voor stap open (ongeveer 5 minuten, na test 3)

1. Haal level 5. Na de poging komt op Spelen een kaartje **"Je eerste keukentoestel!"**: je krijgt een gratis **Snijplank**.
   (Haalde je ook al level 10, dan heet het "Je keuken en je oven gaan open".) Open **Vandaag** > **Keuken**: de snijplank staat er.
2. Na level 10 gaat de **oven** open, na level 20 de **koelkast**, na level 30 de **vitrine** en de **Gereedschapskist**.
   (Je hoeft niet zo ver te spelen: kijk wat er bij jouw level staat.)
3. Na een poging komt per keer hoogstens **één** kaartje op Spelen. De andere wachten tot je weer naar Spelen komt.
   Vriendschapsverzoeken en de rondleiding komen wel altijd.

**Test 6: ok / niet ok**

### Test 7. Tips en "Kost geen hartje" (ongeveer 3 minuten)

1. Na poging 1 tot 15 staat op het eindscherm één **tip** met één knop.
2. Onder de knop **Spelen** staat **"Kost geen hartje:"** met de spelvormen die geen hartje kosten.
3. Heb je 0 hartjes, dan staat op het hartjesscherm **"Speel intussen gratis:"**.

**Test 7: ok / niet ok**

## Deel B. Je eigen spel na de update (je bestaande spellen)

### Test 8. Wat je ziet na de update (ongeveer 5 minuten, op beide telefoons)

1. Open de app na de update.
   Je ziet: één keer een kaartje **"Wat is er nieuw?"** met hoogstens 4 regels (Keukengangen, Duels, Reclame, Je keuken) en
   de knoppen **Rondleiding** en **Later**. Er komt geen apart kaartje "Even rondkijken?".
2. Had je nog **dueltickets**? Dan zegt het kaartje hoeveel sap je ervoor kreeg (per ticket het sap van een level, minstens
   150). Kijk of je sap echt zoveel hoger is.
3. Kijk of alles er nog is: je level, je sap, je hartjes (ook boven je maximum), je fruit, je bonussen, je stempels, je album
   en je Eetzaal.
4. Je krijgt **geen** prijs voor keukengangen die je al voorbij was. De volgende prijs komt als je de keukengang van je
   huidige level uitspeelt.
5. Keukengevaren tot jouw level tellen als gezien: daarvoor komt geen kaartje meer. In de galerij kan je ze wel bekijken.

Wat je ongeveer moet zien, per level (zoek de kolom die het dichtst bij jouw level ligt):

| | level 1 | level 45 | level 190 |
|---|---|---|---|
| Keukengevaren | nog alle 14 (eerste op level 10) | tot level 40 gezien; kaartjes vanaf level 50 | alle gezien; galerij open |
| Volgende keukengangprijs | 100 na level 5 | 900 na level 45 | 3.800 na level 190 |
| Keuken (sap per uur, volle keuken) | 333 | 480 | 666 (bewaart tot 15 uur) |
| Rad (sapvakjes) | 100-500 | 170-830 | 1.700-8.300 |
| Dueltickets worden | 150 sap per ticket | 150 sap per ticket | 2.500 sap per ticket |
| Duelwinst (willekeurig) | 250 | 490 | 10.000 |

Claude testte level 1, 45 en 190 met verzonnen spellen; jouw echte spel kan andere getallen geven als je level ertussen ligt.

**Test 8: ok / niet ok**

## Deel C. Hartjes en reclame

### Test 9. Reclame na 2 verloren hartjes (ongeveer 10 minuten)

Begin vlak na een korte reclame en wacht daarna 3 minuten. Dan telt het spel opnieuw vanaf 0 hartjes.
1. Speel een gewone poging (niet gratis) en laat je snijden. Verlaat het eindscherm.
   Je ziet: na 1 verloren hartje **geen** reclame en geen zin over reclame.
2. Speel nog een poging en laat je weer snijden.
   Je ziet op het eindscherm, vlak boven de grote knop: **"Als je dit scherm verlaat, komt er eerst een korte reclame."**
3. Verlaat het eindscherm met de grote knop. Je ziet: de korte reclame.
4. Wacht eerst weer 3 minuten na de reclame van stap 3. Doe dan stap 1 tot 3 nog eens, maar verlaat het eindscherm nu met
   de **terugknop** of door op een **tabblad** te tikken.
   Je ziet: ook dan eerst de korte reclame.
5. Verlies je **laatste** hartje: op het eindscherm is Verder nu de grote knop. Tik op **Nieuwe poging**. Je komt op het
   hartjesscherm, **zonder** reclame.

**Test 9: ok / niet ok**

### Test 10. Minstens 3 minuten tussen twee reclames (ongeveer 6 minuten)

1. Kijk een filmpje dat je zelf kiest, bijvoorbeeld **Filmpje: nog eens +... sap** op het eindscherm.
2. Verlies binnen 3 minuten daarna 2 hartjes.
   Je ziet: geen korte reclame en geen zin over reclame (het filmpje was minder dan 3 minuten geleden).
3. Wacht tot er meer dan 3 minuten voorbij zijn en verlies weer 2 hartjes. Je ziet: nu wel de korte reclame.

**Test 10: ok / niet ok**

### Test 11. Filmpjes: 3 voor een hartje, 2 voor Verder (ongeveer 8 minuten)

1. Speel tot 0 hartjes. Je ziet op het hartjesscherm: **"Filmpje: +1 hartje (nog 3 van 3 vandaag)"**.
2. Kijk het filmpje. Je ziet daarna: "nog 2 van 3". Na 3 filmpjes kan het die dag niet meer.
3. Word gesneden in een poging. Je ziet op het eindscherm: **"Ga verder in deze poging · filmpje (nog 2 van 2)"**.
   Die teller staat los van de hartjesfilmpjes.

**Test 11: ok / niet ok**

### Test 12. Pech-hartje (ongeveer 5 minuten)

1. Start een poging op je **hoogste level** (die kost een hartje) en laat je binnen **8 seconden** snijden.
   Je ziet: **"Pech! Binnen 8 seconden gesneden op je hoogste level: je hartje is terug."** met hoeveel keer het vandaag nog kan.
   Er is geen Verder en er komt geen reclame voor die poging.
2. Dit kan hoogstens 3 keer per dag. De 4de keer zegt het spel dat je Pech-hartjes van vandaag op zijn.

**Test 12: ok / niet ok**

### Test 13. Stil stoppen geeft nooit reclame (ongeveer 3 minuten)

1. Start een gewone poging, tik op **pauze** en dan **twee keer** op een tabblad onderaan (zo stop je stil).
   Je ziet: geen reclame.
2. Speel daarna een gewone poging en stop ze zelf: tik op **pauze** en dan op **Stoppen** (het eindscherm zegt **"Gestopt"**).
   Je verliest zo geen hartje. Je ziet: geen zin over reclame en geen reclame als je het eindscherm verlaat.
   (Een keukengang met **Stop hier** is anders: daar komt in de testversie wel de korte reclame van de keukengang, zie test 3.)

**Test 13: ok / niet ok**

### Test 14. Hartjes boven je voorraad worden sap (ongeveer 8 minuten)

Je voorraad is 2 keer je maximum aan hartjes (bijvoorbeeld 8 als je maximum 4 is).
1. Zorg dat je **meer hartjes** hebt dan je voorraad. Bijvoorbeeld met de testaankoop van **5 hartjes** (als licentietester
   betaal je niets).
2. Win een hartje: een dagopdracht, het Rad, een cadeautje in je keuken of je eerste duelwinst van de dag.
   Je ziet: het hartje wordt **sap**, zoveel als een hartje kost in je prijsronde (bijvoorbeeld 500 op level 31-60). Het kaartje
   zegt dat.
3. Kijk op het eindscherm bij **Delen** (als je vandaag nog niet deelde): de knop zegt nu **"Delen · +... sap"** in plaats
   van +1 hartje.
4. **Met Plus** (testabonnement) of met de hartjes van de **betaalde Fruitpas**: die blijven altijd hartjes, ook boven je
   voorraad (jouw keuze van 30 november).
5. Gekochte hartjes, het hartjesfilmpje, het Pech-hartje en "Stop hier" worden nooit sap.

**Test 14: ok / niet ok**

### Test 15. Nooit reclame in deze spelvormen (ongeveer 10 minuten)

1. Speel het **Mes van de dag**, **De Chef**, een **duel**, het **Toernooi** en (in het weekend) het **weekendspel**.
   Verlies daar ook eens.
   Je ziet: nergens een korte reclame.
2. Met **Plus** of **Reclamevrij**: nooit reclame, ook niet na 2 verloren hartjes.

**Test 15: ok / niet ok**

## Deel D. Je keuken

### Test 16. De keuken als tafereel en de cadeautjes (ongeveer 10 minuten, liefst over een paar dagen)

1. Open **Vandaag** > **Keuken**.
   Je ziet: een bewegend tafereel (lampen, stoom, een sapkan die vol loopt).
2. Kom een paar keer per dag terug. Soms ligt er **een cadeautje** op een toestel dat je kocht: **"Er ligt een cadeautje op je
   ..."**. Hoe meer toestellen je kocht, hoe vaker. Er wachten er hoogstens 2.
3. Tik het cadeautje open. Je ziet: sap (zoveel als ongeveer 2 levels) of **+1 hartje** (hoogstens 1 per dag).
4. Open **Wat je keuken voor je doet**. Je ziet: wat elk toestel nu voor je pogingen doet.

**[niet door Claude getest]**: of de keuken echt "een pareltje" is, en of ze vlot beweegt op de OnePlus 5.

**Test 16: ok / niet ok**

### Test 17. Oven, koelkast en vitrine (ongeveer 8 minuten)

1. **Oven**: hij bakt startboosts voor je volgende poging. Je ziet: "Oven: volgende startboost over ...".
2. **Koelkast** (vanaf niveau 3): elke dag 1 hartje.
3. **Vitrine**: één keer per week (op niveau 5 elke dag) mag je gratis een fruit van jouw level proberen dat je nog niet hebt.
   Zo'n proefpoging kost geen hartje.
4. Je sap per uur groeit mee met je level (zie de tabel bij test 8). De **Eetzaal** blijft zoals hij was.

**Test 17: ok / niet ok**

### Test 18. Het Rad groeit mee (ongeveer 2 minuten)

1. Draai het **Rad**. Je ziet: de sapvakjes passen bij jouw level (level 1-30: 100-500; 31-60: 170-830; 61-90: 330-1.700;
   91-120: 670-3.300; 121-150: 1.000-5.000; vanaf 151: 1.700-8.300).
2. Het filmpje voor een tweede draai geeft ook meer (300 tot 5.000, volgens je level).

**Test 18: ok / niet ok**

## Deel E. Tussenspellen

### Test 19. Sterren en records (ongeveer 10 minuten)

1. Speel tot een tussenspel, bijvoorbeeld **Suikerstorm**.
   Je ziet vooraf: de doelen voor 1, 2 en 3 sterren (Suikerstorm: ★ 55 · ★★ 83 · ★★★ 110) en "nog geen record".
2. Na het spel zie je 0 tot 3 sterren. Met minstens 1 ster op je **hoogste level** zie je **"+...% balk"** boven je fruit en
   je balk groeit (altijd 15% van je levelbalk; vanaf level 66 15% van de stap).
3. Speel hetzelfde spel nog eens. Je ziet vooraf "jouw record: ...", en bij een betere score "nieuw record!".
4. Vanaf level 61 en 121 staat er een extra regel vooraf ("Vanaf level 61: ...") en is het spel sneller of korter.

Jouw oordeel (Claude kon dit niet beslissen):
- **Suikerstorm**: is 1 ster te makkelijk als je gewoon heen en weer zwaait? Een bot haalde zo soms een ster.
- **Goudkoorts**: ook daar haalde heen en weer zwaaien soms net een ster (2 van 6 keer). Toeval, of te makkelijk?
- Voelt 1 ster haalbaar en 3 sterren echt knap?

**Test 19: ok / niet ok**

### Test 20. Rijpe kersen, de merel en Pannenkoeken (ongeveer 10 minuten)

1. Bij **Rijpe kersen** (rond level 17): eerst een kaartje met een filmpje: rode kers +1, paarse -1, gouden +5, en wat
   **de merel** doet. Het spel staat stil tot je op de knop tikt.
2. Tik door. Na ongeveer 5 seconden komt de merel echt. Raak hem met je fruit: **"Weg, merel! +1"**.
3. Bij **Pannenkoeken** (rond level 25): een kaartje met filmpje. Raak een pan als de ring groen is: **"Perfect! +3"**.
4. **Net-niet-sprint**: een kaartje "Rakelings telt ...". Heel dicht langs een mes: "Rakelings!".
5. Had je lampionnen van de Spiegelkeuken? Die zijn nu Pannenkoeken-lampionnen (niets kwijt).

**[niet door Claude getest]**: of de merel en de pannen leuk spelen.

**Test 20: ok / niet ok**

### Test 21. Het goudklontje (ongeveer 3 minuten)

1. Kijk tijdens een poging naar het klontje van 5 sap. Je ziet: het is **goud** met twee sterretjes, en het heet overal
   **goudklontje**.
2. Kijk vooral op het **bamboe**-bord (Keukengang 4, 10, 16): zie je de goudklontjes goed?

**[niet door Claude getest]**: of het goud er mooi en duidelijk uitziet (Claude mat alleen de kleur in getallen).

**Test 21: ok / niet ok**

## Deel F. Twee telefoons (S26+ en OnePlus 5)

Beide telefoons hebben 0.36.0, internet en een spelersnaam. In de stappen heet de ene telefoon **A** en de andere **B**.

### Test 22. Willekeurig duel (ongeveer 5 minuten)

1. Op A en B tegelijk: **Spelen** > **Duels** > **Zoek een tegenstander**.
   Je ziet: binnen een paar seconden vinden ze elkaar. Het duel speelt op level 10, 90 seconden.
2. Speel het duel uit (probeer echt te winnen op één telefoon).
   Je ziet op beide: de uitslag en de beloning in sap (volgens je eigen level). Bij Duels staat daarna
   **"Nog 4 van 5 beloningen vandaag · spelen mag altijd"**.
3. De eerste echte winst van de dag geeft **+1 hartje** extra.
4. Na 5 beloningen: **"Beloningen voor vandaag op, morgen weer 5 · spelen mag altijd"**. Je kan gewoon verder duelleren.
5. Nergens staat nog 5/5 of het woord schimduel.

**Test 22: ok / niet ok**

### Test 23. Niemand gevonden: een oefenduel tegen een bot (ongeveer 5 minuten, één telefoon)

1. Op A alleen: **Zoek een tegenstander**.
   Je ziet: een aftelklok van 3 minuten, **Speel nu tegen een bot** en **Stop met zoeken**.
2. Wacht 3 minuten. Je ziet: een **oefenduel** tegen een bot (of een opname), eerlijk zo genoemd.
3. Doe het nog eens en tik nu meteen op **Speel nu tegen een bot**. Je ziet: het oefenduel start meteen.
4. Na het duel: de knop **Nog een duel** zoekt meteen een nieuwe tegenstander.

**Test 23: ok / niet ok**

### Test 24. Extra rondje (ongeveer 5 minuten)

1. Speel een live duel tussen A en B (willekeurig of via **Vrienden** > een vriend > **Live duel**).
2. Op het eindscherm: tik op A op **Extra rondje!**.
   Je ziet op B: **"... wil nog een rondje! Tik op Extra rondje."**
3. Tik op B binnen een minuut ook op **Extra rondje!**. Je ziet: **"Allebei ✓ · naar de lobby!"** en een nieuw duel.

**Test 24: ok / niet ok**

### Test 25. Een vriend daagt je uit terwijl je speelt (ongeveer 10 minuten)

1. A speelt een **gewone poging**. B nodigt A uit voor een **Live duel** (Vrienden > A > Live duel).
   Je ziet op A: de poging pauzeert. Een kaartje **"... daagt je uit voor een duel"** met **Ga naar duel**, **Nee, nu niet**
   en **Negeer vandaag**.
2. Tik op A **Ga naar duel**. Jullie komen in de lobby en spelen het duel zoals altijd.
3. Na het duel tik je op A op **Terug naar je spel**.
   Je ziet: **"Verder waar je was!"**. Zelfde level, score, fruit en bonussen. Je verloor **geen** hartje en er kwam geen
   reclame.
4. Doe het nog eens en tik op A **Nee, nu niet**. Je ziet op B dat A niet wil. B kan A pas na 2 minuten opnieuw uitdagen.
5. Doe het nog eens en tik op A **Negeer vandaag**. Je ziet op B dat A vandaag niet beschikbaar is. Tot middernacht komt er
   op A geen uitdaging meer van B.
6. Antwoord eens niet: na 30 seconden telt het als "Nee, nu niet".
7. A speelt het **Mes van de dag** en B daagt A uit. Je ziet: A's spel pauzeert **niet**; de vraag komt na de ronde (jouw keuze
   1A).
8. Sluit de app op A af terwijl de poging gepauzeerd is (na Ga naar duel). Open ze weer. Je ziet op Spelen
   **"Ga verder · level ..."**: je poging wacht nog (hoogstens 30 minuten).

**Test 25: ok / niet ok**

### Test 26. Een vriendschapsverzoek komt meteen (ongeveer 6 minuten)

Hiervoor heb je een derde spel nodig dat nog geen vriend van A is: de **emulator op je pc** (zie deel A), hieronder **C**.
Verwijder de vriendschap tussen A en B **niet**: na opnieuw bevriend worden tellen duels tussen A en B 24 uur lang niet voor
de trofee van test 28. Tik in deze test ook nooit op **Weigeren**: dan kan C een week lang geen verzoek meer sturen.
1. A staat in een menu (bijvoorbeeld Vandaag). C stuurt A een vriendschapsverzoek.
   Je ziet op A meteen: **"... wil je vriend worden"** met **Accepteren**, **Weigeren** en **Later**. Tik **Accepteren**.
2. Verwijder de vriendschap op C (Vrienden > A > **Verwijderen**). A begint een poging. C stuurt A opnieuw een verzoek terwijl
   A **speelt**. Je ziet: de poging wordt niet gestoord. Het verzoek komt pas als A het eindscherm verlaat.
3. Tik **Later**. Je ziet: het verzoek staat bij Vrienden > Verzoeken.

**Test 26: ok / niet ok**

### Test 27. Vriendenstand en "Je haalde X in!" (ongeveer 3 minuten)

1. Open **Vrienden**. Je ziet bovenaan de **Vriendenstand**: jij en je vrienden op level, met een kroontje voor de nummer 1.
2. Op Spelen staat een regel zoals "Jij staat 2e van 6 vrienden · nog 5 levels tot ...".
3. Haal een vriend in. Je ziet: **"Je haalde ... in!"**, en die vriend krijgt **"... haalde je in!"** (hoogstens één bericht per
   vriend per dag).

**Test 27: ok / niet ok**

### Test 28. De Rivalentrofee (over 2 dagen; live duels tussen A en B)

1. Win met A **5 live duels** tegen B. Per dag tellen er hoogstens 3, dus dit duurt minstens 2 dagen. Een winst telt alleen
   als al deze dingen kloppen:
   - B speelt minstens 30 seconden, haalt minstens 5 punten en minstens 40% van jouw score;
   - B is minstens **level 10**, B's spel bestaat minstens **7 dagen** en B speelde op minstens **3 dagen** (van de laatste 14);
   - bij een duel via Vrienden zijn A en B al minstens **24 uur vrienden** (bij een willekeurig duel geldt dat niet).
   Gelijkspel, opgeven en duels tegen een bot tellen niet.
2. Je ziet na de 5de: **"Trofee van ..."** in je **Trofeeënkast** (Spelen > Duels).
3. Je eerste trofee geeft een **Trofeesleutel**: je volgende blijvende bonus meteen. Sleutel 1 past vanaf level 10, sleutel 2
   vanaf level 20, enzovoort. Een sleutel die nog niet past, zegt "past vanaf level ...".

**Test 28: ok / niet ok**

## Deel G. Engels en de terugknop

### Test 29. Alles in het Engels (ongeveer 10 minuten)

1. Tandwiel > **Taal: Nederlands** > **English**.
2. Kijk overal: Spelen, het eindscherm, het hartjesscherm, de keuken, Duels, Vrienden, het tandwiel (alle onderwerpen), een
   rustkaart van een keukengang ("Kitchen course"), een keukengevaar.
   Je ziet: nergens nog Nederlands. Het goudklontje heet "gold cube", de keukengang "kitchen course".
3. Zet het spel terug op Nederlands.

**Test 29: ok / niet ok**

### Test 30. Elk kaartje gaat dicht (ongeveer 3 minuten)

1. Open een paar kaartjes (een tip, de keuken, een trofee, het tandwiel).
   Je ziet: elk kaartje sluit met de **terugknop** of een knop. In een poging speel je daarna gewoon verder.

**Test 30: ok / niet ok**

## Deel H. Hoe het speelt (alleen jij kan dit beoordelen)

### Test 31. Speelgevoel en snelheid [niet door Claude getest]

Schrijf er gerust een paar woorden over:
- De messen zijn sneller van level 4 tot 59, en het eerste gevaar komt na 8 seconden. **Wanneer werd het spannend?** Te snel?
- Krijg je na een poging te veel kaartjes, of is één per keer goed?
- Loopt alles vlot op de **OnePlus 5**: de keuken, de filmpjes in de kaartjes, een poging met veel messen?
- Is de keukengangprijs (20 keer het level) niet te veel of te weinig?
- De reclame na elke 2 verloren hartjes en na een keukengang: is dat te veel? (Terug naar 1 per hartje kan altijd.)
- De duelbeloningen en de trofee: maken ze duelleren leuk?

**Test 31: ok / niet ok**

Stuur na elke test **"test N ok"**, of beschrijf wat je ziet.
