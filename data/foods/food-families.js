import { freezeCatalog } from "./freeze-catalog.js";

// Search/presentation metadata stays separate from the unchanged V1 food records.
export const foodFamilies = freezeCatalog([
  {
    id: "banana",
    parentQueries: ["banana", "saging"],
    members: [
      { foodId: "banana", variety: "Variety unspecified", queries: ["generic banana", "unspecified banana", "regular banana"] },
      { foodId: "saba-banana", variety: "Saba", queries: ["saba", "saba banana", "banana saba", "saging saba"] },
      { foodId: "banana-lakatan", variety: "Lakatan", queries: ["lakatan", "lacatan", "lakatan banana", "lacatan banana", "banana lakatan", "saging lakatan"] },
    ],
  },
  {
    id: "munggo",
    parentQueries: ["mungo", "munggo", "monggo", "mongo", "mung bean", "mung beans"],
    requireParentChoice: true,
    groups: [{
      queries: ["ginisang mungo", "ginisang munggo", "ginisang monggo", "ginisang mongo", "mung bean soup", "mungo soup", "munggo soup", "monggo soup", "mongo soup", "mungo bean soup", "munggo bean soup", "mongo bean soup", "monggo bean soup",
        "ginisang mungo with shrimp", "ginisang munggo with shrimp", "ginisang monggo with shrimp", "ginisang mongo with shrimp",
        "ginisang munggo sa hipon", "ginisang mungo sa hipon", "ginisang monggo sa hipon", "ginisang mongo sa hipon"],
      foodIds: ["mung-bean-soup-with-shrimp"],
    }],
    members: [
      { foodId: "boiled-green-mung-beans", variety: "Plain green beans; no sautéed ingredients", queries: ["boiled mungo", "boiled munggo", "boiled monggo", "boiled mongo", "boiled mung beans"] },
      { foodId: "mung-bean-soup-with-shrimp", variety: "Cooked shrimp soup; sautéing, kalabasa and okra not verified", queries: [
        "mungo with shrimp", "munggo with shrimp", "monggo with shrimp", "mongo with shrimp",
        "munggo sa hipon", "mungo sa hipon", "monggo sa hipon", "mongo sa hipon",
        "mungo bean soup with shrimp", "munggo bean soup with shrimp", "monggo bean soup with shrimp", "mongo bean soup with shrimp", "mung bean soup with hipon",
      ] },
    ],
  },
  {
    id: "okra",
    parentQueries: ["okra", "ladyfinger"],
    requireParentChoice: true,
    members: [{ foodId: "boiled-okra", variety: "Boiled; without added sauce or oil", queries: [] }],
  },
  {
    id: "shrimp",
    parentQueries: ["shrimp", "hipon", "boiled shrimp", "boiled hipon", "nilagang hipon"],
    requireParentChoice: true,
    requireIdentityChoice: true,
    members: [{ foodId: "boiled-suwahe-shrimp", variety: "Suwahe species; edible flesh only", queries: [] }],
  },
  {
    id: "kalabasa",
    parentQueries: ["kalabasa", "kalabasa bunga", "pumpkin", "squash"],
    requireParentChoice: true,
    requireIdentityChoice: true,
    members: [
      { foodId: "kalabasa-squash-unspecified", variety: "Cucurbita maxima; preparation not specified by source", queries: [] },
      { foodId: "boiled-winter-squash-mext-06049", variety: "Boiled winter squash; Japanese reference, not every kalabasa variety", queries: [] },
    ],
  },
]);

export function getFoodVariety(foodId) {
  for (const family of foodFamilies) {
    const member = family.members.find((entry) => entry.foodId === foodId);
    if (member) return member.variety;
  }
  return null;
}
