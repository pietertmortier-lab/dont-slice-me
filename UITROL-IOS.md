# Uitrol op de iPhone (App Store) - Don't Slice Me! 0.43.0 voor iOS

Versie 1, 10 december 2026. Dit is jouw stappenplan om Don't Slice Me! in de App Store van Apple te krijgen. Je hebt geen Mac nodig: alles
gaat in Chrome op je pc, en de app zelf wordt in de cloud gebouwd (Codemagic). Je test op de iPhone van een familielid en op je eigen
Android-telefoon.

**Hoe je deze lijst gebruikt.**
- Doe de delen in volgorde: A, B, C, ... Binnen een deel doe je de stappen in volgorde.
- Bij elke stap staat wat je ziet ("Je ziet: ..."). Zie je iets anders, of loopt iets vast? **Stop dan en stuur me wat je ziet** (een
  schermafbeelding of de tekst). Ik zoek het dan uit voor je verder gaat.
- **NIET NAGEKEKEN** betekent: ik kon de naam van die knop of dat scherm niet zelf zien. Het kan bij jou iets anders heten. Kies wat er
  het meest op lijkt; twijfel je, stop dan en stuur me een schermafbeelding.

**Wat je altijd zelf doet, en nooit in de chat zet.**
- Je **bankrekening (IBAN)**, je **belastinggegevens** (rijksregisternummer, het formulier W-8BEN), je **kaartnummer** en je
  **wachtwoorden** typ je altijd zelf, rechtstreeks op de site van Apple. Zet ze **nooit in de chat**: ik heb ze niet nodig en wil ze
  ook niet zien.
- De **sleutelbestanden** (bestanden die eindigen op `.p8`, en `GoogleService-Info.plist`) bewaar je zelf op een veilige plaats op je pc.
  Stuur ze **nooit in de chat** en zet hun inhoud nooit in een bericht. Je uploadt ze zelf naar Firebase, RevenueCat en Codemagic.
- Een **Key ID**, **Team ID** of **Issuer ID** is geen geheim, maar je hoeft ze me ook niet te sturen: je typt ze zelf in de stappen
  waar ze nodig zijn. Schrijf ze op in een notitie op je pc.
- **Overeenkomsten** van Apple (de Program License Agreement, de Paid Apps Agreement) lees en aanvaard je zelf.

**Wat Claude doet.** Ik bouw de iPhone-versie (0.43.0 met de aanpassingen voor iOS) op een aparte branch `ios`. Ik zet die branch pas op
GitHub als jij er **'ja'** op zegt. Hetzelfde voor de nieuwe privacy- en voorwaardenpagina (deel J). Ik druk nooit zelf op "Submit for
Review" en ik zie nooit je bank-, belasting- of kaartgegevens.

**Wat je nodig hebt.** Je pc met Chrome, je eigen telefoon (voor de sms-codes van Apple), het mailadres van het spel
**dont.slice.me@gmail.com** en de iPhone van het familielid (pas vanaf stap 24, de uitnodiging, en deel K). Reken op 4 tot 6 avonden werk, verspreid over een paar
weken: Apple laat je soms een of twee dagen wachten.

## 0. Overzicht

| Deel | Wat | Hoe lang (ongeveer) | Wachttijd van Apple of anderen |
|---|---|---|---|
| A | Apple-account en inschrijving bij het Apple Developer Program (99 dollar per jaar) | 1 uur | 1 tot 2 dagen |
| B | Overeenkomst, belastingen, bank, handelaarsstatus, Small Business Program | 1 tot 2 uur | enkele dagen |
| C | Het app-ID en de pushsleutel (Certificates, Identifiers & Profiles) | 30 minuten | geen |
| D | App Store Connect: de app, de producten, de privacy, de leeftijd, de testgroep | 3 tot 4 uur | geen |
| E | Firebase: de iPhone-app erbij | 20 minuten | geen |
| F | De server: meldingen voor de iPhone | 15 minuten | geen |
| G | AdMob: de iPhone-app en zijn reclameblokken | 45 minuten | tot 1 dag |
| H | RevenueCat: de iPhone-app en de producten | 30 minuten | geen |
| I | Codemagic: de app bouwen en naar TestFlight sturen | 1 uur | een build duurt 20 tot 30 minuten |
| J | De privacy- en voorwaardenpagina live zetten (GitHub Pages) | 10 minuten | enkele minuten |
| K | Testen op de iPhone (TestFlight) | 2 avonden | geen |
| L | De winkelpagina en de inzending bij Apple (App Review) | een halve dag | meestal 1 tot 2 dagen |
| M | Na de goedkeuring: uitbrengen en de duels tussen iPhone en Android | 1 avond | geen |

Tip: maak op je pc een map **Documenten\DontSliceMe-sleutels** (niet in de map van het spel en niet alleen in Downloads). Daar bewaar je
de `.p8`-bestanden en `GoogleService-Info.plist`. Maak er ook een gewone notitie in met: Team ID, de Key ID's, de Issuer ID en het Apple
ID (het nummer) van de app.

## Deel A. Apple-account en inschrijving

**Stap 1. Je Apple-account met het mailadres van het spel.**
1a. Ga in Chrome naar **account.apple.com**. Heb je al een Apple-account met **dont.slice.me@gmail.com**? Meld je dan aan en ga naar stap 2.
1b. Zo niet: klik **Je Apple-account aanmaken** (NIET NAGEKEKEN). Vul in:
   - je **echte voornaam en achternaam**, precies zoals op je identiteitskaart (Apple toont die naam later als verkoper);
   - je geboortedatum;
   - e-mailadres: **dont.slice.me@gmail.com**; een wachtwoord dat je zelf kiest en nergens anders gebruikt;
   - je eigen **telefoonnummer** (je typt het zelf; zet het niet in de chat).
1c. Apple stuurt een code naar dont.slice.me@gmail.com en een sms naar je telefoon. Typ beide codes in.
   Je ziet: de pagina van je Apple-account met je naam.

**Stap 2. Tweestapsverificatie aan.**
2a. Op account.apple.com: klik **Inloggen en beveiliging** (NIET NAGEKEKEN; in het Engels "Sign-In and Security").
2b. Staat bij **Tweestapsverificatie** al **Aan**? Dan is het goed. Zo niet: klik erop en volg de stappen. Je telefoonnummer wordt je
    **vertrouwde telefoonnummer**: daar komen voortaan de codes van Apple.
    Je ziet: "Tweestapsverificatie: Aan".

**Stap 3. Inschrijven bij het Apple Developer Program.**
3a. Ga naar **developer.apple.com/programs/enroll** en klik **Start your enrollment** (NIET NAGEKEKEN). Meld je aan met dont.slice.me@gmail.com.
3b. Kies **Individual / Sole Proprietor** (als persoon, niet als bedrijf).
3c. Vul je gegevens in: je **juridische naam** (dezelfde als op je identiteitskaart), je adres en je telefoonnummer. Typ ze zelf.
3d. Lees de **Apple Developer Program License Agreement** en vink aan dat je akkoord gaat (dat doe je zelf).
    Je ziet: een overzicht met "Individual" en je naam, en een knop om te betalen.

