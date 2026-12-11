// Copies the web game into www/ and appends the native bridge. Run before every `npx cap sync android` (npm run sync does both).
// What goes into the app: index.html (+ bridge.js), manifest.webmanifest, icons/, the music (mp3 only) and the image art (art/*.webp, v0.39).
// v0.39 art-loader: when index.html names art files (art/<name>.webp) every one must be in art/, else exit 1 (a store build without its art
// must not pass silently); index.html naming none and no art/ folder is fine.
// Not copied: sw.js (a service worker is useless inside the app and could serve an old bridge.js from its cache),
// privacy.html (Google Play and the game link to the web address), promo/, store/ and the text files in music/.
// `node copy-www.cjs --check` only lists what would be copied and checks that bridge.js parses; it writes nothing.
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..'), www = path.join(__dirname, 'www'), check = process.argv.includes('--check');
// ios44 native-ios (the iOS app, built from 0.43.0): `node copy-www.cjs --platform=ios` (npm run www:ios / sync:ios / check:ios) fills the same
// www/ for `npx cap sync ios`. On iOS three things differ: the push flag at the top of www/bridge.js keys on ios/App/App/GoogleService-Info.plist,
// DSM_ADMOB_MODE may add the AdMob line after it, and the Firebase SDK files go into www/vendor/ (FIRE-IOS; all below). No --platform (or
// --platform=android) is the Android path exactly as before: the same files, the same bytes, the same lines.
const pfArgs = process.argv.filter(a => a.startsWith('--platform')), PF = pfArgs.length ? pfArgs[0].slice('--platform='.length) : 'android';
if (pfArgs.length > 1 || !/^--platform=(android|ios)$/.test(pfArgs[0] || '--platform=android')) { console.error('copy-www.cjs: use --platform=android or --platform=ios (default android)'); process.exit(1); }
const IOS = PF === 'ios';
if (IOS) console.log('platform: ios');
const files = [], add = (from, to) => files.push([from, to]);
if (!fs.existsSync(path.join(root, 'index.html'))) { console.error('index.html not found in ' + root); process.exit(1); }
for (const f of ['manifest.webmanifest']) if (fs.existsSync(path.join(root, f))) add(f, f);
for (const d of ['icons', 'music', 'art']) { const dir = path.join(root, d); if (!fs.existsSync(dir)) continue; // v0.39: art (webp only)
  for (const f of fs.readdirSync(dir)) { if (d === 'music' && !/\.mp3$/i.test(f)) continue; if (d === 'art' && !/\.webp$/i.test(f)) continue; if (fs.statSync(path.join(dir, f)).isFile()) add(path.join(d, f), path.join(d, f)); } }
// ios44 FIRE-IOS: the iOS app loads the Firebase compat SDK 10.14.1 from www/vendor/firebasejs/10.14.1/ (index.html, block "ios44 FIRE-IOS"),
// never from gstatic. --platform=ios copies the three files and their LICENSE (the Apache License 2.0 text) and stops with exit 1 when one is
// missing or is not the pinned file (tools/ios44/fire-ios/fire-ios.json). Android does not copy them: it loads gstatic as in 0.43.0.
if (IOS) { const VD = path.join('vendor', 'firebasejs', '10.14.1'), PIN = { 'firebase-app-compat.js': '2ac3f051aa8c357f050c18b6a8d57867f59ed85b61949acf21142139581f5cc4',
    'firebase-auth-compat.js': '444be4c9e8bb4d16d2778177bb35fcad0f7b5b3927a81e6095a4978bad324572', 'firebase-database-compat.js': '57285c8b97aec997bf67714a169eee13d4e2bd37acaa03075793c01a9e20e415',
    'LICENSE': 'c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4' };
  for (const [f, h] of Object.entries(PIN)) { const p = path.join(root, VD, f); let got = '';
    try { got = require('crypto').createHash('sha256').update(fs.readFileSync(p)).digest('hex'); } catch (e) { console.error('firebase sdk: ' + path.join(VD, f) + ' is missing (the iOS app needs it in www/)'); process.exit(1); }
    if (got !== h) { console.error('firebase sdk: ' + path.join(VD, f) + ' is not the pinned 10.14.1 file (sha256 ' + got + ')'); process.exit(1); }
    add(path.join(VD, f), path.join(VD, f)); }
  console.log('firebase sdk: the 3 files of 10.14.1 and its LICENSE from vendor/firebasejs/10.14.1 (sha256 pinned)'); }
