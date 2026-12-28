/* =========================================
   PORTFOLIO ANALYTICS
   Privacy-conscious GA4 configuration
   ========================================= */

(function () {

    const measurementId = "G-E60BS51HNZ";

    const preferenceKey = "portfolio-analytics-consent";

    const disableKey = "ga-disable-" + measurementId;

    let initialized = false;

    window[disableKey] = true;


    /* Read and save visitor preferences */

    function readPreference() {

        try {

            return localStorage.getItem(preferenceKey);

        } catch {

            return null;

        }

    }


    function savePreference(value) {

        try {

            localStorage.setItem(preferenceKey, value);

        } catch {

            // Continue if browser storage is unavailable.

        }

    }


    /* Initialize Google Analytics */

    function startAnalytics() {

        window[disableKey] = false;

        if (initialized) return;

        initialized = true;


        window.dataLayer = window.dataLayer || [];


        function gtag() {

            window.dataLayer.push(arguments);

        }

        window.gtag = gtag;


        gtag("consent", "default", {

            analytics_storage: "granted",

            ad_storage: "denied",

            ad_user_data: "denied",

            ad_personalization: "denied"

        });


        const pageLocation =
            window.location.origin +
            window.location.pathname;


        let pageReferrer = "";


        if (document.referrer) {

            try {

                const referrer =
                    new URL(document.referrer);

                pageReferrer =
                    referrer.origin === window.location.origin
                        ? referrer.origin + referrer.pathname
                        : referrer.origin;

            } catch {

                pageReferrer = "";

            }

        }


        gtag("set", {

            page_location: pageLocation,

            page_referrer: pageReferrer

        });


        gtag("js", new Date());


        gtag("config", measurementId, {

            allow_google_signals: false,

            allow_ad_personalization_signals: false

        });


        const script = document.createElement("script");

        script.async = true;

        script.src =
            "https://www.googletagmanager.com/gtag/js?id=" +
            measurementId;

        document.head.appendChild(script);

    }


    /* Disable analytics */

    function stopAnalytics() {

        window[disableKey] = true;


        const cookies = document.cookie.split(";");


        cookies.forEach(function (cookie) {

            const name = cookie.split("=")[0].trim();

            if (

                name === "_ga" ||

                name === "_ga_" + measurementId.slice(2)

            ) {

                document.cookie =
                    name + "=; Max-Age=0; Path=/";

                document.cookie =
                    name + "=; Max-Age=0; Path=/; Domain=" +
                    window.location.hostname;

            }

        });

    }


    /* Visitor consent panel */

    const panel = document.createElement("section");

    panel.className = "analytics-consent";

    panel.id = "analytics-consent";

    panel.setAttribute(
        "aria-label",
        "Analytics preferences"
    );


    panel.innerHTML = `

        <div class="analytics-consent-content">

            <h2>Analytics preferences</h2>

            <p>
                This website uses optional Google Analytics
                to understand visitor engagement.
                You can browse all projects and demonstrations
                without accepting analytics.
            </p>

            <div class="analytics-consent-actions">

                <button type="button" data-decline>
                    Decline
                </button>

                <button type="button" data-accept>
                    Accept analytics
                </button>

            </div>

            <a href="https://policies.google.com/privacy"
               target="_blank"
               rel="noopener noreferrer">
                Google Privacy Policy
            </a>

        </div>

    `;


    /* Persistent preference control */

    const preferencesButton =
        document.createElement("button");

    preferencesButton.type = "button";

    preferencesButton.className =
        "analytics-preferences-button";

    preferencesButton.textContent =
        "Analytics preferences";

    preferencesButton.setAttribute(
        "aria-controls",
        "analytics-consent"
    );


    function showPanel(show) {

        panel.hidden = !show;

        preferencesButton.setAttribute(
            "aria-expanded",
            String(show)
        );

    }


    preferencesButton.addEventListener(
        "click",
        function () {

            showPanel(panel.hidden);

        }
    );


    panel.querySelector("[data-accept]")
        .addEventListener("click", function () {

            savePreference("accepted");

            startAnalytics();

            showPanel(false);

            preferencesButton.focus();

        });


    panel.querySelector("[data-decline]")
        .addEventListener("click", function () {

            savePreference("declined");

            stopAnalytics();

            showPanel(false);

            preferencesButton.focus();

        });


    const preference = readPreference();

    showPanel(
        preference !== "accepted" &&
        preference !== "declined"
    );


    const footer = document.querySelector("footer");

    (footer || document.body)
        .appendChild(preferencesButton);

    document.body.appendChild(panel);


    if (preference === "accepted") {

        startAnalytics();

    }


    /* Synchronize preferences across browser tabs */

    window.addEventListener("storage", function (event) {

        if (event.key !== preferenceKey) return;

        if (event.newValue === "accepted") {

            startAnalytics();

            showPanel(false);

        } else {

            stopAnalytics();

            showPanel(event.newValue !== "declined");

        }

    });


})();
