// Runs in the <head> before the page draws.
// Uses the visitor's saved choice, or their device setting on a first visit.
(function () {
    let theme = null;
    try { theme = localStorage.getItem("theme"); } catch (e) { /* storage blocked */ }

    if (theme !== "light" && theme !== "dark") {
        theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    document.documentElement.setAttribute("data-bs-theme", theme);
})();
