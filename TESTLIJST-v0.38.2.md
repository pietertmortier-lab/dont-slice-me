# Testlijst v0.38.2 - jouw test (versie 1, 6 december 2026, voor app 0.38.2)

Dit is de lijst voor jouw lange test van v0.38.2. Elke test duurt een paar minuten; sommige testen doe je op een vaste dag (dat staat
erbij). Zet na elke test **ok** of **niet ok** en stuur me de lijst.

Wat er nieuw is (jouw keuzes van 3 tot en met 6 december):
- **Het toernooi is elke week De Grote Redding.** Sapstorm, De Lange Nacht, Chefs Estafette en Jacht op de Gouden Vork zijn weg. Wat je
  ermee verdiende, houd je.
- **De Fruitmarkt speel je met de Fruitkatapult**: tik een kistje en dan je klant, of trek je katapult naar achteren en mik zelf.
- **De korte reclame komt vóór je uitslag**, meteen na de snee, en nooit meer na een knop. De reclame midden in een poging is weg.
- **Minder gratis hartjes**: gewonnen hartjes vullen aan tot je maximum, daarboven worden ze sap; **Stop hier** geeft je hartje 1 keer
  per dag terug, en er is 1 Pech-hartje per dag.

**Belangrijk.** Verander je echte spel niet met trucjes (dat is je echte spel, met je echte sap). Speel gewoon, op je eigen telefoons.
- **Deel A** (het toernooi) en **deel B** (de Fruitmarkt) doe je tijdens het spelen. Een nieuwe markt komt na elke nieuwe keukengang
  (elke 5 levels).
- **Deel C** (de reclame) doe je op je **telefoon**: in Chrome op je pc komt geen reclame.
- **Deel D** (de hartjes) en **test 5** (de maandag) hangen af van de dag: doe ze wanneer het uitkomt.

**Eerlijk vooraf: wat Claude niet kon testen.**
- Hoe het **voelt**: het mikken met de katapult, of minder gratis hartjes het spel nog leuk houden, en of de reclame op een echte
  telefoon nooit onder je vinger opent.
- **De echte server**, twee echte telefoons via internet, echte reclame en aankopen.
- Wat wel getest is: De volledige automatische test van het spel (1.977 controles) op de versie die je uploadt, in één keer doorlopen, zonder foutmeldingen op de pagina. Alles klopt, behalve 10 controles die op deze pc altijd mislukken (ze vergelijken beelden tot op de pixel of hangen af van de datum; ze mislukken ook op de vorige versie) en 2 oude controles die nog de oude hartjesregel verwachtten. Die twee zijn aangepast aan de nieuwe regel (gewonnen hartjes vullen aan tot je maximum) en daarna geslaagd. De nieuwe controles van het toernooi, de Fruitkatapult, de reclame en de hartjes slagen allemaal (231 controles, samen met de controles van het hele spel), en ze mislukken op een versie zonder die verandering, zoals het hoort. De server op een nagebootste server (niet op jouw Firebase-project) met versie 40: alle testen geslaagd; de testen die Java nodig hebben, konden op deze pc niet draaien. Oude spellen laden goed: spellen van v0.32.16 tot en met v0.37.1, van v0.38.0 en van v0.38.1 (ook met een markt die halverwege stopte). Het spel is twee keer opnieuw gebouwd: beide keren precies hetzelfde, en een derde keer verandert er niets.

## Test 0. De server en beide telefoons naar 0.38.2 (eerst doen)

1. Doe eerst de stappen van **"Wat jij moet doen bij v0.38.2"** in `UITROL-STAPPEN.md`, deel 1 tot en met 4 (eerst de `firebase
   deploy` en de controle `v: 40`, dan de app en de interne test).
   Je ziet: in Play Console staat bij de interne test "Beschikbaar voor interne testers".
2. Op de **S26+**: open de **Play Store**, zoek **Don't Slice Me!** en tik **Bijwerken**.
   Je ziet: de knop wordt **Openen** als de update binnen is.
