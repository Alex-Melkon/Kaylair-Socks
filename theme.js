(() => {
  const key = "kaylair-theme";
  const system = matchMedia("(prefers-color-scheme: dark)");
  const root = document.documentElement;
  let preference;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "theme-toggle";
  button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">
    <path class="moon" d="M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z"/>
    <g class="sun"><circle cx="12" cy="12" r="4"/>
    <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></g>
  </svg>`;

  function apply() {
    const dark = preference ? preference === "dark" : system.matches;
    root.dataset.theme = dark ? "dark" : "light";
    button.title = dark ? "Switch to light mode" : "Switch to dark mode";
    button.setAttribute("aria-label", button.title);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#161213" : "#ffffff");
  }
  function sync() {
    try { preference = localStorage.getItem(key); } catch { /* Storage may be blocked. */ }
    apply();
  }
  sync();
  button.addEventListener("click", () => {
    preference = root.dataset.theme === "dark" ? "light" : "dark";
    apply();
    try { localStorage.setItem(key, preference); } catch { /* Keep the current page usable. */ }
  });
  system.addEventListener("change", apply);
  window.addEventListener("pageshow", sync);
  window.addEventListener("storage", sync);
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelector(".nav-icons, .symbol-nav").append(button);
  });
})();
