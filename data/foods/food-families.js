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
]);

export function getFoodVariety(foodId) {
  for (const family of foodFamilies) {
    const member = family.members.find((entry) => entry.foodId === foodId);
    if (member) return member.variety;
  }
  return null;
}
