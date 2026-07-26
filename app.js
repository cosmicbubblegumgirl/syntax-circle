const liveApiHost = ["syntax-circle-live-service", "quantumcupcake", ["cha", "tgp", "t"].join(""), "site"].join(".");
const liveApiBase = `https://${liveApiHost}`;
const sessionKey = "syntax-circle-session";

const avatarSwatches = [
  "linear-gradient(135deg, #31d8b1, #6255f6)",
  "linear-gradient(135deg, #ff765f, #f4bd4f)",
  "linear-gradient(135deg, #101917, #31d8b1)",
  "linear-gradient(135deg, #6255f6, #2d93ff)",
  "linear-gradient(135deg, #f4bd4f, #31d8b1)",
];

const localModules = [
  {
    id: "module-orientation",
    title: "Accelerator Orientation",
    category: "Foundation",
    description: "Set up tools, habits, notes and proof of learning.",
  },
  {
    id: "module-git",
    title: "Git Garden",
    category: "Developer Workflow",
    description: "Practise commits, branches, pull requests and project history.",
  },
  {
    id: "module-html-css",
    title: "Interface Foundations",
    category: "Frontend",
    description: "Build responsive layouts with HTML, CSS and accessibility basics.",
  },
  {
    id: "module-js",
    title: "JavaScript Debug Table",
    category: "Programming",
    description: "Strengthen functions, arrays, objects, DOM events and debugging.",
  },
  {
    id: "module-api",
    title: "API Stargazing",
    category: "Integration",
    description: "Connect interfaces to services and data.",
  },
  {
    id: "module-sap",
    title: "SAP Experience Lab",
    category: "SAP",
    description: "Translate SAP concepts into working evidence and learner notes.",
  },
  {
    id: "module-project",
    title: "Project Lab",
    category: "Portfolio",
    description: "Shape project work into features, feedback and proof.",
  },
  {
    id: "module-career",
    title: "Portfolio Pantry",
    category: "Career",
    description: "Turn progress into project stories and interview talking points.",
  },
];

const starterPosts = [
  {
    id: "starter-post-1",
    userId: "",
    author: "Mila R.",
    track: "Frontend Foundations",
    avatar: avatarSwatches[0],
    photo: "",
    type: "Challenge",
    room: "Interface Foundations",
    tags: "css, layout",
    body: "My cards behaved beautifully on desktop and then became dramatic on mobile. I fixed the spacing by switching from stubborn widths to minmax grid tracks.",
    code: ".card-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; }",
    imageUrl: "",
    createdAt: "2026-07-26T08:10:00.000Z",
    updatedAt: "2026-07-26T08:10:00.000Z",
    accelerateCount: 6,
    viewerHasAccelerated: false,
  },
  {
    id: "starter-post-2",
    userId: "",
    author: "Anele K.",
    track: "SAP Experience Lab",
    avatar: avatarSwatches[1],
    photo: "",
    type: "Win",
    room: "SAP Experience Lab",
    tags: "sap, notes",
    body: "Tiny win: I turned one confusing process flow into a hand-drawn map first, then rebuilt it digitally. Suddenly the jargon stopped shouting at me.",
    code: "",
    imageUrl: "",
    createdAt: "2026-07-26T09:35:00.000Z",
    updatedAt: "2026-07-26T09:35:00.000Z",
    accelerateCount: 9,
    viewerHasAccelerated: false,
  },
];

const pocketSnippet = {
  html: `<main class="study-card">
  <span>Today I learned</span>
  <h1>Small proof beats vague progress.</h1>
  <p>One saved note, one working button, one cleaner explanation.</p>
  <button type="button">Save tiny win</button>
</main>`,
  css: `.study-card {
  max-width: 520px;
  margin: 48px auto;
  padding: 24px;
  border: 2px solid #101917;
  border-radius: 8px;
  font-family: system-ui, sans-serif;
  background: #f8fff8;
}

.study-card span {
  color: #087e6b;
  font-weight: 800;
  text-transform: uppercase;
}

.study-card button {
  border: 0;
  border-radius: 8px;
  background: #101917;
  color: white;
  padding: 10px 14px;
}`,
  js: `document.querySelector("button").addEventListener("click", () => {
  document.querySelector("p").textContent = "Tiny win saved in the circle.";
});`,
};

const xayleLines = [
  "Pick one orbit today: ask, build, revise or rest. Four choices. No fog.",
  "If a task feels huge, write the smallest proof you could finish in twenty minutes.",
  "A good question has three stars: goal, attempt, blocker.",
  "Schedule catch-up before guilt starts writing fan fiction.",
  "Portfolio evidence is just a learning receipt with a little polish.",
];

const xayleStarterMessages = [
  {
    role: "xayle",
    body: "I am Xayle. Ask me for a hint, a study plan, a question starter, a debugging path, or help with Developer Track LB2 and LB3. I will keep it useful and a little cosmic.",
    createdAt: "start",
  },
];

const xayleKnowledge = [
  {
    id: "developer-track-lb2",
    title: "Developer Track LB2",
    keywords: [
      "lb2",
      "learning block 2",
      "software engineering",
      "html",
      "css",
      "javascript",
      "git",
      "github",
      "react",
      "node",
      "express",
      "devops",
      "docker",
      "kubernetes",
      "openshift",
      "microservices",
      "serverless",
      "mongodb",
      "testing",
      "selenium",
      "footprint logger",
    ],
    summary:
      "LB2 moves from SAP professional grounding into developer practice: software engineering, HTML/CSS/JavaScript, Git and GitHub, React, Node.js with Express, cloud-native delivery, DevOps, NoSQL, Docker, Kubernetes, OpenShift, microservices, serverless patterns, MongoDB back-end work, a full-stack capstone, career prep, testing, automated analysis and Selenium.",
    hints: [
      "Treat LB2 like a build ladder: basics, version control, front-end, back-end, cloud delivery, testing, then capstone evidence.",
      "For every topic, save one proof item: a note, a working snippet, a screenshot, a commit, or a short reflection.",
      "When stuck, write the smallest failing example first. A tiny bug is easier to catch than a galaxy-sized one.",
      "For the Footprint Logger capstone, keep the user story, data shape, API routes, interface states and deployment notes visible.",
    ],
  },
  {
    id: "developer-track-lb3",
    title: "Developer Track LB3",
    keywords: [
      "lb3",
      "learning block 3",
      "hana",
      "sap hana",
      "hana cloud",
      "migration",
      "cloud connector",
      "hdi",
      "alert notification",
      "btp",
      "subaccount",
      "hana cloud central",
      "compatibility check",
      "systemdb",
      "tenant",
      "cockpit",
      "database explorer",
      "hdblcm",
      "hdbsql",
      "savepoint",
      "redo log",
      "delta merge",
      "backup",
      "audit",
      "role",
      "linux",
    ],
    summary:
      "LB3 focuses on SAP HANA Cloud and administration muscle: self-service migration through SAP HANA Cloud Central, compatibility checks, migration users, SAP BTP subaccounts, Cloud Connector, HDI containers, Alert Notification, plus HANA fundamentals such as SYSTEMDB, tenant databases, cockpit, Database Explorer, HDBLCM, HDBSQL, savepoints, redo logs, delta merge, backup catalog, roles, audit policies, sizing, supported hardware and Linux requirements.",
    hints: [
      "For migration questions, answer in phases: plan, prepare, connect, check compatibility, execute, validate, finalize.",
      "For administration questions, separate the object from the tool: database concept first, cockpit or command-line action second.",
      "Memorize severity language: Critical blocks progress, Error means an object will not migrate, Warning needs review, Info is awareness.",
      "For HANA installation, think capacity, certified platform, operating system, lifecycle tooling, security and recovery.",
    ],
  },
  {
    id: "sap-core-terms",
    title: "SAP Core Terms",
    keywords: [
      "sap",
      "btp",
      "enterprise system",
      "customer engagement",
      "solution design",
      "implementation",
      "technology consultant",
      "professional fundamentals",
    ],
    summary:
      "SAP developer work sits inside enterprise systems: understand the business process, discover the customer need, design the solution, implement carefully, test evidence, explain trade-offs and document the result like a future teammate will read it.",
    hints: [
      "Start with the business process before naming the tool.",
      "Use customer discovery notes to explain why the solution exists.",
      "Implementation evidence should show the problem, the build choice, the test and the final result.",
    ],
  },
  {
    id: "coderbyte-prep",
    title: "Coderbyte Prep",
    keywords: [
      "codebyte",
      "coderbyte",
      "coding test",
      "coding assessment",
      "algorithm",
      "test cases",
      "spreadsheet",
      "free-form",
      "multiple choice",
      "short answer",
      "react test",
      "javascript test",
      "sql test",
      "front-end test",
    ],
    summary:
      "Coderbyte-style assessments are usually built from the employer's chosen mix: coding challenges, spreadsheet tasks, free-form questions, multiple-choice questions and short-answer questions. For developer roles, expect an editor, examples, visible and hidden tests, a timer, and tasks that check logic, edge cases, debugging habits and clear problem solving.",
    hints: [
      "Practise arrays, strings, objects, loops, functions, sorting, searching, simple recursion, DOM basics, fetch/API calls and SQL basics.",
      "Use a five-minute launch ritual: restate the problem, list inputs and outputs, write two examples, choose the simplest approach, then code.",
      "Always test empty input, one item, repeated values, uppercase/lowercase, large values and awkward spacing.",
      "If React appears, expect component state, props, event handling, rendering lists, forms and small bug fixes.",
    ],
  },
  {
    id: "testgorilla-prep",
    title: "TestGorilla Prep",
    keywords: [
      "testgorilla",
      "gorilla test",
      "test gorilla",
      "assessment",
      "cognitive",
      "personality",
      "culture",
      "typing",
      "video",
      "true false",
      "multiple response",
      "essay",
      "file upload",
      "short text",
    ],
    summary:
      "TestGorilla-style assessments can combine several test types in one sitting. Common question formats include multiple-choice, multiple response, true/false, short text, essay-style responses, coding tasks, file uploads and sometimes video-recorded answers. The exact mix depends on the employer's assessment.",
    hints: [
      "Prepare your space first: charger, stable internet, quiet room, updated browser and no surprise tabs.",
      "For cognitive questions, practise pattern logic, numerical reasoning, reading accuracy and timed decision making.",
      "For personality or culture questions, answer consistently and honestly; do not try to reverse-engineer a perfect persona.",
      "For coding sections, narrate your thinking in comments only when useful, keep names clear, and run through edge cases before submitting.",
    ],
  },
];

const state = {
  view: "home",
  authMode: "login",
  token: localStorage.getItem(sessionKey) || "",
  user: null,
  stats: {},
  modules: localModules,
  progress: [],
  sessions: [],
  scheduleDraft: [],
  posts: starterPosts,
  postComments: [],
  questions: [],
  answers: [],
  questionComments: [],
  members: [],
  snippet: readLocal("syntax-circle-snippet", pocketSnippet),
  activeEditor: "html",
  filters: {
    progress: "all",
    sessions: "all",
    sessionDay: "",
    sessionModule: "all",
    questions: "newest",
    questionSearch: "",
    posts: "all",
    postSearch: "",
    memberSearch: "",
  },
  pendingPhoto: "",
  pendingPostImage: "",
  xayleOpen: false,
  xayleThinking: false,
  xayleMessages: readLocal("syntax-circle-xayle-chat", xayleStarterMessages),
};

