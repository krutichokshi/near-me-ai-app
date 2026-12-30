# Decisions

What we chose, why, and what we turned down. Newest first. To change a decision, add a new entry and mark the old one "Replaced".

| Date | Decision | Why | Turned down |
|---|---|---|---|
| 2026-12-30 | Write a plan for each story, split into frontend and backend, before building it | We agree on how it works before any code | Planning while building |
| 2026-12-30 | Make jobs real first | It's the product owner's first priority | Childcare first, which has easier data |
| 2026-12-30 | Follow [PRODUCT.md](PRODUCT.md), and keep the old PRD and UI notes only for history | It asks one clear question: "Does life work from this address?" | Updating the old PRD and UI notes |
| 2026-12-30 | Ask for an address first, and use the current location only when someone chooses it | Every result depends on the address, and location being off must never block a search | Asking for the location when the page opens |
| 2026-12-30 | Let people pick several categories and add their own | Different people need different things | The same 20 categories for everyone, and one "What are you looking for?" box |
| 2026-12-30 | Show an overview first, then a list for each category, with no map | Travel time and distance answer the question directly | The snapshot, the 3D map and one list at a time |
| 2026-12-30 | Build every screen with example data before adding real data | The flow can be tried and changed cheaply | Finishing one category at a time with real data |
| 2026-12-28 | **Replaced 2026-12-30.** Leave the map off the first screen, and show it with a section, a place or the Map button | The snapshot answers "what's this area like?", and the map helps with "where is it?" once people have chosen something | A map strip on phones and a large map on computers from the start |
| 2026-12-28 | **Replaced 2026-12-30.** Open with a neighbourhood snapshot, then section, then place. Design for phones first | It gives a feel for the area and avoids a list of 500 places. Replaces the list and category bar in the 2026-12-26 layout; the 3D map stays | A long list, top picks, or a map-only first view |
| 2026-12-27 | One branch per story, merged into `main` by pull request | `main` always works, and each story can be reviewed on its own | Committing straight to `main`, or extra `develop` and release branches |
| 2026-12-27 | Keep the repository public, with a check that blocks keys before each commit | It's a learning project, and keys must never be uploaded | A private repository |
| 2026-12-27 | Use Jest for automated tests | Next.js supports it directly, and it works with Node 25 on this Mac | Vitest, which doesn't support Node 25 |
| 2026-12-27 | Build one story at a time, starting with setup, then a wireframe, then features | Keeps each step small and easy to approve | Setup and layout as one story |
| 2026-12-26 | **Replaced 2026-12-30.** Show a tilted 3D map beside a list, with categories on top | It matches the product owner's vision and was approved in a mockup | The waves view, a magazine-style guide, a tile grid and section tabs |
| 2026-12-26 | **Replaced 2026-12-30.** Launch to friends without Google ratings, then choose the map to use with ratings | Google doesn't allow its place data on another company's map | Deciding now |
| 2026-12-25 | Use free OpenStreetMap data first, and add Google later, only within its free allowance | No bill, account or card needed to start | Paying for Google, using Yelp, or hand-picking areas |
| 2026-12-25 | **Replaced 2026-12-30.** Show everyone the same 20 categories in five sections | People can browse without being asked about their life | Questions or profiles based on life stage |
| 2026-12-25 | Build with Next.js in JavaScript | The product owner knows JavaScript, and it can grow into search, accounts and a public launch | Plain JavaScript with Express |
| 2026-12-25 | No sign-in in version one | Nothing in it needs an account | Accounts and saved places, for now |

## Still open

- Whether Adzuna's jobs are local and precise enough: story 10
- Which service works out drive times: story 11
- What to do about childcare websites, home daycares and places outside Toronto: story 12
- Whether to keep using Nominatim for addresses. [Its rules](https://operations.osmfoundation.org/policies/nominatim/) want the developer to choose it knowingly, and allow one request a second for the whole app
