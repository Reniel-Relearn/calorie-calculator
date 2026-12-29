import { validId } from "./release-source.js";

const day = 86400000;
const unavailable = "Update check unavailable. Reconnect and try again.";

function storage(type, key, value) {
  try {
    const store = window[type];
    if (value === undefined) return JSON.parse(store.getItem(key));
    if (value === null) store.removeItem(key);
    else store.setItem(key, JSON.stringify(value));
  } catch { /* Private browsing can disable storage. Keep the in-memory fallback. */ }
}

export function createUpdateController(source, view, browser = window, now = Date.now) {
  const prefix = "caloriecheck.release." + source.environment;
  const snooze = prefix + ".dismissed";
  const guard = prefix + ".reload";
  let dismissed = storage("localStorage", snooze);
  let previous = storage("sessionStorage", guard);
  if (previous?.build_id === source.running) {
    previous = null;
    storage("sessionStorage", guard, null);
  }
  let active, manualRevision, request, unsubscribe, lifetime, lastEvent;
  let checking = false;
  let leaving = false;
  let message = "";
  let expiry;

  function render() {
    clearTimeout(expiry);
    const remaining = dismissed?.until - now();
    const muted = active && dismissed?.revision === active.revision && remaining > 0 && remaining <= day;
    if (muted) expiry = setTimeout(() => check(), remaining + 1);
    const show = active && (manualRevision === active.revision ||
      (!muted && previous?.revision !== active.revision));
    view.render(Boolean(show), checking, message);
  }

  function dismiss() {
    if (!active || checking) return;
    dismissed = { revision: active.revision, until: now() + day };
    storage("localStorage", snooze, dismissed);
    manualRevision = null;
    message = "";
    render();
  }

  async function check(reason = "sync", discard = false) {
    if (!lifetime || leaving) return;
    const reload = reason === "reload";
    const manual = reason === "manual";
    const target = active?.revision;
    if (reload && (!active || checking || !view.safe())) return;
    const edits = view.editVersion();
    request?.abort();
    const current = request = new AbortController();
    const timeout = setTimeout(() => current.abort(), 8000);
    checking = manual || reload;
    message = checking ? "Checking for updates…" : "";
    render();
    try {
      if (browser.navigator.onLine === false) throw Error();
      const row = await source.read(current.signal);
      if (current !== request) return;
      if (row !== null && (row?.environment !== source.environment || !validId(row?.revision)
          || !validId(row.build_id) || typeof row.enabled !== "boolean")) throw Error();
      const candidate = row?.enabled && row.build_id !== source.running;
      const live = candidate || manual || reload || previous ? await source.live(current.signal) : null;
      if (current !== request) return;
      if (current.signal.aborted || browser.navigator.onLine === false) throw Error();
      active = candidate && live === row.build_id ? row : null;
      if (target !== active?.revision) {
        view.close();
        manualRevision = null;
      }
      if (manual && active) manualRevision = active.revision;
      message = active ? "Reload to update." : "No announced updates. You’re up to date.";
      if (previous && !manual && previous.revision === active?.revision) {
        message = "Update didn’t load. Check for updates to retry.";
      }
      if (reload && active && active.revision === target) {
        const latest = await source.read(current.signal);
        if (current !== request) return;
        if (current.signal.aborted || browser.navigator.onLine === false) throw Error();
        if (!latest?.enabled || latest.revision !== target || latest.build_id !== live ||
            latest.environment !== source.environment) {
          active = null;
          message = "Release changed. Check for updates again.";
          view.close();
          return;
        }
        if (!view.safe() || edits !== view.editVersion()) {
          message = "Your work changed. Try Reload again.";
          view.close();
          return;
        }
        if (!discard && view.dirty()) {
          view.confirm();
          return;
        }
        leaving = true;
        storage("sessionStorage", guard, { revision: target, build_id: active.build_id });
        view.reload(discard);
      }
    } catch {
      if (current !== request) return;
      leaving = false;
      message = unavailable;
      lastEvent = null;
      view.close();
      // Keep an already verified notice retryable after a transient failure.
      if (reload) view.explain(message);
    } finally {
      clearTimeout(timeout);
      if (current === request) {
        request = null;
        checking = false;
        render();
      }
    }
  }

  function start() {
    if (lifetime) return;
    lifetime = new AbortController();
    const owner = lifetime;
    const options = { signal: lifetime.signal };
    function reconcile() {
      if (!browser.document.hidden && !checking) void check();
    }
    browser.document.addEventListener("visibilitychange", reconcile, options);
    browser.addEventListener("pageshow", e => { if (e.persisted) { leaving = false; reconcile(); } }, options);
    browser.addEventListener("online", reconcile, options);
    browser.addEventListener("storage", event => {
      if (event.key !== snooze) return;
      dismissed = storage("localStorage", snooze);
      manualRevision = null;
      view.close();
      render();
    }, options);
    view.bind({ dismiss, check: () => check("manual"), reload: discard => check("reload", discard) }, options);
    try {
      unsubscribe = source.subscribe(revision => {
        if (lifetime !== owner || (revision && revision === lastEvent)) return;
        lastEvent = revision;
        void check();
      });
    } catch { void check(); }
  }

  function stop() {
    lifetime?.abort();
    lifetime = null;
    request?.abort();
    request = null;
    unsubscribe?.();
    unsubscribe = active = manualRevision = lastEvent = null;
    checking = leaving = false;
    message = "";
    view.close();
    render();
  }
  return { start, stop };
}
