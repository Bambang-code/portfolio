const PROJECTS = [
  {
    id: "umkm-microservices",
    title: "UMKM Marketplace — Microservices & API Gateway",
    categoryLabel: "Software & Web · QA",
    categories: ["web", "qa"],
    summary:
      "Distributed marketplace backend decomposed into independent services behind an API Gateway, containerized with Docker Compose and verified with QA & k6 load tests.",
    problem:
      "Monolithic marketplace architectures become difficult to scale and test independently as catalog, order, auth, and notification workflows grow.",
    approach:
      "Split core domains into dedicated services behind a reverse-proxy API Gateway, enforced security & code-freeze checklists, and validated endpoints with automated smoke and k6 baseline load tests.",
    highlights: [
      "API Gateway routing with isolated auth, catalog, order, and notification services",
      "Containerized multi-service orchestration via Docker Compose",
      "Paired with cross-course Software Testing reports, security audits, and k6 benchmarks"
    ],
    tags: ["Node.js", "API Gateway", "Docker Compose", "Microservices", "k6"],
    repoUrl: "https://github.com/Bambang-code"
  },
  {
    id: "diabetes-readmission-ml",
    title: "Diabetes 130-US Hospitals Readmission Classification",
    categoryLabel: "AI & Data Science",
    categories: ["ai"],
    summary:
      "Large-scale healthcare ML pipeline on 101,766 UCI hospital encounters (71,518 patients, 50 features) predicting <30-day diabetes readmission with class balancing and multi-model benchmarking.",
    problem:
      "Hospital readmission within 30 days for diabetic patients is costly and strongly imbalanced, requiring leakage-free patient-level preprocessing and robust model comparison.",
    approach:
      "Engineered a modular Python & Jupyter pipeline with data cleaning, Random Oversampling (ROS), multi-algorithm benchmarking (including CatBoost & TabPFN), unit tests, and an IMRAD research paper.",
    highlights: [
      "101,766 clinical encounters & 50 features from UCI Diabetes 130-US Hospitals dataset",
      "Handles imbalanced <30-day readmission targets with reproducible preprocessing & evaluation",
      "Structured src/, tests/ (pytest), Colab training notebooks, and IMRAD article"
    ],
    tags: ["Python", "Scikit-learn", "CatBoost", "TabPFN", "Data Mining"],
    repoUrl: "https://github.com/bambangh31/data-mining-classification-kelompok-1"
  },
  {
    id: "news-topic-absa",
    title: "Indonesian News Topic Growth Forecasting & ABSA",
    categoryLabel: "AI & Data Science",
    categories: ["ai"],
    summary:
      "End-to-end web mining and NLP research pipelines for forecasting emerging news topics using semantic + temporal features and Aspect-Based Sentiment Analysis (ABSA).",
    problem:
      "Tracking fast-moving Indonesian online news and public sentiment manually does not scale; early trend detection requires combining semantic embeddings with temporal dynamics.",
    approach:
      "Built automated scraping and text cleaning pipelines, extracted semantic embeddings and temporal velocity features, and evaluated topic modeling and classification models with leakage-free temporal splits.",
    highlights: [
      "Temporal cross-validation and leakage-audited feature engineering in Python",
      "Multi-source scraping notebooks across news, app reviews, and knowledge bases",
      "Structured research artifacts and reproducible evaluation tables"
    ],
    tags: ["Python", "NLP", "ABSA", "Topic Modeling", "Web Mining"],
    repoUrl: "https://github.com/bambangh31/web-mining-absa-kelompok-2"
  },
  {
    id: "automated-testing-cicd",
    title: "Automated Software Testing & CI/CD Suite",
    categoryLabel: "QA & Testing",
    categories: ["qa", "web"],
    summary:
      "Automated testing framework covering procedural, object-oriented, white-box, and API smoke tests integrated into GitHub Actions CI/CD workflows.",
    problem:
      "Manual regression testing slows down releases and allows edge-case defects in business logic and API contracts to slip into production.",
    approach:
      "Designed modular unit and white-box test suites (statement/branch coverage) using PyTest and Node test runners, then automated execution on every push via CI/CD.",
    highlights: [
      "Automated test execution with reproducible TAP / CI reports",
      "White-box, black-box (EP/BVA), and API contract verification",
      "Reusable Postman collections and k6 performance baselines"
    ],
    tags: ["Python", "PyTest", "GitHub Actions", "CI/CD", "Postman"],
    repoUrl: "https://github.com/Bambang-code/software-testing-sesi11-automated-ci-cd"
  },
  {
    id: "digital-image-processing",
    title: "Digital Image Processing & GLCM Feature Pipeline",
    categoryLabel: "AI & Data Science",
    categories: ["ai"],
    summary:
      "Python computer vision and image analysis experiments covering spatial/frequency filtering, color space transformations (RGB/HSI), and GLCM texture feature extraction.",
    problem:
      "Extracting quantitative visual features and validating image enhancement techniques requires reproducible pipelines and clear comparative visualizations.",
    approach:
      "Implemented modular Python scripts for intensity transformations, morphological processing, edge detection, and GLCM texture matrix computation with side-by-side visual diagnostics.",
    highlights: [
      "RGB/HSI negative transformation and transformation curve visualization",
      "GLCM texture feature calculation and structured JSON/PDF reporting",
      "Frequency-domain analysis and deepfake validation experiments"
    ],
    tags: ["Python", "OpenCV", "NumPy", "GLCM", "Computer Vision"],
    repoUrl: "https://github.com/Bambang-code/uts-pcd-kelompok-9"
  },
  {
    id: "contract-first-apis",
    title: "Contract-First REST (OpenAPI) & GraphQL APIs",
    categoryLabel: "Software & Web",
    categories: ["web"],
    summary:
      "Production-style backend APIs built contract-first with OpenAPI 3 and GraphQL, backed by Neon Serverless PostgreSQL and deployed to Vercel/Render.",
    problem:
      "Frontend and backend teams frequently experience integration drift when API schemas are undocumented or ad-hoc.",
    approach:
      "Defined strict OpenAPI and GraphQL schemas upfront, implemented resolvers and SQL migrations against Neon PostgreSQL, and documented deployment variants for serverless and container hosts.",
    highlights: [
      "Contract-first OpenAPI sales REST API with PostgreSQL schema & seed scripts",
      "GraphQL queries & mutations backed by Neon Serverless Postgres",
      "Clean cloud deployment templates for Vercel and Render"
    ],
    tags: ["JavaScript", "OpenAPI", "GraphQL", "Neon Postgres", "Node.js"],
    repoUrl: "https://github.com/Bambang-code/sesi3prakwebservice"
  },
  {
    id: "desktop-and-iot",
    title: "Desktop App (Flutter) & AirQuality IoT Monitor",
    categoryLabel: "Software & Web",
    categories: ["web"],
    summary:
      "Cross-platform desktop application built in Dart/Flutter alongside C++ IoT firmware for real-time environmental and air quality monitoring.",
    problem:
      "Hardware sensors and local desktop workflows require responsive interfaces and reliable low-level telemetry handling.",
    approach:
      "Developed clean Flutter desktop UI components in Dart and C++ sensor acquisition logic for continuous air quality and temperature monitoring.",
    highlights: [
      "Cross-platform desktop UI built with Dart & Flutter",
      "Embedded C++ telemetry logic for air quality monitoring",
      "Clean separation between sensor data acquisition and user presentation"
    ],
    tags: ["Dart", "Flutter", "C++", "IoT", "Desktop"],
    repoUrl: "https://github.com/Bambang-code/UAS-Aplikasi-Pemrograman-Desktop"
  }
];

