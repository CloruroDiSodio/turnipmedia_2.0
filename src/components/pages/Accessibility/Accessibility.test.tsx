import { render, screen } from "@testing-library/react";
import Accessibility from "./Accessibility";

test("has the statement in English and Italian", () => {
  render(<Accessibility />);
  expect(screen.getByRole("heading", { level: 2, name: "Accessibility statement" })).toBeInTheDocument();
  const italian = screen.getByRole("heading", { level: 2, name: "Dichiarazione di accessibilità" });
  expect(italian.closest("section")).toHaveAttribute("lang", "it");
});

test("gives a way to report problems", () => {
  render(<Accessibility />);
  const links = screen.getAllByRole("link", { name: "den.moscon@gmail.com" });
  expect(links).toHaveLength(2);
  for (const link of links) expect(link).toHaveAttribute("href", "mailto:den.moscon@gmail.com");
});
