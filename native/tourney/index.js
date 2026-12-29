// Don't Slice Me! Keukentoernooi: the small server behind the weekly ladders.
// One HTTPS Cloud Function ("tourney"): tournament actions, player profiles and friends. v0.32 ghosts and friend requests (review fixes), v0.32.3 duels per day and unlimited friend duels (see README). Firestore as storage, anonymous
// Firebase Auth for identity.
// The game keeps working without it (simulated division); with it, divisions of 50 real players, a weekly close with
// prizes, and plausibility checks on every score. Deploy: see README.md in this folder.
const { onRequest } = require('firebase-functions/v2/https');
const { onSchedule } = require('firebase-functions/v2/scheduler');
const admin = require('firebase-admin');
const { defineSecret } = require('firebase-functions/params');
const LIVEDUEL_VAPID = defineSecret('LIVEDUEL_VAPID'); // v0.32.5: the Web Push key pair (JSON), set once by Pieter with one command; never in the code
admin.initializeApp();
const db = admin.firestore();

// v0.37 puzzel PZCUT BEGIN: the rotation cutover, the identical text in index.html and native/tourney/index.js (SPEC P27; VERSIE37 sets PZ_CUT in both)
let PZ_CUT = '2026-W49'; const EV4 = ['sapstorm', 'nacht', 'estafette', 'jacht'], EV5 = ['fruitpuzzel', 'sapstorm', 'nacht', 'estafette', 'jacht']; // PZ_CUT: set at release
const wkAbs = key => { const [y, w] = String(key).split('-W').map(Number), j4 = Date.UTC(y, 0, 4), d = (new Date(j4).getUTCDay() + 6) % 7; return Math.round((j4 - d * 86400000) / 604800000) + w - 1; }; // Mondays since 1970: no year-wrap repeat
const eventOfWeek4 = key => EV4[parseInt(String(key).split('-W')[1], 10) % 4];
const eventOfWeek = key => wkAbs(key) < wkAbs(PZ_CUT) ? eventOfWeek4(key) : 'fruitpuzzel'; // v0.38.2 toer382 (DECISIONS T1): from PZ_CUT on every week is De Grote Redding; EV5 stays for history (v0.38.1 ran it from PZ_CUT)
// v0.37 puzzel PZCUT END
const EVENTS = EV5.slice(); /* v0.37 puzzel: every event this server knows (submit, profile.weekEv); the week's event comes from eventOfWeek */
const DIVISIONS = ['hout', 'koper', 'zilver', 'goud', 'diamant'];
const DIV_SIZE = 50;
// plausibility: the most a round can score per second of play, per event (generous, catches only forged numbers)
const MAX_PER_SEC = { sapstorm: 12, nacht: 3, estafette: 10, jacht: 2 };
MAX_PER_SEC.fruitpuzzel = 1000; /* v0.37 puzzel: a safety net (a missing key would compute NaN and accept every score) */
// v0.37 puzzel: De Grote Redding (fruitpuzzel). A puzzle submit carries week (the CLIENT's week: the board seed), n (the round index), mv (20 moves,
// 2 base36 characters each) and pzv (the rules version); the server replays the moves with puzzle-core.js (the same bytes as the game's PZCORE
// block, loaded lazily like arena-world.js) and stores its own score. Old apps (cv < 37) keep their 4-cycle event for PZ_OLD_WEEKS after PZ_CUT.
const PZ_N_MAX = 200, PZ_MIN_S = 10, PZ_SCORE_MAX = 45000, PZ_OLD_WEEKS = 12, PZ_TZ_WEST_H = 12, PZ_TZ_EAST_H = 14; /* v0.37 puzzel: PZ_SCORE_MAX = 4 x the highest round of the P3 re-run (11,015, wave 2), rounded up to 5,000; PZ_TZ_*: the UTC offsets a phone can have (UTC-12 .. UTC+14) */
let pzMod; /* v0.37 puzzel */
const pzCore = () => { if (pzMod === undefined) { try { const P = require('./puzzle-core.js'); pzMod = P && /^P[0-9]+$/.test(String(P.PZV)) && /^[0-9a-f]{8}$/.test(String(P.HASH)) && typeof P.replay === 'function' && typeof P.decode === 'function' ? P : null; } catch (e) { console.error('pzcore', (e && e.message) || e); pzMod = null; } } return pzMod; }; /* v0.37 puzzel: null = puzzle submits answer 503 pzoff on this instance; only the module's shape is checked here, the rules version per submit (pzver), so a later core needs no edit here (review D4) */
// Friends: every player has a short code; opening an invite link (or typing the code) makes two players friends at once.
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', MAX_FRIENDS = 50, FRIEND_SAP = 300, MAX_INVITE_REWARDS = 10;
// Duels (v0.29): one seeded knife sequence a day; a player is paired with a finished entry of a similar level and sees
// its ghost. Friend challenges are settled when both have played that day's duel. Rivals: two players just above you.
const TIP_SAP = 100, APPLIANCES = ['plank', 'oven', 'koelkast', 'vitrine'];
const kitchenOf = k => { if (!k || typeof k !== 'object') return null; const lv = {}; for (const a of APPLIANCES) lv[a] = clampInt(k.lv && k.lv[a], 0, 5); return zaalOf(k.zaal, { lv, tier: clampInt(k.tier, 0, 3), fruit: String(k.fruit || 'appel').slice(0, 24), hat: String(k.hat || 'none').slice(0, 24), tips: clampInt(k.tips, 0, 1e6), score: clampInt(k.score, 0, 1e6) }); }; // v0.33.2: + the Eetzaal summary
const DUEL_MAX_PER_SEC = 15, CHALLENGE_SAP = 200, LOSER_HAT = 'pannetje', GHOST_MAX = 2400, DAY_RX = /^\d{4}-\d{2}-\d{2}$/;
const bandOf = level => Math.floor(Math.max(1, Number(level) || 1) / 15);
// v0.32 duels per hour, ghosts and friend requests. hello tells a client what this server can do. A ghost is one finished duel
// with its own seed; a player keeps GHOST_KEEP of them in fixed slots (ghosts/{hash}_{k}, no uid in the id), a random opponent
// comes from the last two days of the same level band (then the bands next to it), never yourself and never a seed you already
// played; the reply has no uid. v0.32.3: at most DUEL_DAY_MAX random duels a game day per player (5 free + 2 after a video + 8 duel
// tickets; the client keeps the split), the day of the duel's start like the client. Friend duels are unlimited and never
// public ghosts. Friend duels v2: the challenger's seed and ghost go into challenges/{from}-{to} (v0.32: {a_b}); the first
// duelfind of the friend starts it (status playing, no replays), the friend's score settles it, and a started duel whose
// score never comes counts as 0 after CHALLENGE_PLAY_MS. Only friends whose client knows v2 (profile cv) can be challenged.
// hello counts what waits (requests, open challenges, notes), so a client asks friends only when there is something.
// Friends by name: profiles that a new client marked findable carry nameKey; findplayer answers with name, level, fruit
// and a tag only (no uid, no code), rate limited per player and per address; friendreq / friendans make a request the
// other player accepts; a repeated request sends no new note, a refused one waits a week, requests expire after two weeks.
// FRIEND_SAP is paid once per pair.
const crypto = require('crypto');
const SAVE_HISTORY_DAYS = 7; // v0.32.2: one copy of the save per day, the last 7 days (saves/{uid}/history/{YYYY-MM-DD})
const SERVER_V = 42 /* v0.43.3 */ /* 42: v0.43.3 steps433, 41: v0.43.2 ret432, 40: v0.38.2, 39: v0.38, 38: v0.37, 37: v0.36, 36: v0.33.3 adcount333, 35: v0.33.2 push332 */, CLIENT_V = 32, POLL_V = 33, CAPS = ['find', 'request', 'duel2', 'duel3'], DUEL_DAY_MAX = 15, HOUR_MS = 3600000, GHOST_KEEP = 20, GHOST_DAYS = 3, GHOST_RECENT_MS = 48 * HOUR_MS;
const CHALLENGE_MS = 24 * HOUR_MS, CHALLENGE_GRACE_MS = 20000, CHALLENGE_PLAY_MS = 3 * 60000, DUEL_T_MAX = 95000;
const FIND_MAX = 20, FIND_IP_MAX = 60, FIND_WINDOW_MS = 10 * 60000, REQ_IN_MAX = 20, REQ_OUT_DAY = 20, REQ_TTL_MS = 14 * 86400000, REFUSED_MS = 7 * 86400000, MAX_JOIN_REWARDS = 10, SEED_RX = /^[A-Za-z0-9.\-]{4,40}$/;
const ghostBand = level => Math.floor(Math.max(1, Number(level) || 1) / 10);
const nameKeyOf = v => String(v || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^\p{L}\p{N} \-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 16);
const cleanRef = v => String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10);
const playerName = v => { const n = String(v || 'Fruit').replace(/[^\p{L}\p{N} \-]/gu, '').slice(0, 16) || 'Fruit'; return nameBad(n) ? NM_HID : n; }; // v0.32.9: a name that fails the filter shows as Speler
// ---- v0.32.9 player names (Google Play user-generated content): the name filter, reports, blocks.
// A name that fails the filter or was hidden after reports is stored as NM_HID ("Speler"; the game shows "Player" in English) and the chosen
// name waits in nameReal until the player picks another one (nameAsk: hello and profile answer rename: 1). Reports: reports/{target}_{reporter},
// one per reporter per target, NM_REP_DAY a day per reporter; NM_REP_HIDE distinct reporters of the same name hide it (repsum/{target}).
// Blocks: blocks/{uid}.list [{ u, n, at }]; the game only ever sees a key (a hash), never the uid of a non-friend.
const NM_HID = 'Speler', NM_REP_DAY = 10, NM_REP_IP_DAY = 60, PEEK_HOUR = 10, PEEK_IP_HOUR = 60, NM_REP_HIDE = 3, NM_BLOCK_MAX = 200, NM_WHY = ['name', 'other'];
CAPS.push('names'); // hello: the game shows the report / block buttons only with this server
CAPS.push('mr1'); /* v0.38 MR38 S1 */ // hello: this server keeps the Meesterlijst (mrtop); an older server does not list it, so the game shows only the friends view
CAPS.push('proef'); // v0.33.2 hello: this server takes proeven (the Weekkeuring); an older server does not list it, so the game offers no Proef
CAPS.push('pz1'); // v0.37 puzzel hello: this server replays De Grote Redding rounds; an older server does not list it, so the game keeps a puzzle round on its local ladder
// v0.33.2 proef BEGIN: proeven for the Weekkeuring. A friend taps Proef on a dish in my Eetzaal: I get 1 plate and 2 pluimen (by note), the taster 2 pluimen
// (his client, after ok). Only between friends who were friends before this week began (friends.since), never with a block either way, never from a fresh
// account (Firebase Auth older than 7 days and 3 played game days of the last 14, the live-duel rules), once per friend per day (tastes/{day}_{from}_{to}),
// at most PROEF_GIVE a day given and PROEF_GET a day / PROEF_WEEK a week received (profiles/{uid}.zw, only written here, in one transaction with the
// tastes document). The day and the week turn at 07:00 UTC (isoWeek), like the game's keuring. The host needs an Eetzaal in its profile (kitchen.zaal,
// sent only by v0.33.2 clients), so a v0.33.1 client never gets a proef note. Rivals (non-friends) never see the Eetzaal summary.
const PROEF_GIVE = 3, PROEF_GET = 5, PROEF_WEEK = 12, PROEF_AGE_MS = 7 * 86400000, PROEF_ACT = 3;
function zaalOf(z, out) { // the Eetzaal summary of a v0.33.2 client: { r, d, b, t, w, g }; anything else is dropped (an older client sends none)
  if (!z || typeof z !== 'object') return out; const r = clampInt(z.r, 0, 6); if (r < 1) return out;
  const t = (Array.isArray(z.t) ? z.t : []).slice(0, 3).map(x => clampInt(x, 1, 999)); if (t.length !== 3) return out;
  const d = [...new Set((Array.isArray(z.d) ? z.d : []).map(String).filter(x => DUEL_FRUITS.includes(x)))].slice(0, 30), w = String(z.w || '');
  out.zaal = { r, d, b: clampInt(z.b, 0, 9999), t, w: /^\d{4}-W\d{2}$/.test(w) ? w : '', g: clampInt(z.g, 1, 9) }; return out;
}
function zaalHide(v) { if (!v || !v.kitchen || !v.kitchen.zaal) return v; const k = Object.assign({}, v.kitchen); delete k.zaal; return Object.assign({}, v, { kitchen: k }); } // rivals: friends only
function proefWeekStart(key) { const [y, w] = String(key).split('-W').map(Number), j4 = Date.UTC(y, 0, 4), day = (new Date(j4).getUTCDay() + 6) % 7; return j4 - day * 86400000 + (w - 1) * 7 * 86400000 + 7 * 3600000; } // Monday 07:00 UTC of an isoWeek key
async function proefAction(uid, body, res) { // { uid, k } -> { ok, w } | { ok: false, error: notfriend | fresh | nozaal | new | already | limit | full }
  const other = String(body.uid || '').slice(0, 128); if (!other || other === uid || other.includes('/')) { res.status(400).json({ error: 'uid' }); return; }
  const now = Date.now(), wk = isoWeek(new Date(now)), day = new Date(now - 7 * 3600000).toISOString().slice(0, 10), ws = proefWeekStart(wk);
  const [fr, mp, op] = await Promise.all([db.doc(`friends/${uid}/of/${other}`).get(), db.doc(`profiles/${uid}`).get(), db.doc(`profiles/${other}`).get()]);
  if (!fr.exists || await nmBlocked(uid, other)) { res.json({ ok: false, error: 'notfriend' }); return; } // a block looks like no friendship
  const since = msOf((fr.data() || {}).since); if (!(since > 0) || since >= ws) { res.json({ ok: false, error: 'fresh' }); return; }
  const me = mp.data() || {}, ho = op.data() || {}, hz = ho.kitchen && ho.kitchen.zaal;
  if (!op.exists || !hz || !(hz.r >= 1)) { res.json({ ok: false, error: 'nozaal' }); return; }
  let first = me.firstMs || 0; if (!first) { first = await ldFirstMs(uid, now); if (first) await db.doc(`profiles/${uid}`).set({ firstMs: first }, { merge: true }); }
  if (!(first > 0) || now - first < PROEF_AGE_MS || ldActive(me, now) < PROEF_ACT) { res.json({ ok: false, error: 'new' }); return; }
  const k = DUEL_FRUITS.includes(String(body.k || '')) ? String(body.k) : '', tref = db.doc(`tastes/${day}_${uid}_${other}`), mref = db.doc(`profiles/${uid}`), href = db.doc(`profiles/${other}`);
  const out = await db.runTransaction(async tx => { const t = await tx.get(tref), m = await tx.get(mref), h = await tx.get(href);
    if (t.exists) return 'already'; const mz = (m.data() || {}).zw || {}, hw = (h.data() || {}).zw || {};
    const give = mz.d === day ? mz.g || 0 : 0, rDay = hw.rd === day ? hw.r || 0 : 0, rWk = hw.w === wk ? hw.rw || 0 : 0;
    if (give >= PROEF_GIVE) return 'limit'; if (rDay >= PROEF_GET || rWk >= PROEF_WEEK) return 'full';
    tx.set(tref, { from: uid, to: other, day, week: wk, k, at: now }); tx.set(mref, { zw: Object.assign({}, mz, { d: day, g: give + 1 }) }, { merge: true });
    tx.set(href, { zw: Object.assign({}, hw, { rd: day, r: rDay + 1, w: wk, rw: rWk + 1 }) }, { merge: true }); return ''; });
  if (out) { res.json({ ok: false, error: out }); return; }
  await noteTo(other, { type: 'proef', by: me.name ? nmShow(me.name) : '', k, w: wk, id: `p_${uid}_${other}` }); // the id names both: a deletion removes the note; the name as friends see it (nmShow: an old unfiltered name shows 'Speler'), none: the game says "Een vriend" in the player's language (review W-R8)
  res.json({ ok: true, w: wk });
}
// v0.33.2 proef END
// v0.32.9 name filter (the same text in the game and in the server; the server decides). NL, EN and FR slurs, insults, sexual and hate terms.
// W: whole words only (a name word that IS the term). P: a name word that starts with the term. S: anywhere, also across spaces and separators.
// Before matching: case, accents, look-alike letters, leetspeak (0 o, 1 i or l, 3 e, 4 a, 5 s, 7 t, @ a, $ s, ...) and repeated letters
// (fuuuck) are folded; separators split words (k.u.t, k u t), and the words are also checked glued together.
// Fullwidth and mathematical letters fold to plain letters (NFKD); the name is checked once more with every run of digits as a separator
// (Kut123, Nazi88: the leetspeak step alone glues the digits to the word as letters).
const NAME_BAD_W = ['kut', 'kutje', 'lul', 'hoer', 'slet', 'sletje', 'eikel', 'neuk', 'neuken', 'neukt', 'neuker', 'neukte', 'kloten', 'klote', 'debiel', 'pedo', 'pedos', 'nazi', 'nazis', 'neger', 'negers', 'makak', 'makakken', 'piemel', 'tieten', 'seks', 'sex', 'sexy', 'beffen',
  'shit', 'shits', 'shitty', 'cock', 'cocks', 'pussy', 'pussies', 'penis', 'vagina', 'anal', 'anus', 'ass', 'arse', 'twat', 'fag', 'fags', 'negro', 'chink', 'spic', 'kike', 'paki', 'coon', 'tranny', 'rape', 'raped', 'milf', 'boob', 'boobs', 'tits', 'titties', 'cum', 'horny', 'slut', 'sluts', 'slutty', 'bitches',
  'fck', 'fuk', 'fack', 'fuq', 'couille', 'couilles', 'merde', 'pute', 'putes', 'salaud', 'conne', 'nique', 'niquer', 'ntm', 'fdp', 'batard', 'chatte', 'tapette', 'negre', 'negres', 'youpin', 'bicot'];
const NAME_BAD_P = ['hoeren', 'flikker', 'tering', 'tyfus', 'kolere', 'cunt', 'whore', 'wanker', 'retard', 'rapist', 'porn', 'jizz', 'orgasm', 'bastard', 'enculer', 'phuck'];
const NAME_BAD_S = ['fuck', 'motherf', 'nigger', 'nigga', 'kanker', 'hitler', 'hoerenjong', 'hoerenzoon', 'kutwijf', 'kutmarok', 'kutkop', 'klootzak', 'mongool', 'pedofiel', 'pedophil', 'geitenneuker', 'zwartjoekel', 'siegheil', 'whitepower',
  'bitch', 'dickhead', 'cocksuck', 'asshole', 'bullshit', 'shithead', 'faggot', 'dildo', 'blowjob', 'handjob', 'putain', 'salope', 'connard', 'connasse', 'encule', 'niquetamere', 'bougnoule', 'salearabe'];
