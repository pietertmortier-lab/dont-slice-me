# Don't Slice Me! - promovideo en advertentievarianten

## Promovideo (30 s, staand 1080 x 1920, NL en EN)

Laatst gerenderd met v0.36.0 (1 december 2026); de schermafbeeldingen `screens/v0.36-<nummer>-<taal>.png` en de feature graphics zijn van dezelfde versie.

Bestanden: `dont-slice-me-promo-30s-nl.mp4` en `dont-slice-me-promo-30s-en.mp4`, gerenderd uit het spel zelf
(beeld voor beeld, 30 per seconde) met de menumuziek eronder. Gebruik per winkelvermelding de taalversie:
Nederlands (België) en Nederlands (Nederland) krijgen de NL-video, alle andere talen de EN-video; Play Console
laat per taal een eigen YouTube-link, feature graphic en schermafbeeldingen toe.

| Seconde | Beeld | Tekst NL | Tekst EN |
|--------:|-------|----------|----------|
| 0 - 3 | titelkaart: appel, logo | Jij bent het fruit. | You are the fruit. |
| 3 - 10 | een poging op level 8 (Marmeren blad), de appel ontwijkt messen | Ontwijk het mes. / Pak sap. Klim de levels op. | Dodge the knife. / Grab juice. Climb the levels. |
| 10 - 14 | het einde van keukengang 2 en het kaartje (+200 sap) | Elke 5 levels een keukengang | A kitchen course every 5 levels |
| 14 - 18,5 | Rijpe kersen: het einde van een ronde, dan 3 sterren | Tussenspellen met sterren | Mini games with stars |
| 18,5 - 22,5 | de keuken op level 45, het cadeautje op de koelkast gaat open | Je keuken maakt sap, ook als je weg bent | Your kitchen makes juice, even while you are away |
| 22,5 - 26,5 | Spelen > Duels: het willekeurige duel en het zoeken naar een tegenstander | Duel tegen andere spelers | Duel other players |
| 26,5 - 30 | eindkaart met knop | Gratis in de Play Store | Free on the Play Store |

Opnieuw renderen na een spelupdate: `tools/v036/media/make-media36.sh <map met het spel> <uitvoermap>` (staat in de
Land-Of-Mortar-repository bij het prototype).

v0.37: de promovideo van v0.36 blijft (ze toont geen Mes van de dag en geen album). De schermafbeeldingen van v0.37 maak je met
`tools/v037/media/make-media37.sh <map met het spel> <uitvoermap>`: `screens/v0.37-<nummer>-<taal>.png`. Een nieuwe feature graphic
of een nieuwe film met de Fruitmarkt maak je op je eigen pc.

## Vijf advertentievarianten (15 s, staand, voor TikTok, Reels, Shorts en Google App Campaigns)

Alle vijf zijn echte gameplay; de eerste twee seconden zijn de haak, de laatste drie de knop. Te maken uit
dezelfde opnames als de promovideo; per variant staan de scènes en de teksten.

1. **De fail** (humor). 0-2 s: appel wordt gesneden in slow motion, tekst "Oeps." 2-10 s: drie snelle sneden
   achter elkaar (kers, banaan, watermeloen), tekst "Jij bent het fruit." 10-15 s: eindkaart "Hoe lang overleef
   jij? Gratis." Doelgroep: iedereen, beste starter voor TikTok.
2. **Net niet** (spanning). 0-2 s: mes scheert rakelings langs de kers, "Net niet!" flitst. 2-10 s: reeks
   net-niet-momenten met oplopend level. 10-15 s: "Elke level iets sneller. Gratis in de Play Store."
3. **De Fruitmarkt** (variatie; vervangt sinds v0.37 "Het mes van de dag", want het Mes van de dag zit niet meer in het spel:
   gebruik die oude variant niet meer en zet een advertentie die nog loopt op pauze). 0-2 s: een keukengang is gehaald, de
   markt gaat open, tekst "Na elke keukengang: je Fruitmarkt." 2-10 s: de appel brengt fruit naar de kassa, klanten betalen,
   "SPITSUUR!" en "UITVERKOCHT!". 10-15 s: "Verkoop je fruit en verdien sap. Gratis in de Play Store." Doelgroep: spelers die
   van bouwen en verzamelen houden.
4. **De fruitsoorten** (verzamelen). 0-2 s: drakenvrucht spuwt vuur. 2-12 s: vier fruitjes met hun truc, elk 2,5 s
   (kersen twee levens, citroen spuit messen weg, avocado speelt verder als pit, granaatappel spat uiteen).
   12-15 s: "24 fruitsoorten. Welke ben jij?" Doelgroep: casual spelers die van collecties houden.
5. **De keuken** (variatie). 0-2 s: blender zuigt de appel aan. 2-12 s: vork, deegrol, hete pan, garde, ijsblokjes,
   keukenwekker, elk 1,5 s. 12-15 s: "Elke vijf levels een nieuwe keuken. Gratis." Doelgroep: spelers die
   bang zijn dat het saai wordt.

Meetplan: elke variant krijgt twee dagen 10 euro; de twee met de laagste kosten per installatie en de hoogste
dag-1-retentie krijgen de rest van het budget. Engelse versies: dezelfde beelden, teksten uit de tabel hierboven
vertaald, altijd zonder stem (werkt in elk land).
