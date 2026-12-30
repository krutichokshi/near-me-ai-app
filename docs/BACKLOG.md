# Backlog

Based on [PRODUCT.md](PRODUCT.md) and its [wireframes](https://claude.ai/artifact/FXNeXqsyqsDQiPGwQGxy5J). Rewritten on 2026-12-30, with new story numbers. The earlier stories are in Git history. Items marked **(proposed)** are suggestions that aren't in the brief.

**Every story is done when:** its criteria pass, it works on a phone and a computer, the automated tests pass, no secret key reaches the browser or the repository, and any decision is in [DECISIONS.md](DECISIONS.md).

**Before building a story in stages 2 or 3,** we write its plan in `docs/stories/`, split into frontend and backend tasks, and you approve it.

**Status:** To do, In progress, Ready for you to try, Done.

| # | Story | Depends on | Status |
|---|---|---|---|
| **Stage 1** | **The screens, with example data** | | |
| 1 | Set up the project | - | Done |
| 2 | Home | 1 | Done |
| 3 | Add your own category | 2 | Done |
| 4 | Area overview | 2 | Done |
| 5 | Jobs list | 4 | Done |
| 6 | Job detail | 5 | Done |
| 7 | Childcare list | 4 | Done |
| 8 | Simple list for other categories | 4 | Done |
| 9 | Try it and decide | 2 to 8 | Done |
| **Stage 2** | **Real data** | | |
| 10 | [Jobs near me](stories/jobs-near-me.md) | 9 | In progress |
| 11 | Drive times | 9 | To do |
| 12 | Childcare near me | 9 | To do |
| 13 | Other categories near me | 9 | To do |
| **Stage 3** | **Try it with friends** | | |
| 14 | Put it online | 10 to 12 | To do |
| 15 | Try it with friends | 14 | To do |

---

## Stage 1: The screens, with example data

Done on 2026-12-30. [SCREENS.md](SCREENS.md) describes what was built and how it differs from the wireframes. You approved the screens for now. Whether the overview truly answers "Does life work from this address?" gets checked with friends in story 15.

## Stage 2: Real data

### 10. Jobs near me

See the plan: [stories/jobs-near-me.md](stories/jobs-near-me.md).

### 11. Drive times

Plan to be written. It needs to cover:

- [ ] A comparison of routing services on accuracy, limits and rules, including whether commercial use is allowed.
- [ ] Times are labelled as estimates, and say whether they include traffic.
- [ ] A place with no exact address never shows a drive time as if it had one.
- [ ] If the service is down, distance still shows and the drive time is left out.

### 12. Childcare near me

Plan to be written. It needs to cover:

- [ ] In Toronto, places come from the city's free daily list of licensed centres, with the date it was last updated.
- [ ] Ages come from the spaces listed for each age group. Spaces are never presented as openings.
- [ ] The list has no websites and leaves out home daycares. We decide what to do about both.
- [ ] Outside Toronto, the page says what we cover. Ontario's monthly list is next to look at.

### 13. Other categories near me

Plan to be written. It needs to cover:

- [ ] Places come from free map data, closest first, and the page says some may be missing.
- [ ] A new category needs no new screen.

## Stage 3: Try it with friends

### 14. Put it online

- [ ] A link opens the app on a phone with no sign-in.
- [ ] A new version can be put online with one repeatable step.
- [ ] The address lookup follows Nominatim's rules at this scale, or we switch to another service.

### 15. Try it with friends

- [ ] At least five friends **(proposed)** use it for an address that matters to them.
- [ ] Each is asked whether it told them if life would work there, and what was wrong or missing.

## Later

- Home to daycare to work trip time (version two)
- Find a place like one I love, such as "a bakery like Brodflour"
- Hidden gems and ratings
- Explore a neighbourhood without choosing categories
- Final colours and styling