**Stap 4. Betalen (99 dollar per jaar).**
4a. Klik op de knop om te kopen. Apple toont het bedrag in euro (vermoedelijk € 99 per jaar; NIET NAGEKEKEN, het bedrag op het scherm telt).
4b. Betaal met **je eigen kaart, op je eigen naam**. Met de kaart van iemand anders vraagt Apple extra bewijs. Je typt de kaartgegevens
    zelf; zet ze nooit in de chat.
    Je ziet: "Thank you for your purchase" of een mail van Apple over je bestelling.

**Stap 5. Wachten op Apple.**
5a. Apple controleert je gegevens. Meestal krijg je binnen 1 tot 2 dagen een mail **"Welcome to the Apple Developer Program"**.
5b. Na 2 werkdagen nog niets? Of vraagt Apple om je identiteit te bewijzen met de Apple Developer-app (die heb je niet zonder iPhone of
    iPad)? Ga dan naar **developer.apple.com/contact**, kies het onderwerp over je inschrijving en vraag een andere manier. Stuur me wat
    Apple antwoordt.
5c. **Wat iedereen later ziet.** In de App Store staat **je eigen naam** als verkoper (geen bedrijfsnaam: je schrijft je in als persoon).
    In de EU staan daarbij ook het **adres**, het **telefoonnummer** en het **mailadres** dat je in stap 9 als handelaar opgeeft. Denk daar
    nu al over na (zie stap 9).
    Je ziet (na de mail): op developer.apple.com/account staat bij **Membership details** je **Team ID** (10 tekens). Schrijf het in je notitie.

## Deel B. Overeenkomst, belastingen, bank en handelaarsstatus

Alles in dit deel gebeurt op **appstoreconnect.apple.com** (meld je aan met dont.slice.me@gmail.com), bij **Business** (vroeger
"Agreements, Tax, and Banking"; NIET NAGEKEKEN).

**Stap 6. De Paid Apps Agreement.**
6a. Klik **Business**. Bij **Paid Apps** klik je **View and Agree to Terms** (NIET NAGEKEKEN).
6b. Lees de overeenkomst en aanvaard ze zelf.
    Je ziet: bij Paid Apps staat een status zoals "Pending" of "New": dat blijft zo tot stap 7 en 8 klaar zijn.

**Stap 7. Het belastingformulier (W-8BEN).**
7a. Klik bij **Tax Forms** op **Complete** (of **Add**; NIET NAGEKEKEN). Apple stelt een paar vragen en kiest dan het formulier: voor een
    persoon die niet in de Verenigde Staten woont is dat normaal **W-8BEN**. Kiest Apple een ander formulier, stop dan en stuur me de naam.
7b. Vul het **zelf** in: je naam, je land (België), je adres, en je belastingnummer (voor België je rijksregisternummer, als Apple om een
    "foreign tax identifying number" vraagt). Apple vraagt ook of je het belastingverdrag tussen België en de Verenigde Staten wilt
    gebruiken. Ik geef geen belastingadvies: twijfel je, vraag het dan aan een boekhouder.
7c. Lees alles na voor je bevestigt: **achteraf kun je het formulier niet meer aanpassen**.
    Je ziet: bij Tax Forms staat W-8BEN met een groen vinkje of "Active".

**Stap 8. Je bankrekening.**
8a. Klik bij **Bank Accounts** op **Add** (NIET NAGEKEKEN). Kies land **België** en munt **EUR**.
8b. Typ **zelf** je IBAN en de naam van de rekeninghouder, **precies zoals bij je bank**. Zet ze nooit in de chat.
    Je ziet: je rekening staat erbij (eerst "Processing", later "Clear"). Als stap 6, 7 en 8 klaar zijn, wordt **Paid Apps** na een tijd **Active**.
    Pas dan werken de aankopen in de test. Dat kan een dag duren.

**Stap 9. De handelaarsstatus (EU, Digital Services Act).**
9a. Nog in **Business** (of bij **Compliance**; NIET NAGEKEKEN): Apple vraagt of je een **handelaar** (trader) bent. Omdat de app
    aankopen en reclame heeft, kies je **handelaar**, net als in Play Console.
9b. Apple vraagt een **adres** (of postbus), een **telefoonnummer** en een **mailadres**. Die staan straks op de App Store-pagina in de EU,
    voor iedereen zichtbaar. Mailadres: **dont.slice.me@gmail.com**. Voor het adres en het telefoonnummer kies je zelf wat je openbaar
    wilt maken (een postbus of een apart nummer kan). Apple stuurt codes om ze te controleren en vraagt soms een bewijs van adres.
    Je ziet: "Trader" met je gegevens en een vinkje "verified" (NIET NAGEKEKEN).

**Stap 10. Het Small Business Program (15 procent in plaats van 30).**
10a. Ga naar **developer.apple.com/app-store/small-business-program** en klik **Enroll** (NIET NAGEKEKEN). Meld je aan.
10b. Apple vraagt of je nog andere Apple-ontwikkelaarsaccounts hebt (associated developer accounts): normaal heb je er geen. Bevestig.
     Je ziet: een bevestiging; Apple mailt binnen enkele dagen. Daarna houdt Apple 15 procent van een verkoop in, in plaats van het
     gewone tarief (30 procent, in de EU 26 procent voor aankopen in apps).

## Deel C. Het app-ID en de pushsleutel

Ga naar **developer.apple.com/account** en klik **Certificates, IDs & Profiles** (NIET NAGEKEKEN).

**Stap 11. Het app-ID com.dontsliceme.app.**
11a. Klik **Identifiers** en daarna de blauwe **+**. Kies **App IDs**, **Continue**, dan **App**, **Continue**.
11b. Vul in:
   - **Description**: `Dont Slice Me` (zonder apostrof en uitroepteken: Apple aanvaardt die hier niet);
   - **Bundle ID**: kies **Explicit** en typ `com.dontsliceme.app`;
   - bij **Capabilities**: vink **Push Notifications** aan. **In-App Purchase** staat al aan; laat de rest uit.
11c. **Continue** en **Register**.
     Je ziet: `com.dontsliceme.app` in de lijst Identifiers. Zegt Apple dat het ID al bestaat of niet beschikbaar is? Stop dan en stuur me
     de melding.

**Stap 12. De pushsleutel (APNs, een .p8-bestand).**
12a. Klik **Keys** en de blauwe **+**. **Key Name**: `DSM APNs`.
12b. Vink **Apple Push Notifications service (APNs)** aan en klik **Configure** (NIET NAGEKEKEN). Kies als omgeving
     **Sandbox & Production** (staat er alleen **Production**, kies dat) en als bereik **Team Scoped (All Topics)**. **Save**, **Continue**,
     **Register**.
12c. Klik **Download**. Je kunt dit bestand **maar één keer** downloaden. Zet het meteen in **Documenten\DontSliceMe-sleutels**. Het heet
     `AuthKey_XXXXXXXXXX.p8`.
