document.addEventListener("DOMContentLoaded", function () {

    const navigation = document.createElement("nav");

    navigation.className = "navbar";

    navigation.setAttribute("aria-label", "Main navigation");

    navigation.innerHTML = `

        <a class="logo" href="index.html#home">DP.</a>

        <div class="nav-links">

            <a href="index.html">Home</a>
            <a href="projects.html">Projects</a>
            <a href="lab.html">Lab</a>
            <a href="experience.html">Experience</a>
            <a href="skills.html">Skills</a>
            <a href="about.html">About</a>
            <a href="contact.html">Contact</a>
            <a href="https://github.com/dev-neuronet">GitHub</a>

        </div>

    `;

    const existingNavigation = document.querySelector("nav.navbar");

    if (existingNavigation) {

        existingNavigation.replaceWith(navigation);

    } else {

        document.body.prepend(navigation);

    }

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    navigation.querySelectorAll(".nav-links a").forEach(function (link) {

        if (link.getAttribute("href") === currentPage) {

            link.classList.add("current-page");
            link.setAttribute("aria-current", "page");

        }

    });

});
