// Everything people can look for near them. To add a feature, copy one block:
// its button, search words, heading and list all come from here.
//   words:   how people might type it
//   results: made up for now, until the feature is built with real data
export const features = [
  {
    id: "jobs",
    name: "Jobs",
    heading: "Hiring near you",
    words: ["job", "hiring", "work"],
    results: [
      { title: "Barista", line: "Example cafe", details: ["Part-time", "Today"] },
      { title: "Office administrator", line: "Example company", details: ["Full-time", "Yesterday"] },
      { title: "Grocery clerk", line: "Example supermarket", details: ["Part-time", "2 days ago"] },
    ],
  },
  {
    id: "daycares",
    name: "Daycares",
    heading: "Daycares near you",
    words: ["daycare", "day care", "childcare", "child care"],
    results: [
      { title: "Example daycare 1", line: "Infants, toddlers and preschoolers", details: ["Example address", "4 min walk"] },
      { title: "Example daycare 2", line: "Toddlers and preschoolers", details: ["Example address", "8 min walk"] },
      { title: "Example daycare 3", line: "Preschoolers", details: ["Example address", "13 min walk"] },
    ],
  },
  {
    id: "bakeries",
    name: "Bakeries",
    heading: "Bakeries near you",
    words: ["bakery", "bakeries", "bread"],
    results: [
      { title: "Example bakery 1", line: "Bread and pastries", details: ["Example address", "3 min walk"] },
      { title: "Example bakery 2", line: "Sourdough", details: ["Example address", "9 min walk"] },
      { title: "Example bakery 3", line: "Cakes", details: ["Example address", "14 min walk"] },
    ],
  },
];

export function findFeature(text) {
  const typed = text.toLowerCase();
  return features.find((feature) => feature.words.some((word) => typed.includes(word)));
}