3. Open de app en tik op het **tandwiel**. Scrol helemaal naar beneden.
   Je ziet: **"Versie v0.38.2"**. Sluit met de terugknop.
4. Doe stap 2 en 3 ook op de **OnePlus 5** (allebei tegelijk bijwerken).
   Je ziet: ook daar **"Versie v0.38.2"**.

**Test 0: ok / niet ok**

## Deel A. Het toernooi: elke week De Grote Redding

### Test 1. Na de update (ongeveer 3 minuten)

1. Schrijf voor de update je level, je sap, je tickets en je Toernooimunten op.
2. Open de app na de update.
   Je ziet: dezelfde getallen. Er is niets weg.

**Test 1: ok / niet ok**

### Test 2. Het Toernooi-scherm (ongeveer 3 minuten)

1. Tik **Spelen** > **Toernooi**.
   Je ziet: bovenaan **"De Grote Redding · week ..."** en verder op het scherm **"Volgende week: weer De Grote Redding"**. Nergens staat
   nog Sapstorm, De Lange Nacht, Chefs Estafette of Jacht op de Gouden Vork.
2. Tik op het **tandwiel** en open in de uitleg het onderwerp **Keukentoernooi**.
   Je ziet: één stukje **"Zo werkt het"** over De Grote Redding, en geen oude toernooien meer.
3. Tik op het tabblad **Fruit** en tik op de **Gouden Perzik** (of de Nachtbes, de Regenboogkiwi of de Vorkvrucht).
   Je ziet: de uitleg van dat fruit begint met **"Uit het toernooi."** Fruit dat je al had, heb je nog.

**Test 2: ok / niet ok**

### Test 3. De knop op een smal scherm (ongeveer 3 minuten, op je pc)

1. Open Chrome op je pc en ga naar https://pietertmortier-lab.github.io/dont-slice-me/ . Druk op **Ctrl+F5**.
2. Druk op **F12** en daarna op **Ctrl+Shift+M**. Bovenaan het spel verschijnt een balk met twee getallen (de breedte en de hoogte).
3. Klik op het eerste getal, typ `320` en druk op **Enter**. Klik op het tweede getal, typ `568` en druk op **Enter**.
4. Tik in het spel **Spelen** > **Toernooi**.
   Je ziet: op de grote knop staat **"Speel een ronde · 1 ticket"** op **één** regel ("1 ticket" staat niet alleen op een tweede regel).
   (Heb je een ronde gepauzeerd, dan staat er "Ga verder"; dan is deze stap voor later.)
5. Druk op **Ctrl+Shift+M** en dan op **F12** om alles weer gewoon te zetten.

**Test 3: ok / niet ok**

### Test 4. Een ronde spelen en later afmaken (ongeveer 5 minuten)

1. Tik **Spelen** > **Toernooi** > **"Speel een ronde · 1 ticket"**. Doe een paar zetten.
   Je ziet: De Grote Redding zoals je ze kent (20 zetten, geen hartje, geen reclame).
2. Tik op de **pauzeknop**.
   Je ziet: **"Pauze · Redding"** met **"Je ronde blijft bewaard."** Tik **"Later afmaken"**.
3. Ga terug naar **Spelen** > **Toernooi** en maak de ronde af.
   Je ziet: je ronde gaat verder waar je stopte, en na de laatste zet staat je score in de stand.

**Test 4: ok / niet ok**

### Test 5. De melding op maandag (op een zondag beginnen, op maandag kijken)

1. Op een **zondag**: schrijf op hoeveel tickets je hebt. Start een ronde, doe een paar zetten, tik op de **pauzeknop** en dan op
   **"Later afmaken"**. Speel ze die zondag **niet** meer af.
