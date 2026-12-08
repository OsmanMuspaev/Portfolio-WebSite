const DICT = {
  en: {
    navWork: "Work",
    navAbout: "About",
    navContact: "Contact",
    eyebrow: "SYSTEMS · BACKEND · FULLSTACK · AI",
    heroTitle: "Engineering tools<br />for ambitious builders.",
    heroSub:
      "Programming languages, 3D graphics engines, multi-service backends, and AI/LLM agent tooling — built with a focus on performance, reliability, and developer experience.",
    ctaWork: "Explore Work →",
    ctaAbout: "About",
    pAevix:
      "A compiled systems language (C++ / LLVM) with aevix-pm and an experimental Go native backend (Aevix-Forge).",
    pTestApp:
      "Multi-service online testing platform: C++20/Crow API, Go Auth (JWT/OAuth), Express BFF, React/TS & Docker.",
    pThermik:
      "A 2D/3D graphics & game engine written in Rust and WGSL with glTF loading, compact API, and CI benchmarks.",
    pAgentopolis:
      "Real-time AI agent life simulator built with FastAPI, WebSockets, React, Phaser.js, and local LLM (Ollama).",
    moreLabel: "MORE ENGINEERING & OPEN-SOURCE WORK",
    mCodeMorph: "Experimental C++ → Rust translator with deterministic core & neural verification.",
    mDevTrade: "Pine Script compiler, semantic analyzer & TA/matrix runtime in Rust.",
    mForge: "Experimental native compiler backend in Go with custom IR & codegen.",
    mCodeFlow: "Resumable workflow CLI & diagnostics for coding agents.",
    mZenit: "E2E-encrypted iOS & macOS planner with GitHub sync.",
    mNetGuard: "Fail-closed per-app network policy manager for macOS.",
    aboutEyebrow: "ABOUT",
    aboutHeading: "Built from first principles.",
    aboutText:
      "I'm Osman Nuri Muspaev, a Software Engineering student building systems across the full stack — from LLVM compilers, Rust graphics engines, and AI/LLM agent tooling (PyTorch, Ollama) to FastAPI/Go backends and React/TypeScript interfaces. Open to remote Junior Developer roles and paid internships.",
    sLangs: "Languages",
    sBackend: "Backend",
    sFrontend: "Frontend & Apple",
    sAi: "AI & Agents",
    sInfra: "Infra & Systems",
    contactEyebrow: "CONTACT",
    contactHeading: "Ready for your next engineering team.",
    contactSub: "Fastest response on Telegram. Open to remote Junior roles & paid internships.",
  },
  ru: {
    navWork: "Проекты",
    navAbout: "Обо мне",
    navContact: "Контакты",
    eyebrow: "SYSTEMS · BACKEND · FULLSTACK · AI",
    heroTitle: "Инженерные системы<br />и инструменты разработки.",
    heroSub:
      "Языки программирования, 3D-движки, многосервисные веб-платформы, LLM-агенты и AI-инструменты — с упором на производительность, архитектуру и чистый код.",
    ctaWork: "Смотреть проекты →",
    ctaAbout: "Обо мне",
    pAevix:
      "Собственный системный язык (C++ / LLVM) с пакетным менеджером aevix-pm и нативным Go-бэкендом Aevix-Forge.",
    pTestApp:
      "Многосервисная платформа тестирования: C++20/Crow API, Go Auth (JWT/OAuth), Express BFF, React/TS и Docker.",
    pThermik:
      "2D/3D игровой движок на Rust и WGSL с загрузкой glTF, компактным API и релизной верификацией в CI.",
    pAgentopolis:
      "Real-time веб-симулятор ИИ-агентов на FastAPI, WebSockets, React, Phaser.js и локальной LLM (Ollama).",
    moreLabel: "ДРУГИЕ ИНЖЕНЕРНЫЕ И OPEN-SOURCE ПРОЕКТЫ",
    mCodeMorph: "Экспериментальный транслятор C++ → Rust (детерминированное ядро + PyTorch).",
    mDevTrade: "Компилятор Pine Script, семантический анализ и TA/matrix рантайм на Rust.",
    mForge: "Нативный бэкенд компилятора на Go (20k+ строк, собственный IR).",
    mCodeFlow: "Возобновляемый Python CLI-воркфлоу для coding-агентов.",
    mZenit: "Нативный iOS/macOS планировщик со сквозным шифрованием.",
    mNetGuard: "Fail-closed менеджер сетевых политик для macOS (Swift).",
    aboutEyebrow: "ОБО МНЕ",
    aboutHeading: "Собираю системы целиком.",
    aboutText:
      "Я Осман Нури Муспаев, студент программной инженерии. Разрабатываю проекты от компиляторов на C++/LLVM, 3D-движков на Rust и AI/LLM-инструментов (агентные системы, Ollama, PyTorch) до бэкендов на Go/FastAPI и интерфейсов на React/TypeScript. Рассматриваю удалённые Junior-позиции и оплачиваемые стажировки.",
    sLangs: "Языки",
    sBackend: "Backend",
    sFrontend: "Frontend и Apple",
    sAi: "AI и агенты",
    sInfra: "Инфра и системы",
    contactEyebrow: "КОНТАКТЫ",
    contactHeading: "Готов обсудить задачи и команду.",
    contactSub: "Быстрее всего отвечаю в Telegram. Рассматриваю Junior-позиции и оплачиваемые стажировки.",
  },
};

