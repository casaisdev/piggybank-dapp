import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the app header and the connect wallet button", () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: /piggybank dapp/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /connect wallet/i })).toBeInTheDocument();
  expect(screen.getByText(/wallet not connected/i)).toBeInTheDocument();
});
