import { quantityError } from "./quantity.js";
import { fieldQuantityError, renderQuantityError } from "./quantity-field.js";
import { parseFoodInput } from "./input-parser.js";
import { convertServing } from "./serving-converter.js";
import { supportedUnitKeys, getAdjustmentStep, parseServingChoice, validateDiscreteServing } from "./serving-options.js";
import { icon } from "./sheets.js";
import { APP_STATES } from "./state.js";
import { getFoodVariety } from "../data/foods/food-families.js";
import { createFoodRequestView } from "./food-requests/request-view.js";

const MISSING_VALUE = "—";

const STATE_ELEMENT_IDS = Object.freeze({
  [APP_STATES.IDLE]: "state-idle",
  [APP_STATES.ANALYZING]: "state-analyzing",
  [APP_STATES.AMBIGUOUS]: "state-ambiguous",
  [APP_STATES.NEEDS_AMOUNT]: "state-needs-amount",
  [APP_STATES.SUCCESS]: "state-success",
  [APP_STATES.NOT_FOUND]: "state-not-found",
  [APP_STATES.INVALID]: "state-invalid",
});

const STATE_ANNOUNCEMENTS = Object.freeze({
  [APP_STATES.IDLE]: "Food search ready.",
  [APP_STATES.ANALYZING]: "Analyzing your food.",
  [APP_STATES.AMBIGUOUS]: "Food match choices available.",
  [APP_STATES.NEEDS_AMOUNT]: "Amount required.",
  [APP_STATES.SUCCESS]: "Nutrition result ready.",
  [APP_STATES.NOT_FOUND]: "Food not found.",
  [APP_STATES.INVALID]: "Validation error.",
});

function getRequiredElement(id) {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Missing required UI element: #${id}`);
  return element;
}

function formatNumber(value, maximumFractionDigits) {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return MISSING_VALUE;
  }

  return new Intl.NumberFormat(undefined, {
    maximumFractionDigits,
    minimumFractionDigits: 0,
  }).format(value);
}

function formatQuantity(value) {
  return formatNumber(value, 2);
}

export function formatNutrient(value, maximumFractionDigits, unit) {
  const formattedValue = formatNumber(value, maximumFractionDigits);
  return formattedValue === MISSING_VALUE
    ? MISSING_VALUE
    : `${formattedValue} ${unit}`;
}

function formatUnitQuantity(quantity, unit) {
  if (unit === "grams") return `${formatQuantity(quantity)} g`;
  if (unit === "milliliters") return `${formatQuantity(quantity)} mL`;

  const singularUnits = {
    pieces: "piece",
    cups: "cup",
    servings: "serving",
  };
  const label = quantity === 1 ? singularUnits[unit] ?? unit : unit;
  return `${formatQuantity(quantity)} ${label}`;
}

function formatServing(servingInput, food) {
  if (servingInput.servingDescriptor) {
    const descriptor = food.servingDescriptors?.[servingInput.servingDescriptor];
    const descriptorUnit = descriptor?.unit ?? "pieces";
    const unit =
      servingInput.quantity === 1 && descriptorUnit === "pieces"
        ? "piece"
        : descriptorUnit;
    return `${formatQuantity(servingInput.quantity)} ${servingInput.servingDescriptor} ${unit}`;
  }

  return formatUnitQuantity(servingInput.quantity, servingInput.unit);
}

function formatNormalizedServing(conversion) {
  if (conversion.conversionType.startsWith("direct-")) return null;

  const unit = { ml: "mL", g: "g", piece: "reference pieces", serving: "recipe servings" }[conversion.normalizedUnit];
  return `${formatNumber(conversion.normalizedAmount, 1)} ${unit} normalized`;
}

function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function titleCase(value) {
  return `${value.charAt(0).toUpperCase()}${value.slice(1)}`;
}

function getServingChoices(food) {
  const choices = [];

  for (const unit of supportedUnitKeys(food)) {
    const labels = {
      grams: "Grams (g)",
      milliliters: "Milliliters (mL)",
    };
    choices.push({
      value: `unit:${unit}`,
      label: labels[unit] ?? titleCase(unit),
    });
  }

  for (const [descriptor, metadata] of Object.entries(
    food.servingDescriptors ?? {},
  )) {
    const unitLabel = metadata.unit === "pieces" ? "piece" : metadata.unit;
    choices.push({
      value: `descriptor:${descriptor}`,
      label: `${titleCase(descriptor)} (${unitLabel})`,
    });
  }

  return choices;
}

