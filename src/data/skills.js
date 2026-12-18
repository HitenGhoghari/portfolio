export const SKILL_SECTORS = [
  {
    id: "analytics",
    number: "01",
    region: "SECTOR ALPHA · ANALYTICS",
    title: "Data & Analytics",
    accent: "blue",
    summary: "Exploring raw datasets, cleaning anomalies, and surfacing business signals through Python and visual storytelling.",
    nodes: [
      { id: "python-data", label: "Python", x: 18, y: 24, role: "Primary analytical & scripting language", usedIn: "Telco Churn, Cookie Cats A/B, T.R.A.V.I.S." },
      { id: "pandas", label: "Pandas", x: 34, y: 18, role: "Data cleaning, aggregation & feature engineering", usedIn: "Telco Churn, Cookie Cats A/B" },
      { id: "numpy", label: "NumPy", x: 46, y: 31, role: "Vectorized numerical computation & arrays", usedIn: "Telco Churn, Cookie Cats A/B, T.R.A.V.I.S." },
      { id: "matplotlib", label: "Matplotlib", x: 24, y: 42, role: "Custom analytical charts & distribution plots", usedIn: "Telco Churn, Cookie Cats A/B" },
      { id: "seaborn", label: "Seaborn", x: 39, y: 45, role: "Statistical boxplots & segmented churn charts", usedIn: "Telco Customer Churn" },
      { id: "scipy", label: "SciPy", x: 52, y: 19, role: "Hypothesis testing (Chi-square, Welch's t-test)", usedIn: "Telco Churn, Cookie Cats A/B" },
      { id: "eda", label: "Exploratory Data Analysis", x: 14, y: 55, role: "Univariate & bivariate pattern investigation", usedIn: "Telco Churn, Cookie Cats A/B" },
      { id: "dataviz", label: "Data Visualization", x: 32, y: 60, role: "Communicating findings clearly to decision-makers", usedIn: "Analytics Case Studies" }
    ],
    edges: [
      ["python-data", "pandas"],
      ["pandas", "numpy"],
      ["pandas", "scipy"],
      ["pandas", "seaborn"],
      ["matplotlib", "seaborn"],
      ["eda", "dataviz"],
      ["eda", "matplotlib"]
    ]
  },
  {
    id: "statistics",
    number: "02",
    region: "SECTOR BETA · INFERENCE",
    title: "Statistics & Testing",
    accent: "violet",
    summary: "Distinguishing real behavioural shifts from random noise using statistical tests, distributions, and effect sizes.",
    nodes: [
      { id: "descriptive", label: "Descriptive Statistics", x: 64, y: 20, role: "Central tendency, spread, skewed-data awareness", usedIn: "Cookie Cats & Telco EDA" },
      { id: "probability", label: "Probability", x: 79, y: 17, role: "Foundational uncertainty & event modelling", usedIn: "Statistical Coursework & A/B Tests" },
      { id: "hypothesis", label: "Hypothesis Testing", x: 72, y: 34, role: "Null/alternative framing & p-value interpretation", usedIn: "Telco Churn, Cookie Cats A/B" },
      { id: "z-test", label: "Z-test", x: 88, y: 27, role: "Large-sample proportion & mean comparisons", usedIn: "Statistical Inference Practice" },
      { id: "t-test", label: "T-test", x: 61, y: 44, role: "Welch's independent samples comparison", usedIn: "Telco Tenure & Charges Testing" },
      { id: "chi-square", label: "Chi-square", x: 76, y: 49, role: "Categorical independence & 2×2 contingency tests", usedIn: "Telco Churn & Cookie Cats A/B" },
      { id: "anova", label: "ANOVA", x: 90, y: 42, role: "Multi-group variance comparison", usedIn: "Statistical Coursework" },
      { id: "correlation", label: "Correlation", x: 65, y: 58, role: "Measuring relationships across numeric features", usedIn: "Exploratory Analysis" },
      { id: "ci", label: "Confidence Intervals", x: 81, y: 61, role: "Quantifying estimate uncertainty ranges", usedIn: "Statistical Coursework" },
      { id: "clt", label: "Central Limit Theorem", x: 91, y: 56, role: "Sampling distribution foundation for inference", usedIn: "Statistical Coursework" }
    ],
    edges: [
      ["descriptive", "probability"],
      ["probability", "hypothesis"],
      ["hypothesis", "z-test"],
      ["hypothesis", "t-test"],
      ["hypothesis", "chi-square"],
      ["hypothesis", "anova"],
      ["descriptive", "correlation"],
      ["ci", "clt"],
      ["chi-square", "ci"]
    ]
  },
  {
    id: "programming",
    number: "03",
    region: "SECTOR GAMMA · ENGINEERING",
    title: "Programming & Web",
    accent: "gold",
    summary: "Building structured software, responsive web interfaces, and modular backend/assistant systems.",
    nodes: [
      { id: "python-eng", label: "Python", x: 18, y: 74, role: "Modular CLI/voice applications & backend logic", usedIn: "T.R.A.V.I.S. & Analytics" },
      { id: "javascript", label: "JavaScript", x: 34, y: 72, role: "Interactive client applications & state logic", usedIn: "EVENT HORIZON, Lavanya Memories" },
      { id: "react", label: "React", x: 47, y: 76, role: "Component architecture & interactive UI", usedIn: "EVENT HORIZON, Lavanya Memories" },
      { id: "html", label: "HTML", x: 22, y: 88, role: "Semantic, accessible document structure", usedIn: "Web Projects" },
      { id: "css", label: "CSS", x: 37, y: 89, role: "Responsive layouts, tokens & typography", usedIn: "EVENT HORIZON, Lavanya Memories" },
      { id: "c", label: "C", x: 10, y: 82, role: "Foundational systems programming & memory concepts", usedIn: "BCA Coursework" },
      { id: "cpp", label: "C++", x: 14, y: 94, role: "Object-oriented programming & problem solving", usedIn: "BCA Coursework" },
      { id: "java", label: "Java", x: 29, y: 95, role: "Object-oriented application foundations", usedIn: "BCA Coursework" }
    ],
    edges: [
      ["c", "cpp"],
      ["cpp", "java"],
      ["html", "css"],
      ["css", "javascript"],
      ["javascript", "react"],
      ["python-eng", "javascript"]
    ]
  },
  {
    id: "tools",
    number: "04",
    region: "SECTOR DELTA · WORKFLOW",
    title: "Databases & Tools",
    accent: "blue",
    summary: "Querying relational data and maintaining clean, reproducible analysis and engineering workflows.",
    nodes: [
      { id: "sql", label: "SQL", x: 64, y: 76, role: "Relational querying, filtering & aggregation", usedIn: "Database & Analytics Work" },
      { id: "sqlite", label: "SQLite / SQLite3", x: 78, y: 73, role: "Lightweight embedded relational storage", usedIn: "Python & Backend Practice" },
      { id: "jupyter", label: "Jupyter Notebook", x: 68, y: 90, role: "Reproducible narrative notebooks & EDA", usedIn: "Telco Churn, Cookie Cats A/B" },
      { id: "git", label: "Git", x: 82, y: 86, role: "Version control & milestone history", usedIn: "All Repositories" },
      { id: "github", label: "GitHub", x: 91, y: 78, role: "Open-source hosting & documentation", usedIn: "@HitenGhoghari" },
      { id: "vscode", label: "VS Code", x: 90, y: 93, role: "Primary development environment", usedIn: "Daily Workflow" }
    ],
    edges: [
      ["sql", "sqlite"],
      ["sql", "jupyter"],
      ["git", "github"],
      ["vscode", "git"],
      ["jupyter", "git"]
    ]
  }
];
