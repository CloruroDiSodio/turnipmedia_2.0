import { render, screen } from "@testing-library/react";
import YearsSince from "./YearsSince";
import { yearsSince } from "./countYears";

describe("yearsSince", () => {
  // Local dates: the count must follow the visitor's calendar day.
  test("counts a year only once the anniversary is reached", () => {
    expect(yearsSince("1994-06-24", new Date(2026, 5, 23))).toBe(31);
    expect(yearsSince("1994-06-24", new Date(2026, 5, 24))).toBe(32);
    expect(yearsSince("1994-06-24", new Date(2026, 11, 6))).toBe(32);
  });

  test("handles an earlier month and the first of the month", () => {
    expect(yearsSince("2019-06-01", new Date(2026, 4, 31))).toBe(6);
    expect(yearsSince("2019-06-01", new Date(2026, 5, 1))).toBe(7);
  });
});

describe("YearsSince", () => {
  afterEach(() => jest.useRealTimers());

  test("replaces a stale build value with today's count", () => {
    jest.useFakeTimers({ now: new Date(2027, 5, 24) });
    render(<p data-testid="age"><YearsSince date="1994-06-24" built={32} /></p>);
    expect(screen.getByTestId("age")).toHaveTextContent("33");
  });
});
