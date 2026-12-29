# Eigen telling (v0.32.8): wat jij één keer moet doen

De server telt vanaf v0.32.8 per dag een paar totalen (actieve spelers app/web, nieuwe spelers, pogingen, hoogste level,
toernooirondes, duels, vriendenduels, live duels, vriendschappen, gemelde aankopen). Geen Google Analytics, geen gegevens
per speler. Jij bekijkt ze op een privépagina waar je inlogt met je Google-account dont.slice.me@gmail.com.

## Stap 1: inloggen met Google aanzetten (één keer)

1. Ga naar https://console.firebase.google.com en log in met **dont.slice.me@gmail.com**.
2. Klik op het project **dont-slice-me**.
3. Links in het menu: **Build** > **Authentication** (in het Nederlands: **Verificatie**).
4. Bovenaan het tabblad **Sign-in method** (**Inlogmethode**).
5. Klik op **Add new provider** (**Nieuwe provider toevoegen**) en kies **Google**.
6. Zet de schakelaar **Enable** (**Inschakelen**) aan.
7. Bij **Project support email** (**E-mailadres voor projectondersteuning**) kies je **dont.slice.me@gmail.com**.
8. Klik op **Save** (**Opslaan**).
   "Anonymous" (Anoniem) blijft gewoon aan staan: die gebruikt het spel zelf.

## Stap 2: controleren dat GitHub Pages mag inloggen (één keer)

1. Nog steeds in **Authentication**: tabblad **Settings** (**Instellingen**) > **Authorized domains** (**Geautoriseerde domeinen**).
2. Staat **pietertmortier-lab.github.io** in de lijst? Dan is het goed.
3. Staat het er niet: klik **Add domain** (**Domein toevoegen**), typ `pietertmortier-lab.github.io` en klik **Add** (**Toevoegen**).

## Stap 3: de server en de regels bijwerken

In de map `native/tourney` (zoals altijd bij een serverupdate):

```
firebase deploy --only functions,firestore
```

Dat zet de nieuwe server (die telt) én de nieuwe Firestore-regels online (alleen jouw Google-account mag de totalen lezen;
niemand kan ze schrijven behalve de server zelf).

## Stap 4: de pagina openen

Na het uitrollen van v0.32.8 staat de pagina hier:

**https://pietertmortier-lab.github.io/dont-slice-me/stats.html**

Tik op **Inloggen met Google** en kies **dont.slice.me@gmail.com**. Je blijft ingelogd op dat toestel; met **Uitloggen**
stop je. Wie een ander account kiest, ziet alleen "Geen toegang". De pagina staat niet in Google (noindex) en er staat
nergens een link naar.

## Goed om te weten

- De telling begint pas na stap 3. De eerste dag is dus maar een deel van een dag.
- Een dag loopt van middernacht tot middernacht in UTC: in België van 01:00 tot 01:00 (in de zomer van 02:00 tot 02:00).
- Alleen spelers met een spelersnaam praten met de server; wie nooit een naam koos (nooit Toernooi of Vrienden opende),
  wordt niet geteld. De echte aantallen downloads staan in de Google Play Console.
- Spelers met een oudere versie dan v0.32.8 tellen als "onbekend" (niet app, niet web) tot ze bijwerken.
- Aankopen: de server telt alleen wat de app zelf meldt: vanaf v0.32.9 meldt de app elke aankoop via Google Play één keer
  (alleen welk product, geen bedrag), samen met de online opslag. Een speler zonder spelersnaam meldt niets, en een
  terugbetaling wordt niet afgetrokken. De echte verkoop zie je in de Google Play Console (en in RevenueCat).
- Het dagmes gebeurt alleen op het toestel; dat telt de server niet. Reclame telt de server vanaf v0.33.3 wel: zie "Reclame (vanaf v0.33.3)" hieronder.
- De privacyverklaring (punt 11) zegt nu precies dit: geen analysediensten, alleen dagtotalen.

## Reclame (vanaf v0.33.3)

Tijdens de gesloten test toont de app de testreclame van Google. Die telt AdMob niet. Daarom telt de app vanaf v0.33.3 zelf hoeveel
reclame ze toonde, en de server telt dat op per dag. Nooit per speler: alleen aantallen.

Wat jij doet: niets extra. De server moet wel bijgewerkt zijn. Dat staat in `UITROL-STAPPEN.md` bij v0.33.3
(`firebase deploy --only functions` in de map `native/tourney`). Zonder die update bewaart de app de aantallen en stuurt ze later.

Wat je daarna op de pagina ziet:

- **Reclame** (bij "Vandaag tot nu toe"): het grote getal is alle reclame die vandaag getoond werd (filmpjes en tussenreclames samen).
  Daaronder: hoeveel filmpjes, hoeveel daarvan volledig bekeken (tot de beloning), hoeveel tussenreclames, en hoe vaak er geen
  reclame beschikbaar was.
- **Reclame (getoond in de app)**: de grafiek van de laatste 30 dagen. Tik op een staaf voor de cijfers van die dag.
- In de tabel **Per dag** twee kolommen: **Reclame** (getoond: filmpjes / tussenreclames) en **Niet beschikbaar**.
- **Reclame per plek (30 dagen)**: waar in het spel de reclame kwam: Verder na een snee, Extra hartje bij 0 hartjes, Sap verdubbelen,
  Rad van de dag (tweede draai), Onbeperkte hartjes, Extra schimduel, en de tussenreclame na 2 verloren hartjes.

