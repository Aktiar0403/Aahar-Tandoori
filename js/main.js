// -----------------------------
// GLOBAL INIT
// -----------------------------

document.addEventListener("DOMContentLoaded", () => {

    // Auto-load HTML components (header, sidebar, footer)
    includeComponents();
});

// Dynamic Component Loader
function includeComponents() {
    const components = document.querySelectorAll("[data-include]");

    components.forEach(el => {
        const file = el.getAttribute("data-include");
        fetch(`components/${file}`)
            .then(res => res.text())
            .then(data => {
                el.outerHTML = data;
                highlightActiveMenu();
            })
            .catch(err => console.error("Component load failed:", err));
    });
}

function highlightActiveMenu() {
    const path = window.location.pathname.split("/").pop();

    document.querySelectorAll(".menu-item").forEach(item => {
        if (item.getAttribute("href") === path) {
            item.classList.add("active");
        }
    });
}

