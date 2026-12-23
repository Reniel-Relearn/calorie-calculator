export function logWriteMessage(code, editing = false) {
  switch (code) {
    case "SESSION_REQUIRED":
      return editing
        ? "Your session has ended. Log in again before editing this entry."
        : "Your session has ended. Log in again before saving.";
    case "LOG_NETWORK_ERROR":
      return "Check your connection and try again.";
    case "LOG_OUT_OF_RANGE":
      return "This entry is too large to save. Check the amount and unit.";
    case "LOG_INVALID_ENTRY":
      return "Check the serving details and try again.";
    default:
      return editing
        ? "We couldn't update this entry. Please try again."
        : "We couldn't save this food. Please try again.";
  }
}
