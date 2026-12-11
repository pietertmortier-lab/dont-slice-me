import UIKit
import Capacitor
import FirebaseCore
import FirebaseMessaging

// ios44 native-ios (Don't Slice Me! for iPhone, built from 0.43.0). Capacitor 8.6's own AppDelegate plus app push through Firebase Cloud Messaging.
// - The game's server sends every push through FCM, so it needs an FCM registration token. On iOS, @capacitor/push-notifications only sees the
//   APNs device token. didRegisterForRemoteNotificationsWithDeviceToken hands that token to FirebaseMessaging, fetches the FCM token and posts it
//   (a String) as .capacitorDidRegisterForRemoteNotifications; the plugin then fires 'registration' with the FCM token, as on Android.
// - Firebase starts only when GoogleService-Info.plist is in the app. It is never in git: Codemagic writes it into ios/App/App from a secret and
//   the build phase "Copy GoogleService-Info.plist (when present)" puts it in the app. copy-www.cjs --platform=ios writes
//   window.FV_FCM_FILE = true into www/bridge.js on the same condition, so without the file the game never asks for push and nothing crashes.
// - Info.plist sets FirebaseAppDelegateProxyEnabled = NO: no method swizzling; the APNs token is mapped here by hand (Firebase's documented
//   manual mode) and Capacitor keeps its own notification-center delegate.
@UIApplicationMain
class AppDelegate: UIResponder, UIApplicationDelegate {

    var window: UIWindow?
    private var firebaseReady = false

    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        // Override point for customization after application launch.
        if Bundle.main.path(forResource: "GoogleService-Info", ofType: "plist") != nil {
            FirebaseApp.configure()
            firebaseReady = true
        }
        return true
    }

    func applicationWillResignActive(_ application: UIApplication) {
        // Sent when the application is about to move from active to inactive state. This can occur for certain types of temporary interruptions (such as an incoming phone call or SMS message) or when the user quits the application and it begins the transition to the background state.
        // Use this method to pause ongoing tasks, disable timers, and invalidate graphics rendering callbacks. Games should use this method to pause the game.
    }

    func applicationDidEnterBackground(_ application: UIApplication) {
        // Use this method to release shared resources, save user data, invalidate timers, and store enough application state information to restore your application to its current state in case it is terminated later.
        // If your application supports background execution, this method is called instead of applicationWillTerminate: when the user quits.
    }

    func applicationWillEnterForeground(_ application: UIApplication) {
        // Called as part of the transition from the background to the active state; here you can undo many of the changes made on entering the background.
    }

    func applicationDidBecomeActive(_ application: UIApplication) {
        // Restart any tasks that were paused (or not yet started) while the application was inactive. If the application was previously in the background, optionally refresh the user interface.
    }

    func applicationWillTerminate(_ application: UIApplication) {
        // Called when the application is about to terminate. Save data if appropriate. See also applicationDidEnterBackground:.
    }

    func application(_ application: UIApplication, didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data) {
        guard firebaseReady else {
            // Never hand the raw APNs token to the game: the server would store it as an FCM token and every push would fail silently.
            postPushRegistrationError(PushSetupError.noFirebase)
            return
        }
        Messaging.messaging().apnsToken = deviceToken
        Messaging.messaging().token { token, error in
            if let error = error {
                postPushRegistrationError(error)
            } else if let token = token, !token.isEmpty {
                postPushRegistrationToken(token)
            } else {
                postPushRegistrationError(PushSetupError.noToken)
            }
        }
    }

    func application(_ application: UIApplication, didFailToRegisterForRemoteNotificationsWithError error: Error) {
        postPushRegistrationError(error)
    }

    func application(_ application: UIApplication,
                     configurationForConnecting connectingSceneSession: UISceneSession,
                     options: UIScene.ConnectionOptions) -> UISceneConfiguration {
        let config = UISceneConfiguration(name: "Default Configuration",
                                          sessionRole: connectingSceneSession.role)
        config.delegateClass = SceneDelegate.self
        return config
    }
}

// Free functions (no actor isolation): FirebaseMessaging may call its completion on any thread; the posts go to the main thread.
private func postPushRegistrationToken(_ token: String) {
    DispatchQueue.main.async {
        NotificationCenter.default.post(name: .capacitorDidRegisterForRemoteNotifications, object: token)
    }
}

private func postPushRegistrationError(_ error: Error) {
    DispatchQueue.main.async {
        NotificationCenter.default.post(name: .capacitorDidFailToRegisterForRemoteNotifications, object: error)
    }
}

enum PushSetupError: Error, LocalizedError {
    case noFirebase
    case noToken

    var errorDescription: String? {
        switch self {
        case .noFirebase:
            return "Firebase is not in this build (no GoogleService-Info.plist)"
        case .noToken:
            return "Firebase Messaging returned no FCM token"
        }
    }
}
