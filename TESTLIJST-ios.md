# Testlijst iPhone - Don't Slice Me! 0.43.0 voor iOS, via TestFlight (versie 1, december 2026)

Dit is de lijst voor de test op de **iPhone van het familielid**, met de app uit **TestFlight**, en daarna de duels tussen die iPhone en
**je eigen Android-telefoon**. Zet na elke test **ok** of **niet ok** en stuur me de lijst. Wat niet ok is, maak ik eerst; dan komt er een
nieuwe build en test je alleen dat stuk opnieuw.

- **Deel A** doe je met de build **ios-smoke** (testreclame van Google). Ongeveer 1 avond.
- **Deel B** doe je met de build **ios-release** (echte reclame, meldingen verplicht). Ongeveer een half uur.
- **Deel C** (de duels, T0 tot T12) doe je met **ios-release** of met de app uit de App Store, samen met je Android-telefoon. Ongeveer 1 avond.

**Belangrijk.**
- **Aankopen in TestFlight zijn gratis.** Apple gebruikt dan zijn "sandbox": op het betaalvenster van Apple staat iets als
  "[Environment: Sandbox]" (NIET NAGEKEKEN hoe het er precies uitziet). Wordt er toch een echte prijs gevraagd zonder dat woord? Stop dan
  en koop niets.
- **Tik nooit op een echte reclame.** In deel A is het testreclame (met "Test Ad" erop). In deel B en C is het echte reclame: kijk ze uit
  of sluit ze, maar tik er nooit op.
- **Speel als nieuwe speler.** Op de iPhone kies je een testnaam, bijvoorbeeld `Proefappel`. Het is een echte speler op de server; in test
  13 verwijder je hem weer.
- De gegevens van het familielid (naam, mailadres, Apple-account) zet je nergens in de chat. Schermafbeeldingen van het spel mag je sturen;
  let erop dat er geen meldingen of berichten van het familielid op staan.
- Een schermafbeelding op de iPhone: de zijknop en de volume-omhoogknop tegelijk. Een schermopname: in het Bedieningspaneel (vegen van
  rechtsboven naar beneden) het rondje met de stip (NIET NAGEKEKEN of het er staat; anders bij Instellingen > Bedieningspaneel toevoegen).

**Eerlijk vooraf: wat Claude niet kon testen.**
- Een echte iPhone: Claude test op de pc, met een nagebootste iPhone in een testbrowser (Playwright), niet met de iPhone zelf. Hoe het
  voelt, hoe snel het loopt, het geluid, de meldingen, het betaalvenster van Apple en het beoordelingsvenster zie je pas op een echte
  iPhone.
- De bouw in de cloud (Codemagic), de keuring van Apple en de echte reclame op de iPhone.

## Deel A. De build ios-smoke

## Test 0. Installeren via TestFlight

1. Op de iPhone: open de **App Store**, zoek **TestFlight** en installeer die gratis app.
2. Open op de iPhone de mail van Apple ("... has invited you to test Don't Slice Me!") en tik **View in TestFlight** (of open TestFlight en
   tik op de uitnodiging; NIET NAGEKEKEN).
   Je ziet: in TestFlight **Don't Slice Me!** met de knop **Install**.
3. Tik **Install** en daarna **Open**.
   Je ziet: het spel start, met het beginscherm en (bij de eerste start) de uitleg.
4. Tik op het **tandwiel** en scrol naar beneden.
   Je ziet: **"Versie v0.43.0"**.

**Test 0: ok / niet ok**

## Test 1. Taal: Nederlands en Engels

1. Staat de iPhone in het Nederlands (of de regio op België)? Kijk naar het beginscherm.
   Je ziet: de teksten van het spel in het **Nederlands**. (Staat de iPhone in het Engels, dan is het spel in het **Engels**; ook goed.)
2. Tik op het **tandwiel** en op de knop **"Taal: Nederlands"**. Kies **English**.
   Je ziet: het spel in het **Engels**, ook de knoppen onderaan (Collect, Today, Play, Friends, Shop).
