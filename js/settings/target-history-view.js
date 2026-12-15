export function goalLabel(goal) {
  return { maintain: "Maintain Weight", lose: "Lose Weight", gain: "Gain Weight" }[goal] ?? "Goal unavailable";
}

export function methodLabel(method) {
  return {
    "nasem-dri-energy-2023-eer": "National Academies 2023 EER",
    "nasem-dri-energy-2023-directional-sepv": "National Academies 2023 directional SEPV",
  }[method] ?? method ?? "Method unavailable";
}

export function formatEffectiveTime(value, timezoneName) {
  const date = new Date(value);
  if (!value || !Number.isFinite(date.getTime())) return "Not available";
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium", timeStyle: "medium", timeZone: timezoneName,
  }).format(date);
}

export function createTargetHistoryView(handlers) {
  const section = document.getElementById("target-history");
  const toggle = document.getElementById("target-history-toggle");
  const status = document.getElementById("target-history-status");
  const list = document.getElementById("target-history-list");
  const retry = document.getElementById("target-history-retry");
  const zone = document.getElementById("target-history-zone");
  toggle.addEventListener("click", () => {
    if (section.hidden) handlers.onLoad();
    else handlers.onClose();
  });
  retry.addEventListener("click", handlers.onLoad);
  function show(message, busy = false) {
    section.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    toggle.textContent = "Hide target history";
    section.setAttribute("aria-busy", String(busy));
    status.textContent = message;
    list.replaceChildren();
    retry.hidden = true;
    zone.textContent = "";
  }
  return Object.freeze({
    reset() {
      section.hidden = true;
      section.removeAttribute("aria-busy");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "View target history";
      status.textContent = "";
      zone.textContent = "";
      list.replaceChildren();
      retry.hidden = true;
    },
    showLoading: () => show("Loading your target history…", true),
    showError(sessionExpired) {
      show(sessionExpired ? "Your session has ended. Log in again to view target history." : "We couldn't load target history. No history was changed. Try again.");
      retry.hidden = sessionExpired;
    },
    showHistory(targets, timezoneName) {
      show(targets.length ? `${targets.length} saved target ${targets.length === 1 ? "record" : "records"}. Newest first.` : "No saved target history is available.");
      zone.textContent = `Times shown in your current profile timezone: ${timezoneName}. Effective periods are unchanged; an end time is exclusive.`;
      for (const target of targets) {
        const item = document.createElement("li");
        const heading = document.createElement("h4");
        heading.textContent = `${goalLabel(target.goalType)} · ${target.effectiveTo === null ? "Open effective period" : "Previous period"}`;
        const values = document.createElement("dl");
        for (const [label, text] of [
          ["Estimated target", Number.isFinite(target.targetKcal) ? `${Math.round(target.targetKcal).toLocaleString()} kcal/day` : "Not available"],
          ["Effective from", formatEffectiveTime(target.effectiveFrom, timezoneName)],
          ["Effective until", target.effectiveTo === null ? "No end recorded" : formatEffectiveTime(target.effectiveTo, timezoneName)],
          ["Method", `${methodLabel(target.methodology)} · ${target.methodologyVersion ?? "Version unavailable"}`],
        ]) {
          const group = document.createElement("div");
          const term = document.createElement("dt");
          const detail = document.createElement("dd");
          term.textContent = label;
          detail.textContent = text;
          group.append(term, detail);
          values.append(group);
        }
        item.append(heading, values);
        list.append(item);
      }
    },
  });
}
