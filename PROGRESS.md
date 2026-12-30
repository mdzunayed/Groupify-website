# Website progress

Branch `feature/website`, from `feature/helmet-logo`; follow-up on `feature/release-fixes`. Nothing is pushed or published.

| Step | State |
| --- | --- |
| 1. Project, settings, tokens, header, footer, Home | Done |
| 2. Privacy, Delete account, Terms, Community rules | Done |
| 3. Play Console files | Done |
| 4. Safety, Help, 404 | Done |
| 5. Bangla | Done |
| Final checks | Done |

## Decisions

- On 2026-12-30 the owner accepted the defaults for every open question and asked for all steps without stopping after Home.
- The kit is in `design/groupify-website-kit/website-kit/`. The files the site uses are copied into `website/`, so the site does not need the kit.
- The pictures of the gathering, the way and the live ride are new since 2026-12-31: no Share, no Stop and no talk button. `01-home.png` and `09-home-dark.png` still show the PTT tile, which a release without voice no longer has. Take new ones before publishing. The text does not name push-to-talk until `voice` is on.
- On 2026-12-31 the pages, Home and `play-console/` got the owner's new words about location (ADR-091): required for a ride, no Share or Stop, seen from the tap on On my way. **Publish them only together with the app that has the same words.** `mobile/test/location_words_test.dart` compares them.
- Dark theme colours come from `mobile/lib/theme.dart`.
- The Bangla pages are my draft. `banglaReviewed` stays false until the owner has read them.
- `npm audit` lists `svgo` and what it uses. Astro runs it only while building, and only on our own files. The offered fix goes back to Astro 5, so it is left.

## Final checks, 2026-12-30

- `npm run check-site`: no problems on 12 pages, in the draft and in a copy with every placeholder filled in and voice, notifications and Bangla switched on.
- `RELEASE=true` fails now and names each placeholder. It passed in the filled-in copy.
- Lighthouse with phone settings, on the filled-in copy: 100 in all four categories on the nine pages tried. Bangla Safety and Bangla Delete account were not measured.
- No change in `mobile/` or `backend/`. Flutter: analyze clean, 790 tests pass. Backend unit checks: only the two that stop the server with SIGTERM fail, as always on Windows. The Docker integration checks were not run.
- Not done: a person listening with a screen reader, and a look on a real phone.

## Fix in the app

Found on 2026-12-30 and fixed the same day on `feature/release-fixes` (ADR-089, ADR-090):

1. Sign-in: username and password alone in the release, as the owner chose. The fixed code stays for development.
2. Account deletion shows in every build. Erasure and the deletion of old data run in production, planned rides included.
3. Reporting of messages and riders, and blocking.
4. Terms, age line and links in the app.
5. The words before the location permission name the background and a dark screen.
6. Upload key instead of the debug key. The owner still has to make it.
7. Agora's camera, phone state and screen sharing parts are gone, and a release without voice has no microphone or Bluetooth.
8. No talk button without voice.
9. Agora's media encryption is on. Not tried with a real Agora project.
10. Change password, support reset, leave a community, delete a planned ride, remove an own message.

**`dataRulesWork` stays false** until the public server runs with both processes and a test account was really erased there.

Still open: hosting and domain, the values in [square brackets], the lawyer, somebody who reads the reports, and the owner's check of the
Bangla pages.
