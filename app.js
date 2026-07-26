const avatarSwatches = [
  "linear-gradient(135deg, #2ad6ac, #5d4bff)",
  "linear-gradient(135deg, #ff705c, #f4bd4f)",
  "linear-gradient(135deg, #101917, #2ad6ac)",
  "linear-gradient(135deg, #5d4bff, #ff70c8)",
  "linear-gradient(135deg, #f4bd4f, #2ad6ac)",
];

const liveApiHost = "syntax-circle-live-service.quantumcupcake.chat" + "g" + "pt.site";
const liveApiBase = `https://${liveApiHost}`;
const sessionKey = "syntax-circle-session";

const rooms = [
  {
    id: "frontend",
    title: "Frontend Foundations",
    focus: "HTML, CSS, responsive layouts and accessibility basics.",
    rhythm: "Post one layout question and one tiny win each week.",
    tags: ["HTML", "CSS", "Responsive"],
    members: 18,
  },
  {
    id: "javascript",
    title: "JavaScript Debug Table",
    focus: "Functions, arrays, objects, DOM events and debugging habits.",
    rhythm: "Bring one error message, one theory and one attempted fix.",
    tags: ["JS", "DOM", "Debug"],
    members: 24,
  },
  {
    id: "git",
    title: "Git Garden",
    focus: "Commits, branches, pull requests and GitHub Pages confidence.",
    rhythm: "Share a commit message and the reason behind it.",
    tags: ["Git", "GitHub", "Deploy"],
    members: 12,
  },
  {
    id: "algorithms",
    title: "Algorithm Arcade",
    focus: "Loops, problem solving, data structures and interview drills.",
    rhythm: "Explain the approach before posting code.",
    tags: ["Loops", "Arrays", "Logic"],
    members: 15,
  },
  {
    id: "career",
    title: "Portfolio Pantry",
    focus: "Project writeups, learner reflections and interview stories.",
    rhythm: "Turn rough progress into one clear evidence paragraph.",
    tags: ["Portfolio", "CV", "Stories"],
    members: 20,
  },
  {
    id: "build",
    title: "Build Buddies",
    focus: "Tiny projects, review swaps and launch checklists.",
    rhythm: "Post what changed, what broke and what you need reviewed.",
    tags: ["Projects", "Review", "Ship"],
    members: 17,
  },
];

const firstThreads = [
  {
    id: "thread-css-layout",
    author: "Mila R.",
    track: "Frontend Foundations",
    avatar: avatarSwatches[0],
    type: "Question",
    room: "frontend",
    tags: "css, grid, mobile",
    body:
      "My cards look neat on desktop but stack awkwardly on mobile. Should I change the grid columns or the card width first?",
    code: ".card-grid {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 14px;\n}\n\n.card-grid > * {\n  flex: 1 1 220px;\n}",
    solved: 3,
    createdAt: "2026-07-26T08:10:00.000Z",
    comments: [
      {
        author: "Thabo N.",
        track: "JavaScript Learner",
        avatar: avatarSwatches[2],
        message: "Start with the grid. Try repeat(auto-fit, minmax(220px, 1fr)) so the layout can breathe.",
        createdAt: "2026-07-26T08:24:00.000Z",
      },
    ],
  },
  {
    id: "thread-form-debug",
    author: "Anele K.",
    track: "Full-Stack Starter",
    avatar: avatarSwatches[1],
    type: "Debug",
    room: "javascript",
    tags: "events, forms, console",
    body:
      "I found the bug: my button was submitting the form before my click handler finished. Changing the type helped.",
    code: '<button type="button" id="save">Save note</button>',
    solved: 5,
    createdAt: "2026-07-26T09:05:00.000Z",
    comments: [
      {
        author: "Noor P.",
        track: "Git and GitHub Builder",
        avatar: avatarSwatches[3],
        message: "Good catch. That is a perfect tiny lesson to add to a project README.",
        createdAt: "2026-07-26T09:16:00.000Z",
      },
    ],
  },
  {
    id: "thread-git-history",
    author: "Lerato M.",
    track: "Git and GitHub Builder",
    avatar: avatarSwatches[4],
    type: "Resource",
    room: "git",
    tags: "commits, github-pages, workflow",
    body:
      "My new study rule: every commit message should finish the sentence 'This change...' It makes my history easier to read.",
    code: "git commit -m \"Add study room filters\"",
    solved: 4,
    createdAt: "2026-07-26T10:20:00.000Z",
    comments: [],
  },
  {
    id: "thread-array-win",
    author: "Kai S.",
    track: "Data Structures Explorer",
    avatar: avatarSwatches[2],
    type: "Win",
    room: "algorithms",
    tags: "arrays, practice, confidence",
    body:
      "I finally explained map, filter and reduce without reading notes. Tiny win, big relief.",
    code: "const passed = scores.filter((score) => score >= 50);",
    solved: 7,
    createdAt: "2026-07-26T11:35:00.000Z",
    comments: [
      {
        author: "Mila R.",
        track: "Frontend Foundations",
        avatar: avatarSwatches[0],
        message: "That is a big milestone. Try teaching it back with one real data example next.",
        createdAt: "2026-07-26T11:42:00.000Z",
      },
    ],
  },
];

