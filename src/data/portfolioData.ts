export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Applied ML & AI' | 'Computer Vision' | 'Systems & Backend' | 'Full Stack';
  date: string;
  summary: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  tags: string[];
  githubUrl: string;
  demoUrl?: string;
  profileUrl?: string;
  architectureDetails: string[];
  featured: boolean;
  interactiveType?: 'wyvern-simulator' | 'dip-canvas' | 'architecture-view';
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: { name: string; level: 'Expert' | 'Advanced' | 'Proficient'; tag?: string }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  grade: string;
  details: string[];
}

export interface AchievementItem {
  title: string;
  event: string;
  year: string;
  description: string;
  badge: string;
  iconName: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Anish Karak",
    title: "Machine Learning Engineer & Systems Architect",
    roleTagline: "Pre-Final Year CSE @ KIIT | Top 500 Amazon ML Challenge | SIH 2026 Finalist",
    bio: "Computer Science undergraduate specializing in high-throughput machine learning pipelines, edge computer vision, and scalable distributed backend systems. Experienced in resolving multi-million record entity matching challenges, quantized edge vision microservices, and data structures and algorithms.",
    location: "Bhubaneswar & Durgapur, India",
    phone: "+91 9832305709",
    email: "anishkarak4@gmail.com",
    github: "https://github.com/anishkarak4-ux",
    githubUsername: "anishkarak4-ux",
    linkedin: "https://linkedin.com/in/anish-karak-182661336",
    resumeUrl: "./assets/ANISH_RESUME.pdf",
    avatarUrl: "./assets/anish_karak.jpg",
    statusBadge: "Open for Pre-Final Year Internships (Summer 2027) & Research",
    currentCGPA: "9.24 / 10.0",
    cohort: "B.Tech CSE (2024 – 2028), 3rd Year / 5th Sem",
  },

  stats: [
    { label: "Entity Records Resolved", value: "1.73M", subtitle: "Amazon ML Challenge" },
    { label: "Search Space Reduction", value: ">99.99%", subtitle: "8-Rule Inverted Blocking" },
    { label: "Mean Tracking FPS", value: "35.88", subtitle: "CSRT Tracker Benchmark" },
    { label: "Academic CGPA", value: "9.24", subtitle: "KIIT B.Tech CSE" },
    { label: "Macro F0.5 Score", value: "0.805", subtitle: "Wyvern Validation Score" },
    { label: "Automated Tests", value: "23 / 23", subtitle: "TensorEdge Test Suite" },
  ],

  projects: [
    {
      id: "wyvern",
      title: "Wyvern – Multilingual Entity Resolution Engine",
      subtitle: "Amazon ML Challenge 2026 • Top 500 Placement (72-Hour Sprint)",
      category: "Applied ML & AI",
      date: "Sep 2026",
      summary: "Large-scale entity resolution pipeline built to deduplicate and link 1.73M noisy multi-lingual commercial records across 336.9M candidate pairs under strict memory and execution constraints.",
      highlights: [
        "Engineered an 8-rule inverted-index blocking engine achieving a >99.99% search space reduction, narrowing trillions of possible pairs to 336.9M candidates.",
        "Engineered 50 dense pairwise similarity features (lexical, phonetic, address token overlap), 46 of them in the competition model.",
        "Trained a 1,000-tree XGBoost classifier with dynamic relative-gap pruning, achieving 0.805 Macro F0.5 on validation.",
        "Secured a Top 500 placement out of thousands of teams in the 72-hour challenge, maintaining zero data leakage via isolated entity-cluster validation partitioning."
      ],
      metrics: [
        { label: "Candidate Pairs", value: "336.9M" },
        { label: "Space Reduction", value: ">99.99%" },
        { label: "Pairwise Features", value: "50 Dense" },
        { label: "Validation F0.5", value: "0.805" }
      ],
      tags: ["Python", "XGBoost", "Scikit-Learn", "Pandas", "Inverted Index", "Entity Resolution", "High-Throughput"],
      githubUrl: "https://github.com/anishkarak4-ux/Wyvern",
      featured: true,
      interactiveType: "wyvern-simulator",
      architectureDetails: [
        "Stage 1: Multi-field text normalization and Unicode NFKC normalization across multilingual titles and addresses.",
        "Stage 2: 8 inverted-index blocking rules using name tokens, name prefixes and address numbers, applied within each country.",
        "Stage 3: Dense pairwise metrics combining Levenshtein, Jaro-Winkler, Jaccard, address numbers and length ratios. Phonetic Soundex matching across nine Indian scripts was added after the competition.",
        "Stage 4: 1,000-tree XGBoost classifier, followed by rank and relative-gap pruning tuned for F0.5."
      ]
    },
    {
      id: "tensoredge",
      title: "TensorEdge-Vision – Edge Anomaly Segmentation Engine",
      subtitle: "Deep Learning Visual Inspection & Quantized Serving",
      category: "Computer Vision",
      date: "Oct 2026",
      summary: "End-to-end deep learning engine that finds and highlights surface defects for industrial quality inspection, with quantized models for edge devices.",
      highlights: [
        "Built a residual autoencoder with spatial attention that localizes defects from reconstruction error, trained on synthetic industrial surfaces.",
        "Exported FP16 and INT8 TFLite models with post-training quantization, shrinking the model 3.83x (9.45 MB to 2.47 MB).",
        "Integrated Grad-CAM heatmaps and adjustable thresholds to show where and why a defect was flagged.",
        "Built a containerized FastAPI serving microservice with a 23-test PyTest suite and automated CI across Python 3.10 to 3.12."
      ],
      metrics: [
        { label: "FP32 CPU Latency", value: "34 ms" },
        { label: "INT8 Size", value: "3.83x Smaller" },
        { label: "Explainability", value: "Grad-CAM Heatmaps" },
        { label: "Automated Tests", value: "23 / 23 Passing" }
      ],
      tags: ["TensorFlow 2.16+", "TFLite INT8", "FastAPI", "OpenCV", "Grad-CAM", "Docker", "PyTest"],
      githubUrl: "https://github.com/anishkarak4-ux/tensoredge-vision",
      featured: true,
      interactiveType: "architecture-view",
      architectureDetails: [
        "Edge-First Design: Post-training INT8 quantization calibrated on representative images. INT8 is the smallest model; FP32 and FP16 run faster on CPU.",
        "Explainable AI: Gradient-weighted class activation mapping (Grad-CAM) compared with reconstruction-error heatmaps.",
        "Serving: FastAPI with asynchronous request batching, Prometheus-compatible metrics and Docker packaging."
      ]
    },
    {
      id: "karigarsaathi",
      title: "KarigarSaathi – AI-Driven Artisan Market Linkage",
      subtitle: "Smart India Hackathon (SIH) 2026 Finalist • Team SYNAPSE",
      category: "Computer Vision",
      date: "Aug 2026",
      summary: "Computer vision and speech AI microservice platform empowering rural Indian artisans with automated craft digitization, multilingual catalog generation, and tamper-proof provenance.",
      highlights: [
        "Engineered the core computer-vision microservice in FastAPI using ONNX-quantized u2netp and OpenCV CLAHE, providing automated background segmentation under a strict 512MB RAM constraint.",
        "Integrated Sarvam AI Indic speech-to-text models with prompt-grounded fact extraction, transforming regional voice descriptions across 5 Indic languages into structured bilingual catalog attributes.",
        "Connected the vision pipeline to an offline-first React/TypeScript PWA with tamper-proof QR Craft Passports and standardized ONDC export schemas.",
        "Selected as a national finalist for Smart India Hackathon (SIH) 2026 representing KIIT University."
      ],
      metrics: [
        { label: "RAM Ceiling", value: "<512 MB" },
        { label: "Indic Languages", value: "5 Supported" },
        { label: "Segmentation", value: "Quantized u2netp" },
        { label: "Export Standard", value: "ONDC Schemas" }
      ],
      tags: ["FastAPI", "ONNX Runtime", "OpenCV", "React", "TypeScript", "Sarvam AI", "ONDC", "PWA"],
      githubUrl: "https://github.com/anishkarak4-ux/karigarsaathi",
      featured: true,
      interactiveType: "architecture-view",
      architectureDetails: [
        "Quantized Vision Core: u2netp at half its original size on ONNX Runtime, matching the original's masks with 0.97 mean IoU. The service peaks at 412 MB of RAM.",
        "Multilingual Voice Pipeline: Speech in Hindi, Bengali, Odia, Telugu, Tamil or English -> Sarvam speech-to-text -> fact extraction -> bilingual catalog entry.",
        "Tamper-Proof Passport: Database rules lock the published details, and a SHA-256 fingerprint in the QR code reveals any later change."
      ]
    },
    {
      id: "ipa-tracking",
      title: "Real-Time Object Tracking & Modal DIP Inspection Suite",
      subtitle: "Digital Image Processing Benchmarking & Freeze-Frame Diagnostics",
      category: "Computer Vision",
      date: "Aug 2026",
      summary: "Comprehensive computer vision system benchmarking classical correlation filters against modern deep learning trackers, paired with an interactive 8-stage image processing diagnostic canvas.",
      highlights: [
        "Architected a modular tracking system benchmarking classical filters (CSRT, KCF, MOSSE) against YOLOv8n with BoT-SORT and ByteTrack.",
        "Engineered target ROI selection, real-time trajectory telemetry, and automatic template-matching recovery.",
        "Engineered a freeze-frame diagnostic canvas executing 8-stage image processing on target ROIs: CLAHE, 256-bin histograms, spatial gradients, and morphological kernels.",
        "Evaluated CSRT across 200 benchmark frames with 100% tracking success at 35.88 mean FPS."
      ],
      metrics: [
        { label: "Tracking Success", value: "100%" },
        { label: "Mean Processing", value: "35.88 FPS" },
        { label: "Filter Stages", value: "8-Stage Pipeline" },
        { label: "Tracking Algorithms", value: "CSRT, KCF, YOLOv8" }
      ],
      tags: ["Python", "OpenCV", "YOLOv8", "NumPy", "BoT-SORT", "ByteTrack", "Digital Image Processing"],
      githubUrl: "https://github.com/anishkarak4-ux/IPA_GIG",
      featured: true,
      interactiveType: "dip-canvas",
      architectureDetails: [
        "Tracking Loop: Classical and YOLOv8 trackers share one display showing the object's path, speed and distance.",
        "Recovery: Template matching with normalized cross-correlation (NCC) searches for the object after a classical tracker loses it.",
        "Inspection Workbench: Freezes a frame and runs the image processing modules on the tracked region."
      ]
    },
    {
      id: "wasabi",
      title: "Wasabi – Autonomous Web Intelligence & Executive Briefs",
      subtitle: "LabAI Hackathon • Real-Time Market Signal Synthesis",
      category: "Systems & Backend",
      date: "Jun 2026",
      summary: "Enterprise competitive intelligence platform that autonomously ingests live web market signals and synthesizes executive briefs using Llama 3 on Groq LPUs.",
      highlights: [
        "Collected web data through Bright Data's search and scraping APIs, with a direct-request fallback for pages.",
        "Used Llama 3 on Groq to turn results into structured briefs, with a rule-based fallback when the model is unavailable.",
        "Designed an in-memory caching and state synchronization store in FastAPI, decoupling real-time UI dashboards from scraping latency with sub-second responses.",
        "Built a responsive Next.js and Tailwind dashboard that updates live over WebSockets."
      ],
      metrics: [
        { label: "Synthesis Engine", value: "Groq LPU (Llama 3)" },
        { label: "API Response", value: "Sub-Second" },
        { label: "Live Updates", value: "WebSockets" },
        { label: "Search Cache", value: "15 Minutes" }
      ],
      tags: ["Next.js", "FastAPI", "Python", "Groq LPU", "Llama 3", "Bright Data", "TypeScript", "Tailwind CSS"],
      githubUrl: "https://github.com/anishkarak4-ux/wasabi",
      featured: false,
      architectureDetails: [
        "Signal Collection: Bright Data search results and scraped pages about each company.",
        "LLM Synthesis: Llama 3 on Groq turns the collected results into structured briefs.",
        "State Layer: FastAPI in-memory TTL caching, with WebSockets telling the Next.js client when data changes."
      ]
    },
    {
      id: "wellbore-geology",
      title: "Rogii Wellbore Geology Prediction",
      subtitle: "Kaggle ML Competition • Well-Log Regression Pipeline",
      category: "Applied ML & AI",
      date: "Jul 2026",
      summary: "Regression pipeline that predicts a continuous geological property along horizontal wells from drilling sensor logs, comparing linear and tree-based models.",
      highlights: [
        "Engineered features from gamma-ray, density, porosity and resistivity logs, including depth gradients and rolling statistics over 5 and 15 samples.",
        "Compared Ridge, Random Forest and LightGBM regressors, scored on RMSE, MAE and R².",
        "Used GroupKFold cross-validation by well, so no well appears in both training and validation data.",
        "Included a synthetic well-log generator for testing the pipeline, with an option to run it on real competition data."
      ],
      metrics: [
        { label: "Validation", value: "GroupKFold by Well" },
        { label: "Models", value: "Ridge, RF, LightGBM" },
        { label: "Task", value: "Regression" },
        { label: "Metric", value: "RMSE" }
      ],
      tags: ["Python", "Kaggle", "Scikit-Learn", "LightGBM", "Pandas", "Feature Engineering"],
      githubUrl: "https://github.com/anishkarak4-ux/wellbore-geology-prediction-kaggle-ml",
      featured: false,
      architectureDetails: [
        "Feature Engineering: Log-scaled resistivity, density-neutron porosity difference, depth gradients and per-well rolling statistics.",
        "Model Comparison: Ridge baseline, Random Forest and LightGBM, falling back to scikit-learn gradient boosting when LightGBM is not installed.",
        "Validation: GroupKFold splits by well ID, reporting mean RMSE, MAE and R² across folds."
      ]
    },
    {
      id: "musico",
      title: "MUSICO – Full-Stack Music Player",
      subtitle: "Node.js & Express Backend • Spotube-Inspired Interface",
      category: "Full Stack",
      date: "Jul 2026",
      summary: "Music discovery app with live track search, audio previews, saved playlists and an Up Next queue, built with plain JavaScript and an Express API.",
      highlights: [
        "Built an Express REST API for music search and playlists, with rate limiting and central error handling.",
        "Connected music catalog search, with optional Spotify Web API support.",
        "Routed playback through the browser Web Audio API for a live spectrum display and smooth volume control.",
        "Implemented a playback queue with shuffle, repeat and seeking, plus playlists saved on the server."
      ],
      metrics: [
        { label: "Backend", value: "Node.js, Express" },
        { label: "Frontend", value: "Plain JavaScript" },
        { label: "Playback", value: "Web Audio API" }
      ],
      tags: ["Node.js", "Express", "JavaScript", "Web Audio API", "REST API", "HTML5", "CSS3"],
      githubUrl: "https://github.com/anishkarak4-ux/MUSICO",
      featured: false,
      architectureDetails: [
        "State: A publish/subscribe event bus connects the player to the interface for track, queue and volume changes.",
        "API: Express routes and controllers for music search and playlists, with rate limiting.",
        "Audio Graph: Source -> Gain -> Analyser -> Destination, with a plain audio fallback for hosts that block analysis."
      ]
    },
    {
      id: "dsa-journey",
      title: "DSA Journey – LeetCode Problem Solving",
      subtitle: "134 LeetCode Problems Solved • CodeSprint 3.0 Top 12 Finalist",
      category: "Systems & Backend",
      date: "Ongoing",
      summary: "Ongoing data structures and algorithms practice on LeetCode, mainly in C++, with 134 problems solved as of December 2026.",
      highlights: [
        "Solved 134 problems: 79 easy, 50 medium and 5 hard, with 133 of them in C++.",
        "Most practised topics: arrays (67), strings (30), math (28), hash tables (26) and sorting (25).",
        "Also covers two pointers, stacks, linked lists, binary search, sliding window, trees and dynamic programming.",
        "Ranked among the Top 12 finalists in the KIIT USC CodeSprint 3.0 coding competition."
      ],
      metrics: [
        { label: "Problems Solved", value: "134" },
        { label: "Medium + Hard", value: "55" },
        { label: "Main Language", value: "C++" },
        { label: "CodeSprint KIIT", value: "Top 12 Finalist" }
      ],
      tags: ["C++", "Data Structures", "Algorithms", "Arrays", "Hash Tables", "Two Pointers", "LeetCode"],
      githubUrl: "https://github.com/anishkarak4-ux/dsa-journey",
      profileUrl: "https://leetcode.com/u/sqpfom7byB/",
      featured: false,
      architectureDetails: [
        "Core Topics: Arrays, strings, hash tables, sorting, two pointers and sliding window.",
        "Structures: Stacks, linked lists, queues and trees.",
        "Techniques: Binary search, recursion, bit manipulation, depth-first search, divide and conquer, and dynamic programming."
      ]
    }
  ] as Project[],

  skills: [
    {
      title: "Core Languages",
      description: "Primary programming languages for systems, ML, and scalable web services.",
      skills: [
        { name: "Python", level: "Expert", tag: "Primary ML / Backend" },
        { name: "C++", level: "Advanced", tag: "DSA / Performance" },
        { name: "TypeScript", level: "Advanced", tag: "Full-Stack Frontend" },
        { name: "SQL (PostgreSQL)", level: "Advanced", tag: "Relational Queries" },
        { name: "JavaScript", level: "Advanced", tag: "Web Applications" },
        { name: "C", level: "Proficient", tag: "Systems Programming" },
        { name: "HTML5 / CSS3", level: "Advanced", tag: "Modern Responsive" },
      ]
    },
    {
      title: "AI, ML & Computer Vision",
      description: "Frameworks and libraries for deep learning, vision models, and tabular intelligence.",
      skills: [
        { name: "FastAPI", level: "Advanced", tag: "High-Throughput APIs" },
        { name: "OpenCV", level: "Advanced", tag: "Vision Processing / Telemetry" },
        { name: "YOLOv8", level: "Advanced", tag: "Real-Time Object Detection" },
        { name: "ONNX Runtime", level: "Advanced", tag: "Quantized Inference" },
        { name: "TensorFlow / TFLite", level: "Advanced", tag: "Edge Model Deployment" },
        { name: "XGBoost & Scikit-Learn", level: "Expert", tag: "Gradient Boosting & ML" },
        { name: "NumPy & Pandas", level: "Advanced", tag: "High-Dimensional Vectorization" },
        { name: "Entity Resolution", level: "Expert", tag: "Blocking & Pairwise Scoring" },
      ]
    },
    {
      title: "Frontend & Full Stack",
      description: "Modern component-driven web frameworks and UI design systems.",
      skills: [
        { name: "React", level: "Advanced", tag: "Component Architecture" },
        { name: "Next.js", level: "Advanced", tag: "Full-Stack SSR / SSG" },
        { name: "Tailwind CSS", level: "Advanced", tag: "Responsive Design" },
        { name: "Vite", level: "Advanced", tag: "Modern Toolchain" },
        { name: "PWA & Offline First", level: "Advanced", tag: "Service Workers" },
      ]
    },
    {
      title: "Databases, Cloud & DevOps",
      description: "Data persistence, containerization, and developer tooling.",
      skills: [
        { name: "PostgreSQL", level: "Advanced", tag: "Relational DBMS" },
        { name: "SQLite & SQLAlchemy", level: "Advanced", tag: "ORM & Local Stores" },
        { name: "Docker", level: "Proficient", tag: "Containerized Services" },
        { name: "Git & GitHub", level: "Advanced", tag: "Version Control / Actions" },
        { name: "Linux / Unix", level: "Advanced", tag: "CLI & Bash Tooling" },
        { name: "Firebase & Cloudinary", level: "Proficient", tag: "Cloud Storage / BaaS" },
        { name: "Postman", level: "Advanced", tag: "API Testing & Specs" },
      ]
    },
    {
      title: "Computer Science Fundamentals",
      description: "Theoretical grounding and rigorous computational problem-solving principles.",
      skills: [
        { name: "Data Structures & Algorithms", level: "Advanced", tag: "Arrays / Hashing / Sorting" },
        { name: "Object-Oriented Programming (OOP)", level: "Advanced", tag: "Design Patterns" },
        { name: "Database Management Systems (DBMS)", level: "Advanced", tag: "ACID / Indexing" },
        { name: "Operating Systems (OS)", level: "Advanced", tag: "Processes / Concurrency" },
        { name: "Computer Networks", level: "Advanced", tag: "TCP/IP / HTTP Protocols" },
        { name: "Digital Image Processing (DIP)", level: "Advanced", tag: "Spatial Filters / FFT" },
      ]
    }
  ] as SkillCategory[],

  education: [
    {
      degree: "B.Tech in Computer Science and Engineering",
      institution: "Kalinga Institute of Industrial Technology (KIIT)",
      location: "Bhubaneswar, Odisha, India",
      period: "Aug 2024 – May 2028 (Currently 3rd Year / 5th Semester)",
      grade: "Current CGPA: 9.24 / 10.0",
      details: [
        "Core Coursework: Data Structures & Algorithms, Object-Oriented Programming, Operating Systems, Database Management Systems, Computer Networks, Machine Learning, Digital Image Processing.",
        "Consistently maintained high academic standing in the top tier of the CSE cohort.",
        "Active member of university technical and coding societies."
      ]
    },
    {
      degree: "Senior Secondary (CBSE Class XII)",
      institution: "Purv International School",
      location: "Durgapur, West Bengal, India",
      period: "Apr 2022 – May 2024",
      grade: "CBSE Senior Secondary",
      details: [
        "Focus on Physics, Chemistry, Mathematics, and Computer Science.",
        "Built strong mathematical, analytical, and computational foundations."
      ]
    },
    {
      degree: "Secondary Education (ICSE Class X)",
      institution: "St. Xavier’s School",
      location: "Durgapur, West Bengal, India",
      period: "Apr 2011 – May 2022",
      grade: "Grade: 95.0%",
      details: [
        "Graduated with distinction and 95.0% aggregate score.",
        "Awarded academic honors for mathematics and science performance."
      ]
    }
  ] as EducationItem[],

  achievements: [
    {
      title: "Top 500 Placement (Unstop)",
      event: "Amazon ML Challenge 2026",
      year: "2026",
      description: "Secured Top 500 ranking out of thousands of nationwide engineering teams in the 72-hour Amazon ML Challenge. Engineered 8-rule inverted index blocking and 46 dense pairwise features to resolve 1.73M records.",
      badge: "National Top 500",
      iconName: "Award"
    },
    {
      title: "Finalist Selection",
      event: "Smart India Hackathon (SIH) 2026",
      year: "2026",
      description: "Selected as national finalist representing KIIT University with KarigarSaathi (Team SYNAPSE). Built a low-memory ONNX vision microservice and Sarvam AI Indic voice cataloging engine.",
      badge: "SIH Finalist",
      iconName: "Zap"
    },
    {
      title: "Top 12 Finalist",
      event: "CodeSprint 3.0 (USC.KIIT)",
      year: "2026",
      description: "Ranked among the Top 12 finalists in university-wide competitive programming tournament featuring complex graph theory, dynamic programming, and data structures challenges with 100% test case consistency.",
      badge: "Top 12 Finalist",
      iconName: "Code2"
    },
    {
      title: "Hackathon Participant",
      event: "LabAI Hackathon 2026",
      year: "2026",
      description: "Co-built Wasabi, an autonomous real-time market intelligence engine using Bright Data web proxies and Groq LPUs running Llama 3.",
      badge: "LabAI Participant",
      iconName: "Brain"
    },
    {
      title: "Competitor & Solver",
      event: "Kaggle Wellbore Geology & LeetCode",
      year: "Ongoing",
      description: "Built a regression pipeline for Kaggle's Rogii Wellbore Geology challenge and solved 134 LeetCode problems as of December 2026, mainly in C++.",
      badge: "Active Competitor",
      iconName: "Activity"
    },
    {
      title: "Strategic Pursuits & Endurance",
      event: "Chess & Athletics",
      year: "Active",
      description: "Competitive chess enthusiast with ~1500 rating on Chess.com, applying tactical planning and rapid pattern recognition; regular distance endurance runner.",
      badge: "~1500 Chess.com",
      iconName: "Compass"
    }
  ] as AchievementItem[]
};
