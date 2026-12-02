# Testlijst v0.37 - jouw lange test (versie 2, 3 december 2026, voor app 0.37.1)

**Nieuw in versie 2 (app 0.37.1).** Na jouw test van 0.37.0 zijn er twee dingen veranderd:
- **De bovenste rij van de Fruitmarkt blijft vrij.** Had je een bonus (bijvoorbeeld een Schild) toen de markt begon, dan lag
  die over de bovenste rij klanten. Nu zijn je andere bonussen even weg tijdens de markt en staat hun tijd stil. Na de markt
  staan ze er weer, met dezelfde tijd.
- **Op de Fruitmarkt kost elke aankoop meer sap dan de vorige, en je koopt hoogstens één ding per nieuwe keukengang** (jouw
  keuze "B en 2"). Wat je al kocht, blijft. Heb je alle keukengangen tot 20 al gehaald, dan kun je nu één ding kopen en daarna
  één na elke nieuwe keukengang.

Testen die al ok waren met 0.37.0, hoef je niet opnieuw te doen. Doe wel **test 0** (beide telefoons naar 0.37.1), de
nieuwe **test 24 en 25** (deel F, onderaan) en de aangepaste **test 12 en 14**. Test 1 komt niet terug: het kaartje
"Nieuw in v0.37" zag je al met 0.37.0, en het komt geen tweede keer.

Dit is de lijst voor jouw eigen lange test van v0.37. Neem er je tijd voor: een paar avonden is goed.
Je mag de delen in elke volgorde doen, met één uitzondering: **doe deel C (test 15 tot en met 20) vóór zondag
6 december 2026 om 23 uur.** Alleen deze week is het toernooi De Grote Redding; daarna komt het pas terug op maandag
4 januari 2027. Deel A doe je op je eigen telefoon (je echte spel), deel B op de emulator van je pc (een nieuw spel). Voor
test 7, 8 en 20 heb je een vriend nodig.

Wat er nieuw is (alles wat je op 29 november en 1 december koos):
- **De Grote Redding**: een nieuw evenement in het toernooi. Je wisselt twee fruitjes van plaats en redt zo rijen van 3 voor het mes
  valt. Een ronde heeft 20 zetten, geen klok en kost geen hartje. In deze testversie is **deze week** de week van
  De Grote Redding (van maandag 30 november 2026 tot en met zondag 6 december 2026).
- **De Fruitmarkt**: na elke nieuwe keukengang verkoop je je fruit aan klanten en verdien je sap. Met dat sap neem je personeel
  aan en koop je spullen voor je markt. Sinds 0.37.1 kost elke aankoop meer dan de vorige, en koop je er hoogstens één per
  nieuwe keukengang.
- **Het Mes van de dag is weg.** Het weekendspel staat nu onder **Seizoen**, **Los spelletje** staat op **Vandaag**, en een
  Chefstempel verdien je met je drie dagopdrachten.
- **Het album is weg.** Wat je ermee won, houd je. Wat nog klaarlag, krijg je één keer. De zes prijzen van het album komen nu na
  keukengang 2, 4, 6, 8, 10 en 20.
- **Munten duidelijker**: een grote munt met het aantal dat je hebt, en de zin "Je krijgt elke dag 1 gratis munt (max 3)."
- **De Eetzaal is één scherm**: geen knopjes Keuken | Eetzaal meer. Proeven bij een vriend staat op hetzelfde scherm als je
  weekkeuring.
- **Twee fouten die je meldde**: een vriend met een nieuwe Eetzaal staat er meteen goed bij, en het kaartje "... proefde je ..."
  wacht tot je klaar bent met spelen en blijft staan tot je op Oké tikt.

**Eerlijk vooraf: wat Claude niet kon testen.**
- Hoe het **voelt** met je eigen vinger: het wisselen in De Grote Redding, het fruit naar de kassa brengen op de Fruitmarkt, en of
  het niet te veel is na elke keukengang. Dat kan alleen jij zien.
- Hoe **vlot** het loopt op je eigen telefoons (vooral de OnePlus 5): de markt met klanten en personeel, het puzzelbord.
- Of de **tekeningen** mooi zijn: de markt, de klanten (Lepel, Kopje, Deegrol, Pan), het personeel, het puzzelbord.
- **De echte server**, **twee echte telefoons via internet** en echte aankopen van Google Play.
- Wat wel getest is: de volledige automatische test van het spel op precies deze versie (1.635 controles, allemaal geslaagd in één keer, zonder herhaling), de tests van de server (op een nagebootste server, niet jouw echte project; de server is niet veranderd), het laden van oude spellen (van v0.32.16 tot en met v0.36, op level 1, 45 en 190, en spellen van v0.37.0 met aankopen op de Fruitmarkt: op level 121 met 3 van de 7 en op level 130 met alle 7; wat gekocht was, blijft, en een spel dat even terug naar 0.37.0 gaat, verliest niets), en het spel twee keer opnieuw gebouwd met precies hetzelfde resultaat.

