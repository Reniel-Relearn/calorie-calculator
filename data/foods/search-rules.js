import { freezeCatalog } from "./freeze-catalog.js";

// Reviewed identity constraints, not general cooking-method equivalences.
export const foodSearchRules = freezeCatalog({
  "cooked-white-rice": {
    additionalPreparations: ["boiled"],
    reason: "Legacy PhilFCT A020 source is Rice, well-milled, boiled; retain its existing boiled-white-rice alias without changing the record.",
  },
  "mung-bean-soup-with-shrimp": {
    requiredQueryTokenGroups: [["shrimp"], ["mung", "munggo"]],
    reason: "PhilFCT R077 is mung bean soup with shrimp. Require both identities; do not substitute it for generic munggo, shrimp or other shrimp soup.",
  },
});

// These client/ingredient queries have no approved generic soup/bean record.
// Do not substitute either shrimp soup or a mung-bean-filled bun.
export const unsupportedGenericQueries = freezeCatalog([
  "munggo", "mongo", "monggo", "mung bean", "mung bean soup", "munggo soup",
  "mongo bean soup", "monggo bean soup", "ginisang munggo", "ginisang mongo",
]);