3. Zet het terug op **Nederlands**.
   Je ziet: alles weer in het Nederlands, zonder half vertaalde woorden.

**Test 1: ok / niet ok**

## Test 2. Je naam, online, en alles blijft na opnieuw starten

1. Speel de uitleg en de eerste poging. Kies een naam als het spel erom vraagt (bijvoorbeeld `Proefappel`).
2. Tik onderaan op **Vrienden**.
   Je ziet: je **vriendencode** (een code van letters en cijfers). Schrijf ze op. Er staat geen melding "offline" of "geen verbinding".
3. Schrijf je **level**, je **sap** en je **hartjes** op.
4. Sluit de app helemaal: veeg van onderen naar het midden, hou even vast, en veeg de app naar boven weg.
5. Open de app opnieuw.
   Je ziet: dezelfde **naam**, dezelfde **vriendencode**, hetzelfde level, sap en hartjes. Er is niets weg en het spel vraagt geen nieuwe naam.
6. Zet de iPhone **uit en weer aan** en open de app nog eens.
   Je ziet: weer alles hetzelfde.

**Test 2: ok / niet ok**

## Test 3. Beeld en muziek

1. Zet het geluid van de iPhone hoger en de schakelaar aan de zijkant **niet** op stil.
2. Speel een poging.
   Je ziet en hoort: het fruit, de keuken en de messen zien er goed uit (geen lege vierkantjes, niets uitgerekt), de **muziek** speelt en
   de geluiden klinken.
3. Veeg tijdens het spelen van rechtsboven naar beneden (het Bedieningspaneel) en weer terug.
   Je ziet: het spel pauzeert of gaat gewoon door, en de muziek komt terug.
4. Laat iemand je bellen (of zet een wekker op 1 minuut) terwijl het spel open is. Ga na het gesprek terug naar het spel.
   Je hoort: de muziek speelt weer (eventueel na één tik in het spel).
5. Zet de schakelaar aan de zijkant op **stil**.
   Schrijf op wat je hoort: muziek wel of niet. (Beide kan; ik wil weten wat de iPhone doet.)
6. Kijk naar de randen van het scherm: de inkeping (of het eilandje) bovenaan en de streep onderaan.
   Je ziet: geen knop zit onder de inkeping of onder de streep onderaan.

**Test 3: ok / niet ok**

## Test 4. Testreclame (doe dit vóór test 5: daarna is er geen reclame meer)

1. Speel een poging. Tik daarna op een knop die begint met **"Filmpje:"**.
   Je ziet: een reclamefilmpje met **"Test Ad"** erop (testreclame van Google). Na het filmpje krijg je de beloning.
2. Verlies 2 hartjes (of speel een keukengang uit).
   Je ziet: aan het einde van de poging, vóór je uitslag, af en toe een korte reclame, ook met "Test Ad". Nooit tijdens het spelen.
3. Kijk of het spel een kaartje van Google toonde over je toestemming voor reclame (alleen in Europa; het kwam misschien al bij de eerste
   start). Schrijf op of je het zag.
4. Tik op het **tandwiel**. Staat er een knop **"Privacy en advertenties"**? Tik erop.
   Je ziet: het formulier van Google; sluit het weer.
5. Tik in het tandwiel op **Privacybeleid**.
   Je ziet: het privacybeleid opent (buiten het spel of in een venster). Staat deel J van de uitrol al online, dan zie je punt **10a. De
   iPhone-app (iOS)**. Ga terug naar het spel.

**Test 4: ok / niet ok**

## Test 5. Een aankoop in de sandbox

1. Tik onderaan op **Winkel**.
   Je ziet: de prijzen in euro (bijvoorbeeld **€ 0,99** bij 5 hartjes), geen lege prijzen, nergens "Google Play", en onderaan
   "Aankopen met geld lopen via de App Store".
2. Koop **5 hartjes**.
   Je ziet: het betaalvenster van **Apple** (niet van Google), met "Sandbox" erbij. Bevestig (soms vraagt Apple het wachtwoord van het
   Apple-account van het familielid: dat typt het familielid zelf).
   Je ziet: je krijgt meteen 5 hartjes, ook als je al vol zat.
