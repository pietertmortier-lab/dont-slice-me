# Don't Slice Me! - App Store texts (iPhone, iOS 0.43.0) / winkelteksten iOS

Written 10 December 2026 for the first iPhone version (0.43.0 build 1), from the Play texts of v0.43 in `store/winkelteksten.md`
("Nieuwe winkelvermelding vanaf v0.43"). Paste each block as it is into App Store Connect > the app > the version (or App Information).
Every block sits between `<!-- store-ios ... -->` and a code fence; `tests/check-store-ios.py` (check 2485 and 2486) counts and checks exactly
these blocks. Apple counts characters (spaces included); the counts below were made by that script (Unicode NFC characters).

What changed against the Play texts, and why (App Review Guidelines of 16 Oct 2026, audit C sections 5.6 and 6):
- no Google Play, Android or Play Store anywhere (2.3.10); no "free" claim and no price (2.3.14 and the Play texts already dropped them);
- the mini games line names Pancakes and Confetti rain (the two mini games in the screenshots) instead of Ripe cherries and Pancakes;
- four lines of the Play text are left out so the description stays under 4000 characters with the new part: "Then you choose: keep
  playing ...", "Every new kitchen hazard explains itself ...", "Collect stamps on the Fruit Card ..." and "Playing time makes your fruit
  stronger ..." (and their Dutch twins);