const CASE_STUDIES = {
  aevix: {
    art: "assets/aevix.jpg",
    meta: "SYSTEMS · COMPILER · v0.13.0",
    title: "Aevix & Aevix-Forge",
    stack: ["C++", "Go (20k+ LOC)", "LLVM", "Custom IR", "CMake", "GitHub Actions"],
    links: [
      { label: "Aevix on GitHub →", url: "https://github.com/AevixLang/Aevix", primary: true },
      { label: "Aevix-Forge ↗", url: "https://github.com/AevixLang/Aevix-Forge", primary: false },
      { label: "VS Code Extension ↗", url: "https://github.com/AevixLang/Aevix-VSCode", primary: false },
    ],
    en: {
      summary: "Compiled systems programming language with C++ frontend, LLVM backend, package manager, and an experimental native backend in Go.",
      bullets: [
        "Built lexer, parser, AST, semantic analysis, LLVM IR backend, and aevix-pm package manager (v0.13.0, 290+ commits, CI).",
        "Engineered Aevix-Forge in Go (20k+ LOC, 260+ commits) lowering AST into custom IR with optimization passes and native codegen.",
        "Shipped VS Code language extension with syntax highlighting, snippets, and icons.",
      ],
    },
    ru: {
      summary: "Компилируемый системный язык с фронтендом на C++, LLVM backend, пакетным менеджером и нативным Go-бэкендом.",
      bullets: [
        "Реализованы лексер, парсер, AST, семантический анализ, генерация LLVM IR и пакетный менеджер aevix-pm (v0.13.0, 290+ коммитов, CI).",
        "Разработан Aevix-Forge на Go (20k+ строк, 260+ коммитов): понижение AST в собственный IR, оптимизации и нативная кодогенерация.",
        "Выпущено расширение для VS Code с подсветкой синтаксиса, сниппетами и иконками.",
      ],
    },
  },
  testapp: {
    art: "assets/testapp.jpg",
    meta: "SOLO PROJECT · MULTI-SERVICE WEB",
    title: "TestApp Platform",
    stack: ["React", "TypeScript", "Node / Express BFF", "Go", "C++20 / Crow", "PostgreSQL", "MongoDB", "Redis", "Docker Compose"],
    links: [{ label: "Open on GitHub →", url: "https://github.com/OsmanMuspaev/TestApp", primary: true }],
    en: {
      summary: "Solo end-to-end online testing platform with courses, quizzes, attempts, analytics, and Telegram integration.",
      bullets: [
        "C++20 / Crow Core API backed by PostgreSQL (libpq) for courses, tests, questions, and attempt scoring.",
        "Go Auth service with MongoDB, JWT (access/refresh), GitHub/Yandex OAuth, rate limiter, and atomic Redis code claims.",
        "React / TypeScript SPA connected via Express BFF (Redis cookie sessions, 401 refresh) with nginx & Docker Compose.",
      ],
    },
    ru: {
      summary: "Самостоятельная многосервисная платформа онлайн-тестирования: курсы, тесты, попытки, аналитика и Telegram-компоненты.",
      bullets: [
        "Core API на C++20 / Crow + PostgreSQL (libpq) для курсов, тестов, вопросов и попыток.",
        "Auth-сервис на Go с MongoDB, JWT (access/refresh), OAuth (GitHub, Яндекс), rate limiter и Redis.",
        "React / TypeScript SPA через Express BFF (cookie-сессии в Redis, автообновление после 401), nginx и Docker Compose.",
      ],
    },
  },
  thermik: {
    art: "assets/thermik.jpg",
    meta: "SYSTEMS · 3D ENGINE · v1.3.0",
    title: "Thermik Engine",
    stack: ["Rust (22k+ LOC)", "WGSL", "glTF", "Cargo", "CI"],
    links: [{ label: "Open on GitHub →", url: "https://github.com/OsmanMuspaev/Thermik", primary: true }],
    en: {
      summary: "2D/3D game engine written in Rust and WGSL (macOS-first) with a minimal public API and release verification matrix.",
      bullets: [
        "186+ commits, v1.3.0 release discipline, CHANGELOG, pinned standalone starter template, and bilingual EN/RU docs.",
        "Draws a glTF model with orbit camera and configurable asset root in ten lines of public API.",
        "Automated tests and GitHub Actions CI.",
      ],
    },
    ru: {
      summary: "2D/3D игровой движок на Rust и WGSL (macOS-first) с компактным API и релизной матрицей верификации.",
      bullets: [
        "186+ коммитов, релиз v1.3.0, CHANGELOG, стартовый шаблон и двуязычная EN/RU документация.",
        "Загрузка glTF-модели и орбитальная камера через минималистичный публичный API.",
        "Автотесты и GitHub Actions CI.",
      ],
    },
  },
  codemorph: {
    art: "",
    meta: "EXPERIMENTAL · C++ → RUST · PYTORCH",
    title: "CodeMorph",
    stack: ["Rust", "Python", "PyTorch (Seq2Seq/GRU)", "BPE", "Ollama API"],
    links: [{ label: "GitHub Profile ↗", url: "https://github.com/OsmanMuspaev", primary: true }],
    en: {
      summary: "Experimental C++ to Rust translation system separating a deterministic translation core from an optional neural candidate path.",
      bullets: [
        "Deterministic core translates supported C++ subsets directly without requiring a model.",
        "Experimental neural path (PyTorch Seq2Seq/GRU, BPE tokenization, Ollama API) proposes candidates validated via compilation and behavioral test comparison.",
        "Private research lab and training pipelines are kept separate from the public runtime.",
      ],
    },
    ru: {
      summary: "Экспериментальная система перевода C++ в Rust, разделяющая детерминированное ядро и опциональный нейросетевой путь.",
      bullets: [
        "Основной путь переводит поддерживаемое подмножество C++ детерминированно без модели.",
        "Экспериментальный нейросетевой путь (PyTorch Seq2Seq/GRU, BPE, Ollama API) предлагает кандидатов с проверкой через компиляцию и сравнение на тестовых входах.",
        "Приватная лаборатория и пайплайны обучения вынесены отдельно от публичной части.",
      ],
    },
  },
  devtrade: {
    art: "",
    meta: "RUST · COMPILER & RUNTIME · 30K+ LOC",
    title: "DevTrade (Pine Engine)",
    stack: ["Rust (24k+ LOC)", "C++ Headers", "Semantic Analysis", "Codegen", "TA / Matrix"],
    links: [{ label: "Private Repo · Contact for Demo →", url: "https://t.me/Osman_Nuri_123", primary: true }],
    en: {
      summary: "High-performance Pine Script compiler, semantic analyzer, and execution runtime written in Rust (30,000+ LOC, 78+ commits).",
      bullets: [
        "Implemented semantic checker (pine-sema), oracle verification (pine-oracle), and code generation.",
        "Built technical analysis and matrix operations parity (including matrix.pinv) with automated test suites.",
      ],
    },
    ru: {
      summary: "Компилятор, семантический анализатор и рантайм Pine Script на Rust (30 000+ строк кода, 78+ коммитов).",
      bullets: [
        "Реализованы семантический анализатор (pine-sema), верификатор (pine-oracle) и кодогенерация.",
        "Поддержка индикаторов теханализа и матричных операций (включая matrix.pinv) с автотестами.",
      ],
    },
  },
  agentopolis: {
    art: "assets/agentopolis.jpg",
    meta: "FULLSTACK · REAL-TIME AI SANDBOX",
    title: "Agentopolis",
    stack: ["Python", "FastAPI", "WebSockets", "SQLAlchemy", "Ollama", "React", "TypeScript", "Phaser.js", "Zustand", "Zod"],
    links: [{ label: "Open on GitHub →", url: "https://github.com/OsmanMuspaev/Agentopolis", primary: true }],
    en: {
      summary: "Interactive pixel-art web simulator of autonomous AI agents with live WebSocket state sync and local LLM integration.",
      bullets: [
        "FastAPI + WebSockets + SQLAlchemy (SQLite / PostgreSQL) backend with Ollama LLM circuit-breaker fallback to templates.",
        "React + Phaser.js + Zustand + TanStack Query + Tailwind v4 frontend with shared Zod → Pydantic schemas.",
        "Full CI pipeline: ruff, black, mypy --strict, pytest, Biome, and Vitest.",
      ],
    },
    ru: {
      summary: "Интерактивный веб-симулятор автономных ИИ-агентов с real-time WebSocket-синхронизацией и локальной LLM.",
      bullets: [
        "Бэкенд на FastAPI + WebSockets + SQLAlchemy (SQLite / PostgreSQL) и Ollama API с circuit breaker.",
        "Фронтенд на React + Phaser.js + Zustand + TanStack Query + Tailwind v4 и общими схемами Zod → Pydantic.",
        "CI-пайплайн: ruff, black, mypy --strict, pytest, Biome и Vitest.",
      ],
    },
  },
  forge: {
    art: "",
    meta: "GO · COMPILER BACKEND · 20K+ LOC",
    title: "Aevix-Forge",
    stack: ["Go", "Custom IR", "Codegen", "Tests"],
    links: [{ label: "Open on GitHub →", url: "https://github.com/AevixLang/Aevix-Forge", primary: true }],
    en: {
      summary: "Experimental native compiler backend for Aevix written in Go (20,000+ LOC, 260+ commits).",
      bullets: [
        "Lowers verified Aevix AST into a custom IR with optimization passes and native target codegen.",
        "Built to benchmark custom compilation pipelines against the stable LLVM backend.",
      ],
    },
    ru: {
      summary: "Экспериментальный нативный бэкенд компилятора Aevix на Go (20 000+ строк, 260+ коммитов).",
      bullets: [
        "Понижает проверенный AST в собственный IR, выполняет проходы оптимизации и генерацию нативного кода.",
        "Разработан для сравнения собственного конвейера со стабильным LLVM-бэкендом.",
      ],
    },
  },
  codeflow: {
    art: "",
    meta: "PYTHON 3.10+ · OPEN SOURCE · v1.4.1",
    title: "CodeFlow",
    stack: ["Python 3.10+", "CLI", "Plugins", "Pytest", "CI"],
    links: [{ label: "Open on GitHub →", url: "https://github.com/OsmanMuspaev/CodeFlow", primary: true }],
    en: {
      summary: "Resumable multi-step development workflow CLI and diagnostics toolkit for AI coding agents.",
      bullets: [
        "Plugin architecture, run diagnostics, automated pytest suite, CI, and bilingual EN/RU docs.",
      ],
    },
    ru: {
      summary: "Возобновляемый Python CLI для многошаговых рабочих процессов разработки с ИИ-агентами.",
      bullets: [
        "Плагинная система, диагностика запусков, автотесты, CI и двуязычная EN/RU документация.",
      ],
    },
  },
  zenit: {
    art: "assets/zenit.jpg",
    meta: "SWIFTUI · iOS 18+ & macOS 15+",
    title: "Zenit",
    stack: ["Swift (19k+ LOC)", "SwiftUI", "SwiftData", "CryptoKit", "HealthKit", "XcodeGen"],
    links: [{ label: "Open on GitHub →", url: "https://github.com/OsmanMuspaev/Zenit", primary: true }],
    en: {
      summary: "Native cross-platform personal planner (tasks, budget, workouts, health) with E2E encryption and GitHub / Yandex Disk sync.",
      bullets: [
        "AES-256-GCM / ChaCha20-Poly1305 encryption, Keychain, BIP-39 24-word recovery, QR key transfer, and Face ID / Touch ID.",
        "LWW conflict-resolving sync without iCloud dependency + Swift Testing suite.",
      ],
    },
    ru: {
      summary: "Нативный кросс-платформенный планировщик (задачи, бюджет, спорт, здоровье) со сквозным шифрованием.",
      bullets: [
        "AES-256-GCM / ChaCha20-Poly1305, Keychain, фраза восстановления BIP-39, перенос ключа по QR, Face ID / Touch ID.",
        "LWW-синхронизация через GitHub и Яндекс.Диск без iCloud + тесты Swift Testing.",
      ],
    },
  },
  netguard: {
    art: "",
    meta: "macOS · SWIFT · NETWORK EXTENSION",
    title: "NetGuard",
    stack: ["Swift (8.5k+ LOC)", "SwiftUI", "Network Extension", "SwiftPM", "CI"],
    links: [{ label: "Open on GitHub →", url: "https://github.com/OsmanMuspaev/NetGuard", primary: true }],
    en: {
      summary: "Per-application fail-closed network policy manager for macOS with leak protection and proxy engine.",
      bullets: [
        "Modular NetGuardKit SwiftPM core: IPv6 leak blocking, interface epoch validation, HTTP CONNECT & SOCKS5 proxy.",
        "28 unit, security, and loopback integration tests passing in CI; native SwiftUI dashboard with instant EN/RU switcher.",
      ],
    },
    ru: {
      summary: "Fail-closed менеджер сетевых политик уровня приложений для macOS.",
      bullets: [
        "Модульное ядро NetGuardKit: блокировка IPv6-утечек, проверка эпохи интерфейсов, прокси HTTP CONNECT и SOCKS5.",
        "28 юнит/security/интеграционных тестов в CI, дашборд SwiftUI и мгновенное переключение EN/RU.",
      ],
    },
  },
};

