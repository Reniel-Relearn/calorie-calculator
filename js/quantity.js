// Per-entry typo guards. Limits apply to the entered unit, before conversion.
const limits = Object.freeze({
  grams: 10_000,
  milliliters: 10_000,
  cups: 50,
  pieces: 100,
  servings: 100,
});

export function quantityError(quantity, unit) {
  if (quantity == null) return "Enter an amount.";
  if (!Number.isFinite(quantity)) return "Enter a valid number.";
  if (quantity <= 0) return "Enter an amount greater than zero.";
  if (quantity < 0.000001) return "Enter an amount of at least 0.000001.";
  const limit = limits[unit];
  if (quantity > limit) {
    const label = { grams: "g", milliliters: "mL" }[unit] ?? unit;
    return `Maximum amount is ${limit.toLocaleString("en-US")} ${label} per entry.`;
  }
  return null;
}

// Both quantity columns use numeric(14,6). A converted portion can round to zero.
export function normalizedQuantityError(amount) {
  if (!Number.isFinite(amount) || amount > 99_999_999.999999) {
    return "This portion is too large to save. Reduce the amount.";
  }
  return amount < 0.0000005 ? "This portion is too small to save. Increase the amount." : null;
}
