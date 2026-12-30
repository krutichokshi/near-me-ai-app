# UI: snapshot, section, place

> **Replaced on 2026-12-30 by [PRODUCT.md](PRODUCT.md).** Kept for history only. Don't build from this.

How the app looks and behaves. Goes with [PRD.md](PRD.md) and [BACKLOG.md](BACKLOG.md).

Status: the structure started from a [clickable wireframe](https://claude.ai/artifact/L1jgdVXPHqiH5w5CeecdsC) on 2026-12-28. The map then moved off the first screen, so the wireframe in the app is the current version. The 3D map style comes from an earlier [map mockup](https://claude.ai/artifact/J17qrCBwdC7ENyU7UmWDiE). Both are private to their owner. Visual polish comes later. Items marked **(proposed)** still need confirming.

## The idea

Introduce the neighbourhood first, and show long lists only when asked. People open the app to a short snapshot of the area, go into a section, then a place. The map arrives with the second step, where it helps people see where things are. Its style is the calm, tilted 3D of a Tesla driving screen. Designed for phones first.

## Three screens

```
1. SNAPSHOT                2. SECTION                 3. PLACE
+----------------------+   +----------------------+   +----------------------+
| Liberty Village v S M|   | < Eat & drink        |   | <                    |
|                      |   | [ map: food only   ] |   | [ map: this place  ] |
| Eat & drink     305 >|   | (All)(Cafes)(Baker.. |   | Name                 |
|  Place         1 min |   | Place          1 min |   | Type                 |
|  Place         1 min |   |  type, street        |   | Walk, street         |
| Baby & family    27 >|   | Place          3 min |   | Hours, website       |
|  Place         3 min |   |  type, street        |   | [ Get directions   ] |
+----------------------+   +----------------------+   +----------------------+
```

On a computer, the snapshot uses the full width with no map. The section and place screens fill a panel on the left, with a large map on the right.

### 1. Snapshot
- The title is where you are. Choosing it changes the location. Search (S) and Map (M) buttons sit beside it. Map opens a large map of everything nearby.
- The five sections, each with a count and nearby places from different categories: two on a phone, three on a computer **(proposed)**.
- Baby & family leads with Baby & toddler and Child care **(proposed)**. Large chains aren't picked for the snapshot **(proposed)**.
- Choosing a section or a place opens it.

### 2. Section
- Buttons for All and each category, with counts. The list and map always match the choice.
- Places are nearest first, with name, type, street if known, and walking time.
- Unnamed places say what they're near, such as "Playground near King Street West" **(proposed)**.
- Long lists load in steps with "Show more places".

### 3. Place
- Name, type, walking time and street, opening hours, website, and "Get directions".
- Anything that isn't listed is left out, with no empty gaps.

### Moving around
- A back arrow returns to the previous screen, at the same spot. The browser's back button does the same.
- On a phone, "Bigger map" enlarges the map strip on the section and place screens.
- Search opens from its icon and filters nearby places by name, type, cuisine or street.

## The map and location

### Map
- Tilted 3D by default, with simple streets, parks, water and buildings. A button switches to flat 2D.
- You are a blue arrow. A button brings the map back to you.
- Pins use the section's colour and the category's icon. Where pins would pile up, some become small dots.
- Names are hidden when they would overlap.

### Choosing a place on the map
- Choosing a pin opens that place's screen, and the map moves to it.

### Choosing a location
- First visit: one line saying what the app does, "Use my location", and an address box **(proposed)**.
- Later: choose the location name at the top of the snapshot.

## In-between moments (proposed)

| Moment | What people see |
|---|---|
| Loading | "Finding places..." in the list and "Drawing the streets..." on the map |
| Nothing found | "No places match", with a hint to try another word or category |
| Location refused | A short message pointing to the address box |
| Outside Canada | "We only cover Canada for now" and the address box |
| Map can't be drawn | A message, and the list keeps working |
| Places can't be loaded | A message and a way to try again |

## Rules

- Works on phones and computers, in light and dark.
- The list does everything the map does, so the app works by keyboard and screen reader.
- Colour is never the only signal: pins and rows also have icons.
- Text meets WCAG AA contrast. Reduced motion turns off animations.
- Never show made-up ratings, photos or opening hours.
- OpenStreetMap is credited on the map.
- Google place data must not appear on this map. See "Ratings and the map" in the PRD.

## Later polish

- Overall look: colours, type, icons and map style
- A draggable list on phones
- The map following and turning with you as you walk
- Photos, if a reliable source is found
- An area where people choose which categories they see (story 19)
- Ratings, once the map decision is made
