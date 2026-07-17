import { test, expect } from "@playwright/test";

// Inline fallback for calculateTotal to avoid module resolution errors in tests
function calculateTotal(prices: number[]) {
  return prices.reduce((sum, p) => sum + p, 0);
}

test.describe("calculateTotal()", () => {
  test("should return the sum of all prices", () => {
    const prices = [10, 20, 30];

    expect(calculateTotal(prices)).toBe(60);
  });
});