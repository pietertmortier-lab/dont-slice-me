# Don't Slice Me! - het stappenplan naar Google Play (28 december 2026, v0.32.11 tot en met v0.43.3 uitgebracht in je repo; **de nieuwste stappen: "Wat jij moet doen bij v0.43.3"**; v0.43.0 (versionCode 20) is de productieversie: sinds 10 december op Google Play in de EU, de EER, het Verenigd Koninkrijk en Zwitserland; v0.43.2 is de eerste update en bevat v0.43.1, die nooit apart online ging: eerst `firebase deploy --only functions` (de server wordt versie 41), geen `npm install`, de app als versionCode 21, eerst je interne test, dan dezelfde release naar productie, 100 procent; v0.33.0 is nooit uitgebracht, die zit in v0.33.1)

Dit is het enige actuele stappenplan. Het vervangt de versie van 23 oktober (v0.24.2). Elke stap is één handeling;
onder de stap staat wat je dan ziet. Stappen met **[GEDAAN]** zijn al klaar (stand 13 november 2026, 's nachts; de delen
over v0.32.12 zijn van 15 november).
Wat met **NIET NAGEKEKEN** gemarkeerd staat, kon Claude niet zelf controleren.
Wat al gedaan is, staat in deel 0 hieronder. Claude houdt daarnaast een volledig overzicht bij (niet in deze
repository) en leest dat eerst, voor hij je iets vraagt. Log bij Google altijd in met het spelaccount `dont.slice.me@gmail.com` (in Play Console is dat `/u/2/` in het
adres; Google Cloud-links openen anders met je persoonlijke account).

Wat erbij hoort, in deze repository:
- `PLAY-FORMULIEREN.md`: alle formulieren van Play Console, met de antwoorden.
- `store/winkelteksten.md`: titel, korte en lange beschrijving (NL en EN) en "Wat is er nieuw".
- `store/producten-play.md`: de producten met ID, prijs en soort.
- `PLAY-CONSOLE-v0.32.12.md`: wat je in Play Console doet bij v0.32.12 (de drie ticketproducten op inactief).
- `PLAY-CONSOLE-v0.32.15.md`: wat je in Play Console doet bij v0.32.15 (de namen van de twee sappotten, de verdubbelaar op € 1,99).
- `promo/screens/v0.36-1-nl.png` ... `v0.36-8-nl.png` en `v0.36-1-en.png` ... `v0.36-8-en.png`: de schermafbeeldingen van v0.36.
- `promo/feature-graphic-nl.png` en `-en.png` en de promofilms `promo/dont-slice-me-promo-30s-nl.mp4` en `-en.mp4`: opnieuw gemaakt met v0.36.
- `native/`: de Android-schil (Capacitor 8) met je AdMob-codes, `native/README.md` voor de technische details,
  `native/assets/` (icoon en startscherm) en `native/.gitignore` (houdt bouwbestanden en sleutels uit GitHub).

Bronnen bij de regels van Google (opgezocht op 10 november 2026):
- "Meet Google Play's target API level requirement" (developer.android.com): sinds 31 augustus 2026 moeten nieuwe
  apps en updates **Android 16 (API 36)** targetten; uitstel kon tot 1 november 2026.
- "Support 16 KB page sizes" (developer.android.com): updates zonder 16 KB-ondersteuning worden vanaf
  **1 februari 2027** geweigerd.
- "App testing requirements for new personal developer accounts" (Play Console Help 14151465, gelezen via
  zoekresultaten): een persoonlijk account van na 13 november 2023 heeft een gesloten test nodig met **minstens 12
  testers die 14 dagen onafgebroken ingeschreven zijn**, voor je productie mag aanvragen.
- De hulppagina's op support.google.com kon ik niet rechtstreeks openen; waar een knop anders heet, kies wat
  hetzelfde betekent.

---

## 0. Stand van zaken

| Dienst | Gedaan | Nog te doen |
|---|---|---|
| Google Play Console | persoonlijk account "Don't Slice Me!" (eigenaar dont.slice.me@gmail.com); identiteit geverifieerd (26 oktober); handelaarsstatus Handelaar en telefoonnummer geverifieerd (10 november); app "Don't Slice Me!" aangemaakt als Game, kosteloos, pakketnaam `com.dontsliceme.app`, standaardtaal Engels (VS) en-US, voorwaarden Play App Signing aanvaard (10 november); formulier Advertenties ingevuld (10 november); de andere formulieren van App-content ingevuld (11 november, 's nachts); winkelvermelding Engels met Nederlandse vertaling (11 november); interne test met de lijst "intern" (8 testers): 0.32.7 (versionCode 1, 11 november), 0.32.8 (2, 11 november) en **0.32.10 (versionCode 4, 12 november, "Beschikbaar voor interne testers")**; betalingsprofiel gekoppeld, 11 eenmalige producten en 2 abonnementen actief (12 november, deel G); serviceaccount van RevenueCat met accountrechten (12 november, deel G); realtime meldingen (RTDN) aan (12 november, deel G) | de regel onder FAIR PLAY / EERLIJK SPELEN in de winkelbeschrijving (v0.32.9, zie hieronder); bij v0.32.11 de beschrijving van `hearts_5` (zie hieronder); bij v0.32.12 `tickets_5`, `tickets_15` en `weekpass` op inactief, pas als v0.32.12 in de test staat (zie hieronder); formulier Advertentie-ID (verscheen nog niet, NIET NAGEKEKEN of het er nu staat); gesloten test (deel F); productie (deel H); op 9 december gedaan: App-content nagekeken (11 formulieren, doelgroep 13-15, 16-17 en 18+, PEGI 3, "Advertenties": ja), tags en contactadres, de 8 eenmalige producten actief, licentietesters, accountgroep en servicekosten van 15 procent; nog open: de testbetaling van je bank; productie: zie "Wat jij moet doen bij v0.43 (productie)"; op 10 december: 20 (0.43.0) in de interne test getest (alle 11 testen ok) en naar productie gestuurd (32 landen, volledige uitrol, beheerd publiceren uit), op 10 december goedgekeurd, de app staat in de Play Store; daarna: zie "Wat jij moet doen bij v0.43.2 (bevat v0.43.1)" |
| Licentietests (Play Console, alle apps > Instellingen > Licentietests) | nieuwe lijst **"licentietesters"** (jij en je vriendin) aangevinkt; de lijst "intern" (8 testers) **niet** meer aangevinkt (13 november). Alleen wie in een aangevinkte lijst staat, koopt met de testkaart en betaalt niet echt | niets. Let op: de andere interne testers betalen nu **echt** als ze iets kopen. Je eerste echte verkoop kan dus al in de test komen; `PLAY-FORMULIEREN.md`, deel 9, raadt aan om voor de eerste echte verkoop met je boekhouder te praten |
| Google Cloud (voor RevenueCat) | organisatie `dont-slice-me-org`; project hernoemd naar **"Don't Slice Me!"** (het project-ID staat in je Google Cloud-console); API's aan: Google Play Android Developer API, Google Play Developer Reporting API, Cloud Pub/Sub API; serviceaccount `revenuecat@...` (het volledige adres staat in je Google Cloud-console) met de rollen **Pub/Sub Admin** en **Monitoring Viewer**; JSON-sleutel gemaakt en in RevenueCat gezet (12 november). Over de organisatieregel: de regel `iam.disableServiceAccountKeyCreation` verbood een sleutel. Je gaf jezelf de rol Organization Policy Administrator, zette de regel tijdelijk uit voor alleen dit project, maakte de sleutel, en zette de regel daarna terug op "overnemen van bovenliggend" (inherit) | niets. Bewaar het JSON-bestand buiten GitHub en stuur het naar niemand. Dit is een **ander** project dan het Firebase-project `dont-slice-me`: deze sleutel werkt **niet** voor de twee hulpscripts (zie hieronder) |
| Firebase | project `dont-slice-me`, web-app, anonieme login, Firestore, Blaze en Google Cloud betaald account (9 november), regels en functies uitgerold (9 november, alle functies), opruimregel `ghosts` actief (9 november), geheim `LIVEDUEL_VAPID` en live duel (10 november); Realtime Database in België (11 november); server, Firestore-regels en Realtime Database-regels van v0.32.10 uitgerold (12 november, `firebase deploy --only functions,firestore,database`; dat dekt ook de server van v0.32.9) | sleutel voor de twee hulpscripts en, optioneel, de TTL-regel (zie "Wat jij nog moet doen voor v0.32.9" hieronder); bij v0.33.2: één `firebase deploy` (de server, de regel voor het proeven, de meldingen en de herstelling van het live duel) en de Android-app toevoegen voor `google-services.json` (pushmeldingen in de app), zie "Wat jij moet doen bij v0.33.2"; bij v0.33.3: `firebase deploy --only functions` (de reclameteller), zie "Wat jij moet doen bij v0.33.3"; bij v0.36: eerst `firebase deploy --only functions,firestore,database` (de server, de regels en de indexen voor het willekeurig duel, de trofeeën en het seintje), zie "Wat jij moet doen bij v0.36"; bij v0.37: eerst dezelfde `firebase deploy --only functions,firestore,database` en de controle (de server zegt `v: 38` en `pz1`), zie "Wat jij moet doen bij v0.37"; bij v0.37.1: geen nieuwe server, zie "Wat jij moet doen bij v0.37.1"; bij v0.38: eerst dezelfde `firebase deploy --only functions,firestore,database` (met één nieuwe index voor de Meesterlijst) en de controle (de server zegt `v: 39` en `mr1`), zie "Wat jij moet doen bij v0.38"; bij v0.38.1: geen nieuwe server (alleen de controle, de server blijft `v: 39`), zie "Wat jij moet doen bij v0.38.1"; bij v0.38.2: eerst één `firebase deploy --only functions,firestore,database` (geen nieuwe index), dan de controle `v: 40` (met `pz1` en `mr1`), pas dan de app, zie "Wat jij moet doen bij v0.38.2"; bij v0.41: de `firebase deploy` van v0.38.2 is nog niet gebeurd; die doe je eerst (geen nieuwe index), dan de controle `v: 40` (met `pz1` en `mr1`), pas dan de app; v0.39, v0.40 en v0.41 veranderen niets aan de server, zie "Wat jij moet doen bij v0.41 (bevat v0.38.2, v0.39 en v0.40)"; bij v0.42: geen `firebase deploy` (de server blijft versie 40, zoals bij v0.39, v0.40 en v0.41), alleen de controle `v: 40` (met `pz1` en `mr1`), zie "Wat jij moet doen bij v0.42"; bij v0.43: geen `firebase deploy` (de server blijft versie 40, zoals bij v0.39 tot en met v0.42), zie "Wat jij moet doen bij v0.43 (productie)"; bij v0.43.2 (bevat v0.43.1): eerst `firebase deploy --only functions` (de server wordt versie 41: de telling van terugkomende spelers; de regels veranderen niet), dan de controle `v: 41` (met `pz1` en `mr1`), pas dan de app, zie "Wat jij moet doen bij v0.43.2 (bevat v0.43.1)" |
| AdMob | account en betalingsprofiel geverifieerd, account goedgekeurd, app met twee blokken (Beloning, Tussenreclame), AVG-toestemmingsbericht gepubliceerd, je telefoon "GSM Pieter" als testapparaat (5 november); de echte codes staan in `native/bridge.js` en `capacitor.config.json` en zitten in de app (sinds 0.32.7) | belastinggegevens, inhoudsclassificatie PG, app-ads.txt, later koppelen aan Google Play, eventueel "Alternatieve toestemmingsverzameling" (deel B); op 9 december gedaan: inhoudsclassificatie **G** (de productieversie vraagt ook G), bemiddeling alleen "AdMob (standaard)", het blok Tussenreclame nagekeken, het toestemmingsbericht op Gepubliceerd, `app-ads.txt` online, testapparaat "GSM Pieter" nagekeken; na de goedkeuring van de productie: koppelen aan Google Play (v0.43 stap 8, gedaan op 11 december) en `app-ads.txt` "Geautoriseerd" (v0.43 stap 12, ongeveer een week na de koppeling) |
| RevenueCat | project, Google Play-app, public key in `bridge.js`, entitlements `plus`, `noads`, `pass` (23 oktober); JSON van het serviceaccount geüpload: **Valid credentials**; 9 producten geïmporteerd (`bundle_all` non-consumable, de andere consumable) naast de bestaande `noads` (non-consumable, aan `noads`) en `pass`; `plus_month:monthly` en `plus_year:yearly` aan `plus`; `pass` losgekoppeld van entitlement `pass` (de entitlement blijft, leeg); `don_t_slice_me_pro` is weg; Google-ontwikkelaarsmeldingen gekoppeld (testmelding ontvangen); 2 testaankopen `sap_3000` gelukt, zichtbaar bij Customers > Sandbox (12-13 november, deel G) | testaankoop Reclamevrij en "Aankopen herstellen" (deel G, stap 11). De Fruitpas per seizoen is beslist (15 november, keuze 2A): `pass` blijft aan geen entitlement hangen; niets te doen; op 9 december: de sleutel van het serviceaccount geldig, de meldingen van Google verbonden, en de entitlement `fruit_all` met `bundle_all` eraan (vanaf v0.43 komt Alles-in-één terug met "Aankopen herstellen") |
| Pc | Node v24.21.0, npm, Git, firebase-tools 15.35.0, Android Studio met SDK en emulator "Medium Phone API 37.0", jbr-17 met het Norton-certificaat (23 oktober); je repo staat in `C:\Users\piete\dont-slice-me`; Capacitor 8-project, upload-sleutel (`C:\Users\piete\sleutels\dontsliceme-upload.jks`) en ondertekende bundels gebouwd (11-12 november, laatste versionCode 4) | bij elke nieuwe versie: `git pull`, `npm run sync`, `versionCode` +1 (v0.32.11 wordt versionCode 5, v0.32.12 versionCode 6, v0.32.13 versionCode 7, v0.32.14 versionCode 8, v0.32.15 versionCode 9, v0.32.16 versionCode 10; sla je v0.32.12 over, dan wordt v0.32.13 toch versionCode 7; sla je v0.32.12 of v0.32.13 over, dan wordt v0.32.14 toch versionCode 8; sla je v0.32.12, v0.32.13 of v0.32.14 over, dan wordt v0.32.15 toch versionCode 9; sla je een of meer van v0.32.12 tot en met v0.32.15 over, dan wordt v0.32.16 toch versionCode 10; v0.33.1 wordt versionCode 11, ook als je een of meer van v0.32.12 tot en met v0.32.16 oversloeg (v0.33.0 kwam nooit uit en kreeg geen versionCode); v0.33.2 wordt versionCode 12, ook als je v0.33.1 oversloeg; v0.33.3 wordt versionCode 13, ook als je v0.33.2 oversloeg; v0.36 wordt je laatst geüploade versionCode + 1: versionCode 14 als je v0.33.3 als 13 uploadde, en 13 als v0.33.3 nooit in Play Console kwam; v0.37 wordt je laatst geüploade versionCode + 1: versionCode 15 als je v0.36 als 14 uploadde; v0.37.1 werd versionCode 15 (0.37.1), want v0.37.0 kwam nooit in Play Console; v0.38 wordt je laatst geüploade versionCode + 1: versionCode 16 als v0.37.1 als 15 je laatste upload was; v0.38.1 wordt versionCode 17, want v0.38.0 ging op als 16; v0.38.2 wordt versionCode 18, want v0.38.1 ging op als 17; v0.41 ging op als 18 (0.41.0), v0.42 als 19 (0.42.0) en v0.43 als 20 (0.43.0); v0.43.2 ging op als 21, v0.43.3 wordt versionCode 22) |
| GitHub | repo `dont-slice-me` met Pages (testlink), privacybeleid online (laatste versie met v0.32.10) | later de repo `pietertmortier-lab.github.io` voor app-ads.txt (deel B, stap 8); op 9 december gedaan: de repo van je eigen site met `app-ads.txt` staat online, en in Play Console is die site je **Website**; bij v0.43.2 (bevat v0.43.1): de webpagina wordt openbaar (`APP_PUBLIC`: het kaartje over de app zegt niet meer dat de app in de test is), zie "Wat jij moet doen bij v0.43.2 (bevat v0.43.1)" |

### Wat Claude nog in het spel moet herstellen (jij hoeft hier niets voor te doen)

Voor de **eerste interne test**:
1. **[GEDAAN in v0.32.7 en v0.32.12]** De knop "Koop de Fruitpas · € 4,99" op het Fruitpas-tabblad en de knop "Laatste
   stempel · € 0,49" gaven in de app hun inhoud gratis. De Fruitpas loopt via Google Play (v0.32.7); de stempel voor geld
   is helemaal weg (v0.32.12, keuze 4A).
2. De winkel zegt in de app "Alle aankopen zijn een simulatie". Dat moet weg.
3. Een link naar het privacybeleid in Instellingen/Hulp (Google eist dat).
4. De deellinks wijzen in de app naar `localhost`. (De nieuwe brug lost dit al op bij het delen.)
5. Reclamevrij en Plus: de winkel belooft "geen filmpjes meer, je krijgt de beloning meteen". In de app speelde toch
   een video. De nieuwe brug slaat de video nu over (getest); in het spel zelf komt dezelfde controle in `ADS.show`,
   met een eigen test.
6. Engelse versie: getallen met punt en komma zoals in het Engels (25.4 s, 12,840) en DIAMANT/GOUD/ZILVER vertaald
   (DIAMOND/GOLD/SILVER). Daarna maakt Claude de Engelse schermafbeeldingen opnieuw. Tot dan tonen `en-1` ... `en-6`
   nog "25,4 s", "12.840" en "DIAMANT". Omdat je standaardtaal Engels is, zijn dat de beelden van je hoofdvermelding.

Voor de **gesloten test** (je testers zijn echte mensen in de EU en betalen echt):
7. **[GEDAAN in v0.32.9]** Een knop "Account verwijderen" in Instellingen, met een bevestiging, en de serveractie die alles van die speler
   wist (profiel, opslag, vrienden, duels, scores, meldingsadressen, live duels). Plus een klein script voor Claude
   om verzoeken per mail uit te voeren. Google eist een manier die in de app begint; zonder deze knop alleen de
   interne test.
8. Een knop "Privacy en advertenties" in Instellingen (toestemming wijzigen of intrekken), zichtbaar als Google dat
   vraagt. De brug heeft hem al klaar (`FV_NATIVE.privacyOptions()`).
9. **[GEDAAN in v0.32.9]** Plus: voor de aankoop de tekst "Plus: € 2,99 per maand (of € 19,99 per jaar), verlengt automatisch tot je opzegt.
   Opzeggen: Google Play > Betalingen en abonnementen > Abonnementen", met de prijs van Google Play. Is Plus actief,
   dan geen knoppen "+1 maand / +1 jaar" meer maar "Beheren in Google Play". "Opzeggen" gaat naar Google Play, en
   Plus leest de echte status van Google (`FV_NATIVE.plusStatus()`).
10. **[GEDAAN in v0.32.9]** (jouw keuze: alle fruit lenen) Eerlijke duels: in de openbare duels en de duels van 24 uur krijgen beide spelers hetzelfde fruit (zoals in het
    live duel), of de fruittrucs staan uit. `bundle_all` geeft alleen fruit tot je eigen level. Zie
    `store/producten-play.md`, deel C.
11. **[GEDAAN in v0.32.9]** Spelersnamen: een filter op ongepaste namen (NL en EN) op de server, een knop "Meld deze naam" bij schimmen,
    zoekresultaten en verzoeken, een knop "Blokkeer", en `voorwaarden.html` (NL en EN) met de regels voor namen,
    gelinkt in Instellingen, bij Hulp, bij Plus en bij het kiezen van een naam (niet in de winkelvermelding: dat hoeft niet).
    Google eist dat voor inhoud die spelers zelf maken.

Wat jij nog moet doen voor v0.32.9 (stand 13 november):
- **[GEDAAN, 12 november, samen met v0.32.10]** Server en regels online zetten, **voor** de nieuwe app bij testers komt:
  `cd native/tourney`, dan `firebase deploy --only functions,firestore`. Je deed meteen de uitrol van v0.32.10
  (`firebase deploy --only functions,firestore,database`); die bevat ook alles van v0.32.9.
- **[GEDAAN, 12 november, als v0.32.10]** De app bouwen: in `native` eerst `npm install` (nieuwe plugin voor
  uitnodigingen via Google Play), dan `npm run sync`. v0.32.9 zelf hoefde niet meer apart in de test: je zette meteen
  **v0.32.10 (versionCode 4, versionName "0.32.10")** in de interne test ("Beschikbaar voor interne testers"). Of
  versionCode 3 (0.32.9) ooit geüpload werd: NIET NAGEKEKEN, en het maakt niet uit: de volgende versie wordt versionCode 5.
  Alles over de uitnodigingen staat ook in `native/UITNODIGEN-VIA-GOOGLE-PLAY.md`.
- **[NOG TE DOEN]** Eén keer een sleutel voor de twee hulpscripts (verwijderverzoeken per mail en meldingen van namen).
  Let op: de JSON-sleutel die je op 12 november voor RevenueCat maakte, is een **andere** sleutel (ander project, andere
  rechten); gebruik die hier niet. Je hebt een sleutel van het Firebase-project `dont-slice-me` nodig: Firebase-console
  > Projectinstellingen > Serviceaccounts > **Nieuwe privésleutel genereren**. Bewaar het `.json`-bestand buiten GitHub,
  bijvoorbeeld `C:\sleutels\dont-slice-me-admin.json`, en stuur het naar niemand. Daarna: druk op de **Windows-toets**, typ `powershell` en druk op **Enter**; typ
  `cd C:\Users\piete\dont-slice-me\native\tourney` en druk op **Enter**; typ `npm install` en druk op **Enter**. Typ dan:
  - `$env:GOOGLE_APPLICATION_CREDENTIALS="C:\sleutels\dont-slice-me-admin.json"`
  - `node tools/delete-player.cjs <vriendencode>` (proefdraai: er wordt niets gewist), daarna met `--yes` erachter
    om echt te wissen. Mail de speler daarna dat alles weg is.
  - `node tools/reports.cjs list` (open meldingen van namen); `node tools/reports.cjs approve <wie> --yes` (de naam is
    in orde), `rename <wie> --yes` (verbergen en om een nieuwe naam vragen), `clear <wie> --yes` (meldingen weg).
    Zonder `--yes` verandert er niets. **Elke week:** `node tools/reports.cjs list` (open meldingen en verborgen namen;
    spelers krijgen "Bedankt! We kijken het na." als ze melden, dus kijk ook echt).
- **[NOG TE DOEN, optioneel]** Eén keer: `gcloud firestore fields ttls update expireAt --collection-group=devices --enable-ttl --project=dont-slice-me`
  (de kleine merktekens van verwijderde accounts verdwijnen dan na 2 dagen; zonder blijven ze staan, er staat niets
  persoonlijks in). Voor zover Claude weet nog niet gedaan (NIET NAGEKEKEN).
- Play Console:
  - **[GEDAAN, 12 november]** De beschrijving van `bundle_all`: je maakte het product meteen met de nieuwe tekst uit
    `store/producten-play.md` (deel E, punt 4).
  - **[NOG TE DOEN]** De winkelvermelding (Engels en Nederlands) bestond al. Zet er nu de nieuwe regel van v0.32.9 bij,
    onder FAIR PLAY (Engels) en EERLIJK SPELEN (Nederlands); v0.32.10 staat in de test, dus het mag nu. De regels staan
    in `store/winkelteksten.md`:
    - EN: "In duels only skill counts: everyone may borrow any of the 20 classic fruits, and fruit bonuses do not count there."
    - NL: "In duels telt alleen hoe goed je speelt: iedereen mag elk van de 20 gewone fruitsoorten lenen, en fruitbonussen tellen daar niet."
  - Het veld Website laat je leeg.
  - **[NIET NAGEKEKEN]** Gegevensveiligheid: zie PLAY-FORMULIEREN.md, deel 8 (Aankoopgeschiedenis kreeg een zin bij).
- Testen: TESTLIJST-v0.32.9.md is vervangen door TESTLIJST-v0.32.10.md (en straks TESTLIJST-v0.32.11.md en TESTLIJST-v0.32.12.md).

Wat jij moet doen bij v0.32.11 (uitgebracht in je repo op 15 november; dit zijn de stappen van die release, doe ze vóór v0.32.12):
- **Eerst de server**, voor de nieuwe app bij testers komt: `cd native\tourney`, dan
  `firebase deploy --only functions,firestore,database`. Wacht tot er "Deploy complete!" staat. De nieuwe regels van de
  Realtime Database en de nieuwe functie horen bij elkaar; oudere apps blijven gewoon werken.
- Dan de app: in `native` eerst `npm run sync` (er zit een nieuwe `native/bridge.js` in, voor de reclame; zonder sync
  blijft de oude in de app). De app wordt **versionCode 5**, versionName "0.32.11".
- Play Console: verander de beschrijving van `hearts_5`, want vanaf v0.32.11 mogen gekochte hartjes boven je maximum
  gaan (niets wordt nog sap). **Inkomsten genereren** > **Producten** > **Eenmalige producten** > `hearts_5` >
  beschrijving vervangen > **Opslaan**. Doe dit pas als v0.32.11 in de test staat (zie `store/producten-play.md`, deel E, punt 5):
  - EN: `5 hearts at once, also above your maximum.`
  - NL: `5 hartjes meteen, ook boven je maximum.`

Wat jij moet doen bij v0.32.12 (jouw keuzes "1A, 2A, 3A, 4A" van 15 november; nog niet uitgebracht, komt na v0.32.11 en
voor de gesloten test):
- Geen server: v0.32.12 verandert niets aan de functies of regels van Firebase. Geen `firebase deploy`.
- De app: in `native` eerst `npm run sync` (er zit een nieuwe `native/bridge.js` in: hij leest een aankoop die later
  binnenkomt). De app wordt **versionCode 6**, versionName "0.32.12". Zet hem in de interne test zoals altijd (deel E,
  stap 4, 6, 7 en 8), met de releaseopmerkingen voor v0.32.12 uit `store/winkelteksten.md`.
- Pas als v0.32.12 in de interne test staat en je zelf hebt bijgewerkt: zet in Play Console `tickets_5`, `tickets_15` en
  `weekpass` op **inactief** (de stappen staan in `PLAY-CONSOLE-v0.32.12.md`). Niet eerder: een oudere versie toont de
  knoppen nog, en die doen dan niets meer. Niet verwijderen.
- In RevenueCat hoeft niets.
- Testen: `TESTLIJST-v0.32.12.md`.
Wat er in het spel verandert: toernooitickets zijn nergens meer te koop (geen pakketten, geen Weekpas, geen ticket voor sap
of na een filmpje, geen extra ticket met Plus); iedereen krijgt elke dag 10 gratis tickets; bewaarde tickets worden één keer
1.000 sap per stuk, een lopende Weekpas 9.000 sap (het fragment van zondag komt nog); een aankoop van een ticketproduct die
nog binnenkomt, wordt sap. De Fruitpas toont "geldt tot 30 november, nog 17 dagen" en is niet te koop in de laatste 3 dagen
van de maand; "Aankopen herstellen" zegt alleen nog "Plus of Reclamevrij". Van de fruitmanden blijft alleen Alles-in-één.

Wat jij moet doen bij v0.32.13 (16 november; bevat v0.32.12, dus je mag v0.32.12 overslaan en meteen v0.32.13 uploaden):
- Staat v0.32.11 nog niet in de interne test? Zet die er dan eerst in ("Wat jij moet doen bij v0.32.11" hierboven en `TESTLIJST-v0.32.11.md`).
- Eerst, nog op v0.32.11 en vóór je iets nieuws uploadt: `TESTLIJST-v0.32.12.md`, stap 0, en `PLAY-CONSOLE-v0.32.12.md`, stap 0.
- Geen server: v0.32.13 verandert niets aan de functies of regels van Firebase. Geen `firebase deploy`.
- De app: in `native` eerst `npm run sync`. De app wordt **versionCode 7**, versionName "0.32.13". Zet hem in de interne test
  zoals altijd (deel E, stap 4, 6, 7 en 8), met de releaseopmerkingen voor v0.32.13 uit `store/winkelteksten.md`.
- Daarna gelden de stappen van `PLAY-CONSOLE-v0.32.12.md` (vanaf stap 3) voor deze upload: lees daar "0.32.13" waar "0.32.12" staat.
- Testen: `TESTLIJST-v0.32.13.md` (de stappen staan er één voor één in).
Wat er in het spel verandert: in een live vriendenduel zie je je tegenspeler zoals die zichzelf ziet (meloenhelften, krimpen,
bonussen, het sap en de stukken bij een snee); tik je op een fruit, dan opent een venster met de uitleg en de koopknop; het
Level Complete-deuntje begint nooit meer opnieuw (in het Mes van de dag een pling per level, het hele deuntje op 20, 30, 40, ...).
Het privacybeleid zegt dat het live beeld ook toont hoe je fruit eruitziet.

Wat jij moet doen bij v0.32.14 (16 november; bevat v0.32.13 en v0.32.12, dus je mag die overslaan en meteen v0.32.14 uploaden):
- Staat v0.32.11 nog niet in de interne test? Zet die er dan eerst in ("Wat jij moet doen bij v0.32.11" hierboven en `TESTLIJST-v0.32.11.md`).
- Sla je v0.32.13 over? Dan gelden `TESTLIJST-v0.32.13.md` stap 0 (alleen als je telefoon nog v0.32.11 heeft, vóór je iets nieuws uploadt) en stap 14 (de drie
  ticketproducten op inactief, pas nadat je zelf bijwerkte) nog altijd, als je ze nog niet deed.
- Geen server: v0.32.14 verandert niets aan de functies of regels van Firebase. Geen `firebase deploy`.
- De app: in `native` eerst `npm run sync`. De app wordt **versionCode 8**, versionName "0.32.14". Zet hem in de interne test
  zoals altijd (deel E, stap 4, 6, 7 en 8), met de releaseopmerkingen voor v0.32.14 uit `store/winkelteksten.md`.
- Testen: `TESTLIJST-v0.32.14.md` (de stappen staan er één voor één in; deel 4 vraagt welke zwaarte je wilt).
Wat er in het spel verandert: in het Mes van de dag telt de levelbalk klontjes (gewoon 1, goud 2; 5 per level plus 1 per 10 levels),
er vallen iets meer klontjes, na een level is er maar een halve seconde rust en de messen worden de hele poging sneller (na ongeveer
45 seconden ook twee tegelijk), en de prijs voor level 100 kan daar niet meer. Je sap per klontje blijft even hoog. Niets nieuws in
het bewaarde spel; het privacybeleid blijft zoals in v0.32.13.

Wat jij moet doen bij v0.32.15 (16 november; bevat v0.32.14, v0.32.13 en v0.32.12, dus je mag die overslaan en meteen v0.32.15 uploaden):
- Staat v0.32.11 nog niet in de interne test? Zet die er dan eerst in ("Wat jij moet doen bij v0.32.11" hierboven en `TESTLIJST-v0.32.11.md`).
- Sla je v0.32.13 over? Dan gelden `TESTLIJST-v0.32.13.md` stap 0 (alleen als je telefoon nog v0.32.11 heeft, vóór je iets nieuws uploadt) en stap 14 (de drie
  ticketproducten op inactief, pas nadat je zelf bijwerkte) nog altijd, als je ze nog niet deed.
- Geen server: v0.32.15 verandert niets aan de functies of regels van Firebase. Geen `firebase deploy`.
- De app: `git pull`, dan in `native` `npm run sync` (`index.html` is veranderd). De app wordt **versionCode 9**, versionName "0.32.15".
  Zet hem in de interne test zoals altijd (deel E, stap 4, 6, 7 en 8), met de releaseopmerkingen voor v0.32.15 uit `store/winkelteksten.md`.
- Pas **daarna** (en nadat je zelf bijwerkte): in Play Console de nieuwe namen van `sap_3000` en `sap_10000` en de prijs € 1,99 van
  `doubler_1h` (`PLAY-CONSOLE-v0.32.15.md`). In RevenueCat hoeft niets.
- Testen: `TESTLIJST-v0.32.15.md` (de stappen staan er één voor één in).
Wat er in het spel verandert: hartjes, startboosts, het Reeksschild en de sapverdubbelaar met sap kosten één keer per ronde van 30
levels wat meer sap (je hoogste level telt; level 1-30 blijft hetzelfde); de twee sappotten heten Kleine en Grote sappot en geven meer
sap op hogere levels; de verdubbelaar met geld kost € 1,99; wie al op level 31 of hoger zat, ziet één keer een uitlegkaartje; de
bonusrun van de Jacht op de Gouden Vork gebruikt geen klaargezette startboost meer. Wat je al had, blijft. Niets nieuws in het
bewaarde spel; het privacybeleid en de voorwaarden blijven zoals ze waren.

Wat jij moet doen bij v0.32.16 (16 november; bevat v0.32.15, v0.32.14, v0.32.13 en v0.32.12, dus je uploadt alleen v0.32.16):
- Staat v0.32.11 nog niet in de interne test? Zet die er dan eerst in ("Wat jij moet doen bij v0.32.11" hierboven en `TESTLIJST-v0.32.11.md`).
- Sla je v0.32.13 over? Dan gelden `TESTLIJST-v0.32.13.md` stap 0 (alleen als je telefoon nog v0.32.11 heeft, vóór je iets nieuws uploadt) en stap 14 (de drie
  ticketproducten op inactief, pas nadat je zelf bijwerkte) nog altijd, als je ze nog niet deed.
- Geen server: v0.32.16 verandert niets aan de functies of regels van Firebase. Geen `firebase deploy`.
- De app: `git pull`, dan in `native` `npm run sync` (`index.html` is veranderd). De app wordt **versionCode 10**, versionName "0.32.16".
  Zet hem in de interne test zoals altijd (deel E, stap 4, 6, 7 en 8), met de releaseopmerkingen voor v0.32.16 uit `store/winkelteksten.md`.
- Deed je de stappen van `PLAY-CONSOLE-v0.32.15.md` nog niet (de namen van `sap_3000` en `sap_10000`, `doubler_1h` op € 1,99)? Doe ze
  dan **na** deze upload en nadat je zelf bijwerkte. In RevenueCat hoeft niets.
- Testen: `TESTLIJST-v0.32.16.md` (de stappen staan er één voor één in).
Wat er in het spel verandert: speel je in het Engels, dan zijn ook de woordjes tijdens het spel Engels ("Split in two!", "Segment lost!",
"One cherry down!", "Shrunk!", "Seed planted" ...), ook bij het fruit van je vriend in het live duel; vanaf level 151 zegt de prijsregel
"Prijsniveau: het hoogste (level 151 en hoger)" in plaats van "ronde 6 en verder" (geen prijs veranderd); de lange regel in de levelbanner
op level 151 en 181 raakt de randen van het scherm niet meer. Niets nieuws in het bewaarde spel; het privacybeleid en de voorwaarden
blijven zoals ze waren.

Wat jij moet doen bij v0.33.1 (17 november; één versie met alles samen: de Eetzaal "De deur" (v0.33.0, nooit apart uitgebracht), De brigade
en de verbeteringen van deze week; bevat v0.32.16, v0.32.15, v0.32.14, v0.32.13 en v0.32.12, dus je uploadt alleen v0.33.1):
- Staat v0.32.11 nog niet in de interne test? Zet die er dan eerst in ("Wat jij moet doen bij v0.32.11" hierboven en `TESTLIJST-v0.32.11.md`).
- Sla je v0.32.13 over? Dan gelden `TESTLIJST-v0.32.13.md` stap 0 (alleen als je telefoon nog v0.32.11 heeft, vóór je iets nieuws uploadt) en stap 14 (de drie
  ticketproducten op inactief, pas nadat je zelf bijwerkte) nog altijd, als je ze nog niet deed.
- Geen server: v0.33.1 verandert niets aan de functies of regels van Firebase (`native/tourney` is niet veranderd). Geen `firebase deploy`.
- De app: `git pull`, dan in `native` `npm run sync` (`index.html` en `native/package.json` zijn veranderd). De app wordt **versionCode 11**, versionName "0.33.1".
  Zet hem in de interne test zoals altijd (deel E, stap 4, 6, 7 en 8), met de releaseopmerkingen voor v0.33.1 uit `store/winkelteksten.md`.
- Werk daarna **allebei je telefoons** (S26+ en OnePlus 5) bij naar 0.33.1, vóór je een live duel test. Kijk bij het tandwiel: "Versie v0.33.1".
- Deed je de stappen van `PLAY-CONSOLE-v0.32.15.md` nog niet (de namen van `sap_3000` en `sap_10000`, `doubler_1h` op € 1,99)? Doe ze
  dan **na** deze upload en nadat je zelf bijwerkte. In RevenueCat hoeft niets: v0.33.1 heeft geen nieuw product.
- Testen: `TESTLIJST-v0.33.1.md` (korte tests van een paar minuten, met per test "ok / niet ok").
Wat er in het spel verandert: de Eetzaal achter je keuken (vanaf level 100 een deur, open met level 120, een volle keuken en 60.000 sap;
Menukaart, gasten, pluimen, Commis en Chef de partie met De Bar en de koperen keuken) en De brigade (Souschef, Chef, Chef-kok en
Sterrenchef met huisspecialiteit, zilveren en gouden keuken, Chefspecial, snijplank, extra hartjesplek en sterren zonder einde; vorken
alleen nog in de Jacht-bonusrun); geen dubbele reclame meer bij 0 hartjes; in het live duel begint je fruit met zijn schil en haalt je
vriend na een wifi-hapering meteen weer in; de prijsteksten zeggen "tot level 151"; het scherm blijft aan tijdens het spelen; de duels
heten Schimduel, Uitdaging (24 u) en Live duel; onder "Live duel" staat de knop "Daag een vriend uit · naar Vrienden". Jouw keuze A
blijft: een sappot kan het sap van een rang betalen, nooit het level of de pluimen. Oude spellen laden gewoon; nieuw in het bewaarde
spel zijn alleen de gegevens van de Eetzaal. Het privacybeleid en de voorwaarden blijven zoals ze waren.

Wat jij moet doen bij v0.33.2 (18 november; Duels onder Spelen, de bonusrun, geen reclame op Ander fruit bij 0 hartjes, de
Weekkeuring, alle meldingen en het live duel na "Nog een keer"; bevat v0.33.1 en ouder, dus je uploadt alleen v0.33.2). Deze keer
is er **één `firebase deploy`** en zet je **één keer** het bestand `google-services.json` in de app. Doe de stappen in deze volgorde;
elke stap is één handeling.
- De `firebase deploy` brengt nu ook de herstelling van het live duel naar de server. Mislukt hij, dan werkt de app toch, maar zonder
  proeven en zonder meldingen van vrienden; het live duel wacht dan na **Klaar** 4 tot 10 seconden, en na een duel waarin jullie
  allebei de app afsloten, wacht de eerste uitnodiging een paar minuten (een kaart in de game zegt waarom). Stuur me dan wat er in
  het opdrachtvenster staat.
- Wat nog openstaat van vroeger, geldt nog: de stappen van `PLAY-CONSOLE-v0.32.15.md` (de namen van `sap_3000` en `sap_10000`,
  `doubler_1h` op € 1,99) als je die nog niet deed, en stap 0 en 14 van `TESTLIJST-v0.32.13.md` als je v0.32.13 oversloeg.
- In RevenueCat hoeft niets: v0.33.2 heeft geen nieuw product.

Deel 1, de server (eerst; de oude app 0.33.1 werkt gewoon met de nieuwe server):
1. Druk op de **Windows-toets**, typ `cmd` en druk op **Enter**. Typ `cd C:\Users\piete\dont-slice-me` en druk op **Enter**. Typ `git pull` en druk op **Enter**.
2. Typ `cd C:\Users\piete\dont-slice-me\native\tourney` en druk op **Enter**.
3. Typ `firebase deploy --only functions,firestore:rules` en druk op Enter. (`npm install` is hier niet nodig: de server kreeg
   geen nieuwe onderdelen. Zegt `firebase` toch dat er een module ontbreekt, typ dan eerst `npm install` en daarna deze stap
   opnieuw.)
   Je ziet onder meer dat de functie `tourney` bijgewerkt wordt (daarin zitten ook het proeven, de meldingen en de herstelling van
   het live duel) en dat er een nieuwe functie `pnWeek` bijkomt (de toernooimeldingen in de browser), en op het einde "Deploy
   complete!". De regels van de Realtime Database en de indexen blijven zoals ze waren; daarom staan ze niet in de lijst.

Deel 2, het bestand `google-services.json` (één keer; zonder dit bestand werkt de app ook, maar zonder meldingen van vrienden):
4. Open https://console.firebase.google.com en log in met `dont.slice.me@gmail.com`. Klik op het project **dont-slice-me**.
5. Klik links bovenaan op het tandwiel naast **Projectoverzicht** en dan op **Projectinstellingen**.
6. Blijf op het tabblad **Algemeen** en scrol naar **Je apps**. Klik op **App toevoegen** en dan op het **Android**-icoon.
7. Typ bij **Android-pakketnaam** `com.dontsliceme.app`. Bij **App-bijnaam** mag je `Don't Slice Me Android` typen. Laat het veld
   voor SHA-1 leeg. Klik **App registreren**.
8. Klik **google-services.json downloaden**. Het bestand komt in je map Downloads.
9. Klik **Volgende**, nog eens **Volgende** en dan **Doorgaan naar console**. (De stappen over de Firebase SDK hoef je niet te
   doen: dat zit al in de app.)
10. Verplaats `google-services.json` uit Downloads naar `C:\Users\piete\dont-slice-me\native\android\app\`. De naam moet precies
    `google-services.json` zijn (niet `google-services (1).json`). Het bestand blijft buiten GitHub: `native/.gitignore` zorgt
    daarvoor.

Deel 3, geen exacte wekkers (één keer; de herinneringen komen niet op de minuut juist, dus de toestemming "Wekkers en
herinneringen" hoort niet in de app):
11. Open `C:\Users\piete\dont-slice-me\native\android\app\src\main\AndroidManifest.xml` in Kladblok.
12. Zoek de regel die begint met `<manifest`. Staat daar nog geen `xmlns:tools`, zet dan net na `<manifest` een spatie en
    `xmlns:tools="http://schemas.android.com/tools"`.
13. Zet vlak boven de laatste regel (`</manifest>`) deze regel:
    `<uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" tools:node="remove" />`
14. Bewaar het bestand. (Hetzelfde staat in `native/README.md`, "Geen exacte wekkers in AndroidManifest.xml".)

Deel 4, de app bouwen:
15. Typ in het zwarte venster `cd C:\Users\piete\dont-slice-me\native` en druk op **Enter**. Je bent nu in de map `native`.
16. Typ `npm install` en druk op Enter. Wacht tot het klaar is. (Dit haalt de nieuwe meldingsmodule
    `@capacitor/local-notifications` 8.3.1.)
17. Typ `npm run sync` en druk op Enter. Wacht tot het klaar is. Je ziet `app push (FCM): ON` en
    `exact alarms (SCHEDULE_EXACT_ALARM): removed`.
    - Staat er `app push (FCM): OFF`? Dan staat `google-services.json` niet op de juiste plek of met de verkeerde naam (stap 10),
      of het is het bestand van een app met een andere pakketnaam dan `com.dontsliceme.app` (stap 7). De reden staat achter OFF.
    - Staat er `NOT removed` of `WARNING`? Kijk dan stap 12 en 13 na.
18. Open Android Studio. Open `app` > `build.gradle` (Module :app).
19. Zet daar **`versionCode 12`** en **`versionName "0.33.2"`**. (Ook als je oudere versies oversloeg: 12.)
20. Kijk in hetzelfde bestand helemaal onderaan: daar staat een blok met `com.google.gms.google-services` (Capacitor zette
    dat er zelf in; het wordt alleen gebruikt als `google-services.json` er is). Staat het er niet, bouw dan niet verder en stuur
    me een bericht.
21. Klik bovenaan op **Sync Now** als die balk verschijnt.
22. **Build** > **Generate Signed App Bundle or APK** > kies **Android App Bundle** > **Next**.
23. Typ je wachtwoord (dezelfde sleutel als altijd) > **Next**.
24. Kies **release** > **Create**. Je ziet rechtsonder "Generate Signed Bundle: ... successfully".

Deel 5, uploaden naar de interne test:
25. Play Console (log in met `dont.slice.me@gmail.com`): **Testen en releasen** > **Testen** > **Interne test** > **Nieuwe release
    maken**.
26. Sleep `native\android\app\release\app-release.aab` naar **App-bundels**. Je ziet: "12 (0.33.2)".
27. Releaseopmerkingen: vervang alles in het vak door het blok "Voor v0.33.2 in de interne test" uit `store/winkelteksten.md` (van
    `<nl-NL>` tot en met `</en-US>`).
28. **Volgende** > **Opslaan en publiceren**. Wacht tot er "Beschikbaar voor interne testers" staat.

Deel 6, Gegevensveiligheid in Play Console (er komt geen nieuw vinkje bij):
29. Open in Play Console de pagina **App-content** (de link staat bovenaan `PLAY-FORMULIEREN.md`) en klik op
    **Gegevensveiligheid**.
30. Vergelijk met `PLAY-FORMULIEREN.md`, deel 8.2. Kijk vooral naar twee rijen: **Apparaat- of andere ID's** (verzameld, gedeeld,
    verplicht, doelen Advertenties of marketing, Analyse, Fraudepreventie en App-functionaliteit) en **App-interacties**
    (verzameld, gedeeld, verplicht, doelen App-functionaliteit, Advertenties of marketing, Analyse en Fraudepreventie).