12d. Schrijf de **Key ID** (10 tekens, staat op de pagina en in de bestandsnaam) in je notitie. Stuur het bestand nooit in de chat.
     Je ziet: de sleutel "DSM APNs" in de lijst Keys.

Het **profiel** (Profiles) maak je pas in stap 36, nadat Codemagic het certificaat gemaakt heeft.

## Deel D. App Store Connect

Ga naar **appstoreconnect.apple.com**.

**Stap 13. De app aanmaken.**
13a. Klik **Apps** en de blauwe **+**, dan **New App**.
13b. Vul in:
   - **Platforms**: alleen **iOS**;
   - **Name**: `Don't Slice Me!` (zegt Apple dat de naam al gebruikt wordt? Stop en stuur me de melding);
   - **Primary Language**: **English (U.S.)** (de Nederlandse tekst komt er als tweede taal bij; zie `winkelteksten-ios.md`);
   - **Bundle ID**: kies `com.dontsliceme.app` uit de lijst;
   - **SKU**: `dontsliceme-ios`;
   - **User Access**: **Full Access**.
13c. Klik **Create**.
13d. Klik links **App Information**. Bij **General Information** staat het **Apple ID**: een getal van 10 cijfers. Schrijf het in je
     notitie: Codemagic heeft het nodig (stap 37, `APP_STORE_APPLE_ID`).
     Je ziet: de pagina van de app met links "App Store", "TestFlight" en "App Information".
13e. **Stuur me dat Apple ID meteen in de chat.** Het is geen geheim. Ik zet het in de app: dan opent "Beoordeel ons" de App Store en
     wijzen delen en uitnodigen naar de pagina van de app in de App Store. Zonder dat nummer is "Beoordeel ons" verborgen op de iPhone en
     staat er in een gedeelde tekst alleen je vriendencode, geen link. Jij past zelf nooit een bestand aan: ik vul het in en bouw opnieuw.

**Stap 14. App Information.**
14a. Nog in **App Information**: **Category** **Games**, subcategorieën **Arcade** en **Casual** (zoals in `winkelteksten-ios.md`).
14b. **Content Rights**: Apple vraagt of de app inhoud van anderen bevat of toont. De app toont reclame van Google en gebruikt lettertypes en
     muziek die je mag gebruiken. Kies **Yes, it contains, shows, or accesses third-party content** en vink aan dat je de nodige rechten
     hebt (NIET NAGEKEKEN hoe de vraag precies luidt; twijfel je, stuur me de vraag).
14c. **Age Rating**: zie stap 18. **Save**.

**Stap 15. De producten: eerst wat je NIET aanmaakt.**
Maak `tickets_5`, `tickets_15` en `weekpass` NIET aan: die zijn al sinds 0.32.12 uit het spel (ook niet in RevenueCat voor de iPhone).
Een product-ID kun je bij Apple **nooit opnieuw gebruiken**, ook niet na verwijderen. Typ de ID's daarom letter voor letter over.

**Stap 16. De tien producten.** De prijzen zijn dezelfde als in het spel en op Google Play (uit `store/producten-play.md`). Apple heeft voor
al deze bedragen een prijspunt in euro. Vind je bij een product toch niet precies dat bedrag, kies dan het dichtstbijzijnde en stuur me
welk het werd. Apple laat een naam van hoogstens 30 tekens toe en een beschrijving van hoogstens 45 tekens; de teksten hieronder passen.

| Product-ID | Soort bij Apple | Prijs | Naam (NL) | Beschrijving (NL) | Naam (EN) | Beschrijving (EN) | Entitlement in RevenueCat |
|---|---|---|---|---|---|---|---|
| `sap_3000` | Consumable | € 0,99 | Kleine sappot | Minstens 3.000 sap, meer op hogere levels. | Small juice pot | At least 3,000 juice, more at higher levels. | geen |
| `sap_10000` | Consumable | € 2,49 | Grote sappot | Minstens 10.000 sap, meer op hogere levels. | Big juice pot | At least 10,000 juice, more at higher levels. | geen |
| `hearts_5` | Consumable | € 0,99 | 5 hartjes | 5 hartjes meteen, ook boven je maximum. | 5 hearts | 5 hearts at once, also above your maximum. | geen |
| `doubler_1h` | Consumable | € 1,99 | Sapverdubbelaar 1 uur | 1 uur dubbel sap (tot 5 uur opgeteld). | Juice doubler 1 hour | 1 hour of double juice (up to 5 hours). | geen |
| `coins_5` | Consumable | € 0,99 | 5 spelletjesmunten | 5 munten voor Los spelletje op Vandaag. | 5 minigame coins | 5 coins for Single minigame on Today. | geen |
| `pass` | Non-Renewing Subscription | € 4,99 | Fruitpas | Betaald spoor van de Fruitpas, deze maand. | Fruit Pass | Paid track of the Fruit Pass, this month. | geen (zoals op Android) |
| `noads` | Non-Consumable | € 3,99 | Reclamevrij | Geen reclame; beloningen krijg je meteen. | Ad-free | No ads; you get rewards at once. | `noads` |
| `bundle_all` | Non-Consumable | € 9,99 | Alles-in-één fruit | Gewoon fruit tot je level, de rest later. | All-in-one fruit | Regular fruit to your level, the rest later. | `fruit_all` |
| `plus_month` | Auto-Renewable Subscription | € 2,99 | Don't Slice Me! Plus (maand) | Geen reclame, onbeperkt hartjes en meer. | Don't Slice Me! Plus (month) | No ads, unlimited hearts and more. | `plus` |
| `plus_year` | Auto-Renewable Subscription | € 19,99 | Don't Slice Me! Plus (jaar) | Geen reclame, onbeperkt hartjes en meer. | Don't Slice Me! Plus (year) | No ads, unlimited hearts and more. | `plus` |

**Stap 17a. De acht In-App Purchases (alles behalve de twee Plus-abonnementen).**
1. Klik links **Monetization** > **In-App Purchases** (NIET NAGEKEKEN) en de **+**.
2. Kies de **soort** uit de tabel (Consumable, Non-Consumable of Non-Renewing Subscription).
3. **Reference Name**: de product-ID (bijvoorbeeld `sap_3000`). **Product ID**: de product-ID, letter voor letter. **Create**.
4. **Availability**: alle landen.
5. **Price Schedule** > **Add Pricing** (NIET NAGEKEKEN): kies als basisland **Belgium** en de prijs uit de tabel. Laat Apple de andere
   landen zelf invullen.
6. **App Store Localization**: voeg **English (U.S.)** en **Dutch** toe, elk met de naam en de beschrijving uit de tabel.
7. **Review Information**: een **schermafbeelding** van de Winkel in het spel (minstens 640 x 920 pixels). Je mag dezelfde afbeelding
   bij alle tien producten gebruiken. Let op: de schermafbeeldingen voor de App Store-pagina (stap 42) tonen de Winkel **niet**; gebruik
   ze hier niet. Vraag me de afbeelding in de chat: ik maak ze op de pc in dezelfde iPhone-weergave en zeg je waar het bestand staat. Lukt de
   eerste build al op de iPhone, dan mag het ook een schermafbeelding van de Winkel van de iPhone van het familielid zijn (zonder meldingen
   of berichten erop). Zet de afbeelding erbij vóór test 5 van TESTLIJST-ios.md: een product zonder afbeelding blijft op "Missing Metadata",
   en dan vindt de aankoop in TestFlight het product misschien niet.
   Het vak **Review Notes** mag leeg.
