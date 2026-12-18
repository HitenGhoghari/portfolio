export const SKILL_SECTORS = [
  {
    id: "analytics",
    number: "01",
    region: "SECTOR ALPHA · ANALYTICS",
    title: "Data & Analytics",
    accent: "blue",
    summary: "Exploring raw datasets, cleaning anomalies, and surfacing business signals through Python and visual storytelling.",
    nodes: [
      { id: "python-data", label: "Python", x: 12, y: 18, role: "Primary analytical & scripting language", usedIn: "Telco Churn, Cookie Cats A/B, T.R.A.V.I.S." },
      { id: "pandas", label: "Pandas", x: 28, y: 15, role: "Data cleaning, aggregation & feature engineering", usedIn: "Telco Churn, Cookie Cats A/B" },
      { id: "scipy", label: "SciPy", x: 41, y: 20, role: "Hypothesis testing (Chi-square, Welch's t-test)", usedIn: "Telco Churn, Cookie Cats A/B" },
      { id: "numpy", label: "NumPy", x: 22, y: 31, role: "Vectorized numerical computation & arrays", usedIn: "Telco Churn, Cookie Cats A/B, T.R.A.V.I.S." },
      { id: "matplotlib", label: "Matplotlib", x: 13, y: 43, role: "Custom analytical charts & distribution plots", usedIn: "Telco Churn, Cookie Cats A/B" },
      { id: "seaborn", label: "Seaborn", x: 37, y: 34, role: "Statistical boxplots & segmented churn charts", usedIn: "Telco Customer Churn" },
      { id: "eda", label: "Exploratory Data Analysis", x: 18, y: 55, role: "Univariate & bivariate pattern investigation", usedIn: "Telco Churn, Cookie Cats A/B" },
      { id: "dataviz", label: "Data Visualization", x: 38, y: 49, role: "Communicating findings clearly to decision-makers", usedIn: "Analytics Case Studies" }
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
      { id: "descriptive", label: "Descriptive Statistics", x: 64, y: 15, role: "Central tendency, spread, skewed-data awareness", usedIn: "Cookie Cats & Telco EDA" },
      { id: "probability", label: "Probability", x: 84, y: 15, role: "Foundational uncertainty & event modelling", usedIn: "Statistical Coursework & A/B Tests" },
      { id: "hypothesis", label: "Hypothesis Testing", x: 65, y: 27, role: "Null/alternative framing & p-value interpretation", usedIn: "Telco Churn, Cookie Cats A/B" },
      { id: "z-test", label: "Z-test", x: 86, y: 25, role: "Large-sample proportion & mean comparisons", usedIn: "Statistical Inference Practice" },
      { id: "t-test", label: "T-test", x: 58, y: 39, role: "Welch's independent samples comparison", usedIn: "Telco Tenure & Charges Testing" },
      { id: "chi-square", label: "Chi-square", x: 74, y: 39, role: "Categorical independence & 2×2 contingency tests", usedIn: "Telco Churn & Cookie Cats A/B" },
      { id: "anova", label: "ANOVA", x: 89, y: 37, role: "Multi-group variance comparison", usedIn: "Statistical Coursework" },
      { id: "correlation", label: "Correlation", x: 61, y: 52, role: "Measuring relationships across numeric features", usedIn: "Exploratory Analysis" },
      { id: "ci", label: "Confidence Intervals", x: 81, y: 49, role: "Quantifying estimate uncertainty ranges", usedIn: "Statistical Coursework" },
      { id: "clt", label: "Central Limit Theorem", x: 77, y: 59, role: "Sampling distribution foundation for inference", usedIn: "Statistical Coursework" }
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
      { id: "python-eng", label: "Python", x: 12, y: 71, role: "Modular CLI/voice applications & backend logic", usedIn: "T.R.A.V.I.S. & Analytics" },
      { id: "javascript", label: "JavaScript", x: 28, y: 70, role: "Interactive client applications & state logic", usedIn: "EVENT HORIZON, Lavanya Memories" },
      { id: "react", label: "React", x: 42, y: 72, role: "Component architecture & interactive UI", usedIn: "EVENT HORIZON, Lavanya Memories" },
      { id: "html", label: "HTML", x: 21, y: 80, role: "Semantic, accessible document structure", usedIn: "Web Projects" },
      { id: "css", label: "CSS", x: 37, y: 82, role: "Responsive layouts, tokens & typography", usedIn: "EVENT HORIZON, Lavanya Memories" },
      { id: "c", label: "C", x: 10, y: 83, role: "Foundational systems programming & memory concepts", usedIn: "BCA Coursework" },
      { id: "cpp", label: "C++", x: 19, y: 85, role: "Object-oriented programming & problem solving", usedIn: "BCA Coursework" },
      { id: "java", label: "Java", x: 33, y: 86, role: "Object-oriented application foundations", usedIn: "BCA Coursework" }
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
      { id: "sql", label: "SQL", x: 60, y: 71, role: "Relational querying, filtering & aggregation", usedIn: "Database & Analytics Work" },
      { id: "sqlite", label: "SQLite / SQLite3", x: 78, y: 70, role: "Lightweight embedded relational storage", usedIn: "Python & Backend Practice" },
      { id: "jupyter", label: "Jupyter Notebook", x: 64, y: 82, role: "Reproducible narrative notebooks & EDA", usedIn: "Telco Churn, Cookie Cats A/B" },
      { id: "git", label: "Git", x: 84, y: 80, role: "Version control & milestone history", usedIn: "All Repositories" },
      { id: "github", label: "GitHub", x: 62, y: 86, role: "Open-source hosting & documentation", usedIn: "@HitenGhoghari" },
      { id: "vscode", label: "VS Code", x: 80, y: 85, role: "Primary development environment", usedIn: "Daily Workflow" }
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
