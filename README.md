# Food Store Calculator

A TypeScript calculator for computing food order prices with member and double-order discount support.

## Menu & Prices

| Item   | Price (THB) |
|--------|-------------|
| RED    | 50          |
| GREEN  | 40          |
| BLUE   | 30          |
| YELLOW | 50          |
| PINK   | 80          |
| PURPLE | 90          |
| ORANGE | 120         |

## Discount Rules

- **Double Order Discount (5%)** — Applied when ordering 2 or more of ORANGE, PINK, or GREEN
- **Member Discount (10%)** — Applied when a member card is present (calculated after double order discount)

## Project Structure

```
calculator/
  src/
    menu.ts             Menu prices and constants
    type.ts             TypeScript types
    calculator.ts       Calculation logic
  tests/
    calculator.test.ts  Unit tests
  tsconfig.json
  package.json
```

## Installation

```bash
npm install
```

## Running Tests

```bash
npx ts-node tests/calculator.test.ts
```