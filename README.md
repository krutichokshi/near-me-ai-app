# Neighbourhood Explorer

A web app that helps you see whether life works from an address: how far jobs, childcare and everything else you need would be. It's at an early stage: see `docs/BACKLOG.md` for what's built and what's next.

## Start and stop

You need [Node.js](https://nodejs.org) 24 or newer. In a terminal, from this folder:

| To | Run |
|---|---|
| Install packages (first time only) | `npm install` |
| Start the app | `npm run dev`, then open http://localhost:3000 |
| Stop the app | Press `Ctrl+C` in the same terminal |
| Run the tests | `npm test` |
| Check the code for common mistakes | `npm run lint` |

While the app is running, saved changes appear in the browser without a restart.

## What's in each folder

| Path | What it's for |
|---|---|
| `app/page.js` | The Home screen. Each other screen has its own folder, such as `app/jobs` |
| `app/exampleData.js` | The made-up results and the list of categories |
| `app/Choices.js` | Remembers the address and choices between screens |
| `app/layout.js` | The frame around every page, including the browser tab title |
| `app/globals.css` | Colours and styles used everywhere |
| `tests/` | Automated tests |
| `scripts/`, `.githooks/` | The check that keeps keys out of commits |
| `docs/PRODUCT.md` | What we're building, for whom, and the rules. Start here |
| `docs/SCREENS.md` | Every screen, its file and where it leads |
| `docs/stories/` | How each story will be built, agreed before coding |
| `docs/BACKLOG.md` | Stories, tasks and their status |
| `docs/DECISIONS.md` | What we decided and why |
| `docs/PRD.md`, `docs/UI.md` | The earlier plan, kept for history |
| `node_modules/`, `.next/` | Created automatically. Don't edit these |

The other files in this folder are settings for Next.js, the tests and the code checker. `AGENTS.md` holds notes from Next.js for AI coding tools, and `CLAUDE.md` tells Claude to read the product brief first.

## Secrets

This repository is public, so keys must never be committed.

- Put keys in a file called `.env.local`. Git ignores it. There are none yet.
- In code, read them with `process.env.NAME`, and only in code that runs on the server.
- Never start a secret's name with `NEXT_PUBLIC_`. Next.js sends those values to the browser.
- A check runs before every commit and stops it if it finds something that looks like a key. `npm install` turns the check on.
- If a key is ever uploaded, delete it with the company that issued it and create a new one. Removing it from the code isn't enough.
