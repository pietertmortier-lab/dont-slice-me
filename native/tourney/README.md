# Keukentoernooi server (Firebase)

The game ships with a simulated division (49 seeded opponents) so the whole tournament can be played and tested without a server. This folder holds the real backend: one HTTPS Cloud Function with nine actions (tournament, profile, friends), a scheduled close on Sunday 23:00 (Europe/Brussels), Firestore rules, and anonymous Firebase Auth for identity.

## Deploy (once, on the developer's PC)

1. https://console.firebase.google.com: create a project `dont-slice-me`, register a **Web app** (its `firebaseConfig` goes into `native/bridge.js` as `FIREBASE_CONFIG`), enable **Authentication → Anonymous** and **Firestore** (production mode, `europe-west1`). Cloud Functions need the Blaze plan.
2. Install a current Node LTS (24 or newer) and the Firebase CLI: `npm install -g firebase-tools`, then `firebase login`.
3. In this folder: `npm install`, `firebase use --add` (pick the project), `firebase deploy --only functions,firestore` (rules and the composite index for the group lookup).
4. Copy the URL of the `tourney` function from the deploy output into `native/bridge.js` (`FV_TOURNEY_URL`). The Capacitor app then talks to the server; the web version keeps the simulation.

## API (POST JSON, `Authorization: Bearer <Firebase ID token>`)

| action   | body                                        | reply                                                |
|----------|---------------------------------------------|------------------------------------------------------|
| `submit` | `ev, score, seconds, level, division, name` | `{ ok, group, division, week }` (best score is kept) |
| `ladder` | `level, division`                           | `{ rows: [{name, score, me}], rank, event, week }`   |
| `result` | –                                           | `{ result: { rank, prize, nextDivision, fragment } }` once per week |
| `meter`  | –                                           | `{ total }` forks of the hunt this week              |
| `fork`   | `n`                                         | adds forks to the meter                               |
| `profile` | `name, level, best, fruits, hat, streak, runs, stamps, division, weekKey, weekEv, weekScore` | `{ ok, code }`: upserts the public profile and hands out the player's friend code |
| `befriend` | `code` | `{ ok, friend, reward }` or `{ ok: false, error: 'unknown' \| 'self' \| 'full' }`: both players become friends; the first time the inviter gets a pending 300-sap reward |
| `friends` | – | `{ ok, code, friends: [profile…], rewards: [{ from, sap }] }`; pending rewards are handed out once |
| `unfriend` | `uid` | removes the friendship in both directions |
| `save` | `data` (FV1 code), `rev`, `level`, `runs` | stores the save blob of this identity unless the stored one is ahead |
| `load` | – | `{ ok, data, rev, level }`: the stored save, if any |
| `linkcode` | – | `{ ok, code }`: an eight-character code, valid ten minutes, to join this identity from another device |
| `link` | `code` | `{ ok, data }`: this device becomes an alias of the code's identity (`devices/{uid}.primary`) and receives its save |
| `invitepeek` | `code` | `{ ok, name }` or `{ ok: false, error: 'unknown' \| 'self' }` (v0.32.9): the name of the player whose Google Play invite (referrer `f=CODE`) installed the app; works before the new player has a name; never the uid |
| `mrtop` | – | `{ ok, rows: [{ name, level, stars, kist, me }], place, mine }` or `{ ok: false, error: 'rate' }` (v0.38, cap `mr1`): the Meesterlijst, see "Meesterlijst (v0.38)" below |

Plausibility: a score above `seconds × MAX_PER_SEC[event] + 50` is refused. Groups fill to 50 per division in order of arrival; a player stays in their group for the week. `closeWeek` writes a `results/{uid}` document per player (rank, prize, promotion/relegation, fragment for the top 10) that the client claims once.

## Duels, challenges and rivals (v0.29)

- `duelfind` `{ day, level }` -> `{ opp }`: a finished entry of today's duel from a similar level band (its score, time and ghost path), or `null`.
- `duel` `{ day, score, seconds, level, fruit, name, ghost, t, vs, vsScore }`: stores my entry once per day (`duels/{day}/entries/{uid}`), notes the picked opponent, settles friend challenges whose both sides played.
- `challenge` `{ uid, day }`: challenges a friend to today's duel (`duels/{day}/challenges/{a_b}`); the loser pays 200 juice and wears the pan hat for a day (applied client-side from the note).
- `friends` now also takes `{ day }` and returns `notes` (duel results, challenges, picks, passes; handed out once) and today's `challenges`. (v0.33.2 int-fix1: at most 20 notes per call; the rest stay for the next call, nothing is dropped.)
- `rivals` `{ level, keep }` -> two profiles just above my level (fresh views of `keep` while the week lasts); `passed` `{ uid }` notes a rival that I passed them.
- Deploy again after pulling: `firebase deploy --only functions,firestore` from this folder. No new indexes are needed (equality filters and a single-field order on `profiles.level`).

## Kitchens (v0.30)

- `profile` also takes `kitchen` `{ lv: {plank, oven, koelkast, vitrine}, tier, fruit, hat, tips, score }` and `friends` returns it per friend, so friends can visit each other's kitchen from their profile data.
- `tip` `{ uid, day }`: once per friend per day; the receiver gets 100 juice by note (`tips/{day_from_to}`), the giver pays 50 client-side.

## Duels per hour and friends by name (v0.32)

Deploy again: `firebase deploy --only functions,firestore` (or `npm run deploy`, which now does the same) from this folder. This deploys the function, the rules for the new collections and four composite indexes (`ghosts` by band and age; `challenges` by receiver and status, by receiver and age, by sender and age). Wait until the console shows the indexes as built (a few minutes) before testing. Optional, once: a TTL policy so ghosts of players who stopped disappear after three days (an active player overwrites his own 20 slots anyway): `gcloud firestore fields ttls update expireAt --collection-group=ghosts --enable-ttl --project=dont-slice-me`. Since v0.32.2 the TTL is also listed in `firestore.indexes.json` (`fieldOverrides`, ghosts.expireAt, `ttl: true`), so a deploy keeps it and no longer asks to delete it; if an older copy of the file ever asks "delete these field overrides?", answer N. Everything is backward compatible: older clients keep the day-based duel, the old `challenge` flow and instant code friendships; the new client falls back to them when `hello` is unknown.

