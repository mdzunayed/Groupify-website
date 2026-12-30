# Store checklist

Checked on 30 December 2026. The location text was changed on 31 December 2026 (ADR-091). **Use it together with the app that has the same words.**

| Item | Advice |
| --- | --- |
| Privacy policy URL | `https://[DOMAIN]/privacy/`. Google requires it in the app too: it is on sign-up and in Settings when the build has `GROUPIFY_SITE_URL` |
| Account deletion URL | `https://[DOMAIN]/delete-account/`. Works in the app and by email. The server needs its maintenance process |
| Name | The developer name in the listing must be the name on the privacy policy, letter for letter |
| Ads | **No** |
| Test login for reviewers | Under App access, give a username and password that always work. There is no login code. Put the account in a community with a live ride and practice riders, so that a reviewer can see the map and location sharing |
| Target age | **18 and over** only. Creating an account needs a tick at "I am 18 or older" |
| Content rating | Say Yes to "users can interact", "users can share content" and "shares the user's location with other users" |
| User content | The app has reporting of messages and people, blocking, and terms to accept before a rider writes anything. **Somebody must read the reports every day**: `npm run support -- reports`. Google's rule: [User-generated content](https://support.google.com/googleplay/android-developer/answer/9876937) |
| Store description | Must contain the location text below. The website's Home page has the same words |
| Closed test | A personal developer account made after 13 November 2023 needs **at least 12 testers who stay opted in for 14 days in a row** before you can apply for production. Invite about 20, because a tester who leaves does not count |
| Target Android version | New apps must target Android 16 (API 36) or newer since 31 August 2026. The release targets 36, so this is fine |
| Signing | Make the upload key first and keep a safe copy: `mobile/README.md`, "Release for Google Play". The build refuses to make a bundle without it |
| Extra permissions | Done. See `location-justification.md` |
| What's new | The privacy policy promises that a change in how data is used is also in the update notes. Only when somebody has an older version. See "Draft update notes" below |

## Draft store text

Short description, 63 of 80 characters:

> Plan group rides, meet up and see every rider live on one map.

Full description:

> Ride as one group.
>
> Groupify is for motorcycle and bicycle groups, starting in Bangladesh. Plan the ride, meet up, and see every rider live on one map.
>
> PLAN
> Choose a meeting point, the stops, the destination and the times. Everyone in your community sees the ride.
>
> GATHER
> Tap On my way and the riders who are going see you coming. Tap I'm here when you arrive.
>
> RIDE
> See who is ahead and who has stopped, on a map for day and night. Chat with the ride, and save the map for places without signal.
>
> SOS
> Alert the riders on your ride. Groupify is not an emergency service. SOS alerts riders on your ride through the app and may not arrive without signal. In an emergency in Bangladesh, call 999.
>
> YOUR LOCATION ON A RIDE
> Groupify collects location data to show you to the riders on your ride, even when the app is in the background or your screen is off. Sharing starts only when you tap On my way, I'm here, Start Ride or Join Ride. It ends when you leave the ride or the ride ends.

## Draft update notes

Only if testers already have an older version. 388 of 500 characters:

> Everyone on a ride can now see each other on the map, from On my way until the ride ends. There is no Share and no Stop button any more.
> • Going on a ride needs your phone's precise location. The rest of Groupify works without it.
> • After On my way, your group sees you from the spot where you tap.
> • To go off the map, leave the ride.
> • The privacy policy says how your location is used.
