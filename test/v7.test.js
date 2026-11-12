import assert from "node:assert/strict";
import { check, bindEvents } from "../src/index.js";
import cardBindings from "../samples/v7/cardGrid/bindings.json" with { type: "json" };
import cardActions from "../samples/v7/cardGrid/actions.js";
import tableBindings from "../samples/v7/tableWithSearch/bindings.json" with { type: "json" };
import tableActions from "../samples/v7/tableWithSearch/actions.js";
import formBindings from "../samples/v7/formEvents/bindings.json" with { type: "json" };
import formActions from "../samples/v7/formEvents/actions.js";

const mockContainer = {
  nodeType: 1,
  addEventListener: () => {}
};

console.log("Running v7 Suite Verification...");

// 1. Card Grid
const cardResult = check(mockContainer, cardBindings, cardActions);
assert.ok(cardResult, "Card Grid bindings & actions check must succeed");
console.log("✔ Card Grid Check passed");

// 2. Table With Search
const tableResult = check(mockContainer, tableBindings, tableActions);
assert.ok(tableResult, "Table With Search bindings & actions check must succeed");
console.log("✔ Table With Search Check passed");

// 3. Form Events
const formResult = check(mockContainer, formBindings, formActions);
assert.ok(formResult, "Form Events bindings & actions check must succeed");
console.log("✔ Form Events Check passed");

// 4. Invalid bindings guard test
assert.throws(() => {
  check(mockContainer, [{ event: "click", selector: "" }], {});
}, /bindings\[0\] must be an object with exactly three non-empty string properties/, "Must enforce 3 string properties");
console.log("✔ Strict 3-property guard check passed");

console.log("\nAll v7 Tests Passed Successfully!");