| action | body | reply |
|--------|------|-------|
| `hello` | - | `{ ok, v: 32, caps: ['find', 'request', 'duel2'], inbox: { req, duel } }`: what this server can do and how many friend requests (of the last two weeks) and open friend duels wait (v0.32.3: `v: 33`, `duel3`, `inbox.notes`) |
| `duelfind` | `v: 2, day, level, seen: [seed], challenge?` | `{ opp: { id, seed, name, fruit, level, score, t, ghost } }` or `null`: a ghost of the last 48 h of my level band (then the bands next to it), never mine and never a seed in `seen`. With `challenge`: the friend's seed and ghost; the first call starts the friend duel (`playing`), a second call is answered only within 20 s (a retry after a slow answer), later `error: 'playing'`. No uid. |
| `duel` | `day, seed, score, seconds, level, fruit, name, ghost, t, quit, vsGhost, challenge?, challengeTo?` | `{ ok, stored, settled, challenge, error }`: stores the duel as a ghost in one of the player's 20 slots, at most 5 (+1) an hour per player, the window anchored at the duel's start (`{ stored: false, limit: true }` beyond); `seconds` is bounded by `t` (at most 95 s); `vsGhost` counts the played ghost (only on its own seed) for its owner's daily summary note; `challenge` settles a friend duel (also beyond the limit); `challengeTo` (a friend's uid) opens one (`error: 'already' \| 'notfriend' \| 'oldapp' \| 'seen' \| 'quit' \| 'limit'`). A friend duel that was started but whose score never comes counts as 0 after 3 minutes. A duel on the day's seed also writes the old daily entry. Without `seed` the old day-based action runs, with the same bound on `seconds`. |
| `challenge` | `uid, day` | unchanged, except `error: 'newapp'` when the friend's client plays friend duels v2 (an old challenge would never be settled) |
| `findplayer` | `q` | `{ players: [{ ref, name, level, fruit, tag, friend }] }`: exact name, and names that start with `q` from three letters; at most 8; only players whose new client allows it (`findable`); 20 searches per 10 minutes per player and 60 per address (`error: 'slow'`) |
| `friendreq` | `ref` | `{ ok, sent }`, or `{ ok, friend, reward, mutual }` when the other player had asked me already; asking again sends no second note; after a refusal `error: 'unknown'` for a week; `error: 'unknown' \| 'self' \| 'full' \| 'friends' \| 'slow'` (20 requests a day, 20 open per receiver; requests expire after two weeks) |
| `friendans` | `ref, yes` | accepts (both become friends, the requester gets a note) or refuses a request |
| `friends` | `day` | now also `requests: { in, out }` and `duels2` (every open or started friend duel v2 and the newest settled ones); the daily ghost summary arrives as a `ghostsum` note; each friend has `v2` (their client plays friend duels v2) |
| `profile` | also `findable`, `fruit` | stores `nameKey` (lowercase, without accents) when `findable` is true and the client version `cv`; every profile gets a public `ref` (10 characters, not the friend code) |

- Rewards: `befriend` and accepted requests pay `FRIEND_SAP` once per pair (`pairs/{a_b}`); the inviter at most 10 times (`inviteRewards`), the joiner at most 10 times (`joinRewards`).
- Privacy: name search returns name, level, fruit and a tag (`#` + three characters of `ref`); never a uid, a friend code, a save or activity. Ghost ids are a hash, not the uid. A player can switch `Anderen mogen mij vinden op naam` off; old clients are never findable. The search limit per address stores a hash of the address, never the address. Update privacy.html sections 5 and 6: findable by name (default on, can be switched off), friend requests (kept two weeks; a refusal one week), duel ghosts kept three days and several duels per hour.
- New collections (function only, deny-all rules): `ghosts`, `duelwin`, `limits`, `requests/{uid}/in|out|refused`, `challenges`, `duelsum`, `pairs`.
- Optional hardening for the owner: Firebase App Check on the function makes scripted anonymous accounts much harder.

## Duels per day, unlimited friend duels and duel tickets (v0.32.3)

Deploy: `firebase deploy --only functions` from this folder (only the function changed; the rules and the indexes stay as
they are, so `firebase deploy --only functions,firestore` does no harm either). Deploy it together with the v0.32.3 game:
an older game keeps working (it still limits itself to five duels an hour), and the new game also works against the
v0.32 server, except that friend challenges then still count against that server's hourly limit.

