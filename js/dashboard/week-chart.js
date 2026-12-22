import { action, node } from "../sheets.js";

export function weekMetrics(rows) {
  const elapsed = rows.filter(row => !row.isFuture);
  return {
    total: elapsed.reduce((sum, row) => sum + row.totals.caloriesKcal, 0),
    days: elapsed.filter(row => row.totals.entryCount > 0).length,
    elapsed: elapsed.length,
  };
}

export function showWeek(summary, handlers, formatDay, comparisonText, rounded) {
  const { rows, averageTargetKcal: target } = summary;
  const metrics = weekMetrics(rows);
  document.getElementById("week-total").textContent = rounded(metrics.total) + " kcal";
  document.getElementById("week-days").textContent = metrics.days + " of " + metrics.elapsed;
  const chart = document.getElementById("week-chart");
  const columns = node("div", null, "columns");
  const detail = node("p", "", "day-detail");
  detail.setAttribute("role", "status");
  const scale = Math.max(1, target ?? 0, ...rows.map(row => row.isFuture ? 0 : row.totals.caloriesKcal));
  const buttons = [];
  const items = rows.map(row => {
    const date = formatDay(row.localDate);
    const { entryCount, caloriesKcal } = row.totals;
    const count = entryCount + (entryCount === 1 ? " entry" : " entries");
    const kcal = row.isFuture ? "Upcoming" : entryCount ? rounded(caloriesKcal) + " kcal" : "No entries";
    const text = row.isFuture ? date + " · Upcoming" :
      [date, row.isToday ? "Today" : "", count, rounded(caloriesKcal) + " kcal", row.targetKcal == null ? "" : "Target " + rounded(row.targetKcal) + " kcal", comparisonText(row)].filter(Boolean).join(" · ");
    const column = action("", () => {
      for (const button of buttons) button.setAttribute("aria-pressed", String(column === button));
      detail.textContent = text;
      detail.hidden = false;
    }, "column");
    buttons.push(column);
    column.disabled = row.isFuture;
    column.setAttribute("aria-label", text);
    column.setAttribute("aria-pressed", String(row.isToday));
    const track = node("span", null, "track");
    const fill = node("span");
    if (!row.isFuture) {
      if (entryCount) fill.style.height = caloriesKcal / scale * 100 + "%";
      else fill.className = "unlogged";
    }
    track.append(fill);
    const day = new Date(row.localDate + "T12:00:00Z");
    column.append(track, node("span", day.toLocaleDateString("en", {weekday:"narrow",timeZone:"UTC"})), node("b", day.getUTCDate()));
    columns.append(column);
    const item = node("li", null, "week-row");
    const link = row.isFuture ? node("div") : action("", () => handlers.onDay(row.localDate, link), "open-day");
    const label = node("span", date + (row.isToday ? " · Today" : ""));
    if (!row.isFuture) label.append(node("small", count));
    link.append(label, node("strong", kcal));
    link.setAttribute("aria-label", text);
    item.append(link);
    return item;
  });
  detail.hidden = true;
  chart.replaceChildren(columns);
  const legend = node("p", "Logged", "legend");
  chart.append(legend);
  if (target > 0) {
    const line = node("span", null, "target-line");
    line.style.bottom = target / scale * 100 + "%";
    for (const button of buttons) button.firstChild.append(line.cloneNode());
    legend.append(node("span", "Avg. target"));
  }
  chart.append(detail);
  return items;
}
