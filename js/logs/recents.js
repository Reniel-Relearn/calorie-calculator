import { action, node } from "../sheets.js";
import { formatLoggedServing } from "../dashboard/daily-view.js";
import { normalizeDashboardLog } from "../dashboard/dashboard-data.js";

export function distinctRecent(logs) {
  const seen = new Set();
  const result = [];
  for (const log of logs) {
    if (!log.foodId || seen.has(log.foodId)) continue;
    seen.add(log.foodId);
    result.push(log);
    if (result.length === 3) break;
  }
  return result;
}

export function createRecents(client, review) {
  const group = document.getElementById("recents");
  const list = group.querySelector("div");
  let owner = null;
  let revision = 0;
  function clear() {
    revision++;
    list.replaceChildren();
    group.hidden = true;
  }
  async function refresh(userId = owner) {
    owner = userId;
    clear();
    if (!owner) return;
    const request = revision;
    try {
      const { data, error } = await client.from("food_logs").select([
          "food_id", "food_name_snapshot", "entered_quantity", "entered_unit", "entered_descriptor",
          "normalized_amount", "normalized_unit", "calories_kcal", "calculation_snapshot",
        ].join(","))
        .eq("user_id", owner).order("consumed_at", { ascending:false }).order("id", {ascending:false}).limit(50);
      if (error || request !== revision) return;
      const rows = distinctRecent(data.map(normalizeDashboardLog)).map(log => {
        const button = action("", () => review(log), "recent");
        const label = node("span", log.foodNameSnapshot);
        label.append(node("small", formatLoggedServing(log) + " · " + Math.round(log.caloriesKcal) + " kcal"));
        button.append(label, node("span", "↗"));
        return button;
      });
      list.replaceChildren(...rows);
      group.hidden = !rows.length;
    } catch { /* Optional suggestions must never block search. */ }
  }
  return { refresh };
}
