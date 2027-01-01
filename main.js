(() => {
  "use strict";

  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");
  const toast = document.getElementById("themeToast");
  const year = document.getElementById("year");
  const themeColor = document.querySelector('meta[name="theme-color"]');

  const savedTheme = (() => {
    try { return localStorage.getItem("karyabara-theme"); }
    catch { return null; }
  })();

  const preferredTheme = window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";

  function applyTheme(theme, announce = false) {
    const isLight = theme === "light";
    root.dataset.theme = isLight ? "light" : "dark";
    root.style.colorScheme = isLight ? "light" : "dark";
    toggle.setAttribute("aria-pressed", String(isLight));
    toggle.setAttribute("aria-label", isLight ? "Aktifkan tema gelap" : "Aktifkan tema terang");
    themeColor.setAttribute("content", isLight ? "#f3f4f6" : "#090a0c");

    try { localStorage.setItem("karyabara-theme", isLight ? "light" : "dark"); }
    catch { /* Storage may be unavailable; theme still works for this visit. */ }

    if (announce) {
      toast.textContent = isLight ? "Mode terang aktif" : "Mode gelap aktif";
      toast.classList.add("show");
      window.clearTimeout(applyTheme.toastTimer);
      applyTheme.toastTimer = window.setTimeout(() => toast.classList.remove("show"), 1700);
    }
  }

  applyTheme(savedTheme === "light" || savedTheme === "dark" ? savedTheme : preferredTheme);
  toggle.addEventListener("click", () => {
    applyTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
  });

  year.textContent = String(new Date().getFullYear());
})();