8. **Save**. Herhaal voor elk van de acht.
   Je ziet: acht producten met de status **Ready to Submit** (of "Missing Metadata" zolang de schermafbeelding ontbreekt).
   Een product gaat pas naar Apple samen met de eerste versie van de app (stap 46).

**Stap 17b. De twee Plus-abonnementen (Auto-Renewable Subscription).**
1. Klik links **Monetization** > **Subscriptions** en maak een **Subscription Group**: **Reference Name** `Plus`. Bij de lokalisatie van
   de groep: naam `Don't Slice Me! Plus` (Engels en Nederlands).
2. In die groep: **+** voor `plus_month`: Reference Name `plus_month`, Product ID `plus_month`, **Subscription Duration** **1 Month**,
   prijs **€ 2,99** (basisland Belgium), **geen** introductory offer (geen proefperiode, zoals op Android), lokalisaties uit de tabel,
   een schermafbeelding voor de review.
3. Hetzelfde voor `plus_year`: **1 Year**, **€ 19,99**.
4. Zet beide abonnementen op **hetzelfde niveau** in de groep (ze geven hetzelfde; NIET NAGEKEKEN hoe Apple dat toont: "Level 1").
5. **Family Sharing**: laat uit.
   Je ziet: de groep "Plus" met twee abonnementen.

**Stap 18. De leeftijdsclassificatie (Age Rating).**
In **App Information** > **Age Rating** > **Set Up Age Rating** (NIET NAGEKEKEN). Antwoord zo (de vragen kunnen iets anders heten):

| Vraag | Antwoord | Waarom |
|---|---|---|
| Parental Controls / Age Assurance | No | Het spel heeft geen eigen ouderlijk toezicht of leeftijdscontrole. |
| Unrestricted Web Access | No | Er is geen browser in de app; links openen buiten het spel. |
| User-Generated Content | Yes | Spelers kiezen een naam die anderen zien (met filter, melden en blokkeren). |
| Messaging and Chat | No | Er is geen chat en geen vrije tekst tussen spelers. |
| Advertising | Yes | Reclame van Google AdMob. |
| Profanity, horror, alcohol en drugs, seks en naakt, medische onderwerpen | None / No | |
| Cartoon or Fantasy Violence | Infrequent | Een keukenmes snijdt getekend fruit; sap, geen bloed (op Google Play: "cartoongeweld tegen niet-menselijke figuren"). |
| Realistic Violence, Guns or Other Weapons | None | |
| Simulated Gambling, Gambling | None / No | Het Rad van de dag is één gratis draai per dag; je zet niets in. |
| Contests | Frequent | Het Keukentoernooi en de duels lopen elke dag. |
| Loot Boxes | No | Elk product heeft een vaste inhoud. |

Je ziet: Apple berekent een leeftijd (waarschijnlijk 13+, door de wedstrijden). Schrijf ze op en stuur ze me; schrijf die leeftijd nergens
zelf in een tekst.

**Stap 19. App Privacy.**
19a. Klik links **App Privacy**. Bij **Privacy Policy URL**: het adres van het privacybeleid uit `winkelteksten-ios.md` (het blok
     "Fixed fields"; dezelfde pagina als op Google Play). **Save**.
19b. Klik **Get Started** bij de gegevens. "Do you or your third-party partners collect data from this app?": **Yes**.
19c. Vink deze soorten aan, en voor elke soort: **Linked to the user** zoals in de tabel, **Used for tracking: No**, en de doelen uit de
     tabel. Dit is precies wat ook in de app zelf staat (het privacybestand van de iPhone-app).

| Soort (Apple) | Linked to the user | Doelen (Purposes) |
|---|---|---|
| Identifiers > User ID | Yes | App Functionality |
| Identifiers > Device ID | Yes | App Functionality, Third-Party Advertising, Analytics |
| User Content > Gameplay Content | Yes | App Functionality |
| User Content > Other User Content | Yes | App Functionality |
| Purchases > Purchase History | Yes | App Functionality, Analytics |
| Usage Data > Product Interaction | Yes | Third-Party Advertising, Analytics |
| Usage Data > Advertising Data | Yes | Third-Party Advertising, Analytics |
| Location > Coarse Location | Yes | Third-Party Advertising |
| Diagnostics > Performance Data | Yes | Third-Party Advertising, Analytics |
| Diagnostics > Crash Data | No | Analytics |

19d. Bij elke soort vraagt Apple "Do you or your third-party partners use ... for tracking purposes?": altijd **No**. De iPhone-app vraagt
     nooit om je te volgen (geen App Tracking Transparency) en toont alleen niet-gepersonaliseerde reclame.
19e. **Publish**.
     Je ziet: bovenaan "Data Linked to You" en "Data Not Linked to You", en nergens "Data Used to Track You".

**Stap 20. Exportregels (encryptie).** In de app staat `ITSAppUsesNonExemptEncryption` = NO. Apple vraagt het daarom niet bij elke build.
Vraagt Apple het toch: de app gebruikt alleen de gewone versleuteling van iOS (https). Kies **None of the algorithms mentioned above**
(NIET NAGEKEKEN) en stuur me de vraag als je twijfelt.

**Stap 21. Pricing and Availability.** Links **Pricing and Availability**: **Price** **Free** (de app is gratis, de aankopen niet).
**Availability**: alle landen, zoals op Google Play. Zet **iPad**, **Mac (Apple silicon)** en **Apple Vision Pro** uit als Apple dat
vraagt (de app is alleen voor de iPhone; NIET NAGEKEKEN waar die vinkjes staan). **Save**.

**Stap 22. De sleutel voor Codemagic (App Store Connect API).**
22a. Klik bovenaan **Users and Access**, dan **Integrations** > **App Store Connect API** > **Team Keys** (NIET NAGEKEKEN). Moet je eerst
     **Request Access** klikken, doe dat en aanvaard (dat doet alleen de Account Holder: jij).
22b. Klik **Generate API Key** (of de **+**). **Name**: `Codemagic`. **Access**: **App Manager**. **Generate**.
22c. Klik **Download API Key**: ook dit `.p8`-bestand kun je maar één keer downloaden. Zet het in **Documenten\DontSliceMe-sleutels**.
22d. Schrijf de **Key ID** van deze sleutel en de **Issuer ID** (bovenaan de pagina) in je notitie.
     Je ziet: de sleutel "Codemagic" met rol App Manager.

**Stap 23. De sleutel voor RevenueCat (In-App Purchase key).**
23a. In **Users and Access** > **Integrations** > **In-App Purchase** (NIET NAGEKEKEN): **Generate In-App Purchase Key**, naam `RevenueCat`.
23b. **Download** (één keer) naar **Documenten\DontSliceMe-sleutels**. Schrijf de **Key ID** op. De **Issuer ID** is dezelfde als in stap 22.

