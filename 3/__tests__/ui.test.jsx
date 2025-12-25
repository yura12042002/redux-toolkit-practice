import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import Root from "../src/Root.jsx";

test("Initial render shows value 0", () => {
  render(<Root />);
  expect(screen.getByTestId("value")).toHaveTextContent("0");
});

test("Buttons and inputs work with Redux store", () => {
  render(<Root />);

  fireEvent.click(screen.getByTestId("inc")); // +1
  expect(screen.getByTestId("value")).toHaveTextContent("1");

  // step = 5
  fireEvent.change(screen.getByTestId("step-input"), { target: { value: "5" } });

  fireEvent.click(screen.getByTestId("inc")); // +5
  expect(screen.getByTestId("value")).toHaveTextContent("6");

  fireEvent.click(screen.getByTestId("dec")); // -5
  expect(screen.getByTestId("value")).toHaveTextContent("1");

  // amount = 10 (default)
  fireEvent.click(screen.getByTestId("add-amount")); // +10
  expect(screen.getByTestId("value")).toHaveTextContent("11");

  fireEvent.click(screen.getByTestId("reset")); // value=0, step stays 5
  expect(screen.getByTestId("value")).toHaveTextContent("0");

  // after reset, increment should still use step=5
  fireEvent.click(screen.getByTestId("inc"));
  expect(screen.getByTestId("value")).toHaveTextContent("5");
});
