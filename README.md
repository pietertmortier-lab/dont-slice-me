# Don't Slice Me! (prototype)

A reverse fruit-slicing game for phones: you *are* the fruit and a kitchen knife keeps slashing across the cutting
board. Survive, collect sugar cubes, climb the levels, unlock 24 fruits.

**The game is played in the Android app**, on Google Play since 10 December 2026:
https://play.google.com/store/apps/details?id=com.dontsliceme.app . Since v0.32.9 no link in the game points
to the web version any more: invites and shared scores go to the app on Google Play.

This repository holds the game page that the Android app is built from (`index.html`, `native/`), the game's server
(`native/tourney/`) and the public pages the app and Google Play link to: the privacy policy (`privacy.html`), the
terms (`voorwaarden.html`) and Pieter's own statistics page (`stats.html`).

The game is developed in the `prototypes/dont-slice-me/` folder of a private repository; this copy is updated
from there by hand, so the version label in the menu tells you which build you are playing.

## Voor spelers en testers

- Je speelt in de Android-app: installeer Don't Slice Me! via Google Play,
  https://play.google.com/store/apps/details?id=com.dontsliceme.app . Testers van de interne test krijgen een nieuwe versie eerst.
- Raak het scherm aan: het fruit hangt boven je vinger. Ontwijk de rode lijnen, verzamel suikerklontjes.
- Aankopen in de interne test zijn testaankopen van Google Play: er wordt niets aangerekend. In de app uit de Play Store
  betaal je echt.
- Feedback: hoe lang overleef je, op welk level wordt het te snel, welk fruit is het leukst, en zou je de
  snijfoto delen?

## Nieuw in v0.8 (22 oktober, avond)

- Compacter beginmenu: Spelen staat meteen in beeld. Het fruit kies je op een eigen scherm (de rij "Je speelt als" of de knop Fruit onderaan). Een uitroepteken betekent dat je een nieuw fruit kunt ontgrendelen.
- Balk onderaan met Home, Fruit, Vandaag, Rad, Spellen, Stempels en Winkel; een rood uitroepteken zegt dat daar iets voor je klaarstaat.
- Tussenspel: om de vier levels (5, 9, 13, ...) een minigame van 15 seconden (met aftelling vooraf; alles pak je door erover te zweven): Suikerstorm, Spiegelkeuken en Net-niet-sprint. Je kunt er niet in doodgaan; de score wordt sap (maximaal 40, plus 10 bonus bij het doel).
- Mes van de dag laat dubbel zoveel klontjes vallen. Het rad toont zijn prijzen als symbolen. Draaien kopen staat uit (kansspelwet). Elk onderdeel legt zichzelf uit voor je erop tikt.

## Nieuw in v0.9 (22 oktober, nacht)

- Beginmenu als overzicht: Spelen bovenaan, daaronder je fruit en acht tegels (Vandaag, Rad, Spellen, Stempels, Album, Fruitpas, Winkel, Hulp). Een uitroepteken betekent: er staat iets klaar, je hebt het nog niet ontdekt, of er is iets nieuws sinds je laatste bezoek.
- Hulp-scherm met alle uitleg: besturing, keukenbonussen per level, bonusvoorwerpen, tussenspel, hartjes en spelvormen.
- Zweef je onderaan het scherm, dan komt het fruit onder je vinger in plaats van erboven, zodat je ook daar klontjes en bonussen kunt pakken.
- Bonusvoorwerpen worden per level groter, feller, trager drijvend en sterker (op level 81 duren ze dubbel zo lang; vanaf level 41 vaak twee per level).
- Drie nieuwe fruitsoorten (Pruim, Mandarijn, Granaatappel) en een eigen truc voor elk bestaand fruit. Lees de uitleg op het Fruit-scherm.

## Nieuw in v0.10 (23 oktober)

- Nieuwe spelers: bij de eerste start een uitleg in drie plaatjes, en de eerste twee potjes worden begeleid (het mes wacht tot je beweegt, de eerste rode lijn gaat in slow motion, het eerste klontje wordt aangewezen). Het tempo is dan ook rustiger.
- Mooier menu: je fruit als held naast het logo, warmere knoppen en panelen, iconen bij de onderdelen, "Koop!" op fruit dat je kunt betalen.
- Winkel: Dagdeal (elke dag één fruit voor de helft), Keukensleutel (je volgende keukenbonus nu al), Startboost (begin een poging met een bonusvoorwerp), Sapverdubbelaar (een uur dubbel sap), Fruitmanden (een hele familie in één keer), Spelletjesmunten. Alles blijft simulatie en is ook met sap te verdienen.
- Los spelletje: op Vandaag speel je met een munt een tussenspel buiten een poging. Twee nieuwe tussenspelletjes: Kersen plukken en Goudkoorts.
- Fruitkaart: de laatste één of twee stempels van een rij zijn te koop (simulatie).

## Nieuw in v0.11

- Don't Slice Me! Plus als simulatie: 7 dagen gratis proberen, daarna maand of jaar. Geen reclame, hartjes groeien dubbel zo snel en één extra, Fruitpas premium elk seizoen, elke dag 2 munten en een Startboost, Dagdeal voor een derde, elke maand een fruit gratis te spelen, gouden koksmuts en de bordskin Plus-marmer. Opzeggen kan altijd; je houdt het hoedje en de skin.

## Nieuw in v0.11.1 en v0.11.2

- Installeerbaar als app: zet de link op je beginscherm (iPhone: Delen, Zet op beginscherm · Android: menu, App installeren). Eigen icoon, volledig scherm, speelt ook offline.
- Tips op het eindscherm voor je eerste potjes; zwevende tekstjes stapelen in plaats van over elkaar te vallen; het fruit van de maand (Plus) heeft een knop "Houden" om het definitief te kopen.

## Nieuw in v0.12

- Muziek: een rustig deuntje in de menu's, wat levendiger tijdens het spelen, met een eigen schakelaar onderaan het menu. Nieuwe geluidjes: aftelling bij het tussenspel, alarm bij de vork, fanfare bij Plus, fruitmanden en een volle rij.

## New in v0.43.3: a calmer start for new players, a heart when no video comes, and counts of the first steps

**v0.43.3 is the second update of the production version** and follows v0.43.2 (versionCode 21, in production since 20 December 2026). It makes the first
evening calmer for new players and gives the heart when no video comes. The server becomes version 42 (`SERVER_V 42`): `firebase deploy --only functions` FIRST, then the app; the Firestore and Realtime Database rules do not change and
the app 0.43.2 keeps working. No `npm install`, only `npm run sync`. The app goes up as **versionCode 22**, versionName **0.43.3**, first to the
internal test, then the same release to production. The steps are in `UITROL-STAPPEN.md` ("Wat jij moet doen bij v0.43.3").

**1. A calmer start (START433).** A new save gets **10 free runs** (was 3; `FREE_RUNS`) and the first ad comes after run 10 at the earliest (was 3;
`AD_AFTER_RUNS`). An old save keeps the number it had. The very first kitchen-course card (about level 5) has at most three short lines, one
main button "Speel door" / "Keep playing" and a quiet "Stop hier". The end screen of the first 10 runs has no buy card and at most one video
button; "Nieuwe poging" has its own row, also on the Pech screen.

**2. No video, still a heart (HEART433).** When a player without hearts asks for a video and none could be shown (no consent, nothing found, too
slow, no internet), the heart comes anyway, at most 2 times a day and inside the day's heart videos: "Geen filmpje gevonden. Je krijgt het
hartje toch!" / "No video found. You get the heart anyway!". Not when the player left the loading screen, and not for an ad that failed after it
was shown. A run on the last heart now loads the heart video in advance. `native/bridge.js` keeps why there was no ad.

**3. The first steps, also without a player name (STEPS433).** Only in the app, only for a new save, each step once: first start, 1, 3, 6 and 10
runs finished, first time without hearts, back after exactly 1 and 7 days. Next to it: why a video did not come, and how often a heart was given.
A player without a name sends only numbers and a random code per message: no login, no name, no id. `stats.html` gets the blocks "Eerste stappen"
and "Waarom geen filmpje"; `privacy.html` section 11 (NL and EN) and `native/tourney/README.md` say so.

**Saves.** New fields: `freeX` (free runs above 3, so that a visit to 0.43.2 loses nothing), `heartGift` and `fs`, all optional. Saves of v0.32.16
and newer load, and a save goes from 0.43.3 to 0.43.2 and back with nothing lost.

**Tests.** The 24 new checks (2345-2368) and the 27 checks of v0.43.1 and v0.43.2 pass on the test tree and on exactly the production tree; every
new check turns red on a planted fault. The older blocks pass as well (with v0.43 off: 132 of v0.42, 130 of v0.41, 166 of v0.40, 474 of the old
tabs, 197 of v0.39). One older check (2224) was red once in 13 runs and green in all others; 200 repeats of its steps lost nothing, and the cause
is not known. The eight server suites (447 checks), 29 new server checks and 11 checks of the statistics page pass. Not tested: real AdMob ads and
the consent form on a real phone, and the live server before its deploy.

## New in v0.43.2: the rating question after task 6 of Plein 1, "times used" for ad-free players and return counters (with v0.43.1)

**v0.43.2 is the first update of the production version** and follows v0.43.0 (versionCode 20, in production in the EU, the EEA, the United
Kingdom and Switzerland since 10 December 2026). v0.43.1 was never uploaded on its own: v0.43.2 carries it (see "New in v0.43.1" below). The
server becomes version 41 (`SERVER_V 41`): `firebase deploy --only functions` first, then the check `v: 41`; the Firestore and Realtime
Database rules do not change, and the app 0.43.0 keeps working with the new server (it reads only `caps` from `hello`). No `npm install`:
there is no new plugin, only `npm run sync` as always. The app goes up as **versionCode 21** (the last upload, 20, plus 1), versionName
**0.43.2**, first to the internal test, then the same release to production at 100 %. All steps are in `UITROL-STAPPEN.md` ("Wat jij moet
doen bij v0.43.2 (bevat v0.43.1)", 9 steps with the exact keys and commands); the test is `TESTLIJST-v0.43.2.md` (6 tests on the S26+ in the
real game; it covers v0.43.1 too).

**1. The rating question after task 6 of Plein 1.** Since v0.43 the game asks Google's in-app review window (REVIEW43) only after the festival
task of a square (a11 .. g11); on Plein 1 that is about level 21, which almost no new player reaches. v0.43.2 adds square 1's task **a6** (13
Blaadjes in all, about level 11) as a good moment (`RV43C.GOOD`). Every rule of REVIEW43 stays: at most once every 90 days
(`save.reviewAskAt`), at most once per session, only after the task was paid in this session (a6 paid before the boot is no moment), only on a
calm menu or square screen for 1.5 s, never after a loss, never with a reward, app only. Google alone decides whether its window shows.

**2. "Times used" for ad-free players.** Players with Reclamevrij or Plus no longer read "filmpjes gebruikt" on a used-up button. The heart
button reads **"Zonder filmpje: vandaag al 3 keer gebruikt"** / **"No video: already used 3 times today"**, the Verder button **"Ga verder
in deze poging: vandaag al 2 keer gebruikt"** / **"Carry on in this run: already used 2 times today"** (and the "Verder vanaf level L" form
likewise), and the extra duel button the same "Zonder filmpje" line. Players with ads see the old texts. Other video buttons (double sap,
the puzzle double, the wheel, the daily heart, unlimited hearts) were checked and needed no change.

**3. Return counters (server, `stats.html`, `privacy.html`).** A player counted as new gets `profiles/{uid}.firstStatDay` (that UTC day,
written once, never moved) and the day's total `nwF` +1. A player counted as active on a later day whose `firstStatDay` is exactly 1 or 7
UTC days earlier adds `ret1` or `ret7`. Players counted before v0.43.2 have no `firstStatDay` and never count as returning; a bad value is
ignored. Totals per day only, in the same transaction as the existing `act` / `nw` counts. Clients cannot write profiles
(`firestore.rules`), and deleting an account deletes the profile with the field. Pieter's statistics page gets two tiles, **"Terug na 1
dag"** and **"Terug na 7 dagen"** (with "van N nieuwe spelers gisteren (P%)" / "... 7 dagen geleden"), and two columns after **Nieuw** in
the per-day table. Privacy section 11 (NL and EN) now says that the server counts how many new players come back after 1 and after 7 days,
and that the profile keeps the date the player was first counted and the date last counted (from game version 0.43.2). `STAPPEN-telling.md`
has a new part "Terug na 1 dag en na 7 dagen (vanaf v0.43.2)".

**4. Version.** Game version 0.43.2 (HOOK, `sw.js` cache `dontsliceme-v0.43.2`, ART_CACHE and the 24 art files unchanged,
`native/package.json` 0.43.2); `privacy.html` says "(spelversie 0.43.2, Android-app op Google Play)" / "(game version 0.43.2, Android app on
Google Play)". `store/winkelteksten.md` has the block "Voor v0.43.2 in productie" (NL 325 and EN 290 characters).

**Saves.** No new save field. Saves of v0.32.16 and newer load and nothing is lost.

**Tests.** Every v0.43.2 check passes on the test tree and on exactly the production tree you upload: the 16 new checks
(REVIEW432 2320-2323, HEARTS432 2325-2329, RET432 2330-2333, VERSION432 2340-2342), the 11 v0.43.1 checks and every v0.43 block (116 checks
on the test tree, 126 on the production tree with the 10 PROD43 checks), all with no page errors and no soft fails. A deliberately broken
check turns each new block red (2320, 2325, 2330, 2340), and each new block fails on a tree without its change (REVIEW432 4 of 4, HEARTS432
5 of 5, RET432 4 of 4, VERSION432 3 of 3). The old checks pass with the newer switches off (132 of v0.42, 130 of v0.41, 166 of v0.40, 474 of
the old tabs, 197 of v0.39, the 17 version pins plus 2), and 51 older checks of the parts the changes touch (the Winkel tabs, the shop, the
settings, the Plus restore) pass as well. The eight server suites pass on both trees on the in-memory Firestore stand-in (447 checks: 286,
26, 19, 17, 49, 5, 6 and 39), and the new server check proves the counts: a new player gets `firstStatDay` and `nwF` +1 once, a player
active exactly 1 or 7 UTC days later adds `ret1` or `ret7`, and older players and bad values never count. The statistics page passes 10
checks with made-up numbers (a phone at 390 px in light mode, a laptop at 1280 px in dark mode, an empty and a zero day, and the 0.43.1 page
without the new tiles). Saves of v0.32.16, v0.33.2, v0.33.3, v0.36, v0.37 and newer load with nothing lost, and a save goes from 0.43.1 to
0.43.2 and back unchanged. Both trees match their manifests (834 files each). Not tested: a real phone, the real Firebase project and
`firebase deploy`; those are your steps in `UITROL-STAPPEN.md` and `TESTLIJST-v0.43.2.md`.

## New in v0.43.1: "Aankopen herstellen" under Aanbod, the public web page and a privacy sentence about Android backup

*Never uploaded on its own: v0.43.1 ships inside v0.43.2 (versionCode 21, see above). Its UITROL section and `TESTLIJST-v0.43.1.md` were replaced by the v0.43.2 section and `TESTLIJST-v0.43.2.md`.*

**v0.43.1 is the first update of the production version** and follows v0.43.0 (versionCode 20, in production in the EU, the EEA, the United
Kingdom and Switzerland). It goes out only after Google approved 0.43.0 and after Pieter's yes to the push. No `firebase deploy`: the server
stays version 40 (`SERVER_V 40`). No `npm install`: there is no new plugin, only `npm run sync` as always. The app goes up as
**versionCode 21** (the last upload, 20, plus 1), versionName **0.43.1**, first to the internal test, then the same release to production at
100 % (a small UI change). The steps and the test are now those of v0.43.2.

**1. "Aankopen herstellen" under Aanbod.** In the Winkel the section **"Aankopen"** / **"Purchases"** with the row **"Aankopen herstellen"** /
**"Restore purchases"** moves from the sub-tab **Sap** / **Juice** to the end of the sub-tab **Aanbod** / **Offers**, as its last section.
Pieter asked for it during his 0.43.0 test (restore under Sap did not feel logical). The row text, the **"Herstel"** / **"Restore"** button
and what the restore does stay the same. As before, the section shows only in the app.

**2. The public web page (`APP_PUBLIC = true`).** On the web page the card **"Speel verder in de app"** no longer says that the app is still
in test (the sentence **"De app staat nog in de test."** with the tester e-mail is gone), and the settings row **"Beoordeel ons"** /
**"Rate us"** now shows on the web too. Nothing changes in the app. This replaces step 9 of the v0.43 list in `UITROL-STAPPEN.md` (the
web-only update planned there).

**3. `privacy.html`: Android backup.** One new sentence (NL and EN): Android can keep the app's data, game progress included, in the backup
of the player's own Google account and puts it back when the app is installed again or on a new phone; the developer never receives that
backup. Android Auto Backup stays on (`allowBackup="true"` in the Android project, Pieter's choice 2a of 10 December 2026). The date line
says "(spelversie 0.43.1, Android-app op Google Play)" / "(game version 0.43.1, Android app on Google Play)".

**4. Docs.** `TESTLIJST-v0.43.md` (version 2): a new player in tests 4 and 8 is made with **App-info › Opslag › Gegevens wissen** instead of
uninstall and reinstall (Android restores the backup on a reinstall, so the player was not new), the intro line of test 4 is the real one, and
the restore row is named under Sap for 0.43.0 and under Aanbod from 0.43.1. The intro line in the v0.43 entry below is corrected too. In
`UITROL-STAPPEN.md` the v0.43 steps 1 to 7 are marked done, step 9 is replaced, steps 12c and 13a are adjusted, and the deel-0 rows, the
title and part H point to the v0.43.1 section. `store/winkelteksten.md` has the block "Voor v0.43.1 in productie".

**Saves.** No new save field. Saves of v0.32.16 and newer load and nothing is lost.

**The version.** The game version says 0.43.1 everywhere: the app and the web page ("Versie v0.43.1" / "Version v0.43.1"), the service worker
(`dontsliceme-v0.43.1`) and `native/package.json`. The art cache (`ART_CACHE`) and the 24 art files stay the same. The server stays version
40. You set versionCode 21 and versionName "0.43.1" in Android Studio, after the check in Play Console.

**How this version was made:** in the proto repo, `tools/v0431` (the game change on top of the v0.43.0 production tree), and
`tools/v0431/docs431/check-docs431.py`, which checks these docs against the final production tree: the versions, every quoted game text in
Dutch and English, the release notes and the restore row under Aanbod.

**Not tested by Claude:** how the Winkel looks on your own phone, the update through the Play Store, the Android build on your PC, and a
real restore with your Google account (the real game must never tap "Herstel": that account owns Alles-in-één as a license tester).

## New in v0.43: the production version, a card every 5 levels, a dot on the Plein, the Plein in the intro and Alles-in-één restored

**v0.43 is the production version** and follows v0.42 (versionCode 19). The same bundle goes first to your internal test, then to production in
the EU, the EEA, the United Kingdom and Switzerland. No `firebase deploy` this time: the server stays version 40 (`SERVER_V 40`). One `npm install`
in `native/` (the new review plugin), then `npm run sync` as always. The app goes up as **versionCode 20** (the last upload, 19, plus 1),
versionName **0.43.0**. All steps are in `UITROL-STAPPEN.md` ("Wat jij moet doen bij v0.43 (productie)", 13 steps with the exact keys and
commands); your test is `TESTLIJST-v0.43.md` (11 tests on your S26+).

**1. A card every 5 levels, also for new players.** A new player's first runs are free runs; until v0.42 the end of a keukengang there showed
only a short banner. Now the rest card opens there too, with **"Speel door"** and **"Stop hier"** only (a free run has no heart to give back
and no ad). Every card (free or paid) has the row **"+N Blaadjes · je hebt er nu T"**, the line **"Genoeg voor je eerste herstelling op het
Plein!"** while that is true, and for a new fruit **"Nieuw te koop: X · price"** (with **" · je hebt genoeg sap"** when your juice covers it)
and **"Elk fruit heeft een eigen voordeel. Een nieuw fruit helpt je verder."** The cards come at levels 5, 10 and 15 of a new player's road.

**2. A yellow dot on the Plein.** While you can pay for a repair, a yellow dot shows on the Plein sub-tab and on the Spelen tab. Never before
the first run and never on the Plein screen itself. A new player gets it right after run 1 (the first task costs 1 Blaadje).

**3. The Plein in the intro.** "Zo speel je" has a fourth picture: **"4. Herstel het Plein"** / **"Elk level geeft Blaadjes, elke 5 levels
extra. Daarmee herstel je het Plein (Spelen › Plein)."** (English: **"Every level gives Leaves, every 5 levels extra. Use them to repair the
Square (Play › Square)."**; this line was quoted wrongly here until v0.43.1). A player who never opened the Plein gets one pointer card **"NIEUW VOOR JOU"**, **"Het Plein"**,
**"Je hebt genoeg Blaadjes voor je eerste herstelling."** / **"Je vindt het onder Spelen › Plein."** with **"Naar het Plein"** and **"Later"**,
and a pulsing ring on the Plein sub-tab. The help's "Zo speel je" button replays all four pictures.

**4. Alles-in-één comes back with "Aankopen herstellen".** When the RevenueCat entitlement `fruit_all` is active (created on 9 December 2026,
with `bundle_all` attached), the restore hands the ordinary fruits the save neither owns nor has waiting to the game's own `fairGrant`: fruit
up to your level comes now, the rest waits for its level, nothing twice and nothing taken away. The shop row now reads **"Had je al Plus,
Reclamevrij of Alles-in-één op een ander toestel? Haal ze hier terug."**, and the card **"Aankopen hersteld"** shows the fruit with the
waiting line (**"Hersteld"** when nothing came now). The deletion sheet says **"... krijg je Plus, Reclamevrij en het fruit van Alles-in-één
terug."** (without IAP43: **"... krijg je Plus en Reclamevrij terug."**; until v0.42 it also named the Fruitpas, which was never true).

**5. Google's review window and "Beoordeel ons".** The plugin `@capawesome/capacitor-app-review` 8.1.0 (MIT; Gradle pulls
`com.google.android.play:review` 2.0.2). After a festival task paid on the square screen, the game asks Google's review window once, on a calm
menu or Plein screen: never after a run or a loss, never with a reward, at most once a session and once every 90 days (`save.reviewAskAt`).
Google decides whether the window shows. In Instellingen, right after "Privacy en advertenties", a new row **"Beoordeel ons"** / **"Rate us"**
is a plain link to the Play page (in the app always; on the web only once `APP_PUBLIC` is true). No Data safety change.

**6. Smaller things.**
- **PIPS43:** in English the Granaatappel shoots **"pips"**, in the Messenaanval and in the main game (Dutch stays "pitten"; the currency stays
  "Seeds").
- **PLEKJE43:** with 8 helpers no word in the Messenaanval helper tray breaks in two ("plekj / e" at 390 px; "pad", "spot", "path" and
  "Already" at 320 px).
- **PLTXT43:** the Pleinmeester's daily goal says **"Herstel iets op Plein N"** for the square you are on; the Dagaanval stays on Plein 2, and
  on the other squares the Hoeve says so with a button **"Naar Plein 2"** / **"To Square 2"**.
- **BALANS43:** raids 16 to 24 are harder (new wave tables, tougher late knives and bosses; target with helpers at Lv5 about 8 wins in 10, at
  Lv3 about half). Raids 1 to 15 and the Dagaanval do not change.
- **FIX43:** one boss rule for every raid table (the Zeis of raid 12 now counts as a boss: boss tip and wide hp bar); the wave preview shows
  the knives of squares 3 to 6 with their own counts and icons; the Wortel pose box grows from h 104 to h 105; the restore line on the deletion sheet
  (above).

**7. The production switch (PROD43).** The shipped tree is the test tree with exactly these changes: real ads (`native/bridge.js`
`testing: false`), the test-ads sentence out of `privacy.html` (NL and EN), no test profiles (`MR_TESTSWITCH` and `TP_TESTBUILD` false,
`TP41P` empty), and the D6 points: the app asks for ads rated at most **G** (`maxAdContentRating` 'General', as in AdMob), and in the EU,
the EEA, the United Kingdom and Switzerland always non-personalised ads, also after consent (`npa`). `privacy.html` says so in a new sentence
(NL and EN). `APP_PUBLIC` stays false; it is switched on with v0.43.1 (above), after Google's approval, together with an Android update
(versionCode 21), not as a separate web-only update as planned at first.

**Saves.** One new field, `save.reviewAskAt` (milliseconds, default 0, merge takes the larger). Nothing else is stored: the card, the dot and
the pointer are worked out from the save. Saves of v0.32.16 and newer load and nothing is lost. Update all your devices at the same time.

**The version.** The game version says 0.43.0 everywhere: the app and the web page ("Versie v0.43.0" / "Version v0.43.0"), the service worker
(`dontsliceme-v0.43.0`) and `native/package.json`. The art cache (`ART_CACHE`) and the 24 art files stay the same. The server stays version
40. `privacy.html` says "(spelversie 0.43.0, Android-app op Google Play)" with the date of the final build. You set versionCode 20 and
versionName "0.43.0" in Android Studio, after the check in Play Console.

**How this version was made** (in the proto repo, `tools/v043`, proto commit `7cddd4ec`):
- `kern43/compose/mkfinal43.sh` makes the final version: v0.42 from scratch, then the v0.43 kits in a fixed order (KERN43, PIPS43, PLEKJE43,
  PLTXT43, GANGCARD43, PLEINDOT43, INTRO43, BALANS43, FIX43, IAP43, REVIEW43, INT43, VERSION43, PROD43), the privacy date, and a list with
  the md5 of every file: the test tree (834 files, manifest `cd607895`) and the production tree `<tree>-prod` (834 files, manifest
  `eafe946d`, index `35126d6e`). The main repo gets the production tree.
- `kern43/compose/prod43diff.py` proves that the production tree differs from the test tree only in the switch points above.

**What Claude tested.** Every v0.43 check passes on the test tree (116 checks, 2200-2299 without PROD43) and on exactly the production
tree you upload (126 checks, with the 10 PROD43 checks 2275-2284: real ads, no test profile reachable, the privacy sentences). The whole
new-player path (the intro with picture 4, run 1, the card after level 5, the dot, the first repair on the Plein) passes on the production tree
in Dutch and in English. A deliberately broken check is caught, and the INT43 checks fail on a tree without INT43 (3 of 3). The old checks pass
with every v0.43 switch off (132 of v0.42, 130 of v0.41, 166 of v0.40, 474 of the old tabs, the Fruitmarkt and the catapult, 197 of v0.39,
the 17 version pins plus 2, no soft fails) and with v0.43 on differ only by the 80 expected lines. Raids 16 to 24 were replayed with all real
helpers: with helpers at Lv3 a raid is won 36 to 57 % of the time, at Lv4 70 to 94 %, at Lv5 88 to 100 %; raids 1 to 15 are unchanged. Old
saves load with nothing lost: v0.32.16 and newer, the level-210 veteran and a tester save with a parked test profile (on the production tree
the real profile boots). The version was built twice in release mode, byte for byte the same (834 files), and a second pass writes nothing;
the production tree differs from the test tree only in `index.html`, `native/bridge.js` and `privacy.html`, at the 10 listed switch points.
The 16 store screenshots and the two promo videos were made from the production tree.

**Not tested by Claude:** how it feels (whether the card every 5 levels helps or gets in the way, whether the yellow dot is clear, whether raids
16 to 24 are fair with real fingers), how it runs on your own phone, the real server (only a mock), real ads and real purchases (a mock of
Google and RevenueCat), Google's review window on a real phone, `npm install` and the Android build.

## New in v0.42: squares 3 to 6 with raids 9 to 24, a bigger welcome gift, a tip after the same lost raid and the Square bar on wide screens

**v0.42 follows v0.41** (versionCode 18). No `firebase deploy` this time: the server stays version 40 (`SERVER_V 40`; `native/tourney` is the
same as in v0.41). The app goes up as **versionCode 19** (the last upload, 18, plus 1), versionName **0.42.0**. First the internal test (your
test), then the closed test "Alpha". All steps are in `UITROL-STAPPEN.md` ("Wat jij moet doen bij v0.42", 7 steps with the exact keys and
commands); your test is `TESTLIJST-v0.42.md` (part A is new in v0.42; part B is the v0.41 list, for what you have not done yet).

**1. Four new squares.** After the festival of Plein 2 (De Boomgaard) the mist says **"Plein 3 is open! Tik hier."** The squares follow each
other: each one opens after the festival of the one before. Each has eleven tasks, a host, its own painted art and a festival that gives a
streak shield ("Je krijgt 1 reeksschild.").
- **Plein 3, De Moestuin** (The Kitchen Garden), host Sjef Zuurkool: 40 Blaadjes in all (2 to 6 a task), from "Open de poort van Sjefs
  moestuin" to the **Zomerfeest**. The watermelon gets the melon bed and the avocado a big pot. The glasshouse (Serre) is the house of the new
  helper **Wortel**.
- **Plein 4, De Tropenkas** (The Tropical Glasshouse), host Lien: 115 Blaadjes (5 to 20). Banana, pineapple, coconut palm, dragon fruit, durian
  and lychee. The big glasshouse is the house of **Kokosnoot**. Festival: **Tropenfeest**.
- **Plein 5, Het Terras** (The Terrace), host Pien: 255 Blaadjes (12 to 45). Pomegranate, star fruit and passion fruit. The Juice Café
  (Sapcafé) is the house of **Granaatappel**. Festival: **Terrasfeest**.
- **Plein 6, De Heuvel** (The Hill), host Opa Rozijn: 338 Blaadjes (20 to 48). Miracle berry, blueberries and lantern fruit. Grandpa's villa is
  the house of **Walnoot**; the lookout and the tag "Pleinen" open the list of squares. Festival: **Herfstfeest**. After it the mist says
  **"Volgend hoofdstuk komt eraan!"**.

Every Blaadje you saved stays yours: nothing is capped or carried over. As planned, a player who has had the Plein since level 1 reaches squares
3, 4, 5 and 6 around levels 63, 100, 150 and 200. With two or more squares open, a tap on the Plein bar opens the list **"Pleinen"** (one row
per square: **"Plein N · name · a/b"**; a closed square says **"Eerst Plein N heel maken."**), and a door tag **"Naar Plein N"** leads back to the
square before.

**2. The Messenaanval goes on: raids 9 to 24.** Win raid 8 on Plein 2 and the card says **"Aanval 9 is op Plein 3."** with **"Naar Plein 3"**
(or **"Herstel eerst Plein 2."** while Plein 3 is not open yet). Every new square holds four raids: 9-12 on Plein 3, 13-16 on Plein 4, 17-20 on
Plein 5 and 21-24 on Plein 6. The last raid of each four is a boss raid. The knives get a little stronger with every raid from raid 9. Each new
square brings its own helper (once its house is repaired and its first raid is reached), its own knife and its own boss, which has its own
warning and the wide boss health bar:
- Plein 3: **Wortel** (Carrot) goes on a path, pops up and stuns a knife. **Zakmes** (pocket knife): the first hit only folds it. Boss
  **Zeis** (scythe): **"De Zeis komt eraan!"**
- Plein 4: **Kokosnoot** (Coconut) throws far and pushes knives back. **Pizzames** (pizza cutter): bees and acid do not slow it. Boss
  **Kapmes** (machete): **"Het kapmes komt!"**