2. Op **maandag** (het mag vroeg, voor 7 uur, of later op de dag): tik **Spelen** > **Toernooi** en tik op de grote knop.
   Je ziet: de melding **"Je ronde van vorige week was niet af: je ticket is terug."** en je hebt weer evenveel tickets als op zondag
   voor je ronde. Na 7 uur kan de melding al komen als je het Toernooi-scherm opent; dat is ook goed.

**Test 5: ok / niet ok** [niet door Claude getest op een echte maandag; wel met een nagebootste klok]

### Test 6. Een week van 0.38.1 (alleen als het lukt; anders overslaan)

Dit lukt alleen als een telefoon nog 0.38.1 heeft in een week vanaf 7 december en je daarmee een toernooironde speelde (in 0.38.1 was
dat bijvoorbeeld Sapstorm). Had je al 0.38.2, sla deze test dan over.
1. Werk die telefoon bij naar 0.38.2 en open **Spelen** > **Toernooi**.
   Je ziet: één keer de melding **"Het toernooi is nu elke week De Grote Redding. Je reeks loopt door, je score begint opnieuw."** Je
   reeks en je mijlpalen van die week blijven.

**Test 6: ok / niet ok / overgeslagen**

## Deel B. De Fruitmarkt met de Fruitkatapult

### Test 7. Je eerste markt: tikken (bij je volgende nieuwe keukengang)

1. Speel tot je volgende nieuwe keukengang (elke 5 levels) en tik daarna op de Fruitmarkt.
   Je ziet: bovenaan **"Tik een kistje, tik dan je klant."** en **"Of mik zelf: trek je katapult naar achteren."** Een handje wijst,
   met **"Tik een kistje, dan je klant."**
2. Tik op de katapult zonder dat er fruit op ligt.
   Je ziet: **"Laad eerst fruit"**.
3. Tik een paar keer op een kistje.
   Je ziet: bij elke tik één stuk fruit op je katapult. Bij 3 stuks (met de Rieten mand 5) zie je **"Vol!"**.
4. Tik op de katapult zelf.
   Je ziet: **"Tik je klant om te schieten"** en er gaat niets weg.
5. Tik op de rij met fruit naast de katapult.
   Je ziet: het laatste stuk gaat terug naar zijn kistje.
6. Tik op een klant die dat fruit wil.
   Je ziet: het fruit vliegt in een boog naar zijn kom en komt altijd aan. Tik je op een klant die iets anders wil, dan wiebelt zijn
   wolkje en vliegt er niets.

**Test 7: ok / niet ok**

### Test 8. Zelf mikken: de trek van de uitleg (in je volgende markt)

1. Ga naar je **volgende** markt (na de keukengang daarna).
   Je ziet: het handje trekt de katapult naar achteren, met een stille gouden lijn van druppels naar de kom van een klant, en
   **"Trek terug, mik op een klant, laat los."**
2. Laad een stuk fruit dat een klant wil. Zet je vinger op de katapult en trek hem naar achteren, weg van die klant.
   Je ziet: een lijn van druppels. Wijst ze naar de kom van een klant die dat fruit wil, dan wordt ze goud en komt er een ring om de kom.
3. Laat los terwijl de lijn goud is.
   Je ziet: **"Raak!"** onder de kom, en dat stuk betaalt 10% meer. Het handje verdwijnt.
4. Trek nog eens en laat los terwijl de lijn **niet** naar een klant wijst.
   Je ziet: **"Mis!"**; het fruit rolt terug in je katapult en die wacht even.
5. Trek maar een klein stukje en laat los.
   Je ziet: **"Verder trekken"** en er vliegt niets.

**Test 8: ok / niet ok** [niet door Claude getest: hoe het mikken voelt met je duim]

### Test 9. De teksten links blijven vrij (ongeveer 2 minuten, in een markt)

1. Help de klant die het meest links staat (naast de knop **"Sluiten"** bovenaan links).
   Je ziet: zijn "+..." en **"Fooi!"** stijgen boven het kraampje op, onder het afdak, en staan niet onder de knop **"Sluiten"**.
