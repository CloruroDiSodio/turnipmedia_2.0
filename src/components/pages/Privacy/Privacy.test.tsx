import { render, screen } from "@testing-library/react";
import Privacy from "./Privacy";

test("has the notice in English and Italian", () => {
  render(<Privacy />);
  expect(screen.getByRole("heading", { level: 2, name: "Privacy notice" })).toBeInTheDocument();
  const italian = screen.getByRole("heading", { level: 2, name: "Informativa privacy" });
  expect(italian.closest("section")).toHaveAttribute("lang", "it");
});

test("gives the contact address for data requests", () => {
  render(<Privacy />);
  for (const link of screen.getAllByRole("link", { name: "den.moscon@gmail.com" })) {
    expect(link).toHaveAttribute("href", "mailto:den.moscon@gmail.com");
  }
});

test("language links point at both sections", () => {
  render(<Privacy />);
  expect(screen.getByRole("link", { name: "English" })).toHaveAttribute("href", "#english");
  expect(screen.getByRole("link", { name: "Italiano" })).toHaveAttribute("href", "#italiano");
  expect(document.getElementById("english")).toBeInTheDocument();
  expect(document.getElementById("italiano")).toBeInTheDocument();
});
