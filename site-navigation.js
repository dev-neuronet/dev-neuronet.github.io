/* Centralized website navigation */

(function () {

    const navigationItems = [

        { label: "Home", href: "index.html" },
        { label: "Projects", href: "projects-v3.html" },
        { label: "Lab", href: "lab.html" },
        { label: "Experience", href: "experience.html" },
        { label: "Skills", href: "skills.html" },
        { label: "About", href: "about.html" },
        { label: "Contact", href: "contact.html" }

    ];


    const navigation = document.querySelector(
        ".studio-nav-links, .nav-links"
    );

    if (!navigation) return;


    const existingLinks = Array.from(
        navigation.querySelectorAll("a")
    );


const currentPage =
    window.location.pathname.split("/").pop()
    || "index.html";


const parentSections = {

    "forecasting.html": "Projects",
    "nutrition.html": "Projects",
    "career-outcomes.html": "Projects",
    "career-services.html": "Projects",

    "forecast-demo-v3.html": "Lab",
    "nutrition-demo.html": "Lab",
    "analytics-demo.html": "Lab"

};


const fragment = document.createDocumentFragment();


navigationItems.forEach(function (item) {

    const existing = existingLinks.find(
        link => link.textContent.trim() === item.label
    );


    const link = existing
        ? existing.cloneNode(true)
        : document.createElement("a");


    link.href = item.href;

    link.textContent = item.label;


    const isCurrentPage = currentPage === item.href;

    const isParentSection =
        parentSections[currentPage] === item.label;


    link.classList.toggle(
        "active",
        (isCurrentPage || isParentSection)
        && item.label !== "Contact"
    );


    if (isCurrentPage) {

        link.setAttribute("aria-current", "page");

    } else if (isParentSection) {

        link.setAttribute("aria-current", "location");

    } else {

        link.removeAttribute("aria-current");

    }


    fragment.appendChild(link);

});


navigation.replaceChildren(fragment);

})();
