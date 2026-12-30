# Location: answers for Play Console

Changed on 31 December 2026 for the app in which location is required for a ride and nothing says Share or Stop (ADR-091). **Use it together with
that app, not with an older one.** The manifest did not change. Checked on 30 December 2026 against the merged manifest of a release build made
that day, and against Google's pages on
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

> Groupify is for motorcycle and bicycle groups. When a rider taps On my way, I'm here, Start Ride or Join Ride, the app shares their precise location with the riders on that ride, so the group stays together and can find a rider who falls behind or sends an SOS. Phones are in a pocket or holder while riding, so sharing must continue with the screen off. A notification is visible the whole time. Sharing ends when the rider leaves the ride or signs out, or when the ride ends.

Shorter, if it does not fit:

> When a rider taps On my way, I'm here, Start Ride or Join Ride, Groupify shares their location live with the riders on that ride. Phones are in a pocket while riding, so it continues with the screen off, with a visible notification. It ends when the rider leaves the ride or the ride ends.

Details, in case Google asks:

- Before the start, the riders who are going and the ride's Leaders and Co-leaders see the rider, from On my way or I'm here.
- Location is required for a ride. A rider who refuses can use the rest of Groupify.
- The rider ends it in the app: the menu on the live map, **Leave ride**, and one confirmation. Before the start: **I'm not on my way** or **Can't
  make it**.
- A rider who forgets a ride is taken off it by their phone after 4 hours in one place, or 24 hours after sharing began on it.
- On Android 13 and newer, a rider can refuse notifications. Android then shows the running service only in its list of active apps.

**If the task is deferred or interrupted**

> The rider disappears from the group's live map or appears at an old position. The group may leave someone behind, and an SOS may show an outdated location.

**Why precise location**

> Riders travel on the same road, often a few hundred metres apart. Approximate location covers several square kilometres, so it cannot show who is ahead, who has stopped or where someone needs help.

**Why not a one-time location**

> A ride lasts from minutes to hours and the group needs each rider's movement during the whole ride.

## The video, about 35 seconds

Use a real Android phone, a release build and practice accounts.

1. Open a ride that is live. Hold on the words about location under Join Ride (3 s).
2. Tap Join Ride. Show the words about location, tap Allow location and accept the location permission, precise and while using the app (8 s).
3. Show the live map with the other riders (4 s).
4. Press Home, then lock the screen (4 s).
5. Unlock, pull down the notifications and show "Groupify is sharing your location" (5 s).
6. Open Groupify again. The rider has moved on the map (4 s).
7. Open the menu, tap Leave ride and confirm. The notification goes (5 s).

For step 2 the account must not have allowed the location before: install the app fresh, sign in, and tap Not now on "Your group needs to see you".

Upload it to YouTube as unlisted, and check the link in a private window. The words before the permission, in the next section, must be in it.

## The words in the app

Google treats a foreground service that works like background location
[the same way as background location](https://support.google.com/googleplay/android-developer/answer/9799150). So the app has a clear
disclosure **in the app, right before the location permission**. It uses the word "location" and says that it goes on in the background.

It shows right before the phone's own question, with **Allow location** and **Not now** (`mobile/lib/widgets/location_disclosure.dart`): once after the
first sign-in, and again when a rider without a location taps one of the four buttons. The website and the store text have the same words, and
`mobile/test/location_words_test.dart` compares them:

> Groupify collects location data to show you to the riders on your ride, even when the app is in the background or your screen is off. Sharing starts only when you tap On my way, I'm here, Start Ride or Join Ride. It ends when you leave the ride or the ride ends.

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
- **Feature that uses location in the background:** "Live ride sharing. After a rider taps On my way, I'm here, Start Ride or Join Ride, the riders on that ride see them on the map until they leave the ride or it ends, also while the screen is off."
- **Why it needs the background:** "Riders cannot hold or look at a phone while riding. If sharing stopped with the screen, the group would lose sight of everyone."
- **Why less is not enough:** use "Why precise location" and "Why not a one-time location" above.
- **Video:** the same one. It must show the disclosure in the app and the permission question.