const NAME_BAD_PH = ['sale arabe', 'sale noir', 'sale juif', 'white power', 'heil hitler', 'sieg heil', 'nique ta mere', 'son of a bitch']; // whole phrases (words in a row)
const NAME_LOOK = { '\u0430': 'a', '\u0435': 'e', '\u043e': 'o', '\u0440': 'p', '\u0441': 'c', '\u0443': 'y', '\u0445': 'x', '\u0456': 'i', '\u0458': 'j', '\u043a': 'k', '\u0455': 's', '\u0442': 't', '\u043c': 'm', '\u043d': 'h', '\u0432': 'b', '\u0131': 'i', '\u0142': 'l', '\u00f8': 'o', '\u00df': 'ss', '\u00e6': 'ae', '\u0153': 'oe', '\u03b1': 'a', '\u03b5': 'e', '\u03b9': 'i', '\u03ba': 'k', '\u03bf': 'o', '\u03c5': 'u', '\u03c4': 't', '\u03bd': 'v' };
const NAME_LEET = { '0': 'o', '3': 'e', '4': 'a', '5': 's', '7': 't', '8': 'b', '9': 'g', '@': 'a', '$': 's', '\u20ac': 'e', '!': 'i', '+': 't' };
const nameFold = s => s.replace(/(.)\1+/g, '$1'), nameFold3 = s => s.replace(/(.)\1\1+/g, '$1'); // fuuuck -> fuck; a double letter only for P and S (Lull and Fagot stay)
function nameBad(v) { return nameBad0(v) || nameBad0(String(v || '').replace(/[0-9]+/g, ' ')); }
function nameBad0(v) {
  const base = String(v || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^\u0000-\u007f]/g, c => NAME_LOOK[c] !== undefined ? NAME_LOOK[c] : c).replace(/[0-9@$\u20ac!+]/g, c => NAME_LEET[c] || c);
  if (/k{3,}/.test(base.replace(/[^a-z]/g, ''))) return true;
  for (const one of ['i', 'l']) {
    const s = base.replace(/[1|]/g, one), words = s.split(/[^a-z]+/).filter(Boolean), glued = words.join(''), many = words.length > 1, line = ' ' + words.join(' ') + ' ';
    for (const ph of NAME_BAD_PH) if (line.includes(' ' + ph + ' ')) return true;
    for (const w of words.concat(many && words.every(x => x.length <= 2) ? [glued] : [])) { // glued: only letters typed apart (k u t)
      const w3 = nameFold3(w), w2 = nameFold(w);
      for (const b of NAME_BAD_W) if (w === b || w3 === b) return true;
      for (const b of NAME_BAD_P) if (w.startsWith(b) || w2.startsWith(b)) return true;
    }
    for (const w of words.concat(many && words.every(x => x.length <= 4) ? [glued] : [])) { // glued: short pieces only (bull shit), so two real words never meet by chance
      const w2 = nameFold(w); for (const b of NAME_BAD_S) if (w.includes(b) || w2.includes(b)) return true; }
  }
  return false;
}
const nmShow = v => { const n = String(v || 'Fruit').slice(0, 16); return nameBad(n) ? NM_HID : n; }; // a name read from an older document
const nmKey = uid => hashOf('blk', uid).slice(0, 16);
const nmFlagOf = p => { const ok = Array.isArray(p.nameOk) ? p.nameOk : [], cur = String(p.nameReal || p.name || ''); return p.nameAsk || (cur && cur !== NM_HID && nameBad(cur) && !ok.includes(nameKeyOf(cur))) ? { rename: 1, rnm: cur.slice(0, 16) } : {}; };
async function nmProfile(uid, data, body) { // profile: the name as it may be shown; returns the flag fields of the reply
  const p = (await db.doc(`profiles/${uid}`).get()).data() || {}, n = data.name, key = nameKeyOf(n), ok = (Array.isArray(p.nameOk) ? p.nameOk : []).includes(key);
  const hid = !ok && (Array.isArray(p.nameHid) ? p.nameHid : []).includes(key), bad = !ok && (nameBad(String(body.name || '')) || nameBad(n));
  if (bad || hid) { Object.assign(data, { name: NM_HID, nameReal: n, nameAsk: true, nameKey: '' }); return { rename: 1, rnm: n }; }
  data.nameReal = ''; data.nameAsk = false; return {};
}
async function nmPub(uid, raw) { // a name a client sends with a duel: never a hidden one
  const n = playerName(raw); if (n === NM_HID) return n; const p = (await db.doc(`profiles/${uid}`).get()).data() || {}, key = nameKeyOf(n);
  return (p.nameAsk && key === nameKeyOf(p.nameReal)) || (Array.isArray(p.nameHid) && p.nameHid.includes(key) && !(Array.isArray(p.nameOk) && p.nameOk.includes(key))) ? NM_HID : n;
}
async function nmTarget(t, id) { // -> { uid, p } of the player behind a row: 'u' uid (friends, rivals, friend duels, live), 'r' search handle, 'g' ghost id
  const v = String(id || '');
  if (t === 'r') { const d = await byRef(v); return d ? { uid: d.id, p: d.data() || {} } : null; }
  let uid = '';
  if (t === 'g') { if (!/^[A-Za-z0-9_]{1,64}$/.test(v)) return null; const g = (await db.doc(`ghosts/${v}`).get()).data(); uid = g && g.uid ? String(g.uid) : ''; }
  else if (t === 'u') uid = /^[A-Za-z0-9_\-]{1,128}$/.test(v) ? v : '';
  if (!uid) return null; const d = await db.doc(`profiles/${uid}`).get(); return d.exists ? { uid, p: d.data() || {} } : null;
}
async function nmBlocks(uid) { const d = (await db.doc(`blocks/${uid}`).get()).data(); return d && Array.isArray(d.list) ? d.list : []; }
async function nmMine(uid) { return new Set((await nmBlocks(uid)).map(x => x.u)); } // the players I blocked
async function nmBlocked(a, b) { const [x, y] = await Promise.all([nmBlocks(a), nmBlocks(b)]); return x.some(e => e.u === b) || y.some(e => e.u === a); } // either way
async function nmHideSet(uid, ids) { // search: players I blocked or who blocked me
  const out = await nmMine(uid), uniq = Array.from(new Set(ids)).filter(i => i !== uid && !out.has(i)); if (!uniq.length) return out;
  const docs = await db.getAll(...uniq.map(i => db.doc(`blocks/${i}`))); for (const d of docs) { const l = (d.data() || {}).list; if (Array.isArray(l) && l.some(e => e.u === uid)) out.add(d.id); } return out;
}
const nmListView = list => list.map(x => ({ k: nmKey(x.u), n: nmShow(x.n), at: x.at || 0 }));
async function nmHide(target, p) { // reports reached NM_REP_HIDE: the name is shown as Speler, the player is asked for a new one; copies that still carry it are rewritten
  const real = String(p.nameReal || p.name || ''), key = nameKeyOf(real); if (!key || real === NM_HID || (Array.isArray(p.nameOk) && p.nameOk.includes(key))) return false;
  await db.doc(`profiles/${target}`).set({ name: NM_HID, nameReal: real, nameAsk: true, nameKey: '', nameHid: admin.firestore.FieldValue.arrayUnion(key) }, { merge: true });
  try {
    const [gh, outR, cf, ct] = await Promise.all([db.collection('ghosts').where('uid', '==', target).limit(40).get(), db.collection(`requests/${target}/out`).limit(60).get(), db.collection('challenges').where('from', '==', target).limit(60).get(), db.collection('challenges').where('to', '==', target).limit(60).get()]);
    const b = db.batch(); let n = 0; for (const d of gh.docs) { b.set(d.ref, { name: NM_HID }, { merge: true }); n++; }
    const ins = outR.docs.length ? await db.getAll(...outR.docs.map(d => db.doc(`requests/${d.id}/in/${target}`))) : []; for (const d of ins) if (d.exists) { b.set(d.ref, { name: NM_HID }, { merge: true }); n++; }
    for (const d of cf.docs) if (['open', 'playing'].includes((d.data() || {}).status)) { b.set(d.ref, { fromName: NM_HID }, { merge: true }); n++; }
    for (const d of ct.docs) if (['open', 'playing'].includes((d.data() || {}).status)) { b.set(d.ref, { toName: NM_HID }, { merge: true }); n++; }
    const ent = db.doc(`duels/${dayNow()}/entries/${target}`); if ((await ent.get()).exists) { b.set(ent, { name: NM_HID }, { merge: true }); n++; }
    if (n) await b.commit();
  } catch (e) { console.error('nmhide copies', e); }
  return true;
}
async function nmAction(action, uid, body, res, req) { // every names action; false for an action that is not ours
  const J = o => { res.json(o); return true; };
  if (action === 'nmreport') { // { t, id, why } -> { ok, done } | { ok, dup } | { ok: false, error: 'self' | 'unknown' | 'slow' | 'why' }
    const why = String(body.why || ''); if (!NM_WHY.includes(why)) return J({ ok: false, error: 'why' });
    const tg = await nmTarget(String(body.t || ''), body.id); if (!tg) return J({ ok: false, error: 'unknown' }); if (tg.uid === uid) return J({ ok: false, error: 'self' });
    const rref = db.doc(`reports/${tg.uid}_${uid}`), r00 = (await rref.get()).data(); if (r00 && r00.key === nameKeyOf(String(tg.p.nameReal || tg.p.name || ''))) return J({ ok: true, dup: true }); // v0.32.9 fixer (review of the integration): a report of an older name is no duplicate
    if (!(await rateOk(`rep_${uid}`, NM_REP_DAY, 86400000))) return J({ ok: false, error: 'slow' });
    { const ip = req ? clientIp(req) : ''; if (ip && !(await rateOk(`repip_${hashOf('ip', ip).slice(0, 24)}`, NM_REP_IP_DAY, 86400000))) return J({ ok: false, error: 'slow' }); } // reinstalls (new anonymous ids) share their address
    const now = Date.now(), sref = db.doc(`repsum/${tg.uid}`);
    const out = await db.runTransaction(async tx => { const [r0, s0, p0] = [await tx.get(rref), await tx.get(sref), await tx.get(db.doc(`profiles/${tg.uid}`))]; if (r0.exists && (r0.data() || {}).key === nameKeyOf(String((p0.data() || {}).nameReal || (p0.data() || {}).name || ''))) return { dup: true };
      const p = p0.data() || {}, real = String(p.nameReal || p.name || ''), key = nameKeyOf(real), s = s0.data() || {}, by = s.key === key && Array.isArray(s.by) ? s.by.slice() : [];
      if (!by.includes(uid)) by.push(uid); const hide = by.length >= NM_REP_HIDE && !(s.key === key && s.hidden);
      tx.set(rref, { reportedUid: tg.uid, reason: why, byUid: uid, at: now, name: real.slice(0, 16), key, open: true });
      tx.set(sref, { key, by: by.slice(0, 50), n: by.length, name: real.slice(0, 16), at: now, hidden: !!(s.key === key && s.hidden) || hide }); return { hide, p }; });
    if (out.dup) return J({ ok: true, dup: true });
    if (out.hide) await nmHide(tg.uid, out.p);
    return J({ ok: true, done: true });
  }
  if (action === 'nmblock') { // { t, id } -> { ok, k, list }: the friendship, requests, open challenges and a live invite between the two go
    const tg = await nmTarget(String(body.t || ''), body.id); if (!tg) return J({ ok: false, error: 'unknown' }); if (tg.uid === uid) return J({ ok: false, error: 'self' });
    const o = tg.uid, ref = db.doc(`blocks/${uid}`), now = Date.now();
    const list = await db.runTransaction(async tx => { const d = (await tx.get(ref)).data() || {}, l = Array.isArray(d.list) ? d.list.filter(x => x && x.u) : [];
      if (!l.some(x => x.u === o)) { l.unshift({ u: o, n: String(tg.p.name || 'Fruit').slice(0, 16), at: now }); l.splice(NM_BLOCK_MAX); } tx.set(ref, { list: l }); return l; });
    const b = db.batch(); for (const p of [`friends/${uid}/of/${o}`, `friends/${o}/of/${uid}`, `requests/${uid}/in/${o}`, `requests/${uid}/out/${o}`, `requests/${o}/in/${uid}`, `requests/${o}/out/${uid}`]) b.delete(db.doc(p)); await b.commit();
    try { for (const id of [`${uid}-${o}`, `${o}-${uid}`]) { const cref = db.doc(`challenges/${id}`); await db.runTransaction(async tx => { const c = (await tx.get(cref)).data(); if (c && c.status === 'open' && (c.expires || 0) > now) tx.update(cref, { expires: now }); }); }
      const [mp, op] = await Promise.all([db.doc(`profiles/${uid}`).get(), db.doc(`profiles/${o}`).get()]); const mi = (mp.data() || {}).ldIn, oi = (op.data() || {}).ldIn;
      if (mi && mi.from === o) await db.doc(`profiles/${uid}`).set({ ldIn: null }, { merge: true }); if (oi && oi.from === uid) await db.doc(`profiles/${o}`).set({ ldIn: null }, { merge: true });
    } catch (e) { console.error('nmblock tidy', e); }
    return J({ ok: true, k: nmKey(o), list: nmListView(list) });
  }
  if (action === 'nmunblock') { // { k } -> { ok, list }
    const k = String(body.k || '').slice(0, 16), ref = db.doc(`blocks/${uid}`);
    const list = await db.runTransaction(async tx => { const d = (await tx.get(ref)).data() || {}, l = (Array.isArray(d.list) ? d.list : []).filter(x => x && x.u && nmKey(x.u) !== k); tx.set(ref, { list: l }); return l; });
    return J({ ok: true, list: nmListView(list) });
  }
  if (action === 'nmblocks') return J({ ok: true, list: nmListView(await nmBlocks(uid)) }); // -> { ok, list: [{ k, n, at }] }
  return false;
}
const ghostView = (id, g) => ({ id, seed: String(g.seed || ''), name: nmShow(g.name), fruit: String(g.fruit || 'appel').slice(0, 24), level: g.level || 1, score: g.score || 0, t: g.t || 0, ghost: g.ghost || '' });
const reqView = p => ({ ref: String(p.ref || ''), name: nmShow(p.name), level: p.level || 1, fruit: String(p.fruit || 'appel').slice(0, 24), tag: p.ref ? '#' + String(p.ref).slice(0, 3) : '' });
const hashOf = (salt, v) => crypto.createHash('sha256').update(salt + ':' + v).digest('hex');
const ghostKey = uid => hashOf('ghost', uid).slice(0, 20); // a ghost id never shows the uid
const dayOf = t => new Date(t - 7 * 3600000).toISOString().slice(0, 10), dayNow = () => dayOf(Date.now()); // the game's day starts at 07:00
const reqFresh = d => (((d.data && d.data()) || {}).at || 0) > Date.now() - REQ_TTL_MS; // a friend request older than two weeks no longer counts
const clientIp = req => { const xff = String((req.get && req.get('x-forwarded-for')) || '').split(',').map(s => s.trim()).filter(Boolean); return xff.length ? xff[xff.length - 1] : String(req.ip || ''); }; // Google's front end appends the real address last
// ---- v0.32.8 own statistics (Pieter, 11 November 2026: "A, onze eigen telling", no Google Analytics): daily TOTALS only, in
// stats/d_YYYYMMDD (the UTC day: in Belgium from 01:00, in summer 02:00, to the same hour the next day), readable only by the owner's
// Google account (firestore.rules, stats.html). A stats document holds counters only, never a uid, name, address or device. Per player
// only profiles/{uid}.lastStatDay (the UTC day the player was last counted as active, so each player counts once a day) and, from v0.43.2
// (ret432), profiles/{uid}.firstStatDay (the UTC day the player was first counted as new). pf: 'app' or
// 'web' from v0.32.8 clients, anything else 'unk'. At most one extra write per call; a stats error (or a write slower than STAT_MS) is
// logged and never fails or blocks the action. The daily knife and ad rewards never reach the server: not counted (v0.33.3: how many ads the app showed is counted: adcnt, ADCOUNT333 SERVER BLOCK).
const STAT_MS = 1500, STAT_RUNS_MAX = 300, STAT_LVL_MAX = 50, STAT_BUY_MAX = 5;
const STAT_SKUS = ['sap_3000', 'sap_10000', 'hearts_5', 'doubler_1h', 'coins_5', 'shield', 'pass', 'noads', 'plus_month', 'plus_year', 'tickets_5', 'tickets_15', 'weekpass']; // the client's Google Play product ids (PRODUCTS), and bundle_*
const statDay = t => new Date(t).toISOString().slice(0, 10), statRef = t => db.doc(`stats/d_${statDay(t).replace(/-/g, '')}`);
const statPf = v => v === 'app' || v === 'web' ? v : 'unk';
// v0.43.2 ret432 (return counters, day totals only): a player counted NEW gets profiles/{uid}.firstStatDay = that UTC day and the day's total
// nwF (new players with a first-day marker) +1; a player counted ACTIVE on a later day whose firstStatDay is a real day exactly 1 / 7 whole UTC days
// earlier adds ret1 / ret7. A player counted new before 0.43.2 has no firstStatDay and never counts as returning; a bad value is ignored.
const statDayOk = f => typeof f === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(f) && statDay(Date.parse(f + 'T00:00:00Z') || 0) === f;
const statRet = (f, day) => { if (!statDayOk(f) || !statDayOk(day)) return ''; const d = Math.round((Date.parse(day + 'T00:00:00Z') - Date.parse(f + 'T00:00:00Z')) / 86400000); return d === 1 ? 'ret1' : d === 7 ? 'ret7' : ''; };
const statSku = v => { const s = String(v || '').toLowerCase(); return STAT_SKUS.includes(s) || /^bundle_[a-z0-9]{1,16}$/.test(s) ? s : 'other'; };
const statBuys = v => { const o = {}; for (const x of (Array.isArray(v) ? v : []).slice(0, STAT_BUY_MAX)) { const k = 'buyRep_' + statSku(x); o[k] = (o[k] || 0) + 1; o.buyRep = (o.buyRep || 0) + 1; } return o; }; // purchases as REPORTED by a client (never verified here)
function statFields(inc, now) { const o = { day: statDay(now), tz: 'UTC', at: now }; for (const k of Object.keys(inc)) { const n = Math.floor(Number(inc[k]) || 0); if (n > 0) o[k] = admin.firestore.FieldValue.increment(n); } return o; }
function statQuiet(p) { let t = 0; return Promise.race([p, new Promise((_, no) => { t = setTimeout(() => no(new Error('stats: slower than ' + STAT_MS + ' ms')), STAT_MS); })]).finally(() => clearTimeout(t)); } // never hold the action up
async function statBump(inc, opt) { // inc: { field: n } added to today's totals; opt.lvl: a level reached (the day's highest is kept: read, then an update guarded by the read's updateTime)
  const now = Date.now(), ref = statRef(now), lvl = (opt && opt.lvl) || 0, any = Object.keys(inc || {}).some(k => Math.floor(Number(inc[k]) || 0) > 0);
  try {
    if (lvl > 0) for (let i = 0; i < 2; i++) { const snap = await statQuiet(ref.get()), d = snap.data() || {}; if (!(lvl > (d.lvlMax || 0))) break;
      const f = Object.assign(statFields(inc || {}, now), { lvlMax: lvl });
      try { if (snap.exists && snap.updateTime) await statQuiet(ref.update(f, { lastUpdateTime: snap.updateTime })); else await statQuiet(ref.set(f, { merge: true })); return true; }
      catch (e) { if (!(e && (e.code === 9 || e.code === 'failed-precondition' || /FAILED_PRECONDITION/.test(String(e.message))))) throw e; } } // another call wrote meanwhile: read once more, then the counts without the max
    if (any) await statQuiet(ref.set(statFields(inc, now), { merge: true }));
    return true;
  } catch (e) { console.error('stats', (e && e.message) || e); return false; }
}
async function statActive(uid, pf) { // the player's first counted call of the UTC day: active (app / web / unk) and, the very first time, new. One transaction (the marker and the totals together), so a hello and a profile at the same moment count once
  try { const now = Date.now(), day = statDay(now), pref = db.doc(`profiles/${uid}`), k = statPf(pf);
    return await statQuiet(db.runTransaction(async tx => { const p = (await tx.get(pref)).data() || {}; if (p.lastStatDay === day) return false;
      const inc = { act: 1, ['act_' + k]: 1 }; if (!p.lastStatDay && (!p.code || (p.firstMs > 0 && statDay(p.firstMs) === day))) Object.assign(inc, { nw: 1, ['nw_' + k]: 1, nwF: 1 }); else { const r = statRet(p.firstStatDay, day); if (r) inc[r] = 1; } /* v0.43.2 ret432 */ // new: never counted, and no profile yet (or its Firebase account was made today: a first day that fell in a stats outage)
      tx.set(statRef(now), statFields(inc, now), { merge: true }); tx.set(pref, Object.assign({ lastStatDay: day }, inc.nwF && !statDayOk(p.firstStatDay) ? { firstStatDay: day } : {}), { merge: true }); return true; })); /* v0.43.2 ret432: the first day once, never moved */
  } catch (e) { console.error('stats', (e && e.message) || e); return false; }
}
// v0.33.3 ADCOUNT333 SERVER BLOCK: the ad counter (Pieter, 29 Nov 2026: "ja, voeg de reclameteller toe in v0.33.3"). The app reports how many
// ads it showed: adcnt { id, c } -> today's stats document (stats/d_YYYYMMDD, the UTC day the call arrives) through statRef/statFields, the
// same counters as every daily total. Fields: adR (a reward video started), adRok (watched to the reward), adI (an interstitial started),
// adMiss (an ad the game asked for that did not show) and per placement adR_<k> / adI_<k> / adMiss_<k> (ADC_R / ADC_I; the client maps
// anything unknown to 'other'). A stats document still holds counters only. Abuse limits WITHOUT per-player storage (nothing is written per
// player, no limits/ document): a verified Firebase token (the handler's auth before any action), only the fields of ADC_FIELDS, every value a
// positive whole number capped at ADC_MAX per call (the rest is dropped and listed in drop, so the client stops sending it), one counted
// batch per device (the raw uid) per ADC_GAP_MS and the ids of counted batches for ADC_SEEN_MS: both only in this instance's memory (never
// stored, gone when the instance stops), so a retry whose answer was lost is confirmed again with the same took but counted once. Both are
// RESERVED before the write is awaited (review fix ADC-R1): calls of one device that arrive at the same time cannot all pass the checks; a
// copy of a batch whose write is still running waits for it and answers again: true (or error 'stats' when it failed). The write
// is awaited without statQuiet's 1.5 s race: ok means it landed (a slow cold-start write that lands after a timeout would otherwise be sent
// again and counted twice); a failed write answers { ok: false, error: 'stats' } and the client keeps its batch. Cost: one write per counted
// call (a device sends about every 3 minutes, and only after ads).
// v0.43.3 steps433: the same call also takes the first steps of a new save in the app (fs*, once per save), why an ad did not come (adWhy_*) and the
// hearts given because no video came (hGift). ADC_DAY: how much of such a field ONE device can add in about a day (ADC_DAY_MS from its first one), next
// to ADC_MAX per call and the brake; more comes back in drop, also next to a smaller took, so the client never sends it again. Memory only, like the
// brake (per instance: a brake, not a proof). The older fields of a device with a login keep exactly the caps they had.
// WITHOUT A LOGIN (a player without a name: the app makes no Firebase account for a counter): POST adcnt with no Authorization header at all is counted
// before the login check (anon = true) and reads and writes nothing but the day document. The key is a scrambled client address (adaKey: a random salt per
// instance, IPv6 per /64; never logged, never stored), so many people can share one: a step 1 and the rest ADA_MAX per batch, a day budget for EVERY
// field (ADA_DAY), about ADA_RATE batches a minute per address and ADA_ALL per instance (the day document takes about one write a second).
// The batch ids have their own list (by id only: a phone changes its address), which a device with a login also looks in: a batch sent again after the
// player picked a name counts once.
CAPS.push('adcnt'); // hello: this server counts ads; an older server does not list it, so the game keeps its counts
const ADC_R = ['cont', 'heart', 'double', 'wheel', 'unl', 'duel', 'other'], ADC_I = ['over', 'other'], ADC_MAX = 20, ADC_GAP_MS = 60000, ADC_SEEN_MS = 20 * 60000, ADC_MEM = 5000, ADC_KEYS_MAX = 64;
const ADC_DAY = new Map([...['fsStart', 'fsR1', 'fsR3', 'fsR6', 'fsR10', 'fsH0', 'fsD1', 'fsD7'].map(k => [k, 1]), ...['consent', 'load', 'slow', 'offline', 'other'].map(k => ['adWhy_' + k, 100]), ['hGift', 20]]), ADC_DAY_MS = 24 * HOUR_MS; // v0.43.3 steps433
const ADC_FIELDS = new Set(['adR', 'adRok', 'adI', 'adMiss'].concat(ADC_R.map(k => 'adR_' + k), ADC_I.map(k => 'adI_' + k), [...new Set(ADC_R.concat(ADC_I))].map(k => 'adMiss_' + k), [...ADC_DAY.keys()]));
const ADA_MAX = 5, ADA_RATE = 10, ADA_ALL = 60, ADA_DAY = new Map([...ADC_FIELDS].map(k => [k, /^(fs|hGift)/.test(k) ? 50 : 300])), adaSalt = crypto.randomBytes(24); // v0.43.3 steps433: without a login
const adcSeen = new Map(), adcLast = new Map(); // device|batch id -> { at, took, drop } (while its write runs: { at, p }); device -> the time of its last counted batch (both in memory only)
const adcDay = new Map(), adaDay = new Map(), adaSeen = new Map(), adaRate = new Map(), adaAll = { at: 0, n: ADA_ALL }; // v0.43.3 steps433: device / address -> { at, n: { field: counted } }; batch id -> as adcSeen; address -> { at, n: batches left }; the instance's own (all in memory only)
function adcPrune(m, now, ms) { for (const [k, v] of m) { const at = typeof v === 'number' ? v : (v && v.at) || 0; if (m.size >= ADC_MEM || !(now - at < ms)) m.delete(k); else break; } } // oldest first (insertion order); room for the one added next
function adaKey(req) { // v0.43.3 steps433: the address as Google's front end adds it (clientIp: the last one; what a caller puts in X-Forwarded-For stands before it), scrambled; an IPv6 network (/64) is one address
  let ip = clientIp(req).toLowerCase().replace(/^::ffff:(?=\d+\.)/, '').replace(/^(\d+\.\d+\.\d+\.\d+):\d+$/, '$1');
  if (ip.includes(':')) { const [h, t] = ip.replace(/^\[|\].*$|%.*$/g, '').split('::'), a = h ? h.split(':') : [], b = t ? t.split(':') : []; ip = (t === undefined ? a : [...a, ...Array(Math.max(0, 8 - a.length - b.length)).fill('0'), ...b]).slice(0, 4).map(x => parseInt(x, 16) || 0).join(':'); }
  return crypto.createHmac('sha256', adaSalt).update(ip).digest('hex').slice(0, 32);
}
function adaGate(key, now) { // two token buckets, refilled in a minute: this address and this whole instance; a refused batch takes from neither
  adcPrune(adaRate, now, 60000); const left = (b, max) => b ? Math.min(max, b.n + Math.max(0, now - b.at) * max / 60000) : max, a = left(adaRate.get(key), ADA_RATE), g = left(adaAll, ADA_ALL);
  if (a < 1 || g < 1) return false; adaRate.delete(key); adaRate.set(key, { at: now, n: a - 1 }); adaAll.at = now; adaAll.n = g - 1; return true;
}
async function adcCount(dev, body, anon) { // v0.43.3 steps433: anon = no login, dev is then adaKey(req) // -> { status?, out }: { ok, id, took, drop, again? } | { ok: false, error: 'slow' | 'stats' } | 400 { error: 'id' }
  const now = Date.now(), id = String(body.id || '');
  if (!/^[a-z0-9]{8,40}$/.test(id)) return { status: 400, out: { error: 'id' } };
  const SEEN = anon ? adaSeen : adcSeen, DAY = anon ? adaDay : adcDay, LIM = anon ? ADA_DAY : ADC_DAY; // v0.43.3 steps433: a login and no login never share a list
  adcPrune(SEEN, now, ADC_SEEN_MS); adcPrune(adcLast, now, ADC_GAP_MS); adcPrune(DAY, now, ADC_DAY_MS);
  const sid = anon ? id : dev + '|' + id, seen = SEEN.get(sid) || (anon ? undefined : adaSeen.get(id));
  if (seen) { const s = seen.p ? await seen.p : seen; return s ? { out: { ok: true, id, took: s.took, drop: s.drop, again: true } } : { out: { ok: false, error: 'stats' } }; } // this device's batch was counted already (or its write still runs: wait for it): confirm again, never count twice
  if (anon ? !adaGate(dev, now) : adcLast.has(dev) && now - adcLast.get(dev) < ADC_GAP_MS) return { out: { ok: false, error: 'slow' } };
  const c = body.c && typeof body.c === 'object' && !Array.isArray(body.c) ? body.c : {}, took = {}, drop = [], used = (DAY.get(dev) || {}).n || {};
  for (const k of Object.keys(c).slice(0, ADC_KEYS_MAX)) { const v = c[k], n = typeof v === 'number' && isFinite(v) ? Math.floor(v) : 0; const lim = LIM.has(k), step = /^fs/.test(k), cap = step ? 1 : anon ? ADA_MAX : ADC_MAX, room = lim ? LIM.get(k) - (used[k] || 0) : cap, t = ADC_FIELDS.has(k) ? Math.min(cap, n, room) : 0; if (t > 0) took[k] = t; if (!(t > 0) || (lim && n > t && (step || t === room))) drop.push(String(k).slice(0, 40)); } // v0.43.3 steps433: room = what is left of the day budget; a step never counts twice, so the rest of it is dropped
  let done = null; const ent = { at: now, p: new Promise(z => { done = z; }) }; // review fix ADC-R1: reserve the brake and the batch id BEFORE the await (no await between the checks above and these two lines)
  if (!anon) { adcLast.delete(dev); adcLast.set(dev, now); } SEEN.set(sid, ent);
  const lims = Object.keys(took).filter(k => LIM.has(k)), bud = lims.length ? DAY.get(dev) || { at: now, n: {} } : null; if (bud) { for (const k of lims) bud.n[k] = (bud.n[k] || 0) + took[k]; if (!DAY.has(dev)) DAY.set(dev, bud); } // v0.43.3 steps433: the budget too is reserved before the await
  if (Object.keys(took).length) { try { await statRef(now).set(statFields(took, now), { merge: true }); } catch (e) {
    console.error('stats adcnt', (e && e.message) || e); // nothing counted: release both (a previous brake entry of this device was older than ADC_GAP_MS, or the check above had answered slow, so deleting it is the same as restoring it)
    if (SEEN.get(sid) === ent) SEEN.delete(sid); if (!anon && adcLast.get(dev) === now) adcLast.delete(dev); for (const k of lims) bud.n[k] -= took[k]; /* v0.43.3 steps433 */ done(null); return { out: { ok: false, error: 'stats' } }; } }
  ent.took = took; ent.drop = drop; delete ent.p; done({ took, drop });
  return { out: { ok: true, id, took, drop } };
}
Object.defineProperty(exports, '_adc', { value: { adcSeen, adcLast, adcDay, ADC_DAY, ADC_DAY_MS, adaSeen, adaRate, adaAll, adaDay, adaKey, ADA_MAX, ADA_RATE, ADA_ALL, ADA_DAY, ADC_FIELDS, ADC_MAX, ADC_GAP_MS, ADC_SEEN_MS, ADC_MEM }, enumerable: false }); // for the server checks; not enumerable, so a deploy sees only the functions
// v0.33.3 ADCOUNT333 SERVER BLOCK END
// v0.38 MR38 SERVER BLOCK BEGIN: the Meesterlijst ("wie komt het verst", levels 201+). SPEC 8, meesterreeks.md 8.2, revision 1 R17/R23/R26.
// The profile action derives mr (the Meesterlijst level) and mrMs (when it last rose) from the level the client already sends: never sent by a
// client. mr rises only on a write with more runs than stored. Phase 0 review (R23 made real): the rise is paid from an allowance (a token
// bucket) that refills at MR_PER_H levels an hour up to MR_JUMP_MAX and starts at MR_BURST; mrA keeps what is left after a rise, so many quick
// writes share ONE burst (the spec formula re-granted +MR_BURST on every write: 30 writes in 30 s gave +300). mrL freezes, on the first write
// a v0.38 server sees, the level an older server had stored (at most 500; 1 for a profile this server creates): the base of the first rise,
// so a fresh account cannot store level 500 without a run and then start the list at 510. A bound, not a proof (the list is a friendly one
// without prizes). mrK = the Meesterkist steps a client reports (0..MR_K_MAX, only when sent: an older client keeps the stored value). O-1 (lead
// decision): mr rises only on a write that carries mrK, i.e. from a v0.38 client (older apps play 201+ on the easier v0.36 curve). mrtop:
// the top MR_TOP_N by mr (desc), ties by mrMs (asc: who got there first), players I blocked left out, a profile that may not be found by name
// ("findable" false) shown as NM_HID with its place, level, stars and kist, no uid in the reply; place = 1 + the number of profiles with a
// higher mr (aggregate count), null below level 201.
const LEVEL_MAX = 5000, MR_FROM = 200, MR_BURST = 10, MR_PER_H = 30, MR_JUMP_MAX = 30, MR_K_MAX = 200, MR_TOP_N = 50, MR_TOP_READ = 60, MR_TOP_RATE = 30, MR_TOP_WINDOW_MS = 10 * 60000, MR_LEGACY_MAX = 500;
const mrStarsOf = lv => Math.max(0, Math.floor((Number(lv) - 201) / 10)); // the client's mrStars(level): star k when level 200 + 10k is completed
function mrDerive(data, cur, now, body) { // profile: data = the fields this write stores, cur = the stored profile (read before the write)
  if (body && body.mrK !== undefined && body.mrK !== null) data.mrK = clampInt(body.mrK, 0, MR_K_MAX);
  const lv0 = typeof cur.mrL === 'number' ? cur.mrL : cur.updatedMs ? Math.min(clampInt(cur.level, 1, LEVEL_MAX), MR_LEGACY_MAX) : 1;
  if (typeof cur.mrL !== 'number') data.mrL = lv0; // once per profile: the level an older server stored (the base of the first rise)
  if (!(body && body.mrK !== undefined && body.mrK !== null)) return; // LEAD-DECISIONS-p0 O-1: only a v0.38 client (it always sends mrK, also 0) raises mr; an old app plays 201+ on the easier v0.36 curve
  if (!(data.level > MR_FROM && data.runs > (cur.runs || 0) && data.level > (cur.mr || 0))) return;
  const base = Math.max(MR_FROM, cur.mr || lv0), since = cur.mrMs || cur.updatedMs || now, left = cur.mr && typeof cur.mrA === 'number' ? Math.max(0, cur.mrA) : MR_BURST;
  const tokens = Math.min(MR_JUMP_MAX, left + MR_PER_H * Math.max(0, now - since) / HOUR_MS), mr = Math.min(data.level, base + Math.floor(tokens));
  if (mr > (cur.mr || 0)) { data.mr = mr; data.mrMs = now; data.mrA = Math.round((tokens - Math.max(0, mr - base)) * 1000) / 1000; } // mrMs and mrA move only on a rise
}
async function mrTop(uid, res) { // {} -> { ok, rows: [{ name, level, stars, kist, me }], place, mine } | { ok: false, error: 'rate' }
  if (!(await rateOk(`mrtop_${uid}`, MR_TOP_RATE, MR_TOP_WINDOW_MS))) { res.json({ ok: false, error: 'rate' }); return; }
  const [snap, md, nb] = await Promise.all([db.collection('profiles').where('mr', '>', MR_FROM).orderBy('mr', 'desc').orderBy('mrMs', 'asc').limit(MR_TOP_READ).get(), db.doc(`profiles/${uid}`).get(), nmMine(uid)]);
  const rows = [];
  for (const d of snap.docs) { if (rows.length >= MR_TOP_N) break; if (nb.has(d.id)) continue; const p = d.data() || {}, me = d.id === uid, lv = clampInt(p.mr, 0, LEVEL_MAX);
    rows.push({ name: me || p.findable !== false ? nmShow(p.name) : NM_HID, level: lv, stars: mrStarsOf(lv), kist: clampInt(p.mrK, 0, MR_K_MAX), me }); }
  const p = md.data() || {}, my = clampInt(p.mr, 0, LEVEL_MAX); let place = null;
  if (my > MR_FROM) place = 1 + (((await db.collection('profiles').where('mr', '>', my).count().get()).data() || {}).count || 0);
  res.json({ ok: true, rows, place, mine: my > MR_FROM ? { level: my, stars: mrStarsOf(my), kist: clampInt(p.mrK, 0, MR_K_MAX) } : null });
}
// v0.38 MR38 SERVER BLOCK END
async function rateOk(key, max, windowMs) { // a fixed window per key in limits/{key}
  const ref = db.doc(`limits/${key}`);
  return db.runTransaction(async tx => { const d = (await tx.get(ref)).data() || {}, now = Date.now(); let start = d.start || 0, n = d.n || 0; if (!(now >= start && now - start < windowMs)) { start = now; n = 0; } if (n >= max) return false; tx.set(ref, { start, n: n + 1 }); return true; });
}
async function ensureRef(uid) { // a public handle for name search and requests; never the friend code, which befriends at once
  const pref = db.doc(`profiles/${uid}`), cur = (await pref.get()).data() || {}; if (cur.ref) return cur.ref;
  for (let i = 0; i < 6; i++) { const r = Array.from({ length: 10 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join(''); const taken = await db.collection('profiles').where('ref', '==', r).limit(1).get(); if (taken.empty) { await pref.set({ ref: r }, { merge: true }); return r; } }
  return '';
}
async function byRef(ref) { const r = cleanRef(ref); if (r.length !== 10) return null; const snap = await db.collection('profiles').where('ref', '==', r).limit(1).get(); return snap.empty ? null : snap.docs[0]; }
async function makeFriends(uid, other, mp, op) { // both ways; FRIEND_SAP once per pair, at most MAX_INVITE_REWARDS (other) and MAX_JOIN_REWARDS (uid) times
  const pairRef = db.doc(`pairs/${[uid, other].sort().join('_')}`), paid = (await pairRef.get()).exists, now = admin.firestore.FieldValue.serverTimestamp(), batch = db.batch();
  const otherOk = !paid && (op.inviteRewards || 0) < MAX_INVITE_REWARDS, meOk = !paid && (mp.joinRewards || 0) < MAX_JOIN_REWARDS;
  const h36 = (await db.doc(`h2h/${ldPair(uid, other)}`).get()).data() || {}, f36 = [uid, other].sort()[0] === uid, tu36 = clampInt(f36 ? h36.ta : h36.tb, 0, 999), to36 = clampInt(f36 ? h36.tb : h36.ta, 0, 999); // v0.36 net D25: trophy wins as strangers (h2h ta/tb) continue on the friend card (review NET-R7)
  batch.set(db.doc(`friends/${uid}/of/${other}`), Object.assign({ since: now }, tu36 ? { tw: tu36 } : {})); batch.set(db.doc(`friends/${other}/of/${uid}`), Object.assign({ since: now }, to36 ? { tw: to36 } : {}));
  if (otherOk) batch.set(db.doc(`profiles/${other}`), { inviteRewards: admin.firestore.FieldValue.increment(1), pending: admin.firestore.FieldValue.arrayUnion({ from: String(mp.name || 'Een vriend').slice(0, 16), sap: FRIEND_SAP }) }, { merge: true });
  if (meOk) batch.set(db.doc(`profiles/${uid}`), { joinRewards: admin.firestore.FieldValue.increment(1) }, { merge: true });
  if (!paid) batch.set(pairRef, { at: Date.now() });
  for (const p of [`requests/${uid}/in/${other}`, `requests/${other}/out/${uid}`, `requests/${other}/in/${uid}`, `requests/${uid}/out/${other}`]) batch.delete(db.doc(p));
  await batch.commit(); await statBump({ fr: 1 }); return { friend: profileView(other, op), reward: meOk ? FRIEND_SAP : 0 }; // v0.32.8 stats
}
async function freshRequests(uid) { // the requests that wait for uid; stale ones (older than REQ_TTL_MS) are deleted on the way
  const snap = await db.collection(`requests/${uid}/in`).limit(REQ_IN_MAX * 2).get(), keep = [], old = [];
  for (const d of snap.docs) (reqFresh(d) ? keep : old).push(d);
  if (old.length) { const b = db.batch(); for (const d of old) { b.delete(d.ref); b.delete(db.doc(`requests/${d.id}/out/${uid}`)); } await b.commit(); }
  return keep;
}
async function duelSlot(uid, startedAt, withGhost) { // v0.32.3: the daily random-duel limit (DUEL_DAY_MAX a game day, the day of the duel's start like the client) and the ghost slot; friend duels never come here
  const ref = db.doc(`duelwin/${uid}`), day = dayOf(startedAt);
  return db.runTransaction(async tx => { const d = (await tx.get(ref)).data() || {}, gk = d.gk || 0; let cur = typeof d.day === 'string' ? d.day : '', n = d.n || 0;
    if (!cur || day > cur) { cur = day; n = 0; } // a new day (an old hourly doc has no day); a late post from the day before counts in the current one
    if (n >= DUEL_DAY_MAX) return { ok: false, k: -1 };
    tx.set(ref, { day: cur, n: n + 1, gk: gk + (withGhost ? 1 : 0) }); return { ok: true, k: gk % GHOST_KEEP }; });
}
async function ghostPlayed(id, seed, day, myScore) { // a ghost was played on its own seed: its counts, and a summary for its owner, one note a day instead of one per pick
  const gref = db.doc(`ghosts/${String(id).slice(0, 64)}`), g = (await gref.get()).data(); if (!g || !g.uid || g.seed !== seed) return; // a stale or made-up id counts nothing
  const ownerWon = (g.score || 0) > myScore; await gref.set({ picked: admin.firestore.FieldValue.increment(1), [ownerWon ? 'wins' : 'losses']: admin.firestore.FieldValue.increment(1) }, { merge: true });
  const sref = db.doc(`duelsum/${g.uid}`);
  const prev = await db.runTransaction(async tx => { const s = (await tx.get(sref)).data() || {}; if (s.day && s.day !== day && s.n > 0) { tx.set(sref, { day, n: 1, won: ownerWon ? 1 : 0 }); return s; } tx.set(sref, { day, n: (s.day === day ? s.n || 0 : 0) + 1, won: (s.day === day ? s.won || 0 : 0) + (ownerWon ? 1 : 0) }); return null; });
  if (prev) await noteTo(g.uid, { type: 'ghostsum', n: prev.n, won: prev.won || 0, day: prev.day });
}
const chalLive = (x, now) => (x.status === 'open' && (x.expires || 0) > now) || (x.status === 'playing' && (x.startedAt || 0) + CHALLENGE_PLAY_MS > now); // a friend duel that can still take the friend's score
async function settleStale(ref) { // a friend duel that was started (duelfind) but whose score never came within CHALLENGE_PLAY_MS counts as 0 sap
  const now = Date.now(); const x = await db.runTransaction(async tx => { const c = (await tx.get(ref)).data(); if (!c || c.status !== 'playing' || (c.startedAt || 0) + CHALLENGE_PLAY_MS > now) return null; tx.update(ref, { status: 'done', toScore: 0, settled: now, forfeit: true }); return c; });
  if (x) { const theirs = x.fromScore || 0, day = dayNow(); try { await db.runTransaction(tx => ldRecordTx(tx, x.from, x.to, { s: theirs, t: x.t || 0 }, { s: 0, t: 0, forfeit: true }, 'chal', now)); } catch (e) { console.error('ldrecord', e); } /* v0.32.5: a forfeit is a loss in the record, never a counted win */ await Promise.all([noteTo(x.from, { type: 'duel', ch: 'from', forfeit: true, vs: x.toName || 'vriend', won: theirs > 0, tie: theirs === 0, score: theirs, theirs: 0, hat: LOSER_HAT, day }), noteTo(x.to, { type: 'duel', ch: 'to', forfeit: true, vs: x.fromName || 'vriend', won: false, tie: theirs === 0, score: 0, theirs, hat: LOSER_HAT, day })]); } // v0.32.3: ch says whose note it is
  return x;
}
const dayOk = day => { if (!DAY_RX.test(String(day || ''))) return false; const t = Date.parse(day + 'T12:00:00Z'); return Math.abs(t - Date.now()) < 2 * 86400000; }; // today, give or take a day of timezone
const noteTo = (other, note) => db.doc(`profiles/${other}`).set({ notes: admin.firestore.FieldValue.arrayUnion(Object.assign({ at: Date.now() }, note)) }, { merge: true });
const NOTE_MAX = 20; // v0.33.2 int-fix1 (review V3): the friends action hands out at most this many notes per call; the rest wait for the next call (nothing is dropped)
async function notesTake(ref, pending, max) { // one transaction: the oldest notes up to max (and, with pending, every reward) out, the rest kept; a note that arrives meanwhile is never lost
  return db.runTransaction(async tx => { const d = (await tx.get(ref)).data() || {}, all = Array.isArray(d.notes) ? d.notes : [], out = all.slice(0, Math.max(0, max)), pend = pending && Array.isArray(d.pending) ? d.pending : [], upd = {};
    if (out.length) upd.notes = all.slice(out.length); if (pend.length) upd.pending = []; if (Object.keys(upd).length) tx.set(ref, upd, { merge: true }); return { pend, out }; }); }
async function settleChallenge(day, c, ref) { // both entries present: the higher score wins; a tie pays nothing
  const [a, b] = await Promise.all([db.doc(`duels/${day}/entries/${c.from}`).get(), db.doc(`duels/${day}/entries/${c.to}`).get()]);
  if (!a.exists || !b.exists) return false; const sa = a.data().score || 0, sb = b.data().score || 0;
  await Promise.all([noteTo(c.from, { type: 'duel', vs: c.toName || 'vriend', won: sa > sb, tie: sa === sb, score: sa, theirs: sb, sap: CHALLENGE_SAP, hat: LOSER_HAT, day }),
    noteTo(c.to, { type: 'duel', vs: c.fromName || 'vriend', won: sb > sa, tie: sa === sb, score: sb, theirs: sa, sap: CHALLENGE_SAP, hat: LOSER_HAT, day }), ref.update({ resolved: true, settled: Date.now() })]);
  return true;
}
const newCode = () => Array.from({ length: 6 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join('');
const cleanCode = v => String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
const clampInt = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.floor(Number(v) || 0)));
const profileView = (id, p) => p ? ({ uid: id, name: nmShow(p.name), level: p.level || 1, best: p.best || 0, fruits: Array.isArray(p.fruits) ? p.fruits : [], hat: p.hat || 'none', streak: p.streak || 0, runs: p.runs || 0, stamps: p.stamps || 0, division: p.division || '', weekKey: p.weekKey || '', weekEv: p.weekEv || '', weekScore: p.weekScore || 0, kitchen: p.kitchen && typeof p.kitchen === 'object' ? p.kitchen : null, last: p.updatedMs || 0, v2: (p.cv || 0) >= CLIENT_V, v3: (p.pv || 0) >= POLL_V, mr: p.mr || 0, mrK: p.mrK || 0 /* v0.38 MR38 S5 */ }) : null; // v0.32: v2 = the friend's client plays friend duels v2; v0.32.3: v3 = it also polls and shows a challenge as an in-game card
async function ensureCode(uid, data) { // the player's code, created once
  const ref = db.doc(`profiles/${uid}`), cur = (await ref.get()).data() || {};
  if (cur.code) return cur.code;
  for (let i = 0; i < 8; i++) { const code = newCode(), cref = db.doc(`codes/${code}`); const ok = await db.runTransaction(async tx => { const c = await tx.get(cref); if (c.exists) return false; tx.set(cref, { uid }); tx.set(ref, Object.assign({ code }, data || {}), { merge: true }); return true; }); if (ok) return code; }
  throw new Error('code');
}
const rankPrize = r => r === 1 ? { sap: 5000, munt: 3, hat: 'weekkroon' } : r <= 3 ? { sap: 3000, munt: 2 } : r <= 10 ? { sap: 2000, munt: 1 } : r <= 25 ? { sap: 1000 } : { sap: 500 };

function isoWeek(d) { // "2026-W44", Monday-based, like weekKey() in the game (day boundary at 07:00)
  const t = new Date(d.getTime() - 7 * 3600000); const day = (t.getUTCDay() + 6) % 7; t.setUTCDate(t.getUTCDate() - day + 3);
  const firstThu = new Date(Date.UTC(t.getUTCFullYear(), 0, 4)); const wk = 1 + Math.round(((t - firstThu) / 86400000 - 3 + ((firstThu.getUTCDay() + 6) % 7)) / 7);
  return `${t.getUTCFullYear()}-W${String(wk).padStart(2, '0')}`;
}
/* v0.37 puzzel: eventOfWeek is defined by the PZCUT block at the top (rotation cutover) */
const divisionFor = level => level <= 20 ? 'hout' : level <= 50 ? 'koper' : level <= 90 ? 'zilver' : level <= 140 ? 'goud' : 'diamant';

async function uidFrom(req) {
  const h = req.get('Authorization') || ''; const tok = h.startsWith('Bearer ') ? h.slice(7) : '';
  if (!tok) return null; try { return (await admin.auth().verifyIdToken(tok)).uid; } catch (e) { return null; }
}

// A player joins a group of at most 50 in their division for the week; groups fill in order of arrival.
async function groupFor(week, uid, level, division) {
  const ev = eventOfWeek(week), div = division || divisionFor(level), playerRef = db.doc(`players/${uid}`), player = (await playerRef.get()).data() || {};
  if (player.week === week && player.group) return { group: player.group, div: player.division || div };
  if (player.week2 === week && player.group2) return { group: player.group2, div: player.division2 || div }; // v0.37 puzzel: the other week of the Monday boundary (review F1)
  const groups = await db.collection('groups').where('week', '==', week).where('division', '==', div).where('count', '<', DIV_SIZE).limit(1).get();
  let groupId;
  if (groups.empty) { const ref = await db.collection('groups').add({ week, division: div, event: ev, count: 1, created: admin.firestore.FieldValue.serverTimestamp() }); groupId = ref.id; }
  else { groupId = groups.docs[0].id; await groups.docs[0].ref.update({ count: admin.firestore.FieldValue.increment(1) }); }
  // v0.37 puzzel (review F1): a puzzle score goes to the CLIENT's week, so around the Monday turn two weeks are live for one player. The newer
  // week stays in week/group/division, the other in week2/group2/division2: each (player, week) joins a group once, nobody flips between two.
  const older = !!(player.week && player.group) && wkAbs(week) < wkAbs(player.week), keep2 = !older && player.week && player.group && player.week !== week ? { week2: player.week, group2: player.group, division2: player.division || '' } : {};
  await playerRef.set(older ? { week2: week, group2: groupId, division2: div, updated: admin.firestore.FieldValue.serverTimestamp() } : Object.assign({ week, group: groupId, division: div, level, updated: admin.firestore.FieldValue.serverTimestamp() }, keep2), { merge: true });
  return { group: groupId, div };
}

// ---- v0.32.5 live friend duels (Pieter, 9 November 2026): invite a friend, accept / not now / refuse, a small lobby, a 2-minute return
// window with a push to whoever is not there, an automatic 15 s countdown or the host's start, a synchronized start on the server clock,
// both runs live (positions and score every 3 s), the result from both server-checked scores, the head-to-head record (h2h) and the counted
// wins (duelstats, farm-resistant) for a later milestone ladder, for live duels and 24 h challenges alike. No realtime listeners and no
// scheduler: the lobby state is derived from timestamps, so the 2-minute rule holds even when nobody polls; whoever calls writes it.
// The beats can carry timed events, stamped on the shared duel clock (reserved for duel powers; LD_POWERS is empty and ldPowerOk refuses).
const LD_INV_MS = 10 * 60000, LD_RETURN_MS = 120000, LD_PUSH_AFTER_MS = 15000, LD_CHK_MS = 10000, LD_COUNT_MS = 90000, LD_GO_MS = 6000, LD_LATE_MS = 15000, LD_RUN_MS = 90000;
const LD_PAUSE_MS = 60000, LD_GRACE_MS = 20000, LD_SEAT_MAX_MS = 240000, LD_IN_MS = 8000, LD_SEEN_LOBBY_MS = 4000, LD_SEEN_WRITE_MS = 25000, LD_HERE_MS = 50000, LD_BUSY_HERE_MS = 75000, LD_ON_MS = 90000;
const LD_RESUME_MIN_MS = 20000, LD_OPT_MIN_MS = 30000; // v0.32.8: 90 s to pick a fruit (Pieter); a count that resumes after a drop keeps its time left (at least 20 s); the host's options leave at least 30 s
const LD_LOBBY_MAX_MS = 15 * 60000, LD_KEEP_MS = 86400000, LD_SETTLE_POLL_MS = 110000;
const LD_INV_HOUR = 10, LD_SAME_MS = 120000, LD_NO_MS = 30 * 60000, LD_NO_DAY = 2, LD_AGAIN_MS = 5 * 60000, LD_PTS = 30, LD_PUSH_IN_HOUR = 3, LD_QUIET_FROM = 21, LD_QUIET_TO = 8, LD_PUSH_WAIT_MS = 2500, LD_PUSH_DAYS = 60, LD_PUSH_FAILS = 5, LD_MISS_MAX = 2, LD_MISS_MS = 30 * 60000;
const LD_MIN_T = 30000, LD_MIN_SCORE = 5, LD_FRIEND_MS = 24 * HOUR_MS, LD_NEW_MS = 7 * 86400000, LD_MIN_LEVEL = 15, LD_ACT_DAYS = 3, LD_PAIR_DAY = 3, LD_WIN_DAY = 10; // counted wins (Pieter's decision)
const LD_POWERS = [], LD_EV_MAX = 3, LD_EV_LEAD_MIN = 2500, LD_EV_LEAD_MAX = 15000; // a power later: { k: 'zwaarte', maxDur: 4000 }; none exists yet
// ---- v0.32.10 WP1 RTDB (v0.32.10 live view and shared arena, Stap A): one Realtime Database room per live friend duel, /ld/{lobbyId} =
// { c: created ms, m: { hostUid: 0, guestUid: 1 } }, written only here (admin SDK); the phones write their own on/k/p strings (database.rules.json).
// Every RTDB call is outside every Firestore transaction and swallows its errors: the function never fails because of RTDB, and without
// a room both phones play today's duel. ar (the shared arena) is fixed at go: both seats v >= 3, both reached RTDB (rc) within 10 s.
const LD_RTDB_URL = 'https://dont-slice-me-default-rtdb.europe-west1.firebasedatabase.app'; // v0.32.10: the live view (Pieter created it 11 Nov 2026, Belgium, locked mode); '' = RTDB off
const LD_AR_OK = true, LD_RC_MS = 10000, LD_RT_RETRY_MS = 10000, LD_RT_SWEEP_MS = 600000, LD_RT_OLD_MS = 3600000, LD_RT_SWEEP_N = 20; // v0.32.10: arena kill switch, presence freshness, room retry, sweep cadence/age/batch
let ldRtDb = null, ldRtSweptAt = 0; const LD_RT_T_MS = 3000; // v0.32.10 fixer: every RTDB call gives up after 3 s (a wrong or unreachable database never hangs a call)
function ldRt() { if (!LD_RTDB_URL) return null; if (ldRtDb !== null) return ldRtDb || null; try { const { getDatabaseWithUrl } = require('firebase-admin/database'); ldRtDb = getDatabaseWithUrl(LD_RTDB_URL, admin.app()); } catch (e) { console.error('ldrt', (e && e.message) || e); ldRtDb = false; } return ldRtDb || null; } // getDatabaseWithUrl: getDatabase(app) has no URL parameter (firebase-admin 12); false: the database module failed once; never retried by this instance
function ldRtT(p) { let h = null; return Promise.race([p, new Promise((_, no) => { h = setTimeout(() => no(new Error('rtdb timeout')), LD_RT_T_MS); })]).finally(() => clearTimeout(h)); } // the RTDB promise or an error after LD_RT_T_MS (the timer is cleared as soon as the call settles)
async function ldRtRoom(id, host, guest, now) { const d = ldRt(); if (!d || !id || !host || !guest) return false; try { await ldRtT(d.ref('ld/' + id).set({ c: now, m: { [host]: 0, [guest]: 1 } })); return true; } catch (e) { console.error('ldrt room', (e && e.message) || e); return false; } }
async function ldRtDel(id) { const d = ldRt(); if (!d || !id) return; try { await ldRtT(d.ref('ld/' + id).remove()); } catch (e) { console.error('ldrt del', (e && e.message) || e); } }
async function ldRtSweep(now) { if (!LD_RTDB_URL || now - ldRtSweptAt < LD_RT_SWEEP_MS) return; const d = ldRt(); if (!d) return; ldRtSweptAt = now; try { const s = await ldRtT(d.ref('ld').orderByChild('c').endAt(now - LD_RT_OLD_MS).limitToFirst(LD_RT_SWEEP_N).once('value')); const ids = []; s.forEach(c => { ids.push(c.key); }); await ldRtT(Promise.all(ids.map(k => d.ref('ld/' + k).remove()))); } catch (e) { console.error('ldrt sweep', (e && e.message) || e); } } // rooms older than 1 h, 20 at a time, at most every 10 min per instance (on hello, ldinvite and ldanswer; no scheduler)
const ldArOk = (l, now) => LD_AR_OK && !!LD_RTDB_URL && l.rt === 1 && (l.cap || 2) === 2 && (l.m || []).length === 2 && l.m.every(s => (s.v || 0) >= 3 && now - (s.rc || 0) <= LD_RC_MS) ? 1 : 0; // fixed once at go, never recomputed
// ---- v0.32.11 WP5 Stap B (claims and aimed knives): ab is fixed at go when both seats run v >= 4 with the same world id (aw = the
// world module's 8-char id) and this instance loads arena-world.js (VERSION 'B1', verifyB). Every RTDB call below runs outside every
// Firestore transaction, is awaited and raced against a time limit (the admin client queues writes while its socket is down and the
// promise never rejects) and swallows its errors; ldbeat and ldend never wait on RTDB before their transaction.
const LD_AB_OK = true, LD_AW = 'B1', LD_AB_TRY = 3, LD_RT_SA_MS = 800, LD_VER_READ_MS = 1200, LD_VER_REREAD_MS = 300, LD_VER_BUDGET_MS = 2000; // v0.32.11 WP5: Stap B kill switch, the world version, s write tries, s write limit, settle read limit, re-read pause, total RTDB time per settle call
let ldArena;
const ldAwId = A => (A && typeof A.AWID === 'string' ? A.AWID : ''); // v0.32.11 WP5: the world id of a loaded module ('B1' + 6 hex; WP4 names it AWID because AW is Stap A's arena width 360)
function ldAw() { if (ldArena === undefined) { try { const A = require('./arena-world.js'); ldArena = A && A.VERSION === LD_AW && typeof A.verifyB === 'function' && typeof A.scheduleB === 'function' && typeof A.normLog === 'function' && /^[A-Za-z0-9]{8}$/.test(ldAwId(A)) ? A : null; } catch (e) { console.error('arena', (e && e.message) || e); ldArena = null; } } return ldArena; } // null: Stap B off on this instance (Stap A still runs: it needs no module)
const ldAwOf = x => String(x || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 8);
const ldAbOk = l => LD_AB_OK && !!ldAw() && (l.m || []).length === 2 && l.m.every(s => (s.v || 0) >= 4 && s.aw === ldAwId(ldAw()));
const ldRace = (p, ms, what) => { let t = 0; return Promise.race([p, new Promise((_, no) => { t = setTimeout(() => no(new Error(what + ': slower than ' + ms + ' ms')), ms); })]).finally(() => clearTimeout(t)); }; // the statQuiet pattern
const ldMono = () => Number(process.hrtime.bigint() / 1000000n); // real elapsed ms for the RTDB budget (Date.now may be a test clock)
async function ldRtSA(id, startAt) { const d = ldRt(); if (!d || !id) return false; try { await ldRace(d.ref('ld/' + id + '/s').set(startAt), LD_RT_SA_MS, 'ldrt s'); return true; } catch (e) { console.error('ldrt s', (e && e.message) || e); return false; } }
async function ldVerRead(id, ms) { const d = ldRt(); if (!d || ms < 100) return null; try { const s = await ldRace(d.ref('ld/' + id + '/e').once('value'), Math.min(ms, LD_VER_READ_MS), 'ldver read'); const v = s.val(); return v && typeof v === 'object' ? v : {}; } catch (e) { console.error('ldver read', (e && e.message) || e); return null; } }
async function ldAbS(id, l, ref) { // v0.32.11 WP5: /ld/{id}/s = startAt once after the go of an ab duel; retried only by ldlobby and ldres (never ldbeat/ldend), at most LD_AB_TRY times
  if (!l || l.state !== 'go' || l.ab !== 1 || l.abS === 1 || (l.abTry || 0) >= LD_AB_TRY || l.res) return; const ok = await ldRtSA(id, l.startAt || 0), u = ok ? { abS: 1 } : { abTry: (l.abTry || 0) + 1 }; Object.assign(l, u); try { await ref.update(u); } catch (e) {} }
const ldFl = (x, k) => Math.max(x && x.fin && x.fin[k] ? 1 : 0, x && x.fl && x.fl[k] ? 1 : 0); // a seat's flag: its final or its sticky beats
async function ldVerPre(id, now) { // v0.32.11 WP5: the settle verification, before the settle transaction (nothing RTDB inside it). Returns null (no verification: today's scoring) or { ver, uids, seen }
  if (!LD_AB_OK) return null; const t0 = ldMono(), left = () => LD_VER_BUDGET_MS - (ldMono() - t0);
  const l0 = (await db.doc(`ldlobby/${id}`).get()).data(); if (!l0 || l0.res || l0.ab !== 1 || l0.state !== 'go' || (l0.m || []).length !== 2) return null;
  const hu = l0.host, gs = l0.m.find(s => s.uid !== hu); if (!l0.m.some(s => s.uid === hu) || !gs) return { ver: { ok: 0, why: 'seat' }, uids: null, seen: null }; // the phones use role host 0 / guest 1
  const uids = [hu, gs.uid], S = uids.map(u => l0.m.find(s => s.uid === u)), X = [];
  for (const u of uids) X.push((await db.doc(`ldlobby/${id}/live/${u}`).get()).data() || null);
  const E = uids.map((u, i) => ldSeatEnd(l0, S[i], X[i], now)); if (!E.every(e => ['fin', 'dead', 'none'].includes(e)) || E.includes('none')) return null; // a seat still playing (the transaction settles nothing) or a no-show (the 24 h challenge): no read
  const seen = X.map(x => (x && x.fin && x.fin.at) || 0), R = v => ({ ver: v, uids, seen });
  const flags = X.map(x => ({ so: ldFl(x, 'so'), cm: ldFl(x, 'cm'), ed: ldFl(x, 'ed') })), ne = X.map(x => x && x.fin && typeof x.fin.ne === 'number' && x.fin.ne >= 0 ? x.fin.ne : -1);
  if (X.some((x, i) => !x.fin || ne[i] < 0 || flags[i].so || flags[i].cm || flags[i].ed)) return R({ ok: 0, why: 'seat' }); // not verifiable whatever the log says (no final, no ne, a flag): no read
  const A = ldAw(); if (!A) return R({ ok: 0, why: 'module' });
  let log = await ldVerRead(id, left()); if (log === null) return R({ ok: 0, why: 'read' });
  const cnt = g => uids.map(u => { try { return A.normLog(g[u]).length; } catch (e) { return 0; } });
  if (cnt(log).some((n, i) => n < ne[i]) && left() >= 600) { await new Promise(z => setTimeout(z, LD_VER_REREAD_MS)); const l2 = await ldVerRead(id, left()); if (l2 !== null) log = l2; } // at most one re-read, inside the budget
  try { return R(A.verifyB(A.scheduleB(l0.seed), { startAt: l0.startAt || 0, uids, fruits: S.map(s => s.fruit || 'appel'), ends: X.map(x => (x.fin ? x.fin.t : x.t) || 0), fin: X.map(x => !!x.fin), logs: uids.map(u => A.normLog(log[u])), nm: X.map(x => (x.fin && x.fin.nm) || 0), ne, flags, paths: X.map(x => String(x.gh || '')) })); }
  catch (e) { console.error('ldver', (e && e.message) || e); return R({ ok: 0, why: 'err' }); } }
function ldVerApply(V, A, B, a, b, fa, fb) { // v0.32.11 WP5, inside the settle transaction: the counted scores (never above the reported ones) and the verdict for the result
  if (!V || !V.ver) return null; let ver = V.ver; const at = x => (x && x.fin && x.fin.at) || 0;
  const iA = V.uids ? V.uids.indexOf(A.uid) : -1, iB = V.uids ? V.uids.indexOf(B.uid) : -1;
  if (V.seen && (iA < 0 || iB < 0 || at(a) !== V.seen[iA] || at(b) !== V.seen[iB])) ver = { ok: 0, why: 'race' }; // a final arrived between the read and this transaction
  if (!(ver.ok === 1 || ver.ok === true) || !Array.isArray(ver.seats)) return { ok: 0, why: String(ver.why || 'err') };
  const NM = ldAw().PB.NM_MAX, sv = [ver.seats[iA] || {}, ver.seats[iB] || {}], one = (f, s, x) => { f.s = Math.max(0, Math.min(f.s || 0, Math.max(0, Math.floor(+s.v || 0)) + Math.min(clampInt(x && x.fin && x.fin.nm, 0, 200), NM))); };
  one(fa, sv[0], a); one(fb, sv[1], b);
  const pick = s => ({ ok: s.ok === false || s.ok === 0 ? 0 : 1, v: Math.floor(+s.v || 0), won: Math.floor(+s.won || 0), lost: Math.floor(+s.lost || 0), rej: s.rej && typeof s.rej === 'object' ? s.rej : {}, n: Math.floor(+s.n || 0) });
  return { ok: 1, a: pick(sv[0]), b: pick(sv[1]) }; }
const LD_FRUITS = ['appel', 'druif', 'aardbei', 'kersen', 'citroen', 'kiwi', 'banaan', 'kokosnoot', 'sinaasappel', 'pruim', 'avocado', 'watermeloen', 'ananas', 'mandarijn', 'durian', 'granaatappel', 'drakenvrucht', 'lychee', 'stervrucht', 'passievrucht']; // the 20 classic fruits (the client's ORDER), lent for the round
const LD_PUSH_SUBJECT = 'mailto:dont.slice.me@gmail.com', LD_PUSH_HOSTS = /^(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|web\.push\.apple\.com|[a-z0-9-]+\.push\.apple\.com|[a-z0-9-]+\.notify\.windows\.com)$/;
const LD_DEAD = new Set([404, 410, 'messaging/registration-token-not-registered', 'messaging/invalid-registration-token']); // only these remove a subscription at once
const LD_BAD = c => (typeof c === 'number' && c >= 400 && c < 500 && c !== 429) || c === 'messaging/mismatched-credential' || c === 'messaging/invalid-argument'; // a refusal by the push service (not a timeout, a 5xx or a rate limit): counted per subscription
const ldId = () => Array.from({ length: 12 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join('');
const ldClean = v => String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
const ldPair = (a, b) => [a, b].sort().join('_');
const msOf = v => typeof v === 'number' ? v : v && typeof v.toMillis === 'function' ? v.toMillis() : 0; // friends.since is a Firestore Timestamp (a number in the mock)
const ldDay = t => new Date(t - 7 * 3600000).toLocaleDateString('en-CA', { timeZone: 'Europe/Brussels' }); // the game day for counted wins starts at 07:00 Belgian time (Pieter's decision)
const ldFruit = v => LD_FRUITS.includes(String(v || '')) ? String(v) : 'appel';
// v0.32.9 fair duels: every fruit id of the game (20 classic, 4 late, 4 tournament fruits): a duel may borrow any of them; an unknown id is stored as appel
const DUEL_FRUITS = LD_FRUITS.concat(['mirakelbes', 'bosbes', 'lampionvrucht', 'mispel', 'goudperzik', 'nachtbes', 'regenboogkiwi', 'vorkvrucht']);
const duelFruit = v => DUEL_FRUITS.includes(String(v || '')) ? String(v) : 'appel';
const ldPw = v => (Array.isArray(v) ? v : []).map(k => String(k).replace(/[^a-z0-9]/g, '').slice(0, 16)).filter(Boolean).slice(0, 12); // the power kinds a client knows (none in v0.32.5)
const ldQuietAt = (tz, now) => { const h = new Date(now + clampInt(tz, -840, 840) * 60000).getUTCHours(); return h >= LD_QUIET_FROM || h < LD_QUIET_TO; }; // 21:00-08:00 on the player's own phone
const ldHere = (p, now) => (p.ldSeen || 0) > now - LD_HERE_MS || (!!p.ldBusy && (p.ldSeen || 0) > now - LD_BUSY_HERE_MS); // the app is open (a menu, or a run that pings less often)
const ldOnline = (p, now) => (p.lv || 0) >= 1 && !p.ldHide && (p.ldSeen || 0) > now - LD_ON_MS; // what friends may see: never for a player who hides it
const ldPushable = (p, now) => (p.lv || 0) >= 1 && (p.ldPuUntil || 0) > now && !ldQuietAt(p.ldTz, now);
const ldPuOf = subs => subs.filter(s => s.inv !== false).reduce((m, s) => Math.max(m, s.until || 0), 0);
function ldShift(p, now) { const day = ldDay(now); let b = p.actBits || 0; if (p.actDay !== day) { const sh = p.actDay ? Math.round((Date.parse(day) - Date.parse(p.actDay)) / 86400000) : 14; b = sh >= 14 || sh < 0 ? 0 : (b << sh) & 0x3fff; } return { day, b }; } // the 14 game days of real play, bit 0 = today
function ldPlayed(p, now) { const x = ldShift(p, now); if (p.actDay === x.day && (x.b & 1)) return null; return Object.assign({ actDay: x.day, actBits: x.b | 1 }, p.actFrom ? {} : { actFrom: x.day }); } // the fields to merge, or null when today is already marked; actFrom: the game day this profile's record began
function ldActive(p, now) { let b = ldShift(p, now).b, n = 0; for (; b; b &= b - 1) n++; return n; } // played game days among the last 14
function ldActNeed(p, now) { const d = p.actFrom ? Math.round((Date.parse(ldDay(now)) - Date.parse(p.actFrom)) / 86400000) + 1 : 1; return Math.max(1, Math.min(LD_ACT_DAYS, d)); } // the played days exist only since v0.32.5: on a profile's first and second recorded day 1 and 2 played days are enough (else no win could count right after the update)
async function ldMark(uid) { try { const ref = db.doc(`profiles/${uid}`), p = (await ref.get()).data(); if (!p) return; const f = ldPlayed(p, Date.now()); if (f) await ref.set(f, { merge: true }); } catch (e) {} } // real play only: a duel, a tournament run, a live final, a profile whose runs rose; never hello
async function ldFirstMs(uid, now) { try { const u = await admin.auth().getUser(uid), t = Date.parse(u.metadata.creationTime); return t > 0 && t <= now ? t : 0; } catch (e) { return 0; } } // when the anonymous Firebase account was made; 0 = unknown (retried later)
function ldPowerOk(l, meI, k, have, now) { return false; } // reserved: the duel-powers build checks here that the sender owns power k (the server's own record), its stars, charge and cooldown; until then no event is accepted
let ldWebPush = null; try { ldWebPush = require('web-push'); } catch (e) {} // optional: without it (or without the secret) only the app's FCM pushes go out
let ldVapidV = null;
function ldVapid() { // the VAPID key pair from the Firebase secret LIVEDUEL_VAPID (the JSON of `web-push generate-vapid-keys --json`); null when not set
  if (ldVapidV) return ldVapidV; let v = ''; try { v = LIVEDUEL_VAPID.value(); } catch (e) {}
  try { const j = JSON.parse(String(v || '').trim()); if (j && j.publicKey && j.privateKey) ldVapidV = { publicKey: String(j.publicKey), privateKey: String(j.privateKey) }; } catch (e) {}
  return ldVapidV;
}
// v0.33.2 LDFIX332 SERVER BLOCK: the live view in quick lobbies, and a live duel left by a restarted app (Pieter's phones on v0.33.1). Every
// older client keeps working: only the moment of a go, the run doc of a seat that leaves after its start and the inlobby / busy answers for a
// player whose seat ended change; the replies keep their shape (the lobby view adds hold).
//  S1 rc: a joined seat's rc is stored by ANY ldlobby call that carries rc 1 when the stored one is missing or LD_RC_STORE_MS old (so the
//     first one at once); the 4 s seen tick keeps refreshing it as before. v0.33.1 stored it only on that tick, never earlier than ~4 s after
//     a seat joined, so a quick Klaar fixed ar 0 at go (no live view).
//  S2 the go hold: when the go of a live-view lobby (ldHoldable: 1-on-1, the RTDB room, both seats v >= 3) is due (both Klaar, or the time is
//     up) while a seat has no rc within LD_RC_MS, the lobby keeps counting until every seat has one (then the go, ar 1) or until LD_RC_HOLD_MS
//     after the hold began (then the go as before, ar may be 0). holdAt is written once per hold; the view says hold: 1 meanwhile (an older
//     client simply keeps its count screen); the go keeps holdMs (how long it held, diagnostics). A lobby that cannot get ar is never held.
//  S3 a leave (ldlobby { leave: true }) after the go: a seat that already started ends like a quit final (its last beat's s and t, quit, no
//     ghost, via 'leave') in the same transaction; then the settle is tried when the other seat ended, is dead or never started, so two killed
//     apps get their result at once. A 'go' lobby no longer holds a player whose seat ended (a final, or a no-show that left or missed the
//     start): ldinvite / ldanswer give no inlobby / busy for it, while the profile pointer stays so that ldpoll still reports the result. A
//     seat that still plays (beats) keeps the lobby alive for the friend, as before.
//  hello caps 'ldhold': this server holds the go itself, so the game needs no gate of its own.
const LD_RC_STORE_MS = 5000, LD_RC_HOLD_MS = 8000; // 5 s: the first rc at once, then the seen tick (every >= 4 s) refreshes it, so no extra lobby write per 2 s poll
const LD_PLAYS_MS = 10000; // fix2 RR1-2: a seat whose last beat is at most 10 s old is being played right now (the game beats every 3 s, also while paused)
CAPS.push('ldhold');
const ldHoldable = l => LD_AR_OK && !!LD_RTDB_URL && l.rt === 1 && (l.cap || 2) === 2 && (l.m || []).length === 2 && l.m.every(s => (s.v || 0) >= 3); // ldArOk without the rc
function ldHoldOf(l, now) { // S2, in ldEval when the go is due: 0 go now, 1 keep counting, 2 keep counting (the hold starts now: one write)
  if (!ldHoldable(l) || ldArOk(l, now) === 1) return 0;
  if (!((l.holdAt || 0) > 0)) { l.holdAt = now; return 2; }
  return now < l.holdAt + LD_RC_HOLD_MS ? 1 : 0;
}
const ldHoldView = (l, now) => l.state === 'count' && !l.res && (l.holdAt || 0) > 0 && now < l.holdAt + LD_RC_HOLD_MS ? 1 : 0;
async function ldHeldTx(tx, l, id, uid, now, info) { // S3, inside a transaction before its writes: true while the stored lobby l (document id) still holds player uid; fix2 RR1-2: info.play = that seat still beats (the player plays it now)
  if (!l || !id) return false; const c = ldRo(l, now); if (!ldAlive(c, now)) return false; if (c.state !== 'go') return true; // waiting or counting: held as before
  const s = (c.m || []).find(x => x.uid === uid); if (!s) return true; if (s.left) return false; // a no-show that left: free without a read
  const x = (await tx.get(db.doc(`ldlobby/${id}/live/${uid}`))).data() || null; if (info) info.play = !!(x && x.go && !x.fin && now - (x.at || 0) <= LD_PLAYS_MS);
  return !['fin', 'none'].includes(ldSeatEnd(c, s, x, now)); // still playing, cut off but not settled yet, or may still start: held
}
const ldByeFin = (x, now) => { const f = x.fl || {}; return { s: x.s || 0, t: x.t || 0, quit: true, died: false, at: now, nm: 0, ne: -1, nr: 0, so: f.so ? 1 : 0, cm: f.cm ? 1 : 0, ed: f.ed ? 1 : 0, cl: 0, via: 'leave' }; }; // what ldend writes for a quit that carries no body fields
async function ldByeTx(tx, l, id, uid, me, x, now) { // S3, in the ldlobby transaction of a leave after the go: the reads first, then my run's write
  const xd = x && x.exists ? x.data() || null : null, quit = !!(xd && xd.go && !xd.fin);
  const mine = quit ? Object.assign({}, xd, { fin: ldByeFin(xd, now), gh: '', gt: 0, expireAt: new Date(now + LD_KEEP_MS) }) : xd;
  const o = (l.m || []).find(s => s.uid !== uid), ended = ['fin', 'none'].includes(ldSeatEnd(l, me, mine, now));
  const od = o && ended ? (await tx.get(db.doc(`ldlobby/${id}/live/${o.uid}`))).data() || null : undefined; // the other seat: is a settle possible now?
  if (quit) tx.set(db.doc(`ldlobby/${id}/live/${uid}`), mine);
  return { quit, settle: od !== undefined && !['wait', 'play'].includes(ldSeatEnd(l, o, od, now)) };
}
async function ldByeAfter(id, uid, l, bye, now) { // S3, after the transaction: the played day of a final (as ldend), then the settle (as ldpoll, without its 110 s wait)
  if (bye.quit) await ldMark(uid);
  if (!bye.settle) return;
  try { const s2 = await ldSettle(id, now, l); if (s2) Object.assign(l, s2); } catch (e) { console.error('ld332 settle', (e && e.message) || e); } // a later ldpoll / ldres settles it
}
function ldDoneWith(mp, lm, to, now) { // fix1 F1-soon: my last live duel with this friend ended after my last invite to him (the 2-minute 'same' wait was for that duel's
  // invite): a new invite is a rematch, from the friend card too (v0.33.1: only 'Nog een keer' with again; after two killed apps the S3 settle came
  // so early that the friend card said 'Even wachten' for up to 2 minutes). Once a new invite went out, the wait counts again.
  const last = (mp.ldLast && mp.ldLast.to === to && mp.ldLast.at) || 0;
  if (mp.ldDone && mp.ldDone.with === to && now - (mp.ldDone.at || 0) < LD_AGAIN_MS && (mp.ldDone.at || 0) >= last) return true;
  return !!lm && !!lm.res && lm.res.kind === 'live' && (lm.m || []).some(s => s.uid === to) && now - (lm.doneAt || 0) < LD_AGAIN_MS && (lm.doneAt || 0) >= last; } // settled, my poll has not reported it yet
function ldPrevOf(l, id, p, uid) { // fix1 F1 + fix2 RR1-1: ldanswer moves, ldinvite clears a lobby pointer (profile p, player uid) that still points at a duel that started: keep its id in
  // ldPrev, so ldpoll still settles it and reports its result once. A pointer that still points there means no poll reported the result yet (ldpoll, ldres and ldend clear it when
  // they hand it out). fix1 kept only an unsettled one (ldanswer); a result settled by the friend's leave between my leave and my next poll was lost when I invited or accepted
  // first. Never in place of another earlier duel (it may still need my poll for its settle).
  if (!l || !id || !(l.state === 'go' || l.res) || !(l.m || []).some(s => s.uid === uid) || (p.ldPrev && p.ldPrev !== id)) return {};
  return { ldPrev: id }; }
async function ldPrevPoll(id, uid, now, report) { // fix1 F1, in ldpoll: that earlier duel is settled by my poll from LD_SETTLE_POLL_MS on (as the pointer's own lobby); its result is reported
  // once as the poll's lobby when the poll reports no other lobby (report), so every client shows it with its normal code (v0.33.2: the result of a shut lobby, C5)
  let l = (await db.doc(`ldlobby/${id}`).get()).data();
  if (!l || !(l.m || []).some(s => s.uid === uid)) return { view: null, clear: true };
  if (l.state === 'go' && !l.res && now >= (l.startAt || 0) + LD_SETTLE_POLL_MS) { try { const s2 = await ldSettle(id, now, l); if (s2) l = s2; } catch (e) { console.error('ld332 prev', (e && e.message) || e); } }
  if (l.res) { if (!report) return { view: null, clear: false }; const c = ldRo(l, now); c.id = id; const o = c.m.find(s => s.uid !== uid); return { view: ldView(c, uid, now, false), clear: true, done: c.res.kind === 'live' && o ? { with: o.uid, at: now } : null }; } // settled: kept until the poll reports no other lobby
  return { view: null, clear: !ldAlive(ldRo(l, now), now) }; } // still running (or dead but not settled yet): ask again with the next poll
// v0.33.2 LDFIX332 SERVER BLOCK END
// -- the lobby: a seat's state comes from its timestamps only
function ldSeat(l, s, now) { // in, since when it is away, and whether the 2-minute rule removes it now
  const isIn = !s.left && !!s.joined && now - (s.seen || 0) <= LD_IN_MS;
  const pushed = s.pushAt && (l.pn || {})[s.uid] !== 0 ? s.pushAt : 0; // a push that went out (or is going out: pn not written yet); 0 when no device took it
  const from = s.left ? (s.leftAt || now) : Math.max(s.joined ? (s.seen || 0) + LD_IN_MS : (l.created || 0), pushed); // never joined (the inviter): from the lobby's creation; a push that went out later restarts the 2 minutes, so "Je hebt 2 minuten" is always true
  return { isIn, from, gone: s.left ? 'left' : !isIn && now - from >= ldRetOf(l) /* v0.36 net */ ? 'late' : '' };
}
function ldEval(l, now, ro) { // mutates l; returns true when it changed. ro (read-only callers): only the removals and the closing, never a countdown or a start
  if (l.res || !['wait', 'count'].includes(l.state)) return false; let ch = false;
  if (now - (l.created || 0) > LD_LOBBY_MAX_MS) { l.state = 'closed'; l.closedWhy = 'late'; l.closedAt = now; return true; }
  const gone = l.m.map(s => [s, ldSeat(l, s, now).gone]).filter(g => g[1]);
  if (gone.length) { l.m = l.m.filter(s => !gone.some(g => g[0] === s)); l.kicked = (l.kicked || []).concat(gone.map(([s, why]) => ({ uid: s.uid, name: s.name, why, at: now }))); ch = true; // Pieter: after 2 minutes whoever has not (re)joined is removed
    if (l.m.length < (l.min || 2)) { l.state = 'closed'; l.closedWhy = gone.some(g => g[1] === 'left') ? 'left' : 'late'; l.closedAt = now; return true; } } // 1-on-1: closes for both; a later pool keeps going with whoever is left
  if (ro) return ch;
  const allIn = l.m.every(s => ldSeat(l, s, now).isIn);
  if (l.state === 'wait' && allIn) { l.state = 'count'; l.countEnd = now + ((l.countLeft || 0) > 0 ? Math.max(LD_RESUME_MIN_MS, l.countLeft) : LD_COUNT_MS); l.countLeft = 0; ch = true; } // v0.32.8: a count that was interrupted resumes with its time left (at least 20 s), never a fresh 90 s
  else if (l.state === 'count' && !allIn) { l.state = 'wait'; l.countLeft = Math.max(1, (l.countEnd || 0) - now); l.countEnd = 0; ch = true; }
  if (l.state === 'count' && (now >= l.countEnd || l.m.every(s => (s.rd || 0) > 0))) { /* v0.32.8: the time is up, or every seat tapped Klaar */ { const hd = ldHoldOf(l, now); if (hd) return ch || hd === 2; } /* v0.33.2 ld332 S2: the go waits for the live view */ const same = String((l.opts && l.opts.fruit) || '').startsWith('same:') ? ldFruit(l.opts.fruit.slice(5)) : '';
    l.state = 'go'; l.startAt = now + LD_GO_MS; l.seed = 'L' + ldId().slice(0, 10); for (const s of l.m) s.fruit = same || ldFruit(s.fruit); l.ar = ldArOk(l, now); /* v0.32.10 */ l.ab = l.ar === 1 && ldAbOk(l) ? 1 : 0; /* v0.32.11 WP5 */ if (l.holdAt) { l.holdMs = now - l.holdAt; delete l.holdAt; } /* v0.33.2 ld332 S2 */ ch = true; } // the fruits are locked here
  else if (l.holdAt) { delete l.holdAt; ch = true; } // v0.33.2 ld332 S2: no go due any more (a Klaar taken back, a seat away): the next due go gets its own hold
  return ch;
}
const ldRo = (l, now) => { const c = Object.assign({}, l, { m: (l.m || []).map(s => Object.assign({}, s)), kicked: (l.kicked || []).slice() }); ldEval(c, now, true); return c; };
const ldAlive = (l, now) => !!l && !l.res && (['wait', 'count'].includes(l.state) || (l.state === 'go' && now < (l.startAt || 0) + LD_SEAT_MAX_MS + LD_LATE_MS + LD_GRACE_MS)); // call on an evaluated copy (ldRo)
const LD_TEXT = { // the push text: only the friend's display name, no other personal data (FCM needs it on the server; the web gets the same keys and builds it in sw.js)
  nl: { ldinv: n => [`${n} daagt je uit voor een live duel`, 'Tik om te antwoorden. De uitnodiging loopt 10 minuten.'], ldlobby: n => [`${n} zit in de lobby!`, 'Je hebt 2 minuten om terug te komen.'] },
  en: { ldinv: n => [`${n} challenges you to a live duel`, 'Tap to answer. The invite is open for 10 minutes.'], ldlobby: n => [`${n} is in the lobby!`, 'You have 2 minutes to come back.'] } };
async function ldPushTo(uid, msg) { // msg { k: 'ldinv' | 'ldlobby', n, id, exp }; every allowed device at once, waiting at most LD_PUSH_WAIT_MS; returns how many the push services accepted
  const ref = db.doc(`ldpush/${uid}`), d = (await ref.get()).data(), now = Date.now(), all = d && Array.isArray(d.subs) ? d.subs : [];
  const subs = all.filter(s => (s.until || 0) > now && !(msg.k === 'ldinv' && (s.inv === false || ldQuietAt(s.tz, now)))); if (!subs.length) return 0; // no invite pushes at night on that phone
  if (msg.k === 'ldinv' && !(await rateOk(`ldpushin_${uid}`, LD_PUSH_IN_HOUR, HOUR_MS))) return 0; // at most 3 invite pushes an hour to one player, from all friends together
  const ttl = Math.max(30, Math.min(600, Math.round(((msg.exp || now + 120000) - now) / 1000))), v = ldVapid(), dead = [], bad = [], good = []; let n = 0;
  const one = async s => { const lang = s.lang === 'en' ? 'en' : 'nl', L = LD_TEXT[lang][msg.k](playerName(msg.n));
    try {
      if (s.kind === 'web') { if (!ldWebPush || !v) return; await ldWebPush.sendNotification({ endpoint: s.ep, keys: s.keys }, JSON.stringify({ v: 1, k: msg.k, n: playerName(msg.n), id: msg.id, exp: msg.exp, lang }), { TTL: ttl, urgency: 'high', topic: 'ld' + msg.id, timeout: LD_PUSH_WAIT_MS, vapidDetails: { subject: LD_PUSH_SUBJECT, publicKey: v.publicKey, privateKey: v.privateKey } }); n++; if (s.fail) good.push(s); }
      else if (s.kind === 'fcm') { await admin.messaging().send({ token: s.tok, notification: { title: L[0], body: L[1] }, data: { k: msg.k, id: msg.id, n: playerName(msg.n), exp: String(msg.exp || 0) }, android: { priority: 'high', ttl: ttl * 1000, collapseKey: 'ld' + msg.id, notification: { tag: 'ld' + msg.id, channelId: 'liveduel' } } }); n++; if (s.fail) good.push(s); }
    } catch (e) { const c = e && (e.statusCode || (e.errorInfo && e.errorInfo.code) || e.code); if (LD_DEAD.has(c)) dead.push(s); else { if (LD_BAD(c)) bad.push(s); console.error('ldpush', c || e); } } };
  await Promise.race([Promise.allSettled(subs.map(one)), new Promise(r => setTimeout(r, LD_PUSH_WAIT_MS))]); // the reply never waits longer than 2.5 s (the client waits 5-6 s); a late answer is not counted
  const got = n, drop = dead.concat(bad.filter(s => (s.fail || 0) + 1 >= LD_PUSH_FAILS)); // answers that came in time only
  if (drop.length || bad.length || good.length) { const keep = all.filter(s => !drop.includes(s)).map(s => bad.includes(s) ? Object.assign({}, s, { fail: (s.fail || 0) + 1 }) : good.includes(s) ? Object.assign({}, s, { fail: 0 }) : s); // a push service that keeps refusing this subscription (a changed key pair: 403): dropped after LD_PUSH_FAILS in a row, so friends stop reading "krijgt een melding"
    await Promise.all([ref.set({ subs: keep, expireAt: new Date(keep.reduce((m, s) => Math.max(m, s.until || 0), now)) }, { merge: true })].concat(drop.length ? [db.doc(`profiles/${uid}`).set({ ldPuUntil: ldPuOf(keep), ldFrUntil: pnFrOf(keep) }, { merge: true })] : [])); }
  return got;
}
// v0.33.2 PUSH332 SERVER BLOCK: all notifications (Pieter, 17 Nov 2026: 1A 2A 3A 4A 5A 6A 7B). New kinds, only for subscriptions of a v0.33.2
// client (v 2, with their own flags; an older subscription keeps getting only ldinv/ldlobby, which its service worker knows):
//   frplay  "Lotte speelt nu" - a friend opened the game after 3 hours away and lets friends know (2A, ldTell, off by default; ldHide wins);
//   chal    a 24 h challenge arrived; freq a friend request arrived; tnend/tnres the tournament (web subscriptions only, pnWeek; the app plans
//           these on the phone). Limits per receiver (6A) on the receiver's own day: frplay 1 per friend and 2 a day, the web tournament 1 a
//           day, all of them together 3 a day (2 when a phone of that player plans its own game reminders, loc); a frplay within 15 minutes
//           of the previous one joins it, not counted again: a phone keeps the first notification (an FCM update would sound and pop up
//           again), a browser's is replaced quietly ("Tom en nog 1 vriend spelen nu", same tag, renotify off). Quiet hours 21:00-08:00 on
//           each phone (4A, every new kind); nothing new for a player who did not play for 14 days. Per-friend mute (profiles/{uid}.pnMute,
//           set only by pnmute) for frplay, chal and ldinv. The counters live in ldpush/{uid}.cnt (a friend only as a short hash, no name; the
//           counter starts again with the first notification of a new day, and a deleted account's hash leaves its friends' counters at once);
//           the fan-out rides on ldpoll (no scheduler, no extra phone work).
const PN_AWAY_MS = 3 * HOUR_MS, PN_FAN_GAP_MS = 3 * HOUR_MS, PN_FAN_MS = 2000, PN_MERGE_MS = 15 * 60000, PN_IDLE_MS = 14 * 86400000, PN_DAY_MAX = 3, PN_DAY_MAX_LOC = 2, PN_FP_DAY = 2, PN_G_DAY = 1, PN_MUTE_MAX = 50, PN_FP_TTL = 600, PN_TTL = 6 * 3600, PN_WEEK_PAR = 20;
const PN_CAT = { frplay: 'fp', chal: 'fc', freq: 'fc', tnend: 'gt', tnres: 'gt' };
CAPS.push('pn2'); // a v0.33.2 client knows this server keeps the new flags
const PN_TEXT = { // only a display name, never a uid (the web gets the same keys and builds the text in sw.js)
  nl: { frplay: (n, c) => c > 0 ? [`${n} en nog ${c} ${c === 1 ? 'vriend' : 'vrienden'} spelen nu`, 'Daag iemand uit voor een live duel!'] : [`${n} speelt nu`, `Daag ${n} uit voor een live duel!`],
    chal: n => [`${n} daagt je uit (24 uur)`, 'Klop de score binnen 24 uur.'], freq: n => [`${n} wil je vriend worden`, 'Tik om te antwoorden.'],
    tnend: () => ['Het toernooi sluit vanavond', 'Nog een paar uur om je plaats te verbeteren.'], tnres: () => ['De toernooi-uitslag is er', 'Kijk welke plaats je haalde.'] },
  en: { frplay: (n, c) => c > 0 ? [`${n} and ${c} more ${c === 1 ? 'friend' : 'friends'} are playing`, 'Challenge someone to a live duel!'] : [`${n} is playing now`, `Challenge ${n} to a live duel!`],
    chal: n => [`${n} challenged you (24 hours)`, 'Beat the score within 24 hours.'], freq: n => [`${n} wants to be friends`, 'Tap to answer.'],
    tnend: () => ['The tournament closes tonight', 'A few more hours to improve your place.'], tnres: () => ['The tournament result is in', 'See which place you got.'] } };
const pnV2 = s => !!s && (s.v || 0) >= 2;
const pnDayOf = (tz, now) => new Date(now + clampInt(tz, -840, 840) * 60000).toISOString().slice(0, 10); // the receiver's own calendar day
const pnHash = uid => hashOf('pn', uid).slice(0, 12); // a friend in the day counter: never the uid itself
const pnFrOf = subs => subs.filter(s => pnV2(s) && s.fp).reduce((m, s) => Math.max(m, s.until || 0), 0); // "can get a frplay push" (profile ldFrUntil): friends who did not opt in cost no ldpush read
const pnMuteOf = v => (Array.isArray(v) ? v : []).map(x => String(x || '').slice(0, 128)).filter(x => x && !x.includes('/')).filter((x, i, a) => a.indexOf(x) === i).slice(-PN_MUTE_MAX);
const pnMuted = (p, from) => !!from && Array.isArray(p && p.pnMute) && p.pnMute.includes(from);
function pnSubOf(body, kind) { if (!((Number(body.v) || 0) >= 2)) return {}; return { v: 2, fp: body.fp === true, fc: body.fc === true, gt: body.gt === true && kind === 'web', loc: body.loc === true && kind === 'fcm' }; } // ldpush: an older client sends no v
function pnProfOf(subs) { const v2 = subs.filter(pnV2), o = { ldFrUntil: pnFrOf(subs) }; if (v2.length) o.pnTz = v2[v2.length - 1].tz || 0; return o; } // the mute list is never taken from ldpush: a device with an older save would undo a mute made on another device
function pnPollFields(p, body, hide, now, upd) { // ldpoll: the 2A switch (only a boolean changes it: an older client leaves it) and whether this poll starts a fan-out
  const t = typeof body.tell === 'boolean' ? body.tell : null; if (t !== null && !!p.ldTell !== t) upd.ldTell = t; const tell = t !== null ? t : !!p.ldTell;
  if (!tell || hide || (p.ldSeen || 0) > now - PN_AWAY_MS || (p.frAt || 0) > now - PN_FAN_GAP_MS) return false; upd.frAt = now; return true; } // written before the fan-out: a retried poll never sends twice
async function pnFanOut(uid, p, now) { // "Lotte speelt nu" to every friend who wants it, raced to PN_FAN_MS (the client waits 5 s)
  try { const list = await db.collection(`friends/${uid}/of`).get(); if (list.empty) return 0;
    const [docs, mine] = await Promise.all([db.getAll(...list.docs.map(d => db.doc(`profiles/${d.id}`))), nmMine(uid)]), name = playerName(p.name); let sent = 0;
    const jobs = docs.filter(s => s.exists && !mine.has(s.id)).map(s => { const o = s.data() || {};
      if (!((o.lv || 0) >= 1) || !((o.ldFrUntil || 0) > now) || ldHere(o, now) || ldQuietAt(o.pnTz !== undefined ? o.pnTz : o.ldTz, now) || pnMuted(o, uid) || pnIdle(o, now)) return null; // the friend plays now, sleeps, muted me or has not played for 14 days
      return pnSend(s.id, { k: 'frplay', n: name, from: uid }).then(x => { sent += x; }, e => console.error('pn fan', (e && e.message) || e)); }).filter(Boolean);
    await Promise.race([Promise.allSettled(jobs), new Promise(r => setTimeout(r, PN_FAN_MS))]); return sent; } catch (e) { console.error('pn fan', (e && e.message) || e); return 0; } }
const pnIdle = (o, now) => Math.max(o.ldSeen || 0, o.updatedMs || 0) < now - PN_IDLE_MS; // did not play for 14 days: no friend notification any more (never a "come back" nudge)
async function pnPing(to, msg, op) { // chal / freq: only when the friend's game is not open (the card shows it then), not idle for 14 days and not muted; at most PN_FAN_MS
  try { const now = Date.now(); if (!op || ldHere(op, now) || pnIdle(op, now) || (msg.k === 'chal' && pnMuted(op, msg.from))) return 0; return await Promise.race([pnSend(to, msg), new Promise(r => setTimeout(() => r(0), PN_FAN_MS))]); } catch (e) { console.error('pn ping', (e && e.message) || e); return 0; } }
async function pnSend(uid, msg) { // msg { k, n, from?, id? }: one transaction reserves the slot (limits, merging), then every allowed device at once
  const cat = PN_CAT[msg.k]; if (!cat) return 0; const ref = db.doc(`ldpush/${uid}`), now = Date.now();
  const R = await db.runTransaction(async tx => {
    const d = (await tx.get(ref)).data() || {}, all = Array.isArray(d.subs) ? d.subs : [], live = all.filter(s => (s.until || 0) > now);
    let subs = live.filter(s => pnV2(s) && s[cat] === true && !ldQuietAt(s.tz, now) && (cat !== 'gt' || s.kind === 'web')); if (!subs.length) return null;
    const day = pnDayOf(subs[subs.length - 1].tz || 0, now), c0 = d.cnt && d.cnt.day === day ? d.cnt : null, c = { day, n: c0 ? c0.n || 0 : 0, fp: c0 ? c0.fp || 0 : 0, g: c0 ? c0.g || 0 : 0, by: Object.assign({}, (c0 && c0.by) || {}), grp: (c0 && c0.grp) || null };
    const max = live.some(s => pnV2(s) && s.loc === true) ? PN_DAY_MAX_LOC : PN_DAY_MAX; let n = playerName(msg.n), merged = 0;
    if (msg.k === 'frplay') { const fk = pnHash(msg.from || ''); if (c.by[fk]) return null; // 1 a day about one friend
      if (c.grp && now - (c.grp.at || 0) < PN_MERGE_MS) { merged = (c.grp.c || 0) + 1; c.grp = { at: c.grp.at, c: merged }; subs = subs.filter(s => s.kind === 'web'); } // joins the one already shown: only a browser's is replaced (quietly); a phone keeps its first one
      else { if (c.fp >= PN_FP_DAY || c.n >= max) return null; c.fp++; c.n++; c.grp = { at: now, c: 0 }; } // no name in the counter
      c.by[fk] = 1; }
    else if (cat === 'gt') { if (c.g >= PN_G_DAY || c.n >= max) return null; c.g++; c.n++; }
    else { if (c.n >= max) return null; c.n++; }
    tx.update(ref, { cnt: c }); return { subs, n, merged }; // v0.33.2 int-fix1 (review V1): the whole day counter is replaced (set with merge kept yesterday's friends in cnt.by on real Firestore); the document exists here
  });
  return R && R.subs.length ? pnDeliver(uid, ref, R.subs, Object.assign({}, msg, { n: R.n, c: R.merged }), now) : 0; }
async function pnDeliver(uid, ref, subs, msg, now) { // like ldPushTo: web-push or FCM, at most LD_PUSH_WAIT_MS, dead subscriptions dropped, refusals counted
  const ttl = msg.k === 'frplay' ? PN_FP_TTL : PN_TTL, v = ldVapid(), dead = [], bad = [], good = [], chan = PN_CAT[msg.k] === 'gt' ? 'spel' : 'vrienden', id = String(msg.id || '').slice(0, 12);
  const tag = msg.k === 'frplay' ? 'frplay' : msg.k === 'freq' ? 'freq' : PN_CAT[msg.k] === 'gt' ? 'tn' : 'chal' + id; let got = 0;
  const one = async s => { const lang = s.lang === 'en' ? 'en' : 'nl', L = PN_TEXT[lang][msg.k](msg.n, msg.c || 0);
    try {
      if (s.kind === 'web') { if (!ldWebPush || !v) return; await ldWebPush.sendNotification({ endpoint: s.ep, keys: s.keys }, JSON.stringify({ v: 2, k: msg.k, n: msg.n, c: msg.c || 0, id, lang }), { TTL: ttl, urgency: 'normal', topic: tag, timeout: LD_PUSH_WAIT_MS, vapidDetails: { subject: LD_PUSH_SUBJECT, publicKey: v.publicKey, privateKey: v.privateKey } }); got++; if (s.fail) good.push(s); }
      else if (s.kind === 'fcm') { await admin.messaging().send({ token: s.tok, notification: { title: L[0], body: L[1] }, data: { k: msg.k, id, n: msg.n, c: String(msg.c || 0) }, android: { priority: 'normal', ttl: ttl * 1000, collapseKey: tag, notification: { tag, channelId: chan, visibility: 'private' } } }); got++; if (s.fail) good.push(s); }
    } catch (e) { const c = e && (e.statusCode || (e.errorInfo && e.errorInfo.code) || e.code); if (LD_DEAD.has(c)) dead.push(s); else { if (LD_BAD(c)) bad.push(s); console.error('pnpush', c || e); } } };
  await Promise.race([Promise.allSettled(subs.map(one)), new Promise(r => setTimeout(r, LD_PUSH_WAIT_MS))]);
  if (dead.length || bad.length || good.length) { const key = s => s.ep || s.tok, has = (list, s) => list.some(x => key(x) === key(s)), d = (await ref.get()).data() || {}, all = Array.isArray(d.subs) ? d.subs : [], drop = dead.concat(bad.filter(s => (s.fail || 0) + 1 >= LD_PUSH_FAILS));
    const keep = all.filter(s => !has(drop, s)).map(s => has(bad, s) ? Object.assign({}, s, { fail: (s.fail || 0) + 1 }) : has(good, s) ? Object.assign({}, s, { fail: 0 }) : s);
    await Promise.all([ref.set({ subs: keep, expireAt: new Date(keep.reduce((m, s) => Math.max(m, s.until || 0), now)) }, { merge: true })].concat(drop.length ? [db.doc(`profiles/${uid}`).set({ ldPuUntil: ldPuOf(keep), ldFrUntil: pnFrOf(keep) }, { merge: true })] : [])); }
  return got; }
async function pnMuteAct(uid, body) { // pnmute { to, on } -> { ok, n }: "Geen meldingen over X" for a friend (on false takes it back, also for an ex-friend)
  const to = String(body.to || '').slice(0, 128); if (!to || to === uid || to.includes('/')) return { ok: false, error: 'uid' };
  const on = body.on !== false; if (on && !(await db.doc(`friends/${uid}/of/${to}`).get()).exists) return { ok: false, error: 'notfriend' };
  const pref = db.doc(`profiles/${uid}`), p = (await pref.get()).data() || {}, cur = pnMuteOf(p.pnMute).filter(x => x !== to), list = on ? cur.concat([to]).slice(-PN_MUTE_MAX) : cur;
  await pref.set({ pnMute: list }, { merge: true }); return { ok: true, n: list.length }; }
async function pnUnmute(a, b) { try { await Promise.all([[a, b], [b, a]].map(async ([x, y]) => { const r = db.doc(`profiles/${x}`), p = (await r.get()).data(); if (p && Array.isArray(p.pnMute) && p.pnMute.includes(y)) await r.set({ pnMute: p.pnMute.filter(u => u !== y) }, { merge: true }); })); } catch (e) {} } // unfriend: both sides forget the mute
async function pnWeekRun(now) { // the scheduled tournament push for web subscriptions (the app plans its own): Sunday 16:00 "closes tonight", Monday 09:00 "the result is in"
  const parts = {}; try { new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Brussels', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date(now)).forEach(x => { parts[x.type] = x.value; }); } catch (e) { return 0; }
  const h = Number(parts.hour), k = parts.weekday === 'Sun' && h === 16 ? 'tnend' : parts.weekday === 'Mon' && h === 9 ? 'tnres' : ''; if (!k) return 0;
  const ids = new Set();
  if (k === 'tnend') { const gs = await db.collection('groups').where('week', '==', isoWeek(new Date(now))).get(); for (const g of gs.docs) for (const s of (await db.collection(`groups/${g.id}/scores`).get()).docs) ids.add(s.id); }
  else for (const r of (await db.collection('results').where('week', '==', isoWeek(new Date(now - 7 * 86400000))).get()).docs) ids.add(r.id);
  const all = [...ids].filter(x => x && !x.includes('/')), want = [];
  for (let i = 0; i < all.length; i += DEL_READ) { const part = all.slice(i, i + DEL_READ); for (const s of await db.getAll(...part.map(u => db.doc(`ldpush/${u}`)))) { const d = s.data(); if (d && Array.isArray(d.subs) && d.subs.some(x => x.kind === 'web' && pnV2(x) && x.gt === true && (x.until || 0) > now)) want.push(s.id); } }
  let sent = 0; for (let i = 0; i < want.length; i += PN_WEEK_PAR) await Promise.all(want.slice(i, i + PN_WEEK_PAR).map(u => pnSend(u, { k }).then(x => { sent += x; }, e => console.error('pn week', (e && e.message) || e))));
  console.log('pnWeek', JSON.stringify({ k, players: all.length, web: want.length, sent })); return sent; }
// v0.33.2 PUSH332 SERVER BLOCK END
// v0.36 NET36 SERVER BLOCK BEGIN: (SPEC 10 + 10.1 S1-S12, duels.md 5, VOORSTEL A5, vrienden 5.1) the random-duel waiting list (rqwait with
// rqjoin / rqpoll / rqleave and the pairing transaction), the rnd lobby (30 s return window, no pushes), its rewards with the server cap
// (duelstats.rq), the Rivalentrofee (trophies/{uid}, h2h ta/tb), the content-free realtime ping in/{uid}/{k} (also for linked devices), the D21
// answers (later / mute until the challenged player's midnight), and the privacy gates of the reviews (rivals and passed only for served rivals or
// friends). Caps rq, ld2, tr; SERVER_V is set by the version script. Every new transaction reads first; RTDB is never touched inside one.
const RQ_STALE_MS = 15000, RQ_SEEN_WRITE_MS = 6000, RQ_CANDS = 10, RQ_JOIN_HOUR = 40, RQ_TTL_MS = 600000, RQ_PAY_DAY = 5, LD_RQ_RETURN_MS = 30000, RQ_TRIES = 3;
const RQ_LEVEL_BAND = 0; // QUESTIONS DU4 default A: anyone can meet anyone, the closest level first (a number > 0 = only players within that many levels)
const TR_WINS = [5, 15, 30], TR_STEP_WEEK = 3, TR_MIN_LEVEL = 10, TR_LOSER_PCT = 0.4, TR_KEYS_AT = [1, 2, 4, 7, 10], TR_EXTRA_WEEK = 2, TR_WEEK_MS = 7 * 86400000;
const PASSED_DAY = 10, RIV_SRV_MAX = 10, IN_DEVS_MAX = 5, IN_LISTEN_MS = 14 * 86400000, LD_MUTE_MAX_MS = 86400000, FRQ_LOB_MS = HOUR_MS;
CAPS.push('rq', 'ld2', 'tr');
const ldRetOf = l => (l && l.kind === 'rnd' ? LD_RQ_RETURN_MS : LD_RETURN_MS); // a stranger waits 30 s in the lobby, a friend 2 minutes
const ldHeldNow = (l, id, uid, now) => ldHeldTx({ get: r => r.get() }, l, id, uid, now); // ldHeldTx outside a transaction (plain reads)
async function inPing(uid, k, p) { // in/{uid}/{k} = a time, nothing else (no name, no id); the same for the account's linked devices (S7, profile.devs, max 5)
  const d = ldRt(); if (!d || !uid || String(uid).includes('/') || !/^[a-z]{1,4}$/.test(String(k))) return 0; let devs = [];
  const at = Date.now(); try { const q = p || (await db.doc(`profiles/${uid}`).get()).data() || {}; if (!((q.inAt || 0) > at - IN_LISTEN_MS) && !((q.lv || 0) >= 2)) return 0; // only an account with a listening v0.36 app (hello { in: 1 } or ldpoll { d21: 1 }): no write for older apps
    devs = (Array.isArray(q.devs) ? q.devs : []).filter(x => typeof x === 'string' && x && x !== uid && !x.includes('/')).slice(-IN_DEVS_MAX); } catch (e) { return 0; }
  const ids = [uid].concat(devs);
  try { await ldRtT(Promise.all(ids.map(id => d.ref('in/' + id + '/' + k).set(at)))); return ids.length; } catch (e) { console.error('inping', (e && e.message) || e); return 0; }
}
async function netHelloIn(uid, rawUid, body, mine, p, now) { // hello { in: 1 }: the ping gate (inAt, at most once a day) and S7's device cache (review NET-R1: back-filled here
  // for a device linked before v0.36, a 6th device or a failed write at link time); -> 1 when in/<this device> will be pinged (the app's inOn() needs it)
  if (body.in !== 1 || !mine.exists) return 0; const up = {}, daily = !((p.inAt || 0) > now - 86400000); if (daily) up.inAt = now;
  let devs = (Array.isArray(p.devs) ? p.devs : []).filter(x => typeof x === 'string' && x && x !== uid), ok = rawUid === uid || devs.includes(rawUid);
  if (!ok && rawUid && !String(rawUid).includes('/') && (devs.length < IN_DEVS_MAX || daily)) { // a full cache rotates at most once a day (no ping-pong between 6 devices)
    try { const ds = devs.length ? await db.getAll(...devs.map(x => db.doc(`devices/${x}`))) : []; devs = devs.filter((x, i) => { const v = ds[i] && ds[i].data(); return !!v && !v.gone && v.primary === uid; }); } catch (e) {} // drop devices that were relinked or deleted
    up.devs = devs.concat(rawUid).slice(-IN_DEVS_MAX); ok = true; }
  if (Object.keys(up).length) { try { await db.doc(`profiles/${uid}`).set(up, { merge: true }); } catch (e) { console.error('hello in', (e && e.message) || e); if (up.devs) ok = false; } }
  return ok ? 1 : 0;
}
async function inDel(ids) { const d = ldRt(); if (!d) return; await Promise.all(ids.map(async id => { try { await ldRtT(d.ref('in/' + id).remove()); } catch (e) { console.error('in del', (e && e.message) || e); } })); } // S2: deleteMe, 3 s each, errors swallowed
const trStep = n => (n >= TR_WINS[2] ? 3 : n >= TR_WINS[1] ? 2 : n >= TR_WINS[0] ? 1 : 0);
const trNeed = n => TR_WINS.find(w => w > n) || 0;
const trList = d => Object.keys(d || {}).filter(k => k !== 'at' && d[k] && typeof d[k] === 'object').map(u => ({ u, n: nmShow(d[u].name), f: String(d[u].fruit || 'appel').slice(0, 24), h: String(d[u].hat || 'none').slice(0, 24), t: clampInt(d[u].t, 1, 3), at: d[u].at || 0 }));
const trPoints = d => trList(d).reduce((s, x) => s + x.t, 0);
const trKeys = pts => TR_KEYS_AT.filter(k => pts >= k).length;
const keepWeek = (a, now) => (Array.isArray(a) ? a : []).filter(t => typeof t === 'number' && now - t < TR_WEEK_MS && t <= now);
// -- ldRecordTx part (after its 7 reads): the rnd pay per seat (duels 5.5) and the trophy branch (VOORSTEL A3-A5); one more read, then writes
async function netRec(tx, x) {
  const { a, b, fa, fb, kind, now, abOk, win, P, SA, SB, PA, PB, first } = x, day = ldDay(now), out = {}, h2h = {}, ma = {}, mb = {}, up = { [a]: {}, [b]: {} };
  for (const k of ['ta', 'tb', 'td']) if (P[k] !== undefined) h2h[k] = P[k]; // h2h is written whole (tx.set without merge): what exists stays
  if (kind === 'rnd') { const gone = f => !!(f.quit || f.cut || f.forfeit), real = f => !gone(f) && (f.t || 0) >= LD_MIN_T && (f.s || 0) >= LD_MIN_SCORE, W = win === 0 ? a : win === 1 ? b : '';
    const stay = f => !gone(f) && (f.t || 0) >= LD_MIN_T; // review NET-R2: the draw tier (a draw, or a win over an opponent who was not "real") only for a seat that did not stop and played >= 30 s, like the no-show draw (S10)
    for (const [me, f, o, S, key] of [[a, fa, fb, SA, 'pa'], [b, fb, fa, SB, 'pb']]) {
      const r0 = S.rq && S.rq.day === day ? S.rq : { day, n: 0, fw: 0 }; let k = win === -1 || (W === me && !real(o)) ? (stay(f) ? 'draw' : '') : W === me ? 'win' : (gone(f) ? '' : 'loss'), h = 0, why = k ? '' : gone(f) ? 'quit' : 'short';
      if (k && (r0.n || 0) >= RQ_PAY_DAY) { k = ''; why = 'cap'; } const rq = { day, n: (r0.n || 0) + (k ? 1 : 0), fw: r0.fw ? 1 : 0 }; if (k === 'win' && !rq.fw) { h = 1; rq.fw = 1; }
      up[me].rq = rq; out[key] = Object.assign({ k, h, day }, why ? { why } : {}); } } // why (only when k is ''): 'cap' (5 paid today), 'quit' (this seat stopped), 'short' (under 30 s)
  if (kind === 'rnd' || (kind === 'live' && abOk)) { // trophy wins exist only in server-checked live duels (a duel without the Stap B check shows no progress: an older app)
    const W = win === 0 ? a : win === 1 ? b : '', L = W ? (W === a ? b : a) : '', kOf = u => ((u === a) === first ? 'ta' : 'tb'), cnt = u => clampInt(P[kOf(u)], 0, 999);
    let why = '', wait = false, cW = W ? cnt(W) : 0;
    if (W) { const fw = W === a ? fa : fb, fl = W === a ? fb : fa, pl = W === a ? PB : PA, SW = W === a ? SA : SB, fr = x.fr, since = x.since;
      const pairT = P.td && P.td.day === day ? P.td.n || 0 : 0, winT = SW.trD && SW.trD.day === day ? SW.trD.n || 0 : 0;
      why = !abOk ? 'ver' : fl.forfeit ? 'forfeit' : fl.quit || fl.cut ? 'quit' : (fl.t || 0) < LD_MIN_T ? 'short' : (fl.s || 0) < LD_MIN_SCORE ? 'low' : (fl.s || 0) < TR_LOSER_PCT * (fw.s || 0) ? 'pct'
        : kind !== 'rnd' && (!fr.exists || now - since < LD_FRIEND_MS) ? 'fresh' : !(pl.firstMs > 0) || now - pl.firstMs < LD_NEW_MS ? 'new' : (pl.level || 1) < TR_MIN_LEVEL ? 'level'
        : ldActive(pl, now) < ldActNeed(pl, now) ? 'idle' : pairT >= LD_PAIR_DAY ? 'pair' : winT >= LD_WIN_DAY ? 'day' : cW >= TR_WINS[2] ? 'max' : '';
      if (!why) { const c1 = cW + 1, at = TR_WINS.indexOf(c1), stW = keepWeek(SW.trSt, now);
        if (at >= 0 && stW.length >= TR_STEP_WEEK) { wait = true; why = 'week'; } // the counter freezes at 4/5, 14/15, 29/30 until a weekly step is free (never expires)
        else { const TD = (await tx.get(db.doc(`trophies/${W}`))).data() || {}; cW = c1; h2h[kOf(W)] = c1; h2h.td = { day, n: pairT + 1 }; up[W].trD = { day, n: winT + 1 };
          if (W === a) ma.tw = c1; else mb.tw = c1;
          if (at >= 0) { const pts0 = trPoints(TD), t = at + 1; up[W].trSt = stW.concat(now); out.notes = [{ to: L, note: { type: 'trofee', by: playerName((W === a ? PA : PB).name), t } }];
            tx.set(db.doc(`trophies/${W}`), { [L]: { t, at: now, name: playerName(pl.name), fruit: String(pl.fruit || 'appel').slice(0, 24), hat: String(pl.hat || 'none').slice(0, 24) }, at: now }, { merge: true });
            const xW = keepWeek(SW.trX, now); if (pts0 >= TR_KEYS_AT[TR_KEYS_AT.length - 1] && xW.length < TR_EXTRA_WEEK) { up[W].trX = xW.concat(now); out.notes.push({ to: W, note: { type: 'trofee-extra', heart: 1, shield: 1, t } }); } } } } }
    const view = u => { const n = u === W ? cW : cnt(u); return Object.assign({ prog: n, need: trNeed(n), t: trStep(n), wait: u === W && wait }, u === W && why ? { why } : {}); };
    out.tr = { a: view(a), b: view(b) }; }
  out.h2h = h2h; out.ma = ma; out.mb = mb;
  out.st = (S, me) => { const o = {}; for (const k of ['rq', 'trSt', 'trX', 'trD']) if (S[k] !== undefined) o[k] = S[k]; return Object.assign(o, up[me] || {}); }; // duelstats is written whole too (the stat() trap, duels 5.5)
  return out;
}
async function netNoShow(tx, l, A, B, a, b, who, now) { // ldSettle, a rnd lobby where a seat never played (S3, S10): no 24 h challenge; the seat that played gets the draw reward
  const day = ldDay(now), ra = db.doc(`duelstats/${A.uid}`), rb = db.doc(`duelstats/${B.uid}`), SA = (await tx.get(ra)).data() || {}, SB = (await tx.get(rb)).data() || {}; // both read before any write
  const out = { pa: { k: '', h: 0, day, why: 'noshow' }, pb: { k: '', h: 0, day, why: 'noshow' } }; // why: see netRec ('noshow' = this seat never played, or nobody did)
  if (who >= 0) { const Pl = who === 0 ? B : A, N = who === 0 ? A : B, xp = who === 0 ? b : a, S = who === 0 ? SB : SA, ref = who === 0 ? rb : ra, key = who === 0 ? 'pb' : 'pa';
    out[key] = { k: '', h: 0, day, why: !(xp && xp.fin) || xp.fin.quit ? 'quit' : (xp.fin.t || 0) < LD_MIN_T ? 'short' : 'noshow' };
    if (xp && xp.fin && !xp.fin.quit && (xp.fin.t || 0) >= LD_MIN_T && N.joined) { const r0 = S.rq && S.rq.day === day ? S.rq : { day, n: 0, fw: 0 };
      if ((r0.n || 0) < RQ_PAY_DAY) { out[key] = { k: 'draw', h: 0, day }; tx.set(ref, { rq: { day, n: (r0.n || 0) + 1, fw: r0.fw ? 1 : 0 } }, { merge: true }); } else out[key].why = 'cap'; } }
  return out;
}
// -- the random-duel waiting list (duels 5.1)
async function rqPair(uid, me, now) { // -> the lobby view for uid, or null (keep waiting)
  const q = await db.collection('rqwait').where('seen', '>', now - RQ_STALE_MS).orderBy('seen').limit(RQ_CANDS).get();
  const cands = q.docs.map(d => Object.assign({}, d.data(), { id: d.id })).filter(c => c.id !== uid && (c.dev || c.id) !== me.dev && (!RQ_LEVEL_BAND || Math.abs((c.level || 1) - (me.level || 1)) <= RQ_LEVEL_BAND));
  if (!cands.length) return null; // S9: alone on the list: no block list, no transaction
  const mine = new Set((await nmBlocks(uid)).map(e => e.u)); cands.sort((x, y) => Math.abs((x.level || 1) - (me.level || 1)) - Math.abs((y.level || 1) - (me.level || 1)) || (x.at || 0) - (y.at || 0));
  let tries = 0;
  for (const c of cands) { if (tries >= RQ_TRIES) break; if (mine.has(c.id) || (await nmBlocks(c.id)).some(e => e.u === uid)) continue; tries++; // blocked either way: never paired
    const lid = ldId(), ra = db.doc(`rqwait/${uid}`), rb = db.doc(`rqwait/${c.id}`), pa = db.doc(`profiles/${uid}`), pb = db.doc(`profiles/${c.id}`);
    const L = await db.runTransaction(async tx => {
      const EA = (await tx.get(ra)).data(), EB = (await tx.get(rb)).data(), PA = (await tx.get(pa)).data() || {}, PB = (await tx.get(pb)).data() || {};
      if (!EA || !EB || !((EA.seen || 0) > now - RQ_STALE_MS) || !((EB.seen || 0) > now - RQ_STALE_MS)) return null; // gone or stale meanwhile
      const lob = {}; for (const [P, u] of [[PA, uid], [PB, c.id]]) { if (!P.ldLobby) continue; const id = ldClean(P.ldLobby), l = (await tx.get(db.doc(`ldlobby/${id}`))).data() || null; lob[u] = l; if (l && ldAlive(ldRo(l, now), now) && await ldHeldTx(tx, l, id, u, now)) return null; } // a player in a lobby is busy
      const hostA = (EA.at || 0) <= (EB.at || 0), H = hostA ? [uid, EA, PA] : [c.id, EB, PB], G2 = hostA ? [c.id, EB, PB] : [uid, EA, PA]; // the earlier waiter hosts
      const seat = ([u, e, p], role) => ({ uid: u, name: playerName(p.name || e.name), fruit: ldFruit(e.fruit), role, joined: u === uid, seen: u === uid ? now : 0, left: false, leftAt: 0, dev: e.dev || u, v: clampInt(e.v, 0, 99), aw: ldAwOf(e.aw), pw: [], pushAt: 0, chk: now });
      const N = { kind: 'rnd', cap: 2, min: 2, host: H[0], guest: G2[0], inv: '', created: now, state: 'wait', opts: { powers: false, fruit: 'any', level: 10, ms: LD_RUN_MS }, countEnd: 0, startAt: 0, seed: '', res: null, kicked: [], closedWhy: '', closedAt: 0, doneAt: 0, pn: {}, expireAt: new Date(now + LD_KEEP_MS),
        m: [seat(H, 'host'), seat(G2, 'guest')] };
      tx.delete(ra); tx.delete(rb); tx.set(db.doc(`ldlobby/${lid}`), N);
      tx.set(pa, Object.assign({ ldLobby: lid }, ldPrevOf(lob[uid] || null, PA.ldLobby, PA, uid)), { merge: true }); tx.set(pb, Object.assign({ ldLobby: lid }, ldPrevOf(lob[c.id] || null, PB.ldLobby, PB, c.id)), { merge: true });
      return Object.assign({}, N, { id: lid });
    });
    if (!L) continue;
    if (LD_RTDB_URL && L.m.every(s => (s.v || 0) >= 3)) { const ok = await ldRtRoom(lid, L.host, L.guest, now); L.rt = ok ? 1 : 0; L.rtTry = now; try { await db.doc(`ldlobby/${lid}`).update(ok ? { rt: 1, rtTry: now } : { rtTry: now }); } catch (e) {} } // the live view's room (outside the transaction)
    await inPing(c.id, 'rq'); await statBump({ rqPair: 1 });
    return ldView(L, uid, now, false);
  }
  return null;
}
async function rqAction(action, uid, body, res, rawUid) { // { fruit, level, v, aw } -> { ok, wait } | { ok, lobby } | { ok, gone } | { ok: false, error: 'name' | 'inlobby' | 'slow', lobby? }; every reply carries now
  if (!['rqjoin', 'rqpoll', 'rqleave'].includes(action)) return false;
  const now = Date.now(), J = o => { res.json(Object.assign({ now }, o)); return true; }, pref = db.doc(`profiles/${uid}`), eref = db.doc(`rqwait/${uid}`), p = (await pref.get()).data() || {};
  const myLob = async () => { if (!p.ldLobby) return null; const id = ldClean(p.ldLobby), l = (await db.doc(`ldlobby/${id}`).get()).data(); if (!l || l.kind !== 'rnd' || !(l.m || []).some(s => s.uid === uid)) return null; const c = ldRo(l, now); c.id = id; return ldAlive(c, now) ? ldView(c, uid, now, false) : null; }; // paired by the partner
  if (action === 'rqleave') { await eref.delete(); const lv = await myLob(); return J(Object.assign({ ok: true }, lv ? { lobby: lv } : {})); }
  if (action === 'rqjoin') {
    if (!String(p.name || '').trim()) return J({ ok: false, error: 'name' });
    if (p.ldLobby) { const id = ldClean(p.ldLobby), l = (await db.doc(`ldlobby/${id}`).get()).data(); if (l && ldAlive(ldRo(l, now), now) && await ldHeldNow(l, id, uid, now)) return J({ ok: false, error: 'inlobby', lobby: id }); }
    if (!(await rateOk('rq_' + uid, RQ_JOIN_HOUR, HOUR_MS))) return J({ ok: false, error: 'slow' });
    const me = { uid, name: playerName(p.name), fruit: ldFruit(body.fruit), level: clampInt(body.level || p.level, 1, 500), v: clampInt(body.v, 0, 99), aw: ldAwOf(body.aw), dev: rawUid || uid, at: now, seen: now, expireAt: new Date(now + RQ_TTL_MS) }; // no lang (S5): never a push to a stranger
    await eref.set(me); const lv = await rqPair(uid, me, now); return J(lv ? { ok: true, lobby: lv } : { ok: true, wait: true });
  }
  const e = (await eref.get()).data(); // rqpoll
  if (!e) { const lv = await myLob(); return J(lv ? { ok: true, lobby: lv } : { ok: true, gone: true }); } // S9: my entry is gone (paired, or expired): the answer comes from my profile's lobby, no candidates
  if (now - (e.seen || 0) >= RQ_SEEN_WRITE_MS) { e.seen = now; await eref.set({ seen: now, expireAt: new Date(now + RQ_TTL_MS) }, { merge: true }); } // at most every 6 s
  const lv = await rqPair(uid, e, now); return J(lv ? { ok: true, lobby: lv } : { ok: true, wait: true });
}
// -- S1: rivals and passed only for this week's served rivals or friends
const rivWkOk = wk => !!wk && (wk === isoWeek(new Date()) || wk === isoWeek(new Date(Date.now() - 7 * 86400000))); // review NET-R3: this server week or the last one (the game's week turns at LOCAL Monday midnight, before the server's Monday 07:00)
async function rivOk(uid, other, p) { const P = p || (await db.doc(`profiles/${uid}`).get()).data() || {}; if (rivWkOk(P.rivWk) && Array.isArray(P.rivSrv) && P.rivSrv.includes(other)) return true; return (await db.doc(`friends/${uid}/of/${other}`).get()).exists; }
async function netLobPeer(uid, lob) { const l = (await db.doc(`ldlobby/${lob}`).get()).data(), now = Date.now(); if (!l || l.kind !== 'rnd' || !l.res || !(now - (l.doneAt || 0) < FRQ_LOB_MS) || !(l.m || []).some(s => s.uid === uid)) return null; const o = l.m.find(s => s.uid !== uid); if (!o) return null; const d = await db.doc(`profiles/${o.uid}`).get(); return d.exists ? d : null; } // S11: friendreq { lob }
async function netTrMine(uid) { const d = (await db.doc(`trophies/${uid}`).get()).data() || {}, pts = trPoints(d); return { at: d.at || 0, cups: trList(d), pts, keys: trKeys(pts) }; } // D25: my trophies (keys derived, never stored)
// v0.36 NET36 SERVER BLOCK END
function ldView(l, uid, now, started) { // what a member sees of the lobby: seats by name (the other one's uid only because you are friends), never a uid of anyone else
  const meI = (l.m || []).findIndex(s => s.uid === uid), kicked = (l.kicked || []).find(k => k.uid === uid), pn = l.pn || {}, go = ['go', 'done'].includes(l.state) || !!l.res, duo = (l.cap || 2) <= 2; // duo: a 1-on-1 lobby exists only between friends; a later pool sends no uid until it checks the friendship per seat
  return { v: 4, kind: l.kind || 'duel' /* v0.36 net */, hold: ldHoldView(l, now) /* v0.33.2 ld332 S2 */, rt: l.rt === 1 && LD_RTDB_URL && (l.m || []).every(s => s.joined && (s.v || 0) >= 3) ? 1 : 0, ar: l.ar === 1 ? 1 : 0, ab: l.ab === 1 && l.ar === 1 ? 1 : 0, /* v0.32.11 WP5: Stap B (fixed at go) */ /* v0.32.10: the RTDB room exists and both seats joined on v >= 3 (a v0.32.9 host: the guest's phone never opens the room); the shared arena (fixed at go) */ id: l.id || '', state: l.res ? 'done' : l.state, host: l.host === uid, me: meI, cap: l.cap || 2, min: l.min || 2, opts: Object.assign({ powers: false, fruit: 'any', level: 10, ms: LD_RUN_MS }, l.opts || {}), countEnd: l.countEnd || 0, startAt: l.startAt || 0, seed: go ? l.seed || '' : '',
    why: l.closedWhy || '', kickedMe: kicked ? kicked.why : '', gone: (l.kicked || []).filter(k => k.uid !== uid).map(k => ({ name: k.name, why: k.why, fid: duo ? k.uid : '' })), started: !!started,
    m: (l.m || []).map((s, i) => { const st = ldSeat(l, s, now); return { name: s.name, fruit: s.fruit || '', role: s.role, me: i === meI, fid: i === meI || !duo ? '' : s.uid, in: st.isIn, away: st.isIn ? 0 : st.from + ldRetOf(l) /* v0.36 net */, joined: !!s.joined, left: !!s.left, pushed: (pn[s.uid] || 0) > 0, nopush: !!s.pushAt && pn[s.uid] === 0, rd: (s.rd || 0) > 0, v: s.v || 0, aw: s.aw || '' /* v0.32.11 WP5 */ }; }), // v0.32.8: rd = tapped Klaar; v = the seat's client protocol (2: has Klaar)
    res: l.res ? ldResView(l.res, meI) : null };
}
const ldStatOf = S => ({ won: S.won || 0, wins: S.wins || 0, losses: S.losses || 0, draws: S.draws || 0, played: S.played || 0, distinct: S.distinct || 0 });
function ldResView(r, meI) { // the result for one member: me / them, my verdict, the record from my side, whether my win counted, my stats after it
  if (r.kind === 'noshow') return { r: 'noshow', who: r.who === -1 ? 'both' : r.who === meI ? 'me' : 'them', chal: !!r.chal, ...(r.pa ? { pay: meI === 1 ? r.pb : r.pa } : {}) /* v0.36 net */ };
  const me = meI === 1 ? r.b : r.a, them = meI === 1 ? r.a : r.b, win = r.win === -1 ? 'draw' : r.win === meI ? 'win' : 'loss', st = ldStatOf((meI === 1 ? r.stB : r.stA) || {});
  return { r: win, me, them, counted: win === 'win' && !!r.counted, why: win === 'win' ? r.why || '' : '', rec: meI === 1 ? { w: r.rec.bw, l: r.rec.aw, d: r.rec.d } : { w: r.rec.aw, l: r.rec.bw, d: r.rec.d }, won: st.won, st, ...(r.ver ? { ver: r.ver } : {}), ...(r.pa ? { pay: meI === 1 ? r.pb : r.pa } : {}), ...(r.tr ? { tr: meI === 1 ? r.tr.b : r.tr.a } : {}) /* v0.36 net: rnd pay, trophy progress */ }; // v0.32.11 WP5: ver (debug overlay only)
}
const ldStatView = d => ldStatOf((d && d.data && d.data()) || {});
// -- record and counted wins, for every friend duel (live and the 24 h challenge); inside a transaction: 7 reads first, then the writes
async function ldRecordTx(tx, a, b, fa, fb, kind, now, abOk) { // f = { s, t, quit?, cut?, forfeit? }; v0.36 net: kind 'rnd' (random duel pay), abOk (the Stap B check passed: trophies)
  const refs = [db.doc(`h2h/${ldPair(a, b)}`), db.doc(`duelstats/${a}`), db.doc(`duelstats/${b}`), db.doc(`profiles/${a}`), db.doc(`profiles/${b}`), db.doc(`friends/${a}/of/${b}`), db.doc(`friends/${b}/of/${a}`)], docs = [];
  for (const r of refs) docs.push(await tx.get(r));
  const P = docs[0].data() || {}, SA = docs[1].data() || {}, SB = docs[2].data() || {}, PA = docs[3].data() || {}, PB = docs[4].data() || {}, first = [a, b].sort()[0] === a, sa = fa.s || 0, sb = fb.s || 0;
  const win = sa > sb ? 0 : sb > sa ? 1 : -1, W = win === 0 ? a : win === 1 ? b : '', fl = win === 0 ? fb : fa, pl = win === 0 ? PB : PA, SW = win === 0 ? SA : SB, fr = win === 0 ? docs[5] : docs[6];
  const day = ldDay(now), pairN = P.day === day ? P.dayN || 0 : 0, winN = SW.day === day ? SW.dayN || 0 : 0, since = fr.exists ? msOf((fr.data() || {}).since) : 0;
  const why = win === -1 ? 'draw' : fl.forfeit ? 'forfeit' : fl.quit || fl.cut ? 'quit' : (fl.t || 0) < LD_MIN_T ? 'short' : (fl.s || 0) < LD_MIN_SCORE ? 'low'
    : !fr.exists || now - since < LD_FRIEND_MS ? 'fresh' : !(pl.firstMs > 0) || now - pl.firstMs < LD_NEW_MS ? 'new' : (pl.level || 1) < LD_MIN_LEVEL ? 'level'
    : ldActive(pl, now) < ldActNeed(pl, now) ? 'idle' : pairN >= LD_PAIR_DAY ? 'pair' : winN >= LD_WIN_DAY ? 'day' : '';
  const counted = win !== -1 && !why; const N36 = await netRec(tx, { a, b, fa, fb, kind, now, abOk: !!abOk, win, P, SA, SB, PA, PB, first, fr, since }); /* v0.36 net: one more read, then the writes */
  const aw = (first ? P.aw : P.bw) || 0, bw = (first ? P.bw : P.aw) || 0, ac = (first ? P.ac : P.bc) || 0, bc = (first ? P.bc : P.ac) || 0; // the stored pair is ordered by uid; a/b are the caller's order
  const rec = { aw: aw + (win === 0 ? 1 : 0), bw: bw + (win === 1 ? 1 : 0), d: (P.d || 0) + (win === -1 ? 1 : 0) }, acN = ac + (counted && win === 0 ? 1 : 0), bcN = bc + (counted && win === 1 ? 1 : 0);
  tx.set(refs[0], Object.assign(N36.h2h /* v0.36 net: ta/tb/td kept */, { a: first ? a : b, b: first ? b : a, d: rec.d, day, dayN: pairN + (counted ? 1 : 0), last: { at: now, kind, sa: first ? sa : sb, sb: first ? sb : sa } }, first ? { aw: rec.aw, bw: rec.bw, ac: acN, bc: bcN } : { aw: rec.bw, bw: rec.aw, ac: bcN, bc: acN }));
  const stat = (S, me, mine) => ({ won: (S.won || 0) + (counted && W === me ? 1 : 0), wins: (S.wins || 0) + (W === me ? 1 : 0), losses: (S.losses || 0) + (W && W !== me ? 1 : 0), draws: (S.draws || 0) + (win === -1 ? 1 : 0), played: (S.played || 0) + 1,
    distinct: (S.distinct || 0) + (counted && W === me && mine === 0 ? 1 : 0), day, dayN: (S.day === day ? S.dayN || 0 : 0) + (counted && W === me ? 1 : 0) }); // distinct: a first counted win against this friend
  const stA = Object.assign(stat(SA, a, ac), N36.st(SA, a)), stB = Object.assign(stat(SB, b, bc), N36.st(SB, b)); /* v0.36 net: rq/trSt kept (the stat() trap) */ tx.set(refs[1], stA); tx.set(refs[2], stB);
  if (docs[5].exists) tx.set(refs[5], Object.assign({ w: rec.aw, l: rec.bw, d: rec.d }, N36.ma), { merge: true }); // the mirror on the friendship (never creates one)
  if (docs[6].exists) tx.set(refs[6], Object.assign({ w: rec.bw, l: rec.aw, d: rec.d }, N36.mb), { merge: true });
  return Object.assign({ win, counted, why, rec, stA: ldStatOf(stA), stB: ldStatOf(stB) }, N36.pa ? { pa: N36.pa, pb: N36.pb } : {}, N36.tr ? { tr: N36.tr } : {}, N36.notes ? { notes: N36.notes } : {}); /* v0.36 net */
}
// -- the run: when a seat is decided, and the settle (exactly once)
function ldSeatEnd(l, s, x, now) { // 'fin' | 'dead' (its last beat counts) | 'none' (never started) | 'wait' (may still start) | 'play'
  if (x && x.fin) return 'fin';
  if (x && x.go) return now - (x.go || 0) > LD_SEAT_MAX_MS || now - (x.at || 0) > Math.max(0, LD_PAUSE_MS - (x.pause || 0)) + LD_GRACE_MS ? 'dead' : 'play';
  return s.left || now > (l.startAt || 0) + LD_LATE_MS ? 'none' : 'wait';
}
async function ldSettle(id, now, lh) { // lh (v0.32.11 WP5): the caller's copy of the lobby; only an ab duel pays for the verification pre-read
  const lref = db.doc(`ldlobby/${id}`);
  let V = null; if (LD_AB_OK && (!lh || lh.ab === 1)) { try { V = await ldVerPre(id, now); } catch (e) { console.error('ldver pre', (e && e.message) || e); V = null; } } // v0.32.11 WP5
  const out = await db.runTransaction(async tx => {
    const l = (await tx.get(lref)).data(); if (!l) return null; if (l.res) return { l };
    if (l.state !== 'go' || (l.m || []).length !== 2) return null;
    const [A, B] = l.m, a = (await tx.get(db.doc(`ldlobby/${id}/live/${A.uid}`))).data() || null, b = (await tx.get(db.doc(`ldlobby/${id}/live/${B.uid}`))).data() || null;
    const ea = ldSeatEnd(l, A, a, now), eb = ldSeatEnd(l, B, b, now); if (['wait', 'play'].includes(ea) || ['wait', 'play'].includes(eb)) return null; // somebody can still start or is still playing
    let res, note = null, trn = null; /* v0.36 net: trophy notes */
    if (ea === 'none' || eb === 'none') { // the approved rule: the one who played gets his run sent as an ordinary 24 h challenge
      const who = ea === 'none' && eb === 'none' ? -1 : ea === 'none' ? 0 : 1; let chal = '';
      if (who >= 0 && l.kind !== 'rnd' /* v0.36 net S3: never a 24 h challenge from a random duel */) { const P = who === 0 ? B : A, N = who === 0 ? A : B, x = who === 0 ? b : a;
        if (x && x.fin && !x.fin.quit && x.gh) { const cid = `${P.uid}-${N.uid}`, cref = db.doc(`challenges/${cid}`), cur = (await tx.get(cref)).data(), fd = await tx.get(db.doc(`friends/${P.uid}/of/${N.uid}`));
          if (fd.exists && !(cur && chalLive(cur, now))) { tx.set(cref, { from: P.uid, to: N.uid, fromName: P.name, toName: N.name, seed: l.seed, ghost: x.gh, t: x.gt || x.fin.t, fromScore: x.fin.s, fromFruit: P.fruit, level: 10, status: 'open', created: now, expires: now + CHALLENGE_MS, live: 1, lobby: id }); chal = cid; note = { to: N.uid, by: P.name, id: cid }; } } }
      res = Object.assign({ kind: 'noshow', who, chal: !!chal }, l.kind === 'rnd' ? await netNoShow(tx, l, A, B, a, b, who, now) : {}); /* v0.36 net S3/S10 */
    } else {
      const fin = x => x.fin ? { s: x.fin.s, t: x.fin.t, quit: !!x.fin.quit, died: !!x.fin.died } : { s: x.s || 0, t: x.t || 0, cut: true }, fa = fin(a), fb = fin(b), ver = ldVerApply(V, A, B, a, b, fa, fb) /* v0.32.11 WP5: may lower fa.s / fb.s */, r = await ldRecordTx(tx, A.uid, B.uid, fa, fb, l.kind === 'rnd' ? 'rnd' : 'live', now, !!(ver && ver.ok === 1)); trn = r.notes || null; /* v0.36 net */
      res = Object.assign({ kind: 'live', a: Object.assign({ name: A.name }, fa), b: Object.assign({ name: B.name }, fb), win: r.win, counted: r.counted, why: r.why, rec: r.rec, stA: r.stA, stB: r.stB }, ver ? { ver } : {}, r.pa ? { pa: r.pa, pb: r.pb } : {}, r.tr ? { tr: r.tr } : {}); /* v0.36 net */
    }
    tx.update(lref, { res, state: 'done', doneAt: now }); return { l: Object.assign({}, l, { res, state: 'done', doneAt: now }), note, fresh: res.kind, trn };
  });
  if (out && out.fresh) await statBump(out.fresh === 'live' ? { ldFin: 1 } : { ldNo: 1 }); // v0.32.8 stats: only the call that wrote the result counts
  if (out && out.fresh && out.l && out.l.rt === 1) await ldRtDel(id); // v0.32.10: the live view's room goes with the result
  if (out && out.note) { try { await noteTo(out.note.to, { type: 'challenge', v: 2, by: out.note.by, id: out.note.id }); } catch (e) {} }
  if (out && out.trn) for (const n of out.trn) { try { await noteTo(n.to, Object.assign({ nid: 'tr_' + id + '_' + n.to }, n.note)); } catch (e) {} } // v0.36 net S4: the trophy notes after the transaction, each once with its id // the friend's existing challenge card (v0.32.3)
  return out ? out.l : null;
}
function ldPts(p) { const a = (Array.isArray(p) ? p : []).slice(0, LD_PTS * 3).map(v => Math.round(Number(v) || 0)); for (let i = 0; i < a.length; i += 3) { a[i] = Math.max(-50, Math.min(410, a[i])); a[i + 1] = Math.max(-50, Math.min(1050, a[i + 1])); a[i + 2] = Math.max(0, Math.min(1e6, a[i + 2] || 0)); } return a.slice(0, a.length - a.length % 3); }
function ldEvents(l, meI, mine, body, now) { // reserved for duel powers: an accepted event is stamped on the shared duel clock (server time since startAt) and relayed to the other phone
  const have = Array.isArray(mine.ev) ? mine.ev.slice() : [], ok = [], no = [];
  for (const e of (Array.isArray(body.ev) ? body.ev : []).slice(0, LD_EV_MAX * 2)) {
    if (!e || typeof e !== 'object') continue;
    const i = clampInt(e.i, 1, 99), k = String(e.k || '').replace(/[^a-z0-9]/g, '').slice(0, 16), lead = clampInt(e.lead, 0, 60000), dur = clampInt(e.dur, 0, 60000), P = LD_POWERS.find(x => x.k === k);
    if (have.some(x => x.i === i)) { if (!ok.includes(i)) ok.push(i); continue; } // a retried beat repeats an accepted event: no duplicate
    const why = !(l.opts && l.opts.powers === true) ? 'off' : !P || !l.m.every(s => ldPw(s.pw).includes(k)) ? 'kind' : !ldPowerOk(l, meI, k, have, now) ? 'own' : have.length >= LD_EV_MAX ? 'max'
      : lead < LD_EV_LEAD_MIN || lead > LD_EV_LEAD_MAX ? 'lead' : dur < 500 || dur > P.maxDur ? 'dur' : mine.fin || mine.dead || body.dead ? 'dead' : '';
    if (why) no.push({ i, why }); else { have.push({ i, k, at: (now - (l.startAt || 0)) + lead, dur, to: e.to === 'self' ? 'self' : 'opp', sAt: now, got: 0 }); ok.push(i); } } // got: reserved (when the target first received it, for the 5 s lapse rule)
  return { ev: have, ok, no };
}
const ldOther = (o, s, l, now) => Object.assign({ name: s.name, fruit: s.fruit || 'appel', left: !!s.left }, o && o.go ? { go: o.go, k0: o.k0 || 0, p: Array.isArray(o.p) ? o.p : [], t: o.t || 0, s: o.s || 0, dead: !!o.dead, pz: !!o.pz, fin: o.fin || null, at: o.at || 0, ev: Array.isArray(o.ev) ? o.ev : [], late: false } : { go: 0, k0: 0, p: [], t: 0, s: 0, dead: false, pz: false, fin: null, at: 0, ev: [], late: now > (l.startAt || 0) + LD_LATE_MS });
async function ldAction(action, uid, body, req, res, rawUid) { // every live-duel action; returns false for an action that is not ours. Every reply carries the server time (now)
  const now = Date.now(), J = o => { res.json(Object.assign({ now }, o)); return true; }, NO = (error, x) => J(Object.assign({ ok: false, error }, x || {}));
  if (['ldcancel', 'ldanswer', 'ldlobby', 'ldset', 'ldbeat', 'ldend', 'ldres'].includes(action) && !ldClean(body.id)) return NO('gone'); // an empty id is no document path
  if (action === 'ldpoll') { // { busy, lang, hide } -> { inv, out, lobby }: presence (written at most every LD_SEEN_WRITE_MS), my invite inbox, my invite, my lobby
    const pref = db.doc(`profiles/${uid}`), p = (await pref.get()).data() || {}, busy = !!body.busy, hide = !!body.hide, upd = {};
    if (!((p.ldSeen || 0) > now - LD_SEEN_WRITE_MS) || !!p.ldBusy !== busy || !!p.ldHide !== hide) Object.assign(upd, { ldSeen: now, ldBusy: busy, ldHide: hide });
    { const lv36 = body.d21 === 1 || body.d21 === true ? 2 : 1; if ((p.lv || 0) < lv36) upd.lv = lv36; } /* v0.36 net: lv 2 = this app pauses a run for a live invite (D21) */
    let inv = null, out = null, lobby = null;
    if (p.ldIn && p.ldIn.id) { if ((p.ldIn.exp || 0) > now) inv = { id: p.ldIn.id, name: playerName(p.ldIn.name), exp: p.ldIn.exp, again: !!p.ldIn.again, fid: p.ldIn.from || '', rnd: !!p.ldIn.rnd, lob: p.ldIn.lob || '' /* v0.36 net */ }; else upd.ldIn = null; }
    if (p.ldOut) { const x = (await db.doc(`ldinv/${p.ldOut}`).get()).data(); if (!x) upd.ldOut = ''; else { const st = x.state === 'open' && (x.exp || 0) <= now ? 'gone' : x.state; out = { id: p.ldOut, name: playerName(x.toName), fid: x.to, state: st, exp: x.exp || 0, lobby: x.lobby || '', lob: x.rnd || '', why: x.why || '' /* v0.36 net */ }; if (st !== 'open') upd.ldOut = ''; } }
    if (p.ldLobby) { const id = p.ldLobby; let l = (await db.doc(`ldlobby/${id}`).get()).data();
      if (l && l.state === 'go' && !l.res && (l.m || []).some(s => s.uid === uid) && now >= (l.startAt || 0) + LD_SETTLE_POLL_MS) { const s2 = await ldSettle(id, now, l); if (s2) l = s2; } // a duel nobody reports any more is settled by a member's poll
      if (l) { const c = ldRo(l, now); c.id = id; let started = false; if (c.state === 'go' && !c.res && c.m.some(s => s.uid === uid)) started = (await db.doc(`ldlobby/${id}/live/${uid}`).get()).exists;
        lobby = ldView(c, uid, now, started); if (c.res && c.res.kind === 'live') { const o = c.m.find(s => s.uid !== uid); if (o) upd.ldDone = { with: o.uid, at: now }; } }
      if (!l || !ldAlive(ldRo(l, now), now)) upd.ldLobby = ''; } // a dead, done or closed lobby is reported once, then the pointer clears
    if (p.ldPrev) { const pv = await ldPrevPoll(p.ldPrev, uid, now, !lobby); if (pv.clear) upd.ldPrev = ''; if (pv.view) { lobby = pv.view; if (pv.done && !upd.ldDone) upd.ldDone = pv.done; } } // v0.33.2 ld332 fix1: the earlier duel of a moved pointer, settled; its result once as the lobby when no other lobby is reported
    const pnF = pnPollFields(p, body, hide, now, upd); // v0.33.2: tell (2A) and a fan-out when this player came back after 3 hours
    if (Object.keys(upd).length) await pref.set(upd, { merge: true }); if (pnF) await pnFanOut(uid, p, now);
    return J({ ok: true, inv, out, lobby });
  }
  if (action === 'ldfriends') { // -> { on: [{ uid, lv, on, busy, pu }] }: the green dots while Vrienden is open (friends only)
    const list = await db.collection(`friends/${uid}/of`).get(), docs = list.docs.length ? await db.getAll(...list.docs.map(d => db.doc(`profiles/${d.id}`))) : [];
    return J({ ok: true, on: docs.filter(d => d.exists).map(d => { const p = d.data(); return { uid: d.id, lv: (p.lv || 0) >= 1, d21: (p.lv || 0) >= 2 /* v0.36 net */, on: ldOnline(p, now), busy: !!p.ldBusy && ldOnline(p, now), pu: ldPushable(p, now) }; }) });
  }
  if (action === 'ldinvite') { // { to, again } -> { id, exp, here, pushed } | { ok: false, error, ... }; one transaction, so crossing or simultaneous invites can never both pass
    const to = String(body.to || '').slice(0, 128); if (!to || to === uid || to.includes('/')) { res.status(400).json({ error: 'uid', now }); return true; }
    const mref = db.doc(`profiles/${uid}`), oref = db.doc(`profiles/${to}`), lim = db.doc(`limits/ldinv_${uid}`);
    const lob36 = body.again && body.lob ? ldClean(body.lob) : ''; if (lob36 && await nmBlocked(uid, to)) return J({ ok: false, error: 'notfriend' }); // v0.36 net: the rematch of a random duel (duels 5.3)
    const out = await db.runTransaction(async tx => {
      const LB36 = lob36 ? (await tx.get(db.doc(`ldlobby/${lob36}`))).data() : null, rndOk = !!LB36 && LB36.kind === 'rnd' && !!LB36.res && LB36.res.kind === 'live' && (LB36.m || []).some(s => s.uid === uid) && (LB36.m || []).some(s => s.uid === to) && now - (LB36.doneAt || 0) < LD_AGAIN_MS; /* v0.36 net: read first */
      const fd = await tx.get(db.doc(`friends/${uid}/of/${to}`)), md = await tx.get(mref), od = await tx.get(oref), L = (await tx.get(lim)).data() || {}, mp = md.data() || {}, op = od.data() || {};
      const xo = mp.ldOut ? (await tx.get(db.doc(`ldinv/${mp.ldOut}`))).data() : null, lm = mp.ldLobby ? (await tx.get(db.doc(`ldlobby/${mp.ldLobby}`))).data() : null, lo = op.ldLobby ? (await tx.get(db.doc(`ldlobby/${op.ldLobby}`))).data() : null;
      const ms = (mp.ldMiss || {})[to] || null, px = ms && ms.id ? (await tx.get(db.doc(`ldinv/${ms.id}`))).data() : null; // my previous invite to this friend
      const missN = !ms ? 0 : !px ? 0 : px.state === 'open' && (px.exp || 0) <= now ? (ms.n || 0) + 1 : px.state === 'cancel' ? (ms.n || 0) : 0; // unanswered invites in a row (Niet nu or no reaction); an accept or a refusal ends the row, a cancel leaves it
      const myLobby = !!lm && ldAlive(ldRo(lm, now), now), day = ldDay(now), no = (mp.ldNo || {})[to];
      if (!fd.exists && !rndOk) return { error: 'notfriend' }; /* v0.36 net */
      if (!((op.lv || 0) >= 1)) return { error: 'oldapp' };
      if (mp.ldIn && mp.ldIn.from === to && (mp.ldIn.exp || 0) > now) return { error: 'theyasked', id: mp.ldIn.id }; // both tapped Live duel: the client accepts the friend's invite
      if (myLobby && await ldHeldTx(tx, lm, mp.ldLobby, uid, now)) return { error: 'inlobby', lobby: mp.ldLobby }; // v0.33.2 ld332 S3: not for a go lobby whose seat of mine ended (the pointer stays for the result)
      if (xo && xo.state === 'open' && (xo.exp || 0) > now) return { error: 'open', id: mp.ldOut, name: playerName(xo.toName) };
      const hi = {}, inLobby = !!lo && ldAlive(ldRo(lo, now), now) && await ldHeldTx(tx, lo, op.ldLobby, to, now, hi); // v0.33.2 ld332 S3: a friend whose seat ended is not busy (fix2 RR1-2: hi.play = her seat still beats)
      if (inLobby && !op.ldHide) return { error: 'busy', same: op.ldLobby === mp.ldLobby ? (hi.play ? 2 : 1) : 0 }; // a friend in a lobby is busy, never "offline" (a hidden friend keeps the order below); v0.33.2 ld332 fix1: same = her seat in our own interrupted duel (fix2 RR1-2: 2 it still beats, 1 it does not)
      if (!ldOnline(op, now) && !ldPushable(op, now)) return { error: 'offline' };
      if ((op.ldIn && op.ldIn.id && (op.ldIn.exp || 0) > now) || inLobby) return { error: 'busy', same: inLobby && op.ldLobby === mp.ldLobby ? (hi.play ? 2 : 1) : 0 }; // v0.33.2 ld332 fix1 (fix2 RR1-2)
      if (no && (no.until ? now < no.until : no.day === day && (no.n || 0) >= LD_NO_DAY)) return { error: 'noday' }; /* v0.36 net S12: Negeer vandaag lasts until the friend's midnight */
      if (no && !no.until && now - (no.at || 0) < LD_NO_MS) return { error: 'soon', why: 'no', wait: Math.ceil((no.at + LD_NO_MS - now) / 1000) };
      const again = !!body.again && !!mp.ldDone && mp.ldDone.with === to && now - (mp.ldDone.at || 0) < LD_AGAIN_MS;
      if (!again && !ldDoneWith(mp, lm, to, now) && mp.ldLast && mp.ldLast.to === to && now - (mp.ldLast.at || 0) < LD_SAME_MS) return { error: 'soon', why: 'same', wait: Math.ceil((mp.ldLast.at + LD_SAME_MS - now) / 1000) }; // v0.33.2 ld332 fix1: not right after our duel ended (that wait was for its invite)
      if (missN >= LD_MISS_MAX && now - (ms.at || 0) < LD_MISS_MS) return { error: 'soon', why: 'miss', wait: Math.ceil((ms.at + LD_MISS_MS - now) / 1000) }; // two invites in a row without an answer: the next one 30 minutes after the last (the friend can still invite me)
      let start = L.start || 0, n = L.n || 0; if (!(now >= start && now - start < HOUR_MS)) { start = now; n = 0; } if (n >= LD_INV_HOUR) return { error: 'slow' }; // 10 an hour; an accepted invite gives its count back (ldanswer), so rematches are unlimited
      const id = ldId(), exp = now + LD_INV_MS, fromName = playerName(mp.name), toName = playerName(op.name);
      tx.set(lim, { start, n: n + 1 });
      tx.set(db.doc(`ldinv/${id}`), { from: uid, to, fromName, toName, created: now, exp, state: 'open', lobby: '', again, answered: 0, ...(rndOk ? { rnd: lob36 } : {}) /* v0.36 net */, expireAt: new Date(exp + LD_KEEP_MS) });
      tx.set(oref, { ldIn: Object.assign({ id, from: uid, name: fromName, exp, again }, rndOk ? { rnd: 1, lob: lob36 } : {}) /* v0.36 net */ }, { merge: true });
      tx.set(mref, Object.assign({ ldOut: id, ldLast: { to, at: now }, ldMiss: Object.assign({}, mp.ldMiss || {}, { [to]: { id, n: missN, at: now } }) }, lm && !myLobby ? Object.assign({ ldLobby: '' }, ldPrevOf(lm, mp.ldLobby, mp, uid)) /* v0.33.2 ld332 fix2 RR1-1: a started duel no poll reported yet stays in ldPrev */ : {}), { merge: true });
      return { id, exp, fromName, here: ldHere(op, now), hid: !!op.ldHide, mu: pnMuted(op, uid), rnd: rndOk, op /* v0.36 net */ }; // v0.33.2 mu: she muted me
    });
    if (out.error) return J(Object.assign({ ok: false }, out));
    await statBump({ ldInv: 1 }); // v0.32.8 stats
    await inPing(to, 'ld', out.op); // v0.36 net: the invited friend's open game knows at once (D21)
    const pushed = out.here || out.mu || out.rnd /* v0.36 net: never a push to a stranger */ ? 0 : await ldPushTo(to, { k: 'ldinv', n: out.fromName, id: out.id, exp: out.exp }); // push only when the friend's app is not open
    await ldRtSweep(now); // v0.32.10: old RTDB rooms (throttled: once per 10 min per instance)
    return J({ ok: true, id: out.id, exp: out.exp, here: out.here && !out.hid, pushed: out.hid && out.here ? 1 : pushed }); // a friend who hides her online status: the reply is the same whether her game is open (the card) or closed (the push)
  }
  if (action === 'ldcancel') { // { id }: the inviter takes it back (one transaction: the invite, the friend's inbox, my pointer)
    const id = ldClean(body.id), iref = db.doc(`ldinv/${id}`);
    const done = await db.runTransaction(async tx => { const d = (await tx.get(iref)).data(); if (!d || d.from !== uid || d.state !== 'open') return false; const oref = db.doc(`profiles/${d.to}`), op = (await tx.get(oref)).data() || {};
      tx.update(iref, { state: 'cancel', answered: now }); if (op.ldIn && op.ldIn.id === id) tx.set(oref, { ldIn: null }, { merge: true }); tx.set(db.doc(`profiles/${uid}`), { ldOut: '' }, { merge: true }); return true; });
    return J({ ok: true, cancelled: done });
  }
  if (action === 'ldanswer') { // { id, yes, fruit, v, pw } -> yes: { lobby }; no: { refused: true } | { ok: false, error: 'gone' | 'cancel' | 'busy' | 'inlobby' }
    const id = ldClean(body.id), iref = db.doc(`ldinv/${id}`), mref = db.doc(`profiles/${uid}`), lid = ldId();
    if (body.yes) { const x0 = (await iref.get()).data(); if (x0 && x0.to === uid && x0.state === 'open' && await nmBlocked(x0.from, uid)) { try { await iref.update({ state: 'cancel', answered: now }); await mref.set({ ldIn: null }, { merge: true }); } catch (e) {} return NO('gone'); } } // v0.32.9 fixer (review of the integration): blocked while the invite was open
    const out = await db.runTransaction(async tx => {
      const x = (await tx.get(iref)).data(); if (!x || x.to !== uid) return { error: 'gone' };
      const ipref = db.doc(`profiles/${x.from}`), ip = (await tx.get(ipref)).data() || {}, mp = (await tx.get(mref)).data() || {};
      if (x.state === 'yes' && x.lobby) { const l = (await tx.get(db.doc(`ldlobby/${x.lobby}`))).data(); return l ? { l: Object.assign(l, { id: x.lobby }), again: true } : { error: 'gone' }; } // a second tap or a second device: the same lobby, no write
      const li = ip.ldLobby ? (await tx.get(db.doc(`ldlobby/${ip.ldLobby}`))).data() : null, lm = mp.ldLobby ? (await tx.get(db.doc(`ldlobby/${mp.ldLobby}`))).data() : null;
      const limRef = db.doc(`limits/ldinv_${x.from}`), LM = body.yes ? (await tx.get(limRef)).data() : null;
      if (x.state !== 'open' || (x.exp || 0) <= now) { if (mp.ldIn && mp.ldIn.id === id) tx.set(mref, { ldIn: null }, { merge: true }); return { error: x.state === 'cancel' ? 'cancel' : 'gone' }; }
      if (!body.yes) { const old = (ip.ldNo || {})[uid] || {}, day = ldDay(now), later = body.later === true, mute = body.mute === 'day', ut = Math.floor(Number(body.until) || 0); /* v0.36 net D21: Nee, nu niet (later) and Negeer vandaag (mute) */
        tx.update(iref, Object.assign({ state: 'no', answered: now }, later ? { why: 'later' } : mute ? { why: 'mute' } : {})); tx.set(mref, { ldIn: null }, { merge: true });
        if (mute) tx.update(ipref, { ['ldNo.' + uid]: Object.assign({ at: now, day, n: LD_NO_DAY }, ut > 0 ? { until: Math.max(now, Math.min(now + LD_MUTE_MAX_MS, ut)) } : {}) }); /* S12: until the challenged player's local midnight, clamped to 24 h */
        else if (!later) tx.update(ipref, { ['ldNo.' + uid]: { at: now, day, n: (old.day === day ? old.n || 0 : 0) + 1 } }); return { refused: true }; }
      if (li && ldAlive(ldRo(li, now), now) && await ldHeldTx(tx, li, ip.ldLobby, x.from, now)) return { error: 'busy' }; // the inviter is in another lobby meanwhile (v0.33.2 ld332 S3: not one whose seat of the inviter ended)
      if (lm && ldAlive(ldRo(lm, now), now) && await ldHeldTx(tx, lm, mp.ldLobby, uid, now)) return { error: 'inlobby', lobby: mp.ldLobby }; // v0.33.2 ld332 S3
      const here = ldHere(ip, now), L = { kind: x.rnd ? 'rnd' : 'duel', ...(x.rnd ? { guest: uid } : {}) /* v0.36 net: a rnd rematch */, cap: 2, min: 2, host: x.from, inv: id, created: now, state: 'wait', opts: { powers: false, fruit: 'any', level: 10, ms: LD_RUN_MS }, countEnd: 0, startAt: 0, seed: '', res: null, kicked: [], closedWhy: '', closedAt: 0, doneAt: 0, pn: {}, expireAt: new Date(now + LD_KEEP_MS),
        m: [{ uid: x.from, name: playerName(x.fromName), fruit: ldFruit(ip.fruit), role: 'host', joined: false, seen: 0, left: false, leftAt: 0, dev: '', v: 0, pw: [], pushAt: here || x.rnd ? 0 : now, chk: now },
          { uid, name: playerName(mp.name || x.toName), fruit: ldFruit(body.fruit), role: 'guest', joined: true, seen: now, left: false, leftAt: 0, dev: rawUid || uid, v: clampInt(body.v, 0, 99), aw: ldAwOf(body.aw) /* v0.32.11 WP5 */, pw: ldPw(body.pw), pushAt: 0, chk: now }] };
      if (LM && (LM.n || 0) > 0 && now - (LM.start || 0) < HOUR_MS) tx.set(limRef, { start: LM.start, n: LM.n - 1 }); // Pieter: friend duels are unlimited; only invites nobody accepted count toward the 10 an hour
      tx.update(iref, { state: 'yes', answered: now, lobby: lid }); tx.set(db.doc(`ldlobby/${lid}`), L); tx.set(mref, Object.assign({ ldIn: null, ldLobby: lid }, ldPrevOf(lm, mp.ldLobby, mp, uid)), { merge: true }); tx.set(ipref, Object.assign({ ldLobby: lid }, ldPrevOf(li, ip.ldLobby, ip, x.from)), { merge: true }); /* v0.33.2 ld332 fix1: ldPrev (fix2 RR1-1: also a settled duel no poll reported yet) */ // the inviter's ldOut stays: his next ldpoll reports 'yes' once and clears it
      return { l: Object.assign({}, L, { id: lid }), push: here || x.rnd ? null : { uid: x.from, n: L.m[1].name } }; /* v0.36 net: never a push to a stranger */
    });
    if (out.error) return NO(out.error, out.lobby ? { lobby: out.lobby } : null);
    if (out.refused) return J({ ok: true, refused: true });
    const l = out.l;
    if (!out.again && clampInt(body.v, 0, 99) >= 3 && LD_RTDB_URL) { const ok = await ldRtRoom(l.id, l.host, uid, now); l.rt = ok ? 1 : 0; l.rtTry = now; try { await db.doc('ldlobby/' + l.id).update(ok ? { rt: 1, rtTry: now } : { rtTry: now }); } catch (e) {} await ldRtSweep(now); } // v0.32.10: the live view's room (outside the transaction)
    if (out.push) { const n = await ldPushTo(out.push.uid, { k: 'ldlobby', n: out.push.n, id: l.id, exp: now + LD_RETURN_MS }); l.pn = Object.assign({}, l.pn, { [out.push.uid]: n }); try { await db.doc(`ldlobby/${l.id}`).update({ ['pn.' + out.push.uid]: n }); } catch (e) {} }
    return J({ ok: true, lobby: ldView(l, uid, now, false) });
  }
  if (action === 'ldlobby') { // { id, fruit?, leave?, start?, act?, v?, pw? } -> { lobby } | { ok: false, error: 'gone' | 'otherdevice', lobby }; one transaction (reads first, then writes)
    const id = ldClean(body.id), ref = db.doc(`ldlobby/${id}`);
    const out = await db.runTransaction(async tx => {
      const l = (await tx.get(ref)).data(); if (!l) return { err: 'gone' }; l.id = id;
      let me = l.m.find(s => s.uid === uid); if (!me) { if (!(l.kicked || []).some(k => k.uid === uid)) return { err: 'gone' }; tx.set(db.doc(`profiles/${uid}`), { ldLobby: '' }, { merge: true }); return { err: 'gone', l }; } // the view only for a seat that was removed, never for somebody who merely knows the id
      if (me.dev && rawUid && me.dev !== rawUid) return { err: 'otherdevice' }; // another device of mine holds this seat
      let ch = false, started = false, pres = false, went = false, bye = null; /* v0.33.2 ld332 S3 */ const pushes = [];
      if (!me.dev && rawUid) { me.dev = rawUid; ch = true; }
      if (['wait', 'count'].includes(l.state) && !l.res) {
        if (ldEval(l, now, true)) ch = true; me = l.m.find(s => s.uid === uid); // first the removals as they stand: a seat back after its 2:00 is still removed
        if (me && ['wait', 'count'].includes(l.state)) {
          if (body.leave) { me.left = true; me.leftAt = now; ch = true; }
          else { if (body.act && !me.joined) { me.joined = true; ch = true; } if (me.joined && now - (me.seen || 0) >= LD_SEEN_LOBBY_MS) { me.seen = now; if (body.rc === 1) me.rc = now; /* v0.32.10: this phone reached RTDB */ ch = true; } if (body.rc === 1 && me.joined && now - (me.rc || 0) >= LD_RC_STORE_MS) { me.rc = now; ch = true; } /* v0.33.2 ld332 S1: rc from any call (the first at once), not only on the seen tick */
            if (me.joined && now - (me.ps || 0) >= LD_SEEN_WRITE_MS) { me.ps = now; ch = true; pres = true; } // a joined seat keeps the player's presence fresh (the client sends no ldpoll while the lobby is open)
            if (body.v !== undefined && clampInt(body.v, 0, 99) !== (me.v || 0)) { me.v = clampInt(body.v, 0, 99); ch = true; } if (body.aw !== undefined && ldAwOf(body.aw) !== (me.aw || '')) { me.aw = ldAwOf(body.aw); ch = true; } /* v0.32.11 WP5 */ if (body.pw !== undefined) { const pw = ldPw(body.pw); if (JSON.stringify(pw) !== JSON.stringify(me.pw || [])) { me.pw = pw; ch = true; } }
            if (body.fruit !== undefined) { const f = ldFruit(body.fruit); if (f !== me.fruit) { me.fruit = f; me.rd = 0; ch = true; } } // v0.32.8: another fruit takes Klaar back
            if (body.ready !== undefined && me.joined) { const rd = body.ready === true ? (me.rd || now) : 0; if (rd !== (me.rd || 0)) { me.rd = rd; ch = true; } } } // v0.32.8: Klaar (v2 clients send it until it is confirmed)
          if (body.start && l.host === uid && ['wait', 'count'].includes(l.state) && !body.leave && me.joined && !me.rd) { me.rd = now; ch = true; } // v0.32.8: Start nu of an older host (v0.32.5-0.32.7) = the host is Klaar; it never ends the guest's 90 s
          { const st0 = l.state; if (ldEval(l, now)) ch = true; if (st0 !== 'go' && l.state === 'go') went = true; } me = l.m.find(s => s.uid === uid); // v0.32.8 stats: went = this call fixed the start
          if (['wait', 'count'].includes(l.state)) for (const s of l.m) { // the push decision: one push per seat that is away while another is in
            if (l.kind === 'rnd') continue; /* v0.36 net: never a push in a random lobby */ const st = ldSeat(l, s, now), w = l.m.find(o => o !== s && ldSeat(l, o, now).isIn); if (st.isIn || s.pushAt || !w || s.left) continue;
            if (s.joined) { if (now - st.from < LD_PUSH_AFTER_MS) continue; }
            else { if (now - (s.chk || 0) < LD_CHK_MS) continue; s.chk = now; ch = true; const sp = (await tx.get(db.doc(`profiles/${s.uid}`))).data() || {}; if (ldHere(sp, now)) continue; } // a never-joined seat: only when its app is not open
            s.pushAt = now; ch = true; pushes.push({ uid: s.uid, n: w.name, exp: now + LD_RETURN_MS }); } // the seat's 2 minutes count from this push (ldSeat)
        }
      } else if (l.state === 'go' && !l.res) {
        const x = await tx.get(db.doc(`ldlobby/${id}/live/${uid}`)); started = x.exists;
        if (body.leave && !x.exists && !me.left) { me.left = true; me.leftAt = now; ch = true; } // after the start was fixed: a no-show, the other plays on
        if (body.leave) bye = await ldByeTx(tx, l, id, uid, me, x, now); // v0.33.2 ld332 S3: a seat that already started ends like a quit final; the settle is tried after the transaction
      }
      const mine = l.m.find(s => s.uid === uid);
      if (ch) { const keep = Object.assign({}, l); delete keep.id; tx.set(ref, keep); }
      const pf = Object.assign(!mine || l.state === 'closed' ? { ldLobby: '' } : {}, pres ? { ldSeen: now, ldBusy: false } : {}); if (Object.keys(pf).length) tx.set(db.doc(`profiles/${uid}`), pf, { merge: true });
      return { l, pushes, started, gone: !mine, went, bye }; /* v0.33.2 ld332 S3 */
    });
    if (out.err === 'otherdevice') return NO('otherdevice');
    if (out.err) return NO('gone', { lobby: out.l ? ldView(out.l, uid, now, false) : null });
    const l = out.l; if (out.went) await statBump({ ldGo: 1 }); // v0.32.8 stats
    if (out.bye) await ldByeAfter(id, uid, l, out.bye, now); // v0.33.2 ld332 S3: the played day, then the settle
    if (!out.gone) await ldAbS(id, l, ref); // v0.32.11 WP5: /ld/{id}/s after the go of an ab duel (outside the transaction, at most 800 ms)
    if (LD_RTDB_URL) { const gs = (l.m || []).find(s => s.role === 'guest'); // v0.32.10: the room, retried every 10 s while it is missing (outside the transaction); gone with a closed lobby
      if (['wait', 'count'].includes(l.state) && !l.res && l.rt !== 1 && gs && l.m.every(s => !s.joined || (s.v || 0) >= 3) && now - (l.rtTry || 0) >= LD_RT_RETRY_MS) { const ok = await ldRtRoom(id, l.host, gs.uid, now); l.rtTry = now; if (ok) l.rt = 1; try { await ref.update(ok ? { rt: 1, rtTry: now } : { rtTry: now }); } catch (e) {} }
      else if (l.state === 'closed' && l.rt === 1) await ldRtDel(id); }
    for (const p of out.pushes) { const n = await ldPushTo(p.uid, { k: 'ldlobby', n: p.n, id, exp: p.exp }); l.pn = Object.assign({}, l.pn, { [p.uid]: n }); try { await ref.update({ ['pn.' + p.uid]: n }); } catch (e) {} }
    if (out.gone) return NO('gone', { lobby: ldView(l, uid, now, false) });
    return J({ ok: true, lobby: ldView(l, uid, now, out.started) });
  }
  if (action === 'ldset') { // { id, powers?, fruit? }: the host's settings before the start; powers refused while no power exists (or a seat does not know it)
    const id = ldClean(body.id), ref = db.doc(`ldlobby/${id}`);
    const r = await db.runTransaction(async tx => { const l = (await tx.get(ref)).data(); if (!l || l.host !== uid || l.res || !['wait', 'count'].includes(l.state)) return 'gone';
      const o = Object.assign({ powers: false, fruit: 'any' }, l.opts || {});
      if (body.powers !== undefined) { if (body.powers && (!LD_POWERS.length || !l.m.every(s => LD_POWERS.every(P => ldPw(s.pw).includes(P.k))))) return 'nopowers'; o.powers = !!body.powers; }
      if (body.fruit !== undefined) { const f = String(body.fruit || ''); if (f !== 'any' && !(f.startsWith('same:') && LD_FRUITS.includes(f.slice(5)))) return 'fruit'; o.fruit = f; }
      const was = JSON.stringify(Object.assign({ powers: false, fruit: 'any' }, l.opts || {})); if (JSON.stringify(o) === was) return ''; // v0.32.8: nothing changed: no Klaar cleared, the count as it is
      const upd = { opts: o }; if ((l.m || []).some(s => s.rd)) upd.m = l.m.map(s => Object.assign({}, s, { rd: 0 })); // v0.32.8: new options: everybody taps Klaar again
      if (l.state === 'count') upd.countEnd = Math.max(l.countEnd || 0, now + LD_OPT_MIN_MS); else if ((l.countLeft || 0) > 0) upd.countLeft = Math.max(l.countLeft, LD_OPT_MIN_MS); tx.update(ref, upd); return ''; }); // at least 30 s left, never less than before
    return r ? NO(r) : J({ ok: true });
  }
  if (action === 'ldbeat' || action === 'ldend' || action === 'ldres') { // the live run: { id, t, s, k0, p, dead, pz, pause, lag, ev } (ldend: + quit, died, ghost, gt) -> { startAt, started, o, evOk, evNo, res, wait }
    const id = ldClean(body.id), lref = db.doc(`ldlobby/${id}`), mref = db.doc(`ldlobby/${id}/live/${uid}`);
    let l = (await lref.get()).data(); if (!l) return NO('gone'); l.id = id;
    const meI = l.m.findIndex(s => s.uid === uid), me = l.m[meI], other = l.m.find(s => s.uid !== uid); if (meI < 0 || !other) return NO('gone');
    if (me.dev && rawUid && me.dev !== rawUid) return NO('otherdevice');
    const resOnce = async () => { if (!l.res) return; const mine = (await mref.get()).data(); if (!(mine && mine.doneSeen)) { await mref.set({ doneSeen: true, expireAt: new Date(now + LD_KEEP_MS) }, { merge: true }); await db.doc(`profiles/${uid}`).set(Object.assign({ ldLobby: '' }, l.res.kind === 'live' ? { ldDone: { with: other.uid, at: now } } : {}), { merge: true }); } };
    const resReply = async () => { await resOnce(); return J({ ok: true, startAt: l.startAt, started: true, o: ldOther((await db.doc(`ldlobby/${id}/live/${other.uid}`).get()).data() || null, other, l, now), evOk: [], evNo: [], res: ldResView(l.res, meI), wait: 0 }); };
    if (l.res) return resReply();
    if (l.state !== 'go') return NO('gone');
    let evr = { ok: [], no: [] }, first = false, mineTx = null;
    if (action === 'ldres') await ldAbS(id, l, lref); // v0.32.11 WP5: the s retry (never in ldbeat or ldend)
    if (action !== 'ldres') {
      if (now < (l.startAt || 0) - 1500) return NO('early', { startAt: l.startAt });
      const r = await db.runTransaction(async tx => {
        const x = (await tx.get(mref)).data() || null;
        if (!x || !x.go || action === 'ldend') { const lx = (await tx.get(lref)).data(); if (!lx || lx.res) return { err: 'done' }; } // a first beat or a final never slips past a settle that is being written
        if (!x || !x.go) { if (me.left) return { err: 'left' }; if (now > (l.startAt || 0) + LD_LATE_MS) return { err: 'late' }; }
        if (x && x.fin) return { mine: x }; // a final is never changed again
        const m = Object.assign({ go: now, t: 0, s: 0, k0: 0, p: [], at: 0, pAt: 0, dead: false, pz: false, pause: 0, lag: 0, ev: [], fin: null, gh: '', gt: 0 }, x || {}, { expireAt: new Date(now + LD_KEEP_MS) });
        if (!m.go) m.go = now;
        if (action === 'ldend' || now - (m.pAt || 0) >= 1000) { // positions at most once a second (events and the rest in every beat)
          if (!m.dead || action === 'ldend') { const t = Math.max(m.t || 0, Math.min(clampInt(body.t, 0, LD_RUN_MS + 500), Math.max(0, now - (l.ar === 1 ? Math.min(m.go, l.startAt || m.go) : m.go) + 3000))); m.t = t; m.s = action === 'ldend' && l.ab === 1 ? Math.min(clampInt(body.s, 0, 1e6), Math.floor(t / 1000 * DUEL_MAX_PER_SEC) + 50) /* v0.32.11 WP5: an ab final replaces the beat maximum */ : Math.max(m.s || 0, Math.min(clampInt(body.s, 0, 1e6), Math.floor(t / 1000 * DUEL_MAX_PER_SEC) + 50)); } // only rises, never above 15 sap a second + 50 (like every duel); frozen after the cut
          if (body.p !== undefined) { m.k0 = clampInt(body.k0, 0, 5000); m.p = ldPts(body.p); } m.pAt = now; }
        const e = ldEvents(l, meI, m, body, now); m.ev = e.ev; evr = e;
        m.at = now; m.dead = !!m.dead || !!body.dead; m.pz = !!body.pz; m.pause = Math.max(m.pause || 0, clampInt(body.pause, 0, 65000)); m.lag = clampInt(body.lag, -600000, 600000);
        if (l.ab === 1) { const f0 = m.fl || {}; m.fl = { so: Math.max(f0.so || 0, body.so ? 1 : 0), cm: Math.max(f0.cm || 0, body.cm ? 1 : 0), ed: Math.max(f0.ed || 0, body.ed ? 1 : 0) }; } // v0.32.11 WP5: flags stay set once a beat carried them
        if (action === 'ldend') { const f1 = m.fl || {}; m.fin = { s: m.s, t: m.t, quit: !!body.quit, died: !!body.died, at: now, nm: clampInt(body.nm, 0, 200), ne: body.ne === undefined || body.ne === null ? -1 : clampInt(body.ne, 0, 400), nr: clampInt(body.nr, 0, 400), so: Math.max(body.so ? 1 : 0, f1.so || 0), cm: Math.max(body.cm ? 1 : 0, f1.cm || 0), ed: Math.max(body.ed ? 1 : 0, f1.ed || 0), cl: clampInt(body.cl, 0, 999) }; /* v0.32.11 WP5 */ m.gh = body.quit ? '' : String(body.ghost || '').replace(/[^0-9,\-]/g, '').slice(0, GHOST_MAX * 8); m.gt = clampInt(body.gt, 0, DUEL_T_MAX); }
        const pr = now - (m.ps || 0) >= LD_SEEN_WRITE_MS; if (pr) m.ps = now; tx.set(mref, m); return { mine: m, fin: action === 'ldend', pr };
      });
      if (r.err === 'done') { l = Object.assign((await lref.get()).data() || {}, { id }); if (l.res) return resReply(); return NO('gone'); }
      if (r.err) return NO(r.err);
      first = !!r.fin; mineTx = r.mine; if (r.pr) await db.doc(`profiles/${uid}`).set({ ldSeen: now, ldBusy: action !== 'ldend' }, { merge: true }); // presence at most every 25 s during the run (friends see the dot, a third friend's invite says busy)
    }
    if (first) await ldMark(uid); // a played day (counted friend-duel wins need an active loser)
    const mine = mineTx || (await mref.get()).data() || null;
    const od = (await db.doc(`ldlobby/${id}/live/${other.uid}`).get()).data() || null, open = e => ['wait', 'play'].includes(e); // the other seat first: while somebody can still start or play, a settle cannot succeed (and would cost three reads every time the game-over asks)
    if (((mine && mine.fin) || action === 'ldres' || now > (l.startAt || 0) + LD_RUN_MS) && !open(ldSeatEnd(l, me, mine, now)) && !open(ldSeatEnd(l, other, od, now))) { const s2 = await ldSettle(id, now, l); if (s2) { l = Object.assign(s2, { id }); if (l.res) await resOnce(); } }
    const o = ldOther(od, other, l, now), oe = od && od.go ? ldSeatEnd(l, other, od, now) : '';
    const wait = l.res || (o.fin || oe === 'dead') ? 0 : !o.go ? 3000 : Math.min(60000, Math.max(0, LD_RUN_MS - (o.t || 0)) + 3000);
    return J({ ok: true, startAt: l.startAt, started: !!(mine && mine.go), o, evOk: evr.ok, evNo: evr.no, res: l.res ? ldResView(l.res, meI) : null, wait });
  }
  if (action === 'ldpush') { // { kind: 'web' | 'fcm', sub: { endpoint, keys: { p256dh, auth } } | tok, lang, inv, off, tz } -> { n }
    const kind = body.kind === 'fcm' ? 'fcm' : 'web', ref = db.doc(`ldpush/${uid}`), d = (await ref.get()).data() || {}; let subs = Array.isArray(d.subs) ? d.subs : [];
    let key = '', entry = null;
    if (kind === 'web') { const s = body.sub || {}, ep = String(s.endpoint || ''), k = s.keys || {}; let host = ''; try { const u = new URL(ep); host = u.protocol === 'https:' ? u.hostname : ''; } catch (e) {}
      if (!LD_PUSH_HOSTS.test(host) || ep.length > 800) return NO('endpoint'); key = ep; // the server never posts anywhere else
      entry = { kind, ep, keys: { p256dh: String(k.p256dh || '').replace(/[^A-Za-z0-9_\-=]/g, '').slice(0, 120), auth: String(k.auth || '').replace(/[^A-Za-z0-9_\-=]/g, '').slice(0, 40) } }; }
    else { const tok = String(body.tok || '').replace(/[^A-Za-z0-9_:\-.]/g, '').slice(0, 300); if (tok.length < 20) return NO('token'); key = tok; entry = { kind, tok }; }
    subs = subs.filter(s => (s.until || 0) > now && (s.ep || s.tok) !== key);
    if (!body.off) subs.push(Object.assign(entry, { lang: body.lang === 'en' ? 'en' : 'nl', inv: body.inv !== false, tz: clampInt(body.tz, -840, 840), at: now, until: now + LD_PUSH_DAYS * 86400000 }, pnSubOf(body, kind))); // v0.33.2: a v 2 client's flags
    subs = subs.slice(-4); // at most 4 devices, the newest
    const invs = subs.filter(s => s.inv !== false), tz = invs.length ? invs[invs.length - 1].tz || 0 : 0;
    await Promise.all([ref.set({ subs, expireAt: new Date(subs.reduce((m, s) => Math.max(m, s.until || 0), now)) }, { merge: true }), db.doc(`profiles/${uid}`).set(Object.assign({ ldPuUntil: ldPuOf(subs), ldTz: tz }, pnProfOf(subs, body)), { merge: true })]); // v0.33.2: merge keeps the day counter (cnt)
    return J({ ok: true, n: subs.length });
  }
  return false;
}

// ---- v0.32.9 account deletion (Google Play: the deletion starts in the app and removes the account and its data). deleteMe deletes
// every document and field of the calling identity (the primary one when the device is linked; a uid in the body is never used) and
// nothing of anybody else: the player's own documents, both sides of a friendship or request, the shared documents with one other
// player (24 h challenges, live invites and lobbies, h2h records, old day challenges, tips, paid pairs) and the fields of another
// player's profile that point at this one (an invite, a lobby, the invite counters, a challenge note). The other player keeps what is
// theirs (their counted wins, their own ghosts, saves and friends). Tombstones devices/{authId} (that document is read on every call
// anyway, so no extra read): while the job runs only deleteMe passes, so a retry after a partial failure finishes it and nothing else
// writes meanwhile; afterwards every call of a deleted identity gets 401 gone. Anchors (my friend and request lists, my invites, my
// profile) are deleted last, so a retry rediscovers everything. Logs only counts. tools/delete-player.cjs uses the same deleteAccount.
const DEL_BATCH = 450, DEL_TOMB_MS = 2 * 86400000, DEL_READ = 300;
async function delCommit(ops, cnt) { // ops in order: ['del', ref] | ['upd', ref, data] | ['set', ref, data]; at most DEL_BATCH per batch
  for (let i = 0; i < ops.length; i += DEL_BATCH) { const b = db.batch(); for (const o of ops.slice(i, i + DEL_BATCH)) { if (o[0] === 'del') b.delete(o[1]); else if (o[0] === 'upd') b.update(o[1], o[2]); else b.set(o[1], o[2]); } await b.commit(); if (cnt) cnt.batches++; }
}
async function delExisting(refs) { // which of these documents exist (constructed paths: a missing one is never counted or deleted)
  const out = new Set(); for (let i = 0; i < refs.length; i += DEL_READ) { const part = refs.slice(i, i + DEL_READ); if (!part.length) continue; for (const s of await db.getAll(...part)) if (s.exists) out.add(s.ref.path); } return out;
}
async function delAuthIds(uid, rawUid) { // the anonymous identities of this account: the primary, the calling device, linked devices (also those an earlier try already tombstoned)
  const ids = new Set([uid]); if (rawUid) ids.add(rawUid);
  const [lk, tb] = await Promise.all([db.collection('devices').where('primary', '==', uid).get(), db.collection('devices').where('of', '==', uid).get()]);
  for (const d of lk.docs.concat(tb.docs)) ids.add(d.id);
  return [...ids].filter(id => id && !id.includes('/'));
}
async function deleteAccount(uid, opt) { // opt { rawUid, dryRun } -> { docs, fields, auth, batches, kinds }
  opt = opt || {}; const dry = !!opt.dryRun, now = Date.now(), FV = admin.firestore.FieldValue, cnt = { docs: 0, fields: 0, auth: 0, batches: 0, kinds: {} };
  if (!uid || String(uid).includes('/')) throw new Error('uid');
  const ids = await delAuthIds(uid, opt.rawUid), mine = new Set(ids), holds = s => typeof s === 'string' && s.split(/[-_]/).some(p => mine.has(p));
  if (!dry) await delCommit(ids.map(id => ['set', db.doc(`devices/${id}`), { gone: true, done: false, of: uid, at: now, expireAt: new Date(now + DEL_TOMB_MS) }])); // first: no other call of this account writes any more
  let inAny36 = false; /* v0.36 net */ const ops = { early: [], late: [], final: [] }, seen = new Map(), partners = new Set(), invIds = new Set(), lobIds = new Set(), rtLobs = []; // v0.32.10 rtLobs: lobbies with an RTDB room
  const kill = (ref, kind, where, sure) => { if (seen.has(ref.path)) return; seen.set(ref.path, { ref, kind, where: where || 'early', sure: !!sure }); };
  const other = p => { if (typeof p === 'string' && p && !p.includes('/') && !mine.has(p)) partners.add(p); };
  // scanned once for every id: the days of the old day duel, the tournament groups, the paid pairs (ids only) and the refusals
  const [days, groups, pairs] = await Promise.all([db.collection('duels').listDocuments(), db.collection('groups').get(), db.collection('pairs').get()]);
  let refused = { docs: [] }; try { refused = await db.collectionGroup('refused').get(); } catch (e) { console.error('deleteMe refused scan', (e && e.message) || e); }
  for (const d of pairs.docs) if (d.id.split('_').some(p => mine.has(p))) { kill(d.ref, 'friends', 'early', true); d.id.split('_').forEach(other); }
  for (const d of refused.docs) if (mine.has(d.id)) kill(d.ref, 'requests', 'early', true);
  for (const X of ids) {
    const pref = db.doc(`profiles/${X}`), p = (await pref.get()).data() || null, q = (c, f) => db.collection(c).where(f, '==', X).get();
    const [codes, fr, rin, rout, rref, ghosts, h2a, h2b, chf, cht, tif, tit, links, ivf, ivt, lobH, hist] = await Promise.all([q('codes', 'uid'), db.collection(`friends/${X}/of`).get(), db.collection(`requests/${X}/in`).get(),
      db.collection(`requests/${X}/out`).get(), db.collection(`requests/${X}/refused`).get(), q('ghosts', 'uid'), q('h2h', 'a'), q('h2h', 'b'), q('challenges', 'from'), q('challenges', 'to'), q('tips', 'from'), q('tips', 'to'),
      q('links', 'uid'), q('ldinv', 'from'), q('ldinv', 'to'), q('ldlobby', 'host'), db.collection(`saves/${X}/history`).get()]);
    if (p && cleanCode(p.code).length === 6) kill(db.doc(`codes/${cleanCode(p.code)}`), 'profile'); for (const d of codes.docs) kill(d.ref, 'profile', 'early', true);
    for (const d of fr.docs) { other(d.id); kill(db.doc(`friends/${d.id}/of/${X}`), 'friends'); kill(d.ref, 'friends', 'late', true); } // the friend's side first, my own list (the anchor) last
    for (const d of rin.docs) { other(d.id); kill(db.doc(`requests/${d.id}/out/${X}`), 'requests'); kill(d.ref, 'requests', 'late', true); }
    for (const d of rout.docs) { other(d.id); kill(db.doc(`requests/${d.id}/in/${X}`), 'requests'); kill(d.ref, 'requests', 'late', true); }
    for (const d of rref.docs) kill(d.ref, 'requests', 'early', true);
    for (const d of ghosts.docs) kill(d.ref, 'duels', 'early', true); for (let k = 0; k < GHOST_KEEP; k++) kill(db.doc(`ghosts/${ghostKey(X)}_${k}`), 'duels');
    for (const d of h2a.docs.concat(h2b.docs)) { const h = d.data() || {}; other(h.a); other(h.b); kill(d.ref, 'duels', 'early', true); }
    for (const d of chf.docs.concat(cht.docs)) { const c = d.data() || {}; other(c.from); other(c.to); kill(d.ref, 'duels', 'early', true); }
    for (const d of tif.docs.concat(tit.docs)) { const t = d.data() || {}; other(t.from); other(t.to); kill(d.ref, 'friends', 'early', true); }
    { const [taf, tat] = await Promise.all([q('tastes', 'from'), q('tastes', 'to')]); for (const d of taf.docs.concat(tat.docs)) { const t = d.data() || {}; other(t.from); other(t.to); kill(d.ref, 'friends', 'early', true); } } // v0.33.2 proeven (the partners' proef notes go with their id)
    for (const d of links.docs) kill(d.ref, 'devices', 'early', true);
    for (const d of ivf.docs.concat(ivt.docs)) { const v = d.data() || {}; other(v.from); other(v.to); invIds.add(d.id); if (v.lobby) lobIds.add(ldClean(v.lobby)); kill(d.ref, 'live', 'late', true); } // an invite is the anchor of its lobby
    for (const d of lobH.docs) lobIds.add(d.id); for (const d of (await q('ldlobby', 'guest')).docs) lobIds.add(d.id); /* v0.36 net: a random lobby where X was the guest */ if (p && p.ldLobby) lobIds.add(ldClean(p.ldLobby));
    for (const d of hist.docs) kill(d.ref, 'save', 'early', true);
    for (const [c, kind] of [['saves', 'save'], ['duelwin', 'duels'], ['duelsum', 'duels'], ['duelstats', 'duels'], ['ldpush', 'push'], ['results', 'tourney'], ['players', 'tourney'], ['rqwait', 'live'], ['trophies', 'duels'] /* v0.36 net */]) kill(db.doc(`${c}/${X}`), kind);
    for (const k of ['find', 'req', 'ldinv', 'ldpushin', 'rq', 'passed' /* v0.36 net */, 'mrtop' /* v0.38 MR38 S8 */]) kill(db.doc(`limits/${k}_${X}`), 'limits');
    { const [rpa, rpb] = await Promise.all([q('reports', 'reportedUid'), q('reports', 'byUid')]); // v0.32.9 integration (names data in the deletion): reports about and by this account, its report summary, block list and report limit
      for (const d of rpa.docs.concat(rpb.docs)) kill(d.ref, 'reports', 'early', true); kill(db.doc(`repsum/${X}`), 'reports'); kill(db.doc(`blocks/${X}`), 'blocks'); kill(db.doc(`limits/rep_${X}`), 'limits'); }
    for (const g of groups.docs) kill(db.doc(`groups/${g.id}/scores/${X}`), 'tourney');
    for (let i = 0; i < days.length; i += 20) { const part = days.slice(i, i + 20); for (const day of part) kill(db.doc(`duels/${day.id}/entries/${X}`), 'duels'); // the old day duel (older clients)
      const qs = await Promise.all(part.flatMap(day => ['from', 'to'].map(f => db.collection(`duels/${day.id}/challenges`).where(f, '==', X).get())));
      for (const s of qs) for (const d of s.docs) { const c = d.data() || {}; other(c.from); other(c.to); kill(d.ref, 'duels', 'early', true); } }
    if (p && ((p.inAt || 0) > 0 || (p.lv || 0) >= 2)) inAny36 = true; /* v0.36 net */ if (p) kill(pref, 'profile', 'final', true);
  }
  { const ls = [...lobIds].filter(Boolean), docs = ls.length ? await db.getAll(...ls.map(id => db.doc(`ldlobby/${id}`))) : []; // the lobbies: every seat's live document, then the lobby
    for (const s of docs) { if (!s.exists) continue; const l = s.data() || {}; if (l.rt === 1) rtLobs.push(s.id); for (const m of (l.m || []).concat(l.kicked || [])) other(m && m.uid);
      for (const d of (await db.collection(`ldlobby/${s.id}/live`).get()).docs) kill(d.ref, 'live', 'early', true); kill(s.ref, 'live', 'early', true); } }
  const maybe = [...seen.values()].filter(x => !x.sure), have = await delExisting(maybe.map(x => x.ref));
  for (const x of seen.values()) if (x.sure || have.has(x.ref.path)) { ops[x.where].push(['del', x.ref]); cnt.kinds[x.kind] = (cnt.kinds[x.kind] || 0) + 1; cnt.docs++; }
  const upd = []; { const ps = [...partners], docs = []; for (let i = 0; i < ps.length; i += DEL_READ) docs.push(...await db.getAll(...ps.slice(i, i + DEL_READ).map(id => db.doc(`profiles/${id}`)))); // the other players' fields that point at this account
    for (const s of docs) { if (!s.exists || seen.has(s.ref.path)) continue; const o = s.data() || {}, u = {};
      if (o.ldIn && mine.has(o.ldIn.from)) u.ldIn = null; if (o.ldOut && invIds.has(o.ldOut)) u.ldOut = ''; if (o.ldLobby && lobIds.has(o.ldLobby)) u.ldLobby = '';
      for (const X of ids) { if (o.ldMiss && o.ldMiss[X] !== undefined) u['ldMiss.' + X] = FV.delete(); if (o.ldNo && o.ldNo[X] !== undefined) u['ldNo.' + X] = FV.delete(); }
      if (Array.isArray(o.pnMute) && o.pnMute.some(x => mine.has(x))) u.pnMute = o.pnMute.filter(x => !mine.has(x)); /* v0.33.2 */ if (o.ldDone && mine.has(o.ldDone.with)) u.ldDone = FV.delete(); if (o.ldLast && mine.has(o.ldLast.to)) u.ldLast = FV.delete();
      if (Array.isArray(o.notes)) { const keep = o.notes.filter(n => !(n && holds(n.id))); if (keep.length !== o.notes.length) u.notes = keep; } // a challenge note carries the challenge id (from-to)
      if (Object.keys(u).length) { upd.push(['upd', s.ref, u]); cnt.fields += Object.keys(u).length; } } }
  { const [rs, bl] = await Promise.all([db.collection('repsum').get(), db.collection('blocks').get()]); // v0.32.9 integration: the other players' report summaries and block lists lose this account's id
    for (const d of rs.docs) { if (seen.has(d.ref.path)) continue; const r = d.data() || {}; if (Array.isArray(r.by) && r.by.some(u => mine.has(u))) { const by = r.by.filter(u => !mine.has(u)); upd.push(['upd', d.ref, { by }]); /* n (a count, no personal data) stays: a hidden name keeps its trace for tools/reports.cjs */ cnt.fields++; } }
    for (const d of bl.docs) { if (seen.has(d.ref.path)) continue; const l = (d.data() || {}).list; if (Array.isArray(l) && l.some(e => e && mine.has(e.u))) { upd.push(['upd', d.ref, { list: l.filter(e => !(e && mine.has(e.u))) }]); cnt.fields++; } } }
  { const hs = new Set(ids.map(x => pnHash(x))), ps = [...partners]; // v0.33.2 push332: this account's code leaves its friends' day counters (ldpush/{friend}.cnt.by)
    for (let i = 0; i < ps.length; i += DEL_READ) for (const s of await db.getAll(...ps.slice(i, i + DEL_READ).map(id => db.doc(`ldpush/${id}`)))) { if (!s.exists || seen.has(s.ref.path)) continue;
      const by = (((s.data() || {}).cnt || {}).by) || {}, u = {}; for (const k of Object.keys(by)) if (hs.has(k)) u['cnt.by.' + k] = FV.delete(); if (Object.keys(u).length) { upd.push(['upd', s.ref, u]); cnt.fields += Object.keys(u).length; } } }
  { const ps = [...partners]; // v0.36 net: X leaves the partners' trophy documents and the served-rivals lists (S1) of everybody
    for (let i = 0; i < ps.length; i += DEL_READ) for (const s of await db.getAll(...ps.slice(i, i + DEL_READ).map(id => db.doc(`trophies/${id}`)))) { if (!s.exists || seen.has(s.ref.path)) continue; const t = s.data() || {}, u = {}; for (const X of ids) if (t[X] !== undefined) u[X] = FV.delete(); if (Object.keys(u).length) { upd.push(['upd', s.ref, u]); cnt.fields += Object.keys(u).length; } }
    for (const X of ids) for (const d of (await db.collection('profiles').where('rivSrv', 'array-contains', X).get()).docs) { if (seen.has(d.ref.path)) continue; upd.push(['upd', d.ref, { rivSrv: ((d.data() || {}).rivSrv || []).filter(u => !mine.has(u)) }]); cnt.fields++; } }
  if (dry) { cnt.auth = ids.length; return cnt; }
  await delCommit(upd.concat(ops.early, ops.late, ops.final), cnt);
  for (const id of ids) { try { await admin.auth().deleteUser(id); cnt.auth++; } catch (e) { const c = e && (e.code || (e.errorInfo && e.errorInfo.code)); if (c !== 'auth/user-not-found') throw e; } } // a missing user is deleted already
  await Promise.all(rtLobs.map(ldRtDel)); if (inAny36) await inDel(ids); /* v0.36 net S2: the realtime ping node of every id (only an account that ever listened has one) */ // v0.32.10: the live view's rooms, after the auth deletion, in parallel, 3 s at most (errors ignored, not counted in the report)
  await delCommit(ids.map(id => ['set', db.doc(`devices/${id}`), { gone: true, done: true, at: now, expireAt: new Date(now + DEL_TOMB_MS) }])); // done: no uid any more, only the flag
  return cnt;
}
async function findPlayers(q) { // tools/delete-player.cjs: a friend code, else the name (findable name key, then the exact name); at most 20
  const out = new Map(), add = (id, p) => { if (id && !out.has(id)) out.set(id, p || null); };
  const code = cleanCode(q); if (code.length === 6) { const c = (await db.doc(`codes/${code}`).get()).data(); if (c && c.uid) add(c.uid, (await db.doc(`profiles/${c.uid}`).get()).data()); }
  const key = nameKeyOf(q); if (key.length >= 2) for (const d of (await db.collection('profiles').where('nameKey', '==', key).limit(20).get()).docs) add(d.id, d.data());
  for (const d of (await db.collection('profiles').where('name', '==', playerName(q)).limit(20).get()).docs) add(d.id, d.data());
  return [...out].slice(0, 20).map(([id, p]) => ({ uid: id, name: p ? String(p.name || '') : '', level: p ? p.level || 1 : 0, code: p ? String(p.code || '') : '', last: p ? p.updatedMs || 0 : 0 }));
}
Object.defineProperty(exports, '_admin', { value: { deleteAccount, findPlayers }, enumerable: false }); // for tools/delete-player.cjs; not enumerable, so a deploy sees only the functions

exports.tourney = onRequest({ region: 'europe-west1', cors: true, secrets: [LIVEDUEL_VAPID] }, async (req, res) => {
  if (req.method === 'POST' && req.body && req.body.action === 'adcnt' && req.get('Authorization') === undefined) { const a = await adcCount(adaKey(req), req.body, true).catch(() => ({ status: 500, out: { error: 'server' } })); res.status(a.status || 200).json(a.out); return; } // v0.43.3 steps433: the counter of a player without a name; no login, no profile, no other action; a bad token never comes here
  const rawUid = await uidFrom(req); if (!rawUid) { res.status(401).json({ error: 'auth' }); return; }
  // A device that was linked with a link code acts as the identity it joined (devices/{uid}.primary).
  let uid = rawUid; try { const dev = (await db.doc(`devices/${rawUid}`).get()).data(); if (dev && dev.gone) { if ((req.body || {}).action !== 'deleteMe' || dev.done) { res.status(401).json({ error: 'gone' }); return; } uid = String(dev.of || rawUid); } /* v0.32.9: a deleted account (a running deletion only takes its retry) */ else if (dev && dev.primary) uid = dev.primary; } catch (e) {}
  const body = req.body || {}, action = body.action, week = isoWeek(new Date());
  { const pv = String(body.prevUid || ''); if (pv && pv !== rawUid && /^[A-Za-z0-9_\-]{1,128}$/.test(pv)) { let gone = false; try { const pd = (await db.doc(`devices/${pv}`).get()).data(); gone = !!(pd && pd.gone); } catch (e) {} if (gone) { res.status(401).json({ error: 'gone' }); return; } } } // v0.32.9 fixer (review of the integration): the device's last uid belongs to a deleted account (its Firebase user is gone, the save is not)
  try {
    if (/^rq[a-z]+$/.test(String(action || '')) && await rqAction(action, uid, body, res, rawUid)) return; /* v0.36 net: the random-duel waiting list */
    if (/^ld[a-z]+$/.test(String(action || '')) && await ldAction(action, uid, body, req, res, rawUid)) return;
    if (/^nm[a-z]+$/.test(String(action || '')) && await nmAction(action, uid, body, res, req)) return; // v0.32.9 names: report, block // v0.32.5 live duels (rawUid: the device, for the seat binding)
    if (action === 'deleteMe') { // v0.32.9: the account and all its data; only the caller's own identity (a uid in the body is ignored)
      const c = await deleteAccount(uid, { rawUid }); console.log('deleteMe', JSON.stringify({ docs: c.docs, fields: c.fields, auth: c.auth, batches: c.batches, kinds: c.kinds })); res.json({ ok: true, n: c.docs }); return;
    }
    if (action === 'adcnt') { const a = await adcCount(rawUid, body); res.status(a.status || 200).json(a.out); return; } // v0.33.3 adcount333: { id, c } -> { ok, id, took, drop } (rawUid: the device, for the brake)
    if (action === 'hello') { // v0.32: what this server can do, and what waits for me (friend requests, friend duels); v0.32.3: and how many notes and rewards wait (friends hands them out)
      const [rin, cin, mine] = await Promise.all([freshRequests(uid), db.collection('challenges').where('to', '==', uid).where('status', '==', 'open').limit(10).get(), db.doc(`profiles/${uid}`).get()]);
      const now = Date.now(), p = mine.data() || {}, notes = (Array.isArray(p.notes) ? p.notes.length : 0) + (Array.isArray(p.pending) ? p.pending.length : 0);
      const in36 = await netHelloIn(uid, rawUid, body, mine, p, now); /* v0.36 net: inAt at most once a day, the linked-device cache (S7, review NET-R1) */ if (p.code && !p.firstMs) { const f = await ldFirstMs(uid, now); if (f) await db.doc(`profiles/${uid}`).set({ firstMs: f }, { merge: true }); } // v0.32.5: the account's age from Firebase Auth, once
      if (p.lastStatDay !== statDay(now)) await statActive(uid, body.pf); // v0.32.8 stats: active today (pf app / web)
      await ldRtSweep(now); // v0.32.10: old RTDB rooms (throttled: once per 10 min per instance, 3 s at most)
      const vk = ldVapid(), wp = !!(vk && ldWebPush); res.json({ ok: true, v: SERVER_V, caps: CAPS.concat(['live'], wp ? ['push'] : [], LD_POWERS.length ? ['ldpow'] : []), vapid: wp ? vk.publicKey : '', ...nmFlagOf(p), ...(in36 ? { inOk: 1 } : {}) /* v0.36 net */, inbox: { req: rin.length, duel: cin.docs.filter(d => (d.data().expires || 0) > now).length, notes } });
    } else if (action === 'submit') { // { ev, score, seconds, level, division, name }
      const ev = String(body.ev), cv = Number(body.cv) || 0; /* v0.37 puzzel: cv = the game version, sent by v0.37 on every submit */
      if (ev === 'fruitpuzzel') { // v0.37 puzzel: De Grote Redding; checks in this order: module, rules version and core bytes, week, bounds, replay
        const P = pzCore(); if (!P) { res.status(503).json({ error: 'pzoff' }); return; }
        if (body.pzv !== P.PZV || (body.pzh !== undefined && String(body.pzh) !== P.HASH)) { res.status(400).json({ error: 'pzver' }); return; } // pzh: the game's PZCORE.HASH (sent by v0.37); another core text is another rules build (review D2)
        const wk = String(body.week || ''), now = Date.now(), utcWk = h => isoWeek(new Date(now + (h + 7) * HOUR_MS)); // utcWk(h): the plain ISO week at UTC + h hours (isoWeek turns at 07:00 UTC)
        if (![utcWk(-PZ_TZ_WEST_H), week, utcWk(PZ_TZ_EAST_H)].includes(wk) || eventOfWeek(wk) !== 'fruitpuzzel') { res.status(400).json({ error: 'event' }); return; } // the game's week turns at LOCAL Monday 00:00: the client's week for every UTC offset (review F2); v0.38.2 toer382: every week from PZ_CUT is a Redding week, so around the Monday turn both neighbouring weeks can be in range (groupFor keeps two weeks per player: review F1)
        const n = Number(body.n), mv = String(body.mv || ''), secs = Number(body.seconds);
        if (!Number.isInteger(n) || n < 0 || n >= PZ_N_MAX || !/^[0-9a-z]{40}$/.test(mv) || !(secs >= PZ_MIN_S)) { res.status(400).json({ error: 'implausible' }); return; }
        const r = P.replay(wk, n, P.decode(mv));
        if (!r.ok || r.score !== Math.floor(Number(body.score)) || r.score > PZ_SCORE_MAX) { res.status(400).json({ error: 'replay' }); return; }
        if (r.score > secs * MAX_PER_SEC[ev] + 50) { res.status(400).json({ error: 'implausible' }); return; } // the generic plausibility line
        const lv = clampInt(body.level, 1, 500); await ldMark(uid); const { group, div } = await groupFor(wk, uid, lv, DIVISIONS.includes(body.division) ? body.division : ''); // the client's week: the group of the week whose board was played (groupFor keeps two weeks: review F1); level and division clamped like profile (review F6)
        const ref = db.doc(`groups/${group}/scores/${uid}`), cur = (await ref.get()).data();
        if (!cur || r.score > cur.score) await ref.set({ score: r.score, name: String(body.name || 'Fruit').slice(0, 20), level: lv, updated: admin.firestore.FieldValue.serverTimestamp() }, { merge: true });
        await statBump({ tr: 1 }); res.json({ ok: true, group, division: div, week: wk, score: r.score }); return;
      }
      { const okNew = EVENTS.includes(ev) && ev === eventOfWeek(week), okOld = cv < 37 && EV4.includes(ev) && ev === eventOfWeek4(week) && wkAbs(week) - wkAbs(PZ_CUT) < PZ_OLD_WEEKS; // v0.37 puzzel: an older app keeps its 4-cycle event for 12 weeks after the cut
        if (!okNew && !okOld) { res.status(400).json({ error: 'event' }); return; } } await ldMark(uid); // v0.32.5: a played day (counted friend-duel wins need an active loser)
      const score = Math.max(0, Math.floor(Number(body.score) || 0)), seconds = Math.max(1, Number(body.seconds) || 1);
      if (score > seconds * MAX_PER_SEC[ev] + 50) { res.status(400).json({ error: 'implausible' }); return; }
      const { group, div } = await groupFor(week, uid, clampInt(body.level, 1, 500), DIVISIONS.includes(body.division) ? body.division : ''); /* v0.36 net F6: level and division clamped like the puzzle branch (submit) */
      const ref = db.doc(`groups/${group}/scores/${uid}`), cur = (await ref.get()).data();
      if (!cur || score > cur.score) await ref.set({ score, name: String(body.name || 'Fruit').slice(0, 20), level: clampInt(body.level, 1, 500) /* v0.36 net F6 */, updated: admin.firestore.FieldValue.serverTimestamp() }, { merge: true });
      await statBump({ tr: 1 }); res.json({ ok: true, group, division: div, week }); // v0.32.8 stats
    } else if (action === 'ladder') { // the player's group, sorted; the client shows top 10 + neighbours
      const { group, div } = await groupFor(week, uid, clampInt(body.level, 1, 500), DIVISIONS.includes(body.division) ? body.division : ''); /* v0.36 net F6: level and division clamped like the puzzle branch (ladder) */
      const snap = await db.collection(`groups/${group}/scores`).orderBy('score', 'desc').limit(DIV_SIZE).get();
      const rows = snap.docs.map(d => ({ id: d.id, name: nmShow(d.data().name), score: d.data().score, me: d.id === uid }));
      res.json({ ok: true, week, division: div, event: eventOfWeek(week), rows, rank: rows.findIndex(r => r.me) + 1 || null });
    } else if (action === 'result') { // prizes of the last closed week, once
      const doc = await db.doc(`results/${uid}`).get(); const r = doc.data();
      if (!r || r.claimed) { res.json({ ok: true, result: null }); return; }
      await doc.ref.update({ claimed: true }); res.json({ ok: true, result: r });
    } else if (action === 'profile') { // { name, level, best, fruits, hat, streak, runs, stamps, division, weekKey, weekEv, weekScore } -> { code }
      const data = { name: String(body.name || 'Fruit').replace(/[^\p{L}\p{N} \-]/gu, '').slice(0, 16) || 'Fruit', level: clampInt(body.level, 1, LEVEL_MAX) /* v0.38 MR38 S2 */, best: clampInt(body.best, 0, 3 * 3600000),
        fruits: (Array.isArray(body.fruits) ? body.fruits : []).map(k => String(k).slice(0, 24)).slice(0, 40), hat: String(body.hat || 'none').slice(0, 24), streak: clampInt(body.streak, 0, 10000), runs: clampInt(body.runs, 0, 1e6),
        stamps: clampInt(body.stamps, 0, 100000), division: DIVISIONS.includes(body.division) ? body.division : '', weekKey: String(body.weekKey || '').slice(0, 12), weekEv: EVENTS.includes(body.weekEv) ? body.weekEv : '', weekScore: clampInt(body.weekScore, 0, 1e6), kitchen: kitchenOf(body.kitchen),
        updatedMs: Date.now(), updated: admin.firestore.FieldValue.serverTimestamp() };
      if (typeof body.findable === 'boolean') { data.findable = body.findable; data.nameKey = body.findable ? nameKeyOf(data.name) : ''; data.cv = CLIENT_V; data.pv = clampInt(body.pv, 0, 999); data.lv = clampInt(body.lv, 0, 9); } /* v0.32.5: lv 1 = this client plays live duels (an older one resets it to 0) */ // v0.32: only a client that can show requests and friend duels v2 sends findable; v0.32.3: pv 33 = it polls (an older one resets it to 0)
      if (body.fruit) data.fruit = String(body.fruit).slice(0, 24);
      { const curP = (await db.doc(`profiles/${uid}`).get()).data() || {}, nowP = Date.now(); if (!curP.firstMs) { const f = await ldFirstMs(uid, nowP); if (f) data.firstMs = f; } if (data.runs > (curP.runs || 0)) Object.assign(data, ldPlayed(curP, nowP) || {}); mrDerive(data, curP, nowP, body); /* v0.38 MR38 S2b: the Meesterlijst level (server-derived) and kist steps */ if (curP.lastStatDay !== statDay(nowP)) await statActive(uid, body.pf); } // v0.32.5: account age (Firebase Auth) and a played day when the run count rose; v0.32.8 stats: active today, new player
      const nmF = await nmProfile(uid, data, body); /* v0.32.9: a bad or hidden name is stored as Speler */ const code = await ensureCode(uid, data); await db.doc(`profiles/${uid}`).set(data, { merge: true }); await ensureRef(uid); res.json(Object.assign({ ok: true, code }, nmF));
    } else if (action === 'befriend') { // { code } -> both players become friends; the first time, both get FRIEND_SAP
      const code = cleanCode(body.code); if (code.length !== 6) { res.status(400).json({ error: 'code' }); return; }
      const c = (await db.doc(`codes/${code}`).get()).data(); if (!c) { res.json({ ok: false, error: 'unknown' }); return; }
      const other = c.uid; if (other === uid) { res.json({ ok: false, error: 'self' }); return; }
      if (await nmBlocked(uid, other)) { res.json({ ok: false, error: 'unknown' }); return; } // v0.32.9: a block (either way) looks like an unknown code
      const [mine, theirs, otherProfile, myProfile] = await Promise.all([db.collection(`friends/${uid}/of`).get(), db.collection(`friends/${other}/of`).get(), db.doc(`profiles/${other}`).get(), db.doc(`profiles/${uid}`).get()]);
      const op = otherProfile.data() || {}, mp = myProfile.data() || {};
      if (mine.docs.some(d => d.id === other)) { res.json({ ok: true, already: true, friend: profileView(other, op) }); return; }
      if (mine.size >= MAX_FRIENDS || theirs.size >= MAX_FRIENDS) { res.json({ ok: false, error: 'full' }); return; }
      const made = await makeFriends(uid, other, mp, op); res.json({ ok: true, friend: made.friend, reward: made.reward }); // v0.32: once per pair, both sides capped
    } else if (action === 'friends') { // { day? } -> { code, friends, rewards: [{from, sap}], notes: [...], challenges: [...] } (rewards and notes are handed out once)
      const meRef = db.doc(`profiles/${uid}`), me = (await meRef.get()).data() || {}; const list = await db.collection(`friends/${uid}/of`).get();
      const refs = list.docs.map(d => db.doc(`profiles/${d.id}`)); const docs = refs.length ? await db.getAll(...refs) : [];
      const recOf = new Map(list.docs.map(d => [d.id, d.data() || {}])), nowF = Date.now(); const friends = docs.map(d => { const v = profileView(d.id, d.data()); if (v) { const r = recOf.get(d.id) || {}, p = d.data() || {}; Object.assign(v, { rec: { w: r.w || 0, l: r.l || 0, d: r.d || 0 }, lv: (p.lv || 0) >= 1, on: ldOnline(p, nowF), busy: !!p.ldBusy && ldOnline(p, nowF), pu: ldPushable(p, nowF) }); } return v; }).filter(Boolean); // v0.32.5: the record and the green dot (friends only, never in rivals)
      const got = (Array.isArray(me.pending) && me.pending.length) || (Array.isArray(me.notes) && me.notes.length) ? await notesTake(meRef, true, NOTE_MAX) : { pend: [], out: [] }; // v0.33.2 int-fix1 (review V3): at most NOTE_MAX notes, the rest kept (was: 20 out, all cleared)
      const rewards = got.pend, notes = got.out;
      let challenges = [];
      if (dayOk(body.day)) { // today's open friend duels involving me, with who has played
        const [asFrom, asTo] = await Promise.all([db.collection(`duels/${body.day}/challenges`).where('from', '==', uid).get(), db.collection(`duels/${body.day}/challenges`).where('to', '==', uid).get()]);
        const all = asFrom.docs.concat(asTo.docs).map(d => Object.assign({ id: d.id }, d.data()));
        const ids = Array.from(new Set(all.flatMap(c => [c.from, c.to]))); const ents = ids.length ? await db.getAll(...ids.map(i => db.doc(`duels/${body.day}/entries/${i}`))) : []; const played = new Set(ents.filter(e => e.exists).map(e => e.id));
        for (const c of all) if (!c.resolved && played.has(c.from) && played.has(c.to)) { await settleChallenge(body.day, c, db.doc(`duels/${body.day}/challenges/${c.id}`)); c.resolved = true; }
        challenges = all.map(c => ({ from: c.from, to: c.to, mine: c.from === uid ? 'from' : 'to', fromName: c.fromName || '', toName: c.toName || '', fromPlayed: played.has(c.from), toPlayed: played.has(c.to), resolved: !!c.resolved }));
        if (notes.length < NOTE_MAX) { const fresh = (await meRef.get()).data() || {}; if (Array.isArray(fresh.notes) && fresh.notes.length) notes.push(...(await notesTake(meRef, false, NOTE_MAX - notes.length)).out); } // v0.33.2 int-fix1: the same cap for the notes this call made, the rest kept
      }
      const C = f => db.collection('challenges').where(f, '==', uid); // v0.32: open and started friend duels are queried apart, so none is ever cut off by a limit
      const [rin, rout, sum, ...cq] = await Promise.all([freshRequests(uid), db.collection(`requests/${uid}/out`).limit(REQ_IN_MAX * 2).get(), db.doc(`duelsum/${uid}`).get(),
        ...['to', 'from'].flatMap(f => [C(f).where('status', '==', 'open').limit(MAX_FRIENDS).get(), C(f).where('status', '==', 'playing').limit(MAX_FRIENDS).get(), C(f).orderBy('created', 'desc').limit(10).get()])]);
      const requests = { in: rin.map(d => reqView(d.data())), out: rout.docs.filter(reqFresh).map(d => reqView(d.data())) }, nowMs = Date.now(), ids = new Set(), duels2 = [];
      for (const q of cq) for (const d of q.docs) { if (ids.has(d.id)) continue; ids.add(d.id); let c = d.data();
        if (c.status === 'playing' && (c.startedAt || 0) + CHALLENGE_PLAY_MS <= nowMs && await settleStale(d.ref)) c = Object.assign({}, c, { status: 'done', toScore: 0 });
        const mine = c.from === uid ? 'from' : 'to', status = c.status === 'open' && !((c.expires || 0) > nowMs) ? 'expired' : c.status || 'open';
        if (status === 'open' || status === 'playing' || nowMs - (c.created || 0) < 2 * 86400000) duels2.push({ id: d.id, mine, other: mine === 'from' ? c.to : c.from, otherName: mine === 'from' ? c.toName || '' : c.fromName || '', score: c.fromScore || 0, theirs: c.toScore || 0, status, expires: c.expires || 0, created: c.created || 0 }); }
      duels2.sort((a, b) => (b.created || 0) - (a.created || 0)); duels2.splice(40);
      const s = sum.data(); if (s && s.n > 0 && dayOk(body.day) && s.day !== body.day) { notes.push({ type: 'ghostsum', n: s.n, won: s.won || 0, day: s.day }); await sum.ref.set({ day: body.day, n: 0, won: 0 }); }
      const ld = ldStatView(await db.doc(`duelstats/${uid}`).get()); const tr36 = await netTrMine(uid); for (const f of friends) { const r = recOf.get(f.uid) || {}; if ((r.tw || 0) > 0) f.tr = { w: r.tw || 0, t: trStep(r.tw || 0) }; } /* v0.36 net D25 */
      res.json({ ok: true, code: me.code || '', friends, rewards, notes, challenges, requests, duels2, ld, tr: tr36 }); // v0.32.5: my counted wins
    } else if (action === 'duelfind' && body.v === 2) { // v0.32 { v: 2, day, level, seen: [seed], challenge? } -> { opp: { id, seed, name, fruit, level, score, t, ghost } } or null
      const now = Date.now(), cid = String(body.challenge || '').slice(0, 300);
      if (cid) { const cref = db.doc(`challenges/${cid}`); // the first fetch starts the friend duel (playing); only a second tap within CHALLENGE_GRACE_MS gets it again, so nobody replays known knives
        const got = await db.runTransaction(async tx => { const x = (await tx.get(cref)).data(); if (!x || x.to !== uid) return { gone: 'gone' };
          if (x.status === 'open' && (x.expires || 0) > now) { tx.update(cref, { status: 'playing', startedAt: now }); return { x }; }
          if (x.status === 'playing' && now - (x.startedAt || 0) < CHALLENGE_GRACE_MS) return { x };
          return { gone: x.status === 'playing' ? 'playing' : 'gone' }; });
        if (got.gone === 'playing') await settleStale(cref);
        if (!got.x) { res.json({ ok: true, opp: null, gone: true, error: got.gone }); return; }
        const c = got.x; res.json({ ok: true, opp: { id: '', seed: c.seed, name: c.fromName || 'Vriend', fruit: c.fromFruit || 'appel', level: c.level || 1, score: c.fromScore || 0, t: c.t || 0, ghost: c.ghost || '', same: c.live === 1 ? 1 : 0 }, challenge: cid }); return; } /* v0.32.5: a challenge made from a live no-show is played with the live engine */
      const seen = new Set((Array.isArray(body.seen) ? body.seen : []).map(String).slice(-60)), band = ghostBand(body.level); let cands = []; const nbG = await nmMine(uid); // v0.32.9: never a ghost of a player I blocked
      for (const b of [band, band - 1, band + 1]) { if (b < 0) continue; const snap = await db.collection('ghosts').where('band', '==', b).orderBy('createdMs', 'desc').limit(40).get();
        cands = snap.docs.map(d => Object.assign({ id: d.id }, d.data())).filter(g => g.uid !== uid && !nbG.has(g.uid) && (g.createdMs || 0) > now - GHOST_RECENT_MS && !seen.has(String(g.seed))); if (cands.length) break; }
      if (cands.length) { const pick5 = cands.sort((a, b) => (a.picked || 0) - (b.picked || 0)).slice(0, 5), o = pick5[Math.floor(Math.random() * pick5.length)]; res.json({ ok: true, opp: ghostView(o.id, o) }); return; }
      if (dayOk(body.day) && !seen.has(String(body.day))) { // nobody new yet: today's entries of the day-based duel (older clients), on the day's knives
        const snap = await db.collection(`duels/${body.day}/entries`).limit(30).get(), list = snap.docs.filter(d => d.id !== uid).map(d => d.data()).sort((a, b) => (a.picked || 0) - (b.picked || 0)).slice(0, 5);
        if (list.length) { const o = list[Math.floor(Math.random() * list.length)]; res.json({ ok: true, opp: { id: '', seed: body.day, name: o.name, fruit: o.fruit, level: o.level, score: o.score, t: o.t, ghost: o.ghost || '' } }); return; } }
      res.json({ ok: true, opp: null });
    } else if (action === 'duelfind') { // { day, level } -> an opponent of a similar level who already played today's duel (with ghost), or null
      if (!dayOk(body.day)) { res.status(400).json({ error: 'day' }); return; }
      const band = bandOf(body.level); let snap = await db.collection(`duels/${body.day}/entries`).where('band', '==', band).limit(30).get();
      if (snap.docs.filter(d => d.id !== uid).length === 0) snap = await db.collection(`duels/${body.day}/entries`).limit(30).get(); // nobody of my level yet: anyone will do
      const cands = snap.docs.filter(d => d.id !== uid).map(d => Object.assign({ uid: d.id }, d.data())).sort((a, b) => (a.picked || 0) - (b.picked || 0)).slice(0, 5);
      if (!cands.length) { res.json({ ok: true, opp: null }); return; }
      const o = cands[Math.floor(Math.random() * cands.length)]; await db.doc(`duels/${body.day}/entries/${o.uid}`).set({ picked: admin.firestore.FieldValue.increment(1) }, { merge: true });
      res.json({ ok: true, opp: { uid: o.uid, name: o.name, fruit: o.fruit, level: o.level, score: o.score, t: o.t, ghost: o.ghost || '' } });
    } else if (action === 'duel' && SEED_RX.test(String(body.seed || '')) && dayOk(body.day)) { // v0.32 { day, seed, score, seconds, level, fruit, name, ghost, t, quit, vsGhost, challenge, challengeTo }
      const seed = String(body.seed), score = clampInt(body.score, 0, 1e6), t = clampInt(body.t, 0, DUEL_T_MAX), seconds = Math.max(1, Math.min(Number(body.seconds) || 1, t / 1000 + 2, DUEL_T_MAX / 1000)); // a duel lasts 90 s: seconds is bounded by its own t
      if (score > seconds * DUEL_MAX_PER_SEC + 50) { res.status(400).json({ error: 'implausible' }); return; }
      const now = Date.now(), name = await nmPub(uid, body.name), level = clampInt(body.level, 1, 500), fruit = duelFruit(body.fruit), quit = !!body.quit, ghost = quit ? '' : String(body.ghost || '').replace(/[^0-9,\-]/g, '').slice(0, GHOST_MAX * 8);
      const cid = String(body.challenge || '').slice(0, 300), to = String(body.challengeTo || '').slice(0, 128), friendly = !!cid || !!(to && to !== uid); // v0.32.3: a friend duel (one you send or play) is unlimited and never a public ghost
      const slot = friendly ? { ok: true, k: -1 } : await duelSlot(uid, now - t, !!ghost); // a random duel counts on the day of its start, like the client's
      let ghostId = '', settled = 0, challenge = '', error = '', ldRep = null; await ldMark(uid); // v0.32.5: a played day; ldRep = my stats when this call settles a 24 h challenge
      if (slot.ok && !friendly) {
        if (ghost) { ghostId = `${ghostKey(uid)}_${slot.k}`; await db.doc(`ghosts/${ghostId}`).set({ uid, name, fruit, level, band: ghostBand(level), seed, score, t, ghost, createdMs: now, expireAt: new Date(now + GHOST_DAYS * 86400000), picked: 0, wins: 0, losses: 0 }); } // a fixed slot: the oldest of the player's GHOST_KEEP ghosts is replaced, no trim query
        if (seed === body.day && ghost) { const ref = db.doc(`duels/${body.day}/entries/${uid}`); if (!(await ref.get()).exists) { await ref.set({ score, level, band: bandOf(level), fruit, name, ghost, t, picked: 0, updatedMs: now });
          const [asFrom, asTo] = await Promise.all([db.collection(`duels/${body.day}/challenges`).where('from', '==', uid).get(), db.collection(`duels/${body.day}/challenges`).where('to', '==', uid).get()]); for (const d of asFrom.docs.concat(asTo.docs)) { const c = d.data(); if (!c.resolved) await settleChallenge(body.day, c, d.ref); } } }
        if (body.vsGhost) { try { await ghostPlayed(body.vsGhost, seed, body.day, score); } catch (e) {} }
      }
      if (cid) { const cref = db.doc(`challenges/${cid}`); const c = await db.runTransaction(async tx => { const x = (await tx.get(cref)).data(); if (!x || x.to !== uid || x.seed !== seed || !chalLive(x, now)) return null; tx.update(cref, { status: 'done', toScore: score, settled: now }); return x; }); // a reply is a friend duel: never limited, it was started from duelfind
        if (c) { const theirs = c.fromScore || 0; try { const r = await db.runTransaction(tx => ldRecordTx(tx, c.from, uid, { s: theirs, t: c.t || 0 }, { s: score, t, quit }, 'chal', now)); ldRep = Object.assign({}, r.stB, { r: r.win === 1 ? 'win' : r.win === 0 ? 'loss' : 'draw', rec: { w: r.rec.bw, l: r.rec.aw, d: r.rec.d }, counted: r.win === 1 && r.counted, why: r.win === 1 ? r.why : '' }); } catch (e) { console.error('ldrecord', e); } /* v0.32.5: the 24 h challenge writes the record and may count */ await Promise.all([noteTo(c.from, { type: 'duel', ch: 'from', vs: c.toName || name, won: theirs > score, tie: theirs === score, score: theirs, theirs: score, hat: LOSER_HAT, day: body.day }), noteTo(uid, { type: 'duel', ch: 'to', vs: c.fromName || 'vriend', won: score > theirs, tie: theirs === score, score, theirs, hat: LOSER_HAT, day: body.day })]); settled = 1; } } // the result reaches the challenger as a note (ch: 'from'); hello counts it
      if (to && to !== uid) { if (quit || !ghost) error = 'quit'; else { const [isFriend, op, seenG, seenD] = await Promise.all([db.doc(`friends/${uid}/of/${to}`).get(), db.doc(`profiles/${to}`).get(), db.collection('ghosts').where('uid', '==', to).where('seed', '==', seed).limit(1).get(), seed === body.day ? db.doc(`duels/${body.day}/entries/${to}`).get() : Promise.resolve(null)]);
        const o = op.data() || {};
        if (!isFriend.exists) error = 'notfriend'; else if (!((o.cv || 0) >= CLIENT_V)) error = 'oldapp'; else if (!seenG.empty || (seenD && seenD.exists)) error = 'seen'; // an older app cannot play a v2 challenge; never knives the friend already played
        else { const id = `${uid}-${to}`, cref = db.doc(`challenges/${id}`), [cur, old] = (await Promise.all([cref.get(), db.doc(`challenges/${[uid, to].sort().join('_')}`).get()])).map(s => s.data()); // v0.32.3: one open challenge per direction; a uid has no '-', a v0.32 pair id has '_'
          if ((cur && chalLive(cur, now)) || (old && old.from === uid && chalLive(old, now))) error = 'already';
          else { await cref.set({ from: uid, to, fromName: name, toName: String(o.name || 'vriend').slice(0, 16), seed, ghost, t, fromScore: score, fromFruit: fruit, level, status: 'open', created: now, expires: now + CHALLENGE_MS }); await noteTo(to, { type: 'challenge', v: 2, by: name, id }); challenge = id; await pnPing(to, { k: 'chal', n: name, id: ldId(), from: uid }, o); /* v0.33.2 */ } } } } // the note reaches the friend's next hello (inbox.notes) and its card plays this id
      await statBump({ du: slot.ok && !friendly ? 1 : 0, fdSent: challenge ? 1 : 0, fdPlay: settled ? 1 : 0 }); // v0.32.8 stats
      res.json(Object.assign(slot.ok ? { ok: true, stored: true, settled, challenge, error } : { ok: true, stored: false, limit: true, settled, challenge, error }, ldRep ? { ld: ldRep } : {}));
    } else if (action === 'duel') { // { day, score, seconds, level, fruit, name, ghost, t, vs, vsScore }: my finished duel; settles friend challenges that are complete now
      if (!dayOk(body.day)) { res.status(400).json({ error: 'day' }); return; }
      const score = clampInt(body.score, 0, 1e6), dt = clampInt(body.t === undefined ? Number(body.seconds) * 1000 : body.t, 0, DUEL_T_MAX), seconds = Math.max(1, Math.min(Number(body.seconds) || 1, dt / 1000 + 2, DUEL_T_MAX / 1000)); if (score > seconds * DUEL_MAX_PER_SEC + 50) { res.status(400).json({ error: 'implausible' }); return; } // v0.32: seconds bounded by t and 95 s
      const ref = db.doc(`duels/${body.day}/entries/${uid}`); if ((await ref.get()).exists) { res.json({ ok: true, dup: true }); return; }
      const name = String(body.name || 'Fruit').replace(/[^\p{L}\p{N} \-]/gu, '').slice(0, 16) || 'Fruit';
      await ref.set({ score, level: clampInt(body.level, 1, 500), band: bandOf(body.level), fruit: duelFruit(body.fruit), name, ghost: String(body.ghost || '').replace(/[^0-9,\-]/g, '').slice(0, GHOST_MAX * 8), t: clampInt(body.t, 0, 120000), picked: 0, updatedMs: Date.now() });
      const vs = String(body.vs || '').slice(0, 128); if (vs && vs !== uid) { try { await noteTo(vs, { type: 'picked', by: name, won: score > clampInt(body.vsScore, 0, 1e6), score, theirs: clampInt(body.vsScore, 0, 1e6), day: body.day }); } catch (e) {} }
      const [asFrom, asTo] = await Promise.all([db.collection(`duels/${body.day}/challenges`).where('from', '==', uid).get(), db.collection(`duels/${body.day}/challenges`).where('to', '==', uid).get()]);
      let settled = 0; for (const d of asFrom.docs.concat(asTo.docs)) { const c = d.data(); if (!c.resolved && await settleChallenge(body.day, c, d.ref)) settled++; }
      await statBump({ du: 1 }); res.json({ ok: true, settled }); // v0.32.8 stats (an older client's day duel)
    } else if (action === 'challenge') { // { uid, day }: challenge a friend to today's duel; the loser pays CHALLENGE_SAP and wears the pan for a day
      const other = String(body.uid || '').slice(0, 128); if (!other || other === uid || !dayOk(body.day)) { res.status(400).json({ error: 'uid' }); return; }
      const [isFriend, mp, op] = await Promise.all([db.doc(`friends/${uid}/of/${other}`).get(), db.doc(`profiles/${uid}`).get(), db.doc(`profiles/${other}`).get()]);
      if (!isFriend.exists) { res.json({ ok: false, error: 'notfriend' }); return; }
      if (((op.data() || {}).cv || 0) >= CLIENT_V) { res.json({ ok: false, error: 'newapp' }); return; } // v0.32: that friend plays friend duels v2; an old challenge would never be settled
      const id = [uid, other].sort().join('_'), ref = db.doc(`duels/${body.day}/challenges/${id}`); if ((await ref.get()).exists) { res.json({ ok: true, already: true }); return; }
      const fromName = String((mp.data() || {}).name || 'Een vriend').slice(0, 16), toName = String((op.data() || {}).name || 'vriend').slice(0, 16);
      await ref.set({ from: uid, to: other, fromName, toName, resolved: false, created: Date.now() }); await noteTo(other, { type: 'challenge', by: fromName, day: body.day });
      const c = { from: uid, to: other, fromName, toName }; const settled = await settleChallenge(body.day, c, ref); await statBump({ fdSent: 1 }); res.json({ ok: true, settled }); // v0.32.8 stats
    } else if (action === 'rivals') { // { level, keep: [uid] } -> two players just above me (fresh views of the kept ones while the week lasts)
      const keep = (Array.isArray(body.keep) ? body.keep : []).map(String).slice(0, 2).filter(u => u && u !== uid);
      const rp36 = (await db.doc(`profiles/${uid}`).get()).data() || {}, wk36 = isoWeek(new Date()), srv0 = rp36.rivWk === wk36 && Array.isArray(rp36.rivSrv) ? rp36.rivSrv : []; { const ok36 = []; for (const u of keep) if (await rivOk(uid, u, rp36)) ok36.push(u); keep.splice(0, keep.length, ...ok36); } // v0.36 net S1: only this week's served rivals or friends
      let rows = [];
      if (keep.length) { const docs = await db.getAll(...keep.map(u => db.doc(`profiles/${u}`))); rows = docs.filter(d => d.exists).map(d => profileView(d.id, d.data())); }
      if (rows.length < 2) { const lvl = clampInt(body.level, 1, LEVEL_MAX) /* v0.38 MR38 S3 */; const snap = await db.collection('profiles').where('level', '>', lvl).orderBy('level', 'asc').limit(8).get();
        for (const d of snap.docs) { if (rows.length >= 2) break; if (d.id === uid || rows.some(r => r.uid === d.id)) continue; rows.push(profileView(d.id, d.data())); } }
      { const nbR = await nmMine(uid), out36 = []; for (const r of rows) { if (out36.length >= 2) break; if (nbR.has(r.uid) || (await nmBlocks(r.uid)).some(e => e.u === uid)) continue; out36.push(r); } /* v0.36 net S1: blocked either way */
        const srv36 = srv0.filter(u => !out36.some(r => r.uid === u)).concat(out36.map(r => r.uid)).slice(-RIV_SRV_MAX); if (rp36.rivWk !== wk36 || srv36.join() !== srv0.join()) await db.doc(`profiles/${uid}`).set({ rivSrv: srv36, rivWk: wk36 }, { merge: true }); /* the rivals served this week (S1) */
        res.json({ ok: true, rivals: out36.map(zaalHide) }); } // v0.33.2: no Eetzaal for non-friends // v0.32.9: no blocked rival
    } else if (action === 'mrtop') { await mrTop(uid, res); /* v0.38 MR38 S6: the Meesterlijst */
    } else if (action === 'tip') { // { uid, day }: a tip for a friend's kitchen, once per friend per day; the receiver gets TIP_SAP by note
      const other = String(body.uid || '').slice(0, 128); if (!other || other === uid || !dayOk(body.day)) { res.status(400).json({ error: 'uid' }); return; }
      const [isFriend, mp] = await Promise.all([db.doc(`friends/${uid}/of/${other}`).get(), db.doc(`profiles/${uid}`).get()]); if (!isFriend.exists) { res.json({ ok: false, error: 'notfriend' }); return; }
      const ref = db.doc(`tips/${body.day}_${uid}_${other}`); if ((await ref.get()).exists) { res.json({ ok: false, error: 'already' }); return; }
      await ref.set({ from: uid, to: other, day: body.day, at: Date.now() }); await noteTo(other, { type: 'tip', by: String((mp.data() || {}).name || 'Een vriend').slice(0, 16), sap: TIP_SAP }); await db.doc(`profiles/${other}`).set({ 'kitchen.tips': admin.firestore.FieldValue.increment(1) }, { merge: true }).catch(() => {});
      res.json({ ok: true, sap: TIP_SAP });
    } else if (action === 'proef') { await proefAction(uid, body, res); // v0.33.2 Weekkeuring
    } else if (action === 'passed') { // { uid }: tell a rival I passed them
      const other = String(body.uid || '').slice(0, 128); if (!other || other === uid) { res.status(400).json({ error: 'uid' }); return; }
      if (await nmBlocked(uid, other)) { res.json({ ok: true }); return; } /* v0.32.9: no note between blocked players */ if (!(await rivOk(uid, other)) || !(await rateOk(`passed_${uid}`, PASSED_DAY, 86400000))) { res.json({ ok: true }); return; } /* v0.36 net S1: only to a served rival or a friend, 10 a day */ const mp = (await db.doc(`profiles/${uid}`).get()).data() || {}; await noteTo(other, { type: 'passed', by: String(mp.name || 'Een speler').slice(0, 16), level: mp.level || 1 }); res.json({ ok: true });
    } else if (action === 'findplayer') { // v0.32 { q } -> up to 8 findable players: { ref, name, level, fruit, tag, friend }; nothing private
      const q = nameKeyOf(body.q); if (q.length < 2) { res.json({ ok: false, error: 'short' }); return; }
      if (!(await rateOk(`find_${uid}`, FIND_MAX, FIND_WINDOW_MS))) { res.json({ ok: false, error: 'slow' }); return; }
      const ip = clientIp(req); if (ip && !(await rateOk(`findip_${hashOf('ip', ip).slice(0, 24)}`, FIND_IP_MAX, FIND_WINDOW_MS))) { res.json({ ok: false, error: 'slow' }); return; } // fresh anonymous accounts share their address
      const exact = await db.collection('profiles').where('nameKey', '==', q).limit(9).get(); const docs = exact.docs.slice();
      if (q.length >= 3 && docs.length < 9) { const pre = await db.collection('profiles').where('nameKey', '>=', q).where('nameKey', '<', q + '').orderBy('nameKey').limit(12).get(); for (const d of pre.docs) if (!docs.some(x => x.id === d.id)) docs.push(d); }
      const mine = new Set((await db.collection(`friends/${uid}/of`).get()).docs.map(d => d.id));
      const nb = await nmHideSet(uid, docs.map(d => d.id)), players = docs.filter(d => d.id !== uid && !nb.has(d.id) && d.data().findable === true && d.data().ref).slice(0, 8).map(d => Object.assign(reqView(d.data()), { friend: mine.has(d.id) }));
      res.json({ ok: true, players });
    } else if (action === 'friendreq') { // v0.32 { ref }: ask a player found by name; if they asked me already, we are friends at once
      const lob36 = body.lob && !body.ref ? ldClean(body.lob) : '', other = lob36 ? await netLobPeer(uid, lob36) : await byRef(body.ref); if (!other || (!lob36 && other.data().findable !== true)) { res.json({ ok: false, error: 'unknown' }); return; } // v0.36 net S11: { lob } = the other seat of a settled random duel (no findable needed)
      const oid = other.id; if (oid === uid) { res.json({ ok: false, error: 'self' }); return; }
      if (await nmBlocked(uid, oid)) { res.json({ ok: false, error: 'unknown' }); return; } // v0.32.9: blocked (either way): no request
      const [isFriend, mpd, theirReq, myReq, refused, mine, theirs] = await Promise.all([db.doc(`friends/${uid}/of/${oid}`).get(), db.doc(`profiles/${uid}`).get(), db.doc(`requests/${uid}/in/${oid}`).get(), db.doc(`requests/${oid}/in/${uid}`).get(), db.doc(`requests/${uid}/refused/${oid}`).get(), db.collection(`friends/${uid}/of`).get(), db.collection(`friends/${oid}/of`).get()]);
      if (isFriend.exists) { res.json({ ok: true, already: true }); return; }
      const mp = mpd.data() || {}, op = other.data();
      if (mine.size >= MAX_FRIENDS || theirs.size >= MAX_FRIENDS) { res.json({ ok: false, error: 'friends' }); return; }
      if (theirReq.exists) { const made = await makeFriends(uid, oid, mp, op); await noteTo(oid, { type: 'accepted', by: playerName(mp.name) }); await inPing(oid, 'fr', op); /* v0.36 net D22 */ res.json({ ok: true, friend: made.friend, reward: made.reward, mutual: true }); return; }
      if (refused.exists && (refused.data().at || 0) > Date.now() - REFUSED_MS) { res.json({ ok: false, error: 'unknown' }); return; } // refused: no new request (and no new note) for a week
      if (myReq.exists && reqFresh(myReq)) { res.json({ ok: true, sent: true }); return; } // asked already: no second note
      if ((await freshRequests(oid)).length >= REQ_IN_MAX) { res.json({ ok: false, error: 'full' }); return; } // only requests of the last two weeks fill the inbox
      if (!(await rateOk(`req_${uid}`, REQ_OUT_DAY, 86400000))) { res.json({ ok: false, error: 'slow' }); return; }
      const myRef = mp.ref || await ensureRef(uid), at = Date.now();
      await Promise.all([db.doc(`requests/${oid}/in/${uid}`).set({ ref: myRef, name: playerName(mp.name), level: mp.level || 1, fruit: mp.fruit || 'appel', at }), db.doc(`requests/${uid}/out/${oid}`).set({ ref: op.ref || (lob36 ? await ensureRef(oid) : op.ref) /* v0.36 net */, name: playerName(op.name), level: op.level || 1, fruit: op.fruit || 'appel', at })]);
      await noteTo(oid, { type: 'request', by: playerName(mp.name) }); await pnPing(oid, { k: 'freq', n: playerName(mp.name), id: ldId() }, op); /* v0.33.2 */ await inPing(oid, 'fr', op); /* v0.36 net D22 */ res.json({ ok: true, sent: true });
    } else if (action === 'friendans') { // v0.32 { ref, yes }: accept or refuse a request; a refusal keeps the same player from asking again for a week
      const other = await byRef(body.ref); if (!other) { res.json({ ok: false, error: 'gone' }); return; }
      const oid = other.id, req = await db.doc(`requests/${uid}/in/${oid}`).get(); if (!req.exists) { res.json({ ok: false, error: 'gone' }); return; }
      if (!body.yes) { const b = db.batch(); b.delete(req.ref); b.delete(db.doc(`requests/${oid}/out/${uid}`)); b.set(db.doc(`requests/${oid}/refused/${uid}`), { at: Date.now() }); await b.commit(); res.json({ ok: true, refused: true }); return; }
      const [mpd, mine, theirs] = await Promise.all([db.doc(`profiles/${uid}`).get(), db.collection(`friends/${uid}/of`).get(), db.collection(`friends/${oid}/of`).get()]);
      if (mine.size >= MAX_FRIENDS || theirs.size >= MAX_FRIENDS) { res.json({ ok: false, error: 'full' }); return; }
      const mp = mpd.data() || {}, made = await makeFriends(uid, oid, mp, other.data()); await noteTo(oid, { type: 'accepted', by: playerName(mp.name) }); await inPing(oid, 'fr', other.data()); /* v0.36 net D22 */ res.json({ ok: true, friend: made.friend, reward: made.reward });
    } else if (action === 'pnmute') { res.json(await pnMuteAct(uid, body)); // v0.33.2 { to, on } -> { ok, n }: "Geen meldingen over X"
    } else if (action === 'unfriend') { // { uid }
      const other = String(body.uid || '').slice(0, 128); if (!other) { res.status(400).json({ error: 'uid' }); return; }
      const batch = db.batch(); batch.delete(db.doc(`friends/${uid}/of/${other}`)); batch.delete(db.doc(`friends/${other}/of/${uid}`)); await batch.commit(); await pnUnmute(uid, other); /* v0.33.2 */ res.json({ ok: true });
    } else if (action === 'save') { // { data, rev, level, runs }: the save blob (the game's own FV1 code), kept unless the stored one is ahead
      const data = String(body.data || ''); if (!data.startsWith('FV1.') || data.length > 300000) { res.status(400).json({ error: 'data' }); return; }
      const rev = clampInt(body.rev, 0, 1e9), level = clampInt(body.level, 1, LEVEL_MAX) /* v0.38 MR38 S4 */, runs = clampInt(body.runs, 0, 1e6), ref = db.doc(`saves/${uid}`), cur = (await ref.get()).data() || {};
      const st = statBuys(body.buy); // v0.32.8 stats: purchases a client reports (optional; none does yet)
      if ((cur.rev || 0) > rev && (cur.level || 0) >= level && (cur.runs || 0) >= runs) { await statBump(st); res.json({ ok: true, rev: cur.rev, kept: true }); return; }
      const histDay = new Date(Date.now()).toISOString().slice(0, 10);
      await ref.set({ data, rev, level, runs, histDay, updatedMs: Date.now(), updated: admin.firestore.FieldValue.serverTimestamp() });
      { const dr = cur.data ? runs - (cur.runs || 0) : 0, dl = cur.data ? level - (cur.level || 0) : 0, k = statPf(body.pf); // v0.32.8 stats: the rise since the stored save (none on the first save; a jump above the caps is not counted)
        if (dr > 0 && dr <= STAT_RUNS_MAX) Object.assign(st, { runs: dr, ['runs_' + k]: dr }); if (dl > 0 && dl <= STAT_LVL_MAX) st.lvUp = dl;
        await statBump(st, { lvl: dl > 0 && dl <= STAT_LVL_MAX ? level : 0 }); }
      if (cur.histDay !== histDay) { // v0.32.2 save history: the first save of a new day is kept as that day's copy; days beyond SAVE_HISTORY_DAYS go
        await db.doc(`saves/${uid}/history/${histDay}`).set({ data, rev, level, runs, savedMs: Date.now() });
        const hs = await db.collection(`saves/${uid}/history`).get(); const old = hs.docs.map(d => d.id).sort().reverse().slice(SAVE_HISTORY_DAYS);
        for (const id of old) await db.doc(`saves/${uid}/history/${id}`).delete();
      }
      res.json({ ok: true, rev });
    } else if (action === 'load') { // -> the stored save of this identity, if any
      const cur = (await db.doc(`saves/${uid}`).get()).data(); res.json({ ok: true, data: cur ? cur.data : null, rev: cur ? cur.rev || 0 : 0, level: cur ? cur.level || 0 : 0 });
    } else if (action === 'linkcode') { // -> a code, valid ten minutes, that lets another device join this identity
      const code = Array.from({ length: 8 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join('');
      await db.doc(`links/${code}`).set({ uid, exp: Date.now() + 10 * 60000 }); res.json({ ok: true, code });
    } else if (action === 'link') { // { code }: this device becomes an alias of the code's identity and receives its save
      const code = String(body.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8); if (code.length !== 8) { res.json({ ok: false, error: 'unknown' }); return; }
      const ref = db.doc(`links/${code}`), l = (await ref.get()).data(); if (!l || !(l.exp > Date.now())) { res.json({ ok: false, error: 'unknown' }); return; }
      if (l.uid === uid) { res.json({ ok: false, error: 'self' }); return; }
      await db.doc(`devices/${rawUid}`).set({ primary: l.uid, linkedMs: Date.now() }); await ref.delete();
      if (uid !== rawUid) try { const po36 = (await db.doc(`profiles/${uid}`).get()).data() || {}; if (Array.isArray(po36.devs) && po36.devs.includes(rawUid)) await db.doc(`profiles/${uid}`).set({ devs: po36.devs.filter(x => x !== rawUid) }, { merge: true }); } catch (e) {} // v0.36 net (review NET-R1): a relinked device leaves the cache of its previous account
      try { const ps36 = await db.doc(`profiles/${l.uid}`).get(); if (ps36.exists) { const dv = (Array.isArray(ps36.data().devs) ? ps36.data().devs : []).filter(x => x !== rawUid).concat(rawUid).slice(-IN_DEVS_MAX); await db.doc(`profiles/${l.uid}`).set({ devs: dv }, { merge: true }); } } catch (e) {} // v0.36 net S7: the realtime ping reaches this device too
      const cur = (await db.doc(`saves/${l.uid}`).get()).data(); res.json({ ok: true, data: cur ? cur.data : null });
    } else if (action === 'invitepeek') { // v0.32.9 { code } -> { name }: who invited this new app player (Google Play referrer f=CODE); works before a name exists; never the uid
      const code = cleanCode(body.code); if (code.length !== 6) { res.status(400).json({ error: 'code' }); return; }
      if (!(await rateOk(`peek_${uid}`, PEEK_HOUR, HOUR_MS))) { res.json({ ok: false, error: 'slow' }); return; } // v0.32.9 fixer (review of the integration): no running through friend codes
      { const ip = clientIp(req); if (ip && !(await rateOk(`peekip_${hashOf('ip', ip).slice(0, 24)}`, PEEK_IP_HOUR, HOUR_MS))) { res.json({ ok: false, error: 'slow' }); return; } }
      const c = (await db.doc(`codes/${code}`).get()).data(); if (!c || !c.uid) { res.json({ ok: false, error: 'unknown' }); return; }
      if (c.uid === uid) { res.json({ ok: false, error: 'self' }); return; }
      const v = profileView(c.uid, (await db.doc(`profiles/${c.uid}`).get()).data()); res.json({ ok: true, name: v ? String(v.name || '') : '' });
    } else if (action === 'meter') { // the community meter of the hunt
      const doc = await db.doc(`meters/${week}`).get(); res.json({ ok: true, total: (doc.data() || {}).total || 0 });
    } else if (action === 'fork') { // +n forks in the hunt
      const n = Math.min(20, Math.max(1, Math.floor(Number(body.n) || 1)));
      await db.doc(`meters/${week}`).set({ total: admin.firestore.FieldValue.increment(n) }, { merge: true }); res.json({ ok: true });
    } else res.status(400).json({ error: 'action' });
  } catch (e) { console.error(e); res.status(500).json({ error: 'server' }); }
});

// v0.43.3 RCHOOK433 BLOCK BEGIN: purchases CONFIRMED by RevenueCat (Pieter, 22 Dec 2026). The app's own reports (buyRep, action save) are never verified:
// on 21 Dec 2026 they said 17 purchases while Google Play and RevenueCat had none. RevenueCat posts every event of a purchase here (a webhook with the
// secret RC_HOOK in its Authorization header); only that is shown as a purchase in stats.html. Day totals only, like every stats field:
//   buyC, buyC_<product>  real purchases (environment PRODUCTION; a first subscription period or a one-time product, not a free trial, not price 0)
//   buyT, buyT_<product>  free test purchases (environment SANDBOX: licence testers)
//   buyRn                 paid renewals of Plus        buyBk  refunds        rcMsg  every accepted message, RevenueCat's test message included
// Kept per event: rcev/{hash of the event id} = { at, t: type }, so a repeated delivery counts once. No player id, country, price or order id is kept or
// logged. Any answer but 200 makes RevenueCat try again (up to 5 times): 500 only when the write failed. Firestore denies rcev to clients (no rule = no access).
const RC_HOOK = defineSecret('RC_HOOK'); // set once by Pieter (README, v0.43.3); never in the code
const RC_STORES = ['PLAY_STORE', 'APP_STORE'], RC_ID_RX = /^[A-Za-z0-9_.:-]{8,128}$/;
function rcAuth(req) { // the header is the secret itself (or "Bearer <secret>"); compared as hashes in constant time; a missing or short secret lets nobody in
  let want = ''; try { want = String(RC_HOOK.value() || '').trim(); } catch (e) {} if (want.length < 24) return false;
  const got = String((req.headers && req.headers.authorization) || '').trim().replace(/^Bearer\s+/i, ''), h = s => crypto.createHash('sha256').update(s, 'utf8').digest();
  return crypto.timingSafeEqual(h(got), h(want));
}
function rcFields(ev) { // one RevenueCat event -> the totals it adds
  const o = { rcMsg: 1 }, type = String(ev.type || ''), real = ev.environment === 'PRODUCTION', test = ev.environment === 'SANDBOX';
  if (type === 'TEST' || !RC_STORES.includes(ev.store) || (!real && !test) || ev.is_family_share === true) return o; // RevenueCat's own test message, a gift from the dashboard (PROMOTIONAL), another store: heard, no purchase
  const free = ev.period_type === 'TRIAL' || ev.price === 0, back = type === 'CANCELLATION' && (ev.cancel_reason === 'CUSTOMER_SUPPORT' || Number(ev.price) < 0);
  if (type === 'NON_RENEWING_PURCHASE' || type === 'INITIAL_PURCHASE') { if (real && free) return o; const k = real ? 'buyC' : 'buyT'; o[k] = 1; o[k + '_' + statSku(String(ev.product_id || '').split(':')[0])] = 1; } // plus_month:monthly -> plus_month
  else if (real && type === 'RENEWAL' && !free) o.buyRn = 1; else if (real && back) o.buyBk = 1;
  return o;
}
async function rcCount(ev, now) { // -> 'new' | 'again' (this event was counted before); throws when the write fails
  const ref = db.doc('rcev/' + crypto.createHash('sha256').update(String(ev.id), 'utf8').digest('hex').slice(0, 40)), inc = rcFields(ev);
  return db.runTransaction(async tx => { if ((await tx.get(ref)).exists) return 'again';
    tx.set(ref, { at: now, t: String(ev.type || '').slice(0, 40) }); tx.set(statRef(now), statFields(inc, now), { merge: true }); return 'new'; });
}
exports.rcHook = onRequest({ region: 'europe-west1', cors: false, maxInstances: 2, secrets: [RC_HOOK] }, async (req, res) => {
  if (req.method === 'GET') { res.json({ ok: true, hook: 'rc1' }); return; } // opened in a browser: is this function online?
  if (req.method !== 'POST') { res.status(405).json({ error: 'method' }); return; }
  if (!rcAuth(req)) { res.status(401).json({ error: 'auth' }); return; }
  const ev = req.body && typeof req.body === 'object' ? req.body.event : null;
  if (!ev || typeof ev !== 'object' || typeof ev.id !== 'string' || !RC_ID_RX.test(ev.id)) { res.status(400).json({ error: 'event' }); return; }
  try { res.json({ ok: true, n: await rcCount(ev, Date.now()) }); } catch (e) { console.error('rcHook', (e && e.message) || e); res.status(500).json({ error: 'server' }); }
});
// v0.43.3 RCHOOK433 BLOCK END
// Sunday 23:00 Brussels: close every group of the week, write each player's result (rank, prize, promotion).
exports.closeWeek = onSchedule({ schedule: '0 23 * * 0', timeZone: 'Europe/Brussels', region: 'europe-west1' }, async () => {
  const week = isoWeek(new Date()), ev = eventOfWeek(week), groups = await db.collection('groups').where('week', '==', week).get();
  for (const g of groups.docs) {
    const div = g.data().division, di = DIVISIONS.indexOf(div), snap = await db.collection(`groups/${g.id}/scores`).orderBy('score', 'desc').get();
    let rank = 0; for (const d of snap.docs) { rank++; const prize = rankPrize(rank); const promoted = rank <= 5 && di < DIVISIONS.length - 1, degraded = rank >= 46 && di > 0;
      const next = promoted ? DIVISIONS[di + 1] : degraded ? DIVISIONS[di - 1] : div;
      await db.doc(`results/${d.id}`).set({ week, event: ev, rank, division: div, nextDivision: next, prize, fragment: rank <= 10 ? 1 : 0, claimed: false, closed: admin.firestore.FieldValue.serverTimestamp() });
      await db.doc(`players/${d.id}`).set({ division: next }, { merge: true });
    }
    await g.ref.update({ closed: true });
  }
});
// v0.33.2 push332: the tournament notification for browser players who chose "Alle meldingen" (the app plans its own on the phone). Sunday 16:00
// "Het toernooi sluit vanavond" to this week's players, Monday 09:00 "De toernooi-uitslag is er" to last week's; the other two firings do nothing.
exports.pnWeek = onSchedule({ schedule: '0 9,16 * * 0,1', timeZone: 'Europe/Brussels', region: 'europe-west1', secrets: [LIVEDUEL_VAPID] }, async () => { await pnWeekRun(Date.now()); });
Object.defineProperty(exports, '_pn', { value: { pnWeekRun, pnSend, pnFanOut }, enumerable: false }); // for the server checks; not enumerable, so a deploy sees only the functions