- a new part PLUS AND PURCHASES: Plus is an auto-renewable subscription, so the description says what it gives, how it renews and where to
  manage it, and links the Terms of Use and the Privacy Policy (3.1.2, Apple's subscription page);
- the "What's New" field does not exist for the very first version in App Store Connect (it appears from the first update). The text below is
  ready for that update, or for the TestFlight field "What to Test" if you want a short line there.

Fixed fields for App Store Connect:
- Primary language: English (U.S.). Localization: Dutch. Both get every block below.
- Category: Games, subcategories Arcade and Casual.
- Privacy Policy URL (App Privacy): https://pietertmortier-lab.github.io/dont-slice-me/privacy.html
- Support URL and Marketing URL: see the blocks at the end. Keep the licence agreement (EULA) on Apple's standard one.
- The age rating comes from Apple's questionnaire (audit C 5.5); it is never written in these texts.

## English (primary language)

### Name (30 max)
<!-- store-ios en name 30 -->
```text
Don't Slice Me!
```

### Subtitle (30 max)
<!-- store-ios en subtitle 30 -->
```text
Dodge knives and duel friends
```

### Promotional text (170 max; you may change it at any time without a review)
<!-- store-ios en promo 170 -->
```text
Repair six broken squares, defend them in the Knife Raid and play The Great Rescue every week. You are the fruit: dodge the knife and duel your friends live!
```

### Description (4000 max)
<!-- store-ios en description 4000 -->
```text
You are the fruit. Dodge the knife.

In Don't Slice Me! you are the apple, the cherry or the dragon fruit, and a kitchen knife keeps slicing. Drag your finger, stay out of the red lines and grab sugar cubes and gold cubes. Brushed past a blade? Close call! Four in a row and you get Fruit Fever: everything turns gold, double juice, and the world slows down.

KITCHEN COURSES AND THE FRUIT MARKET
• Every 5 levels make up a kitchen course. Finish it and you get a juice prize, a lasting bonus and Leaves for the Square.
• After every new kitchen course you sell your fruit at the fruit market: fire it to your customers with your fruit catapult, earn juice and hire staff.

THE SQUARE
• With the Leaves from your levels you repair six broken squares: the Market Square, The Orchard, The Kitchen Garden, The Tropical Glasshouse, The Terrace and The Hill.
• Every square has 11 jobs and a festival once it is whole again.
• From Square 3 on, every square brings a new helper for the Knife Raid.

THE KNIFE RAID
• The knives attack your square. Place helpers such as Kriek, Lemon, Pumpkin and Carrot and save your fruit crates.
• 24 raids across six squares, with new knives and big bosses, and a Daily Raid every day.
• Win Seeds and make your helpers stronger.

DUELS
• Random duel: play 90 seconds against someone who wants to duel at the same moment, with the same knives. Nobody there after 3 minutes? Then you play a practice duel against a bot.
• Live friend duel: invite a friend, even while they are in a run. You see your friend's fruit move almost live.
• Duel as often as you like. Beat the same player 5 times and you win their trophy and a Trophy key for a lasting bonus.
• Add friends with a code or an invite link and see in the friends standing who has come furthest.

THE GREAT RESCUE EVERY WEEK
• The Kitchen Tournament: The Great Rescue every week in your own division.
• Swap fruit and save it before the knife falls, in 20 moves, without a clock.
• Daily missions with a Chef stamp, a daily streak, the Wheel of the day and the Fruit Pass with a track full of rewards you unlock by playing.

COLLECT AND BUILD
• Fruits that each have their own trick: cherries with two lives, a lemon that sprays every knife away, a watermelon that plays on as two halves, an orange whose segments grab sugar cubes for you.
• More than 200 levels; every five levels the kitchen changes, with hazards such as the fork, the blender, the pepper mill, the grater and the kitchen timer.
• Build up your own kitchen and later your Dining Room, and taste at your friends' places.
• Mini games with stars and records, such as Pancakes and Confetti rain.

FAIR PLAY
• Everything in the game can also be earned by playing.
• No paid random rewards: you always know exactly what you buy.
• In duels only skill counts: everyone may borrow any of the 20 classic fruits, and fruit bonuses do not count there.
• Rewarded videos are your choice. With Plus or Ad-free you see no ads at all and get the reward at once.
• Your progress is saved online; link a second device with a code.
• English and Dutch.

PLUS AND PURCHASES
• Plus is an auto-renewable subscription, monthly or yearly: no ads, unlimited hearts, +25% juice, double rewards for the streak and missions, and Fruit Pass Premium.
• Payment is charged to your Apple Account. Plus renews unless you turn it off at least 24 hours before the period ends; manage it in your Apple Account settings.
• Fruit Pass Premium alone lasts until the end of the month and does not renew. Ad-free and All-in-one are one-time purchases. Shop > Restore purchases brings earlier purchases back.
• Terms of Use: https://pietertmortier-lab.github.io/dont-slice-me/voorwaarden.html
• Privacy Policy: https://pietertmortier-lab.github.io/dont-slice-me/privacy.html

Questions or ideas? E-mail dont.slice.me@gmail.com.
```

### Keywords (100 max, commas without spaces, no word of the name)
<!-- store-ios en keywords 100 -->
```text
fruit,knife,arcade,reflex,tournament,multiplayer,kitchen,puzzle,casual,raid,defense,juice,cherry
```

### What's New (4000 max; from the first update on)
<!-- store-ios en whatsnew 4000 -->
```text
The first version of Don't Slice Me! for iPhone. Dodge the knife, repair six squares, defend them in the Knife Raid, play The Great Rescue every week and duel your friends live. Found a bug? E-mail dont.slice.me@gmail.com.
```

## Nederlands (localization Dutch)

### Naam / Name (30 max)
<!-- store-ios nl name 30 -->
```text
Don't Slice Me!
```

### Subtitel / Subtitle (30 max)
<!-- store-ios nl subtitle 30 -->
```text
Ontwijk messen, duelleer live
```

### Promotietekst / Promotional text (170 max)
<!-- store-ios nl promo 170 -->
```text
Herstel zes kapotte pleinen, verdedig ze in de Messenaanval en speel elke week De Grote Redding. Jij bent het fruit: ontwijk het mes en duelleer live met vrienden!
```

### Beschrijving / Description (4000 max)
<!-- store-ios nl description 4000 -->
```text
Jij bent het fruit. Ontwijk het mes.

In Don't Slice Me! ben jij de appel, de kers of de drakenvrucht, en een keukenmes blijft maar snijden. Sleep met je vinger, blijf uit de rode lijnen en pak suikerklontjes en goudklontjes. Rakelings langs een mes? Net niet! Vier keer na elkaar en je krijgt Fruit Fever: alles goud, dubbel sap, en de wereld vertraagt.

KEUKENGANGEN EN DE FRUITMARKT
• Elke 5 levels is een keukengang. Haal je hem, dan krijg je een prijs in sap, een blijvende bonus en Blaadjes voor het Plein.
• Na elke nieuwe keukengang verkoop je je fruit op de Fruitmarkt: schiet het met je Fruitkatapult naar je klanten, verdien sap en neem personeel aan.

HET PLEIN
• Met de Blaadjes uit je levels herstel je zes pleinen die kapot zijn: het Marktplein, De Boomgaard, De Moestuin, De Tropenkas, Het Terras en De Heuvel.
• Elk plein heeft 11 klusjes en een feest als het weer heel is.
• Vanaf Plein 3 brengt elk plein een nieuwe helper voor de Messenaanval.

DE MESSENAANVAL
• De messen vallen je plein aan. Zet helpers als Kriek, Citroen, Pompoen en Wortel neer en red je fruitkratten.
• 24 aanvallen over zes pleinen, met nieuwe messen en grote bazen, en elke dag een Dagaanval.
• Win Zaadjes en maak je helpers sterker.

DUELS
• Willekeurig duel: speel 90 seconden tegen iemand die op hetzelfde moment wil duelleren, met dezelfde messen. Is er na 3 minuten niemand, dan speel je een oefenduel tegen een bot.
• Live vriendenduel: nodig een vriend uit, ook als die net een poging speelt. Je ziet het fruit van je vriend bijna live bewegen.
• Duelleren mag zo vaak je wilt. Win je 5 keer van dezelfde speler, dan krijg je zijn trofee en een Trofeesleutel voor een blijvende bonus.
• Voeg vrienden toe met een code of een uitnodigingslink en zie in de vriendenstand wie het verst staat.

ELKE WEEK DE GROTE REDDING
• Het Keukentoernooi: elke week De Grote Redding in je eigen divisie.
• Wissel fruit van plaats en red het voor het mes valt, in 20 zetten, zonder klok.
• Dagopdrachten met een Chefstempel, een dagreeks, het Rad van de dag en de Fruitpas met een spoor vol beloningen dat je met spelen vrijspeelt.

VERZAMELEN EN BOUWEN
• Fruit met elk een eigen truc: kersen met twee levens, een citroen die alle messen wegspuit, een watermeloen die in twee helften verder speelt, een sinaasappel met partjes die klontjes voor je pakken.
• Meer dan 200 levels; om de vijf levels verandert de keuken, met gevaren als de vork, de blender, de pepermolen, de rasp en de keukenwekker.
• Bouw je eigen keuken en later je Eetzaal uit, en proef bij je vrienden.
• Tussenspellen met sterren en records, zoals Pannenkoeken en Confettiregen.

EERLIJK SPELEN
• Alles in het spel verdien je ook door te spelen.
• Geen betaalde toevalsprijzen: je weet altijd precies wat je koopt.
• In duels telt alleen hoe goed je speelt: iedereen mag elk van de 20 gewone fruitsoorten lenen, en fruitbonussen tellen daar niet.
• Beloningsvideo's kies je zelf. Met Plus of Reclamevrij zie je geen reclame meer en krijg je de beloning meteen.
• Je voortgang wordt online bewaard; koppel een tweede toestel met een code.
• Nederlands en Engels.

PLUS EN AANKOPEN
• Plus is een abonnement dat zich vanzelf verlengt, per maand of per jaar: geen reclame, onbeperkte hartjes, +25% sap, dubbele beloningen voor je dagreeks en opdrachten, en Fruitpas Premium.
• Je betaalt met je Apple-account. Plus verlengt vanzelf, tenzij je het minstens 24 uur voor het einde van de periode uitzet; dat regel je in de instellingen van je Apple-account.
• Fruitpas Premium apart loopt tot het einde van de maand en verlengt niet vanzelf. Reclamevrij en Alles-in-één koop je één keer. Winkel > Aankopen herstellen haalt eerdere aankopen terug.
• Voorwaarden: https://pietertmortier-lab.github.io/dont-slice-me/voorwaarden.html
• Privacybeleid: https://pietertmortier-lab.github.io/dont-slice-me/privacy.html

Vragen of ideeën? Mail naar dont.slice.me@gmail.com.
```

### Trefwoorden / Keywords (100 max, komma's zonder spaties, geen woord uit de naam)
<!-- store-ios nl keywords 100 -->
```text
fruit,mes,keuken,arcade,reflex,toernooi,multiplayer,puzzel,vrienden,duel,sap,kers,verdediging
```

### Wat is er nieuw / What's New (4000 max; vanaf de eerste update)
<!-- store-ios nl whatsnew 4000 -->
```text
De eerste versie van Don't Slice Me! voor iPhone. Ontwijk het mes, herstel zes pleinen, verdedig ze in de Messenaanval, speel elke week De Grote Redding en duelleer live met je vrienden. Een fout gevonden? Mail naar dont.slice.me@gmail.com.
```

## URLs and copyright (both languages)

### Support URL (required): the page with "7. Contact" (Dutch) and "Contact" (English) and the e-mail address
<!-- store-ios all support 255 -->
```text
https://pietertmortier-lab.github.io/dont-slice-me/voorwaarden.html
```

### Marketing URL (optional): the root of your own site, where app-ads.txt is (AdMob reads it from this field for iOS)
<!-- store-ios all marketing 255 -->
```text
https://pietertmortier-lab.github.io/
```

### Copyright (App Information; Apple puts the year and the holder after a ©)
<!-- store-ios all copyright 200 -->
```text
2026 Don't Slice Me!
```

Notes on the URLs (checked 10 December 2026):
- The support page loads and shows the contact e-mail in both languages. Its intro still says the game is the Android app on Google Play;
  docs-ios adds the iOS paragraph there. Never use `/dont-slice-me/` alone (that is the old web game).
- The marketing URL: `https://pietertmortier-lab.github.io/app-ads.txt` is online (the AdMob line), but the root page itself answers
  "404 Not Found" today. Before you submit, either put a short page (index.html) in the repo `pietertmortier-lab.github.io` that names the game,
  the e-mail address and both stores in neutral words, or leave the Marketing URL empty until then (it is optional; AdMob then cannot
  check app-ads.txt for the iOS app).
- The copyright line holds no personal name. Apple asks for the owner of the rights; if you want your own name there, type it yourself in
  App Store Connect (for example "2026" and your name).
