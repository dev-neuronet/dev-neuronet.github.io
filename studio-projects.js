/* =========================================
   REUSABLE PORTFOLIO PROJECT COMPONENT
   ========================================= */

(function () {


    function element(tag, className, text) {

        const item = document.createElement(tag);

        if (className) {
            item.className = className;
        }

        if (text !== undefined) {
            item.textContent = text;
        }

        return item;

    }


    /* Project visualizations */

    function createPreview(project) {

        const figure = element(
            "figure",
            "studio-project-figure"
        );

        figure.style.margin = "0";


        const media = element(
            "div",
            "studio-project-media"
        );


        let caption = "";


        if (project.image) {

            const image = document.createElement("img");

            image.src = project.image;

            image.alt = project.imageAlt || project.title;

            image.loading = "lazy";

            media.appendChild(image);

            caption =
                project.previewCaption ||
                project.imageAlt ||
                "";

        }


        else if (project.id === "student-outcomes") {

            Object.assign(media.style, {

                display: "flex",

                flexDirection: "column",

                justifyContent: "center",

                alignItems: "center",

                gap: "8px",

                padding: "20px",

                color: "#ffffff"

            });


            const workflow = [

                "Graduation & engagement records",

                "Cohort & outcome classification",

                "Knowledge rate & outcome analysis"

            ];


            workflow.forEach(function (stage, index) {

                const node = element("div", "", stage);

                Object.assign(node.style, {

                    width: "90%",

                    maxWidth: "360px",

                    background: "#111f33",

                    border: "1px solid #40536d",

                    padding: "10px",

                    textAlign: "center",

                    borderRadius: "6px",

                    fontSize: "12px",

                    lineHeight: "1.4"

                });

                media.appendChild(node);


                if (index < workflow.length - 1) {

                    const arrow = element("div", "", "↓");

                    arrow.style.color = "#89b4f5";

                    arrow.setAttribute("aria-hidden", "true");

                    media.appendChild(arrow);

                }

            });


            caption =
                "Ongoing research methodology · No student records displayed";

        }


        else {

            return null;

        }


        figure.appendChild(media);


        if (caption) {

            const description = element(
                "figcaption",
                "identity-role",
                caption
            );

            description.style.padding = "10px 18px";

            figure.appendChild(description);

        }


        return figure;

    }


    /* Reusable project links */

    function createLink(text, url, className, external) {

        const link = element("a", className, text);

        link.href = url;

        if (external) {

            link.target = "_blank";

            link.rel = "noopener noreferrer";

        }

        return link;

    }


    /* Generate a complete project component */

    function createCard(project) {

        const card = element(
            "article",
            "studio-project"
        );

        card.dataset.project = project.id;


        const preview = createPreview(project);

        if (preview) {

            card.appendChild(preview);

        }


        const content = element(
            "div",
            "studio-project-content"
        );


        content.appendChild(

            element(
                "div",
                "studio-category",
                project.category + " · " + project.status
            )

        );


        content.appendChild(

            element("h3", "", project.title)

        );


        content.appendChild(

            element("p", "", project.description)

        );


        if (project.highlight) {

            content.appendChild(

                element(
                    "div",
                    "studio-project-highlight",
                    project.highlight
                )

            );

        }


        /* Technologies */

        const technologies = element(
            "div",
            "studio-tech"
        );


        (project.technologies || []).forEach(

            function (technology) {

                technologies.appendChild(

                    element("span", "", technology)

                );

            }

        );


        content.appendChild(technologies);


        /* Project actions */

        const actions = element(
            "div",
            "hero-actions"
        );

        actions.style.marginTop = "auto";


        if (project.caseStudy) {

            actions.appendChild(

                createLink(

                    "View case study →",

                    project.caseStudy,

                    "studio-project-link",

                    false

                )

            );

        }


        if (project.demo) {

            actions.appendChild(

                createLink(

                    "Try live demo ↗",

                    project.demo,

                    "studio-button secondary",

                    false

                )

            );

        }


        if (project.repository) {

            actions.appendChild(

                createLink(

                    "View source ↗",

                    project.repository,

                    "studio-project-link",

                    true

                )

            );

        }


        content.appendChild(actions);

        card.appendChild(content);


        return card;

    }


    /* Render a collection of projects */

    function render(container, projects) {

        if (!container) {
            return;
        }


        const fragment = document.createDocumentFragment();


        if (!projects.length) {

            fragment.appendChild(

                element(
                    "p",
                    "identity-role",
                    "No projects match your selection."
                )

            );

        }


        else {

            projects.forEach(function (project) {

                fragment.appendChild(
                    createCard(project)
                );

            });

        }


        container.replaceChildren(fragment);

    }


    /* Make the component available across pages */

    window.StudioProjects = {

        createCard: createCard,

        render: render

    };


})();
