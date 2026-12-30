# Product brief

## The question we answer
Does life work from this address?

## Who it's for
Someone who has just moved, or is deciding whether to move. First user: a new mom and software engineer looking for nearby jobs and childcare.

## Design
Wireframes: https://claude.ai/artifact/FXNeXqsyqsDQiPGwQGxy5J

Low-fidelity. Follow the flow, content and hierarchy. Final colors and styling are not decided. All names and numbers in the wireframes are samples.

## MVP screens
1. **Home**: enter an address, pick categories. Current location is optional.
2. **Add your own**: type any category or pick a suggestion.
3. **Area overview**: for each category, how many are nearby and how far the closest one is. If there are none, offer a wider search.
4. **Jobs list**: closest first, with drive time, distance and when each job was last checked.
5. **Job detail**: drive time, key facts, link to the company's site.
6. **Childcare list**: filter by child's age, with call and website links.

## Rules
- Results must be accurate. Never show a guess as a fact.
- Show when each job was last checked.
- If childcare openings aren't confirmed, say "call to confirm".
- Location being off must never block a search.
- Mobile first.

## Current design choices (can change)
- No map. Show travel time and distance instead.
- Applying happens on the company's site.

## Not in the MVP
- Home to daycare to work trip time (idea for version two)

## Open questions
- Where does job data come from, and how often is it checked?
- Where does childcare data come from?
- Does the Area overview answer the main question?

## Decision log
| Date | Decision | Why |
|---|---|---|
| 2026-12-30 | Address comes first | Every result depends on it |
| 2026-12-30 | People can add any category | Different people need different things |
