const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileLinks = document.querySelectorAll(".mobile-menu a");
const filterButtons = document.querySelectorAll(".project-filter");
const projectCards = document.querySelectorAll(".project-card");
const viewAllButtons = document.querySelectorAll(".project-view-all");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const categoryExpanded = {
    website: false,
    "graphic-design": false
};

function closeMenu() {
    mobileMenu.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", function () {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    mobileMenu.hidden = isOpen;
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
    document.body.classList.toggle("menu-open", !isOpen);
});

mobileLinks.forEach(function (link) {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeMenu();
    }
});

function getCategoryCards(category) {
    return Array.from(projectCards).filter(function (card) {
        return card.dataset.category === category;
    });
}

function updateViewAllButtons(selectedCategory) {
    viewAllButtons.forEach(function (button) {
        const category = button.dataset.category;
        const categoryCount = getCategoryCards(category).length;
        const isRelevant = selectedCategory === "all" || selectedCategory === category;
        const isExpanded = categoryExpanded[category];
        button.hidden = !isRelevant || categoryCount <= 2;
        button.setAttribute("aria-expanded", String(isExpanded));
        const categoryName = category === "website" ? "websites" : "designs";
        button.textContent = selectedCategory === "all"
            ? (isExpanded ? "Show less " + categoryName : "View all " + categoryName)
            : (isExpanded ? "Show less" : "View all");
    });
}

function applyFilter(selectedCategory) {
    const indexes = { website: 0, "graphic-design": 0 };
    projectCards.forEach(function (card) {
        const category = card.dataset.category;
        const shouldShowCategory = selectedCategory === "all" || selectedCategory === category;
        const index = indexes[category];
        const shouldShow = shouldShowCategory && (index < 2 || categoryExpanded[category]);
        card.hidden = !shouldShow;
        indexes[category] += 1;
    });
    updateViewAllButtons(selectedCategory);
}

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const selectedCategory = button.dataset.category;
        filterButtons.forEach(function (otherButton) {
            otherButton.classList.remove("is-active");
            otherButton.setAttribute("aria-pressed", "false");
        });
        button.classList.add("is-active");
        button.setAttribute("aria-pressed", "true");
        applyFilter(selectedCategory);
    });
});

viewAllButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const category = button.dataset.category;
        categoryExpanded[category] = !categoryExpanded[category];
        const selectedFilter = document.querySelector(".project-filter.is-active");
        applyFilter(selectedFilter.dataset.category);
    });
});

applyFilter("all");

document.querySelectorAll(".project-card__preview img").forEach(function (image) {
    image.addEventListener("error", function () {
        const iframe = image.parentElement.querySelector("iframe");
        if (iframe) {
            image.hidden = true;
            iframe.hidden = false;
        }
    });
});

if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach(function (element) {
        element.classList.add("is-visible");
    });
} else {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal").forEach(function (element) {
        observer.observe(element);
    });
}
