const filterButtons = document.querySelectorAll(".project-filter");
const projectCards = document.querySelectorAll(".project-card");
const viewAllButtons = document.querySelectorAll(".project-view-all");
const menuButton = document.querySelector(".site-nav__menu-button");
const mobileMenu = document.querySelector(".site-nav__mobile-panel");
const mobileMenuLinks = document.querySelectorAll(".site-nav__mobile-panel a");
const categoryExpanded = {
    website: false,
    "graphic-design": false
};

function getCategoryCards(category) {
    return Array.from(projectCards).filter(function (card) {
        return card.dataset.category === category;
    });
}

function updateViewAllButtons(selectedCategory) {
    viewAllButtons.forEach(function (button) {
        const category = button.dataset.category;
        const categoryCount = getCategoryCards(category).length;
        const isRelevant = selectedCategory === "all" ||
            selectedCategory === category;
        const isExpanded = categoryExpanded[category];

        button.hidden = !isRelevant || categoryCount <= 3;
        button.setAttribute("aria-expanded", String(isExpanded));

        if (selectedCategory === "all") {
            const categoryName = category === "website" ? "websites" : "designs";
            button.textContent = isExpanded
                ? "Show less " + categoryName
                : "View all " + categoryName;
        } else {
            button.textContent = isExpanded ? "Show less" : "View all";
        }
    });
}

function applyFilter(selectedCategory) {
    const categoryIndexes = {
        website: 0,
        "graphic-design": 0
    };

    projectCards.forEach(function (card) {
        const cardCategory = card.dataset.category;
        const shouldShowCategory = selectedCategory === "all" ||
            selectedCategory === cardCategory;
        const categoryIndex = categoryIndexes[cardCategory];
        const isWithinInitialLimit = categoryIndex < 3;
        const shouldShow = shouldShowCategory &&
            (isWithinInitialLimit || categoryExpanded[cardCategory]);

        card.hidden = !shouldShow;
        categoryIndexes[cardCategory] += 1;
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

if (menuButton && mobileMenu) {
    function closeMobileMenu() {
        mobileMenu.hidden = true;
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open menu");
    }

    menuButton.addEventListener("click", function () {
        const isOpen = menuButton.getAttribute("aria-expanded") === "true";

        mobileMenu.hidden = isOpen;
        menuButton.setAttribute("aria-expanded", String(!isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
    });

    mobileMenuLinks.forEach(function (link) {
        link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMobileMenu();
        }
    });
}
