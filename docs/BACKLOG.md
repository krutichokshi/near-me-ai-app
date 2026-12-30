# Backlog

Based on [PRD.md](PRD.md) and [UI.md](UI.md). Stories are numbered in build order; numbers last changed on 2026-12-27. Items marked **(proposed)** are suggestions that are not in the PRD.

**Stack:** Next.js in JavaScript on Vercel, with MapLibre for the map **(proposed, used in the mockup)**. The Google search counter, needed only in stage 3, lives in Upstash Redis **(proposed)** or DynamoDB.

**Every story is done when:** its criteria pass, it works on a phone and a computer, no secret key reaches the browser or the code repository, any decisions are written in `docs/DECISIONS.md`, and the automated tests pass, with new ones added for new features.

**Status:** To do, In progress, Ready for you to try, Done.

| # | Story | Depends on | Status |
|---|---|---|---|
| **Stage 1** | **Free version** | | |
| 1 | Set up the project and open it on localhost | - | Done |
| 2 | Build the wireframe | 1 | Ready for you to try |
| 3 | Choose the free map and place services | - | To do |
| 4 | See real places in the snapshot | 2, 3 | To do |
| 5 | See them on a 3D map | 4 | To do |
| 6 | Open a section and filter by category | 4, 5 | To do |
| 7 | Choose a place and get directions | 5 | To do |
| 8 | Use my current location | 4 | To do |
| 9 | Type an address | 4 | To do |
| 10 | Search nearby places | 4 | To do |
| 11 | Filter by cuisine | 6 | To do |
| **Stage 2** | **Try it with friends** | | |
| 12 | Put it online | 1 to 9 | To do |
| 13 | Try it with friends | 12 | To do |
| **Stage 3** | **Ratings and hidden gems (needs a Google key)** | | |
| 14 | Test hidden gems and choose the map | Google key | To do |
| 15 | Count Google searches and stop in time | 14 | To do |
| 16 | See ratings while they're free | 15 | To do |
| 17 | Know when ratings are unavailable | 16 | To do |
| 18 | Discover hidden gems | 14, 16 | To do |
| **Later** | **Not scheduled yet** | | |
| 19 | Choose which categories I see | 6 | To do |
| 20 | Explore my neighbourhood | 4, 8 | To do |
| 21 | See real jobs near me | 8, 9 | To do |
| 22 | See real daycares near me | 8, 9 | To do |
| 23 | See real bakeries near me | 3, 8, 9 | To do |
| 24 | Find a place like one I love | 23 | To do |

---

## Stage 1: Free version

### 1. Set up the project and open it on localhost

As the developer, I want an empty project that runs on my Mac, so that we have a working base before adding anything.

**1a. Create the project**
- [x] A Next.js project in JavaScript is set up in `near-me-ai-app`, with `docs` left as it is.

**1b. Open it on localhost**
- [x] One command starts it, and `http://localhost:3000` shows a page with the app's working title.
- [x] Changing the title in the code updates the page without a restart.

**1c. Write the README**
- [x] It explains the folders and how to start and stop the app.

**1d. Turn on Git**
- [x] There is a first commit on this Mac. Secret keys and installed packages are left out of it.

**1e. Start the decision log**
- [x] `docs/DECISIONS.md` lists each decision with its date, what we chose, why, and what we turned down.
- [x] It includes the decisions already made: Next.js in JavaScript, free map data first, map beside a list instead of the waves, and no sign-in or personal questions.

**1f. Set up basic tests**
- [x] One command runs the tests, and the README says how.
- [x] One simple test checks that the page shows the working title.

### 2. Build the wireframe

As the product owner, I want to see the page's structure in the browser, so that I can approve the layout before features are built.

Plain grey screens with placeholder text: no real places, map or styling. Redesigned on 2026-12-28 after a design review. See UI.md.

**2a. Main areas on a computer**
- [x] The page has areas for categories, list and map. The category bar was later replaced by the snapshot.

