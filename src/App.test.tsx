import { cleanup, createEvent, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, test } from "vitest";
import App from "./App";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

/** Unmounts the app and starts it again, like a page refresh. */
function refresh() {
  cleanup();
  render(<App />);
}

function folderItem(name: string) {
  const item = screen.getByRole("button", { name: new RegExp(`^${name}`) }).closest("li");
  if (!item) throw new Error(`No folder called ${name}`);
  return within(item);
}

/** The amount after "of" in "R 500,00 of R 2 000,00", without spaces and cents. */
function budgetOf(name: string) {
  const text = folderItem(name).getByText(/ of /).textContent ?? "";
  return text.split(" of ")[1].replace(/\s/g, "").replace(/[.,]00$/, "");
}

async function addFolder(name: string, budget: string) {
  await userEvent.type(screen.getByPlaceholderText("New folder name"), name);
  await userEvent.type(screen.getByPlaceholderText("Budget"), budget);
  await userEvent.click(screen.getByRole("button", { name: "Add" }));
}

test("a first visit shows the five starting folders", () => {
  render(<App />);
  expect(screen.getAllByText(/ of /)).toHaveLength(5);
  expect(budgetOf("Petrol Expenses")).toBe("R2000");
});

test("a new folder is still there after a refresh", async () => {
  render(<App />);
  await addFolder("School Fees", "1500");
  expect(budgetOf("School Fees")).toBe("R1500");

  refresh();

  expect(budgetOf("School Fees")).toBe("R1500");
  expect(screen.getAllByText(/ of /)).toHaveLength(6);
});

test("a changed budget is still there after a refresh", async () => {
  render(<App />);
  await userEvent.click(folderItem("Petrol Expenses").getByText(/ of /));
  const input = folderItem("Petrol Expenses").getByRole("spinbutton");
  await userEvent.clear(input);
  await userEvent.type(input, "2750{Enter}");

  refresh();

  expect(budgetOf("Petrol Expenses")).toBe("R2750");
  expect(budgetOf("Food Expenses")).toBe("R3000");
});

test("a transaction filed in a new folder stays there after a refresh", async () => {
  render(<App />);
  await addFolder("School Fees", "1500");
  const folder = screen.getByRole("button", { name: /^School Fees/ });
  const drop = createEvent.drop(folder);
  Object.defineProperty(drop, "dataTransfer", { value: { getData: () => "txn-1" } });
  fireEvent(folder, drop);
  expect(screen.getByRole("button", { name: /^School Fees/ }).textContent).toBe("School Fees1");

  refresh();

  expect(screen.getByRole("button", { name: /^School Fees/ }).textContent).toBe("School Fees1");
});

test("damaged saved folders fall back to the starting folders", () => {
  for (const damaged of ["not json", "null", "{}", '[{"id":"food"}]']) {
    localStorage.setItem("income-expense-folders/folders", damaged);
    refresh();
    expect(screen.getAllByText(/ of /)).toHaveLength(5);
  }
});
