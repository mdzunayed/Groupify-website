# Groupify website

The public website: Home, Safety, Help, the legal pages and account deletion, in English and Bangla. Astro builds it into plain files that any
static host can serve over HTTPS. It uses no cookies, no analytics and nothing from other sites.

Node 22.23.4 or newer. From `website/`:

```bash
npm ci
npm run dev          # work on it at http://localhost:4321
npm run build        # check the types, then build into dist/
npm run preview      # look at the built site
npm run check-site   # build first: links, requests, cookies, accessibility, widths and large text (needs Google Chrome)
```

## Change a fact

Name, email, domain, dates, store link, voice and notifications are all in `src/config/site.ts`. A value in `[BRACKETS]` is not known yet.

- `voice` and `notifications` add or remove their parts of the pages and the privacy policy. Change `play-console/data-safety.md` with them.
- `dataRulesWork` removes the `[DRAFT]` notes. Set it only when deletion and the storage times work in the released app.
- `banglaReviewed` removes the draft note from the Bangla pages and lets search engines list them.

## Release

A normal build says `noindex` on every page. A release build does not, and it **fails while a placeholder is left**.

```bash
RELEASE=true npm run build                      # Git Bash, macOS, Linux
$env:RELEASE='true'; npm run build              # PowerShell
```

Upload `dist/`. The host has to serve `404.html` for missing pages.

## Where things are

| Folder | What |
| --- | --- |
| `src/pages/` | One file for each page, `bn/` for Bangla |
| `src/content/` | The words of Home, the header and the footer in both languages |
| `src/components/AfterDeletion.astro` | What is deleted and what stays, shown by the privacy policy and the delete page. The Bangla delete page has its own copy |
| `play-console/` | Answers for Google Play Console. Never part of the site |
| `public/fonts/` | Fonts with their licences. `npm run fonts` makes them again |
| `public/share.png` | The picture for shared links. `npm run share-image` makes it again |
