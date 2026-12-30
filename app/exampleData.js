// Made-up results, only for trying out the screens. Real data comes later.
// drive = minutes by car, km = distance by road.
export const EXAMPLE_NOTE = "Example results, not real places or jobs.";

const job = (id, role, company, checked, drive, km, style, hours) => ({
  id, role, company, checked, drive, km, style, hours,
});
const place = (name, drive, km) => ({ name, address: "[Address]", drive, km });

export const categories = [
  {
    name: "Jobs",
    href: "/jobs",
    unit: ["open role", "open roles"],
    items: [
      job(1, "Software engineer", "[Company A]", "today", 12, 6.6, "Hybrid", "Full-time"),
      job(2, "Frontend engineer", "[Company A]", "today", 12, 6.6, "On site", "Full-time"),
      job(3, "Backend engineer", "[Company B]", "yesterday", 15, 10.1, "Hybrid", "Full-time"),
      job(4, "Mobile engineer", "[Company C]", "today", 18, 12.9, "Hybrid", "Part-time"),
      job(5, "Data engineer", "[Company D]", "today", 19, 13.4, "On site", "Full-time"),
      job(6, "Platform engineer", "[Company E]", "yesterday", 27, 21.0, "Hybrid", "Full-time"),
    ],
  },
  {
    name: "Childcare",
    href: "/childcare",
    unit: ["place", "places"],
    items: [
      { ...place("[Daycare A]", 6, 2.9), ages: ["infant", "toddler", "preschool"] },
      { ...place("[Daycare B]", 9, 4.8), ages: ["infant", "toddler"] },
      { ...place("[Home daycare C]", 14, 8.4), ages: ["infant", "toddler", "preschool"] },
      { ...place("[Daycare D]", 17, 11.9), ages: ["preschool"] },
    ],
  },
  {
    name: "Bakeries",
    items: [place("[Bakery A]", 3, 0.9), place("[Bakery B]", 7, 3.1), place("[Bakery C]", 13, 7.5)],
  },
  { name: "Pediatricians", items: [place("[Clinic A]", 26, 19.2)] },
  { name: "Grocery stores", items: [place("[Grocery store A]", 4, 1.1), place("[Grocery store B]", 8, 3.9)] },
  { name: "Parks and playgrounds", items: [place("[Park A]", 2, 0.6), place("[Playground B]", 5, 1.9)] },
  { name: "Schools", items: [place("[School A]", 5, 1.8), place("[School B]", 11, 6.0)] },
  { name: "Public transit", items: [place("[Station A]", 3, 1.0), place("[Stop B]", 4, 1.4)] },
];

export const suggestions = categories.slice(3).map(({ name }) => name);

export const ranges = [
  { id: "drive20", label: "20 min drive", drive: 20, wider: "drive30" },
  { id: "drive10", label: "10 min drive", drive: 10, wider: "drive20" },
  { id: "drive30", label: "30 min drive", drive: 30 },
  { id: "walk15", label: "15 min walk", walk: 15, wider: "drive10" },
];

export const findCategory = (name) =>
  categories.find((category) => category.name.toLowerCase() === name.toLowerCase());
export const findRange = (id) => ranges.find((range) => range.id === id);

const walkMinutes = (item) => Math.round(item.km * 12.5);

export const minutes = (item, range) => (range.walk ? walkMinutes(item) : item.drive);

// Results inside the chosen range, closest first. A role narrows jobs only.
export function nearby(category, range, role = "") {
  const words = role.toLowerCase().split(/\s+/).filter(Boolean);
  return category.items
    .filter((item) => minutes(item, range) <= (range.walk ?? range.drive))
    .filter((item) => {
      if (!item.role) return true;
      const text = `software ${item.role}`.toLowerCase();
      return words.every((word) => text.includes(word));
    })
    .sort((a, b) => minutes(a, range) - minutes(b, range));
}
