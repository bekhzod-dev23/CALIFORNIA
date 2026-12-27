// Mobile menu (burger) and "Solutions" dropdown
const toggle = document.querySelector(".nav__toggle");
const menu = document.querySelector(".nav__menu");
const dropdown = document.querySelector(".nav__dropdown");
const dropdownBtn = document.querySelector(".nav__dropdown-btn");

toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", isOpen);
    toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

dropdownBtn.addEventListener("click", () => {
    const isOpen = dropdown.classList.toggle("is-open");
    dropdownBtn.setAttribute("aria-expanded", isOpen);
});

// Close menus with Escape or when a link is clicked
function closeMenus() {
    menu.classList.remove("is-open");
    dropdown.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    dropdownBtn.setAttribute("aria-expanded", "false");
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenus();
});

menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenus));

// Close dropdown when clicking outside of it
document.addEventListener("click", (e) => {
    if (!dropdown.contains(e.target)) {
        dropdown.classList.remove("is-open");
        dropdownBtn.setAttribute("aria-expanded", "false");
    }
});
