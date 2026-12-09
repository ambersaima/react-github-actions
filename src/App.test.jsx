
import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App.jsx";

describe("App", () => {
  it("renders the application heading", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: /build\. test\. automate\./i })
    ).toBeInTheDocument();
  });

  it("increases the counter when Increase is clicked", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /increase/i }));

    expect(screen.getByLabelText(/current count/i)).toHaveTextContent("1");
  });

  it("resets the counter to zero", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /increase/i }));
    fireEvent.click(screen.getByRole("button", { name: /reset/i }));

    expect(screen.getByLabelText(/current count/i)).toHaveTextContent("0");
  });
});