const quests = [
  {
    id: "quest-question",
    title: "Ask a sharper question",
    room: "frontend",
    reward: "Better answers from peers.",
    tasks: ["State the goal", "Paste the smallest snippet", "Name what you already tried"],
  },
  {
    id: "quest-debug",
    title: "Debug diary",
    room: "javascript",
    reward: "A reusable problem-solving note.",
    tasks: ["Copy the error", "Write your theory", "Record the fix"],
  },
  {
    id: "quest-commit",
    title: "Commit with context",
    room: "git",
    reward: "Cleaner project history.",
    tasks: ["Write one focused commit", "Explain why it matters", "Push it"],
  },
  {
    id: "quest-review",
    title: "Review swap",
    room: "build",
    reward: "Friendlier peer feedback.",
    tasks: ["Open a live project", "Find one strength", "Suggest one small improvement"],
  },
  {
    id: "quest-story",
    title: "Portfolio proof note",
    room: "career",
    reward: "A stronger project story.",
    tasks: ["Name the user problem", "Describe your build choice", "Point to evidence"],
  },
  {
    id: "quest-logic",
    title: "Explain before code",
    room: "algorithms",
    reward: "Cleaner algorithm thinking.",
    tasks: ["Write the input", "Write the steps", "Then write the code"],
  },
];

const sparks = [
  {
    title: "Tiny Bug Museum",
    body: "Post one bug you fixed, the line that caused it, and the clue that finally helped.",
    type: "Debug",
    room: "javascript",
    tags: "debug, tiny-bug",
  },
  {
    title: "Rubber Duck Relay",
    body: "Explain a concept you learned today as if your study buddy has never seen it before.",
    type: "Question",
    room: "algorithms",
    tags: "explain, practice",
  },
  {
    title: "CSS Outfit Check",
    body: "Share a layout or component and ask for one spacing, colour or responsiveness improvement.",
    type: "Question",
    room: "frontend",
    tags: "css, review",
  },
  {
    title: "Commit Confessional",
    body: "Share a commit message and what the change actually improved for a user.",
    type: "Resource",
    room: "git",
    tags: "git, workflow",
  },
  {
    title: "Portfolio Proof Bite",
    body: "Turn one small build into a two-sentence portfolio note: problem, action, evidence.",
    type: "Win",
    room: "career",
    tags: "portfolio, proof",
  },
];

const buddies = ["Mila R.", "Anele K.", "Noor P.", "Lerato M.", "Kai S.", "Thabo N."];

const pocketSnippet = {
  html: `<main class="study-card">
  <span>Today I learned</span>
  <h1>CSS Grid can adapt without panic.</h1>
  <p>Resize the preview idea in your head: the card stays calm.</p>
  <button>Save tiny win</button>
</main>`,
  css: `.study-card {
  max-width: 520px;
  margin: 48px auto;
  padding: 24px;
  border: 2px solid #14201d;
  border-radius: 12px;
  font-family: system-ui, sans-serif;
  background: #f8fff8;
}

.study-card span {
  color: #0d8069;
  font-weight: 800;
  text-transform: uppercase;
}

.study-card button {
  border: 0;
  border-radius: 10px;
  background: #14201d;
  color: white;
  padding: 10px 14px;
}`,
  js: `document.querySelector("button").addEventListener("click", () => {
  document.querySelector("p").textContent = "Tiny win saved in the circle.";
});`,
};

const state = {
  activeTab: "feed",
  activeEditor: "html",
  signedIn: false,
  liveStatus: "Connecting",
  sessionToken: load(sessionKey, ""),
  remotePosts: {},
  remoteComments: {},
  profile: load("syntax-profile", {
    name: "Guest dev",
    track: "Frontend Foundations",
    goal: "Ship one small project",
    avatar: avatarSwatches[0],
    photo: "",
  }),
  localPosts: load("syntax-posts", firstThreads),
  posts: load("syntax-posts", firstThreads),
  joinedRooms: load("syntax-rooms", {}),
  completedQuests: load("syntax-quests", {}),
  pinnedPosts: load("syntax-pins", []),
  sparkIndex: load("syntax-spark", 0),
  snippet: load("syntax-snippet", pocketSnippet),
  focus: load("syntax-focus", {
    active: false,
    startedAt: 0,
    duration: 20 * 60,
  }),
};