- Plein 5: **Granaatappel** (Pomegranate) shoots seeds at three knives. **Broodmes** (bread knife) saws fast through walls. Boss **Groot
  vleesmes** (big carving knife): **"Het grote vleesmes komt!"**
- Plein 6: **Walnoot** (Walnut) rolls down a path and hits every knife on it. **Fileermes** (fillet knife) jumps over walls. Boss **Grote
  snoeischaar** (giant pruning shears): **"De Grote snoeischaar komt!"**; it splits into two halves.

A new helper only helps on its own square and the squares after it. The Dagaanval stays on Plein 2. A raid you never won pays, and so does a
replay in the block of four of your next raid; any other replay on a whole square that has a square after it is practice (**"Oefenen"**,
**"Oefenen telt niet mee."**). The Hoeve of such a square says **"Plein N is veilig. Oefenen hier geeft geen Zaadjes meer. Zaadjes verdien je nu
op Plein M."** (or **"Win hier nog aanval A om verder te gaan."**), and each Hoeve shows its group, for example **"Plein 3 · Aanval 9-12"**.

**3. A bigger welcome gift of Blaadjes.** The one-time welcome gift depends on your level when the Plein first opened for you. From level 40 on
it is now **70** (enough to repair Plein 1 and Plein 2 at once: 32 + 36), at level 1 it stays 10, and it is never smaller than before. It is
worked out from the save, not stored, so every existing save gets it at once (a player who got 40 before now has 30 more).

**4. A tip after the same lost raid.** Lose the same raid three times in a row with your helpers on the same spots, and the loss card gets one
green line **"Zet je helpers eens op een andere plek."** ("Try putting your helpers somewhere else."), once per layout per raid while the game
is open. A win or another layout starts the count again. The Dagaanval, practice and a stopped raid do not count.

**5. The Plein on a wide screen.** On a screen wider than the square (a PC, a tablet, a phone held sideways) the Blaadjes pill, the Plein bar
and the flyover, the cheer and the festival film stay with the square in the middle (10 px inside it) instead of stretching across the whole
window. Phones (up to 480 px wide) keep every pixel.

**6. Sjef joins the team, and new plants.** `plein-ploeg.3.webp` adds Sjef Zuurkool to the drawn team of the squares. `plein-planten.1.webp`
holds the new plant shapes (palm, banana, pineapple rosette, dragon-fruit cactus and shrub).

**The Hoeve on squares 3 to 6.** In a raid on Plein 3 to 6 the Hoeve section **"Je plein"** shows that square's own pieces (each row named
by that square's own task) and **"Herstellingen op Plein N helpen hier mee."**, and a piece's guard tip begins with **"Plein N:"**. Plein 1
and 2 keep their v0.41 texts.

**Test side only.** Two more ready test profiles in the test version (5 quick taps on "Instellingen en hulp", "Klare profielen"):
**"Plein 3 klaar"** (level 45, squares 1 and 2 whole, raids 1-8 won, Plein 3 open, raid 9 next) and **"Plein 6 klaar"** (level 160, squares
1 to 5 whole, raids 1-20 won, Plein 6 open, raid 21 next). Like the other test profiles they start as a new player, never touch the real game
and are not in the production version. Check 117 no longer depends on the day, the bot gate draws one random stream per raid, and the innerHTML audit ignores
letter case.

**Saves.** No new top-level save field. Inside `mes` the per-raid lists `mes.b` and `mes.lr` grow from 9 to 25 entries (raids up to 24; the
old entries stay), and `mes.lq` keeps your layout per new square (absent by default). Saves of v0.32.16 and newer load and nothing is lost. Update all your
devices at the same time.

**The art.** The `art` folder now holds **24 images** (2194 KB): `mn-kratten.1.webp`, `p1-eetzaal.1.webp`, `p1-heel.2.webp`, `p1-kapot.2.webp`,
`p1-mask.2.webp`, `p2-heel.1.webp`, `p2-kapot.1.webp`, `p2-mask.1.webp`, `p3-heel.1.webp`, `p3-kapot.1.webp`, `p3-mask.1.webp`,
`p4-heel.1.webp`, `p4-kapot.1.webp`, `p4-mask.1.webp`, `p5-heel.1.webp`, `p5-kapot.1.webp`, `p5-mask.1.webp`, `p6-heel.1.webp`,
`p6-kapot.1.webp`, `p6-mask.1.webp`, `plein-planten.1.webp`, `plein-ploeg.2.webp`, `plein-ploeg.3.webp` and `plein-spul.2.webp`. New in v0.42
are 14 files: the twelve of squares 3 to 6 (`p3` to `p6`), `plein-planten.1.webp` and `plein-ploeg.3.webp`. `plein-ploeg.2.webp` stays: the game uses it
when the new art is switched off. Nothing is removed. `native/copy-www.cjs` copies them into the app and warns about a file that
`index.html` does not name. The art cache (`ART_CACHE`) stays the same: an image never changes content under the same name.

**How this version was made** (in the proto repo, `tools/v042`):
- `int42/final/mkfinal42.sh` makes the test version: first v0.41 from scratch with `mkfinal41.sh`, then the v0.42 kits in a fixed order with
  `mk42.sh` (KERN42, WIDE42, TIP42, FLAKE42, GIFT42, PLEINCORE42, PLEIN3, PLEIN4, PLEIN5, PLEIN6, ART42, INT42 and last VERSION42, the version
  0.42.0), then the privacy date for the test version (twice; the second time changes nothing), and at the end a list with the md5 of every
  file (834 files, manifest `a743f2cd`).
- `int42/final/prod42-copy.sh` makes the production version later, on a copy: real ads instead of test ads, the test-ads sentence out of the
  privacy policy with a new date, no test profiles, and a check in the browser. The test version itself is left untouched.

**The version.** The game version says 0.42.0 everywhere: the app and the web page ("Versie v0.42.0" / "Version v0.42.0", in Chrome
"Prototype v0.42.0"), the service worker (`dontsliceme-v0.42.0`) and `native/package.json`. `native/README.md` has no version line and is
unchanged. The server stays version 40. `privacy.html` is dated 9 December 2026 for 0.42.0 (test version). You set versionCode 19 and versionName "0.42.0" in Android Studio, after the check in Play Console.

**What Claude tested.** Every v0.42 block passes on exactly the version you upload: 132 checks (2092-2199), and the INT42 checks fail on a
tree without INT42 (4 of 4). The old checks pass with v0.42 off (474 of the old tabs, the Fruitmarkt and the catapult, 197 of v0.39) and on
(130 of v0.41, 166 of v0.40, with only the expected old-on differences). The full automatic test passes on the final version (2602 checks; one
check timed out once while loading and passed in a hard rerun). The version pins pass (17 checks plus the privacy date) and, on a tree without
the version step, exactly the asserts of the six pins fail. Ten old saves (v0.32.16 to v0.41) load in v0.42 with nothing lost, also back and
forth between v0.42 and v0.41. Raids 9 to 24 were replayed thousands of times with all real helpers: with helpers at Lv5 almost every layout
wins, the bosses included; with helpers at Lv3 raid 12 is the hardest (two in three layouts win). The squares and the list "Pleinen" fit at 320,
390, 430 and 768 px wide. The production copy has no test profiles (index `21bd7024`). The version was built twice, byte for byte the
same (834 files, manifest `a743f2cd`), and a second pass writes nothing.

**Not tested by Claude:** how it feels (whether squares 3 to 6 are fun to repair, whether the raids 9 to 24 and their bosses are fair with real
fingers), how the new squares look on your own phone and how smoothly they run there, the real server (only a mock), switching test profiles
on a real phone, the Android build, real ads and purchases.

## Nieuw in v0.41: de Messenaanval op Plein 1, de Eetzaal op het plein, een duidelijkere Messenaanval en klare testprofielen