31. Staat alles zo? Dan verander je niets en verstuur je niets. Staat er iets anders, zet het zoals in de tabel, klik
    **Opslaan** en verstuur het in het **Publicatieoverzicht**. De link naar het privacybeleid blijft dezelfde.

Deel 7, je telefoons:
32. Werk **allebei je telefoons** (S26+ en OnePlus 5) bij naar 0.33.2 via de Play Store. Kijk bij het tandwiel: "Versie v0.33.2".
33. Testen: `TESTLIJST-v0.33.2.md` (korte tests van een paar minuten, met per test "ok / niet ok").
Start je de gesloten test met v0.33.2, volg dan deel F; in stap 8 kies je "12 (0.33.2)" en de releaseopmerkingen van v0.33.2.
Wat er in het spel verandert: Duels staat onder Spelen (Levels · Dagmes · Duels · Toernooi · Seizoen; onder Vrienden staan Vrienden
en Rivalen); de bonusrun van de Jacht telt alleen voor het toernooi en na een bonusrun staat er "Nog een bonusrun · 1 ticket" of
"Terug naar Toernooi", zonder Verder met een filmpje en zonder grote balk "LEVEL ..."; geen reclame meer op Ander fruit bij 0
hartjes; de Weekkeuring van Chef Ada in je Eetzaal (borden, met "+1 bord" als een bord meetelt, drie oordelen, effecten de volgende
week in gewone pogingen) en proeven bij vrienden; alle meldingen zoals je koos (1A, 2A, 3A, 4A, 5A, 6A, 7B); het live duel heeft ook
na snel "Nog een keer" live beeld, en na het afsluiten van beide apps doet de knop **Live duel** nooit meer niets. Het privacybeleid
is bijgewerkt (punt 5, 6a, 6b, 13 en 14). Oude spellen laden gewoon.

Wat jij moet doen bij v0.33.3 (30 november; de vier fouten die je testers meldden, de reclameteller en twee kleine stappen die Play
Console vroeg; bevat v0.33.2 en ouder, dus je uploadt alleen v0.33.3). Deze keer is er **één `firebase deploy`** (alleen de functies)
en zet je **één keer** een regel in `AndroidManifest.xml`. Doe de stappen in deze volgorde; elke stap is één handeling.
- De `firebase deploy` brengt de reclameteller naar de server. De volgorde is vrij: een app op de oude server bewaart de aantallen en
  stuurt ze zodra de server bijgewerkt is. Doe hem het liefst eerst, vóór je testers de nieuwe app krijgen. Mislukt hij, stuur me dan
  wat er in het opdrachtvenster staat; de app werkt toch.
- Deed je de stappen van v0.33.2 nog niet (de `firebase deploy`, `google-services.json`, de regel voor exacte wekkers en `npm install`)?
  Doe ze dan eerst ("Wat jij moet doen bij v0.33.2" hierboven). Wat nog openstaat van vroeger, geldt ook nog.
- In RevenueCat hoeft niets: v0.33.3 heeft geen nieuw product. `npm install` is niet nodig: er is geen nieuwe module.

Deel 1, de server (de reclameteller):
1. Druk op de **Windows-toets**, typ `cmd` en druk op **Enter**. Typ `cd C:\Users\piete\dont-slice-me` en druk op **Enter**. Typ `git pull` en druk op **Enter**.
2. Typ `cd C:\Users\piete\dont-slice-me\native\tourney` en druk op **Enter**.
3. Typ `firebase deploy --only functions` en druk op Enter.
   Je ziet onder meer dat de functie `tourney` bijgewerkt wordt, en op het einde "Deploy complete!". De regels van Firestore en de
   Realtime Database en de indexen blijven zoals ze waren; daarom staan ze niet in de lijst.

Deel 2, tablets en computers (één keer; Play Console waarschuwde over `android.hardware.screen.portrait`):
4. Open `C:\Users\piete\dont-slice-me\native\android\app\src\main\AndroidManifest.xml` in Kladblok.
5. Zet vlak boven de laatste regel (`</manifest>`) deze regel:
   `<uses-feature android:name="android.hardware.screen.portrait" android:required="false" />`
6. Bewaar het bestand. (Hetzelfde staat in `native/README.md`, "Tablets en computers".)

Deel 3, de app bouwen:
7. Typ in het zwarte venster `cd C:\Users\piete\dont-slice-me\native` en druk op **Enter**. Je bent nu in de map `native`.
8. Typ `npm run sync` en druk op Enter. Wacht tot het klaar is. Je ziet `large screens (screen.portrait optional): ON`, en zoals
   vorige keer `app push (FCM): ON` en `exact alarms (SCHEDULE_EXACT_ALARM): removed`.
   - Staat er `large screens (screen.portrait optional): OFF`? Kijk dan stap 5 na: de regel moet er precies zo staan, met
     `android:required="false"`. De sync gaat toch gewoon verder; doe stap 8 opnieuw nadat je de regel verbeterd hebt.
   - Dezelfde sync neemt vanzelf mee dat de klok en de Android-knoppen licht zijn op de nieuwe donkere stroken (in
     `capacitor.config.json`). Daarvoor hoef je niets te doen.
9. Open Android Studio. Open `app` > `build.gradle` (Module :app).
10. Zet daar **`versionCode 13`** en **`versionName "0.33.3"`**. (Ook als je oudere versies oversloeg: 13.)
11. Klik bovenaan op **Sync Now** als die balk verschijnt.
12. **Build** > **Generate Signed App Bundle or APK** > kies **Android App Bundle** > **Next**.
13. Typ je wachtwoord (dezelfde sleutel als altijd) > **Next**.
14. Kies **release** > **Create**. Je ziet rechtsonder "Generate Signed Bundle: ... successfully".

Deel 4, uploaden naar de interne test:
15. Play Console (log in met `dont.slice.me@gmail.com`): **Testen en releasen** > **Testen** > **Interne test** > **Nieuwe release
    maken**.
16. Sleep `native\android\app\release\app-release.aab` naar **App-bundels**. Je ziet: "13 (0.33.3)".
17. Releaseopmerkingen: vervang alles in het vak door het blok "Voor v0.33.3" uit `store/winkelteksten.md` (van `<nl-NL>` tot en met
    `</en-US>`).
18. **Volgende** > **Opslaan en publiceren**. Wacht tot er "Beschikbaar voor interne testers" staat.

Deel 5, Gegevensveiligheid: "Zoekgeschiedenis in de app" (één keer; zoeken op spelersnaam bij Vrienden). Je verstuurt dit nog niet:
dat gebeurt in deel 6, samen met de nieuwe versie, in één keer.
19. Open in Play Console de pagina **App-content** (de link staat bovenaan `PLAY-FORMULIEREN.md`).
20. Klik bij **Gegevensveiligheid** op **Beheren**.
21. Klik **Volgende** tot je de lijst met soorten gegevens ziet.
22. Open **App-activiteit** en vink **Zoekgeschiedenis in de app** aan. Laat de andere vinkjes zoals ze zijn.
23. Klik **Volgende**. Klik in de lijst op **Zoekgeschiedenis in de app**.
24. Verzameld of gedeeld: vink alleen **Verzameld** aan.
25. Tijdelijk verwerkt: kies **Ja**.
26. Verplicht of optioneel: kies **Gebruikers kunnen kiezen of deze gegevens worden verzameld** (optioneel).
27. Waarom verzameld: vink alleen **App-functionaliteit** aan.
28. Klik **Opslaan**.
29. Klik **Volgende** tot **Opslaan** en klik **Opslaan**. (Meer uitleg: `PLAY-FORMULIEREN.md`, deel 8.3. De reclameteller verandert
    niets aan dit formulier.)

Deel 6, dezelfde versie naar de gesloten test (je 12 testers):
30. **Testen** > **Gesloten test** > bij "Gesloten test - Alpha" **Track beheren**.
31. Tab **Releases** > **Nieuwe release maken**.
32. Klik **Toevoegen uit bibliotheek**, kies **13 (0.33.3)** en klik **Toevoegen aan release** (of de knop die hetzelfde betekent).
33. Releaseopmerkingen: vervang alles in het vak door hetzelfde blok "Voor v0.33.3" uit `store/winkelteksten.md`.
34. Klik **Volgende**.
35. Klik **Opslaan**.
36. Open het **Publicatieoverzicht** (links in het menu). Daar staan je wijzigingen klaar: de release van de gesloten test en de
    Gegevensveiligheid van deel 5.
37. Klik **Wijzigingen ter beoordeling sturen**. Je ziet: "In beoordeling". Na de controle door Google (meestal een paar uur)
    krijgen je testers de update in de Play Store. Je testers blijven ingeschreven: de telling van 14 dagen loopt gewoon door.