3. Koop **Reclamevrij**.
   Je ziet: het venster van Apple, daarna "Reclamevrij" als gekocht. Bij **"Filmpje:"**-knoppen krijg je de beloning meteen, zonder video.
4. Koop **Don't Slice Me! Plus (maand)**.
   Je ziet: het venster van Apple met de uitleg over het abonnement. Daarna is Plus actief in het spel, met de zin "De App Store verlengt
   je Plus op ..." en eronder "Opzeggen of wisselen tussen maand en jaar doe je bij Instellingen › [je naam] › Abonnementen."
5. Tik bij Plus op **Beheren in de App Store**.
   Je ziet: de pagina met abonnementen van Apple (niet Google Play). Zeg het testabonnement daar op. In TestFlight verlengt Apple een
   abonnement veel sneller dan echt en stopt het na enkele keren vanzelf.

**Test 5: ok / niet ok**

## Test 6. Aankopen herstellen

1. Verwijder de app: hou het icoon vast, **App verwijderen** > **Verwijder app**.
2. Installeer hem opnieuw vanuit **TestFlight** en open hem. (Je bent nu misschien een nieuwe speler; kies dan weer een testnaam.)
3. Tik op **Winkel** > **Aankopen herstellen**.
   Je ziet: een kaartje **"Aankopen hersteld"**; **Reclamevrij** is terug (en Plus, als het nog liep). De Fruitpas en de 5 hartjes komen
   niet terug (dat is goed zo).

**Test 6: ok / niet ok**

## Test 7. Meldingen

Doe deze test pas als ik zei dat de server bijgewerkt is (stap 29 van UITROL-IOS.md).

1. Het spel vraagt zelf **"Mogen we je een seintje geven?"**, met **Alle meldingen**, **Alleen vrienden** en **Niet nu**. Kies **Alle
   meldingen**. (Kwam die vraag al en koos je iets anders? Tik op het **tandwiel**, zoek **Meldingen** en kies **Alle**.)
   Je ziet: daarna de vraag van de iPhone of Don't Slice Me! meldingen mag sturen. Tik **Sta toe**.
2. Stuur vanaf **je eigen Android-telefoon** een vriendverzoek naar de vriendencode van de iPhone (Vrienden > een vriend toevoegen).
3. Sluit de app op de iPhone helemaal (zoals in test 2, stap 4) en wacht tot 2 minuten. Doe dit overdag (tussen 21 en 8 uur komen er geen
   meldingen).
   Je ziet: een **melding** op de iPhone over het vriendverzoek. Tik erop: het spel opent.
   (ios-smoke heeft alleen meldingen als het Firebase-bestand in Codemagic stond, stap 37. Komt er niets, schrijf het op; in deel B is het
   verplicht.)
4. Aanvaard het verzoek op de iPhone.
5. Zet op de iPhone bij **Instellingen** > **Meldingen** > **Don't Slice Me!** de meldingen uit. Open het spel, tik op het **tandwiel** en
   kijk bij **Meldingen**.
   Je ziet: "Meldingen voor deze game staan uit op je iPhone. Je kunt ze aanzetten bij Instellingen › Meldingen › Don't Slice Me!"
   (nergens "Android"). Zet de meldingen daarna weer aan.

**Test 7: ok / niet ok**

## Test 8. Delen en de scorekaart

1. Speel een poging en tik op de uitslag op **Delen** (of het deel-icoon).
   Je ziet: het **deelmenu van de iPhone**.
2. Kies **Bewaar afbeelding** (NIET NAGEKEKEN; kan ook "Bewaar in Foto's" heten).
   Je ziet: de vraag van de iPhone "Zo kun je de scorekaart die je deelt in je foto's bewaren." Tik **Sta toe**. De kaart staat in **Foto's**.
