const { test } = require("node:test");
const assert = require("node:assert");
const { versLeWeekEnd } = require("./countdown.js");

test("lundi 9h -> encore des jours", () => {
  assert.match(versLeWeekEnd(new Date(2025, 0, 6, 9, 0)), /^Encore \d+j \d+h \d+min/);
});

test("vendredi 17h -> moins d'une heure, l'angoisse monte", () => {
  assert.match(versLeWeekEnd(new Date(2025, 0, 10, 17, 0)), /1h/);
});

test("vendredi 18h01 -> C'EST LE WEEK-END", () => {
  assert.strictEqual(versLeWeekEnd(new Date(2025, 0, 10, 18, 1)), "C'est le week-end 🎉");
});

test("samedi 3h -> week-end quand même", () => {
  assert.strictEqual(versLeWeekEnd(new Date(2025, 0, 11, 3, 0)), "C'est le week-end 🎉");
});
