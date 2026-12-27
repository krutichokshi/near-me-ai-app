import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

test("the home page shows the app's working title", () => {
  render(<Home />);
  expect(
    screen.getByRole("heading", { level: 1, name: "Neighbourhood Explorer" }),
  ).toBeInTheDocument();
});
