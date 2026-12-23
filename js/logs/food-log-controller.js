import { createFoodLogCommand } from "./food-log-mapper.js";

function createDefaultRequestId() {
  return globalThis.crypto.randomUUID();
}

/**
 * The controller retries the same command only when the user requests another save.
 * A rejection is retryable. Only the active profile may receive a saved log.
 * @param {object} options
 * @param {{create(command: object): Promise<{ok: true, log: object, idempotent?: boolean} | {ok: false, code: string}>}} options.service
 * @param {{resetFoodLogStatus(): void, setFoodLogBusy(busy: boolean, options?: {saved: boolean}): void,
 *   showFoodLogError(message: string): void, showFoodLogSuccess(message: string): void}} options.view
 * @param {() => Date} [options.now]
 * @param {() => string} [options.createRequestId]
 * @param {(log: object) => void} [options.onSaved]
 */
export function createFoodLogController({
  service,
  view,
  now = () => new Date(),
  createRequestId = createDefaultRequestId,
  onSaved = () => {},
}) {
  let profile = null;
  let currentResult = null;
  let pendingCommand = null;
  let saving = false;
  let saved = false;

  function activate(nextProfile) {
    profile = nextProfile ?? null;
  }

  function clearResult() {
    currentResult = null;
    pendingCommand = null;
    saving = false;
    saved = false;
    view.resetFoodLogStatus();
  }

  function setResult(result) {
    currentResult = result;
    pendingCommand = null;
    saving = false;
    saved = false;
    view.resetFoodLogStatus();
  }

  async function save() {
    if (saving || saved || !currentResult) return;
    if (!profile) {
      view.showFoodLogError("Complete your profile before saving food.");
      return;
    }

    if (!pendingCommand) {
      const mapped = createFoodLogCommand({
        requestId: createRequestId(),
        profile,
        result: currentResult,
        consumedAt: now(),
      });
      if (!mapped.ok) {
        view.showFoodLogError("This result could not be prepared for saving.");
        return;
      }
      pendingCommand = mapped.command;
    }

    saving = true;
    const savedResult = currentResult;
    const owner = profile;
    view.setFoodLogBusy(true);
    try {
      let result;
      try {
        result = await service.create(pendingCommand);
      } catch {
        result = { ok: false, code: "LOG_SAVE_FAILED" };
      }

      if (profile !== owner) return;
      if (!result.ok) {
        const message =
          result.code === "SESSION_REQUIRED"
            ? "Your session has ended. Log in again before saving."
            : "We couldn't add this food. Check your connection and try again.";
        if (currentResult === savedResult) view.showFoodLogError(message);
        return;
      }

      const message = result.idempotent
          ? "This food was already added to today's log."
          : "Added to today's log.";
      if (currentResult === savedResult) {
        saved = true;
        view.showFoodLogSuccess(message);
      }
      onSaved(result.log);
      return { ...result, message };
    } finally {
      if (currentResult === savedResult && profile === owner) {
        saving = false;
        view.setFoodLogBusy(false, { saved });
      }
    }
  }

  function reset() {
    profile = null;
    clearResult();
  }

  return Object.freeze({ activate, clearResult, reset, save, setResult });
}
