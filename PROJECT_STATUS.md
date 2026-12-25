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
| `components/dashboard/SummaryStats.tsx`    | Hero, fanned covers, pipeline filter            |
| `components/dashboard/NextReleaseCard.tsx` | Countdown banner                                |
| `components/dashboard/ReleaseTimeline.tsx` | Upcoming releases by month                      |
| `components/releases/ReleaseViewer.tsx`    | Enlarged view with navigation                   |
| `components/releases/ImageCropper.tsx`     | Drag, zoom, rotate and crop                     |
| `components/releases/CoverArt.tsx`         | Uploaded picture or generated art               |
| `components/releases/` (others)            | Filters, list, card, form and delete dialogs    |
| `components/ui/`                           | Status badge, empty state, toast                |
| `index.css`                                | Colour and font tokens, shared classes          |

## Data and storage

`Release { id, title, type, date (YYYY-MM-DD), status, notes, image? }`

- Types: Song, Short Film
- Statuses: Planning, In Production, Ready, Released
- `image`: 960x720 JPEG data URL
- Key: `slate.releases.v1`. Missing data loads samples. Invalid data loads samples, shows a message and overwrites the saved value.

## Design decisions

- Deep ink background with one amber accent
- Newsreader for headings, Instrument Sans for the interface
- Pipeline counts double as status filters
- Three cards per row on desktop, two on tablet, one on mobile
- Smaller base font size on desktop to reduce visual weight
- Month-grouped timeline instead of a calendar grid
- Edit and delete always visible for touch screens

## Completed (code written)

Summary hero and pipeline, countdown, timeline, add/edit/delete with confirmation, validation, search, filters, sorting, persistence, release viewer, picture upload and cropping, empty states, toasts

## Pending

- Run `npm run build` and the test checklist
- Replace the default favicon
- GitHub push, Vercel deployment, demo, submission note

## Known limitations

- Data and pictures stay in one browser with no sync
- Browser storage is small, so many pictures can fill it
- A failed save is reported after add or edit, not after delete
- The countdown shows "0 days" on release day
- Countdown does not refresh at midnight until the page updates
- "Upcoming" view includes Released items dated today or later; the summary does not
- Pictures are trimmed slightly in the banner and thumbnails
- Readjusting a saved picture can't zoom back out
- Editing a title changes generated cover art
- Focus may not return to the opening button after a dialog closes (needs checking)

## Test checklist (none confirmed yet)

- [ ] `npm run build`
- [ ] Add, edit, delete and cancel
- [ ] Empty title and missing date show errors
- [ ] Search, filters, pipeline filter, sorting
- [ ] Countdown and overdue label
- [ ] Viewer: arrows, swipe, edit, delete, close
- [ ] Picture: upload, drag, zoom, rotate, adjust, remove
- [ ] Data and pictures survive refresh
- [ ] Invalid localStorage value recovers
- [ ] Mobile layout at 360px
- [ ] Keyboard-only use and focus

## Next actions

1. Run the build and checklist, then fix errors.
2. Update this file and the README with results.
3. Deploy and test the live link in a logged-out browser.
