// Explicit related-food discovery. Qualifiers outside this list are never discarded.
const pork = "fried-pork-shanghai-ajinomoto-estimate";
const chicken = "fried-chicken-shanghai-panlasang-estimate";
const related = "pork-vegetable-spring-roll-recipetin-estimate";
export const shanghaiQueries = Object.freeze({
  shanghai: [pork, chicken, related],
  "lumpiang shanghai": [pork, chicken, related],
  "lumpia shanghai": [pork, chicken, related],
  "spring roll": [pork, chicken, related],
  "spring rolls": [pork, chicken, related],
  "pork shanghai": [pork, related],
  "pork lumpiang shanghai": [pork, related],
  "chicken shanghai": [chicken],
  "chicken lumpiang shanghai": [chicken],
  "pork spring roll": [pork, related],
  "pork spring rolls": [pork, related],
  "chicken spring roll": [chicken],
  "chicken spring rolls": [chicken],
});
export function getShanghaiDiscoveryIds(query) {
  // Word order may vary; every token (including qualifiers) must still match.
  const tokenKey = phrase => phrase.split(" ").sort().join(" ");
  const key = Object.keys(shanghaiQueries).find(phrase => tokenKey(phrase) === tokenKey(query));
  return key === undefined ? null : shanghaiQueries[key];
}
export const shanghaiGroups = Object.freeze([
  { label: "Filipino Lumpiang Shanghai — recipe estimates", foodIds: [pork, chicken] },
  { label: "Related spring roll — different recipe and piece size", foodIds: [related] },
]);