const bridge = fs.readFileSync(path.join(__dirname, 'bridge.js'), 'utf8');
try { new Function(bridge); } catch (e) { console.error('bridge.js does not parse: ' + e.message); process.exit(1); }
// v0.33.2: app push (FCM) only when Firebase is really in the build. google-services.json in android/app must exist, parse and name this app;
// then www/bridge.js starts with window.FV_FCM_FILE = true. Without it the bridge never calls PushNotifications.register() (that call would
// crash the app natively) and the game simply has no app push (Settings say so).
const gsPath = path.join(__dirname, 'android', 'app', 'google-services.json'); let fcm = false, fcmWhy = 'android/app/google-services.json not found';
try { if (fs.existsSync(gsPath)) { const j = JSON.parse(fs.readFileSync(gsPath, 'utf8')), ok = Array.isArray(j.client) && j.client.some(c => c && c.client_info && c.client_info.android_client_info && c.client_info.android_client_info.package_name === 'com.dontsliceme.app');
  fcm = ok; fcmWhy = ok ? 'google-services.json found (com.dontsliceme.app)' : 'google-services.json has no Android app com.dontsliceme.app'; } } catch (e) { fcm = false; fcmWhy = 'google-services.json does not parse: ' + e.message; }
// ios44 native-ios: on iOS the push token must be an FCM token. AppDelegate.swift (FirebaseMessaging through Swift Package Manager) swaps the APNs
// token for it and hands it to @capacitor/push-notifications. GoogleService-Info.plist is never in git: Codemagic writes it into ios/App/App
// from a secret before this script runs. It must exist and name the iOS app com.dontsliceme.app; then www/bridge.js starts with
// window.FV_FCM_FILE = true, otherwise false (AppDelegate.swift then skips Firebase too, so nothing crashes). DSM_IOS_PUSH=require (the CI
// release build) stops with exit 1 when the file is missing or wrong; DSM_IOS_PUSH=off keeps push OFF. The Android path never reads either.
if (IOS) { const gi = path.join(__dirname, 'ios', 'App', 'App', 'GoogleService-Info.plist'), want = String(process.env.DSM_IOS_PUSH || 'auto').toLowerCase();
  if (!['auto', 'require', 'off'].includes(want)) { console.error('DSM_IOS_PUSH must be auto, require or off'); process.exit(1); }
  let t = ''; try { t = fs.existsSync(gi) ? fs.readFileSync(gi, 'utf8') : ''; } catch (e) { t = ''; }
  const key = k => { const m = t.match(new RegExp('<key>' + k + '</key>\\s*<string>([^<]*)</string>')); return m ? m[1] : ''; };
  const ok = key('BUNDLE_ID') === 'com.dontsliceme.app' && /^\d+:\d+:ios:[0-9a-f]+$/.test(key('GOOGLE_APP_ID')) && /^\d+$/.test(key('GCM_SENDER_ID'));
  fcm = want !== 'off' && ok;
  fcmWhy = want === 'off' ? 'DSM_IOS_PUSH=off' : !t ? 'ios/App/App/GoogleService-Info.plist not found' : ok ? 'GoogleService-Info.plist found (com.dontsliceme.app)' : 'GoogleService-Info.plist does not name the iOS app com.dontsliceme.app';
  if (want === 'require' && !ok) { console.error('app push (FCM): DSM_IOS_PUSH=require, but ' + fcmWhy); process.exit(1); } }
// ios44 native-ios (asked by PLAT-IOS): on iOS, DSM_ADMOB_MODE=test or release adds window.FV_IOS_ADMOB = 'test' / 'release' as the second line
// of www/bridge.js, right after the push flag; PLAT-IOS's bridge then takes Google's iOS test units or the app's own iOS units (tools/ios44/
// plat-ios/README.md, "The config"). Unset or empty: no line, and PLAT-IOS follows ADMOB.testing. Any other value stops with exit 1. Codemagic
// sets it per workflow (ios-smoke test, ios-release release). The Android path never reads it.
let admob = '';
if (IOS) { admob = process.env.DSM_ADMOB_MODE === undefined ? '' : String(process.env.DSM_ADMOB_MODE);
  if (admob !== '' && admob !== 'test' && admob !== 'release') { console.error('DSM_ADMOB_MODE must be test or release (or unset)'); process.exit(1); } }
const bridgeOut = `window.FV_FCM_FILE = ${fcm}; // v0.33.2: written by copy-www.cjs (${fcm ? 'app push ON' : 'app push OFF'})\n`
  + (admob ? `window.FV_IOS_ADMOB = '${admob}'; // ios44 native-ios: written by copy-www.cjs (DSM_ADMOB_MODE=${admob})\n` : '') + bridge;
