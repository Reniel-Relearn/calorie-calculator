// A form can be reset or hidden while its write is still in flight.
export function createWriteGuard() {
  let pending = 0;
  const changes = new EventTarget();
  function track(service, methods) {
    const guarded = { ...service };
    for (const name of methods) {
      guarded[name] = async (...args) => {
        pending++;
        changes.dispatchEvent(new Event("change"));
        try { return await service[name](...args); }
        finally {
          pending--;
          changes.dispatchEvent(new Event("change"));
        }
      };
    }
    return guarded;
  }
  return { track, changes, busy: () => pending > 0 };
}
