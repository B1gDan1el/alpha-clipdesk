# Alpha ClipDesk

A short-form content operations tool for creators and video editors.

ClipDesk turns a daily posting routine into one clear workflow: queue clips
for each account and time slot, build captions from a reusable style, run the
engagement checklist after every drop, and track what performed.

Built by Daniel Odametey as a hands-on React, TypeScript and Node/Express
project, using a real three-post-a-day creator routine as the first use case.

## Status

Starter v0 — React + TypeScript UI with demo data:

- Today's posting queue (1:00 AM, 1:00 PM and 11:30 PM slots)
- Caption builder with descriptive paragraph, copyright disclaimer and five hashtags
- Interactive post-drop engagement checklist
- Build roadmap on the home screen

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## MVP roadmap

1. **Week 1 — React UI**
   Components and props, forms, add/edit clip flow, queue states, checklist,
   local persistence and responsive polish.
2. **Week 2 — API and database**
   Node/Express REST API, authentication, users, accounts, clips, captions,
   checklist runs and saved performance entries.
3. **Week 3 — Analytics and launch**
   Performance charts by account, time slot and theme; public seeded demo;
   deployment; screenshots and a portfolio-ready README.

## Later

- Client review and approval links for video editors
- Comment bank by theme (debate, advancement, emotional scene, character moment)
- CSV import for performance numbers
- Payments for editor client work
- Platform integrations only where official APIs and account rules allow them

## Design notes

- Black video-header treatment with white title text, matching the creator's
  existing profile style.
- Public demo first: visitors should see seeded value before any login wall.
- Honest skill claims: React, TypeScript and Node move from "currently
  learning" to claimed skills only as working features ship.
