import assert from "node:assert/strict";
import { MenuItem } from "../src/menu";
import { calculatePrice, calculateSubtotal } from "../src/calculator";

let passed = 0;
let failed = 0;

function test(name: string, fn: () => void): void {
  try {
    fn();
    console.log(`  PASS: ${name}`);
    passed++;
  } catch (err: any) {
    console.log(`  FAIL: ${name}`);
    console.log(`     ${err.message}`);
    failed++;
  }
}

console.log("\nSubtotal Calculation");

test("Red set: 1x should be 50 THB", () => {
  const result = calculateSubtotal({
    items: [{ item: MenuItem.RED, quantity: 1 }],
    hasMemberCard: false,
  });
  assert.equal(result, 50);
});

test("Red + Green: should be 90 THB", () => {
  const result = calculateSubtotal({
    items: [
      { item: MenuItem.RED, quantity: 1 },
      { item: MenuItem.GREEN, quantity: 1 },
    ],
    hasMemberCard: false,
  });
  assert.equal(result, 90);
});

test("All 7 items x1: should sum correctly", () => {
  const result = calculateSubtotal({
    items: [
      { item: MenuItem.RED, quantity: 1 },
      { item: MenuItem.GREEN, quantity: 1 },
      { item: MenuItem.BLUE, quantity: 1 },
      { item: MenuItem.YELLOW, quantity: 1 },
      { item: MenuItem.PINK, quantity: 1 },
      { item: MenuItem.PURPLE, quantity: 1 },
      { item: MenuItem.ORANGE, quantity: 1 },
    ],
    hasMemberCard: false,
  });
  assert.equal(result, 50 + 40 + 30 + 50 + 80 + 90 + 120);
});

console.log("\nMember Card Discount (10%)");

test("Red+Green (90 THB) with member card → 81 THB", () => {
  const { total } = calculatePrice({
    items: [
      { item: MenuItem.RED, quantity: 1 },
      { item: MenuItem.GREEN, quantity: 1 },
    ],
    hasMemberCard: true,
  });
  assert.equal(total, 81);
});

test("No member card → no discount", () => {
  const { memberDiscount } = calculatePrice({
    items: [{ item: MenuItem.RED, quantity: 1 }],
    hasMemberCard: false,
  });
  assert.equal(memberDiscount, 0);
});

console.log("\nDouble Order Discount (5%)");

test("2x Orange (240 THB) → 5% off → 228 THB", () => {
  const { total, doubleOrderDiscount } = calculatePrice({
    items: [{ item: MenuItem.ORANGE, quantity: 2 }],
    hasMemberCard: false,
  });
  assert.equal(doubleOrderDiscount, 12);
  assert.equal(total, 228);
});

test("2x Pink (160 THB) → 5% off → 152 THB", () => {
  const { total } = calculatePrice({
    items: [{ item: MenuItem.PINK, quantity: 2 }],
    hasMemberCard: false,
  });
  assert.equal(total, 152);
});

test("2x Green (80 THB) → 5% off → 76 THB", () => {
  const { total } = calculatePrice({
    items: [{ item: MenuItem.GREEN, quantity: 2 }],
    hasMemberCard: false,
  });
  assert.equal(total, 76);
});

test("1x Orange → no double order discount", () => {
  const { doubleOrderDiscount } = calculatePrice({
    items: [{ item: MenuItem.ORANGE, quantity: 1 }],
    hasMemberCard: false,
  });
  assert.equal(doubleOrderDiscount, 0);
});

test("2x Red → no double order discount (Red is not in eligible list)", () => {
  const { doubleOrderDiscount } = calculatePrice({
    items: [{ item: MenuItem.RED, quantity: 2 }],
    hasMemberCard: false,
  });
  assert.equal(doubleOrderDiscount, 0);
});

console.log("\nCombined Discounts");

test("2x Orange with member card: 240 → -5% → 228 → -10% → 205.20 THB", () => {
  const { total } = calculatePrice({
    items: [{ item: MenuItem.ORANGE, quantity: 2 }],
    hasMemberCard: true,
  });
  assert.equal(total, 205.2);
});

test("1x Red + 2x Orange with member card → both discounts applied", () => {
  const { subtotal, doubleOrderDiscount, memberDiscount, total } =
    calculatePrice({
      items: [
        { item: MenuItem.RED, quantity: 1 },
        { item: MenuItem.ORANGE, quantity: 2 },
      ],
      hasMemberCard: true,
    });
  assert.equal(subtotal, 290);
  assert.equal(doubleOrderDiscount, 14.5);
  assert.equal(memberDiscount, 27.55);
  assert.equal(total, 247.95);
});

console.log(`\n${"-".repeat(40)}`);
console.log(`Results: ${passed} passed, ${failed} failed`);
if (failed > 0) {
  process.exit(1);
}