import { test } from "node:test";
import assert from "node:assert/strict";
import { getReminderStatus, getReminderText, normalizeTask } from "../src/utils/taskUtils.js";

const TODAY = "2026-12-21";
const task = (dueDate, extra) => normalizeTask({ id: 1, title: "Sample", dueDate, ...extra });

test("sample dates", () => {
  const cases = [
    ["2026-12-18", "overdue"],
    ["2026-12-20", "overdue"],
    ["2026-12-21", "today"],
    ["2026-12-22", "upcoming"],
    ["2026-12-24", "upcoming"],
    ["2026-12-25", ""],
    ["", ""]
  ];
  for (const [date, expected] of cases) {
    assert.equal(getReminderStatus(task(date), TODAY), expected, date);
  }
});

test("reminder setting, completion and year end", () => {
  assert.equal(getReminderStatus(task("2026-12-28", { remindDays: 7 }), TODAY), "upcoming");
  assert.equal(getReminderStatus(task("2026-12-22", { remindDays: -1 }), TODAY), "");
  assert.equal(getReminderStatus(task("2026-12-18", { completed: true }), TODAY), "");
  assert.equal(getReminderText(task("2027-01-01"), "2026-12-31"), "Due in 1 day");
});