const els = {
  navTabs: document.querySelectorAll("[data-tab]"),
  panels: {
    feed: document.querySelector("#feedPanel"),
    login: document.querySelector("#loginPanel"),
    rooms: document.querySelector("#roomsPanel"),
    lab: document.querySelector("#labPanel"),
    quests: document.querySelector("#questsPanel"),
    profile: document.querySelector("#profilePanel"),
  },
  profilePill: document.querySelector("#profilePill"),
  pillAvatar: document.querySelector("#pillAvatar"),
  pillName: document.querySelector("#pillName"),
  composerAvatar: document.querySelector("#composerAvatar"),
  composerName: document.querySelector("#composerName"),
  heroThreadCount: document.querySelector("#heroThreadCount"),
  dailySparkTitle: document.querySelector("#dailySparkTitle"),
  dailySparkBody: document.querySelector("#dailySparkBody"),
  liveStatus: document.querySelector("#liveStatus"),
  pulseThreads: document.querySelector("#pulseThreads"),
  pulseComments: document.querySelector("#pulseComments"),
  pulsePinned: document.querySelector("#pulsePinned"),
  pulseQuest: document.querySelector("#pulseQuest"),
  searchInput: document.querySelector("#searchInput"),
  roomFilter: document.querySelector("#roomFilter"),
  typeFilter: document.querySelector("#typeFilter"),
  postType: document.querySelector("#postType"),
  postRoom: document.querySelector("#postRoom"),
  postTags: document.querySelector("#postTags"),
  postBody: document.querySelector("#postBody"),
  postCode: document.querySelector("#postCode"),
  pinnedList: document.querySelector("#pinnedList"),
  feedList: document.querySelector("#feedList"),
  postBlueprint: document.querySelector("#postBlueprint"),
  roomGrid: document.querySelector("#roomGrid"),
  questGrid: document.querySelector("#questGrid"),
  htmlEditor: document.querySelector("#htmlEditor"),
  cssEditor: document.querySelector("#cssEditor"),
  jsEditor: document.querySelector("#jsEditor"),
  snippetPreview: document.querySelector("#snippetPreview"),
  quickCheck: document.querySelector("#quickCheck"),
  buddyText: document.querySelector("#buddyText"),
  focusClock: document.querySelector("#focusClock"),
  toggleFocus: document.querySelector("#toggleFocus"),
  profileName: document.querySelector("#profileName"),
  profileTrack: document.querySelector("#profileTrack"),
  profileGoal: document.querySelector("#profileGoal"),
  profilePhoto: document.querySelector("#profilePhoto"),
  avatarRow: document.querySelector("#avatarRow"),
  createHandle: document.querySelector("#createHandle"),
  createName: document.querySelector("#createName"),
  createPassword: document.querySelector("#createPassword"),
  loginHandle: document.querySelector("#loginHandle"),
  loginPassword: document.querySelector("#loginPassword"),
  accountStatus: document.querySelector("#accountStatus"),
  accountNote: document.querySelector("#accountNote"),
  statThreads: document.querySelector("#statThreads"),
  statComments: document.querySelector("#statComments"),
  statRooms: document.querySelector("#statRooms"),
  statQuests: document.querySelector("#statQuests"),
  toast: document.querySelector("#toast"),
};

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function cleanHandle(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function canUseLive() {
  return Boolean(state.sessionToken && state.signedIn);
}

async function liveRequest(path, options = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };
  if (state.sessionToken) headers.Authorization = `Bearer ${state.sessionToken}`;
  const response = await fetch(`${liveApiBase}${path}`, {
    ...options,
    headers,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Live circle request failed.");
  return data;
}

function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "SC";
}

function cleanPhotoUrl(value) {
  const url = String(value || "").trim();
  if (!url || !/^https?:\/\//i.test(url)) return "";
  return url.replace(/["\\\n\r]/g, "");
}

function paintAvatar(element, name, avatar, photo = "") {
  const picture = cleanPhotoUrl(photo);
  element.style.setProperty("--avatar", avatar || avatarSwatches[0]);
  element.style.backgroundImage = picture ? `url("${picture}")` : "";
  element.classList.toggle("has-photo", Boolean(picture));
  element.textContent = picture ? "" : initials(name);
}

function formatDate(value) {
  return new Intl.DateTimeFormat("en-ZA", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => els.toast.classList.remove("show"), 2200);
}

function setLiveStatus(message) {
  state.liveStatus = message;
  if (els.liveStatus) els.liveStatus.textContent = message;
}

function renderAccount() {
  if (!els.accountStatus) return;
  if (state.signedIn) {
    els.accountStatus.textContent = `${state.profile.name} is signed in`;
    els.accountNote.textContent =
      "Threads, replies and profile changes now sync through the live circle. Other signed-in learners can see and reply to your posts.";
    els.pillName.textContent = state.profile.name;
    setLiveStatus("Signed in");
    return;
  }
  els.accountStatus.textContent = "Guest mode";
  els.accountNote.textContent =
    "You can browse the circle now. Sign in to publish threads, reply, and carry your profile between devices.";
  setLiveStatus("Ready");
}

async function publishProfile() {
  if (!canUseLive()) return;
  const profile = {
    name: state.profile.name,
    track: state.profile.track,
    goal: state.profile.goal,
    avatar: state.profile.avatar,
    photo: cleanPhotoUrl(state.profile.photo),
  };
  try {
    const data = await liveRequest("/api/profile", {
      method: "PATCH",
      body: JSON.stringify(profile),
    });
    applySignedInProfile(data.user);
  } catch (error) {
    showToast(error.message);
  }
}

function applySignedInProfile(profile = {}) {
  state.profile = {
    name: profile.name || state.profile.name || "Guest dev",
    track: profile.track || state.profile.track || "Frontend Foundations",
    goal: profile.goal || state.profile.goal || "Ship one small project",
    avatar: profile.avatar || state.profile.avatar || avatarSwatches[0],
    photo: cleanPhotoUrl(profile.photo || state.profile.photo),
  };
  save("syntax-profile", state.profile);
  renderProfilePills();
  renderProfile();
  renderAccount();
}

function roomName(roomId) {
  return rooms.find((room) => room.id === roomId)?.title ?? roomId;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function switchTab(tabId) {
  state.activeTab = tabId;
  els.navTabs.forEach((button) => button.classList.toggle("active", button.dataset.tab === tabId));
  Object.entries(els.panels).forEach(([id, panel]) => panel.classList.toggle("active", id === tabId));
  if (tabId === "profile") renderProfile();
}

function renderProfilePills() {
  const name = state.profile.name || "Guest dev";
  [els.pillAvatar, els.composerAvatar].forEach((avatar) => {
    paintAvatar(avatar, name, state.profile.avatar, state.profile.photo);
  });
  els.pillName.textContent = name;
  els.composerName.textContent = name;
}

function activeSpark() {
  return sparks[state.sparkIndex % sparks.length];
}

function renderSpark() {
  const spark = activeSpark();
  els.dailySparkTitle.textContent = spark.title;
  els.dailySparkBody.textContent = spark.body;
}

function useSpark() {
  const spark = activeSpark();
  els.postType.value = spark.type;
  els.postRoom.value = spark.room;
  els.postTags.value = spark.tags;
  els.postBody.value = spark.body;
  switchTab("feed");
  document.querySelector("#composerCard").scrollIntoView({ behavior: "smooth", block: "start" });
  showToast("Spark loaded into the composer.");
}

function nextSpark() {
  state.sparkIndex = (state.sparkIndex + 1) % sparks.length;
  save("syntax-spark", state.sparkIndex);
  renderSpark();
}

function nextOpenQuest() {
  return quests.find((quest) => !state.completedQuests[quest.id]) ?? quests[0];
}

function renderPulse() {
  const commentCount = state.posts.reduce((total, post) => total + post.comments.length, 0);
  const nextQuest = nextOpenQuest();
  els.pulseThreads.textContent = state.posts.length;
  els.pulseComments.textContent = commentCount;
  els.pulsePinned.textContent = state.pinnedPosts.length;
  els.pulseQuest.textContent = nextQuest ? nextQuest.title : "Complete";
}

function normalizeLivePost(data, id) {
  if (!data || !data.body) return null;
  return {
    id,
    author: data.author || "Circle learner",
    track: data.track || "Frontend Foundations",
    avatar: data.avatar || avatarSwatches[0],
    photo: cleanPhotoUrl(data.photo),
    type: data.type || "Question",
    room: data.room || "frontend",
    tags: data.tags || "study",
    body: data.body || "",
    code: data.code || "",
    solved: Number(data.solved || 0),
    createdAt: data.createdAt || new Date().toISOString(),
    userId: data.userId || "",
    live: true,
    comments: [],
  };
}

function normalizeLiveComment(data, id) {
  if (!data || !data.message || !data.postId) return null;
  return {
    id,
    postId: data.postId,
    author: data.author || "Circle learner",
    track: data.track || "Frontend Foundations",
    avatar: data.avatar || avatarSwatches[0],
    photo: cleanPhotoUrl(data.photo),
    message: data.message,
    createdAt: data.createdAt || new Date().toISOString(),
    userId: data.userId || "",
  };
}

function commentsForPost(postId) {
  return Object.values(state.remoteComments)
    .filter((comment) => comment.postId === postId)
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
}

function rebuildLiveFeed() {
  const remotePosts = Object.values(state.remotePosts)
    .map((post) => ({
      ...post,
      comments: commentsForPost(post.id),
    }))
    .filter((post) => post.body);
  const remoteIds = new Set(remotePosts.map((post) => post.id));
  const localPosts = state.localPosts
    .filter((post) => !remoteIds.has(post.id))
    .map((post) => ({
      ...post,
      comments: [...post.comments, ...commentsForPost(post.id)],
    }));
  state.posts = [...remotePosts, ...localPosts].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  if (els.feedList) renderFeed();
  if (els.statThreads) renderStats();
}

function renderPinned() {
  const pinned = state.pinnedPosts
    .map((id) => state.posts.find((post) => post.id === id))
    .filter(Boolean);

  if (pinned.length === 0) {
    els.pinnedList.innerHTML = '<div class="empty-state"><h3>No pinned threads yet</h3><p>Pin useful threads from the feed to build your study stack.</p></div>';
    return;
  }

  els.pinnedList.innerHTML = pinned
    .map(
      (post) => `
        <button class="pinned-item" data-pin-jump="${post.id}" type="button">
          <span>${escapeHtml(post.type)} / ${escapeHtml(roomName(post.room))}</span>
          <strong>${escapeHtml(post.body.slice(0, 92))}${post.body.length > 92 ? "..." : ""}</strong>
        </button>
      `,
    )
    .join("");

  document.querySelectorAll("[data-pin-jump]").forEach((button) => {
    button.addEventListener("click", () => {
      els.searchInput.value = "";
      els.roomFilter.value = "all";
      els.typeFilter.value = "all";
      renderFeed();
      showToast("Pinned thread is in the feed below.");
    });
  });
}

function renderFilters() {
  const options = rooms.map((room) => `<option value="${room.id}">${escapeHtml(room.title)}</option>`).join("");
  els.roomFilter.insertAdjacentHTML("beforeend", options);
  els.postRoom.innerHTML = options;
}

function renderFeed() {
  const search = els.searchInput.value.trim().toLowerCase();
  const room = els.roomFilter.value;
  const type = els.typeFilter.value;
  const filtered = state.posts.filter((post) => {
    const haystack = [post.author, post.track, post.type, roomName(post.room), post.tags, post.body, post.code]
      .join(" ")
      .toLowerCase();
    return (room === "all" || post.room === room) && (type === "all" || post.type === type) && haystack.includes(search);
  });

  els.heroThreadCount.textContent = state.posts.length;
  els.feedList.innerHTML = "";
  renderPinned();
  renderPulse();

  if (filtered.length === 0) {
    els.feedList.innerHTML = `
      <div class="empty-state">
        <h3>No threads found</h3>
        <p>Try a broader search, switch rooms, or start the thread you hoped to find.</p>
      </div>`;
    return;
  }

  filtered.forEach((post) => {
    const node = els.postBlueprint.firstElementChild.cloneNode(true);
    const avatar = node.querySelector(".post-avatar");
    paintAvatar(avatar, post.author, post.avatar, post.photo);
    node.querySelector(".post-head h3").textContent = post.author;
    node.querySelector(".post-head p").textContent = `${post.track} / ${formatDate(post.createdAt)}`;
    node.querySelector(".post-type").textContent = post.type;
    node.querySelector(".post-meta").innerHTML = `
      <span>${escapeHtml(roomName(post.room))}</span>
      <span>${escapeHtml(post.tags || "study")}</span>
    `;
    node.querySelector(".post-body").textContent = post.body;
    node.querySelector(".post-code").textContent = post.code || "";
    node.querySelector(".solve-count").textContent = `${post.solved} solved-this taps`;
    const pinButton = node.querySelector(".pin-button");
    const pinned = state.pinnedPosts.includes(post.id);
    pinButton.textContent = pinned ? "Unpin" : "Pin";
    pinButton.addEventListener("click", () => {
      if (state.pinnedPosts.includes(post.id)) {
        state.pinnedPosts = state.pinnedPosts.filter((id) => id !== post.id);
        showToast("Thread removed from pinned stack.");
      } else {
        state.pinnedPosts = [post.id, ...state.pinnedPosts].slice(0, 8);
        showToast("Thread pinned to your study stack.");
      }
      save("syntax-pins", state.pinnedPosts);
      renderFeed();
      renderStats();
    });
    node.querySelector(".solve-button").addEventListener("click", async () => {
      if (!state.signedIn) {
        switchTab("login");
        showToast("Sign in to mark a thread helpful.");
        return;
      }
      if (post.live) {
        try {
          const data = await liveRequest("/api/solve", {
            method: "POST",
            body: JSON.stringify({ postId: post.id }),
          });
          state.remotePosts[post.id] = {
            ...state.remotePosts[post.id],
            solved: data.post.solved,
          };
        } catch (error) {
          showToast(error.message);
          return;
        }
      } else {
        post.solved += 1;
        state.localPosts = state.localPosts.map((item) => (item.id === post.id ? post : item));
        save("syntax-posts", state.localPosts);
      }
      showToast("Nice. Marked as helpful.");
      rebuildLiveFeed();
      renderStats();
    });

    const comments = node.querySelector(".comments");
    comments.innerHTML = post.comments
      .map(
        (comment) => `
          <div class="comment">
            <strong>${escapeHtml(comment.author)}</strong>
            <span>${escapeHtml(comment.track)} / ${formatDate(comment.createdAt)}</span>
            <p>${escapeHtml(comment.message)}</p>
          </div>`,
      )
      .join("");

    const commentInput = node.querySelector(".comment-form input");
    node.querySelector(".comment-form button").addEventListener("click", async () => {
      const message = commentInput.value.trim();
      if (!message) return;
      if (!canUseLive()) {
        switchTab("login");
        showToast("Sign in to reply to the live circle.");
        return;
      }
      if (post.live) {
        try {
          const data = await liveRequest("/api/comments", {
            method: "POST",
            body: JSON.stringify({ postId: post.id, message }),
          });
          state.remoteComments[data.comment.id] = normalizeLiveComment(data.comment, data.comment.id);
        } catch (error) {
          showToast(error.message);
          return;
        }
      } else {
        post.comments.push({
          author: state.profile.name,
          track: state.profile.track,
          avatar: state.profile.avatar,
          photo: cleanPhotoUrl(state.profile.photo),
          message,
          createdAt: new Date().toISOString(),
        });
        state.localPosts = state.localPosts.map((item) => (item.id === post.id ? post : item));
        save("syntax-posts", state.localPosts);
      }
      commentInput.value = "";
      showToast("Reply added.");
      rebuildLiveFeed();
    });

    els.feedList.appendChild(node);
  });
}

async function publishPost() {
  const body = els.postBody.value.trim();
  if (!body) return;
  if (!canUseLive()) {
    switchTab("login");
    showToast("Sign in to publish to the live circle.");
    return;
  }
  const post = {
    type: els.postType.value,
    room: els.postRoom.value,
    tags: els.postTags.value.trim(),
    body,
    code: els.postCode.value.trim(),
  };
  try {
    const data = await liveRequest("/api/posts", {
      method: "POST",
      body: JSON.stringify(post),
    });
    state.remotePosts[data.post.id] = normalizeLivePost(data.post, data.post.id);
    rebuildLiveFeed();
    els.postBody.value = "";
    els.postCode.value = "";
    els.postTags.value = "";
    showToast("Thread published to the live circle.");
    switchTab("feed");
  } catch (error) {
    showToast(error.message);
  }
}

function applyStarter(starter) {
  const starters = {
    debug: {
      type: "Debug",
      room: "javascript",
      tags: "debug, help",
      body:
        "I am trying to fix:\n\nExpected result:\n\nActual result:\n\nWhat I already tried:\n\nSmallest clue I found:",
      code: "// Paste the smallest snippet that shows the problem",
    },
    review: {
      type: "Question",
      room: "build",
      tags: "review, project",
      body:
        "I need feedback on this small build. Please look at:\n\n1. Clarity\n2. Responsiveness\n3. One improvement I should make next",
      code: "",
    },
    win: {
      type: "Win",
      room: "career",
      tags: "tiny-win, portfolio",
      body:
        "Tiny win:\n\nWhat changed:\n\nWhat I learned:\n\nHow I can show this in my portfolio:",
      code: "",
    },
    resource: {
      type: "Resource",
      room: "git",
      tags: "resource, study-note",
      body:
        "Resource or study note:\n\nWhy it helped:\n\nBest part to remember:\n\nWho should use it:",
      code: "",
    },
  };
  const selected = starters[starter];
  if (!selected) return;
  els.postType.value = selected.type;
  els.postRoom.value = selected.room;
  els.postTags.value = selected.tags;
  els.postBody.value = selected.body;
  els.postCode.value = selected.code;
  showToast("Thread starter loaded.");
}

function matchBuddy() {
  const joined = Object.entries(state.joinedRooms)
    .filter(([, joinedRoom]) => joinedRoom)
    .map(([roomId]) => roomId);
  const roomId = joined[0] ?? rooms[Math.floor(Math.random() * rooms.length)].id;
  const buddyPool = buddies.filter((name) => name !== state.profile.name);
  const buddy = buddyPool[Math.floor(Math.random() * buddyPool.length)] ?? buddies[0];
  const room = roomName(roomId);
  els.buddyText.textContent = `${buddy} would be a good ${room} partner today. Try a 20-minute sprint: one person explains the problem, the other asks only clarifying questions, then swap.`;
  showToast("Study buddy plan ready.");
}

function renderRooms() {
  els.roomGrid.innerHTML = rooms
    .map(
      (room) => `
        <article class="room-card ${state.joinedRooms[room.id] ? "joined" : ""}">
          <p class="eyebrow">${room.members + Number(Boolean(state.joinedRooms[room.id]))} learners</p>
          <h3>${escapeHtml(room.title)}</h3>
          <p>${escapeHtml(room.focus)}</p>
          <div class="room-tags">${room.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
          <p>${escapeHtml(room.rhythm)}</p>
          <button class="${state.joinedRooms[room.id] ? "secondary-action" : "primary-action"} join-room" data-room="${room.id}" type="button">
            ${state.joinedRooms[room.id] ? "Leave room" : "Join room"}
          </button>
        </article>`,
    )
    .join("");

  document.querySelectorAll(".join-room").forEach((button) => {
    button.addEventListener("click", () => {
      const roomId = button.dataset.room;
      state.joinedRooms[roomId] = !state.joinedRooms[roomId];
      save("syntax-rooms", state.joinedRooms);
      showToast(state.joinedRooms[roomId] ? "Room joined." : "Room left.");
      renderRooms();
      renderStats();
    });
  });
}

function renderQuests() {
  els.questGrid.innerHTML = quests
    .map(
      (quest) => `
        <article class="quest-card ${state.completedQuests[quest.id] ? "done" : ""}">
          <p class="eyebrow">${escapeHtml(roomName(quest.room))}</p>
          <h3>${escapeHtml(quest.title)}</h3>
          <p>${escapeHtml(quest.reward)}</p>
          <ul>${quest.tasks.map((task) => `<li>${escapeHtml(task)}</li>`).join("")}</ul>
          <button class="${state.completedQuests[quest.id] ? "secondary-action" : "primary-action"} complete-quest" data-quest="${quest.id}" type="button">
            ${state.completedQuests[quest.id] ? "Reopen quest" : "Mark complete"}
          </button>
        </article>`,
    )
    .join("");

  document.querySelectorAll(".complete-quest").forEach((button) => {
    button.addEventListener("click", () => {
      const questId = button.dataset.quest;
      state.completedQuests[questId] = !state.completedQuests[questId];
      save("syntax-quests", state.completedQuests);
      showToast(state.completedQuests[questId] ? "Quest marked complete." : "Quest reopened.");
      renderQuests();
      renderStats();
    });
  });
}

function setEditor(editor) {
  state.activeEditor = editor;
  document.querySelectorAll("[data-editor]").forEach((button) => {
    button.classList.toggle("active", button.dataset.editor === editor);
  });
  document.querySelectorAll(".editor").forEach((textarea) => textarea.classList.remove("active"));
  document.querySelector(`#${editor}Editor`).classList.add("active");
}

function syncSnippetFromEditors() {
  state.snippet = {
    html: els.htmlEditor.value,
    css: els.cssEditor.value,
    js: els.jsEditor.value,
  };
  save("syntax-snippet", state.snippet);
}

function renderSnippetEditors() {
  els.htmlEditor.value = state.snippet.html;
  els.cssEditor.value = state.snippet.css;
  els.jsEditor.value = state.snippet.js;
  runPreview();
}

function runPreview() {
  syncSnippetFromEditors();
  const srcdoc = `<!doctype html>
    <html>
      <head>
        <meta charset="utf-8">
        <style>${state.snippet.css}</style>
      </head>
      <body>
        ${state.snippet.html}
        <script>${state.snippet.js.replaceAll("</script", "<\\/script")}<\/script>
      </body>
    </html>`;
  els.snippetPreview.srcdoc = srcdoc;
  renderQuickCheck();
}

function renderQuickCheck() {
  const checks = [
    state.snippet.html.includes("<button") ? "Button present" : "Add an interactive button",
    state.snippet.css.includes("border-radius") ? "Shape styling present" : "Try a radius or border",
    state.snippet.js.includes("addEventListener") ? "Event listener present" : "Try a simple event listener",
  ];
  els.quickCheck.innerHTML = checks.map((check) => `<span>${escapeHtml(check)}</span>`).join("");
}

async function saveSnippetAsPost() {
  if (!canUseLive()) {
    switchTab("login");
    showToast("Sign in to share a snippet for feedback.");
    return;
  }
  const post = {
    type: "Debug",
    room: "build",
    tags: "snippet-lab, review",
    body: "I saved this snippet from the lab for peer review. What should I improve first?",
    code: `${state.snippet.html}\n\n/* CSS */\n${state.snippet.css}\n\n// JS\n${state.snippet.js}`,
  };
  try {
    const data = await liveRequest("/api/posts", {
      method: "POST",
      body: JSON.stringify(post),
    });
    state.remotePosts[data.post.id] = normalizeLivePost(data.post, data.post.id);
    showToast("Snippet saved as a feedback thread.");
    rebuildLiveFeed();
    switchTab("feed");
  } catch (error) {
    showToast(error.message);
  }
}

async function copySnippet() {
  syncSnippetFromEditors();
  const text = `${state.snippet.html}\n\n/* CSS */\n${state.snippet.css}\n\n// JS\n${state.snippet.js}`;
  try {
    await navigator.clipboard.writeText(text);
    showToast("Snippet copied.");
  } catch {
    showToast("Copy blocked by the browser. You can still select the code manually.");
  }
}

function renderProfile() {
  els.profileName.value = state.profile.name;
  els.profileTrack.value = state.profile.track;
  els.profileGoal.value = state.profile.goal;
  els.profilePhoto.value = state.profile.photo || "";
  els.avatarRow.innerHTML = avatarSwatches
    .map(
      (swatch) => `
        <button class="${state.profile.avatar === swatch ? "active" : ""}" data-avatar="${escapeHtml(swatch)}" style="--swatch: ${swatch}" type="button" aria-label="Select avatar colour"></button>
      `,
    )
    .join("");
  document.querySelectorAll("[data-avatar]").forEach((button) => {
    button.addEventListener("click", () => {
      state.profile.avatar = button.dataset.avatar;
      save("syntax-profile", state.profile);
      renderProfile();
      renderProfilePills();
    });
  });
  renderStats();
}

function saveProfile() {
  state.profile = {
    name: els.profileName.value.trim() || "Guest dev",
    track: els.profileTrack.value,
    goal: els.profileGoal.value.trim() || "Ship one small project",
    avatar: state.profile.avatar,
    photo: cleanPhotoUrl(els.profilePhoto.value),
  };
  save("syntax-profile", state.profile);
  renderProfilePills();
  renderFeed();
  renderProfile();
  publishProfile();
  renderAccount();
}

function finishSignIn(user, token) {
  state.signedIn = true;
  state.sessionToken = token;
  save(sessionKey, token);
  setLiveStatus("Signed in");
  applySignedInProfile(user);
  fetchLiveFeed();
  showToast("Welcome to the live circle.");
}

async function createAccount() {
  const handle = cleanHandle(els.createHandle.value);
  const displayName = els.createName.value.trim();
  const password = els.createPassword.value;
  if (handle.length < 3) {
    showToast("Choose a study handle with at least 3 characters.");
    return;
  }
  if (password.length < 8) {
    showToast("Use a password with at least 8 characters.");
    return;
  }
  setLiveStatus("Creating");
  try {
    const data = await liveRequest("/api/signup", {
      method: "POST",
      body: JSON.stringify({
        handle,
        name: displayName || handle,
        password,
        track: state.profile.track,
        goal: state.profile.goal,
        avatar: state.profile.avatar,
        photo: state.profile.photo,
      }),
    });
    els.createPassword.value = "";
    finishSignIn(data.user, data.token);
  } catch (error) {
    setLiveStatus("Ready");
    showToast(error.message);
  }
}

async function signIn() {
  const handle = cleanHandle(els.loginHandle.value);
  const password = els.loginPassword.value;
  if (!handle || !password) {
    showToast("Enter your handle and password.");
    return;
  }
  setLiveStatus("Signing in");
  try {
    const data = await liveRequest("/api/login", {
      method: "POST",
      body: JSON.stringify({ handle, password }),
    });
    els.loginPassword.value = "";
    finishSignIn(data.user, data.token);
  } catch (error) {
    setLiveStatus("Ready");
    showToast(error.message);
  }
}

function signOut() {
  state.signedIn = false;
  state.sessionToken = "";
  localStorage.removeItem(sessionKey);
  state.profile = {
    name: "Guest dev",
    track: "Frontend Foundations",
    goal: "Ship one small project",
    avatar: avatarSwatches[0],
    photo: "",
  };
  save("syntax-profile", state.profile);
  renderProfilePills();
  renderProfile();
  renderAccount();
  switchTab("login");
  showToast("Signed out.");
}

function renderStats() {
  els.statThreads.textContent = state.posts.filter((post) => post.author === state.profile.name).length;
  els.statComments.textContent = state.posts.reduce(
    (total, post) => total + post.comments.filter((comment) => comment.author === state.profile.name).length,
    0,
  );
  els.statRooms.textContent = Object.values(state.joinedRooms).filter(Boolean).length;
  els.statQuests.textContent = Object.values(state.completedQuests).filter(Boolean).length;
  renderPulse();
}

function exportWorkspace() {
  const payload = {
    profile: state.profile,
    posts: state.posts,
    joinedRooms: state.joinedRooms,
    completedQuests: state.completedQuests,
    pinnedPosts: state.pinnedPosts,
    sparkIndex: state.sparkIndex,
    snippet: state.snippet,
    exportedAt: new Date().toISOString(),
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "syntax-circle-workspace.json";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
  showToast("Workspace export started.");
}

function resetWorkspace() {
  if (!confirm("Reset Syntax Circle data on this device?")) return;
  ["syntax-profile", "syntax-posts", "syntax-rooms", "syntax-quests", "syntax-pins", "syntax-spark", "syntax-snippet", "syntax-focus"]
    .forEach((key) => localStorage.removeItem(key));
  window.location.reload();
}

function focusRemaining() {
  if (!state.focus.active) return state.focus.duration;
  return Math.max(0, state.focus.duration - Math.floor((Date.now() - state.focus.startedAt) / 1000));
}

function formatClock(seconds) {
  const mins = Math.floor(seconds / 60).toString().padStart(2, "0");
  const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}

function renderFocus() {
  const remaining = focusRemaining();
  els.focusClock.textContent = formatClock(remaining);
  els.toggleFocus.textContent = state.focus.active ? "Pause" : "Start";
  if (state.focus.active && remaining === 0) {
    state.focus.active = false;
    save("syntax-focus", state.focus);
  }
}

function toggleFocus() {
  if (state.focus.active) {
    state.focus.duration = focusRemaining();
    state.focus.active = false;
  } else {
    state.focus.active = true;
    state.focus.startedAt = Date.now();
    if (state.focus.duration <= 0) state.focus.duration = 20 * 60;
  }
  save("syntax-focus", state.focus);
  renderFocus();
}

async function fetchLiveFeed() {
  try {
    const data = await liveRequest("/api/posts", { method: "GET" });
    state.remotePosts = {};
    state.remoteComments = {};
    (data.posts || []).forEach((post) => {
      state.remotePosts[post.id] = normalizeLivePost(post, post.id);
    });
    (data.comments || []).forEach((comment) => {
      state.remoteComments[comment.id] = normalizeLiveComment(comment, comment.id);
    });
    rebuildLiveFeed();
    if (!state.signedIn) setLiveStatus("Ready");
  } catch {
    setLiveStatus("Offline");
  }
}

async function startLiveCircle() {
  setLiveStatus("Ready");
  if (state.sessionToken) {
    try {
      const data = await liveRequest("/api/me", { method: "GET" });
      if (data.user) {
        state.signedIn = true;
        applySignedInProfile(data.user);
      } else {
        state.sessionToken = "";
        localStorage.removeItem(sessionKey);
      }
    } catch {
      state.sessionToken = "";
      localStorage.removeItem(sessionKey);
    }
  }
  await fetchLiveFeed();
  renderAccount();
  window.setInterval(fetchLiveFeed, 12000);
}

function bindEvents() {
  els.navTabs.forEach((button) => button.addEventListener("click", () => switchTab(button.dataset.tab)));
  document.querySelector("#homeButton").addEventListener("click", () => switchTab("feed"));
  els.profilePill.addEventListener("click", () => switchTab(state.signedIn ? "profile" : "login"));
  document.querySelector("#openComposer").addEventListener("click", () => {
    switchTab("feed");
    document.querySelector("#composerCard").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  document.querySelector("#openLab").addEventListener("click", () => switchTab("lab"));
  document.querySelector("#openLogin").addEventListener("click", () => switchTab("login"));
  document.querySelector("#useSpark").addEventListener("click", useSpark);
  document.querySelector("#nextSpark").addEventListener("click", nextSpark);
  document.querySelectorAll("[data-starter]").forEach((button) => {
    button.addEventListener("click", () => applyStarter(button.dataset.starter));
  });
  document.querySelector("#clearPins").addEventListener("click", () => {
    state.pinnedPosts = [];
    save("syntax-pins", state.pinnedPosts);
    renderPinned();
    renderPulse();
    showToast("Pinned stack cleared.");
  });
  document.querySelector("#publishPost").addEventListener("click", publishPost);
  [els.searchInput, els.roomFilter, els.typeFilter].forEach((control) => control.addEventListener("input", renderFeed));
  document.querySelectorAll("[data-editor]").forEach((button) => {
    button.addEventListener("click", () => setEditor(button.dataset.editor));
  });
  document.querySelector("#runPreview").addEventListener("click", runPreview);
  document.querySelector("#resetSnippet").addEventListener("click", () => {
    state.snippet = { ...pocketSnippet };
    save("syntax-snippet", state.snippet);
    renderSnippetEditors();
  });
  document.querySelector("#copySnippet").addEventListener("click", copySnippet);
  document.querySelector("#saveSnippetPost").addEventListener("click", saveSnippetAsPost);
  document.querySelector("#matchBuddy").addEventListener("click", matchBuddy);
  document.querySelector("#toggleFocus").addEventListener("click", toggleFocus);
  document.querySelector("#saveProfile").addEventListener("click", saveProfile);
  document.querySelector("#createAccount").addEventListener("click", createAccount);
  document.querySelector("#signIn").addEventListener("click", signIn);
  document.querySelector("#signOut").addEventListener("click", signOut);
  document.querySelector("#exportWorkspace").addEventListener("click", exportWorkspace);
  document.querySelector("#resetWorkspace").addEventListener("click", resetWorkspace);
}

function init() {
  bindEvents();
  renderFilters();
  renderSpark();
  renderProfilePills();
  renderFeed();
  renderRooms();
  renderQuests();
  renderSnippetEditors();
  renderProfile();
  renderFocus();
  renderAccount();
  startLiveCircle();
  window.setInterval(renderFocus, 1000);
}

init();
