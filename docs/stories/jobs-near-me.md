# Story 10: Jobs near me

As a job seeker, I want real jobs near an address, closest first, so that I can judge whether I could work from there.

**Status:** Plan, waiting for approval. Nothing here is built yet.

**In this story:** real jobs in the overview, jobs list and job detail.
**Not in this story:** drive times (story 11), applying inside the app, saving jobs, and more than one job source.

## How it works

```
Jobs screen  ->  our server (/api/jobs)  ->  Adzuna
   shows    <-  tidies and adds distance  <-  raw listings
```

The browser never talks to Adzuna directly, because that would expose our key.

## What Adzuna gives us

Checked on 2026-12-30 in its [reference](https://developer.adzuna.com/activedocs), [search guide](https://developer.adzuna.com/docs/search) and [terms](https://developer.adzuna.com/docs/terms_of_service). Not yet tried with real Canadian listings.

| The wireframe shows | Adzuna has it? | What we'd do |
|---|---|---|
| Role, company | Yes | Show them |
| Exact office address | No, only an area. Some listings also have map coordinates | Show the area, and never call it an address |
| Drive time | No | Leave it out until story 11 |
| Distance | Only if there are coordinates | Show "About 3 km, straight line", or just the area |
| Hybrid or on site | No | Remove the Hybrid filter and the Work style row |
| Full-time or part-time | Sometimes | Show it, or "Not listed". Keep the Part-time filter |
| Pay | Sometimes, and some figures are Adzuna's own estimates | Show listed pay only, never estimates |
| Description | A short extract | Show it |
| "Still open when we checked" | Can't be confirmed | "Listed on Adzuna when we checked at 2:15 pm", plus the posted date |
| "8 open roles" | Publishing counts needs a paid licence | No count. The card shows how close the nearest job is |
| "View on company site" | We must use Adzuna's link | "View job ad" |

Adzuna also requires an "Adzuna" label with a link on **every** listing, at least 116 x 23 pixels.

## Step 0: Test it first

A throwaway test, before any app code.

- [ ] You create a free Adzuna account and put the ID and key in `.env.local` as `ADZUNA_APP_ID` and `ADZUNA_APP_KEY`.
- [ ] We search around Liberty Village and one quieter area, for "software engineer" and one other role.
- [ ] We record how many jobs are really nearby, how many have coordinates, how precise those are, and how old the listings are.
- [ ] We write down the free limits shown in your account.
- [ ] We decide: go ahead, or look for another source.

## Backend

**B1. Ask Adzuna** (`server/adzuna.js`)
- [ ] Searches Canada by role, area, distance in kilometres, and part-time.
- [ ] Sends the neighbourhood and city, never the home address.
- [ ] Reads the key on the server only. Gives up after 8 seconds.

**B2. Tidy the results** (`server/jobs.js`)
- [ ] Each job has: id, title, company, area, distance or nothing, hours or nothing, listed pay or nothing, extract, posted date and link.
- [ ] Missing facts stay missing. Estimated pay is dropped.
- [ ] Jobs with a distance come first, closest first. The rest follow.
- [ ] The same job isn't listed twice.

**B3. Give it to the screens** (`app/api/jobs/route.js`)
- [ ] Takes the role, area, a rounded location, distance and part-time. Refuses anything missing or too long.
- [ ] Returns the jobs and the time they were checked.
- [ ] Gives a clear reason when it can't: not set up, limit reached, or Adzuna not answering.

**B4. Stay within the limits**
- [ ] The same search within an hour reuses the last answer, and keeps its original checked time.

**Tests:** use saved, made-up answers, so they never call Adzuna or need a key.

## Frontend

**F1. Jobs list**
- [ ] Shows real jobs, and the "Example results" note goes from this screen.
- [ ] Searches when I press Search or Enter, not on every letter.
- [ ] Has a message for: loading, no address, no jobs found, limit reached, and something went wrong with a way to try again.
- [ ] Each job shows distance or area, posted date and the Adzuna label.

**F2. Job detail**
- [ ] Shows the facts we have, and "Not listed" for the rest.
- [ ] "View job ad" opens Adzuna's link in a new tab.
- [ ] "Get directions" is removed, because we don't have the office address.

**F3. Overview card**
- [ ] Shows real jobs with no count: "Closest is about 3 km away", or "Jobs found in this area" if no distance is known.
- [ ] If jobs can't load, only this card says so. The others still work.

**F4. How far**
- [ ] Until story 11, jobs use a distance: within 5, 10 or 25 km. We can't promise "20 min drive" yet.

**Tests:** each message above, the part-time filter, and that a job with no distance never shows one.

## Order

1. Step 0, then decide.
2. B1 to B3, checked with real searches.
3. F1, then F2, then F3 and F4.
4. B4, before anyone else uses it.

You try it after steps 2 and 3. Each lettered task is one commit.

## Questions for you

1. **Which jobs?** Any kind, or software jobs first? *Suggested: any kind, with the role typed by the user.*
2. **No role typed:** show all nearby jobs, or ask for a role first? *Suggested: ask first, because "all jobs" would be a random mix.*
3. **Adzuna's rules:** are you fine with no job count, "View job ad", and an Adzuna label on every job? *Needed for the free version.*

## Risks

- **Few jobs may be truly local.** Step 0 tells us before we build.
- **Locations may be vague.** Then "closest first" means little, and we'd need another source.
- **Listings can be out of date.** We show the posted date and when we checked.