**2b. Snapshot**
- [x] The title is the location, with Search and Map buttons beside it.
- [x] Each of the five sections shows a count and placeholder places: two on a phone, three on a computer.
- [x] There is no map on this screen, and on a computer the sections use the full width.
- [x] The Map button opens a large map area, and Back returns.

**2c. Section**
- [x] Choosing a section shows its category buttons and a longer placeholder list. Choosing a category filters it.
- [x] The map area appears: a strip above the list on a phone, and on the right on a computer.
- [x] Back returns to the snapshot.

**2d. Place**
- [x] Choosing a place shows its details, with a spot for each one in UI.md.
- [x] Back returns to the screen it was opened from.

**For all**
- [x] Placeholders are clearly labelled, so nobody mistakes them for real places.
- [ ] You approve the layout before story 4 starts.

### 3. Choose the free map and place services

As the product owner, I want free services that cover Canada, so that the app works beyond the mockup's one neighbourhood.

Each task ends with a short comparison and a recommendation. You approve each pick, and it goes in the decision log. Google's map is looked at separately in story 14.

**3a. Which service draws the map?**
- [ ] The pick covers all of Canada and can show the tilted 3D view with buildings.

**3b. Which service finds nearby places?**
- [ ] The pick is tried in Liberty Village, the Financial District and one smaller Canadian town, across several categories.

**3c. Which service looks up addresses?**
- [ ] The pick is tried with a few real addresses in different provinces.

**For all three**
- [ ] It is free at friends-only scale, and its limits and rules are written down with a link.
- [ ] We know what the app does if it is slow or down.

### 4. See real places in the snapshot

As a newcomer, I want to see what's around me straight away, so that I get a feel for the area without knowing what to search for.

Starts at a fixed Liberty Village location. Stories 8 and 9 make it changeable.

- [ ] The snapshot shows the five sections with counts and a few places each, drawn from all 20 categories in the PRD within about a 15-minute walk, with no questions asked.
- [ ] Each place shows its name, type and estimated walking time.
- [ ] Those places come from different categories, and large chains aren't picked.
- [ ] If fewer than 20 places are found, the search widens once, and the page shows the distance used **(proposed)**.
- [ ] Unnamed playgrounds and dog parks say what they're near. Other unnamed places are left out.
- [ ] The same place isn't listed twice, even if its name is spelled slightly differently.
- [ ] In Ontario, Baby & toddler includes EarlyON centres from the province's free list.
- [ ] Loading, nothing found and failed states match UI.md.
- [ ] Categories are defined in one place, so adding one is a small change.

### 5. See them on a 3D map

As a newcomer, I want to see places on a map around me, so that I understand where things are.

- [ ] The map appears on the section and place screens, not on the snapshot. On a phone it's a strip that can be made bigger. On a computer it fills the right side.
- [ ] The Map button on the snapshot opens a large map of everything nearby.
- [ ] The map loads only when it's first needed.
- [ ] The map opens tilted in 3D, centred on me, with streets, parks, water and buildings.
- [ ] I can drag, zoom, switch between 3D and 2D, and return to my position.
- [ ] Pins show the category's icon in its section's colour. Crowded pins become dots, and names don't overlap.
- [ ] Panning and zooming feel smooth on a friend's ordinary phone.
- [ ] If the map can't be drawn, a message appears and the list still works.
- [ ] OpenStreetMap is credited.

### 6. Open a section and filter by category

As a newcomer, I want to pick a category, so that I see only what interests me.

- [ ] Choosing a section shows its places, with a button and count for each category.
- [ ] The list and map always show the same results.
- [ ] Places are sorted nearest first, with street if known. Long lists load in steps.
- [ ] The back arrow and the browser's back button both return to the snapshot, at the same spot.
- [ ] I can clear the filter in one tap.
- [ ] Filtering makes no new place search.
- [ ] A category with no places shows 0 rather than disappearing.

### 7. Choose a place and get directions

As a newcomer, I want to choose a place and get directions, so that I can go there.

- [ ] Choosing a place in a list or on the map opens its screen, and the map moves to it.
- [ ] It shows name, type and walking time, plus street, opening hours and website when listed. Missing details are left out.
- [ ] Back returns to the previous screen, at the same spot.
- [ ] "Get directions" opens walking directions in a separate tab.
- [ ] Everything can be done from the list by keyboard and screen reader.

