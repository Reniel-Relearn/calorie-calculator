export function createTargetHistoryController({ service, view }) {
  let profile = null;
  let generation = 0;

  async function load() {
    if (!profile) return;
    const current = ++generation;
    const owner = profile;
    view.showLoading();
    const result = await service.loadTargetHistory(owner.userId);
    if (current !== generation || profile !== owner) return;
    if (!result.ok) view.showError(result.code === "SESSION_REQUIRED");
    else view.showHistory(result.targets, owner.timezoneName);
  }

  return Object.freeze({
    activate(nextProfile) {
      generation += 1;
      profile = nextProfile;
      view.reset();
    },
    close() {
      generation += 1;
      view.reset();
    },
    load,
    reset() {
      generation += 1;
      profile = null;
      view.reset();
    },
  });
}
