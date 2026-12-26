const portfolioProjects = [

    {
        id: "inventory-intelligence",
        title: "Intelligent Demand Forecasting",
        category: "Applied AI & Forecasting",
        status: "Completed",
        featured: true,

        description: "A demand-aware forecasting framework using seven regular-demand models, two-stage XGBoost and rolling RMSE/WAPE model selection. Generates 65-week forecasts and combines demand intelligence with machine learning-based inventory segmentation.",

technologies: [

    "Python",
    "Snowflake / Snowpark",
    "Time-Series Forecasting",
    "XGBoost",
    "ARIMA / SARIMA",
    "Model Validation"

],

        highlight: "Best Internship Project Award",

        image: "assets/forecasting-preview.png",
        imageAlt: "Forecasting demonstration using synthetic demand data",

        caseStudy: "forecasting.html",
        demo: "forecast-demo-v3.html"
    },

    {
        id: "nutrition-intelligence",
        title: "AI-Powered Meal Nutrition Estimation",
        category: "Deep Learning & Computer Vision",
        status: "Completed",
        featured: true,

        description: "A computer vision framework evaluating convolutional neural networks and transfer learning for nutritional estimation from food images.",

technologies: [

    "Python",
    "Deep Learning",
    "Computer Vision",
    "CNNs",
    "TensorFlow / Keras",
    "Model Evaluation",
    "Model Deployment"

],

        highlight: "Trained deep learning model & deployed directly in the browser.",

        image: "assets/nutrition-results.png",
        imageAlt: "Deep learning model performance comparison",

        caseStudy: "nutrition.html",
        demo: "nutrition-demo.html",

        lab: {
            title: "Meal Nutrition Studio",

            description: "Estimate nutritional information from meal photographs using a trained EfficientNetB0 model running directly in the browser.",

            features: [
                "Live image-based deep learning inference",
                "Browser-side ONNX model execution",
                "Numerical deployment validation",
                "Privacy-preserving local image processing"
            ],

            tags: [
                "Deep Learning",
                "Computer Vision",
                "ONNX",
                "TensorFlow",
                "Model Deployment"
            ],

            caption: "Deep learning model evaluation",

            action: "Launch nutrition studio"
        }
    },

    {
        id: "student-outcomes",
        title: "Student Career Outcomes Intelligence",
        category: "Research & Statistical Analytics",
        status: "In Progress",
        featured: true,

        description: "University research exploring graduate career outcomes, internship participation and career service engagement.",

        technologies: [
            "Python",
            "Pandas",
            "Statistics",
            "Exploratory Data Analysis"
        ],

        highlight: "Ongoing institutional research",

        caseStudy: "career-outcomes.html"
    },

    {
        id: "career-services",
        title: "Career Services Analytics",
        category: "Business Intelligence & NLP",
        status: "Completed",
        featured: true,

        description: "Interactive dashboard development and survey feedback analysis exploring student satisfaction and career service performance.",

technologies: [

    "Python",
    "Tableau",
    "Data Visualization",
    "Business Intelligence",
    "Text Mining",
    "Sentiment Analysis",
    "Qualtrics"

],

        image: "assets/analytics-preview.png",
        imageAlt: "Career services dashboard using synthetic data",

caseStudy: "career-services.html",

demo: "analytics-demo.html",

lab: {

    title: "Analytics Explorer",

    description: "Explore survey responses, student satisfaction and Net Promoter Score through an interactive dashboard using synthetic data.",

    features: [

        "Interactive academic year and topic filters",
        "Dynamic KPI calculations and visualizations",
        "Synthetic data for privacy protection"

    ],

    tags: [

        "Business Intelligence",
        "Data Analytics",
        "Statistics",
        "JavaScript",
        "Data Visualization"

    ],

    caption: "Interactive analytics using synthetic data",

    action: "Launch analytics explorer"

},
    },

    {
        id: "taxi-analytics",
        title: "Taxi Booking Analytics",
        category: "Business Intelligence",
        status: "Completed",
        featured: false,

        description: "An interactive Power BI dashboard analyzing booking patterns, demand and operational performance.",

        technologies: [
            "Power BI",
            "Power Query",
            "Data Visualization"
        ],

        repository: "https://github.com/dev-neuronet/Power-BI-project--Taxi-Bookings"
    },

    {
        id: "crop-recommendation",
        title: "Intelligent Crop Recommendation",
        category: "Machine Learning",
        status: "Completed",
        featured: false,

        description: "A collaborative machine learning project exploring crop recommendations based on soil and environmental conditions.",

        technologies: [
            "Python",
            "Naive Bayes",
            "Classification"
        ],

        repository: "https://github.com/TerrainLab/ml-crop-planning"
    },

    {
        id: "ride-hailing",
        title: "Ride-Hailing System Simulation",
        category: "Software Engineering",
        status: "Completed",
        featured: false,

        description: "An object-oriented system simulating rider-driver matching, ride management and fare calculation.",

        technologies: [
            "Python",
            "OOP",
            "JSON",
            "System Design"
        ],

        repository: "https://github.com/dev-neuronet/Ride-hailing-system"
    }

];