Bij elke test waar Claude het niet kon nagaan, staat **[niet door Claude getest]**. Ik label niets als af voordat jij het
gespeeld hebt.

Eén ding dat we al kennen (het zat ook al in v0.36): op een klein scherm, zoals de OnePlus 5, kan op een kaartje met veel
beloningen (5 of meer) de knop **"Scroll voor meer ↓"** over de onderste namen liggen. Er gaat niets verloren: scrol in het
kaartje om alles te zien. Stoort het je, stuur me dan een schermafbeelding.

Hoe je test: doe de stappen één voor één. Bij elke stap staat wat je moet zien ("Je ziet:"). Onderaan elke test staat
"ok / niet ok". Stuur me daarna **"test N ok"**, of beschrijf wat je ziet (liefst met een schermafbeelding en het nummer van
de stap).

## Test 0. Beide telefoons naar 0.37.1 (eerst doen)

1. Doe eerst de stappen van **"Wat jij moet doen bij v0.37.1"** in `UITROL-STAPPEN.md`, deel 1 en 2 (de app bouwen, de interne
   test). Een server-update is er deze keer niet. (Staat 0.37.0 nog niet in je interne test? Doe dan eerst deel 1 van "Wat jij moet
   doen bij v0.37": de server en de controle, waarbij de server `v: 38` en `"pz1"` zegt.)
   Je ziet: in Play Console staat bij de interne test "Beschikbaar voor interne testers".
2. Op de **S26+**: open de **Play Store**, zoek **Don't Slice Me!** en tik **Bijwerken**.
   Je ziet: de knop wordt **Openen** als de update binnen is.
3. Open de app en tik op het **tandwiel**. Scrol helemaal naar beneden.
   Je ziet: **"Versie v0.37.1"**. Sluit met de terugknop.
4. Doe stap 2 en 3 ook op de **OnePlus 5**.
   Je ziet: ook daar **"Versie v0.37.1"**.

**Test 0: ok / niet ok**

## Deel A. Je eigen spel na de update (je eigen telefoon)

### Test 1. Het kaartje "Nieuw in v0.37" en het album (ongeveer 3 minuten)

1. Open de app na de update.
   Je ziet: het kaartje **"Nieuw in v0.37"** met hoogstens 5 regels (onder meer de Fruitmarkt, De Grote Redding, het Mes van de
   dag is weg, het album is weg). Er staat ook: **"Wat je ermee won, houd je."**
2. Tik **Oké**.
   Je ziet: het kaartje **"Het album is weg"** met wat je nog krijgt (sap en de spullen van keukengangen die je al haalde) en
   **"Alles wat je ermee won, houd je."** Lag er niets meer klaar, dan komt dit kaartje niet.
3. Tik **Oké**. Kijk naar je sap bovenaan.
   Je ziet: je sap is hoger dan voor stap 2 (als het kaartje iets gaf). Er komt geen derde kaartje over de update of het album.
   (Een gewoon kaartje van elke dag, zoals **"Munt van vandaag"**, mag wel komen: dat is niet nieuw.)
4. Sluit de app helemaal (veeg hem weg bij de recente apps) en open hem opnieuw.
   Je ziet: geen van de twee kaartjes meer. Je level, je fruit, je hartjes en je stempels zijn zoals voor de update.

**Test 1: ok / niet ok**

### Test 2. De menu's zonder Mes van de dag (ongeveer 3 minuten)

1. Tik onderaan op **Spelen**.
   Je ziet bovenaan vier knoppen: **Levels · Duels · Toernooi · Seizoen**. Er is geen knop **Dagmes** meer.
2. Tik onderaan op **Verzamel**.
   Je ziet bovenaan: **Fruit · Stempels · Trofeeën**. Er is geen album meer.
3. Tik **Trofeeën**.
   Je ziet: je trofeeënkast (de trofeeën die je in duels won, of "Nog geen trofeeën. ..."). Tik op de terugknop: je komt terug
   waar je was.
4. Tik **Spelen** > **Duels** en scrol naar je trofeeën.
   Je ziet: de link **"Je trofeeënkast ›"**. Tik erop: je komt bij Verzamel > Trofeeën.

**Test 2: ok / niet ok**

### Test 3. Los spelletje en je munten (ongeveer 4 minuten)

1. Tik onderaan op **Vandaag** en scrol naar **Los spelletje**. (Heb je 0 munten, doe stap 3 tot en met 6 dan morgen: je krijgt
   elke dag een gratis munt.)
   Je ziet: een **grote munt** met ernaast een **groot getal**: zoveel munten heb je. Het is dezelfde munt als in de Winkel, niet
   de ster van de toernooimunten.
2. Kijk onder de munt.
   Je ziet: **"Je krijgt elke dag 1 gratis munt (max 3)."** Heb je Plus, dan staat erachter: "Met Plus krijg je er elke dag 2 bij."
3. Kijk naar de knop.
   Je ziet: **"Speel · 1 munt"** naast de munt. Nergens in dit blok staat een prijs of een euroteken.
4. Tik onderaan op **Winkel**, dan bovenaan op **Spullen**, en scrol naar **Spelletjesmunten**.
   Je ziet: dezelfde grote munt met je aantal, een knop **"Speel op Vandaag ›"** en, apart daarvan, de rij met de prijs in euro
   (**5 munten**). Alleen hier staat een prijs.
5. Tik **"Speel op Vandaag ›"**.
   Je ziet: je komt bij Los spelletje op Vandaag.
6. Tik de knop **"Speel · 1 munt"** en speel het tussenspel uit.
   Je ziet: je krijgt sap, en het getal naast de munt is 1 lager.
7. Speel tot je geen munt meer hebt (of kijk morgen opnieuw als je er 0 hebt).
   Je ziet bij 0 munten: **"Morgen krijg je weer een gratis munt."** en de knop **"Speel · 1 munt"** is grijs. In de Winkel staat
   bij 0 munten geen knop **"Speel op Vandaag ›"** (dat is juist).

**Test 3: ok / niet ok**

### Test 4. Chefstempel uit je drie dagopdrachten (een dag spelen)

1. Speel tot je de drie opdrachten van vandaag gehaald hebt (Vandaag > **Opdrachten van vandaag**).
   Je ziet: bij elke gehaalde opdracht een knop om je beloning op te halen.
2. Haal de eerste twee beloningen op.
   Je ziet: nog geen Chefstempel.
3. Haal de derde beloning op.
   Je ziet: **+500 sap** en **een Chefstempel**. Met Plus is het ook 500, niet het dubbele.
4. Ga naar **Verzamel** > **Stempels**.
   Je ziet: je stempels tellen verder zoals voor de update, met deze erbij.

**Test 4: ok / niet ok**

### Test 5. Het weekendspel onder Seizoen (alleen van vrijdag 17:00 tot zondag 23:00)

1. Open de app tijdens het weekend. Tik **Spelen** > **Seizoen**.
   Je ziet: bovenaan het kaartje van het **Weekendspel**, en een geel bolletje op de knop **Seizoen**.
2. Speel het weekendspel.
   Je ziet: je beloning zoals vroeger.
3. Kijk op maandag opnieuw.
   Je ziet: het weekendkaartje is weg.

**Test 5: ok / niet ok**

### Test 6. De Eetzaal is één scherm (ongeveer 5 minuten; je Eetzaal is open)

1. Tik onderaan op **Vandaag** en dan bovenaan op **Eetzaal** (vroeger heette dat knopje Keuken).
   Je ziet: de titel **Eetzaal**. Er zijn geen twee knopjes **Keuken | Eetzaal** meer.
2. Scrol langzaam naar beneden.
   Je ziet, van boven naar onder: je keuken met **Ophalen**, de dagservice met je gasten, de **Weekkeuring**, **Je vrienden** met
   **Proef bij ...**, je toestellen, **Je Fruitmarkt**, je brigade en je menukaart.
3. Tik bij een vriend op **Proef bij ...** (als dat vandaag nog kan).
   Je ziet: het proeven lukt, zonder dat je eerst naar een ander scherm moet.
4. Ga naar **Vandaag** > **Vandaag** en tik bij **Nu te doen** op een rij over je gasten of je weekkeuring (als er een staat).
   Je ziet: het Eetzaal-scherm opent op het juiste stuk (gasten of weekkeuring).
5. Doe stap 1 ook in het Engels (tandwiel > **English**).
   Je ziet: de titel **Dining Room**. Zet daarna de taal terug op Nederlands.

**Test 6: ok / niet ok** [niet door Claude getest]

### Test 7. Een vriend met een nieuwe Eetzaal staat er meteen goed bij (met een vriend)

Hiervoor heb je een vriend nodig die net zijn Eetzaal opende (zoals je testspeler van 1 december).
1. Vraag je vriend zijn Eetzaal te openen. Open **Vrienden** zelf **niet**.
   Je ziet: (nog niets; je vriend zegt je wanneer zijn Eetzaal open is).
2. Sluit je app helemaal en open hem opnieuw. Ga naar **Vandaag** > **Eetzaal** en scrol naar **Je vrienden**.
   Je ziet: na een paar tellen staat bij die vriend **Proef bij ...** (of zijn bord), niet meer **"Nog geen eetzaal"**.

**Test 7: ok / niet ok** [niet door Claude getest]

### Test 8. Het kaartje van een vriend die bij jou proeft (met een vriend)

1. Begin een gewone poging. Vraag je vriend om nu bij jou te proeven.
   Je ziet: tijdens je poging komt er **geen** kaartje.
2. Speel je poging uit en ga terug naar het menu.
   Je ziet: het kaartje **"... proefde je ..."** met je beloning.
3. Wacht 10 seconden zonder te tikken.
   Je ziet: het kaartje blijft staan. Het gaat pas weg als je op **Oké** tikt.

**Test 8: ok / niet ok** [niet door Claude getest]

### Test 9. Je eerste Fruitmarkt als bestaande speler (één gewone poging)

1. Tik **Spelen** > **Levels**. Kijk naar het kaartje van je keukengang.
   Je ziet: een regel over je Fruitmarkt. Ben je voorbij keukengang 2 (level 10), zoals jij, dan staat er
   **"Kriek wacht op werk bij je Fruitmarkt."** met erachter "Neem Kriek aan in Vandaag › Keuken.": Kriek kun je meteen aannemen
   (in je Keuken of Eetzaal, bij **Je Fruitmarkt**). Op een lager level staat er
   **"Na deze keukengang: de Fruitmarkt. Verkoop je fruit en verdien sap."**
2. Speel een gewone poging (met een hartje) tot je de volgende keukengang haalt.
   Je ziet: eerst het kaartje met de uitleg en een kort filmpje, met de zin **"Verkoop je fruit op de Fruitmarkt en verdien
   sap."** Daarna je markt: kistjes met fruit, een kassa en klanten.
3. Beweeg je fruit (zoals in een poging) over een kistje en daarna over de kassa bij een klant.
   Je ziet: je mand vult zich bij het kistje; bij de kassa betaalt de klant en verschijnt er sap. Een handje wijst de eerste keer
   wat je moet doen.
4. Wacht tot de markt eindigt (uitverkocht of de tijd is om, hoogstens 60 seconden).
   Je ziet: het kaartje van je keukengang met de regel **"Fruitmarkt: +... sap"** en de knoppen **Speel door** en
   **Stop hier · je hartje komt terug**.
5. Tik **Speel door**.
   Je ziet: je poging gaat verder waar je was.

**Test 9: ok / niet ok** [niet door Claude getest]

## Deel B. Een nieuwe speler (de emulator)

Voor dit deel heb je een **nieuw spel** nodig. Wis de app **niet** op je eigen telefoons. Gebruik de emulator op je pc. Speelde
je daar al (bijvoorbeeld bij je test van v0.36), dan wis je eerst de testtelefoon (stap 4), anders is het geen nieuw spel:
1. Druk op de **Windows-toets**, typ `cmd` en druk op **Enter**.
   Je ziet: een zwart venster met een knipperend streepje.
2. Typ `cd C:\Users\piete\dont-slice-me\native` en druk op **Enter**.
   Je ziet: vooraan de regel staat `C:\Users\piete\dont-slice-me\native>`.
3. Typ `npx cap open android` en druk op **Enter**.
   Je ziet: Android Studio opent je project.
4. Klik in Android Studio bovenaan op **View** > **Tool Windows** > **Device Manager**. Klik bij **Medium Phone API 37.0** op de
   drie puntjes (**⋮**) en kies **Wipe Data**; klik **Yes**. Draait de testtelefoon nog, klik dan eerst op het vierkantje
   (**Stop**) naast hem. (NIET NAGEKEKEN: in jouw versie van Android Studio kunnen de knoppen iets anders heten; kies wat
   hetzelfde betekent.)
   Je ziet: de testtelefoon staat er nog, maar is leeg.
5. Kies bovenaan in Android Studio het toestel **Medium Phone API 37.0** en klik op het groene driehoekje (**Run 'app'**).
   Je ziet: de app start op de testtelefoon op je scherm, als een nieuw spel (de eerste keer duurt het opstarten even). Je ziet
   meteen de uitleg voor een nieuwe speler, niet je oude spel.

### Test 10. Een keukengang in een gratis poging (ongeveer 10 minuten)

1. Tik **Spelen** > **Levels** voor je eerste poging en kijk naar het kaartje van je keukengang.
   Je ziet: **"Na deze keukengang: +19 sap van je Fruitmarkt. Na je gratis pogingen verkoop je daar zelf je fruit."**
2. Speel je eerste gratis poging tot level 5 (je eerste keukengang). Lukt het niet in één keer, gebruik dan je tweede en derde
   gratis poging.
   Je ziet bij het einde van keukengang 1: geen markt. Bovenaan komt een korte melding met **"Fruitmarkt +19 sap"**.
3. Kijk naar je sap.
   Je ziet: dat sap is erbij gekomen.
4. Is je keuken al open (na level 5), tik dan **Vandaag** > **Keuken** en scrol naar **Je Fruitmarkt**, zolang je nog een gratis
   poging over hebt.
   Je ziet: **"In je gratis pogingen opent ze nog niet: je krijgt meteen sap."** Na je 3 gratis pogingen is die regel weg.

**Test 10: ok / niet ok**

### Test 11. De eerste Fruitmarkt van een nieuwe speler (ongeveer 10 minuten)

1. Speel na je 3 gratis pogingen een gewone poging (die kost een hartje) tot je de volgende keukengang haalt.
   Je ziet: het kaartje met de uitleg en het filmpje, dan je eerste markt: 2 kistjes, een kassa, een handje dat wijst, en de
   markt duurt korter dan later.
2. Tik op de knop **"Sluiten ›"** linksboven, onder de balk van de markt.
   Je ziet: de markt stopt, je krijgt het sap dat je al verdiende (of iets meer), en dan het kaartje van je keukengang.

**Test 11: ok / niet ok** [niet door Claude getest]

### Test 12. Personeel, spullen en de keukengangen 2 tot 20 (een paar avonden)

Speel gewoon verder. Bij deze keukengangen moet je iets zien:
1. Einde van keukengang 2.
   Je ziet: tijdens de markt komt **Kriek** solliciteren (**"Zoek werk!"**). Op het kaartje van de keukengang staat de knop
   **"Neem aan · 50 sap"**. Ook op dat kaartje: **Opdrachtwissel** en **+1.500 sap**.
2. Neem Kriek aan.
   Je ziet: **"Kriek werkt nu bij je Fruitmarkt!"** met erachter **"Volgende sollicitant: na keukengang 4"**. In je volgende
   markt brengt Kriek zelf fruit naar de kassa.
3. Einde van keukengang 4.
   Je ziet: **3 reeksschilden** en +1.500 sap op het kaartje. Je kunt de **Fruitrek** kopen: **"Koop · 200 sap"**.
4. Einde van keukengang 6 en 8.
   Je ziet: **Sapzeef niveau 1** (keukengang 6) en **Scherper zicht niveau 1** (keukengang 8), elk met +1.500 sap.
5. Einde van keukengang 7: je kunt **Pien** aannemen.
   Je ziet na het aannemen: **"Je Fruitmarkt krijgt een gestreepte luifel!"** en in je volgende markt een luifel.
6. Einde van keukengang 10.
   Je ziet: **Grotere mand niveau 1**, +1.500 sap, en de **Rieten mand** te koop.
7. Einde van keukengang 16: neem **Lien** aan (je zesde aankoop).
   Je ziet: **"Je Fruitmarkt krijgt houten palen en een naambord!"** en in je volgende markt een winkeltje met een naambord.
8. Einde van keukengang 20.
   Je ziet: **1 Keukensleutel** en +1.500 sap, en **Opa Rozijn** om aan te nemen (de laatste van de zeven: Kriek, Fruitrek,
   Pien, Rieten mand, Krijtbord, Lien en Opa Rozijn).
   De prijs als je koopt in de keukengang waarin het kan (sinds 0.37.1): Kriek 50, Fruitrek 200, Pien 700, Rieten mand 1.500,
   Krijtbord 2.900, Lien 5.800 en Opa Rozijn 14.000 sap. Koop je later, dan kost het meer. Je koopt hoogstens één ding per nieuwe
   keukengang; als nieuwe speler merk je dat bijna niet, want de volgende komt toch pas een paar keukengangen later.
9. Heb je alle zeven, kijk dan naar het kaartje van je volgende nieuwe keukengang.
   Je ziet: **"Je Fruitmarkt is helemaal af!"**
10. Kijk tijdens een markt naar de band bovenaan.
   Je ziet soms **"SPITSUUR!"**: dan komen er snel veel klanten. Verkoop je alles, dan zie je **"UITVERKOCHT!"**.

**Test 12: ok / niet ok** [niet door Claude getest]

### Test 13. De markt via de pauze sluiten (ongeveer 3 minuten)

1. Begin een markt (einde van een nieuwe keukengang). Druk op de **terugknop** van je telefoon (of de pauzeknop).
   Je ziet: het pauzescherm met **"Fruitmarkt sluiten"**.
2. Tik **"Fruitmarkt sluiten"**.
   Je ziet: je krijgt je sap, dan het kaartje van je keukengang met **Speel door** en **Stop hier · je hartje komt terug**.
3. Tik **Stop hier · je hartje komt terug**.
   Je ziet: het eindscherm. In het bonnetje "Deze poging" staat een regel **Fruitmarkt**. Je hartje is terug.

**Test 13: ok / niet ok**

### Test 14. Je Fruitmarkt in je keuken (ongeveer 2 minuten)

1. Tik **Vandaag** > **Keuken** (of **Eetzaal** als die open is) en scrol naar **Je Fruitmarkt**.
   Je ziet: de titel **Je Fruitmarkt · ... van 7**, een kleine tekening van je markt, wie er werkt, en wat je als volgende kunt
   kopen: een knop met de prijs in sap, of "Na keukengang ..." als je die keukengang nog niet haalde. Kocht je in deze
   keukengang al iets, dan staat er **"Volgende aankoop: na een nieuwe keukengang."** en **"Prijs: vanaf ... sap"**, zonder knop.

**Test 14: ok / niet ok**

## Deel C. De Grote Redding (alleen deze week: tot en met zondag 6 december 2026)

In deze testversie is de week van maandag 30 november 2026 de week van De Grote Redding. Je tickets zijn dezelfde als voor de
andere toernooien. Vanaf maandag na die week is het weer een ander toernooi (het volgende De Grote Redding begint op maandag
4 januari 2027); doe deze tests dus deze week.

### Test 15. Een ronde spelen (ongeveer 10 minuten)

1. Tik **Spelen** > **Toernooi**.
   Je ziet: het toernooi van deze week heet **De Grote Redding**, met de knop **"Speel een ronde · 1 ticket"**.
2. Tik **"Speel een ronde · 1 ticket"**.
   Je ziet: één ticket minder, en het puzzelbord met fruit. Bovenaan staat je score en in een rondje hoeveel zetten je nog hebt
   (eerst **20**, met eronder "zetten"; het telt af). De eerste keer komt er een kaartje met uitleg.
3. Veeg een fruitje naar zijn buur om ze te wisselen, zodat er 3 dezelfde op een rij komen.
   Je ziet: de rij is **gered** en vliegt naar de fruitschaal. Nieuw fruit valt naar beneden.
4. Kijk naar de **rode lijn** met een getal erop.
   Je ziet: het getal telt af bij elke zet. Bij 0 valt het mes en snijdt het fruit op die lijn.
5. Maak 4 op een rij.
   Je ziet: een **Suikerklontje**.
6. Maak 5 op een rij.
   Je ziet: een **Messenblok**. Een mes dat op een Messenblok valt, wordt gevangen.
7. Speel al je 20 zetten.
   Je ziet: lag er nog fruit op de plank, dan eerst kort **"Restjes op de plank: +..."**. Daarna een kaartje met je score, je sap
   (**"Deze ronde: +... sap"**: je score gedeeld door 5, hoogstens 1.000) en de knop
   **"Nog een ronde (... tickets)"** (of **"Ticket nodig"** als je geen ticket meer hebt). Er komt geen reclame vanzelf.

**Test 15: ok / niet ok** [niet door Claude getest]

### Test 16. Een ronde onderbreken (ongeveer 5 minuten)

1. Begin een ronde en speel een paar zetten. Tik op de pauzeknop van het bord.
   Je ziet: **"Later afmaken"**.
2. Tik **"Later afmaken"**. Ga naar **Spelen** > **Toernooi**.
   Je ziet: de knop **"Ga verder · zet ... van 20"**. Tik erop: je ronde staat er nog, met dezelfde zetten.
3. Speel een paar zetten. Sluit de app helemaal (veeg hem weg) en open hem opnieuw. Ga naar het toernooi.
   Je ziet: **"Ga verder · zet ... van 20"**, en geen zet is verloren.

**Test 16: ok / niet ok**

### Test 17. Loont het om het mes te laten vallen? (ongeveer 15 minuten)

Het mag niet lonen om het mes met opzet te laten vallen.
1. Speel een ronde waarin je zo goed als je kunt de rode lijnen wegspeelt. Schrijf je score op.
   Je ziet: je score op het kaartje aan het einde van de ronde.
2. Speel een ronde waarin je niet op de rode lijnen let. Schrijf je score op.
   Je ziet: weer je score op het kaartje aan het einde.
3. Doe dit twee keer.
   Je ziet: de rondes waarin je oplette, scoren hoger. Is dat niet zo, stuur me dan je vier scores.

**Test 17: ok / niet ok** [niet door Claude getest]

### Test 18. De oefenplank (ongeveer 3 minuten)

1. Tik in het toernooi op de oefenplank (**"Probeer de oefenplank"**, onder de knop om te spelen).
   Je ziet: een bord om te oefenen, zonder ticket. De uitleg toont precies de eerste wissel die je moet doen.
2. Doe die wissel.
   Je ziet: het werkt zoals de uitleg zegt.

**Test 18: ok / niet ok**

### Test 19. Duidelijke tegels en Engels (ongeveer 3 minuten)

1. Zet in het puzzelbord **Duidelijke tegels** aan (in de pauze van het bord).
   Je ziet: de knop zegt **"Duidelijke tegels: aan"** en de fruitjes krijgen een duidelijker vorm en rand.
2. Zet het tandwiel op **English** en open het toernooi.
   Je ziet: **The Great Rescue** en Engelse knoppen. Zet daarna de taal terug op Nederlands.

**Test 19: ok / niet ok**

## Deel D. Oude spellen

### Test 20. Een spel van een oude app (alleen als een tester nog v0.36 heeft; ook deze week)

1. Vraag een vriend die nog v0.36 heeft om deze week een paar rondes van zijn toernooi te spelen.
   Je ziet: (bij je vriend) zijn gewone toernooi van v0.36, geen De Grote Redding.
2. Kijk bij jou in **Spelen** > **Toernooi** naar de stand van je vrienden.
   Je ziet: die vriend staat er deze week **niet** bij (hij speelt een ander evenement). Vrienden met v0.37 staan er wel.

**Test 20: ok / niet ok** [niet door Claude getest]

## Deel E. Taal en kleine scherm

### Test 21. Alles in het Engels (ongeveer 5 minuten)

1. Zet het tandwiel op **English**.
   Je ziet: de knoppen onderaan in het Engels (bijvoorbeeld **Play** en **Shop**).
2. Kijk naar het kaartje van een keukengang, de markt, Los spelletje en de Winkel.
   Je ziet: Engelse teksten, bijvoorbeeld **"Fruit market"**, **"Play · 1 coin"** en **"Play it on Today ›"**. Nergens staat het
   oude woord voor de markt (dat begon met "Kr").
3. Zet de taal terug op Nederlands.
   Je ziet: weer **Spelen** en **Winkel** onderaan.

**Test 21: ok / niet ok**

### Test 22. De OnePlus 5 (een paar minuten per scherm)

1. Doe test 3, 9 en 15 nog eens op de **OnePlus 5**.
   Je ziet: alles past op het scherm, niets valt weg onder de knoppen onderaan, en het loopt vlot.

**Test 22: ok / niet ok** [niet door Claude getest]

### Test 23. Het privacybeleid (ongeveer 2 minuten)

1. Open Chrome op je pc en ga naar https://pietertmortier-lab.github.io/dont-slice-me/privacy.html (de nieuwe versie staat er zodra
   Claude v0.37 in je repo zette).
   Je ziet: het privacybeleid van Don't Slice Me!, eerst in het Nederlands, daaronder in het Engels.
