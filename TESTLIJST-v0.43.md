# Testlijst v0.43 - jouw test van de productieversie (versie 2, december 2026, voor app 0.43.0)

(Deze lijst hoort bij v0.43, app 0.43.0. Je deed ze op 10 december: alle 11 testen ok. Voor 0.43.1 gebruik je `TESTLIJST-v0.43.1.md`.
Versie 2 verbetert drie dingen die je bij jouw test vond: in test 4 en 8 word je een nieuwe speler met **Gegevens wissen**, niet met
verwijderen en opnieuw installeren; de tekst van plaatje 4 in test 4 is nu de echte; en vanaf 0.43.1 staat "Aankopen herstellen" in de
**Winkel** onder **Aanbod**, helemaal onderaan, en niet meer onder **Sap**.)

Dit is de lijst voor jouw test van v0.43 in de **interne test**, vóór de productie. v0.43 is de productieversie zelf: echte reclame (op je
S26+ testreclame), geen testprofielen. De lijst is kort: 11 testen. Zet na elke test **ok** of **niet ok** en stuur me de lijst. Wat niet ok
is, maak ik eerst; dan komt er een 0.43.1 en ga je nog niet naar productie.

Wat er nieuw is in v0.43:
- **Een kaartje na elke 5 nieuwe levels**, ook in de eerste gratis pogingen van een nieuwe speler: hoeveel Blaadjes je erbij kreeg en hoeveel
  je er nu hebt, of je genoeg hebt voor je eerste herstelling op het Plein, en het nieuwe fruit.
- **Een geel bolletje** bij Spelen en Plein zolang je een herstelling kunt betalen.
- **Een vierde plaatje in de uitleg** ("4. Herstel het Plein") en één wegwijzer naar het Plein voor wie het nog nooit opende.
- **Alles-in-één komt terug** met **Winkel** > **Aankopen herstellen**.
- **"Beoordeel ons"** bij het tandwiel, en één keer het beoordelingsvenster van Google na een feest op het Plein.
- Kleinere dingen: "pips" in het Engels, geen gebroken woord met 8 helpers, de teksten van de Pleinmeester, moeilijkere aanvallen 16 tot 24.

**Belangrijk.**
- **Tik nooit op een echte reclame.** Test alleen op je **S26+** (in AdMob het testapparaat "GSM Pieter"). Een ander toestel toont nu echte
  reclame.
- **Testprofielen zijn er niet meer.** Je test als nieuwe speler door de **gegevens van de app te wissen** (**App-info** > **Opslag** >
  **Gegevens wissen**, test 4 en 8). Verwijder de app daarvoor niet: als je ze opnieuw installeert, zet Android je spel terug uit de
  back-up van je Google-account, en dan ben je geen nieuwe speler. Omdat Gegevens wissen je echte spel van je telefoon haalt, zet je in
  **test 3** eerst je echte spel veilig. Sla test 3 nooit over.
- Speel je echte spel gewoon; verander het niet met trucjes.

**Eerlijk vooraf: wat Claude niet kon testen.**
- Hoe het **voelt**: of het kaartje na 5 levels helpt of stoort, of het gele bolletje opvalt, en hoe vlot het loopt op je eigen telefoon.
- De echte reclame en de echte aankopen (Claude gebruikte een nagebootste Google), het beoordelingsvenster op een echte telefoon (Google toont
  het in een test vaak helemaal niet), en `npm install` en het bouwen op je pc.
- Wat wel getest is (dat hoef je niet opnieuw te doen): alle nieuwe controles slagen op precies de versie die je uploadt; het hele pad van een
  nieuwe speler (de uitleg, de eerste poging, het kaartje na level 5, het bolletje, de eerste herstelling) in het Nederlands en het Engels;
  geen testprofiel en echte reclame in de productieversie; oude spellen (ook een spel met een testprofiel) laden zonder verlies; aanval 16
  tot 24 nagespeeld met alle echte helpers (op Lv5 win je 88 tot 100 van de 100 keer), aanval 1 tot 15 niet veranderd.

## Test 0. Je telefoon naar 0.43.0 (eerst doen)

1. Schrijf vóór de update in je echte spel je **level**, je **sap** en je **hartjes** op.
2. Doe de stappen van **"Wat jij moet doen bij v0.43 (productie)"** in `UITROL-STAPPEN.md`, stap 1 tot en met 5.
   Je ziet: in Play Console staat bij de interne test "Beschikbaar voor interne testers".
3. Op de **S26+**: open de **Play Store**, zoek **Don't Slice Me!** en tik **Bijwerken**.
   Je ziet: de knop wordt **Openen** als de update binnen is.
4. Open de app en tik op het **tandwiel**. Scrol helemaal naar beneden.
   Je ziet: **"Versie v0.43.0"**. Sluit met de terugknop.

