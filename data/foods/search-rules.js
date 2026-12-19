import { freezeCatalog } from "./freeze-catalog.js";

// Reviewed identity constraints, not general cooking-method equivalences.
export const foodSearchRules = freezeCatalog({
  "fried-pork-shanghai-ajinomoto-estimate": {
    requiredQueryTokenGroups: [["shanghai", "lumpiang", "lumpia", "cookmunity", "ajinomoto"]],
    reason: "A Shanghai recipe estimate requires recipe context; generic pork keeps its existing choices.",
  },
  "fried-chicken-shanghai-panlasang-estimate": {
    requiredQueryTokenGroups: [["shanghai", "lumpiang", "lumpia", "panlasang"]],
    reason: "A chicken Shanghai recipe requires recipe context rather than silently extending generic chicken matching.",
  },
  "pork-vegetable-spring-roll-recipetin-estimate": {
    requiredQueryTokenGroups: [["spring", "recipetin"]],
    reason: "The related spring-roll estimate is offered through explicit discovery or source/recipe context.",
  },
  "cooked-white-rice": {
    additionalPreparations: ["boiled"],
    reason: "Legacy PhilFCT A020 source is Rice, well-milled, boiled; retain its existing boiled-white-rice alias without changing the record.",
  },
  "mung-bean-soup-with-shrimp": {
    requiredQueryTokenGroups: [["shrimp"], ["mung", "munggo"]],
    reason: "PhilFCT R077 is mung bean soup with shrimp. Require both identities; do not substitute it for generic munggo, shrimp or other shrimp soup.",
  },
});

// Parent munggo queries now require an explicit family choice. Qualified mixed
// recipes still need their own source; normal token matching cannot omit words.
export const unsupportedGenericQueries = freezeCatalog([]);