2. Druk op **Ctrl+F**, typ `hartjes verloor` en druk op **Enter**.
   Je ziet: **"nadat je 2 hartjes verloor"**. In het Engelse deel staat **"after you lost 2 hearts"**.
3. Druk op **Ctrl+F**, typ `Redding` en druk op **Enter**.
   Je ziet: de zin dat je app je 20 zetten, het rondenummer en je spelversie meestuurt, en dat de server alleen de score
   bewaart.
4. Druk op **Ctrl+F**, typ `mes van de dag` en druk op **Enter**.
   Je ziet: geen melding over het nieuwe mes van de dag meer.

**Test 23: ok / niet ok**

## Deel F. Nieuw in 0.37.1 (je eigen telefoon)

### Test 24. Een bonus en de Fruitmarkt (ongeveer 10 minuten)

Pak een bonus (bv. Schild) vlak voor een nieuwe keukengang: in de Fruitmarkt zie je alleen de kaart Fruitmarkt, de bovenste rij
klanten en hun wolkjes zijn vrij; na Speel door staat je bonus er weer met dezelfde tijd. Zo doe je het:
1. Speel een gewone poging tot het laatste level van een nieuwe keukengang (een veelvoud van 5 dat je nog niet haalde, bij jou
   bijvoorbeeld level 130). Pak daar een bonus,
   bijvoorbeeld een **Schild**, en haal dan het level.
   Je ziet: in de Fruitmarkt bovenaan alleen de kaart van de Fruitmarkt, geen kaart van je bonus. De bovenste rij klanten en hun
   wolkjes zijn vrij, en de knop **"Sluiten ›"** ligt niet over het dak van de markt.
