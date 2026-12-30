import { fireEvent, render, screen } from "@testing-library/react";
import Home from "@/app/page";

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
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: text } });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));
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

test("explore opens the jobs near the neighbourhood, and Back returns", async () => {
  setUp({ location: allow, answer: liberty });
  fireEvent.click(await screen.findByRole("button", { name: "Explore Liberty Village" }));
  expect(await title("Hiring near you")).toHaveFocus();
  expect(screen.getByText("Liberty Village, Toronto, Ontario")).toBeInTheDocument();
  expect(screen.getByText(/example jobs, not real/)).toBeInTheDocument();
  expect(screen.getAllByRole("listitem")).toHaveLength(5);
  fireEvent.click(screen.getByRole("button", { name: "Back" }));
  expect(await title("Liberty Village")).toBeInTheDocument();
});

test("explore asks for the location first when it isn't known", async () => {
  setUp({ location: deny, answer: liberty });
  await screen.findByText(/location is turned off/);
  navigator.geolocation.getCurrentPosition.mockImplementation(allow);
  fireEvent.click(screen.getByRole("button", { name: "Explore your neighbourhood" }));
  expect(await title("Hiring near you")).toBeInTheDocument();
});
