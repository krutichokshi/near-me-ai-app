# Backlog

Based on [PRODUCT.md](PRODUCT.md) and its [wireframes](https://claude.ai/artifact/FXNeXqsyqsDQiPGwQGxy5J). Rewritten on 2026-12-30, with new story numbers. The earlier stories are in Git history. Items marked **(proposed)** are suggestions that aren't in the brief.

**Every story is done when:** its criteria pass, it works on a phone and a computer, the automated tests pass, no secret key reaches the browser or the repository, and any decision is in [DECISIONS.md](DECISIONS.md).

**Status:** To do, In progress, Ready for you to try, Done.

| # | Story | Depends on | Status |
|---|---|---|---|
| **Stage 1** | **The screens, with example data** | | |
| 1 | Set up the project | - | Done |
| 2 | Home | 1 | Ready for you to try |
| 3 | Add your own category | 2 | Ready for you to try |
| 4 | Area overview | 2 | Ready for you to try |
| 5 | Jobs list | 4 | Ready for you to try |
| 6 | Job detail | 5 | Ready for you to try |
| 7 | Childcare list | 4 | Ready for you to try |
| 8 | Simple list for other categories | 4 | Ready for you to try |
| 9 | Try it and decide | 2 to 8 | To do |
| **Stage 2** | **Real data** | | |
| 10 | Real childcare | 7, 9 | To do |
| 11 | Real drive times | 9 | To do |
| 12 | Test and choose a job source | 9 | To do |
| 13 | Real jobs | 11, 12 | To do |
| 14 | Real places for other categories | 8, 11 | To do |
| **Stage 3** | **Try it with friends** | | |
| 15 | Put it online | 10, 11 | To do |
| 16 | Try it with friends | 15 | To do |

---

## Stage 1: The screens, with example data

Low-fidelity. Every made-up result is labelled as an example. Distances are in kilometres and addresses use postal codes **(proposed, since we start in Canada)**.

### 1. Set up the project

Done on 2026-12-27.

### 2. Home

As someone who has moved or may move, I want to enter an address and pick what matters to me, so that I can see if life works from there.

- [ ] The page asks for a home address first. It doesn't ask for my location when it opens.
- [ ] "Use my current location" is a link. If it's blocked or fails, I see a short message and can still type an address.
- [ ] If several addresses match, I choose the right one. If none match, I'm told, and my text stays in the box.
- [ ] I can pick several categories. Jobs and Childcare start selected, and Bakeries doesn't.
- [ ] "Show what's nearby" opens the overview. If the address or categories are missing, I'm told what to add.
- [ ] Back, on the page and in the browser, returns me with my address and choices still there.
- [ ] My address isn't put in the page link or saved by us **(proposed)**.

### 3. Add your own category

As a user, I want to add any category, so that the results fit my life.

- [ ] I can type a category or pick a suggestion: pediatricians, grocery stores, parks and playgrounds, schools, public transit.
- [ ] Suggestions switch between "Add" and "Added".
- [ ] Added categories appear as selected buttons on Home, and I can turn them off.
- [ ] Adding the same category twice doesn't create two.
- [ ] If we have no data for a category, the overview says so. It never shows "none nearby" when we simply don't know.

### 4. Area overview

As a user, I want one screen that sums up the area, so that I can tell whether it works for me.

- [ ] The address is at the top, with a "Change" link.
- [ ] "How far will you go?" offers a 10, 20 or 30 minute drive, or a 15 minute walk. It starts at a 20 minute drive.
- [ ] Each chosen category shows how many are nearby and how far the closest is, and opens its list.
- [ ] If there are none, it says so and offers a wider search. At the widest setting, it offers no further search.
- [ ] "Add something else" opens the add screen and returns here.

### 5. Jobs list

As a job seeker, I want jobs near the address, closest first, so that I can judge the commute.

- [ ] Each job shows its role, company, drive time, distance and when it was last checked.
- [ ] I can type a role or skill, and it's remembered. Until then, the overview says "Jobs", not "Software jobs".
- [ ] I can filter by hybrid and part-time.
- [ ] If nothing matches, I'm told which filter to change.

### 6. Job detail

As a job seeker, I want the key facts, so that I can decide whether to apply.

- [ ] It shows drive time, distance, work style, hours, pay if listed, a short description and when it was last checked.
- [ ] Missing facts say "Not listed".
- [ ] "Get directions" opens my maps app, and the main button leaves for the job ad.

### 7. Childcare list

As a parent, I want childcare that takes my child's age, so that I know who to call.

- [ ] I can choose infant, toddler or preschool, and only places that take that age are shown.
- [ ] Each shows its ages, drive time, distance, and call and website links where known.
- [ ] Openings say "call to confirm" unless they're confirmed.

### 8. Simple list for other categories

As a user, I want a list for any other category, such as bakeries, so that every choice leads somewhere. This screen isn't in the wireframes yet.

- [ ] It shows name, address, drive time and distance, closest first.
- [ ] Choosing a place opens it in my maps app **(proposed)**.
- [ ] A new category needs no new screen.

### 9. Try it and decide

As the product owner, I want to use the screens on my phone, so that I know they're right before we add real data.

- [ ] You go through all the screens on a phone.
- [ ] We decide whether the overview answers "Does life work from this address?", and record it.

## Stage 2: Real data

### 10. Real childcare

- [ ] In Toronto, places come from the city's free daily list of licensed centres, with the date it was last updated.
- [ ] Ages come from the spaces listed for each age group. The page doesn't present spaces as openings.
- [ ] The list has no websites and leaves out home daycares. We decide what to do about both.
- [ ] Outside Toronto, the page says what we cover. We look at Ontario's monthly list next.
- [ ] Until story 11, distance is labelled as straight-line, with no drive time.

### 11. Real drive times

- [ ] We compare free routing services on accuracy, limits and rules, and you approve the pick.
- [ ] Times are labelled as estimates, and say whether they include traffic.
- [ ] If the service is down, distance still shows and the drive time is left out.

### 12. Test and choose a job source

A test, not app code. Adzuna is the first to try, and needs a free key.

- [ ] We check real listings around Liberty Village: how many are local, how many have an exact address, and how fresh they are.
- [ ] We check each source's rules. Adzuna requires its own links and a credit, and a paid licence to publish job counts.
- [ ] We decide what to show if there's no exact address, and whether the overview can show a count.
- [ ] We decide what "last checked" can truthfully say.

### 13. Real jobs

- [ ] Jobs come from the source chosen in story 12, within its rules.
- [ ] Any key stays on the server and out of the repository.
- [ ] A job with no exact address never shows a drive time as if it had one.

### 14. Real places for other categories

- [ ] Places come from free map data, closest first.
- [ ] The page says that free map data may be missing some places.

## Stage 3: Try it with friends

### 15. Put it online

- [ ] A link opens the app on a phone with no sign-in.
- [ ] A new version can be put online with one repeatable step.

### 16. Try it with friends

- [ ] At least five friends **(proposed)** use it for an address that matters to them.
- [ ] Each is asked whether it told them if life would work there, and what was wrong or missing.

## Later

- Home to daycare to work trip time (version two)
- Find a place like one I love, such as "a bakery like Brodflour"
- Hidden gems and ratings
- Explore a neighbourhood without choosing categories
- Final colours and styling