2. Verkoop wat fruit en wacht tot de markt eindigt.
   Je ziet: het kaartje van je keukengang met **Speel door** en **Stop hier · je hartje komt terug**.
3. Tik **Speel door**.
   Je ziet: je bonus staat er weer, met dezelfde tijd als toen de markt begon.

**Test 24: ok / niet ok**

### Test 25. Eén aankoop per keukengang, met je eigen spel (ongeveer 15 minuten en één poging)

Doe deze test op je eigen telefoon (je spel voorbij level 100). Kocht je met 0.37.0 al alle zeven, dan zie je in stap 1
de titel **Je Fruitmarkt · 7 van 7** met zeven vinkjes (en na de markt van een nieuwe keukengang **"Je Fruitmarkt is helemaal af!"**):
wat je kocht, blijft. Schrijf dan "test 25: alles al gekocht" en sla de rest over.
De prijs hangt af van je laatste keukengang (die van je laatste markt: op level 121 tot 125 is dat keukengang 24, op level 126
tot 130 keukengang 25). In sap:

| je laatste keukengang | Kriek | Fruitrek | Pien | Rieten mand | Krijtbord | Lien | Opa Rozijn |
|---|---|---|---|---|---|---|---|
| 24 | 1.100 | 2.100 | 4.300 | 6.400 | 9.700 | 14.000 | 19.000 |
| 25 | 1.200 | 2.300 | 4.700 | 7.000 | 10.000 | 15.000 | 21.000 |
| 26 | 1.300 | 2.500 | 5.000 | 7.500 | 11.000 | 16.000 | 23.000 |
| 27 | 1.400 | 2.700 | 5.400 | 8.100 | 12.000 | 18.000 | 24.000 |