3. Deel nog eens en kies **Kopieer**. Plak de tekst in de app **Notities** om hem te lezen (niets versturen).
   Ik zeg je bij elke build of het **App Store-nummer** (stap 13e van UITROL-IOS.md) er al in zit.
   - **Met App Store-nummer**: je ziet een link naar de App Store (begint met `https://apps.apple.com/`) en je vriendencode.
   - **Zonder App Store-nummer**: je ziet **geen** link, wel je vriendencode.
   In beide gevallen staat er nergens "Google Play", "play.google" of "localhost".
4. Tik bij **Vrienden** op de knop om een vriend uit te nodigen (NIET NAGEKEKEN hoe hij heet) en kijk naar de tekst: hetzelfde als in stap 3.

**Test 8: ok / niet ok**

## Test 9. Beoordeel ons

1. Tik op het **tandwiel** en zoek de rij **"Beoordeel ons"**.
   - **Met App Store-nummer**: je ziet de rij. Tik erop: de App Store opent op de pagina om een beoordeling te schrijven voor Don't Slice
     Me!. Schrijf niets en ga terug naar het spel. Staat de app nog niet in de App Store, dan kan de App Store zeggen dat ze niet
     beschikbaar is: schrijf op wat je ziet.
   - **Zonder App Store-nummer**: je ziet de rij **niet**. Dat is goed zo.
   In TestFlight toont Apple zijn eigen beoordelingsvenster nooit; dat is normaal.

**Test 9: ok / niet ok**

## Test 10. Alles sluiten zonder terugknop

Een iPhone heeft geen terugknop. Elk scherm moet een eigen knop hebben om terug te gaan of te sluiten.
1. Open één voor één elk tabblad onderaan (Verzamel, Vandaag, Spelen, Vrienden, Winkel) en elk deel ervan, het tandwiel met elke hulpvraag,
   en een kaartje van een vriend.
   Je ziet: overal een knop **Sluiten**, een kruisje of een pijl terug. Nergens zit je vast.
2. Tik in een tekstvak (bijvoorbeeld je naam of een vriendencode).
   Je ziet: het toetsenbord verschijnt, het scherm zoomt **niet** in, en na **Klaar** of buiten het vak tikken gaat het toetsenbord weg.
3. Hou je vinger op een knop of op het fruit.
   Je ziet: geen vergrootglas, geen menu "Kopieer" en geen geselecteerde tekst.

**Test 10: ok / niet ok**

## Test 11. Vandaag, Fruitpas en spelen zonder internet

1. Tik **Vandaag** > **Fruitpas**.
   Je ziet: de koopknop van de Fruitpas met een prijs in euro (**€ 4,99**) en tot wanneer het seizoen loopt.
2. Zet de iPhone in **vliegtuigmodus** en speel een poging.
   Je ziet: het spel werkt, zonder foutmelding die blijft staan.
3. Zet vliegtuigmodus weer uit.
   Je ziet: na een tijdje is het spel weer online (Vrienden toont je vriendencode).

**Test 11: ok / niet ok**

## Test 12. Na een uur niets kwijt

