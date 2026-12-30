# Data safety form

Answers for Play Console > App content > Data safety, in the order of the form. Checked on 30 December 2026 against the code on
`feature/release-fixes` and the merged manifest of a release build made that day. The location rows were changed on 31 December 2026 for the app
in which location is required for a ride (ADR-091, `feature/location-required`). **Use them together with that app, not with an older one.** Google's page: [Data safety](https://support.google.com/googleplay/android-developer/answer/10787469).

**Do not submit this yet.** Decide the points at the end first, and put the server online. If login codes by SMS or email come later, or voice or notifications
are switched on, change this file, `src/config/site.ts` and the privacy policy together.

## 1. Data collection and security

| Question | Answer | Why |
| --- | --- | --- |
| Does your app collect or share any of the required user data types? | **Yes** | See the table below |
| Is all of the user data collected by your app encrypted in transit? | **Yes, with voice off**, once the release server runs on HTTPS | A release build refuses an address that is not HTTPS (`mobile/lib/config.dart`), and the live connection then uses WSS (`mobile/lib/live/ride_signals.dart`). Geoapify and OpenFreeMap are called over HTTPS. With voice on it is encrypted too, see decision 4. |
| Which methods of account creation does your app support? | **Username and password** | ADR-089, `backend/src/identity/development-identity.service.ts` |
| Delete account URL | `https://[DOMAIN]/delete-account/` | Works in the release app. The server must run `npm run account:maintenance`, or nothing is erased |
| Can users ask for some data to be deleted without deleting the account? | **Yes**, same address, section "Delete only some data" | Riders remove chat messages, their picture and routes themselves. For the rest you run `npm run support -- delete-positions` or `remove-messages` when an email comes |

## 2. Data types

"Memory only" is Google's *processed ephemerally*. Rows with "voice" or "notifications" count only when that switch is on. Both are off now.

| Data type | Collected | Shared | Memory only | Required or optional | Purposes | Proof in the code |
| --- | --- | --- | --- | --- | --- | --- |
| **Location:** Approximate location | Yes | **Yes** (Geoapify, decision 1) | No | **Required** | App functionality | Android gives it together with the precise one, and a ride needs that. Map searches send the middle of the map: `mobile/lib/widgets/place_search.dart` |
| **Location:** Precise location | Yes | **Yes** (Geoapify, decision 1) | No. Saved for 30 days. Positions from before the ride starts are memory only | **Required** | App functionality | `mobile/lib/live/location_ready.dart`, `backend/src/tracking/location-sample.service.ts`, `backend/src/realtime/live-positions.service.ts`, `mobile/lib/live/on_the_way.dart`, `mobile/lib/api/road_router.dart` |
| **Personal info:** Name | Yes | No | No | Required | App functionality, Account management | `development-identity.service.ts` (`displayName`), `backend/src/profiles/profile-text.service.ts` |
| **Personal info:** Email address | **No** today | No | – | – | – | Changes to Yes if login codes go by email |
| **Personal info:** User IDs (username, account id) | Yes | No | No | Required | App functionality, Account management, Fraud prevention, security and compliance | `development-identity.service.ts` |
| **Personal info:** Phone number | **No** today | No | – | – | – | Changes to Yes if login codes go by SMS |
| **Personal info:** Other info (rider type, vehicle description) | Yes | No | No | Optional | App functionality | `profile-text.service.ts` |
| **Messages:** Other in-app messages (ride chat) | Yes | No | No | Optional | App functionality | `backend/src/chat/ride-chat.service.ts`, and the copy in a report: `backend/src/safety/` |
| **Photos and videos:** Photos (profile picture) | Yes | No | No | Optional | App functionality | `backend/src/profiles/profile-photo.service.ts` |
| **Audio files:** Voice or sound recordings | Only with voice. Then Yes | No (decision 3) | Yes. Sent live, not recorded | Optional | App functionality | `mobile/lib/live/voice_agora.dart` |
| **App activity:** In-app search history (place search) | Yes | **Yes** (Geoapify, decision 1) | No. Geoapify keeps requests, normally up to 24 hours | Optional | App functionality | `place_search.dart` |
| **App activity:** Other user-generated content (communities, rides, routes, reports) | Yes | **Yes**, route stops go to Geoapify (decision 1) | No | Optional | App functionality | `backend/src/rides/ride-route.service.ts`, `road_router.dart` |
| **App activity:** Other actions (rides joined, arrival, distance, SOS, blocked riders, accepted terms) | Yes | No | No | Optional | App functionality | `backend/src/rides/ride-arrival.service.ts`, `ride-distance.ts`, `ride-emergency-ledger.service.ts` |
| **App info and performance:** Diagnostics | Only with voice. Then Yes, by Agora | No (decision 3) | No | Optional | App functionality | Agora's privacy policy lists device details, signal strength and usage data |
| **Device or other IDs** | Only with notifications. Then Yes | No (decision 3) | No | Optional | App functionality | `backend/src/push/push-devices.service.ts`. Firebase also makes an installation ID |

**Everything else is No:** address, race and ethnicity, political or religious beliefs, sexual orientation, financial info, health and
fitness, emails, SMS, videos, music, other audio, files, calendar, contacts, app interactions, installed apps, web history, crash logs,
other performance data. There is no analytics, advertising or crash reporting package in `mobile/pubspec.yaml`, and the merged manifest
has no advertising ID permission.

**Why location is Required.** Google asks for Required when the main function of the app needs the data. Groupify's is that a group sees each
other on one map during a ride. On my way, I'm here, Start Ride and Join Ride work only with precise location on, and a rider who is on a ride
cannot turn it off without leaving the group's sight. Riders who refuse can still use communities, plans, routes and their profile.

Everyone's group sees data such as names, chat and live location. Google does not call that sharing when the user starts it and expects it.

## 3. Decisions for you

1. **Geoapify.** Its [data processing agreement](https://www.geoapify.com/data-processing-agreement/) exists. If you accept it, Geoapify
   works on your instructions, and "Shared" can become No in the four rows above. Until then, leave them at Yes. The agreement promises
   processing only in the EU for `api-eu.geoapify.com`; the app uses `api.geoapify.com`.
2. **OpenFreeMap.** It says that it has [no data processing agreement](https://openfreemap.org/privacy/) and decides for itself how it uses
   its logs. It receives which map areas a phone opens, and on a live ride these are around the rider. The table already says Yes for
   approximate location, so nothing changes now. If you accept Geoapify's agreement, I still recommend Yes for approximate location because of this.
3. **Hosting, Firebase and Agora.** "Shared: No" is right only when you have accepted their data processing terms. Do that before switching them on.
4. **Voice and encryption.** The app switches on Agora's media encryption (AES-128-GCM) before it joins, and does not join without the
   key (`mobile/lib/live/voice_agora.dart`). So "encrypted in transit" stays Yes with voice on. The server makes the key and Agora issues the
   app certificate it comes from, so this is not end-to-end encryption against Agora; do not call it that. **It has not been tried with a real
   Agora project.** Do that on two phones before voice goes into a release. I found no Agora page with ready answers for this form.