function getAdjustmentPresentation(servingInput) {
  if (servingInput.servingDescriptor) {
    return {
      context: "adjusts by 1",
      step: 1,
      unitLabel: servingInput.servingDescriptor,
    };
  }

  const unitLabels = {
    grams: "g",
    milliliters: "mL",
    cups: servingInput.quantity === 1 ? "cup" : "cups",
    pieces: servingInput.quantity === 1 ? "piece" : "pieces",
    servings: servingInput.quantity === 1 ? "serving" : "servings",
  };

  const step = getAdjustmentStep(servingInput);

  return {
    context: `adjusts by ${formatQuantity(step)}`,
    step,
    unitLabel: unitLabels[servingInput.unit] ?? "serving",
  };
}

export function createUI(handlers) {
  const foodRequest = createFoodRequestView();
  let announcementToken = 0;
  let committedServingValue = "";
  let selectedFood = null;
  let resultServing = null;
  const states = Object.fromEntries(
    Object.entries(STATE_ELEMENT_IDS).map(([state, id]) => [
      state,
      getRequiredElement(id),
    ]),
  );

  const elements = {
    app: getRequiredElement("app"),
    stateAnnouncement: getRequiredElement("state-announcement"),
    foodSearchForm: getRequiredElement("food-search-form"),
    foodQuery: getRequiredElement("food-query"),
    foodQueryError: getRequiredElement("food-query-error"),
    analyzeFoodButton: getRequiredElement("analyze-food-button"),
    advancedDetails: document.querySelector(".advanced-input"),
    advancedForm: getRequiredElement("advanced-input-form"),
    advancedFood: getRequiredElement("advanced-food"),
    advancedInputError: getRequiredElement("advanced-input-error"),
    advancedAmount: getRequiredElement("advanced-amount"),
    advancedUnit: getRequiredElement("advanced-unit"),
    advancedPreparation: getRequiredElement("advanced-preparation"),
    advancedAnalyzeButton: getRequiredElement("advanced-analyze-button"),
    matchList: getRequiredElement("match-list"),
    editAmbiguousSearch: getRequiredElement("edit-ambiguous-search"),
    needsAmountForm: getRequiredElement("needs-amount-form"),
    needsAmountFood: getRequiredElement("needs-amount-food"),
    needsAmountValue: getRequiredElement("needs-amount-value"),
    needsAmountUnit: getRequiredElement("needs-amount-unit"),
    needsAmountError: getRequiredElement("needs-amount-error"),
    resultFoodName: getRequiredElement("result-food-name"),
    resultDescription: getRequiredElement("result-description"),
    resultCalories: getRequiredElement("result-calories"),
    resultServing: getRequiredElement("result-serving"),
    resultNormalizedServing: getRequiredElement("result-normalized-serving"),
    resultProtein: getRequiredElement("result-protein"),
    resultCarbs: getRequiredElement("result-carbs"),
    resultFat: getRequiredElement("result-fat"),
    resultFiber: getRequiredElement("result-fiber"),
    resultSugar: getRequiredElement("result-sugar"),
    resultSodium: getRequiredElement("result-sodium"),
    resultMatchDescription: getRequiredElement("result-match-description"),
    addToLog: getRequiredElement("add-to-log"),
    foodLogStatus: getRequiredElement("food-log-status"),
    foodLogFeedback: getRequiredElement("food-log-feedback"),
    viewTodayLog: getRequiredElement("view-today-log"),
    missingNote: getRequiredElement("result-missing-note"),
    resultSource: getRequiredElement("result-source"),
    servingAdjustment: getRequiredElement("serving-adjustment"),
    servingAdjustmentContext: getRequiredElement("serving-adjustment-context"),
    servingAdjustmentUnit: getRequiredElement("serving-adjustment-unit"),
    servingAdjustmentError: getRequiredElement("serving-adjustment-error"),
    decreaseServing: getRequiredElement("decrease-serving"),
    increaseServing: getRequiredElement("increase-serving"),
    analyzeAnother: getRequiredElement("analyze-another"),
    changeAmount: getRequiredElement("change-amount"),
    tryAnotherSearch: getRequiredElement("try-another-search"),
    invalidMessage: getRequiredElement("invalid-message"),
    editInvalidSearch: getRequiredElement("edit-invalid-search"),
  };

  function announce(message) {
    const token = ++announcementToken;
    elements.stateAnnouncement.textContent = "";
    queueMicrotask(() => {
      if (token === announcementToken) {
        elements.stateAnnouncement.textContent = message;
      }
    });
  }

  elements.advancedDetails.querySelector("summary").prepend(icon("M2 5h4m4 0h12M2 12h12m4 0h4M2 19h6m4 0h10M10 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M12 19a2 2 0 1 1-4 0 2 2 0 1 1 4 0"));
  let logDate;
  const clearQuery = getRequiredElement("clear-query");
  const calculateButton = elements.needsAmountForm.querySelector("button[type=submit]");
  const advancedAmountError = getRequiredElement("advanced-amount-error");

  function validateQuery() {
    const parsed = parseFoodInput(elements.foodQuery.value);
    const message = parsed.quantity === null ? null
      : quantityError(parsed.quantity, parsed.servingDescriptor ? "pieces" : parsed.unit);
    renderQuantityError(elements.foodQuery, elements.foodQueryError, message);
    elements.analyzeFoodButton.disabled = Boolean(message) || elements.foodSearchForm.getAttribute("aria-busy") === "true";
    return !elements.analyzeFoodButton.disabled;
  }

  function validateAdvanced() {
    const message = fieldQuantityError(elements.advancedAmount, elements.advancedUnit.value, true);
    renderQuantityError(elements.advancedAmount, advancedAmountError, message);
    elements.advancedAnalyzeButton.disabled = Boolean(message) || elements.advancedForm.getAttribute("aria-busy") === "true";
    return !elements.advancedAnalyzeButton.disabled;
  }

  function servingError(field, choice) {
    const message = fieldQuantityError(field, choice.servingDescriptor ? "pieces" : choice.unit);
    if (message) return message;
    const input = { ...choice, quantity: field.valueAsNumber };
    const discreteError = validateDiscreteServing(input, selectedFood);
    if (discreteError) return discreteError;
    const conversion = convertServing(selectedFood, input);
    return conversion.ok ? null : conversion.message;
  }

  function validateAmount() {
    const choice = parseServingChoice(elements.needsAmountUnit.value);
    const message = servingError(elements.needsAmountValue, choice);
    renderQuantityError(elements.needsAmountValue, elements.needsAmountError, message);
    calculateButton.disabled = Boolean(message);
    return !message;
  }

  function validateAdjustment() {
    if (!resultServing) return false;
    const field = elements.servingAdjustment;
    const message = servingError(field, resultServing);
    renderQuantityError(field, elements.servingAdjustmentError, message);
    const step = getAdjustmentStep(resultServing);
    elements.decreaseServing.disabled = Boolean(message) || field.valueAsNumber - step <= 0;
    elements.increaseServing.disabled = Boolean(message) || Boolean(quantityError(
      field.valueAsNumber + step, resultServing.servingDescriptor ? "pieces" : resultServing.unit,
    ));
    elements.addToLog.disabled = Boolean(message) || elements.addToLog.getAttribute("aria-busy") === "true";
    return !message;
  }

  elements.foodQuery.addEventListener("input", validateQuery);
  elements.advancedAmount.addEventListener("input", validateAdvanced);
  elements.advancedUnit.addEventListener("change", validateAdvanced);
  elements.needsAmountValue.addEventListener("input", validateAmount);
  elements.needsAmountUnit.addEventListener("change", validateAmount);
  elements.servingAdjustment.addEventListener("input", validateAdjustment);

  const syncSearch = () => {
    clearQuery.hidden = !elements.foodQuery.value;
    elements.foodSearchForm.hidden = elements.advancedDetails.open;
  };
  elements.foodQuery.addEventListener("input", syncSearch);
  elements.advancedDetails.addEventListener("toggle", syncSearch);
  clearQuery.addEventListener("click", () => {
    elements.foodQuery.value = "";
    validateQuery();
    elements.foodQuery.focus();
    syncSearch();
  });

  function showState(
    state,
    { focus = true, announceState = true } = {},
  ) {
    for (const section of Object.values(states)) section.hidden = true;
    states[state].hidden = false;
    syncSearch();
    if (state === APP_STATES.SUCCESS && logDate) {
      getRequiredElement("food-log-heading").textContent = "Save to today’s log · " + logDate();
    }
    elements.app.dataset.appState = state;

    if (announceState) announce(STATE_ANNOUNCEMENTS[state]);

    if (!focus) return;

    const focusTargets = {
      [APP_STATES.IDLE]: elements.advancedDetails.open ? elements.advancedFood : elements.foodQuery,
      [APP_STATES.AMBIGUOUS]: elements.matchList.querySelector("button"),
      [APP_STATES.NEEDS_AMOUNT]: elements.needsAmountValue,
      [APP_STATES.SUCCESS]: elements.resultFoodName,
      [APP_STATES.NOT_FOUND]: getRequiredElement("not-found-heading"),
      [APP_STATES.INVALID]: getRequiredElement("invalid-heading"),
    };

    focusTargets[state]?.focus();
  }

  function renderAmbiguous(matches, groups = null) {
    elements.matchList.replaceChildren();

    const targets = new Map();
    for (const group of groups ?? []) {
      const section = document.createElement("section");
      section.className = "match-group";
      const heading = document.createElement("h3");
      heading.textContent = group.label;
      const list = document.createElement("ul");
      for (const id of group.foodIds) targets.set(id, list);
      section.append(heading, list);
      elements.matchList.append(section);
    }
    for (const food of matches) {
      const button = document.createElement("button");
      button.className = "match-card";
      button.type = "button";
      button.dataset.foodId = food.id;

      const marker = document.createElement("span");
      marker.className = "match-card__marker";
      marker.setAttribute("aria-hidden", "true");
      marker.textContent = getInitials(food.name);

      const content = document.createElement("span");
      content.className = "match-card__content";

      const name = document.createElement("strong");
      name.textContent = food.name;

      const description = document.createElement("span");
      description.textContent = [getFoodVariety(food.id), titleCase(food.preparation)].filter(Boolean).join(" · ");

      const arrow = document.createElement("span");
      arrow.className = "match-card__arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "›";

      if (food.nutritionEvidence) {
        description.textContent = `${food.sourceName} - Estimate. ${food.nutritionEvidence.servingDefinition}`;
      }
      content.append(name, description);
      button.append(marker, content, arrow);
      const target = targets.get(food.id);
      if (target) {
        const item = document.createElement("li");
        item.append(button);
        target.append(item);
      } else elements.matchList.append(button);
    }

    showState(APP_STATES.AMBIGUOUS);
  }

  function renderNeedsAmount(food) {
    selectedFood = food;
    calculateButton.disabled = true;
    elements.needsAmountFood.textContent = food.nutritionEvidence
      ? `${food.name}. ${food.nutritionEvidence.servingDefinition}` : food.name;
    elements.needsAmountValue.value = "";
    clearAmountError();
    elements.needsAmountUnit.replaceChildren();

    for (const choice of getServingChoices(food)) {
      const option = document.createElement("option");
      option.value = choice.value;
      option.textContent = choice.label;
      elements.needsAmountUnit.append(option);
    }

    showState(APP_STATES.NEEDS_AMOUNT);
  }

  function renderSuccess(
    { food, servingInput, conversion, nutritionCalculation },
    { focus = true } = {},
  ) {
    selectedFood = food;
    resultServing = servingInput;
    const nutrition = nutritionCalculation.nutrition;
    const adjustment = getAdjustmentPresentation(servingInput);

    elements.resultFoodName.textContent = food.name;
    elements.resultDescription.textContent = food.nutritionEvidence
      ? `${food.sourceName}: published recipe estimate. ${food.nutritionEvidence.servingDefinition}` : food.sourceDescription;
    elements.resultCalories.textContent = formatNumber(
      Math.round(nutrition.caloriesKcal),
      0,
    );
    elements.resultServing.textContent = formatServing(servingInput, food);
    const normalizedServing = formatNormalizedServing(conversion);
    elements.resultNormalizedServing.textContent = normalizedServing ?? "";
    elements.resultNormalizedServing.hidden = !normalizedServing;
    elements.resultProtein.textContent = formatNutrient(
      nutrition.proteinG,
      1,
      "g",
    );
    elements.resultCarbs.textContent = formatNutrient(
      nutrition.carbohydratesG,
      1,
      "g",
    );
    elements.resultFat.textContent = formatNutrient(
      nutrition.fatG,
      1,
      "g",
    );
    elements.resultFiber.textContent = formatNutrient(
      nutrition.fiberG,
      1,
      "g",
    );
    elements.resultSugar.textContent = formatNutrient(
      nutrition.sugarG,
      1,
      "g",
    );
    elements.resultSodium.textContent = formatNutrient(
      nutrition.sodiumMg,
      0,
      "mg",
    );
    elements.resultMatchDescription.textContent = food.nutritionEvidence
      ? `${food.sourceDescription} ${food.nutritionEvidence.assumptions.join(" ")}` : food.sourceDescription;
    elements.resultSource.textContent = `${food.sourceName} · ${food.sourceReference}`;
    const missing = [["Protein", "proteinG"], ["Carbohydrates", "carbohydratesG"], ["Fat", "fatG"], ["Fiber", "fiberG"], ["Sugar", "sugarG"], ["Sodium", "sodiumMg"]]
      .filter(([, key]) => nutrition[key] === null || nutrition[key] === undefined).map(([name]) => name);
    elements.missingNote.hidden = missing.length === 0;
    elements.missingNote.textContent = missing.length ? `${missing.join(", ")} not available from this source. Missing values are not treated as zero.` : "";
    elements.servingAdjustment.value = servingInput.quantity;
    committedServingValue = String(servingInput.quantity);
    elements.servingAdjustment.step = "any";
    elements.servingAdjustmentContext.textContent = `(${adjustment.context})`;
    elements.servingAdjustmentUnit.textContent = adjustment.unitLabel;
    validateAdjustment();

    showState(APP_STATES.SUCCESS, {
      focus,
      announceState: focus,
    });
    if (!focus) announce("Nutrition result updated.");
  }

  function showIdleError(message) {
    elements.foodQueryError.textContent = message;
    elements.foodQueryError.hidden = false;
    elements.foodQuery.setAttribute("aria-invalid", "true");
    showState(APP_STATES.IDLE, { focus: false, announceState: false });
    elements.foodQuery.focus();
  }

  function clearAmountError() {
    elements.needsAmountError.textContent = "";
    elements.needsAmountError.hidden = true;
    elements.needsAmountValue.removeAttribute("aria-invalid");
  }

  function clearAdvancedError() {
    elements.advancedInputError.textContent = "";
    elements.advancedInputError.hidden = true;
    elements.advancedFood.removeAttribute("aria-invalid");
  }

  function showAdvancedError(message) {
    elements.advancedInputError.textContent = message;
    elements.advancedInputError.hidden = false;
    elements.advancedFood.setAttribute("aria-invalid", "true");
    elements.advancedFood.focus();
  }

  function showAmountError(message) {
    elements.needsAmountError.textContent = message;
    elements.needsAmountError.hidden = false;
    elements.needsAmountValue.setAttribute("aria-invalid", "true");
    elements.needsAmountValue.focus();
  }

  function showInvalid(message, { recovery = "search" } = {}) {
    elements.invalidMessage.textContent = message;
    elements.editInvalidSearch.dataset.recovery = recovery;
    elements.editInvalidSearch.textContent =
      recovery === "amount" ? "Change Measurement" : "Edit Search";
    showState(APP_STATES.INVALID);
  }

  function showServingError(message, validQuantity) {
    elements.servingAdjustmentError.textContent = message;
    elements.servingAdjustmentError.hidden = false;
    elements.servingAdjustment.value = validQuantity;
    elements.servingAdjustment.setAttribute("aria-invalid", "true");
    elements.servingAdjustment.focus();
  }

  function clearResult() {
    elements.resultFoodName.textContent = "Food name";
    elements.resultDescription.textContent = "Matched food description";
    elements.resultServing.textContent = "Serving amount";
    elements.resultNormalizedServing.textContent = "";
    elements.resultNormalizedServing.hidden = true;
    elements.resultMatchDescription.textContent = MISSING_VALUE;
    elements.resultSource.textContent = MISSING_VALUE;
    elements.missingNote.textContent = "";
    elements.missingNote.hidden = true;
    for (const output of [
      elements.resultCalories,
      elements.resultProtein,
      elements.resultCarbs,
      elements.resultFat,
      elements.resultFiber,
      elements.resultSugar,
      elements.resultSodium,
    ]) {
      output.textContent = MISSING_VALUE;
    }
    elements.servingAdjustment.value = "";
    resultServing = null;
    selectedFood = null;
    committedServingValue = "";
    elements.servingAdjustmentUnit.textContent = "unit";
    elements.decreaseServing.disabled = false;
    elements.servingAdjustmentError.hidden = true;
    elements.servingAdjustmentError.textContent = "";
    elements.servingAdjustment.removeAttribute("aria-invalid");
    resetFoodLogStatus();
  }

  function resetFoodLogStatus() {
    elements.foodLogFeedback.hidden = true;
    elements.viewTodayLog.hidden = true;
    elements.foodLogFeedback.removeAttribute("data-status");
    elements.addToLog.disabled = false;
    elements.addToLog.textContent = "Add to Today's Log";
    elements.addToLog.setAttribute("aria-busy", "false");
    elements.foodLogStatus.hidden = true;
    elements.foodLogStatus.textContent = "";
    elements.foodLogStatus.removeAttribute("data-status");
  }

  function setFoodLogBusy(isBusy, { saved = false } = {}) {
    elements.addToLog.disabled = isBusy || saved || !elements.servingAdjustmentError.hidden;
    elements.addToLog.setAttribute("aria-busy", String(isBusy));
    if (isBusy) {
      elements.addToLog.textContent = "Adding…";
      elements.foodLogFeedback.hidden = false;
      elements.foodLogFeedback.dataset.status = "pending";
      elements.foodLogStatus.dataset.status = "pending";
      elements.foodLogStatus.textContent = "Adding to today's log…";
      elements.foodLogStatus.hidden = false;
      elements.viewTodayLog.hidden = true;
    }
  }

  function showFoodLogError(message) {
    elements.foodLogFeedback.hidden = false;
    elements.foodLogFeedback.dataset.status = "error";
    elements.viewTodayLog.hidden = true;
    elements.addToLog.disabled = !elements.servingAdjustmentError.hidden;
    elements.addToLog.textContent = "Try Adding Again";
    elements.foodLogStatus.dataset.status = "error";
    elements.foodLogStatus.textContent = message;
    elements.foodLogStatus.hidden = false;
  }

  function showFoodLogSuccess(message, { saved = true, ready = false } = {}) {
    elements.foodLogFeedback.hidden = false;
    elements.foodLogFeedback.dataset.status = "success";
    elements.viewTodayLog.hidden = false;
    if (saved) {
      elements.addToLog.disabled = true;
      elements.addToLog.textContent = "Added to Today's Log";
    }
    elements.foodLogStatus.dataset.status = "success";
    elements.foodLogStatus.textContent = message;
    elements.foodLogStatus.hidden = false;
    // The next query is ready, but focusing an editable field requests the
    // phone keyboard. Keep focus on the useful, non-editable success action.
    if (ready && !elements.app.closest("[hidden]")) {
      elements.viewTodayLog.focus({ preventScroll: true });
    }
  }

  function reset({ clearSearch = true } = {}) {
    foodRequest.reset();
    elements.matchList.replaceChildren();
    elements.needsAmountForm.reset();
    elements.needsAmountUnit.replaceChildren();
    clearAmountError();
    if (clearSearch) elements.advancedForm.reset();
    clearAdvancedError();
    if (clearSearch && elements.advancedDetails) elements.advancedDetails.open = false;
    elements.foodQueryError.textContent = "";
    elements.foodQueryError.hidden = true;
    elements.foodQuery.removeAttribute("aria-invalid");
    elements.invalidMessage.textContent = "Enter a food first.";
    elements.editInvalidSearch.dataset.recovery = "search";
    elements.editInvalidSearch.textContent = "Edit Search";
    clearResult();

    if (clearSearch) {
      elements.foodSearchForm.reset();
      validateQuery();
      validateAdvanced();
    }
  }

  function setAnalysisBusy(isBusy) {
    elements.foodSearchForm.setAttribute("aria-busy", String(isBusy));
    elements.advancedForm.setAttribute("aria-busy", String(isBusy));
    validateQuery();
    validateAdvanced();
    const label = isBusy ? "Analyzing…" : "Analyze Food";
    elements.analyzeFoodButton.textContent = label;
    elements.advancedAnalyzeButton.textContent = label;
  }

  elements.foodSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (validateQuery()) handlers.onAnalyze(elements.foodQuery.value);
  });

  elements.advancedForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearAdvancedError();
    if (!validateAdvanced()) return;
    handlers.onAdvancedAnalyze({
      food: elements.advancedFood.value,
      amount: elements.advancedAmount.value,
      unit: elements.advancedUnit.value,
      preparation: elements.advancedPreparation.value,
    });
  });

  elements.matchList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-food-id]");
    if (button) handlers.onSelectFood(button.dataset.foodId);
  });

  elements.needsAmountForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateAmount()) return;
    handlers.onProvideAmount({
      amount: elements.needsAmountValue.value,
      servingChoice: elements.needsAmountUnit.value,
    });
  });

  document.querySelectorAll("[data-example-query]").forEach((button) => {
    button.addEventListener("click", () => {
      elements.advancedDetails.open = false;
      elements.foodQuery.value = button.dataset.exampleQuery;
      validateQuery();
      syncSearch();
      elements.foodQuery.focus();
    });
  });

  elements.editAmbiguousSearch.addEventListener("click", handlers.onEditSearch);
  getRequiredElement("edit-amount-food").addEventListener("click", handlers.onEditSearch);
  elements.tryAnotherSearch.addEventListener("click", handlers.onEditSearch);
  elements.editInvalidSearch.addEventListener("click", () =>
    handlers.onRecoverInvalid(elements.editInvalidSearch.dataset.recovery),
  );
  elements.decreaseServing.addEventListener("click", () =>
    handlers.onAdjustServing(-1),
  );
  elements.increaseServing.addEventListener("click", () =>
    handlers.onAdjustServing(1),
  );
  function commitServingAdjustment() {
    if (!validateAdjustment()) return;
    const value = elements.servingAdjustment.value;
    if (Number(value) !== Number(committedServingValue)) handlers.onSetServingAmount(value);
    return Number(elements.servingAdjustment.value) === Number(committedServingValue)
      && elements.servingAdjustmentError.hidden;
  }

  elements.servingAdjustment.addEventListener("change", commitServingAdjustment);
  elements.servingAdjustment.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    commitServingAdjustment();
  });
  elements.analyzeAnother.addEventListener("click", handlers.onAnalyzeAnother);
  elements.changeAmount.addEventListener("click", handlers.onChangeAmount);
  elements.addToLog.addEventListener("click", () => {
    if (commitServingAdjustment()) handlers.onAddToLog();
  });
  elements.viewTodayLog.addEventListener("click", () => handlers.onViewTodayLog?.());

  return {
    clearAmountError,
    clearAdvancedError,
    clearResult,
    focusServingAdjustment: () => elements.servingAdjustment.focus(),
    renderAmbiguous,
    renderNeedsAmount,
    renderSuccess,
    reset,
    resetFoodLogStatus,
    setFoodLogBusy,
    setAnalysisBusy,
    showAmountError,
    showAdvancedError,
    showIdleError,
    showInvalid,
    showFoodLogError,
    showFoodLogSuccess,
    setLogDate: (getDate) => { logDate = getDate; },
    showNotFound: (parsed) => { foodRequest.reset(parsed); showState(APP_STATES.NOT_FOUND); },
    showServingError,
    showState,
  };
}