1. Laat de app een uur dicht. Open hem.
   Je ziet: hetzelfde level, sap, hartjes (of meer hartjes: ze komen vanzelf terug) en dezelfde naam. Kreeg je een herinnering ("je
   hartjes zijn terug")? Schrijf het op.

**Test 12: ok / niet ok**

## Test 13. Account verwijderen (als laatste)

1. Tik op het **tandwiel** > **Account verwijderen**.
   Je ziet: eerst een kaartje dat precies zegt wat er gewist wordt en wat niet. Bij "Blijft bewaard" staat een regel die begint met
   **"Je aankopen in de App Store: die blijven bij Apple."** Nergens "Google Play". Loopt er nog een testabonnement Plus, dan zie je ook
   de knop **Plus opzeggen in de App Store**: tik erop, de abonnementen van Apple openen; ga terug naar het spel.
2. Typ de spelersnaam (of wacht 3 seconden) en tik de rode knop.
   Je ziet: het spel begint opnieuw zoals voor een nieuwe speler.
3. Kijk op **je eigen Android-telefoon** bij **Vrienden**.
   Je ziet: de testspeler van de iPhone is weg.

**Test 13: ok / niet ok**

## Deel B. De build ios-release

TestFlight zet de nieuwe build vanzelf op de iPhone (of tik in TestFlight op **Update**).

**Test B1. De versie.** Tandwiel: **"Versie v0.43.0"**; in TestFlight een hoger buildnummer dan in deel A. **ok / niet ok**

**Test B2. Echte reclame.** Speel tot er een reclame komt. Je ziet: een echte reclame, **zonder** "Test Ad". Tik er niet op; sluit ze.
**ok / niet ok**

**Test B3. Meldingen.** Doe test 7 opnieuw. De melding moet nu komen. **ok / niet ok**

**Test B4. Een aankoop.** Koop nog eens **5 hartjes**: je ziet weer "Sandbox" (in TestFlight blijft alles gratis). **ok / niet ok**

## Deel C. Duels tussen de iPhone en je Android-telefoon (T0 tot T12)

**Wat je vooraf nodig hebt.**
- De iPhone met **ios-release** (of de app uit de App Store) en je eigen Android-telefoon met 0.43.0 uit Google Play (of een latere
  Android-versie).
- De server is bijgewerkt (stap 29 van UITROL-IOS.md) en ik zei je dat de iPhone-app, de Android-app en de server dezelfde
  **arena-versie `B1c4802a`** hebben. Die controle doe ik bij elke build; jij hoeft dat getal nergens in het spel te zoeken.
- Op de iPhone een speler die **vriend** is van je speler op Android (test 7, of T1 hieronder).
- Neem bij elke test een **schermopname op beide telefoons** en schrijf het **uur van elk duel** op (tot op de minuut). Er is geen
  testvenster in de app: met dat uur zoek ik het duel op de server op en kijk ik na of de server het duel goedkeurde.
- **Trofeeën (T9):** gebruik geen spelers die je wilt houden. Vraag me vóór T9 welke speler je op Android gebruikt.

**Zinnen die alleen de iPhone toont.** De iPhone-app legt meer uit bij duels. De Android-app 0.43.0 kent deze zinnen niet en toont ze dus
nooit (dat is geen fout). Staat de iPhone in het Engels, dan zie je ze in het Engels.

| Wanneer | Wat de iPhone zegt |
|---|---|
| Terug in de app tijdens een duel, de verbinding komt terug (op de knop) | **Verbinden…** |
| Hetzelfde, onder de pauzetijd | Even verbinden met je vriend… Verder kan zodra de verbinding er weer is. |
| De verbinding is terug | Weer verbonden: je kunt verder spelen. |
| De verbinding is terug, maar het duel telt al niet meer | Weer verbonden, maar dit duel telt niet meer voor trofeeën |
| Na **12 seconden** nog geen verbinding | Nog geen verbinding. Je kunt verder spelen, maar zonder verbinding telt dit duel niet voor trofeeën. |
| Terug in de app nadat je wegging tijdens het zoeken naar een tegenstander | Je was even weg: we zoeken niet meer naar een tegenstander. |
| In het duel | Geen verbinding: je speelt alleen verder, … / Het veld liep uit de pas: … / Afpakken lukt niet meer: … |
| Bij de uitslag, als het duel niet telt | Dit duel telt niet voor trofeeën: … (je verbinding viel weg / jullie velden liepen uit de pas / de server weigerde je zetten / de server kon het niet nakijken / het liep zonder controle door de server) |
| In de lobby: je vriend heeft een oudere game | Je vriend speelt een oudere versie van de game: dit duel telt niet voor trofeeën. Vraag je vriend de game bij te werken. |
| In de lobby: een andere arena-versie | Jullie spelen een andere versie van de game: werk de game bij, anders telt dit duel niet voor trofeeën. |

### T0. Rekent de iPhone hetzelfde als Android? (een echt duel dat de server nakijkt)
Er is geen aparte testpagina. Het bewijs is een echt duel tussen de iPhone en je Android-telefoon dat de server goedkeurt: de server
kijkt elk duel na, en keurt hij een duel tussen beide goed, dan rekent de iPhone hetzelfde als Android.
1. Speel een willekeurig duel (zoals T2) of een live vriendenduel (zoals T4) helemaal uit, tot de uitslag op beide telefoons.
2. Stuur me het uur van het duel. Ik kijk op de server na of het goedgekeurd is en zeg het je.
Je ziet: op de iPhone staat bij de uitslag **geen** zin "Dit duel telt niet voor trofeeën: …", en ik meld je "goedgekeurd". **ok / niet ok**

### T1. Online en vrienden op de iPhone
1. Start de app op de iPhone helemaal opnieuw (weggeveegd en weer open). Tik **Vrienden** en voeg de vriendencode van je Android-speler toe.
2. Aanvaard op Android. Sluit de app op de iPhone helemaal en open hem weer.
Je ziet: online, de vriend staat erbij, en de iPhone heeft **dezelfde naam en vriendencode** als voor het herstarten. **ok / niet ok**

### T2. Willekeurig duel (3 keer, één keer met mobiele data op de iPhone)
1. Tik op **beide telefoons** binnen 10 seconden op **Spelen** > **Duels** > **Zoek een tegenstander**.
Je ziet: ze vinden elkaar, het aftellen loopt gelijk, de messen komen op beide telefoons op hetzelfde moment en dezelfde plek (vergelijk
de eerste 20 seconden van de opnames), de uitslag is op beide telefoons dezelfde, en de iPhone zegt niet dat het duel niet telt. Doe het
3 keer; zet de iPhone de derde keer op mobiele data (wifi uit). Stuur me de drie uren. **ok / niet ok**

### T3. Willekeurig duel zonder tegenstander, en weggaan tijdens het zoeken
1. Alleen de iPhone zoekt (**Zoek een tegenstander**). Wacht 3 minuten.
   Je ziet: na 3 minuten een oefenduel tegen een oefentegenstander (een opname van een echte ronde, of De Chef).
2. Zoek opnieuw en ga 20 seconden naar het beginscherm van de iPhone. Ga terug naar het spel.
   Je ziet: het zoeken is gestopt, de iPhone zegt **"Je was even weg: we zoeken niet meer naar een tegenstander."**, en er verschijnt geen
   duel bij verrassing.
3. Zoek opnieuw op de iPhone en ga 4 minuten naar het beginscherm. Tik in die tijd op **Android** op **Zoek een tegenstander**.
   Je ziet: Android krijgt de weggegane iPhone **niet** als tegenstander (na 3 minuten krijgt Android een oefenduel). Terug op de iPhone:
   dezelfde zin "Je was even weg: …".
**ok / niet ok**

### T4. Live vriendenduel, in beide richtingen
1. Android daagt de iPhone uit voor een live duel; speel 90 seconden.
2. Daarna daagt de iPhone Android uit.
Je ziet: de uitnodiging komt binnen enkele seconden; het fruit van je vriend beweegt vlot, bijna live; de uitslag is op beide gelijk en
telt. Stuur me de twee uren. **ok / niet ok**

### T5. Uitnodiging tijdens een poging
1. De iPhone speelt een gewone poging; Android nodigt uit. Daarna omgekeerd.
Je ziet: tijdens de poging een berichtje; na de poging kun je aannemen en het duel start. **ok / niet ok**

### T6. De iPhone even weg tijdens een duel
Tijdens een live duel, op de iPhone, telkens een nieuw duel:
- (a) veeg 3 seconden het Berichtencentrum naar beneden en weer weg;
- (b) ga 15 seconden naar het beginscherm;
- (c) ga 70 seconden naar het beginscherm en open intussen de camera;
- (d) vergrendel het scherm 10 seconden.
Je ziet:
- bij (a), (b) en (d): het duel pauzeert zodra je weggaat. Terug in de app kan de knop **Verder** even grijs zijn met **"Verbinden…"**
  en de zin "Even verbinden met je vriend… Verder kan zodra de verbinding er weer is."; zodra de verbinding terug is (hoogstens 12
  seconden) **"Weer verbonden: je kunt verder spelen."**, de knop werkt en het duel telt;
- komt de verbinding na **12 seconden** niet terug, dan zegt de iPhone: **"Nog geen verbinding. Je kunt verder spelen, maar zonder
  verbinding telt dit duel niet voor trofeeën."** Schrijf op of je dat zag, en bij welke letter;
- bij (c): de gewone pauzeregel van het spel (hoogstens 60 seconden en 3 pauzes per duel), of na ongeveer 80 seconden een melding dat
  het duel onderbroken is; de uitslag komt toch. Telt het duel niet meer, dan zegt de iPhone dat in het duel en bij de uitslag, nooit
  stilletjes.
Schrijf per letter op wat je zag, en stuur me de uren. **ok / niet ok**

### T7. Uitnodiging naar een gesloten app
1. Sluit de app op de iPhone helemaal. Android nodigt de iPhone uit voor een live duel. Daarna omgekeerd.
Je ziet: binnen ongeveer 5 seconden een **melding**; tikken opent de lobby van het duel. Een uitnodiging van meer dan 10 minuten oud
verschijnt niet meer. Tussen 21 en 8 uur komen er geen meldingen (test overdag). **ok / niet ok**

### T8. Extra rondje
Na T2 en na T4: tik op de uitslag **Extra rondje**, eerst op de ene telefoon, daarna op de andere.
Je ziet: een nieuwe lobby, en het duel werkt zoals in T4. **ok / niet ok**

### T9. Trofee na 5 overwinningen
Een trofee telt alleen als de **verliezer** minstens 7 dagen speelt, minstens level 10 is en op 3 van de laatste 14 dagen speelde, en als
jullie minstens 24 uur vrienden zijn. Een nieuwe iPhone-speler kan dus eerst alleen **winnen**; bereid de iPhone-speler een week vooraf voor.
1. Speeldag 1: dezelfde telefoon wint 3 keer van de andere. Speeldag 2: nog 2 keer. Een speeldag begint om 7 uur 's morgens (Belgische
   tijd); op de dag dat de klok verspringt om 8 uur (laatste zondag van maart) of 6 uur (laatste zondag van oktober).
