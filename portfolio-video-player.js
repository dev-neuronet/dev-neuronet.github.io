/* =========================================
   REUSABLE PORTFOLIO VIDEO PLAYER
   ========================================= */

(function () {

    "use strict";


    function initializeVideos() {

        if (typeof portfolioVideos === "undefined") {
            return;
        }


        const containers = document.querySelectorAll(
            "[data-portfolio-video]"
        );


        containers.forEach(function (container) {

            const videoId = container.dataset.portfolioVideo;

            const config = portfolioVideos[videoId];


            if (!config || !config.enabled || !config.source) {

                container.hidden = true;

                return;

            }


            /* Create the launch button */

            const button = document.createElement("button");

            button.type = "button";

            button.className = "portfolio-video-trigger";

            button.textContent = "▶  " + config.title;

            button.setAttribute("aria-haspopup", "dialog");


            /* Create the video dialog */

            const dialog = document.createElement("dialog");

            dialog.className = "portfolio-video-dialog";

            dialog.setAttribute("aria-label", config.title);


            const header = document.createElement("div");

            header.className = "portfolio-video-header";


            const title = document.createElement("h2");

            title.textContent = config.title;


            const close = document.createElement("button");

            close.type = "button";

            close.className = "portfolio-video-close";

            close.textContent = "×";

            close.setAttribute("aria-label", "Close video");


            header.append(title, close);


            /* Create the video player */

            const video = document.createElement("video");

            video.className = "portfolio-video-media";

            video.controls = true;

            video.playsInline = true;

            video.preload = "none";


            if (config.poster) {

                video.poster = config.poster;

            }


            /* Optional subtitles */

            if (config.captions) {

                const track = document.createElement("track");

                track.kind = "captions";

                track.label = "English";

                track.srclang = "en";

                track.src = config.captions;

                video.appendChild(track);

            }


            dialog.append(header, video);


            /* Open the player */

            button.addEventListener("click", function () {

                video.src = config.source;

                dialog.showModal();

            });


            /* Close the player */

            close.addEventListener("click", function () {

                dialog.close();

            });


            dialog.addEventListener("close", function () {

                video.pause();

                video.removeAttribute("src");

                video.load();

                button.focus();

            });


            /* Mount the component */

            container.replaceChildren(button);

            document.body.appendChild(dialog);

            container.hidden = false;

        });

    }


    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeVideos
        );

    } else {

        initializeVideos();

    }

})();
