// Project data with detailed information
export const projects = [
  {
    id: "vernora",
    title: "Vernora",
    label: "Language Learning Platform",
    impact: "Offline-first Korean course — real scenarios, not isolated drills",
    shortDescription:
      "An offline-first language-learning platform that prepares learners for real conversations. The first course teaches Korean to English- and Vietnamese-speaking learners (A0 → practical A1, plus selected A2 travel and social scenarios).",
    description:
      "Vernora is built around scenario-based lessons — order food, ask directions, check into a hotel — with production-heavy exercises from day one. Content works fully offline after download; progress syncs safely later. AI supports learning with deterministic fallbacks, never as a hard dependency.",
    overview:
      "Most language apps optimize for streaks and isolated drills. Vernora optimizes for what you can actually do in the world: after completing a level, you should be able to perform the real-world scenarios tied to that level.\n\nThe first course targets Korean for English- and Vietnamese-speaking learners, spanning A0 through practical A1 with selected A2 travel and social situations. Lessons emphasize natural speech — politeness levels, slang, texting conventions, and cultural context — not textbook phrases alone.\n\nA personal error memory tracks your recurring mistakes and surfaces them in review. The free core curriculum stays usable without AI; when AI is involved, it is a supporting layer with deterministic fallbacks, not a single point of failure.\n\nThe monorepo is organized for scale: a React Native (Expo) mobile learner app with SQLite and TanStack Query, a Spring Boot modular monolith API with PostgreSQL and Flyway, a Next.js admin app for content, shared packages for schema and design tokens, and Docker-based infrastructure with GitHub Actions. Speech recognition is planned via whisper.cpp.\n\nThe project is in pre-development — currently building the product foundation (Phase 1 of the roadmap). A landing page is live at vernora.vercel.app while the learner app and backend are under active design and implementation.",
    technologies: [
      "TypeScript",
      "React Native",
      "Expo",
      "Spring Boot",
      "PostgreSQL",
      "Next.js",
      "Supabase",
      "Docker",
    ],
    techStack: [
      {
        layer: "Mobile",
        technology: "React Native (Expo) + SQLite",
        role: "Offline-first learner app with downloaded content packs; TanStack Query for sync when connectivity returns.",
      },
      {
        layer: "Backend",
        technology: "Java 21 + Spring Boot",
        role: "Modular monolith API for progress, content delivery, and sync — PostgreSQL with Flyway migrations.",
      },
      {
        layer: "Admin",
        technology: "Next.js + TypeScript + Tailwind",
        role: "Content administration for scenarios, lessons, and curriculum authoring.",
      },
      {
        layer: "Platform",
        technology: "Supabase + Docker + GitHub Actions",
        role: "Postgres, auth, and storage in prod; Compose for local dev; CI for the monorepo.",
      },
      {
        layer: "Shared packages",
        technology: "Content schema + API contract",
        role: "Single source of truth for lesson structure and types across mobile, admin, and API.",
      },
      {
        layer: "Speech (planned)",
        technology: "whisper.cpp (C++20)",
        role: "On-device speech recognition for production-heavy speaking exercises without cloud dependency.",
      },
      {
        layer: "Product design",
        technology: "Scenario-based curriculum + error memory",
        role: "Lessons map to real situations; the app remembers your recurring mistakes for targeted review.",
      },
    ],
    features: [
      "Scenario-based lessons (order food, ask directions, check in) instead of isolated drills",
      "Production-heavy exercises — learners speak and write from lesson one",
      "Fully offline after content download; progress syncs safely when back online",
      "Natural speech: politeness levels, slang, texting conventions, and cultural context",
      "Personal error memory that reviews your recurring mistakes",
      "Free core curriculum; AI as a supporting feature with deterministic fallbacks",
      "First course: Korean for English- and Vietnamese-speaking learners (A0 → A1 + selected A2)",
    ],
    challenges: [
      "Delivering a credible offline-first experience without stale content or broken sync",
      "Balancing AI assistance with deterministic fallbacks so learning never depends on a model",
      "Designing scenario progressions that map cleanly to real-world speaking ability",
    ],
    solutions: [
      "SQLite-backed content packs on device with safe background sync through the Spring Boot API",
      "AI kept optional — core lesson flow and grading paths work without cloud inference",
      "Level outcomes tied explicitly to performable real-world scenarios, documented in the product spec and ADRs",
    ],
    demoUrl: "https://vernora.vercel.app/",
    githubUrl: "https://github.com/radleyle/vernora",
    status: "In Progress",
    timeline: "Ongoing",
  },
  {
    id: "kitchenlab",
    title: "KitchenLab",
    label: "Full-Stack AI Agent",
    impact: "Live at kitchen-lab-tau.vercel.app — LLM phrases, Python decides",
    shortDescription:
      "Cook better through science. An AI cooking agent that teaches, generates and adapts recipes, diagnoses failures, suggests substitutions, and runs small kitchen experiments — grounded in cited food-science passages and deterministic calculators, never LLM guesswork.",
    description:
      "KitchenLab is a full-stack cooking agent built on a strict trust split: the model phrases and personalizes, but temperatures, gram conversions, and safety facts always come from Python calculators, USDA tables, and retrieved passages with claim-level citations.",
    overview:
      "Most cooking assistants hallucinate measurements. KitchenLab doesn't. Facts flow through code first — brine math, baker's percentages, internal temps, allergen checks — and OpenAI only turns those results into clear teaching, recipes, diagnoses, and substitution advice.\n\nThe app is live at kitchen-lab-tau.vercel.app. Production runs on Vercel (Next.js frontend), Render (FastAPI backend in Docker), and Neon Postgres with pgvector for relational data and semantic retrieval. Recipe covers use the Unsplash API with attribution; experiment photos use a storage layer that works locally or on S3. Locally, the same roles map to Docker Compose on ports 3001 and 8000.\n\nSix agent modes span the workflow: learn (grounded Q&A and techniques), cook (annotated recipes with USDA floors enforced after generation), adapt (standardized measures in Python), diagnose (symptom taxonomy with evidence-ranked causes), substitute (function-aware swaps), and experiment (controlled trials with notebook entries and photos). Signed-in users get a kitchen profile — oven offset, elevation, equipment, allergies — that personalizes cook, adapt, and substitute.\n\nAn eval harness encodes trust contracts as pytest scenarios (e.g. chicken below 74°C is raised to the USDA floor; teaspoon salt isn't scaled to cup grams). Diagnosis scoring is deterministic; the LLM only maps free-text to supports or contradicts. The repo also ships an optional AWS/Terraform reference architecture under infra/.",
    image: "/projects/kitchenlab.png",
    technologies: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "Vercel",
      "Render",
      "OpenAI",
      "Docker",
    ],
    techStack: [
      {
        layer: "Frontend",
        technology: "Next.js + TypeScript",
        role: "Ask, Recipes, Lab, Calculators, and My Kitchen pages — deployed on Vercel; port 3001 in local Compose.",
      },
      {
        layer: "Backend",
        technology: "Python 3.12 + FastAPI + Uvicorn",
        role: "Agent router, RAG, calculators, and REST surface with interactive `/docs`; Render (Docker) in prod, port 8000 locally.",
      },
      {
        layer: "Database",
        technology: "PostgreSQL 16 + pgvector",
        role: "Users, recipes, experiments, notebook, and vector embeddings for semantic passage retrieval — Neon in prod.",
      },
      {
        layer: "ORM & migrations",
        technology: "SQLAlchemy 2 + Alembic",
        role: "Versioned schema for the full domain model; idempotent seed scripts for safety, knowledge, symptoms, and techniques.",
      },
      {
        layer: "Auth & profile",
        technology: "JWT (PyJWT) + bcrypt",
        role: "Stateless login with hashed passwords; optional kitchen profile sends a Bearer token for personalized cook/adapt/substitute.",
      },
      {
        layer: "LLM & embeddings",
        technology: "OpenAI (`gpt-4o-mini`, `text-embedding-3-small`)",
        role: "Phrasing and semantic search over curated passages — not arithmetic, conversions, or safety limits.",
      },
      {
        layer: "Knowledge & safety",
        technology: "Cited RAG + USDA tables + calculators",
        role: "Claim-level citations with scope and source metadata; internal temps and volume→grams enforced in Python after generation.",
      },
      {
        layer: "Agent modes",
        technology: "learn · cook · adapt · diagnose · substitute · experiment",
        role: "Intent router dispatches to mode handlers — from technique Q&A and recipe generation to failure diagnosis and controlled trials.",
      },
      {
        layer: "Eval & CI",
        technology: "pytest + GitHub Actions",
        role: "Deterministic eval scenarios guard trust contracts on every push; optional live LLM evals for integration checks.",
      },
      {
        layer: "Media",
        technology: "Unsplash API + local / S3 storage",
        role: "Attributed recipe cover photos in prod; experiment and notebook attachments via a unified storage backend.",
      },
      {
        layer: "Infrastructure",
        technology: "Docker Compose · Terraform (AWS reference)",
        role: "Identical local stack via Compose; live prod on Vercel + Render + Neon; optional infra/ maps roles to ECS, RDS, S3, and ALB.",
      },
    ],
    features: [
      "learn — grounded Q&A plus a techniques library when a named method matches",
      "cook — science-annotated recipe generation with USDA safety floors applied in Python",
      "adapt — paste any recipe; Python standardizes measures and adds food-science annotations",
      "diagnose — symptom taxonomy, follow-ups, then evidence-ranked causes with cited fixes",
      "substitute — function-aware swaps (moisture vs binder vs leavening roles)",
      "experiment — structured trial design with observations, photos, and notebook conclusions",
      "Calculators page for brine, scaling, baker's %, and volume→grams — pure Python math",
      "Personal cookbook and lab notebook; kitchen profile personalizes output when signed in",
    ],
    challenges: [
      "Keeping the trust split intact so the LLM never overrides USDA temps, conversions, or allergen rules",
      "Substitution logic that respects what an ingredient does in a recipe, not just what it's called",
      "Encoding those guarantees as automated eval scenarios instead of manual spot-checks",
    ],
    solutions: [
      "Post-generation Python enforcement for safety temps, oven dial offsets, and unit math before anything reaches the user",
      "Diagnosis cause ranking runs as deterministic scoring; the LLM only classifies free-text as supports, contradicts, or neutral",
      "pytest eval harness with scenario catalog in CI; curated RAG passages carry claim-level citations with confidence metadata",
    ],
    demoUrl: "https://kitchen-lab-tau.vercel.app/",
    githubUrl: "https://github.com/radleyle/kitchen-lab",
    status: "Completed",
    timeline: "July 2026 - August 2026",
  },
  {
    id: "pc-performance-copilot",
    title: "PC Performance Copilot",
    label: "Personal Project",
    impact: "Evidence-backed diagnoses — rules engine decides, LLM explains",
    shortDescription: "A system-level performance monitoring and diagnosis tool that collects OS telemetry, detects anomalies with rules and statistics, and uses an LLM agent as an explanation layer to answer plain-English questions about why your PC is slowing down.",
    description: "PC Performance Copilot reads hardware and software metrics directly from the operating system, stores them over time, and detects performance anomalies using rules and statistical analysis. An LLM agent serves only as the final explanation layer — not the source of truth — translating evidence-backed findings into actionable diagnoses.",
    overview: "When your machine lags, you can ask a plain-English question like why your PC slows down when opening VS Code. The app correlates your question with collected telemetry, ranks root causes by evidence, and returns an actionable diagnosis. By separating telemetry collection, anomaly detection, and LLM explanation into distinct layers, the system avoids the pitfalls of vibe-based debugging and delivers diagnoses grounded in real system data.",
    image: "/projects/diagnoser.png",
    technologies: ["Rust", "LangGraph", "FastAPI", "React", "Python", "AI Agent"],
    techStack: [
      {
        layer: "Telemetry",
        technology: "Rust",
        role: "Collects hardware and software metrics directly from the OS with low overhead for time-series storage and trend analysis.",
      },
      {
        layer: "Backend API",
        technology: "FastAPI + Python",
        role: "REST API and orchestration layer connecting telemetry ingestion, anomaly detection, and the explanation agent.",
      },
      {
        layer: "Anomaly detection",
        technology: "Python (rules + statistics)",
        role: "Rule-based and statistical thresholds flag performance issues independently — before any LLM reasoning runs.",
      },
      {
        layer: "AI agent",
        technology: "LangGraph + LLM",
        role: "Explanation-only agent that translates pre-ranked, evidence-backed findings into plain-English diagnoses.",
      },
      {
        layer: "Frontend",
        technology: "React",
        role: "Interactive dashboard for querying performance issues and viewing evidence-ranked root causes.",
      },
      {
        layer: "Architecture",
        technology: "Layered pipeline",
        role: "Separates telemetry collection, detection, and LLM explanation so the model is never the source of truth.",
      },
    ],
    features: [
      "System-level hardware and software metric collection from the operating system",
      "Time-series telemetry storage for trend and anomaly analysis",
      "Rule-based and statistical anomaly detection independent of the LLM",
      "Evidence-ranked root cause analysis correlated to user questions",
      "LangGraph-powered AI agent for plain-English diagnosis explanations",
      "FastAPI backend with React frontend for interactive performance insights",
      "Rust components for efficient low-level system data access"
    ],
    challenges: [
      "Collecting reliable cross-platform system metrics without excessive performance overhead",
      "Separating correlation from causation when ranking performance root causes",
      "Using an LLM for explanation without letting it become the source of truth for diagnoses"
    ],
    solutions: [
      "Built a dedicated telemetry pipeline in Rust for efficient OS-level metric collection and storage",
      "Implemented rules and statistical thresholds to flag anomalies before any LLM reasoning",
      "Designed a LangGraph agent that only interprets pre-ranked, evidence-backed findings for the user"
    ],
    demoUrl: "https://www.loom.com/share/17e3134ea1f647a6abbc23affe1f73a7",
    githubUrl: "https://github.com/radleyle/pc-performance-diagnoser",
    status: "Completed",
    timeline: "2025 – 2026",
  },
  {
    id: "flashcard-saas",
    title: "Flashy",
    label: "Full-Stack SaaS",
    impact: "Production SaaS with Stripe subscriptions & server-side AI",
    shortDescription: "A full-stack SaaS study app for building flashcard decks and drilling them until they stick — with Stripe subscriptions, AI tools, classes, and six study modes.",
    description: "Full-stack study SaaS built with Next.js 14, Clerk, Firebase Firestore, Stripe, and OpenRouter — six study modes, AI card generation, classes, and Free/Basic/Pro subscriptions.",
    overview: "Flashy is a full-stack study platform for building flashcard decks and drilling them until they stick. Create sets from notes or by hand, organize them in folders, share public links, join classes, and track streaks and daily goals. AI generates cards from pasted notes, coaches wrong answers, and builds exam study plans. Study modes include Due Today (spaced review), Flashcards, Learn, Write, Match, and Test — all keyboard-friendly. Free, Basic, and Pro plans unlock more decks and daily AI actions.\n\nOn the engineering side, Flashy is a Next.js 14 App Router app with API routes for AI, Stripe checkout, billing webhooks, and Firebase token minting. Clerk handles auth and protected routes; Firebase Admin issues custom tokens so the client reads and writes Firestore under security rules. Stripe powers Basic/Pro subscriptions and the customer portal. OpenRouter runs server-side AI (generate, explain, expand, coach, difficulty tags, study plans) so users never bring their own API key. Tailwind CSS and next/font (Syne + Figtree) cover light/dark UI; Vercel hosts production.",
    image: "/projects/saas.png",
    technologies: [
      "Next.js",
      "React",
      "Stripe",
      "Clerk",
      "Firebase Firestore",
      "Tailwind CSS",
      "OpenRouter",
      "Vercel",
    ],
    techStack: [
      {
        layer: "App framework",
        technology: "Next.js 14 (App Router) + React",
        role: "Pages, study UI, and API routes (/api/...) for AI, checkout, billing, and Firebase tokens.",
      },
      {
        layer: "Styling",
        technology: "Tailwind CSS",
        role: "Design system (colors, layout, light/dark theme) across marketing and app screens. Fonts: Syne (display) + Figtree (body) via next/font.",
      },
      {
        layer: "Auth",
        technology: "Clerk",
        role: "Sign up / log in, session cookies, and protected routes (library, create, study, account, etc.).",
      },
      {
        layer: "Database",
        technology: "Firebase Firestore",
        role: "Stores users, decks, cards, folders, study sessions, classes, and plan usage.",
      },
      {
        layer: "Auth bridge",
        technology: "Firebase Admin + custom tokens",
        role: "After Clerk login, the server mints a Firebase token so the browser can read/write Firestore securely under your rules.",
      },
      {
        layer: "Payments",
        technology: "Stripe",
        role: "Subscription checkout for Basic/Pro, webhooks to update the user's plan, optional customer portal for billing.",
      },
      {
        layer: "AI",
        technology: "OpenRouter",
        role: "Powers generate-from-notes, explain, expand, coach, difficulty tags, and study plans (server-side; users don't need their own key).",
      },
      {
        layer: "Hosting",
        technology: "Vercel",
        role: "Runs the Next.js app in production and serves your domain.",
      },
    ],
    features: [
      "Create decks with terms, definitions, optional image URLs, and difficulty tags per card",
      "Folders, search, drag-and-drop, bulk move/delete, and undo after deleting a deck",
      "Import and export CSV; import notes from text files or pasted PDF text to generate cards",
      "AI: generate cards from notes, add related cards, tag difficulty, explain cards, and wrong-answer coach in Write mode",
      "AI day-by-day study plan before an exam (uses daily plan quota)",
      "Study modes: Due Today (spaced review), Flashcards, Learn, Write, Match, and Test with score",
      "Keyboard shortcuts during study (press ? for help)",
      "Public set sharing, discover and copy public sets, classes with join codes and shared decks",
      "Streaks, recent study sessions, daily card goals, optional reminders, and plan usage tracking",
      "Light and dark theme with Free, Basic, and Pro pricing tiers"
    ],
    challenges: [
      "Bridging Clerk sessions to Firebase Firestore securely so client writes stay within custom security rules",
      "Balancing OpenRouter AI quality with per-plan daily quotas without exposing API keys to the browser",
      "Keeping Stripe webhook plan updates, study state, and six study modes consistent across devices"
    ],
    solutions: [
      "Server-side Firebase Admin custom tokens after Clerk login, with Firestore rules scoped per user",
      "Next.js API routes proxy all OpenRouter calls with plan-aware quotas and server-only credentials",
      "Stripe webhooks update plan tier in Firestore; unified session model powers all study modes from one deck schema"
    ],
    demoUrl: "https://www.loom.com/share/5e2a7ea036dd4743bf543dc378afd71a",
    githubUrl: "https://github.com/radleyle/flashy",
    paperUrl: "",
    status: "Completed",
    timeline: "4 weeks"
  },
  {
    id: "AI-powered-LCA-framework",
    title: "AI-powered LCA Framework",
    label: "Funded Research Project",
    impact: "30% improvement over conventional LCA approaches",
    shortDescription: "A Machine Learning model for predicting environmental impact of biomass gasification technologies that outperforms traditional LCA framework by 30%.",
    description: "A machine learning-driven research framework for biomass gasification that accelerates hydrogen production optimization through AI-powered literature analysis and environmental impact prediction. Features advanced RAG system, multi-technology LCA comparison, and automated experimental data extraction from 60+ scientific papers.",
    overview: "This research project addresses the critical need for sustainable hydrogen production by leveraging AI to optimize biomass gasification processes. The framework revolutionizes traditional Life Cycle Assessment methods by automating data extraction from scientific literature and providing predictive environmental impact analysis. This work demonstrates a 30% improvement over conventional LCA approaches while analyzing 18 environmental impact categories across 4 gasification technologies. The project bridges the gap between academic research and practical environmental decision-making, offering researchers and policymakers a powerful tool for evaluating clean energy technologies.",
    image: "/projects/environmental_impact_model_analysis.png",
    technologies: ["Machine Learning", "RAG", "Python", "TensorFlow", "Keras", "Scikit-learn", "Pandas", "NumPy"],
    techStack: [
      {
        layer: "RAG pipeline",
        technology: "LangChain + ChromaDB",
        role: "Semantic search and literature analysis over 60+ scientific papers with automated experimental data extraction.",
      },
      {
        layer: "Embeddings",
        technology: "Ollama + OpenAI",
        role: "Dual embedding models for scalable vector search while maintaining query accuracy across large literature databases.",
      },
      {
        layer: "ML models",
        technology: "TensorFlow + Keras + Scikit-learn",
        role: "Random Forest and Gradient Boosting predict 18 environmental impact categories from gasification parameters.",
      },
      {
        layer: "Data processing",
        technology: "Pandas + NumPy",
        role: "Unit-aware parsing and standardization (mol/kg, mmol/g) across heterogeneous experimental datasets.",
      },
      {
        layer: "LCA engine",
        technology: "OpenLCA + Ecoinvent 3.7.1",
        role: "Life Cycle Assessment across 4 gasification technologies and 18 environmental impact categories.",
      },
      {
        layer: "Visualization",
        technology: "Python dashboard",
        role: "Interactive comparison of LCA results and multi-technology gasification analysis for researchers.",
      },
    ],
    features: [
      "Advanced RAG system for scientific literature analysis and data extraction",
      "Multi-technology gasification comparison (Steam, CO₂, Plasma, Supercritical Water)",
      "Life Cycle Assessment (LCA) analysis with 18 environmental impact categories",
      "Machine learning models for environmental impact prediction",
      "Open access web research agent for automated literature discovery",
      "Interactive visualization dashboard for LCA results and technology comparison",
      "ChromaDB vector database with semantic search capabilities",
      "Automated experimental data extraction with unit standardization (mol/kg, mmol/g)"
    ],
    challenges: [
      "Standardizing heterogeneous experimental data across diverse research papers with inconsistent units and methodologies",
      "Integrating multi-dimensional LCA analysis with real-time gasification parameters for accurate environmental impact prediction",
      "Scaling RAG system performance to handle large scientific literature databases while maintaining query accuracy and response speed"
    ],
    solutions: [
      "Developed unit-aware parsing system with automated conversion between mol/kg and mmol/g for consistent experimental data comparison",
      "Built multi-output machine learning model using Random Forest and Gradient Boosting to predict 18 environmental impact categories from operational parameters",
      "Implemented ChromaDB vector database with semantic search and dual embedding models (local Ollama + OpenAI) for scalable literature analysis"
    ],
    demoUrl: "",
    githubUrl: "https://github.com/radleyle/biomass-gasification-for-hydrogen-production",
    status: "Completed",
    timeline: "6 months"
  },
  {
    id: "dungoen-2d-game",
    title: "Dungeon Crawler 2D Game",
    label: "CSCI205 Final Project",
    shortDescription: "Collaborated in a group of 4 students to build a Java-based 2D dungeon crawler game that combines strategic combat, puzzle-solving, and tile-based exploration mechanics, featuring dynamic enemy interaction, interactive quiz systems, and multi-level progression through DANA 325 to defeat Professor Lily as the final boss.",
    description: "Java-based dungeon crawler that challenges players through strategic combat and puzzle-solving. Features dynamic enemy interactions, interactive quiz systems, and tile-based exploration mechanics that combine education with engaging gameplay to create a unique learning experience.",
    overview: "Capstone project for CSCI 205 demonstrating object-oriented design and collaborative development. Built a complete dungeon crawler from scratch using Java Swing, implementing complex systems like collision detection, and state management. The unique integration of educational quizzes with traditional combat mechanics showcases both technical proficiency and creative problem-solving in game development.",
    image: "/projects/dungeon.png",
    technologies: ["Java", "Java Swing", "OOP", "Game Development", "Tile-Based", "Enemy AI"],
    techStack: [
      {
        layer: "Language",
        technology: "Java",
        role: "Core game logic, entity management, and collaborative capstone codebase for CSCI 205.",
      },
      {
        layer: "UI framework",
        technology: "Java Swing",
        role: "2D rendering, sprite animations, directional movement, and on-screen HUD elements.",
      },
      {
        layer: "Architecture",
        technology: "OOP + GameController",
        role: "Centralized state management with enum-based transitions between exploration, combat, and quiz modes.",
      },
      {
        layer: "Map system",
        technology: "Tile-based collision",
        role: "Dungeon exploration with predictive hitbox detection and efficient tile-based collision checking.",
      },
      {
        layer: "Enemy AI",
        technology: "State-driven behavior",
        role: "Hostility detection and pathfinding so enemies chase and react intelligently to player actions.",
      },
      {
        layer: "Game features",
        technology: "Quiz + inventory systems",
        role: "Interactive laptop-chest quizzes, melee combat, inventory management, and multi-level boss progression.",
      },
    ],
    features: [
      "Tile-based 2D dungeon exploration with collision detection",
      "Dynamic enemy AI with hostility detection and pathfinding",
      "Interactive quiz system with laptop chest containers",
      "Real-time combat mechanics with melee weapons",
      "Inventory management system for items and equipment",
      "Multi-level progression from DANA 325 to final boss",
      "Sprite-based character animations and directional movement",
      "Health system with visual HP indicators"
    ],
    challenges: [
      "Managing complex collision detection between multiple entities in real-time",
      "Implementing dynamic enemy interactions that responds intelligently to player actions (chasing after player)",
      "Fit player and weapon animation into a single square box"
    ],
    solutions: [
      "Developed predictive hitbox system with efficient tile-based collision checking",
      "Created state-driven enemy behavior with hostility detection and pathfinding algorithms",
      "Implemented centralized GameController with enum-based state management for seamless transitions"
    ],
    demoUrl: "https://www.loom.com/share/1bb2f74a12474038b498b5b672981e9e",
    githubUrl: "https://github.com/AleenaSultan1/Simulation-Game",
    status: "Completed",
    timeline: "1 month"
  },
];

export function getProjectById(id) {
  return projects.find(project => project.id === id);
}

export function getAllProjects() {
  return projects;
}