**v0.41 bevat v0.38.2, v0.39 en v0.40.** Die drie gingen nooit naar Google Play: je doet alles in één keer. Eerst één
**`firebase deploy`** (de server van v0.38.2, versie 40; daarna verandert er niets meer aan de server: v0.39, v0.40 en v0.41 laten hem
zoals hij is), dan de app als **versionCode 18** (v0.38.1 ging op als 17; de versionCodes 18 en 19 in de delen over v0.38.2 en v0.39
hieronder gelden niet meer), versionName **0.41.0**. Eerst de interne test (jouw test), daarna de gesloten test "Alpha". Alle stappen
staan in `UITROL-STAPPEN.md` ("Wat jij moet doen bij v0.41 (bevat v0.38.2, v0.39 en v0.40)", 7 stappen met exacte toetsen en
commando's), je test in `TESTLIJST-v0.41.md` (deel A is nieuw, deel B is v0.40, deel C v0.39 en deel D v0.38.2). Wat v0.38.2, v0.39 en
v0.40 nieuw maakten, staat in hun eigen delen hieronder.

**1. Plein 1 is groter.** Plein 1 (het Marktplein) kreeg bovenaan een stuk erbij: een kanaal met een kade en een bouwplaats. Alles wat er
al was, staat op dezelfde plek, en het plein begint nog altijd onderaan bij de klusjes. Het overvliegen van de eerste keer duurt daardoor
wat langer. De drie prenten van Plein 1 zijn nieuw (`p1-heel.2.webp`, `p1-kapot.2.webp` en `p1-mask.2.webp`). Plein 2 is niet veranderd.

**2. De Messenaanval begint op Plein 1.** Na de Luifel ("Hang de luifel weer op", het derde klusje) staat op Plein 1 een label
**"Messenaanval!"**. Plein 1 is de eerste les: **aanval 1 tot 4** speel je daar, met de uitleg, de les van Kriek en de kaartjes
**"Nieuw: ...!"**. Op het label staat **"Aanval N"** (hoogstens 4); "Dagaanval klaar" staat er nooit. De Hoeve op Plein 1 toont aanval 1
tot 4, met **"Aanval 5 tot 8 zijn op Plein 2."** en **"De Dagaanval is op Plein 2."** Win je aanval 4 op Plein 1, dan zegt het kaartje
**"Aanval 5 is op Plein 2."**, met de grote knop **"Naar Plein 2"** (als Plein 2 open is; anders **"Naar de hoeve"**). Aanval 5 tot 8 en
de Dagaanval blijven op Plein 2; daar kun je ook aanval 1 tot 4 nog spelen. Je aanvallen, je Zaadjes, je helpers, de Pleinmeester en de
lessen zijn dezelfde op beide pleinen (de Pleinmeester zet **"(Plein 2)"** bij een opdracht die op Plein 2 hoort). Op Plein 1 zijn er geen
stukken van Plein 2 (Hek, Schuur, Hangmat, Fruitkar), en een winst geeft 40, 60 of 90 Zaadjes, zoals op Plein 2. "‹" brengt je na een
aanval op Plein 1 terug naar Plein 1. Je opstelling op Plein 1 onthoudt het spel apart van die op Plein 2.

**3. Een duidelijkere Messenaanval** (optie S, uit de juryronde):
- **"Zonnetjes"** in plaats van "Nieuwe levels": elk level dat je in het spel speelt, geeft 1 zonnetje (**"Speel een level in het spel:
  +1 zonnetje."**). Vanaf Lv3 kost elke stap van een helper 1 zonnetje. Het level van een helper heet nu **"Lv"** (**"Kriek is nu Lv
  2."**), en het kaartje toont wat er beter wordt, bijvoorbeeld **"Worp ... · Bereik ..."**, in gewone letters.
- Met **"Kriek mikt zelf"** aan staat er **"auto"** op Kriek, en een winst met hoogstens 2 sterren zegt **"Tik zelf een helper voor 3
  sterren."**
- Kriek tikken en dan een mes gaat makkelijker: je mag wat verder naast het mes tikken.
- De hint toont de twee regels tegelijk: **"Trek Kriek naar achteren en laat los."** en **"Of: tik Kriek, dan een mes."**
- "‹" of de terugknop tijdens een golf vraagt eerst **"Stoppen?"** (**"Deze aanval telt dan niet."**, **"Doorgaan"** of **"Stoppen"**).
  Stoppen telt niets: geen verlies en geen Zaadjes.
- De uitleg ("?") zegt ook **"Moeilijk mikken? Zet in de hoeve ‘Kriek mikt zelf’ aan."** Na een verlies staat er **"Je hield het vol tot
  golf N van 3."**
- De Dagaanval toont de datum in woorden (bijvoorbeeld "woensdag 9 december") en nergens nog een code.
- Onder de aanvallen in De Hoeve: **"Sterren x / 12"** op Plein 1 en **"Sterren x / 24"** op Plein 2, met op Plein 2 bij aanval 6 tot 8
  onder 3 sterren **"3 sterren? Maak je helpers sterker."**
- Een veilig plein zegt het juiste nummer: **"Plein 1 is veilig. Dit is een oefenaanval. Winnen geeft nog Zaadjes."** (of Plein 2).
- De Herkansing en "Nog eens" zijn **één knop "Nog eens"** (je helpers blijven staan), zo vaak je wilt. In De Hoeve staat geen regel
  meer over de Herkansing.

**4. De Eetzaal op Plein 1.** Bovenaan Plein 1, op de nieuwe bouwplaats aan het kanaal, staat je Eetzaal als gebouw, zodra je Keukendeur
hersteld is en het Marktfeest gevierd is. Vanaf level 100 staat er een **steiger**, met een label **"Na level 120"** (of **"Keuken
n/20"** als je keuken nog niet vol is); een tik geeft de uitleg. Kun je bouwen, dan staat er **"Bouw je Eetzaal"** (een tik opent het
gewone bouwkaartje). Het gebouw groeit mee met je koksrang:
- Commis: je Eetzaal, gewoon;
- Chef de partie: een koperen dak en een bar;
- Souschef: ook een schoorsteen met rook;
- Chef: een zilveren dak en extra tafels;
- Chef-kok: een lange chefstafel en twee lantaarns;
- Sterrenchef: een gouden dak en sterren op het bord.

Met de **bolletjes** haal je op wat klaarstaat: boven de Eetzaal het geld, de pluimen en het hartje van de Bar (één kaartje **"Uit je
Eetzaal"**, precies wat Vandaag > Ontvang alles geeft), boven de Keuken je keuken met het hartje van de Koelkast (één kaartje **"Uit je
keuken"**), en een cadeautje heeft zijn eigen bolletje. Een **pijltje ▲** staat er als je een rang hoger kunt; een tik brengt je naar je
rang. Een **tik op het gebouw** opent je keuken bij je Eetzaal, met bovenaan een kleine prent van je Eetzaal op het plein en de knop
**"Bekijk op het plein"**. Kom je op een andere manier in je keuken, dan is dat een smalle balk **"Je Eetzaal op het plein ▸"**, die je
met een tik opent. De uitleg van de Keuken kreeg zes regels over je Eetzaal op Plein 1. In het Engels heet ze **"Dining Room"**, zoals het
tabblad. Er is (nog) geen brug naar de Eetzaal.

**5. Klare testprofielen (alleen in de testversie).** Bij de testprofielen (tik op het tandwiel en dan **5 keer snel** op de titel
**"Instellingen en hulp"**) staat nu ook **"Klare profielen"**: **"Plein 1 aanval (nieuw)"** (level 1, de eerste drie klusjes van Plein 1
klaar, je eerste Messenaanval wacht), **"Eetzaal steiger"** (level 100, Plein 1 af, de steiger) en **"Eetzaal Chef"** (level 195, je
Eetzaal open met de rang Chef). Elk start als een nieuw testprofiel, naast "Nieuwe speler starten"; je echte spel blijft veilig en je
kunt altijd terug ("Wissel"). Het spel vraagt een naam, zoals bij elke nieuwe speler. De namen van de profielen blijven Nederlands, ook in
het Engels. Een testprofiel kan niet koppelen met een ander toestel. De productieversie heeft geen testprofielen.

In de Messenaanval komt **geen reclame**. Oude spellen laden gewoon. Er komt geen nieuw veld bij: binnen `mes` onthoudt het spel nu ook
je opstelling op Plein 1 (`mes.lp`, standaard leeg). Er gaat niets verloren. Werk liefst al je toestellen tegelijk bij.

**De prenten.** De map `art` heeft nu **10 prenten**
(911 KB): `mn-kratten.1.webp`, `p1-eetzaal.1.webp`,
`p1-heel.2.webp`, `p1-kapot.2.webp`, `p1-mask.2.webp`, `p2-heel.1.webp`, `p2-kapot.1.webp`, `p2-mask.1.webp`, `plein-ploeg.2.webp` en
`plein-spul.2.webp`. Nieuw in v0.41 zijn de drie prenten van Plein 1 die eindigen op `.2.webp` (het grotere plein) en
`p1-eetzaal.1.webp` (de Eetzaal, de steiger en de dingen per rang). Weg zijn `p1-heel.1.webp`, `p1-kapot.1.webp` en `p1-mask.1.webp`.
`mn-kratten.1.webp` (de fruitkratten) kwam met v0.40. `native/copy-www.cjs` neemt ze mee in de app en waarschuwt als er een prent te veel
in de map staat. De cache van de prenten (`ART_CACHE`) blijft dezelfde: een prent verandert nooit van inhoud onder dezelfde naam.

**Hoe deze versie gemaakt is** (in de proto-repo, `tools/v041`):
- `int41/final/mkfinal41.sh` maakt de testversie: eerst v0.40 met `mkfinal40.sh`, dan de v0.41-kits in een vaste volgorde met `mk41.sh`
  (de laatste is de versie 0.41.0), dan de datum van het privacybeleid voor de testversie (twee keer, de tweede keer verandert er niets),
  en op het einde een lijst met de md5 van elk bestand.
- `int41/final/prod41-copy.sh` maakt later de productieversie, op een kopie: echte reclame in plaats van testreclame, de zin over
  testreclame weg uit het privacybeleid met een nieuwe datum, geen testprofielen (ook de klare niet), en een controle in de browser. De
  testversie zelf blijft onaangeroerd.

**De versie.** De spelversie zegt overal 0.41.0: de app en de webpagina ("Versie v0.41.0", in Chrome "Prototype v0.41.0"), de service
worker (`dontsliceme-v0.41.0`) en `native/package.json`. De server blijft versie 40 (`SERVER_V 40`; `native/tourney` is dezelfde als bij
v0.40). `privacy.html` is gedateerd op 8 december 2026 voor 0.41.0
(testversie). versionCode 18 en versionName "0.41.0" zet jij in Android Studio, na de controle in Play Console.

**Wat Claude testte.** 130 nieuwe controles voor v0.41 (Plein 1 dat groeit, de Messenaanval op Plein 1, de Eetzaal op het plein, de duidelijkere Messenaanval met "Nog eens", en de klare testprofielen) slagen allemaal op precies de versie die je uploadt, en ze mislukken op een versie zonder die verandering. De oude controles met v0.41 uitgezet slagen allemaal (166 van v0.40, 474 van de oude tabbladen, de Fruitmarkt en de katapult, 197 van v0.39); met v0.41 aan zijn er alleen de 18 verschillen die we verwachtten. De volledige automatische test (2470 controles) slaagt op de definitieve versie, op één oude controle na die van de dag afhangt (een fout in de test zelf, niet in het spel; die herstel ik in v0.42). Negen oude spellen (v0.32.16 tot v0.39) en een gespeeld v0.40-spel laden in v0.41, ook heen en terug tussen v0.40 en v0.41 en via v0.39: er gaat niets verloren. De server blijft versie 40. De productieversie heeft geen testprofielen. Alles past op schermen van 320, 390 en 430 breed, in het Nederlands en in het Engels. De versie is twee keer gebouwd en is twee keer precies hetzelfde; een tweede ronde verandert niets. De versiecontroles (42, 163, 169, 177 en 236) slagen op v0.41 en mislukken op v0.40, precies waar ze de versie vastleggen; de datumcontrole van het privacybeleid (385) slaagt.

**Niet door Claude getest:** hoe het voelt (of de Messenaanval op Plein 1 een goede eerste les is, of het mikken met Kriek op je telefoon
goed gaat), hoe Plein 1 en je Eetzaal er op je eigen telefoon uitzien en hoe vlot het daar loopt, de echte server (alleen een
nagebootste), het wisselen van testprofielen op een echte telefoon, de Android-bouw, echte reclame en aankopen.

## Nieuw in v0.40: de Messenaanval op Plein 2, klanten die langer wachten en testprofielen

**v0.40 ging nooit apart naar Google Play**: het zit in v0.41 (zie "Nieuw in v0.41" hierboven). De stappen en je test staan bij v0.41:
`UITROL-STAPPEN.md` ("Wat jij moet doen bij v0.41") en `TESTLIJST-v0.41.md` (deel B is de lijst van v0.40). In v0.41 veranderde een paar
dingen van wat hieronder staat: aanval 1 tot 4 beginnen op Plein 1, de Herkansing is opgegaan in "Nog eens", "Nieuwe levels" heten nu
"Zonnetjes", de Dagaanval toont geen code meer, en een veilig plein zegt "Dit is een oefenaanval. Winnen geeft nog Zaadjes.".

**1. Een label op Plein 2: "Messenaanval!".** Op Plein 2 (De Boomgaard) staat naast de hoeve een label **"Messenaanval!"**. Het verschijnt
pas als je Plein 2 een eerste keer bezocht hebt, en nooit tijdens het overvliegen, het filmpje of een klusje. Op de tweede regel staat
wat er klaarstaat, bijvoorbeeld **"Aanval 3"** of **"Dagaanval klaar"**. "Aanval N" is je volgende aanval die je nog niet won.
"Dagaanval klaar" gaat voor: het staat er zolang je de Dagaanval van vandaag nog niet speelde. Won je alle 8 aanvallen en speelde je de
Dagaanval van vandaag al, dan is er geen tweede regel.

**2. De eerste keer.** Drie kaartjes leggen het uit: **"De messen vallen je plein aan."**, **"Kies een helper, tik een geel plekje."** en
**"Red je fruitkratten!"**. Dan begint aanval 1 met een korte les: **"Trek Kriek naar achteren en laat los!"** (of tik Kriek en dan het
mes). Later opent een tik op het label **De Hoeve**, op het plein zelf.

**3. Een aanval.** De messen komen in **3 golven** over de paadjes naar je **10 fruitkratten**. Jij zet je helpers op de gele plekjes:
**Kriek** (gooit een grote kers), **Citroen** (een zuurplas op een pad), **Pompoen** (een muur op het pad; duwt een mes, tik dan **"Duw!"**)
en **Bijenkast** (maakt messen traag). Je begint met Kriek; Citroen komt in aanval 2, Pompoen in aanval 3 en Bijenkast in aanval 4, telkens
met een kaartje **"Nieuw: ...!"**. **Start** gaat pas als er minstens één helper staat ("Zet eerst een helper op een plekje."). Er zijn
**8 aanvallen**; in aanval 6 tot en met 8 komt de baas, een grote hakbijl (**"De baas komt!"**). Terwijl de prent van de kratten laadt,
staat er kort **"Laden..."** en wacht Start.

**4. Winnen en verliezen.** Gewonnen: **"Gewonnen!"**, 1 tot 3 sterren en **Zaadjes** (40, 60 of 90, volgens je sterren). Verloren:
**"Net niet!"**. Eén keer per dag heb je een gratis **Herkansing**. Verlies je een aanval 2 keer, dan wordt die aanval **iets
makkelijker**. Opnieuw spelen kan altijd. Het verlieskaartje zegt wat de Herkansing doet: **"Herkansing: meteen opnieuw, je helpers
blijven staan."** Is je Herkansing van vandaag op, dan staat er **"Probeer het nog eens!"** en tik je **"Nog eens"** (ook dan blijven je
helpers staan). Het verlieskaartje waarmee het makkelijker wordt, zegt dat één keer: **"Volgende keer iets makkelijker!"**; bovenaan staat
dan **"Iets makkelijker"** (op een smal scherm **"Makkelijker"**). Staat "Kriek mikt zelf" uit, dan heeft het verlieskaartje een knop
**"Laat Kriek zelf mikken"** (één tik zet het aan: **"Kriek mikt nu zelf. Uitzetten kan in de Hoeve."**). En het verlieskaartje geeft
altijd één tip, bijvoorbeeld **"Tip: trek Kriek naar achteren en laat los."**

**5. De Hoeve.** Hier zie je je **Zaadjes** (je begint met 120) en maak je je helpers sterker: level 2 kost 40 Zaadjes, level 3 70, level
4 110 en level 5 160; vanaf level 3 heb je per stap ook **1 nieuw level** uit het gewone spel nodig ("Speel een level"). Met **"Kriek mikt
zelf"** (Aan/Uit) gooit Kriek ook zonder jou. De **Pleinmeester** geeft je 5 opdrachtjes (bijvoorbeeld "Zet 3 verschillende helpers neer"),
met Zaadjes of een extra plekje als beloning. Bij **"Je plein"** zie je welke herstellingen van Plein 2 je helpen.

**6. Je plein helpt mee.** Vier klusjes van Plein 2 helpen in de aanvallen: het **Hek** ("Bij een aanval: 1e mes breekt niets."), de
**Schuur** ("Na een winst: 1 krat gemaakt."), de **Hangmat** ("Laatste golf: 1 mes valt in slaap.") en de **Fruitkar** ("1 krat blijft 1
keer heel."). Die regel staat op het Klusbord bij dat klusje, en tijdens een aanval zie je het gebeuren, bijvoorbeeld **"Hek: dat mes
mist!"**. Op het Klusbord staat die regel als één regel extra onder "Je krijgt:". Open je De Hoeve op het plein, dan glinstert er een
sterretje op de plekjes van de klusjes die je al herstelde, tot ongeveer 2 seconden nadat je De Hoeve sluit.

**7. De Dagaanval.** Na aanval 3 gaat de **Dagaanval** open: **"Vandaag dezelfde aanval voor iedereen."** Je zet je helpers neer (vandaag
allemaal level 3) en ze werken zelf. **1 poging telt** en geeft +30 Zaadjes; **Oefenen** mag altijd, maar telt niet mee. De dag wisselt om 7
uur 's ochtends.

**8. Plein 2 af.** Is Plein 2 helemaal hersteld (het Bloesemfeest), dan is het plein veilig: **"Plein 2 is veilig. De messen oefenen
nog."** Je kunt blijven spelen: een gewonnen aanval geeft nog altijd Zaadjes en de Dagaanval telt nog. Plein 1 heeft geen aanvallen.

**9. Klanten wachten langer.** Na het Bloesemfeest van Plein 2 wachten de klanten op de Fruitmarkt **10 % langer** (op het Klusbord staat
erbij: "Klanten wachten langer."). In duels, het toernooi en de arena verandert niets.

**10. Testprofielen (alleen in de testversie).** Tik in het spel op het tandwiel en tik dan **5 keer snel** op de titel **"Instellingen en
hulp"**. Onderaan verschijnt **"Testprofielen"**: naast **"Mijn echte spel"** kun je tot 5 testprofielen maken (**"Nieuwe speler
starten"**) en ertussen **wisselen**. Zo zie je het spel zoals een nieuwe speler het ziet. Je echte spel wordt daarbij nooit aangeraakt.
In een testprofiel staat bovenaan **"Testprofiel N"**. De productieversie heeft dit niet. Verwijder je testprofielen als je klaar bent.

In de Messenaanval komt **geen reclame**. Oude spellen laden gewoon; er komt één nieuw veld bij in je spel (`mes`, met een veilige
beginwaarde) en er gaat niets verloren. De map `art` heeft nu **9 prenten** (de fruitkratten erbij). Werk liefst al je toestellen tegelijk
bij.

**Wat Claude testte.** De nieuwe controles van v0.40 (de Messenaanval, de Hoeve, de Dagaanval, de stukken van Plein 2, het label op het plein, het geduld van de klanten in de Fruitmarkt en de testprofielen): 166 controles, allemaal geslaagd op precies de versie die je uploadt, en ze mislukken op een versie zonder die verandering, zoals het hoort. De oude controles van de tabbladen, de Fruitmarkt en de Fruitkatapult: 474 controles, plus de 197 controles van v0.39, allemaal geslaagd, met v0.40 aan en met v0.40 uit. De volledige automatische test van het spel (2.340 controles) in één keer doorlopen, zonder foutmeldingen op de pagina: alles klopt, behalve één oude controle die op deze pc af en toe toevallig mislukt (ook zonder de nieuwe delen; ze wordt in v0.41 hersteld). Oude spellen laden goed: 9 oude gevallen van v0.32.16 tot en met v0.39 (ook een spel op level 210 met Plein 2 af), en een spel dat van v0.40 naar v0.39 en terug gaat, verliest niets. De server is niet veranderd (versie 40, dezelfde bestanden als bij v0.39). De productieversie heeft geen testprofielen: dat is apart nagekeken. Claude maakte 60 foto's op 320, 390 en 430 pixels breed, in het Nederlands en het Engels, en bekeek ze allemaal. Het spel is twee keer opnieuw gebouwd: beide keren precies hetzelfde, en een derde keer verandert er niets. De versie zelf: de spelversie zegt overal 0.40.0 (de app, de webpagina en de service worker), de server en zijn testen staan nog
op versie 40, en de controles van de versie mislukken op v0.39.0, zoals het hoort.

**Niet door Claude getest:** hoe het voelt (of de aanvallen leuk en niet te moeilijk zijn, of het mikken met Kriek op je telefoon goed
gaat), hoe de prenten en de kratten er op je eigen telefoon uitzien en hoe vlot het daar loopt, de echte server (alleen een nagebootste),
het wisselen van testprofielen op een echte telefoon, de Android-bouw, echte reclame en aankopen.

## Nieuw in v0.39: Het Plein, met twee pleinen om te herstellen, het Fruitboek en elke dag een oogst

Deze keer is er **geen `firebase deploy`**: de server blijft versie 40, er verandert niets aan de server. De app wordt **versionCode 19**
(v0.38.2 ging op als 18), versionName **0.39.0**. Eerst de interne test (jouw test), daarna de gesloten test "Alpha". Alle stappen staan
in `UITROL-STAPPEN.md` ("Wat jij moet doen bij v0.39", met exacte toetsen en commando's), je test in `TESTLIJST-v0.39.md`.

**1. Een nieuw tabblad: Plein.** Onder **Spelen** staat nu, meteen rechts van **Levels**, het tabblad **Plein**: Levels, Plein, Duels,
Toernooi, Seizoen. De messen sloegen het plein kapot; jij herstelt het, klusje per klusje.

**2. Blaadjes.** Elk nieuw level dat je haalt, geeft Blaadjes (hoe hoger je level, hoe meer), elke keukengang er 3 extra. Wie al ver is,
krijgt de eerste keer een cadeautje van 10 Blaadjes plus 1 per 5 levels (hoogstens 40). Blaadjes zijn geen munten: je kunt ze niet kopen
en ze gaan nooit verloren. Duels, het toernooi en de minispelletjes geven geen Blaadjes.

**3. Plein 1, het Marktplein: 11 klusjes.** Voor elk klusje toont een kaartje wat het kost en wat je krijgt; bij de eerste drie helpt een
handje. Een klusje is een kort werkmomentje, daarna veegt de herstelde plek over de kapotte. Wat je krijgt: een bedje voor je druif,
aardbei, kersen, citroen en kiwi (fruit dat je al had, krijgt zijn bedje gratis), de **Kassabel** (grotere kommen op de Fruitmarkt), de
**Luifel** (je katapult kan ketsen: "Boem!"), de **Keukendeur** (je keuken op het plein), **Opa's werkplaats** (hulp voor je katapult, met
level 2 voor 8 en level 3 voor 15 Blaadjes) en het **Marktfeest** met confetti en een reeksschild.

**4. De balk bovenaan en het feest.** Bovenaan staat **"Plein 1: 4/11 hersteld"**. Is het plein af, dan zie je een kort filmpje (de
herstelde plekken lichten op, het fruit juicht, confetti) en is het plein **voor altijd verdedigd**: **"Plein 1 is heel! Voor altijd
verdedigd."** De eerste keer op een nieuw plein vliegt het spel er eerst eens over. Tikken slaat het filmpje en het overvliegen over.

**5. Plein 2, De Boomgaard.** Is Plein 1 af, dan tik je in de mist bovenaan op **"Plein 2 is open! Tik hier."**: een oude hoeve in de
lente, met 11 nieuwe klusjes (appelboom, sinaasappel, pruim, mandarijn, de bijen, de schuur met het Fruitboek, het Bloesemfeest ...). Na
Plein 2 staat in de mist: **"Volgend hoofdstuk komt eraan!"**

**6. Elke dag een oogst.** Eén keer per dag (de dag wisselt om 7 uur) staat er **"Oogst!"** boven je hoogste plant met een medaille van
minstens zilver. Tik erop: je volgende Fruitmarkt geeft dan een fooi (**"Fooi van je plein: +... sap"**).

**7. Het Fruitboek.** Bij **Verzamel > Fruit** staat een knop **Fruitboek**: een bladzijde per fruit dat je hebt, met de plant, de
medaille, het gerecht en een stukje verhaal.

Oude spellen laden gewoon; er komt één nieuw veld bij in je spel (`plein`, met een veilige beginwaarde) en er gaat niets verloren.
Werk liefst al je toestellen tegelijk bij; een oud toestel houdt je Plein wel bij, maar toont het niet.

**Wat Claude testte.** De nieuwe controles van het Plein (de Blaadjes, de prenten, het scherm, beide pleinen, de klusjes, de bedjes, de gebouwen, de hulp voor de Fruitkatapult, de oogst, de balk met het filmpje, het Fruitboek en hoe alles samenwerkt): 197 controles, allemaal geslaagd op precies de versie die je uploadt, en de controles van het samenspel mislukken op een versie zonder die verandering, zoals het hoort. De oude controles van de tabbladen, de Fruitmarkt en de Fruitkatapult met alles van het Plein aan: 474 controles, allemaal geslaagd. Zes oude controles verwachtten Plein nog achteraan in de rij; ze zijn aangepast aan de nieuwe volgorde (Levels, Plein, Duels, Toernooi, Seizoen), en zonder die aanpassing mislukken precies die zes. De volledige automatische test van het spel (2.174 controles) in één keer doorlopen, zonder foutmeldingen op de pagina: alles klopt, behalve 8 controles die op deze pc altijd mislukken (ze vergelijken beelden tot op de pixel of hangen af van de datum; ze mislukken ook op v0.38.2). Oude spellen laden goed (7 oude gevallen en een spel van v0.38.2 op level 210, ook als twee toestellen samenkomen). De server is niet veranderd (versie 40, hetzelfde bestand als bij v0.38.2). Claude maakte 296 foto's op 320 en 390 pixels breed, in het Nederlands en het Engels, en bekeek van elk scherm er minstens één. Het spel is twee keer opnieuw gebouwd: beide keren precies hetzelfde, en een derde keer verandert er niets.

**Niet door Claude getest:** hoe het voelt (of het herstellen leuk is, of het filmpje en het overvliegen niet te lang duren), hoe de
prenten er op je eigen telefoon uitzien en hoe vlot het plein daar loopt, de echte server (alleen een nagebootste), de Android-bouw,
echte reclame en aankopen.

## Nieuw in v0.38.2: elke week De Grote Redding, de Fruitkatapult, de reclame vóór je uitslag en minder gratis hartjes

Dit zijn jouw keuzes van 3 tot en met 6 december 2026. Deze keer is er weer **één `firebase deploy`**, en die doe je **eerst**: de
server wordt versie 40 (hij kent dan alleen nog De Grote Redding als toernooi). Pas als de controle `v: 40` zegt, upload je
de app. De app wordt **versionCode 18** (v0.38.1 ging op als 17), versionName **0.38.2**. Eerst de interne test (jouw test), daarna de
gesloten test "Alpha". **Geen productie**: die wacht op v0.39. Alle stappen staan in `UITROL-STAPPEN.md` ("Wat jij moet doen bij
v0.38.2", met exacte toetsen en commando's), je test in `TESTLIJST-v0.38.2.md`.

**1. Het toernooi is elke week De Grote Redding.** Sapstorm, De Lange Nacht, Chefs Estafette en Jacht op de Gouden Vork zijn weg uit
het toernooi, uit de hulp en uit de uitleg. Het Toernooi-scherm zegt **"Volgende week: weer De Grote Redding"**. Wat je met die oude
toernooien verdiende (fruit, stukjes, munten, tickets, titels, je reeks, oude weekresultaten) houd je. Het oude toernooifruit krijg je
nu via de Toernooiwinkel of de vijfde mijlpaal. De regels van De Grote Redding blijven precies gelijk. Twee kleine dingen: op een smal
scherm staat **"Speel een ronde · 1 ticket"** op één regel, en liet je op zondag een ronde staan met **"Later afmaken"**, dan krijg je
op maandag je ticket terug, met een melding.

**2. De Fruitmarkt speel je met de Fruitkatapult.** Tik een kistje (één stuk fruit in je katapult, hoogstens 3, met de Rieten mand 5),
tik dan je klant: het fruit vliegt naar zijn kom en komt altijd aan. Of mik zelf: trek je katapult naar achteren, mik op de kom van een
klant en laat los. Raak je, dan staat er **"Raak!"** en betaalt dat stuk 10% meer. Elke derde klant op rij betaalt extra (een
combo). Een kleine uitleg met een handje toont het: in je eerste markt het tikken, in je volgende markt het zelf mikken. Kriek, de
Fruitrek, de Rieten mand en Opa Rozijn helpen nu bij de katapult. De prijzen, wanneer je ze kunt kopen en je bewaarde markt blijven
gelijk.

**3. De korte reclame komt vóór je uitslag.** Een reclame die moet komen, komt nu meteen na de snee, vóór het kaartje met je uitslag,
na minstens 1 seconde **"Reclame laden..."** (geteld vanaf het moment dat je vinger van het scherm is). Een knop op het kaartje brengt
nooit meer een reclame. Stop je zelf (**Stop hier** of **Stoppen**), dan komt er geen reclame. De reclame midden in een poging (na het
kaartje van een keukengang) is weg, ook in de testversie. De regels blijven: niet in de eerste pogingen van een nieuwe speler, niet bij 0
hartjes, minstens 3 minuten ertussen, nooit met Plus of Reclamevrij. Het privacybeleid zegt nu ook dat de reclame komt aan het einde
van een poging en vóór je uitslag; het nieuwe `privacy.html` moet dus online.

**4. Minder gratis hartjes.** Gewonnen hartjes vullen je hartjes aan tot je maximum; elk gewonnen hartje daarboven wordt sap
(hoogstens 1.000 sap per hartje). Dat geldt ook voor de hartjes uit de Toernooiwinkel. **Stop hier** aan het einde van een keukengang
geeft je hartje nog maar **1 keer per dag** terug, en er is nog maar **1 Pech-hartje per dag**. Hartjes die je al hebt, houd je, ook
boven je maximum. Hartjes die je met geld koopt, die van de betaalde Fruitpas en alle hartjes met Plus blijven altijd hartjes.

Oude spellen laden gewoon; er komt geen nieuw veld bij en er gaat niets verloren. **Werk al je toestellen tegelijk bij** naar 0.38.2.
Oude apps (0.37 tot en met 0.38.1) blijven werken, maar hun toernooiscore komt in 4 van de 5 weken niet op de server tot ze bijwerken;
op het toestel zelf telt de ronde gewoon.

**Wat Claude testte.** De volledige automatische test van het spel (1.977 controles) op de versie die je uploadt, in één keer doorlopen, zonder foutmeldingen op de pagina. Alles klopt, behalve 10 controles die op deze pc altijd mislukken (ze vergelijken beelden tot op de pixel of hangen af van de datum; ze mislukken ook op de vorige versie) en 2 oude controles die nog de oude hartjesregel verwachtten. Die twee zijn aangepast aan de nieuwe regel (gewonnen hartjes vullen aan tot je maximum) en daarna geslaagd. De nieuwe controles van het toernooi, de Fruitkatapult, de reclame en de hartjes slagen allemaal (231 controles, samen met de controles van het hele spel), en ze mislukken op een versie zonder die verandering, zoals het hoort. De server op een nagebootste server (niet op jouw Firebase-project) met versie 40: alle testen geslaagd; de testen die Java nodig hebben, konden op deze pc niet draaien. Oude spellen laden goed: spellen van v0.32.16 tot en met v0.37.1, van v0.38.0 en van v0.38.1 (ook met een markt die halverwege stopte). Het spel is twee keer opnieuw gebouwd: beide keren precies hetzelfde, en een derde keer verandert er niets.

**Niet door Claude getest:** hoe het voelt (het mikken met de katapult, of het minder gratis hartjes nog leuk blijft), of de reclame op
een echte telefoon nooit onder je vinger opent, de echte server (alleen een nagebootste), de Android-bouw, echte reclame en aankopen.

## Nieuw in v0.38.1: duidelijkere medailles, gloeiende Fruitsterren en een nieuwe Meesterkist

Dit zijn de dingen uit jouw test van v0.38.0 (3 december 2026). Er is **geen server-update**: de server blijft versie 39, zoals je
hem bij v0.38 klaarzette. De app wordt **versionCode 17** (v0.38.0 ging op als 16), versionName **0.38.1**. Eerst de interne test (jouw
test), daarna de gesloten test "Alpha": je gesloten testers kregen 0.38.0 nooit, dus voor hen is 0.38.1 meteen heel v0.38. Alle stappen
staan in `UITROL-STAPPEN.md` ("Wat jij moet doen bij v0.38.1", met exacte toetsen en commando's), je test in `TESTLIJST-v0.38.1.md`.

**1. De Menukaart toont medailles (in je Eetzaal, vanaf level 120).** Wat op de kaartjes van je Menukaart als sterren stond, waren
eigenlijk de medailles van dat fruit. Nu staat er een kleine medaille in de juiste kleur met het woord erbij (brons, zilver, goud of
diamant), en onder elk kaartje zonder diamant een balkje met bijvoorbeeld **"Nog 7 levels tot goud"**. Bovenaan de Menukaart staat wat
een medaille doet (je balk groeit 5% sneller en je krijgt 10% meer sap in gewone pogingen met dat fruit) en hoe je hem verdient: brons bij
10, zilver bij 25, goud bij 50 en diamant bij 100 levels die je met dat fruit uitspeelt. Overal waar "ster" van een gerecht stond,
staat nu "medaille" (ook in de Chefspecial, bij je pluimen en in de hulp). De regels en de getallen blijven precies gelijk. Op je fruitblad
staat achter je medaille nu ook wat je nog nodig hebt, bijvoorbeeld "zilver · nog 15 tot goud". "Bronsen medaille" is "bronzen medaille".

**2. Fruitsterren (vanaf level 200).** Een gekochte ster **gloeit nu geel** en is groter dan een lege ster; een lege ster is kleiner en
doffer. Op elk kaartje van je Menukaart staan dezelfde Fruitsterren als op je fruitblad.

**3. De Meesterkist staat onder de Gereedschapskist (vanaf level 200)**, als een eigen stukje in je keuken met de knop **"Open de
Meesterkist"**.

**4. Vijf nieuwe regels in de Meesterkist (jouw keuze van 3 december).** Ze geven meer sap en een kalmere keuken, alleen in je eigen
gewone pogingen vanaf level 201. De prijzen blijven: de eerste vijf stappen van een regel kosten 20.000, 25.000, 31.300, 39.100 en 48.800 sap, daarna kost elke stap
een kwart meer. Hoeveel stappen je mag kopen (5, plus één per meesterster en één per week dat je vastzit, hoogstens 40) blijft ook, maar elke
regel heeft nu zijn eigen maximum:
- **Kalme keuken** (hoogstens 40): rode lijnen 1,5% eerder, 1,5% meer tijd tussen de messen en gevaren 1% trager per niveau.
- **Meesterschil** (hoogstens 20): 5% kans per niveau op een extra schil bij de start.
- **Snelle pluk** (hoogstens 20): klontjes verschijnen 1,5% sneller per niveau.
- **Goudader** (hoogstens 30): 1% meer gouden klontjes in plaats van witte per niveau (samen hoogstens 75% goud).
- **Sapkracht** (hoogstens 40): elk klontje geeft 2% meer sap per niveau, ook op je levelbalk.

De oude regels (Vroege lijn, Kalme kok, Later drukte, Trage gevaren en Diepe adem) zijn weg. Wie toch al stappen kocht, houdt ze: ze staan
nu op de nieuwe regel op dezelfde plaats (Vroege lijn wordt Kalme keuken, Kalme kok Meesterschil, Later drukte Snelle pluk, Trage gevaren
Goudader en Diepe adem Sapkracht). Stappen boven het nieuwe maximum krijg je één keer terug in sap, tegen hun prijs. De schakelaar
**"Meesterkist tijdelijk uit"** is weg, zoals je vroeg.

Wie het kaartje "Nieuw in v0.38" al zag, ziet het niet opnieuw. Oude spellen laden gewoon; er komt geen nieuw veld bij en er gaat niets
verloren. **Werk al je toestellen tegelijk bij** naar 0.38.1.

**Wat Claude testte.** De volledige automatische test van het spel (1.823 controles) op precies de versie die je uploadt: alles geslaagd in één keer, zonder foutmeldingen op de pagina. Daarbij zitten de nieuwe controles voor de medailles, de sterren en de Meesterkist. De server op een nagebootste server (niet op jouw Firebase-project) met versie 39: alle testen geslaagd. Oude spellen laden goed: 19 gevallen van v0.32.16 tot en met v0.37.1, en 4 gevallen met een spel van v0.38.0 (met Fruitsterren, Proviand en een Meesterkist). Daarbij krijg je sap terug voor stappen boven het nieuwe maximum van een regel, één keer. Het spel is twee keer opnieuw gebouwd: beide keren precies hetzelfde, en een derde keer verandert er niets.

**Niet door Claude getest:** hoe het voelt (of de nieuwe kist genoeg helpt) en hoe de gloed van de sterren eruitziet op je eigen telefoons,
de echte server (alleen een nagebootste), de Android-bouw, echte reclame en aankopen.

## Nieuw in v0.38.0: na level 200 gaat het verder (Meesterreeks, Fruitsterren, Proviand en de Meesterkist)

Dit is de update die je op 1 december 2026 koos ("1, 2 en 3, werk het voorstel uit", en daarna alle voorgestelde antwoorden op de 15
vragen). Je had op level 200 veel sap en niets nuttigs meer om het aan te geven. Nu kun je je sap op drie nuttige manieren gebruiken, en
na level 200 gaan de levels eindeloos door. **Alles hieronder werkt alleen in je eigen gewone pogingen**: duels, toernooien, De Grote
Redding, de Jacht, het muntspelletje en de rondleiding blijven precies gelijk. **Onder level 200 verandert er niets**: een speler op
level 120 speelt precies hetzelfde spel als in v0.37.1. Eén zin is wel duidelijker: de Proefschil van de keuring "Heerlijk" zegt nu
**"Proefschil van Lisa vangt het mes!"** (met de naam van een vriend die bij je proefde) in plaats van "Lisa vangt het mes!". Zo lijkt het
niet meer alsof iemand anders je poging speelt.

Deze keer is er weer **één server-update, en die doe je eerst**: `firebase deploy --only functions,firestore,database` in de map
`C:\Users\piete\dont-slice-me\native\tourney`, daarna de controle in Chrome (de server moet `v: 39` en `mr1` zeggen). Pas dan de
app. `npm install` is niet nodig, er komt niets in `AndroidManifest.xml` en er is geen nieuw product. De app wordt **versionCode 16** (je
laatst geüploade getal plus 1: v0.37.1 ging op als 15), versionName **0.38.0**. Eerst de interne test (jouw test), dan, als jij het goed
vindt, de gesloten test. De productie van v0.38 komt pas als v0.37 in productie staat. Alle stappen staan in `UITROL-STAPPEN.md` ("Wat
jij moet doen bij v0.38", met exacte toetsen en commando's), je test in `TESTLIJST-v0.38.md`.

**1. De Meesterreeks (vanaf level 201).** Na level 200 gaan de levels door, met een nieuwe, steilere moeilijkheid: vier messen tegelijk
vanaf level 220, een tweede gevaar vanaf level 240, vijf messen vanaf level 250, steil tot level 400 en daarna elk level een heel klein
beetje moeilijker, zonder einde. Elke 10 levels krijg je een **meesterster** (eenmalig +25.000 sap). Wie al voorbij level 200
speelde, krijgt de meestersterren die hij al verdiende één keer (hoogstens 10). In het menu staat een rij **Meesterreeks** met je level
en je meestersterren; daar vind je ook de **Meesterlijst**: een vriendelijke lijst "wie komt het verst", zonder prijzen. Mag niemand je op
naam vinden, dan sta je er als "Speler".

**2. De Meesterkist (kopen vanaf level 200, werkt in levels 201 en hoger).** Vijf blijvende regels: Vroege lijn, Kalme kok, Later drukte,
Trage gevaren en Diepe adem. Elke stap maakt de Meesterreeks een klein beetje makkelijker (1%, of 0,4 of 0,2 seconden). De eerste vijf
stappen van een regel kosten 20.000, 25.000, 31.300, 39.100 en 48.800 sap (alle vijf regels tot stap 5: 821.000 sap); daarna kost elke stap een kwart meer.
Je kunt eerst 5 stappen per regel kopen; elke meesterster opent er één meer, en ook elke week dat je Meesterreeks speelt zonder een
nieuwe meesterster (hoogstens 40). Rond level 201 tot 210 voel je de kist nog nauwelijks: één stap van 1% alleen merk je niet. In
deze testversie staat op het tabblad Kist een schakelaar **"Meesterkist tijdelijk uit"**, zodat je op hetzelfde level kunt vergelijken;
in de productieversie is die weg.

**3. Fruitsterren (vanaf level 200).** Op je fruitblad geef je elk fruit dat je bezit tot vijf sterren met sap: 10.000, 20.000, 40.000, 70.000 en 110.000 sap
(250.000 sap per fruit). Elke ster geeft +4% fruitbonus voor dat fruit en maakt zijn eigenschap sterker; de vijfde ster geeft nog iets
eigens. Het werkt alleen met het fruit waarmee je speelt. Op je eindscherm staat dan "(sterren +...%)".

**4. Proviand (vanaf level 200).** Onder **Spelen** staat een rij **Proviand**. Daar neem je voor een poging hoogstens twee dingen mee:
een **Reserveschil** (een extra schil), een **Noodschild** (een knop: even schild) of een **Kokspauze** (een knop: even geen messen). Op level
200 kosten ze 5.500, 4.200 en 2.500 sap. Je betaalt pas als de poging echt begint, en wat je niet gebruikte, krijg je na de
poging terug. Neem je twee knoppen mee, dan komt de tweede pas als de eerste voorbij is.

Wie op level 200 of hoger staat, ziet bij de eerste keer één kaart **"Nieuw in v0.38"** met drie regels; je sap blijft precies wat het was.
Kopen vraagt altijd een tweede tik ("Zeker? Tik nog eens"). Sterren en Meesterkist-stappen krijg je niet terug. Het privacybeleid zegt nu dat je level
en je aantal Meesterkist-stappen vanaf level 201 in de Meesterlijst staan. **Werk al je toestellen tegelijk bij**: speel je hetzelfde
spel op twee toestellen, waarvan één nog 0.37, dan kan het oude toestel een Proviand-aankoop overschrijven.

**Wat Claude testte.** De volledige automatische test van het spel (1.795 controles) op precies de versie die je uploadt: alles geslaagd, zonder foutmeldingen op de pagina. Dat lukte in twee stukken: de eerste ronde slaagde tot en met controle 1507 en stopte bij controle 1508 (een gevaar op level 250). Die controle heeft zelf een klein foutje: soms kiest het spel toevallig de deegrol, en die komt als een snee en niet als een gevaar, zoals het hoort; de test telt dan nul gevaren. Het spel doet het daar goed. De herhaling vanaf 1508 tot het einde slaagde helemaal. Daarbij zit de nieuwe controle voor de Proefschil-zin: de zin, de Engelse vertaling, en dat de zin op het scherm blijft. De server op een nagebootste server (niet op jouw Firebase-project) met versie 39: alle testen geslaagd. Oude spellen laden goed (19 gevallen, van v0.32.16 tot en met v0.37.1, ook een spel op level 200). Het spel is twee keer opnieuw gebouwd: beide keren precies hetzelfde, en een derde keer verandert er niets.

Oude spellen laden gewoon (van v0.32.16 tot en met v0.37.1): er komen alleen nieuwe velden bij, er gaat niets verloren. **Niet door Claude
getest:** hoe het voelt en hoe vlot het loopt op je eigen telefoons, de echte server (alleen een nagebootste), de Android-bouw, echte
reclame en aankopen. Omdat er geen knop is om naar level 200 te springen, kun jij op je eigen spel (rond level 120) alleen nakijken dat er
onder level 200 niets verandert; wat na level 200 komt, zie je op de schermafbeeldingen `promo/screens/v0.38-*.png` (gemaakt met een
nagebootst spel voorbij level 200) of bij een tester die al voorbij level 200 is.

## Nieuw in v0.37.1: de bovenste rij van de Fruitmarkt blijft vrij, en aankopen kosten elke stap meer (één per keukengang)

Dit zijn de twee dingen uit jouw test van v0.37.0 (2 december 2026). Deze keer is er **geen server-update**: de server blijft
dezelfde (versie 38, met `pz1`), dus geen `firebase deploy`. `npm install` is niet nodig, er komt niets in
`AndroidManifest.xml` en er is geen nieuw product. Wel `npm run sync` (het spel is veranderd). De app werd **versionCode 15 (0.37.1)** (v0.37.0
kwam nooit in Play Console, dus ging v0.37.1 op als 15), versionName **0.37.1**. v0.37.1 vervangt v0.37.0: eerst de
interne test (jouw test), dan, als jij het goed vindt, de gesloten test met 0.37.1. Alle stappen staan in `UITROL-STAPPEN.md` ("Wat
jij moet doen bij v0.37.1", met exacte toetsen en commando's), je test in `TESTLIJST-v0.37.md` (versie 2: test 0, 24 en 25, en de
aangepaste test 12 en 14).

**1. De bovenste rij van de Fruitmarkt blijft vrij.** Had je een bonus, bijvoorbeeld een Schild, toen een nieuwe keukengang eindigde,
dan lag het kaartje van die bonus boven het kaartje van de Fruitmarkt. Samen bedekten ze de bovenste rij klanten en hun wolkjes, en
de knop "Sluiten ›" lag over het dak van de markt. Nu zijn je andere bonussen even weg zolang de markt duurt, en hun tijd staat stil
(op de markt snijdt er toch geen mes). Na de markt, als je **Speel door** tikt, staan ze er weer met precies dezelfde tijd. Ook Fever
en zure regen wachten tot na de markt.

**2. Aankopen op de Fruitmarkt kosten elke stap meer, en je koopt er hoogstens één per nieuwe keukengang** (jouw keuze "B en 2" van
2 december 2026). Een speler die al ver was, kon in v0.37.0 bijna alles in één keer kopen.
- De prijs hangt zoals voorheen af van je laatste keukengang. Op level 121 (keukengang 24) kosten de zeven aankopen nu 1.100,
  2.100, 4.300, 6.400, 9.700, 14.000 en 19.000 sap (samen 56.600; was 12.840). Een nieuwe speler betaalt in de keukengang waarin het
  kan 50, 200, 700, 1.500, 2.900, 5.800 en 14.000 sap. Wanneer iemand komt solliciteren, verandert niet (na keukengang
  2, 4, 7, 10, 13, 16 en 20).
- Na een aankoop wacht de volgende tot na je volgende nieuwe keukengang. Je ziet dan **"Volgende aankoop: na een nieuwe
  keukengang."** met de prijs die hij minstens kost. Na de markt van je volgende nieuwe keukengang kun je er weer één kopen, op het
  kaartje na de markt of in je Keuken.
- Wat je al kocht, blijft: niets wordt teruggenomen en je krijgt niets terug. Heb je alle keukengangen tot 20 al gehaald, dan kun je
  nu één ding kopen en daarna één na elke nieuwe keukengang.
- In de uitleg (het tandwiel, onderwerp Fruitmarkt) staat nu ook: "Aankopen: één per nieuwe keukengang. Elke volgende kost meer sap."

**Wat Claude testte.** de volledige automatische test van het spel op precies deze versie (1.635 controles, allemaal geslaagd in één keer, zonder herhaling), de tests van de server (op een nagebootste server, niet jouw echte project; de server is niet veranderd), het laden van oude spellen (van v0.32.16 tot en met v0.36, op level 1, 45 en 190, en spellen van v0.37.0 met aankopen op de Fruitmarkt: op level 121 met 3 van de 7 en op level 130 met alle 7; wat gekocht was, blijft, en een spel dat even terug naar 0.37.0 gaat, verliest niets), en het spel twee keer opnieuw gebouwd met precies hetzelfde resultaat.

Oude spellen laden gewoon, ook die van v0.37.0 met aankopen: er komt één veld bij dat onthoudt in welke keukengang je het laatst iets
kocht (voor een oud spel staat het op 0, dus je kunt meteen één ding kopen). Er gaat niets verloren. **Niet door Claude getest:** hoe
het voelt en hoe vlot het loopt op je eigen telefoons.

## Nieuw in v0.37.0: De Grote Redding, de Fruitmarkt, geen Mes van de dag en geen album meer, de Eetzaal als één scherm en duidelijkere munten

Dit is de update die je op 29 november koos ("A, 1, ja, verdwijnt"), met je antwoorden van 1 december (alle 23 voorstellen, de naam
Fruitmarkt, de munten, de Eetzaal als één scherm en de twee fouten die je meldde). Deze keer is er weer **één server-update, en die doe
je eerst**: `firebase deploy --only functions,firestore,database` in de map `C:\Users\piete\dont-slice-me\native\tourney` (hetzelfde
commando als bij v0.36), en daarna een **controle**: in de webversie moet de server `v: 38` en `pz1` zeggen. Pas dan de app.
`npm install` is niet nodig, er komt niets in `AndroidManifest.xml` en er is geen nieuw product. De app wordt **versionCode 15** (je
laatst geüploade getal plus 1: 15 als je v0.36 als 14 uploadde), versionName **0.37.0**. v0.37 bevat alles van v0.36 en ouder:
eerst de interne test (jouw lange test), dan, als jij het goed vindt, de gesloten test. De productie van v0.37 komt pas na die van
v0.36. Alle stappen staan in `UITROL-STAPPEN.md` ("Wat jij moet doen bij v0.37", met exacte toetsen en commando's), jouw lange test
in `TESTLIJST-v0.37.md`.

Eerlijk over wat wanneer werkt:
- **Meteen in de app:** de Fruitmarkt, de menu's zonder Mes van de dag, de prijzen van het album na een keukengang, de munten, de
  Eetzaal als één scherm en het kaartje van een vriend die proeft.
- **De Grote Redding** speel je in de app ook zonder nieuwe server. Met de nieuwe server (versie 38) controleert de server je
  score door je 20 zetten na te spelen.
- **Niet door Claude getest:** hoe het voelt met je vinger, hoe vlot het loopt op je eigen telefoons en of de tekeningen mooi
  zijn. Dat staat als eerste in je testlijst.

**1. De Grote Redding** (het vijfde evenement van het toernooi, om de vijf weken).
- Je wisselt twee fruitjes van plaats. Drie dezelfde op een rij worden **gered** en gaan naar de fruitschaal.
- Een **rode lijn** met een getal telt af; bij 0 valt het mes. Vier op een rij geeft een **Suikerklontje**, vijf op een rij een
  **Messenblok** dat een mes vangt. Een volle fruitschaal geeft één keer +300.
- Een ronde heeft 20 zetten, geen klok, kost een ticket en geen hartje, en heeft geen reclame. Je sap is je score gedeeld
  door 5 (hoogstens 1.000, met Plus 25% meer) en je krijgt +15 Fruitpas-xp.
- Elke zet wordt meteen bewaard: met **Later afmaken**, de terugknop of als de app wegvalt, ga je later verder met **Ga verder**.
- **De oefenplank** om gratis te oefenen, en **Duidelijke tegels** als je de fruitjes beter wil onderscheiden.
- In deze testversie is de week van maandag 30 november 2026 tot en met zondag 6 december 2026 de week van De Grote Redding
  (`PZ_CUT` = `2026-W49`); het volgende De Grote Redding komt op maandag 4 januari 2027. Voor de productie zet Claude de echte
  startweek, met het productiescript van v0.37 (`tools/v037/int/patch-v037-production.py`).

**2. De Fruitmarkt** (na elke nieuwe keukengang, hoogstens 60 seconden).
- Je stuurt je fruit zoals in een poging: uit de kistjes naar de kassa, voor klanten als Lepel, Kopje, Deegrol en Pan. Je verdient
  sap, gewoon in je portemonnee.
- Zeven aankopen, met sap: Kriek (vanaf keukengang 2), Fruitrek (4), Pien (7), Rieten mand (10),
  Krijtbord (13), Lien (16) en Opa Rozijn (20). Je markt krijgt onderweg een luifel en later een naambord.
- Met de knop **Sluiten ›** of in de pauze met **Fruitmarkt sluiten** stop je de markt; je krijgt wat je verdiende.
- In een gratis poging komt er geen markt: je krijgt meteen een beetje sap. Je eerste markt komt in je eerste poging met een hartje.
- Bestaande spelers krijgen hun eerste markt aan het einde van de volgende keukengang die ze nog niet haalden.
- In Vandaag > Keuken (of Eetzaal, als die open is) staat **Je Fruitmarkt** met wie er werkt en wat je als volgende kunt kopen.

**3. Het Mes van de dag is weg.**
- Spelen heeft nu **Levels · Duels · Toernooi · Seizoen**. Het **weekendspel** staat onder Seizoen (vrijdag 17:00 tot zondag 23:00).
- **Los spelletje** staat op Vandaag, met een **grote munt en het aantal munten** dat je hebt, en de zin "Je krijgt elke dag 1 gratis munt (max 3)." De knop
  zegt "Speel · 1 munt". Een prijs in euro staat alleen in de Winkel.
- Haal je je drie dagopdrachten op, dan krijg je **een Chefstempel en +500 sap** (één keer per dag, met Plus niet
  dubbel). Een open chefopdracht van het Mes van de dag wordt een cadeau.

**4. Het album is weg.**
- Wat je ermee won, houd je. Wat nog klaarlag (sap, beloningen), krijg je één keer, met een kaartje.
- De zes prijzen van het album komen nu aan het einde van keukengang 2, 4, 6, 8, 10 en 20: Opdrachtwissel, 3 reeksschilden, Sapzeef niveau 1,
  Scherper zicht niveau 1, Grotere mand niveau 1 en 1 Keukensleutel, elk met +1.500 sap. Wie een prijs al had, krijgt ze niet nog eens.
- Elke nieuwe keukengang geeft +25 Fruitpas-xp. Verzamel heeft nu **Fruit · Stempels · Trofeeën**.

**5. De Eetzaal en je vrienden.**
- De Eetzaal is **één scherm**: geen knopjes Keuken | Eetzaal meer. Van boven naar onder: je keuken met Ophalen, je gasten, de
  Weekkeuring, Je vrienden met Proef, je toestellen, Je Fruitmarkt en je brigade. Het tabblad heet Eetzaal zodra je Eetzaal open is.
- Een vriend die net zijn Eetzaal opende, staat er meteen goed bij (vroeger pas na een bezoek aan Vrienden).
- Het kaartje "... proefde je ..." komt niet meer midden in een poging en blijft staan tot je op Oké tikt.
- Het privacybeleid zegt nu "nadat je 2 hartjes verloor".

**6. Het kaartje "Nieuw in v0.37"** komt één keer bij bestaande spelers, met hoogstens 5 regels.

**7. Een oude fout bij het terughalen van je spel is hersteld.** Haalde je je spel uit de cloud terug op een telefoon waar het spel
al op stond, dan kon je in een paar zeldzame gevallen je sap kwijtraken (de fout zat er al sinds v0.26; in v0.36 ook als je net je
gratis snijplank kreeg). Nu houdt je telefoon altijd zijn eigen sap, en een nieuwe telefoon houdt het meeste van de twee. Bij het
overzetten naar een nieuwe telefoon (Overzetten, je koppelcode of je opslagcode) ging nooit iets verloren. Mist een tester toch
sap, zeg het me: de server bewaart 7 dagen lang de eerste opslag van elke dag, daarmee kan Claude het terugzetten.

**Server en privacy.** De server (SERVER_V 38) kent De Grote Redding (`pz1`): hij speelt je 20 zetten na en bewaart
alleen je score. Spelers met v0.36 of ouder blijven gewoon spelen; hun toernooi telt nog 12 weken mee. Het privacybeleid (NL en EN)
zegt dat je app je zetten, het rondenummer en je spelversie meestuurt; de melding over het Mes van de dag is eruit. In de
gegevensveiligheid komt niets nieuws (`PLAY-FORMULIEREN.md`, deel 8.5).

**Wat Claude testte.** de automatische test van het spel (ruim 1.600 controles, allemaal geslaagd op precies deze versie; bij twee bekende wisselvallige controles was één herhaling nodig), eerder ook een volledige run alsof het de week vóór De Grote Redding is, de tests van de server (op een nagebootste server, niet jouw echte project), het laden van oude spellen (van v0.32.16 tot en met v0.36, op level 1, 45 en 190, en een v0.37-spel), robots die de markt en de puzzel speelden, en schermafbeeldingen in het Nederlands en het Engels op een gewoon en een klein scherm.

Oude spellen laden gewoon. Er gaat niets verloren: je level, balk, sap, hartjes, fruit, bonussen, sleutels, stempels, munten,
trofeeën en tickets blijven, en ook wat je met het album won. Het enige dat vanzelf gebeurt: wat in het album nog klaarlag, krijg je
één keer.

## Nieuw in v0.36.0: keukengangen, uitleg met filmpjes, een keuken die meegroeit, sterren in de tussenspellen, willekeurige duels met een trofee, uitdagingen tijdens het spelen en nieuwe reclameregels

Dit is de grote update die je op 29 november koos (en met je antwoorden van 30 november en 1 december). Deze keer is er **één
server-update, en die doe je eerst**: één keer `firebase deploy --only functions,firestore,database` in de map `native\tourney`.
Daarmee gaan ook de regels en de indexen mee (de opruimregels die er al waren, blijven, en er komt er één bij voor de wachtrij van
het willekeurig duel). Pas daarna de app: de nieuwe app heeft de nieuwe server nodig, de apps 0.33.x van je testers blijven werken.
`npm install` is niet nodig en er komt niets in `AndroidManifest.xml`. De app wordt **versionCode 14** (je laatst geüploade getal
plus 1: 14 als je v0.33.3 als 13 uploadde), versionName **0.36.0**. v0.36 bevat alles van v0.33.3 en ouder: je uploadt alleen deze
versie, eerst in de interne test en dan in de gesloten test. Werk **allebei je telefoons** (S26+ en OnePlus 5) bij naar 0.36.0.
Alle stappen staan in `UITROL-STAPPEN.md` ("Wat jij moet doen bij v0.36"), jouw lange test in `TESTLIJST-v0.36.md`.

Eerlijk over wat wanneer werkt:
- **Meteen in de app:** keukengangen, uitleg, rustigere schermen, de keuken, het Rad, de tussenspellen, de reclameregels en de
  goudklontjes.
- **Pas na de `firebase deploy`:** het willekeurig duel tegen echte spelers (zonder nieuwe server speel je een oefenduel tegen een
  bot), de beloningen die de server telt, de trofeeën, uitdagingen tijdens het spelen en vriendschapsverzoeken die meteen komen.
- **Niet door Claude getest:** hoe het voelt met je vinger, hoe vlot het loopt op je eigen telefoons en of de tekeningen mooi
  zijn. Dat staat als eerste in je testlijst.

**1. Keukengangen.** Elke 5 levels is een **keukengang** (Eerste keukengang = level 1 tot 5, Keukengang 38 = level 186 tot 190).
- Aan het einde krijg je **20 keer het level in sap** (100 na level 5, 3.800 na level 190), één keer per keukengang.
- Er komt een kaartje met wat je krijgt en wat er nieuw is, zoals een nieuw fruit en wat het beter doet dan jouw fruit.
- Je kiest **Speel door** of **Stop hier · je hartje komt terug**.
- In de 3 gratis pogingen komt er alleen een korte melding, zonder stop.
- Stoppen via de pauze of het huisje heet nu **Gestopt** en betaalt je bonussen, zoals na een snee.
- "Keukenbonus" heet nu **blijvende bonus**. Bij Spelen staat een kaartje met je keukengang, 5 bolletjes en je volgend doel.
- Het fruitscherm toont je fruit in groepen (Jouw fruit, Te koop, Volgend fruit); fruit van later is een schaduw met zijn level.
- De messen zijn sneller van level 4 tot 59 en het eerste gevaar komt na 8 seconden. Wie op zijn hoogste level 3 keer na elkaar binnen
  15 seconden gesneden wordt, krijgt stil rustigere pogingen, tot een poging weer 30 seconden duurt.

**2. Uitleg.**
- Een **rondleiding** langs de tabbladen (de Winkel licht nooit op). Nieuwe spelers krijgen ze aangeboden na poging 1 en 3,
  bestaande spelers één keer met het kaartje "Wat is er nieuw?". Altijd terug te vinden achter het tandwiel.
- De eerste keer dat je level 10, 20 ... 140 haalt, pauzeert het spel voor een **kaartje met een filmpje** in 3 stukjes: wat het
  gevaar doet, hoe je het ontwijkt en hoe het je snijdt (met je eigen fruit). Daarna komt dat gevaar met een langere waarschuwing.
- Achter het tandwiel staan alle 14 **Keukengevaren** met hun filmpje.
- Na poging 1 tot 15 een tip, en altijd een rij **"Kost geen hartje"** met wat gratis kan.

**3. Rustigere schermen.** Lijstjes in plaats van lappen tekst. Het eindscherm heeft één grote knop ("Nieuwe poging op level N")
en een kassabonnetje "Deze poging". Op een kleine telefoon staat de grote knop meteen in beeld. De **Kandijklontjes** heten nu
**Goudklontjes** en zien er goud uit; de bonus heet **Goudoog**, de storm **Goudregen**.

**4. Je keuken groeit mee.**
- Een volle keuken maakt op level 1 evenveel sap als vroeger en op level 100 en hoger het dubbele (666 in plaats van 333 per uur).
  Ze bewaart tot 3 uur langer. De **Eetzaal** blijft zoals hij was.
- Nieuwe spelers krijgen de keuken stap voor stap: na level 5 een gratis Snijplank, na 10 de oven, na 20 de koelkast, na 30 de
  vitrine en de Gereedschapskist. Wie al level 5 had of een toestel kocht, houdt alles open.
- Elk toestel doet iets voor je pogingen: de **oven** bakt startboosts, de **koelkast** geeft vanaf niveau 3 elke dag een hartje,
  de **vitrine** laat je elke week (op niveau 5 elke dag) gratis een fruit van jouw level proberen.
- Soms ligt er een **cadeautje** op een toestel: sap of een hartje. Hoe meer toestellen, hoe vaker.
- De keuken is een bewegend tafereel geworden (lampen, stoom, een sapkan die vol loopt).
- Het sap van het **Rad** groeit mee in dezelfde stappen als de prijs van een hartje (vanaf level 151: 1.700 tot 8.300).

**5. Tussenspellen.** Sterren voor alle zes: 1 ster bij het doel, 2 bij anderhalf keer, 3 bij het dubbele. Een ster op je
hoogste level geeft altijd 15% van je levelbalk. Elk spel onthoudt je record. Vanaf level 61 en 121 worden de spellen sneller of
korter. Kersen plukken is nu **Rijpe kersen** (met de merel), de Spiegelkeuken is nu **Pannenkoeken**. Elk nieuw spel begint met
een kaartje met een filmpje; het spel staat stil tot je tikt. Bewaarde Spiegelkeuken-lampionnen worden Pannenkoeken-lampionnen.

**6. Duels.**
- Geen schimduels en geen 5/5 meer. Duelleren mag **onbeperkt**.
- **Willekeurig duel**: Spelen > Duels > **Zoek een tegenstander**. Je speelt tegen iemand die op hetzelfde moment wil duelleren.
  Vindt het spel na 3 minuten niemand (of tik je **Speel nu tegen een bot**), dan speel je een oefenduel tegen een bot.
- De eerste **5 beloningen per dag** geven sap volgens jouw level (winst 4 keer het sap van een level, minstens 250; tegen een bot
  2,5 keer, minstens 150). Je eerste echte winst van de dag geeft ook een hartje. Duels met vrienden geven geen sap.
- **Extra rondje!** na een live duel, met wat de ander doet.
- **Rivalentrofee**: win 5 live duels tegen dezelfde speler en je krijgt zijn trofee. Trofeeën geven **Trofeesleutels**: elke
  sleutel is je volgende blijvende bonus meteen (sleutel 1 vanaf level 10, sleutel 2 vanaf level 20, enzovoort).
- Je **dueltickets** worden één keer sap (per ticket het sap van een level, minstens 150), en je ziet dat op een kaartje. Een vol
  album geeft voortaan 1.500 sap.
- **Een vriend daagt je uit terwijl je speelt** (jouw keuze 1A): je gewone poging pauzeert en je krijgt de vraag met **Ga naar
  duel**, **Nee, nu niet** en **Negeer vandaag**. Na het duel tik je **Terug naar je spel**: je speelt verder waar je was, zonder
  een hartje te verliezen. In het Mes van de dag, De Chef, het toernooi en het weekendspel komt de vraag na je ronde.

**7. Vrienden.** Bovenaan Vrienden staat de **Vriendenstand** (jij en je vrienden op level), bij Spelen een regel over je plaats.
Haal je een vriend in, dan krijg je "Je haalde ... in!" en die vriend "... haalde je in!". Een **vriendschapsverzoek komt meteen**,
waar je ook bent; tijdens een poging pas na het eindscherm. In de Eetzaal: pluimen van de keuring van Chef Ada, applaus en vanaf
level 120 een vliegende pluim.

**8. Hartjes en reclame.**
- De eerste **3 pogingen** van een nieuwe speler zijn gratis en zonder reclame. De eerste korte reclame komt na poging 3.
- Daarna een korte reclame na **elke 2 verloren hartjes** (jouw keuze van 1 december; één getal in de code, terug naar 1 kan
  altijd) en na een keukengang, met **minstens 3 minuten** ertussen (ook na een filmpje dat je zelf koos). Het eindscherm zegt het
  vooraf.
- In de testversie komt de reclame van een keukengang als je het kaartje verlaat (zoals je koos). In de productieversie komt ze
  aan het einde van de poging (jouw antwoord B op vraag 3).
- Nooit reclame met Plus of Reclamevrij, in duels, het toernooi, het Mes van de dag, De Chef, het weekendspel, de bonusrun, of na
  een Pech-hartje.
- **Pech-hartje**: gesneden binnen 8 seconden op je hoogste level? Je hartje komt terug, hoogstens 3 keer per dag.
- **Filmpjes**: 3 per dag voor een hartje en 2 per dag voor Verder, elk met een eigen teller.
- **Voorraad**: gewonnen hartjes boven 2 keer je maximum worden sap, zoveel als een hartje kost in je prijsronde. Met **Plus** en
  van de **betaalde Fruitpas** blijven het altijd hartjes. Gekochte hartjes blijven altijd hartjes.

**Server en privacy.** De server (SERVER_V 37) koppelt spelers die tegelijk een willekeurig duel zoeken, telt de 5 beloningen per
dag zelf, deelt de trofeeën uit en stuurt een seintje zonder inhoud als een vriend je uitdaagt of een vriendschapsverzoek stuurt.
"Nee, nu niet" en "Negeer vandaag" werken ook op de server. Het privacybeleid (NL en EN) kreeg punt **6d** (willekeurig duel) en
een paar zinnen over trofeeën, het seintje en de reclame; de datum bovenaan zegt spelversie 0.36.0. De link blijft dezelfde. In de
gegevensveiligheid komt niets nieuws (`PLAY-FORMULIEREN.md`, deel 8.4). Op stats.html telt de reclame van een keukengang bij
"Na een keukengang (tussenreclame) en anders".

**Wat Claude testte.** De automatische test van het spel heeft 1369 controles. Op precies de versie die je uploadt, liep de grote
test op 1 december in één keer door: alle 1369 geslaagd, zonder fouten op de pagina. De server slaagde voor al zijn testen
op een testserver (niet op jouw project), ook die van de oude apps. Oude spellen van v0.32.16, v0.33.0, v0.33.1, v0.33.2 en v0.33.3
laden, en spellen op level 1, 45 en 190 krijgen wat ze moeten krijgen. Twee browsers speelden samen een willekeurig duel. Bots
speelden het spel, en het liep op de computer even vlot als v0.33.3.

**Wat je al beslist hebt (zo gebouwd):** alles van 29 november (T1 tot T14 met je extra's, de 5 korte keuzes: Keukengang, hartje
terug ja, 20 keer het level, altijd 15%, rondleiding aanbieden ja); de reclame (1B: hartjesfilmpje 3 per dag en Verder 2 per dag
apart; geen reclame in de eerste 3 pogingen; minstens 3 minuten ertussen); de duels zonder 5/5 en zonder schimduels, de
duelbeloningen volgens je level en de Rivalentrofee; uitdagingen tijdens het spelen en vriendschapsverzoeken die meteen komen; de
namen Keukengang en Goudklontjes; je 31 antwoorden van 30 november (alles zoals voorgesteld, behalve 31B: de voorraad van hartjes);
met Plus en de betaalde Fruitpas blijven het hartjes; een reclame per 2 verloren hartjes (1 december).

**Kan nog aangepast worden na jouw test** (zo staat het nu; zeg het als je iets anders wilt):
- De keukengangprijs (20 keer het level) verdubbelt ongeveer het sap dat je tot level 70 met spelen verdient. Kan kleiner.
- Een reclame per 2 verloren hartjes. Kan terug naar 1.
- De sterren van Suikerstorm en Goudkoorts: een bot die gewoon heen en weer zwaait, haalde soms een ster. Kan moeilijker.
- Hoogstens één kaartje na een poging. Kan 2 of alles na elkaar.
- De duelbeloningen op hoog level (oefenduels tegen een bot zijn de grootste bron). Kan kleiner.
- De keuken boven level 100 blijft op 666 sap per uur. Kan elk level iets meer.

Oude spellen laden gewoon. Er gaat niets verloren: je level, balk, sap, hartjes (ook boven je maximum), fruit, bonussen, sleutels,
stempels en album blijven. Het enige dat verandert: je dueltickets worden één keer sap. Je krijgt geen prijs voor keukengangen die
je al voorbij was. Keukengevaren tot jouw level tellen als gezien. Open je een spel van 0.36 op een telefoon met 0.33.3, dan blijft
bijna alles bewaard: de oude app kent de nieuwe dingen niet, en een Pannenkoeken-lampion kan er verdwijnen.

## Nieuw in v0.33.3: de vier fouten van je testers en de reclameteller

Deze keer is er **één server-update**: één keer `firebase deploy --only functions` in de map `native\tourney` (alleen voor de
reclameteller). De volgorde is vrij: een app op de oude server bewaart de aantallen en stuurt ze zodra de server bijgewerkt is. Doe hem
het liefst eerst. Je zet ook **één keer** een regel in `AndroidManifest.xml` (voor tablets en computers). `npm install` is niet nodig.
De app wordt **versionCode 13**, versionName **0.33.3**. v0.33.3 bevat alles van v0.33.2 en ouder: je uploadt alleen deze versie,
eerst in de interne test en dan in de gesloten test. Werk **allebei je telefoons** (S26+ en OnePlus 5) bij naar 0.33.3. Alle stappen
staan in `UITROL-STAPPEN.md` ("Wat jij moet doen bij v0.33.3"), de tests in `TESTLIJST-v0.33.3.md`.

Eerlijk over wat wanneer werkt:
- **Meteen, zonder iets extra:** de vier herstelde fouten hieronder.
- **Pas na de `firebase deploy`:** de reclameteller op stats.html. Tot dan bewaart de app de aantallen op de telefoon.
- **Pas na de regel in `AndroidManifest.xml` en de upload van 0.33.3:** de app op tablets en Chromebooks, en de waarschuwing van Play
  Console verdwijnt.

**1. Je handpalm pakt het fruit niet meer af.** Wat er misging: een tester sleepte het fruit naar de hoek van de balk "Krimp" en het
fruit vloog naar rechtsonder. De balk was niet de oorzaak: zijn handpalm (of de muis van zijn duim) raakte rechtsonder het scherm, en
het spel gaf het fruit dan aan die tweede aanraking. Wat er nu gebeurt:
- De vinger die stuurt, houdt het fruit. Een tweede vinger die het scherm raakt, wacht.
- Een tweede vinger neemt pas over als hij zelf een stuk beweegt terwijl de eerste vinger even stil ligt. Zo kan je nog altijd met twee
  duimen spelen.
- Een aanraking aan de rand (links, rechts of onderaan, waar je handpalm ligt) neemt het fruit nooit over terwijl je duim stuurt, ook
  niet als je duim zelf helemaal links of onderaan stuurt.
- Til je je duim op, dan blijft het fruit staan waar het is; het springt niet naar je handpalm.
- Raak je daarna eerst met je handpalm het scherm, dan stuurt je handpalm: de eerste aanraking stuurt altijd, zoals vroeger.
- In "Jij bent het mes" blijft alles zoals in v0.33.2.

**2. Niets wat je moet pakken, zit nog achter een balk.** Wat er misging: een bonus (Magneet) en een minigame (Kersen plukken) stonden
bovenaan onder elkaar en de kersen hingen erachter. Nu beginnen de kersen, klontjes en bonussen van een minigame onder de balken, en
schuiven ze mee naar onderen als er een balk bijkomt. Wat toch onder een balk ligt (een klontje, een bonus, een ster van de Stervrucht,
een bananenschil), zie je erbovenop. Zit je fruit onder een balk, dan wordt die balk doorzichtig. In een live duel blijven de dingen op
dezelfde plek als bij je vriend (beide telefoons zien hetzelfde).

**3. Lange teksten passen in hun balk.** Wat er misging: de uitleg van Honingpot ("Alles staat stil en de klontjes drijven naar je
toe.") liep op een smalle telefoon buiten zijn balk. Nu gaat een te lange tekst naar een tweede regel en wordt de balk iets hoger, voor
elke balk (bonussen, je keuken, minigames), in het Nederlands en het Engels, op smalle en brede telefoons. Teksten die al pasten,
blijven precies zoals ze waren.

**4. De Android-knoppen op een eigen strook.** Wat er misging: de drie Android-knoppen lagen over de onderkant van het speelveld, en
spelers raakten ze per ongeluk als ze onderaan sap of een bonus pakten. Nu:
- In de app eindigt het speelveld **boven** de Android-knoppen en begint het **onder** de klok bovenaan. Die twee stroken zijn effen
  donker, in de kleur van de rand van het spel.
- Het fruit, de klontjes, de bonussen, de dingen van een minigame en de veilige plekken komen er nooit in.
- Vlak boven de onderste strook zweeft het fruit iets minder hoog boven je vinger (45 in plaats van 75), zodat je de laagste klontjes
  haalt zonder de knoppen te raken. Het fruit blijft altijd boven je vinger.
- De klok, de batterij en de Android-knoppen zijn licht op de donkere stroken, ook als je telefoon in de lichte modus staat.
- Ook in de menu's staan boven en onder zulke effen stroken, en de vensters die van onderen komen (zoals het tandwiel) stoppen boven de
  onderste strook.
- Op een computer en in de browser van een Android-telefoon verandert niets. Speel je de webversie op een iPhone, dan krijg je daar ook
  een donkere strook onderaan.

**De reclameteller (jouw "ja" van 29 november).** Tijdens de gesloten test toont de app de testreclame van Google, en die telt AdMob
niet. Daarom telt de app nu zelf hoeveel reclame ze echt toonde. Op je pagina stats.html zie je een vakje **Reclame** (vandaag:
filmpjes, hoeveel daarvan volledig bekeken, tussenreclames en hoe vaak er geen reclame klaarstond), een grafiek van 30 dagen, twee
kolommen in de tabel Per dag en een tabel **Reclame per plek (30 dagen)** met gewone namen zoals "Extra hartje bij 0 hartjes". De
server telt alleen totalen per dag, nooit per speler. De webversie telt niet mee (die toont geen echte reclame), en wie Reclamevrij of
Plus heeft, krijgt geen reclame. De app stuurt de aantallen hoogstens om de paar minuten. Meer uitleg: `STAPPEN-telling.md`, "Reclame
(vanaf v0.33.3)".

**Tablets en computers.** Play Console waarschuwde dat de app door het staande scherm niet op tablets en computers te zien is. Met één
regel in `AndroidManifest.xml` mag het toch; het spel blijft staand, in het midden van een breed scherm. `npm run sync` zegt nu of de
regel er staat: `large screens (screen.portrait optional): ON`. De stappen staan in `UITROL-STAPPEN.md` en `native/README.md`
("Tablets en computers").

**Gegevensveiligheid.** In je formulier ontbrak de rij **Zoekgeschiedenis in de app** (zoeken op spelersnaam bij Vrienden). De stappen
om ze toe te voegen staan in `UITROL-STAPPEN.md` (deel 5 van v0.33.3) en `PLAY-FORMULIEREN.md` (deel 8.3). De reclameteller verandert
niets aan het formulier.

**Privacy.** Het privacybeleid (Nederlands en Engels) zegt in punt 11 in één zin dat de app hoeveel reclame ze toonde naar onze server
stuurt, die er alleen dagtotalen van maakt. Bovenaan staat "Laatst bijgewerkt: 30 november 2026 (spelversie 0.33.3, Android-app op
Google Play)". De link naar het privacybeleid blijft dezelfde.

**Kleine verbeteringen na de controles.** Controleurs keken alles na en speelden het spel zoals een tester; wat zeker fout was, is
hersteld en opnieuw getest. Een handpalm aan de rand neemt het fruit nooit over terwijl je duim stuurt (ook niet als je duim helemaal
links of onderaan stuurt); "Jij bent het mes" werkt weer zoals in v0.33.2; de effen stroken staan nu ook in de menu's; de vensters die
van onderen komen, stoppen boven de onderste strook. Een paar controles in de automatische test hingen af van de datum van vandaag; dat is
hersteld (de test zelf controleert nog precies hetzelfde).

**Wat je al beslist hebt (zo gebouwd):** de reclameteller in v0.33.3 (29 november); alle vier de fouten van je testers hersteld; de
Android-knoppen op een eigen strook; v0.33.3 komt eerst in de gesloten test, de grotere v0.36 bouwt daar later op verder.

**Kan nog aangepast worden na jouw test** (zo staat het nu; zeg het als je iets anders wilt):

- Een tweede vinger neemt het fruit pas over als hij zelf een stuk beweegt terwijl de eerste vinger even stil ligt. Kan sneller of
  trager.
- Een duim die aan de rand neerkomt terwijl een lagere of al bewogen vinger stuurt, wacht tot die vinger loslaat. Kan anders.
- Zonder sturende vinger stuurt de eerste aanraking, ook een handpalm (anders kan je niet "opnieuw neerzetten" met je duim). Kan anders.
- Een balk waar je fruit onder zit, wordt doorzichtig. Kan ook: kleinere balken, of balken aan de zijkant.
- Een klontje of een ster bovenop een balk kan een stukje van de tekst bedekken. Kan anders.
- Onder de grote balk "LEVEL ..." en de baasbalk worden klontjes niet bovenop getekend (zoals in v0.33.2). Kan anders.
- Vlak boven de onderste strook zweeft het fruit 45 in plaats van 75 boven je vinger. Kan ook overal 75, met de laagste klontjes iets
  hoger.
- De app mag op tablets en Chromebooks (staand, in het midden). Kan ook alleen op telefoons.
- Een speler zonder spelersnaam stuurt geen reclameaantallen tot hij een naam kiest (zoals alles wat met de server praat).
- De aantallen tellen op de dag dat de server ze krijgt (meestal een paar minuten na de reclame).
- "Getoond in de app" telt een reclame die Google begon te tonen, ook als die daarna misliep (zelden). Kan ook "gestart" heten.

Oude spellen laden gewoon: die van v0.32.16, v0.33.0, v0.33.1 en v0.33.2. Er is niets nieuws in je bewaarde spel; de reclameteller
bewaart zijn aantallen apart op de telefoon (niet in je spel) en wist ze zodra de server ze kreeg. Open je een spel van 0.33.3 op een
telefoon met 0.33.2, dan blijft alles bewaard.

## Nieuw in v0.33.2: Duels onder Spelen, de bonusrun telt alleen voor het toernooi, geen reclame op Ander fruit bij 0 hartjes, de Weekkeuring, alle meldingen en het live duel na "Nog een keer"

Deze keer is er **één server-update**: één keer `firebase deploy` in de map `native\tourney` (de server, de regel voor het proeven,
de meldingen en de herstelling van het live duel). Doe die **als eerste**: de oude app (0.33.1) werkt gewoon met de nieuwe server,
en de nieuwe app ook met de oude server (dan zonder proeven en zonder vriendmeldingen, en het live duel wacht dan langer: zie "Het
live duel na Nog een keer" hieronder). Voor de meldingen in de app haal je één keer het bestand
`google-services.json` uit de Firebase-console en zet je het in `native\android\app`. Typ daarna in de map `native` eerst
`npm install` (er is een nieuwe meldingsmodule) en dan `npm run sync`. De app wordt **versionCode 12**, versionName **0.33.2**.
v0.33.2 bevat alles van v0.33.1 en ouder: je uploadt alleen deze versie. Werk **allebei je telefoons** (S26+ en OnePlus 5) bij
naar 0.33.2: proeven en meldingen tussen de twee telefoons werken alleen als beide de nieuwe versie hebben. Alle stappen staan in
`UITROL-STAPPEN.md` ("Wat jij moet doen bij v0.33.2"), de tests in `TESTLIJST-v0.33.2.md`.

Eerlijk over wat wanneer werkt:
- **Meteen, zonder iets extra:** Duels onder Spelen, de bonusrun, geen reclame op Ander fruit bij 0 hartjes, de borden en het
  oordeel van de Weekkeuring in je eigen Eetzaal, en live beeld in het live duel, ook na "Nog een keer" (met de oude server wacht
  het spel na **Klaar** wel 4 tot 10 seconden).
- **Pas na de `firebase deploy`:** proeven bij een vriend, de borden van je vrienden in je keuken, alle meldingen van vrienden en
  de knop "Geen meldingen over ...". Zonder de nieuwe server staat bij elke vriend in je keuken "Nog geen eetzaal" en is er geen
  knop "Proef bij ...". Ook het live duel op volle snelheid komt pas met de nieuwe server: na **Klaar** start het duel dan meestal
  binnen 1 seconde, en na een duel waarin jullie allebei de app afsloten, kan je meteen opnieuw uitnodigen. Mislukt de deploy, dan
  werkt de app toch, maar wacht die eerste uitnodiging een paar minuten (een kaart in de game zegt waarom).
- **Pas met `google-services.json` in de app:** alle meldingen van vrienden op je telefoon (ook de live-duel-uitnodigingen) en de
  keuze "Alleen vrienden". Zonder dat bestand crasht er niets: Instellingen › Meldingen toont dan alleen Alle en Uit, en na Alle
  staat er "Vriendmeldingen werken nog niet in deze versie van de app."
- **Pas na `npm install` en `npm run sync`:** de herinneringen die je telefoon zelf inplant (hartjes, keuken, toernooi, Fruitpas).
  Die hebben het Firebase-bestand niet nodig.

**Duels staat nu onder Spelen (jouw keuze A).** Onderaan tik je op **Spelen**; bovenaan staan nu **Levels · Dagmes · Duels ·
Toernooi · Seizoen**. Onder **Vrienden** staan **Vrienden** en **Rivalen**. Alles wat naar de duels gaat, gaat nu naar Spelen ›
Duels: de regels onder "Nu te doen" ("Lotte daagt je uit / Spelen · Duels"), de regel "Duels spelen / Spelen › Duels" bij Dagmes,
de Hulp ("Duels (onder Spelen › Duels)"), de kaartjes en de meldingen. Het kaartje van een vriend onder Vrienden houdt de knoppen
**Live duel** en **Uitdaging (24 u)**. De knop **Daag een vriend uit · naar Vrienden** onder "Live duel" brengt je nog altijd naar
je vriendenlijst; met de terugknop kom je weer bij Spelen › Duels. De vijf knoppen passen helemaal op een kleine en een grote
telefoon, in het Nederlands en het Engels (de letters van die vijf knoppen zijn iets kleiner). Het teller-bolletje "5/5" van de
duels staat nu op elk scherm van Spelen. Je bewaarde spel verandert er niet door.

**De bonusrun van de Jacht op de Gouden Vork (jouw keuze A).** De bonusrun telt nu **alleen voor het toernooi** (je gouden
vorken). Je level, je sap, je stempels, je opdrachten, de Fruitpas, je records, je rivalen, de gasten van je Eetzaal en de borden
van de Weekkeuring veranderen er niet door. Dat staat er ook: in de uitleg bij Toernooi ("Een bonusrun telt alleen voor het
toernooi (de vorken): niet voor je levels, sap, stempels of opdrachten.") en op het eindscherm ("Bonusrun: telt alleen voor het
toernooi, niet voor je levels."). Op dat eindscherm staat nu **Nog een bonusrun · 1 ticket (nog N)**: dat gebruikt een ticket en
start meteen een nieuwe bonusrun, zonder hartje. Heb je geen tickets meer, of is de Jacht-week voorbij, dan staat er **Terug naar
Toernooi**. Vroeger startte **Opnieuw** daar een gewone poging die een hartje kostte; dat kan niet meer. Een gewone poging start
je via Spelen. De terugknop op het eindscherm en **Stoppen** in de pauze brengen je naar Spelen › Toernooi. Bij een suikerklontje
staat in de bonusrun "+3" in plaats van "+3 sap", want sap krijg je daar niet. In de bonusrun is er **geen knop Verder** met een
filmpje meer (jouw keuze van 18 november): je 2 filmpjes van de dag blijven voor je gewone pogingen, en een gewone poging heeft
**Verder** zoals altijd. Bij een nieuwe stap of een nieuw level komt er in de bonusrun ook **geen grote balk "LEVEL 123!"** meer
(jouw keuze); de gouden vorken ("+1 gouden vork (N)") en de regel bovenaan blijven. Je eerste poging van de dag met dubbel sap
blijft bewaard voor je volgende gewone poging.

**Geen reclame meer op "Ander fruit" bij 0 hartjes.** Jouw beslissing: tik je op het eindscherm van je laatste hartje op **Ander
fruit**, dan ga je meteen naar je fruit, zonder gewone reclame (die komt ook later niet alsnog). Hetzelfde voor **Fruit kopen**.
Met hartjes over blijft alles zoals het was. De oplossing van v0.33.1 voor de dubbele reclame (**Opnieuw** bij 0 hartjes en het
filmpje om je sap te verdubbelen) blijft.

**Keuken, stap 3: De Weekkeuring (jouw keuze 5A, het gastenboek weg).** In je Eetzaal staat een kaart **Weekkeuring**. Je
verzamelt **borden**:
- elke gast die je serveert: 1 bord;
- elke bestelling van de chef ("Bestellingen van deze week"): 1 bord, en als je alle drie haalt nog 1 extra;
- de Chefspecial (vanaf de rang Chef): 2 borden;
- elke vriend die bij jou komt proeven: 1 bord (hoogstens 2 dagen aan gasten per week).

Telt een bord mee, dan zie je dat nu ook (jouw keuze van 18 november): bij een geserveerde gast bijvoorbeeld
"Tafel 1 geserveerd: Bananenbrood · +1 bord", op het kaartje van een bestelling "+1 bord" (bij de laatste van de drie
"+2 borden"), bij de Chefspecial "+2 borden", en alles samen bij **Ontvang alles**. In het Engels staat er "+1 plate". Telt een
bord niet mee, dan staat er niets bij.

De teller begint elke maandag om 8 uur 's ochtends weer bij 0 (in de zomer om 9 uur; de server rekent met 07:00 UTC). Je geeft
borden nooit uit en ze zijn nergens te koop. Op maandag keurt **Chef Ada** je zaal met een stempel van ongeveer 2 seconden (tikken
slaat over), daarna volgt een kaartje. Het oordeel werkt **de hele volgende week, alleen in je gewone pogingen**:

| Oordeel | Doel | Bij 3 / 4 / 5 gasten per dag | Wat je de volgende week krijgt |
|---|---|---|---|
| **Lekker** | 3 dagen aan gasten | 9 / 12 / 15 borden | **Proeverssap**: elk klontje geeft 10% extra sap in je spaarpot (de Sapverdubbelaar en Plus tellen er niet op, je balk gaat niet sneller). In de afrekening staat een eigen regel, bijvoorbeeld "Proeverssap +10%: +1.240 sap". |
| **Heerlijk** | 5 dagen | 15 / 20 / 25 borden | Proeverssap plus **Proefschil**: een extra schil vangt de eerste snee op ("Proefschil van Lisa vangt het mes!" met de naam van een vriend die deze of vorige week bij je proefde, anders "Proefschil!"). Geen citroenregen, geen kokosmelk, geen pitten; na "Verder" komt hij niet terug. |
| **Verrukkelijk** | 7 dagen | 21 / 28 / 35 borden | Alle drie: ook **Lange smaak**, bonusvoorwerpen duren 25% langer ("Lange smaak +25%"). |

Heb je een oordeel, dan staat bij de start van een gewone poging bijvoorbeeld "Keuring: Heerlijk ✓". Het werkt **nooit** in duels,
het live duel, Sapstorm, De Lange Nacht, de Estafette, de Jacht-bonusrun, het Mes van de dag, De Chef, de weekendspellen, het
testparcours en de minispellen. Als Commis, Chef de partie en Souschef krijg je 3 gasten per dag (doelen 9, 15 en 21), als Chef en
Chef-kok 4, als Sterrenchef 5. Je **eerste week** (gerekend vanaf je eerste gewone poging of je eerste bezoek aan de Eetzaal met
0.33.2) telt naar rato van de dagen die nog over zijn: dan staan er lagere doelen op de kaart (op woensdagavond 7, 11 en 15, op
donderdag 6, 9 en 12).

**Proeven.** Onder je keuken staat nu **Je vrienden**: een hulplijst, zonder volgorde op score, zonder kroon en zonder nummers.
Bovenaan staan de vrienden bij wie je vandaag nog kunt proeven ("Tom · 13/15 borden" met de knop **Proef bij Tom**). In de
Eetzaal van een vriend tik je op een gerecht: jullie krijgen allebei **2 pluimen** en je vriend krijgt **1 bord**. Die vriend
krijgt een kaartje van het spel, bijvoorbeeld "Lisa proefde je Kiwismoothie" met "+1 bord, nog 2 tot Heerlijk." De server telt
het, zoals de fooi: één keer per vriend per dag; hoogstens 3 keer per dag proeven; hoogstens 5 proevers per dag en 12 per week
krijgen; alleen vrienden van vóór die week; geen nieuw account (minstens 7 dagen oud en 3 speeldagen in de laatste 14);
geblokkeerde spelers tellen niet. De fooi (50 sap) blijft. **Keuken van de week** met de kroon is weg. Het gastenboek, de kroon
van Zaak van de week en je rang bij duels waren nooit gebouwd, dus daar viel niets weg te halen.

**Alle meldingen (jouw keuzes 1A, 2A, 3A, 4A, 5A, 6A en 7B).**
- **1A, de kaart.** Het spel vraagt het nooit bij het opstarten en nooit op je eerste speeldag, maar met een eigen kaart op een
  goed moment (na een nieuwe vriend, een live duel of een uitdaging van 24 uur): **"Mogen we je een seintje geven?"** met **Alle
  meldingen**, **Alleen vrienden** en **Niet nu**. Pas na Alle of Alleen vrienden vraagt Android zelf toestemming. Na "Niet nu"
  komt de kaart ten vroegste na 14 dagen terug, hoogstens 3 keer in totaal. Het spel werkt gewoon verder, ook zonder meldingen.
- **2A, het vakje.** Boven de knoppen staat **"Laat mijn vrienden ook weten wanneer ik ga spelen"**. Het staat standaard uit en
  het spel onthoudt het ook als je "Niet nu" kiest. Staat "Vrienden zien dat ik online ben" uit, dan krijgt niemand een melding
  over jou.
- **3A, een echte pop-up** voor vriendmeldingen (het kanaal "Vrienden" in Android): "Lotte speelt nu" ("Daag Lotte uit voor een
  live duel!"), "Lotte daagt je uit (24 uur)" ("Klop de score binnen 24 uur.") en "Lotte wil je vriend worden". "Lotte speelt
  nu" komt alleen als Lotte minstens 3 uur niet speelde, nooit terwijl je zelf speelt, en vervalt na 10 minuten. Meer vrienden
  binnen 15 minuten worden één melding. De live-duel-uitnodigingen van vroeger komen nu ook in de app (kanaal "Live duels").
- **4A, stille uren:** van 21:00 tot 08:00 op de klok van wie de melding krijgt, voor alles. Een melding in de stille uren vervalt;
  ze komt 's ochtends niet alsnog. (Zoals vroeger is er één uitzondering: "Lotte zit in de lobby!" van een live duel dat je zelf
  startte of aannam.)
- **5A:** geen herinnering voor je dagreeks.
- **6A, grenzen:** "vriend speelt nu" hoogstens 1 keer per dag over dezelfde vriend en 2 keer per dag in totaal; herinneringen van
  het spel hoogstens 1 per dag; alles samen hoogstens 3 per dag (met Alle meldingen in de app hoogstens 2 van vrienden en 1
  herinnering). Wie 14 dagen niet speelde, krijgt geen vriendmeldingen meer.
  Live-duel-uitnodigingen houden hun eigen grens (hoogstens 3 per uur).
- **7B, alles in v0.33.2.** Met **Alle meldingen** plant je telefoon zelf herinneringen in (daarvoor gaat er niets naar de server):
  **Je 5 hartjes zijn terug** (met jouw maximum aan hartjes; alleen als je stopte met 0 hartjes), **Je keuken zit vol** ("12 uur
  sap staat klaar", of zoveel uur als je keuken bewaart), **Het toernooi sluit vanavond** (zondag 16:00) en
  **De toernooi-uitslag is er** (maandag 09:00), alleen als je die week meedeed, **Je Fruitpas eindigt over 2 dagen** (alleen als er
  gratis beloningen klaarliggen) en, alleen als je het zelf aanzet, **Het mes van de dag is nieuw** (08:00). Niets in de eerste 24
  uur, niets op de minuut juist (daarom is er geen extra Android-toestemming voor wekkers nodig), en alles wat nog gepland staat,
  verdwijnt als je de game opent.
- **Instellingen › Meldingen** (het tandwiel): Alle / Alleen vrienden / Uit, de groepen **Vrienden** en **Spel** met elke soort
  apart, "Laat vrienden weten wanneer ik ga spelen", "Vrienden zien dat ik online ben" en de stille uren. Op het kaartje van een
  vriend: **Geen meldingen over Lotte**.
- **Tik op een melding** en de game opent de juiste plek: een uitdaging Spelen › Duels, "Lotte speelt nu" Vrienden met Lotte, een
  vriendverzoek Vrienden, de hartjes het hartjesscherm, de keuken je Keuken, het toernooi Spelen › Toernooi. Tik je erop tijdens
  een poging, dan opent de game die plek na je poging (na Stoppen, of als je daarna naar Spelen gaat).

**Het live duel na "Nog een keer" (hersteld na jullie test).** Wat er misging in 0.33.1: tikten jullie na "Nog een keer" meteen op
**Klaar**, dan startte het duel voor het live beeld klaar was. Je zag je vriend dan een paar seconden te laat en nooit op de plek
waar hij echt was, en het zwarte vak (5 tikken op de klok) deed niets. En sloten jullie allebei de app af tijdens een live duel,
dan deed de knop **Live duel** daarna één tot vijf minuten niets en kwam de uitslag nooit. Wat er nu gebeurt:
- Het spel wacht heel even tot het live beeld klaar is en start dan pas. Soms zie je even "Live beeld verbinden…"; meestal duurt
  dat minder dan 1 seconde, hoogstens ongeveer 10 seconden. Lukt het live beeld toch niet (bijvoorbeeld door slechte wifi), dan
  staat er bij de start "Geen live beeld: je ziet (naam) een paar seconden later." Het duel telt dan gewoon.
- Na het afsluiten van beide apps zie je "Live duel onderbroken" en daarna de uitslag, en je kan meteen opnieuw uitnodigen. Moet
  het spel toch nog even wachten, dan zegt een kaart waarom: "Jullie vorige live duel wordt nog afgesloten" (je vriend opende de
  game nog niet opnieuw), "Jullie vorige live duel loopt nog" (je vriend speelt het nog uit) of "Je vorige live duel wordt nog
  afgesloten". De knop doet nooit meer niets.
- Het zwarte vak werkt in elk live duel en staat bij de start van elk duel uit. Het staat linksonder; met live beeld is de regel
  "vriend:" de 5de regel (niet de onderste, zoals de testlijst van 0.33.1 zei), zonder live beeld de eerste ("vriend: uit · ...").
- Wacht je op antwoord van een vriend, dan staat op zijn kaart onder de grijze knop **Live duel** "Je wacht op antwoord van
  (naam)." met de knop **Annuleer**.
- Met de oude server (vóór de `firebase deploy`, of als die mislukt) is er ook live beeld, maar wacht het spel na **Klaar** 4 tot 10
  seconden (op de knop staat dan "live verbinding…"). Na het afsluiten van beide apps toont de knop dan een paar minuten de kaart
  "Je vorige live duel wordt nog afgesloten"; daarna komt de uitslag en werkt de knop weer.
- Een vriend die nog 0.33.1 heeft, krijgt met de nieuwe server ook live beeld na "Nog een keer".

De tests staan in `TESTLIJST-v0.33.2.md` (test 15 tot en met 19).

**Privacy.** Het privacybeleid (Nederlands en Engels) is bijgewerkt: punt 5 (wat je vrienden van je Eetzaal zien en wat de server
bij proeven bewaart), punt 6a ("Laat vrienden weten wanneer ik ga spelen"), punt 6b (alle meldingen, wat we per toestel bewaren,
de stille uren, hoogstens 3 per dag, nooit reclame; de meldingscode verdwijnt als je meldingen uitzet, of na 60 dagen zonder
vernieuwing), punt 13 (hoe lang) en punt 14 (wat er weggaat als je je account verwijdert: ook je proefbezoeken, je
meldingsadressen, je keuzes voor meldingen, je lijst "Geen meldingen over" en je tellers).
Bovenaan staat "Laatst bijgewerkt: 17 november 2026 (spelversie 0.33.2, Android-app op Google Play)". De lijst bij **Account
verwijderen** in het spel zegt nu hetzelfde. Bij Google Play komt er geen nieuw vinkje bij: `PLAY-FORMULIEREN.md` geeft de nieuwe
uitleg bij "Apparaat- of andere ID's" (de meldingscode van Firebase) en twee nieuwe alinea's. De link naar het privacybeleid blijft
dezelfde.

**Kleine verbeteringen na de controles.** Vier controleurs en twee hercontroles keken alles na; wat zeker fout was, is hersteld en
opnieuw getest. Op de server begint de teller van de meldingen nu echt elke dag opnieuw (anders kreeg je na de eerste dag geen
"speelt nu" meer van die vriend), en wie een paar dagen niet speelt, verliest geen fooien of proevers meer (de server bewaart wat
na de eerste 20 berichten komt). In het spel: een melding waarop je tikt, gaat nooit meer verloren; de Weekkeuring zegt wat je
deze week al haalde ("Je haalde deze week al Verrukkelijk: vanaf maandag werken ..."); na een schimduel staat er geen "Meld of
blokkeer" meer op het volgende eindscherm; de uitleg bij Uitdaging (24 u) zegt "Open onder Vrienden het kaartje van een vriend";
de rijen onder "Vrienden: aan" en "Spel: aan" springen in; het vakje op de meldingenkaart staat boven de knoppen; zonder het
Firebase-bestand staat er nergens "Alleen vrienden"; de Engelse fooizin is Engels; een live duel dat je wint tijdens een bonusrun
telt mee voor de bestelling "Win een duel". Daarna keken nog drie controleurs en één hercontrole de versie met het live duel na: ze
vonden geen fout in het spel, wel in de testlijst, en die is verbeterd.

**Wat je al beslist hebt (zo gebouwd):** Duels onder Spelen (A, 17 november); de bonusrun telt alleen voor het toernooi (A); geen
reclame op Ander fruit bij 0 hartjes (ja); keuken stap 3 = de Weekkeuring (5A) en het gastenboek weg; meldingen 1A, 2A, 3A, 4A,
5A, 6A en 7B. En op 18 november: in de bonusrun geen **Verder** met een filmpje en geen grote balk "LEVEL ..."; "+1 bord" bij een
gast, een bestelling en de Chefspecial; het vergrendelscherm blijft op "privé" (een vriendmelding toont de naam, behalve als je
telefoon gevoelige inhoud verbergt).

**Kan nog aangepast worden na jouw test** (zo staat het nu; zeg het als je iets anders wilt):

- In de bonusrun staat bovenaan nog "Level 123 · 0/1126" met je klontjespunten (de getallen voor level 122), en bij een nieuwe
  stap of een nieuw level een klein tekstje "Stap 2/7" of "Level 123" bij je fruit (geen grote balk meer). Dat telt alleen binnen
  die run. Kan ook "BONUSRUN · STAP 2" en "3 gouden vorken per stap", en de kleine tekstjes kunnen ook weg.
- Het eindscherm van de bonusrun houdt **Ander fruit**. Kan ook weg.
- De bestelling "Speel een toernooironde" telt een bonusrun niet mee (zoals in v0.33.1). Kan ook wel.
- Het bolletje "5/5" van de duels staat op elk scherm van Spelen. Kan ook alleen bij Duels.
- Bij 0 hartjes geeft ook **Fruit kopen** geen reclame meer, net als Ander fruit.
- De Engelse namen: Tasting juice (Proeverssap), Tasting peel (Proefschil) en Lasting taste (Lange smaak).
- Een vriend zonder Eetzaal die bij jou proeft, krijgt de 2 pluimen ook (ze wachten tot die vriend een Eetzaal opent). Kan ook
  alleen met een Eetzaal.
- Onder Vrienden staat nog een kroon bij de vriend met het hoogste level (dat gaat niet over de keuken). Kan ook weg.
- De stempel van Chef Ada komt bij je eerste bezoek aan de keuken na maandag 8 uur; "Nu te doen" wijst ernaar. Gaat je oordeel
  daarna nog omhoog door een late proever, dan staat dat alleen op een kaartje. Kan ook met de stempel.
- Onder "Nu te doen" staan de regels van de keuken (ook die van Chef Ada) vóór een uitdaging van 24 uur. Die uitdaging zie je
  altijd onder Spelen › Duels.
- "Geen meldingen over Lotte" stopt ook Lottes uitdagingen en live-uitnodigingen als melding (in het spel zie je ze nog).
- Een vriendverzoek telt mee in de 3 meldingen per dag. Kan ook apart.
- Er is geen knop "Open Android-instellingen" (daarvoor is een extra module nodig); de game zegt in woorden waar het staat.
- De herinneringen voor het toernooi plant je telefoon zelf (zondag 16:00 en maandag 09:00, jouw klok); in de browser komen ze van
  de server, op dezelfde uren in Brussel.
- Een tweede telefoon met hetzelfde account toont "Op dit toestel staan de meldingen nog uit" met de knop "Zet aan op dit
  toestel": je keuze reist mee met je spel, de toestemming van Android niet.
- Het kleine icoontje van de herinneringen bovenaan je scherm is dat van Android zelf. Een eigen icoon kan later.
- Tik je op een melding tijdens een poging, dan opent de game die plek pas na je poging (na Stoppen of bij Spelen), zonder
  tijdslimiet. Kan ook op het eindscherm, of met een regel onder "Nu te doen".

Oude spellen laden gewoon: die van v0.32.16, de nooit uitgebrachte 0.33.0 en v0.33.1. Nieuw in je bewaarde spel zijn alleen je
keuzes voor meldingen (ze beginnen leeg: "Je koos nog niets") en, zodra je de Eetzaal gebruikt, de borden en het oordeel van de
Weekkeuring en bij wie je vandaag proefde. Open je een spel van 0.33.2 op een telefoon met 0.33.1, dan blijft alles bewaard. De
herstelling van het live duel en "+1 bord" bewaren niets nieuws.

## Nieuw in v0.33.1: de Eetzaal en De brigade, geen dubbele reclame, het live duel met schil en minder haperen, het scherm blijft aan en nieuwe duelnamen

Geen server-update (geen `firebase deploy`). v0.33.1 is **één versie met alles samen**, zodat je maar één versie hoeft te testen: de
Eetzaal ("De deur", die als v0.33.0 klaarstond maar nooit uitkwam), De brigade en de andere verbeteringen van deze week. v0.33.1 bevat
alles van v0.32.16 en ouder: je uploadt alleen deze nieuwste versie. Wat nog niet gedaan is, doe je nog altijd: stap 0 en stap 14 van
`TESTLIJST-v0.32.13.md` (alleen als dat nog niet gebeurde) en de stappen van `PLAY-CONSOLE-v0.32.15.md` (de namen van de twee sappotten en
de verdubbelaar op € 1,99, pas **na** de upload). Typ daarna in de map `native` `npm run sync` (`index.html` en `native/package.json` zijn
veranderd); de app wordt **versionCode 11**, versionName **0.33.1**. Werk **allebei je telefoons** (S26+ en OnePlus 5) bij naar 0.33.1
voor je een live duel test: de schil en de betere verbinding werken alleen goed als beide telefoons de nieuwe versie hebben. Testen en
uploaden: `TESTLIJST-v0.33.1.md`. Keuze 5 (de Weekkeuring) en de meldingen komen pas in v0.33.2.

**Keuken, stap 1: De deur (de Eetzaal).** Jouw keuzes 1A, 2B, 3C, 4A en 6A van 15 november.

- **De deur.** Vanaf level 100 staat er in je keukentekening (Vandaag > Keuken) een houten deur met een hangslotje. Tik erop: je ziet wat
  erachter zit en wat je nodig hebt.
- **De deur open: level 120, een volle keuken (20/20) en 60.000 sap.** Dan gloeit de deur en staat bovenaan je keukenscherm "Er is iets
  achter je keuken…" met de knop **Open de deur · 60.000 sap**. Je betaalt eerst (het spel bewaart dat meteen), daarna volgt een kort
  toneeltje: de eetzaal wordt gebouwd, jij snijdt het lint door met één veeg (of het knipt na 3 seconden vanzelf), je Menukaart klapt open,
  Chef Rosa maakt je **Commis** en je eerste gasten komen binnen. Overslaan, tikken of de terugknop sluit het altijd. Drie keer kloppen hoor
  je alleen op het moment dat de deur klaar wordt.
- **De Menukaart: 24 gerechten.** De sterren komen uit je fruitmedailles (10, 25, 50 en 100 levels met dat fruit). Elke ster maakt een
  gewone poging met dat fruit sneller en sappiger: de balk +5% en het sap +10% per ster. Niet in duels, toernooien, het Mes van de dag, De
  Chef, de weekendspellen, de Jacht-bonusrun of een tussenspel, en nooit voor de Drakenvrucht.
- **Elke dag 3 gasten** (om 7 uur). Speel een gewone poging van minstens 40 seconden met hun fruit en haal hun sap en pluimen op met
  **Ontvang alles**. Een gast betaalt nooit twee keer, ook niet met twee telefoons of een teruggedraaide klok.
- **Pluimen** krijg je voor gerechtsterren (10 per ster), gasten en de bestellingen van de chef. Je geeft ze nooit uit en ze zijn nergens
  te koop.
- **Chef de partie** (level 140, 150 pluimen, 100.000 sap): De Bar (+1 hartje als alle gasten van vandaag geserveerd zijn) en de
  **koperen keuken**: dubbel sap dat meegroeit met je level (333 naar 799 sap per uur op level 140) en 16 uur bewaren.

**Keuken, stap 2: De brigade.** Je groeit verder van Commis tot Sterrenchef. Elke promotie heeft een kort filmpje dat je altijd kunt
overslaan. "Nu te doen" zegt het wanneer je kunt promoveren ("Je kunt Souschef worden").

- **Souschef** (level 165, 400 pluimen, 150.000 sap): De Houtoven in je zaal en een **Huisspecialiteit** voor gewone pogingen. Je kiest
  er één: **Houtovenpizza** (een minispel om de 4 stappen) of **Gouden regen** (8 gouden klontjes bij elk nieuw level aan je top, alleen
  voor je spaarpot, je balk gaat er niet sneller van). Later komen **Honingstart** (Chef-kok: 4 seconden honing bij elk nieuw level aan je
  top) en **Picknickmand** (Sterrenchef: een kwart minder gevaren) erbij. Geen enkele werkt in duels, toernooien, het Mes van de dag of de
  Jacht-bonusrun, en geen enkele maakt je balk sneller (jouw keuze 2B).
- **Chef** (level 190, 750 pluimen, 200.000 sap): een **zilveren keuken** (drie keer sap, 24 uur bewaren; 1.449 sap per uur op level
  190), een 4de gast, **Het Doorgeefluik** (bestellingen die meegroeien met je level: op level 190 2.530, 5.050 en 7.580 sap, en 10.110
  extra voor alle drie), de **snijplank** (elke dag een gratis startboost: jij kiest schild, stroop of magneet, zolang je er minder dan 2
  van hebt) en elke week een **Chefspecial** (geef een van je eigen gerechten zijn volgende ster: 2 hartjes, een reeksschild en 40 pluimen).
- **Chef-kok** (level 220, 1.200 pluimen, 250.000 sap): een extra hartjesplek.
- **Sterrenchef** (level 250, 1.800 pluimen, 300.000 sap): een **gouden keuken** (vier keer sap: 2.331 sap per uur op level 250), een
  5de gast en **De Gouden Zaal** (alle gasten geserveerd: 2 hartjes en een reeksschild in plaats van één hartje).
- **Sterren zonder einde.** Na Sterrenchef krijg je elke 250 pluimen een ster (de eerste bij 2.050 pluimen): een hartje en een
  reeksschild, elke vijfde ster 5 hartjes. Elke ster poetst je keuken 5% sappiger, tot 10 keer.
- **De Jacht op de Gouden Vork (jouw keuze 3C).** De gouden vorken vallen nu **alleen in de bonusrun** (3 per stap). Die speelt zonder
  bonussen, vanaf je hoogste level. Gewone pogingen houden al je bonussen, ook de gerechtbonus. Een oude fout is opgelost: de 1.000 sap
  van de volle meter werd in de praktijk nooit uitbetaald; nu krijgt iedereen met minstens één vork ze.

**Geen dubbele reclame meer bij 0 hartjes.** Jouw melding van 16 november: na je laatste hartje gaf **Opnieuw** eerst een gewone reclame
en daarna het hartjesscherm met het filmpje. Nu ga je meteen naar het hartjesscherm, zonder reclame ervoor; daar kies je zelf of je het
filmpje voor +1 hartje kijkt. Ook vlak na **Filmpje: nog eens +… sap** (je sap verdubbelen) komt er geen gewone reclame meer. De
overgeslagen reclame komt ook later niet alsnog. Met hartjes over blijft alles zoals het was.

**Live duel: je fruit begint met zijn eigen schil (jouw keuze 2A).** Kokosnoot, Citroen, Granaatappel en Lychee vangen één snee op,
Ananas twee, zoals de uitleg in de lobby al zei. Je vriend ziet je schil heel bij de start en gebarsten na een snee. Schimduels en
gewone uitdagingen houden de oude regel (geen schil), omdat hun schimmen zonder schil zijn opgenomen. Alleen de uitdaging die volgt als
je vriend niet in het live duel kwam, houdt de schil (zoals dat live duel).

**Prijzen "tot level 151" (jouw keuze 3B).** De sappotten in de winkel ("Groeit mee met je ronde, tot level 151."), de uitlegkaart en de
korte kaart op het hartjesscherm zeggen nu dat de prijzen maar tot level 151 meegroeien. Geen enkele prijs is veranderd.

**Live duel: je vriend haalt weer meteen in.** Wat je zag (je vriend staat plots stil en speelt daarna met vertraging verder) komt van
korte haperingen in de wifi, om de 10 à 20 seconden. Twee dingen in het spel maakten zo'n hapering groter dan nodig; die zijn verbeterd.
Na een hapering springt je vriend nu meteen terug naar waar hij echt is en beweegt hij weer vloeiend (vroeger liep hij daarna nog tot 10
seconden ongeveer 0,4 seconde achter), en bij trage wifi stuurt je telefoon weer 15 in plaats van 5 beelden per seconde. Eerlijk gezegd:
**een korte stilstand terwijl de wifi zelf hapert, blijft**. Die kan het spel niet wegtoveren; een sterkere wifi helpt dan het meest.

**Het scherm blijft aan.** Tijdens een poging (ook een duel of live duel), in de lobby en het aftellen van een live duel, zolang het
wachtvenster van een live-uitnodiging open staat en op het reclame- en filmpjesscherm gaat je scherm niet meer op slot. In de menu's volgt
de game gewoon de schermtijd van je telefoon (zo spaar je batterij). Of het scherm ook aan blijft tijdens een echte Google-reclame, kunnen
we alleen op je telefoon zien: daar ligt de reclame bovenop de game.

**Nieuwe duelnamen (jouw keuze A).** Het openbare duel heet nu overal **Schimduel**, de vriendenuitdaging **Uitdaging (24 u)** en het live
duel blijft **Live duel** (Engels: Ghost duel, Challenge (24 h), Live duel). Ook bovenaan het speelscherm ("Schimduel · nog 90 s"), op het
eindscherm en in de teller ("Nog 4 van 5 schimduels vandaag"). "Hoe werkt het?" en de Hulp leggen duidelijker uit wat een schim is: de
opname van een echte speler van ongeveer jouw niveau die dezelfde messen kreeg.

**Nieuw: "Daag een vriend uit · naar Vrienden".** In Vrienden > Duels staat onder "Live duel" een knop **Daag een vriend uit · naar
Vrienden**. Tik je erop, dan ga je naar je vriendenlijst; daar tik je op een vriend en kies je **Live duel**. Heb je nog geen vrienden,
dan zie je meteen hoe je er een toevoegt. Met de terugknop van je telefoon kom je weer bij Duels.

**Kleine verbeteringen na vier controles.** Een live uitnodiging van een vriend staat altijd onder "Nu te doen" (ze verdween soms achter de
keukenregels); de Engelse keukenzin is helemaal Engels; grote getallen in de beloningstegels hebben een puntje (+10.110 sap); de deelknop
op het eindscherm heet "Deel je score · +1 hartje", zodat hij niet lijkt op "Daag een vriend uit"; in de lobby staat "Het duel begint zo."
als jullie allebei klaar zijn; "1 suikerklontje" zonder s; op een beloningskaart die je moet scrollen, steekt geen halve regel meer door
"Scroll voor meer".

**Wat je al beslist hebt (zo gebouwd):** keuken 1A (Eetzaal en verbouwing), 2B (+5% balk en +10% sap per ster), 3C (vorken alleen in de
Jacht-bonusrun), 4A (Plus en gerechten aanvaard), 6A (geen wachttijd bij bouwen); antwoord A van 16 november (een sappot kan het sap van een
rang betalen, nooit het level of de pluimen); 2A (live duel met schil); 3B (prijsteksten tot level 151); duelnamen A.

**Kan nog aangepast worden na jouw test** (zo staat het nu; zeg het als je iets anders wilt):

- Pluimen voor de rangen: 400, 750, 1.200 en 1.800 (ongeveer dag 8, 20, 31 en 46). Kan ook 350, 650, 1.000 en 1.500.
- De poetsbeurt na Sterrenchef stopt na 10 sterren (+50%). Kan ook zonder einde.
- De Gouden Zaal geeft 2 hartjes en een reeksschild per dag. Kan ook 1 hartje.
- De Jacht-bonusrun begint altijd op je hoogste level. Kan ook op het level dat je zelf kiest bij "Start op level".
- Onder "Nu te doen" komen eerst je beloningen, dan een live uitnodiging, dan de keuken. Een andere volgorde kan.
- De Jacht-meter (105.000 tot 120.000 vorken per week) en de robots in de oefenladder zijn een schatting; pas een echte week toont of het
  goed voelt.
- Bij 0 hartjes komt er na **Opnieuw** nooit een reclame, ook niet als je je filmpjes van vandaag al gebruikt hebt; en **Ander fruit** bij
  0 hartjes geeft nog wel de gewone reclame. Beide kunnen anders.
- De woorden "Deel je score", "Het duel begint zo." en de titels "Schimduel" en "Uitdaging" op het eindscherm.

Oude spellen laden gewoon: die van v0.32.16 en ook een spel van de nooit uitgebrachte 0.33.0. Er verandert niets tot je de deur opent.
Nieuw in je bewaarde spel zijn alleen de gegevens van de Eetzaal (die beginnen leeg; wat De brigade bewaart, komt er pas bij als je het
gebruikt). Er gaat niets nieuws over het internet; het privacybeleid en de voorwaarden blijven zoals ze waren.

## Nieuw in v0.32.16: Engelse woorden tijdens het spel, de prijsregel vanaf level 151 en de levelbanner

Geen server-update (geen `firebase deploy`). v0.32.16 bevat alles van v0.32.15 en ouder: je uploadt alleen deze nieuwste versie.
Staat v0.32.12, v0.32.13, v0.32.14 of v0.32.15 nog niet in de interne test, dan sla je die over. Wat nog niet gedaan is, doe je
nog altijd: stap 0 van `TESTLIJST-v0.32.13.md` (alleen als je telefoon nog v0.32.11 heeft, vóór je iets nieuws uploadt), de drie
ticketproducten op inactief (stap 14 daar) en de stappen van `PLAY-CONSOLE-v0.32.15.md` (de namen van de twee sappotten en de
verdubbelaar op € 1,99, pas **na** de upload). Typ daarna in de map `native` `npm run sync` (`index.html` en `native/package.json`
zijn veranderd); de app wordt versionCode 10, versionName 0.32.16. Testen en uploaden: `TESTLIJST-v0.32.16.md`.

- **Engelse woorden tijdens het spel.** Speel je in het Engels, dan stonden een paar woordjes boven je fruit nog in het
  Nederlands. Nu zijn ze Engels: "Split in two!" (Watermeloen), "Segment lost!" (Sinaasappel), "One cherry down!" (Kersen),
  "Shrunk!" (Pruim), "Seed planted" (Aardbei), "2 at once! +3" (het weekendspel Jij bent het mes) en de trucjes van de
  Regenboogkiwi ("Rainbow: peel", "magnet", "syrup", "small"). Ook "Cherries are yours for good!" is nu goed Engels (was "is").
- **Ook in het live duel.** Je ziet de woordjes van je vriend in de taal van je eigen telefoon. Er gaat niets nieuws over het
  internet: je telefoon maakt die woordjes zelf.
- **De prijsregel vanaf level 151.** Daar stond "ronde 6 en verder", terwijl de levelbanner vanaf level 181 "ronde 7" zegt (de
  keukens gaan door, de prijzen niet). Nu staat er: "Prijsniveau: het hoogste (level 151 en hoger). Duurder wordt het niet meer."
  Het uitlegkaartje zegt "Jij zit op het hoogste prijsniveau". In het Engels: "Price level: the highest". Geen enkele prijs is
  veranderd.
- **De levelbanner past.** De regel "Nieuwe keuken: Houten plank · ronde 6: Feestkeuken" (level 151, en "ronde 7" op level 181)
  raakte de randen van het scherm, op een kleine telefoon en zelfs op een gewone. Nu blijft er links en rechts wat ruimte: zo'n
  lange regel wordt een beetje kleiner. Kortere regels blijven precies zoals ze waren.
- Niets nieuws in je bewaarde spel; oude spellen laden gewoon. Het privacybeleid en de voorwaarden blijven zoals ze waren.

## Nieuw in v0.32.15: sapprijzen groeien mee met je ronde

Geen server-update (geen `firebase deploy`). v0.32.15 bevat alles van v0.32.14 en ouder: staat v0.32.12, v0.32.13 of v0.32.14 nog
niet in de interne test, dan mag je die overslaan en meteen v0.32.15 uploaden. Wat in `TESTLIJST-v0.32.13.md` bij stap 0 (alleen als
je telefoon nog v0.32.11 heeft, vóór je iets nieuws uploadt) en stap 14 (de drie ticketproducten op inactief, pas nadat je zelf
bijwerkte) staat, geldt dan nog altijd: doe het als het nog niet gedaan is. Typ daarna in de map `native` `npm run sync`
(`index.html` en `native/package.json` zijn veranderd); de app wordt versionCode 9, versionName 0.32.15. Testen en uploaden:
`TESTLIJST-v0.32.15.md`. Pas **na** de upload pas je in Play Console de twee sappotten en de prijs van de verdubbelaar aan
(`PLAY-CONSOLE-v0.32.15.md`). Dit zijn jouw keuzes van 15 november (1A, 2A, 3A en 4A).

- **Prijzen per ronde van 30 levels.** Je hoogste level telt. Hartjes, startboosts, het Reeksschild en de sapverdubbelaar
  kosten één keer per ronde wat meer sap. Level 1 tot 30 blijft precies zoals vroeger. Zo is het nu:
  - **Level 1 tot 30:** een hartje 300 sap (het 4e van de dag 400, het 5e 500), een startboost 150, het Reeksschild 300,
    een uur verdubbelaar met sap 30.000.
  - **Level 31 tot 60:** een hartje 500 (4e 650, 5e 850), een startboost 250, het Reeksschild 500, de verdubbelaar 30.000.
  - **Level 61 tot 90:** een hartje 1.000 (4e 1.300, 5e 1.700), een startboost 500, het Reeksschild 1.000, de verdubbelaar 30.000.
  - **Level 91 tot 120:** een hartje 2.000 (4e 2.700, 5e 3.300), een startboost 1.000, het Reeksschild 2.000, de verdubbelaar 30.000.
  - **Level 121 tot 150:** een hartje 3.000 (4e 4.000, 5e 5.000), een startboost 1.500, het Reeksschild 3.000, de verdubbelaar 36.000.
  - **Vanaf level 151:** een hartje 5.000 (4e 6.500, 5e 8.500), een startboost 2.500, het Reeksschild 5.000, de verdubbelaar
    60.000. Duurder wordt het daarna niet meer.
  Nog altijd hoogstens 5 hartjes met sap per dag. Is de verdubbelaar de Dagdeal, dan kost hij de helft. Hartjesplekken, Snelle
  hartjes, de Keukensleutel en alles met geld behalve de verdubbelaar kosten hetzelfde als vroeger.
- **De sappotten groeien mee.** Ze heten nu **Kleine sappot** (€ 0,99) en **Grote sappot** (€ 2,49). De Kleine geeft
  3.000 sap tot level 60, 6.000 op level 61-90, 12.000 op 91-120, 18.000 op 121-150 en 30.000 vanaf 151. De Grote geeft
  10.000 tot level 60, 20.000 op 61-90, 40.000 op 91-120, 60.000 op 121-150 en 100.000 vanaf 151. Je krijgt altijd minstens
  het getal dat er stond toen je tikte, en meer als je intussen een ronde verder bent.
- **De sapverdubbelaar met geld kost € 1,99** (was € 0,99). Het blijft 1 uur dubbel sap. Zet de prijs in Play Console pas op
  € 1,99 na de upload; tot dan vraagt Google nog € 0,99.
- **Wat je al hebt, blijft van jou.** Boosts, Reeksschilden, sleutels, hartjes, hartjesplekken en de tijd van een lopende
  verdubbelaar blijven gewoon.
- **Uitleg in het spel.** Zat je al op level 31 of hoger toen je bijwerkte, dan zie je één keer een kaartje "Nieuw: sapprijzen
  groeien mee met je ronde" bovenaan in de winkel (kort ook op het hartjesscherm). Het blijft tot je OK tikt of de app
  herstart, en komt daarna niet terug. In de winkel en op het hartjesscherm staat altijd een regel "Prijsniveau: ronde N
  (level ...)". Haal je voor het eerst level 31, 61, 91, 121 of 151, dan zegt de levelbanner één keer "Nieuwe ronde:
  sapprijzen gaan mee omhoog". Alles ook in het Engels.
- **Jacht op de Gouden Vork.** In de bonusrun wordt geen klaargezette startboost meer gebruikt (ook niet het gratis Schild van
  Plus). Hij blijft klaarstaan voor je volgende gewone poging.
- Ga je omhoog terwijl de winkel, het hartjesscherm of Vandaag (het Reeksschild) openstaat, dan betaal je nooit een oude prijs: de
  eerste tik toont de nieuwe prijs, de tweede koopt.
- Niets nieuws in je bewaarde spel (alleen een vinkje "kaartje gezien" in de bestaande opslag); oude spellen laden gewoon. Het
  privacybeleid en de voorwaarden blijven zoals ze waren (er gaat niets nieuws naar iemand, en ze noemen geen prijzen).

## Nieuw in v0.32.14: het Mes van de dag is korter en harder

Geen server-update (geen `firebase deploy`). v0.32.14 bevat alles van v0.32.13 en ouder: staat v0.32.12 of v0.32.13 nog niet
in de interne test, dan mag je die overslaan en meteen v0.32.14 uploaden. Wat in `TESTLIJST-v0.32.13.md` bij stap 0 (alleen als je
telefoon nog v0.32.11 heeft, vóór je iets nieuws uploadt) en stap 14 (de drie ticketproducten op inactief, pas nadat je zelf bijwerkte) staat,
geldt dan nog altijd: doe het als het nog niet gedaan is. Typ daarna in de map `native` `npm run sync`
(`native/package.json` is veranderd); de app wordt versionCode 8, versionName 0.32.14. Testen en uploaden:
`TESTLIJST-v0.32.14.md`. Dit zijn jouw keuzes van 15 november (1A, 2B en 3A).

- **De levelbalk telt klontjes.** In het Mes van de dag vult een gewoon klontje de balk met 1, een gouden met 2. In Fruit
  Fever zijn alle nieuwe klontjes goud. Een level is 5 klontjes, plus 1 per 10 levels: 6 op level 10, 7 op level 20, 8 op level 30.
  Rechtsboven staat bijvoorbeeld "level 11 · 0/6".
- **Je sap blijft even hoog.** Combo, Fruit Fever, Dubbel sap en de Drakenvrucht geven nog evenveel sap als vroeger, maar ze
  vullen je levelbalk niet sneller. Daardoor geeft een Fruit Fever nog 2 à 3 levels, niet meer 4 tot 11.
- **Er komen iets meer klontjes.** Anders ging het te traag (in de test lukte level 30 bijna nooit). Een goede speler haalt
  nu level 20 na ongeveer 1 minuut en level 30 na ongeveer 2,5 minuten.
- **Bijna geen rust.** Na een level krijg je maar een halve seconde rust. De messen worden niet meer rustig na een level:
  ze worden de hele poging sneller. Na ongeveer 45 seconden komen er ook twee messen tegelijk (ongeveer 4 op de 10 keer;
  nooit drie, ook niet op een dag met Dubbel mes).
- **Geen prijs voor level 100 in het Mes van de dag.** Die prijs (5 hartjes) haal je alleen nog in het gewone spel. De
  5 sap per level, de drie dagdoelen (250 sap per doel, alle drie samen nog eens 500) en de Chefstempel blijven.
- **Teksten.** Bij een nieuw level staat "Kort en hard · 6 klontjes nodig" (Engels: "Short and sharp · 6 cubes needed"). De
  uitleg onder Spelen › Dagmes zegt de nieuwe regels, in het Nederlands en het Engels. In het Engels bleef daar de uitleg van
  de eerste dagregel (tussen haakjes) nog Nederlands als er twee dagregels waren; nu is die ook Engels.
- **Zwaar?** In de test met de testspelers haalt een gemiddelde speler level 20 meestal, maar level 30 alleen op een goede dag:
  vooral tussen 1 en 2,5 minuten gaan veel pogingen dood. Speel het zelf; in `TESTLIJST-v0.32.14.md` (deel 4) staan twee
  zachtere keuzes, en je kiest met een letter.
- Niets nieuws in je bewaarde spel: oude spellen (ook een spel dat midden in een Mes van de dag gesloten werd) laden gewoon.
  Wie op de dag van de update nog de oude app heeft, speelt hetzelfde mes met de oude regels; die tijden zijn niet goed te
  vergelijken.

## Nieuw in v0.32.13: je tegenspeler zoals die zichzelf ziet, een venster bij elk fruit en een deuntje dat niet opnieuw begint

Geen server-update (geen `firebase deploy`). v0.32.13 bevat alles van v0.32.12: je mag v0.32.12 overslaan en meteen
v0.32.13 uploaden. Doe wel eerst, nog op v0.32.11, stap 0 van `TESTLIJST-v0.32.12.md` en stap 0 van `PLAY-CONSOLE-v0.32.12.md`
(staat v0.32.11 nog niet in de interne test, zet die er dan eerst in: `TESTLIJST-v0.32.11.md`).
Typ daarna in de map `native` `npm run sync` (`native/package.json` is veranderd); de app wordt versionCode 7, versionName
0.32.13. Testen en uploaden: `TESTLIJST-v0.32.13.md`.

- **Live vriendenduel: je ziet je tegenspeler zoals die zichzelf ziet.** Snijdt je tegenspeler de watermeloen een eerste
  keer, dan zie jij ook de twee helften en hoe breed die worden. Pakt die Krimp, dan zie je het fruit even klein worden en
  daarna weer groot. Ook de rest is hetzelfde als op het andere scherm: de pit van de avocado, de twee kersen (en dat er een
  weg is), de drie draaiende stukjes banaan, een sinaasappel met een partje minder, de barstjes, de pruim die een rozijn
  wordt, het knipperen na een snee, de ogen en het bange gezichtje, het draaien, de Fever-gloed, het schild, de magneet- en
  dubbel-sap-ring, het spoortje bij het sprinten en de stukken bij de laatste snee.
- **Ook wat rond het fruit gebeurt.** Het sap dat wegspat, de oogjes en de pit die eruit vliegen, en bij de laatste snee de
  zonnebril, de ogen en de pitjes. Boven het fruit staan de eigen woorden van je tegenspeler ("In twee!", "De pit!",
  "Krimp!", ...) in plaats van het blauwe "-1". Niet overgenomen: de vlekken op de vloer (die zouden op je eigen vloer lijken),
  het flitsen en schudden van het scherm en de geluiden (dat zou aanvoelen alsof jij geraakt wordt), en het lokaas van de
  Mandarijn (daar is in het live beeld geen plaats voor).
- Je tegenspeler blijft een beetje doorzichtig, met de naam en de lichtblauwe ring, zodat je die niet met jezelf
  verwart. Speelt je tegenspeler nog met een oudere versie, dan zie je die zoals vroeger. Een tegenspeler met v0.32.12 of
  ouder die Krimp pakt, zie je nog op gewone grootte; dat verdwijnt zodra jullie allebei v0.32.13 hebben. De data per duel
  groeit maar een paar procent.
- **Fruit: een venster met de uitleg.** Tik je in de fruitlijst op een fruit (bijvoorbeeld Sinaasappel), dan schuift er
  onderaan een venster omhoog met de prent, de naam, de voordelen, je niveau en meteen de knop Koop of Kies (en Houden voor
  het Plus-fruit van de maand). Je hoeft dus niet meer naar boven te scrollen. Het venster sluit met het kruisje, door
  ernaast te tikken of met de terugknop van je telefoon; de lijst staat daarna nog op dezelfde plek. Op een klein scherm
  met een lange uitleg scrol je in het venster; de knop en het kruisje blijven in beeld. Komt er een live duel binnen (de lobby)
  terwijl het venster open is, dan sluit het venster eerst. Prijzen en regels zijn dezelfde als in v0.32.12.
- **Het Level Complete-deuntje begint nooit meer opnieuw.** Haal je een level terwijl het deuntje nog speelt, dan hoor je
  een korte pling en speelt het deuntje gewoon verder; daarna komt de keukenmuziek terug. In het Mes van de dag hoor je per
  level een pling en het hele deuntje alleen op level 20, 30, 40, ... Staat de app op de achtergrond als het deuntje
  stopt, dan begint de keukenmuziek daar niet vanzelf; ze speelt weer als je terugkomt.
- **Privacybeleid.** `privacy.html` zegt nu dat het live beeld ook toont hoe je fruit eruitziet (de vorm na een snee,
  gekrompen of niet, welke bonus, welke kant het op kijkt en draait). Bijgewerkt op 16 november 2026.

## Nieuw in v0.32.12: tickets niet meer te koop, Fruitpas met einddatum, alleen Alles-in-één

Geen server-update (geen `firebase deploy`). Kijk eerst de bestellingen na (`PLAY-CONSOLE-v0.32.12.md`, stap 0: ticket- en
Weekpas-aankopen vanaf 12 november 17:00 van testers die toen nog 0.32.7 of 0.32.8 hadden). Typ daarna in de map `native`
`npm run sync` (`native/bridge.js` is veranderd); de app wordt versionCode 6, versionName 0.32.12. Testen:
`TESTLIJST-v0.32.12.md` (stap 0 doe je nog op v0.32.11, vóór je bijwerkt). Pas als v0.32.12 in de interne test staat, zet je
`tickets_5`, `tickets_15` en `weekpass` in Play Console op inactief (niet verwijderen; `PLAY-CONSOLE-v0.32.12.md`, stap 4).

- **Toernooitickets koop je niet meer.** Iedereen krijgt elke dag 10 gratis tickets (was 3, met Plus 4). De pakketten van
  5 en 15 tickets, de Weekpas, het ticket voor 1.000 sap, het ticket na een filmpje en het extra ticket van Plus zijn weg.
  Op de dag van de update tellen de rondes die je in 0.32.11 al speelde mee: samen 10.
- **Wat je had, wordt sap.** Bewaarde tickets worden één keer 1.000 sap per stuk, een lopende Weekpas 9.000 sap; het
  fragment van zondag krijg je nog (het tegeltje zegt "al betaald"). Een kaartje "Tickets omgeruild voor sap" zegt het.
  Ook na een koppelcode wordt niets twee keer betaald.
- **Een aankoop die later binnenkomt, gaat niet verloren.** Komt er nog een aankoop van 5 of 15 tickets of een Weekpas
  binnen (een betaling die nog liep, of een aankoop die pas later verwerkt wordt), dan krijg je 5.000, 15.000 of 9.000 sap (en
  bij de Weekpas het fragment), met het kaartje "Aankoop omgezet in sap". Wat 0.32.10 of 0.32.11 je al gaf, herkent het spel
  aan het uur van de aankoop en betaalt het niet nog eens; een aankoop van vóór 12 november 17:00 nooit. Zet de klok van je
  telefoon op automatisch: loopt ze meer dan een halve minuut achter of een paar minuten voor, dan kan het spel twee aankopen van
  hetzelfde uur verwisselen (zie de testlijst, stap 4).
- **Fruitpas.** De koopknop zegt tot wanneer het seizoen loopt ("geldt tot 30 november, nog 17 dagen"). In de laatste 3 dagen
  van de maand is de Fruitpas niet te koop. "Aankopen herstellen" noemt alleen nog Plus en Reclamevrij en geeft de Fruitpas
  niet meer terug.
- **Fruitmanden.** Rood, Tropisch, Klein en Zuur zijn weg; alleen Alles-in-één (€ 9,99) blijft. Fruit dat je al kreeg of dat
  op zijn level wacht, blijft van jou. Een los fruit toont alleen nog zijn prijs in sap (geen "Later ook € 0,99").
- **Opgeruimd.** De oude code voor een Reeksschild en een stempel met geld is weg (er was nooit een knop). Het Reeksschild
  koop je nog met sap.
- **Voorwaarden en privacy.** `voorwaarden.html` zegt niet meer dat je in het toernooi met geld extra rondes kunt spelen;
  `privacy.html` zegt dat herstellen Plus en Reclamevrij terugbrengt (de Fruitpas geldt per maand). Beide 15 november 2026.

## Nieuw in v0.32.11: afpakken en messen die om de beurt mikken (stap B van het gedeelde veld)

Eerst de server bijwerken. Open een opdrachtvenster in de map `dont-slice-me` en typ, één regel per keer:

```
cd native\tourney
firebase deploy --only functions,firestore,database
```

Functies en database samen, vóór alles: de nieuwe regels van de Realtime Database (de lijst met gebeurtenissen) en de
functie die de uitslag narekent (met `arena-world.js` naast `index.js`). Daarna de nieuwe app-versie (versionCode 5,
versionName 0.32.11). Testen: `TESTLIJST-v0.32.11.md`.

- **Messen die om de beurt mikken.** Spelen jullie allebei met 0.32.11, dan komen de messen ongeveer 1,7 keer zo vaak en
  mikken ze om de beurt op jou en op je vriend. Elk mes raakt iedereen die in de weg staat. Een mes dat te laat op je
  telefoon binnenkomt, wordt bleek getekend en kan je niet raken.
- **Afpakken.** Wie een suikerklontje of bonus het eerst aanraakt, krijgt het. Je ziet je `+1` meteen; was je vriend net
  eerder, dan verdwijnt het of zie je "Lotte pakte het!" en gaat je `+1` terug (binnen ongeveer een halve seconde). De
  score van je vriend bovenaan komt uit dezelfde lijst.
- **Bonussen in duelvorm.** Kokspauze stuurt de messen even naar de ander, Suikerregen laat klontjes aan jouw kant vallen
  (de ander mag er ook pakken), Stroop maakt de messen trager die op jou mikken; schild, magneet, dubbel sap en krimp
  werken voor wie ze kreeg. Een bonus werkt pas als vaststaat dat jij hem had.
- **Het live beeld van je vriend blijft bij.** Loopt het beeld van je vriend steeds verder achter omdat de verbinding
  berichten ophoopt, dan maakt je telefoon de verbinding opnieuw en zie je meteen weer het nieuwste beeld. Na een haperende
  verbinding zie je je vriend ook sneller weer live bewegen. In het verborgen vak (5 keer tikken op de duelklok) zegt de
  regel `vriend: ...` hoeveel seconden het beeld achterloopt (zie de testlijst).
- **Fruittrucs op het gedeelde veld.** De schil van Banaan, het spoor van Druif, de wolk van Durian en de ster van
  Stervrucht liggen voor allebei op het veld en vertragen (of vangen) ook de messen van de ander. Kiwi, Durian,
  Watermeloen, Mandarijn en Pruim werken weer op de messen die op jou mikken. Het fruitkaartje in de lobby zegt het.
- **Eerlijk nagerekend.** Elke telefoon schrijft tijdens het duel een korte lijst van wat hij deed (aanraken, mikpunten,
  schil/spoor/wolk/ster, pauze). De server speelt het duel na het einde na met dezelfde regels en telt per speler
  hoogstens wat klopt. Twijfelt hij (geen lijst, een oude app, geen verbinding, een fout), dan telt het duel voor allebei
  zoals in 0.32.9: nooit een kapot duel.
- **Offline.** Zonder verbinding kan je even niet afpakken ("offline" naast het bolletje); na 4 seconden speel je "even
  alleen verder" en pak je weer je eigen klontjes; daarna "Weer verbonden".
- **Altijd een duel.** Heeft een van jullie 0.32.10, dan spelen jullie het gedeelde veld van stap A; met 0.32.9 het duel van
  0.32.9. Solo, toernooi, openbare duels en uitdagingen van 24 uur blijven precies hetzelfde.
- **Noodschakelaars**, in `native/tourney/index.js`, daarna de functie opnieuw deployen (geen nieuwe app nodig):
  `LD_AB_OK = false` zet afpakken en mikkende messen uit (elk nieuw duel tussen twee 0.32.11-telefoons speelt dan het veld
  van stap A); `LD_AR_OK = false` zet het hele gedeelde veld uit (de gewone modus, met het live beeld); `LD_RTDB_URL = ''`
  zet alles uit wat de Realtime Database gebruikt (precies 0.32.9).
- **Privacy.** Het privacybeleid (punt 6a, 8, 13 en 14) beschrijft de lijst met gebeurtenissen: wat erin staat, wie hem
  kan lezen (alleen jij, je vriend in dat duel en de server), waar (België) en wanneer hij gewist wordt (samen met het live
  beeld). De tellingen bij de uitslag gaan mee met de uitslag (na 24 uur, uiterlijk binnen ongeveer twee dagen).

**Hartjes en reclame (ook nieuw in v0.32.11, los van het duel):**

- **Hoogstens 3 hartjes.** Je hebt er nu hoogstens 3 (was 5). Een extra hartjesplek, de keukenbonussen "Extra hartje" en
  "Tweede extra hartje" (vroeger "Zesde hartje" en "Zevende hartje") en Plus geven er telkens één meer. Elk uur komt er één
  terug, tot je maximum. Een nieuwe speler begint met 3 hartjes.
- **Gekochte en gewonnen hartjes houd je altijd.** De 5 hartjes voor € 0,99 en elk hartje als prijs (dagreeks dag 30,
  keukenwekker op level 100, Plus-kist, Fruitpas, album, rad, weekendspel, Chefstempels, toernooiwinkel, delen, vergoeding)
  krijg je helemaal, ook boven je maximum. Er wordt niets meer omgezet in sap, en een prijs met hartjes wacht niet meer tot je
  een hartje kwijt bent. De knop voor 5 hartjes kan je altijd gebruiken. Wat boven je maximum zit, staat als "+2" naast de
  hartjes, en bovenaan staat "Alle hartjes vol, +2 extra".
- **Met sap** koop je nog altijd hoogstens 5 hartjes per dag, maar alleen tot je maximum. Ook een extra hartjesplek (met sap
  gekocht) vult zijn nieuw hartje alleen tot je maximum.
- **Wie nu meer heeft, houdt ze.** Had je in 0.32.10 bijvoorbeeld 5 hartjes, dan heb je er na de update nog altijd 5. Pas als
  je onder je maximum zakt, komt er weer elk uur één bij.
- **Filmpjes.** Bij 0 hartjes kan je een filmpje kijken voor 1 hartje. Dat filmpje en "Verder" na een snee samen: hoogstens 2
  per dag (was 2 per level per dag). Het filmpje voor 10 minuten onbeperkte hartjes blijft één keer per dag.
- **Reclame.** Na elke 2 verloren hartjes (ook een poging die je zelf stopt, of die onderbroken werd omdat de app dichtging,
  kost een hartje en telt mee) komt er één korte reclame, alleen als je het eindscherm verlaat (was: om de 3
  pogingen, minstens 3 minuten uit elkaar). Nooit in je eerste 5 pogingen, nooit met Reclamevrij of Plus, nooit tijdens een
  poging.
- **Fout opgelost: reclame tijdens het spelen.** Tikte je een paar keer snel op Opnieuw terwijl de reclame nog laadde, dan
  begon de poging al, kwam de reclame er later over en begon de poging soms nog een keer (een hartje extra weg). Nu staat er
  "Reclame laden..." en doet een tweede tik niets. Is de reclame er niet binnen ongeveer 4 seconden, dan ga je zonder reclame
  verder, en een reclame die te laat binnenkomt, wordt nooit getoond. Ook een filmpje voor een beloning start maar één keer.
  Ga je tijdens "Reclame laden..." naar het startscherm van je telefoon, dan begint er geen poging op de achtergrond: je
  komt terug op het eindscherm. Staat het toestemmingsvenster van Google open, dan wacht het spel tot je het sluit.
  Een deel hiervan zit in de app zelf (`native/bridge.js`); het zit in de nieuwe app (versionCode 5).
- **Google Play Console:** de beschrijving van het product `hearts_5` aanpassen (zie de stappen in het MANIFEST).

## Nieuw in v0.32.10: het live vriendenduel op één gedeeld veld (stap A)

Eerst de server bijwerken, in `native/tourney`: `firebase deploy --only functions,firestore,database` (of `npm run deploy`).
Dat zet ook de regels van de Realtime Database online (`database.rules.json`). Daarna de nieuwe app-versie (versionCode 4,
versionName 0.32.10). Testen: `TESTLIJST-v0.32.10.md`.

- **Je vriend live.** Spelen jullie allebei met 0.32.10, dan zie je het fruit van je vriend bijna zonder vertraging
  (ongeveer 0,2 seconde in plaats van 5 seconden). Een bolletje naast de liveregel zegt hoe goed de verbinding is:
  groen live, oranje "verbinding zwak", grijs "vertraagd" (dan ziet het eruit zoals vroeger).
- **Eén klok, één veld.** Beide telefoons spelen op dezelfde duelklok en op hetzelfde speelveld, passend gemaakt op elk
  scherm (een smal of breed scherm krijgt een rand). Een telefoon die later start, springt meteen naar het juiste moment.
- **Dezelfde messen, klontjes en bonussen.** Op beide telefoons komen dezelfde messen, suikerklontjes en bonussymbolen
  (schild, magneet, dubbel sap, krimp; de vork op level 10) op hetzelfde moment op dezelfde plaats. De messen mikken op
  de klontjes en de speelband, niet op jou (daardoor is het duel in stap A ongeveer twee keer makkelijker en eindigen twee
  even goede spelers vaak bijna gelijk; zie de testlijst). Geen vertraagde tijd, geen Fever-vertraging en geen level-ups in het duel.
- **Ieder pakt zijn eigen klontjes.** Een klontje dat je vriend pakte, blijft op jouw scherm staan tot het weggaat.
  Klontjes afpakken, messen die om de beurt op jou mikken en bonussen in duelvorm komen pas in stap B.
- **Fruittrucs die messen of klontjes veranderen**, werken niet op het gedeelde veld; het fruitkaartje in de lobby zegt
  welke (onder andere Appel, Citroen, Kiwi, Druif, Banaan, Durian, Watermeloen, Mandarijn en Pruim).
- **Pauze.** Het duel loopt door terwijl je pauzeert; je fruit is zo lang veilig en verborgen voor je vriend. Na de pauze
  is het nog ongeveer 0,3 seconde veilig; een mes dat daarna nog over je fruit gaat, raakt je wel.
- **Verborgen controle.** Tik 5 keer snel op de duelklok bovenaan: onderaan verschijnt de duelklok (wt), een veldcode en
  de nummers van de klontjes, bonussen en messen. Leg twee telefoons naast elkaar: dezelfde code en nummers op hetzelfde
  moment. Nog eens 5 tikken zet het weg.
- **Altijd een duel.** Heeft een van jullie een oudere app, lukt de verbinding met de database niet, of staat de
  noodschakelaar uit, dan spelen jullie gewoon het duel van 0.32.9. Solo, toernooi, openbare duels en uitdagingen van
  24 uur blijven precies hetzelfde.
- **Noodschakelaars**, in `native/tourney/index.js`, daarna de functie opnieuw deployen (geen nieuwe app nodig):
  `LD_AR_OK = false` zet alleen het gedeelde veld uit (het live beeld blijft); `LD_RTDB_URL = ''` zet alles uit (geen live
  beeld, geen gedeeld veld, geen verbinding met de Realtime Database): elk nieuw duel speelt dan precies zoals in 0.32.9.
- **Privacy.** Het privacybeleid (punt 6a, 8, 13 en 14) beschrijft het live beeld: wat er verstuurd wordt, wie het ziet,
  waar het staat (België) en wanneer het gewist wordt.

## Nieuw in v0.32.9: account verwijderen, melden en blokkeren, Plus via Google Play, eerlijke duels en uitnodigen via Google Play

Eerst de server bijwerken (`firebase deploy --only functions,firestore` in `native/tourney`), daarna de nieuwe app-versie
(versionCode 3, versionName 0.32.9). Zonder de nieuwe server zeggen de nieuwe knoppen dat ze pas na de volgende
serverupdate werken.

- **Account verwijderen (Instellingen).** Een rode knop **Account verwijderen** onder Privacybeleid. Eerst zie je wat er
  weggaat en wat blijft, daarna typ je je spelersnaam of wacht je 3 seconden en tik je op de rode knop. Alles van jou op
  de server gaat weg (naam, vriendencode, vrienden, duels, scores, online opslag, meldingen en blokkeringen, ook op een
  gekoppeld toestel) en het spel begint opnieuw als nieuwe speler. Lukt het niet (geen internet), dan wordt er niets
  gewist. Aankopen bij Google Play blijven: haal ze terug met Aankopen herstellen. Loopt Plus nog, zeg het dan zelf op in
  Google Play (de knop staat erbij).
- **Spelersnamen.** Ongepaste namen (Nederlands en Engels) worden geweigerd: je krijgt de vraag om een andere naam te
  kiezen, en anderen zien zolang **Speler**. Bij elke andere speler (zoeken, verzoeken, vrienden, duels, rivalen, een
  live uitnodiging, het einde van een schimmenduel) staat een knopje **⋯** (Meld of blokkeer): je meldt de naam of je
  blokkeert de speler. Drie verschillende meldingen verbergen een naam tot jij ernaar kijkt. Wie je blokkeert, is geen vriend
  meer, kan je niet uitdagen of uitnodigen en verschijnt niet meer bij je zoekresultaten en duels. Opheffen kan bij
  Instellingen > **Geblokkeerde spelers**. Wie een naam kiest, ziet in het naamvak de regel "Met Klaar ga je akkoord met de
  spelregels" en de link **Spelregels**.
- **Voorwaarden.** Nieuwe pagina `voorwaarden.html` (Nederlands en Engels) met de regels voor namen, melden,
  blokkeren en aankopen. Te openen bij het kiezen van je naam, bij Instellingen, bij Hulp en bij Plus in de winkel.
  **Elke week:** `node tools/reports.cjs list` in `native/tourney` (open meldingen en verborgen namen).
- **Plus via Google Play (app).** De knoppen tonen de prijs van Google Play. Eronder staat hoe Plus verlengt en hoe je
  opzegt, met de links Voorwaarden en Privacybeleid. Heb je Plus, dan staat er wanneer Google Play het verlengt (of dat
  het stopt) en één knop **Beheren in Google Play**. Het spel volgt wat Google Play zegt: opgezegd is opgezegd, en Plus
  wordt nooit langer dan Google zegt. Elke aankoop wordt één keer meegeteld in de dagtotalen (alleen de productnaam).
  Op de website verandert er niets.
- **Eerlijke duels.** In openbare duels en uitdagingen van 24 uur mag je elk van de 20 gewone fruitsoorten lenen, ook
  fruit dat je nog niet hebt (zoals in het live duel). Kies het bij Vrienden > Duels > **Kies fruit**, of met **Ander
  fruit** in de vraag "... uitdagen?". Na het duel zie je met welk fruit jullie allebei speelden. Geleend fruit wordt
  niet van jou.
- **Fruitmanden tot je level.** Alles-in-één en de Fruitmanden geven meteen het fruit tot je eigen level. De rest is
  betaald en komt vanzelf als je dat level haalt ("Uit je fruitmand: Kiwi is nu van jou!"). Je betaalt nooit twee keer.
- **Uitnodigen via Google Play.** Elke deellink (uitnodiging, score, dagmes, ladder) gaat nu naar de app in Google Play,
  niet meer naar de website. Installeert een vriend de app via jouw link, dan zegt het spel bij de eerste start wie hem
  uitnodigde en zijn jullie meteen vrienden. Nog in de browser gespeeld? In de app zet je je spel over met een
  koppelcode (intro, Vrienden of Hulp). De website toont één keer per dag **Speel verder in de app** (zolang de app in de test staat, met
  hoe je testspeler wordt).

## Nieuw in v0.32.8: 90 seconden om je fruit te kiezen in het live duel, Volgend hoofdstuk, statusregels die niets meer bedekken en een eigen telling

- **90 seconden om te kiezen.** Zodra jullie allebei in de lobby zitten, heb je anderhalve minuut om je fruit te kiezen
  (was 15 seconden). Bovenaan staat de klok ("Kies je fruit · nog 1:12") met een balkje eronder; in de laatste 15
  seconden worden ze oranje.
- **Klaar in plaats van Start nu.** De knop Start nu is weg. Jij en je vriend krijgen allebei de knop **Klaar**. Tikken
  jullie allebei op Klaar, dan begint het duel meteen (3-2-1). Kies je daarna toch een ander fruit, dan is je Klaar weg en
  tik je opnieuw. Bij elke speler staat "kiest…" of "klaar".
- **Tik op een fruit en lees wat het doet.** Een fruitkaart opent in de lobby, terwijl de klok zichtbaar blijft: de
  eigenschap (dezelfde tekst als bij Verzamel > Fruit), jouw niveau met dat fruit (vanaf niveau 5 "versterkt", en dat telt
  ook in het duel), je medaille, een vak "In dit live duel" (bij 10 fruitsoorten werkt een deel van de eigenschap niet in
  een duel) en de regel over geleend fruit. Met ‹ › blader je door alle 20. Kies met **Kies dit fruit**, of tik **Terug**.
- **Blauw stipje.** Het fruit dat je vriend op dat moment kiest, krijgt een blauw stipje.
- **Tijd om.** Tikt niet iedereen op Klaar, dan begint het duel na 90 seconden met het fruit dat geel omrand is. Vanaf 15
  seconden staat er "Nog 12 s: daarna speel je met Kiwi.", en het duel begint met "Tijd om: je speelt met Kiwi". Op 0:00
  staat er even "Tijd om" en kun je niets meer kiezen tot het duel echt begint.
- **Even weg?** Valt iemand weg (telefoon op slot), dan wacht de lobby zoals vroeger. Komt die terug, dan loopt de klok
  verder met de tijd die nog over was (minstens 20 seconden), niet opnieuw 90.
- **Een vriend met een oudere versie** (v0.32.5 tot v0.32.7) kan nog altijd live met je spelen. Hij ziet zijn oude
  scherm met "Start over 85 s"; zijn Start nu telt als "klaar" en kort jouw tijd nooit in. Jij ziet een zinnetje dat de
  volle tijd loopt.
- **Een onderbroken poging telt mee.** Ging het spel dicht tijdens een poging (app weggeveegd, telefoon uit), dan telde
  die poging niet: wel het level en het sap, niet de poging zelf. Nu telt ze bij de volgende start alsnog mee (Pogingen,
  record, fruitervaring), met een kaartje "Vorige poging onderbroken". Geen sap meer kwijt als de app op de achtergrond gaat.
  Staat het spel in twee tabbladen open, dan telt een poging toch maar één keer.
- **Spaarpot ×2 duidelijker.** De levelregel bovenaan zegt niet meer "sap" (het is je levelbalk, niet je saldo). Zolang
  je sap dubbel telt voor je spaarpot (eerste poging van de dag, woensdag, Sapverdubbelaar) staat er onder je sap
  "spaarpot ×2", en een blokje dat meer in je spaarpot geeft dan op je levelbalk, toont zijn getal in roze.
- **De klok van je telefoon staat niet meer over je sap (Android-app).** In de app ligt de balk met klok en batterij
  bovenaan over het spel, en onderaan de knoppen of het veegstreepje van Android. Nu staan je sap, de tijd, de levelregel,
  de knopjes en alle menu's en schermen eronder of erboven. Het speelveld zelf loopt nog tot aan de rand. Je hebt daarvoor
  de nieuwe app-versie 0.32.8 uit de Play-test nodig (die weet ook vanaf het eerste beeld waar de balken liggen, zodat er
  niets verspringt). Op de website verandert er niets.
- **Verder meteen in beeld.** Op een kleine telefoon stond de gele knop Verder na een verloren poging half achter de
  tabbladen onderaan. Nu wordt de foto van je gesneden fruit dan iets kleiner, zodat Opnieuw en Verder meteen zichtbaar zijn.
- **Volgend hoofdstuk (De Chef).** Heb je een hoofdstuk van het seizoen gehaald, dan staan er op het kaartje twee knoppen:
  **Volgend hoofdstuk** start meteen het eerstvolgende hoofdstuk dat je nog kunt spelen (zelfde fruit, geen hartje, met de
  DE CHEF-banner en de regel van dat hoofdstuk; al gehaalde hoofdstukken worden overgeslagen) en **Menu** brengt je naar
  Spelen > Seizoen. Na het laatste hoofdstuk, of als het volgende nog op zijn week wacht, staat er **Naar het seizoen**
  (met "Hoofdstuk 2 komt op 26/10." als het nog dicht is) en gaat Menu naar het hoofdmenu. Mislukt een hoofdstuk, dan
  blijven Opnieuw en Ander fruit, met een klein linkje Menu eronder.
- **Statusregels staan niet meer op elkaar.** "Zure regen: nog 1 s goud" liep door zijn eigen balkje en onder de regel
  van De Chef. Nu staat alles bovenaan in één vaste volgorde: de tijd, je sap met "spaarpot ×2" (iets lager, los van de
  knopjes), de regel van de modus in het midden, het levelbalkje en daaronder één kolom met schild, FEVER met zijn balkje,
  zure regen en meldingen. Een lange regel wordt kleiner of loopt door op een tweede regel; de bonus- en keukenkaartjes
  schuiven eronder. De teksten zelf zijn niet veranderd.
- **Eigen telling (zonder Google Analytics).** De server telt per dag alleen totalen: actieve en nieuwe spelers (app of
  web), pogingen, levels, toernooirondes, duels, vriendenduels, live duels en vriendschappen. Nooit iets per speler. Pieter
  bekijkt ze op een privépagina `stats.html` waarop alleen zijn Google-account binnen mag (zie STAPPEN-telling.md). Alleen
  spelers met een spelersnaam praten met de server en tellen dus mee. De privacyverklaring zegt het in punt 11:
  "Geen analysediensten, alleen dagtotalen".
- **Zonder internet opent de privacypagina niet meer als het spel.** De service worker gaf offline elke pagina het spel;
  nu krijgen privacy.html en stats.html hun eigen bewaarde kopie (of een foutmelding), en alleen het spel zelf het spel.
- **Nieuw app-icoon op je beginscherm.** De nieuwe versie (cache `dontsliceme-v0.32.8`) haalt ook de nieuwe icoontjes
  op. Het icoon van een geïnstalleerde web-app ververst Chrome zelf (dat kan een dag duren); op een iPhone pas na
  opnieuw "Zet op beginscherm".
- **Je telefoon wordt minder warm.** Tijdens een poging tekent het spel hoogstens 60 beelden per seconde (een 120 Hz-scherm
  tekende er 120, een 90 Hz-scherm houdt er 90); menu, winkel, pauze en game-over tekenen niets opnieuw zolang er niets
  beweegt (het fruit achter het paneel staat dan stil); de panelen hebben geen wazige achtergrond meer; op heel scherpe schermen is het speelveld iets minder fijn; en
  het geluid slaapt als het spel weg is of geluid en muziek allebei uit staan. Het spel loopt even snel als vroeger.

## Nieuw in v0.32.7: klaar voor de interne test op Google Play

- **Kopen gaat in de app via Google Play.** De knop "Koop de Fruitpas · € 4,99" op het Fruitpas-tabblad loopt nu ook via
  Google Play (product `pass`), net als in de winkel: de pas komt pas na de betaling. De knop "Laatste stempel · € 0,49"
  is weg, want daar bestaat (nog) geen Google Play-product voor. Op de website verandert er niets.
- **Eén tik, één aankoop.** Staat het venster van Google Play nog open, dan doet een tweede tik op dezelfde koopknop (in de
  winkel of op het Fruitpas-tabblad) niets: er start geen tweede aankoop.
- **Geen "simulatie" meer in de app.** De winkel zegt in de app "Aankopen met geld lopen via Google Play", Plus zegt dat
  je opzegt in Google Play, en onder de instellingen staat "Versie v0.32.7". Op de website blijven de oude teksten.
- **Privacybeleid in het spel.** Achter het tandwiel staat bij Instellingen de link **Privacybeleid**, en bij Hulp een
  onderwerp **Privacy**. De link opent in je browser (in het Engels het Engelse deel).
- **Privacy en advertenties.** In de app staat bij Instellingen een knop **Privacy en advertenties** zodra Google je om
  toestemming voor advertenties vroeg: daar wijzig je je keuze of trek je je toestemming in (het venster van Google). Lukt
  dat venster even niet (bijvoorbeeld zonder internet), dan zegt het spel dat, met het mailadres. Het privacybeleid zegt
  dat nu ook. De twee privacylinks zien eruit als de knoppen ernaast.
- **Reclamevrij en Plus: echt geen filmpjes.** Wie Reclamevrij of Plus heeft, krijgt elke beloning meteen, ook die van
  een beloningsvideo (extra hartje, rad, Verder, ...). De knoppen zeggen dan ook "Zonder filmpje" in plaats van "Filmpje".
- **Deellinks wijzen altijd naar de website.** Ook vanuit de app gaat een gedeelde uitdaging of het Mes van de dag naar
  https://pietertmortier-lab.github.io/dont-slice-me/.
- **Engels met Engelse getallen.** In het Engels staat er nu 25.4 s en 12,840 (in het Nederlands blijft het 25,4 s en
  12.840), en de medailles heten DIAMOND, GOLD, SILVER en BRONZE. Ook een paar oude Nederlandse woorden zijn nu vertaald
  (Purchases, Tier 1, Claimed, Only incomplete rows, en de toestellen in de keukentekening).
- **Mooiere namen in een duel.** De naam van je vriend (of van een schim) boven het fruit heeft geen puntjes meer aan
  letters als de M.

## Nieuw in v0.32.6: grotere icoontjes in de menu's

- **Alles in de menu's is groter, het fruit het meest.** Zo zie je de stoned gezichtjes echt. Het fruit vult ook meer van
  zijn vakje (een kwart groter). Een paar voorbeelden op een gewone telefoon: de fruitkaartjes bij Verzamel > Fruit van 44
  naar 76 pixels (3 per rij), het grote fruit bij een fruit van 76 naar 128, "Je speelt als" van 40 naar 64, het fruit in
  een beloning van 64 naar 112 (bij 2 tot 4 beloningen 92, bij meer 80), een fruit in het prijsvoorbeeld van 160 naar 224,
  het fruit bij een vriend van 36 naar 56. Ook de knoppen onderaan, de hartjes, de stickers in het album, de prijsvakjes,
  de stempels en het tandwiel zijn groter.
- **Ook in de lobby van het live duel.** Het fruit van jou en je vriend is 56 pixels (was 36), de 20 fruitjes om uit te
  kiezen 48 (was 36). Op een kleine of lage telefoon wat kleiner, zodat de knoppen onderaan zichtbaar blijven.
- **Op een kleine telefoon** past alles nog: waar het niet past (een beloning met veel prijzen, het prijsvoorbeeld) kiest
  de game zelf de grootste maat die past.
- **Het spel zelf blijft precies hetzelfde.** Je fruit, de messen, het bord, de knopjes tijdens een ronde en het
  doorzichtige fruit van je vriend in een live duel: geen pixel veranderd, en je fruit is even groot als altijd.

## Nieuw in v0.32.5: live vriendenduel

- **Speel tegelijk met een vriend.** Bij Vrienden > Vrienden zie je een groen bolletje als je vriend nu online is. Tik op
  zijn kaartje op **Live duel**. Je vriend krijgt meteen een kaartje in de game: **Speel**, **Niet nu** of **Nee, bedankt**.
  Is zijn game dicht en zette hij meldingen aan, dan krijgt hij een melding. Een uitnodiging blijft 10 minuten staan.
- **De lobby.** Tikt je vriend Speel, dan zit hij in de lobby. Jouw game opent de lobby vanzelf: tik op **Ik ben er** (of
  ergens op het scherm). Is je game dicht en staan je meldingen aan, dan krijg je de melding "Lotte zit in de lobby!".
  Speel je net een ronde, dan zie je bovenaan "Lotte wacht in de lobby · nog 1:42", en in de pauze staat de knop **Naar de
  lobby**. Wie er na 2 minuten niet is, valt af en de lobby sluit.
- **De start.** Zitten jullie er allebei, dan telt de lobby 15 seconden af (tijd om een fruit te kiezen: elk van de 20
  gewone fruitsoorten mag, ook een die je nog niet hebt), of de host tikt **Start nu**. Na 3-2-1 spelen jullie tegelijk
  dezelfde ronde: 90 seconden, level 10, dezelfde messen.
- **Je ziet je vriend live.** Zijn fruit beweegt doorzichtig over jouw bord, met zijn naam en een lichtblauw randje,
  ongeveer 5 seconden later dan echt. Zijn score staat bovenaan. Wordt hij gesneden, dan zie je dat ook.
- **Pauze:** hoogstens 3 keer en samen 60 seconden; het bord is dan bedekt. Tijdens een ronde springt er nooit een kaartje
  open: het wacht tot je ronde voorbij is.
- **De server beslist** wie wint (meeste sap) en houdt jullie stand bij ("jij 3 – 1 Lotte"), ook bij de uitdaging van 24
  uur. Startte je vriend niet op tijd, dan wordt jouw ronde een uitdaging van 24 uur voor hem. Met **Nog een keer** nodig je
  hem meteen opnieuw uit.
- **Vrienden > Duels** toont "Vriendenduels gewonnen: N · daarvan tellen mee: M". Een winst telt mee als de verliezer
  minstens 30 seconden speelde, 5 sap haalde en niet stopte, jullie minstens 24 uur vrienden zijn, zijn account minstens een
  week oud is, hij level 15 haalde en de laatste twee weken op minstens 3 dagen speelde (in de eerste dagen na deze versie
  is 1 of 2 dagen genoeg). Hoogstens 3 per vriend per dag en 10 per dag in totaal; de dag begint om 7 uur. Prijzen hangen er
  nog niet aan.
- Live duels zijn onbeperkt en zonder sap. Kan je vriend niet, dan blijft **Daag uit (24 u)**.
- **Meldingen:** de game vraagt het één keer in een kaartje; aan- en uitzetten bij Instellingen ("Meldingen live duel").
  Geen uitnodigingen als melding tussen 21 en 8 uur, hoogstens 3 per uur. Op een iPhone alleen als de game op je
  beginscherm staat. In de Android-app komen meldingen later.
- **Online:** bij Instellingen kies je of vrienden zien dat je online bent.
- Na "Nee, bedankt" wacht je 30 minuten voor je dezelfde vriend opnieuw uitnodigt, na twee keer nee tot de volgende dag. Na
  twee uitnodigingen zonder antwoord aan dezelfde vriend kan de volgende pas 30 minuten later.
- De server voor het live duel staat al online. Het privacybeleid zegt wat er bewaard wordt.
- Testlijst voor twee telefoons: TESTLIJST-v0.32.5.md.

## Nieuw in v0.32.4: geen cosmetica meer

- **Alles wat alleen uiterlijk was, is weg:** de 20 hoedjes (ook het Pannetje), de 8 bordskins, alle titels, de Kast, het
  Fruitetiket, het kaartje "Zo zien vrienden je" en de beloofde albumlooks. Het snijbord volgt altijd de keuken van je level.
- **Je krijgt er iets voor terug.** Op Vandaag ligt bij "Ontvang alles" één keer een kaart **Vergoeding** klaar. Met sap
  gekocht: je sap terug. Met munten gekocht: je munten terug. Uit Plus of de Fruitpas: 2.000 sap. Verdiend met spelen: wat
  die plek nu geeft. Tik op "Vergoeding: bekijk elke regel" om elke regel te zien.
- **Eén keer per speler.** Je krijgt de vergoeding één keer: op het toestel waar je ze ophaalt. Speel je op twee toestellen, haal
  ze dan op het toestel waar je je sap wilt hebben. Het andere toestel krijgt het gereedschap en de Keukensleutel mee, niet
  het sap. Je sap verhuist naar een andere telefoon met je opslagcode, niet met de koppelcode.
- **Elke plek geeft nu iets wat je gebruikt:**
  - Dagreeks: dag 7 een startboost (Schild) en 750 sap, dag 30 vijf hartjes en 1.000 sap.
  - Elke 7 Chefstempels: 1.000 sap en 3 hartjes. Level 100: 5 hartjes.
  - Fruitkaart: hartjes bij de volle rij van level 10, 20, 25, 30, 40, 50 en 100.
  - Medailles goud en diamant: 850 en 1.750 sap.
  - Vier toernooiweken op rij: 2.000 sap en 2 Toernooimunten. In de toernooiwinkel: 3 hartjes voor 2 Toernooimunten.
- **Je keuken doet iets per stap:** de Bistro bewaart 12 uur in plaats van 8 (de Keukenwekker), het Restaurant maakt 10% meer
  sap, de Sterrenzaak 20%.
- **Het album geeft spullen:** de Opdrachtwissel (één dagopdracht per dag wisselen), Sapzeef I, 3 reeksschilden, Scherper
  zicht I, een Keukensleutel en Grotere mand I. Heb je het al, dan krijg je sap. Een vol album geeft een **Hoedbon**: bewaar
  hem, of ruil hem in voor 6.000 sap (Winkel > Spullen).
- **Fruitpas, trede 30:** gereedschap. Heb je het al, of heb je de pas alleen via Plus, dan krijg je 5 hartjes en 1.000 sap.
- **Instellingen > Muziek:** kies zelf welke muziek je hoort tijdens het spelen.
- De Keukensleutel en de startboosts zijn niet meer voor geld te koop. Met sap kan het nog altijd.
- Hartjes die niet passen, krijg je als sap: 300 sap per hartje. (Sinds v0.32.11 niet meer: gekochte en gewonnen hartjes
  houd je altijd, ook boven je maximum.)

## Nieuw in v0.32.2

- Bij de instellingen staat nu de echte versie (er stond altijd "v0.30").
- "Ontvang alles" neemt ook stickers mee die je tijdens het ophalen verdient.
- De server bewaart per dag een kopie van je voortgang, 7 dagen lang, zodat een kapotte opslag terug te zetten is.

## Nieuw in v0.32.1: een album dat je kunt aantikken

- Het **Album** (Verzamel > Album) heeft 30 stickers in 6 sets van 5. Tik op een sticker en je ziet wat hij vraagt, hoe ver
  je staat en wat hij geeft. Elke sticker geeft sap, elke volle set een prijs, een titel en sap. Samen 16.700 sap.
- Stickers die je al had, liggen één keer klaar om te ontvangen. "Ontvang alles" neemt ze ook mee.
- **Zo zien vrienden je:** je eigen kaartje met je fruit, je titel en tot 3 stickers. Later zien je vrienden het ook.
- **Fruitetiket:** plak een sticker als etiket op je fruit. Het vliegt mee weg als je gesneden wordt.
- De andere setprijzen (zoals de Dropveterbalk en de Levende sticker) komen in de volgende versie; wie ze ontvangt, houdt ze.
- De rode Spelen-knop opent altijd Levels. Nieuwe spelers zien pas gele bolletjes na hun eerste poging.

## Nieuw in v0.32.0: vijf tabbladen met subtabbladen

- Onderaan staan nu 5 tabbladen: **Verzamel**, **Vandaag**, **Spelen** (de rode knop in het midden), **Vrienden** en
  **Winkel**. Bovenaan elk tabblad staat een rij subtabbladen, bijvoorbeeld Vandaag · Keuken · Rad · Fruitpas.
- Het startscherm heet nu Spelen > Levels. De tegels zijn weg; in hun plaats staat "Nu te doen" met hoogstens 3 dingen die
  echt wachten. Geluid, muziek, taal, de hulp en het koppelen van een toestel zitten achter het tandwiel rechtsboven.
- De duels zitten bij Vrienden. In de nieuwe **Kast** (bij Verzamel) draag je je hoedjes, borden en titels.
- Een rood getal betekent: er ligt iets klaar om te ontvangen. Een geel bolletje: er is iets nieuw of te doen vandaag.

## Nieuw in v0.31.12: grenzen op kopen met sap, uitleg bij de hoedjes, Stempels en onbeperkte hartjes

- **Hartjes voor sap:** hoogstens 5 per dag, voor 300 · 300 · 300 · 400 · 500 sap. Het schema staat vooraf op het
  scherm. Daarna: wachten, een filmpje of een pakket.
- **Dagdeal:** één per dag. **Tickets:** hoogstens 2 per dag voor sap, en tickets vervallen niet meer.
  **Reeksschild:** met sap tot je er 2 hebt. **Keukensleutel:** 3.000 sap.
- De verdubbelaar en het gereedschap werken alleen nog in je eigen pogingen, niet in duels of toernooien.
- **Hoedjes:** bij elk hoedje staat wat het is en hoe je het krijgt. De tekst loopt niet meer over de naam.
- **Stempels:** het "!" verdwijnt als je de kaart bekeken hebt en komt pas terug bij een volle rij van 20/20. Na een
  poging vanaf de Fruitkaart stelt het spel voor: "Level N met <volgend fruit>".
- **Onbeperkte hartjes:** eenmaal per dag 10 minuten na een filmpje, zonder voorraad. Minuten die je won, zijn hartjes
  geworden.

## Nieuw in v0.31.11: Ontvang alles, prijsvoorbeelden, 5 duels per uur en Vrienden

- **Ontvang alles:** bovenaan Vandaag haal je met één knop alles op wat klaarligt (dagreeks, opdrachten, keuken,
  Fruitpas, toernooi). Je ziet vooraf wat je krijgt. Fruitpas en Keuken hebben hun eigen knop.
- **Prijsvoorbeelden:** tik op een prijs en je ziet wat het is: een hoedje op je eigen fruit, een bord met je fruit
  erop, een fruit met wat het kan. Overal staat hoeveel, wanneer en waar je het krijgt.
- **Duel van de dag** springt niet meer terug naar het begin.
- **5 duels per uur**, tegen vrienden of andere spelers samen. Er staat hoeveel je er nog hebt en wanneer er nieuwe
  komen. Elk duel heeft nieuwe messen.
- **Vrienden:** een eigen tabblad. Zoek iemand op naam en vraag of jullie vrienden worden, of deel je
  uitnodigingslink of code. Daag een vriend uit: de verliezer draagt een dag het Pannetje.
- Zoeken op naam en vriendschapsverzoeken werken pas als de server opnieuw is uitgerold (zie de stappen hieronder).

## Nieuw in v0.31.10: elk gevaar legt zichzelf uit

- Bij elk keukengevaar staat nu in drie korte regels wat het is, wat je moet doen en wat er gebeurt als je te dichtbij
  komt. Bijvoorbeeld bij de blender: "Blender gestart! Blijf weg: hoe dichter je komt, hoe harder hij je naar de messen
  zuigt!" In het Engels ook.
- De tekst staat in het gevaar tijdens de waarschuwing, en daarna net eronder, zodat je het gevaar zelf blijft zien. Hij
  komt nooit onder je duim en schuift weg van je fruit.
- Bij de schuivende plank staat nu "Duw terug" (er stond "Beweeg mee", en dat werkt net niet).

## Nieuw in v0.31.9: een dure Sapverdubbelaar en hoogstens 2 startboosts met sap

- De **Sapverdubbelaar** kost 30.000 sap per uur. De uren tellen op, tot hoogstens 5 uur. In de Dagdeal kost hij 15.000
  sap, één keer per dag. Wie al meer dan 5 uur had, houdt die.
- **Schild, stroop en magneet** koop je met sap tot je er 2 hebt. Wat je via Plus, een beloning of een pakje krijgt,
  telt daar niet voor mee.
- Een knop die niet kan, wordt grijs en zegt waarom: "max 5 uur", "max 2", "Gekocht", of hoeveel sap je nog tekort hebt.

## Nieuw in v0.31.8: de Lampionvrucht en de Mispel

- **Lampionvrucht** (vanaf level 185, 55.000 sap): een tussenspel dat eraan komt, kun je bewaren als lampion (2, op
  fruitniveau 5 zelfs 3). Met de lampionknop naast de pauzeknop, een tweede vinger of de L-toets laat je er een opgaan
  wanneer jij wilt: alle messen verfrommelen en het tussenspel begint. Er komen geen extra tussenspellen en geen extra sap bij.
- **Mispel** (vanaf level 205, 65.000 sap): een zandloper spoelt één snee terug. De messen gaan terug naar hun
  waarschuwing en het gevaar valt even stil. Na 40 seconden (30 op fruitniveau 5) is de zandloper weer vol; elke
  "Net niet!" maakt het sneller.

## Nieuw in v0.31.7: het Level Complete-deuntje

- Elke keer dat je een level uitspeelt, hoor je het Level Complete-deuntje. De keukenmuziek pauzeert even en speelt daarna
  verder waar ze was.
- Ging het level snel (korter dan 45 seconden, zoals in het begin), dan speelt alleen het begin: 5 seconden.
- Met "Geluid: uit" hoor je het niet.

## Nieuw in v0.31.6: de Fruitkaart scrolt helemaal tot level 1

- De Fruitkaart toont nu alle rijen, van je hoogste level tot level 1. Je scrolt gewoon naar beneden en kunt bij elk
  level op "Speel" tikken. De regel "... en nog N rijen lager." is weg.

## Nieuw in v0.31.5: een hartje per uur, geen meldingen over de aartsvijand, en hoogstens 2 filmpjes per level per dag

- Een hartje komt nu elk uur terug in plaats van elke 20 minuten. Met Snelle hartjes is dat om de 45, dan om de 36 minuten.
- Geen meldingen meer over je aartsvijand, ook niet op het eindscherm. Zijn messen blijven wel paars.
- "Verder vanaf level X · filmpje" en het filmpje voor een extra hartje kun je samen hoogstens 2 keer per level per dag
  gebruiken. Op de knop staat hoeveel je er vandaag nog hebt; zijn ze op, dan zegt de knop dat.

## Nieuw in v0.31.4: de Taaie schil stopt bij 2 schillen

- De keukenbonus Taaie schil (vanaf level 41) geeft nog altijd elke overleefde minuut een schil, maar alleen zolang je er
  minder dan 2 hebt. Zo stapel je in lange pogingen geen onkwetsbaarheid meer op. Schillen van je fruit (Kokosnoot, Lychee,
  Ananas) en van de Dikke schil blijven zoals ze waren.

## Nieuw in v0.31.3: de eerste late fruitsoorten, de Mirakelbes en de Bosbes

- **Mirakelbes** (vanaf level 145, 36.000 sap): elk keukengevaar wordt zoet en onschadelijk ("Karamelpan!"), en laat 2
  gouden klontjes voor je spaarpot achter. Messen blijven gevaarlijk, maar blijven even plakken in karamel en ijs.
- **Bosbes** (vanaf level 165, 45.000 sap): elk mes toont zich eerst 0,22 s als blauwe stippellijn, vóór de gewone rode
  waarschuwing. Bij twee of drie messen tegelijk zie je 1-2-3 in de volgorde waarin ze slaan.
- Ze zijn alleen voor sap te koop, en hun truc werkt alleen in een gewone poging, niet in duels, het toernooi of de Chef.
- Het fruit van de week en de dagpremie kiezen nu alleen fruit dat je hebt of mag kopen. De deegrol toont nu zijn lichte
  hout (een oude tekenfout maakte hem donker).

## Nieuw in v0.31.2: mildere messen vanaf level 80, en elk keukengevaar doet echt iets

- **Mildere messen.** Levels 1 tot 79 blijven gelijk. Vanaf level 80 krijg je meer waarschuwing en meer tijd tussen de
  messen, en komen twee en drie messen tegelijk later in elke stap. Level 100 speelt nu ongeveer zoals vroeger level 90,
  level 150 zoals vroeger 110 en level 200 zoals vroeger 135. Het blijft wel elk level iets moeilijker.
- **De rasp werkt nu.** Hij kwam vroeger meestal ergens anders terecht dan bij je fruit. Nu verschijnt hij op jouw hoogte:
  stap eruit tijdens de waarschuwing, of je bent 6 seconden traag ("Rasp: je bent traag!").
- **De vork en de deegrol** waarschuwen langer met de keukenbonus Rustige plank (vanaf level 61) en met de Vorkvrucht,
  zoals beloofd.
- **De schuivende plank** neemt je fruit nu ook mee als je met je vinger speelt, een klein stukje.
- **De kurk als aartsvijand:** hem ontwijken telt nu mee voor je wraak.

## Nieuw in v0.31.1: hoogstens 3 minuten per level op level 200, en geen FLOW-balkje meer

- Elk level duurt nog altijd wat langer dan het vorige, maar trager oplopend: ongeveer 25 seconden op level 9, 50 seconden
  op level 50, 1½ minuut op level 100, 2¼ minuut op level 150 en 3 minuten op level 200. Daarna komt er per level ongeveer
  een halve seconde bij.
- Het FLOW-balkje rechtsboven is weg. Fruit Fever blijft: vier keer "Net niet!" kort na elkaar en het begint. Alleen
  tijdens Fever zie je rechtsboven hoe lang het nog duurt.

## Nieuw in v0.31.0: levels worden trager en trager, en onbeperkt spelen is beperkt

- **Tragere levels.** Levels 1 tot 8 blijven gelijk. Vanaf level 9 duurt elk level wat langer dan het vorige: ongeveer 35
  seconden op level 10, 2½ minuut op level 50, 5 minuten op level 100 en 11 minuten op level 200. Level 200 kost nu zo'n
  18 à 20 uur spelen in plaats van 75 minuten.
- **Stappen.** Een lang level bestaat uit stappen ter grootte van een oud level. Elke stap geeft wat vroeger een nieuw level
  gaf: even rustige messen, een kans op een bonus, +5 sap, en om de 8 stappen een tussenspel.
- **Je balk blijft bewaard** tussen pogingen, dus elke poging brengt je verder.
- **Dubbel sap gaat naar je spaarpot.** Woensdag, de eerste poging van de dag en de verdubbelaar vullen je spaarpot, niet
  de levelbalk.
- **Onbeperkte hartjes:** 10 minuten, één keer per dag, na een filmpje. "Onbeperkt 24 uur" en het pakket van 30 minuten
  zijn weg.
- Testlijst: TESTLIJST-v0.31.0.md. Noteer vooral hoe lang je overleeft op level 100, 130 en 150.

## Nieuw in v0.30.9: dagopdrachten met tussenspelletjes tellen weer

- In v0.30.8 telden de dagopdrachten "Speel 1 tussenspel" en "Haal het doel van een tussenspel" niet mee. Dat is hersteld.

## Nieuw in v0.30.8: herstellingen na een grondige controle van de tussenspelletjes

- Stop je een munt-spelletje halverwege, dan heeft je volgende gewone poging niet langer een te laag plafond en eindigt ze
  niet meer plots op het Vandaag-scherm.
- Haal je het doel, dan zegt het spel ook "doel gehaald!" als je al tegen het plafond aan zit.
- Een munt-spelletje rekent met je echte level, niet met een lager startlevel. Het gebruikt ook de dubbele sap van je eerste
  poging van de dag niet meer op. Ook op het plafond van 600 telt elk punt.
- In een tussenspel bouw je geen combo meer op die daarna ongemerkt meetelt.
- Tussenspel-sap telt niet meer mee voor de fruitbonus, Plus en het filmpje "nog eens erbij" op het eindscherm. Zo blijft het
  echt onder het plafond. Je ziet het apart staan: "tussenspel +X sap".

## Nieuw in v0.30.7: tussenspelletjes groeien trager, met een plafond van 3000 sap op level 200

- **Waarom.** Op level 113 leverde een tussenspel meer dan 3000 sap op. De vermenigvuldigers stapelden: je fruit, je
  ervaring met dat fruit, de keukenmeester, woensdag en de sapverdubbelaar, samen tot ×14,5 op level 113.
- **Nu.** Elk level heeft een plafond dat meegroeit: 191 sap op level 9, 1721 op level 113 en 3000 vanaf level 200. Een los
  spelletje met een munt levert hoogstens 600 sap op. Hoe dichter je bij het plafond komt, hoe minder een extra punt nog
  oplevert, maar elk punt telt en het plafond zelf haal je nooit.
- **Voorbeelden** (Suikerstorm, sterk spelletje / perfect spelletje): level 9 zonder extra's 36 / 54; level 113 zonder
  extra's 219 / 333, met alles op woensdag rond 1080 / 1360; level 200 met alles samen hoogstens zo'n 2980.
- Testen: speel een tussenspel rond level 113 (op woensdag of met de verdubbelaar) en kijk of de beloning nu ver onder 3000
  blijft.

## Nieuw in v0.30.6: tussenspelletjes groeien mee met je level, en het kaarslicht flikkert niet meer

- **Tussenspelletjes groeien mee.** Een tussenspel telt nu in punten: een klontje is 1, een goudklontje 5, een "net niet" in
  de sprint 3. Elk punt is sap waard in verhouding tot je level. Een sterk spelletje levert overal ongeveer twee keer het sap
  van je level op (level 9: zo'n 50 sap, level 100: zo'n 420, level 150: zo'n 620). Er is geen maximum meer, dus elk extra
  klontje telt. Combo's en koortsrondes tellen in een tussenspel niet mee. Je fruit, de keukenmeester, een dubbele dag en de
  sapverdubbelaar tellen er wel bovenop. Het intro toont vooraf wat het doel waard is, en tijdens het spel zie je "Nu: +X sap".
- **Losse spelletjes (munten)** groeien mee tot level 150, zodat een munt nooit meer waard wordt dan een sappakket.
- **Kaarslicht (level 91 tot 120).** Het licht flikkert niet meer en de donkere rand beweegt niet meer: de warme kaarssfeer
  blijft, maar rustig.
- Testen: speel een tussenspel op een laag en op een hoog level en vergelijk de beloning. Speel rond level 91 tot 120 en kijk
  of de rand stil blijft.

## Nieuw in v0.30.5: muziek volgt het keukenblad overal, en de bananenschil werkt echt

- **Muziek.** Waar de echte muziek niet laadt (offline, de voorvertoning in Claude), speelde vroeger één klein deuntje voor
  elke keuken. Nu heeft elke keuken een eigen deuntje, met een eigen toonsoort, tempo en klank. Kan de browser een nieuw nummer
  niet meteen starten, dan blijft het vorige spelen tot je volgende tik, in plaats van stil te vallen.
- **Banaan.** Een mes dat over een gevallen schil gaat, glijdt nu echt uit: het blijft even haken, wiebelt, je ziet
  "Uitgegleden!", en daarna schuift het half zo snel verder. De beschrijving van de banaan zegt nu precies dat.
- Testen: speel met de banaan, wacht tot hij een schil laat vallen (om de 20 s) en blijf er vlakbij. Kijk op het pauzescherm welk
  muziekstuk speelt, voor en na een nieuw keukenblad.

## Nieuw in v0.30.3 en v0.30.4: seizoenen lopen door, en eerlijker spelen

- **Seizoenen lopen door.** Na Seizoen 1 (tot 30 november) volgt meteen Seizoen 2 "De Gouden Oogst" met de Gouden Perzik,
  en zo verder, telkens zes weken. Je vormen per seizoen blijven bewaard.
- **Geen betaald toeval meer.** Draaien aan het rad zijn niet meer te koop. Het filmpje op het rad geeft nu altijd 300 sap,
  en Plus verdubbelt het rad niet meer. Gekochte draaien die je nog had, blijven bewaard en worden later omgezet.
- **Duels zonder inzet.** Winnen geeft 150 sap, verliezen kost niets. Wie een vriendenduel verliest, draagt nog wel het Pannetje.
- **Oefenladder.** Het toernooi toont eerlijk dat je tegen computertegenstanders speelt en geeft geen rangprijzen meer.
- **Elke poging telt.** Verlaat je het eindscherm via de onderbalk of de terugknop, dan worden record, bonus en XP toch bijgeteld.
- **De webwinkel is een demo.** Kopen met geld kan alleen in de app; met sap kopen werkt gewoon.
- Testlijst: TESTLIJST-v0.30.3-0.30.4.md.

## Nieuw in v0.30.2: tussenspellen half zo vaak

- Het tussenspel in een poging komt nu om de acht levels (9, 17, 25, ...) in plaats van om de vier. De losse spelletjes met
  munten op het Vandaag-scherm blijven zoals ze waren.

## Nieuw in v0.30.1: statusregel in het spel

- "Overleeft nog 1 snee" liep linksboven in de levelregel bij een breed sapgetal. De tekst heet nu "Nog 1 snee vrij" en de
  levelregel schuift opzij als de statusregel ruimte nodig heeft (zoals de timer al deed).

## Nieuw in v0.30: Jouw Keuken

- Nieuwe knop **Keuken** in het menu: je eigen keuken met vier toestellen (snijplank, oven, koelkast, vitrine), elk vijf niveaus,
  te koop met sap. Ze maken sap terwijl je weg bent (5, 12 en 20 sap per uur per niveau; de vitrine geeft +10% per niveau),
  tot acht uur lang. Kom langs en tik "Haal op". Langer wegblijven kost niets, maar levert ook niets extra op.
- **Status**: Keuken, Bistro (5 niveaus), Restaurant (10), Sterrenzaak (15). Elke stap geeft een nieuwe bordskin om mee te
  spelen (Bistrotafel, Restauranttafel, Sterrenzaak), te kiezen in de Winkel.
- **Bestellingen**: elke maandag hangen drie chefs een briefje op: kleine opdrachten die je naar fruit en spelvormen sturen
  die je anders overslaat (bijvoorbeeld "drie pogingen van 40 s met de Kiwi", "win een Duel van de dag"). Beloning 400, 600 en
  800 sap; alle drie klaar: 1.000 extra.
- **Bezoek en fooi**: in je keuken zie je "Keuken van de week" met je vrienden (score: toestelniveaus × 10 plus fooien). Bezoek
  een vriend, bekijk zijn keuken en geef een fooi: jij betaalt 50 sap, hij krijgt 100. Eén fooi per vriend per dag.
- **Server:** de fooien en het keukenprofiel vragen een nieuwe deploy (zelfde commando als bij v0.29). Zonder deploy werkt
  je eigen keuken gewoon; bezoeken en fooien wachten tot de deploy.
- **Testvraag:** voelt de keuken als "iets dat op je wacht"? Zijn de prijzen van de toestellen haalbaar met wat je per dag speelt?

## Nieuw in v0.29: Duel van de dag, vriendenduels, rivalen en Seizoen 1

- **Duel van de dag** (Spellen): iedereen krijgt dezelfde messen, vanaf level 10, 90 seconden; score = sap. Je wordt gekoppeld aan een
  speler van jouw niveau die vandaag al speelde en ziet zijn fruit als schim over jouw plank bewegen, tot het moment waarop hij gesneden
  werd. Speelde nog niemand (of ben je offline), dan duelleer je met De Chef. Inzet 100 sap, de winnaar krijgt 200 (tegen De Chef 150).
  Eén duel per dag, kost geen hartje.
- **Vriendenduels**: open een vriend op het Vrienden-scherm en tik "Daag uit voor een duel". Jullie spelen allebei het duel van die dag;
  zodra beide scores binnen zijn, betaalt de verliezer 200 sap en draagt hij een dag lang het **Pannetje**, zichtbaar voor zijn vrienden.
- **Rivalen van de week**: twee spelers die net boven je staan. Haal ze in en je krijgt 300 sap; zij krijgen een berichtje. Elke maandag nieuwe.
- **Seizoen 1 · Het Laatste Gerecht**: zes weken, elke week een hoofdstuk tegen De Chef en zijn hakbijl (60 seconden overleven, met een eigen
  regel per hoofdstuk). Elk gehaald hoofdstuk geeft 500 sap en laat de Regenboogkiwi een stap evolueren (speelbaar, glinsterend, goud, gloeiend,
  ...). Alle zes gehaald: de kiwi blijft voor altijd van jou, plus de titel Seizoensheld en 2.000 sap. Hoofdstuk 1 staat open vanaf 19 oktober,
  hoofdstuk 2 vanaf 26 oktober, enzovoort.
- Pauzescherm toont nu welk muzieknummer speelt (handig om de keukenmuziek te controleren).
- **Server:** de duels, uitdagingen en rivalen draaien op de toernooiserver. Na het binnenhalen van deze versie opnieuw uitrollen vanaf de PC:
  `cd C:\Users\piete\dont-slice-me\native\tourney` en dan `firebase deploy --only functions,firestore`. Tot die deploy speel je het duel
  tegen De Chef en blijven vriendenduels en rivalen leeg.
- **Testvraag:** is 90 seconden een goede duellengte? Voelt de schim eerlijk? Is De Chef in hoofdstuk 1 haalbaar voor een beginner?

## Nieuw in v0.28: flow-meter, Fruit Fever en je aartsvijand

- **Flow-meter** rechtsboven: elke "Net niet!" vult hem een kwart, een snee maakt hem leeg. Hij blijft 4 seconden staan na een
  net-niet en loopt daarna in 40 seconden leeg: risico nemen loont dus nu, niet straks.
- **Fruit Fever**: bij een volle meter begint acht seconden koorts: de wereld vertraagt tot 60% (jij blijft even snel), elk nieuw
  klontje is goud, klontjes komen dubbel zo snel en alles telt dubbel. Gouden gloed, banner, en de muziek gaat een tandje sneller.
  Een snee maakt er meteen een einde aan.
- **Je aartsvijand**: het mes-patroon of keukengevaar dat jou het vaakst raakte, krijgt een naam (De Spieder, Het Kruis, De
  Pauwenstaart, De Vork, ...) en een paarse waarschuwingslijn in plaats van een rode. Ontwijk zijn hele patroon drie keer in één
  poging en je neemt wraak: 200 sap, de sticker *Wraak*, en de aartsvijand is de rest van die poging 35% trager. Op het eindscherm
  zie je hoe vaak je in Fever zat en hoe het tegen je aartsvijand ging.
- Twee nieuwe stickers in het album (*Koortsig* en *Wraak*) en een nieuw hoofdstuk in Hulp: "Flow en de Aartsvijand".
- **Testvraag voor jullie:** voelt Fever als een beloning of als chaos? Komt hij te vaak of te zelden? Is je aartsvijand herkenbaar?

## Nieuw in v0.27.1: uitroepteken bij Vandaag klopt weer

- Het uitroepteken bij Vandaag telde nog het ongespeelde Mes van de dag en het weekendspel mee, terwijl die sinds v0.23 onder Spellen staan. Nu betekent het alleen nog: dagreeks te innen, opdracht te ontvangen, Plus-kist klaar of een half uur hartjes in voorraad.

## Nieuw in v0.27: alle fruit kijkt stoned

- Elk fruit heeft nu een subtiele "stoned"-blik: lichte roze oogleden over de bovenste helft van de ogen (links iets lager), roze doorbloed oogwit met vier fijne adertjes en een lichte wal eronder, een blik die licht naar buiten drijft, een lichte blos, iets ongelijke wenkbrauwen en een licht scheve grijns. Geen tong (alleen de aardbei houdt de hare) en geen kwijl. De eigen kenmerken blijven: snor, zonnebril, monocle, kroon.
- Bang (als het mes nadert) en gesneden blijven zoals ze waren. Geen rook of andere drugsverwijzingen, dus de leeftijdsclassificatie verandert niet.
- De winkelbeelden en promovideo's zijn opnieuw gemaakt met de nieuwe gezichten.

## Nieuw in v0.26.1: een gehaald level staat meteen vast

- Tot nu toe werd je hoogste level pas weggeschreven als een poging afgelopen was. Wie het spel midden in een poging sloot, viel terug op het laatste afgeronde level. Nu wordt elk nieuw level in een gewone poging meteen bewaard, ook als je het spel daarna wegveegt. Mes van de dag en het testparcours tellen zoals voorheen niet mee.

## Nieuw in v0.26: je voortgang hoort bij jou

- **Nooit meer terugvallen**: elke opslag krijgt een volgnummer. Een browsertabblad dat achterloopt voegt eerst de nieuwere voortgang samen (hoogste level, record, ontgrendeld fruit, stempels) en overschrijft ze niet meer.
- **Opslag bij je profiel**: zodra je online bent, gaat je voortgang na elke wijziging ook naar de server, onder jouw spelersidentiteit. Bij het starten haalt het spel die kopie op en neemt ze over als ze verder staat.
- **Toestellen koppelen**: speel je op meerdere toestellen of in meerdere browsers (elke browser is voor het spel een andere speler), ga dan naar Hulp > Je voortgang meenemen > *Koppel een ander toestel*. Je krijgt een koppelcode van tien minuten; typ ze op het andere toestel bij *Ik heb een koppelcode*. Vanaf dan delen beide dezelfde voortgang, vrienden en toernooi. De opslagcode kopiëren blijft ook werken.

## Nieuw in v0.25: vrienden

- **Vrienden**: nieuwe knop in het menu. Je krijgt een vriendencode en een uitnodigingslink; wie het spel ermee opent is meteen je vriend en jullie krijgen allebei 300 sap (eenmalig per paar, maximaal tien beloonde uitnodigingen per speler). Een code intypen kan ook.
- Op het Vrienden-scherm spiegel je je aan je vrienden: level, record, fruit, dagreeks, pogingen, divisie, wie welk fruit al heeft dat jij nog mist, een kroontje voor de hoogste, "haal in"-hint naar de eerstvolgende boven je, en een vriendenladder voor het weekevenement.
- Het spel meldt zich nu zelf anoniem aan bij Firebase (ook in de webversie) en stuurt toernooirondes naar de server. De ladder op het scherm blijft voorlopig de simulatie; de echte uitslag van de server volgt in een latere versie.

## Nieuw in v0.24.4: contactadres van het spel

- Het contactadres in het privacybeleid en de winkelteksten is nu dont.slice.me@gmail.com. Opmerkingen in de broncode en de publieke documenten noemen geen persoonsnamen meer; alleen het privacybeleid noemt de uitgever, zoals de wet vraagt.

## Nieuw in v0.24.3: laatste Engelse teksten op het speelveld

- De banner van het tussenspel ("Tussenspel · even iets anders", "Tussenspel voorbij"), de titel van het Chefs Examen, het label "lokaas", het weekpas-icoon en de pop-ups van bonusvoorwerpen ("Goudvork!" en zo) zijn nu ook Engels in de Engelse versie. De automatische controle bekijkt voortaan de hele lijst van onvertaalde teksten.

## Nieuw in v0.24.2: klaar voor het testpubliek

- De testparcoursen van level 80 en level 100 staan niet meer in de hulptab.
- `UITROL-STAPPEN.md` is volledig herschreven: eerst de webtest met een testpubliek, dan de weg naar de Play Store, en een tabel met waar elk bestand en elke sleutel komt (promovideo's, advertentiefilmpjes, feature graphic, schermafbeeldingen, teksten, sleutels).

## Nieuw in v0.24.0: het spel heet nu Don't Slice Me!

Tot v0.23 heette het spel Fruitvlucht; de oude testlink werkt niet meer, gebruik de link bovenaan.

- De naam is in alle talen "Don't Slice Me!", ook in het Nederlands. Titel, logo, deeltekst en deelkaart, de naam van het Plus-abonnement, de winkelteksten, het privacybeleid en de Android-configuratie (pakketnaam `com.dontsliceme.app`) zijn hernoemd.
- Je opgeslagen voortgang blijft gewoon werken; ook de testlink blijft dezelfde. De promovideo's en winkelbeelden in `promo/` zijn opnieuw gemaakt met de nieuwe naam.

## Nieuw in v0.23.1: laatste Engelse restjes, nieuwe promovideo's en schermafbeeldingen

- Zes teksten die in het Engels nog Nederlands waren (voorraad onbeperkte hartjes, Plus-prijsknoppen, punten/vorken op de ladder, albumniveau, fruitmanden in de winkel) zijn vertaald; de automatische controle kijkt nu naar een veel langere lijst Nederlandse woorden en is weer schoon.
- De promovideo's (NL en EN) en alle winkelbeelden in `promo/` zijn opnieuw gemaakt met deze versie.

## Nieuw in v0.23: naam voor de ladder, Vandaag in drie delen, zachtere curve, levelgrenzen voor fruit

- Bij de eerste start kies je een naam voor de ladders (2 tot 16 tekens, ook later te wijzigen in het toernooi).
- Vandaag bevat nu dagreeks, opdrachten, Plus-kist en onbeperkte hartjes; Rad alleen het rad; Spellen het Mes van de dag, het weekendspel en het toernooi.
- De moeilijkheid loopt rustiger op tot level 200 en eindigt daar met maximaal drie messen tegelijk; vier en vijf messen zijn weg.
- Elk fruit vraagt naast sap ook een level: Druif 1 tot Drakenvrucht 60, Lychee 90, Stervrucht 110, Passievrucht 130.
- Engels opnieuw volledig nagelopen, ook in het toernooi.

## Nieuw in v0.22: het Keukentoernooi

- Elke week één evenement, vier in een maandelijkse cyclus: Sapstorm, De Lange Nacht, Chefs Estafette en Jacht op de Gouden Vork. Nieuwe tegel "Toernooi" in het menu.
- Elke dag 3 gratis tickets (+1 met Plus); extra via filmpje, 1.000 sap, pakketten of de Weekpas. Tickets kosten geen hartje.
- Divisies van 50 spelers (Houten tot Diamanten Lepel) met promotie en degradatie. De ladder is voorlopig gesimuleerd tot de server eraan hangt.
- Mijlpalen voor iedereen, weekprijzen tot 5.000 sap, Toernooimunten, de Toernooiwinkel en vier evenementsfruiten die je alleen hier kunt verdienen (Gouden Perzik, Nachtbes, Regenboogkiwi, Vorkvrucht).

## Nieuw in v0.21: fruit altijd boven je vinger, Plus met echte voordelen

- Het fruit zweeft nu altijd net boven je vinger, overal op het bord; geen sprong en geen omslag onderaan meer.
- Don't Slice Me! Plus: onbeperkte hartjes, +25% sap op elke poging, rad/dagreeks/opdrachten betalen dubbel, elke maandag een Plus-kist (1.500 sap + 1 hartje), het fruit van de maand blijft van jou na 10 levels ermee, en elk seizoen een exclusief hoedje (nu de Herfstbaret).

## Nieuw in v0.20: direct Opnieuw na een snee, volledig Engels, Plus zonder proef

- Na een snee kom je meteen op het eindscherm met Opnieuw; de tweede kans is de knop "Verder vanaf level N · filmpje" op datzelfde scherm (gratis op het testparcours). Zonder hartjes blijft het filmpje voor +1 leven op het hartjesscherm.
- De Engelse versie is nu volledig: alle schermen, de tussenspelen, Mes van de dag, de Fruitkaart, de winkel en de deelteksten; "sap" heet in het Engels "juice".
- De deelknop vermeldt straks de Play Store-link zodra die er is (nu de weblink).
- Don't Slice Me! Plus: de knop "7 dagen gratis" is weg.

## Nieuw in v0.19: ronde 4 (levels 100 tot 140) en het fruit springt over je vinger

- Het fruit glijdt niet meer door je vinger heen: het springt in één keer van boven naar onder je vinger (en terug), met een kleine marge zodat het niet flappert.
- Nieuwe lagen over de keukens: Kaarslicht (vanaf level 91) en Feestkeuken (vanaf 121).
- Nieuwe bonusvoorwerpen: Houten lepel (105), Schaduwfruit (115), Goudvork (125).
- Nieuwe gevaren: de knallende kurk (110), het lekkende vergiet (120), de handmixer (130) en de spatpan (140).
- Nieuw fruit: Stervrucht (vanaf 110) en Passievrucht (vanaf 130).
- Nieuwe keukenvoordelen: Honingvingers en Feestneus. Nieuw tussenspel: Confettiregen (vanaf 140).
- Testparcours ronde 4 in Hulp: start op level 100 en spring door naar elk nieuw onderdeel.

## Nieuw in v0.18.2: muziek volgt weer de keuken, knoppen bovenaan, grotere beloningen

- De muziek wisselt weer mee met de keuken, ook in het testparcours (de sprong 80 > 85 hield de Bamboe-track vast). Een track wordt niet meer definitief opgegeven na een onderbroken start.
- Home-knop en vlagje staan nu bovenaan naast je sap. Het vlagje toont de huidige taal; in het taalmenu houdt Nederlands de Nederlandse vlag.
- Het bord vult het scherm weer volledig, ook als de browser zijn adresbalk verbergt.
- Beloningen zijn tien keer groter: rad 100/200/300/500, opdrachten 100 en 200, dagreeks 100 tot 500, dagdoelen 250 per stuk + 500, weekendprijs +200, Fruitkaart-rijen 200 + 20 per level.
- Citroen: na de zure treffer is elk nieuw klontje 12 seconden lang goud.
- Mes van de dag: meer dan dubbel zoveel klontjes, zes op het bord, messen komen 20% sneller.

## Nieuw in v0.18: Engels en Nederlands, home-knop en vlagje

- Het spel start in het Engels, behalve op een toestel in het Nederlands of in België of Nederland: dan in het Nederlands. Met het vlagje (in het spel en onderaan het menu) wissel je altijd. De lange teksten in winkel, Vandaag en Hulp zijn in de Engelse versie nog deels Nederlands; dat groeit per versie.
- Tijdens het spelen staan linksboven een home-knop en het vlagje. Home pauzeert en vraagt eerst of je het level wilt verlaten; het vlagje pauzeert en laat je de taal kiezen.
- Nieuw in de repository: privacybeleid (privacy.html), winkelteksten (store/), jouw stappenlijst (UITROL-STAPPEN.md) en de Android-schil (native/) voor echte advertenties en aankopen.

## Nieuw in v0.17: Mes van de dag is een eigen proef

- Snelkookpan: iedereen start op level 10 en elk level is drie keer zo kort, dus het mes versnelt snel. Klontjes tellen enkel; het extra sap verdien je met de dagdoelen.
- Dagregel: elke dag één (om de drie dagen twee) regels, dezelfde voor iedereen: Blind mes, Dubbel mes, Donkere keuken, Spiegel, Stroop op de plank, Geen bonusvoorwerpen, Reuzenfruit, Krimpende plank, Jager. Je leest ze op het Vandaag-scherm voor je op Speel drukt.
- Dagdoelen: drie per dag, elk 150 sap; alle drie gehaald geeft +300 sap en een Chefstempel. Zeven Chefstempels: het hoedje Dagmes-speld.
- Het dagmes is zwart met een rode snede; de deeltekst noemt je level, tijd en dagregel.

## Nieuw in v0.16

- Delen loont: op het eindscherm staat bij de deelknop "+1 hartje". Wie de uitdaging deelt (of de tekst kopieert), krijgt elke dag één hartje.
- Nieuw op het eindscherm: "Filmpje: nog eens +X sap", het sap van die poging nog een keer na een beloningsvideo (één keer per poging).
- Reclame tussen pogingen (simulatie): hoogstens één op drie game-overs, minstens drie minuten ertussen, nooit in je eerste vijf pogingen en nooit tijdens het spelen. Plus en Reclamevrij zien ze niet.

## Nieuw in v0.15.1

- Fout opgelost: na een snee in het testparcours liep het spel vast. Nu krijg je gewoon de doorgaan-vraag (gratis op het parcours) en daarna het eindscherm; Opnieuw start het parcours weer op level 80.
- Iets makkelijker: de waarschuwing voor een mes duurt wat langer, messen komen iets minder snel na elkaar, en drie messen tegelijk beginnen pas vanaf level 50 (was 40).

## Nieuw in v0.15 (ronde 3: level 81 tot 110)

- Testparcours (via Hulp): een gratis poging die op level 80 begint en na elk uitgespeeld level (60 sap) doorspringt naar 85, 90, 95 en 100, waar het nieuwe meteen verschijnt. Telt niet voor records; sap houd je.
- Avondzon: vanaf level 81 ligt er warm avondlicht over de keukens.
- Nieuwe bonusvoorwerpen: Suikerspin (vanaf 85, een bel die drie sneden opvangt) en Honingpot (vanaf 95, alles staat 5 s stil en de klontjes drijven naar je toe).
- Nieuwe gevaren: de schuivende plank (vanaf 90, beweeg mee) en de keukenwekker (vanaf 100, bij het rinkelen vuren alle rode lijnen tegelijk).
- Lychee: nieuw fruit voor 18.000 sap, te koop vanaf level 90; haar schil groeit elke 30 s terug.
- Chefmedaille (hoedje) bij level 100, keukenbonus 12 "Rustige plank", en de Gereedschapskist in de winkel: vijf blijvende verbeteringen voor sap.

## Nieuw in v0.14.1

- De messen blijven sneller worden tot level 200 in plaats van te stoppen op 100. Vanaf level 120 kunnen er vier messen tegelijk komen, vanaf 160 vijf, met nieuwe patronen (ster, ladder met één gat, waaier van vijf).

## Nieuw in v0.14

- Sap heeft weer nut. Beter fruit kost veel meer (van 60 sap voor de druif tot 14.000 voor de drakenvrucht), hoedjes en hulpmiddelen ook. Een extra leven kost overal 3.000 sap: doorgaan na een snee, of een hartje bijkopen; 5 hartjes 12.000. Nieuw: een extra hartjesplek voor altijd (10.000, een tweede voor 25.000).
- Zonder hartjes kun je niet verder: wachten (20 minuten per hartje), een filmpje kijken of bijkopen met sap of geld. Kopen toont de pop-up en je kiest zelf wanneer je speelt.
- De blender zuigt nu echt: binnen de golven word je aangetrokken, dicht bij de messen hard; met een flinke veeg naar buiten ontsnap je aan de rand.
- Beter fruit loont: elke trede hoger op de fruitladder geeft +10% sap aan het einde van elke poging (kiwi +50%, drakenvrucht +160%) en 1,5% rustigere messen, bovenop de eigen eigenschap. Het staat op de fruitkaart en op het eindscherm.
- Nieuwe keukengevaren: pepermolen vanaf level 60 (in de wolk nies je alle kanten op), garde vanaf 70 (twee draaiende armen) en ijsblokjes vanaf 80 (glad, je glijdt door).

## Nieuw in v0.13.1

- De zeven muzieknummers staan erin en spelen per keukenblad; muziek staat nu standaard aan (uitzetten kan onderaan het menu). Het volgende nummer laadt alvast op de achtergrond, zodat een nieuwe keuken zonder stilte overvloeit.

## Nieuw in v0.13

- Beloningspop-up: alles wat je buiten een poging krijgt (rad, dagreeks, opdrachten, Fruitpas, winkel, Plus-cadeau, munt van de dag, nieuwe stickers, nieuw fruit) verschijnt groot in beeld met het icoon van wat je kreeg en de naam erbij. Tik om verder te gaan; meerdere beloningen komen na elkaar.
- Muziek: echte nummers per keukenblad komen in de map `music/` (menu.mp3 en keuken-1-houten-plank.mp3 tot keuken-6-nachtkeuken.mp3); het spel vloeit ze over bij een nieuwe keuken. Zonder bestanden speelt een klein ingebouwd deuntje. De Suno-prompts staan in `music/MUZIEK-suno-prompts.md`.
- Een lager startlevel (levelkiezer of "Speel" op de Fruitkaart) geldt nog voor één poging. Daarna ga je weer verder vanaf je hoogste level, ook als je een ander fruit kiest.