Deel 7, je telefoons:
38. Werk **allebei je telefoons** (S26+ en OnePlus 5) bij naar 0.33.3 via de Play Store. Kijk bij het tandwiel: "Versie v0.33.3".
39. Testen: `TESTLIJST-v0.33.3.md` (korte tests van een paar minuten, met per test "ok / niet ok").
Wat er in het spel verandert: een tweede vinger of je handpalm pakt het fruit niet meer af terwijl je duim stuurt (ook niet bij de
hoek van een balk zoals Krimp); kersen, klontjes en bonussen van een minigame komen onder de balken, en wat toch onder een balk ligt,
zie je erbovenop; lange teksten zoals die van Honingpot passen in hun balk (op twee regels); in de app eindigt het speelveld boven de
Android-knoppen en begint het onder de klok, met effen donkere stroken (ook in de menu's), en het fruit komt er nooit in; de app telt
hoeveel reclame ze echt toonde (stats.html, vakje Reclame). Het privacybeleid zegt dat in punt 11 (de datum bovenaan is 30 november
2026). Oude spellen laden gewoon; er is niets nieuws in het bewaarde spel.

Wat jij moet doen bij v0.36 (1 december 2026; keukengangen, uitleg, de keuken die meegroeit, tussenspellen met sterren,
willekeurige duels met trofee, uitdagingen tijdens het spelen, meteen vriendschapsverzoeken en de nieuwe reclameregels; bevat v0.33.3
en ouder, dus je uploadt alleen v0.36). **Herschreven op 3 december 2026**, zoals je vroeg: bij elke stap staan nu de exacte
toetsen en commando's. De stappen zelf zijn dezelfde; wat je al deed, doe je niet opnieuw. Deze keer is er **één `firebase deploy`**,
en die doe je **eerst**: de nieuwe app heeft de nieuwe server nodig voor het willekeurig duel, de trofeeën, de uitdagingen tijdens het
spelen en de vriendschapsverzoeken die meteen komen. Je zet niets in `AndroidManifest.xml` en `npm install` is niet nodig (geen nieuwe
module). Doe de stappen in deze volgorde.
- Deed je de stappen van v0.33.3 nog niet (de `firebase deploy`, de regel voor tablets, `npm run sync`, versionCode 13)? Doe dan
  eerst "Wat jij moet doen bij v0.33.3" hierboven. Wat nog openstaat van vroeger, geldt ook nog.
- In RevenueCat en bij de producten in Play Console hoeft niets: v0.36 heeft geen nieuw product en verandert geen prijs.
- Mislukt de `firebase deploy`? Upload de app dan nog niet en stuur me wat er in het zwarte venster staat.
- "Het zwarte venster" is het opdrachtvenster van Windows. Sluit je het tussendoor, open het dan opnieuw zoals in stap 1a en 1b.

Deel 1, de server (eerst; de apps 0.33.x van je testers blijven werken):
1a. Druk op de **Windows-toets**, typ `cmd` en druk op **Enter**.
    Je ziet: een zwart venster met een knipperend streepje.
1b. Typ `cd C:\Users\piete\dont-slice-me` en druk op **Enter**.
    Je ziet: vooraan de regel staat nu `C:\Users\piete\dont-slice-me>`.
1c. Typ `git pull` en druk op **Enter**.
    Je ziet: een lijst met bestanden en op het einde iets als "files changed" (of "Already up to date." als je het al deed).
2. Typ `cd C:\Users\piete\dont-slice-me\native\tourney` en druk op **Enter**.
   Je ziet: vooraan de regel staat `C:\Users\piete\dont-slice-me\native\tourney>`.
3. Typ `firebase deploy --only functions,firestore,database` en druk op **Enter**.
   Je ziet onder meer dat de functie `tourney` bijgewerkt wordt, dat de regels van Firestore en van de Realtime Database
   bijgewerkt worden, en op het einde "Deploy complete!".
   - Deze keer gaan de regels en de indexen **mee**: Firestore krijgt de regels voor de wachtrij van het willekeurig duel en de
     trofeeën, de Realtime Database de regel voor het seintje (`in`), en `firestore.indexes.json` de opruimregel `rqwait.expireAt`
     (de wachtrij ruimt zichzelf op). De opruimregels die er al waren (ghosts, ldinv, ldlobby, live, ldpush) staan ook in dat
     bestand en blijven dus.
   - Vraagt `firebase` of hij opruimregels of indexen mag **verwijderen** ("delete"), typ dan **N** en druk op **Enter**. Dat kan
     als je vroeger zelf de regel voor `devices` met `gcloud` zette: die staat niet in het bestand, maar moet blijven.
   - Duurt het bouwen van een index een paar minuten? Dat is normaal. Wacht tot de console de indexen als klaar toont.
4. Kijk of de oude app nog werkt (je telefoons hebben nog 0.33.3): open de app op de S26+, open **Vrienden** en speel één
   **schimduel** (Spelen > Duels). Je ziet: de vriendenlijst laadt en het duel eindigt met een uitslag, zoals voor de deploy.
   Werkt dat niet, stuur me dan een schermafbeelding en upload de nieuwe app nog niet.

Deel 2, de app bouwen:
5. Typ in het zwarte venster `cd C:\Users\piete\dont-slice-me\native` en druk op **Enter**.
   Je ziet: vooraan de regel staat `C:\Users\piete\dont-slice-me\native>`.
6. Typ `npm run sync` en druk op **Enter**. Wacht tot het klaar is (je kunt weer typen). Je ziet zoals vorige keer
   `large screens (screen.portrait optional): ON`, `app push (FCM): ON` en `exact alarms (SCHEDULE_EXACT_ALARM): removed`.
7. Zoek eerst je laatste versionCode op: open Chrome, ga naar https://play.google.com/console (log in met `dont.slice.me@gmail.com`)
   > **Testen en releasen** > **Testen** > **Interne test** > tab **Releases**. De bovenste release zegt bijvoorbeeld "13 (0.33.3)".
   Het getal vooraan is je laatste versionCode. Kijk ook bij **Gesloten test** > **Track beheren** > tab **Releases**; neem het
   hoogste getal van de twee.
8a. Typ in het zwarte venster `npx cap open android` en druk op **Enter**.
    Je ziet: Android Studio opent je project. Wacht tot de balk onderaan niet meer bezig is.
8b. Klik links in de kolom **Project** (bovenaan die kolom staat **Android**) op het pijltje voor **Gradle Scripts** en dubbelklik
    op **build.gradle (Module :app)**.
    Je ziet: het bestand opent in het midden.
9. Druk op **Ctrl+F**, typ `versionCode` en druk op **Enter**. Zet daar **`versionCode`** op dat getal **plus 1**, en een paar regels
   lager **`versionName "0.36.0"`**. Uploadde je v0.33.3 als 13, dan is het **`versionCode 14`**. (Kwam v0.33.3 nooit in Play
   Console, dan is het 13. Google weigert een getal dat al gebruikt is.) Druk op **Ctrl+S**.
10. Klik bovenaan op **Sync Now** als die balk verschijnt.
11. Klik bovenaan in het menu **Build** > **Generate Signed App Bundle or APK** > kies **Android App Bundle** > **Next**.
12. Typ je wachtwoord (dezelfde sleutel als altijd, `C:\Users\piete\sleutels\dontsliceme-upload.jks`) > **Next**.
13. Kies **release** > **Create**. Je ziet rechtsonder "Generate Signed Bundle: ... successfully".

Deel 3, uploaden naar de interne test:
14. Play Console: **Testen en releasen** > **Testen** > **Interne test** > **Nieuwe release maken**.
15. Klik bij **App-bundels** op **Uploaden**. Klik in het venster dat opent bovenaan in de adresbalk, typ
    `C:\Users\piete\dont-slice-me\native\android\app\release` en druk op **Enter**. Klik op `app-release.aab` en dan **Openen**.
    Je ziet: "14 (0.36.0)" (of jouw getal uit stap 9).
16a. Typ in het zwarte venster `notepad C:\Users\piete\dont-slice-me\store\winkelteksten.md` en druk op **Enter**.
     Je ziet: Kladblok met de winkelteksten.
16b. Druk in Kladblok op **Ctrl+F**, typ `Voor v0.36 in de interne en de gesloten test` en druk op **Enter**. Sluit het zoekvenster.
     Selecteer met de muis het blok eronder, van `<nl-NL>` tot en met `</en-US>`, en druk op **Ctrl+C**.
16c. Klik in Play Console in het vak **Releaseopmerkingen**, druk op **Ctrl+A** en dan op **Ctrl+V**.
17. **Volgende** > **Opslaan en publiceren**. Wacht tot er "Beschikbaar voor interne testers" staat.
18. Werk **allebei je telefoons** (S26+ en OnePlus 5) bij naar 0.36.0 via de Play Store. Kijk bij het tandwiel: "Versie v0.36.0".
19. Doe minstens test 0, 9, 22 en 25 van `TESTLIJST-v0.36.md` voor je de gesloten test bijwerkt.

Deel 4, Gegevensveiligheid (er komt geen nieuw vinkje bij):
20. Typ in het zwarte venster `notepad C:\Users\piete\dont-slice-me\PLAY-FORMULIEREN.md` en druk op **Enter**. Druk op **Ctrl+F**,
    typ `8.4 v0.36` en druk op **Enter**. Lees dat deel: daar staat waarom er niets verandert en welke rij je even nakijkt. Je
    verstuurt niets apart.

Deel 5, dezelfde versie naar de gesloten test (je testers):
21. Play Console: **Testen** > **Gesloten test** > bij "Gesloten test - Alpha" **Track beheren**.
22. Tab **Releases** > **Nieuwe release maken**.
23. Klik **Toevoegen uit bibliotheek**, kies **14 (0.36.0)** (of jouw getal) en klik **Toevoegen aan release**.
24. Releaseopmerkingen: hetzelfde blok als in stap 16 (staat het nog op je klembord, klik dan in het vak, druk op **Ctrl+A** en
    **Ctrl+V**; anders doe je stap 16a tot 16c opnieuw).
25. Klik **Volgende** en dan **Opslaan**.
26. Open het **Publicatieoverzicht** (links in het menu) en klik **Wijzigingen ter beoordeling sturen**. Je ziet: "In beoordeling".
    Na de controle door Google krijgen je testers de update. De telling van 14 dagen loopt gewoon door.
27. Pas als 0.36.0 in de gesloten test staat: zet de nieuwe winkelvermelding en de nieuwe beelden erin. Doe het niet eerder: de
    oude app heeft nog schimduels en geen willekeurig duel. Bekijk de beelden en de films eerst zelf. In Play Console: **Groeien** >
    **Winkelvermelding** > **Hoofdwinkelvermelding** (eerst Engels):
    - typ in het zwarte venster `notepad C:\Users\piete\dont-slice-me\store\winkelteksten.md` en druk op **Enter**; druk op
      **Ctrl+F**, typ `English (v0.36)` en druk op **Enter**; kopieer de korte beschrijving (zonder het getal tussen haakjes) en
      plak ze in het vak **Korte beschrijving**; kopieer de volledige beschrijving (van "You are the fruit." tot en met
      "dont.slice.me@gmail.com.") en plak ze in het vak **Volledige beschrijving**;
    - **Feature graphic**: verwijder de oude, klik **Uploaden**, typ bovenaan in de adresbalk `C:\Users\piete\dont-slice-me\promo`,
      druk op **Enter** en kies `feature-graphic-en.png`;
    - **Schermafbeeldingen voor telefoon**: verwijder de 6 oude, klik **Uploaden**, typ bovenaan in de adresbalk
      `C:\Users\piete\dont-slice-me\promo\screens`, druk op **Enter** en kies `v0.36-1-en.png` tot `v0.36-8-en.png` (houd **Ctrl**
      ingedrukt terwijl je ze aanklikt), in die volgorde. Je ziet: acht staande beelden;
    - **Video** (mag later): zet `C:\Users\piete\dont-slice-me\promo\dont-slice-me-promo-30s-en.mp4` op YouTube (**Niet vermeld**,
      "Niet gemaakt voor kinderen") en plak de link in het veld **Video**;
    - klik **Vertalingen beheren** > **Nederlands – nl-NL** en doe hetzelfde met de Nederlandse teksten (zoek in Kladblok
      `Nederlands (v0.36)`) en de bestanden met `-nl`: `feature-graphic-nl.png`, `v0.36-1-nl.png` tot `v0.36-8-nl.png` en
      `dont-slice-me-promo-30s-nl.mp4`;
    - klik **Opslaan**. Staat er in het **Publicatieoverzicht** een knop **Wijzigingen ter beoordeling sturen**, klik die dan.
28. Testen: `TESTLIJST-v0.36.md` (jouw lange test, per deel; Claude kon het speelgevoel, de snelheid op je telefoon en de
    tekeningen niet testen). Openen: typ in het zwarte venster `notepad C:\Users\piete\dont-slice-me\TESTLIJST-v0.36.md` en druk
    op **Enter**.
Wat er in het spel verandert: elke 5 levels een keukengang met een prijs (20 keer het level) en de keuze Speel door of Stop hier
(je hartje komt terug); stoppen via de pauze heet "Gestopt"; een rondleiding, een kaartje met filmpje bij elk nieuw keukengevaar en
tips; rustigere schermen met lijstjes; de keuken groeit mee met je level en heeft soms een cadeautje; het Rad groeit mee; sterren en
records in de tussenspellen, Rijpe kersen en Pannenkoeken; geen schimduels en geen 5/5 meer, wel een willekeurig duel (na 3 minuten
een oefenduel tegen een bot), 5 duelbeloningen per dag, Extra rondje en de Rivalentrofee met Trofeesleutel; een vriend kan je
uitdagen terwijl je speelt (je gewone poging pauzeert en gaat daarna verder); vriendschapsverzoeken komen meteen; de eerste 3
pogingen van een nieuwe speler zijn gratis, daarna een korte reclame na elke 2 verloren hartjes en na een keukengang, met minstens
3 minuten ertussen; het hartjesfilmpje 3 keer per dag en Verder 2 keer per dag, elk met een eigen teller; Goudklontjes. Het
privacybeleid kreeg punt 6d (willekeurig duel) en een paar zinnen over trofeeën en het seintje. Oude spellen laden gewoon; je
dueltickets worden één keer sap.

**Productie met v0.36** (pas na de gesloten test: 14 dagen met minstens 12 testers, deel F en H). Doe deze stappen in deze volgorde.
29. **De Google-regels over reclame lezen (de POORT; zonder dit geen productie). Gelezen op 4 december 2026.** Dit geldt voor elke
    productie, ook die met v0.39. Alles hieronder staat in eigen woorden; het volledige verslag van de reclamecontrole (met de
    letterlijke Engelse zinnen) staat in de proto-repo, in `handover/2026-12-06/ads/UITROL-policy-gate.md` en `ADS-AUDIT.md`.
29a. **Welke pagina's gelezen zijn, en wanneer.** Claude las op **4 december 2026** deze vijf pagina's (de Engelse versie):
    - Google Play, regels over advertenties: https://support.google.com/googleplay/android-developer/answer/9857753
    - AdMob, verboden tussenreclame: https://support.google.com/admob/answer/6201362
    - AdMob, aangeraden tussenreclame: https://support.google.com/admob/answer/6201350
    - AdMob, uitleg over tussenreclame: https://support.google.com/admob/answer/6066980
    - Google Play, testen voor productie: https://support.google.com/googleplay/android-developer/answer/14151465
    Google kan die pagina's veranderen: vraag je de productie meer dan een maand na 4 december 2026 aan, vraag Claude dan eerst om ze
    opnieuw te lezen. Deze drie pagina's zijn **nog niet** gelezen; Claude leest ze voor de productie-aanvraag (zie 29e, controle 9):
    de regels van Google Play voor apps die kinderen aanspreken (Families), de regels van AdMob voor beloningsvideo's, en de regels van
    Google voor toestemming in Europa (EU User Consent Policy).
29b. **Wat Google Play zegt, in het kort.** Een reclame over het hele scherm mag niet onverwacht komen, zeker niet net nadat de speler
    op een knop tikte en voor die knop doet wat hij belooft. Geen reclame tijdens het spelen of aan het begin van een level, geen
    reclame voor het startscherm en geen reclame bij het verlaten van de app. De speler moet een reclame na 15 seconden kunnen sluiten
    (behalve reclame die hij zelf koos, of die niets onderbreekt, zoals na het scorescherm). Niet keer op keer reclame na elke tik.
    Een filmpje dat de speler zelf kiest in ruil voor een beloning valt niet onder deze regels. De reclame moet passen bij de
    leeftijdsclassificatie van de app. De gesloten test dient om fouten te herstellen en de regels te volgen voor de app openbaar wordt.
29c. **Wat AdMob zegt, in het kort.** Tussenreclame hoort tussen twee schermen, niet bij het starten of het verlaten van de app, en
    hoogstens één per twee handelingen van de speler (de terugknop telt mee); nooit twee meteen na elkaar. Geen reclame die plots komt
    terwijl de speler bezig is: alleen op een logische pauze, en laad ze vooraf. Toon de reclame **voor** het pauzescherm met de knop
    Verder, niet erna. In een spel waarin je veel tikt, komt er best een korte wachttijd voor de reclame (een laadscherm). Het kruisje om
    te sluiten komt soms pas na 5 seconden, met "high-engagement ads" na 12 seconden, en bij reclame van andere bedrijven soms pas na
    30 seconden. Wie de richtlijnen niet volgt, riskeert dat Google de reclame in de app uitzet.
29d. **Wat dat betekent voor ons spel (vanaf v0.38.2).** Jouw antwoorden van 4 december ("1 ja 2 ja 3 ja weghalen") zitten in 0.38.2:
    - de korte reclame komt meteen na de snee en **voor** het kaartje met je uitslag, na minstens 1 seconde "Reclame laden..." (geteld
      vanaf het moment dat je vinger van het scherm is); geen enkele knop van dat kaartje brengt nog een reclame;
    - stop je zelf (**Stop hier** of **Stoppen**), dan komt er geen reclame;
    - de reclame midden in een poging (na het kaartje van een keukengang) is weg, ook in de testversie;
    - al in orde: de vijf filmpjes die je zelf kiest; geen reclame bij het starten, het terugkomen en het verlaten van de app; geen
      reclame in de eerste pogingen van een nieuwe speler, hoogstens één per poging en minstens 3 minuten ertussen; een reclame die
      niet binnen 4 seconden laadt, komt niet meer.
29e. **Wat jij nakijkt in AdMob en in Play Console voor de productie.** Doe deze controles in deze volgorde. Schrijf bij elke controle
    op wat je zag, of stuur Claude een schermafbeelding. Tik nooit op een echte reclame.
    1. Open in Chrome https://admob.google.com (ingelogd met het account waarmee je AdMob maakte). Je ziet: de startpagina van AdMob.
    2. **Maximale classificatie.** Klik links **Blokkeringsinstellingen** > **Alle apps** (of je app) > **Inhoud** > **Maximale
       advertentie-inhoudsclassificatie** en kies **PG** (dit is stap 6 van deel B). Je ziet: "PG" geselecteerd.
    3. **Geen reclame van andere bedrijven in de tussenreclame.** Klik links **Bemiddeling** (in het Engels "Mediation"; NIET
       NAGEKEKEN hoe het menu precies heet). Het goede antwoord: er is geen groep voor het blok **Tussenreclame**, of alleen
       "AdMob-netwerk". Staat er een ander bedrijf bij, verander dan niets en stuur Claude een schermafbeelding.
    4. **Het blok Tussenreclame.** Klik **Apps** > Don't Slice Me! > **Advertentieblokken** > **Tussenreclame**. Zoek de instelling die
       in het Engels "High-engagement ads" heet (de Nederlandse naam is NIET NAGEKEKEN). Schrijf op of ze aan of uit staat; verander
       niets. (Waarom 3 en 4: de speler moet een tussenreclame na 15 seconden kunnen sluiten.)
    5. **Toestemmingsbericht.** Klik **Privacy en berichten** > **Europese regelgeving**. Je ziet: je bericht staat op
       **Gepubliceerd** (dit is stap 34).
    6. **app-ads.txt.** Doe stap 33 als je dat nog niet deed. Klik daarna **Apps** > **app-ads.txt**. Je ziet na ongeveer een dag:
       "app-ads.txt gevonden".
    7. **Testapparaat.** Kijk of je eigen telefoon nog bij de testapparaten staat (NIET NAGEKEKEN: waarschijnlijk onder
       **Instellingen** > **Testapparaten**).
    8. Open in Play Console de pagina **App-content** (de link staat bovenaan `PLAY-FORMULIEREN.md`) en kijk drie dingen na:
       **Contentclassificatie**: schrijf het cijfer op (bijvoorbeeld PEGI 3, 7 of 12) en stuur het naar Claude; bij PEGI 3 kies je in
       controle 2 voor de zekerheid **G** in plaats van **PG**. **Advertenties**: er staat "Ja, mijn app bevat advertenties".
       **Doelgroep en content**: 13-15, 16-17 en 18 en ouder. Kreeg je een melding van Google dat de app kinderen aanspreekt? Stuur ze
       dan meteen naar Claude en ga niet verder.
    9. Vraag Claude om de drie pagina's van 29a te lezen die nog niet gelezen zijn. Ga pas daarna naar stap 35 (productie aanvragen).
    10. Vraag Claude om in de productieversie na te kijken dat er `let AD_GANG_AT_END = true;` staat (sinds v0.38.2 in elke versie).
        Jij kijkt het na op je telefoon: op het kaartje aan het einde van een keukengang staat geen zin over reclame, en **Speel door**
        speelt meteen verder.
    Wat je zag (vul in): controle 2 (classificatie): ... controle 3 (bemiddeling): ... controle 4 ("High-engagement ads"): ...
    controle 5 (toestemmingsbericht): ... controle 6 (app-ads.txt): ... controle 7 (testapparaat): ... controle 8 (cijfer): ...
29f. **Wat alleen Google kan beantwoorden.** Of een zin boven een knop genoeg is om een reclame "verwacht" te maken (geen gelezen zin
    zegt dat), en of Google de regels over reclame ook op een gesloten test toepast.
30. Vraag Claude om de productieversie te maken. Claude laat dan `tools/v036/int/patch-v036-production.py` lopen. Dat script:
    zet de testreclame uit (`ADMOB.testing: false` in `native/bridge.js`), haalt de zin over testadvertenties uit het privacybeleid
    (Nederlands en Engels) en zet de reclame van een keukengang aan het einde van de poging (`AD_GANG_AT_END = true`). Claude zet
    het resultaat in je repo. Doe dit **alleen** voor de upload naar productie, nooit voor de test.
31a. Druk op de **Windows-toets**, typ `cmd` en druk op **Enter**.
31b. Typ `cd C:\Users\piete\dont-slice-me` en druk op **Enter**. Typ `git pull` en druk op **Enter**.
31c. Typ `cd C:\Users\piete\dont-slice-me\native` en druk op **Enter**. Typ `npm run sync` en druk op **Enter**. Wacht tot het klaar is.
32. Typ `npx cap open android` en druk op **Enter**. Zet in **build.gradle (Module :app)** (zoals in stap 8b en 9) de **versionCode**
    op je laatste getal **plus 1** (zie stap 7; bijvoorbeeld 15). versionName blijft "0.36.0" (of wat Claude zegt). Druk op
    **Ctrl+S** en bouw de bundel zoals in stap 10 tot en met 13.
    Kijk deze productiebundel eerst zelf na, want ze verschilt van de testversie (echte reclame, en de reclame van een keukengang
    pas aan het einde van de poging). Upload ze naar de **Interne test** zoals in stap 14 tot en met 17, met het blok "Voor v0.36
    in productie" als releaseopmerkingen (zoek in Kladblok `Voor v0.36 in productie`). Werk je telefoon bij die in AdMob als
    testapparaat staat ("GSM Pieter"). Tik nooit op een echte reclame op een ander toestel. Kijk:
    - bij het tandwiel staat "Versie v0.36.0";
    - op het kaartje aan het einde van een keukengang staat **geen** zin over reclame, en **Speel door** speelt meteen verder;
    - als je het eindscherm van die poging verlaat, komt de korte reclame (met het label "Test Ad" op je testapparaat).
    Klopt iets niet, ga dan niet verder en stuur me een schermafbeelding.
33. **app-ads.txt** (anders krijg je minder advertenties; één keer). Claude kan het bestand klaarzetten. Zelf doen:
    - open in Chrome https://github.com/new (ingelogd als `pietertmortier-lab`);
    - typ bij **Repository name** `pietertmortier-lab.github.io`, kies **Public** en klik **Create repository**;
    - klik op de link **creating a new file**, typ als naam `app-ads.txt`, plak in het grote vak de regel die AdMob toont bij
      **Apps** > **app-ads.txt** (open https://admob.google.com; de regel begint met `google.com, pub-9632519764252496, DIRECT`) en
      klik **Commit changes** en nog eens **Commit changes**;
    - zet daarna in Play Console bij **Winkelinstellingen** > **Website**: `https://pietertmortier-lab.github.io/` (het hoofdadres,
      nooit `/dont-slice-me/`) en klik **Opslaan**.
    Na ongeveer een dag zegt AdMob "app-ads.txt gevonden". (NIET NAGEKEKEN: de knoppen op GitHub kunnen iets anders heten; kies wat
    hetzelfde betekent.)
34. **Toestemmingsbericht**: open https://admob.google.com > **Privacy en berichten** > **Europese regelgeving** (het AVG-bericht;
    of de knop die hetzelfde betekent). Kijk of je bericht op **Gepubliceerd** staat. Staat het er anders, klik het bericht open
    en klik **Publiceren**.
35. **Productie aanvragen**: Play Console > Dashboard van de app > **Toegang tot productie aanvragen** (de knop verschijnt na 14 dagen
    met minstens 12 ingeschreven testers). Beantwoord de vragen over je test; Claude helpt met de tekst. Google antwoordt meestal
    binnen een week.
36. Na het "ja" van Google: **Productie** > **Nieuwe release maken** > **Toevoegen uit bibliotheek** > kies de bundel van stap 32 (die
    je al in de interne test nakeek) > releaseopmerkingen: het blok "Voor v0.36 in productie" uit `store/winkelteksten.md` (zoals in
    stap 16a tot 16c, met `Voor v0.36 in productie` in het zoekvenster) > **Landen**: kies je landen > **Gefaseerde uitrol**: **20
    procent** > **Volgende** > **Ter beoordeling sturen**.
37. Loopt het een paar dagen goed (geen crashes, geen klachten)? Zet de uitrol dan op 100 procent: **Productie** > tab
    **Releases** > **Uitrol beheren** > **Uitrol vergroten** > 100 procent.
38. Na de goedkeuring: koppel de app in AdMob aan Google Play (open https://admob.google.com > **Apps** > Don't Slice Me! >
    **App-instellingen** > **Winkel toevoegen** > zoek `com.dontsliceme.app`), en stuur Claude de Play Store-link (deel H, stap 6
    en 7).

Wat jij moet doen bij v0.37 (3 december 2026; De Grote Redding, de Fruitmarkt, het Mes van de dag en het album weg, de Eetzaal als één
scherm, duidelijkere munten; bevat v0.36 en ouder, dus je uploadt alleen v0.37). Bij elke stap staan de exacte toetsen en
commando's. Deze keer is er weer **één `firebase deploy`**, en die doe je **eerst**, met daarna een **controle** (stap 4): pas als
de server zegt dat hij versie 38 is en De Grote Redding kent, upload je de app. Je zet niets in `AndroidManifest.xml`, `npm
install` is niet nodig en er komt geen nieuw product bij.
- Doe eerst "Wat jij moet doen bij v0.36" hierboven, minstens deel 1 tot en met 5 (v0.36 in de gesloten test).
- Deze testversie gaat eerst naar de **interne test** (jouw eigen lange test, `TESTLIJST-v0.37.md`) en daarna, als jij het goed
  vindt, naar de **gesloten test**. De **productie** van v0.37 komt pas na de productie van v0.36 (jouw keuze A van 29 november):
  zie "Productie met v0.37" onderaan.
- In deze testversie is het toernooi van deze week (van maandag 30 november 2026 tot en met zondag 6 december 2026)
  **De Grote Redding**, zodat je het meteen kunt spelen (Claude zette daarvoor `PZ_CUT` op `2026-W49`, in het spel en in de server;
  daarom moet de server van stap 3 eerst). Na die zondag is het weer een ander toernooi; het volgende De Grote Redding begint op maandag
  4 januari 2027. Speel deel C van je testlijst dus deze week. Voor de productie zet Claude de echte startweek; dan doe je de
  `firebase deploy` nog een keer (stap P2).
- Mislukt de `firebase deploy` of de controle van stap 4? Upload de app dan niet en stuur me wat je ziet.
- "Het zwarte venster" is het opdrachtvenster van Windows. Sluit je het tussendoor, open het dan opnieuw zoals in stap 1a en 1b.

Deel 1, de server (eerst; de apps 0.36 en 0.33.x van je testers blijven werken):
1a. Druk op de **Windows-toets**, typ `cmd` en druk op **Enter**.
    Je ziet: een zwart venster met een knipperend streepje.
1b. Typ `cd C:\Users\piete\dont-slice-me` en druk op **Enter**.
    Je ziet: vooraan de regel staat nu `C:\Users\piete\dont-slice-me>`.
1c. Typ `git pull` en druk op **Enter**.
    Je ziet: een lijst met bestanden en op het einde iets als "files changed".
2. Typ `cd C:\Users\piete\dont-slice-me\native\tourney` en druk op **Enter**.
   Je ziet: vooraan de regel staat `C:\Users\piete\dont-slice-me\native\tourney>`.
3. Typ `firebase deploy --only functions,firestore,database` en druk op **Enter**. Het is hetzelfde commando als bij v0.36.
   Je ziet onder meer dat de functie `tourney` bijgewerkt wordt en op het einde "Deploy complete!".
   - De regels en de indexen veranderen deze keer niet; ze gaan mee zodat de opruimregels blijven staan.
   - Vraagt `firebase` of hij opruimregels of indexen mag **verwijderen** ("delete"), typ dan **N** en druk op **Enter**.
   - Staat er een fout over inloggen (bijvoorbeeld "Failed to authenticate" of "firebase login")? Typ dan
     `firebase login --reauth` en druk op **Enter**, log in Chrome in met hetzelfde Google-account als altijd, en doe stap 3 opnieuw.
4. **De controle (de POORT; zonder dit geen upload).**
4a. Open Chrome en ga naar https://pietertmortier-lab.github.io/dont-slice-me/ . Wacht tot je het menu van het spel ziet.
4b. Druk op **F12**. Klik in het venster dat opent op het tabblad **Console**.
4c. Klik onderaan in de Console en **typ** (niet plakken) precies: `await dontsliceme.NET.call('hello', {})` en druk op **Enter**.
    Je ziet: een regel die begint met `{ok: true, v: 38, caps: Array`. Klik op het pijltje vooraan die regel en dan op het
    pijltje voor `caps`: in de lijst staat `"pz1"`.
4d. Zie je `v: 37`, geen `pz1` of `null`? Wacht 2 minuten en doe stap 4c opnieuw. Nog altijd niet? Upload de app dan **niet** en
    stuur me een schermafbeelding. (Zonder de nieuwe server tellen de rondes van De Grote Redding niet mee op de server; dat zie je
    nergens in het spel, daarom deze controle.)
4e. Druk op **F12** om het venster weer te sluiten.
5. Kijk of de oude app nog werkt (je telefoons hebben nog 0.36): open de app op de S26+, tik **Spelen** > **Toernooi** en speel
   één ronde, en speel één **willekeurig duel** (Spelen > Duels). Je ziet: geen foutmelding, en je score staat in de stand van het
   toernooi. Werkt dat niet, stuur me dan een schermafbeelding en upload de nieuwe app nog niet.

Deel 2, de app bouwen:
6. Typ in het zwarte venster `cd C:\Users\piete\dont-slice-me\native` en druk op **Enter**.
   Je ziet: vooraan de regel staat `C:\Users\piete\dont-slice-me\native>`.
7. Typ `npm run sync` en druk op **Enter**. Wacht tot het klaar is (je kunt weer typen). Je ziet zoals vorige keer
   `large screens (screen.portrait optional): ON`, `app push (FCM): ON` en `exact alarms (SCHEDULE_EXACT_ALARM): removed`.
8. Zoek je laatste versionCode op: open Chrome, ga naar https://play.google.com/console (log in met `dont.slice.me@gmail.com`)
   > **Testen en releasen** > **Testen** > **Interne test** > tab **Releases**. De bovenste release zegt bijvoorbeeld
   "14 (0.36.0)". Het getal vooraan is je laatste versionCode. Kijk ook bij **Gesloten test** > **Track beheren** > tab
   **Releases**; neem het hoogste getal van de twee.
9a. Typ in het zwarte venster `npx cap open android` en druk op **Enter**.
    Je ziet: Android Studio opent je project. Wacht tot de balk onderaan niet meer bezig is.
9b. Klik links in de kolom **Project** (bovenaan die kolom staat **Android**) op het pijltje voor **Gradle Scripts** en dubbelklik
    op **build.gradle (Module :app)**.
10. Druk op **Ctrl+F**, typ `versionCode` en druk op **Enter**. Zet daar **`versionCode`** op je getal van stap 8 **plus 1**, en een
    paar regels lager **`versionName "0.37.0"`**. Uploadde je v0.36 als 14, dan is het **`versionCode 15`**. (Google weigert een
    getal dat al gebruikt is.) Druk op **Ctrl+S**.
11. Klik bovenaan op **Sync Now** als die balk verschijnt.
12. Klik bovenaan in het menu **Build** > **Generate Signed App Bundle or APK** > kies **Android App Bundle** > **Next**.
13. Typ je wachtwoord (dezelfde sleutel als altijd, `C:\Users\piete\sleutels\dontsliceme-upload.jks`) > **Next**.
14. Kies **release** > **Create**. Je ziet rechtsonder "Generate Signed Bundle: ... successfully".

Deel 3, uploaden naar de interne test:
15. Play Console: **Testen en releasen** > **Testen** > **Interne test** > **Nieuwe release maken**.
16. Klik bij **App-bundels** op **Uploaden**. Klik in het venster dat opent bovenaan in de adresbalk, typ
    `C:\Users\piete\dont-slice-me\native\android\app\release` en druk op **Enter**. Klik op `app-release.aab` en dan **Openen**.
    Je ziet: "15 (0.37.0)" (of jouw getal uit stap 10).
17a. Typ in het zwarte venster `notepad C:\Users\piete\dont-slice-me\store\winkelteksten.md` en druk op **Enter**.
17b. Druk in Kladblok op **Ctrl+F**, typ `Voor v0.37 in de interne en de gesloten test` en druk op **Enter**. Sluit het zoekvenster.
     Selecteer met de muis het blok eronder, van `<nl-NL>` tot en met `</en-US>`, en druk op **Ctrl+C**.
17c. Klik in Play Console in het vak **Releaseopmerkingen**, druk op **Ctrl+A** en dan op **Ctrl+V**.
18. **Volgende** > **Opslaan en publiceren**. Wacht tot er "Beschikbaar voor interne testers" staat.
19. Werk **allebei je telefoons** (S26+ en OnePlus 5) bij naar 0.37.0 via de Play Store. Kijk bij het tandwiel:
    "Versie v0.37.0".

Deel 4, jouw lange test:
20. Typ in het zwarte venster `notepad C:\Users\piete\dont-slice-me\TESTLIJST-v0.37.md` en druk op **Enter**. Doe de testen per deel
    (Claude kon het speelgevoel, de snelheid op je telefoon en de tekeningen niet testen). Stuur me "test N ok" of wat je ziet.

Deel 5, Gegevensveiligheid (er komt geen nieuw vinkje bij):
21. Typ in het zwarte venster `notepad C:\Users\piete\dont-slice-me\PLAY-FORMULIEREN.md` en druk op **Enter**. Druk op **Ctrl+F**,
    typ `8.5 v0.37` en druk op **Enter**. Lees dat deel: De Grote Redding stuurt je zetten mee met je score, maar dat valt onder wat al
    aangevinkt staat. Je verstuurt niets apart.

Deel 6, dezelfde versie naar de gesloten test (pas na jouw test, als jij het goed vindt):
22. Play Console: **Testen** > **Gesloten test** > bij "Gesloten test - Alpha" **Track beheren**.
23. Tab **Releases** > **Nieuwe release maken**.
24. Klik **Toevoegen uit bibliotheek**, kies **15 (0.37.0)** (of jouw getal) en klik **Toevoegen aan release**. Bij v0.37.1: kies
    **15 (0.37.1)** (zie "Wat jij moet doen bij v0.37.1" hieronder).
25. Releaseopmerkingen: hetzelfde blok als in stap 17 (doe stap 17a tot 17c opnieuw als het niet meer op je klembord staat).
26. Klik **Volgende** en dan **Opslaan**.
27. Open het **Publicatieoverzicht** (links in het menu) en klik **Wijzigingen ter beoordeling sturen**. Je ziet: "In beoordeling".
    Na de controle door Google krijgen je testers de update.

Deel 7, de winkelvermelding (pas als 0.37.1 in de gesloten test staat; de oude vermelding noemt nog het Mes van de dag en het album):
28. Play Console: **Groeien** > **Winkelvermelding** > **Hoofdwinkelvermelding** (eerst Engels).
29. Typ in het zwarte venster `notepad C:\Users\piete\dont-slice-me\store\winkelteksten.md` en druk op **Enter**. Druk op **Ctrl+F**,
    typ `English (v0.37)` en druk op **Enter**. Kopieer de volledige beschrijving (van "You are the fruit." tot en met
    "dont.slice.me@gmail.com.") en plak ze in het vak **Volledige beschrijving** (klik in het vak, **Ctrl+A**, **Ctrl+V**). De korte
    beschrijving blijft dezelfde.
30. **Schermafbeeldingen voor telefoon**: verwijder de oude (de 8 van v0.36; deed je stap 27 van v0.36 niet, dan de 6 oudere),
    klik **Uploaden**, typ bovenaan in de adresbalk
    `C:\Users\piete\dont-slice-me\promo\screens`, druk op **Enter** en kies `v0.37-1-en.png` tot `v0.37-8-en.png` (houd **Ctrl**
    ingedrukt terwijl je ze aanklikt). Staan ze daarna niet in de volgorde 1 tot 8, sleep ze dan op hun plaats. Bekijk ze eerst
    zelf.
31. **Feature graphic**: die van v0.36 mag blijven (ze noemt geen Mes van de dag, geen album en geen aantal fruitsoorten). Maak je
    op je pc een nieuwe, upload die dan zoals in stap 30 (map `C:\Users\piete\dont-slice-me\promo`).
32. **Video**: klik op de link in het veld **Video** en kijk of het de film van v0.36 is (die toont geen Mes van de dag). Staat er
    nog een oudere film met het Mes van de dag, maak het veld dan leeg.
33. Klik **Vertalingen beheren** > **Nederlands – nl-NL** en doe stap 29 tot en met 32 met de Nederlandse tekst (zoek in Kladblok
    `Nederlands (v0.37)` en kopieer van "Jij bent het fruit." tot en met "dont.slice.me@gmail.com.") en de bestanden
    `v0.37-1-nl.png` tot `v0.37-8-nl.png`.
34. Klik **Opslaan**. Staat er in het **Publicatieoverzicht** een knop **Wijzigingen ter beoordeling sturen**, klik die dan.
35. Niet verplicht: de beschrijving van het product `coins_5`. Play Console > **Inkomsten genereren** > **Producten** >
    **In-app-producten** > `coins_5`. Noemt de beschrijving nog "Dagmes", vervang ze door: NL "5 munten voor Los spelletje op
    Vandaag." en EN "5 coins for Single minigame on Today." en klik **Opslaan**. De prijs blijft. (NIET NAGEKEKEN wat er nu staat.)
Wat er in het spel verandert: De Grote Redding als vijfde evenement van het toernooi (om de vijf weken; 20 zetten per ronde,
geen klok, geen hartje, je sap is je score gedeeld door 5, hoogstens 1.000); de Fruitmarkt na elke nieuwe
keukengang (verkoop je fruit, neem personeel aan, koop spullen; in een gratis poging krijg je meteen een beetje sap); het Mes van de
dag en het album zijn weg (wat je ermee won, houd je; wat nog klaarlag, krijg je één keer); Spelen heeft Levels, Duels, Toernooi en
Seizoen; het weekendspel staat onder Seizoen; Los spelletje op Vandaag met een grote munt en je aantal; met de drie dagopdrachten
een Chefstempel en +500 sap; de zes prijzen van het album na keukengang 2, 4, 6, 8, 10 en 20, elk met
+1.500 sap; +25 Fruitpas-xp per nieuwe keukengang; Verzamel heeft Fruit, Stempels en Trofeeën; de Eetzaal is één
scherm; je vrienden met een nieuwe Eetzaal staan er meteen goed bij; het kaartje "... proefde je ..." wacht tot na je poging. Het
privacybeleid zegt nu dat je app je zetten van De Grote Redding meestuurt (de server bewaart alleen de score), en de melding over het
Mes van de dag is eruit. Oude spellen laden gewoon; er gaat niets verloren.

**Productie met v0.37** (pas als v0.36 in productie staat; doe deze stappen in deze volgorde):
P1. Vraag Claude om de productieversie van v0.37. Claude zet dan de echte startweek van De Grote Redding (de eerste maandag na je
    upload naar productie) in het spel en in de server (`tools/v037/int/patch-v037-version.py` met die week), en laat
    `tools/v037/int/patch-v037-production.py` lopen (het productiescript van v0.37, niet meer dat van v0.36: echte reclame, de
    zin over testadvertenties weg, de reclame van een keukengang aan het einde van de poging). Claude zet het resultaat in je repo.
P2. Doe de server opnieuw, **voor** de app: stap 1a tot en met 3 hierboven (zelfde commando's), en daarna de controle van stap 4a
    tot en met 4e. Je ziet weer `v: 38` en `"pz1"`.
P3. Typ in het zwarte venster `cd C:\Users\piete\dont-slice-me\native` en druk op **Enter**, typ `npm run sync` en druk op
    **Enter**. Zet in Android Studio de versionCode op je laatste getal plus 1 (stap 8 tot en met 10; versionName blijft
    "0.37.1" of wat Claude zegt) en bouw de bundel (stap 11 tot en met 14).
P4. Upload ze eerst naar de **Interne test** (stap 15 tot en met 18) met het blok "Voor v0.37 in productie" als
    releaseopmerkingen (zoek in Kladblok `Voor v0.37 in productie`). Werk je telefoon bij die in AdMob als testapparaat staat
    ("GSM Pieter"). Kijk: "Versie v0.37.1" bij het tandwiel, geen zin over reclame op het kaartje van een keukengang, en de korte
    reclame ("Test Ad") pas als je het eindscherm verlaat. Klopt iets niet, ga dan niet verder.
P5. Reclame buiten de app (`promo/ADVERTENTIES.md`): gebruik variant 3 "Het mes van de dag" niet meer; die is vervangen door
    "De Fruitmarkt". Loopt er nog een advertentie met het Mes van de dag, zet ze dan op pauze.
P6. **Productie** > **Nieuwe release maken** > **Toevoegen uit bibliotheek** > kies de bundel van stap P3 > releaseopmerkingen: het
    blok "Voor v0.37 in productie" > **Gefaseerde uitrol**: **20 procent** > **Volgende** > **Ter beoordeling sturen**.
P7. Loopt het een paar dagen goed (geen crashes, geen klachten)? **Productie** > tab **Releases** > **Uitrol beheren** > **Uitrol
    vergroten** > 100 procent.

Wat jij moet doen bij v0.37.1 (3 december 2026; de twee dingen uit jouw test van v0.37.0: de bovenste rij van de Fruitmarkt
blijft vrij als je een bonus hebt, en aankopen op de Fruitmarkt kosten elke stap meer, hoogstens één per nieuwe keukengang). Bij elke
stap staan de exacte toetsen en commando's. Deze keer is er **geen `firebase deploy`**: de server blijft dezelfde (versie
38, met `pz1`). Je zet niets in `AndroidManifest.xml`, `npm install` is niet nodig en er komt geen nieuw product bij.
- Staat v0.37.0 nog niet in je interne test? Doe dan eerst deel 1 van "Wat jij moet doen bij v0.37" hierboven (de server en de
  controle van stap 4). Deel 2 en 3 daarvan sla je over: je bouwt hieronder meteen 0.37.1.
- v0.37.1 vervangt v0.37.0. In de gesloten test zet je straks 0.37.1, niet 0.37.0. Het toernooi De Grote Redding blijft deze week
  (van maandag 30 november 2026 tot en met zondag 6 december 2026).
- Mislukt een stap? Upload de app dan niet en stuur me wat je ziet. Sluit je het zwarte venster tussendoor, open het dan opnieuw
  zoals in stap 1a en 1b.

Deel 1, de app bouwen:
1a. Druk op de **Windows-toets**, typ `cmd` en druk op **Enter**.
    Je ziet: een zwart venster met een knipperend streepje.
1b. Typ `cd C:\Users\piete\dont-slice-me` en druk op **Enter**.
    Je ziet: vooraan de regel staat nu `C:\Users\piete\dont-slice-me>`.
1c. Typ `git pull` en druk op **Enter**.
    Je ziet: een lijst met bestanden en op het einde iets als "files changed".
2. Typ `cd C:\Users\piete\dont-slice-me\native` en druk op **Enter**.
   Je ziet: vooraan de regel staat `C:\Users\piete\dont-slice-me\native>`.
3. Typ `npm run sync` en druk op **Enter**. Wacht tot het klaar is (je kunt weer typen). Je ziet zoals vorige keer
   `large screens (screen.portrait optional): ON`, `app push (FCM): ON` en `exact alarms (SCHEDULE_EXACT_ALARM): removed`.
4. Zoek je laatste versionCode op: open Chrome, ga naar https://play.google.com/console (log in met `dont.slice.me@gmail.com`)
   > **Testen en releasen** > **Testen** > **Interne test** > tab **Releases**. De bovenste release zegt bijvoorbeeld
   "14 (0.36.0)". Het getal vooraan is je laatste versionCode. Kijk ook bij **Gesloten test** > **Track beheren** > tab
   **Releases**; neem het hoogste getal van de twee.
5a. Typ in het zwarte venster `npx cap open android` en druk op **Enter**.
    Je ziet: Android Studio opent je project. Wacht tot de balk onderaan niet meer bezig is.
5b. Klik links in de kolom **Project** (bovenaan die kolom staat **Android**) op het pijltje voor **Gradle Scripts** en dubbelklik
    op **build.gradle (Module :app)**.
6. Druk op **Ctrl+F**, typ `versionCode` en druk op **Enter**. Zet daar **`versionCode`** op je getal van stap 4 **plus 1**, en een
   paar regels lager **`versionName "0.37.1"`**. Jij uploadde v0.37.1 als **`versionCode 15`** (v0.37.0 kwam nooit in Play Console). (Google weigert
   een getal dat al gebruikt is.) Druk op **Ctrl+S**.
7. Klik bovenaan op **Sync Now** als die balk verschijnt.
8. Klik bovenaan in het menu **Build** > **Generate Signed App Bundle or APK** > kies **Android App Bundle** > **Next**.
9. Typ je wachtwoord (dezelfde sleutel als altijd, `C:\Users\piete\sleutels\dontsliceme-upload.jks`) > **Next**.
10. Kies **release** > **Create**. Je ziet rechtsonder "Generate Signed Bundle: ... successfully".

Deel 2, uploaden naar de interne test:
11. Play Console: **Testen en releasen** > **Testen** > **Interne test** > **Nieuwe release maken**.
12. Klik bij **App-bundels** op **Uploaden**. Klik in het venster dat opent bovenaan in de adresbalk, typ
    `C:\Users\piete\dont-slice-me\native\android\app\release` en druk op **Enter**. Klik op `app-release.aab` en dan **Openen**.
    Je ziet: "15 (0.37.1)" (of jouw getal uit stap 6).
13a. Typ in het zwarte venster `notepad C:\Users\piete\dont-slice-me\store\winkelteksten.md` en druk op **Enter**.
13b. Druk in Kladblok op **Ctrl+F**, typ `Voor v0.37 in de interne en de gesloten test` en druk op **Enter**. Sluit het zoekvenster.
     Selecteer met de muis het blok eronder, van `<nl-NL>` tot en met `</en-US>`, en druk op **Ctrl+C**. (Het is hetzelfde blok als
     bij 0.37.0: het klopt ook voor 0.37.1.)
13c. Klik in Play Console in het vak **Releaseopmerkingen**, druk op **Ctrl+A** en dan op **Ctrl+V**.
14. **Volgende** > **Opslaan en publiceren**. Wacht tot er "Beschikbaar voor interne testers" staat.
15. Werk **allebei je telefoons** (S26+ en OnePlus 5) bij naar 0.37.1 via de Play Store. Kijk bij het tandwiel:
    "Versie v0.37.1".

Deel 3, jouw test:
16. Typ in het zwarte venster `notepad C:\Users\piete\dont-slice-me\TESTLIJST-v0.37.md` en druk op **Enter**. Bovenaan staat
    "versie 2". Doe test 0, de nieuwe test 24 en 25 en de aangepaste test 12 en 14. Testen die al ok waren met 0.37.0, hoef je niet
    opnieuw te doen. Stuur me "test N ok" of wat je ziet.

Deel 4, naar de gesloten test (pas na jouw test, als jij het goed vindt):
17. Doe deel 6 van "Wat jij moet doen bij v0.37" hierboven (stap 22 tot en met 27), maar kies bij stap 24 **15 (0.37.1)** (of
    jouw getal uit stap 6).
18. Deed je deel 7 van v0.37 (de winkelvermelding, stap 28 tot en met 35) nog niet, doe het dan nu: de teksten en de
    schermafbeeldingen zijn dezelfde.
De productie komt later en gaat zoals bij "Productie met v0.37" hierboven (stap P1 tot en met P7); dan is het 0.37.1 of een nieuwere
versie.
Wat er in het spel verandert: tijdens de Fruitmarkt zijn je andere bonussen (en Fever en zure regen) even weg en staat hun tijd stil;
na de markt staan ze er weer met dezelfde tijd. Op de Fruitmarkt kost elke aankoop meer sap dan de vorige (op level 121: 1.100, 2.100,
4.300, 6.400, 9.700, 14.000 en 19.000 sap) en je koopt hoogstens één ding per nieuwe keukengang; daarna zie je "Volgende aankoop: na
een nieuwe keukengang.". Wat je al kocht, blijft. Oude spellen laden gewoon; er gaat niets verloren.

Wat jij moet doen bij v0.38 (3 december 2026; "Na level 200": de Meesterreeks met meestersterren, de Meesterkist en de Meesterlijst,
Fruitsterren en Proviand; bevat v0.37.1 en ouder, dus je uploadt alleen v0.38). Bij elke stap staan de exacte toetsen en commando's.
Deze keer is er weer **één `firebase deploy`**, en die doe je **eerst**, met daarna een **controle** (stap 5): pas als de server zegt dat
hij versie 39 is en de Meesterlijst kent (`mr1`), upload je de app. Je zet niets in `AndroidManifest.xml`, `npm install` is niet
nodig en er komt geen nieuw product bij.
- Staat v0.37.1 in je interne test (als 15)? Dan kun je meteen beginnen. v0.38 is je laatst geüploade getal plus 1: **versionCode 16**.
- Deze testversie gaat eerst naar de **interne test** (jouw eigen test, `TESTLIJST-v0.38.md`) en daarna, als jij het goed vindt, naar de
  **gesloten test**. De **productie** van v0.38 komt pas als v0.37 in productie staat: zie "Productie met v0.38" onderaan.
- **Werk al je toestellen tegelijk bij** (stap 19): speel je hetzelfde spel op een toestel met 0.38 en een toestel met 0.37, dan kan het
  oude toestel je Proviand overschrijven.
- Mislukt de `firebase deploy` of de controle van stap 5? Upload de app dan niet en stuur me wat je ziet.
- "Het zwarte venster" is het opdrachtvenster van Windows. Sluit je het tussendoor, open het dan opnieuw zoals in stap 1a en 1b.

Deel 1, de server (eerst; de apps 0.37.1 en ouder van je testers blijven werken):
1a. Druk op de **Windows-toets**, typ `cmd` en druk op **Enter**.
    Je ziet: een zwart venster met een knipperend streepje.
1b. Typ `cd C:\Users\piete\dont-slice-me` en druk op **Enter**.
    Je ziet: vooraan de regel staat nu `C:\Users\piete\dont-slice-me>`.
1c. Typ `git pull` en druk op **Enter**.
    Je ziet: een lijst met bestanden en op het einde iets als "files changed".
2. Typ `cd C:\Users\piete\dont-slice-me\native\tourney` en druk op **Enter**.
   Je ziet: vooraan de regel staat `C:\Users\piete\dont-slice-me\native\tourney>`.
3. Typ `firebase deploy --only functions,firestore,database` en druk op **Enter**. Het is hetzelfde commando als bij v0.37.
   Je ziet onder meer dat de functie `tourney` bijgewerkt wordt en op het einde "Deploy complete!".
   - Deze keer komt er **één nieuwe index** bij (voor de Meesterlijst: `profiles`, op `mr` en `mrMs`). De regels veranderen niet.
   - Vraagt `firebase` of hij opruimregels of indexen mag **verwijderen** ("delete"), typ dan **N** en druk op **Enter**.
   - Staat er een fout over inloggen (bijvoorbeeld "Failed to authenticate" of "firebase login")? Typ dan
     `firebase login --reauth` en druk op **Enter**, log in Chrome in met hetzelfde Google-account als altijd, en doe stap 3 opnieuw.
4. Wacht tot de nieuwe index klaar is (dat kan enkele minuten duren). Open Chrome en ga naar https://console.firebase.google.com ,
   klik op het project **dont-slice-me** > links **Firestore Database** > bovenaan het tabblad **Indexen**. Zoek de rij met `profiles`,
   `mr` en `mrMs`. Staat er nog "Wordt gebouwd" (of "Building"), wacht dan en druk na een paar minuten op **F5**. Ga pas verder als er
   een groen vinkje of "Ingeschakeld" (of "Enabled") staat. (NIET NAGEKEKEN hoe de knoppen in jouw console precies heten.) Zolang de
   index niet klaar is, blijft de Meesterlijst in het spel leeg; de rest van het spel werkt gewoon.
5. **De controle (de POORT; zonder dit geen upload).**
5a. Ga in Chrome naar https://pietertmortier-lab.github.io/dont-slice-me/ . Wacht tot je het menu van het spel ziet.
5b. Druk op **F12**. Klik in het venster dat opent op het tabblad **Console**.
5c. Klik onderaan in de Console en **typ** (niet plakken) precies: `await dontsliceme.NET.call('hello', {})` en druk op **Enter**.
    Je ziet: een regel die begint met `{ok: true, v: 39, caps: Array`. Klik op het pijltje vooraan die regel en dan op het
    pijltje voor `caps`: in de lijst staat `"mr1"` (en nog altijd `"pz1"`).
5d. Zie je `v: 38`, geen `mr1` of `null`? Wacht 2 minuten en doe stap 5c opnieuw. Nog altijd niet? Upload de app dan **niet** en
    stuur me een schermafbeelding. (Zonder de nieuwe server blijft de Meesterlijst leeg; dat zie je in het spel pas boven level 200,
    daarom deze controle.)
5e. Druk op **F12** om het venster weer te sluiten.
6. Kijk of de oude app nog werkt (je telefoons hebben nog 0.37.1): open de app op de S26+, tik **Spelen** > **Toernooi** en speel
   één ronde, en speel één **willekeurig duel** (Spelen > Duels). Je ziet: geen foutmelding, en je score staat in de stand van het
   toernooi. Werkt dat niet, stuur me dan een schermafbeelding en upload de nieuwe app nog niet.

Deel 2, de app bouwen:
7. Typ in het zwarte venster `cd C:\Users\piete\dont-slice-me\native` en druk op **Enter**.
   Je ziet: vooraan de regel staat `C:\Users\piete\dont-slice-me\native>`.
8. Typ `npm run sync` en druk op **Enter**. Wacht tot het klaar is (je kunt weer typen). Je ziet zoals vorige keer
   `large screens (screen.portrait optional): ON`, `app push (FCM): ON` en `exact alarms (SCHEDULE_EXACT_ALARM): removed`.
9. Zoek je laatste versionCode op: open Chrome, ga naar https://play.google.com/console (log in met `dont.slice.me@gmail.com`)
   > **Testen en releasen** > **Testen** > **Interne test** > tab **Releases**. De bovenste release zegt "15 (0.37.1)". Het getal
   vooraan is je laatste versionCode. Kijk ook bij **Gesloten test** > **Track beheren** > tab **Releases**; neem het hoogste getal
   van de twee.
10a. Typ in het zwarte venster `npx cap open android` en druk op **Enter**.
     Je ziet: Android Studio opent je project. Wacht tot de balk onderaan niet meer bezig is.
10b. Klik links in de kolom **Project** (bovenaan die kolom staat **Android**) op het pijltje voor **Gradle Scripts** en dubbelklik
     op **build.gradle (Module :app)**.
11. Druk op **Ctrl+F**, typ `versionCode` en druk op **Enter**. Zet daar **`versionCode`** op je getal van stap 9 **plus 1**, en een
    paar regels lager **`versionName "0.38.0"`**. Uploadde je v0.37.1 als 15 (en daarna niets meer), dan is het **`versionCode 16`**.
    (Google weigert een getal dat al gebruikt is.) Druk op **Ctrl+S**.
12. Klik bovenaan op **Sync Now** als die balk verschijnt.
13. Klik bovenaan in het menu **Build** > **Generate Signed App Bundle or APK** > kies **Android App Bundle** > **Next**.
14. Typ je wachtwoord (dezelfde sleutel als altijd, `C:\Users\piete\sleutels\dontsliceme-upload.jks`) > **Next**.
15. Kies **release** > **Create**. Je ziet rechtsonder "Generate Signed Bundle: ... successfully".

Deel 3, uploaden naar de interne test:
16. Play Console: **Testen en releasen** > **Testen** > **Interne test** > **Nieuwe release maken**.
17. Klik bij **App-bundels** op **Uploaden**. Klik in het venster dat opent bovenaan in de adresbalk, typ
    `C:\Users\piete\dont-slice-me\native\android\app\release` en druk op **Enter**. Klik op `app-release.aab` en dan **Openen**.
    Je ziet: "16 (0.38.0)" (of jouw getal uit stap 11).
18a. Typ in het zwarte venster `notepad C:\Users\piete\dont-slice-me\store\winkelteksten.md` en druk op **Enter**.
18b. Druk in Kladblok op **Ctrl+F**, typ `Voor v0.38 in de interne en de gesloten test (vervangt` en druk op **Enter**. Sluit het zoekvenster.
     Selecteer met de muis het blok eronder, van `<nl-NL>` tot en met `</en-US>`, en druk op **Ctrl+C**.
18c. Klik in Play Console in het vak **Releaseopmerkingen**, druk op **Ctrl+A** en dan op **Ctrl+V**.
18d. **Volgende** > **Opslaan en publiceren**. Wacht tot er "Beschikbaar voor interne testers" staat.
19. **Werk al je toestellen tegelijk bij**: **allebei je telefoons** (S26+ en OnePlus 5) naar 0.38.0 via de Play Store, en speel je
    ook in Chrome op je pc, druk daar dan één keer op **Ctrl+F5**. Kijk bij het tandwiel: "Versie v0.38.0".

Deel 4, jouw test:
20. Typ in het zwarte venster `notepad C:\Users\piete\dont-slice-me\TESTLIJST-v0.38.md` en druk op **Enter**. Doe de testen per deel.
    Deel A kun je op je eigen spel doen; deel B pas vanaf level 200 (lees bovenaan waarom). Stuur me "test N ok" of wat je ziet.

Deel 5, Gegevensveiligheid (er komt geen nieuw vinkje bij):
21. Typ in het zwarte venster `notepad C:\Users\piete\dont-slice-me\PLAY-FORMULIEREN.md` en druk op **Enter**. Druk op **Ctrl+F**,
    typ `8.6 v0.38` en druk op **Enter**. Lees dat deel: de Meesterlijst toont je level en je Meesterkist-stappen, maar dat valt onder
    wat al aangevinkt staat. Je verstuurt niets apart.

Deel 6, dezelfde versie naar de gesloten test (pas na jouw test, als jij het goed vindt):
22. Play Console: **Testen** > **Gesloten test** > bij "Gesloten test - Alpha" **Track beheren**.
23. Tab **Releases** > **Nieuwe release maken**.
24. Klik **Toevoegen uit bibliotheek**, kies **16 (0.38.0)** (of jouw getal uit stap 11) en klik **Toevoegen aan release**.
25. Releaseopmerkingen: hetzelfde blok als in stap 18 (doe stap 18a tot 18c opnieuw als het niet meer op je klembord staat).
26. Klik **Volgende** en dan **Opslaan**.
27. Open het **Publicatieoverzicht** (links in het menu) en klik **Wijzigingen ter beoordeling sturen**. Je ziet: "In beoordeling".
    Na de controle door Google krijgen je testers de update.

Deel 7, de winkelvermelding (niet verplicht): de beschrijving blijft dezelfde (ze zegt al "Meer dan 200 levels"). Wil je de twee nieuwe
schermafbeeldingen tonen (het fruitblad met sterren en de Meesterreeks), dan:
28. Play Console: **Groeien** > **Winkelvermelding** > **Hoofdwinkelvermelding** (eerst Engels). Bij **Schermafbeeldingen voor
    telefoon** mogen er hoogstens 8 staan: verwijder er eerst twee van v0.37 die je het minst nodig vindt. Klik **Uploaden**, typ bovenaan
    in de adresbalk `C:\Users\piete\dont-slice-me\promo\screens`, druk op **Enter** en kies `v0.38-1-en.png` en `v0.38-2-en.png` (houd
    **Ctrl** ingedrukt terwijl je ze aanklikt). Bekijk ze eerst zelf.
29. Klik **Vertalingen beheren** > **Nederlands – nl-NL** en doe hetzelfde met `v0.38-1-nl.png` en `v0.38-2-nl.png`.
30. Klik **Opslaan**. Staat er in het **Publicatieoverzicht** een knop **Wijzigingen ter beoordeling sturen**, klik die dan.
Wat er in het spel verandert: onder level 200 niets, behalve één duidelijkere zin ("Proefschil van Lisa vangt het mes!"). Vanaf level 200: één kaart "Nieuw in v0.38"; op je fruitblad Fruitsterren (tot vijf
sterren per fruit, 10.000, 20.000, 40.000, 70.000 en 110.000 sap); onder Spelen een rij Proviand (Reserveschil, Noodschild, Kokspauze; je betaalt pas als de poging
begint en krijgt terug wat je niet gebruikte); in het menu een rij Meesterreeks met de Meesterkist (vijf regels; de eerste stap
20.000 sap) en de Meesterlijst. Vanaf level 201 de Meesterreeks: steeds moeilijker, elke 10 levels een meesterster (+25.000 sap).
Alles alleen in je eigen gewone pogingen; duels, toernooien en De Grote Redding blijven gelijk. Het privacybeleid zegt nu dat je level
en je Meesterkist-stappen vanaf level 201 in de Meesterlijst staan, met je naam of als "Speler". Oude spellen laden gewoon; er gaat niets
verloren.

**Productie met v0.38** (pas als v0.37 in productie staat; doe deze stappen in deze volgorde):
P1. Vraag Claude om de productieversie van v0.38. Claude laat dan `tools/v038/int/patch-v038-production.py` lopen (het productiescript
    van v0.38, niet meer dat van v0.37: echte reclame, de zin over testadvertenties weg, de reclame van een keukengang aan het einde van
    de poging, en de testknop "Meesterkist tijdelijk uit" weg) en zet het resultaat in je repo.
P2. Doe de server opnieuw, **voor** de app: stap 1a tot en met 3 hierboven (zelfde commando's), en daarna de controle van stap 5a tot
    en met 5e. Je ziet weer `v: 39` en `"mr1"`.
P3. Typ in het zwarte venster `cd C:\Users\piete\dont-slice-me\native` en druk op **Enter**, typ `npm run sync` en druk op **Enter**.
    Zet in Android Studio de versionCode op je laatste getal plus 1 (stap 9 tot en met 11; versionName blijft "0.38.0" of wat
    Claude zegt) en bouw de bundel (stap 12 tot en met 15).
P4. Upload ze eerst naar de **Interne test** (stap 16 tot en met 18d) met het blok "Voor v0.38 in productie" als releaseopmerkingen
    (zoek in Kladblok `Voor v0.38 in productie (later`). Werk je telefoon bij die in AdMob als testapparaat staat ("GSM Pieter"). Kijk:
    "Versie v0.38.0" bij het tandwiel, en op level 201 of hoger geen schakelaar "Meesterkist tijdelijk uit" meer op het tabblad
    Kist. Klopt iets niet, ga dan niet verder.
P5. **Productie** > **Nieuwe release maken** > **Toevoegen uit bibliotheek** > kies de bundel van stap P3 > releaseopmerkingen: het
    blok "Voor v0.38 in productie" > **Gefaseerde uitrol**: **20 procent** > **Volgende** > **Ter beoordeling sturen**.
P6. Loopt het een paar dagen goed (geen crashes, geen klachten)? **Productie** > tab **Releases** > **Uitrol beheren** > **Uitrol
    vergroten** > 100 procent.

Wat jij moet doen bij v0.38.1 (3 december 2026; de dingen uit jouw test van v0.38.0: medailles op de Menukaart, gloeiende
Fruitsterren, de Meesterkist onder de Gereedschapskist, vijf nieuwe regels in de Meesterkist en de schakelaar "Meesterkist tijdelijk uit"
weg; bevat v0.38.0, dus je uploadt alleen v0.38.1). Bij elke stap staan de exacte toetsen en commando's.
Deze keer is er **geen `firebase deploy`**: de server blijft versie 39, die je bij v0.38 al klaarzette. Je zet niets in
`AndroidManifest.xml`, `npm install` is niet nodig en er komt geen nieuw product bij.
- v0.38.0 staat in je interne test als 16. v0.38.1 wordt **versionCode 17** met versionName **"0.38.1"**.
- Eerst de **interne test** (jouw test, `TESTLIJST-v0.38.1.md`), daarna, als jij het goed vindt, de **gesloten test** (deel 5). Je
  gesloten testers kregen 0.38.0 nooit: voor hen is 0.38.1 meteen heel v0.38.
- **Werk al je toestellen tegelijk bij** (stap 12).
- "Het zwarte venster" is het opdrachtvenster van Windows. Sluit je het tussendoor, open het dan opnieuw zoals in stap 1a en 1b.

Deel 1, ophalen en kijken of de server van v0.38 er staat (niets uitrollen):
1a. Druk op de **Windows-toets**, typ `cmd` en druk op **Enter**.
    Je ziet: een zwart venster met een knipperend streepje.
1b. Typ `cd C:\Users\piete\dont-slice-me` en druk op **Enter**.
    Je ziet: vooraan de regel staat nu `C:\Users\piete\dont-slice-me>`.
1c. Typ `git pull` en druk op **Enter**.
    Je ziet: een lijst met bestanden en op het einde iets als "files changed".
2. Doe de controle van stap 5a tot en met 5e bij "Wat jij moet doen bij v0.38" hierboven (Chrome, **F12**, tabblad **Console**,
   `await dontsliceme.NET.call('hello', {})`). Je ziet weer `v: 39` en `"mr1"`. Zie je `v: 38` of geen `mr1`? Dan staat de server
   van v0.38 er nog niet: doe eerst deel 1 van "Wat jij moet doen bij v0.38" (stap 1a tot en met 5e) en stuur me wat je ziet.

Deel 2, de app bouwen:
3. Typ in het zwarte venster `cd C:\Users\piete\dont-slice-me\native` en druk op **Enter**.
   Je ziet: vooraan de regel staat `C:\Users\piete\dont-slice-me\native>`.
4. Typ `npm run sync` en druk op **Enter**. Wacht tot het klaar is (je kunt weer typen). Je ziet zoals vorige keer
   `large screens (screen.portrait optional): ON`, `app push (FCM): ON` en `exact alarms (SCHEDULE_EXACT_ALARM): removed`.
5. Kijk je laatste versionCode na: open Chrome, ga naar https://play.google.com/console (log in met `dont.slice.me@gmail.com`)
   > **Testen en releasen** > **Testen** > **Interne test** > tab **Releases**. De bovenste release zegt "16 (0.38.0)".
6a. Typ in het zwarte venster `npx cap open android` en druk op **Enter**.
    Je ziet: Android Studio opent je project. Wacht tot de balk onderaan niet meer bezig is.
6b. Klik links in de kolom **Project** (bovenaan die kolom staat **Android**) op het pijltje voor **Gradle Scripts** en dubbelklik
    op **build.gradle (Module :app)**.
7. Druk op **Ctrl+F**, typ `versionCode` en druk op **Enter**. Zet daar **`versionCode 17`** (het getal van stap 5 plus 1) en een paar
   regels lager **`versionName "0.38.1"`**. (Google weigert een getal dat al gebruikt is.) Druk op **Ctrl+S**.
8. Klik bovenaan op **Sync Now** als die balk verschijnt.
9. Klik bovenaan in het menu **Build** > **Generate Signed App Bundle or APK** > kies **Android App Bundle** > **Next**.
10. Typ je wachtwoord (dezelfde sleutel als altijd, `C:\Users\piete\sleutels\dontsliceme-upload.jks`) > **Next**. Kies **release** >
    **Create**. Je ziet rechtsonder "Generate Signed Bundle: ... successfully".

Deel 3, uploaden naar de interne test:
11a. Play Console: **Testen en releasen** > **Testen** > **Interne test** > **Nieuwe release maken**.
11b. Klik bij **App-bundels** op **Uploaden**. Klik in het venster dat opent bovenaan in de adresbalk, typ
     `C:\Users\piete\dont-slice-me\native\android\app\release` en druk op **Enter**. Klik op `app-release.aab` en dan **Openen**.
     Je ziet: "17 (0.38.1)".
11c. Typ in het zwarte venster `notepad C:\Users\piete\dont-slice-me\store\winkelteksten.md` en druk op **Enter**.
11d. Druk in Kladblok op **Ctrl+F**, typ `Voor v0.38.1 in de interne en de gesloten test (vervangt` en druk op **Enter**. Sluit het
     zoekvenster. Selecteer met de muis het blok eronder, van `<nl-NL>` tot en met `</en-US>`, en druk op **Ctrl+C**.
11e. Klik in Play Console in het vak **Releaseopmerkingen**, druk op **Ctrl+A** en dan op **Ctrl+V**.
11f. **Volgende** > **Opslaan en publiceren**. Wacht tot er "Beschikbaar voor interne testers" staat.
12. **Werk al je toestellen tegelijk bij**: **allebei je telefoons** (S26+ en OnePlus 5) naar 0.38.1 via de Play Store, en speel je ook
    in Chrome op je pc, druk daar dan één keer op **Ctrl+F5**. Kijk bij het tandwiel: "Versie v0.38.1".

Deel 4, jouw test:
13. Typ in het zwarte venster `notepad C:\Users\piete\dont-slice-me\TESTLIJST-v0.38.1.md` en druk op **Enter**. Doe de testen per deel
    en stuur me "test N ok" of wat je ziet. Gegevensveiligheid: er verandert niets, je vult niets opnieuw in.

Deel 5, dezelfde versie naar de gesloten test "Alpha" (pas na jouw test, als jij het goed vindt):
14. Play Console: **Testen en releasen** > **Testen** > **Gesloten test** > bij "Gesloten test - Alpha" **Track beheren**.
15. Tab **Releases** > **Nieuwe release maken**.
16. Klik **Toevoegen uit bibliotheek**, kies **17 (0.38.1)** en klik **Toevoegen aan release**. Kies niet 16 (0.38.0): je gesloten
    testers slaan 0.38.0 over.
17. Releaseopmerkingen: hetzelfde blok als in stap 11d (doe stap 11c tot en met 11e opnieuw als het niet meer op je klembord staat). Het
    blok beschrijft heel v0.38, want je gesloten testers kregen 0.38.0 nooit.
18. Klik **Volgende** en dan **Opslaan**.
19. Open het **Publicatieoverzicht** (links in het menu) en klik **Wijzigingen ter beoordeling sturen**. Je ziet: "In beoordeling".
    Na de controle door Google krijgen je testers de update.

Deel 6, de schermafbeeldingen (niet verplicht): de vier bestanden `promo/screens/v0.38-1-<taal>.png` en `v0.38-2-<taal>.png` zijn opnieuw
gemaakt met 0.38.1 (de gloeiende sterren en de nieuwe regels van de kist). Wil je ze tonen, volg dan deel 7 van "Wat jij moet doen bij
v0.38" (stap 28 tot en met 30). Staan de oude van v0.38 al in je winkelvermelding, verwijder die dan eerst.

Wat er in het spel verandert: in je Eetzaal (vanaf level 120) toont de Menukaart medailles in plaats van sterren, met "Nog ... levels
tot ..." op elk kaartje zonder diamant; vanaf level 200 staan je Fruitsterren ook op de Menukaart, gloeit een gekochte ster geel en
staat de Meesterkist in je keuken onder de Gereedschapskist; de Meesterkist heeft vijf nieuwe regels (Kalme keuken, Meesterschil, Snelle
pluk, Goudader en Sapkracht; zelfde prijzen, de eerste stap 20.000 sap) en geen schakelaar meer. Oude spellen laden gewoon; er gaat niets
verloren.

**Productie met v0.38.1**: de productie van v0.38 gebeurt nu met deze versie. Als v0.37 in productie staat, volg je "Productie met v0.38"
(stap P1 tot en met P6 hierboven) met versionName "0.38.1" en een versionCode hoger dan 17 (je laatste getal plus 1). Gebruik bij stap
P4 en P5 het blok "Voor v0.38.1 in productie" (zoek in Kladblok `Voor v0.38.1 in productie (later`), niet dat van v0.38. Bij het tandwiel
staat dan "Versie v0.38.1". De schakelaar "Meesterkist tijdelijk uit" bestaat in 0.38.1 al niet meer; bij stap P4 kijk je dus alleen
of hij er nog altijd niet is.

**Let op:** dit deel doe je niet meer apart. Het zit in "Wat jij moet doen bij v0.41 (bevat v0.38.2, v0.39 en v0.40)" hieronder.

Wat jij moet doen bij v0.38.2 (6 december 2026; jouw keuzes van 3 tot en met 6 december: het toernooi elke week De Grote Redding, de
Fruitkatapult in de Fruitmarkt, de korte reclame vóór je uitslag en minder gratis hartjes; bevat v0.38.1, dus je uploadt alleen
v0.38.2). Bij elke stap staan de exacte toetsen en commando's.
Deze keer is er weer **één `firebase deploy`**, en die doe je **eerst**, met daarna een **controle** (stap 4): pas als de server zegt dat
hij versie 40 is, upload je de app. Je zet niets in `AndroidManifest.xml`, `npm install` is niet nodig en er komt geen nieuw product
bij.
- v0.38.1 staat in je interne en je gesloten test als 17. v0.38.2 wordt **versionCode 18** met versionName **"0.38.2"**.
- Eerst de **interne test** (jouw test, `TESTLIJST-v0.38.2.md`), daarna, als jij het goed vindt, de **gesloten test** (deel 6).
  **Geen productie**: v0.38.2 gaat niet naar productie, de productie wacht op v0.39.
- Doe de `firebase deploy` liefst nog **vóór maandag 7 december** (dan begint een nieuwe toernooiweek). Lukt dat niet, doe hem dan in
  elk geval vóór je de app uploadt: een app 0.38.2 met de oude server krijgt zijn toernooiscore in de meeste weken niet op de server.
- Het **privacybeleid** is veranderd (de zin over de korte reclame): upload de app pas als het nieuwe `privacy.html` online staat
  (deel 3).
- **Werk al je toestellen tegelijk bij** (stap 16).
- Mislukt de `firebase deploy` of de controle van stap 4? Upload de app dan niet en stuur me wat je ziet.
- "Het zwarte venster" is het opdrachtvenster van Windows. Sluit je het tussendoor, open het dan opnieuw zoals in stap 1a en 1b.

Deel 1, de server (eerst; de apps 0.38.1 en ouder van je testers blijven werken):
1a. Druk op de **Windows-toets**, typ `cmd` en druk op **Enter**.
    Je ziet: een zwart venster met een knipperend streepje.
1b. Typ `cd C:\Users\piete\dont-slice-me` en druk op **Enter**.
    Je ziet: vooraan de regel staat nu `C:\Users\piete\dont-slice-me>`.
1c. Typ `git pull` en druk op **Enter**.
    Je ziet: een lijst met bestanden en op het einde iets als "files changed".
2. Typ `cd C:\Users\piete\dont-slice-me\native\tourney` en druk op **Enter**.
   Je ziet: vooraan de regel staat `C:\Users\piete\dont-slice-me\native\tourney>`.
3. Typ `firebase deploy --only functions,firestore,database` en druk op **Enter**. Het is hetzelfde commando als bij v0.38.
   Je ziet onder meer dat de functie `tourney` bijgewerkt wordt en op het einde "Deploy complete!".
   - Deze keer komt er **geen nieuwe index** bij en de regels veranderen niet. Je hoeft dus niet te wachten in de Firebase-console.
   - Vraagt `firebase` of hij opruimregels of indexen mag **verwijderen** ("delete"), typ dan **N** en druk op **Enter**.
   - Staat er een fout over inloggen (bijvoorbeeld "Failed to authenticate" of "firebase login")? Typ dan
     `firebase login --reauth` en druk op **Enter**, log in Chrome in met hetzelfde Google-account als altijd, en doe stap 3 opnieuw.
4. **De controle (de POORT; zonder dit geen upload).**
4a. Ga in Chrome naar https://pietertmortier-lab.github.io/dont-slice-me/ . Wacht tot je het menu van het spel ziet.
4b. Druk op **F12**. Klik in het venster dat opent op het tabblad **Console**.
4c. Klik onderaan in de Console en **typ** (niet plakken) precies: `await dontsliceme.NET.call('hello', {})` en druk op **Enter**.
    Je ziet: een regel die begint met `{ok: true, v: 40, caps: Array`. Klik op het pijltje vooraan die regel en dan op het
    pijltje voor `caps`: in de lijst staan nog altijd `"pz1"` en `"mr1"`.
4d. Zie je `v: 39` of `null`? Wacht 2 minuten en doe stap 4c opnieuw. Nog altijd niet? Upload de app dan **niet** en stuur me een
    schermafbeelding.
4e. Druk op **F12** om het venster weer te sluiten.
5. Je telefoons hebben nog 0.38.1: open de app op de S26+, tik **Spelen** > **Toernooi** en speel één ronde.
   Je ziet: geen foutmelding. (Vanaf maandag 7 december komt de score van een oude app in 4 van de 5 weken niet meer op de server,
   tot die app bijgewerkt is; op het toestel zelf telt de ronde gewoon. Daarom werk je straks alles tegelijk bij.)

Deel 2, de app bouwen:
6. Typ in het zwarte venster `cd C:\Users\piete\dont-slice-me\native` en druk op **Enter**.
   Je ziet: vooraan de regel staat `C:\Users\piete\dont-slice-me\native>`.
7. Typ `npm run sync` en druk op **Enter**. Wacht tot het klaar is (je kunt weer typen). Je ziet zoals vorige keer
   `large screens (screen.portrait optional): ON`, `app push (FCM): ON` en `exact alarms (SCHEDULE_EXACT_ALARM): removed`.
8. Kijk je laatste versionCode na: open Chrome, ga naar https://play.google.com/console (log in met `dont.slice.me@gmail.com`)
   > **Testen en releasen** > **Testen** > **Interne test** > tab **Releases**. De bovenste release zegt "17 (0.38.1)". Kijk ook bij
   **Gesloten test** > **Track beheren** > tab **Releases**; neem het hoogste getal van de twee.
9a. Typ in het zwarte venster `npx cap open android` en druk op **Enter**.
    Je ziet: Android Studio opent je project. Wacht tot de balk onderaan niet meer bezig is.
9b. Klik links in de kolom **Project** (bovenaan die kolom staat **Android**) op het pijltje voor **Gradle Scripts** en dubbelklik
    op **build.gradle (Module :app)**.
10. Druk op **Ctrl+F**, typ `versionCode` en druk op **Enter**. Zet daar **`versionCode 18`** (het getal van stap 8 plus 1) en een paar
    regels lager **`versionName "0.38.2"`**. (Google weigert een getal dat al gebruikt is.) Druk op **Ctrl+S**.
11. Klik bovenaan op **Sync Now** als die balk verschijnt.
12. Klik bovenaan in het menu **Build** > **Generate Signed App Bundle or APK** > kies **Android App Bundle** > **Next**.
13. Typ je wachtwoord (dezelfde sleutel als altijd, `C:\Users\piete\sleutels\dontsliceme-upload.jks`) > **Next**. Kies **release** >
    **Create**. Je ziet rechtsonder "Generate Signed Bundle: ... successfully".

Deel 3, het nieuwe privacybeleid online (voor de upload):
14. Het nieuwe `privacy.html` zit in je repo (je haalde het op in stap 1c) en staat dan vanzelf op je website. Open in Chrome
    https://pietertmortier-lab.github.io/dont-slice-me/privacy.html en druk op **Ctrl+F5**.
    Je ziet: bovenaan "Laatst bijgewerkt: 6 december 2026 (spelversie 0.38.2, Android-app op Google Play)." Druk op **Ctrl+F**, typ
    `voor je uitslag` en druk op **Enter**: de zin zegt dat de korte reclame komt "aan het einde van een poging en voor je uitslag,
    nooit terwijl je speelt". Staat er nog een oudere datum? Wacht 5 minuten en druk opnieuw op **Ctrl+F5**. Nog altijd oud? Upload
    de app dan niet en stuur me een schermafbeelding. De link naar het privacybeleid in Play Console blijft dezelfde.

Deel 4, uploaden naar de interne test:
15a. Play Console: **Testen en releasen** > **Testen** > **Interne test** > **Nieuwe release maken**.
15b. Klik bij **App-bundels** op **Uploaden**. Klik in het venster dat opent bovenaan in de adresbalk, typ
     `C:\Users\piete\dont-slice-me\native\android\app\release` en druk op **Enter**. Klik op `app-release.aab` en dan **Openen**.
     Je ziet: "18 (0.38.2)".
15c. Typ in het zwarte venster `notepad C:\Users\piete\dont-slice-me\store\winkelteksten.md` en druk op **Enter**.
15d. Druk in Kladblok op **Ctrl+F**, typ `Voor v0.38.2 in de interne en de gesloten test (vervangt` en druk op **Enter**. Sluit het
     zoekvenster. Selecteer met de muis het blok eronder, van `<nl-NL>` tot en met `</en-US>`, en druk op **Ctrl+C**.
15e. Klik in Play Console in het vak **Releaseopmerkingen**, druk op **Ctrl+A** en dan op **Ctrl+V**.
15f. **Volgende** > **Opslaan en publiceren**. Wacht tot er "Beschikbaar voor interne testers" staat.
16. **Werk al je toestellen tegelijk bij**: **allebei je telefoons** (S26+ en OnePlus 5) naar 0.38.2 via de Play Store, en speel je ook
    in Chrome op je pc, druk daar dan één keer op **Ctrl+F5**. Kijk bij het tandwiel: "Versie v0.38.2".

Deel 5, jouw test:
17. Typ in het zwarte venster `notepad C:\Users\piete\dont-slice-me\TESTLIJST-v0.38.2.md` en druk op **Enter**. Doe de testen per deel
    en stuur me "test N ok" of wat je ziet. De reclame (deel C) test je op je telefoon. Gegevensveiligheid: er verandert niets, je
    vult niets opnieuw in (geen nieuw soort gegevens).

Deel 6, dezelfde versie naar de gesloten test "Alpha" (pas na jouw test, als jij het goed vindt):
18. Play Console: **Testen en releasen** > **Testen** > **Gesloten test** > bij "Gesloten test - Alpha" **Track beheren**.
19. Tab **Releases** > **Nieuwe release maken**.
20. Klik **Toevoegen uit bibliotheek**, kies **18 (0.38.2)** en klik **Toevoegen aan release**. Kies niet 17 (0.38.1).
21. Releaseopmerkingen: hetzelfde blok als in stap 15d (doe stap 15c tot en met 15e opnieuw als het niet meer op je klembord staat).
22. Klik **Volgende** en dan **Opslaan**.
23. Open het **Publicatieoverzicht** (links in het menu) en klik **Wijzigingen ter beoordeling sturen**. Je ziet: "In beoordeling".
    Na de controle door Google krijgen je testers de update. Vraag je testers om meteen bij te werken (hun toernooiscore komt pas weer
    op de server als ze 0.38.2 hebben).

Deel 7, de winkelvermelding (niet verplicht; pas als 0.38.2 in de gesloten test staat): in de beschrijving van v0.37 kloppen drie regels
niet meer (het toernooi, de Fruitmarkt en Stop hier).
24. Play Console: **Groeien** > **Winkelvermelding** > **Hoofdwinkelvermelding** (eerst Engels).
25. Typ in het zwarte venster `notepad C:\Users\piete\dont-slice-me\store\winkelteksten.md` en druk op **Enter**. Druk op **Ctrl+F**,
    typ `English (v0.38.2)` en druk op **Enter**. Kopieer de volledige beschrijving (van "You are the fruit." tot en met
    "dont.slice.me@gmail.com.") en plak ze in het vak **Volledige beschrijving** (klik in het vak, **Ctrl+A**, **Ctrl+V**). De korte
    beschrijving blijft dezelfde.
26. Klik **Vertalingen beheren** > **Nederlands – nl-NL** en doe stap 25 met de Nederlandse tekst: zoek in Kladblok
    `Nederlands (v0.38.2)` en kopieer van "Jij bent het fruit." tot en met "dont.slice.me@gmail.com.".
27. Klik **Opslaan**. Staat er in het **Publicatieoverzicht** een knop **Wijzigingen ter beoordeling sturen**, klik die dan.

Deel 8, de reclame-controles in AdMob en Play Console (mag nu al; verplicht vóór de productie met v0.39): doe stap 29e bij
"Productie met v0.36" (de controles 1 tot en met 10), en schrijf op wat je zag. De korte reclame komt in 0.38.2 al vóór je uitslag en
de reclame midden in een poging is weg, ook in de testversie: zo volgt het spel de raad uit 29d.

Wat er in het spel verandert: het toernooi is elke week De Grote Redding (de oude toernooien zijn weg, wat je ermee verdiende houd je);
de Fruitmarkt speel je met de Fruitkatapult (tikken, of zelf mikken voor "Raak!"); de korte reclame komt na de snee en vóór je uitslag,
nooit na een knop en nooit als je zelf stopt, en de reclame midden in een poging is weg; gewonnen hartjes vullen aan tot je maximum en
daarboven worden ze sap, **Stop hier** geeft je hartje 1 keer per dag terug en er is 1 Pech-hartje per dag. Oude spellen laden gewoon; er
gaat niets verloren.

**Let op:** dit deel doe je niet meer apart. Het zit in "Wat jij moet doen bij v0.41 (bevat v0.38.2, v0.39 en v0.40)" hieronder.

Wat jij moet doen bij v0.39 (december 2026; Het Plein: het tabblad Plein, twee pleinen om te herstellen met Blaadjes, de gebouwen en hun
hulp op de Fruitmarkt, elke dag een oogst, de balk bovenaan en het Fruitboek; bevat v0.38.2, dus je uploadt alleen v0.39). Bij elke stap
staan de exacte toetsen en commando's.
Deze keer is er **geen `firebase deploy`**: de server blijft versie 40 en er verandert niets aan de server, de regels of de indexen. Je
zet niets in `AndroidManifest.xml`, `npm install` is niet nodig, er komt geen nieuw product bij en het privacybeleid blijft hetzelfde.
- v0.38.2 ging op als versionCode 18. v0.39 wordt **versionCode 19** met versionName **"0.39.0"**.
- Eerst de **interne test** (jouw test, `TESTLIJST-v0.39.md`), daarna, als jij het goed vindt, de **gesloten test** (deel 5).
- **Nieuw in de app: de map `art`** met 8 prenten (samen 704 KB). Ze zit in je repo en `npm run sync` neemt ze mee (stap 4). Zonder die
  map stopt `npm run sync` met een fout: dan bouw je de app niet en stuur je me wat je ziet.
- **Werk liefst al je toestellen tegelijk bij** (stap 13). Een oud toestel houdt je Plein wel bij, maar toont het niet.
- "Het zwarte venster" is het opdrachtvenster van Windows. Sluit je het tussendoor, open het dan opnieuw zoals in stap 1a en 1b.

Deel 1, ophalen:
1a. Druk op de **Windows-toets**, typ `cmd` en druk op **Enter**.
    Je ziet: een zwart venster met een knipperend streepje.
1b. Typ `cd %USERPROFILE%\dont-slice-me` en druk op **Enter**.
    Je ziet: vooraan de regel staat nu de map `dont-slice-me`.
1c. Typ `git pull` en druk op **Enter**.
    Je ziet: een lijst met bestanden en op het einde iets als "files changed".
2. Typ `dir art` en druk op **Enter**.
   Je ziet: 8 bestanden die eindigen op `.webp` (onder meer `p1-heel.1.webp`, `p2-heel.1.webp` en `plein-spul.2.webp`).

Deel 2, de app bouwen:
3. Typ `cd native` en druk op **Enter**.
   Je ziet: vooraan de regel staat nu `...\dont-slice-me\native>`.
4. Typ `npm run sync` en druk op **Enter**. Wacht tot het klaar is (je kunt weer typen).
   Je ziet zoals vorige keer `large screens (screen.portrait optional): ON`, `app push (FCM): ON` en `exact alarms (SCHEDULE_EXACT_ALARM):
   removed`, en nieuw: **`art: 8 files, 704 KB`**. Staat er `art: missing in art/` of `art: the folder art/ is missing`? Stop dan en stuur
   me wat je ziet.
5. Kijk je laatste versionCode na: open Chrome, ga naar Play Console en log in met het Google-account van het spel > **Testen en
   releasen** > **Testen** > **Interne test** > tab **Releases**. De bovenste release zegt "18 (0.38.2)". Kijk ook bij **Gesloten test** >
   **Track beheren** > tab **Releases**; neem het hoogste getal van de twee.
6a. Typ in het zwarte venster `npx cap open android` en druk op **Enter**.
    Je ziet: Android Studio opent je project. Wacht tot de balk onderaan niet meer bezig is.
6b. Klik links in de kolom **Project** (bovenaan die kolom staat **Android**) op het pijltje voor **Gradle Scripts** en dubbelklik op
    **build.gradle (Module :app)**.
7. Druk op **Ctrl+F**, typ `versionCode` en druk op **Enter**. Zet daar **`versionCode 19`** (het getal van stap 5 plus 1) en een paar
   regels lager **`versionName "0.39.0"`**. (Google weigert een getal dat al gebruikt is.) Druk op **Ctrl+S**.
8. Klik bovenaan op **Sync Now** als die balk verschijnt.
9. Klik bovenaan in het menu **Build** > **Generate Signed App Bundle or APK** > kies **Android App Bundle** > **Next**.
10. Typ je wachtwoord (dezelfde sleutel als altijd) > **Next**. Kies **release** > **Create**. Je ziet rechtsonder "Generate Signed
    Bundle: ... successfully".

Deel 3, uploaden naar de interne test:
11a. Play Console: **Testen en releasen** > **Testen** > **Interne test** > **Nieuwe release maken**.
11b. Klik bij **App-bundels** op **Uploaden**. Klik in het venster dat opent bovenaan in de adresbalk, typ
     `%USERPROFILE%\dont-slice-me\native\android\app\release` en druk op **Enter**. Klik op `app-release.aab` en dan **Openen**.
     Je ziet: "19 (0.39.0)".
11c. Typ in het zwarte venster `notepad %USERPROFILE%\dont-slice-me\store\winkelteksten.md` en druk op **Enter**.
11d. Druk in Kladblok op **Ctrl+F**, typ `Voor v0.39 in de interne en de gesloten test (vervangt` en druk op **Enter**. Sluit het
     zoekvenster. Selecteer met de muis het blok eronder, van `<nl-NL>` tot en met `</en-US>`, en druk op **Ctrl+C**.
11e. Klik in Play Console in het vak **Releaseopmerkingen**, druk op **Ctrl+A** en dan op **Ctrl+V**.
11f. **Volgende** > **Opslaan en publiceren**. Wacht tot er "Beschikbaar voor interne testers" staat.
12. Je website: de nieuwe versie (met de map `art`) staat vanzelf op je testpagina zodra ze in je repo staat (die haalde je op in stap
    1c). Open je testpagina in Chrome en druk op **Ctrl+F5**. Tik **Spelen** > **Plein**.
    Je ziet: het geschilderde plein (geen grijze vakken). Zie je na 1 minuut nog alleen grijze vakken? Stuur me een schermafbeelding.
13. **Werk al je toestellen tegelijk bij**: je telefoon naar 0.39.0 via de Play Store, en speel je ook in Chrome op je pc, druk daar dan
    één keer op **Ctrl+F5**. Kijk bij het tandwiel: "Versie v0.39.0" (in Chrome: "Prototype v0.39.0").

Deel 4, jouw test:
14. Typ in het zwarte venster `notepad %USERPROFILE%\dont-slice-me\TESTLIJST-v0.39.md` en druk op **Enter**. Doe de testen per deel en
    stuur me "test N ok" of wat je ziet. Gegevensveiligheid: er verandert niets, je vult niets opnieuw in (je voortgang op het Plein is
    gewoon spelvoortgang in hetzelfde spel; geen nieuw soort gegevens).

Deel 5, dezelfde versie naar de gesloten test "Alpha" (pas na jouw test, als jij het goed vindt):
15. Play Console: **Testen en releasen** > **Testen** > **Gesloten test** > bij "Gesloten test - Alpha" **Track beheren**.
16. Tab **Releases** > **Nieuwe release maken**.
17. Klik **Toevoegen uit bibliotheek**, kies **19 (0.39.0)** en klik **Toevoegen aan release**. Kies niet 18 (0.38.2).
18. Releaseopmerkingen: hetzelfde blok als in stap 11d (doe stap 11c tot en met 11e opnieuw als het niet meer op je klembord staat).
19. Klik **Volgende** en dan **Opslaan**.
20. Open het **Publicatieoverzicht** (links in het menu) en klik **Wijzigingen ter beoordeling sturen**. Je ziet: "In beoordeling". Na
    de controle door Google krijgen je testers de update.

Deel 6, de productie (pas als jij het zegt, na je test): de productie wachtte op v0.39. Doe ze niet op eigen houtje: eerst jouw test,
daarna de reclame-controles (stap 29e bij "Productie met v0.36", de controles 1 tot en met 10), en dan zet Claude de productieschakelaar
voor 0.39.0 (echte reclame in plaats van testreclame, de zin over testreclame uit het privacybeleid). Daarvoor komt dan een aparte lijst.

Wat er in het spel verandert: onder Spelen staat een nieuw tabblad **Plein** (rechts van Levels). Met Blaadjes uit je levels herstel je
klusje per klusje twee pleinen (het Marktplein en De Boomgaard), met bedjes voor je fruit, hulp voor je katapult op de Fruitmarkt, je
keuken op het plein, een feest met een reeksschild als een plein af is en daarna **"Volgend hoofdstuk komt eraan!"**; elke dag een oogst
die een fooi geeft op je volgende Fruitmarkt; het Fruitboek bij Verzamel > Fruit. Oude spellen laden gewoon; er gaat niets verloren.

Wat jij moet doen bij v0.41 (bevat v0.38.2, v0.39 en v0.40) (8 december 2026;
de Messenaanval begint op Plein 1, de Eetzaal als gebouw op Plein 1, een duidelijkere Messenaanval en klare testprofielen, samen
met alles van v0.38.2, v0.39 en v0.40). Bij elke stap staan de exacte toetsen en commando's.
**Dit deel vervangt "Wat jij moet doen bij v0.38.2" en "Wat jij moet doen bij v0.39" hierboven, en ook de lijst voor v0.40 die je
eerder kreeg.** Die versies gingen nooit naar Google Play. Je doet alles in één keer, in de 7 stappen hieronder, in deze volgorde. Doe die
oudere delen dus niet meer apart.
- **Eerst de server** (stap 1): één `firebase deploy` en een **controle**, **vóór je test**. Zonder de nieuwe server komt de score van het
  wekelijkse toernooi (De Grote Redding) meestal niet op de server. De server blijft daarna versie 40: v0.39, v0.40 en v0.41 veranderen
  er niets aan.
- Daarna het **privacybeleid** (stap 2) en de **push** (stap 3). "Push" wil zeggen: Claude zet de nieuwe versie van je map online. Dat
  gebeurt **alleen na jouw ja**. Daarna staan je testpagina en het nieuwe privacybeleid online. Upload de app pas als het nieuwe
  privacybeleid online staat.
- v0.38.1 staat in je interne en je gesloten test als 17. v0.41 wordt **versionCode 18** met versionName **"0.41.0"** (stap 5).
- Eerst de **interne test** (jouw test, `TESTLIJST-v0.41.md`, met de testprofielen), daarna, als jij het goed vindt, de **gesloten test**
  (stap 6). De **productie** pas na jouw test en de reclame-controles, met een eigen lijst (stap 7).
- Je zet niets in `AndroidManifest.xml`, `npm install` is niet nodig en er komt geen nieuw product bij.
- **Werk al je toestellen tegelijk bij** (stap 6g).
- Mislukt de `firebase deploy` of de controle van stap 1? Upload de app dan niet en stuur me wat je ziet.
- "Het zwarte venster" is het opdrachtvenster van Windows. Sluit je het tussendoor, open het dan opnieuw zoals in stap 1a en 1b.

**Stap 1. De server: `firebase deploy` en de controle `v: 40`** (eerst; de apps 0.38.1 van je testers blijven werken)
1a. Druk op de **Windows-toets**, typ `cmd` en druk op **Enter**.
    Je ziet: een zwart venster met een knipperend streepje.
1b. Typ `cd %USERPROFILE%\dont-slice-me` en druk op **Enter**.
    Je ziet: vooraan de regel staat nu de map `dont-slice-me`.
1c. Typ `git log -1 --oneline` en druk op **Enter**. (Je hoeft niets op te halen: Claude zette v0.41 al in deze map op je pc.)
    Je ziet: één regel met een code en daarna **`v0.41 test version`**. Staat er iets anders? Stop dan en stuur me wat je ziet.
1d. Typ `cd native\tourney` en druk op **Enter**.
    Je ziet: vooraan de regel staat nu `...\dont-slice-me\native\tourney>`.
1e. Typ `firebase deploy --only functions,firestore,database` en druk op **Enter**. Het is hetzelfde commando als bij v0.38.
    Je ziet onder meer dat de functie `tourney` bijgewerkt wordt en op het einde "Deploy complete!".
    - Er komt **geen nieuwe index** bij en de regels veranderen niet. Je hoeft dus niet te wachten in de Firebase-console.
    - Vraagt `firebase` of hij opruimregels of indexen mag **verwijderen** ("delete"), typ dan **N** en druk op **Enter**.
    - Staat er een fout over inloggen (bijvoorbeeld "Failed to authenticate" of "firebase login")? Typ dan `firebase login --reauth` en
      druk op **Enter**, log in Chrome in met hetzelfde Google-account als altijd, en doe stap 1e opnieuw.
1f. **De controle (de POORT; zonder dit geen upload).** Open je testpagina in Chrome. Wacht tot je het menu van het spel ziet.
1g. Druk op **F12**. Klik in het venster dat opent op het tabblad **Console** (de Console is een venster waarin je een opdracht aan de
    pagina geeft).
1h. Klik onderaan in de Console en **typ** (niet plakken) precies: `await dontsliceme.NET.call('hello', {})` en druk op **Enter**.
    Je ziet: een regel die begint met `{ok: true, v: 40, caps: Array`. Klik op het pijltje vooraan die regel en dan op het pijltje voor
    `caps`: in de lijst staan `"pz1"` en `"mr1"`.
1i. Zie je `v: 39` of `null`? Wacht 2 minuten en doe stap 1h opnieuw. Nog altijd niet? Upload de app dan **niet** en stuur me een
    schermafbeelding.
1j. Druk op **F12** om het venster weer te sluiten.
1k. Je telefoon heeft nog 0.38.1: open de app op de S26+, tik **Spelen** > **Toernooi** en speel één ronde.
    Je ziet: geen foutmelding. (De score van een oude app komt in de meeste weken niet meer op de server, tot die app bijgewerkt is; op het
    toestel zelf telt de ronde gewoon. Daarom werk je straks alles tegelijk bij.)

**Stap 2. Het nieuwe privacybeleid (`privacy.html`)**
Het privacybeleid is de pagina met de privacyregels waar Google Play naar wijst. Twee dingen zijn nieuw: de zin van v0.38.2 over de korte
reclame ("aan het einde van een poging en voor je uitslag, nooit terwijl je speelt") en de datum voor spelversie 0.41.0. Het nieuwe
bestand staat al in je map. Het gaat online met de push van stap 3. Hier kijk je het eerst na op je pc.
2a. Typ in het zwarte venster `cd %USERPROFILE%\dont-slice-me` en druk op **Enter**. Typ dan `start privacy.html` en druk op **Enter**.
    Je ziet: je browser opent het privacybeleid. Bovenaan staat
    "Laatst bijgewerkt: 8 december 2026 (spelversie 0.41.0, Android-app op Google Play)."
2b. Druk op **Ctrl+F**, typ `voor je uitslag` en druk op **Enter**.
    Je ziet: de zin zegt dat de korte reclame komt "aan het einde van een poging en voor je uitslag, nooit terwijl je speelt".
    Staat er iets anders? Stop dan en stuur me een schermafbeelding. Sluit daarna het venster van je browser.

**Stap 3. De push van je repo, alleen na jouw ja**
3a. Stuur me **"deploy ok, push maar"**, met wat je zag in stap 1h. Claude zet je repo pas online na jouw ja; vóór die ja wordt er
    niets online gezet. Wacht tot ik zeg dat het gebeurd is.
    Daarna staan de nieuwe versie op je testpagina en het nieuwe `privacy.html` op je website.
3b. Open je testpagina in Chrome. Klik in de adresbalk, zet achteraan (na de laatste `/`) `privacy.html` en druk op **Enter**. Druk dan
    op **Ctrl+F5** (de pagina opnieuw ophalen, zonder de oude kopie).
    Je ziet: bovenaan hetzelfde als in stap 2a:
    "Laatst bijgewerkt: 8 december 2026 (spelversie 0.41.0, Android-app op Google Play)."
    Staat er nog een oudere datum? Wacht 5 minuten en druk opnieuw op **Ctrl+F5**. Nog altijd oud? Upload de app dan niet en stuur me
    een schermafbeelding. De link naar het privacybeleid in Play Console blijft dezelfde.
3c. Ga terug naar je testpagina en druk op **Ctrl+F5**. Tik op het **tandwiel** en scrol naar beneden.
    Je ziet: **"Prototype v0.41.0"**. Tik **Spelen** > **Plein**: het geschilderde plein (geen grijze vakken). Zie je na 1 minuut nog
    alleen grijze vakken? Stuur me een schermafbeelding.

**Stap 4. De prenten opruimen en `npm run sync`**
Plein 1 is groter geworden. Daarom zijn er drie nieuwe prenten van Plein 1 (die eindigen op `.2.webp`) en een prent van de Eetzaal. De
drie oude prenten van Plein 1 (die eindigen op `.1.webp`) horen er niet meer bij.
4a. Typ in het zwarte venster `cd %USERPROFILE%\dont-slice-me` en druk op **Enter**. Typ `dir art` en druk op **Enter**.
    Je ziet: precies **10**
    bestanden die eindigen op `.webp`: `mn-kratten.1.webp`, `p1-eetzaal.1.webp`, `p1-heel.2.webp`, `p1-kapot.2.webp`, `p1-mask.2.webp`,
    `p2-heel.1.webp`, `p2-kapot.1.webp`, `p2-mask.1.webp`, `plein-ploeg.2.webp` en `plein-spul.2.webp`.
4b. Staan **`p1-heel.1.webp`**, **`p1-kapot.1.webp`** of **`p1-mask.1.webp`** er nog bij? Typ dan
    `del art\p1-heel.1.webp art\p1-kapot.1.webp art\p1-mask.1.webp` en druk op **Enter** (`del` verwijdert die bestanden). Typ daarna
    opnieuw `dir art` en druk op **Enter**: nu zie je de lijst van stap 4a. Staan ze er niet meer bij? Dan sla je deze stap over.
4c. Typ `cd native` en druk op **Enter**.
    Je ziet: vooraan de regel staat nu `...\dont-slice-me\native>`.
4d. Typ `npm run sync` en druk op **Enter**. Wacht tot het klaar is (je kunt weer typen).
    Je ziet zoals vorige keer `large screens (screen.portrait optional): ON`, `app push (FCM): ON` en `exact alarms (SCHEDULE_EXACT_ALARM):
    removed`, en nieuw: **`art: 10 files, 911 KB`**.
    - Staat er `art: missing in art/` of `art: the folder art/ is missing`? Stop dan en stuur me wat je ziet.
    - Staat er `art: WARNING not named in index.html`? Dan staan er nog oude prenten in de map: doe stap 4b en daarna stap 4d opnieuw.

**Stap 5. versionCode 18 en versionName "0.41.0"** (eerst nakijken in Play Console)
De versionCode is het volgnummer van je app bij Google. Google weigert een getal dat al gebruikt is. De regel: je laatste echte upload
plus 1.
5a. Kijk je laatste versionCode na: open Chrome, ga naar Play Console en log in met het Google-account van het spel > **Testen en
    releasen** > **Testen** > **Interne test** > tab **Releases**. De bovenste release zegt "17 (0.38.1)". Kijk ook bij **Gesloten test** >
    **Track beheren** > tab **Releases**; neem het hoogste getal van de twee.
    Is dat hoogste getal 17? Dan wordt het 18. Is het een ander getal? Neem dan dat getal plus 1, en zeg het me.
5b. Typ in het zwarte venster `npx cap open android` en druk op **Enter**.
    Je ziet: Android Studio opent je project. Wacht tot de balk onderaan niet meer bezig is.
5c. Klik links in de kolom **Project** (bovenaan die kolom staat **Android**) op het pijltje voor **Gradle Scripts** en dubbelklik op
    **build.gradle (Module :app)**.
5d. Druk op **Ctrl+F**, typ `versionCode` en druk op **Enter**. Zet daar **`versionCode 18`** (het getal van stap 5a plus 1) en een paar
    regels lager **`versionName "0.41.0"`**. Druk op **Ctrl+S**.
5e. Klik bovenaan op **Sync Now** als die balk verschijnt.
5f. Klik bovenaan in het menu **Build** > **Generate Signed App Bundle or APK** > kies **Android App Bundle** > **Next**.
5g. Typ je wachtwoord (dezelfde sleutel als altijd) > **Next**. Kies **release** > **Create**. Je ziet rechtsonder "Generate Signed
    Bundle: ... successfully".

**Stap 6. De interne test (met de testprofielen), daarna de gesloten test**
Uploaden naar de interne test:
6a. Play Console: **Testen en releasen** > **Testen** > **Interne test** > **Nieuwe release maken**.
6b. Klik bij **App-bundels** op **Uploaden**. Klik in het venster dat opent bovenaan in de adresbalk, typ
    `%USERPROFILE%\dont-slice-me\native\android\app\release` en druk op **Enter**. Klik op `app-release.aab` en dan **Openen**.
    Je ziet: "18 (0.41.0)".
6c. Typ in het zwarte venster `notepad %USERPROFILE%\dont-slice-me\store\winkelteksten.md` en druk op **Enter**.
6d. Druk in Kladblok op **Ctrl+F**, typ `Voor v0.41 in de interne en de gesloten test (vervangt` en druk op **Enter**. Sluit het
    zoekvenster. Selecteer met de muis het blok eronder, van `<nl-NL>` tot en met `</en-US>`, en druk op **Ctrl+C**.
6e. Klik in Play Console in het vak **Releaseopmerkingen**, druk op **Ctrl+A** en dan op **Ctrl+V**.
6f. **Volgende** > **Opslaan en publiceren**. Wacht tot er "Beschikbaar voor interne testers" staat.
6g. **Werk al je toestellen tegelijk bij**: je telefoon naar 0.41.0 via de Play Store, en speel je ook in Chrome op je pc, druk daar dan
    één keer op **Ctrl+F5**. Kijk bij het tandwiel: "Versie v0.41.0" (in Chrome: "Prototype v0.41.0").
Jouw test:
6h. Typ in het zwarte venster `notepad %USERPROFILE%\dont-slice-me\TESTLIJST-v0.41.md` en druk op **Enter**. Doe de testen per deel en
    stuur me "test N ok" of wat je ziet. Deel A is nieuw in v0.41; deel B, C en D verwijzen naar de lijsten van v0.40, v0.39 en v0.38.2.
    De reclame test je op je telefoon. Gegevensveiligheid: er verandert niets, je vult niets opnieuw in (de Messenaanval, de Eetzaal en
    de testprofielen zijn gewoon spelvoortgang in hetzelfde spel; geen nieuw soort gegevens).
6i. De **testprofielen** (`TESTLIJST-v0.41.md`, deel A) zitten in elke testversie, ook bij je testers in de gesloten test, maar
    verborgen: ze verschijnen pas na 5 snelle tikken op de titel "Instellingen en hulp". Er zijn er nu twee soorten: "Nieuwe speler
    starten" (van v0.40) en 3 **klare profielen** (nieuw): "Plein 1 aanval (nieuw)", "Eetzaal steiger" en "Eetzaal Chef". Ben je klaar
    met testen, verwijder dan je testprofielen, zeker vóór de productie.
Dezelfde versie naar de gesloten test "Alpha" (pas na jouw test, als jij het goed vindt):
6j. Play Console: **Testen en releasen** > **Testen** > **Gesloten test** > bij "Gesloten test - Alpha" **Track beheren**.
6k. Tab **Releases** > **Nieuwe release maken**.
6l. Klik **Toevoegen uit bibliotheek**, kies **18 (0.41.0)** en klik **Toevoegen aan release**. Kies niet 17 (0.38.1).
6m. Releaseopmerkingen: hetzelfde blok als in stap 6d (doe stap 6c tot en met 6e opnieuw als het niet meer op je klembord staat).
6n. Klik **Volgende** en dan **Opslaan**.
6o. Open het **Publicatieoverzicht** (links in het menu) en klik **Wijzigingen ter beoordeling sturen**. Je ziet: "In beoordeling".
    Na de controle door Google krijgen je testers de update. Vraag je testers om meteen bij te werken (hun toernooiscore komt pas weer op
    de server als ze 0.41.0 hebben).
De winkelvermelding (niet verplicht; pas als 0.41.0 in de gesloten test staat): in de beschrijving van v0.37 kloppen drie regels niet
meer (het toernooi, de Fruitmarkt en Stop hier). De Messenaanval, het Plein en de Eetzaal op het plein komen er niet in voor; wat erin
staat, klopt dan nog.
6p. Play Console: **Groeien** > **Winkelvermelding** > **Hoofdwinkelvermelding** (eerst Engels).
6q. Typ in het zwarte venster `notepad %USERPROFILE%\dont-slice-me\store\winkelteksten.md` en druk op **Enter**. Druk op **Ctrl+F**, typ
    `English (v0.38.2)` en druk op **Enter**. Kopieer de volledige beschrijving (van "You are the fruit." tot en met het e-mailadres op het
    einde) en plak ze in het vak **Volledige beschrijving** (klik in het vak, **Ctrl+A**, **Ctrl+V**). De korte beschrijving blijft
    dezelfde.
6r. Klik **Vertalingen beheren** > **Nederlands – nl-NL** en doe stap 6q met de Nederlandse tekst: zoek in Kladblok `Nederlands (v0.38.2)`
    en kopieer van "Jij bent het fruit." tot en met het e-mailadres op het einde.
6s. Klik **Opslaan**. Staat er in het **Publicatieoverzicht** een knop **Wijzigingen ter beoordeling sturen**, klik die dan.

**Stap 7. Later: productie** (een eigen, korte lijst; doe ze niet op eigen houtje)
P1. Eerst jouw test: alles van `TESTLIJST-v0.41.md` is ok.
P2. Dan de reclame-controles in AdMob en Play Console (mag nu al): doe stap 29e bij "Productie met v0.36" (de controles 1 tot en met 10)
    en schrijf op wat je zag. De korte reclame komt vóór je uitslag en de reclame midden in een poging is weg, ook in de testversie: zo
    volgt het spel de raad uit 29d. In de Messenaanval komt geen reclame.
P3. Verwijder je testprofielen (`TESTLIJST-v0.41.md`, deel A, test 20).
P4. Zeg me **"productie"**. Dan maakt Claude de productieversie van 0.41.0: echte reclame in plaats van testreclame, de zin over
    testreclame uit het privacybeleid met een nieuwe datum, en geen testprofielen (geen "Nieuwe speler starten" en geen klare profielen).
P5. Dat is een nieuwe upload, dus een nieuw volgnummer: de versionCode wordt je laatste echte upload plus 1 op dat moment (kijk het na
    zoals in stap 5a). Voor de productie komt dan een aparte lijst met alle stappen.

Wat er in het spel verandert (alles samen, v0.38.2, v0.39, v0.40 en v0.41): het toernooi is elke week De Grote Redding; de Fruitmarkt
speel je met de Fruitkatapult; de korte reclame komt na de snee en vóór je uitslag, nooit na een knop en nooit als je zelf stopt, en de
reclame midden in een poging is weg; gewonnen hartjes vullen aan tot je maximum en daarboven worden ze sap, **Stop hier** geeft je hartje
1 keer per dag terug en er is 1 Pech-hartje per dag. Onder Spelen staat een tabblad **Plein** (rechts van Levels): met Blaadjes uit je
levels herstel je twee pleinen (het Marktplein en De Boomgaard), met elke dag een oogst en het Fruitboek bij Verzamel > Fruit. Plein 1 is
bovenaan groter geworden. De **Messenaanval** begint op Plein 1, na de Luifel, als eerste les (aanval 1 tot 4) en gaat verder op Plein 2
(aanval 5 tot 8 en elke dag een Dagaanval): zet je helpers neer en red je fruitkratten, met De Hoeve voor je Zaadjes en je helpers. De
Messenaanval is duidelijker: Zonnetjes, eerst "Stoppen?", één knop "Nog eens", een sterrenteller en datums in woorden. Je **Eetzaal**
staat als gebouw op Plein 1 (eerst een steiger) en groeit mee met je rang. Is Plein 2 af, dan wachten je klanten op de Fruitmarkt 10 %
langer. In de testversie zijn er **testprofielen**, nu ook 3 klare. Oude spellen laden gewoon; er gaat niets verloren.

Wat jij moet doen bij v0.42 (9 december 2026; Plein 3 tot 6 met de Messenaanval tot aanval 24, een grotere welkomstgift Blaadjes, een tip
na drie keer hetzelfde verlies en de balk van het Plein op een breed scherm). Bij elke stap staan de exacte toetsen en commando's. Doe de 7
stappen hieronder in deze volgorde.
- **Alles online zetten doe jij zelf**: de push (stap 2), de controle van de server (stap 3) en de upload naar Google Play (stap 5 en 6).
  Claude zette v0.42 al in je map op je pc, als een commit op je eigen pc (stap 1).
- **Geen `firebase deploy` deze keer**: de server blijft versie 40. Je kijkt alleen na dat hij versie 40 is (stap 3).
- v0.41 staat op Google Play als 18 (0.41.0). v0.42 wordt **versionCode 19** met versionName **"0.42.0"** (stap 4).
- Eerst de **interne test** (jouw test, `TESTLIJST-v0.42.md`, met de testprofielen), daarna, als jij het goed vindt, de **gesloten test**
  (stap 6). De **productie** pas na jouw test en de reclame-controles, met een eigen lijst ("Later: productie", onder stap 7).
- Je zet niets in `AndroidManifest.xml`, `npm install` is niet nodig en er komt geen nieuw product bij.
- **Werk al je toestellen tegelijk bij** (stap 6e).
- Mislukt de push of de controle van stap 3? Upload de app dan niet en stuur me wat je ziet.
- "Het zwarte venster" is het opdrachtvenster van Windows. Sluit je het tussendoor, open het dan opnieuw zoals in stap 1a en 1b.

**Stap 1. De commit op je pc nakijken: `git --no-pager log -1 --oneline`**
1a. Druk op de **Windows-toets**, typ `cmd` en druk op **Enter**.
    Je ziet: een zwart venster met een knipperend streepje.
1b. Typ `cd %USERPROFILE%\dont-slice-me` en druk op **Enter**.
    Je ziet: vooraan de regel staat nu de map `dont-slice-me`.
1c. Typ `git --no-pager log -1 --oneline` en druk op **Enter**. (Je hoeft niets op te halen: Claude zette v0.42 al in deze map op je pc.)
    Je ziet: één regel met eerst een korte code (letters en cijfers) en daarna **`v0.42 test version:`** en de rest van de zin. Staat er na
    de code iets anders? Stop dan en stuur me wat je ziet.

**Stap 2. De push: die doe jij zelf**
"Push" wil zeggen: je zet de nieuwe versie van je map online. Daarna staan de nieuwe versie op je testpagina en het nieuwe `privacy.html` op
je website.
2a. Typ in het zwarte venster (nog altijd in de map `dont-slice-me`) `git push` en druk op **Enter**. Wacht tot je weer kunt typen.
    Je ziet: op het einde een regel met **`main -> main`**.
2b. Vraagt git om in te loggen, of staat er `rejected`, `error` of `fatal`? Stop dan, typ niets meer en stuur me wat je ziet. Upload de app pas
    als de push gelukt is.
2c. Wacht 5 minuten. Open je testpagina in Chrome en druk op **Ctrl+F5** (de pagina opnieuw ophalen, zonder de oude kopie). Tik op het
    **tandwiel** en scrol naar beneden.
    Je ziet: **"Prototype v0.42.0"**. Staat er nog v0.41.0? Wacht nog 5 minuten en druk opnieuw op **Ctrl+F5**. Nog altijd oud? Stuur me een
    schermafbeelding.
2d. Tik **Spelen** > **Plein**.
    Je ziet: het geschilderde plein (geen grijze vakken). Zie je na 1 minuut nog alleen grijze vakken? Stuur me een schermafbeelding.

**Stap 3. firebase deploy: deze keer niet nodig, alleen de controle `v: 40`**
De server verandert niet in v0.42: hij blijft versie 40, dezelfde als bij v0.41. Je doet dus **geen** `firebase deploy`. Je kijkt alleen na dat
de server versie 40 is (de POORT: zonder dit geen upload).
3a. Open je testpagina in Chrome. Wacht tot je het menu van het spel ziet.
3b. Druk op **F12**. Klik in het venster dat opent op het tabblad **Console**.
3c. Klik onderaan in de Console en **typ** (niet plakken) precies: `await dontsliceme.NET.call('hello', {})` en druk op **Enter**.
    Je ziet: een regel die begint met `{ok: true, v: 40, caps: Array`. Klik op het pijltje vooraan die regel en dan op het pijltje voor
    `caps`: in de lijst staan `"pz1"` en `"mr1"`.
3d. Zie je `v: 39` of `null`? Wacht 2 minuten en doe stap 3c opnieuw. Nog altijd niet? Upload de app dan **niet** en stuur me een
    schermafbeelding. Ik zeg je dan wat jij moet doen.
3e. Druk op **F12** om het venster weer te sluiten.

**Stap 4. De app bouwen (AAB) met versionCode 19 en versionName "0.42.0"** (eerst nakijken in Play Console)
De versionCode is het volgnummer van je app bij Google. Google weigert een getal dat al gebruikt is. De regel: je laatste echte upload
plus 1.
4a. Kijk je laatste versionCode na: open Chrome, ga naar Play Console en log in met het Google-account van het spel > **Testen en
    releasen** > **Testen** > **Interne test** > tab **Releases**. De bovenste release zegt "18 (0.41.0)". Kijk ook bij **Gesloten test** >
    **Track beheren** > tab **Releases**; neem het hoogste getal van de twee.
    Is dat hoogste getal 18? Dan wordt het 19. Is het een ander getal? Neem dan dat getal plus 1, en zeg het me.
4b. Typ in het zwarte venster `cd %USERPROFILE%\dont-slice-me` en druk op **Enter**. Typ `dir art` en druk op **Enter**.
    Je ziet: precies **24** bestanden die eindigen op `.webp`: `mn-kratten.1.webp`, `p1-eetzaal.1.webp`, `p1-heel.2.webp`,
    `p1-kapot.2.webp`, `p1-mask.2.webp`, `p2-heel.1.webp`, `p2-kapot.1.webp`, `p2-mask.1.webp`, `p3-heel.1.webp`, `p3-kapot.1.webp`,
    `p3-mask.1.webp`, `p4-heel.1.webp`, `p4-kapot.1.webp`, `p4-mask.1.webp`, `p5-heel.1.webp`, `p5-kapot.1.webp`, `p5-mask.1.webp`,
    `p6-heel.1.webp`, `p6-kapot.1.webp`, `p6-mask.1.webp`, `plein-planten.1.webp`, `plein-ploeg.2.webp`, `plein-ploeg.3.webp` en
    `plein-spul.2.webp`. Deze keer moet je niets weggooien.
4c. Typ `cd native` en druk op **Enter**.
    Je ziet: vooraan de regel staat nu `...\dont-slice-me\native>`.
4d. Typ `npm run sync` en druk op **Enter**. Wacht tot het klaar is (je kunt weer typen).
    Je ziet zoals vorige keer `large screens (screen.portrait optional): ON`, `app push (FCM): ON` en `exact alarms (SCHEDULE_EXACT_ALARM):
    removed`, en **`art: 24 files, 2194 KB`**.
    - Staat er `art: missing in art/` of `art: the folder art/ is missing`? Stop dan en stuur me wat je ziet.
    - Staat er `art: WARNING not named in index.html`? Stop dan en stuur me wat je ziet.
4e. Typ `npx cap open android` en druk op **Enter**.
    Je ziet: Android Studio opent je project. Wacht tot de balk onderaan niet meer bezig is.
4f. Klik links in de kolom **Project** (bovenaan die kolom staat **Android**) op het pijltje voor **Gradle Scripts** en dubbelklik op
    **build.gradle (Module :app)**.
4g. Druk op **Ctrl+F**, typ `versionCode` en druk op **Enter**. Zet daar **`versionCode 19`** (het getal van stap 4a plus 1) en een paar
    regels lager **`versionName "0.42.0"`**. Druk op **Ctrl+S**.
4h. Klik bovenaan op **Sync Now** als die balk verschijnt.
4i. Klik bovenaan in het menu **Build** > **Generate Signed App Bundle or APK** > kies **Android App Bundle** > **Next**.
4j. Typ je wachtwoord (dezelfde sleutel als altijd) > **Next**. Kies **release** > **Create**. Je ziet rechtsonder "Generate Signed
    Bundle: ... successfully".

**Stap 5. De upload naar de interne test**
5a. Play Console: **Testen en releasen** > **Testen** > **Interne test** > **Nieuwe release maken**.
5b. Klik bij **App-bundels** op **Uploaden**. Klik in het venster dat opent bovenaan in de adresbalk, typ
    `%USERPROFILE%\dont-slice-me\native\android\app\release` en druk op **Enter**. Klik op `app-release.aab` en dan **Openen**.
    Je ziet: "19 (0.42.0)".
5c. Laat deze pagina open: de releaseopmerkingen plak je in stap 6.

**Stap 6. De winkeltekst: de releaseopmerkingen, dan publiceren**
6a. Typ in het zwarte venster `notepad %USERPROFILE%\dont-slice-me\store\winkelteksten.md` en druk op **Enter**.
6b. Druk in Kladblok op **Ctrl+F**, typ `Voor v0.42 in de interne en de gesloten test (vervangt` en druk op **Enter**. Sluit het
    zoekvenster. Selecteer met de muis het blok eronder, van `<nl-NL>` tot en met `</en-US>`, en druk op **Ctrl+C**.
6c. Klik in Play Console in het vak **Releaseopmerkingen**, druk op **Ctrl+A** en dan op **Ctrl+V**.
6d. **Volgende** > **Opslaan en publiceren**. Wacht tot er "Beschikbaar voor interne testers" staat.
6e. **Werk al je toestellen tegelijk bij**: je telefoon naar 0.42.0 via de Play Store, en speel je ook in Chrome op je pc, druk daar dan
    één keer op **Ctrl+F5**. Kijk bij het tandwiel: "Versie v0.42.0" (in Chrome: "Prototype v0.42.0").
Jouw test:
6f. Typ in het zwarte venster `notepad %USERPROFILE%\dont-slice-me\TESTLIJST-v0.42.md` en druk op **Enter**. Doe de testen en stuur me
    "test N ok" of wat je ziet. Deel A is nieuw in v0.42; deel B verwijst naar de lijst van v0.41. Gegevensveiligheid: er verandert niets, je
    vult niets opnieuw in (de nieuwe pleinen en aanvallen zijn gewoon spelvoortgang in hetzelfde spel; geen nieuw soort gegevens).
6g. De **testprofielen** zitten in elke testversie, ook bij je testers in de gesloten test, maar verborgen: ze verschijnen pas na 5 snelle
    tikken op de titel "Instellingen en hulp". Ben je klaar met testen, verwijder dan je testprofielen, zeker vóór de productie.
Dezelfde versie naar de gesloten test "Alpha" (pas na jouw test, als jij het goed vindt):
6h. Play Console: **Testen en releasen** > **Testen** > **Gesloten test** > bij "Gesloten test - Alpha" **Track beheren**.
6i. Tab **Releases** > **Nieuwe release maken**.
6j. Klik **Toevoegen uit bibliotheek**, kies **19 (0.42.0)** en klik **Toevoegen aan release**. Kies niet 18 (0.41.0).
6k. Releaseopmerkingen: hetzelfde blok als in stap 6b (doe stap 6a tot en met 6c opnieuw als het niet meer op je klembord staat).
6l. Klik **Volgende** en dan **Opslaan**.
6m. Open het **Publicatieoverzicht** (links in het menu) en klik **Wijzigingen ter beoordeling sturen**. Je ziet: "In beoordeling".
    Na de controle door Google krijgen je testers de update. Vraag je testers om meteen bij te werken.
De winkelvermelding (niet verplicht): de appnaam, de korte en de volledige beschrijving blijven dezelfde. De nieuwe pleinen komen er niet in
voor; wat erin staat, klopt nog. Plakte je bij v0.41 de nieuwe volledige beschrijving nog niet ("Wat jij moet doen bij v0.41", stap 6p tot en
met 6s), dan kun je dat nu doen.

**Stap 7. Het privacybeleid: alleen een nieuwe datum** (een nota, met één controle)
In v0.42 verandert in `privacy.html` alleen de regel bovenaan: de datum en de spelversie. De regels zelf blijven dezelfde. Het nieuwe
`privacy.html` ging online met je push van stap 2. In Play Console verandert niets: de link naar het privacybeleid blijft dezelfde, en bij
Gegevensveiligheid vul je niets opnieuw in.
7a. Open je testpagina in Chrome. Klik in de adresbalk, zet achteraan (na de laatste `/`) `privacy.html` en druk op **Enter**. Druk dan op
    **Ctrl+F5**.
    Je ziet bovenaan: "Laatst bijgewerkt: 9 december 2026 (spelversie 0.42.0, Android-app op Google Play)."
    Staat er nog "spelversie 0.41.0"? Wacht 5 minuten en druk opnieuw op **Ctrl+F5**. Nog altijd oud? Stuur me een schermafbeelding.

Later: productie (een eigen, korte lijst; doe ze niet op eigen houtje)
P1. Eerst jouw test: alles van `TESTLIJST-v0.42.md` is ok.
P2. Dan de reclame-controles in AdMob en Play Console: doe stap 29e bij "Productie met v0.36" (de controles 1 tot en met 10) en schrijf op
    wat je zag. In de Messenaanval komt geen reclame.
P3. Verwijder je testprofielen (`TESTLIJST-v0.42.md`, test 17).
P4. Zeg me **"productie"**. Dan maakt Claude de productieversie van 0.42.0 klaar in je map: echte reclame in plaats van testreclame, de zin
    over testreclame uit het privacybeleid met een nieuwe datum, en geen testprofielen. Online zetten en uploaden doe jij, met een aparte lijst.
P5. Dat is een nieuwe upload, dus een nieuw volgnummer: de versionCode wordt je laatste echte upload plus 1 op dat moment (kijk het na
    zoals in stap 4a).

Wat er in het spel verandert in v0.42: na het feest van Plein 2 gaan de pleinen verder: Plein 3 De Moestuin (Sjef Zuurkool), Plein 4 De
Tropenkas (Lien), Plein 5 Het Terras (Pien) en Plein 6 De Heuvel (Opa Rozijn), elk met 11 klusjes, nieuwe planten en een feest met een
reeksschild; na Plein 6 "Volgend hoofdstuk komt eraan!". De **Messenaanval** gaat verder tot aanval 24: vier aanvallen per nieuw plein, met
een nieuwe helper (Wortel, Kokosnoot, Granaatappel en Walnoot), nieuwe messen en een baas met een eigen waarschuwing. Wie al ver was toen het
Plein kwam, krijgt een grotere welkomstgift Blaadjes (tot 70). Verlies je een aanval drie keer met dezelfde opstelling, dan krijg je een tip.
Op een breed scherm blijft de balk van het Plein bij het plein. In de testversie zijn er **testprofielen**, nu ook 5 klare (nieuw: "Plein 3
klaar" en "Plein 6 klaar"). Oude spellen laden gewoon; er gaat niets verloren.

Wat jij moet doen bij v0.43 (productie) (9 december 2026; de productieversie: echte reclame, geen testprofielen, een kaartje na elke 5
nieuwe levels met je Blaadjes en het nieuwe fruit, een geel bolletje bij het Plein, het Plein in de uitleg voor nieuwe spelers, Alles-in-één
terug met "Aankopen herstellen" en het beoordelingsvenster van Google). Bij elke stap staan de exacte toetsen en commando's. Doe de 13
stappen hieronder in deze volgorde. Dit vervangt "Later: productie" (P1 tot en met P5) bij v0.42.
- **v0.43 is de productieversie.** Je test precies dezelfde bundel eerst zelf in de **interne test** (stap 5 en 6) en stuurt die daarna naar
  **productie** (stap 7). Er is geen aparte testversie meer: echte reclame in plaats van testreclame, geen testprofielen, en het
  privacybeleid zonder de zin over testreclame.
- v0.42 staat op Google Play als 19 (0.42.0). v0.43 wordt **versionCode 20** met versionName **"0.43.0"** (stap 4).
- **Geen `firebase deploy`**: de server blijft versie 40, zoals bij v0.42.
- **Eén keer `npm install`** (stap 2): v0.43 heeft één nieuwe plug-in, voor het beoordelingsvenster van Google. Daarna `npm run sync` zoals
  altijd (stap 3).
- **Tik nooit op een echte reclame.** Test alleen op je **S26+**: die staat in AdMob als testapparaat "GSM Pieter" en toont daarom
  testreclame, ook in deze productieversie. Een ander toestel toont nu echte reclame.
- **Reclame in Europa:** in de EU, de EER, het Verenigd Koninkrijk en Zwitserland vraagt de app altijd niet-gepersonaliseerde reclame, ook als
  een speler toestemming geeft, en nooit reclame boven de classificatie G. Spelers merken niets; de reclame kan iets minder opbrengen. Dat
  staat ook in het nieuwe privacybeleid.
- **Gegevensveiligheid en App-content:** je vult niets opnieuw in (beslist op 9 december: het beoordelingsvenster vraagt geen nieuwe rij).
- **De push** (alles online op GitHub: je webpagina en het nieuwe privacybeleid) gebeurt zoals bij v0.42: pas als jij er "ja" op zegt. In
  stap 7a kijk je na dat het nieuwe privacybeleid online staat, vóór je naar productie gaat.
- Mislukt een stap, of is je test niet ok? Ga dan niet verder en stuur me wat je ziet.
- "Het zwarte venster" is het opdrachtvenster van Windows. Sluit je het tussendoor, open het dan opnieuw zoals in stap 1a en 1b.

**Al gedaan op 9 december** (je hoeft dit niet opnieuw te doen):
- Play Console, **App-content**: alle formulieren zijn klaar (doelgroep 13-15, 16-17 en 18+; PEGI 3; "Advertenties": ja).
- Play Console, **Winkelinstellingen**: de tags en je contactadres; bij **Website** het adres van je site met `app-ads.txt`.
- Play Console, **Producten**: de 8 eenmalige producten staan op Actief; `plus_month` en `plus_year` hebben elk een basisabonnement.
- Play Console, **Licentietests**: je eigen account staat in de lijst (je betaalt niet bij testaankopen).
- Play Console: je accountgroep en de servicekosten van 15 procent.
- Je belastinggegevens.
- AdMob: de maximale advertentie-inhoudsclassificatie staat op **G** (de app vraagt ook G).
- AdMob: bemiddeling: alleen "AdMob (standaard)".
- AdMob: het blok **Tussenreclame** is nagekeken (de frequentie regelt het spel zelf).
- AdMob: het toestemmingsbericht (Europese regelgeving) staat op **Gepubliceerd**.
- `app-ads.txt` staat online.
- AdMob: het testapparaat **"GSM Pieter"**.
- RevenueCat: de sleutel van het serviceaccount is geldig, de meldingen van Google zijn verbonden, en de entitlement **`fruit_all`** bestaat,
  met het product `bundle_all` eraan.

**Nog open:**
- **De testbetaling van je bank.** Google stort een klein bedrag op je rekening om ze na te kijken. Staat dat bedrag op je rekening (dat duurt
  een paar dagen), open dan je betalingsprofiel (Play Console > **Instellingen** > **Betalingsprofiel**, NIET NAGEKEKEN) en typ daar het
  exacte bedrag. Dat doe je altijd zelf, nooit Claude.
- De rest komt na de goedkeuring van Google: stap 8 tot en met 13. Volg daarvoor "Wat jij moet doen bij v0.43.2 (bevat v0.43.1)" hieronder: die
  vervangt stap 9 en zegt wat er verandert in stap 12 en 13.

**Stap 1. De nieuwe versie op je pc: `git pull`** **[GEDAAN, 10 december]**
1a. Druk op de **Windows-toets**, typ `cmd` en druk op **Enter**.
    Je ziet: een zwart venster met een knipperend streepje.
1b. Typ `cd %USERPROFILE%\dont-slice-me` en druk op **Enter**.
    Je ziet: vooraan de regel staat nu de map `dont-slice-me`.
1c. Typ `git pull` en druk op **Enter**. Wacht tot je weer kunt typen.
    Je ziet: `Already up to date.` of een lijst met bestanden. Allebei zijn goed. Staat er `error`, `fatal` of `conflict`? Stop dan en stuur
    me wat je ziet.
1d. Typ `git --no-pager log -1 --oneline` en druk op **Enter**.
    Je ziet: één regel met eerst een korte code (letters en cijfers) en daarna **`v0.43 production version:`** en de rest van de zin. Staat er
    na de code iets anders? Stop dan en stuur me wat je ziet.

**Stap 2. Eén keer `npm install` (de plug-in voor het beoordelingsvenster)** **[GEDAAN, 10 december]**
v0.43 heeft één nieuwe plug-in: `@capawesome/capacitor-app-review` (versie 8.1.0). Daarmee kan het spel na een feest op het Plein het
beoordelingsvenster van Google vragen. `npm install` haalt ze één keer binnen. Bij een volgende versie hoeft het niet meer, tenzij ik het zeg.
2a. Typ `cd native` en druk op **Enter**.
    Je ziet: vooraan de regel staat nu `...\dont-slice-me\native>`.
2b. Typ `npm install` en druk op **Enter**. Wacht tot je weer kunt typen (dat kan een minuut duren).
    Je ziet: op het einde een regel met `added` en `audited`. Regels met `WARN` mag je negeren. Staat er `ERR!`? Stop dan en stuur me wat je
    ziet.

**Stap 3. `npm run sync`** **[GEDAAN, 10 december]**
3a. Typ `npm run sync` en druk op **Enter**. Wacht tot het klaar is (je kunt weer typen).
    Je ziet zoals vorige keer `large screens (screen.portrait optional): ON`, `app push (FCM): ON`, `exact alarms (SCHEDULE_EXACT_ALARM):
    removed` en **`art: 24 files, 2194 KB`**. In de lijst met plug-ins staat nu ook **`@capawesome/capacitor-app-review@8.1.0`**.
    - Staat er `art: missing in art/` of `art: the folder art/ is missing`? Stop dan en stuur me wat je ziet.
    - Staat er `art: WARNING not named in index.html`? Stop dan en stuur me wat je ziet.

**Stap 4. De app bouwen (AAB) met versionCode 20 en versionName "0.43.0"** (eerst nakijken in Play Console) **[GEDAAN, 10 december]**
De versionCode is het volgnummer van je app bij Google. Google weigert een getal dat al gebruikt is. De regel: je laatste echte upload
plus 1.
4a. Kijk je laatste versionCode na: open Chrome, ga naar Play Console en log in met het Google-account van het spel > **Testen en
    releasen** > **Testen** > **Interne test** > tab **Releases**. De bovenste release zegt "19 (0.42.0)". Kijk ook bij **Gesloten test** >
    **Track beheren** > tab **Releases**; neem het hoogste getal van de twee.
    Is dat hoogste getal 19? Dan wordt het 20. Is het een ander getal? Neem dan dat getal plus 1, en zeg het me.
4b. Typ in het zwarte venster (nog altijd in de map `native`) `npx cap open android` en druk op **Enter**.
    Je ziet: Android Studio opent je project. Wacht tot de balk onderaan niet meer bezig is.
4c. Klik bovenaan op **Sync Now** als die balk verschijnt. Wacht tot de balk onderaan niet meer bezig is: Android Studio haalt nu één keer de
    bibliotheek van Google voor het beoordelingsvenster binnen. Staat er onderaan een rode fout zoals `Could not resolve`? Stop dan en stuur
    me een schermafbeelding.
4d. Klik links in de kolom **Project** (bovenaan die kolom staat **Android**) op het pijltje voor **Gradle Scripts** en dubbelklik op
    **build.gradle (Module :app)**.
4e. Druk op **Ctrl+F**, typ `versionCode` en druk op **Enter**. Zet daar **`versionCode 20`** (het getal van stap 4a plus 1).
4f. Zet een paar regels lager **`versionName "0.43.0"`**. Druk op **Ctrl+S**.
4g. Klik bovenaan op **Sync Now** als die balk verschijnt.
4h. Klik bovenaan in het menu **Build** > **Generate Signed App Bundle or APK** > kies **Android App Bundle** > **Next**.
4i. Typ je wachtwoord (dezelfde sleutel als altijd) > **Next**. Kies **release** > **Create**.
    Je ziet: rechtsonder "Generate Signed Bundle: ... successfully".

**Stap 5. De upload naar de interne test, met de releaseopmerkingen voor productie** **[GEDAAN, 10 december]**
5a. Play Console: **Testen en releasen** > **Testen** > **Interne test** > **Nieuwe release maken**.
5b. Klik bij **App-bundels** op **Uploaden**. Klik in het venster dat opent bovenaan in de adresbalk, typ
    `%USERPROFILE%\dont-slice-me\native\android\app\release` en druk op **Enter**. Klik op `app-release.aab` en dan **Openen**.
    Je ziet: "20 (0.43.0)".
5c. Typ in het zwarte venster `notepad %USERPROFILE%\dont-slice-me\store\winkelteksten.md` en druk op **Enter**.
5d. Druk in Kladblok op **Ctrl+F**, typ `Voor v0.43 in productie` en druk op **Enter**. Sluit het zoekvenster. Selecteer met de muis het blok
    eronder, van `<nl-NL>` tot en met `</en-US>`, en druk op **Ctrl+C**.
5e. Klik in Play Console in het vak **Releaseopmerkingen**, druk op **Ctrl+A** en dan op **Ctrl+V**.
    Je ziet: geen rode melding onder het vak. (Dit zijn al de opmerkingen voor productie: ze gaan mee als je deze release in stap 7 naar
    productie stuurt.)
5f. **Volgende** > **Opslaan en publiceren**. Wacht tot er "Beschikbaar voor interne testers" staat.

**Stap 6. Jouw controle op je S26+ (`TESTLIJST-v0.43.md`)** **[GEDAAN, 10 december]**
6a. Typ in het zwarte venster `notepad %USERPROFILE%\dont-slice-me\TESTLIJST-v0.43.md` en druk op **Enter**. Doe de testen in die volgorde
    en zet bij elke test **ok** of **niet ok**. Kort wat je nakijkt:
    - bij het tandwiel staat **"Versie v0.43.0"**;
    - de reclame heeft bovenaan het label **"Testadvertentie"** of **"Test Ad"** (NIET NAGEKEKEN welk van de twee). **Tik nooit op een
      echte reclame**;
    - er is nergens een testprofiel te vinden;
    - als nieuwe speler: plaatje 4 in de uitleg ("4. Herstel het Plein"), het kaartje na level 5 met je Blaadjes, en het gele bolletje bij
      het Plein;
    - als licentietester **Alles-in-één** kopen (je betaalt niet), de gegevens van de app wissen (**App-info** > **Opslag** > **Gegevens
      wissen**; verwijderen en opnieuw installeren werkt niet, want dan zet Android je spel terug uit de back-up van je Google-account), als
      nieuwe speler starten en **Winkel** > **Sap** > **Aankopen herstellen** (vanaf 0.43.2 onder **Aanbod**): het fruit komt terug.
6b. Is alles ok? Stuur me **"v0.43 goed"**. Is iets niet ok? Stuur me een schermafbeelding en ga **niet** naar stap 7. Dan komt er een
    0.43.1 met versionCode 21, met één nieuwe lijst.
De gesloten test "Alpha" sla je deze keer over (jouw keuze Q15a). Zodra 0.43.0 in productie staat, krijgen je testers in de gekozen landen
die versie vanzelf.

**Stap 7. Dezelfde release naar productie (de EU, de EER, het Verenigd Koninkrijk en Zwitserland)** **[GEDAAN, 10 december]**
7a. Open je testpagina in Chrome. Klik in de adresbalk, zet achteraan (na de laatste `/`) `privacy.html` en druk op **Enter**. Druk dan op
    **Ctrl+F5**.
    Je ziet bovenaan: "Laatst bijgewerkt:", een datum en "(spelversie 0.43.0, Android-app op Google Play)."
    Staat er nog "spelversie 0.42.0"? Dan staat v0.43 nog niet online: stuur me een bericht en ga niet verder.
7b. Druk op **Ctrl+F**, typ `testadvertenties` en druk op **Enter**.
    Je ziet: niets gevonden. (De zin over testreclame is weg.) Vind je hem toch? Stuur me een schermafbeelding en ga niet verder.
7c. Play Console: **Testen en releasen** > **Testen** > **Interne test** > tab **Releases**. Klik bij "20 (0.43.0)" op **Release promoten** >
    **Productie** (NIET NAGEKEKEN: de knop kan ook "Promoten" heten of achter de drie puntjes staan).
7d. Zie je geen **Release promoten**? Klik dan links **Productie** (onder **Testen en releasen**; NIET NAGEKEKEN) > **Nieuwe release maken** >
    **Toevoegen uit bibliotheek** > kies **20 (0.43.0)** > **Toevoegen aan release**. Het is dezelfde bundel: je uploadt niets opnieuw.
7e. Kijk in het vak **Releaseopmerkingen**.
    Je ziet: het blok begint met `<nl-NL>` en "Don't Slice Me! staat nu op Google Play!". Staat er iets anders? Plak het blok opnieuw zoals in
    stap 5c tot en met 5e.
7f. **Landen**: klik bij **Productie** op het tabblad **Landen/regio's** > **Landen/regio's toevoegen** (NIET NAGEKEKEN; vraagt Play Console de
    landen al tijdens de release, kies ze daar). Vink precies deze 32 landen aan: België, Bulgarije, Cyprus, Denemarken, Duitsland, Estland,
    Finland, Frankrijk, Griekenland, Hongarije, Ierland, IJsland, Italië, Kroatië, Letland, Liechtenstein, Litouwen, Luxemburg, Malta,
    Nederland, Noorwegen, Oostenrijk, Polen, Portugal, Roemenië, Slovakije, Slovenië, Spanje, Tsjechië, Verenigd Koninkrijk, Zweden en
    Zwitserland. Klik **Opslaan** (NIET NAGEKEKEN hoe Play Console elk land precies schrijft; kies wat hetzelfde betekent).
7g. **De uitrol:** bij de **eerste** release in productie laat Google geen percentage kiezen. Google schrijft (in het Engels): "Rollout
    percentage options are unavailable for a first release." De release gaat dan meteen naar iedereen in de 32 landen; die landen zijn je
    eerste, voorzichtige stap. Zie je toch een vak **Gefaseerde uitrol** of **Uitrolpercentage** (NIET NAGEKEKEN)? Zet het dan op **20**.
7h. Klik **Volgende** en dan **Uitrol naar productie starten** (NIET NAGEKEKEN: de knop kan ook **Opslaan** heten).
7i. Open het **Publicatieoverzicht** (links in het menu) en klik **Wijzigingen ter beoordeling sturen**.
    Je ziet: "In beoordeling". Google keurt meestal binnen een paar dagen goed; je krijgt een mail. Verander in die tijd niets aan de release.

**Stap 8. Na de goedkeuring: AdMob koppelen aan Google Play**
8a. Open op je pc in Chrome `https://play.google.com/store/apps/details?id=com.dontsliceme.app`.
    Je ziet: Don't Slice Me! in de Play Store, zonder "(Interne test)". Zie je "niet gevonden"? Wacht een paar uur en probeer opnieuw.
8b. Open `https://admob.google.com` (ingelogd met het account waarmee je AdMob maakte) > **Apps** > Don't Slice Me! > **App-instellingen** >
    **Winkel toevoegen** (NIET NAGEKEKEN) > **Google Play** > zoek `com.dontsliceme.app` > **Toevoegen**.
    Je ziet: de app gekoppeld aan Google Play. Vindt AdMob de app nog niet? Probeer het een dag later opnieuw.

**Stap 9. De webkaart: Claude zet `APP_PUBLIC` aan (alleen de webversie)** **[VERVANGEN]**
Deze stap doe je niet meer. `APP_PUBLIC` gaat mee met de push van 0.43.2, samen met een nieuwe app (versionCode 21): zie stap 1 van
"Wat jij moet doen bij v0.43.2 (bevat v0.43.1)" hieronder. Google keurde 0.43.0 goed op 10 december.

**Stap 10. Het nieuwe promofilmpje op YouTube en in Play Console**
Claude maakte twee nieuwe filmpjes van 30 seconden met de echte productieversie. Ze staan in je repo in de map `promo`:
`dont-slice-me-promo-30s-v0.43-nl.mp4` (Nederlands) en `dont-slice-me-promo-30s-v0.43-en.mp4` (Engels).
10a. Open `https://www.youtube.com` in Chrome (ingelogd met het Google-account van het spel) en klik bovenaan op **Maken** > **Video's
     uploaden** (NIET NAGEKEKEN).
10b. Kies het Nederlandse filmpje: klik in het venster dat opent bovenaan in de adresbalk, typ `%USERPROFILE%\dont-slice-me\promo` en druk
     op **Enter**. Klik op `dont-slice-me-promo-30s-v0.43-nl.mp4` en dan **Openen**.
10c. Typ als titel `Don't Slice Me! - Jij bent het fruit`.
10d. Bij de vraag of de video **gemaakt is voor kinderen**: kies **Nee, de video is niet gemaakt voor kinderen** (NIET NAGEKEKEN; het spel is
     voor 13 jaar en ouder).
10e. Bij **Zichtbaarheid**: kies **Niet vermeld** en klik **Opslaan** (NIET NAGEKEKEN).
10f. Reclame uit: zie je bij de video de keuze **Inkomsten genereren**? Zet die dan op **Uit** (NIET NAGEKEKEN; zie je die keuze niet, dan
     hoeft er niets).
10g. Kopieer de link van de video (**Delen** > **Kopiëren**, NIET NAGEKEKEN) en plak ze in een notitie. Google wil een gewone
     videolink zonder extra stukjes. Ziet je link eruit als `youtube.com/shorts/ABC123` of `youtu.be/ABC123?si=...`, schrijf hem dan
     zo: `https://www.youtube.com/watch?v=ABC123` (ABC123 = de code van jouw video; alles vanaf `?si=` laat je weg).
10h. Doe stap 10a tot en met 10g opnieuw met het Engelse filmpje `dont-slice-me-promo-30s-v0.43-en.mp4` en de titel
     `Don't Slice Me! - You are the fruit`.
10i. Play Console: **Groeien** > **Winkelvermelding** > **Hoofdwinkelvermelding** (NIET NAGEKEKEN). In het Engels (de standaardtaal): plak de
     link van het Engelse filmpje in het vak **Video** (YouTube-URL).
10j. Kies bovenaan de taal **Nederlands** (NIET NAGEKEKEN) en plak de link van het Nederlandse filmpje in het vak **Video**. Klik
     **Opslaan**. Je stuurt het samen met stap 11 ter beoordeling.

**Stap 11. De nieuwe schermafbeeldingen en de beschrijvingen (per taal)**
11a. Blijf op de **Hoofdwinkelvermelding**, in het Engels. Verwijder bij **Schermafbeeldingen voor telefoons** (NIET NAGEKEKEN) de 8 oude
     beelden.
11b. Upload de 8 nieuwe uit `%USERPROFILE%\dont-slice-me\promo\screens`, in deze volgorde: `v0.43-1-en.png`, `v0.43-2-en.png`,
     `v0.43-3-en.png`, `v0.43-4-en.png`, `v0.43-5-en.png`, `v0.43-6-en.png`, `v0.43-7-en.png` en `v0.43-8-en.png`.
11c. Feature graphic: **niet aanpassen**. Die van v0.36 (`promo\feature-graphic-en.png`) blijft staan.
11d. Plak bij **Korte beschrijving** de nieuwe Engelse korte beschrijving uit `store\winkelteksten.md` (zoek in Kladblok `Nieuwe
     winkelvermelding vanaf v0.43`, dan `English (v0.43)`).
11e. Plak bij **Volledige beschrijving** de nieuwe Engelse volledige beschrijving uit hetzelfde deel (alles onder "Full description", tot het
     volgende kopje).
11f. Kies bovenaan de taal **Nederlands** en doe stap 11a tot en met 11e opnieuw, met de `-nl.png`-beelden en de Nederlandse teksten
     (`Nederlands (v0.43)`). Ook hier blijft de feature graphic (`promo\feature-graphic-nl.png`) staan.
11g. Klik **Opslaan**.
11h. Open het **Publicatieoverzicht** en klik **Wijzigingen ter beoordeling sturen**.
     Je ziet: "In beoordeling". Na de goedkeuring toont de Play Store het filmpje, de nieuwe beelden en de nieuwe teksten.

**Stap 12. De eerste week: elke dag even kijken, en na een week `app-ads.txt`**
12a. Elke dag in de eerste week: Play Console > **Android vitals** (NIET NAGEKEKEN: onder **Monitoren en verbeteren**). Kijk naar de crashes en
     de vastlopers (ANR). Staat er iets in het rood? Stuur me een schermafbeelding.
12b. Elke dag in de eerste week: Play Console > **Beoordelingen** (NIET NAGEKEKEN). Wil je antwoorden? Stuur me de beoordeling; Claude
     schrijft graag een antwoord voor in jouw toon.
12c. Ongeveer een week nadat je AdMob aan Google Play koppelde (stap 8b): open `https://admob.google.com` > **Apps** > **app-ads.txt** (NIET NAGEKEKEN).
     Je ziet: bij Don't Slice Me! "Geautoriseerd" (in het Engels "Authorized"; NIET NAGEKEKEN). Nog niet? Wacht nog een paar dagen. Na
     twee weken nog altijd niet? Stuur me een schermafbeelding.

**Stap 13. Na ongeveer een week zonder problemen: alle spelers, dan de rest van de wereld**
13a. **Vervalt.** 0.43.0 ging op 10 december met **Volledige uitrol starten** meteen naar 100 procent, en 0.43.2 gaat ook naar 100
     procent (stap 8e bij v0.43.2). Wat hier vroeger stond: alleen als je in stap 7g toch 20 procent kon kiezen: Play Console >
     **Productie** > tab **Releases** > **Uitrol beheren** > **Uitrol bijwerken** (NIET NAGEKEKEN) > typ `100` > bevestig. Kon je geen percentage kiezen? Sla deze stap over: iedereen in de 32
     landen heeft 0.43.0 al.
13b. Vraag Claude om eerst Google's pagina te lezen over het bericht voor de **Amerikaanse staatsregels** (AdMob > **Privacy en berichten**,
     NIET NAGEKEKEN). Doe wat Claude dan zegt (bijvoorbeeld zo'n bericht maken en publiceren), en pas daarna stap 13c.
13c. Play Console > **Productie** > tab **Landen/regio's** > **Landen/regio's toevoegen** (NIET NAGEKEKEN). Vink de andere landen aan en klik
     **Opslaan**. Open het **Publicatieoverzicht** en klik **Wijzigingen ter beoordeling sturen**.
     Je ziet: "In beoordeling". De winkelvermelding blijft Engels en Nederlands; elk ander land ziet de Engelse.

Wat er in het spel verandert in v0.43: een nieuwe speler ziet na elke 5 nieuwe levels een kaartje, ook in zijn eerste gratis pogingen, met de
Blaadjes die hij erbij kreeg en hoeveel hij er nu heeft ("+N Blaadjes · je hebt er nu T"), "Genoeg voor je eerste herstelling op het Plein!"
en het nieuwe fruit met "Elk fruit heeft een eigen voordeel. Een nieuw fruit helpt je verder." Een **geel bolletje** bij Spelen en Plein zegt
wanneer je een herstelling kunt betalen. De uitleg "Zo speel je" heeft een vierde plaatje, "4. Herstel het Plein", en een speler die het Plein
nog nooit opende, krijgt één keer een wegwijzer "Het Plein". In het Engels schiet de Granaatappel "pips" (de Zaadjes blijven "Seeds"). Met 8
helpers breekt geen woord meer in twee in de balk van de Messenaanval. De Pleinmeester zegt "Herstel iets op Plein N" voor het plein waar je
bent, en op Plein 3 tot 6 staat bij de Dagaanval een knop "Naar Plein 2". Aanval 16 tot 24 zijn moeilijker (aanval 1 tot 15 en de Dagaanval
blijven gelijk). Het voorproefje van de golven toont nu ook de nieuwe messen, en de Zeis van aanval 12 krijgt nu ook de brede balk van een
baas. "Aankopen herstellen" geeft nu ook het fruit van **Alles-in-één** terug. Na een feest op het Plein kan het spel één keer het
beoordelingsvenster van Google vragen (hoogstens één keer per 90 dagen, nooit na een verlies), en bij het tandwiel staat **"Beoordeel ons"**.
Oude spellen laden gewoon; er gaat niets verloren.

Wat jij moet doen bij v0.43.2 (bevat v0.43.1) (17 december 2026; de eerste update van de productieversie: de beoordelingsvraag komt ook
na taak 6 van Plein 1, de juiste tekst op de filmpjesknoppen voor wie Reclamevrij of Plus heeft, en in je telling "Terug na 1 dag" en
"Terug na 7 dagen"; met alles van 0.43.1). Bij elke stap staan de exacte toetsen en commando's. Doe de 9 stappen hieronder in deze volgorde.
Dit vervangt stap 9 van v0.43; stap 10 tot en met 13 van v0.43 blijven, met de kleine wijzigingen van stap 9 hieronder.
- **0.43.1 ging nooit apart online.** 0.43.2 brengt alles van 0.43.1 mee: **"Aankopen herstellen"** staat in de Winkel onder **Aanbod**, de
  webpagina is openbaar (`APP_PUBLIC`) en het privacybeleid heeft de zin over de back-up van Android. De lijst voor 0.43.1 en
  `TESTLIJST-v0.43.1.md` gebruik je dus niet: `TESTLIJST-v0.43.2.md` test alles.
- **0.43.2 is de eerste update van de productieversie.** Je test de bundel eerst zelf in de **interne test** (stap 6 en 7) en stuurt dezelfde
  release daarna naar **productie** (stap 8), zoals bij 0.43.0.
- 0.43.0 staat op Google Play als 20 (0.43.0). 0.43.2 wordt **versionCode 21** met versionName **"0.43.2"** (stap 5).
- **Deze keer wel een `firebase deploy`**, alleen van de functies: de server wordt versie 41 (stap 2). De regels van Firestore en de Realtime
  Database veranderen niet. De app 0.43.0 op de telefoons van je spelers blijft gewoon werken met de nieuwe server.
- **Geen `npm install`**: 0.43.2 heeft geen nieuwe plug-in. Alleen `npm run sync`, zoals altijd (stap 4).
- **Tik nooit op een echte reclame.** Test alleen op je **S26+**: die staat in AdMob als testapparaat "GSM Pieter" en toont daarom
  testreclame. Een ander toestel toont echte reclame.
- **Tik in je echte spel nooit op "Herstel"** (bij "Aankopen herstellen"). Je Google-account kocht Alles-in-één als licentietester (test 7
  van v0.43). Met "Herstel" in je echte spel krijgt ook je echte spel al dat fruit. In `TESTLIJST-v0.43.2.md` kijk je alleen.
- **Gegevensveiligheid en App-content:** je vult niets opnieuw in. De server bewaarde in het profiel van een speler al de dag waarop die
  laatst geteld werd. Nu bewaart hij ook de dag waarop die speler voor het eerst geteld werd, voor hetzelfde doel: jouw eigen telling, alleen
  totalen per dag. Het privacybeleid zegt dat vanaf deze versie (stap 1). De nieuwe zin over de back-up beschrijft de back-up die Android
  altijd al maakte (jouw keuze 2a van 10 december: de back-up blijft aan).
- **De push** (stap 1) gebeurt pas als jij er "ja" op zegt. Claude zet die stap ook in de chat.
- Mislukt een stap, of is je test niet ok? Ga dan niet verder en stuur me wat je ziet.
- "Het zwarte venster" is het opdrachtvenster van Windows. Sluit je het tussendoor, open het dan opnieuw zoals in stap 2a en 2b.

**Al gedaan** (je hoeft dit niet opnieuw te doen):
- 10 december: stap 1 tot en met 7 van "Wat jij moet doen bij v0.43 (productie)": `git pull`, `npm install`, `npm run sync`, de bundel 20
  (0.43.0), de interne test, jouw test (alle 11 testen van `TESTLIJST-v0.43.md` ok) en dezelfde release naar productie in de 32 landen.
- 10 december: Google keurde 0.43.0 goed. Don't Slice Me! staat in de Play Store.
- 11 december: stap 8 van v0.43: AdMob is gekoppeld aan Google Play.

**Stap 1. De push van 0.43.2: Claude, pas na jouw "ja"** (met `APP_PUBLIC`; dit vervangt stap 9 van v0.43)
1a. Claude maakt de push klaar: de spelversie 0.43.2, `APP_PUBLIC` aan (alleen voor de webpagina), de nieuwe server (versie 41), je
    telpagina met de twee nieuwe tegels, het privacybeleid met "spelversie 0.43.2", deze lijst, `TESTLIJST-v0.43.2.md`, de verbeterde
    `TESTLIJST-v0.43.md`, `STAPPEN-telling.md`, `README.md` en de releaseopmerkingen in `store\winkelteksten.md`. Claude stuurt je in de
    chat een korte lijst van wat online gaat.
1b. Lees die lijst. Is ze goed? Stuur me **"ja"**. Pas dan zet Claude alles in je map `dont-slice-me` op je pc en op GitHub. Zonder jouw
    "ja" gaat er niets online.
1c. Claude kijkt na dat GitHub Pages de nieuwe versie toont (de webpagina, het privacybeleid en je telpagina) en zegt het je in de chat. Dat
    duurt meestal een paar minuten.
1d. Jouw controle van de webpagina: open je testpagina in Chrome en druk op **Ctrl+F5**. Tik op het **tandwiel** en scrol helemaal naar
    beneden.
    Je ziet: onderaan **"Prototype v0.43.2 · geen echte aankopen"**, en in de instellingen de rij **"Beoordeel ons"** (die staat nu ook op
    de webpagina). Staat er nog "Prototype v0.43.0"? Wacht 5 minuten en druk opnieuw op **Ctrl+F5**. Nog altijd oud? Stuur me een
    schermafbeelding.
1e. Het kaartje **"Speel verder in de app"** komt op de webpagina hoogstens één keer per dag, in het menu. Zie je het?
    Je ziet: de zin **"De app staat nog in de test."** staat er niet meer in. Zie je het kaartje vandaag niet? Dat is goed: sla 1e over.
1f. Klik in de adresbalk, zet achteraan (na de laatste `/`) `privacy.html` en druk op **Enter**. Druk dan op **Ctrl+F5**.
    Je ziet bovenaan: "Laatst bijgewerkt:", een datum en "(spelversie 0.43.2, Android-app op Google Play)."
1g. Druk op **Ctrl+F**, typ `reservekopie` en druk op **Enter**.
    Je ziet: de zin "Android kan de gegevens van de app, ook je spelvoortgang, mee bewaren in de reservekopie van je eigen Google-account,
    als je die reservekopie aan hebt staan." Daarna staat er dat Android ze terugzet als je de app opnieuw installeert of een nieuw toestel
    neemt, en dat wij die reservekopie niet krijgen.
1h. Druk op **Ctrl+F**, typ `terugkwamen` en druk op **Enter**.
    Je ziet in punt 11: "hoeveel nieuwe spelers na 1 en na 7 dagen terugkwamen". Iets verder staat dat je profiel de datum bewaart waarop je
    voor het eerst en de datum waarop je laatst meegeteld werd (vanaf spelversie 0.43.2). Niets gevonden bij 1g of 1h? Stuur me een
    schermafbeelding.

**Stap 2. De server: `firebase deploy --only functions` en de controle `v: 41`** (vóór de upload van de app)
2a. Druk op de **Windows-toets**, typ `cmd` en druk op **Enter**.
    Je ziet: een zwart venster met een knipperend streepje.
2b. Typ `cd %USERPROFILE%\dont-slice-me` en druk op **Enter**.
    Je ziet: vooraan de regel staat nu de map `dont-slice-me`.
2c. Typ `git --no-pager log -1 --oneline` en druk op **Enter**. (Je hoeft niets op te halen: Claude zette 0.43.2 in stap 1b al in deze map
    op je pc.)
    Je ziet: één regel met eerst een korte code (letters en cijfers) en daarna **`v0.43.2`** en de rest van de zin. Staat er na de code iets
    anders? Stop dan en stuur me wat je ziet.
2d. Typ `cd native\tourney` en druk op **Enter**.
    Je ziet: vooraan de regel staat nu `...\dont-slice-me\native\tourney>`.
2e. Typ `firebase deploy --only functions` en druk op **Enter**. Wacht tot je weer kunt typen (een paar minuten).
    Je ziet onder meer dat de functie `tourney` bijgewerkt wordt en op het einde "Deploy complete!".
    - Vraagt `firebase` of hij iets mag **verwijderen** ("delete"), typ dan **N** en druk op **Enter**.
    - Staat er een fout over inloggen (bijvoorbeeld "Failed to authenticate" of "firebase login")? Typ dan `firebase login --reauth` en
      druk op **Enter**, log in Chrome in met hetzelfde Google-account als altijd, en doe stap 2e opnieuw.
    - Staat er een andere fout (`Error`)? Stop dan en stuur me wat je ziet.
2f. **De controle (de POORT; zonder dit geen upload).** Open je testpagina in Chrome. Wacht tot je het menu van het spel ziet.
2g. Druk op **F12**. Klik in het venster dat opent op het tabblad **Console** (de Console is een venster waarin je een opdracht aan de
    pagina geeft).
2h. Klik onderaan in de Console en **typ** (niet plakken) precies: `await dontsliceme.NET.call('hello', {})` en druk op **Enter**.
    Je ziet: een regel die begint met `{ok: true, v: 41, caps: Array`. Klik op het pijltje vooraan die regel en dan op het pijltje voor
    `caps`: in de lijst staan `"pz1"` en `"mr1"`.
2i. Zie je `v: 40` of `null`? Wacht 2 minuten en doe stap 2h opnieuw. Nog altijd niet? Upload de app dan **niet** en stuur me een
    schermafbeelding.
2j. Druk op **F12** om het venster weer te sluiten.
2k. Je telefoon heeft nog 0.43.0: open de app op de S26+, tik **Spelen** > **Toernooi** en speel één ronde.
    Je ziet: geen foutmelding, en je ronde staat in de lijst van het toernooi. De app 0.43.0 werkt dus met de nieuwe server.

**Stap 3. Je telpagina: twee nieuwe tegels**
3a. Open in Chrome `https://pietertmortier-lab.github.io/dont-slice-me/stats.html` en druk op **Ctrl+F5**. Ben je niet ingelogd? Tik op
    **Inloggen met Google** en kies **dont.slice.me@gmail.com**.
3b. Kijk bij **"Vandaag tot nu toe"**.
    Je ziet twee nieuwe tegels: **"Terug na 1 dag"** en **"Terug na 7 dagen"**, vandaag met **0** en eronder **"nog geen gegevens"**. In de
    tabel **"Per dag"** staan twee nieuwe kolommen na **"Nieuw"**: **"Terug na 1 dag"** en **"Terug na 7 dagen"**.
3c. Dat "nog geen gegevens" is juist: de server onthoudt de eerste dag pas vanaf stap 2. Morgen (na 01:00 Belgische tijd: de telling volgt
    de dag in UTC) toont **"Terug na 1 dag"** de eerste cijfers, bijvoorbeeld "van 15 nieuwe spelers gisteren (20%)". **"Terug na 7 dagen"**
    toont zijn eerste cijfers 7 dagen na vandaag. Spelers die al voor vandaag meegeteld werden, tellen in die twee tegels nooit mee. Meer
    uitleg staat in `STAPPEN-telling.md`, bij "Terug na 1 dag en na 7 dagen (vanaf v0.43.2)".

**Stap 4. `npm run sync`** (geen `npm install`)
4a. Typ in het zwarte venster `cd %USERPROFILE%\dont-slice-me\native` en druk op **Enter**.
    Je ziet: vooraan de regel staat nu `...\dont-slice-me\native>`.
4b. Typ `npm run sync` en druk op **Enter**. Wacht tot het klaar is (je kunt weer typen). Typ **geen** `npm install`: 0.43.2 heeft geen
    nieuwe plug-in.
    Je ziet zoals vorige keer `large screens (screen.portrait optional): ON`, `app push (FCM): ON`, `exact alarms (SCHEDULE_EXACT_ALARM):
    removed` en **`art: 24 files, 2194 KB`**. In de lijst met plug-ins staat nog altijd **`@capawesome/capacitor-app-review@8.1.0`**.
    - Staat er `art: missing in art/` of `art: the folder art/ is missing`? Stop dan en stuur me wat je ziet.
    - Staat er `art: WARNING not named in index.html`? Stop dan en stuur me wat je ziet.
    - Staat er `ERR!`? Stop dan en stuur me wat je ziet.

**Stap 5. De app bouwen (AAB) met versionCode 21 en versionName "0.43.2"** (eerst nakijken in Play Console)
De versionCode is het volgnummer van je app bij Google. Google weigert een getal dat al gebruikt is. De regel: je laatste echte upload
plus 1.
5a. Kijk je laatste versionCode na: open Chrome, ga naar Play Console en log in met het Google-account van het spel > **Testen en
    releasen** > **Testen** > **Interne test** > tab **Releases**. De bovenste release zegt "20 (0.43.0)". Kijk ook bij **Productie** >
    tab **Releases** (NIET NAGEKEKEN: **Productie** staat onder **Testen en releasen**); neem het hoogste getal van de twee.
    Is dat hoogste getal 20? Dan wordt het 21. Is het een ander getal? Neem dan dat getal plus 1, en zeg het me.
5b. Typ in het zwarte venster (nog altijd in de map `native`) `npx cap open android` en druk op **Enter**.
    Je ziet: Android Studio opent je project. Wacht tot de balk onderaan niet meer bezig is.
5c. Klik bovenaan op **Sync Now** als die balk verschijnt. Wacht tot de balk onderaan niet meer bezig is. Staat er onderaan een rode fout?
    Stop dan en stuur me een schermafbeelding.
5d. Klik links in de kolom **Project** (bovenaan die kolom staat **Android**) op het pijltje voor **Gradle Scripts** en dubbelklik op
    **build.gradle (Module :app)**.
5e. Druk op **Ctrl+F**, typ `versionCode` en druk op **Enter**.
    Je ziet: `versionCode 20`. Zet daar **`versionCode 21`** (het getal van stap 5a plus 1).
5f. Zet een paar regels lager **`versionName "0.43.2"`** (nu staat er "0.43.0"). Druk op **Ctrl+S**.
5g. Klik bovenaan op **Sync Now** als die balk verschijnt.
5h. Klik bovenaan in het menu **Build** > **Generate Signed App Bundle or APK** > kies **Android App Bundle** > **Next**.
5i. Typ je wachtwoord (dezelfde sleutel als altijd) > **Next**. Kies **release** > **Create**.
    Je ziet: rechtsonder "Generate Signed Bundle: ... successfully".

**Stap 6. De upload naar de interne test, met de releaseopmerkingen van 0.43.2**
6a. Play Console: **Testen en releasen** > **Testen** > **Interne test** > **Nieuwe release maken**.
6b. Klik bij **App-bundels** op **Uploaden**. Klik in het venster dat opent bovenaan in de adresbalk, typ
    `%USERPROFILE%\dont-slice-me\native\android\app\release` en druk op **Enter**. Klik op `app-release.aab` en dan **Openen**.
    Je ziet: "21 (0.43.2)". Staat er "20 (0.43.0)"? Dan is het de oude bundel: stop en doe stap 5 opnieuw.
6c. Typ in het zwarte venster `notepad %USERPROFILE%\dont-slice-me\store\winkelteksten.md` en druk op **Enter**.
6d. Druk in Kladblok op **Ctrl+F**, typ `Voor v0.43.2 in productie` en druk op **Enter**. Sluit het zoekvenster. Selecteer met de muis het
    blok eronder, van `<nl-NL>` tot en met `</en-US>`, en druk op **Ctrl+C**.
6e. Klik in Play Console in het vak **Releaseopmerkingen**, druk op **Ctrl+A** en dan op **Ctrl+V**.
    Je ziet: geen rode melding onder het vak. (Dit zijn al de opmerkingen voor productie: ze gaan mee als je deze release in stap 8 naar
    productie stuurt.)
6f. **Volgende** > **Opslaan en publiceren**. Wacht tot er "Beschikbaar voor interne testers" staat.

**Stap 7. Jouw controle op je S26+ (`TESTLIJST-v0.43.2.md`)**
7a. Typ in het zwarte venster `notepad %USERPROFILE%\dont-slice-me\TESTLIJST-v0.43.2.md` en druk op **Enter**. Doe de 6 testen in die
    volgorde en zet bij elke test **ok** of **niet ok**. Kort wat je nakijkt, alles in je echte spel:
    - bij het tandwiel staat **"Versie v0.43.2"**;
    - je echte spel is heel: hetzelfde level, en evenveel of meer sap en hartjes;
    - **Winkel** > **Aanbod**, helemaal onderaan: het deel **Aankopen** met **"Aankopen herstellen"**. **Tik niet op "Herstel"**;
    - **Winkel** > **Sap**: daar staat **Aankopen** niet meer;
    - met Reclamevrij zegt de knop om verder te gaan na een snee **"zonder filmpje"** of **"vandaag al 2 keer gebruikt"**, nooit
      **"filmpjes gebruikt"**;
    - hetzelfde in het Engels.
7b. Is alles ok? Stuur me **"v0.43.2 goed"**. Is iets niet ok? Stuur me een schermafbeelding en ga **niet** naar stap 8.

**Stap 8. Dezelfde release naar productie, 100 procent** (de 32 landen blijven dezelfde)
8a. Play Console: **Testen en releasen** > **Testen** > **Interne test** > tab **Releases**. Klik bij "21 (0.43.2)" op **Release promoten**
    > **Productie** (NIET NAGEKEKEN: de knop kan ook "Promoten" heten of achter de drie puntjes staan).
8b. Zie je geen **Release promoten**? Klik dan links **Productie** (onder **Testen en releasen**; NIET NAGEKEKEN) > **Nieuwe release maken**
    > **Toevoegen uit bibliotheek** > kies **21 (0.43.2)** > **Toevoegen aan release**. Kies niet 20 (0.43.0). Het is dezelfde bundel als in
    je interne test: je uploadt niets opnieuw.
8c. Kijk in het vak **Releaseopmerkingen**.
    Je ziet: het blok begint met `<nl-NL>` en "Versie 0.43.2:". Staat er iets anders? Plak het blok opnieuw zoals in stap 6c tot en met 6e.
8d. **Landen**: je verandert niets. De 32 landen van 0.43.0 blijven. Vraagt Play Console toch naar de landen (NIET NAGEKEKEN), laat dan
    dezelfde 32 aangevinkt en voeg er geen toe.
8e. **De uitrol:** 0.43.2 is een update. Nu kan Play Console wel een percentage vragen (bij 0.43.0 kon dat niet, omdat het je eerste release
    was). Zie je een vak **Uitrolpercentage** of **Gefaseerde uitrol** (NIET NAGEKEKEN hoe het heet)? Typ dan **100**. Claude koos 100
    procent, omdat 0.43.2 alleen kleine dingen verandert en je spelers zo allemaal tegelijk geteld worden. Zie je geen vak? Dan gaat de
    update meteen naar iedereen; dat is goed.
8f. Klik **Volgende** en dan op de knop die de uitrol start. Bij 0.43.0 heette die **Volledige uitrol starten** (NIET NAGEKEKEN: met een
    percentage kan hij ook **Uitrol naar productie starten** of **Opslaan** heten).
8g. Open het **Publicatieoverzicht** (links in het menu).
    Je ziet: de release 21 (0.43.2) voor **Productie**, met de landen, zoals bij 0.43.0. Je ziet ook dezelfde 2 waarschuwingen als bij
    0.43.0, en die mag je negeren: er is geen deobfuscatiebestand (in het Engels "deobfuscation file"), en er zijn geen symbolen voor
    foutopsporing van de native code (in het Engels "native debug symbols") (NIET NAGEKEKEN: de precieze woorden in het Nederlands). Zie je
    een andere waarschuwing, of iets in het rood? Stop dan en stuur me een schermafbeelding.
8h. Klik **Wijzigingen indienen voor beoordeling**.
    Je ziet: "In beoordeling". Beheerd publiceren staat uit: na de goedkeuring gaat 0.43.2 vanzelf naar iedereen in de 32 landen. Verander
    in die tijd niets aan de release. Je hoeft daarna niets meer te doen: wie de app heeft, krijgt de update via de Play Store.

**Stap 9. De rest van v0.43: stap 10 tot en met 13**
Die stappen staan hierboven, bij "Wat jij moet doen bij v0.43 (productie)". Je hoeft er niet mee te wachten op 0.43.2: ze staan los van de
release. Wat er verandert:
9a. Stap 10 (het promofilmpje op YouTube en in Play Console) en stap 11 (de schermafbeeldingen en de beschrijvingen): niets. De Winkel en de
    knoppen voor hartjes staan niet op de schermafbeeldingen en niet in het filmpje, dus ze kloppen ook voor 0.43.2.
9b. Stap 12 (de eerste week): 12a en 12b tel je vanaf de goedkeuring van 0.43.0 (10 december). 12c (`app-ads.txt` "Geautoriseerd") doe je
    ongeveer een week nadat je AdMob aan Google Play koppelde (11 december), dus vanaf ongeveer 18 december.
9c. Stap 13: 13a vervalt. 0.43.0 ging op 10 december met **Volledige uitrol starten** meteen naar 100 procent, en 0.43.2 gaat ook naar 100
    procent (stap 8e). 13b en 13c (eerst het bericht voor de Amerikaanse staatsregels, dan de rest van de wereld) blijven: doe ze na
    ongeveer een week zonder problemen.

Wat er in het spel verandert in v0.43.2 (met v0.43.1):
- De **beoordelingsvraag** (het sterrenvenster van Google, sinds v0.43) kan nu ook komen na **taak 6 van Plein 1**, als je die betaalt
  (13 Blaadjes in totaal, ongeveer level 11). Tot nu kwam ze alleen na het eindfeest van een Plein, en dat haalt bijna geen nieuwe speler.
  Alle regels blijven: hoogstens één keer per 90 dagen, één keer per sessie, alleen op een rustig scherm, nooit na een verloren poging en
  nooit samen met een beloning. Was taak 6 al betaald, dan komt er voor die taak geen vraag meer.
- Wie **Reclamevrij** of **Plus** heeft, ziet op de knoppen voor een extra hartje, voor verdergaan na een snee en voor een extra duel geen
  "filmpjes gebruikt" meer. Er staat nu bijvoorbeeld **"Zonder filmpje: vandaag al 3 keer gebruikt"** (Engels: **"No video: already used 3
  times today"**). Wie wel reclame krijgt, ziet de oude tekst.
- **Je telling**: de server onthoudt per speler de dag waarop die voor het eerst geteld werd. Je telpagina toont zo hoeveel nieuwe spelers
  na 1 dag en na 7 dagen terugkomen (stap 3).
- **Van v0.43.1**: in de **Winkel** staat het deel **Aankopen** met **"Aankopen herstellen"** nu onder **Aanbod**, als laatste deel, en niet
  meer onder **Sap** (in het Engels: **Shop** > **Offers**, **"Restore purchases"**). De tekst, de knop en wat herstellen doet, blijven
  dezelfde. Op de webpagina zegt het kaartje over de app niet meer dat de app nog in de test is, en ook daar staat bij het tandwiel
  **"Beoordeel ons"**. Het privacybeleid zegt nu ook dat Android de gegevens van de app, ook de spelvoortgang, kan bewaren in de
  reservekopie (back-up) van het eigen Google-account van de speler; wij krijgen die reservekopie niet.
- Oude spellen laden gewoon; er gaat niets verloren.

Wat jij moet doen bij v0.43.3 (28 december 2026; de tweede update van de productieversie: een rustiger begin voor nieuwe spelers, een hartje als
er geen filmpje komt, en de telling van de eerste stappen). Doe de stappen in deze volgorde. Claude zet ze ook letterlijk in de chat.
- **Eerst de server, dan pas de app.** De oude server weigert de nieuwe tellingen van spelers zonder naam. De app 0.43.2 blijft gewoon werken.
- **Geen `npm install`**, alleen `npm run sync`. De versionCode wordt **22**, de versionName **"0.43.3"**.
- **Gegevensveiligheid:** App-interacties met het doel Analyse staat al aangevinkt; je vult niets opnieuw in.
- Tik nooit op een echte reclame, en tik in je echte spel nooit op "Herstel".

**Stap 1. De push: Claude, pas na jouw "ja".** Claude kijkt daarna zelf na dat de webpagina, het privacybeleid en de telpagina nieuw zijn.

**Stap 2. De server.**
2a. Druk op de **Windows-toets**, typ `cmd` en druk op **Enter**.
2b. Typ `cd %USERPROFILE%\dont-slice-me\native\tourney` en druk op **Enter**.
2c. Typ `firebase deploy --only functions` en druk op **Enter**. Wacht op "Deploy complete!". Vraagt hij iets te verwijderen? Typ **N**.
    Een fout over inloggen? Typ `firebase login --reauth`, log in, en doe 2c opnieuw.
2d. Stuur Claude **"deploy klaar"**. Claude kijkt de server na: een lege telling zonder aanmelding moet `ok` geven, en `hello` zonder
    aanmelding moet geweigerd worden (401). Wacht op het antwoord.

**Stap 3. De app bouwen.**
3a. Typ `cd %USERPROFILE%\dont-slice-me\native` en druk op **Enter**. Typ `npm run sync` en druk op **Enter**.
    Je ziet onder meer `art: 24 files, 2194 KB`. Staat er `ERR!` of `missing`? Stop en stuur een schermafbeelding.
3b. Typ `npx cap open android` en druk op **Enter**. Wacht tot Android Studio onderaan niet meer bezig is.
3c. Links: **Gradle Scripts** > dubbelklik **build.gradle (Module :app)**. Zet `versionCode 21` op **`versionCode 22`** en
    `versionName "0.43.2"` op **`versionName "0.43.3"`**. **Ctrl+S**, en **Sync Now** als die balk verschijnt.
3d. **Build** > **Generate Signed App Bundle or APK** > **Android App Bundle** > **Next** > je wachtwoord > **Next** > **release** > **Create**.

**Stap 4. De interne test.**
4a. Play Console: **Testen en releasen** > **Testen** > **Interne test** > **Nieuwe release maken** > **Uploaden** >
    `%USERPROFILE%\dont-slice-me\native\android\app\release\app-release.aab`. Je ziet "22 (0.43.3)".
4b. Plak de releaseopmerkingen (`store\winkelteksten.md`, "Voor v0.43.3 in productie"). **Volgende** > **Opslaan en publiceren**.
4c. Werk de app op de **S26+** bij via de Play Store en doe de testen:
    1. Tandwiel, helemaal onderaan: "Versie v0.43.3".
    2. Je naam en level zijn hetzelfde, sap en hartjes hetzelfde of meer.
    3. Speel één poging tot je gesneden wordt: het eindscherm is normaal, met "Nieuwe poging" op een eigen rij.
    4. Open op de pc een **incognitovenster** met de webpagina en begin als nieuwe speler. Na de eerste poging staat er "Nog 9 gratis pogingen".

**Stap 5. Productie.** **Interne test** > **Releases** > bij "22 (0.43.3)" **Release promoten** > **Productie**, uitrol 100 procent, landen
ongewijzigd, **Volgende**, uitrol starten, en in het **Publicatieoverzicht** **Wijzigingen indienen voor beoordeling**.

**Stap 6. De advertenties.** Laat beide campagnes gepauzeerd tot 0.43.3 in de Play Store staat. Dan 7 dagen aan met dezelfde budgetten. Stuur
daarna de telpagina naar Claude: **Eerste stappen** > **Terug na 1 dag** is het cijfer waar het om gaat.

Voor de **productie**:
12. **[BESLIST, 15 november: 3A, gebouwd in v0.32.12]** De Fruitmanden met wisselende prijs zijn weg; alleen Alles-in-één
    (`bundle_all`) blijft (zie `store/producten-play.md`, deel B).
13. **[BESLIST, 15 november: 1A en 2A, gebouwd in v0.32.12]** Jouw beslissingen (zie `store/producten-play.md`, deel A2, B en C):
    - tickets, Weekpas en het extra ticket van Plus: weg; iedereen 10 gratis tickets per dag;
    - de Fruitpas per seizoen: één product `pass`, niet herstellen via Google, met de einddatum op de koopknop en niet te
      koop in de laatste 3 dagen van de maand.

---

## A. Firebase (al klaar)

1. **[GEDAAN]** Project, anonieme login, Firestore, Blaze-plan en de functies (laatste uitrol 10 november, live duel),
   de opruimregel voor `ghosts` (9 november) en het geheim `LIVEDUEL_VAPID` (10 november). Voer de regel met
   `generate-vapid-keys` **nooit** opnieuw uit: een nieuwe sleutel maakt alle meldingen ongeldig.
2. Pushmeldingen in de app: vanaf v0.33.2. Je voegt één keer een Android-app toe in Firebase en zet `google-services.json` in
   `native\android\app` (de stappen staan bij "Wat jij moet doen bij v0.33.2"). Dan kan de app meldingen sturen (elke speler
   kiest zelf in de game); er is geen `FCM_READY` meer om te veranderen. Zonder het bestand werkt de app gewoon, zonder
   meldingen van vrienden.

---

## B. AdMob

1. **[GEDAAN, 5 november]** App en twee advertentieblokken aangemaakt, AVG-bericht gepubliceerd, testapparaat
   "GSM Pieter".
2. **[Claude]** De drie codes staan in de nieuwe `native/bridge.js` en `capacitor.config.json` (met `testing: true`).
   Ze komen op je pc zodra Claude de bestanden in je repo heeft gezet en jij `git pull` doet (deel C, stap 6).
   De app-ID zet jij in het manifest bij deel C, stap 14.
3. Open https://admob.google.com (ingelogd met het account waarmee je AdMob maakte) en klik links **Betalingen**.
   Je ziet: je betalingsprofiel. Dat bestaat al: je maakte het op 26 oktober en het is geverifieerd (anders had
   AdMob je account op 5 november niet goedgekeurd). Je hoeft het niet opnieuw te maken.
4. Zie je bij **Betalingen** al de knop **Betaalmethode toevoegen**, vul dan je IBAN in.
   Zie je hem nog niet, sla deze stap over: AdMob vraagt hem pas als je genoeg verdiend hebt (na de pincode per
   post, die Google stuurt zodra je verdiensten een drempel halen; die vul je dan hier in).
5. Vul bij **Belastinginformatie** het formulier voor een particulier buiten de VS in (meestal W-8BEN).
   Je ziet: "Belastinginformatie ingediend".
6. Klik links **Blokkeringsinstellingen** > **Alle apps** (of je app) > **Inhoud** > **Maximale
   advertentie-inhoudsclassificatie** en kies **PG**.
   Je ziet: "PG" geselecteerd. (Zo ziet een speler van 13 geen advertenties voor volwassenen; de app vraagt hetzelfde.)
7. Later, als de app openbaar in Google Play staat: **Apps** > Don't Slice Me! > **App-instellingen** >
   **Winkel toevoegen** > zoek `com.dontsliceme.app`.
   Je ziet: de app gekoppeld aan Google Play.
8. Later, app-ads.txt (aangeraden, anders krijg je minder advertenties): maak op GitHub een nieuwe repository met
   de naam `pietertmortier-lab.github.io`, zet er een bestand `app-ads.txt` in met de regel die AdMob toont bij
   **Apps** > **app-ads.txt** (begint met `google.com, pub-9632519764252496, DIRECT`). Claude kan dit klaarzetten.
   Je ziet na een dag in AdMob: "app-ads.txt gevonden".

---

## C. De app bouwen op je pc

Eén keer installeren:
1. **[GEDAAN, 23 oktober]** Node staat erop: `node -v` gaf `v24.21.0` en `npm -v` gaf `11.19.0` (je koos de installer
   24.22.1). Niet opnieuw installeren. Ook Git en firebase-tools (15.35.0) staan erop.
2. **[GEDAAN, 23 oktober]** Android Studio staat erop (SDK in `C:\Users\piete\AppData\Local\Android\Sdk`, emulator
   "Medium Phone API 37.0"). Alleen bijwerken: open Android Studio > **Help** > **Check for Updates...** (op sommige
   versies **File** > **Settings** > **Appearance & Behavior** > **System Settings** > **Updates**). Is er een update,
   installeer ze.
   Je ziet: "You already have the latest version" of de update wordt geïnstalleerd.
3. In Android Studio: **More Actions** > **SDK Manager** > tab **SDK Platforms**: vink **Android 16 (API 36)** aan >
   **Apply**.
   Je ziet: "Installed" naast Android 16.
4. Java 21 en het Norton-certificaat. Capacitor 8 heeft Java 21 nodig; de jbr-17 die je op 23 oktober instelde is te
   oud. Op je pc onderschept Norton Antivirus de beveiligde verbindingen ("Norton Web/Mail Shield Root"). Daarom
   moet het Norton-certificaat in **elke** Java die Gradle gebruikt, ook in de nieuwe Java 21. Zonder dat krijg je
   bij het syncen opnieuw "PKIX path building failed".
   Stap 4b tot 4f doe je pas na stap 17, als het project open is in Android Studio. Stap 18 stuurt je hierheen terug.
4b. Java 21 ophalen: in Android Studio **File** > **Settings** > **Build, Execution, Deployment** > **Build Tools** >
    **Gradle**. Kies bij **Gradle JDK** een regel met **21** (bijvoorbeeld "jbr-21"). Staat die er niet, kies
    **Download JDK...**, zet **Version** op **21** en **Vendor** op **JetBrains Runtime** > **Download**. Hij komt in
    `C:\Users\piete\.jdks`. Klik **OK**.
    Je ziet: bij Gradle JDK een regel met 21.
4c. Het certificaat staat nog op je pc van 23 oktober: `C:\Users\piete\norton-root.crt`. (Is het weg: exporteer het
    opnieuw zoals toen, via het slotje in Chrome > certificaat > **Norton Web/Mail Shield Root** > **Exporteren...**,
    type "Base64-gecodeerd ASCII, één certificaat".)
4d. Zoek de exacte mapnaam van Java 21: druk op de **Windows-toets**, typ `powershell` en druk op **Enter**; typ `dir C:\Users\piete\.jdks` en druk op **Enter**.
    Je ziet: een map zoals `jbr-21.0.x` naast je oude `jbr-17.0.14`.
4e. Zet het certificaat erin, één regel in PowerShell (vervang `jbr-21.0.x` door de mapnaam uit stap 4d):
    `& "C:\Users\piete\.jdks\jbr-21.0.x\bin\keytool.exe" -importcert -trustcacerts -cacerts -storepass changeit -noprompt -alias norton -file C:\Users\piete\norton-root.crt`
    Je ziet: "Certificate was added to keystore".
4f. Stop oude Gradle-processen: sluit Android Studio en typ in PowerShell `Get-Process java | Stop-Process`. Open
    Android Studio opnieuw en klik **Try Again** (of **Sync Now**).
    Je ziet: de synchronisatie loopt zonder "PKIX". Komt "PKIX" toch terug, stuur dan de uitvoer van
    `dir C:\Users\piete\.jdks` en een schermafbeelding van het Gradle JDK-venster.

De app maken (één keer):
5. Druk op de **Windows-toets**, typ `powershell` en druk op **Enter**. Typ `cd C:\Users\piete\dont-slice-me` en druk op **Enter**.
6. Haal de nieuwste versie: `git pull`
   Je ziet: de nieuwe bestanden in `native/` (README van 10 november).
7. Typ `cd C:\Users\piete\dont-slice-me\native` en druk op **Enter**.
8. Je hebt een map `native\android` van 23 oktober (gemaakt met Capacitor 6, met de testcode van AdMob in het
   manifest). Die moet weg. Sluit eerst Android Studio. Typ dan in PowerShell (je staat in `native`):
   `Remove-Item -Recurse -Force android`
   en, voor de zekerheid, ook de oude pakketten: `Remove-Item -Recurse -Force node_modules`
   Je ziet: geen foutmelding; `dir` toont geen map `android` en geen map `node_modules` meer.
9. `npm install`
   Je ziet: "added ... packages" zonder ERR. (Waarschuwingen mag je negeren.)
10. `npm run www`
    Je ziet: `www ready: bridge.js, icons, index.html, manifest.webmanifest, music (20.7 MB)`.
11. `npx cap add android`
    Je ziet: "Adding native android project" en een nieuwe map `native\android`.
    (Op 23 oktober zei ik dat dit eenmalig was. Het moet nu één keer opnieuw, omdat de app van Capacitor 6 naar
    Capacitor 8 gaat. Daarna niet meer: bij volgende versies volstaat `npm run sync`.)
12. Controleer de target API: open `native\android\variables.gradle` in Kladblok.
    Je ziet: `compileSdkVersion = 36` en `targetSdkVersion = 36`. Staat er iets lagers, stop en stuur me de file.
13. Open `native\android\app\src\main\AndroidManifest.xml` in Kladblok.
14. Zet binnen `<application ...>`, op een nieuwe regel net boven `<activity`, deze regel en sla op:
    `<meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="ca-app-pub-9632519764252496~5730966023"/>`
    Je ziet: de regel staat tussen `<application` en `<activity`. Zonder deze regel crasht de app bij het starten.
    Let op: kopieer **niet** de regel uit je oude manifest van 23 oktober. Die had de testcode van Google
    (`ca-app-pub-3940256099942544~3347511713`). Er mag maar één zo'n regel staan, en de juiste eindigt op
    `~5730966023`. Zet de regel er ook maar één keer in: op 23 oktober stond het `<activity>`-blok per ongeluk dubbel.
15. Zet in dezelfde file bij `<activity` er `android:screenOrientation="portrait"` bij (na `android:name=".MainActivity"`)
    en sla op.
15b. Open `native\android\app\src\main\res\values\strings.xml` in Kladblok. Zet bij `app_name` en
    `title_activity_main` een schuine streep voor de apostrof: `Don\'t Slice Me!` > opslaan.
    Je ziet: twee regels met `Don\'t`. (Capacitor zet de naam er zonder die streep in; zonder streep kan het bouwen
    mislukken of verdwijnt de apostrof onder het icoon.)
15c. `npm run assets`
    Je ziet: regels met "CREATE android icon" en "CREATE android splash" en onderaan "Totals". Zo krijgt de app het
    appel-icoon (ook rond en aanpasbaar) en een donker startscherm met de appel, in plaats van het logo van
    Capacitor.
16. `npx cap sync android`
    Je ziet: "Sync finished".
17. `npx cap open android`
    Je ziet: Android Studio opent het project en begint te "syncen" (balk onderaan; de eerste keer enkele minuten).
    Mislukt die eerste sync met een melding over Java of "PKIX", dan los je dat op in stap 18.
18. Controleer in Android Studio: **File** > **Settings** > **Build, Execution, Deployment** > **Build Tools** >
    **Gradle** > **Gradle JDK**. Het staat waarschijnlijk nog op **jbr-17** van 23 oktober; dat is te oud. Doe nu
    stap 4b tot 4f: Java 21 kiezen (**jbr-21**) en er het Norton-certificaat in zetten. Kies niet "Embedded JDK":
    die Java heeft het Norton-certificaat niet (en is op jouw Android Studio misschien Java 25; eerder koos je per
    ongeluk 25 en 27).
    Je ziet: na **Sync Now** onderaan "BUILD SUCCESSFUL" (zoals op 23 oktober). Zie je "PKIX", ga terug naar stap 4e.

Het icoon:
19. Niets te doen: stap 15c maakte het icoon al. (Controle: in Android Studio links **app** > **res** > **mipmap**
    staat `ic_launcher` met de appel.)
20. (vervallen)

Versienummer:
21. Open in Android Studio `app` > `build.gradle` (Module :app). Zet `versionCode 1` en `versionName "0.32.6"`.
    Bij elke volgende upload: `versionCode` één hoger (2, 3, ...); `versionName` = de spelversie.
    Klik bovenaan **Sync Now**.
21b. Niet verplicht: wil je dat Claude je Android-instellingen nakijkt? Open dan `native\android\variables.gradle`
    en `native\android\app\src\main\AndroidManifest.xml` in Kladblok en plak de inhoud in het gesprek (daar staat
    niets geheims in). Stuur nooit je `.jks`-bestand of de wachtwoorden.

Eerst proberen op je eigen telefoon (aangeraden), of op de testtelefoon op je pc:
(Snelste weg: kies bovenaan in Android Studio de emulator **Medium Phone API 37.0**, die je op 23 oktober al
gebruikte, en ga naar stap 23. De echte telefoon is beter voor reclame en Delen, want je telefoon "GSM Pieter" staat
in AdMob als testapparaat.)
22. Telefoon: **Instellingen** > **Over de telefoon** > (bij een Samsung: **Software-informatie**) > tik 7 keer op
    **Buildnummer**. Heet het bij jou anders, stuur dan het merk van je telefoon.
    Je ziet: "Je bent nu ontwikkelaar" (of "Ontwikkelaarsmodus is ingeschakeld").
22b. Telefoon: **Instellingen** > **Ontwikkelaarsopties** > zet **USB-foutopsporing** aan.
22c. Sluit de telefoon met een kabel aan op de pc.
    Je ziet op de telefoon "USB-foutopsporing toestaan?": vink "Altijd toestaan" aan > **Toestaan**. In Android
    Studio staat bovenaan je telefoonnaam naast de groene ▶.
23. Klik in Android Studio op de groene ▶ (**Run 'app'**).
    Je ziet: de app opent op je telefoon. Bij de eerste start verschijnt het toestemmingsformulier van Google
    (advertenties). Kies wat je wilt. Daarna het spel. Een beloningsvideo toont een **testadvertentie** (met het
    label "Test Ad"). Probeer ook de terugknop (pauzeert een poging) en Delen.
    Aankopen werken hier nog niet: dat kan pas na de upload in deel E.

De ondertekende App Bundle (.aab):
24. **Build** > **Generate Signed App Bundle or APK** > kies **Android App Bundle** > **Next**.
25. Klik **Create new...** (alleen de eerste keer) bij Key store path. Kies een map buiten GitHub, bijvoorbeeld
    `C:\Users\piete\sleutels\dontsliceme-upload.jks`. Vul twee wachtwoorden in, alias `upload`, geldigheid
    **25 jaar of meer**, en je naam bij First and Last Name. **OK**.
26. Bewaar het `.jks`-bestand en de twee wachtwoorden **op twee plaatsen** (bijvoorbeeld je NAS en een
    wachtwoordmanager). Nooit in GitHub. Met Play App Signing (deel E, stap 5) kan Google een verloren uploadsleutel
    vervangen, maar dat kost tijd.
27. Klik **Next**, kies **release** > **Create**.
    Je ziet rechtsonder "Generate Signed Bundle: ... successfully" met een link **locate**. Het bestand is
    `native\android\app\release\app-release.aab`.
28. 16 KB-controle: **Build** > **Analyze APK...** > kies dat `.aab`.
    Is er geen map `lib`: klaar, er is niets te controleren (Capacitor, AdMob en RevenueCat zijn Java/Kotlin).
    Is er een map `lib`: open ze en kijk naar de kolom **Alignment**. Staat er nergens een waarschuwing, dan is het
    goed. Staat er een waarschuwing, stuur me een schermafbeelding (verplicht voor updates vanaf 1 februari 2027).
    Play Console toont na de upload ook een melding als het niet klopt.

Bij elke volgende versie (druk op de **Windows-toets**, typ `cmd` en druk op **Enter**): `cd C:\Users\piete\dont-slice-me`, `git pull`, `cd C:\Users\piete\dont-slice-me\native`, `npm run sync`, in Android Studio `versionCode` +1, stap 24 en
27 opnieuw (met dezelfde keystore). `npm run assets` alleen als Claude de beelden in `native/assets/` veranderde.

---

## D. Play Console: de app aanmaken en de winkelvermelding

1. **[GEDAAN, 10 november]** De app is aangemaakt: Game, Kosteloos, de drie verklaringen aangevinkt
   (programmabeleid, Play App Signing, Amerikaanse exportwetgeving).
2. **[GEDAAN, 10 november]** Appnaam **Don't Slice Me!** (met uitroepteken), pakketnaam **com.dontsliceme.app** en
   standaardtaal **Engels (Verenigde Staten) – en-US**. Je hoofdwinkelvermelding is dus **Engels**; Nederlands voeg
   je toe als vertaling (stap 10).
3. (Bezig sinds 10 november.) Open **App-content** met deze link (ingelogd als `dont.slice.me@gmail.com`):
   `https://play.google.com/console/u/2/developers/4671644808703726207/app/4972954736761844619/app-content/overview`
   Of via het **Dashboard** > "Instelling van je game afronden" > **Taken tonen** (daar staan niet alle formulieren;
   de link is de zekerste weg). Niet via het schildje in de balk links: dat is "Beveiligd met Play".
   Je ziet: de pagina App-content met de formulieren onder **Te doen** of **Actie vereist**, en bij **Advertenties**
   al een vinkje.
3b. **[GEDAAN, 10 november]** Advertenties ("Ja, mijn app bevat advertenties", opgeslagen).
3c. Kijk of **Privacybeleid** en **App-toegang** een groen vinkje hebben (waarschijnlijk wel). Zo niet: vul ze in
    met `PLAY-FORMULIEREN.md`, punt 1 en 2.
    Je ziet: bij allebei een groen vinkje.
3d. Het volgende formulier: **Advertentie-ID** (`PLAY-FORMULIEREN.md`, punt 4).
    Je ziet: een groen vinkje bij Advertentie-ID.
3e. Daarna: **Contentclassificatie**, de IARC-vragenlijst (`PLAY-FORMULIEREN.md`, punt 5).
    Je ziet: een leeftijd per land en een groen vinkje.
3f. Dan de rest met `PLAY-FORMULIEREN.md`: doelgroep, nieuws, overheid, financieel, gezondheid, gegevensveiligheid.
    Na elk formulier staat "Versturen voor beoordeling in Publicatieoverzicht": dat doe je nog niet (Google
    beoordeelt alles samen met je eerste testversie).
    Je ziet: bij elk formulier een groen vinkje.
4. Klik **Groeien** > **Winkelvermelding** > **Hoofdwinkelvermelding**.
   Je ziet: bovenaan de taal **Engels (Verenigde Staten) – en-US**. (Staat er toch Nederlands, stuur me een
   schermafbeelding.)
5. Plak de Engelse **App name**, **Short description** en **Full description** uit `store/winkelteksten.md` (het
   deel "English"). Het vak App name toont nu "Don't Slice Me!"; vervang het door de naam uit dat bestand
   ("Don't Slice Me! Dodge knives").
   Je ziet: onder elk vak het aantal tekens, niets in het rood.
6. **App-pictogram**: upload `icons/icon-512.png`.
7. **Feature graphic**: upload `promo/feature-graphic-en.png`.
8. **Schermafbeeldingen voor telefoon**: upload `promo/screens/v0.36-1-en.png` tot `v0.36-8-en.png`, in die volgorde (de
   beelden van v0.36).
   Je ziet: acht staande beelden. (Tablet-schermafbeeldingen zijn niet verplicht.)
9. **Video** (niet verplicht, mag later): upload `promo/dont-slice-me-promo-30s-en.mp4` op YouTube: **Maken** > **Video
   uploaden** > zichtbaarheid **Niet vermeld**, "Niet gemaakt voor kinderen", geen leeftijdsbeperking. Plak de YouTube-link
   in het veld **Video**.
10. Klik **Vertalingen beheren** > **Eigen vertalingen toevoegen** > **Nederlands – nl-NL** en vul de Nederlandse
    teksten, `promo/feature-graphic-nl.png`, `promo/screens/v0.36-1-nl.png` ... `v0.36-8-nl.png` en de Nederlandse video
    (`promo/dont-slice-me-promo-30s-nl.mp4`) in.
    Je ziet: naast Engels (VS) staat nu ook Nederlands.
11. Klik **Opslaan**.
    Je ziet: "Wijzigingen opgeslagen". Fouten (te lange tekst, ontbrekende afbeelding) staan rood bij het veld.
12. **Winkelinstellingen**: categorie **Arcade**, tags (zie `store/winkelteksten.md`), e-mail
    `dont.slice.me@gmail.com`, website **leeg laten** (het webspel stuur je niemand meer) > **Opslaan**.
    (In je **Accountgegevens** mag "Ik heb geen website" aangevinkt blijven. Pas als AdMob om app-ads.txt vraagt, komt
    er een korte pagina op `https://pietertmortier-lab.github.io/` die naar Google Play wijst; nooit `/dont-slice-me/`.)

---

## E. Interne test (jij en een paar vrienden)

**[GEDAAN, 11-13 november]** De interne test loopt. Wat er gebeurde, kort: lijst "intern" (8 testers), 0.32.7
(versionCode 1) op 11 november, 0.32.8 (versionCode 2) op 11 november en 0.32.10 (versionCode 4) op 12 november,
telkens "Beschikbaar voor interne testers". De stappen hieronder blijven staan als naslag; bij een nieuwe versie doe je
alleen stap 4, 6, 7 en 8 opnieuw (met de nieuwe versie en releasenaam).

1. **[GEDAAN, 11 november]** Klik **Testen en releasen** > **Testen** > **Interne test** > tab **Testers** > **E-maillijst maken**.
2. **[GEDAAN, 11 november]** Naam "Intern", voeg je eigen Gmail-adres en die van 2 tot 5 vrienden toe > **Opslaan**.
   Vink de lijst aan > **Opslaan**. (De lijst "intern" heeft nu 8 testers.)
3. Vul bij **Feedback-URL of e-mailadres** `dont.slice.me@gmail.com` in > **Opslaan**. (NIET NAGEKEKEN of dit ingevuld is.)
4. **[GEDAAN]** Tab **Releases** > **Nieuwe release maken**.
5. **[GEDAAN]** App-ondertekening door Google Play: de voorwaarden aanvaardde je al bij het aanmaken van de app (10 november).
   Vraagt Play Console het hier toch, kies **Doorgaan** (Google maakt en bewaart de echte sleutel; jouw `.jks` wordt
   de uploadsleutel).
   Je ziet: "Ondertekening van releases door Google Play is ingeschakeld" (of geen vraag).
6. **[GEDAAN, laatste keer 12 november]** Sleep `app-release.aab` naar **App-bundels**.
   Je ziet: versie "1 (0.32.6)". Rode fouten (bijvoorbeeld target API of advertentie-ID) moeten weg; gele
   waarschuwingen (bijvoorbeeld "geen symbolen voor native code") mag je meestal negeren. Stuur me elke melding.
   (De eerste upload werd "1 (0.32.7)"; de laatste is "4 (0.32.10)".)
7. **[GEDAAN, laatste keer 12 november]** Releasenaam: `0.32.6 (1)`. Releaseopmerkingen: vervang alles in het vak door het eerste blok uit
   "Releaseopmerkingen om te plakken" in `store/winkelteksten.md` (van `<nl-NL>` tot en met `</en-US>`).
   Je ziet geen rode melding onder het vak. (Bij een nieuwe versie: laat de releasenaam staan die Play Console zelf
   invult, zoals bij jouw uploads, bijvoorbeeld `5 (0.32.11)`. Voor de releaseopmerkingen geeft Claude bij elke nieuwe
   versie een nieuwe tekst "Wat is er nieuw".)
8. **[GEDAAN, laatste keer 12 november]** **Volgende** > **Opslaan en publiceren** (of **Uitrol naar interne test starten**).
   Je ziet na enkele minuten: "Beschikbaar voor interne testers".
9. **[GEDAAN]** Tab **Testers** > **Link kopiëren** (de opt-inlink). Stuur die naar je interne testers.
10. **[GEDAAN]** Elke tester opent de link op de telefoon, met het Google-account dat in de lijst staat, en tikt
    **Word tester** > **Downloaden op Google Play**.
    Je ziet: de app in de Play Store met "(Interne test)".
11. **[GEDAAN, 13 november, anders dan eerst gepland]** Licentietesters (zo betaal je niet echt bij testaankopen): klik in
    de linkerkolom helemaal bovenaan (alle apps) **Instellingen** > **Licentietests**. Je maakte een nieuwe lijst
    **"licentietesters"** met alleen jou en je vriendin en vinkte die aan; de lijst "intern" (8 testers) vinkte je
    **uit**. Zo betalen de andere testers (en straks de testers van de gesloten test) echt als ze iets kopen, zoals je
    wilde. Wil je later nog iemand gratis laten testkopen, zet die dan in de lijst "licentietesters".
12. **[GEDAAN, 12-13 november]** Maak nu de producten aan en koppel RevenueCat: doe **deel G** (dat kan pas na deze eerste upload).
13. Test met je telefoon:
    - toestemmingsformulier bij de eerste start; **[GEDAAN, 11 november, op de testtelefoon op je pc]**
    - een beloningsvideo: je ziet "Test Ad" en krijgt daarna de beloning; **[GEDAAN, 11 november, op de testtelefoon op je pc]**
    - een aankoop (bijvoorbeeld 3.000 sap): het Google-venster toont "Testkaart, wordt altijd goedgekeurd"; daarna
      krijg je de sap; **[GEDAAN, 12-13 november: twee keer `sap_3000`, telkens +3.000 sap, de tweede keer ook gelukt
      (dus het product wordt goed "verbruikt")]**
    - na Reclamevrij kopen: bij een beloning (bijvoorbeeld +1 hartje) speelt geen video meer, je krijgt ze meteen; **[NOG TE DOEN]**
    - "Aankopen herstellen" na Reclamevrij kopen, de app wissen en opnieuw installeren; **[NOG TE DOEN]**
    - terugknop, Delen, het live vriendenduel met een tweede tester. **[DEELS: live duel met je vriendin op 0.32.10 gespeeld]**
    Meld me alles wat niet werkt, met een schermafbeelding.

---

## F. Gesloten test (minstens 12 testers, 14 dagen)

Begin hier pas als Claude de punten 7 tot 11 van deel 0 heeft opgelost en jij ze in de interne test hebt
geprobeerd (verwijderknop, privacyknop, Plus-tekst, eerlijke duels, namen melden en blokkeren).

Jouw plan (stand 13 november): eerst v0.32.11 in de interne test (jij, je vriendin en een paar anderen), daarna kleine
verbeterversies. Intussen zoek je eerst ongeveer 20 testers (het peilbericht is klaar). Pas als je die hebt, maak je de
Google Group en de gesloten test hieronder, dan 14 dagen testen, dan deel H.

De Google Group (de makkelijkste manier om testers toe te voegen):
1. Open https://groups.google.com met je Google-account > **Groep maken**.
2. Groepsnaam **Don't Slice Me! testers**, groeps-e-mail `dont-slice-me-testers` (dus
   `dont-slice-me-testers@googlegroups.com`; als die bezet is, kies een andere en onthoud ze) > **Volgende**.
3. Privacy: **Wie kan zoeken naar de groep**: "Iedereen op het web"; **Wie kan deelnemen**: "Iedereen kan
   deelnemen"; **Wie kan gesprekken bekijken / posten**: "Groepseigenaren" (zo komt er geen spam) > **Volgende** >
   **Groep maken**.
   Je ziet: de groep met een link `https://groups.google.com/g/dont-slice-me-testers`.

De gesloten test in Play Console:
4. **Testen** > **Gesloten test** > bij "Gesloten test - Alpha" **Track beheren**.
5. Tab **Testers** > **Google Groups** > typ `dont-slice-me-testers@googlegroups.com` > **Opslaan**.
6. Vul **Feedback-URL of e-mailadres** in (`dont.slice.me@gmail.com`) > **Opslaan**.
7. Tab **Landen/regio's**: kies minstens **België** en **Nederland** (en waar je testers wonen) > **Opslaan**.
8. Tab **Releases** > **Nieuwe release maken** > **Toevoegen uit bibliotheek** > kies de nieuwste versie (met v0.33.2:
   "12 (0.33.2)") > releaseopmerkingen: het blok van die versie uit `store/winkelteksten.md` (met v0.33.2 het blok "Voor v0.33.2
   in de interne test", van `<nl-NL>` tot en met `</en-US>`) > **Opslaan** > **Wijzigingen ter beoordeling sturen**.
   Je ziet: "In beoordeling". De eerste keer duurt de controle door Google een paar uur tot enkele dagen.
9. Zodra de status "Actief" is: tab **Testers** > **Link kopiëren** (opt-inlink).
10. Stuur je testers het WhatsApp-bericht hieronder, met de twee links.
11. Volg het aantal: **Gesloten test** > tab **Testers** toont hoeveel testers ingeschreven zijn. Je hebt er
    **minstens 12** nodig die **14 dagen na elkaar** ingeschreven blijven. Nodig er **15 tot 20** uit: valt er één
    af, dan begint de telling voor jou niet opnieuw.
12. Vraag de testers om echt te spelen (een paar keer per week) en feedback te sturen; Google vraagt bij de
    productieaanvraag hoe je getest hebt.

Het WhatsApp-bericht (kopieer, vul de twee links in):

> Hoi! Ik heb een spelletje gemaakt: **Don't Slice Me!** Jij bent het fruit en je ontwijkt het mes. Voor ik het in
> de Play Store mag zetten, eist Google dat minstens 12 mensen het 14 dagen testen. Help je mee? Het is gratis en
> kost je 2 minuten. Je hebt een Android-telefoon nodig.
>
> 1. Word lid van de testgroep (met het Google-account van je telefoon): [link van de Google Group]
> 2. Open daarna deze link en tik op "Word tester": [opt-inlink van Play Console]
> 3. Installeer de app vanuit de Play Store.
> 4. **Blijf 14 dagen ingeschreven** en laat de app staan. Speel af en toe een rondje, daag me gerust uit voor een
>    live duel.
>
> Reclame is tijdens de test alleen voorbeeldreclame. Aankopen zijn echt, dus koop niets tenzij je dat wilt.
> Fout gezien? Stuur me een schermafbeelding. Dankjewel!

(Geef je testers die als licentietester in deel E stap 11 staan de zin "aankopen zijn echt" niet: zij betalen niet.)

---

## G. RevenueCat: producten en service-account

**[GEDAAN, 12-13 november]** Alles van dit deel is gedaan, behalve de test met Reclamevrij (stap 11). Hieronder staat per
stap wat je echt deed; de uitleg blijft staan als naslag.

Doe dit direct na de eerste upload (deel E, stap 12).

Het betalingsprofiel (zonder dit kun je geen producten maken):
0. **[GEDAAN, 12 november]** Je hebt al een Google-betalingsprofiel (van je registratie; je officiële naam en adres in Play Console komen
   eruit). Maak dus geen nieuw. Klik in Play Console in de linkerkolom helemaal bovenaan (alle apps) **Instellingen**
   > **Betalingsprofiel** > kies **Koppelen** of **Bestaand betalingsprofiel gebruiken**, en vul de ontbrekende
   gegevens aan (bankrekening, IBAN) > **Opslaan**. Vraag vooraf je boekhouder of je dit als particulier of met een
   ondernemingsnummer doet (dat besliste je op 4 november zo).
   Je ziet: "Je betalingsprofiel is gekoppeld" (of je profiel met naam en adres). Heet de knop anders, kies wat
   hetzelfde betekent (Google: "Create a payments profile", Play Console Help).
   (Gedaan: het betalingsprofiel is gekoppeld.)

De producten in Play Console:
1. **[GEDAAN, 12 november]** **Inkomsten genereren** > **Producten** > **In-app-producten** (of **Eenmalige producten**) > **Product maken**.
2. **[GEDAAN, 12 november]** Maak elk product uit `store/producten-play.md`, deel A, met exact die **product-ID**, naam, beschrijving en
   prijs > **Opslaan** > **Activeren**. (Niet de producten uit deel B of D.)
   Je ziet: elk product met status "Actief".
   Wat je deed: alle 11 eenmalige producten staan op **Actief** (`sap_3000`, `sap_10000`, `hearts_5`, `doubler_1h`,
   `coins_5`, `tickets_5`, `tickets_15`, `weekpass`, `pass`, `noads`, `bundle_all`; vanaf v0.32.12 zijn `tickets_5`,
   `tickets_15` en `weekpass` uit het spel en zet je ze op inactief, zie `PLAY-CONSOLE-v0.32.12.md`), elk met één aankoopoptie met
   ID **`buy`** (soort "Bestellen", dus gewoon kopen), leeftijdsclassificatie de laagste, belastingcategorie "Digitale
   app-verkoop". Prijzen: "Prijzen instellen" las het eurobedrag als bedrag **zonder** btw. Daarom zette je bij
   **België** en **Nederland** met het potloodje de prijs met btw er zelf in (bijvoorbeeld € 0,99), zodat de prijs in
   de winkel gelijk is aan de prijs in het spel. Voor de andere landen rekende Google zelf om (NIET NAGEKEKEN welke
   prijzen daar staan; zie `store/producten-play.md`, deel E).
3. **[GEDAAN, 12 november]** **Producten** > **Abonnementen** > **Abonnement maken**: ID `plus_month`, naam "Don't Slice Me! Plus" >
   **Basisabonnement toevoegen**: ID `monthly`, **Automatisch verlengen**, elke **1 maand**, prijs € 2,99,
   **geen** proefperiode of aanbieding > **Activeren**.
   Wat je deed: voordelen (benefits) in het Engels en Nederlands ingevuld; het basisabonnement staat op **"Werkt met
   eerdere versies"** (achterwaarts compatibel: ook oudere versies van Google Play Billing vinden dit basisabonnement);
   **pauzeren** staat aan
   (de standaard van Google).
4. **[GEDAAN, 12 november]** Herhaal voor `plus_year`: basisabonnement `yearly`, elk **1 jaar**, € 19,99 > **Activeren**.
   Ook hier voordelen EN en NL, "Werkt met eerdere versies" en pauzeren aan.

Het service-account (zodat RevenueCat aankopen kan controleren):
5. **[GEDAAN, 12 november]** Open in RevenueCat je project > **Apps** > de Google Play-app > **Service Account credentials JSON**. Volg de
   uitleg van RevenueCat ("How to create"): in Google Cloud een service-account maken, een JSON-sleutel downloaden.
   Wat je deed, in Google Cloud: in de organisatie `dont-slice-me-org` het project hernoemd naar **"Don't Slice Me!"**
   (het project-ID staat in je Google Cloud-console); drie API's aangezet (Google Play Android Developer API, Google Play
   Developer Reporting API, Cloud Pub/Sub API); het serviceaccount
   `revenuecat@...` (het volledige adres staat in je Google Cloud-console) gemaakt met de rollen **Pub/Sub Admin** en
   **Monitoring Viewer**; een JSON-sleutel gemaakt. De organisatieregel `iam.disableServiceAccountKeyCreation` verbood
   dat eerst: je gaf jezelf de rol Organization Policy Administrator, zette de regel tijdelijk uit voor alleen dit
   project, maakte de sleutel en zette de regel daarna terug op "overnemen" (inherit). Zo is de regel weer zoals hij was.
6. **[GEDAAN, 12 november]** In Play Console (alle apps) > **Gebruikers en rechten** > **Nieuwe gebruikers uitnodigen** > plak het
   e-mailadres van het service-account > tab **Accountrechten** (niet per app) > vink aan: **App-informatie bekijken
   en bulkrapporten downloaden (alleen lezen)**, **Financiële gegevens, bestellingen en antwoorden op
   opzeggingsenquêtes bekijken**, **Bestellingen en abonnementen beheren** > **Gebruiker uitnodigen**.
   Volg bij twijfel de lijst op de RevenueCat-pagina ("Creating Play Service Credentials"); die is leidend.
   (Gedaan met precies die drie rechten.)
7. **[GEDAAN, 12-13 november]** Upload het JSON-bestand in RevenueCat > **Save**. Bewaar het JSON-bestand buiten GitHub.
   Je ziet in RevenueCat na enige tijd (tot 36 uur) "Valid credentials".
   (RevenueCat toont nu **Valid credentials**.)
8. **[GEDAAN, 12 november]** RevenueCat > **Products** > **Import products** (uit Google Play).
   Je ziet: alle product-ID's uit stap 2-4.
   (Geïmporteerd: 9 eenmalige producten, plus `plus_month:monthly` en `plus_year:yearly`. `noads` en `pass` stonden er
   al sinds 23 oktober.)
9. **[GEDAAN, 12 november]** Zet `noads` en `bundle_all` op **Non-consumable** (de andere eenmalige producten zijn consumable).
10. **[GEDAAN, 12 november]** **Entitlements**:
    - `noads` hangt al sinds 23 oktober aan entitlement `noads`. Niets doen. Zie je na het importeren een tweede
      `noads`, laat dan alleen het geïmporteerde gekoppeld. (Gedaan: `noads`, non-consumable, aan `noads`.)
    - koppel `plus_month` en `plus_year` aan `plus` > **Save**. (Gedaan: `plus_month:monthly` en `plus_year:yearly`.)
    - het product `pass` hangt sinds 23 oktober aan entitlement `pass`. Koppel het **los** (Detach) tot je beslist hoe
      de Fruitpas per seizoen werkt (zie `store/producten-play.md`, deel B, en deel 0, punt 13). (Gedaan: losgekoppeld;
      het product `pass` en de lege entitlement `pass` blijven bestaan. Beslist op 15 november: zo laten.)
    - verwijder de entitlement `don_t_slice_me_pro` (met de twee Test Store-producten) die de wizard op 23 oktober
      maakte, als hij er nog staat. (Hij is weg.)
    Je ziet: bij `plus` twee producten, bij `noads` één, bij `pass` geen.
10b. **[GEDAAN, 12 november]** Realtime meldingen van Google (zodat RevenueCat meteen hoort van verlengingen, opzeggingen
    en terugbetalingen): in RevenueCat **Google developer notifications** gekoppeld aan het Pub/Sub-onderwerp
    `projects/<jouw-project-ID>/topics/Play-Store-Notifications`. In Play Console (de app, bij de
    instellingen voor inkomsten; in het Engels "Monetization setup") de realtime ontwikkelaarsmeldingen (RTDN) aangezet
    met dat onderwerp, en als inhoud gekozen: **abonnementen, ingetrokken aankopen en alle eenmalige producten**.
    De testmelding kwam aan in RevenueCat.
11. Test: koop in de app (als licentietester) Reclamevrij.
    Je ziet in RevenueCat > **Customers** een anonieme klant met entitlement `noads` actief.
    - **[GEDAAN, 12-13 november]** Testaankoop `sap_3000`, twee keer (testkaart, telkens +3.000 sap, de tweede aankoop ook
      gelukt): zichtbaar in RevenueCat > **Customers** > **Sandbox**.
    - **[NOG TE DOEN]** Reclamevrij kopen (je bent licentietester, je betaalt niet) en kijken of `noads` actief is; daarna
      "Aankopen herstellen" (deel E, stap 13).

---

## H. Productie aanvragen

**Vanaf v0.43:** v0.43 is de productieversie. Volg alleen "Wat jij moet doen bij v0.43 (productie)" (stap 1 tot en met 13, in deel 0). De
productielijsten van v0.36 tot en met v0.42 (ook "Later: productie" bij v0.42) en stap 1 tot en met 8 hieronder gelden niet meer. De
toegang tot productie kreeg je al op 5-6 december. Google keurde v0.43 goed op 10 december. Volg nu "Wat jij moet doen bij v0.43.2 (bevat v0.43.1)"
(stap 1 tot en met 9, in deel 0): die vervangt stap 9 van v0.43, brengt 0.43.2 (versionCode 21, met 0.43.1) naar productie, 100 procent, en
verwijst naar stap 10 tot en met 13 van v0.43.

**Vanaf v0.36** volg je de productiestappen bij "Wat jij moet doen bij v0.36" (in deel 0, stap 29 tot en met 38: eerst de Google-regels lezen, dan de productieversie, app-ads.txt, het toestemmingsbericht, de aanvraag en de gefaseerde uitrol van 20 procent). Die vervangen stap 3 tot en met 5 hieronder. **v0.37** gaat pas naar productie na v0.36: volg dan "Productie met v0.37" (stap P1 tot en met P7, bij "Wat jij moet doen bij v0.37"). **v0.38** gaat pas naar productie na v0.37: volg dan "Productie met v0.38" (stap P1 tot en met P6, bij "Wat jij moet doen bij v0.38"), en dat met versie **v0.38.1** (zie "Productie met v0.38.1", bij "Wat jij moet doen bij v0.38.1"). **v0.38.2** gaat niet naar productie: de productie komt met v0.39. De reclameregels van Google en wat jij daarvoor nakijkt, staan bij stap 29 (bij "Wat jij moet doen bij v0.36").

Voorwaarden:
- 14 dagen gesloten test met minstens 12 ingeschreven testers (deel F);
- Claude heeft alle punten van de lijst in deel 0 opgelost en jij hebt ze getest;
- jouw beslissingen uit deel 0, punt 13 (toernooitickets, Weekpas en Plus-ticket; de Fruitpas per seizoen): **[GEDAAN]**
  beslist op 15 november en gebouwd in v0.32.12; test ze in de interne test (`TESTLIJST-v0.32.12.md`);
- regels voor spelersnamen, melden en blokkeren staan in het spel, met `voorwaarden.html` (deel 0, punt 11);
- eerlijke duels (deel 0, punt 10);
- handelaarsstatus: **gedaan** (Handelaar, 10 november). Controleer alleen of je gegevens nog kloppen.

1. Dashboard van de app > **Toegang tot productie aanvragen** (de knop verschijnt na de 14 dagen).
2. Beantwoord de vragen over je test (hoeveel testers, wat ze vonden, wat je verbeterde). Claude helpt met de tekst.
   Je ziet: "Aanvraag ingediend". Google antwoordt meestal binnen een week.
3. Zet in `native/bridge.js` **`testing: false`** (alleen voor de productieversie), en laat Claude de tekst over
   testadvertenties uit `privacy.html` en "Wat is er nieuw" halen.
4. In het zwarte venster: `cd C:\Users\piete\dont-slice-me\native` en `npm run sync`, `versionCode` +1, bouw opnieuw (deel C, stap 24 en 27).
5. **Productie** > **Nieuwe release maken** > upload > releaseopmerkingen (het tweede blok, "Voor de
   productieversie", uit "Releaseopmerkingen om te plakken" in `store/winkelteksten.md`) > **Landen**: kies je landen > **Gefaseerde uitrol** 20 procent >
   **Ter beoordeling sturen**.
6. Na de goedkeuring: stuur Claude de Play Store-link (voor `STORE_URL` in het spel) en koppel AdMob aan de winkel
   (deel B, stap 7).
7. Laat Claude in het spel `APP_PUBLIC = true` zetten (dan zegt de webkaart niet meer hoe je tester wordt).
8. **Filmpjes vervangen en delen** (pas nu, want vóór de productie toont de Google Play-link "niet gevonden" aan wie
   geen tester is):
   - de oude filmpjes met de browserlink vervangen door de nieuwe Google Play-versies (in `promo/` van deze map, in een
     eventueel filmpje in de winkelvermelding, en wat al gedeeld werd);
   - scan de QR-code op het eindbeeld één keer met je gsm (op een ander scherm) en kijk of je de app in Google Play ziet;
   - dan delen: de WhatsApp-versie in chats, de versie van 15 seconden voor status, Instagram en TikTok, en zet de
     Google Play-link ook als tekst in je bericht.

---

## Wat je mij kunt vragen

- De spelpunten uit deel 0 bouwen en testen (verwijderknop, privacyknop, aankoopknoppen, Plus-tekst en Opzeggen,
  eerlijke duels, namenfilter met melden en blokkeren, Engelse getallen, prijzen).
- Een foutmelding van `npm`, Android Studio of Play Console uitleggen (stuur een schermafbeelding).
- `voorwaarden.html` (algemene voorwaarden, NL en EN) en de repository voor app-ads.txt klaarzetten.
- De nieuwe promofilm in `promo/` zetten en YouTube-teksten schrijven.
- Antwoorden op de vragen van de productieaanvraag en op reviews, in NL en EN.
- Een testlijst voor je gesloten testers.