- Random (public) duels: at most 15 per player per game day (`duelwin/{uid}` now holds `{ day, n, gk }`; the day is the
  game day, 07:00, of the duel's start): 5 free, 2 more after a video each and up to 8 with duel tickets. The client keeps
  the exact split; the server only refuses the 16th (`{ stored: false, limit: true }`). Duel tickets are earned only by
  completing an album set (10 per set in the first phase, 30 in the second); they live in the save, the server never sees them.
- Friend duels are unlimited: a duel with `challengeTo` (you challenge a friend) or `challenge` (you play a friend's
  challenge) never counts and its ghost never goes into the public `ghosts` pool. No sap prize for friend duels (client).
- Challenges are per direction: `challenges/{from}-{to}` (v0.32 used `{a_b}`; open ones keep working). `error: 'already'`
  only while your own challenge to that friend is open, so the friend can challenge you back meanwhile.
- `hello` -> `{ ok, v: 33, caps: [..., 'duel3'], inbox: { req, duel, notes } }`: `notes` counts the notes and rewards that
  wait. The game asks `hello` at start, when it comes back to the foreground and every three minutes while it is open, and
  `friends` only when something waits; the challenge and the result arrive as in-game cards, never as phone notifications.
- Notes: a challenge note has `id` (the card's Speel button plays it); a result note has `ch: 'from'` (the challenger's) or
  `ch: 'to'` (the friend's), and `forfeit: true` when a started challenge never got its score.
- `profile` stores `pv` (the v0.32.3 game sends `pv: 33`: it polls for challenges and shows them as in-game cards; an older
  game that sends `findable` resets it to 0), and every friend row (`profileView`) has `v3: pv >= 33` next to `v2`. The game
  tells a challenger before the run when a friend has `v2` but not `v3` (an app that only shows the challenge under
  Vrienden > Duels), and lets him send it anyway.
- Plausibility (`seconds` bounded by `t`, at most 15 sap a second + 50) and everything else is unchanged.

## Save history (v0.32.2)

Next to the one cloud save per player (`saves/{uid}`), the `save` action keeps one copy per day: the first save of each UTC
day goes to `saves/{uid}/history/{YYYY-MM-DD}` (`data`, `rev`, `level`, `runs`, `savedMs`), and copies older than the last 7
days are deleted. Cost: one extra write (and one small list) per player per day.

Restoring a broken save by hand (Firebase console > Firestore):
1. Find the player's uid: `profiles` (by `name`) or `codes/{friend code}`.
2. Open `saves/{uid}/history` and pick the last day before the problem; copy its `data` (it starts with `FV1.`).
3. Put that `data` into `saves/{uid}` (field `data`) and set its `rev` to the copy's `rev`, so the server and the device agree.
4. Send the same `FV1.` code to the player: tandwiel > Je voortgang meenemen > opslagcode plakken. The game restarts with it.
Deleting a player on request (privacy.html section 14) includes `saves/{uid}/history`.

## Live friend duels and push (v0.32.5)

A friend invites a friend to a live 1-on-1 duel: an in-game card (or a push when the friend's app is closed), a small lobby, 2 minutes to
come back for whoever is not there (with one push; the 2 minutes count from that push), a 15 s countdown or the host's [Start nu], a start
fixed 6 s ahead on the server clock (so both phones show the whole 3-2-1),
both play the same round at the same moment and see each other's fruit (5 s behind) and score, and the server decides the winner. No
realtime listeners and no scheduler: the lobby state is derived from timestamps (the 2-minute rule holds even when nobody polls) and is
written by whoever calls next. Friend duels stay unlimited and give no sap; the head-to-head record and the counted wins are status.

### Actions (POST, `Authorization: Bearer <id token>`; every `ld*` reply has `now`, the server time in ms)

| action | body | reply / notes |
|---|---|---|
| `hello` | - | adds `caps` `live`, `push` (only when the secret is set and `web-push` loads), `ldpow` (when a duel power exists; none yet) and `vapid` (the public key); writes `firstMs` once from Firebase Auth |
| `ldpoll` | `busy, lang, hide` | `{ inv, out, lobby }`: presence (written at most every 25 s), the invite for me, my own invite (a refusal or expiry once), my lobby (read-only evaluation; a closed or finished one once); settles a duel nobody reports any more (110 s after its start) |
| `ldfriends` | - | `{ on: [{ uid, lv, on, busy, pu }] }`: the green dots, friends only, never for a player who hides it |
| `ldinvite` | `to, again` | `{ id, exp, here, pushed }` or `error`: `notfriend, oldapp, theyasked, inlobby, open, offline, busy, noday, soon (why no / same / miss), slow`; one transaction. `miss`: two invites in a row to the same friend stayed unanswered, the next one 30 minutes after the last. For a friend who hides her online status the reply is always `here: false` (and `pushed: 1` when her game is open) |
| `ldcancel` | `id` | `{ cancelled }`; one transaction |
| `ldanswer` | `id, yes, fruit, v, pw` | yes: `{ lobby }` (a second tap or device gets the same lobby; the inviter's hourly invite count goes down by one); no: `{ refused: true }`; `gone, cancel, busy, inlobby`; one transaction |
| `ldlobby` | `id, fruit, leave, start, act, v, pw` | `{ lobby }`; `gone` (with the view only for a seat that was removed: `kickedMe`; nothing for anybody else), `otherdevice`; joining needs `act` (a tap); a joined seat's poll keeps the presence fresh (every 25 s); the push decision; one transaction |
| `ldset` | `id, powers, fruit` | host only, before the start: `nopowers` while no power exists, `fruit` 'any' or 'same:<fruit>' |
| `ldbeat` / `ldend` / `ldres` | `id, t, s, k0, p, dead, pz, pause, lag, ev` (+ `quit, died, ghost, gt`) | `{ startAt, started, o, evOk, evNo, res, wait }`; `early, late, left, gone, otherdevice`; positions at most once a second, `t` bounded by server time, `s` by 15 sap a second + 50, frozen after the cut; one final; the beats keep the presence fresh (every 25 s, busy); `ldres` only asks for the result (the game-over calls it every 3 s) |
| `ldpush` | `kind 'web' / 'fcm', sub / tok, lang, inv, off, tz` | `{ n }`; `endpoint` (only known push services), `token` |
| `friends` | - | each friend also `rec { w, l, d }, lv, on, busy, pu`; top level `ld` (my counted wins) |
| `duel` | - | a settled 24 h challenge writes the record and the counted wins; the reply has `ld` (my stats, `r`, `rec`, `counted`, `why`) |
| `duelfind` v2 | - | a challenge made from a live no-show has `opp.same: 1` (the client plays the same round) |

The duel powers are reserved, not built: events in the beats (`ev: [{ i, k, lead, dur, to }]`) are stamped by the server on the shared
duel clock (`at = now - startAt + lead`) and relayed to the other phone, but only when the lobby has `opts.powers`, the kind exists in
`LD_POWERS` (empty) and in every seat's `pw`, and `ldPowerOk` (a stub that returns false) agrees.

### Documents (all function-only; `expireAt` has a TTL policy)

| document | what | kept |
|---|---|---|
| `profiles/{uid}` | new fields `lv, ldSeen, ldBusy, ldHide, ldIn, ldOut, ldLast, ldNo, ldMiss, ldLobby, ldDone, ldPuUntil, ldTz, firstMs, actDay, actBits, actFrom` | with the profile |
| `ldinv/{id}` | the invite (`from, to, names, exp, state, lobby`) | about a day after it ends (TTL) |
| `ldlobby/{id}` and `ldlobby/{id}/live/{uid}` | the lobby (seats, times, seed, result) and each player's run (positions, score, events, final, ghost) | about a day (TTL) |
| `ldpush/{uid}` | at most 4 push subscriptions (web endpoint and keys, or an FCM token; language, time zone, until, `fail`) | 60 days after the last refresh (TTL); at once on 404/410; after 5 pushes in a row that the push service refused |
| `h2h/{a_b}` | the record of a pair of friends and their counted wins today | as long as the players exist |
| `duelstats/{uid}` | counted wins (`won`), wins, losses, draws, played, distinct friends | as long as the player exists |
| `friends/{uid}/of/{other}` | `w, l, d`: a mirror of the record on the friendship | with the friendship |
| `limits/ldinv_{uid}`, `limits/ldpushin_{uid}` | 10 invites an hour that nobody accepted (an accepted invite gives its count back, so rematches are unlimited), 3 invite pushes an hour to one player | as the other limits |

A win counts for the later milestone ladder only when the server decided a 1-on-1 friend duel (live or 24 h challenge) and none of these
holds for the loser: a draw, a forfeit, stopped or dropped out, played less than 30 s, less than 5 sap, friends for less than 24 h, an
account younger than 7 days (Firebase Auth), below level 15, played on fewer than 3 game days of the last 14; and at most 3 a day per pair
and 10 a day per player (the game day starts at 07:00 Belgian time). The played days are recorded only from this version on (`actFrom`
is the first recorded game day of a profile): on a profile's first and second recorded day 1 and 2 played days are enough, so wins count
from the day of the update; from the third day on the rule is 3 of the last 14.

### Deploy (Windows, in the repo; the key pair never lands in a file)

Step 1, ONLY THE VERY FIRST TIME: make the Web Push key pair and store it straight in Google Secret Manager.

```
cd prototypes\dont-slice-me\native\tourney
npx web-push@3.6.7 generate-vapid-keys --json | firebase functions:secrets:set LIVEDUEL_VAPID --data-file -
```

Never run that line again: a new key pair makes every existing web subscription useless (the push services answer 403), so nobody gets
a notification until each player's game has noticed the new key (it then subscribes again by itself, at the latest the next time the
game is opened; the server drops a subscription after 5 refused pushes in a row). The function declares the secret, so a deploy stops
without it.

Step 2, every deploy:

```
cd prototypes\dont-slice-me\native\tourney
npm install
firebase deploy --only functions,firestore
```

The deploy adds the rules, the four TTL policies (`ldinv`, `ldlobby`, `live`, `ldpush`) and gives the function access to the secret.
Never put the keys in `index.html`, `bridge.js` or a commit. Then publish the game (`index.html`, `sw.js`).

The Android app (v0.33.2 push332, nothing to change in the code any more): add an Android app in the Firebase console (package
`com.dontsliceme.app`), download its `google-services.json` into `native\android\app\`, then in `prototypes\dont-slice-me\native` run
`npm install` (it installs `@capacitor/push-notifications` 8.1.3 and `@capacitor/local-notifications` 8.3.1 from package.json) and
`npm run sync`, and build. `npm run sync` prints `app push (FCM): ON` when the file is there and names the app; it then writes
`window.FV_FCM_FILE = true` at the top of `www/bridge.js`. Without the file it prints `OFF` and the app never calls the push plugin's
`register()` (which would crash the app without Firebase): the game then shows "Meldingen werken nog niet in deze versie van de app" or
only the phone's own reminders. The Capacitor Android template applies the Gradle plugin `com.google.gms.google-services` only when the
file exists (check `android/app/build.gradle` for that block once).

### All notifications (v0.33.2 push332, Pieter 1A 2A 3A 4A 5A 6A 7B)

| What | Where | Rules |
|---|---|---|
| `frplay` "Lotte speelt nu" | `ldpoll` of the friend who comes back after 3 hours away, only with `tell` (Laat vrienden weten wanneer ik ga spelen, off by default); never when `ldHide` | to friends with a v 2 subscription and `fp`; not when the friend is in the game, sleeps (21-8 on its phone), muted the player or did not play for 14 days; 1 per friend and 2 a day; a friend within 15 min of the previous one joins it (not counted): the phone keeps its first notification (an FCM update would sound again), a browser's is replaced quietly by "Tom en nog 1 vriend spelen nu"; TTL 10 min, priority normal, channel `vrienden` |
| `chal` 24 h challenge, `freq` friend request | `duel` with `challengeTo`, `friendreq` | only when the friend's game is not open and the friend played in the last 14 days; `chal` honours the mute; category `fc` |
| `tnend` / `tnres` | scheduled `pnWeek` (Sunday 16:00 / Monday 09:00 Brussels) | web subscriptions with `gt` only (the app plans these locally); 1 a day |
| all new kinds | `pnSend` | quiet hours 21:00-08:00 on each phone; at most 3 a day per player (2 when a phone of that player plans its own game reminders: `loc`); counters in `ldpush/{uid}.cnt` (a friend only as a 12-char hash, no name; the counter starts again with the first notification of a new day; the account deletion removes the hash from its friends' counters) |

New fields: subscription `v: 2, fp, fc, gt, loc` (an older client's subscription has no `v` and keeps getting only `ldinv`/`ldlobby`);
profile `ldTell`, `frAt` (last fan-out), `ldFrUntil` (can get frplay), `pnTz`, `pnMute` (at most 50 friend uids; set only by
`pnmute { to, on }`, never from `ldpush`, so a device with an older save cannot undo a mute; cleaned by `unfriend` and by the account
deletion). `ldinv` is not pushed to a friend who muted the inviter. `hello`: `v 35`, caps `pn2` (the game shows "Geen meldingen over X" and
the new Settings rows only with it).

### Cost (measured on the mock, billed like Firestore, the device lookup of every call included)

| scenario | reads | writes | calls |
|---|---|---|---|
| one live duel, both play 90 s (20 s waiting, about 20 s lobby, the run, the result) | 360 | 104 | 98 |
| one live duel, one player cut at 10 s (his game-over asks for the result every 3 s: 4 reads a call) | 360 | 74 | 98 |
| Vrienden open for 2 minutes with 50 friends (green dots every 60 s above 20 friends) | 329 | 5 | 16 |
| one minute on a menu (presence every 10 s) | 12 | 2 | 6 |

At 0.03-0.06 dollar per 100,000 reads and 0.09-0.18 per 100,000 writes one live duel costs about 0.02-0.04 dollar cent. With 800 players a
day (10 minutes on menus, one live duel per five players) that is about 3 to 6 dollar a month; nothing costs anything when nobody plays.
Levers if needed: the menu poll every 20 s instead of 10 s, beats every 4 s.

### Deleting a player's data on request (privacy.html section 14)

Besides the existing list: the live-duel fields of `profiles/{uid}` (above; v0.33.2 push332: also `ldTell`, `frAt`, `ldFrUntil`, `pnTz`, `pnMute`, the account's uid in other players' `pnMute` and its hash in their day counters `cnt.by`); `ldpush/{uid}` (with its day counter `cnt`); `duelstats/{uid}`; the `h2h` documents whose
`a` or `b` is the uid (console: filter `a == uid`, then `b == uid`); `limits/ldinv_{uid}` and `limits/ldpushin_{uid}`. The mirrors on
`friends/*/of/{uid}` go with the friendships. Invites, lobbies and live documents expire by themselves within about one to two days
(Firestore TTL deletes typically within 24 hours after `expireAt`).

## Costs

Firestore reads are the main cost: one ladder read per screen open (≤ 50 documents). At 10,000 players that is a few euros a month on the Blaze plan; the Spark plan covers the first tests.

## v0.32.8 own statistics (daily totals, no analytics service)

Pieter's choice "A, onze eigen telling": the function adds daily totals to `stats/d_YYYYMMDD` (the UTC day; in Belgium 01:00-01:00,
in summer 02:00-02:00). A stats document holds counters only: `act` / `act_app` / `act_web` / `act_unk` (players active that day, each
once), `nw_*` (new players), `runs_*` (rise of the cloud save's run count; not on a player's first save; at most 300 a call), `lvUp`,
`lvlMax` (the day's highest level: read, then an update guarded by the read's updateTime, no transaction), `tr` (tournament rounds),
`du` (random duels), `fdSent` / `fdPlay` (24 h friend duels), `ldInv` / `ldGo` / `ldFin` / `ldNo` (live duels), `fr` (friendships),
`buyRep` / `buyRep_<product>` (purchases a client reports in the optional save field `buy`; no client does yet), `day`, `tz`, `at`.
Per player only `profiles/{uid}.lastStatDay` (the UTC day the player was last counted; one transaction with the totals, so a hello and
a profile at the same moment count once). `pf` ('app' | 'web') comes with hello, profile and save from v0.32.8; anything else is `unk`.
The daily knife and ad rewards never reach the server and are not counted; players without a name never call the server (from v0.43.3 the app sends `adcnt` for them, without a login, see "First steps" below). From v0.33.3 the app reports how many ads it showed (`adcnt`, see "v0.33.3 ad counter" below).

Cost: at most one extra write per counted call (about one per run, per tournament round, per duel; never for polls or beats). A stats
error, or a write slower than 1.5 s, is logged (`stats ...` in `firebase functions:log`) and never fails the action. All writes of a day
go to one document: Firestore takes about one sustained write a second per document, plenty for this game; shard the day document
(`d_YYYYMMDD_0..9`) only if the log shows contention.

Reading: `firestore.rules` lets only a signed-in user with the token email `dont.slice.me@gmail.com` and `email_verified` read
`stats/*`; no client can write. The private page `stats.html` (next to `index.html`) signs in with Google (enable the Google provider
once: Authentication > Sign-in method) and shows the last 30 days. Deleting a player (privacy.html section 14): `lastStatDay` goes with
the profile; the totals hold no personal data.

## Account deletion (v0.32.9)

Google Play wants the deletion to start in the app. Instellingen (the gear) > **Account verwijderen**: two in-game cards (what is
deleted and what is kept; then the player types the player name or waits 3 s and taps the red button), then the action
`deleteMe`. It deletes everything of the calling identity (the primary one for a linked device) and nothing of anybody else:

| Deleted | Kept |
|---|---|
| `profiles/{uid}`, `codes/{code}`, both sides of every friendship (`friends/*/of/*`), the paid `pairs`, friend requests both ways and refusals, ghosts, `duelwin`, `duelsum`, `duelstats`, old day-duel entries and challenges, 24 h `challenges`, `h2h` records, `tips`, tournament `groups/*/scores/{uid}`, `players`, `results`, `saves/{uid}` and its `history`, `links`, live `ldinv` and `ldlobby` (with `live/*`), `ldpush`, the uid's `limits`, the Firebase Auth users (the identity, the calling device, linked devices) | `stats/*` (daily totals, no player data), `meters`, the hashed-address search counters, the other player's own totals (`duelstats`), notes in another player's inbox that hold only a display name (handed out once) |

Fields of another player's profile that point at the deleted player are removed too (`ldIn`, `ldOut`, `ldLobby`, `ldMiss.<uid>`,
`ldNo.<uid>`, `ldDone`, `ldLast`, a challenge note). Shared documents (a 24 h challenge, a live lobby and its result, an h2h record)
are removed rather than renamed: the other player's friend list and duel list simply no longer show the deleted player.

Tombstones: before anything is deleted, `devices/{id}` of every identity of the account becomes `{ gone: true, done: false, of }`; at
the end `{ gone: true, done: true, at, expireAt }` (no uid any more). The function reads that document on every call anyway, so this
costs no extra read: while `done` is false only `deleteMe` passes (a retry after a failure finishes the job), afterwards every call
of a deleted identity gets HTTP 401 `{ error: 'gone' }` (the game then offers to wipe that device too). Optional, once: a TTL policy
so tombstones go after two days: `gcloud firestore fields ttls update expireAt --collection-group=devices --enable-ttl --project=dont-slice-me`
(without it they stay; they hold no personal data). The function logs only counts (`deleteMe {"docs":..,"kinds":{..}}`).

Deploy: `firebase deploy --only functions` (no new index: every new query is a single-field equality, the collection-group scan of
`refused` has no filter). Deletion requests by e-mail: `tools/delete-player.cjs` in this folder (instructions at its top) runs the same code with a
service-account key on the PC: a dry run first, then `--yes`.

## Player names (v0.32.9)

Google Play's rules for user-generated content: a name filter, a way to report a name and to block a player, and published rules
(`voorwaarden.html`, NL and EN, linked from Instellingen, Hulp, the Plus card and the store listing).

- The filter (one text in the game and in this function) runs on `profile`: a name that fails it is stored as `Speler` with the chosen
  name in `nameReal`, `nameAsk: true` and an empty `nameKey` (not findable); `hello` and `profile` answer `rename: 1, rnm` until the
  player picks another name. Read paths mask bad names in older documents.
- `nmreport { t: 'u' | 'r' | 'g', id, why: 'name' | 'other' }`: one report per reporter per target and name (`reports/{target}_{reporter}`;
  a report of an older name of the same player is replaced, not a duplicate), 10 a day per reporter (`limits/rep_{uid}`) and 60 a day
  per internet address (`limits/repip_{hash}`, never the address itself); 3 distinct reporters of the same name hide it (`repsum/{target}`), unless Pieter approved
  that name (`nameOk`). `nmblock { t, id }`, `nmunblock { k }`, `nmblocks`: `blocks/{uid}.list` (at most 200); the game only gets a
  hash key, never another player's uid. A block removes the friendship and requests both ways, expires open 24 h challenges and a
  pending live invite (an invite that is still open can no longer be accepted: `ldanswer` answers `gone`); `befriend`/`friendreq` then answer `unknown`; search, `duelfind` and rivals skip blocked players. `hello` caps
  gain `names`. Rules: `reports`, `repsum`, `blocks` are denied to every client.
- The account deletion also removes the names data: reports about and by the player, `repsum/{uid}`, `blocks/{uid}` and
  `limits/rep_{uid}`, and it takes the player's id out of other players' `repsum.by` and `blocks.list` (`n`, a count, stays: a hidden name stays
  hidden, and listed by `reports.cjs list`, until Pieter looks at it).
- `invitepeek` (the inviter's name for a new app player) is limited to 10 an hour per player and 60 an hour per internet address.
- A device whose account was deleted elsewhere signs in again with a new anonymous id; while its save has a name, the game sends
  `prevUid` (the last id that worked on that device), and every action answers 401 `gone` while `devices/{prevUid}` is a tombstone.
- Pieter's tool, on the PC in this folder after `npm install`, with the same service-account key as `tools/delete-player.cjs`
  (`GOOGLE_APPLICATION_CREDENTIALS`) or `gcloud auth application-default login`: `node tools/reports.cjs list` (open reports and every hidden name, once a week), then
  `approve <who> --yes`, `rename <who> --yes` or `clear <who> --yes` (`<who>`: friend code, search handle, uid or exact name; without
  `--yes` a dry run).

## v0.32.10 live view and shared arena

A live friend duel shows the friend's fruit from a Firebase Realtime Database stream (15 times a second, about 0.2 s behind instead of
about 5 s). The beats every 3 s, `ldend`, `ldres`, the score caps, the settle and the counted wins are unchanged: RTDB is display only.

- Database: `https://dont-slice-me-default-rtdb.europe-west1.firebasedatabase.app` (Belgium, created 11 Nov 2026 in locked mode).
  Deploy everything with `firebase deploy --only functions,firestore,database` (or `npm run deploy`): the `"database"` entry in
  `firebase.json` uploads `database.rules.json`. No new index, secret or npm package (`firebase-admin` contains the database client).
- Room `/ld/{lobbyId}` = `{ c: created ms, m: { hostUid: 0, guestUid: 1 } }`, written only by this function: when `ldanswer` creates a
  lobby and the guest's client sends `v >= 3`; retried by `ldlobby` every 10 s while it is missing (lobby field `rt: 1` when it exists,
  `rtTry` = the last try). Deleted when the result is written (`ldSettle`), when a lobby closes, by the account deletion, and by a
  sweep (rooms older than 1 h, 20 at a time, at most every 10 minutes per instance, on `hello`, `ldinvite` and `ldanswer`).
- The rules (`database.rules.json`) let a signed-in member of a room read that room and write only his own `on/{uid}` (a number:
  presence), `k/{uid}` (the lobby pick `fruit|0/1`, at most 24 characters) and `p/{uid}` (the live sample string, at most 128
  characters). Everything else, `c` and `m` included, is denied to every client.
- Seat field `rc`: the last `ldlobby` call (with the `seen` refresh, so no extra writes) whose body said `rc: 1` (that phone's presence
  write was acknowledged). At go the lobby gets `ar` once: 1 when both seats run `v >= 3`, both `rc` are at most 10 s old and the room
  exists; otherwise 0, and both phones play the v0.32.9 duel. `ldView` has `v: 3`, `rt` (1 when the room exists and both seats joined on `v >= 3`; only then does a phone open the room), `ar` (older clients ignore them).
- Every RTDB call of the function gives up after 3 s (`LD_RT_T_MS`) and only logs: a slow or unreachable database never blocks
  an invite, a lobby, a result or an account deletion. The function opens the database with `getDatabaseWithUrl(LD_RTDB_URL)`.
- The sweep also runs on `hello`, so a leftover room goes at the next server activity after one hour.
- An arena seat (`ar: 1`) that starts late keeps its full time: its time clamp counts from `startAt`, not from its first beat.
- Switches in `index.js`, each followed by a redeploy of the function, no app update needed:
  - `LD_AR_OK = false`: no shared arena; the live view (RTDB) stays.
  - `LD_RTDB_URL = ''`: everything off: no live view, no arena, no RTDB call at all (the full v0.32.9 duel).

## v0.32.11 Stap B (claims and aimed knives) <!-- v0.32.11 WP5 -->

In a live friend duel where both phones run v0.32.11 (client protocol `v: 4`) with the same world id, both reached RTDB in the lobby
and this function runs the Stap B server, the lobby gets `ab: 1` at go (next to `ar: 1`). Then the knives aim at each seat in turn,
cubes and bonus symbols are claimed (earliest touch wins), and the function re-runs the duel's world at settle.

- Seat field `aw` (from `ldanswer` / `ldlobby`, `[A-Za-z0-9]`, at most 8 characters): the world id the phone runs (`'B1'` + 6 hex of
  the world block's hash). `ab` is fixed once at go: both seats `v >= 4`, both `aw` equal to the id of this function's own
  `arena-world.js` (it must have `VERSION 'B1'`, `verifyB`, `scheduleB` and `normLog`), and `ar: 1`. `ldView` has `v: 4` and `ab`;
  older clients ignore both. `arena-world.js` lies next to `index.js` and is uploaded by the functions deploy (since v0.32.10;
  `firebase.json` source `.`).
- RTDB: after the go of an `ab` duel the function writes `/ld/{id}/s = startAt` once (raced against 800 ms; on success lobby `abS: 1`,
  on failure `abTry` + 1, retried only by the next `ldlobby` or `ldres`, at most 3 tries; never in `ldbeat` or `ldend`). Each phone
  writes its own write-once event log `/ld/{id}/e/{uid}/{n}` (`n` 0-399, `{ k, t, d, at: server time }`); `database.rules.json`
  enforces write-once, the canonical keys and, when `s` exists, the time window `t` in `[now - s - 1500, now - s + 750]`.
  The room delete (settle, closed lobby, sweep, account deletion) removes `e` and `s` with it.
- Beats and finals carry `so`, `cm`, `ed` (0/1: solo world used, claims off by a checksum mismatch, claims off by refused event
  writes); they are stored sticky on the live doc (`m.fl`). The final also stores `nm` (near-miss sap, 0-200), `ne` (acked events,
  0-400; absent = -1, unknown), `nr`, `cl`. In an `ab` duel the final's own capped score replaces the beat maximum.
- Settle verification (`ldSettle`, before the transaction): only for an `ab` duel whose two seats have ended. Each seat needs a final
  with `ne` and no flag; then the function reads `/ld/{id}/e` once (at most 2 s RTDB time per call in total, one re-read when a log
  is shorter than its `ne`), runs `ARENA.verifyB` and counts per seat `min(reported, verified claims + min(nm, PB.NM_MAX))`.
  It can only lower a score. Anything doubtful (switch off, module missing, read failure or timeout, a thrown verification, a final
  that arrived meanwhile, a flag, no final, no `ne`, a short log) gives **both** seats today's scoring (the capped reported score).
  The result keeps `ver` (`{ ok: 1, a, b }` or `{ ok: 0, why }`) for the debug overlay.
- Switches in `index.js`: `LD_AB_OK = false` + redeploy: every new duel between two v0.32.11 phones plays the Stap A arena, and
  settles of running `ab` duels skip the verification. `LD_AR_OK = false` (or `LD_RTDB_URL = ''`): today's mode.
- Deploy: `firebase deploy --only functions,firestore,database` (or `npm run deploy`), functions and database together, before the
  game is pushed.

## v0.33.2 live-duel fixes (ldfix332) <!-- v0.33.2 ldfix332 -->

Two problems from Pieter's phones on v0.33.1: a quick lobby (both tap Klaar within a few seconds, typical after "Nog een keer") started
without the live view (`ar: 0`), and after both apps were killed during a duel the Live duel button did nothing for up to 4.6 minutes.

- `rc`: a joined seat's `rc` is stored by any `ldlobby` call that carries `rc: 1` when the stored one is missing or at least
  `LD_RC_STORE_MS` (5 s) old, so the first one at once; the 4 s `seen` tick keeps refreshing it (v0.33.1: only on that tick, see the
  v0.32.10 section above).
- Go hold: when the go of a live-view lobby (1-on-1, the room exists, both seats `v >= 3`) is due (both Klaar, or the time is up) and a
  seat has no `rc` within `LD_RC_MS` (10 s), the lobby stays in `count` until every seat has one (then the go with `ar: 1`) or until
  `LD_RC_HOLD_MS` (8 s) after the hold began (then the go as before; `ar` may be 0). Lobby fields `holdAt` (while it holds, written once)
  and `holdMs` (at the go: how long it held); the view has `hold: 1` meanwhile. Older clients keep showing their count screen. A lobby
  that cannot get `ar` (an older seat, no room, `LD_AR_OK = false`, `LD_RTDB_URL = ''`) is never held.
- `ldlobby { leave: true }` after the go from a seat that already started (its live doc exists, no final): the seat ends like a quit
  final (`fin` with the last beat's `s` and `t`, `quit: true`, `via: 'leave'`, no ghost) in the same transaction, then the settle is
  tried, so two killed apps get their result at once. A `go` lobby no longer holds a player whose seat ended (a final, or a no-show
  that left or missed the start): `ldinvite` / `ldanswer` answer no `inlobby` / `busy` for it, and the profile's lobby pointer stays so
  that `ldpoll` still reports the result. A seat that still plays keeps the lobby alive for the friend.
- After a live duel ended (also by the leaves of two killed apps) an invite to that friend is a rematch: no `soon` / `same` 2-minute
  wait for the invite of the duel that is over (from the friend card too); once a new invite went out the wait counts again.
- `busy` carries `same` when the friend's seat in our own interrupted duel still holds her: `2` while that seat still beats (she plays
  the duel out; her last beat at most `LD_PLAYS_MS` = 10 s old), `1` when it does not (her app is closed or away), `0` for any other
  lobby. The game then says she still plays that duel, or that it is still being closed.
- When `ldanswer` moves or `ldinvite` clears a profile's `ldLobby` while it still points at a duel that started (settled or not: a
  pointer that still points there means no poll has reported its result yet), the old id stays in `ldPrev`, never in place of another
  one: `ldpoll` settles it from `LD_SETTLE_POLL_MS` on (as for the pointer's own lobby), reports its result once as the poll's `lobby`
  (with `res`) when it reports no other lobby, and then clears `ldPrev`. Without this a duel whose other seat never came back was never
  settled, and the result of a duel settled by the friend's leave was lost when the player invited or accepted before his next poll.
  (The `ldpoll` reply line is not edited: push332 anchors on it.)
- `hello` caps `ldhold`: the game leaves the waiting for the live view to this server.
- Cost: one extra lobby write for a seat's first `rc` (and after a lapse) and one per held lobby; one live-doc write per leave of a
  started seat (plus the normal settle); one extra read in `ldinvite` / `ldanswer` only while a lobby in `go` points at the player;
  one extra read per `ldpoll` only while `ldPrev` is set.

## v0.33.3 ad counter (adcount333)

Pieter (29 November 2026): "ja, voeg de reclameteller toe in v0.33.3". The closed test shows Google's test ads (`ADMOB.testing` in
`native/bridge.js`), which AdMob does not count, so the app reports how many ads it really showed and the function adds them to the daily
totals (`stats/d_YYYYMMDD`, the UTC day the call arrives). Totals only, never per player.

| Action | Body | Reply |
|---|---|---|
| `adcnt` | `id` (`[a-z0-9]{8,40}`, a random batch id), `c` (`{ field: count }`) | `{ ok: true, id, took, drop }` (`again: true` for a batch counted before); `{ ok: false, error: 'slow' }` (a second batch of this device within 60 s); `{ ok: false, error: 'stats' }` (the write failed, nothing counted); HTTP 400 `{ error: 'id' }` |

- `hello` caps `adcnt`; `SERVER_V` 36. An older server does not list the cap: the game keeps its counts and sends nothing.
- Fields (`ADC_FIELDS`): `adR` (a reward video started: the bridge's `onShow`), `adRok` (watched to the reward), `adI` (an interstitial
  started), `adMiss` (the game asked for an ad that did not show: no consent, no fill or a failed load, not ready within the wait), and per
  placement `adR_<k>` with `k` in `cont, heart, double, wheel, unl, duel, other`, `adI_<k>` with `over, other`, `adMiss_<k>` with all of
  them. Placements (index.html `ADQ_PL`): `continue` -> `cont`, `heart`, `doubleSap` -> `double`, `wheel`, `unlimited` -> `unl` (hearts
  screen and Vandaag), `duel` (an extra Schimduel), `gameover` -> `over` (the interstitial), anything else (the reserved `dailyRetry`,
  `kitchen`, `tourney`) `other`.
- A value must be a positive number; it is floored and capped at 20 per field per call (`ADC_MAX`). `took` says exactly what was added; the
  client sends the rest of a capped value later. Unknown fields (also `act`, `runs`, `buyRep*`) and other values are never written and come
  back in `drop`, so the client stops sending them (at most 64 keys are read).
- Abuse limits without per-player storage (nothing is written per player): the verified token (as for every action), known fields only, 20
  per field per call, one counted batch per device (the raw uid, so linked devices do not brake each other) per 60 s, and the ids of counted
  batches for 20 minutes, so a retry whose answer was lost gets `again: true` with the same `took` and is not counted twice. Both lists live
  in the instance's memory only (`exports._adc`, non-enumerable, at most 5000 entries each). Both are reserved before the write is awaited,
  so calls of one device that arrive at the same time count one batch (the others get `slow`, a copy of the same batch `again: true`). A
  scripted account can still add 20 per field per call, at most one call a minute per instance; more with fresh anonymous accounts (they
  are free) or across several instances: the same class as the client-reported `buyRep` (5 per save, no brake). Good enough for private
  daily totals; per-player storage would cost a read and a write per call.
- The write (`statRef` + `statFields`, one `set` with merge) is awaited without the 1.5 s race of `statBump`: `ok` means it landed (a slow
  cold-start write that lands after the timeout would otherwise be sent again and counted twice). Cost: one write per counted call; the app
  sends about every 3 minutes (3 to 3.5 while it stays open) and only after ads.
- The client (index.html `ADCOUNT333 BLOCK`) counts only the app's real ads (`ADS.show` -> `FV_NATIVE.showAd`; Google's test ads too), never
  the web simulation, Reclamevrij or Plus; one count per request; the queue lives in localStorage `dontsliceme-adcount-v1` (not in the save,
  wiped with the account); one batch at a time, and only what the server confirms for that batch id is cleared. `stats.html` shows a Reclame
  tile, a 30-day chart, two columns in the per-day table and the card "Reclame per plek (30 dagen)".
- Checks: `tools/v0333/ad/server-adcount-check.cjs <tourney dir> <scratch>` (`ADC_SOFT=1` lists every failure, for the negative run on an
  older server), `tools/v0333/ad/stats-ad-render.cjs`, `tools/v0333/ad/adcount-e2e.cjs`; smoke checks 760-779.
- Deploy: `firebase deploy --only functions` (no rules or index change). Apps before v0.33.3 never send `adcnt`.

## v0.37 De Grote Redding (puzzle week) <!-- v0.37 puzzel -->
- One week in five is De Grote Redding (`ev: 'fruitpuzzel'`), a match-3 style round of 20 moves. The rotation: before `PZ_CUT` the old
  4-cycle (Sapstorm, De Lange Nacht, Chefs Estafette, Jacht op de Gouden Vork), from `PZ_CUT` on the 5-cycle that starts with the puzzle week.
  The cutover text (between the `PZCUT BEGIN` / `END` lines) is byte for byte the same in `index.html` and `index.js`; the version step writes
  `let PZ_CUT = 'YYYY-Www'` in both files.
- `puzzle-core.js` (next to `index.js`) is the pure rules core, the same bytes as the game's PZCORE block; its `HASH` names the exact text.

| action | body | reply |
|---|---|---|
| `submit` (puzzle) | `ev: 'fruitpuzzel', week` (the game's own week: the board seed), `n` (round index), `mv` (20 moves, 40 characters), `pzv` (rules version), `pzh` (core HASH), `score`, `seconds`, `cv: 37`, `level`, `division`, `name` | `{ ok, group, division, week, score }`: the server replays `mv` and stores its OWN score (the higher one of the week is kept) |
| `submit` (other events) | as before, plus `cv: 37` from v0.37 | unchanged; an app before v0.37 (no `cv`) keeps its old 4-cycle event for 12 weeks after `PZ_CUT` |
| `hello` | - | `caps` gains `pz1`: this server replays puzzle rounds (an older server lacks it; the game then keeps the round on its local ladder) |

- Checks of a puzzle submit, in this order: no `puzzle-core.js` -> 503 `pzoff`; `pzv` or `pzh` not the server's -> 400 `pzver` (the game shows
  "Werk de app bij om je score te bewaren."); the week is not the client's week within UTC-12 .. UTC+14 or not a puzzle week -> 400 `event`;
  `n` outside 0..199, `mv` not 40 characters or `seconds` under 10 -> 400 `implausible`; the replay is illegal, gives another score or more
  than `PZ_SCORE_MAX` (45,000) -> 400 `replay`; the generic line `score > seconds x 1000 + 50` -> 400 `implausible`.
- A refused round (any 400) is never sent again by the game (`t.pzRej`); a 503 or a network error is retried the next time Toernooi opens.
- The friends' weekly board: a v0.37 profile sends `weekKey: week + '~5'` when its 5-cycle event differs from the old 4-cycle's, so an old app
  never ranks a puzzle score next to its own event; the server stores the key unchanged (`slice(0, 12)`).
- Deploy: `firebase deploy --only functions` BEFORE the app update and before `PZ_CUT`; then `hello` must show `caps` with `pz1`.
- Checks: `tools/v037/puzzel/server-pz-check.cjs <tourney dir> <scratch>` (items 0-8, `SOFT=1` for the negative run),
  `tools/v037/puzzel/core-test.cjs <puzzle-core.js> [--html index.html]`, `tools/liveduel/server-check.cjs` loops the 5 events; smoke checks
  1260-1299; `tools/v037/puzzel/pz-bot.cjs` (30 rounds in the browser, every submit replayed by this server on the mock).

## Meesterlijst (v0.38) <!-- v0.38 mr38 -->

From level 201 the game's levels go on without end (the Meesterreeks). The server keeps a friendly list "wie komt het verst" without prizes.
- `hello` lists the cap `mr1`; a client without it shows only the friends view of the list.
- `profile`: the level clamp is `LEVEL_MAX` = 5000 (it was 500; also for `rivals` and `save`; tournament and duel levels stay clamped to 500).
  The server derives `mr` (the list level) and `mrMs` (when it last rose) itself; a client never sends them. `mr` rises only on a write with a
  higher `level` (above 200) and more `runs` than stored, only from a v0.38 client (the write carries `mrK`; an older app plays past 200 on
  the easier v0.36 curve, so its writes never raise `mr`), and only as far as an allowance allows: it refills `MR_PER_H` 30 levels an hour up
  to `MR_JUMP_MAX` 30 and starts at `MR_BURST` 10; what a rise leaves is kept as `mrA`, so quick writes share one allowance (a forged +100
  needs about 3 hours). The first rise starts from `mrL`, written once per profile: the level an older server had stored (at most 500), or 1
  for a profile this server creates, so the first rise starts at 200. It never goes down. Optional `mrK` (the
  Meesterkist steps bought, 0..200) is stored when sent; an older client keeps the stored value. Friend and rival views carry `mr` and `mrK`.
- `mrtop` `{}` -> `{ ok, rows, place, mine }`: the top 50 by `mr` (descending), ties by `mrMs` (who got there first), read 60 and leave out the
  players I blocked; a profile with `findable === false` shows as "Speler" with its place, level, stars and kist; no uid. `stars` =
  `max(0, floor((mr - 201) / 10))`, `kist` = `mrK`. `place` = 1 + the number of profiles with a higher `mr` (an aggregate `count()`), `null`
  below 201; `mine` = `{ level, stars, kist }` or `null`. At most 30 calls per player per 10 minutes (`limits/mrtop_<uid>`, removed by `deleteMe`).
- Index: `firestore.indexes.json` has the composite index `profiles (mr DESC, mrMs ASC)`. Deploy with `firebase deploy --only
  functions,firestore,database` before the v0.38 app upload and wait until the console shows the index as built; check that `hello` answers
  `v: 39` with `mr1` in `caps`.
- Levels are kept on the phone, so the list is a bound, not a proof. To take a forged entry off the list, delete the fields `mr`, `mrMs` and
  `mrA` and set `mrL` to 1 in `profiles/{uid}` by hand in the Firebase console; it then climbs back from 200 only within the bounds above.

## Confirmed purchases: the RevenueCat webhook (v0.43.3) <!-- v0.43.3 rchook433 -->

`rcHook` (its own HTTPS function) receives RevenueCat's purchase events; stats.html shows only these as purchases. The app's own reports (`buy` in
action `save` -> `buyRep`) are never verified and are shown as a comparison only.
- URL: `https://europe-west1-dont-slice-me.cloudfunctions.net/rcHook`. A GET answers `{"ok":true,"hook":"rc1"}` (is it online?).
- Secret `RC_HOOK` (at least 24 characters): the same text goes in RevenueCat, Integrations > Webhooks > the authorization header. Set it BEFORE the
  first deploy (`firebase functions:secrets:set RC_HOOK`): the function declares it, so a deploy without it stops and asks for it.
- Totals per day: `buyC` / `buyC_<product>` (real), `buyT` / `buyT_<product>` (licence testers), `buyRn` (Plus renewals), `buyBk` (refunds), `rcMsg`
  (every accepted message, the test message too). `rcev/{hash}` = `{ at, t }` keeps a repeated delivery from counting twice; nothing about the player.
- Answers: 200 counted (`n: new` or `again`), 400 no event, 401 wrong header, 405 not a POST, 500 the write failed (RevenueCat tries again).
- firestore.rules needs no change: a collection without a rule is closed to clients.

## First steps and why an ad did not come (v0.43.3) <!-- v0.43.3 steps433 -->

`adcnt` (see "v0.33.3 ad counter") also takes these day totals; `SERVER_V` 42. No new action, cap, collection or rule.
- First steps of a new save in the app, each once per save: `fsStart` (first start), `fsR1` `fsR3` `fsR6` `fsR10` (runs finished), `fsH0` (first time
  0 hearts), `fsD1` `fsD7` (app opened exactly 1 / 7 UTC days after the first start).
- Every time: `adWhy_consent` `adWhy_load` `adWhy_slow` `adWhy_offline` `adWhy_other` (why an ad did not come), `hGift` (a heart given because no video came).

| | With a login (a player with a name) | Without a login (a player without a name) |
|---|---|---|
| Request | as before | POST, `Content-Type: application/json`, NO `Authorization` header, body `{ action: 'adcnt', id, c }` |
| Reads / writes | `devices/{uid}` / the day document | nothing / the day document |
| Per batch | 1 of a step, 20 of the rest (`ADC_MAX`) | 1 of a step, 5 of the rest (`ADA_MAX`) |
| Per day (24 h) | per device: a step 1, a reason 100, `hGift` 20 (`ADC_DAY`); the older `ad*` fields no day limit, as before | per address: a step 50, `hGift` 50, any other field 300 (`ADA_DAY`) |
| Brake (`slow`) | one batch per device per 60 s | about 10 batches a minute per address (`ADA_RATE`), 60 per instance (`ADA_ALL`) |

- The path without a login ends before the login check. It is only for `adcnt` without an `Authorization` header: every other action without a token, and
  every token that is wrong or empty, is still 401. Other body keys (`prevUid` too) are ignored.
- The address is the last one in `X-Forwarded-For` (`clientIp`: Google's front end adds it; what a caller puts there stands before it). `adaKey` scrambles it
  with a random salt per instance (IPv6 per /64). It is never logged by this code and never stored; the lists live in memory only. Phone networks share
  addresses, so these budgets are wide.
- What is over a day budget comes back in `drop` (also next to a smaller `took`), so the client does not send it again; the part of an ad count above the
  batch limit is not in `drop` and is sent later. A batch sent again with the same id counts once, also from another network or after the player picked a name.
- All of it is per instance and in memory: a brake, not a proof. Someone with many addresses can still add to these totals (at most 60 batches a minute per
  instance). All calls of a day write one document (about one write a second sustained).
- Deploy the functions BEFORE the 0.43.3 app is out: server 41 answers a call without a login with 401, and drops the new fields of a player with a name.
- `stats.html`: "Eerste stappen", "Waarom geen filmpje"; the tiles that only know players with a name say "(met naam)". `privacy.html` section 11.
- Checks: `tools/v0433/steps433/tests/steps433-server.cjs` (`--self-test`: the planted faults) and `steps433-stats.cjs`.