Je ziet: de teller 1 tot 5 op beide telefoons, en na de vijfde winst de trofee. Is de grens van de week bereikt, dan blijft de teller op
4/5 staan (dat is goed zo). Later omgekeerd. Neem van elke getelde winst de uitslag op beide telefoons op. **ok / niet ok**

### T10. Energiebesparingsmodus
Zet op de iPhone **Energiebesparingsmodus** aan (Bedieningspaneel of Instellingen > Batterij) en speel een live duel tegen Android.
Je ziet: geen haperingen, geen zin "Het veld liep uit de pas", en de uitslag telt. **ok / niet ok**

### T11. Van wifi naar mobiele data
Zet tijdens een live duel op de iPhone de **wifi uit** (mobiele data aan).
Je ziet: kort **"Verbinden…"** of niets, en het duel telt; of een duidelijke zin dat het duel niet meer telt. **ok / niet ok**

### T12. Twee verschillende versies (pas later)
Alleen als er ooit een oudere Android-versie en een nieuwere iPhone-versie zijn (of omgekeerd): speel een duel tussen beide.
Je ziet: het duel werkt, en op de iPhone staat in de lobby "Je vriend speelt een oudere versie van de game: …" of "Jullie spelen een
andere versie van de game: …". De Android-telefoon toont die zin niet (de Android-app 0.43.0 kent hem niet). **ok / niet ok / nog niet**

**Wat je per duel opschrijft.** Het nummer van de test, het uur, de versie op beide telefoons (tandwiel), en beide schermopnames. Voor T9
ook de uitslag van elke getelde winst op beide telefoons.

**Bekende grenzen (geen fouten).** Android 0.43.0 zegt nooit dat een duel niet telt: alleen de iPhone legt dat uit. Een live
vriendenduel dat de server niet kon nakijken, geeft op Android geen trofeestap en geen uitleg; de iPhone zegt dan "de server kon het niet
nakijken".

Stuur me na deel C de lijst, de schermopnames van een mislukte test en de uren.
