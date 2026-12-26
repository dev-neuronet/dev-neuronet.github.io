/* Centralized website navigation */

(function () {

    const navigationItems = [

        { label: "Home", href: "index.html" },
        { label: "Projects", href: "projects.html" },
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

    "forecast-demo.html": "Lab",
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


    /* Responsive navigation */

    const responsiveStyle =
        document.createElement("link");

    responsiveStyle.rel = "stylesheet";

    responsiveStyle.href =
        "site-navigation.css?v=1";


    responsiveStyle.addEventListener("load", function () {

        const navBar = navigation.parentElement;

        navigation.id =
            navigation.id || "site-navigation-links";

        navigation.classList.add("site-menu-links");


        const menuButton = document.createElement("button");

        menuButton.type = "button";

        menuButton.className = "site-menu-toggle";

        menuButton.setAttribute(
            "aria-controls",
            navigation.id
        );


        const icon = document.createElement("span");

        icon.className = "site-menu-icon";

        icon.setAttribute("aria-hidden", "true");


        const label = document.createElement("span");

        menuButton.append(icon, label);


        function setMenuOpen(open) {

            navigation.classList.toggle("is-open", open);

            menuButton.setAttribute(
                "aria-expanded",
                String(open)
            );

            label.textContent = open ? "Close" : "Menu";

        }


        setMenuOpen(false);


        menuButton.addEventListener("click", function () {

            setMenuOpen(
                menuButton.getAttribute("aria-expanded")
                !== "true"
            );

        });


        navBar.addEventListener("keydown", function (event) {

            if (
                event.key === "Escape" &&
                menuButton.getAttribute("aria-expanded") === "true"
            ) {

                setMenuOpen(false);

                menuButton.focus();

            }

        });


        window.matchMedia("(max-width: 1050px)")
            .addEventListener("change", function () {

                setMenuOpen(false);

            });


        navigation.before(menuButton);

        navBar.classList.add("site-menu-ready");

    }, { once: true });


    document.head.appendChild(responsiveStyle);


})();