console.log('app push (FCM): ' + (fcm ? 'ON' : 'OFF') + ' - ' + fcmWhy);
if (IOS) console.log('AdMob units (FV_IOS_ADMOB): ' + (admob ? admob + ' - DSM_ADMOB_MODE=' + admob : 'not set - PLAT-IOS follows ADMOB.testing'));
// v0.33.2 push332 review: the phone's own reminders are inexact (bridge.js schedules them with isExactNotification: false), so the app needs no
// exact-alarm permission. The local-notifications plugin's own manifest declares SCHEDULE_EXACT_ALARM anyway; native/README.md removes it with one
// tools:node="remove" line in android/app/src/main/AndroidManifest.xml (the android folder is not in GitHub). This line says whether that is done.
const amPath = path.join(__dirname, 'android', 'app', 'src', 'main', 'AndroidManifest.xml'); let am = '';
try { am = fs.existsSync(amPath) ? fs.readFileSync(amPath, 'utf8') : ''; } catch (e) { am = ''; }
const amTags = am.match(/<uses-permission\b[^>]*SCHEDULE_EXACT_ALARM[^>]*>/g) || [], amGone = amTags.some(t => /tools:node\s*=\s*["']remove["']/.test(t)), amNs = /xmlns:tools\s*=\s*["']http:\/\/schemas\.android\.com\/tools["']/.test(am);
if (!IOS) console.log('exact alarms (SCHEDULE_EXACT_ALARM): ' + (!am ? 'no android/app/src/main/AndroidManifest.xml yet (do the step in native/README.md once the android folder exists)' : amGone && amNs ? 'removed' : amGone ? 'WARNING - the <manifest> line has no xmlns:tools (see native/README.md)' : 'NOT removed - add the line from native/README.md to android/app/src/main/AndroidManifest.xml'));
// v0.33.3 fix333 C1: android:screenOrientation="portrait" makes Android assume <uses-feature android:name="android.hardware.screen.portrait"> as required, so
// Google Play hides the app from tablets and computers (Chromebooks) that cannot stand upright. One line in android/app/src/main/AndroidManifest.xml
// lifts that filter (native/README.md); the game stays portrait wherever it can. This line says whether it is there; it never stops the sync.
const spTags = am.match(/<uses-feature\b[^>]*android\.hardware\.screen\.portrait[^>]*>/g) || [], spOff = spTags.some(t => /android:required\s*=\s*["']false["']/.test(t));
if (!IOS) console.log('large screens (screen.portrait optional): ' + (!am ? 'no android/app/src/main/AndroidManifest.xml yet (do the step in native/README.md once the android folder exists)' : spOff ? 'ON' : 'OFF - add <uses-feature android:name="android.hardware.screen.portrait" android:required="false" /> to android/app/src/main/AndroidManifest.xml (native/README.md)'));
else console.log('Android manifest checks (exact alarms, large screens): not for --platform=ios');
let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
if (!html.includes('</body>')) { console.error('index.html has no </body>'); process.exit(1); }
{ // v0.39 art-loader: every art file index.html names must be in art/ (exit 1 otherwise); the count and KB of what goes in
  const named = [...new Set((html.match(/\bart\/[a-z0-9][a-z0-9.-]*\.webp\b/g) || []).map(s => s.slice(4)))].sort(), dir = path.join(root, 'art');
  const there = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => /\.webp$/i.test(f) && fs.statSync(path.join(dir, f)).isFile()) : null;
  if (named.length && !there) { console.error('art: the folder art/ is missing, index.html names ' + named.length + ' art files (' + named.join(', ') + ')'); process.exit(1); }
  const miss = named.filter(f => !there.includes(f)); if (miss.length) { console.error('art: missing in art/: ' + miss.join(', ') + ' (index.html names ' + named.length + ' art files)'); process.exit(1); }
  const extra = (there || []).filter(f => !named.includes(f)); if (extra.length) console.log('art: WARNING not named in index.html (copied anyway): ' + extra.join(', '));
  console.log(there && there.length ? 'art: ' + there.length + ' files, ' + Math.round(there.reduce((a, f) => a + fs.statSync(path.join(dir, f)).size, 0) / 1024) + ' KB' : 'art: none'); }
html = html.replace('</body>', '<script src="bridge.js"></script>\n</body>');
const bytes = files.reduce((a, [f]) => a + fs.statSync(path.join(root, f)).size, 0) + html.length + bridgeOut.length;
if (check) { console.log('would copy:', ['index.html (+ bridge.js tag)', 'bridge.js'].concat(files.map(f => f[1])).join(', ')); console.log('about', (bytes / 1048576).toFixed(1), 'MB'); process.exit(0); }
fs.rmSync(www, { recursive: true, force: true }); fs.mkdirSync(www, { recursive: true });
for (const [from, to] of files) { fs.mkdirSync(path.dirname(path.join(www, to)), { recursive: true }); fs.copyFileSync(path.join(root, from), path.join(www, to)); }
fs.writeFileSync(path.join(www, 'index.html'), html); fs.writeFileSync(path.join(www, 'bridge.js'), bridgeOut);
console.log('www ready:', fs.readdirSync(www).join(', '), '(' + (bytes / 1048576).toFixed(1) + ' MB)');
