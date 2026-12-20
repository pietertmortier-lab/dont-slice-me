# Testlijst v0.43.2 - jouw korte test van de eerste update (versie 1, december 2026, voor app 0.43.2, met alles van 0.43.1)

Dit is de lijst voor jouw test van 0.43.2 in de **interne test**, vóór dezelfde release naar productie gaat. De lijst is kort: 6 testen, alles
in je **echte spel**. Zet na elke test **ok** of **niet ok** en stuur me de lijst. Wat niet ok is, maak ik eerst; dan ga je nog niet naar
productie. 0.43.1 ging nooit apart online: deze lijst test ook wat er in 0.43.1 nieuw was. `TESTLIJST-v0.43.1.md` gebruik je dus niet.

Wat er nieuw is in 0.43.2 (met 0.43.1):
- In de **Winkel** staat het deel **Aankopen** (met **"Aankopen herstellen"**) nu onder **Aanbod**, helemaal onderaan, en niet meer onder
  **Sap**. Dat vroeg je bij jouw test van 0.43.0. De tekst en de knop zijn dezelfde gebleven. (Van 0.43.1.)
- Wie **Reclamevrij** of **Plus** heeft, ziet op de knoppen voor verdergaan, een extra hartje en een extra duel niet meer "filmpjes
  gebruikt", maar bijvoorbeeld **"vandaag al 2 keer gebruikt"**. Jij hebt Reclamevrij, dus jij ziet dat.
- De **beoordelingsvraag** kan nu ook komen na **taak 6 van Plein 1**. Dat kun je in je echte spel niet zien (zie hieronder).
- De **telling** van terugkomende spelers zit op de server en je telpagina. Die kijk je na in stap 3 van "Wat jij moet doen bij v0.43.2
  (bevat v0.43.1)" in `UITROL-STAPPEN.md`, niet hier. Ook de webpagina en het privacybeleid kijk je daar na (stap 1).

**Belangrijk.**
- **Tik nooit op "Herstel"** (in het Engels **"Restore"**) in je echte spel. Je Google-account kocht in test 7 van v0.43 **Alles-in-één**
  (gratis, als licentietester). Met "Herstel" in je echte spel krijgt ook je echte spel al dat fruit. In test 2 en 5 kijk je alleen.
- **Tik nooit op een echte reclame.** Test alleen op je **S26+** (in AdMob het testapparaat "GSM Pieter"). Met Reclamevrij krijg je geen
  reclame, maar toch: alleen de S26+.
- Deze keer wis je niets en word je geen nieuwe speler. Je hoeft je echte spel dus niet eerst veilig te zetten.

**Eerlijk vooraf: wat Claude niet kon testen.** Hoe het er op je eigen telefoon uitziet, de update via de Play Store en het bouwen op je pc.
Claude kan ook niet op "Herstel" tikken met jouw Google-account; daarom kijk je alleen. **De beoordelingsvraag na taak 6** kun je niet zelf
nakijken: jij betaalde taak 6 van Plein 1 al lang geleden, en Google toont zijn venster hoogstens één keer per 90 dagen en beslist zelf of het
venster verschijnt. Claude testte die vraag in de echte pagina, met een nep-venster: ze komt na taak 6, alleen op een rustig scherm, en niet
als taak 6 al betaald was.

## Test 0. Je telefoon naar 0.43.2 (eerst doen)

1. Schrijf vóór de update in je echte spel je **level**, je **sap** en je **hartjes** op.
2. Doe stap 1 tot en met 6 van **"Wat jij moet doen bij v0.43.2 (bevat v0.43.1)"** in `UITROL-STAPPEN.md`.
   Je ziet: in Play Console staat bij de interne test "Beschikbaar voor interne testers".
3. Op de **S26+**: open de **Play Store**, zoek **Don't Slice Me!** en tik **Bijwerken**.
   Je ziet: de knop wordt **Openen** als de update binnen is. Zie je geen **Bijwerken**? Wacht 10 minuten, sluit de Play Store en probeer
   opnieuw (NIET NAGEKEKEN hoe snel de Play Store een update van de interne test toont).
4. Open de app en tik op het **tandwiel**. Scrol helemaal naar beneden.
   Je ziet: **"Versie v0.43.2"**. Sluit met de terugknop.