2. Doe dat ook eens op de **OnePlus 5** (het kleinste scherm).

**Test 9: ok / niet ok**

### Test 10. De combo en de uitleg (ongeveer 3 minuten)

1. Help drie klanten na elkaar, zonder dat er een klant boos weggaat.
   Je ziet: onder de toonbank drie bolletjes die vol raken; bij de derde klant stijgt er een combo op (keer 1,1) en betaalt hij extra.
   Bij de zesde keer 1,2, bij de negende keer 1,3.
2. Tik op het **tandwiel** en open in de uitleg het onderwerp **Fruitmarkt**.
   Je ziet: **"Zelf mikken:"** met de zin over Raak! en 10% extra, en **"Combo:"** met **"elke derde klant op rij betaalt extra."**

**Test 10: ok / niet ok**

### Test 11. Je helpers (alleen als je ze al kocht)

1. Heb je **Kriek**: kijk een markt lang naar hem.
   Je ziet: **"Kriek helpt mee!"**; hij gooit ongeveer om de 4,5 seconden zelf een stuk fruit naar een klant.
2. Heb je de **Fruitrek**: je katapult herlaadt sneller en de kistjes zijn groter. Heb je de **Rieten mand**: er passen 5 stuks op je
   katapult. Heb je **Opa Rozijn**: **"Opa Rozijn helpt ook mee!"**
   Je ziet: alles wat je eerder kocht, heb je nog.

**Test 11: ok / niet ok / niet gekocht**

## Deel C. De reclame (op je telefoon; je ziet alleen testreclame van Google)

Er komt alleen een korte reclame als: je hartjes hebt (niet 0), je geen Plus of Reclamevrij hebt, je speler al een paar pogingen
speelde, en er sinds de vorige reclame minstens 3 minuten voorbij zijn. Ze komt na elke 2 verloren hartjes.

### Test 12. De reclame komt vóór je uitslag (ongeveer 10 minuten)

1. Speel gewone pogingen tot je snel na elkaar 2 hartjes verloor (je wordt gesneden).
   Je ziet: na de snee eerst het fruit dat gesneden wordt, dan **"Reclame laden..."** (minstens 1 seconde), dan de testreclame van
   Google, en pas **na** de reclame het kaartje met je uitslag.
2. Sluit de reclame met het kruisje.
   Je ziet: het kaartje met je uitslag. Er komt geen tweede reclame.

**Test 12: ok / niet ok**

### Test 13. Nooit onder je vinger (ongeveer 10 minuten)

1. Speel tot er weer een reclame moet komen. Hou bij de snee je vinger **op het scherm** en blijf bewegen. Hou hem er na de snee nog
   een paar seconden op.
   Je ziet: **"Reclame laden..."** blijft staan zolang je vinger op het scherm is. De reclame komt pas minstens 1 seconde nadat je
   je vinger optilt. De reclame opent **nooit** onder je bewegende vinger, en je tikt dus nooit per ongeluk op de reclame.
2. Laadt de reclame niet binnen 4 seconden (bijvoorbeeld zonder internet)?
   Je ziet: onder **"Reclame laden..."** staat **"...dan zie je meteen je uitslag."**, en daarna komt het kaartje met je uitslag
   gewoon, zonder reclame.

**Test 13: ok / niet ok** [niet door Claude getest op een echte telefoon: dit is de belangrijkste test van deel C]

### Test 14. Geen reclame na een knop, of als je zelf stopt (ongeveer 10 minuten)

1. Tik op het kaartje met je uitslag op elke knop (bijvoorbeeld opnieuw spelen, of naar het menu), op een tabblad en op de terugknop van
   je telefoon.
   Je ziet: nooit een reclame na een knop.
2. Stop een poging zelf: tik op de **pauzeknop** en dan **Stoppen**.
   Je ziet: geen reclame.
