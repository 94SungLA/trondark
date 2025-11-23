// apply dark theme only once
const enableDark = () => {
    const root = document.documentElement;
    if (root.getAttribute("data-theme") !== "dark") {
        root.setAttribute("data-theme", "dark");
    }
};
enableDark();

// re-apply only if page navigation (SPA) wipes the attribute
new MutationObserver(() => {
    const root = document.documentElement;
    if (!root.hasAttribute("data-theme")) {
        root.setAttribute("data-theme", "dark");
    }
}).observe(document.body, { childList: true, subtree: true });
