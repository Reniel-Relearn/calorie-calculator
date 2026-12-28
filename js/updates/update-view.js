const byId = id => document.getElementById(id);
const editor = "#log-edit-dialog, #edit-sheet, dialog:has(#update-settings)";
const pending = '[aria-busy="true"]';

function analyzeDraft() {
  return ["food-query", "advanced-food", "advanced-amount", "advanced-preparation"].some(id => {
    const field = byId(id);
    return field.value !== "" || field.validity.badInput;
  }) || byId("advanced-unit").value !== "grams" ||
    ["state-success", "state-needs-amount", "state-ambiguous", "state-analyzing", "food-request-panel"]
      .some(id => !byId(id).hidden);
}

export function createUpdateView(settings, writes) {
  const notice = byId("update-notice");
  const dialog = byId("update-dialog");
  const check = byId("update-check");
  const reload = byId("update-reload");
  const discard = byId("update-discard");
  const hint = byId("update-hint");
  const announcement = byId("update-announcement");
  let focus, version = 0, available = false, checking = false, explanation = "";

  const unsafe = () => byId("protected-app").hidden || byId("private-shell").hidden ||
    [...document.querySelectorAll("dialog[open]")].some(d => d !== dialog && !d.matches(editor));
  const busy = () => writes.busy() || Boolean(document.querySelector(pending));
  const safe = () => !unsafe() && !busy();

  function sync() {
    // Native modal editors make all outside nodes inert. Keep the same fixed
    // controls inside their top layer, without closing or remounting the form.
    const parent = document.querySelector("dialog[open]:is(" + editor + ")") || document.body;
    if (notice.parentNode !== parent) parent.append(notice);
    const waiting = busy();
    const visible = available && !dialog.open && !unsafe() && (!waiting || !notice.hidden);
    notice.hidden = !visible;
    if (visible) {
      const theme = byId("appearance").getBoundingClientRect();
      notice.classList.toggle("theme-wrapped", theme.left < innerWidth / 2);
    }
    reload.disabled = checking || waiting;
    discard.disabled = checking || waiting;
    byId("update-dismiss").disabled = checking;
    check.disabled = checking || waiting;
    const text = waiting ? "Wait for changes to finish saving." : explanation;
    if (hint.textContent !== text) hint.textContent = text;
    if (visible && document.activeElement?.matches("input,select,textarea,button,a") &&
        !notice.contains(document.activeElement) && document.activeElement.id !== "appearance") {
      const field = document.activeElement.getBoundingClientRect();
      if (field.bottom > 0 && field.top < notice.getBoundingClientRect().bottom) notice.hidden = true;
    }
    if (visible && !notice.hidden && !announcement.textContent) announcement.textContent = "Update available";
  }

  function close() {
    if (!dialog.open) return;
    version++; // Cancels a discard check if Keep editing or Back wins the race.
    dialog.close();
    dialog.hidden = true;
    sync();
    if (focus?.isConnected && !focus.closest("[hidden]")) focus.focus({ preventScroll: true });
    else if (!notice.hidden) reload.focus({ preventScroll: true });
  }

  function bind(actions, options) {
    byId("update-settings").hidden = false;
    byId("update-keep").addEventListener("click", close, options);
    dialog.addEventListener("cancel", event => { event.preventDefault(); close(); }, options);
    dialog.addEventListener("keydown", event => {
      if (event.key === "Tab") {
        event.preventDefault();
        (document.activeElement === discard || discard.disabled ? byId("update-keep") : discard).focus();
      }
    }, options);
    discard.addEventListener("click", () => actions.reload(true), options);
    reload.addEventListener("click", () => actions.reload(false), options);
    byId("update-dismiss").addEventListener("click", actions.dismiss, options);
    check.addEventListener("click", actions.check, options);
    document.addEventListener("focusin", event => {
      if (event.target.matches("input,select,textarea")) focus = event.target;
      if (available) sync();
    }, options);
    function edited() { version++; }
    writes.changes.addEventListener("change", () => { edited(); sync(); }, options);
    for (const type of ["input","change","submit"]) document.addEventListener(type, edited, options);
    window.addEventListener("scroll", () => { if (available) sync(); }, { ...options, capture:true, passive:true });
    window.addEventListener("resize", sync, options);
    const resize = new ResizeObserver(sync);
    resize.observe(document.querySelector(".site-header"));
    const observer = new MutationObserver(records => {
      if (records.some(r => r.attributeName === "aria-busy" || r.target !== dialog)) edited();
      if (unsafe()) close();
      sync();
    });
    observer.observe(document.body, { subtree:true, attributes:true, attributeFilter:["aria-busy","open"] });
    for (const id of ["protected-app","private-shell"]) observer.observe(byId(id), {attributes:true, attributeFilter:["hidden"]});
    options.signal.addEventListener("abort", () => {
      observer.disconnect();
      resize.disconnect();
      focus = null;
      byId("update-settings").hidden = true;
      explanation = "";
    });
    sync();
  }

  return {
    bind, safe, close,
    editVersion: () => version,
    dirty: () => Boolean(document.querySelector("#log-edit-dialog[open]")) || settings.hasDraft() || analyzeDraft(),
    confirm() {
      notice.hidden = true;
      dialog.hidden = false;
      dialog.showModal();
      byId("update-keep").focus();
    },
    explain(text) { explanation = text; },
    render(show, loading, message) {
      if (!show) announcement.textContent = "";
      if (!show || loading) explanation = "";
      checking = loading;
      available = show;
      byId("update-status").textContent = message;
      sync();
    },
    reload(discarded) {
      if (discarded) settings.allowConfirmedReload();
      window.location.reload();
    },
  };
}
