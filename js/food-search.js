import { getShanghaiDiscoveryIds, shanghaiGroups } from "../data/foods/shanghai-discovery.js";
import { foods } from "../data/foods.js";
import { foodFamilies } from "../data/foods/food-families.js";
import { foodSearchRules, unsupportedGenericQueries } from "../data/foods/search-rules.js";
import { normalizeSearchPhrase } from "./search-normalization.js";
import { APP_STATES } from "./state.js";

export const FOOD_MATCH_STATUSES = Object.freeze({
  MATCH: "MATCH",
  AMBIGUOUS: APP_STATES.AMBIGUOUS,
  NOT_FOUND: APP_STATES.NOT_FOUND,
});

const PREPARATION_MODIFIERS = Object.freeze({
  boiled: "hard",
  fried: "pan",
});

function removePreparation(phrase, preparation) {
  const tokens = phrase.split(" ");
  const preparationIndex = tokens.indexOf(preparation);

  if (preparationIndex === -1) return phrase;

  const modifier = PREPARATION_MODIFIERS[preparation];
  if (modifier && tokens[preparationIndex - 1] === modifier) {
    tokens.splice(preparationIndex - 1, 2);
  } else {
    tokens.splice(preparationIndex, 1);
  }

  return tokens.join(" ");
}

function getFoodPhrases(food) {
  return [...new Set([food.name, ...food.aliases].map(normalizeSearchPhrase))];
}

function containsAllQueryTokens(phrase, queryTokens) {
  const phraseTokens = new Set(phrase.split(" "));
  return queryTokens.every((token) => phraseTokens.has(token));
}

function createResult(status, candidates, query, strategy = null) {
  return {
    status,
    matches: candidates.map((candidate) => candidate.food),
    strategy,
    query,
  };
}

export function searchFoods(parsedInput, catalog = foods) {
  const queryText = normalizeSearchPhrase(parsedInput?.foodText ?? "");
  const preparation = parsedInput?.preparation ?? null;
  const query = Object.freeze({ foodText: queryText, preparation });
  const queryTokenSet = new Set(queryText.split(" "));

  if (!queryText || parsedInput?.isValid === false) {
    return createResult(FOOD_MATCH_STATUSES.NOT_FOUND, [], query);
  }

  if (unsupportedGenericQueries.some((phrase) => normalizeSearchPhrase(phrase) === queryText)) {
    return createResult(FOOD_MATCH_STATUSES.NOT_FOUND, [], query);
  }

  const discoveryIds = getShanghaiDiscoveryIds(queryText);
  if (discoveryIds) {
    const matches = discoveryIds.map((id) => catalog.find((food) => food.id === id))
      .filter((food) => food && (!preparation || food.preparation === preparation));
    const result = createResult(matches.length ? FOOD_MATCH_STATUSES.AMBIGUOUS : FOOD_MATCH_STATUSES.NOT_FOUND,
      matches.map((food) => ({ food })), query, "related-discovery");
    result.matchGroups = shanghaiGroups.map((group) => ({ ...group,
      foodIds: group.foodIds.filter((id) => matches.some((food) => food.id === id)),
    })).filter((group) => group.foodIds.length);
    return result;
  }

  // An umbrella name asks the user to choose a supported variety/preparation.
  // Explicit aliases and groups never discard unrecognized recipe ingredients.
  for (const family of foodFamilies) {
    const group = family.groups?.find((entry) =>
      entry.queries.some((phrase) => normalizeSearchPhrase(phrase) === queryText));
    const isParent = Boolean(group) || family.parentQueries.some((phrase) => normalizeSearchPhrase(phrase) === queryText);
    const member = family.members.find((entry) =>
      entry.queries.some((phrase) => normalizeSearchPhrase(phrase) === queryText));
    if (!isParent && !member) continue;
    const ids = new Set(isParent ? group?.foodIds ?? family.members.map((entry) => entry.foodId) : [member.foodId]);
    const matches = catalog.filter((food) => ids.has(food.id) && (!preparation || food.preparation === preparation));
    const requiresChoice = isParent && family.requireParentChoice &&
      (!preparation || family.requireIdentityChoice);
    return createResult(
      matches.length === 0 ? FOOD_MATCH_STATUSES.NOT_FOUND :
        matches.length === 1 && !requiresChoice
          ? FOOD_MATCH_STATUSES.MATCH : FOOD_MATCH_STATUSES.AMBIGUOUS,
      matches.map((food) => ({ food })), query, isParent ? "family" : "exact",
    );
  }

  const candidates = catalog
    .filter((food) => {
      const rule = foodSearchRules[food.id];
      const preparationMatches = !preparation || food.preparation === preparation ||
        rule?.additionalPreparations?.includes(preparation);
      const contextMatches = !rule?.requiredQueryTokenGroups ||
        rule.requiredQueryTokenGroups.every((group) => group.some((token) => queryTokenSet.has(token)));
      return preparationMatches && contextMatches;
    })
    .map((food) => {
      const namePhrase = normalizeSearchPhrase(food.name);
      const phrases = getFoodPhrases(food);
      const corePhrases = preparation
        ? phrases.map((phrase) => removePreparation(phrase, preparation))
        : [];
      const coreNamePhrase = preparation
        ? removePreparation(namePhrase, preparation)
        : namePhrase;

      return { food, namePhrase, coreNamePhrase, phrases, corePhrases };
    });

  const exactCandidates = candidates.filter(
    ({ phrases, corePhrases }) =>
      phrases.includes(queryText) || corePhrases.includes(queryText),
  );

  if (exactCandidates.length > 0) {
    return createResult(
      exactCandidates.length === 1
        ? FOOD_MATCH_STATUSES.MATCH
        : FOOD_MATCH_STATUSES.AMBIGUOUS,
      exactCandidates,
      query,
      "exact",
    );
  }

  const queryTokens = queryText.split(" ");
  const nameTokenCandidates = candidates.filter(
    ({ namePhrase, coreNamePhrase }) =>
      [namePhrase, coreNamePhrase].some((phrase) =>
        containsAllQueryTokens(phrase, queryTokens),
      ),
  );
  const tokenCandidates =
    nameTokenCandidates.length > 0
      ? nameTokenCandidates
      : candidates.filter(({ phrases, corePhrases }) =>
          [...phrases, ...corePhrases].some((phrase) =>
            containsAllQueryTokens(phrase, queryTokens),
          ),
        );

  if (tokenCandidates.length === 0) {
    return createResult(FOOD_MATCH_STATUSES.NOT_FOUND, [], query);
  }

  return createResult(
    tokenCandidates.length === 1
      ? FOOD_MATCH_STATUSES.MATCH
      : FOOD_MATCH_STATUSES.AMBIGUOUS,
    tokenCandidates,
    query,
    "token",
  );
}