let lang = localStorage.getItem("osman_site_lang") || "en";

function setLang(next, animate = false) {
  if (!animate || next === lang) {
    applyLangText(next);
    return;
  }
  if (typeof document.startViewTransition === "function") {
    document.documentElement.classList.remove("vt-theme");
    document.documentElement.classList.add("vt-lang");
    const vt = document.startViewTransition(() => applyLangText(next));
    vt.finished.finally(() => document.documentElement.classList.remove("vt-lang"));
  } else {
    applyLangText(next);
  }
}

function applyLangText(next) {
  lang = next;
  localStorage.setItem("osman_site_lang", lang);
  document.documentElement.lang = lang;
  const btn = document.getElementById("lang-toggle");
  if (btn) btn.textContent = lang === "en" ? "RU" : "EN";

  const d = DICT[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    if (!d[k]) return;
    if (k === "heroTitle") el.innerHTML = d[k];
    else el.textContent = d[k];
  });
}

/* Subtle Drifting Starfield Canvas */
function initStarfield() {
  const canvas = document.getElementById("starfield");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0;
  const stars = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < 65; i++) {
    stars.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.15 + 0.35,
      vy: -(Math.random() * 0.14 + 0.04),
      phase: Math.random() * Math.PI * 2,
    });
  }

  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      s.y += s.vy;
      s.phase += 0.015;
      if (s.y < -4) {
        s.y = h + 4;
        s.x = Math.random() * w;
      }
      const alpha = 0.12 + (Math.sin(s.phase) + 1) * 0.16;
      ctx.fillStyle = `rgba(210, 226, 255, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  tick();
}

/* Spring-interpolated 3D Card Tilt + Specular Border Tracking */
function initCards3D() {
  document.querySelectorAll(".project-card").forEach((card) => {
    let rx = 0, ry = 0, trx = 0, try_ = 0, hovering = false;

    function animate() {
      rx += (trx - rx) * 0.12;
      ry += (try_ - ry) * 0.12;
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(${hovering ? -3 : 0}px)`;
      if (hovering || Math.abs(rx) > 0.03 || Math.abs(ry) > 0.03) {
        requestAnimationFrame(animate);
      } else {
        card.style.transform = "";
      }
    }

    card.addEventListener("mouseenter", () => {
      hovering = true;
      requestAnimationFrame(animate);
    });

    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      trx = ((y / r.height) - 0.5) * -5.5;
      try_ = ((x / r.width) - 0.5) * 5.5;
    });

    card.addEventListener("mouseleave", () => {
      hovering = false;
      trx = 0;
      try_ = 0;
    });
  });
}