### 8. Use my current location

As a newcomer, I want to use where I am now, so that I can start without typing.

- [ ] The browser asks for permission only after I choose "Use my location".
- [ ] If I allow it, the list and map show what's around me.
- [ ] If I refuse, or it fails, I see a short message and can type an address.
- [ ] If I'm outside Canada, I'm told the app only covers Canada for now.
- [ ] The app doesn't save my location **(proposed)**.

### 9. Type an address

As a visitor, I want to enter any Canadian address, so that I can explore around a friend's place.

- [ ] A valid Canadian address moves the list and map there, and the page shows the area's name.
- [ ] If several addresses match, I can choose the right one.
- [ ] If nothing matches, I see a clear message and my text stays in the box.
- [ ] "Change" lets me pick another location at any time.

### 10. Search nearby places

As a newcomer, I want to search what's around me, so that I can find something specific quickly.

- [ ] Search opens from the icon on the snapshot.
- [ ] Typing filters the list and map by name, type, cuisine or street.
- [ ] If nothing matches, I see a hint to try another word or category.
- [ ] It makes no new place search.

### 11. Filter by cuisine

As a newcomer, I want to filter restaurants by cuisine, so that I can find the food I like.

- [ ] With Restaurants chosen, I can pick from cuisines found nearby, with counts.
- [ ] Places with no known cuisine appear only when no cuisine is chosen.
- [ ] I can clear it in one tap.
- [ ] If no cuisines are known, the filter is hidden.

## Stage 2: Try it with friends

### 12. Put it online

As a friend, I want a link that opens on my phone, so that I can try the app without installing anything.

- [ ] A link opens the app with no sign-in.
- [ ] Location, map and list work on at least one iPhone and one Android phone.
- [ ] A new version can be put online with one repeatable step.

### 13. Try it with friends

As the product owner, I want a few friends to try it, so that I learn whether it's useful before building more.

- [ ] At least five friends **(proposed)** use it for an area they've recently moved to or are visiting.
- [ ] Each is asked whether they found a new place to try, and two weeks later whether they came back.
- [ ] Results are compared with the PRD targets: 4 in 5 find somewhere new, and half return within two weeks.
- [ ] Each is asked what they missed most, including ratings.
- [ ] We decide what comes next: ratings, search by need, or visual polish.

## Stage 3: Ratings and hidden gems

### 14. Test hidden gems and choose the map

As the product owner, I want to see real Google results for places I know, so that we don't build on a rule that finds nothing.

This is a throwaway test, not app code.

- [ ] At least three categories are searched in Liberty Village, the Financial District and ideally one quieter neighbourhood.
- [ ] We record how many places meet the rule: rated 4.6 or higher, with 15 to 150 reviews. You mark each "yes, a gem" or "no".
- [ ] Results ordered by popularity and by distance are compared, if Google offers both.
- [ ] Google's current prices, free allowances and terms are checked, including for its map and for ratings in a list beside another map.
- [ ] We choose which map to use with ratings, and whether to keep or change the gem rule. The PRD is updated.
- [ ] Test searches are noted, because they use the same allowance.

### 15. Count Google searches and stop in time

As the product owner, I want Google use to stop before the free limit, so that I never get a bill.

- [ ] Before each Google search, the app adds 1 to a shared monthly count.
- [ ] If the new total is 900 or less, Google may be used. Above 900, it isn't called.
- [ ] Two searches at the same moment are both counted.
- [ ] The count restarts each month on Google's billing timezone.
- [ ] If the count can't be read or updated, Google isn't called.
- [ ] A cap of 32 searches a day is also set in the Google account.
- [ ] If Google's map is chosen, its use is kept within its own free allowance too.
- [ ] Tests cover totals of 899, 900 and 901, a new month, and an unreachable counter.

### 16. See ratings while they're free

As a newcomer, I want ratings and review counts, so that I can judge which places are worth trying.

