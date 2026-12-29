// Runs in the <head> before the page draws.
// The site always opens in light mode, whatever the visitor's device is set to.
// If they turn on dark mode, it stays on for the other pages until they close the tab.
(function () {
    let theme = "light";
    try {
        if (sessionStorage.getItem("theme") === "dark") theme = "dark";
    } catch (e) { /* storage blocked */ }

    document.documentElement.setAttribute("data-bs-theme", theme);
})();
