export const projects = [
  {
    slug: "waylaytics",
    title: "Waylaytics",
    category: "Data & Analytics",
    description: "A data-driven platform for comparing U.S. locations.",
    featured: true,
    tech: ["React", "Next.js", "MongoDB", "D3.js", "Python"],
    highlights: [
      "Designed scalable data models for U.S. Census datasets",
      "Built interactive D3 visualizations for state and city comparisons",
      "Optimized MongoDB aggregation pipelines for performance"
    ],
    links: {
      live: "https://waylaytics.vercel.app/",
      github: "https://github.com/eriks972/waylaytics"
    },
    problem:"Choosing where to live often requires comparing dozens of disconnected data sources — taxes, housing, crime, education, healthcare, and cost of living — making it difficult to make informed decisions.",
    solution:"Waylaytics aggregates public datasets into a unified platform, allowing users to compare U.S. locations through interactive visualizations and data-driven insights.",
    architecture: ["Ingested and normalized U.S. Census and public datasets using Python",
      "Designed MongoDB schemas optimized for geographic queries",
      "Built aggregation pipelines to support fast comparisons across states and cities",
      "Exposed data through a Next.js backend consumed by D3 visualizations"],
    images: ["/screenshots/waylaytics/Home.png", "/screenshots/waylaytics/statecompare.png", "/screenshots/waylaytics/StatePage.png"],
    captions:["Home Page","State Comparison View","Individual State Page"],
    whatsNext: [
      "Incorporate additional datasets such as climate and employment statistics",
      "Enhance visualizations with predictive analytics and trend analysis",
      "Implement user accounts for saving favorite locations and custom comparisons"
    ],
    githubRepo: "eriks972/waylaytics"

  },
  {
    slug: "tastetrack",
    title: "TasteTrack",
    category: "Full Stack",
    description: "A recipe discovery and meal planning application.",
    featured: true,
    tech: ["React", "Node.js", "MongoDB"],
    highlights: [
      "Implemented ingredient-based recipe filtering",
      "Designed a normalized recipe and ingredient schema",
      "Built meal planning and pantry features"
    ],
    links: {
      live: "",
      github: "https://github.com/eriks972/TasteTrack"
    },
    problem:"Finding new recipes that match available ingredients can be time-consuming, and planning meals for the week often leads to food waste due to lack of organization.",
    solution:"TasteTrack allows users to discover recipes based on ingredients they have, plan meals for the week, and manage their pantry to reduce food waste.",
    architecture: ["Designed a normalized MongoDB schema for recipes and ingredients",
      "Built a Node.js backend with RESTful APIs for recipe search and meal planning",
      "Developed a React frontend with ingredient-based filtering and meal planning features"],
    images: ["/screenshots/tastetrack/Home.png", "/screenshots/tastetrack/RecipeSearch.png", "/screenshots/tastetrack/MealPlanner.png"],
    captions:["Home Page","Recipe Search with Ingredient Filtering","Meal Planner View"],
    whatsNext: ["Launch it using a provider so we can use it live!"],
    githubRepo: "eriks972/TasteTrack"
  },
  {
    slug: "laravel-dashboard",
    title: "Laravel Dashboard",
    category: "Backend",
    description: "An admin dashboard built with Laravel and MySQL.",
    featured: false,
    tech: ["Laravel", "PHP", "MySQL"],
    highlights: [
      "Built role-based authentication and admin workflows",
      "Designed complex reporting queries",
      "Integrated third-party APIs for payments and documents"
    ],
    links: {
      live: "",
      github: ""
    },
    problem:"Many businesses require an admin dashboard to manage users, view reports, and handle payments, but building such a system from scratch can be time-consuming and complex.",
    solution:"This Laravel-based admin dashboard provides a robust foundation with role-based authentication, reporting features, and third-party API integrations to streamline business operations.",
    architecture: ["Implemented role-based authentication using Laravel's built-in features",
      "Designed complex MySQL queries for generating reports",
      "Integrated third-party APIs for payment processing and document management"],
    images: ["/screenshots/laravel-dashboard/Login.png", "/screenshots/laravel-dashboard/Dashboard.png", "/screenshots/laravel-dashboard/Reports.png"],
    captions:["Login Page","Admin Dashboard Overview","Reporting Section"],
    whatsNext: ["Add more third-party integrations for expanded functionality",
      "Enhance reporting features with data visualization tools",
      "Implement user activity tracking and audit logs"],
    githubRepo: ""
  },
  {
  slug: "sports-info-api",
  title: "Sports Info API",
  category: "Backend / Data",
  description: "A Python-based sports analytics API that retrieves NBA and MLB statistics and allows users to query data using natural language processing.",
  featured: true,
  tech: ["Python", "REST API", "NLP", "Data Parsing"],
  highlights: [
    "Retrieved and processed NBA and MLB statistical data",
    "Implemented NLP-based query handling for sports questions",
    "Translated natural language input into structured data queries"
  ],
  links: {
    live: "",
    github: "https://github.com/eriks972/SportsInfoAPI/tree/main/Erik_Swanson_113470011_SportsInfoAPI"
  },
  problem:
    "Sports statistics are often locked behind rigid query formats, making data exploration difficult for non-technical users.",
  solution:
    "This project introduces a Python-based API that allows users to ask natural language questions about NBA and MLB data, converting them into structured queries and returning relevant statistics.",
  architecture: [
    "Python backend responsible for data ingestion and processing",
    "Natural Language Processing layer to interpret user queries",
    "Query engine that maps interpreted intent to sports datasets"
  ],
  images: [
    "/screenshots/sports-info-api/nlp-query.png",
    "/screenshots/sports-info-api/results.png"
  ],
  captions: [
    "Natural Language Sports Query Interface",
    "Structured Statistical Results Output"
  ],
  whatsNext: [
    "Improve NLP accuracy with expanded training data",
    "Add support for additional sports leagues",
    "Expose the system through a public API or frontend interface"
  ],
  githubRepo: "eriks972/SportsInfoAPI"
  
}, 
{
  slug: "organic-finds",
  title: "OrganicFinds",
  category: "Full Stack",
  description: "A full-stack web application designed to help users discover, compare, and learn about organic and sustainable products.",
  featured: true,
  tech: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
  highlights: [
    "Designed and built as a senior capstone project",
    "Implemented full CRUD functionality for products and users",
    "Focused on usability, accessibility, and real-world data organization"
  ],
  links: {
    live: "",
    github: "https://github.com/eriks972/OrganicFinds"
  },
  problem:
    "Consumers interested in organic and sustainable products often struggle to find reliable, centralized information across multiple sources.",
  solution:
    "OrganicFinds provides a centralized platform where users can browse, compare, and learn about organic products through a structured and user-friendly interface.",
  architecture: [
    "PHP-based backend handling business logic and data processing",
    "MySQL database designed for product and user data management",
    "Frontend built with vanilla JavaScript, HTML, and CSS for broad compatibility"
  ],
  images: [
    "/screenshots/organic-finds/Home.png",
    "/screenshots/organic-finds/Products.png",
    "/screenshots/organic-finds/Admin.png"
  ],
  captions: [
    "OrganicFinds Homepage",
    "Product Browsing Interface",
    "Admin Management Panel"
  ],
  whatsNext: [
    "Add user reviews and ratings",
    "Improve product filtering and search",
    "Introduce API integrations for live product data"
  ],
  githubRepo: "eriks972/OrganicFinds"
},
{
  slug: "chromaforge",
  title: "ChromaForge",
  category: "Full Stack",
  description: "An in-progress developer-focused application for creating, managing, and exporting color palettes and design systems.",
  featured: true,
  tech: ["TypeScript", "Node.js", "Prisma", "PostgreSQL", "Vite"],
  highlights: [
    "Designed as a developer-first color and palette management tool",
    "Structured backend using Prisma with a PostgreSQL database",
    "Built with scalability and future integrations in mind"
  ],
  links: {
    live: "",
    github: "https://github.com/eriks972/ChromaForge"
  },
  problem:
    "Developers and designers often juggle multiple tools to manage color palettes, themes, and design tokens, leading to fragmented workflows.",
  solution:
    "ChromaForge aims to centralize palette creation, management, and export into a single developer-friendly platform that integrates cleanly into modern workflows.",
  architecture: [
    "TypeScript-based backend for strong type safety",
    "Prisma ORM used for schema management and database access",
    "PostgreSQL chosen for reliable relational data modeling"
  ],
  images: [
    "/screenshots/chromaforge/architecture.png",
    "/screenshots/chromaforge/palettes.png"
  ],
  captions: [
    "Early Architecture and Data Model",
    "Palette Management Interface (In Progress)"
  ],
  whatsNext: [
    "Build Create Palette form and validation",
    "Implement user authentication and profiles",
    "Add palette export options for CSS, Tailwind, and JSON"
  ],
  githubRepo: "eriks972/ChromaForge"
},

{
  slug: "developer-portfolio",
  title: "Developer Portfolio",
  category: "Frontend / Full Stack",
  description: "A custom-built developer portfolio showcasing full-stack, data, and systems projects with a focus on clarity, performance, and storytelling.",
  featured: true,
  tech: ["Astro", "Svelte", "TypeScript", "Tailwind CSS"],
  highlights: [
    "Designed a structured project system with detailed case studies",
    "Implemented reusable components for projects, tech stacks, and navigation",
    "Optimized for performance, accessibility, and clean UX"
  ],
  links: {
    live: "eriktswanson.dev",
    github: "https://github.com/eriks972/Portfolio"
  },
  githubRepo: "eriks972/Portfolio",
  problem:
    "Many developer portfolios lack depth, context, or clarity, making it difficult for hiring managers to understand the impact of individual projects.",
  solution:
    "This portfolio was built as a fully custom site that presents each project as a structured case study, highlighting problems, solutions, architecture, and future direction.",
  architecture: [
    "Astro used for fast static generation and performance",
    "Svelte components for interactive UI elements",
    "Centralized project data model for scalability and consistency"
  ],
  images: [
    "/screenshots/portfolio/Home.png",
    "/screenshots/portfolio/Projects.png",
    "/screenshots/portfolio/ProjectDetail.png"
  ],
  captions: [
    "Portfolio Homepage",
    "Projects Overview",
    "Individual Project Case Study"
  ],
  whatsNext: [
    "Add blog and technical writing section",
    "Introduce project filtering and search",
    "Integrate analytics for user interaction insights"
  ]
},

{
  slug: "nba-team-efficiency-player-dependency-analytics",
  title: "NBA Team Efficiency & Player Dependency Analytics",
  category: "Data Analytics / Sports Analytics",
  description:
    "An end-to-end NBA analytics project that uses SportsDataverse, Python, pandas, and Tableau Public to analyze team efficiency, roster dependency, and player production across a partial 2025 regular-season dataset.",
  featured: true,
  tech: ["Python", "pandas", "SportsDataverse", "Tableau Public", "CSV Data Marts", "GitHub"],
  highlights: [
    "Built a Python analytics pipeline to ingest, clean, and transform NBA schedule and player box score data",
    "Created fact tables and dashboard-ready marts for team efficiency, player production, and roster dependency analysis",
    "Published an interactive Tableau Public dashboard showing team rankings, star dependency, and top player-team production scores"
  ],
  links: {
    live: "https://public.tableau.com/views/Book1_17791316257620/Dashboard1?:language=en-US&publish=yes&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link",
    github: "https://github.com/eriks972/NBA-Data"
  },
  githubRepo: "eriks972/NBA-Data",
  problem:
    "Sports data projects often stop at basic stat tables or visualizations, making it difficult to evaluate how team performance, roster balance, and player production connect to one another. The raw SportsDataverse NBA data also required cleaning, filtering, and validation before it could support reliable dashboard analysis.",
  solution:
    "This project was built as a sports analytics pipeline that transforms raw NBA data into structured fact tables and analytics marts. The final Tableau dashboard allows users to compare team efficiency, star dependency, roster balance, and player-team production through interactive visualizations.",
  architecture: [
    "SportsDataverse used to collect NBA schedule, play-by-play, and player box score data",
    "Python and pandas used to clean raw CSV files, standardize team names, remove non-regular-season games, and create reusable analysis tables",
    "Fact tables created for games and player game statistics to support team-level and player-level analysis",
    "Analytics marts created for team efficiency, player value, star dependency, and dashboard summary reporting",
    "Tableau Public used to build and publish the final interactive sports analytics dashboard"
  ],
  images: [
    // "/screenshots/nba-analytics/Dashboard.png",
    // "/screenshots/nba-analytics/TeamRanking.png",
    // "/screenshots/nba-analytics/EfficiencyDependency.png",
    // "/screenshots/nba-analytics/PlayerProduction.png"
  ],
  captions: [
    "NBA Analytics Dashboard Overview",
    "Overall Team Analytics Ranking",
    "Team Efficiency vs Star Dependency",
    "Top 25 Player-Team Production Scores"
  ],
  whatsNext: [
    "Replace the partial SportsDataverse dataset with a complete NBA regular-season source",
    "Move the CSV-based pipeline into Snowflake and dbt for a more production-style analytics workflow",
    "Create a true player-season mart to combine traded players into one season-level record",
    "Add advanced player value metrics, salary data, and contract efficiency analysis",
    "Expand the dashboard with team filters, player comparison views, and season-over-season trends"
  ]
},

{
  slug: "biasslayers-news-bias-detection-system",
  title: "BiasSlayers News Bias & Credibility Detection System",
  category: "NLP / Full Stack / Machine Learning",
  description:
    "A full-stack NLP application that analyzes news articles for credibility, political bias, and tone using transformer-based models, a Flask API, and a user-facing web interface.",
  featured: true,
  tech: [
    "Python",
    "Flask",
    "Hugging Face Transformers",
    "BERT",
    "RoBERTa",
    "PyTorch",
    "Next.js",
    "React",
    "Tailwind CSS",
    "Hugging Face Spaces",
    "GitHub"
  ],
  highlights: [
    "Built a multi-model NLP pipeline that classifies news content as real or fake, left/neutral/right bias, and emotional tone",
    "Trained and evaluated transformer-based classifiers using datasets such as LIAR, FakeNewsNet, SemEval-style sentiment data, and a custom bias dataset",
    "Deployed a Flask prediction API to Hugging Face Spaces and connected it to a frontend dashboard for live article analysis"
  ],
  links: {
    live: "https://bias-slayers.vercel.app/",
    github: "https://github.com/eriks972/BiasSlayers"
  },
  githubRepo: "eriks972/BiasSlayers",
  problem:
    "News readers often struggle to quickly evaluate whether an article is credible, politically biased, or emotionally framed. Many existing tools focus on only one of these tasks, such as fake news detection or sentiment analysis, rather than combining multiple perspectives into one explainable system.",
  solution:
    "BiasSlayers was built as a multi-task NLP system that analyzes article text through separate transformer-based models for credibility, bias, and tone. The system returns confidence scores, prediction labels, and supporting explanation features such as keywords, entities, and loaded language indicators to help users understand why the model made its prediction.",
  architecture: [
    "Article text or URL submitted through the frontend interface or API endpoint",
    "Flask backend extracts, cleans, and prepares article text for model inference",
    "Transformer tokenizers convert cleaned text into model-ready input tensors",
    "Validity classifier predicts whether the article appears real or fake",
    "Bias classifier predicts political framing as left, neutral, or right",
    "Tone analyzer identifies the emotional or stylistic tone of the article",
    "Prediction results are combined into a structured API response with labels, confidence scores, probabilities, and explanation features",
    "Next.js frontend displays the results in a user-facing dashboard for live demos and article analysis"
  ],
  images: [
    "/screenshots/BiasSlayer/BasePage.png",
    "/screenshots/BiasSlayer/Bias.png",
    "/screenshots/BiasSlayer/Tone.png",
    "/screenshots/BiasSlayer/Validity.png"
  ],
  captions: [
    "BiasSlayers Base Page",
    "BiasSlayers Bias Prediction View",
    "BiasSlayers Tone Prediction View",
    "BiasSlayers Validity Prediction View"
  ],
  whatsNext: [
    "Improve the bias dataset with a larger and more balanced collection of articles across political perspectives",
    "Add stronger explainability features using attention visualization, phrase-level highlighting, or SHAP-style analysis",
    "Expand URL extraction support for more article sources and improve handling of paywalls or blocked content",
    "Add user feedback so predictions can be reviewed and used to improve future model behavior",
    "Create a model comparison page showing performance metrics, confusion matrices, and examples of correct and incorrect predictions",
    "Deploy the frontend and backend as a more polished public demo with better error handling and loading states"
  ]
},
{
  slug: "gamepulse-sports-analytics-platform",
  title: "GamePulse Sports Analytics Platform",
  category: "Full Stack / Sports Analytics / Data Engineering",
  description:
    "A full-stack sports analytics platform for exploring NBA, WNBA, NFL, MLB, NHL, and MLS data through interactive dashboards, player profiles, team statistics, historical comparisons, and game breakdowns.",
  featured: true,
  tech: [
    "C#",
    "ASP.NET Core",
    "REST APIs",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Recharts",
    "Python",
    "pandas",
    "Docker",
    "Vercel",
    "Render",
    "Jest",
    "React Testing Library",
    "GitHub"
  ],
  highlights: [
    "Built a multi-league analytics platform with league-specific statistics, player profiles, team views, and historical season exploration",
    "Developed Python data pipelines to collect, validate, and transform sports datasets into structured data served through an ASP.NET Core API",
    "Created responsive interfaces with interactive charts, searchable player views, statistical tables, and regular-season and postseason filters",
    "Handled incomplete historical datasets with clear availability messages and fallbacks that preserve the distinction between missing statistics and zero values",
    "Deployed the Next.js frontend to Vercel and a Dockerized ASP.NET Core backend to Render, with automated frontend tests for navigation, filtering, and data presentation"
  ],
  links: {
    live: "https://game-pulse-steel.vercel.app/",
    github: "https://github.com/eriks972/GamePulse"
  },
  githubRepo: "eriks972/GamePulse",
  problem:
    "Sports statistics are spread across different sources, formats, and league-specific systems, making it difficult to explore historical performance through a consistent interface. Differences in statistical definitions, season structures, and historical coverage also make it challenging to combine these datasets without presenting misleading results.",
  solution:
    "GamePulse brings multiple sports into one analytics platform while preserving each league's statistical context. Python pipelines prepare historical datasets, an ASP.NET Core API exposes structured league data, and a Next.js frontend presents player profiles, team analytics, leaderboards, and game information. Season filters, responsive tables, interactive charts, and explicit data availability states help users explore performance and understand the limits of the underlying datasets.",
  architecture: [
    "Python pipelines collect historical sports data from source datasets and league-specific data libraries",
    "Data preparation validates identifiers, normalizes records, and separates regular-season and postseason statistics where available",
    "Processed datasets are exported into structured JSON files for backend consumption",
    "An ASP.NET Core REST API provides endpoints for league, season, team, player, and game views",
    "A Next.js and TypeScript frontend requests API data and applies view-specific search, filtering, and presentation logic",
    "React components, Tailwind CSS, and Recharts render responsive dashboards, profiles, statistical tables, and visualizations",
    "Loading, empty, error, and unavailable-data states communicate incomplete coverage and failed requests",
    "The frontend runs on Vercel, while the Dockerized backend runs on Render",
    "Jest and React Testing Library verify key interface behavior, including navigation, search, filters, and statistic formatting"
  ],
  images: [
    "/screenshots/gamepulse/Home.png",
    "/screenshots/gamepulse/Leagues.png",
    "/screenshots/gamepulse/MLB.png",
    "/screenshots/gamepulse/Players.png",
    "/screenshots/gamepulse/Standings.png"
  ],
  captions: [
    "GamePulse Home Page",
    "GamePulse Leagues Page",
    "GamePulse MLB Page",
    "GamePulse Players Page",
    "GamePulse Standings Page"
  ],
  whatsNext: [
    "Expand historical coverage and improve validation across leagues, seasons, and source datasets",
    "Automate incremental data refreshes with scheduled collection and validation workflows",
    "Add deeper player and team comparison tools with league-specific metrics and visualizations",
    "Publish data coverage summaries so users can see which statistics are available for each league and season",
    "Improve API performance through caching and more targeted data loading",
    "Expand automated coverage for historical edge cases, missing data, and cross-league navigation"
  ]
},
{
  slug: "searchassist-transparent-search",
  title: "SearchAssist",
  category: "Full Stack / Human-Computer Interaction / Search Systems",
  description:
    "A local web-search application with visible match reasons, editable spelling corrections, and saved search results, supported by a separate HCI research demo and reproducible benchmarking system.",
  featured: true,
  tech: [
    "JavaScript",
    "Node.js",
    "HTML",
    "CSS",
    "SQLite",
    "REST APIs",
    "SearchApi",
    "Python",
    "Playwright",
    "Node.js Test Runner",
    "GitHub Actions",
    "GitHub"
  ],
  highlights: [
    "Built a public-web search application that retrieves Google results through a local Node.js server while keeping the SearchApi key outside the browser",
    "Implemented evidence highlights, visible match reasons, and editable spelling suggestions with explicit Apply and Undo controls",
    "Added SQLite search snapshots so users can reopen previous results without another API request, with explicit refresh controls and retrieval timestamps",
    "Designed responsive interfaces with keyboard navigation, visible focus, loading feedback, cancellation, contextual error recovery, and searchable help",
    "Used a 26-response formative survey to inform a separate research prototype comparing exact matching, approximate matching, and assisted search",
    "Developed reproducible model and browser benchmarks with frozen policies, action traces, paired comparisons, and independent Python verification"
  ],
  links: {
    github: "https://github.com/eriks972/SearchAssist",
    paper: "public/files/SearchAssist__Transparent_Search_Recoverywith_Evidence_Constrained_Selection.pdf"
  },
  githubRepo: "eriks972/SearchAssist",
  problem:
    "People often search with incomplete names, spelling mistakes, abbreviations, or wording that differs from the available information. Approximate matching can recover related results, but a similar title does not establish that a result meets requirements such as location, availability, timing, or eligibility. Search interfaces also need to explain their behavior without silently changing the user's intent.",
  solution:
    "SearchAssist combines live web retrieval with transparent search support. A local Node.js server retrieves Google results through SearchApi, while the frontend highlights matching text, explains available evidence, and offers editable corrections that users choose whether to apply. SQLite preserves completed searches for later access without another API request. A separate research environment compares three interface conditions over a controlled directory and evaluates evidence-constrained behavior policies through reproducible synthetic and browser tests.",
  architecture: [
    "A responsive HTML, CSS, and JavaScript frontend provides live search, optional match reasons, editable corrections, saved searches, and help",
    "A local Node.js HTTP server loads private configuration from .env.local and sends explicit search requests to SearchApi",
    "The SearchApi integration retrieves Google results while preserving provider order and normalizing titles, URLs, and snippets",
    "Matching and bounded requirement rules annotate returned text with evidence and possible contradictions without claiming to verify the full source page",
    "Optional spelling suggestions use returned text and require user approval before submitting a corrected search",
    "SQLite stores query and time-filter snapshots, allowing history navigation and repeat searches without another API request",
    "A separate research hub exposes the controlled A/B/C demo, survey findings, study workspace, and generated benchmark reports",
    "Model and Playwright browser runners evaluate frozen behavior policies across authored cases, seeds, profiles, interface conditions, and record orders",
    "Python verifiers and trace-replay tools check outcomes, coverage, paired comparisons, action costs, and source and artifact hashes",
    "GitHub Actions automates tests and benchmark workflows; synthetic findings remain separate from live-web relevance and human usability claims"
  ],
  images: [],
  captions: [],
  whatsNext: [
    "Conduct participant-based usability testing to evaluate whether explanations and editable corrections improve search recovery and understanding",
    "Expand evaluation cases for unsupported concepts, ambiguous wording, contradictions, and supported paraphrases",
    "Evaluate live-search explanations separately from controlled-directory benchmark results",
    "Improve correction coverage while preserving valid names, ambiguous terms, and explicit user control",
    "Conduct a broader accessibility review with screen readers, keyboard-only interaction, and mobile devices",
    "Add optional export and import of saved searches for moving local snapshots between computers"
  ]
},

];


