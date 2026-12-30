# Screens

The clickable wireframe in the app, approved for now on 2026-12-30. It follows [PRODUCT.md](PRODUCT.md) and its [wireframes](https://claude.ai/artifact/FXNeXqsyqsDQiPGwQGxy5J). Low-fidelity: final colours and styling aren't decided.

| Screen | Link | File | Leads to |
|---|---|---|---|
| Home | `/` | `app/page.js` | Add your own, Overview |
| Add your own | `/add` | `app/add/page.js` | Back to where you came from |
| Area overview | `/overview` | `app/overview/page.js` | Jobs, Childcare, Simple list, Add your own |
| Jobs list | `/jobs` | `app/jobs/page.js` | Job detail |
| Job detail | `/job` | `app/job/page.js` | Jobs list |
| Childcare list | `/childcare` | `app/childcare/page.js` | Overview |
| Simple list | `/places` | `app/places/page.js` | Overview |

**Shared files**
- `app/Choices.js` remembers the address and choices between screens, in memory only. Refreshing clears them.
- `app/exampleData.js` holds the made-up results, categories and distance settings.
- `app/lookup.js` finds addresses and neighbourhoods with OpenStreetMap's Nominatim service.
- `app/parts.js` holds small pieces used on several screens.
- `app/wireframe.module.css` holds the styling. Screens 900 pixels or wider get the computer layout.

**What's real:** the address search and "Use my current location". Everything else is an example, and says so.

**Differences from the wireframes**
- Kilometres and postal codes, because we start in Canada.
- The overview says "Jobs" until a role is typed.
- Childcare starts on "Any age", so its count matches the overview.
- The simple list is new. It covers bakeries and any category without its own screen.
- A category we know nothing about says so, instead of "none nearby".
- A layout for computers.
