# Location: answers for Play Console

Checked on 30 December 2026 against the merged manifest of a release build made that day, and against Google's pages on
[foreground services](https://support.google.com/googleplay/android-developer/answer/13392821),
[background location](https://support.google.com/googleplay/android-developer/answer/9799150) and
[precise location](https://support.google.com/googleplay/android-developer/answer/17033915).

## What the release manifest has

| Item | In the manifest | What it means |
| --- | --- | --- |
| `ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION` | Yes | See "Precise location" below |
| `FOREGROUND_SERVICE`, `FOREGROUND_SERVICE_LOCATION`, one service of type `location` | Yes | Declare **Location** under foreground services |
| `ACCESS_BACKGROUND_LOCATION` | **No**, by design (ADR-080) | The background location form does not appear. Do not add it |
| `FOREGROUND_SERVICE_MEDIA_PROJECTION` and the `mediaProjection` service, `CAMERA`, `READ_PHONE_STATE` | **No**, removed from every build | Nothing to declare. Agora's library brings them, and `mobile/android/app/src/main/AndroidManifest.xml` takes them out |
| `RECORD_AUDIO`, `MODIFY_AUDIO_SETTINGS`, `BLUETOOTH`, `BLUETOOTH_CONNECT`, `ACCESS_WIFI_STATE` | **No** with voice off. Yes in a build with `GROUPIFY_VOICE=true` | With voice on: the microphone for push-to-talk, Bluetooth for headsets |

After updating Agora or another package, look again in `mobile/build/app/intermediates/merged_manifest/release/`.

## Foreground service declaration

**Foreground service type:** Location

**Use case:** Background location updates: user-initiated location sharing

**What it does**

> Groupify is for motorcycle and bicycle groups. When a rider taps On my way, Start Ride, Join Ride or Share, the app shares their precise location with the riders on that ride, so the group stays together and can find a rider who falls behind or sends an SOS. Phones are in a pocket or holder while riding, so sharing must continue with the screen off. A notification is visible the whole time. Sharing stops when the rider taps Stop, leaves the ride or signs out, or when the ride ends.

Shorter, if it does not fit:

> When a rider taps On my way, Start Ride, Join Ride or Share, Groupify shares their location live with the riders on that ride. Phones are in a pocket while riding, so it continues with the screen off, with a visible notification. It ends with Stop, when the rider leaves, or when the ride ends.

Two details, in case Google asks:

- On my way also shows the rider to the ride's Leaders and Co-leaders.
- On Android 13 and newer, a rider can refuse notifications. Android then shows the running service only in its list of active apps.

**If the task is deferred or interrupted**

> The rider disappears from the group's live map or appears at an old position. The group may leave someone behind, and an SOS may show an outdated location.

**Why precise location**

> Riders travel on the same road, often a few hundred metres apart. Approximate location covers several square kilometres, so it cannot show who is ahead, who has stopped or where someone needs help.

**Why not a one-time location**

> A ride lasts from minutes to hours and the group needs each rider's movement during the whole ride.

## The video, about 35 seconds

Use a real Android phone, a release build and practice accounts.

1. Open a ride. Hold on the words about location above or below the button (3 s).
2. Tap Start Ride or Join Ride. Show the words about location and tap Continue. Accept the location permission (8 s).
3. Show the live map with the other riders (4 s).
4. Press Home, then lock the screen (4 s).
5. Unlock, pull down the notifications and show "Groupify is sharing your location" (5 s).
6. Open Groupify again. The rider has moved on the map (4 s).
7. Tap Stop. The notification goes (4 s).

Upload it to YouTube as unlisted, and check the link in a private window. The words before the permission, in the next section, must be in it.

## The words in the app

Google treats a foreground service that works like background location
[the same way as background location](https://support.google.com/googleplay/android-developer/answer/9799150). So the app has a clear
disclosure **in the app, right before the location permission**. It uses the word "location" and says that it goes on in the background.

It shows right before the phone's own question, with **Continue** and **Not now** (`mobile/lib/widgets/location_disclosure.dart`). The website has the
same words:

> Groupify collects location data to show you to the riders on your ride, even when the app is in the background or your screen is off. Sharing starts only when you tap On my way, I'm here, Start Ride, Join Ride or Share. You can stop at any time, and it ends when the ride ends.

## Precise location, from 27 January 2027

Google's page gives this timeline: the declaration for precise location is available in December 2026, and following the policy is
mandatory on 27 January 2027, with a 60-day extension in Play Console.

- The rules on that page are for apps that target **Android 17 (API 37)**. Groupify's release targets **Android 16 (API 36)**, so I read it as not applying yet.
- The timeline itself says "all apps". **So look in Play Console** under App content. If the declaration is there, fill it in.
- When it applies, choose **Live tracking**. For "why is approximate location or the location button not enough", join the two answers
  above: why precise, and why not one time.

## Backup: background location declaration

**Only if Google asks.** The form appears for apps with `ACCESS_BACKGROUND_LOCATION`, which Groupify does not have. If a reviewer says that
the foreground service counts as background location, answer:

- **Main purpose of the app:** "Groupify keeps motorcycle and bicycle groups together. Riders plan a ride, meet, and see each other live on one map."
- **Feature that uses location in the background:** "Live ride sharing. After a rider taps On my way, Start Ride, Join Ride or Share, the riders on that ride see them on the map until they stop or the ride ends, also while the screen is off."
- **Why it needs the background:** "Riders cannot hold or look at a phone while riding. If sharing stopped with the screen, the group would lose sight of everyone."
- **Why less is not enough:** use "Why precise location" and "Why not a one-time location" above.
- **Video:** the same one. It must show the disclosure in the app and the permission question.
