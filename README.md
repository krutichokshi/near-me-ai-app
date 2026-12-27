# Neighbourhood Explorer

A web app that shows what's around you, on a map and in a list. It's at an early stage: see `docs/BACKLOG.md` for what's built and what's next.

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
| `app/page.js` | The home page |
| `app/layout.js` | The frame around every page, including the browser tab title |
| `app/globals.css` | Colours and styles used everywhere |
| `tests/` | Automated tests |
| `docs/PRD.md` | What we're building and why |
| `docs/UI.md` | How it looks and behaves |
| `docs/BACKLOG.md` | Stories, tasks and their status |
| `docs/DECISIONS.md` | What we decided and why |
| `node_modules/`, `.next/` | Created automatically. Don't edit these |

The other files in this folder are settings for Next.js, the tests and the code checker. `AGENTS.md` holds notes from Next.js for AI coding tools.

## Secrets

Keys go in a file called `.env.local`, which Git ignores. There are none yet.