const projectsGrid = document.getElementById("projectsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const themeToggle = document.getElementById("themeToggle");
const copyEmailBtn = document.getElementById("copyEmailBtn");
const copyFeedback = document.getElementById("copyFeedback");
const yearEl = document.getElementById("year");

// Modal elements
const modal = document.getElementById("projectModal");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalSummary = document.getElementById("modalSummary");
const modalProblem = document.getElementById("modalProblem");
const modalApproach = document.getElementById("modalApproach");
const modalHighlights = document.getElementById("modalHighlights");
const modalTags = document.getElementById("modalTags");
const modalLink = document.getElementById("modalLink");
const closeModalBtn = document.getElementById("closeModal");
const closeModalFooterBtn = document.getElementById("closeModalFooter");

yearEl.textContent = new Date().getFullYear();

function renderProjects(filter = "all") {
  const filtered =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(filter));

  projectsGrid.innerHTML = filtered
    .map(
      (p) => `
      <article class="project-card" tabindex="0" data-id="${p.id}" aria-label="Open case study for ${p.title}">
        <div class="project-top">
          <span class="project-badge">${p.categoryLabel}</span>
          <span class="project-arrow" aria-hidden="true">↗</span>
        </div>
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
        <div class="tag-list">
          ${p.tags.map((t) => `<span>${t}</span>`).join("")}
        </div>
      </article>
    `
    )
    .join("");

  projectsGrid.querySelectorAll(".project-card").forEach((card) => {
    const open = () => openProjectModal(card.dataset.id);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

function openProjectModal(id) {
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) return;

  modalCategory.textContent = project.categoryLabel;
  modalTitle.textContent = project.title;
  modalSummary.textContent = project.summary;
  modalProblem.textContent = project.problem;
  modalApproach.textContent = project.approach;
  modalHighlights.innerHTML = project.highlights.map((h) => `<li>${h}</li>`).join("");
  modalTags.innerHTML = project.tags.map((t) => `<span>${t}</span>`).join("");
  modalLink.href = project.repoUrl;

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  closeModalBtn.focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

closeModalBtn.addEventListener("click", closeModal);
closeModalFooterBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

// Filter tabs
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderProjects(btn.dataset.filter);
  });
});

// Theme toggle
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggle.querySelector(".theme-icon").textContent = theme === "dark" ? "☀" : "☾";
  localStorage.setItem("portfolio-theme", theme);
}

const savedTheme =
  localStorage.getItem("portfolio-theme") ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

// Copy email button
copyEmailBtn.addEventListener("click", async () => {
  const email = copyEmailBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    copyFeedback.textContent = `Copied ${email} to clipboard.`;
  } catch {
    copyFeedback.textContent = `Email: ${email}`;
  }
  setTimeout(() => {
    copyFeedback.textContent = "";
  }, 3500);
});

renderProjects("all");
