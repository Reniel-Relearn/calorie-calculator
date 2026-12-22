// Blocking, same-origin bootstrap so the first paint already has the selected palette.
try {
  const value = localStorage.getItem("caloriecheck.appearance");
  if (value === "Dark" || value === "System") {
    document.documentElement.dataset.appearance = value;
  }
} catch { /* Storage may be restricted. Light remains usable. */ }
