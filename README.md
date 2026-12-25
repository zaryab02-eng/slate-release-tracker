# Slate · Release Tracker

Slate helps producers and release coordinators track songs and short films for a fictional AI studio. Built for The Moon Devs Vibe Coder Intern challenge, it opens with six sample releases and runs entirely in the browser.

## Using Slate

- **See what’s next.** Open the countdown banner to inspect the next release. On phones, tap **Coming up** to expand the schedule.
- **Filter by production stage.** The slim dashboard shows totals for Planning, In Production, Ready and Released. Select a stage to filter the catalogue. Select it again to clear the filter.
- **Find a release.** Search by title, filter by type, switch between All, Upcoming and Past, or reverse the date order. The stage totals always describe the whole catalogue.
- **Manage releases.** Choose **New release** to add a song or film. Tap a compact row to view notes, edit details or delete with confirmation. Desktop rows also have edit and delete shortcuts.
- **Browse artwork.** Use arrow keys or swipe in the viewer. Upload a cover and drag, zoom or rotate it before saving a 4:3 crop. Sample artwork or generated graphics fill in when no image is uploaded.

## Run locally

Use Node.js 20.19+ on the 20.x line, or 22.12+.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. To check and preview a production build, run the following commands.

```bash
npm run lint
npm run build
npm run preview
```

For Vercel, import the repository with the Vite preset. The build command is `npm run build` and the output directory is `dist`.

## Storage and limits

Releases and uploaded covers live in `localStorage` for the current browser and site. There are no accounts, server backups or cross-device sync. Clearing site data removes edits. Large image collections can exhaust browser storage.

## Development

Built with React, TypeScript, Vite, Tailwind CSS v4, Motion, Radix UI, Lucide and Fontsource. See [Project status](PROJECT_STATUS.md) for the file map, design decisions, test results and remaining work.

I set up the project and directed the design. Claude helped generate the initial code. Codex helped refine the responsive interface and run browser checks. OpenAI image generation supplied sample cover artwork.