**Stap 24. Het familielid als tester (TestFlight).**
24a. **Users and Access** > **People** (of **Users**) > **+**.
24b. Typ **zelf** de voornaam, de achternaam en het mailadres van het Apple-account van het familielid (zet die gegevens niet in de chat).
24c. **Role**: **Developer** (een kleine rol die interne TestFlight-builds mag testen; geen verkoopcijfers, geen bank of belastingen). Zet **Access to all apps** uit (NIET NAGEKEKEN) en kies alleen
     **Don't Slice Me!**. Geen andere vinkjes. **Invite**.
24d. Het familielid krijgt een mail van Apple en moet die **binnen 3 dagen** aanvaarden (op de iPhone of op de pc, met het eigen
     Apple-account). Verlopen? Klik bij die persoon **Resend Invitation**.
24e. Klik bij de app op **TestFlight** > **Internal Testing** > **+** (NIET NAGEKEKEN). Groepsnaam: `Familie`. Vink **Enable automatic
     distribution** aan. Voeg het familielid toe (en jezelf mag ook, als je ooit een iPhone wilt gebruiken).
     Je ziet: de groep "Familie" met 1 tester, status "Invited" en later "Accepted".
     Een interne test heeft **geen** keuring van Apple nodig: elke nieuwe build komt vanzelf op die iPhone (90 dagen bruikbaar).

## Deel E. Firebase (de iPhone-app erbij)

Ga naar **console.firebase.google.com** en open het project van Don't Slice Me! (hetzelfde als voor Android).

**Stap 25. De iPhone-app toevoegen.**
25a. Klik bovenaan op het tandwiel > **Project settings** > **General**. Onder **Your apps**: **Add app** en kies het Apple-icoon (**iOS**).
25b. **Apple bundle ID**: `com.dontsliceme.app`. **App nickname**: `Don't Slice Me! iOS`. **App Store ID**: leeg laten (dat kan later).
     **Register app**.
25c. Klik **Download GoogleService-Info.plist**. Zet het bestand in **Documenten\DontSliceMe-sleutels**. De volgende schermen (de
     software toevoegen, de code) sla je over met **Next** en **Continue to console**: dat deel doet Claude in de iPhone-versie.
     Je ziet: onder Your apps staan nu een Android-app en een iOS-app.

**Stap 26. GoogleService-Info.plist omzetten naar één regel tekst (voor Codemagic).**
26a. Open **PowerShell** (Windows-toets, typ `PowerShell`, Enter).
26b. Typ deze regel (pas het pad aan als je map anders heet) en druk Enter:

```powershell
[Convert]::ToBase64String([IO.File]::ReadAllBytes("$env:USERPROFILE\Documents\DontSliceMe-sleutels\GoogleService-Info.plist")) | Set-Clipboard
```

26c. Je ziet: geen melding. De lange regel staat nu op je klembord; je plakt hem in stap 37 in Codemagic. Plak hem nergens anders en
     niet in de chat.

**Stap 27. De pushsleutel bij Firebase.**
27a. **Project settings** > tabblad **Cloud Messaging**. Bij **Apple app configuration** (je iOS-app): **APNs Authentication Key** >
     **Upload**.
27b. Kies het bestand `AuthKey_....p8` van stap 12 (de APNs-sleutel, niet die van stap 22 of 23). Typ de **Key ID** (stap 12) en je
     **Team ID** (stap 5). **Upload**.
     Je ziet: "APNs Authentication Key" met de Key ID erbij.

**Stap 28. De browsersleutel van Firebase nakijken (Google Cloud).**
Het spel gebruikt op de iPhone dezelfde browsersleutel als op Android en het web. Die sleutel mag het adres van de iPhone-app
(`capacitor://localhost`) niet blokkeren.
28a. Ga naar **console.cloud.google.com**, kies bovenaan het project **dont-slice-me** en open **APIs & Services** > **Credentials**.
28b. Klik bij **API Keys** op de sleutel waarvan de waarde begint met `AIzaSyD-cpn` (meestal "Browser key (auto created by Firebase)").
     Zet die sleutel nooit in de chat. (De sleutel uit `GoogleService-Info.plist` is een andere: die komt nooit in het spel.)
28c. Kijk bij **Application restrictions**:
   - staat er **None**: goed, niets te doen;
   - staat er **Websites** (HTTP referrers): voeg twee regels toe naast wat er al staat: `capacitor://localhost` en
     `capacitor://localhost/*`. **Save**. Blijft de iPhone later in test 2 van TESTLIJST-ios.md toch offline (geen vriendencode, de
     naam komt niet op de server), dan blokkeert deze lijst de iPhone-app nog (de fout `auth/requests-from-referer-...-are-blocked`,
     die je op de iPhone zelf niet ziet). Kies dan hier **None** en **Save**, laat de API restrictions staan, en zeg het me;
   - staat er **iOS apps** of **Android apps**: dat werkt niet voor de software in het spel. Kies **None** en **Save**.
28d. Kijk bij **API restrictions**: daar moeten minstens **Identity Toolkit API** en **Token Service API** bij staan (dat is zo als de
     Android-app zich aanmeldt). Verander verder niets.
28e. Zet **App Check** in Firebase niet op afdwingen ("enforce"): de iPhone-app stuurt geen App Check. Twijfel je, stop dan en stuur me een
     schermafbeelding van de sleutel (zonder de waarde zelf).
     Je ziet: Application restrictions **None** of een lijst Websites met `capacitor://localhost`, en de twee API's bij API restrictions.

## Deel F. De server: meldingen voor de iPhone

**Stap 29. De server bijwerken voor de meldingen op de iPhone.**
De server stuurt een melding naar een iPhone in de vorm van Apple. Daarvoor is een kleine aanpassing aan de server nodig. De Android-app
hoeft daarvoor **niet** bijgewerkt te worden, en de duels blijven dezelfde.
29a. Doe dit na stap 27 (de pushsleutel bij Firebase) en **vóór de eerste test van meldingen** op de iPhone (test 7 van TESTLIJST-ios.md).
29b. Wacht op mijn bericht in de chat. Ik controleer eerst of de wereld van de duels dezelfde blijft (de arena-versie **`B1c4802a`**) en
     zeg je dan in welke map de nieuwe server staat. Zonder dat bericht doe je niets.
29c. Druk op de **Windows-toets**, typ `cmd` en druk op **Enter**. Typ `cd ` en dan de map uit mijn bericht (ze eindigt op
     `native\tourney`) en druk op **Enter**.
29d. Typ `firebase deploy --only functions` en druk op **Enter**. Alleen de functies: geen `firestore` en geen `database` erbij.
     Je ziet: na een paar minuten **"Deploy complete!"**. Zie je een rode fout, stop dan en stuur me de laatste regels.
29e. Terugdraaien kan altijd: de oude server negeert het nieuwe veld gewoon. Dat doe je alleen als ik het vraag.

## Deel G. AdMob (reclame op de iPhone)

Ga naar **admob.google.com**.