Goed om te weten:

- "Niet beschikbaar" betekent: het spel vroeg een reclame, maar die kwam er niet. Bijvoorbeeld: Google had er geen klaar (of niet
  op tijd), of de speler gaf geen toestemming voor advertenties. Dan speelt de speler gewoon verder (een beloning volgt dan niet).
- Alleen de app telt. De webversie toont geen echte reclame en telt niet mee.
- Wie Reclamevrij of Plus heeft, krijgt geen reclame; dat telt dus ook niet.
- De app stuurt de aantallen ongeveer om de 3 minuten (zolang de app open is), en alleen met een spelersnaam. Ze tellen op de dag dat de server ze ontvangt
  (normaal enkele minuten na de reclame).
- De echte inkomsten zie je later in AdMob, na de productie-release met echte reclame.

## Terug na 1 dag en na 7 dagen (vanaf v0.43.2)

Vanaf v0.43.2 onthoudt de server per speler de dag waarop die voor het eerst geteld werd, als nieuwe speler. Zo telt hij per dag ook hoeveel
nieuwe spelers terugkomen. Nooit per speler: alleen aantallen per dag.

Wat jij doet: niets extra. De server moet wel bijgewerkt zijn. Dat staat in `UITROL-STAPPEN.md` bij v0.43.2, stap 2
(`firebase deploy --only functions` in de map `native\tourney`, en de controle `v: 41`).

Wat je daarna op de pagina ziet:

- **Terug na 1 dag** (bij "Vandaag tot nu toe"): hoeveel spelers vandaag terugkwamen die gisteren voor het eerst geteld werden. Daaronder
  bijvoorbeeld "van 15 nieuwe spelers gisteren (20%)": welk deel van de nieuwe spelers van gisteren vandaag terugkwam.
- **Terug na 7 dagen**: hetzelfde voor de spelers die precies 7 dagen geleden voor het eerst geteld werden ("van ... nieuwe spelers 7 dagen
  geleden").
- In de tabel **Per dag** twee kolommen na **Nieuw**: **Terug na 1 dag** en **Terug na 7 dagen**, met tussen haakjes het percentage.
- "nog geen gegevens": op die eerste dag kwamen er geen nieuwe spelers bij die de server al onthield, bijvoorbeeld omdat de server toen nog
  niet bijgewerkt was.

Goed om te weten:

- De eerste cijfers komen voor **Terug na 1 dag** de dag na de update van de server, en voor **Terug na 7 dagen** 7 dagen erna. Spelers die
  al voor de update geteld werden, tellen in deze twee nooit mee.
- **Terug na 1 dag** telt alleen wie precies de volgende dag terugkomt. Wie pas na 2 dagen terugkomt, telt daar niet. Hetzelfde voor 7
  dagen: alleen precies de zevende dag.
- Terugkomen betekent: de speler werd die dag geteld bij **Actief**. Zoals bij **Nieuw** tellen alleen spelers met een spelersnaam.
- Het percentage rekent met de nieuwe spelers van die eerste dag (de kolom **Nieuw**). Op de dag van de update telt alleen het deel na de
  update.
- Vandaag is nog niet voorbij: het getal van vandaag groeit nog tot middernacht UTC (01:00 in België).
- De privacyverklaring (punt 11) zegt sinds v0.43.2 ook dit: de server bewaart de dag waarop je voor het eerst en de dag waarop je laatst
  meegeteld werd.

## Eerste stappen en waarom er geen filmpje kwam (vanaf v0.43.3)

Vanaf v0.43.3 telt de app hoe ver nieuwe spelers geraken. Ook spelers zonder spelersnaam tellen hier mee. Nooit per speler: alleen aantallen
per dag. De server moet eerst bijgewerkt zijn (`firebase deploy --only functions`), pas daarna de app.

Wat je op de pagina ziet:

- **Eerste stappen**: hoeveel nieuwe spelers het spel openden, en hoeveel daarvan 1, 3, 6 en 10 pogingen speelden, voor het eerst zonder
  hartjes zaten, en na 1 dag en na 7 dagen terugkwamen. Tussen haakjes: welk deel van wie het spel voor het eerst opende.
- **Waarom geen filmpje**: geen toestemming, niets gevonden, te traag, geen internet of iets anders. En hoe vaak de speler het hartje toch kreeg.

Goed om te weten:

- **Terug na 1 dag** in dit blok is het belangrijkste cijfer. Het telt alle nieuwe spelers van de app. De oude tegel "Terug na 1 dag (met naam)"
  telt alleen spelers met een spelersnaam.
- Wie al speelde voor v0.43.3 telt hier niet mee. De webversie ook niet.
- De cijfers van **Reclame** springen na v0.43.3 omhoog, omdat spelers zonder spelersnaam nu ook meetellen. Dat is geen extra reclame.
- Een stap telt op de dag dat de server hem ontvangt. Speelde iemand zonder internet, dan komt de stap later binnen.