**Test 0: ok / niet ok**

## Test 1. Je echte spel is heel (ongeveer 1 minuut)

1. Kijk bovenaan op het menu.
   Je ziet: je eigen spelersnaam en hetzelfde level als in test 0. Je sap en je hartjes zijn hetzelfde of meer (als je intussen een beloning
   ophaalde of er een hartje bij kwam). Er is niets weg. Is er iets minder? Stop dan, stuur me een schermafbeelding en ga niet naar
   productie.

**Test 1: ok / niet ok**

## Test 2. Winkel > Aanbod: Aankopen staat helemaal onderaan (ongeveer 1 minuut; alleen kijken)

1. Tik **Winkel** en dan **Aanbod**.
2. Scrol helemaal naar beneden.
   Je ziet: als laatste deel **Aankopen**, met de rij **"Aankopen herstellen"**, de tekst **"Had je al Plus, Reclamevrij of Alles-in-één op een
   ander toestel? Haal ze hier terug."** en de knop **"Herstel"**.
3. **Tik niet op "Herstel".** Kijk alleen.

**Test 2: ok / niet ok**

## Test 3. Winkel > Sap: geen Aankopen meer (ongeveer 1 minuut)

1. Tik **Sap** (naast **Aanbod** en **Spullen**).
2. Scrol helemaal naar beneden.
   Je ziet: de sappotten, maar nergens het deel **Aankopen** en nergens **"Aankopen herstellen"**.

**Test 3: ok / niet ok**

## Test 4. Verdergaan na een snee: "keer gebruikt", niet "filmpjes gebruikt" (ongeveer 5 minuten)

Verdergaan na een snee kan 2 keer per dag, en per poging één keer. Met Reclamevrij gaat dat zonder filmpje. Na die 2 keer zegt de knop dat
ze op zijn. Een nieuwe poging kost je zoals altijd een hartje.

1. Tik **Spelen** en laat je snijden.
   Je ziet: op het scherm na de snee een knop om verder te gaan. Er staat één van deze twee teksten:
   - **"Ga verder in deze poging · zonder filmpje (nog 2 van 2)"** (of "nog 1 van 2"): tik erop en laat je opnieuw snijden. Staat er nu geen
     knop om verder te gaan? Dat is juist: per poging kan het één keer. Begin een nieuwe poging zoals altijd en laat je weer snijden. Doe
     dat tot de knop de tweede tekst toont;
   - **"Ga verder in deze poging: vandaag al 2 keer gebruikt"**, en de knop is grijs. Dat is de nieuwe tekst.
   Staat er op de knop ooit **"filmpjes gebruikt"**? Dan is het niet ok: stuur me een schermafbeelding.
2. Ga terug naar het menu.

**Test 4: ok / niet ok**

## Test 5. Hetzelfde in het Engels (ongeveer 3 minuten)

1. Tik op het **tandwiel** > **"Taal: Nederlands"** > **"English"**.
   Je ziet: helemaal onderaan **"Version v0.43.2"**. Sluit de instellingen.
2. Tik **Shop** en dan **Offers**. Scrol helemaal naar beneden.
   Je ziet: als laatste deel **"Purchases"**, met **"Restore purchases"**, **"Already had Plus, Ad-free or All-in-one on another device? Get
   them back here."** en de knop **"Restore"**. **Tik niet op "Restore".**
3. Tik **Juice** en scrol helemaal naar beneden.
   Je ziet: nergens **"Purchases"** en nergens **"Restore purchases"**.
4. Tik **Play** en laat je snijden. Je gebruikte verdergaan vandaag al 2 keer (test 4).
   Je ziet: op de knop **"Carry on in this run: already used 2 times today"**, en de knop is grijs. Nergens **"videos already used"**.
5. Ga terug naar het menu. Tik op het **tandwiel** > **"Language: English"** > **"Nederlands"**.
   Je ziet: het spel is weer in het Nederlands.

**Test 5: ok / niet ok**

Klaar? Stuur me je lijst met "ok" en "niet ok". Is alles ok, stuur dan **"v0.43.2 goed"** en ga verder met stap 8 van "Wat jij moet doen bij
v0.43.2 (bevat v0.43.1)" in `UITROL-STAPPEN.md`.
