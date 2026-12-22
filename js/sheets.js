export function node(tag, text, className) {
  const el = document.createElement(tag);
  if (text != null) el.textContent = text;
  if (className) el.className = className;
  return el;
}

export function action(label, run, style = "button button--secondary") {
  const button = node("button", label, style);
  button.type = "button";
  if (run) button.addEventListener("click", run);
  return button;
}

export function sheet(title, ...parts) {
  const dialog = node("dialog", null, "sheet");
  dialog.setAttribute("aria-label", title);
  const close = action("Close", () => dialog.close(), "button button--text");
  dialog.append(node("h2", title), ...parts, close);
  document.body.append(dialog);
  dialog.addEventListener("close", () => dialog.remove(), { once: true });
  dialog.showModal();
  return dialog;
}

const paths = {
  Light: "M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z",
  Dark: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",
  System: "M2 4h20v13H2z M12 17v3m-5 0h10",
};
export function icon(path) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", "line-icon");
  const shape = document.createElementNS(svg.namespaceURI, "path");
  shape.setAttribute("d", path);
  svg.append(shape);
  return svg;
}

export function setupAppearance(row) {
  const header = document.getElementById("appearance");
  const root = document.documentElement;
  function update(value) {
    root.dataset.appearance = value;
    header.replaceChildren(icon(paths[value]));
    header.setAttribute("aria-label", "Appearance: " + value);
    row.textContent = value;
  }
  function choose() {
    const choices = Object.keys(paths).map(value => {
      const button = action(value, () => {
        update(value);
        try { localStorage.setItem("caloriecheck.appearance", value); } catch { /* session only */ }
        dialog.close();
      }, "setting-row");
      button.prepend(icon(paths[{ Light: "Dark", Dark: "Light" }[value] ?? value]));
      const selected = root.dataset.appearance === value;
      button.setAttribute("aria-pressed", String(selected));
      if (selected) button.append(node("strong", "✓"));
      return button;
    });
    const dialog = sheet("Appearance", ...choices);
  }
  update(root.dataset.appearance || "Light");
  header.addEventListener("click", choose);
  row.closest("button").addEventListener("click", choose);
}