- [ ] Choosing a single category makes one Google search if the counter allows it. The snapshot and sections make none.
- [ ] Rating and review count show where available, in the way agreed in story 14.
- [ ] No Google place data appears on a non-Google map.
- [ ] No Google place data is stored, except place IDs if needed.
- [ ] Google is credited as its rules require.
- [ ] If Google fails, the category still works from open map data.

### 17. Know when ratings are unavailable

As a newcomer, I want to know why ratings are missing, so that I don't think the app is broken.

- [ ] A short message says ratings and hidden gems aren't available right now.
- [ ] If the monthly limit is the reason, it says when they'll return.
- [ ] The list, map and categories still work.
- [ ] Empty ratings and empty hidden gems aren't shown.

### 18. Discover hidden gems

As a newcomer, I want to see places that are loved but little known, so that I find things I'd otherwise miss.

- [ ] A chosen category highlights up to five hidden gems **(proposed)** that meet the rule agreed in story 14.
- [ ] Each shows its rating and review count, so I can see why it was picked.
- [ ] If nothing qualifies, the page says so and doesn't lower the bar.
- [ ] The rating and review limits can be changed in one place.

## Later

### 19. Choose which categories I see

As a user, I want an area where I can adjust my categories, so that the snapshot fits what I care about.

- [ ] I can hide or show any category or section, and change the order of sections **(proposed)**.
- [ ] Changes show in the snapshot straight away, and I can reset them.
- [ ] Everyone starts with every category, and no personal questions are asked.
- [ ] My choices are remembered on this device, with no sign-in.

### 20. Explore my neighbourhood

As a newcomer, I want to look around an area without searching, so that I get a feel for it.

Tried as a button on the landing page mock on 2026-12-30, then moved here to keep that page simple.

- [ ] The landing page has an "Explore your neighbourhood" button, which uses the area's name once it's known.
- [ ] It opens four choices: groceries, cafes, restaurants and yoga **(proposed)**.
- [ ] Choosing one shows the five closest places with walking times, and a way to see the rest.
- [ ] Choosing a place opens it in Google Maps.
- [ ] If the location is blocked, I can type an address instead.

Stories 21 to 24 were added on 2026-12-30. The landing page mock already has a spot for jobs, daycares and bakeries, with made-up results.

### 21. See real jobs near me

As a newcomer, I want to see who is hiring near me, so that I can work close to home.

- [ ] Real listings around Liberty Village are checked first, to see whether they're local enough to be useful.
- [ ] Each job shows its title, employer, area and date, and opens the full ad on the job site.
- [ ] The job service's rules are followed. For Adzuna, the likely choice, that means crediting it and not showing job totals.
- [ ] The key stays on the server and out of the repository.

### 22. See real daycares near me

As a parent, I want to see licensed daycares near me, so that I know who to call.

- [ ] In Toronto, places come from the city's free daily list of licensed child care centres, closest first.
- [ ] Each shows its address, phone number and age groups.
- [ ] The page says that spaces are totals, not openings.
- [ ] We decide what to show outside Toronto. Ontario has a monthly list to look at first.

### 23. See real bakeries near me

As a newcomer, I want to see bakeries near me, so that I can find good bread.

- [ ] Bakeries come from free map data, closest first, with walking times.
- [ ] Bakeries that the map data lists as cafes, such as Brodflour, are found too.
- [ ] Choosing one opens it in Google Maps.

### 24. Find a place like one I love

As a newcomer, I want to search for "a bakery like Brodflour", so that I find somewhere with the same qualities.

- [ ] We first find a source that says what makes a place special, and check its cost and rules.
- [ ] Each match says why it's similar.
- [ ] If nothing is similar, the page says so and shows the closest places instead.

---

## Open questions

1. **Which quieter neighbourhood should be the third test area?** Useful for story 3, needed for story 14.
2. **Which map do we use with ratings?** Decided in story 14.
3. **Upstash or DynamoDB?** Blocks story 15.

## Not in this backlog

Visual polish, a map that follows you, photos, search by need, events and baby classes, weekend plans, accounts, and everything else under "Not building yet" in the PRD.
