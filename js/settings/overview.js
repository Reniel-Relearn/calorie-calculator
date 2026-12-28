import { action, icon, node, setupAppearance, sheet } from "../sheets.js";
import { goalLabel } from "./target-history-view.js";

const labels = {
  dateOfBirth:"Date of birth", heightCm:"Height", weightKg:"Weight",
  sexForEnergyEquation:"Equation category", activityCategory:"Activity level",
  goalType:"Calorie goal", timezoneName:"Time zone",
};
const symbols = {
  dateOfBirth:"M4 5h16v16H4zM4 10h16M8 3v4m8-4v4",
  heightCm:"M5 3h8v18H5zM5 7h4M5 11h3M5 15h4M18 4v16m-2-2 2 2 2-2",
  weightKg:"M4 4h16v16H4zM8 9a5 5 0 0 1 8 0l-4 3zM12 12l1-4",
  sexForEnergyEquation:"M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 8 0 0 1 16 0",
  activityCategory:"M2 12h5l3-9 4 18 3-9h5",
  goalType:"M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12l9-9",
  timezoneName:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-8 10 0 20 8-10 0-20",
  Appearance:"M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z",
  help:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5M12 7v.5",
  request:"M4 5h16v14H4zM8 12h8m-4-4v8",
  report:"M3 4h18v13H9l-5 4zM12 8v3m0 3v.1",
};
export function displayValue(key, value) {
  if (key === "goalType") return goalLabel(value);
  if (key === "heightCm") return value + " cm";
  if (key === "weightKg") return value + " kg";
  if (key === "dateOfBirth") return new Date(value + "T12:00:00Z").toLocaleDateString(undefined, {dateStyle:"medium",timeZone:"UTC"});
  return String(value).replaceAll("_"," ").replace(/^./, c => c.toUpperCase());
}
export function maskEmail(email) {
  const [name, domain] = email.split("@");
  return domain ? name.slice(0,1) + "•••@" + domain : "Signed in";
}

export function createOverview(elements, edit, discard) {
  const byId = id => document.getElementById(id);
  const panel = elements.panel;
  const profile = action("", () => edit("displayName"), "setting-row identity");
  profile.id = "edit-profile";
  const summary = panel.querySelector(".settings-summary");
  summary.before(profile);
  const context = byId("settings-current-context");
  const goal = node("p");
  context.before(goal);
  const note = context.nextElementSibling;
  context.hidden = note.hidden = true;
  const disclaimer = panel.querySelector(".settings-estimate-disclaimer");
  const warning = "Estimates have not been independently reviewed or approved by a licensed nutrition or healthcare professional.";
  byId("target-info").onclick = () => sheet("Estimated daily target", node("p", context.textContent), node("p", note.textContent), node("p", warning));
  const values = {};
  function group(name) {
    const section = node("section", null, "settings-group");
    section.append(node("h3", name));
    panel.append(section);
    return section;
  }
  function row(group, key, run, label = labels[key] ?? key) {
    const button = action("", run, "setting-row");
    button.dataset.setting = key;
    const value = node("span", "", "setting-value");
    if (group !== personal) button.append(icon(symbols[key] ?? symbols.help));
    button.append(node("span", label), value);
    group.append(button);
    values[key] = value;
  }
  const personal = group("Personal information");
  for (const key of Object.keys(labels).slice(0,6)) row(personal, key, () => edit(key));
  const preferences = group("Preferences");
  row(preferences, "Appearance", null);
  setupAppearance(values.Appearance);
  row(preferences, "timezoneName", () => edit("timezoneName"));
  const help = group("Help & information");
  const feedback = panel.querySelector(".settings-feedback");
  feedback.hidden = disclaimer.hidden = true;
  const support = byId("food-request-address").value;
  function copyContent(section) {
    const copy = node("div", null, "sheet-copy");
    for (const part of [...section.children].slice(1)) copy.append(part.cloneNode(true));
    return copy;
  }
  row(help, "report", () => {
    const issues = node("a", "Check existing issues (new tab)");
    issues.href = "https://github.com/Reniel-Relearn/calorie-calculator/issues";
    issues.target = "_blank";
    issues.rel = "noopener noreferrer";
    sheet("Report a problem", issues, copyContent(feedback), node("p", "Support: " + support));
  }, "Report a problem");
  row(help, "request", () => {
    const open = node("a", "Open Analyze", "button button--primary");
    open.href = "?view=analyze";
    open.dataset.navigate = "analyze";
    open.onclick = () => dialog.close();
    const dialog = sheet("Request a food", node("p", "Search in Analyze. If no food matches, choose Request this food. Share food details only."), open);
  }, "Request a food");
  row(help, "estimates", () => sheet("About calorie estimates", copyContent(disclaimer)), "About calorie estimates");
  row(help, "about", () => {
    const updates = byId("update-settings");
    const home = updates.parentNode;
    const about = sheet("About CalorieCheck", node("p", "CalorieCheck V2 helps you estimate nutrition and track food over time. The limited demo catalog includes USDA FoodData Central, DOST-FNRI PhilFCT, MEXT Japan and published recipe estimates. See individual results for sources. Portions vary."), node("p", "Support: " + support), updates);
    about.addEventListener("close", () => home.append(updates), { once:true });
  }, "About CalorieCheck");
  const account = group("Account");
  account.append(byId("settings-account"));
  byId("logout-button").prepend(icon("M10 3H4v18h6M9 12h12m-5-5 5 5-5 5"));
  const danger = panel.querySelector(".settings-danger");
  danger.hidden = true;
  const originalDelete = elements.deleteOpen;
  const remove = action("Delete account", () => {
    const review = action("Review account deletion", () => {
      dialog.close();
      originalDelete.click();
    });
    const dialog = sheet("Delete account?", node("p", danger.querySelector("p").textContent),
      action("Cancel", () => dialog.close()), review);
    dialog.lastChild.remove();
    dialog.querySelector("button").focus();
  }, "button button--text delete-account");
  account.append(remove);
  elements.deleteTrigger = remove;
  panel.append(node("p", warning, "field-help"));
  const pending = node("aside");
  pending.id = "pending-edits";
  pending.hidden = true;
  const count = node("span");
  count.setAttribute("role","status");
  pending.append(count, action("Discard", discard, "button button--text"), action("Review changes", () => edit("review"), "button button--primary"));
  panel.append(pending);
  return {
    labels,
    reset() {
      profile.replaceChildren();
      goal.textContent = "";
      for (const key of Object.keys(labels)) values[key].textContent = "";
      pending.hidden = true;
    },
    render(saved, draft, changed) {
      const name = node("span", saved.displayName);
      name.append(node("small", maskEmail(byId("account-email").textContent)));
      profile.replaceChildren(node("b", Array.from(saved.displayName)[0]?.toUpperCase() || "?", "avatar"), name, node("span","Edit profile","visually-hidden"));
      goal.textContent = goalLabel(saved.goalType);
      for (const key of Object.keys(labels)) {
        values[key].textContent = displayValue(key, draft[key]) + (changed.includes(key) ? " · Edited" : "");
      }
      count.textContent = changed.length + (changed.length === 1 ? " change" : " changes");
      pending.hidden = !changed.length;
    },
  };
}