**Stap 30. De iPhone-app toevoegen.**
30a. **Apps** > **Add app** > platform **iOS**. "Is the app listed on a supported app store?": **No** (hij staat er nog niet in).
30b. **App name**: `Don't Slice Me!`. **Add app**.
30c. Schrijf de **App ID** op (begint met `ca-app-pub-` en heeft een `~`). Die komt in Codemagic (stap 37, `DSM_ADMOB_APP_ID_IOS`) én in
     de app: stuur ze me in de chat (stap 31c). Ze is niet geheim.

**Stap 31. Twee reclameblokken, zoals op Android.**
31a. In de iPhone-app: **Ad units** > **Add ad unit** > **Rewarded**. Naam `iOS Beloning`. **Create ad unit**.
31b. Nog eens: **Interstitial**, naam `iOS Tussenreclame`.
31c. Stuur me in **één bericht** in de chat: de **App ID** van stap 30c en de twee **ad unit-ID's** (ze beginnen met `ca-app-pub-` en
     hebben een `/`; zeg erbij welke de Beloning en welke de Tussenreclame is). Ze zijn niet geheim: ze komen in de app. Ik zet ze in de
     iPhone-versie en bouw opnieuw; jij past zelf geen bestand aan. Zolang ze er niet in staan, stopt de build **ios-release** bij zijn
     controle (stap 38e). De build **ios-smoke** gebruikt altijd de testreclame van Google.
     Op de iPhone vraagt de app altijd niet-gepersonaliseerde reclame en stelt ze nooit de vraag of ze je mag volgen.

**Stap 32. Het toestemmingsbericht (AVG) ook voor de iPhone.**
32a. **Privacy & messaging** > **European regulations** (GDPR; NIET NAGEKEKEN). Open het bericht dat je voor Android maakte en voeg bij
     **Apps** de iPhone-app toe. **Publish**.
32b. Maak **geen** IDFA-bericht (het bericht over App Tracking Transparency): de iPhone-app vraagt nooit om te volgen en toont alleen
     niet-gepersonaliseerde reclame.
     Je ziet: het bericht met twee apps (Android en iOS), status "Published".

**Stap 33. app-ads.txt.** Op je eigen site (de hoofdsite van GitHub Pages, dezelfde als voor Android) staat `app-ads.txt` al. Die geldt ook
voor de iPhone-app: je hoeft er niets aan te veranderen. AdMob leest die site via de **Marketing URL** van de App Store-pagina (stap 41).
Die hoofdsite toont nu nog een foutpagina; zie de opmerking in `winkelteksten-ios.md` (blok "Marketing URL"). Na de goedkeuring koppel je
de app in AdMob aan de App Store (stap 50).

## Deel H. RevenueCat (aankopen)

Ga naar **app.revenuecat.com** en open het project van Don't Slice Me!.

**Stap 34. De iPhone-app toevoegen.**
34a. **Project settings** > **Apps** > **+ New** > **App Store** (NIET NAGEKEKEN). Naam `Don't Slice Me! iOS`. **Bundle ID**:
     `com.dontsliceme.app`.
34b. Bij **In-App Purchase Key Configuration**: upload het `.p8`-bestand van **stap 23**, typ de **Key ID** (stap 23) en de **Issuer ID**
     (stap 22). **Save**.
34c. RevenueCat toont een **public API key** voor de iPhone-app (begint met `appl_`). Die is niet geheim (ze komt in de app): stuur ze me
     in de chat. Ik zet ze in de app en bouw opnieuw. Zolang ze er niet in staat, kun je in **ios-smoke** niets kopen en stopt
     **ios-release** bij zijn controle (stap 38e). Stuur nooit de `.p8` van stap 23 of een sleutel die met `sk_` begint.
34d. RevenueCat toont ook een adres voor **App Store Server Notifications** (NIET NAGEKEKEN). Kopieer het en plak het in App Store Connect >
     de app > **App Information** > **App Store Server Notifications**, bij **Production Server URL** en bij **Sandbox Server URL**, met
     **Version 2**. **Save**.

**Stap 35. De producten en de entitlements.**
35a. **Products** > **+ New** (NIET NAGEKEKEN) en kies de iPhone-app. Voeg de tien product-ID's uit de tabel van stap 16 toe.
35b. **Entitlements**: dezelfde als op Android. Hang aan:
   - `plus`: `plus_month` en `plus_year`;
   - `noads`: `noads`;
   - `fruit_all`: `bundle_all`;
   - `pass` (die lege entitlement): niets. De Fruitpas hangt aan **geen** entitlement en komt nooit terug met "Aankopen herstellen",
     net als op Android.
   De andere producten (sap, hartjes, verdubbelaar, munten) hangen ook aan niets.
35c. Aan de **Offerings** hoef je niets te doen: het spel vraagt de producten op hun naam op (NIET NAGEKEKEN in de RevenueCat-schermen).
     Je ziet: bij de entitlement `plus` vier producten (twee van Android, twee van iOS), bij `noads` twee en bij `fruit_all` twee.

## Deel I. Codemagic (de app bouwen)

**Stap 36. Account, repo, sleutel, certificaat en profiel.**
36a. Ga naar **codemagic.io** en kies **Sign up with GitHub**. Geef Codemagic alleen toegang tot de repo `dont-slice-me`. Kies het gratis
     persoonlijke account (500 minuten per maand op een Mac van Codemagic).
36b. **Add application** > GitHub > de repo `dont-slice-me`. Codemagic leest het bestand `codemagic.yaml` op de branch `ios` (die zet
     Claude pas op GitHub als jij 'ja' zegt; zie stap 38).
36c. **Team integrations** > **Developer Portal** > **Manage keys** > **Add key** (NIET NAGEKEKEN). Naam **precies** `dsm_asc_key`. Typ de
     **Issuer ID** en de **Key ID** van **stap 22** en upload dat `.p8`-bestand. **Save**.
36d. In de instellingen van codemagic.yaml: **Code signing identities** > **iOS certificates** > **Generate certificate**: soort
     **Apple Distribution**, sleutel `dsm_asc_key`, naam `dsm_dist`. Codemagic toont een wachtwoord en laat je het certificaat (.p12)
     **één keer** downloaden: bewaar beide in **Documenten\DontSliceMe-sleutels** (je hebt ze normaal nooit meer nodig).
36e. Terug op **developer.apple.com/account** > **Profiles** > **+** > onder Distribution **App Store Connect** > App ID
     `com.dontsliceme.app` > het certificaat dat Codemagic net maakte > naam `DSM App Store` > **Generate**. (Maak dit profiel pas
     **na** stap 11, met Push Notifications aan; anders mist het de push.)
36f. Terug in Codemagic: **Code signing identities** > **iOS provisioning profiles** > **Fetch profiles** > kies `DSM App Store` > naam
     `dsm_profile`.
     Je ziet: een certificaat en een profiel met een groen vinkje.

**Stap 37. De drie groepen met instellingen.**
In de instellingen van codemagic.yaml > **Environment variables** maak je drie groepen. De namen moeten **precies** zo zijn:

| Groep | Naam van de variabele | Waarde | Secure |
|---|---|---|---|
| `dsm_ios_app` | `APP_STORE_APPLE_ID` | het Apple ID van de app (10 cijfers, stap 13) | uit |
| `dsm_ios_firebase` | `IOS_GOOGLE_SERVICE_INFO_PLIST_B64` | de lange regel van stap 26 (plakken met Ctrl+V) | **aan** |
| `dsm_ios_admob` | `DSM_ADMOB_APP_ID_IOS` | de AdMob App ID van de iPhone-app (stap 30) | uit |

Maak **alle drie** de groepen, ook als je eerst alleen ios-smoke bouwt: ios-smoke gebruikt `dsm_ios_app` en `dsm_ios_firebase`,
ios-release alle drie. De waarde in `dsm_ios_admob` moet precies dezelfde App ID zijn als die je me stuurde in stap 31c: ios-release kijkt
dat na.
Je ziet: drie groepen, elk met één variabele. Ontbreekt er later een groep of een waarde, dan start of stopt de build met een foutmelding:
stuur me die.

**Stap 38. De eerste build: ios-smoke.**
38a. Zeg in de chat **'ja'** als ik de branch `ios` op GitHub mag zetten. Dat vraag ik pas als het Apple ID (stap 13e), de AdMob-nummers
     (stap 31c) en de RevenueCat-sleutel (stap 34c) in de app staan. Ik meld het als hij er staat.
38b. In Codemagic: **Start new build** > branch **ios** > workflow **ios-smoke**. **Start**.
38c. Wacht 20 tot 30 minuten.
     Je ziet: alle stappen groen, van **Check the tools** tot **Check the IPA**, en op het einde "Publishing" naar App Store Connect. In de
     stap **GoogleService-Info.plist from the secret** staat "this build has push"; in de stap **Release guard** staat "no release checks"
     (dat is goed bij ios-smoke). Is een stap rood? Stuur me de naam van die stap en de laatste regels van zijn log (zonder sleutels; die
     staan er normaal niet in).
38d. **ios-smoke** is een testbuild: hij toont alleen testreclame van Google, en Apple krijgt hem als "alleen voor interne test", zodat hij
     nooit naar de keuring kan. Hij komt vanzelf in **TestFlight** bij de groep "Familie" (stap 24e, automatic distribution), na 10 tot 30
     minuten verwerking bij Apple.
38e. Later bouw je **ios-release** op dezelfde manier (workflow **ios-release**): echte reclame, en meldingen zijn verplicht. Deze build
     kijkt eerst na of de app klaar is: de stappen **AdMob app id for this build** en **Release guard** stoppen de build als de App ID in
     `dsm_ios_admob` ontbreekt, de testcode van Google of de code van de Android-app is, of niet dezelfde is als in de app, en als de
     RevenueCat-sleutel of de AdMob-nummers nog niet in de app staan.
     Je ziet: in **Release guard** de regel "release guard OK", en in **Check the IPA** "push ON" en "IPA check OK". Stopt de build
     eerder, stuur me de naam van de stap en de laatste regels: meestal vul ik iets in en bouw ik opnieuw. Die build stuur je naar de
     keuring (stap 46). Elke build kost ongeveer 20 tot 30 van je 500 gratis minuten per maand.

## Deel J. De privacy- en voorwaardenpagina live zetten

De app en App Store Connect verwijzen naar je privacybeleid en je spelregels op **GitHub Pages**. Die pagina's moeten de iPhone-app
noemen **voor** de app openbaar wordt (Apple kijkt ze na). De nieuwe teksten zijn klaar, in het Nederlands en het Engels: in het
privacybeleid punt 10a "De iPhone-app (iOS)", een zin in punt 9 (de iPhone-app laadt alleen de lettertypes van Google; de
Firebase-software zit in de app zelf) en een paar woorden in punt 10 en 14; in de spelregels de iPhone-app bij **5. Aankopen**.

**Stap 39. De pagina's op main.**
39a. Zeg in de chat **'ja'** als ik de twee pagina's op main mag zetten. Ik doe dan met `patch-docs-ios.py --pages` (en de datum van die
     dag) de nieuwe teksten in `privacy.html` en `voorwaarden.html` op main, en zet main pas op GitHub na jouw 'ja'.
39b. Wacht 2 tot 5 minuten. Open op je telefoon het privacybeleid (het adres uit `winkelteksten-ios.md`).
     Je ziet: bovenaan de datum van vandaag, en tussen punt 10 en punt 11 een stuk **"10a. De iPhone-app (iOS)"**. In de spelregels staat
     bij **5. Aankopen** een regel die begint met "In de iPhone-app betaal je ...".
Doe dit vóór stap 46 (de inzending).

## Deel K. Testen op de iPhone (TestFlight)