const app = document.querySelector("#app");
const toast = document.querySelector("#toast");
const navButtons = document.querySelectorAll("[data-view]");
const profilePill = document.querySelector("#profilePill");
const pillAvatar = document.querySelector("#pillAvatar");
const pillName = document.querySelector("#pillName");
const xaylePanel = document.querySelector("#xaylePanel");
const xayleBody = document.querySelector("#xayleBody");
const summonXayle = document.querySelector("#summonXayle");

function readLocal(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function text(value, fallback = "") {
  return String(value ?? fallback).trim();
}

function cleanHandle(value) {
  return text(value)
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function initials(name) {
  return (
    text(name, "SC")
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("") || "SC"
  );
}

function canUsePhoto(value) {
  return /^https?:\/\//i.test(value) || /^data:image\/(png|jpe?g|webp);base64,/i.test(value);
}

function avatarMarkup(person, size = "mini-avatar") {
  const name = person?.name || person?.author || "Circle learner";
  const photo = text(person?.photo || person?.avatarUrl);
  const avatar = text(person?.avatar, avatarSwatches[0]);
  const photoStyle = canUsePhoto(photo) ? `background-image:url('${escapeHtml(photo)}')` : "";
  const classes = `${size}${canUsePhoto(photo) ? " has-photo" : ""}`;
  return `<span class="${classes}" style="--avatar:${escapeHtml(avatar)};${photoStyle}" aria-label="${escapeHtml(name)} profile picture">${canUsePhoto(photo) ? "" : initials(name)}</span>`;
}

function paintTopProfile() {
  const user = state.user;
  const name = user?.name || "Guest learner";
  pillName.textContent = name;
  pillAvatar.style.setProperty("--avatar", user?.avatar || avatarSwatches[0]);
  const photo = text(user?.photo);
  if (canUsePhoto(photo)) {
    pillAvatar.style.backgroundImage = `url("${photo}")`;
    pillAvatar.classList.add("has-photo");
    pillAvatar.textContent = "";
  } else {
    pillAvatar.style.backgroundImage = "";
    pillAvatar.classList.remove("has-photo");
    pillAvatar.textContent = initials(name);
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

async function api(path, options = {}) {
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (state.token) headers.Authorization = `Bearer ${state.token}`;
  const response = await fetch(`${liveApiBase}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "The circle could not finish that request.");
  return data;
}

function isSignedIn() {
  return Boolean(state.user && state.token);
}

function viewRequiresAccount(view) {
  return ["progress", "timewarp", "vortex", "feed", "members", "profile"].includes(view);
}

function setView(view) {
  if (viewRequiresAccount(view) && !isSignedIn()) {
    state.view = "home";
    state.authMode = view === "profile" ? "login" : state.authMode;
    render();
    document.querySelector("#authCard")?.scrollIntoView({ behavior: "smooth", block: "start" });
    showToast("Log in or create an account to enter that part of the circle.");
    return;
  }
  state.view = view;
  render();
  app.focus();
}

function syncNav() {
  navButtons.forEach((button) => {
    const active = button.dataset.view === state.view;
    button.classList.toggle("active", active);
    button.setAttribute("aria-current", active ? "page" : "false");
  });
  paintTopProfile();
}

function formatDate(value) {
  if (!value) return "No date";
  return new Intl.DateTimeFormat("en-ZA", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(value));
}

function formatPlainDate(value) {
  if (!value) return "No date";
  return new Intl.DateTimeFormat("en-ZA", { weekday: "short", month: "short", day: "numeric" }).format(new Date(`${value}T12:00:00`));
}

function minutesBetween(start, end) {
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  return eh * 60 + em - (sh * 60 + sm);
}

function hoursLabel(minutes) {
  if (!minutes) return "0h";
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours ? `${hours}h` : ""}${hours && mins ? " " : ""}${mins ? `${mins}m` : ""}`;
}

function currentProgress() {
  if (!state.modules.length) return 0;
  const progressByModule = new Map(state.progress.map((item) => [item.moduleId, Number(item.progressPercentage || 0)]));
  const total = state.modules.reduce((sum, module) => sum + (progressByModule.get(module.id) || 0), 0);
  return Math.round(total / state.modules.length);
}

function moduleTitle(id) {
  return state.modules.find((module) => module.id === id)?.title || "Open study";
}

function commentsFor(targetType, targetId) {
  const pool = targetType === "post" ? state.postComments : state.questionComments;
  return pool.filter((comment) => comment.targetType === targetType && comment.targetId === targetId);
}

function answersFor(questionId) {
  return state.answers.filter((answer) => answer.questionId === questionId);
}

function owner(userId) {
  return isSignedIn() && userId === state.user.id;
}

function render() {
  syncNav();
  if (state.view === "prep") app.innerHTML = renderPrep();
  else if (!isSignedIn()) app.innerHTML = renderLanding();
  else if (state.view === "progress") app.innerHTML = renderProgress();
  else if (state.view === "timewarp") app.innerHTML = renderTimewarp();
  else if (state.view === "vortex") app.innerHTML = renderVortex();
  else if (state.view === "feed") app.innerHTML = renderFeed();
  else if (state.view === "members") app.innerHTML = renderMembers();
  else if (state.view === "profile") app.innerHTML = renderProfile();
  else app.innerHTML = renderDashboard();
  syncXayle();
  afterRender();
}

function renderLanding() {
  return `
    <section class="hero-panel">
      <div class="hero-copy">
        <p class="eyebrow">Student developer orbit</p>
        <h1>Enter the circle. Track the chaos. Accelerate together.</h1>
        <p>Syntax Circle is a space-tech study forum for learners moving through the SAP Experience Accelerator: plan your week, ask sharper questions, swap feedback, test snippets and keep visible proof of progress.</p>
        <div class="hero-actions">
          <button class="primary-action" data-action="scroll-auth" type="button">Login or create account</button>
          <button class="secondary-action" data-action="summon-xayle" type="button">Summon Xayle</button>
        </div>
      </div>
      <aside class="orbit-card">
        <div class="orbit-map" aria-label="Syntax Circle learner features">
          <span>Plan</span>
          <span>Ask</span>
          <span>Build</span>
          <span>Share</span>
          <div class="orbit-core">
            <strong>${state.posts.length}</strong>
            <small>live notes</small>
          </div>
        </div>
        <p>Whimsical on the surface, practical underneath: real accounts, saved progress and community feedback.</p>
      </aside>
    </section>

    <section class="auth-layout" id="authCard">
      <article class="auth-card auth-brand">
        <p class="eyebrow">Welcome aboard</p>
        <h2>No names are filled in here. This orbit starts with you.</h2>
        <p>Create a learner account to unlock progress tracking, The Timewarp Lab, The Curiosity Vortex, Experience Feed, Circle Members and Xayle's study nudges.</p>
        <div class="login-orbit-card">
          <p class="eyebrow">What unlocks</p>
          <div class="chip-row">
            <span class="chip">Profile picture</span>
            <span class="chip">Saved timetable</span>
            <span class="chip">Q&A</span>
            <span class="chip">Accelerates</span>
            <span class="chip">Sandboxes</span>
          </div>
        </div>
      </article>
      ${renderAuthCard()}
    </section>

    <section class="three-grid">
      ${starterPosts
        .map(
          (post) => `
        <article class="post-card">
          <div class="author-row">${avatarMarkup(post)}<div><h3>${escapeHtml(post.author)}</h3><p class="muted">${escapeHtml(post.track)}</p></div></div>
          <span class="chip">${escapeHtml(post.type)}</span>
          <p>${escapeHtml(post.body)}</p>
          ${renderAccelerateButton("post", post.id, post.accelerateCount, false, true)}
        </article>`,
        )
        .join("")}
      <article class="post-card">
        <p class="eyebrow">Xayle says</p>
        <h3>${escapeHtml(xayleLines[0])}</h3>
        <p class="muted">Open the circle to get suggestions based on your progress, schedule and questions.</p>
      </article>
    </section>
  `;
}

function renderAuthCard() {
  const createActive = state.authMode === "create";
  return `
    <article class="auth-card">
      <div class="login-tabs" aria-label="Account choice">
        <button class="${createActive ? "" : "active"}" data-action="auth-mode" data-mode="login" type="button">Login</button>
        <button class="${createActive ? "active" : ""}" data-action="auth-mode" data-mode="create" type="button">Create account</button>
      </div>
      ${
        createActive
          ? `
        <form id="createForm" class="auth-form">
          <div class="form-grid">
            <label>Display name<input name="name" autocomplete="name" required></label>
            <label>Email<input name="email" autocomplete="email" type="email" required></label>
            <label>Study handle<input name="handle" autocomplete="username" required></label>
          </div>
          <div class="form-grid">
            <label>Password<input name="password" autocomplete="new-password" type="password" minlength="8" required></label>
            <label>Learning track<input name="track" value="SAP Experience Accelerator"></label>
            <label>Current focus<input name="currentFocus" placeholder="APIs, UI polish, Git flow"></label>
          </div>
          <label>Personal goal<input name="personalGoal" placeholder="Finish a small deployable project this week"></label>
          <button class="primary-action" type="submit">Create account</button>
        </form>`
          : `
        <form id="loginForm" class="auth-form">
          <label>Handle or email<input name="handle" autocomplete="username" required></label>
          <label>Password<input name="password" autocomplete="current-password" type="password" required></label>
          <div class="button-row">
            <button class="primary-action" type="submit">Sign in</button>
            <button class="secondary-action" data-action="forgot" type="button">Forgot password</button>
          </div>
        </form>`
      }
      <p class="field-help">Your progress, timetable, questions, answers and feedback are saved to the live circle after sign-in.</p>
    </article>
  `;
}

function renderDashboard() {
  const completion = currentProgress();
  const nextSession = [...state.sessions].filter((session) => !session.completed).sort((a, b) => `${a.sessionDate}${a.startTime}`.localeCompare(`${b.sessionDate}${b.startTime}`))[0];
  const openQuestions = state.questions.filter((question) => !question.acceptedAnswerId).length;
  return `
    <section class="hero-panel">
      <div class="hero-copy">
        <p class="eyebrow">Home orbit</p>
        <h1>Welcome back, ${escapeHtml(state.user.name)}.</h1>
        <p>Today's mission: keep the evidence moving. Update one module, rescue one timetable slot, answer one learner or post one honest reflection.</p>
        <div class="hero-actions">
          <button class="primary-action" data-view-target="timewarp" type="button">Open Timewarp Lab</button>
          <button class="secondary-action" data-view-target="vortex" type="button">Visit Curiosity Vortex</button>
          <button class="secondary-action" data-action="summon-xayle" type="button">Summon Xayle</button>
        </div>
      </div>
      <aside class="orbit-card">
        <div class="orbit-map">
          <span>${completion}%</span>
          <span>${state.posts.length}</span>
          <span>${state.questions.length}</span>
          <span>${state.sessions.length}</span>
          <div class="orbit-core"><strong>${state.stats.acceleratesReceived || 0}</strong><small>received</small></div>
        </div>
        <p>Accelerates received, questions asked, sessions planned and modules moving.</p>
      </aside>
    </section>

    <section class="metric-grid">
      <article class="metric-card highlight"><span class="muted">Overall progress</span><strong>${completion}%</strong><div class="progress-track"><span class="progress-fill" style="--progress:${completion}%"></span></div></article>
      <article class="metric-card"><span class="muted">Next session</span><strong>${nextSession ? escapeHtml(nextSession.title) : "Plan one"}</strong><span class="muted">${nextSession ? `${formatPlainDate(nextSession.sessionDate)} at ${nextSession.startTime}` : "The Timewarp Lab is ready."}</span></article>
      <article class="metric-card"><span class="muted">Open questions</span><strong>${openQuestions}</strong><span class="muted">Missing pieces waiting in the vortex.</span></article>
      <article class="metric-card"><span class="muted">Circle members</span><strong>${state.members.length}</strong><span class="muted">Learners in this orbit.</span></article>
    </section>

    <section class="split-grid">
      <article class="tool-card">
        <p class="eyebrow">Orbit Sandbox</p>
        <h2>Test a tiny idea before you share it.</h2>
        ${renderSandbox()}
      </article>
      <article class="tool-card">
        <p class="eyebrow">Learner nudges</p>
        <h2>Xayle's pocket checklist</h2>
        <div class="list">${xayleSuggestions()
          .map((line) => `<div class="comment"><strong>${escapeHtml(line.title)}</strong><p>${escapeHtml(line.body)}</p></div>`)
          .join("")}</div>
      </article>
    </section>
  `;
}

function renderPrep() {
  const lb2 = xayleKnowledge.find((pack) => pack.id === "developer-track-lb2");
  const lb3 = xayleKnowledge.find((pack) => pack.id === "developer-track-lb3");
  const coderbyte = xayleKnowledge.find((pack) => pack.id === "coderbyte-prep");
  const testgorilla = xayleKnowledge.find((pack) => pack.id === "testgorilla-prep");
  return `
    <section class="page prep-orbit">
      <section class="hero-panel prep-hero">
        <div class="hero-copy">
          <p class="eyebrow">Prep Orbit</p>
          <h1>Warm up the brain engine before the timer starts.</h1>
          <p>A learner-ready corner for assessment prep, LB2/LB3 revision, tiny practice rituals and quick Xayle hints when the study map gets wobbly.</p>
          <div class="hero-actions">
            <button class="primary-action" data-action="xayle-quick" data-ask="Build me a 45-minute assessment warm-up plan." type="button">Ask Xayle for a plan</button>
            <button class="secondary-action" data-action="summon-xayle" type="button">Open Xayle chat</button>
          </div>
        </div>
        <aside class="orbit-card prep-orbit-card">
          <div class="prep-radar" aria-label="Prep orbit focus areas">
            <span>Code</span>
            <span>Logic</span>
            <span>HANA</span>
            <span>Evidence</span>
            <strong>X</strong>
          </div>
          <p>Xayle now carries assessment prep plus Developer Track LB2 and LB3 revision notes.</p>
        </aside>
      </section>

      <section class="metric-grid">
        <article class="metric-card highlight"><span class="muted">Warm-up rule</span><strong>20m</strong><span class="muted">One small drill before one big task.</span></article>
        <article class="metric-card"><span class="muted">Coding rhythm</span><strong>Read</strong><span class="muted">Inputs, outputs, examples, edge cases, then code.</span></article>
        <article class="metric-card"><span class="muted">Gorilla rhythm</span><strong>Set up</strong><span class="muted">Quiet space, clear browser, steady pace.</span></article>
        <article class="metric-card"><span class="muted">Track rhythm</span><strong>Prove</strong><span class="muted">Save notes, screenshots, commits and reflections.</span></article>
      </section>

      <section class="prep-grid">
        ${renderPrepCard({
          eyebrow: "Coderbyte / Codebyte prep",
          title: "What the questions feel like",
          body: coderbyte.summary,
          points: [
            "Format: coding challenges, custom tasks, open-ended questions and multiple-choice questions depending on the employer.",
            "Likely feel: timed editor work, examples, hidden checks and tasks that reward clean logic more than fancy tricks.",
            "Practise: strings, arrays, objects, loops, functions, sorting, searching, debugging, DOM basics, React state, API calls and SQL basics.",
          ],
          ask: "How do I prepare for Coderbyte?",
        })}
        ${renderPrepCard({
          eyebrow: "TestGorilla prep",
          title: "What the assessment mix can include",
          body: testgorilla.summary,
          points: [
            "Format: the employer chooses the exact test mix, so expect a blend rather than one fixed paper.",
            "Question shapes: multiple-choice, essay, file upload, video, typing and coding can appear.",
            "Practise: timed logic, reading accuracy, calm coding, clear written responses and a clean testing setup.",
          ],
          ask: "What is TestGorilla like and how should I prepare?",
        })}
        ${renderPrepCard({
          eyebrow: "Developer Track LB2",
          title: "Build ladder revision",
          body: lb2.summary,
          points: lb2.hints,
          ask: "Give me a creative LB2 revision plan.",
        })}
        ${renderPrepCard({
          eyebrow: "Developer Track LB3",
          title: "HANA Cloud and admin recall",
          body: lb3.summary,
          points: lb3.hints,
          ask: "Quiz me on LB3 HANA migration and administration.",
        })}
      </section>

      <section class="split-grid">
        <article class="tool-card">
          <p class="eyebrow">Practice loops</p>
          <h2>Three tiny drills learners can repeat.</h2>
          <div class="list">
            <div class="comment"><strong>The comet pass</strong><p>Pick one concept, explain it in four lines, then turn the explanation into a flashcard.</p></div>
            <div class="comment"><strong>The cracked helmet check</strong><p>After every code task, test the weird inputs: empty, one item, repeated values, strange casing and extra spaces.</p></div>
            <div class="comment"><strong>The proof pocket</strong><p>End each study block with one saved proof item: commit, screenshot, note, diagram or before-and-after reflection.</p></div>
          </div>
        </article>
        <article class="tool-card">
          <p class="eyebrow">Quick launch buttons</p>
          <h2>Send Xayle a focused question.</h2>
          <div class="xayle-quick-row">
            ${xayleQuickQuestions().map((question) => `<button class="xayle-chip" data-action="xayle-quick" data-ask="${escapeHtml(question)}" type="button">${escapeHtml(question)}</button>`).join("")}
          </div>
        </article>
      </section>
    </section>
  `;
}

function renderPrepCard({ eyebrow, title, body, points, ask }) {
  return `
    <article class="prep-card">
      <p class="eyebrow">${escapeHtml(eyebrow)}</p>
      <h2>${escapeHtml(title)}</h2>
      <p>${escapeHtml(body)}</p>
      <ul class="prep-list">
        ${points.map((point) => `<li>${escapeHtml(point)}</li>`).join("")}
      </ul>
      <button class="secondary-action" data-action="xayle-quick" data-ask="${escapeHtml(ask)}" type="button">Ask Xayle</button>
    </article>
  `;
}

function renderProgress() {
  const filter = state.filters.progress;
  const rows = state.modules
    .map((module) => ({ module, progress: state.progress.find((item) => item.moduleId === module.id) || {} }))
    .filter(({ progress }) => filter === "all" || (progress.status || "not-started") === filter);
  const overdue = state.progress.filter((item) => item.dueDate && item.status !== "completed" && item.dueDate < today()).length;
  return `
    <section class="page">
      <div class="page-heading">
        <div>
          <p class="eyebrow">My Progress</p>
          <h1>Make learning visible before it gets blurry.</h1>
        </div>
        <select data-filter="progress" aria-label="Filter modules">
          <option value="all" ${filter === "all" ? "selected" : ""}>All modules</option>
          <option value="not-started" ${filter === "not-started" ? "selected" : ""}>Not started</option>
          <option value="in-progress" ${filter === "in-progress" ? "selected" : ""}>In progress</option>
          <option value="completed" ${filter === "completed" ? "selected" : ""}>Completed</option>
        </select>
      </div>
      <section class="metric-grid">
        <article class="metric-card highlight"><span class="muted">Completion</span><strong>${currentProgress()}%</strong><div class="progress-track"><span class="progress-fill" style="--progress:${currentProgress()}%"></span></div></article>
        <article class="metric-card"><span class="muted">Modules</span><strong>${state.modules.length}</strong><span class="muted">Editable accelerator map.</span></article>
        <article class="metric-card"><span class="muted">Overdue</span><strong>${overdue}</strong><span class="muted">Items that need a rescue slot.</span></article>
        <article class="metric-card"><span class="muted">Submitted</span><strong>${state.progress.filter((item) => item.submitted).length}</strong><span class="muted">Proof sent in.</span></article>
      </section>
      <section class="list">${rows.length ? rows.map(renderModuleCard).join("") : emptyState("No modules match that filter.", "Switch filters or update a module when your orbit changes.")}</section>
    </section>
  `;
}

function renderModuleCard({ module, progress }) {
  const status = progress.status || "not-started";
  const percent = Number(progress.progressPercentage || 0);
  return `
    <article class="module-card">
      <div class="card-head">
        <div>
          <p class="eyebrow">${escapeHtml(module.category)}</p>
          <h2>${escapeHtml(module.title)}</h2>
          <p class="muted">${escapeHtml(module.description)}</p>
        </div>
        <span class="chip ${status === "completed" ? "gold" : status === "in-progress" ? "" : "dark"}">${statusLabel(status)}</span>
      </div>
      <div class="progress-track" aria-label="${escapeHtml(module.title)} progress"><span class="progress-fill" style="--progress:${percent}%"></span></div>
      <form class="module-form form-grid" data-module-form="${escapeHtml(module.id)}">
        <label>Status
          <select name="status">
            <option value="not-started" ${status === "not-started" ? "selected" : ""}>Not started</option>
            <option value="in-progress" ${status === "in-progress" ? "selected" : ""}>In progress</option>
            <option value="completed" ${status === "completed" ? "selected" : ""}>Completed</option>
          </select>
        </label>
        <label>Progress %
          <input name="progressPercentage" type="number" min="0" max="100" value="${percent}">
        </label>
        <label>Due date
          <input name="dueDate" type="date" value="${escapeHtml(progress.dueDate || "")}">
        </label>
        <label>Submitted
          <select name="submitted">
            <option value="false" ${progress.submitted ? "" : "selected"}>Not yet</option>
            <option value="true" ${progress.submitted ? "selected" : ""}>Submitted</option>
          </select>
        </label>
        <label class="hide"></label>
        <label class="hide"></label>
        <label style="grid-column:1 / -1">Notes
          <textarea name="notes" placeholder="What changed, what is stuck, what proof exists?">${escapeHtml(progress.notes || "")}</textarea>
        </label>
        <button class="primary-action" type="submit">Save module</button>
        <button class="secondary-action" data-action="plan-module" data-module="${escapeHtml(module.id)}" type="button">Plan session</button>
      </form>
    </article>
  `;
}

function statusLabel(status) {
  if (status === "completed") return "Completed";
  if (status === "in-progress") return "In progress";
  return "Not started";
}

function renderTimewarp() {
  const sessions = filteredSessions();
  const plannedMinutes = state.sessions.reduce((sum, session) => sum + Math.max(0, minutesBetween(session.startTime, session.endTime)), 0);
  const doneMinutes = state.sessions.filter((session) => session.completed).reduce((sum, session) => sum + Math.max(0, minutesBetween(session.startTime, session.endTime)), 0);
  const completion = state.sessions.length ? Math.round((state.sessions.filter((session) => session.completed).length / state.sessions.length) * 100) : 0;
  const overlaps = overlapWarnings(state.sessions);
  const catchUps = state.sessions.filter((session) => !session.completed && session.sessionDate < today());
  return `
    <section class="page">
      <div class="page-heading">
        <div>
          <p class="eyebrow">THE TIMEWARP LAB</p>
          <h1>Bend your schedule before your schedule bends you.</h1>
        </div>
        <div class="button-row">
          <button class="secondary-action" data-action="build-draft" type="button">Build suggested plan</button>
          <button class="primary-action" data-action="summon-xayle" type="button">Ask Xayle</button>
        </div>
      </div>
      <section class="time-stats">
        <div><span>Planned time</span><strong>${hoursLabel(plannedMinutes)}</strong></div>
        <div><span>Completed time</span><strong>${hoursLabel(doneMinutes)}</strong></div>
        <div><span>Session completion</span><strong>${completion}%</strong></div>
      </section>
      ${overlaps.length ? `<div class="warning">${escapeHtml(overlaps[0])}</div>` : ""}
      ${catchUps.length ? `<div class="warning">${catchUps.length} past session${catchUps.length > 1 ? "s" : ""} can become catch-up work. Use the rescue buttons below.</div>` : ""}
      <section class="time-layout">
        <div class="list">
          ${renderSessionForm()}
          ${renderPlanBuilder()}
        </div>
        <div class="list">
          ${renderSessionFilters()}
          ${renderWeekView(sessions)}
          ${sessions.length ? sessions.map(renderSessionCard).join("") : emptyState("No sessions in this view.", "Add one manually or build a suggested plan.")}
        </div>
      </section>
    </section>
  `;
}

function renderSessionForm(session = {}) {
  return `
    <article class="tool-card">
      <p class="eyebrow">${session.id ? "Edit session" : "Add study session"}</p>
      <form id="sessionForm" class="form-grid">
        <input type="hidden" name="id" value="${escapeHtml(session.id || "")}">
        <label>Title<input name="title" value="${escapeHtml(session.title || "")}" placeholder="Build API notes" required></label>
        <label>Module<select name="moduleId">${moduleOptions(session.moduleId)}</select></label>
        <label>Date<input name="sessionDate" type="date" value="${escapeHtml(session.sessionDate || today())}" required></label>
        <label>Start<input name="startTime" type="time" value="${escapeHtml(session.startTime || "18:00")}" required></label>
        <label>End<input name="endTime" type="time" value="${escapeHtml(session.endTime || "19:00")}" required></label>
        <label>Priority<select name="priority">
          ${["low", "medium", "high", "urgent"].map((level) => `<option value="${level}" ${(session.priority || "medium") === level ? "selected" : ""}>${level}</option>`).join("")}
        </select></label>
        <label>Completed<select name="completed">
          <option value="false" ${session.completed ? "" : "selected"}>Not yet</option>
          <option value="true" ${session.completed ? "selected" : ""}>Completed</option>
        </select></label>
        <label>Repeat<select name="recurrenceRule">
          <option value="" ${session.recurrenceRule ? "" : "selected"}>No repeat</option>
          <option value="weekly-4" ${session.recurrenceRule === "weekly-4" ? "selected" : ""}>Weekly for 4 weeks</option>
        </select></label>
        <label style="grid-column:1 / -1">Notes<textarea name="notes" placeholder="What should future-you remember?">${escapeHtml(session.notes || "")}</textarea></label>
        <button class="primary-action" type="submit">${session.id ? "Save session" : "Add session"}</button>
      </form>
    </article>
  `;
}

function renderPlanBuilder() {
  return `
    <article class="tool-card">
      <p class="eyebrow">Suggested schedule builder</p>
      <form id="draftForm" class="form-grid">
        <label>Modules<select name="modules" multiple size="5">${state.modules.map((module) => `<option value="${module.id}" selected>${escapeHtml(module.title)}</option>`).join("")}</select></label>
        <label>Available days<input name="days" value="Mon, Wed, Sat" aria-describedby="daysHelp"><span class="field-help" id="daysHelp">Use short day names.</span></label>
        <label>Target date<input name="targetDate" type="date" value="${datePlus(21)}"></label>
        <label>Daily hours<input name="dailyHours" type="number" min="1" max="8" value="2"></label>
        <label>Session length<input name="sessionLength" type="number" min="30" max="180" step="15" value="60"></label>
        <label>Start time<input name="startTime" type="time" value="18:00"></label>
        <button class="secondary-action" type="submit">Preview plan</button>
        <button class="primary-action ${state.scheduleDraft.length ? "" : "hide"}" data-action="confirm-draft" type="button">Save preview</button>
      </form>
      ${state.scheduleDraft.length ? `<div class="list">${state.scheduleDraft.slice(0, 6).map((session) => `<div class="session-pill"><strong>${escapeHtml(session.title)}</strong><span class="muted">${formatPlainDate(session.sessionDate)} ${session.startTime}-${session.endTime}</span></div>`).join("")}</div>` : `<p class="muted">Preview stays unsaved until you confirm it.</p>`}
    </article>
  `;
}

function renderSessionFilters() {
  return `
    <div class="filter-row">
      <select data-filter="sessions" aria-label="Filter by completion">
        <option value="all" ${state.filters.sessions === "all" ? "selected" : ""}>All sessions</option>
        <option value="open" ${state.filters.sessions === "open" ? "selected" : ""}>Open</option>
        <option value="completed" ${state.filters.sessions === "completed" ? "selected" : ""}>Completed</option>
      </select>
      <select data-filter="sessionModule" aria-label="Filter by module">
        <option value="all">All modules</option>
        ${state.modules.map((module) => `<option value="${module.id}" ${state.filters.sessionModule === module.id ? "selected" : ""}>${escapeHtml(module.title)}</option>`).join("")}
      </select>
      <input data-filter="sessionDay" type="date" value="${escapeHtml(state.filters.sessionDay)}" aria-label="Filter by date">
    </div>
  `;
}

function renderWeekView(sessions) {
  const byDay = groupBy(sessions.slice(0, 40), (session) => session.sessionDate);
  return `
    <article class="panel">
      <p class="eyebrow">Weekly drift map</p>
      <div class="week-grid">
        ${Object.entries(byDay).length ? Object.entries(byDay).map(([date, items]) => `
          <div class="week-day">
            <strong>${formatPlainDate(date)}</strong>
            ${items.map((session) => `<div class="session-pill ${escapeHtml(session.priority)}"><span>${escapeHtml(session.startTime)}</span><p>${escapeHtml(session.title)}</p></div>`).join("")}
          </div>`).join("") : `<p class="muted">Your week map is waiting for its first orbit.</p>`}
      </div>
    </article>
  `;
}

function renderSessionCard(session) {
  return `
    <article class="session-card ${escapeHtml(session.priority)}">
      <div class="card-head">
        <div>
          <p class="eyebrow">${escapeHtml(moduleTitle(session.moduleId))}</p>
          <h2>${escapeHtml(session.title)}</h2>
          <p class="muted">${formatPlainDate(session.sessionDate)} • ${escapeHtml(session.startTime)}-${escapeHtml(session.endTime)} • ${hoursLabel(minutesBetween(session.startTime, session.endTime))}</p>
        </div>
        <span class="chip ${session.completed ? "gold" : ""}">${session.completed ? "Completed" : session.priority}</span>
      </div>
      ${session.notes ? `<p>${escapeHtml(session.notes)}</p>` : ""}
      <div class="session-actions">
        <button class="secondary-action small" data-action="toggle-session" data-id="${escapeHtml(session.id)}" type="button">${session.completed ? "Reopen" : "Complete"}</button>
        <button class="secondary-action small" data-action="catch-up" data-id="${escapeHtml(session.id)}" type="button">Catch-up copy</button>
        <button class="danger-action small" data-action="delete-session" data-id="${escapeHtml(session.id)}" type="button">Delete</button>
      </div>
    </article>
  `;
}

function renderVortex() {
  const questions = filteredQuestions();
  return `
    <section class="page">
      <div class="page-heading">
        <div>
          <p class="eyebrow">THE CURIOSITY VORTEX</p>
          <h1>Drop a question into the vortex. Someone in the circle may have the missing piece.</h1>
        </div>
        <button class="primary-action" data-action="summon-xayle" type="button">Ask Xayle for a question starter</button>
      </div>
      <section class="split-grid">
        <article class="composer-card">
          <p class="eyebrow">New question</p>
          <form id="questionForm" class="form-grid">
            <label>Title<input name="title" placeholder="What are you trying to understand?" required></label>
            <label>Topic<select name="topic">${["SAP", "JavaScript", "HTML/CSS", "Git", "APIs", "Projects", "Career", "Other"].map((topic) => `<option>${topic}</option>`).join("")}</select></label>
            <label>Urgency<select name="urgent"><option value="false">Regular orbit</option><option value="true">Urgent wobble</option></select></label>
            <label style="grid-column:1 / -1">Details<textarea name="body" placeholder="Goal, what you tried, where it gets weird." required></textarea></label>
            <label>Tags<input name="tags" placeholder="sap, api, forms"></label>
            <button class="primary-action" type="submit">Post question</button>
          </form>
        </article>
        <article class="tool-card">
          <p class="eyebrow">Vortex filters</p>
          <div class="filter-row">
            <input data-filter="questionSearch" value="${escapeHtml(state.filters.questionSearch)}" type="search" placeholder="Search questions">
            <select data-filter="questions">
              <option value="newest" ${state.filters.questions === "newest" ? "selected" : ""}>Newest</option>
              <option value="unanswered" ${state.filters.questions === "unanswered" ? "selected" : ""}>Unanswered</option>
              <option value="answered" ${state.filters.questions === "answered" ? "selected" : ""}>Answered</option>
              <option value="urgent" ${state.filters.questions === "urgent" ? "selected" : ""}>Urgent</option>
              <option value="accelerated" ${state.filters.questions === "accelerated" ? "selected" : ""}>Most accelerated</option>
            </select>
          </div>
          <p class="muted">A clear question saves everyone from orbiting the same moon twice.</p>
        </article>
      </section>
      <section class="list">${questions.length ? questions.map(renderQuestionCard).join("") : emptyState("The vortex is quiet.", "Post the question you almost talked yourself out of asking.")}</section>
    </section>
  `;
}

function renderQuestionCard(question) {
  const answers = answersFor(question.id);
  return `
    <article class="question-card">
      <div class="card-head">
        <div class="author-row">${avatarMarkup(question)}<div><h2>${escapeHtml(question.title)}</h2><p class="muted">${escapeHtml(question.author)} • ${escapeHtml(question.topic)} • ${formatDate(question.createdAt)}</p></div></div>
        <span class="chip ${question.urgent ? "coral" : ""}">${question.urgent ? "Urgent" : question.acceptedAnswerId ? "Answered" : "Open"}</span>
      </div>
      <p>${escapeHtml(question.body)}</p>
      <div class="chip-row">${tagList(question.tags)}${question.acceptedAnswerId ? `<span class="chip gold">Accepted answer</span>` : ""}</div>
      <div class="question-actions">
        ${renderAccelerateButton("question", question.id, question.accelerateCount, question.viewerHasAccelerated)}
        ${owner(question.userId) ? `<button class="danger-action small" data-action="delete-question" data-id="${escapeHtml(question.id)}" type="button">Delete</button>` : ""}
        <button class="secondary-action small" data-action="report" data-type="question" data-id="${escapeHtml(question.id)}" type="button">Report</button>
      </div>
      <form class="answer-form" data-answer-form="${escapeHtml(question.id)}">
        <textarea name="body" placeholder="Add an answer with steps, clues or a tiny example."></textarea>
        <button class="primary-action small" type="submit">Answer</button>
      </form>
      <div class="answer-list">${answers.length ? answers.map((answer) => renderAnswerCard(answer, question)).join("") : `<p class="muted">No answers yet. Be the missing piece.</p>`}</div>
    </article>
  `;
}

function renderAnswerCard(answer, question) {
  const accepted = question.acceptedAnswerId === answer.id;
  return `
    <article class="answer-card">
      <div class="answer-head">${avatarMarkup(answer)}<div><h3>${escapeHtml(answer.author)}</h3><p class="muted">${formatDate(answer.createdAt)}${accepted ? " • accepted" : ""}</p></div></div>
      <p>${escapeHtml(answer.body)}</p>
      <div class="answer-actions">
        ${renderAccelerateButton("answer", answer.id, answer.accelerateCount, answer.viewerHasAccelerated)}
        ${owner(question.userId) && !accepted ? `<button class="secondary-action small" data-action="accept-answer" data-question="${escapeHtml(question.id)}" data-answer="${escapeHtml(answer.id)}" type="button">Accept</button>` : ""}
        ${owner(answer.userId) ? `<button class="danger-action small" data-action="delete-answer" data-id="${escapeHtml(answer.id)}" type="button">Delete</button>` : ""}
        <button class="secondary-action small" data-action="report" data-type="answer" data-id="${escapeHtml(answer.id)}" type="button">Report</button>
      </div>
      <div class="comment-list">${commentsFor("answer", answer.id).map(renderComment).join("")}</div>
      <form class="comment-form" data-comment-form="answer" data-id="${escapeHtml(answer.id)}">
        <input name="message" placeholder="Comment on this answer">
        <button class="primary-action small" type="submit">Comment</button>
      </form>
    </article>
  `;
}

function renderFeed() {
  const posts = filteredPosts();
  return `
    <section class="page">
      <div class="page-heading">
        <div>
          <p class="eyebrow">Experience Feed</p>
          <h1>What is currently looping through your learning orbit?</h1>
        </div>
        <button class="primary-action" data-action="summon-xayle" type="button">Summon Xayle</button>
      </div>
      <section class="split-grid">
        <article class="composer-card">
          <p class="eyebrow">Share with the circle</p>
          <form id="postForm" class="form-grid">
            <label>Type<select name="type">${["Progress", "Experience", "Win", "Challenge", "Advice", "Reflection", "Resource"].map((type) => `<option>${type}</option>`).join("")}</select></label>
            <label>Module or room<select name="room"><option>General Orbit</option>${state.modules.map((module) => `<option>${escapeHtml(module.title)}</option>`).join("")}</select></label>
            <label>Tags<input name="tags" placeholder="sap, frontend, portfolio"></label>
            <label style="grid-column:1 / -1">Post<textarea name="body" placeholder="Share the messy middle, a tiny win, a question, or a useful resource." required></textarea></label>
            <label style="grid-column:1 / -1">Code or notes<textarea class="code-input" name="code" placeholder="Optional: paste a short snippet or checklist"></textarea></label>
            <label class="upload-drop">Optional image<input name="image" type="file" accept="image/png,image/jpeg,image/webp"></label>
            <button class="primary-action" type="submit">Publish post</button>
          </form>
          ${state.pendingPostImage ? `<img class="post-image" src="${escapeHtml(state.pendingPostImage)}" alt="Post image preview">` : ""}
        </article>
        <article class="tool-card">
          <p class="eyebrow">Feed controls</p>
          <div class="filter-row">
            <input data-filter="postSearch" value="${escapeHtml(state.filters.postSearch)}" type="search" placeholder="Search feed">
            <select data-filter="posts">
              <option value="all" ${state.filters.posts === "all" ? "selected" : ""}>All posts</option>
              <option value="mine" ${state.filters.posts === "mine" ? "selected" : ""}>My posts</option>
              <option value="accelerated" ${state.filters.posts === "accelerated" ? "selected" : ""}>Most accelerated</option>
              ${state.members.map((member) => `<option value="member:${member.id}" ${state.filters.posts === `member:${member.id}` ? "selected" : ""}>${escapeHtml(member.name)}</option>`).join("")}
            </select>
          </div>
          ${renderSandbox()}
        </article>
      </section>
      <section class="list">${posts.length ? posts.map(renderPostCard).join("") : emptyState("Nothing matches the filter.", "Change the search or share a fresh orbit note.")}</section>
    </section>
  `;
}

function renderPostCard(post) {
  return `
    <article class="post-card">
      <div class="card-head">
        <div class="author-row">${avatarMarkup(post)}<div><h2>${escapeHtml(post.author)}</h2><p class="muted">${escapeHtml(post.track || post.room)} • ${formatDate(post.createdAt)}</p></div></div>
        <span class="chip">${escapeHtml(post.type)}</span>
      </div>
      <p>${escapeHtml(post.body)}</p>
      ${post.imageUrl ? `<img class="post-image" src="${escapeHtml(post.imageUrl)}" alt="${escapeHtml(post.type)} image shared by ${escapeHtml(post.author)}">` : ""}
      ${post.code ? `<pre>${escapeHtml(post.code)}</pre>` : ""}
      <div class="chip-row">${tagList(post.tags)}<span class="chip">${commentsFor("post", post.id).length} comments</span></div>
      <div class="post-actions">
        ${renderAccelerateButton("post", post.id, post.accelerateCount, post.viewerHasAccelerated)}
        ${owner(post.userId) ? `<button class="danger-action small" data-action="delete-post" data-id="${escapeHtml(post.id)}" type="button">Delete</button>` : ""}
        <button class="secondary-action small" data-action="report" data-type="post" data-id="${escapeHtml(post.id)}" type="button">Report</button>
      </div>
      <div class="comment-list">${commentsFor("post", post.id).map(renderComment).join("")}</div>
      <form class="comment-form" data-comment-form="post" data-id="${escapeHtml(post.id)}">
        <input name="message" placeholder="Add helpful feedback">
        <button class="primary-action small" type="submit">Comment</button>
      </form>
    </article>
  `;
}

function renderMembers() {
  const search = state.filters.memberSearch.toLowerCase();
  const members = state.members.filter((member) => [member.name, member.handle, member.programme, member.currentFocus, member.skills].join(" ").toLowerCase().includes(search));
  return `
    <section class="page">
      <div class="page-heading">
        <div>
          <p class="eyebrow">Circle Members</p>
          <h1>See who else is building through the orbit.</h1>
        </div>
        <input data-filter="memberSearch" value="${escapeHtml(state.filters.memberSearch)}" type="search" placeholder="Search members">
      </div>
      <section class="three-grid">${members.length ? members.map(renderMemberCard).join("") : emptyState("No members found.", "Try a different search.")}</section>
    </section>
  `;
}

function renderMemberCard(member) {
  const progress = Number(member.progress || 0);
  return `
    <article class="member-card">
      <div class="profile-head">${avatarMarkup(member, "member-photo")}<div><h2>${escapeHtml(member.name)}</h2><p class="muted">@${escapeHtml(member.handle)} • ${escapeHtml(member.programme || member.track || "Syntax Circle")}</p></div></div>
      <p>${escapeHtml(member.bio || member.personalGoal || "Building proof one small orbit at a time.")}</p>
      <div class="progress-track"><span class="progress-fill" style="--progress:${progress}%"></span></div>
      <div class="profile-facts">
        <div><span>Progress</span><strong>${progress}%</strong></div>
        <div><span>Accelerates</span><strong>${member.acceleratesReceived || 0}</strong></div>
        <div><span>Posts</span><strong>${member.posts || 0}</strong></div>
        <div><span>Q&A</span><strong>${Number(member.questions || 0) + Number(member.answers || 0)}</strong></div>
      </div>
      <p class="muted">${escapeHtml(member.currentFocus || "Current focus not posted yet.")}</p>
      <div class="member-links">${profileLinks(member)}</div>
    </article>
  `;
}

function renderProfile() {
  const user = state.user;
  return `
    <section class="page">
      <div class="page-heading">
        <div>
          <p class="eyebrow">My Profile</p>
          <h1>Your learner signal, not a blank badge.</h1>
        </div>
        <button class="secondary-action" data-action="logout" type="button">Sign out</button>
      </div>
      <section class="profile-layout">
        <article class="profile-card">
          <div class="photo-preview">
            ${avatarMarkup({ ...user, photo: state.pendingPhoto || user.photo }, "profile-photo")}
            <div><h2>${escapeHtml(user.name)}</h2><p class="muted">@${escapeHtml(user.handle)} • joined ${formatPlainDate(user.createdAt?.slice(0, 10))}</p></div>
          </div>
          <div class="profile-facts">
            <div><span>Progress</span><strong>${currentProgress()}%</strong></div>
            <div><span>Posts</span><strong>${state.stats.posts || 0}</strong></div>
            <div><span>Questions</span><strong>${state.stats.questions || 0}</strong></div>
            <div><span>Answers</span><strong>${state.stats.answers || 0}</strong></div>
          </div>
          <div class="avatar-row">${avatarSwatches.map((swatch) => `<button class="${user.avatar === swatch ? "active" : ""}" data-action="pick-avatar" data-avatar="${escapeHtml(swatch)}" style="--swatch:${escapeHtml(swatch)}" type="button" aria-label="Choose avatar colour"></button>`).join("")}</div>
        </article>
        <article class="profile-card">
          <form id="profileForm" class="form-grid">
            <label>Display name<input name="name" value="${escapeHtml(user.name)}" required></label>
            <label>Email<input name="email" type="email" value="${escapeHtml(user.email)}" required></label>
            <label>Programme<input name="programme" value="${escapeHtml(user.programme || user.track || "SAP Experience Accelerator")}"></label>
            <label>Learning track<input name="track" value="${escapeHtml(user.track || "")}"></label>
            <label>Current focus<input name="currentFocus" value="${escapeHtml(user.currentFocus || "")}"></label>
            <label>Skills<input name="skills" value="${escapeHtml(user.skills || "")}" placeholder="JavaScript, SAP, CSS"></label>
            <label style="grid-column:1 / -1">Short biography<textarea name="bio" placeholder="A few lines about how you learn and what you build.">${escapeHtml(user.bio || "")}</textarea></label>
            <label style="grid-column:1 / -1">Personal goal<input name="personalGoal" value="${escapeHtml(user.personalGoal || user.goal || "")}"></label>
            <label>Portfolio<input name="portfolioUrl" type="url" value="${escapeHtml(user.portfolioUrl || "")}"></label>
            <label>LinkedIn<input name="linkedinUrl" type="url" value="${escapeHtml(user.linkedinUrl || "")}"></label>
            <label>GitHub<input name="githubUrl" type="url" value="${escapeHtml(user.githubUrl || "")}"></label>
            <label class="upload-drop" style="grid-column:1 / -1">Upload profile picture<input name="photoFile" type="file" accept="image/png,image/jpeg,image/webp"></label>
            <button class="primary-action" type="submit">Save profile</button>
          </form>
        </article>
      </section>
    </section>
  `;
}

function renderSandbox() {
  return `
    <div class="sandbox-grid">
      <div class="sandbox-card">
        <div class="editor-tabs">
          <button class="${state.activeEditor === "html" ? "active" : ""}" data-editor="html" type="button">HTML</button>
          <button class="${state.activeEditor === "css" ? "active" : ""}" data-editor="css" type="button">CSS</button>
          <button class="${state.activeEditor === "js" ? "active" : ""}" data-editor="js" type="button">JS</button>
        </div>
        <textarea id="htmlEditor" class="code-input editor ${state.activeEditor === "html" ? "active" : ""}" spellcheck="false">${escapeHtml(state.snippet.html)}</textarea>
        <textarea id="cssEditor" class="code-input editor ${state.activeEditor === "css" ? "active" : ""}" spellcheck="false">${escapeHtml(state.snippet.css)}</textarea>
        <textarea id="jsEditor" class="code-input editor ${state.activeEditor === "js" ? "active" : ""}" spellcheck="false">${escapeHtml(state.snippet.js)}</textarea>
        <div class="button-row">
          <button class="primary-action small" data-action="run-snippet" type="button">Run</button>
          <button class="secondary-action small" data-action="reset-snippet" type="button">Reset</button>
          <button class="secondary-action small" data-action="share-snippet" type="button">Share to feed</button>
        </div>
      </div>
      <div class="sandbox-card">
        <div class="browser-bar"><span></span><span></span><span></span><p>Preview</p></div>
        <iframe class="snippet-frame" id="snippetFrame" title="Snippet preview" sandbox="allow-scripts"></iframe>
      </div>
    </div>
  `;
}

function renderAccelerateButton(targetType, targetId, count = 0, active = false, disabled = false) {
  const label = active ? `Remove acceleration from this ${targetType}` : `Accelerate this ${targetType}`;
  return `
    <button
      class="accelerate-button small ${active ? "active" : ""}"
      data-action="accelerate"
      data-type="${escapeHtml(targetType)}"
      data-id="${escapeHtml(targetId)}"
      ${disabled ? "disabled" : ""}
      aria-label="${escapeHtml(label)}"
      type="button">
      <span class="bolt" aria-hidden="true">&#9889;</span>
      <span class="wide-label">Accelerate</span>
      <strong class="accelerate-count">${Number(count || 0)}</strong>
    </button>
  `;
}

function renderComment(comment) {
  return `
    <div class="comment">
      <div class="author-row">${avatarMarkup(comment)}<div><strong>${escapeHtml(comment.author)}</strong><p class="muted">${formatDate(comment.createdAt)}</p></div></div>
      <p>${escapeHtml(comment.message)}</p>
      ${owner(comment.userId) ? `<button class="danger-action small" data-action="delete-comment" data-id="${escapeHtml(comment.id)}" type="button">Delete</button>` : ""}
    </div>
  `;
}

function emptyState(title, body) {
  return `<article class="empty-state"><h2>${escapeHtml(title)}</h2><p>${escapeHtml(body)}</p></article>`;
}

function tagList(tags) {
  return text(tags)
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
    .map((tag) => `<span class="chip">#${escapeHtml(tag)}</span>`)
    .join("");
}

function profileLinks(member) {
  const links = [
    ["Portfolio", member.portfolioUrl],
    ["LinkedIn", member.linkedinUrl],
    ["GitHub", member.githubUrl],
  ].filter(([, url]) => /^https?:\/\//i.test(text(url)));
  return links.length ? links.map(([label, url]) => `<a href="${escapeHtml(url)}" target="_blank" rel="noreferrer">${label}</a>`).join(" · ") : "No links posted yet.";
}

function moduleOptions(selected) {
  return `<option value="">Open study</option>${state.modules.map((module) => `<option value="${module.id}" ${selected === module.id ? "selected" : ""}>${escapeHtml(module.title)}</option>`).join("")}`;
}

function filteredSessions() {
  return state.sessions
    .filter((session) => state.filters.sessions === "all" || (state.filters.sessions === "completed" ? session.completed : !session.completed))
    .filter((session) => !state.filters.sessionDay || session.sessionDate === state.filters.sessionDay)
    .filter((session) => state.filters.sessionModule === "all" || session.moduleId === state.filters.sessionModule)
    .sort((a, b) => `${a.sessionDate}${a.startTime}`.localeCompare(`${b.sessionDate}${b.startTime}`));
}

function filteredQuestions() {
  const search = state.filters.questionSearch.toLowerCase();
  let rows = state.questions.filter((question) => [question.title, question.body, question.topic, question.tags, question.author].join(" ").toLowerCase().includes(search));
  if (state.filters.questions === "unanswered") rows = rows.filter((question) => !answersFor(question.id).length);
  if (state.filters.questions === "answered") rows = rows.filter((question) => answersFor(question.id).length);
  if (state.filters.questions === "urgent") rows = rows.filter((question) => question.urgent);
  if (state.filters.questions === "accelerated") rows = rows.sort((a, b) => Number(b.accelerateCount || 0) - Number(a.accelerateCount || 0));
  return rows;
}

function filteredPosts() {
  const search = state.filters.postSearch.toLowerCase();
  let rows = state.posts.filter((post) => [post.body, post.type, post.room, post.tags, post.author, post.code].join(" ").toLowerCase().includes(search));
  if (state.filters.posts === "mine") rows = rows.filter((post) => owner(post.userId));
  if (state.filters.posts.startsWith("member:")) rows = rows.filter((post) => post.userId === state.filters.posts.slice(7));
  if (state.filters.posts === "accelerated") rows = rows.sort((a, b) => Number(b.accelerateCount || 0) - Number(a.accelerateCount || 0));
  return rows;
}

function groupBy(items, getKey) {
  return items.reduce((result, item) => {
    const key = getKey(item);
    result[key] = result[key] || [];
    result[key].push(item);
    return result;
  }, {});
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function datePlus(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function addMinutes(time, minutes) {
  const [hours, mins] = time.split(":").map(Number);
  const total = hours * 60 + mins + minutes;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

function overlapWarnings(sessions) {
  const byDate = groupBy(sessions, (session) => session.sessionDate);
  const warnings = [];
  Object.entries(byDate).forEach(([date, items]) => {
    const sorted = items.slice().sort((a, b) => a.startTime.localeCompare(b.startTime));
    for (let i = 1; i < sorted.length; i += 1) {
      if (sorted[i].startTime < sorted[i - 1].endTime) warnings.push(`${formatPlainDate(date)} has an overlap between "${sorted[i - 1].title}" and "${sorted[i].title}".`);
    }
  });
  return warnings;
}

function xayleSuggestions() {
  const completion = currentProgress();
  const overdue = state.progress.filter((item) => item.dueDate && item.status !== "completed" && item.dueDate < today());
  const unanswered = state.questions.filter((question) => !answersFor(question.id).length);
  const openSessions = state.sessions.filter((session) => !session.completed && session.sessionDate < today());
  return [
    {
      title: completion < 35 ? "Make one small proof" : "Polish the proof trail",
      body: completion < 35 ? "Choose one module and save a note with proof you can point to later." : "Pick a completed module and add the clearest portfolio sentence you can write.",
    },
    {
      title: overdue.length ? "Rescue a due date" : "Protect the next slot",
      body: overdue.length ? `${overdue[0].moduleId ? moduleTitle(overdue[0].moduleId) : "One module"} needs a catch-up block.` : "Add one focused session before the week starts making decisions for you.",
    },
    {
      title: unanswered.length ? "Answer orbit" : "Question craft",
      body: unanswered.length ? `Try helping with "${unanswered[0].title}". Even a clue counts.` : "Write a question with goal, attempt and blocker so replies can land faster.",
    },
    {
      title: openSessions.length ? "Timewarp repair" : "Momentum snack",
      body: openSessions.length ? "Convert one missed session into a catch-up copy." : xayleLines[Math.floor(Date.now() / 60000) % xayleLines.length],
    },
  ];
}

function xayleQuickQuestions() {
  return [
    "Build me a 45-minute assessment warm-up plan.",
    "How do I prepare for Coderbyte?",
    "What is TestGorilla like?",
    "Give me a creative LB2 revision plan.",
    "Quiz me on LB3 HANA migration.",
    "Help me write a better Vortex question.",
  ];
}

function matchingXaylePack(raw) {
  const query = text(raw).toLowerCase();
  return xayleKnowledge.find((pack) => pack.keywords.some((keyword) => query.includes(keyword)));
}

function numberedHints(hints, limit = 4) {
  return hints
    .slice(0, limit)
    .map((hint, index) => `${index + 1}. ${hint}`)
    .join("\n");
}

function xayleReply(raw) {
  const query = text(raw).toLowerCase();
  const pack = matchingXaylePack(raw);
  const wantsQuiz = /quiz|test me|flashcard|recall|question me/.test(query);
  const wantsPlan = /plan|schedule|prepare|prep|study|revise|warm/.test(query);

  if (pack && wantsQuiz) return xayleQuiz(pack);
  if (pack) {
    return `${pack.title}\n${pack.summary}\n\nTry this next:\n${numberedHints(pack.hints)}\n\nTiny move: turn one point into a 10-minute proof item before you leave this page.`;
  }

  if (/assessment|timer|interview|test|exam/.test(query) || wantsPlan) {
    return `Here is a tidy launch ritual:\n1. Spend 5 minutes reading the instructions twice and writing the input-output shape.\n2. Spend 10 minutes on two tiny practice questions or one logic warm-up.\n3. Spend 20 minutes solving the main task with clear names and small checks.\n4. Spend 10 minutes testing edge cases and cleaning the explanation.\n\nKeep water nearby, close noisy tabs and submit only after one awkward-input pass.`;
  }

  if (/debug|bug|error|stuck|sandbox|code|hint|fix/.test(query)) {
    return `Try the little telescope method:\n1. Name what should happen.\n2. Name what actually happens.\n3. Reproduce it with the smallest possible snippet.\n4. Add one check at a time: data, selector, event, state, then rendering.\n\nSend your error message or snippet into the Curiosity Vortex if the bug keeps orbiting.`;
  }

  if (/question|ask|vortex|community|feedback/.test(query)) {
    return `Use this question shape:\nGoal: what I am trying to build or understand.\nAttempt: what I already tried.\nBlocker: the exact part that behaves strangely.\nProof: screenshot, snippet, error text or link.\n\nThat makes it easier for another learner to answer without guessing the whole solar system.`;
  }

  if (/portfolio|proof|evidence|github|project/.test(query)) {
    return `Portfolio proof recipe:\n1. One-sentence problem.\n2. Two build choices you made.\n3. One screenshot or working link.\n4. One lesson learned.\n5. One next improvement.\n\nSmall proof beats mystery progress every time.`;
  }

  const suggestion = xayleSuggestions()[0];
  return `${suggestion.title}\n${suggestion.body}\n\nAsk me about LB2, LB3, Coderbyte, TestGorilla, debugging, portfolio proof, or how to write a cleaner learner question.`;
}

function xayleQuiz(pack) {
  if (pack.id === "developer-track-lb3") {
    return `LB3 quick quiz:\n1. In a HANA Cloud migration, what happens after compatibility checks and before final validation?\n2. What is the difference between SYSTEMDB and a tenant database?\n3. Which severity must be resolved before progress continues: Critical, Error, Warning or Info?\n4. Name one recovery-related item an administrator should understand.\n\nReply with your answers and I will help you spot the shaky bit.`;
  }
  if (pack.id === "developer-track-lb2") {
    return `LB2 quick quiz:\n1. Why does Git matter before a capstone gets big?\n2. What should a React learner check when state changes but the screen does not?\n3. Which proof item would you save after building an Express route?\n4. What is one edge case for a form or API task?\n\nAnswer in rough notes. Neatness can arrive later.`;
  }
  return `${pack.title} quick quiz:\n${numberedHints(pack.hints, 3)}\n\nTurn each line into a question, answer it, then check your notes.`;
}

function saveXayleMessages() {
  writeLocal("syntax-circle-xayle-chat", state.xayleMessages.slice(-40));
}

function formatMessageBody(body) {
  return escapeHtml(body).replace(/\n/g, "<br>");
}

function renderXayleMessage(message) {
  const role = message.role === "student" ? "student" : "xayle";
  const name = role === "student" ? "You" : "Xayle";
  return `
    <div class="xayle-message ${role}">
      <strong>${name}</strong>
      <p>${formatMessageBody(message.body)}</p>
    </div>
  `;
}

function askXayle(raw) {
  const body = text(raw);
  if (!body) return showToast("Ask Xayle something first.");
  if (state.xayleThinking) return showToast("Xayle is still sorting that star chart.");
  state.xayleOpen = true;
  const currentMessages = Array.isArray(state.xayleMessages) ? state.xayleMessages : xayleStarterMessages;
  state.xayleMessages = [...currentMessages, { role: "student", body, createdAt: new Date().toISOString() }].slice(-40);
  state.xayleThinking = true;
  saveXayleMessages();
  syncXayle();
  setTimeout(() => {
    state.xayleMessages = [...state.xayleMessages, { role: "xayle", body: xayleReply(body), createdAt: new Date().toISOString() }].slice(-40);
    state.xayleThinking = false;
    saveXayleMessages();
    syncXayle();
  }, 520);
}

function clearXayleChat() {
  state.xayleMessages = xayleStarterMessages.map((message) => ({ ...message }));
  state.xayleThinking = false;
  saveXayleMessages();
  syncXayle();
}

function syncXayle() {
  summonXayle.setAttribute("aria-expanded", String(state.xayleOpen));
  xaylePanel.hidden = !state.xayleOpen;
  const messages = Array.isArray(state.xayleMessages) ? state.xayleMessages : xayleStarterMessages;
  xayleBody.innerHTML = `
    <div class="xayle-chat-card">
      <div class="xayle-chat-log" id="xayleChatLog">
        ${messages.slice(-14).map(renderXayleMessage).join("")}
        ${state.xayleThinking ? `<div class="xayle-message xayle"><strong>Xayle</strong><p><span class="typing-dots">thinking</span></p></div>` : ""}
      </div>
      <div class="xayle-quick-row">
        ${xayleQuickQuestions().map((question) => `<button class="xayle-chip" data-action="xayle-quick" data-ask="${escapeHtml(question)}" type="button">${escapeHtml(question)}</button>`).join("")}
      </div>
      <form id="xayleChatForm" class="xayle-chat-form">
        <input name="message" autocomplete="off" placeholder="Ask for a hint, plan or quick explanation">
        <button class="primary-action small" type="submit">Send</button>
      </form>
      <div class="button-row">
        <button class="secondary-action small" data-view-target="prep" type="button">Open Prep Orbit</button>
        <button class="secondary-action small" data-view-target="timewarp" type="button">Open Timewarp Lab</button>
        <button class="ghost-action small" data-action="clear-xayle" type="button">Clear chat</button>
      </div>
    </div>
  `;
  const log = document.querySelector("#xayleChatLog");
  if (log) log.scrollTop = log.scrollHeight;
}

function afterRender() {
  const frame = document.querySelector("#snippetFrame");
  if (frame) runSnippet(false);
}

function readForm(form) {
  return Object.fromEntries(new FormData(form).entries());
}

function bindEvents() {
  document.querySelector("#brandButton").addEventListener("click", () => setView("home"));
  navButtons.forEach((button) => button.addEventListener("click", () => setView(button.dataset.view)));
  profilePill.addEventListener("click", () => setView(isSignedIn() ? "profile" : "home"));
  summonXayle.addEventListener("click", () => {
    state.xayleOpen = !state.xayleOpen;
    syncXayle();
  });
  document.querySelector("#closeXayle").addEventListener("click", () => {
    state.xayleOpen = false;
    syncXayle();
  });

  app.addEventListener("click", handleClick);
  app.addEventListener("submit", handleSubmit);
  app.addEventListener("input", handleInput);
  app.addEventListener("change", handleChange);
  xaylePanel.addEventListener("click", handleClick);
  xaylePanel.addEventListener("submit", handleSubmit);
}

async function handleClick(event) {
  const button = event.target.closest("button");
  if (!button) return;
  const action = button.dataset.action;
  if (button.dataset.viewTarget) {
    setView(button.dataset.viewTarget);
    return;
  }
  if (action === "scroll-auth") document.querySelector("#authCard")?.scrollIntoView({ behavior: "smooth", block: "start" });
  if (action === "summon-xayle") {
    state.xayleOpen = true;
    syncXayle();
  }
  if (action === "xayle-quick") askXayle(button.dataset.ask);
  if (action === "clear-xayle") clearXayleChat();
  if (button.dataset.editor) {
    state.activeEditor = button.dataset.editor;
    render();
  }
  if (action === "auth-mode") {
    state.authMode = button.dataset.mode;
    render();
  }
  if (action === "forgot") forgotPassword();
  if (action === "logout") logout();
  if (action === "pick-avatar") pickAvatar(button.dataset.avatar);
  if (action === "run-snippet") runSnippet(true);
  if (action === "reset-snippet") {
    state.snippet = { ...pocketSnippet };
    writeLocal("syntax-circle-snippet", state.snippet);
    render();
  }
  if (action === "share-snippet") shareSnippet();
  if (action === "accelerate") accelerate(button);
  if (action === "delete-post") deleteItem("/api/posts", button.dataset.id, "post");
  if (action === "delete-question") deleteItem("/api/questions", button.dataset.id, "question");
  if (action === "delete-answer") deleteItem("/api/answers", button.dataset.id, "answer");
  if (action === "delete-comment") deleteItem("/api/comments", button.dataset.id, "comment");
  if (action === "delete-session") deleteItem("/api/timetable", button.dataset.id, "session");
  if (action === "toggle-session") toggleSession(button.dataset.id);
  if (action === "catch-up") catchUp(button.dataset.id);
  if (action === "plan-module") {
    state.view = "timewarp";
    render();
    const select = document.querySelector("#sessionForm select[name='moduleId']");
    if (select) select.value = button.dataset.module;
  }
  if (action === "build-draft") document.querySelector("#draftForm")?.requestSubmit();
  if (action === "confirm-draft") confirmDraft();
  if (action === "accept-answer") acceptAnswer(button.dataset.question, button.dataset.answer);
  if (action === "report") reportItem(button.dataset.type, button.dataset.id);
}

async function handleSubmit(event) {
  event.preventDefault();
  const form = event.target;
  if (form.id === "createForm") createAccount(form);
  if (form.id === "loginForm") login(form);
  if (form.id === "profileForm") saveProfile(form);
  if (form.matches(".module-form")) saveProgress(form);
  if (form.id === "sessionForm") saveSession(form);
  if (form.id === "draftForm") buildDraft(form);
  if (form.id === "questionForm") postQuestion(form);
  if (form.matches("[data-answer-form]")) postAnswer(form);
  if (form.id === "postForm") postFeed(form);
  if (form.matches("[data-comment-form]")) postComment(form);
  if (form.id === "xayleChatForm") {
    const data = readForm(form);
    askXayle(data.message);
    form.reset();
  }
}

function handleInput(event) {
  const control = event.target;
  if (control.dataset.filter) {
    state.filters[control.dataset.filter] = control.value;
    render();
  }
  if (["htmlEditor", "cssEditor", "jsEditor"].includes(control.id)) {
    state.snippet = {
      html: document.querySelector("#htmlEditor")?.value || state.snippet.html,
      css: document.querySelector("#cssEditor")?.value || state.snippet.css,
      js: document.querySelector("#jsEditor")?.value || state.snippet.js,
    };
    writeLocal("syntax-circle-snippet", state.snippet);
  }
}

async function handleChange(event) {
  const control = event.target;
  if (control.dataset.filter) {
    state.filters[control.dataset.filter] = control.value;
    render();
  }
  if (control.dataset.editor) {
    state.activeEditor = control.dataset.editor;
    render();
  }
  if (control.name === "photoFile" && control.files?.[0]) {
    state.pendingPhoto = await fileToImage(control.files[0]);
    render();
  }
  if (control.name === "image" && control.files?.[0]) {
    state.pendingPostImage = await fileToImage(control.files[0]);
    render();
  }
}

async function createAccount(form) {
  const data = readForm(form);
  const handle = cleanHandle(data.handle);
  if (handle.length < 3) return showToast("Choose a handle with at least 3 characters.");
  if (text(data.password).length < 8) return showToast("Use a password with at least 8 characters.");
  try {
    const result = await api("/api/signup", {
      method: "POST",
      body: JSON.stringify({
        handle,
        email: data.email,
        name: data.name,
        password: data.password,
        track: data.track || "SAP Experience Accelerator",
        programme: data.track || "SAP Experience Accelerator",
        currentFocus: data.currentFocus,
        personalGoal: data.personalGoal,
        avatar: avatarSwatches[0],
      }),
    });
    finishAuth(result);
  } catch (error) {
    showToast(error.message);
  }
}

async function login(form) {
  const data = readForm(form);
  try {
    const result = await api("/api/login", {
      method: "POST",
      body: JSON.stringify({ handle: data.handle, password: data.password }),
    });
    finishAuth(result);
  } catch (error) {
    showToast(error.message);
  }
}

async function forgotPassword() {
  const input = document.querySelector("#loginForm input[name='handle']");
  const handle = input?.value || "";
  if (!handle) return showToast("Enter your handle or email first.");
  try {
    const result = await api("/api/password-reset", {
      method: "POST",
      body: JSON.stringify({ handle }),
    });
    showToast(result.message || "Recovery request logged.");
  } catch (error) {
    showToast(error.message);
  }
}

async function finishAuth(result) {
  state.token = result.token;
  state.user = result.user;
  state.stats = result.stats || {};
  localStorage.setItem(sessionKey, state.token);
  state.view = "home";
  await loadAll();
  render();
  showToast("Welcome to the circle.");
}

async function logout() {
  state.token = "";
  state.user = null;
  state.stats = {};
  localStorage.removeItem(sessionKey);
  state.view = "home";
  state.authMode = "login";
  render();
  showToast("Signed out.");
}

async function saveProfile(form) {
  const data = readForm(form);
  try {
    const result = await api("/api/profile", {
      method: "PATCH",
      body: JSON.stringify({
        ...data,
        avatar: state.user.avatar,
        photo: state.pendingPhoto || state.user.photo,
      }),
    });
    state.user = result.user;
    state.pendingPhoto = "";
    await loadMe();
    render();
    showToast("Profile saved.");
  } catch (error) {
    showToast(error.message);
  }
}

function pickAvatar(avatar) {
  state.user.avatar = avatar;
  render();
}

async function saveProgress(form) {
  const data = readForm(form);
  const moduleId = form.dataset.moduleForm;
  try {
    const result = await api("/api/progress", {
      method: "PATCH",
      body: JSON.stringify({ ...data, moduleId, submitted: data.submitted === "true" }),
    });
    state.progress = [...state.progress.filter((item) => item.moduleId !== moduleId), result.progress];
    await loadMe();
    render();
    showToast("Module saved.");
  } catch (error) {
    showToast(error.message);
  }
}

async function saveSession(form) {
  const data = readForm(form);
  try {
    if (data.id) {
      const result = await api("/api/timetable", { method: "PATCH", body: JSON.stringify({ ...data, completed: data.completed === "true" }) });
      state.sessions = state.sessions.map((session) => (session.id === result.session.id ? result.session : session));
    } else {
      const sessions = expandRecurring(data).map((session) => ({ ...session, completed: data.completed === "true" }));
      const result = await api("/api/timetable", { method: "POST", body: JSON.stringify({ sessions }) });
      state.sessions = [...state.sessions, ...(result.sessions || [])];
    }
    render();
    showToast("Timewarp session saved.");
  } catch (error) {
    showToast(error.message);
  }
}

function expandRecurring(data) {
  const count = data.recurrenceRule === "weekly-4" ? 4 : 1;
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(`${data.sessionDate}T12:00:00`);
    date.setDate(date.getDate() + index * 7);
    return { ...data, sessionDate: date.toISOString().slice(0, 10) };
  });
}

function buildDraft(form) {
  const formData = new FormData(form);
  const selectedModules = formData.getAll("modules");
  const days = text(formData.get("days"), "Mon, Wed").split(",").map((day) => day.trim().slice(0, 3).toLowerCase());
  const targetDate = text(formData.get("targetDate"), datePlus(21));
  const dailyHours = Math.max(1, Math.min(8, Number(formData.get("dailyHours") || 2)));
  const sessionLength = Math.max(30, Math.min(180, Number(formData.get("sessionLength") || 60)));
  const startTime = text(formData.get("startTime"), "18:00");
  const perDay = Math.max(1, Math.floor((dailyHours * 60) / sessionLength));
  const draft = [];
  let moduleIndex = 0;
  const cursor = new Date(`${today()}T12:00:00`);
  const end = new Date(`${targetDate}T12:00:00`);
  const dayNames = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  while (cursor <= end && draft.length < 40 && selectedModules.length) {
    if (days.includes(dayNames[cursor.getDay()])) {
      for (let slot = 0; slot < perDay && draft.length < 40; slot += 1) {
        const moduleId = selectedModules[moduleIndex % selectedModules.length];
        const start = addMinutes(startTime, slot * sessionLength);
        draft.push({
          moduleId,
          title: `${moduleTitle(moduleId)} focus block`,
          sessionDate: cursor.toISOString().slice(0, 10),
          startTime: start,
          endTime: addMinutes(start, sessionLength),
          priority: "medium",
          notes: "Suggested block. Adjust it before saving if life has opinions.",
          recurrenceRule: "",
          completed: false,
        });
        moduleIndex += 1;
      }
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  state.scheduleDraft = draft;
  render();
  showToast("Preview built. Save it only if it fits your week.");
}

async function confirmDraft() {
  if (!state.scheduleDraft.length) return;
  try {
    const result = await api("/api/timetable", { method: "POST", body: JSON.stringify({ sessions: state.scheduleDraft }) });
    state.sessions = [...state.sessions, ...(result.sessions || [])];
    state.scheduleDraft = [];
    render();
    showToast("Suggested plan saved.");
  } catch (error) {
    showToast(error.message);
  }
}

async function toggleSession(id) {
  const session = state.sessions.find((item) => item.id === id);
  if (!session) return;
  try {
    const result = await api("/api/timetable", { method: "PATCH", body: JSON.stringify({ ...session, completed: !session.completed }) });
    state.sessions = state.sessions.map((item) => (item.id === id ? result.session : item));
    render();
  } catch (error) {
    showToast(error.message);
  }
}

async function catchUp(id) {
  const session = state.sessions.find((item) => item.id === id);
  if (!session) return;
  const tomorrow = datePlus(1);
  try {
    const result = await api("/api/timetable", {
      method: "POST",
      body: JSON.stringify({
        title: `Catch-up: ${session.title}`,
        moduleId: session.moduleId,
        sessionDate: tomorrow,
        startTime: session.startTime,
        endTime: session.endTime,
        priority: "high",
        notes: `Rescue copy from ${formatPlainDate(session.sessionDate)}.`,
        completed: false,
      }),
    });
    state.sessions = [...state.sessions, ...(result.sessions || [])];
    render();
    showToast("Catch-up task created for tomorrow.");
  } catch (error) {
    showToast(error.message);
  }
}

async function postQuestion(form) {
  const data = readForm(form);
  try {
    const result = await api("/api/questions", { method: "POST", body: JSON.stringify({ ...data, urgent: data.urgent === "true" }) });
    state.questions = [result.question, ...state.questions];
    form.reset();
    render();
    showToast("Question dropped into the vortex.");
  } catch (error) {
    showToast(error.message);
  }
}

async function postAnswer(form) {
  const data = readForm(form);
  try {
    const result = await api("/api/answers", {
      method: "POST",
      body: JSON.stringify({ questionId: form.dataset.answerForm, body: data.body }),
    });
    state.answers = [...state.answers, result.answer];
    render();
    showToast("Answer added.");
  } catch (error) {
    showToast(error.message);
  }
}

async function acceptAnswer(questionId, answerId) {
  const question = state.questions.find((item) => item.id === questionId);
  if (!question) return;
  try {
    const result = await api("/api/questions", { method: "PATCH", body: JSON.stringify({ ...question, acceptedAnswerId: answerId }) });
    state.questions = state.questions.map((item) => (item.id === questionId ? result.question : item));
    render();
    showToast("Answer accepted.");
  } catch (error) {
    showToast(error.message);
  }
}

async function postFeed(form) {
  const data = readForm(form);
  try {
    const result = await api("/api/posts", {
      method: "POST",
      body: JSON.stringify({ ...data, imageUrl: state.pendingPostImage }),
    });
    state.posts = [result.post, ...state.posts.filter((post) => !post.id.startsWith("starter-"))];
    state.pendingPostImage = "";
    form.reset();
    render();
    showToast("Post published.");
  } catch (error) {
    showToast(error.message);
  }
}

async function postComment(form) {
  const data = readForm(form);
  const targetType = form.dataset.commentForm;
  const targetId = form.dataset.id;
  try {
    const result = await api("/api/comments", { method: "POST", body: JSON.stringify({ targetType, targetId, message: data.message }) });
    if (targetType === "post") state.postComments = [...state.postComments, result.comment];
    else state.questionComments = [...state.questionComments, result.comment];
    render();
    showToast("Comment added.");
  } catch (error) {
    showToast(error.message);
  }
}

async function accelerate(button) {
  if (button.disabled) return;
  button.disabled = true;
  const targetType = button.dataset.type;
  const targetId = button.dataset.id;
  const wasActive = button.classList.contains("active");
  const countEl = button.querySelector(".accelerate-count");
  const nextCount = Math.max(0, Number(countEl.textContent || 0) + (wasActive ? -1 : 1));
  setAccelerateVisual(button, !wasActive, nextCount);
  strike(button);
  updateLocalAcceleration(targetType, targetId, !wasActive, nextCount);
  try {
    const result = await api("/api/accelerate", { method: "POST", body: JSON.stringify({ targetType, targetId }) });
    updateLocalAcceleration(targetType, targetId, result.accelerated, result.count);
    render();
  } catch (error) {
    setAccelerateVisual(button, wasActive, Number(countEl.textContent || 0) + (wasActive ? 1 : -1));
    updateLocalAcceleration(targetType, targetId, wasActive, Number(countEl.textContent || 0));
    showToast(error.message);
  } finally {
    button.disabled = false;
  }
}

function setAccelerateVisual(button, active, count) {
  button.classList.toggle("active", active);
  const countEl = button.querySelector(".accelerate-count");
  if (countEl) {
    countEl.textContent = String(count);
    countEl.classList.remove("count-bounce");
    void countEl.offsetWidth;
    countEl.classList.add("count-bounce");
  }
}

function strike(button) {
  button.classList.remove("zap");
  button.querySelectorAll(".zap-spark").forEach((spark) => spark.remove());
  void button.offsetWidth;
  button.classList.add("zap");
  const sparks = [
    ["-22px", "-14px", "#f4bd4f"],
    ["20px", "-18px", "#31d8b1"],
    ["26px", "16px", "#ff765f"],
    ["-18px", "18px", "#2d93ff"],
  ];
  sparks.forEach(([x, y, color]) => {
    const spark = document.createElement("span");
    spark.className = "zap-spark";
    spark.style.setProperty("--x", x);
    spark.style.setProperty("--y", y);
    spark.style.setProperty("--spark", color);
    button.appendChild(spark);
  });
  setTimeout(() => {
    button.classList.remove("zap");
    button.querySelectorAll(".zap-spark").forEach((spark) => spark.remove());
  }, 760);
}

function updateLocalAcceleration(targetType, targetId, accelerated, count) {
  const update = (item) => (item.id === targetId ? { ...item, viewerHasAccelerated: accelerated, accelerateCount: count } : item);
  if (targetType === "post") state.posts = state.posts.map(update);
  if (targetType === "question") state.questions = state.questions.map(update);
  if (targetType === "answer") state.answers = state.answers.map(update);
}

async function deleteItem(path, id, label) {
  if (!confirm(`Delete this ${label}?`)) return;
  try {
    await api(`${path}?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (label === "post") state.posts = state.posts.filter((item) => item.id !== id);
    if (label === "question") state.questions = state.questions.filter((item) => item.id !== id);
    if (label === "answer") state.answers = state.answers.filter((item) => item.id !== id);
    if (label === "comment") {
      state.postComments = state.postComments.filter((item) => item.id !== id);
      state.questionComments = state.questionComments.filter((item) => item.id !== id);
    }
    if (label === "session") state.sessions = state.sessions.filter((item) => item.id !== id);
    render();
    showToast(`${label[0].toUpperCase()}${label.slice(1)} deleted.`);
  } catch (error) {
    showToast(error.message);
  }
}

async function reportItem(targetType, targetId) {
  if (!confirm("Send this to the circle keepers for review?")) return;
  const reason = "Community review requested by a learner.";
  try {
    const result = await api("/api/reports", { method: "POST", body: JSON.stringify({ targetType, targetId, reason }) });
    showToast(result.message || "Report sent.");
  } catch (error) {
    showToast(error.message);
  }
}

async function fileToImage(file) {
  const allowed = ["image/png", "image/jpeg", "image/webp"];
  if (!allowed.includes(file.type)) {
    showToast("Use a PNG, JPG or WebP image.");
    return "";
  }
  if (file.size > 240000) {
    showToast("Please choose an image smaller than 240 KB.");
    return "";
  }
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => resolve("");
    reader.readAsDataURL(file);
  });
}

function runSnippet(notify) {
  const html = document.querySelector("#htmlEditor")?.value ?? state.snippet.html;
  const css = document.querySelector("#cssEditor")?.value ?? state.snippet.css;
  const js = document.querySelector("#jsEditor")?.value ?? state.snippet.js;
  state.snippet = { html, css, js };
  writeLocal("syntax-circle-snippet", state.snippet);
  const frame = document.querySelector("#snippetFrame");
  if (!frame) return;
  frame.srcdoc = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}<script>${js.replaceAll("</script", "<\\/script")}<\/script></body></html>`;
  if (notify) showToast("Sandbox refreshed.");
}

async function shareSnippet() {
  runSnippet(false);
  if (!isSignedIn()) return showToast("Sign in before sharing a sandbox.");
  try {
    const result = await api("/api/posts", {
      method: "POST",
      body: JSON.stringify({
        type: "Resource",
        room: "Orbit Sandbox",
        tags: "sandbox, snippet",
        body: "I saved this sandbox from my study orbit. Feedback welcome.",
        code: `${state.snippet.html}\n\n/* CSS */\n${state.snippet.css}\n\n// JS\n${state.snippet.js}`,
      }),
    });
    state.posts = [result.post, ...state.posts];
    state.view = "feed";
    render();
    showToast("Sandbox shared to the feed.");
  } catch (error) {
    showToast(error.message);
  }
}

async function loadMe() {
  const result = await api("/api/me");
  if (result.user) {
    state.user = result.user;
    state.stats = result.stats || {};
  }
}

async function loadAll() {
  if (!state.token) return;
  try {
    await loadMe();
    const [progress, timetable, posts, questions, members] = await Promise.all([
      api("/api/progress"),
      api("/api/timetable"),
      api("/api/posts"),
      api("/api/questions"),
      api("/api/members"),
    ]);
    state.modules = progress.modules?.length ? progress.modules : localModules;
    state.progress = progress.progress || [];
    state.sessions = timetable.sessions || [];
    state.posts = posts.posts?.length ? posts.posts : starterPosts;
    state.postComments = posts.comments || [];
    state.questions = questions.questions || [];
    state.answers = questions.answers || [];
    state.questionComments = questions.comments || [];
    state.members = members.members || [];
  } catch (error) {
    if (state.token) showToast(error.message);
  }
}

function init() {
  bindEvents();
  if (state.token) {
    loadAll()
      .then(() => render())
      .catch(() => {
        state.token = "";
        localStorage.removeItem(sessionKey);
        render();
      });
  } else {
    render();
  }
}

init();