3. Haal een keukengang en tik op het kaartje **Stop hier**.
   Je ziet: geen reclame.
4. Haal nog een keukengang en tik **Speel door**.
   Je ziet: je speelt meteen verder, zonder reclame. Op het kaartje van de keukengang staat geen zin over reclame.

**Test 14: ok / niet ok**

### Test 15. De uitleg en het privacybeleid (ongeveer 3 minuten)

1. Tik op het **tandwiel** en open in de uitleg het onderwerp **"Hartjes en spelvormen"**, bij **"Gratis pogingen en reclame"**.
   Je ziet: **"Reclame:"** **"pas na je eerste 3 pogingen."**
   en **"Wanneer:"** **"na een poging, voor je uitslag. Nooit terwijl je speelt."**
2. Open in Chrome https://pietertmortier-lab.github.io/dont-slice-me/privacy.html en druk op **Ctrl+F5**.
   Je ziet: bovenaan "Laatst bijgewerkt: 6 december 2026 (spelversie 0.38.2, ...". Druk op **Ctrl+F**, typ `voor je uitslag` en druk
   op **Enter**: de zin over de korte reclame zegt "aan het einde van een poging en voor je uitslag, nooit terwijl je speelt".

**Test 15: ok / niet ok**

## Deel D. Minder gratis hartjes

### Test 16. Hartjes vol: een gewonnen hartje wordt sap

1. Zorg dat je hartjes vol zijn (je maximum). Open **Spelen** > **Toernooi**, scrol naar de **Toernooiwinkel** en kijk bij de
   hartjes (niet kopen).
   Je ziet: **"Drie hartjes, tot je hartjes vol zijn. Wat niet past, wordt sap."** en daarachter **"Je hartjes zijn vol: nu krijg je ...
   sap."**
2. Win een hartje terwijl je hartjes vol zijn, bijvoorbeeld een opdracht van **Vandaag** met een hartje als prijs.
   Je ziet: je hartjes blijven op je maximum, je sap gaat omhoog (hoogstens 1.000 per hartje), en de zin **"Je hartjes waren vol: elk
   gewonnen hartje boven je maximum werd ... sap."**
3. Had je van vroeger meer hartjes dan je maximum?
   Je ziet: die heb je nog; er gaat niets af.

**Test 16: ok / niet ok**

### Test 17. Stop hier: 1 keer per dag je hartje terug

1. Haal een keukengang en tik **Stop hier** (de eerste keer vandaag).
   Je ziet: je krijgt je hartje terug.
2. Haal later die dag nog een keukengang.
   Je ziet: op het kaartje **"Stop je hier, dan krijg je je hartje niet terug: dat kan maar 1 keer per dag."**
3. Tik op het **tandwiel** en open in de uitleg het onderwerp **Keukengangen**.
   Je ziet: **"Stop hier aan het einde:"** **"je krijgt je hartje terug (1 keer per dag)."**

**Test 17: ok / niet ok**

### Test 18. Eén Pech-hartje per dag

1. Word op je hoogste level binnen 8 seconden gesneden (de eerste keer vandaag).
   Je ziet: je krijgt je hartje terug (het Pech-hartje).
2. Doe dat later die dag nog eens.
   Je ziet: **"Snel gesneden, maar je Pech-hartje van vandaag is al gebruikt. Morgen weer."** en je hartje is weg.

**Test 18: ok / niet ok**

## Deel E. Alles samen

### Test 19. Twee telefoons en een duel (ongeveer 5 minuten)

1. Speel een paar pogingen op de S26+ en open daarna de app op de OnePlus 5.
   Je ziet: hetzelfde level en hetzelfde sap.
2. Speel één **willekeurig duel** (Spelen > Duels).
   Je ziet: het duel speelt zoals vroeger, zonder reclame tijdens het spelen.

**Test 19: ok / niet ok**

Klaar? Stuur me je lijst met "ok" en "niet ok". Wat niet ok is, maak ik eerst.