**Stap 40. De TestFlight-test.** Volg **TESTLIJST-ios.md** (in dezelfde map als deze lijst): eerst deel A met de build **ios-smoke**,
daarna deel B met **ios-release**. Op de iPhone van het familielid: de gratis app **TestFlight** uit de App Store, de uitnodiging van
Apple openen en **Install**. Aankopen in TestFlight zijn gratis (Apple's "sandbox"): er wordt nooit echt betaald.
Stuur me de ingevulde lijst. Wat niet ok is, maak ik eerst; dan komt er een nieuwe build en test je dat stuk opnieuw.

## Deel L. De winkelpagina en de inzending bij Apple

**Stap 41. De teksten.** In App Store Connect > de app > **App Store** > de versie **0.43.0** (iOS App): plak de blokken uit
`winkelteksten-ios.md` (map `tools/ios44/store-ios`), in het Engels (de hoofdtaal) en het Nederlands: Name, Subtitle, Promotional Text,
Description, Keywords, Support URL, Marketing URL, Copyright. Licence agreement: laat de **standaardovereenkomst van Apple** staan.

**Stap 42. De schermafbeeldingen (8 per maat, per taal).**
Ze staan in de map **`G:\DontSliceMe-work\S\ios44\store-ios\final`**. Gebruik alleen de bestanden die eindigen op `.png` en beginnen met
`ios-`; de bestanden `.json` en `sheet-...png` zijn voor mij, niet voor Apple.

| Vak in App Store Connect (NIET NAGEKEKEN hoe het heet) | Engels (English (U.S.)) | Nederlands (Dutch) |
|---|---|---|
| **iPhone 6.9" Display** (1320 x 2868) | `ios-1320x2868-1-en.png` tot en met `ios-1320x2868-8-en.png` | `ios-1320x2868-1-nl.png` tot en met `ios-1320x2868-8-nl.png` |
| **iPhone 6.3" Display** (1206 x 2622) | `ios-1206x2622-1-en.png` tot en met `ios-1206x2622-8-en.png` | `ios-1206x2622-1-nl.png` tot en met `ios-1206x2622-8-nl.png` |

42a. Kies bovenaan rechts de taal (eerst **English (U.S.)**), scrol naar **Previews and Screenshots** en sleep de 8 bestanden van die taal
     en die maat in het vak, in de volgorde van hun nummer: 1 eerst, 8 laatst. Daarna de andere maat, daarna **Dutch** met de `-nl`-bestanden.
42b. Weigert Apple een bestand (verkeerde maat)? Stop dan en stuur me de melding en de naam van het bestand.
     Je ziet: per taal en per maat 8 afbeeldingen, in de volgorde 1 tot 8.

**Stap 43. De video (App Preview).** In dezelfde map `final` staan `preview-886x1920-en.mp4` (voor **English (U.S.)**) en
`preview-886x1920-nl.mp4` (voor **Dutch**), elk 29,5 seconden. Sleep elke video in het vak voor de video bij **iPhone 6.9" Display**, in
zijn eigen taal, vóór de schermafbeeldingen. Apple verwerkt een video een tijdje; de tekst "Processing" is normaal. Een video is niet
verplicht: weigert Apple hem, laat hem dan weg en stuur me de melding.

**Stap 44. App Review Information.**
44a. **Sign-In Information**: vink **Sign-in required** uit (het spel heeft geen login).
44b. **Contact Information**: je voornaam, achternaam, telefoonnummer en dont.slice.me@gmail.com (je typt ze zelf; Apple toont ze niet
     publiek).
44c. **Notes**: plak deze tekst (Engels):

```text
Don't Slice Me! needs no account or login: the game signs in anonymously at its first start. Choose any player name when the game asks.

Purchases: tap Shop (Winkel) in the bottom bar. The tabs Offers, Items and Juice list every product: Plus (monthly and yearly
auto-renewable subscription), Ad-free, All-in-one fruit, juice pots, 5 hearts, the juice doubler and 5 minigame coins. The Fruit Pass
(a non-renewing subscription for the current calendar month) is under Today > Fruit Pass. "Restore purchases" is in the Shop.

Duels: Play > Duels > "Find an opponent" pairs you with another player who is searching right now. If nobody is searching, the game
starts a practice duel after 3 minutes against a practice opponent (the recording of a real round, or "The Chef", a bot), so a duel can
always be finished alone. Without internet the same button says "Practice duel against The Chef". Live duels with a friend need a
second player and are optional.

Account deletion: tap the gear (Settings and help) > "Delete account". Privacy policy and terms are linked there too.

Ads: Google AdMob, non-personalised only. The app does not track and never shows the App Tracking Transparency prompt. Rewarded videos
play only when the player taps a button.

Notifications are optional: the game asks in its own card first, then iOS asks for permission.
The game starts in English (in Dutch on a device set to Dutch or to Belgium / the Netherlands); the gear > "Language" switches it.
```

44d. **Attachment**: niets.

**Stap 45. De build en de producten kiezen.**
45a. Bij **Build**: klik **+** en kies de laatste **ios-release**-build (nooit een ios-smoke-build: die kan Apple niet keuren).
45b. Bij **In-App Purchases and Subscriptions**: vink alle tien producten aan (de eerste keer moeten ze mee met de app).
45c. **Version Release**: kies **Manually release this version** (dan beslis jij wanneer ze uitkomt, na stap 49).
     Je ziet: geen rode meldingen meer op de pagina van de versie.

**Stap 46. Inzenden.** Klik **Add for Review** en daarna **Submit for Review** (NIET NAGEKEKEN). Dat doe jij, nooit Claude.
Je ziet: status **Waiting for Review**, later **In Review**. De helft van de apps is binnen een dag nagekeken, bijna alle binnen twee dagen.

**Stap 47. Als Apple de app weigert.** Reken op 1 of 2 weigeringen bij een eerste app: dat is normaal.
47a. Apple mailt; in App Store Connect staat de reden bij **App Review** (het **Resolution Center**; NIET NAGEKEKEN) met een nummer zoals
     "Guideline 2.1" of "Guideline 3.1.2".
47b. Kopieer de **hele tekst** van Apple en stuur hem me. Antwoord Apple nog niet en verander niets.
47c. Ik zeg je wat het is en wat we doen:
   - is het een fout in de app (iets crasht, een knop werkt niet, iets ontbreekt): ik maak een nieuwe versie, jij bouwt **ios-release**,
     kiest die nieuwe build bij de versie (stap 45a) en klikt opnieuw **Submit for Review**;
   - is het een vraag of een misverstand (bijvoorbeeld "hoe test ik een duel?"): ik schrijf een antwoord in het Engels, jij plakt het bij
     **Reply to App Review** (NIET NAGEKEKEN);
   - is het iets in de teksten of de schermafbeeldingen: je past dat aan in App Store Connect (geen nieuwe build nodig) en zendt opnieuw in.
47d. Veel voorkomende redenen bij een eerste app: een product zonder schermafbeelding, de abonnementsuitleg of de link naar de
     voorwaarden mist (3.1.2), "Aankopen herstellen" niet gevonden (3.1.1), het woord Android of Google Play in een tekst (2.3.10), een
     crash bij de keurder (2.1), of "te weinig een app" (4.2). We lossen ze een voor een op.

## Deel M. Na de goedkeuring

**Stap 48. Goedgekeurd.** Je krijgt een mail; de status wordt **Pending Developer Release**.

**Stap 49. Uitbrengen.** Controleer eerst:
- de pagina's van deel J staan online (stap 39b);
- de Android-app in Google Play en de iPhone-app hebben **dezelfde arena-versie** `B1c4802a` (ik bevestig het je, uit de bouw van beide).
Klik dan **Release This Version**. Na een paar uur staat de app in de App Store.
Je ziet: in de App Store op de iPhone: Don't Slice Me! met jouw naam als verkoper.

**Stap 50. AdMob koppelen.** In AdMob > de iPhone-app > **App settings** > **Link to app store** (NIET NAGEKEKEN): zoek Don't Slice Me! in de
App Store en koppel. AdMob kijkt daarna `app-ads.txt` na (tot een dag).

**Stap 51. Duels tussen de iPhone en Android.** Doe deel C van **TESTLIJST-ios.md** met de iPhone-app uit de App Store en je eigen
Android-telefoon. Stuur me de resultaten.

**Stap 52. Altijd dezelfde arena-versie in beide winkels.** Een duel tussen een iPhone en een Android-telefoon werkt alleen eerlijk als
beide apps dezelfde arena hebben (nu `B1c4802a`). Breng daarom nooit een update uit die de arena verandert in de ene winkel zonder dezelfde
update in de andere winkel. Ik zeg het je bij elke uitrol: "arena blijft gelijk" of "breng beide tegelijk uit".

**Stap 53. Terugbetalingen en vragen van spelers.** Een speler die geld terug wil voor een aankoop op de iPhone, vraagt het aan Apple op
**reportaproblem.apple.com**; jij kunt zelf niets terugbetalen. Opzeggen van Plus gaat in de Instellingen van de iPhone (tik op je naam,
dan Abonnementen). Andere vragen komen zoals nu op dont.slice.me@gmail.com.

**Stap 54. Na een jaar.** Apple vraagt elk jaar opnieuw 99 dollar voor het Developer Program. Stopt dat, dan verdwijnt de app uit de App
Store. Zet de verlenging in je agenda.
