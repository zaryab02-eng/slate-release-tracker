# Slate: Project Status

## Requirements

Release Tracker for The Moon Devs Vibe Coder Intern challenge (about 3-4 hours, AI tools allowed). Fictional data, no login, no backend, free tools only. Not a production multi-user system.

Submission: public GitHub repo, short README, live link or 1-2 minute desktop/mobile demo, 3-5 lines in my own words, tools used.

## Stack and dependencies

React, TypeScript, Vite, Tailwind CSS v4 (`@tailwindcss/vite`), `motion`, `lucide-react`, `@radix-ui/react-dialog`, `@radix-ui/react-alert-dialog`, Fontsource (Newsreader, Instrument Sans)

## File responsibilities (under `src/`)

| File                                       | Purpose                                         |
| ------------------------------------------ | ----------------------------------------------- |
| `App.tsx`                                  | Layout, filter, viewer and dialog state, toasts |
| `types.ts`                                 | Release types and statuses                      |
| `hooks/useReleases.ts`                     | Add, edit, delete and persist                   |
| `lib/storage.ts`                           | localStorage load, validation, save             |
| `lib/dates.ts`                             | Date parsing, countdown, formatting             |
| `lib/releaseUtils.ts`                      | Search, filters, sorting, upcoming rule         |
| `data/seedReleases.ts`                     | Six samples dated relative to today             |
| `components/layout/Header.tsx`             | Brand and "New release" button                  |
| `components/dashboard/SummaryStats.tsx`    | Stage counts, proportion bars and filters            |
| `components/dashboard/NextReleaseCard.tsx` | Countdown banner                                |
| `components/dashboard/ReleaseTimeline.tsx` | Expandable, date-ordered schedule                      |
| `components/releases/ReleaseViewer.tsx`    | Enlarged view with navigation                   |
| `components/releases/ImageCropper.tsx`     | Drag, zoom, rotate and crop                     |
| `components/releases/CoverArt.tsx`         | Upload, sample cover or SVG fallback               |
| `components/releases/` (others)            | Filters, catalogue rows, form and confirmation    |
| `components/ui/`                           | Shared status colours, badge, empty state, toast                |
| `index.css`                                | Colour and font tokens, shared classes          |

## Data and storage

`Release { id, title, type, date (YYYY-MM-DD), status, notes, image? }`

- Types: Song, Short Film
- Statuses: Planning, In Production, Ready, Released
- `image`: 960x720 JPEG data URL
- Key: `slate.releases.v1`. Missing data loads samples. Invalid data loads samples, shows a message and overwrites the saved value.

## Dashboard and catalogue

- The next-release banner shows a countdown or “Today”. The schedule sits beside it on desktop and expands below it on phones. Both open the release viewer.
- The stage strip measures 42 px high on desktop and 46 px on phones at the tested widths. All four counts stay in one row. Phones shorten “In Production” to “Production”.
- Each bar shows the stage’s share of all releases. Selecting a stage narrows the current results without changing the totals. Selecting it again clears that stage.
- Compact rows show artwork, title, date and status. Desktop rows also show notes and action buttons. On phones, open a row to edit or delete.
- The interface uses Newsreader headings, Instrument Sans controls, charcoal surfaces and champagne accents. Motion respects the system’s reduced-motion preference.
- The Slate mark appears in the header and favicon. Five WebP covers in `public/covers/` supply sample artwork. Uploaded images take priority, and other releases use an SVG fallback.

## Known limitations

- Data and pictures stay in one browser with no sync
- Browser storage is small, so many pictures can fill it
- A failed save is reported after add or edit, not after delete
- Countdown does not refresh at midnight until the page updates
- "Upcoming" view includes Released items dated today or later; the banner and schedule exclude them
- Pictures are trimmed slightly in the banner and thumbnails
- Readjusting a saved picture can't zoom back out
- Editing a title can change the SVG fallback
- Focus may not return to the opening button after a dialog closes (needs checking)

## Verification

- [x] Local lint and production build passed.
- [x] Chromium showed no horizontal page overflow with filters open or closed at 320, 360, 390, 640, 768 and 1366 px.
- [x] The slimmer stage strip fit at 320, 390, 640 and 1366 px. All four filters returned the expected sample counts and could be cleared.
- [x] Searched by title, opened the viewer from the schedule and catalogue, closed it with Escape and opened the new-release form.
- [ ] Create, edit, cancel and delete a release. Check required title and date validation.
- [ ] Check type filters, date views, sorting, countdown boundaries and overdue labels.
- [ ] Test viewer arrows, touch swipes, keyboard navigation and focus after closing dialogs.
- [ ] Upload, crop, adjust and remove a cover. Check persistence after refresh and recovery from invalid saved data.

## Submission

The [public repository](https://github.com/zaryab02-eng/slate-release-tracker) is on `main`. Finish the remaining checks and publish the redesigned files with their cover assets. Verify a deployed link in a logged-out browser or record a 1–2 minute desktop and mobile demo. Include a short personal submission note and the tools used.