**Test 0: ok / niet ok**

## Test 1. Je echte spel, geen testprofielen en "Beoordeel ons" (ongeveer 3 minuten)

1. Kijk bovenaan op het menu.
   Je ziet: je eigen spelersnaam, nergens "Testprofiel", en hetzelfde level, sap en hartjes als in test 0. Er is niets weg.
2. Tik op het **tandwiel**. Tik **5 keer snel** (binnen 3 seconden) op de titel **"Instellingen en hulp"**.
   Je ziet: er gebeurt niets. Nergens staat "Testprofielen". Zie je toch iets met "Testprofiel"? Stop dan, stuur me een schermafbeelding en ga
   niet naar productie.
3. Scrol in de instellingen naar de knop **"Privacy en advertenties"**.
   Je ziet: vlak daaronder de rij **"Beoordeel ons"**.
4. Tik **"Beoordeel ons"**.
   Je ziet: de Play Store opent de pagina van Don't Slice Me!. Ga terug naar het spel met de terugknop.

**Test 1: ok / niet ok**

## Test 2. De reclame: testreclame met een label (ongeveer 5 minuten; in je echte spel)

1. Speel een poging. Tik daarna op een knop die begint met **"Filmpje:"**, bijvoorbeeld **"Filmpje: verdubbel je sap"** of **"Filmpje: +1
   hartje (gratis)"**.
   Je ziet: een reclame met bovenaan het label **"Testadvertentie"** of **"Test Ad"** (NIET NAGEKEKEN welk van de twee). **Tik niet op de
   reclame zelf.**
2. Wacht tot je de reclame kunt sluiten en sluit ze met het kruisje.
   Je ziet: je beloning.
3. Zie je een reclame **zonder** dat label? Tik er niet op. Sluit ze met het kruisje of de terugknop, stop met testen en stuur me een
   schermafbeelding. Ga dan niet naar productie.
4. Heb je in je echte spel Plus of Reclamevrij? Dan zie je hier geen reclame. Doe stap 1 tot en met 3 dan in test 5 (als nieuwe speler).

**Test 2: ok / niet ok**

## Test 3. Je echte spel veilig zetten (ongeveer 5 minuten; voor je de gegevens van de app wist)

In test 4 en 8 wis je de gegevens van de app. Daarna haal je je echte spel terug met een koppelcode van je pc (test 9). Daarom moet je pc
nu je echte spel hebben.
1. Op je pc: open je testpagina in Chrome en tik op het **tandwiel**. Kijk naar de spelersnaam en het level.
   - Dezelfde naam en hetzelfde level als op je telefoon? Je pc is al gekoppeld. Ga naar stap 4.
   - Een **andere** naam? Stop en vraag het me eerst.
   - Vraagt het spel een naam, of is het een nieuw spel? Doe stap 2 en 3.
2. Op je telefoon: **tandwiel** > **"Je voortgang meenemen"** > **"Koppel een ander toestel"**.
   Je ziet: een koppelcode, 10 minuten geldig.
3. Op je pc: **tandwiel** > **"Je voortgang meenemen"** > **"Ik heb een koppelcode"**. Typ de code en bevestig.
   Je ziet: je pc toont nu je echte spel, met hetzelfde level als je telefoon.
4. Een reservekopie: op je telefoon **tandwiel** > **"Je voortgang meenemen"** > **"Kopieer opslagcode"**. Plak de code in een notitie die niet
   alleen op je telefoon staat (bijvoorbeeld Google Keep).
   Je ziet: "Opslagcode gekopieerd." Die code gebruik je alleen als test 9 niet lukt.

**Test 3: ok / niet ok**

## Test 4. Opnieuw beginnen als nieuwe speler: de uitleg met plaatje 4 (ongeveer 5 minuten)

Verwijder de app **niet**: na opnieuw installeren zet Android je spel terug uit de back-up van je Google-account (zo ging het bij jouw test).
Je wist alleen de gegevens van de app.
1. Houd het icoon van Don't Slice Me! ingedrukt en tik **App-info** (NIET NAGEKEKEN: op sommige telefoons is dat een "i" in een rondje).
2. Tik **Opslag** (NIET NAGEKEKEN hoe Samsung die knop precies noemt) en dan **Gegevens wissen**. Bevestig (NIET NAGEKEKEN: de knop heet
   **OK** of **Verwijderen**).
   Je ziet: je bent terug in het scherm met de opslag van de app (NIET NAGEKEKEN).
3. Ga naar je startscherm en tik op het icoon van Don't Slice Me!.
   Je ziet: eerst het toestemmingsformulier van Google over reclame. Kies wat je wilt.
