/** Shared exact-phrase normalization for matching and catalog collision checks. */
import { normalizeInput } from "./input-parser.js";

function singularizeToken(token) {
  if (token.length <= 3 || !token.endsWith("s") || token.endsWith("ss")) {
    return token;
  }

  if (token.endsWith("ies")) return `${token.slice(0, -3)}y`;
  if (/(ches|shes|xes|zes|ses)$/.test(token)) return token.slice(0, -2);

  return token.slice(0, -1);
}

export function normalizeSearchPhrase(value) {
  return normalizeInput(value)
    .replace(/[.\-]+/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map(singularizeToken)
    .join(" ");
}

