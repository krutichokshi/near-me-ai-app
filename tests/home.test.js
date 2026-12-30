import { fireEvent, render, screen } from "@testing-library/react";
import Home from "@/app/page";
import { features } from "@/app/features";

const liberty = {
  name: "Liberty Village",
  lat: "43.638",
  lon: "-79.418",
  address: { neighbourhood: "Liberty Village", city: "Toronto", state: "Ontario" },
};
const edmonton = {
  name: "Liberty Village",
  lat: "53.617",
  lon: "-113.431",
  address: { residential: "Liberty Village", city: "Edmonton", state: "Alberta" },
};

const allow = (resolve) => resolve({ coords: { latitude: 43.63812, longitude: -79.42034 } });
const deny = (_resolve, reject) => reject({ code: 1 });

function setUp({ location, answer }) {
  navigator.geolocation = { getCurrentPosition: jest.fn(location) };
  global.fetch = jest.fn(async () => ({ ok: true, json: async () => answer }));
  render(<Home />);
}

function searchFor(text) {
  fireEvent.change(screen.getByRole("searchbox", { name: "Address or area" }), { target: { value: text } });
  fireEvent.click(screen.getByRole("button", { name: "Search near me" }));
}

const title = (name) => screen.findByRole("heading", { level: 1, name });

afterEach(() => {
  delete navigator.geolocation;
  delete global.fetch;
});

test("asks for the location straight away and names the neighbourhood", async () => {
  setUp({ location: allow, answer: liberty });
  expect(await title("Liberty Village")).toBeInTheDocument();
  expect(screen.getByText("Toronto, Ontario")).toBeInTheDocument();
});

test("sends only a rounded location to the address lookup", async () => {
  setUp({ location: allow, answer: liberty });
  await title("Liberty Village");
  const url = new URL(global.fetch.mock.calls[0][0]);
  expect(url.searchParams.get("lat")).toBe("43.638");
  expect(url.searchParams.get("lon")).toBe("-79.420");
});

test("still lets people search when they say no to location", async () => {
  setUp({ location: deny, answer: [liberty] });
  expect(await screen.findByText(/location is turned off/)).toBeInTheDocument();
  searchFor("Liberty Village");
  expect(await title("Liberty Village")).toBeInTheDocument();
});

test("asks which one when an address matches several places", async () => {
  setUp({ location: deny, answer: [liberty, edmonton] });
  await screen.findByText(/location is turned off/);
  searchFor("Liberty Village");
  fireEvent.click(await screen.findByRole("button", { name: /Edmonton/ }));
  expect(await title("Liberty Village")).toBeInTheDocument();
  expect(screen.getByText("Edmonton, Alberta")).toBeInTheDocument();
});

test("says so when nothing is found", async () => {
  setUp({ location: deny, answer: [] });
  await screen.findByText(/location is turned off/);
  searchFor("zzzz");
  expect(await screen.findByText(/Nothing found for "zzzz"/)).toBeInTheDocument();
});

test("a street address gives the address, not each shop in the building", async () => {
  const shop = (name) => ({
    ...liberty,
    name,
    address: { ...liberty.address, house_number: "171", road: "East Liberty Street" },
  });
  setUp({ location: deny, answer: [shop("Shop A"), shop("Shop B")] });
  await screen.findByText(/location is turned off/);
  searchFor("171 East Liberty Street");
  expect(await title("Liberty Village")).toBeInTheDocument();
  expect(screen.queryByText(/Shop A/)).not.toBeInTheDocument();
});

test("shows example jobs once the location is known, and not before", async () => {
  setUp({ location: allow, answer: liberty });
  expect(screen.queryByText("Hiring near you")).not.toBeInTheDocument();
  expect(await screen.findByRole("heading", { name: "Hiring near you" })).toBeInTheDocument();
  expect(screen.getByText(/examples, not real/)).toBeInTheDocument();
  expect(screen.getAllByRole("listitem")).toHaveLength(3);
});

test("Search near me with nothing typed uses the current location", async () => {
  setUp({ location: deny, answer: liberty });
  await screen.findByText(/location is turned off/);
  navigator.geolocation.getCurrentPosition.mockImplementation(allow);
  fireEvent.click(screen.getByRole("button", { name: "Search near me" }));
  expect(await title("Liberty Village")).toBeInTheDocument();
});

function lookFor(text) {
  const box = screen.getByRole("searchbox", { name: "What are you looking for?" });
  fireEvent.change(box, { target: { value: text } });
  fireEvent.click(screen.getByRole("button", { name: "Search near me" }));
}

test.each(features)("the $name button shows its own list", async (feature) => {
  setUp({ location: allow, answer: liberty });
  await title("Liberty Village");
  fireEvent.click(screen.getByRole("button", { name: feature.name }));
  expect(screen.getByRole("heading", { name: feature.heading })).toBeInTheDocument();
  expect(screen.getByText(feature.results[0].title)).toBeInTheDocument();
});

test.each([
  ["day cares near me", "Daycares near you"],
  ["Bakery like Brodflour", "Bakeries near you"],
])("typing %s shows %s and stays in the same area", async (typed, heading) => {
  setUp({ location: allow, answer: liberty });
  await title("Liberty Village");
  lookFor(typed);
  expect(screen.getByRole("heading", { name: heading })).toBeInTheDocument();
  expect(global.fetch).toHaveBeenCalledTimes(1);
});

test("says what can be searched when it doesn't know the word", async () => {
  setUp({ location: allow, answer: liberty });
  await title("Liberty Village");
  lookFor("dentist");
  expect(screen.getByRole("status")).toHaveTextContent("jobs, daycares, bakeries");
});