4. Kijk naar het scherm **"Zo speel je"**. Scrol als het nodig is.
   Je ziet: **vier** plaatjes. Het vierde heet **"4. Herstel het Plein"**, met **"Elk level geeft Blaadjes, elke 5 levels extra. Daarmee
   herstel je het Plein (Spelen › Plein)."** Daaronder de knoppen **"Spelen"** en **"Eerst rondkijken"**.

**Test 4: ok / niet ok**

## Test 5. Het kaartje na level 5 (ongeveer 10 minuten; als nieuwe speler)

1. Tik **"Spelen"** en speel. Vraagt het spel een naam? Typ een verzonnen naam, bijvoorbeeld "Test 43a".
2. Speel tot het einde van **level 5**.
   Je ziet: een kaartje met **"+N Blaadjes · je hebt er nu T"** (twee getallen), **"Genoeg voor je eerste herstelling op het Plein!"** en de
   knoppen **"Speel door"** en **"Stop hier"**. Er komt geen reclame en er staat niets over een hartje.
3. Tik **"Speel door"** en speel verder tot level 10 (en 15 als het lukt). Ben je eerder af? Dat is goed: ga naar stap 5.
   Je ziet: na level 10 weer een kaartje; het tweede getal (T) is groter geworden.
4. Komt er op een kaartje een nieuw fruit vrij?
   Je ziet: **"Nieuw te koop: ..."** en **"Elk fruit heeft een eigen voordeel. Een nieuw fruit helpt je verder."**
5. Tik op een kaartje **"Stop hier"** (of speel tot je af bent).
   Je ziet: de poging stopt en je bent terug in het menu.

**Test 5: ok / niet ok**

## Test 6. Het gele bolletje en de wegwijzer naar het Plein (ongeveer 5 minuten; als nieuwe speler)

1. Kijk naar de balk onderaan.
   Je ziet: een **geel bolletje** bij **Spelen**. Tik **Spelen**: ook bij **Plein** staat een geel bolletje.
2. Ga een paar keer terug naar het menu (speel bijvoorbeeld een korte poging, of open en sluit een ander tabblad).
   Je ziet: na een paar keer een kaartje **"NIEUW VOOR JOU"** met **"Het Plein"**, **"Je hebt genoeg Blaadjes voor je eerste herstelling."** en
   een gele ring rond **Plein**.
3. Tik **"Naar het Plein"**.
   Je ziet: het Plein opent. Op het Plein zelf staat geen geel bolletje.
4. Betaal op het Klusbord het eerste klusje en wacht tot het klaar is.
5. Ga terug naar het menu.
   Je ziet: kun je niets meer betalen, dan is het gele bolletje weg bij Spelen en Plein. Kun je nog iets betalen, dan blijft het.

**Test 6: ok / niet ok**

## Test 7. Alles-in-één kopen als licentietester (ongeveer 5 minuten; in "Test 43a")

1. Tik **Winkel**. Zoek bij **Fruitmanden** de rij **"Alles-in-één"** en tik op de prijs (**€9,99**).
   Je ziet: het venster van Google Play met **"Testkaart, wordt altijd goedgekeurd"**: je betaalt niet, want je bent licentietester. Staat er
   een echte betaalkaart en niets over een testkaart? Tik dan op de terugknop en stuur me een schermafbeelding.
2. Tik **Kopen** (NIET NAGEKEKEN: of **1-tik-aankoop**).
   Je ziet: een kaartje met fruit, en een regel zoals **"Nog 18 fruit krijg je vanzelf als je hun level haalt."** (het getal kan anders zijn).

**Test 7: ok / niet ok**

## Test 8. Gegevens wissen en Aankopen herstellen (ongeveer 5 minuten)

1. Wis de gegevens van de app (zoals in test 4, stap 1 en 2). Verwijder de app niet.
2. Open de app (zoals in test 4, stap 3). Kies wat je wilt bij het toestemmingsformulier.
3. Tik bij **"Zo speel je"** op **"Eerst rondkijken"**.
4. Tik **Winkel** en dan **Sap**, en scrol naar **Aankopen**. (Zo is het in 0.43.0. Vanaf 0.43.1 staat **Aankopen** onder **Aanbod**,
   helemaal onderaan.)
   Je ziet: **"Aankopen herstellen"** met **"Had je al Plus, Reclamevrij of Alles-in-één op een ander toestel? Haal ze hier terug."**
5. Tik **"Herstel"**.
   Je ziet: een kaartje **"Aankopen hersteld"** (soms met **"Hersteld"**) en **"Nog ... fruit krijg je vanzelf als je hun level haalt."** Het
   fruit is terug: wat bij je level hoort meteen, de rest komt als je dat level haalt. Sluit het kaartje.
   Je ziet bij **Fruitmanden**: Alles-in-één staat niet meer te koop (je fruit is van jou of wacht op zijn level).
6. Tik nog eens **"Herstel"**.
   Je ziet: er komt geen fruit dubbel bij.

