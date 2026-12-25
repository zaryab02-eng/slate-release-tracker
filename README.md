# Slate: Release Tracker

Internal dashboard for a fictional AI film and music studio to manage upcoming and past song and short-film releases. Built for The Moon Devs Vibe Coder Intern challenge.

## Project progress

Release management, the timeline, cover cropping and browser storage are implemented. Both `npm run lint` and `npm run build` passed locally.

Next steps include testing the release workflow on desktop and mobile, checking keyboard navigation and verifying the deployed app.

## Intended users

Producers and release coordinators who need to see what is coming out, when, and at what stage.

## Features

- Summary hero with a clickable production pipeline (Planning, In Production, Ready, Released)
- Next-release countdown and month-grouped upcoming timeline
- Add, edit and delete releases, with validation and delete confirmation
- Custom cover pictures with drag, zoom and rotate cropping
- Full-screen release viewer with previous/next, arrow keys and swipe
- Search, type and status filters, Upcoming/Past views, date sorting
- Generated cover art when no picture is added
- Data saved in localStorage, with sample data if saved data is invalid

## Tech stack

React, TypeScript, Vite, Tailwind CSS v4, Motion, Radix UI, Lucide, Fontsource

## Project structure

```text
slate-release-tracker/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   └── Header.tsx
│   │   ├── dashboard/
│   │   │   ├── SummaryStats.tsx
│   │   │   ├── NextReleaseCard.tsx
│   │   │   └── ReleaseTimeline.tsx
│   │   ├── releases/
│   │   │   ├── ReleaseFilters.tsx
│   │   │   ├── ReleaseList.tsx
│   │   │   ├── ReleaseCard.tsx
│   │   │   ├── ReleaseViewer.tsx
│   │   │   ├── ReleaseFormDialog.tsx
│   │   │   ├── DeleteReleaseDialog.tsx
│   │   │   ├── ImageCropper.tsx
│   │   │   └── CoverArt.tsx
│   │   └── ui/
│   │       ├── Toast.tsx
│   │       ├── EmptyState.tsx
│   │       └── StatusBadge.tsx
│   ├── data/
│   │   └── seedReleases.ts
│   ├── hooks/
│   │   └── useReleases.ts
│   ├── lib/
│   │   ├── storage.ts
│   │   ├── dates.ts
│   │   └── releaseUtils.ts
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── types.ts
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── .gitignore
└── README.md
```

## Run locally

Requires Node 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Deploy

Import the GitHub repo into Vercel, keep the Vite preset and deploy.

## Limitations

- Local demo only: no login, backend or multi-user sync
- Data and pictures stay in one browser
- Browser storage is limited, so only a limited number of pictures fit
- Pictures are cropped to 4:3 and trimmed slightly in the banner and thumbnails

## AI-assisted development

Code was generated with Claude from my brief and feedback. I set up the project, added the files and directed the UI changes.