1. Tik **Vandaag** > **Keuken** (of **Eetzaal**) en scrol naar **Je Fruitmarkt**.
   Je ziet: de volgende die je kunt kopen, met een knop met de prijs uit de tabel, bijvoorbeeld **"Neem aan · 1.100 sap"** of
   **"Koop · 2.300 sap"**. Is de knop grijs, dan heb je te weinig sap: speel eerst wat en kom terug.
2. Tik de knop.
   Je ziet: een korte melding met erin **"Volgende aankoop: na een nieuwe keukengang."** (kocht je de laatste, dan staat dat er
   niet). Je sap is gezakt met de prijs.
3. Kijk naar de rij eronder.
   Je ziet: je volgende aankoop met **"Volgende aankoop: na een nieuwe keukengang."** en **"Prijs: vanaf ... sap"**, zonder knop.
   Die prijs is die van je volgende keukengang (de rij eronder in de tabel). Een tweede aankoop kan nu niet.
4. Tik **Spelen** > **Levels** en kijk naar het kaartje van je keukengang.
   Je ziet: **"Na deze keukengang mag je ... kopen."** of **"Na deze keukengang mag je ... aannemen."**, met de naam van je
   volgende aankoop.
5. Tik op hetzelfde scherm op het **tandwiel** en open het onderwerp **Fruitmarkt**.
   Je ziet: de regel **Aankopen:** **"één per nieuwe keukengang. Elke volgende kost meer sap."**
6. Speel een gewone poging tot je volgende nieuwe keukengang en speel de markt.
   Je ziet: op het kaartje na de markt staat je volgende aankoop met een knop en de prijs van je nieuwe keukengang (tabel). Je
   kunt er weer één kopen, op dat kaartje of in je Keuken. Daarna wacht de volgende weer tot na een nieuwe keukengang.

**Test 25: ok / niet ok**

Klaar? Stuur me je lijst met "ok" en "niet ok". Wat niet ok is, maak ik eerst.
