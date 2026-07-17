import { test, expect } from "@playwright/test";
import { calculateTotal } from "../../src/utils/calculateTotal";

test.describe("calculateTotal()", () => {
  test("should return the sum of all prices", () => {
    const prices = [10, 20, 30];

    expect(calculateTotal(prices)).toBe(60);
  });
});