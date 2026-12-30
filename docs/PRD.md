# Neighbourhood Explorer: PRD

> **Replaced on 2026-12-30 by [PRODUCT.md](PRODUCT.md).** Kept for history only. Don't build from this.

Working title. Status: draft, updated 2026-12-26. Items marked **(proposed)** are suggestions that did not come from the interview.

## Problem

When you move somewhere new, today's map and review apps fall short:

- You have to know what to search for; nothing shows you what the area has.
- Star ratings don't tell you whether a place suits your need.
- Places, child care and events live on different sites.
- Lists are long, with no clear sense of what's worth trying.

## Who it's for

- **Now:** you and a small group of friends across Canada, especially anyone who has just moved.
- **Later:** the public, other countries, and eventually a business.

## What success looks like

Someone who moved in last week opens the app and, within five minutes, has a feel for the area.

Checks **(proposed)**:

- At least 4 in 5 friends find a place they didn't know and want to try.
- At least half open it again within two weeks, at home or elsewhere.
- In neighbourhoods we know well, most hidden gems shown deserve the name.

## Smallest useful version

One page that answers "what's around here?"

1. **Choose a location.** Use my current location, or type an address. Works anywhere in Canada, such as a friend's place.
2. **See what's around straight away, with no search needed.** A snapshot of the area: five sections with a count and a few nearby places each. A 3D street map with you on it appears once you open a section, or from a Map button. See [UI.md](UI.md).
3. **Go into a section.** The five sections hold 20 categories (listed below). Opening one shows its places, and choosing a category filters the list and map together. Restaurants can be filtered by cuisine where known **(proposed)**.
4. **Search nearby.** A box that filters the places found by name, type, cuisine or street.
5. **Place basics.** Name, type, walking time and a link to directions, plus street, opening hours and website when listed.

**Added once Google ratings are in place**

6. **Ratings and review counts.**
7. **Hidden gems.** A short list of places that are loved but little known. Starting rule **(proposed)**: rated 4.6 or higher with 15 to 150 reviews. Tune it against neighbourhoods we know.

It must work well on a phone browser **(proposed)**. No sign-in.

## Categories

Everyone starts with every category. The app doesn't ask about age, family or relationships. The groupings and exact list are **(proposed)**.

| Section | Category | What's in it |
|---|---|---|
| **Eat & drink** | Restaurants | All restaurants, filtered by cuisine where known |
| | Cafes & coffee | Cafes, coffee shops, tea houses |
| | Bakeries & fresh bread | Bakeries, pastry shops |
| | Bars & nightlife | Bars, pubs, nightclubs |
| | Groceries & markets | Supermarkets, greengrocers, speciality food, markets |
| **Baby & family** | Baby & toddler | EarlyON centres, playgrounds, splash pads |
| | Child care | Daycares, preschools |
| | Family outings | Zoos, aquariums, family-friendly museums, indoor play |
| **Active & outdoors** | Gyms & fitness | Gyms, spin, climbing, sports centres |
| | Yoga & pilates | Yoga and pilates studios |
| | Swimming | Public pools |
| | Parks & green space | Parks, gardens, trails |
| **Things to do** | Arts & culture | Museums, galleries, theatres |
| | Cinema & live music | Cinemas, music venues |
| | Books & hobbies | Bookshops, craft and art shops, studios, games |
| | Libraries & community | Libraries, community centres |
| **Everyday life** | Hair & beauty | Hairdressers, barbers, nails, spas |
| | Health | Doctors, dentists, pharmacies |
| | Pets | Dog parks, vets, pet shops |
| | Errands | Banks, post offices, laundry, hardware |

Known gaps in the free data:

- **Child care** looks incomplete: 3 places near Liberty Village and 4 near the Financial District. It has no fees or open spots.
- **EarlyON** centres can come from Ontario's free list, which covers Ontario only. Program times aren't confirmed.
- **Playgrounds** often have no name, so they appear as "Playground".
- **Events and baby classes** need a separate source and come later.

## Where the information comes from

