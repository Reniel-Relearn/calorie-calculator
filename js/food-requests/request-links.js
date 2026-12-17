// Draft construction only. This module has no network, session or storage access.
export const SUPPORT_EMAIL = "support.caloriecheck@gmail.com";
export const ISSUE_ROOT = "https://github.com/Reniel-Relearn/calorie-calculator/issues";
export const SECURITY_REPORT_URL = "https://github.com/Reniel-Relearn/calorie-calculator/security/advisories/new";
export const REQUEST_LIMITS = Object.freeze({ food: 120, preparation: 80, brand: 80, source: 240, context: 240 });
const MAX_DRAFT_URL = 2000;
const UNSAFE_CHARACTERS = /[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069\uD800-\uDFFF]/u;
const LABELS = Object.freeze({ food: "Food name", preparation: "Preparation", brand: "Brand or variant", source: "Source or product link", context: "Food details" });

export function bugReportUrl({ useIssueForms = false } = {}) {
  if (useIssueForms) return `${ISSUE_ROOT}/new?template=bug_report.yml`;
  return `${ISSUE_ROOT}/new?${new URLSearchParams({
  title: "[Bug] CalorieCheck",
  body: "Please check existing issues first. Use synthetic examples only.\n\nSteps to reproduce:\n\nExpected result:\n\nActual result:\n\nPhone/computer and browser:\n\nDo not include passwords, tokens, email addresses, private profile/log data or security exploit details. Report security vulnerabilities privately instead.",
})}`;
}
export const BUG_REPORT_URL = bugReportUrl();

export function seedFoodRequest(parsed = {}) {
  const food = typeof parsed?.foodText === "string" ? parsed.foodText : "";
  return { food: food.slice(0, REQUEST_LIMITS.food), preparation: typeof parsed?.preparation === "string" ? parsed.preparation.slice(0, REQUEST_LIMITS.preparation) : "", shortened: food.length > REQUEST_LIMITS.food };
}

export function prepareFoodRequest(values = {}, { useIssueForms = false } = {}) {
  const errors = {}, request = {};
  for (const [key, limit] of Object.entries(REQUEST_LIMITS)) {
    const value = values?.[key] ?? "";
    if (typeof value !== "string" || UNSAFE_CHARACTERS.test(value)) {
      errors[key] = `${LABELS[key]} must be plain text on one line.`;
      continue;
    }
    request[key] = value.trim();
    if (request[key].length > limit) errors[key] = `Use ${limit} characters or fewer.`;
  }
  if (!errors.food && !request.food) errors.food = "Enter the food name you want to request.";
  if (!errors.source && request.source) {
    try {
      const url = new URL(request.source);
      if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) throw new Error();
    } catch { errors.source = "Use a full http or https source link without login details, or leave it empty."; }
  }
  if (values?.privacyReviewed !== true) errors.privacyReviewed = "Confirm that your request contains food details only.";
  if (Object.keys(errors).length) return { ok: false, errors };

  const subject = "CalorieCheck food request";
  const entries = Object.keys(REQUEST_LIMITS).filter(key => request[key]);
  const body = ["Please review this food for the curated CalorieCheck catalog.", "", ...entries.map(key => `${LABELS[key]}: ${request[key]}`), "", "A request is not a verified nutrition source or a promise of inclusion."].join("\r\n");
  const mailto = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  // Indented code blocks keep user text from becoming Markdown images/mentions/HTML.
  const githubBody = ["Food request for maintainer review. Nutrition and serving data require source verification.", "", ...entries.flatMap(key => [`### ${LABELS[key]}`, "", `    ${request[key]}`, ""])].join("\n");
  const github = `${ISSUE_ROOT}/new?${new URLSearchParams(useIssueForms
    ? { template: "food_request.yml", title: `[Food request] ${request.food}`, ...request }
    : { title: `[Food request] ${request.food}`, body: githubBody })}`;
  return Object.freeze({ ok: true, request: Object.freeze(request), subject, body,
    details: `To: ${SUPPORT_EMAIL}\r\nSubject: ${subject}\r\n\r\n${body}`,
    mailtoUrl: mailto.length <= MAX_DRAFT_URL ? mailto : null,
    githubUrl: github.length <= MAX_DRAFT_URL ? github : null });
}