/* Subtle Magnetic Pull on Primary Buttons */
function initMagneticButtons() {
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) * 0.16;
      const dy = (e.clientY - r.top - r.height / 2) * 0.22;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}

/* Smooth Parallax on Eclipse Hero */
function initEclipseParallax() {
  const wrap = document.getElementById("eclipse-wrap");
  if (!wrap) return;
  let tx = 0, ty = 0, cx = 0, cy = 0;
  window.addEventListener("mousemove", (e) => {
    tx = (e.clientX / window.innerWidth - 0.5) * -22;
    ty = (e.clientY / window.innerHeight - 0.5) * -14;
  });
  function loop() {
    cx += (tx - cx) * 0.05;
    cy += (ty - cy) * 0.05;
    wrap.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
    requestAnimationFrame(loop);
  }
  loop();
}

/* Case Study Modal */
function initModal() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");
  const artWrap = document.getElementById("modal-art-wrap");
  const artImg = document.getElementById("modal-art");
  const metaEl = document.getElementById("modal-meta");
  const titleEl = document.getElementById("modal-title");
  const summaryEl = document.getElementById("modal-summary");
  const bulletsEl = document.getElementById("modal-bullets");
  const stackEl = document.getElementById("modal-stack");
  const linksEl = document.getElementById("modal-links");

  function openProject(key) {
    const p = CASE_STUDIES[key];
    if (!p) return;
    const loc = p[lang];
    if (p.art) {
      artImg.src = p.art;
      artWrap.classList.remove("hidden");
    } else {
      artWrap.classList.add("hidden");
    }
    metaEl.textContent = p.meta;
    titleEl.textContent = p.title;
    summaryEl.textContent = loc.summary;
    bulletsEl.innerHTML = loc.bullets.map((b) => `<li>${b}</li>`).join("");
    stackEl.innerHTML = p.stack.map((s) => `<span class="modal-pill">${s}</span>`).join("");
    linksEl.innerHTML = p.links
      .map((l) => `<a href="${l.url}" target="_blank" rel="noopener" class="btn ${l.primary ? "btn-white" : "btn-dark"}">${l.label}</a>`)
      .join("");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-project]").forEach((el) => {
    el.addEventListener("click", () => openProject(el.dataset.project));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProject(el.dataset.project);
      }
    });
  });

  closeBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

