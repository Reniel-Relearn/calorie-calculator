import { DESTINATIONS } from "./navigation-routes.js";

export function createNavigationView({ onNavigate }) {
  const shell = document.getElementById("private-shell");
  const nav = document.getElementById("primary-navigation");
  const title = document.getElementById("destination-title");
  const skip = document.getElementById("skip-app");
  const analyzePanel = document.getElementById("app");
  const account = document.getElementById("account-controls");
  const header = document.querySelector(".site-header__content");
  const settingsAccount = document.getElementById("settings-account");
  const panels = [...shell.querySelectorAll("[data-destination]")];
  const links = [...nav.querySelectorAll("[data-navigate]")];
  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-navigate]");
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(link.dataset.navigate);
  });

  // WebKit can focus a field behind the fixed bar without scrolling it clear.
  document.addEventListener("focusin", ({ target }) => {
    // WebKit may focus a container on pointer-down. Centering it moves the
    // pressed button before pointer-up. Keep clearance for its controls.
    if (target === shell || target === analyzePanel) return;
    if (nav.hidden || nav.contains(target) || target.closest("dialog[open]")) return;
    requestAnimationFrame(() => {
      if (nav.hidden || document.activeElement !== target || !target.isConnected) return;
      const rect = target.getBoundingClientRect();
      const bar = nav.getBoundingClientRect();
      const fixed = getComputedStyle(nav).position === "fixed";
      const top = Math.max(header.closest("header").getBoundingClientRect().bottom, fixed ? 0 : bar.bottom);
      const bottom = document.querySelector("#pending-edits:not([hidden])")?.getBoundingClientRect().top ?? (fixed ? bar.top : window.innerHeight);
      if (rect.top < top || rect.bottom > bottom) {
        target.scrollIntoView({ block: "center", behavior: "instant" });
      }
    });
  });

  return Object.freeze({
    dismissDialog() {
      // The reload confirmation can sit above a still-mounted draft editor.
      const dialog = document.querySelector("#update-dialog[open]") ?? document.querySelector("dialog[open]");
      if (!dialog) return false;
      if (dialog.requestClose) dialog.requestClose();
      else if (dialog.dispatchEvent(new Event("cancel", {cancelable:true}))) dialog.close();
      return true;
    },
    setReady(ready) {
      document.getElementById("appearance").hidden = !ready;
      if (!ready) document.querySelectorAll("dialog.sheet[open]").forEach(dialog => dialog.close());
      shell.hidden = !ready;
      nav.hidden = !ready;
      document.body.classList.toggle("private-navigation-ready", ready);
      (ready ? settingsAccount : header).append(account);
      if (!ready) {
        for (const panel of panels) panel.hidden = true;
        for (const link of links) link.removeAttribute("aria-current");
        document.title = "CalorieCheck";
      }
    },
    show(destination, { focus }) {
      for (const panel of panels) panel.hidden = panel.dataset.destination !== destination;
      for (const link of links) {
        if (link.dataset.navigate === destination) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      }
      title.textContent = DESTINATIONS[destination];
      document.title = `${DESTINATIONS[destination]} | CalorieCheck`;
      skip.href = "#destination-title";
      skip.textContent = `Skip to ${DESTINATIONS[destination]}`;
      if (focus) {
        title.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    },
  });
}
