import { fireEvent, render, screen } from "@testing-library/react";
import AddCategory from "@/app/add/page";
import Childcare from "@/app/childcare/page";
import { ChoicesProvider } from "@/app/Choices";
import Home from "@/app/page";
import Jobs from "@/app/jobs/page";
import Overview from "@/app/overview/page";

const mockPush = jest.fn();
jest.mock("next/navigation", () => ({ useRouter: () => ({ push: mockPush }) }));

const liberty = {
  name: "Liberty Village",
  lat: "43.638",
  lon: "-79.418",
  address: { neighbourhood: "Liberty Village", city: "Toronto", state: "Ontario" },
};
const edmonton = {
  ...liberty,
  address: { residential: "Liberty Village", city: "Edmonton", state: "Alberta" },
};

const open = (page, initial) => render(<ChoicesProvider initial={initial}>{page}</ChoicesProvider>);
const button = (name) => screen.getByRole("button", { name });
const type = (label, value) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

beforeEach(() => {
  mockPush.mockClear();
  navigator.geolocation = { getCurrentPosition: jest.fn((_ok, fail) => fail({ code: 1 })) };
  global.fetch = jest.fn(async () => ({ ok: true, json: async () => [liberty] }));
});

test("Home doesn't ask for the location when it opens", () => {
  open(<Home />);
  expect(navigator.geolocation.getCurrentPosition).not.toHaveBeenCalled();
  expect(button("Jobs")).toHaveAttribute("aria-pressed", "true");
  expect(button("Bakeries")).toHaveAttribute("aria-pressed", "false");
});

test("Home says what's missing", () => {
  open(<Home />);
  fireEvent.click(button("Show what's nearby"));
  expect(screen.getByRole("status")).toHaveTextContent("Enter an address first");
});

test("a blocked location still lets me search", async () => {
  open(<Home />);
  fireEvent.click(button("Use my current location"));
  expect(await screen.findByText(/type an address instead/)).toBeInTheDocument();
  type("Home address", "Liberty Village");
  fireEvent.click(button("Show what's nearby"));
  await screen.findByDisplayValue("Liberty Village, Toronto, Ontario");
  expect(mockPush).toHaveBeenCalledWith("/overview");
});

test("only a rounded location is sent to the address lookup", async () => {
  navigator.geolocation.getCurrentPosition = (ok) =>
    ok({ coords: { latitude: 43.63812, longitude: -79.42034 } });
  global.fetch = jest.fn(async () => ({ ok: true, json: async () => liberty }));
  open(<Home />);
  fireEvent.click(button("Use my current location"));
  await screen.findByDisplayValue("Liberty Village, Toronto, Ontario");
  const url = new URL(global.fetch.mock.calls[0][0]);
  expect([url.searchParams.get("lat"), url.searchParams.get("lon")]).toEqual(["43.638", "-79.420"]);
});

test("Home asks which address when several match", async () => {
  global.fetch = jest.fn(async () => ({ ok: true, json: async () => [liberty, edmonton] }));
  open(<Home />);
  type("Home address", "Liberty Village");
  fireEvent.click(button("Show what's nearby"));
  fireEvent.click(await screen.findByRole("button", { name: /Edmonton/ }));
  expect(mockPush).toHaveBeenCalledWith("/overview");
});

test("typing a suggested category adds it once", () => {
  open(<AddCategory />);
  type("Type anything", "schools");
  fireEvent.click(button("Done"));
  expect(screen.getAllByRole("button", { name: /Schools/ })).toHaveLength(1);
  expect(button("Schools Added")).toBeInTheDocument();
});

test("the overview counts, offers a wider search, and admits missing data", () => {
  open(<Overview />, { picked: ["Childcare", "Pediatricians", "Dog groomers"] });
  expect(screen.getByRole("link", { name: /Childcare.*4 places.*6 min drive/ })).toBeInTheDocument();
  expect(screen.getByText("None within a 20 min drive")).toBeInTheDocument();
  expect(screen.getByText(/don't have information on this yet/)).toBeInTheDocument();
  fireEvent.click(button("Look within a 30 min drive"));
  expect(screen.getByRole("link", { name: /Pediatricians.*1 place/ })).toBeInTheDocument();
});

test("jobs can be narrowed by role and work style", () => {
  open(<Jobs />);
  expect(screen.getAllByRole("listitem")).toHaveLength(5);
  type("Role or skill", "software engineer");
  expect(screen.getAllByRole("listitem")).toHaveLength(5);
  fireEvent.click(button("Part-time"));
  expect(screen.getAllByRole("listitem")).toHaveLength(1);
  type("Role or skill", "chef");
  expect(screen.getByText(/No jobs match/)).toBeInTheDocument();
});

test("childcare shows only places that take the child's age", () => {
  open(<Childcare />);
  type("Child's age", "infant");
  expect(screen.getAllByRole("listitem")).toHaveLength(3);
  expect(screen.getAllByText("Openings: call to confirm")).toHaveLength(3);
});
