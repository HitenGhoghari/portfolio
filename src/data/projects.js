export const PROJECTS = [
  {
    number: "01",
    slug: "telco-churn",
    roleFocus: "analyst",
    type: "DATA ANALYTICS",
    title: "Telco Customer Churn",
    shortDescription:
      "Investigating 7,043 telecom customer records through EDA, Chi-square & Welch's t-tests, and five actionable retention recommendations.",
    subtitle: "Understanding why customers leave, and where a subscription business can respond.",
    repo: "https://github.com/HitenGhoghari/telco-churn-analysissss",
    stack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "SciPy", "Jupyter Notebook"],
    metric: "7,043",
    metricLabel: "customer records",
    accent: "blue",
    overview:
      "An exploratory and statistical analysis of the IBM Telco Customer Churn dataset (7,043 customer records across 21 features), built to surface high-risk churn segments and translate observed patterns into five practical retention recommendations.",
    problemStatement:
      "With roughly 1 in 4 customers leaving (26.5% churn), recurring subscription revenue was eroding. The business needed clarity on who was churning, which service and billing factors correlated with attrition, and where retention interventions should focus.",
    objective:
      "Clean inconsistent billing fields, engineer behavioural features, test categorical and numerical associations rigorously with hypothesis testing, and formulate concrete retention actions.",
    methodology: [
      "Audited dataset structure across 7,043 rows and 21 features; converted TotalCharges to numeric, resolved 11 blank TotalCharges entries (zero-tenure customers set to 0), and preserved categories like 'No internet service'.",
      "Engineered two analytical features: num_add_ons (count of subscribed add-on services) and avg_monthly (historical charges divided by tenure).",
      "Conducted univariate and bivariate EDA across contract types, internet services, payment methods, tenure, monthly charges, and add-on protections.",
      "Applied Chi-Square Tests of Independence across categorical features (Contract, InternetService, PaymentMethod, TechSupport, OnlineSecurity) and Welch's independent samples t-test for Tenure and MonthlyCharges."
    ],
    implementation:
      "Structured as a reproducible Python & Jupyter Notebook workflow using Pandas and NumPy for data preparation, Seaborn and Matplotlib for segmented churn visualizations, and SciPy for statistical testing.",
    results: [
      "7,043 customer records analysed: 26.5% churned vs. 73.5% retained.",
      "Contract type showed the sharpest contrast: ~43% churn on month-to-month contracts vs. ~11% on 1-year and ~3% on 2-year plans.",
      "Internet & payment friction: Fiber optic subscribers showed ~42% churn (vs. ~19% DSL), and electronic check users showed ~45% churn compared to automatic payments.",
      "Customers lacking TechSupport or OnlineSecurity, with shorter tenure (especially year 1), or facing higher monthly charges exhibited substantially higher attrition.",
      "Delivered 5 strategic recommendations: incentivize annual contracts, audit fiber-optic pricing/quality, bundle TechSupport & OnlineSecurity, launch first-12-month onboarding, and promote auto-pay."
    ],
    learnings: [
      "Cross-sectional associations highlight risk segments clearly, though they do not establish causality without controlled experiments or CAC/LTV financial modelling.",
      "Combining visual segmentation with formal Chi-square and Welch's t-tests prevents mistaking small visual noise for meaningful patterns."
    ],
    metrics: [
      { value: "7,043", label: "CUSTOMER RECORDS" },
      { value: "26.5%", label: "OBSERVED CHURN" },
      { value: "05", label: "RECOMMENDATIONS" }
    ],
    evidenceType: "charts",
    charts: [
      {
        src: "/images/projects/telco/churn_distribution.png",
        title: "Overall Churn Distribution",
        caption: "Baseline split across 7,043 customer records (~26.5% churned, ~73.5% retained)."
      },
      {
        src: "/images/projects/telco/churn_rate_by_contract.png",
        title: "Churn Rate by Contract Type",
        caption: "Month-to-month contracts (~43% churn) show sharply higher attrition than 1-year (~11%) and 2-year (~3%) plans."
      },
      {
        src: "/images/projects/telco/churn_rate_by_internet_service.png",
        title: "Churn Rate by Internet Service",
        caption: "Fiber optic subscribers show ~42% churn compared to ~19% for DSL."
      },
      {
        src: "/images/projects/telco/churn_rate_by_payment_method.png",
        title: "Churn Rate by Payment Method",
        caption: "Electronic check users exhibit ~45% churn relative to automatic payment methods."
      },
      {
        src: "/images/projects/telco/churn_distribution_on_tenure_boxplots.png",
        title: "Customer Tenure vs. Churn",
        caption: "Churned customers cluster at substantially shorter tenures, highlighting first-year risk."
      },
      {
        src: "/images/projects/telco/churn_distribution_on_monthly_charges_boxplots.png",
        title: "Monthly Charges vs. Churn",
        caption: "Higher median monthly charges appear among churned subscribers."
      }
    ]
  },
  {
    number: "02",
    slug: "mobile-games-ab",
    roleFocus: "analyst",
    type: "EXPERIMENTAL ANALYSIS",
    title: "Mobile Games A/B Test",
    shortDescription:
      "Evaluating 90,189 Cookie Cats players in a gate-placement A/B test—separating statistical significance from practical product impact.",
    subtitle: "Did moving the first progression gate from level 30 to 40 improve player retention?",
    repo: "https://github.com/HitenGhoghari/mobile-games-a-b-testing",
    stack: ["Python", "Pandas", "NumPy", "Matplotlib", "SciPy", "A/B Testing"],
    metric: "90,189",
    metricLabel: "players analysed",
    accent: "violet",
    overview:
      "An experimental A/B test evaluation of the Cookie Cats mobile puzzle game dataset (90,189 players, 5 features), comparing player retention when the first forced progression gate sits at level 30 (control, n = 44,700) versus level 40 (treatment, n = 45,489).",
    problemStatement:
      "Moving the paywall gate later gives players more free content upfront, which might boost engagement—or let players burn out before crossing a commitment threshold. The product team needed evidence on whether moving the gate to level 40 improved 1-day and 7-day retention.",
    objective:
      "Validate randomization quality, handle skewed engagement anomalies carefully, run hypothesis tests on 1-day and 7-day retention, and evaluate both statistical and practical significance.",
    methodology: [
      "Checked data integrity (no nulls or duplicates) and inspected sum_gamerounds distributions; identified and excluded 1 clearly anomalous user with 49,854 rounds (16.8× the next highest).",
      "Recognized that IQR outlier filtering flagged ~11% of valid players due to heavy right-skew in game rounds, avoiding over-filtering genuine players.",
      "Tested retention_1 and retention_7 across gate_30 vs. gate_40 using 2×2 Chi-square contingency tests (df = 1).",
      "Evaluated percentage-point deltas and absolute retained user impact alongside p-values."
    ],
    implementation:
      "Implemented in Python and Jupyter Notebook using Pandas and NumPy for cohort summaries, SciPy for Chi-square tests, and Matplotlib for version-by-version retention comparisons.",
    results: [
      "Day-1 retention (retention_1): 44.82% (gate_30) vs. 44.23% (gate_40), Δ = −0.59 pp, p = 0.075 — not statistically significant (fail to reject H₀).",
      "Day-7 retention (retention_7): 19.02% (gate_30) vs. 18.20% (gate_40), Δ = −0.82 pp, p = 0.0016 — statistically significant reduction for gate_40.",
      "Practical interpretation: −0.82 pp represents ~370 fewer retained players at day 7 out of ~44,700—under 1 percentage point, yet consistently favoring gate_30.",
      "Recommendation: Keep the gate at level 30; if testing level 40 further, run a longer study measuring ARPU and session time."
    ],
    learnings: [
      "With 90,000+ samples, small shifts easily become statistically significant—analysts must weigh percentage-point effect size against engineering/product cost.",
      "Retention alone cannot answer monetization questions; pairing retention with ARPU gives a complete product picture."
    ],
    metrics: [
      { value: "90,189", label: "PLAYERS ANALYSED" },
      { value: "−0.82 pp", label: "7-DAY RETENTION DELTA" },
      { value: "Level 30", label: "RECOMMENDED GATE" }
    ],
    evidenceType: "charts",
    charts: [
      {
        src: "/images/projects/cookie-cats/retention_1_by_version.png",
        title: "1-Day Retention by Gate Version",
        caption: "gate_30 (44.82%) vs. gate_40 (44.23%): −0.59 pp difference (p = 0.075, not statistically significant)."
      },
      {
        src: "/images/projects/cookie-cats/retention_7_by_version.png",
        title: "7-Day Retention by Gate Version",
        caption: "gate_30 (19.02%) vs. gate_40 (18.20%): −0.82 pp reduction at level 40 (p = 0.0016)."
      }
    ]
  },
  {
    number: "03",
    slug: "lavanya-memories",
    roleFocus: "developer",
    type: "WEB DEVELOPMENT",
    title: "Lavanya Memories",
    shortDescription:
      "A type-led photography and wedding films web portfolio engineered with React, Vite, Cloudinary media pipelines, and restrained motion.",
    subtitle: "Letting visual storytelling lead without sacrificing navigation clarity or responsive performance.",
    repo: "https://github.com/HitenGhoghari/lavanya_memories",
    liveUrl: "https://lavanyamemories.vercel.app",
    stack: ["React", "Vite", "Framer Motion", "Lucide React", "Cloudinary", "CSS"],
    metric: "WEB",
    metricLabel: "photography platform",
    accent: "gold",
    overview:
      "An independent React + Vite photography and wedding films portfolio designed for editorial visual presentation—combining a custom preloader, auto-scrolling showcase carousel, infinite-scroll editorial mosaic, films showcase, and validated client enquiry flow.",
    problemStatement:
      "Photography portfolios often struggle between heavy visual atmosphere and practical usability: large media assets slow down mobile browsing, while overly decorative layouts hide navigation, FAQs, and client enquiry paths.",
    objective:
      "Build a responsive, image-led web experience where typography and whitespace frame the photographs, media loads reliably via CDN optimization, and motion gracefully adapts to reduced-motion preferences.",
    methodology: [
      "Centralized site configuration, project collections, testimonials, FAQs, and YouTube film IDs inside a single structured src/data.js module.",
      "Built modular pages (Photography, Editorial, Films, FAQ, Enquiry, Project detail) with custom SPA routing and vercel.json refresh rewrites.",
      "Integrated Cloudinary URL generation (photoSrc) for optimized image delivery alongside a Films background video and embedded YouTube film players.",
      "Added IntersectionObserver-driven scroll reveals (useReveal.js), image drag/context protection utilities, and full prefers-reduced-motion fallbacks."
    ],
    implementation:
      "Engineered with React 18, Vite 5, custom CSS variables (--cream, --ink, --sand), local editorial display typography paired with Archivo, Motion animations, and Web3Forms validation for direct email enquiries.",
    results: [
      "Unified multi-page editorial experience across Photography, Infinite-Scroll Editorial Masonry, Films, FAQ, and Client Enquiry.",
      "Zero-backend email enquiry delivery via validated Web3Forms integration.",
      "Consistent mobile drawer navigation and automatic reduced-motion disabling."
    ],
    learnings: [
      "Separating media catalogs and content configuration from presentation components makes gallery updates effortless.",
      "CDN-backed image sizing and respectful scroll-reveal timing keep image-heavy editorial pages responsive on mobile."
    ],
    metrics: [
      { value: "React 18", label: "UI ARCHITECTURE" },
      { value: "Cloudinary", label: "MEDIA DELIVERY" },
      { value: "6 Views", label: "EDITORIAL ROUTES" }
    ],
    evidenceType: "architecture",
    architectureTitle: "LAVANYA MEMORIES · FRONTEND SYSTEM ARCHITECTURE",
    architectureNodes: [
      { stage: "01 · CONTENT LAYER", title: "src/data.js", detail: "Centralized catalog for photography projects, editorial mosaic, testimonials, FAQs & YouTube IDs" },
      { stage: "02 · MEDIA PIPELINE", title: "Cloudinary + YouTube", detail: "Optimized CDN image delivery (photoSrc) and wedding film embeds" },
      { stage: "03 · EXPERIENCE UI", title: "React + Custom CSS", detail: "Preloader, auto-carousel, infinite-scroll masonry, mobile drawer & reduced-motion guards" },
      { stage: "04 · ENQUIRY FLOW", title: "Web3Forms + Vercel SPA", detail: "Validated direct-to-inbox client enquiry and clean-URL refresh routing" }
    ]
  },
  {
    number: "04",
    slug: "travis",
    roleFocus: "developer",
    type: "PYTHON · AI ASSISTANT",
    title: "T.R.A.V.I.S.",
    shortDescription:
      "Textual Reasoning And Voice Interactive System (v2.0) — a modular Python voice assistant with offline Whisper STT, dual-voice emotion TTS, Groq LLM, and 3-layer memory.",
    subtitle: "A privacy-respecting personal AI assistant built around posture-aware dialogue, episodic memory, and 88 modular skills.",
    repo: "https://github.com/HitenGhoghari/TRAVIS-1",
    stack: ["Python", "faster-whisper", "Groq LLM", "Kokoro / Piper TTS", "Local RAG"],
    metric: "88",
    metricLabel: "commands · 11 modules",
    accent: "blue",
    overview:
      "T.R.A.V.I.S. (Textual Reasoning And Voice Interactive System, v2.0) is an independent Windows Python voice assistant built to bridge offline speech recognition, posture-classified LLM reasoning, emotional dual-voice speech output, and persistent local memory.",
    problemStatement:
      "Basic command scripts feel rigid, while stateless LLM wrappers forget user context across sessions and risk executing destructive system commands without safeguards.",
    objective:
      "Design a modular Python architecture with offline speech input, persistent local memory layers, adaptive response verbosity, natural dual-voice TTS, and strict safety confirmation for system-level actions.",
    methodology: [
      "Offline Voice Input (core/listener.py): faster-whisper speech-to-text with push-to-talk (Ctrl+Space) or VAD mode and adaptive noise-floor calibration.",
      "Dialogue Posture & Brain (core/dialogue.py, core/brain.py): Classifies social, task, and safety postures; routes matched commands across 11 skill modules (88 commands) or falls back to Groq LLM (openai/gpt-oss-120b) with browser search.",
      "3-Layer Persistent Memory (core/memory.py, episodes.py, relationship.py): Stores local JSON facts (RAG-filtered before prompting), session episode summaries, and relationship/trust state + learned verbosity preferences.",
      "Emotional Dual-Voice Output & Safety (core/speaker.py, emotions.py, commands/router.py): Switches between Kokoro/Piper voices with per-sentence emotion tags and enforces a 3-layer 120-second cancellable shutdown safety window."
    ],
    implementation:
      "Organized cleanly across main.py, config.py, 13 core modules (listener, brain, speaker, dialogue, emotions, memory, relationship, episodes, preferences, briefing, ui, web_search), and 11 command modules (router, weather, news, timer, clipboard, apps, media, system, notes/memory, conversation, about).",
    results: [
      "v2.0 milestone completed with 88 commands across 11 modular skill files and 13 core engine modules.",
      "Privacy-first local disk storage: personal memory, notes, and reminders stay local in data/*.json with only query-relevant RAG facts sent during LLM calls.",
      "Includes daily first-launch Morning Briefing (weather, headlines, reminders) and adaptive verbosity tuning."
    ],
    learnings: [
      "Separating deterministic command routing from open-ended LLM reasoning keeps everyday system tasks fast, predictable, and safe.",
      "Explicit posture classification and cancellable confirmation windows are essential when voice interfaces control OS actions."
    ],
    metrics: [
      { value: "88", label: "COMMAND SKILLS" },
      { value: "3 Layers", label: "PERSISTENT MEMORY" },
      { value: "Offline STT", label: "FASTER-WHISPER" }
    ],
    evidenceType: "architecture",
    architectureTitle: "T.R.A.V.I.S. v2.0 · RUNTIME INTERACTION PIPELINE",
    architectureNodes: [
      { stage: "01 · LISTEN", title: "faster-whisper STT", detail: "Offline push-to-talk / VAD speech capture with adaptive noise floor" },
      { stage: "02 · CLASSIFY & ROUTE", title: "Dialogue + 11 Skill Modules", detail: "Social / task / safety posture classification across 88 local commands" },
      { stage: "03 · REASON & RECALL", title: "Groq LLM + 3-Layer Memory", detail: "Local RAG facts, episode summaries, relationship trust & adaptive verbosity" },
      { stage: "04 · SPEAK & GUARD", title: "Kokoro/Piper TTS + Safety", detail: "Per-sentence emotion pacing and 120s cancellable shutdown protection" }
    ]
  }
];
