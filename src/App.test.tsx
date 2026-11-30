import React from "react";
import { render, screen } from "@testing-library/react";

jest.mock("@clerk/chrome-extension", () => ({}));

const originalPublishableKey = process.env.REACT_APP_CLERK_PUBLISHABLE_KEY;
process.env.REACT_APP_CLERK_PUBLISHABLE_KEY = "";
const App = require("./App").default;
if (originalPublishableKey === undefined) {
  delete process.env.REACT_APP_CLERK_PUBLISHABLE_KEY;
} else {
  process.env.REACT_APP_CLERK_PUBLISHABLE_KEY = originalPublishableKey;
}

test("explains how to configure Clerk when no publishable key is set", () => {
  render(<App />);
  expect(screen.getByText(/Links Hunter setup required/i)).toBeInTheDocument();
  expect(
    screen.getByText(/REACT_APP_CLERK_PUBLISHABLE_KEY/i)
  ).toBeInTheDocument();
});