Decision: build on free open map data first, and add Google later, only within its free allowance. **Never run up a Google bill.**

- **OpenStreetMap for the map and every category.** Its data is free and needs no account or key, but has no ratings. We still need to choose free services that deliver the map and places across Canada, and check their usage limits.
- **Google Places when a category is opened (proposed).** It supplies ratings and review counts, using one search each time. Searching all 20 categories on every visit would use up the allowance in about 45 visits.
- **Hard stop.** Google lists 1,000 free searches a month at this tier, then US$35 per 1,000. All users share that allowance, so it covers up to 900 category openings. The app stops at 900 searches **(proposed)**, backed by a limit of 32 a day in the Google account.
- **When the allowance runs out.** Categories keep working from OpenStreetMap until it resets, without ratings or hidden gems. The page says so.

Rules to respect:

- Google place data can't be stored beyond limited exceptions such as place IDs.
- Google place data can't appear on a non-Google map.
- Google and OpenStreetMap must be credited where their data appears.

### Ratings and the map

The map is now central, and Google's place data can't be used on it. Before adding ratings, we choose one:

| Option | Look | Ratings |
|---|---|---|
| Keep the OpenStreetMap map | Full control of the Tesla-like style | Not from Google |
| Switch to Google's map | Less control over the style | Yes, within the free allowance |

Decision: launch to friends on the OpenStreetMap map, then choose. Until Google's terms are checked, assume Google ratings also can't sit in the list beside this map.

## Not building yet

**Next: search by need**
- Searches such as "hairdresser for curly hair", with reasons drawn from reviews

**After that: weekend exploring**
- Events near me, including baby classes
- Suggested weekend plans

**Later, or only if needed**
- The map following you as you walk, and other visual polish
- An area where people choose which categories they see
- Photos
- Accounts, saved places and sharing
- Our own reviews or tips from locals
- Countries outside Canada
- Phone apps, bookings and notifications
- Paid data, advertising or anything that earns money
- Public launch work: privacy pages, marketing and capacity for many users

## Approaches considered

| Approach | Trade-off | Outcome |
|---|---|---|
| Google only | Best information, but about 3.5 US cents per search once the free allowance is used | Added later, used only while free |
| Open map data only | Free and storable, but no ratings or hidden gems | Built first, and the fallback |
| Hand-picked areas | Best quality, but empty wherever nobody has done the work | Not chosen |

## Risks

- **Few hidden gems.** Each Google search returns a limited number of places and may favour popular ones. Try real searches early; if gems are rare, reconsider the search method or the rule.
- **Need-based search may be weak.** Google returns at most five reviews per place, so many salons won't mention a given haircut. Whether its terms allow AI summaries is unconfirmed. Settle both before building it.
- **Events may be thin.** Ticketmaster has a free service, but probably favours large ticketed shows over neighbourhood events.
- **Free allowance could change or run out quickly.** Recheck Google's prices and terms before building, and before any public launch.
- **Ratings may force a different map.** See "Ratings and the map".
- **Hidden gems depend on ratings.** The first version for friends won't have them, so it tests the map, list and categories only.
- **Patchy open map data.** Smaller towns may have gaps, and some places are listed twice or may have closed.
- **3D may be slow on older phones.** The list must work without the map, and flat 2D is available.

## Still to decide

- A third, more residential test neighbourhood. Liberty Village and the Financial District in Toronto are chosen, but both are dense and central.
- How far "near" reaches. Start at a 15-minute walk, widening when there are few results **(proposed)**.
- Which free services supply the map and places across Canada.
- Which map to use once ratings are added.
- The product name.

## Sources

- [Google Maps Platform pricing](https://developers.google.com/maps/billing/pricing)
- [Google Places policies](https://developers.google.com/maps/documentation/places/web-service/policies)
- [Ontario EarlyON centre locations](https://data.ontario.ca/dataset/earlyon-child-and-family-centre-locations)
- [Ticketmaster developer guide](https://developer.ticketmaster.com/products-and-docs/apis/getting-started/)