**Test 8: ok / niet ok**

## Test 9. Opruimen en terug naar je echte spel (ongeveer 5 minuten)

Eerst wis je het testspel van test 8 van je telefoon. Doe je dat niet, dan gaat het fruit van het testspel bij het koppelen mee naar je echte
spel.
1. Kijk bovenaan het menu.
   Je ziet: het testspel (level 1, geen naam of een verzonnen naam). **Staat er je echte naam? Stop dan en vraag het me.**
2. Tik op het **tandwiel** > **"Account verwijderen"**. Je ziet één van deze twee kaartjes:
   - **"Geen account op de server"** (je testspel heeft geen naam). Wacht 3 seconden en tik op de rode knop **"Wis dit toestel"**. Ga naar
     stap 4.
   - **"Account verwijderen"** (je testspel heeft een naam). Je ziet bij wat bewaard blijft **"Je aankopen bij Google Play: die blijven bij
     Google. Met Winkel › Aankopen herstellen krijg je Plus, Reclamevrij en het fruit van Alles-in-één terug."** Tik **"Verder"**.
3. Je ziet: **"Zeker weten?"** met **"Typ je spelersnaam (...)"**. **Staat tussen de haakjes je echte naam? Tik dan "Annuleer" en vraag het
   me.** Staat er de verzonnen naam? Wacht 3 seconden en tik op de rode knop **"Verwijder mijn account"**.
4. Je ziet: het spel begint opnieuw, zoals voor een nieuwe speler. Kies wat je wilt bij het toestemmingsformulier en tik bij **"Zo speel
   je"** op **"Eerst rondkijken"**.
5. Op je pc: **tandwiel** > **"Je voortgang meenemen"** > **"Koppel een ander toestel"**.
   Je ziet: een koppelcode, 10 minuten geldig.
6. Op je telefoon: **tandwiel** > **"Je voortgang meenemen"** > **"Ik heb een koppelcode"**. Typ de code en bevestig.
   Je ziet: je echte spel is terug, met hetzelfde level, sap en hartjes als in test 1.
7. Lukt stap 6 niet? Speel dan niet verder en stuur me een schermafbeelding. Je opslagcode van test 3 is de reserve.
Het eerste testspel ("Test 43a", test 5 tot en met 7) blijft met zijn verzonnen naam op de server staan; dat is niet erg. Tik in je echte spel
liever niet op "Aankopen herstellen": dan krijgt ook je echte spel het fruit van Alles-in-één (je account heeft het nu, gratis gekocht).

**Test 9: ok / niet ok**

## Test 10. Engels (ongeveer 3 minuten; in je echte spel)

1. Tik op het **tandwiel** > **"Taal: Nederlands"** > **"English"**.
   Je ziet: in de instellingen de rij **"Rate us"**, en helemaal onderaan **"Version v0.43.0"**. Sluit de instellingen.
2. Tik **Shop** en dan **Juice**, en scrol naar **"Restore purchases"**. (Zo is het in 0.43.0. Vanaf 0.43.1 staat het onder **Offers**,
   helemaal onderaan.)
   Je ziet: **"Already had Plus, Ad-free or All-in-one on another device? Get them back here."** Tik niet op **"Restore"**.
3. Tik op het **tandwiel** > **"Language: English"** > **"Nederlands"**.

**Test 10: ok / niet ok**

### Uitkijkpunten (alleen als je zover bent; geen test, zeg het als het je stoort)

- **W1. Aanval 16 tot 24 zijn moeilijker**: andere golven, taaiere late messen en een sterkere baas. Het doel: met je helpers op Lv5 win je
  ongeveer 8 op 10 keer, op Lv3 ongeveer de helft. Aanval 1 tot 15 en de Dagaanval zijn niet veranderd. Zeg me of het goed voelt.
- **W2. 8 helpers.** In de balk onderaan de Messenaanval breekt geen woord meer in twee ("plekj" en "e" is weg).
- **W3. "pips" in het Engels.** De Granaatappel "shoots pips at three knives"; de Zaadjes heten nog altijd "Seeds".
- **W4. Plein 3 tot 6.** De Pleinmeester zegt "Herstel iets op Plein N" voor het plein waar je bent. In De Hoeve staat bij de Dagaanval **"De
  Dagaanval is op Plein 2."** met de knop **"Naar Plein 2"**.
- **W5. Het beoordelingsvenster.** Na een feest op het Plein kan het spel één keer het beoordelingsvenster van Google vragen (hoogstens één
  keer per 90 dagen, nooit na een verlies). In een test toont Google het vaak niet: dat is geen fout.

Klaar? Stuur me je lijst met "ok" en "niet ok". Is alles ok, stuur dan **"v0.43 goed"** en ga verder met stap 7 in `UITROL-STAPPEN.md`.
