# UI: map and list

How the app looks and behaves. Goes with [PRD.md](PRD.md) and [BACKLOG.md](BACKLOG.md).

Status: direction approved from a [clickable mockup](https://claude.ai/artifact/J17qrCBwdC7ENyU7UmWDiE) on 2026-12-26 (private to its owner). Visual polish comes later. Items marked **(proposed)** still need confirming.

## The idea

The calm, tilted 3D map of a Tesla driving screen, with the list-beside-map layout of Google Maps. You are on the map, places are around you, and categories across the top filter everything.

## Layout

```
Computer
+--------------------------------------------------------+
| Everything | Eat & drink | Baby & family | Active ...   |
|   Restaurants | Cafes | Bakeries ...  (after a section) |
+------------------+-------------------------------------+
| Around [place]   |                                     |
| [search]         |        tilted 3D street map         |
| 543 places       |          pins + you (arrow)         |
| Place     3 min  |                                 2D  |
| Place     5 min  |                                 + - |
| ...              |                                 (o) |
+------------------+-------------------------------------+

Phone: categories on top, then map, then list
```

## Parts

### Categories
- First row: Everything and the five sections. Everything is chosen at the start.
- Choosing a section shows its categories, with counts, in a second row.
- Choosing a category filters the list and the map together. Choosing it again clears it.

### List
- Each place shows an icon, name, type, address if known, and walking time.
- "Everything" and section lists mix categories, so restaurants don't take over. A single category is sorted nearest first.
- A search box filters nearby places by name, type, cuisine or street.
- Long lists load in steps with "Show more places".

### Map
- Tilted 3D by default, with simple streets, parks, water and buildings. A button switches to flat 2D.
- You are a blue arrow. A button brings the map back to you.
- Pins use the section's colour and the category's icon. Where pins would pile up, some become small dots.
- Names are hidden when they would overlap.

### Choosing a place
- Choosing it in the list or on the map highlights it in both, and the map moves to it.
- Its row opens to show "Get directions".

### Choosing a location
Not in the mockup, which is fixed to Liberty Village.
- First visit: one line saying what the app does, "Use my location", and an address box **(proposed)**.
- Later: a "Change" link beside the place name **(proposed)**.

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
- Photos and opening hours, if a reliable source is found
- Ratings, once the map decision is made