/* Scroll Reveal & Progress Bar */
function initScrollEffects() {
  const bar = document.getElementById("scroll-progress");
  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (bar) bar.style.width = `${pct.toFixed(1)}%`;
  }, { passive: true });

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal-scroll").forEach((el) => obs.observe(el));
}

function setTheme(theme, event = null) {
  const safeTheme = theme === "sakura" ? "sakura" : "eclipse";
  const apply = () => {
    document.documentElement.dataset.theme = safeTheme;
    localStorage.setItem("osman_site_theme", safeTheme);
    document.querySelectorAll(".theme-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.themeSet === safeTheme);
    });
  };

  if (event && typeof document.startViewTransition === "function" && document.documentElement.dataset.theme !== safeTheme) {
    const x = event.clientX || window.innerWidth / 2;
    const y = event.clientY || 0;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    document.documentElement.style.setProperty("--vt-x", `${x}px`);
    document.documentElement.style.setProperty("--vt-y", `${y}px`);
    document.documentElement.style.setProperty("--vt-r", `${r}px`);
    document.documentElement.classList.remove("vt-lang");
    document.documentElement.classList.add("vt-theme");
    const vt = document.startViewTransition(apply);
    vt.finished.finally(() => document.documentElement.classList.remove("vt-theme"));
  } else if (event) {
    document.documentElement.classList.add("theme-transitioning");
    apply();
    setTimeout(() => document.documentElement.classList.remove("theme-transitioning"), 450);
  } else {
    apply();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setTheme(localStorage.getItem("osman_site_theme") || "eclipse");
  document.querySelectorAll(".theme-btn").forEach((b) => {
    b.addEventListener("click", (e) => setTheme(b.dataset.themeSet, e));
  });

  setLang(lang, false);
  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    setLang(lang === "en" ? "ru" : "en", true);
  });
  initStarfield();
  initCards3D();
  initMagneticButtons();
  initEclipseParallax();
  initModal();
  initScrollEffects();
});
