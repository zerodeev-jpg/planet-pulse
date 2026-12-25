import { SITE, ARTICLES } from "./config.js";

const mainEl = document.getElementById("appMain");
const headerEl = document.getElementById("siteHeader");
const progressWrap = document.getElementById("readProgress");
const progressBar = document.getElementById("readProgressBar");
const searchModal = document.getElementById("searchModal");
const modalSearchInput = document.getElementById("modalSearchInput");
const modalSearchResults = document.getElementById("modalSearchResults");
const toastEl = document.getElementById("toast");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");

let activeTopic = "All";
let inlineQuery = "";
let toastTimer = null;
let tocObserver = null;
let scrollHandler = null;
let modalSelectedIdx = 0;

// Shared flat SVG icons (16px, stroke 1.5)
const ICONS = {
  x: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  arrowRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>`,
  arrowLeft: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg>`,
  arrowUpRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>`,
  reply: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  repost: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>`,
  heart: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  link: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  search: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
  copy: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="13" height="13" x="9" y="9" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
};

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderAvatar(sizeClass = "") {
  const { name, initials, avatarUrl } = SITE.author;
  if (avatarUrl) {
    return `<span class="avatar ${sizeClass}"><img src="${escapeHtml(avatarUrl)}" alt="${escapeHtml(name)}" /></span>`;
  }
  return `<span class="avatar ${sizeClass}" aria-hidden="true">${escapeHtml(initials)}</span>`;
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2200);
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(label);
  } catch {
    const temp = document.createElement("textarea");
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
    showToast(label);
  }
}

function buildXShareUrl(article) {
  const shareUrl = `${window.location.origin}${window.location.pathname}#/article/${article.slug}`;
  const text = `${article.title} — ${SITE.author.handle}`;
  return `https://x.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`;
}

// Hydrate static shell chrome from config.js
function hydrateShell() {
  document.getElementById("brandName").textContent = SITE.brand;
  document.getElementById("footerBrand").textContent = SITE.brand;
  document.getElementById("footerNote").textContent = `Dispatches synced with ${SITE.author.handle} on X`;
  document.getElementById("headerFollowBtn").href = SITE.author.profileUrl;
  document.getElementById("headerFollowLabel").textContent = `Follow ${SITE.author.handle}`;
  document.getElementById("mobileFollowBtn").href = SITE.author.profileUrl;
  document.getElementById("mobileFollowLabel").textContent = `Follow ${SITE.author.handle}`;
  document.getElementById("footerXLink").href = SITE.author.profileUrl;
}

function setActiveNav(routeKey) {
  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.classList.toggle("is-active", el.getAttribute("data-nav") === routeKey);
  });
}

function teardownReaderListeners() {
  if (tocObserver) {
    tocObserver.disconnect();
    tocObserver = null;
  }
  if (scrollHandler) {
    window.removeEventListener("scroll", scrollHandler);
    scrollHandler = null;
  }
  progressWrap.classList.remove("is-visible");
  progressBar.style.transform = "scaleX(0)";
}

function renderBridgeCard() {
  const { name, handle, profileUrl, bio, stats } = SITE.author;
  return `
    <section class="section section-border-top">
      <div class="container">
        <div class="bridge-card">
          <div>
            <div class="bridge-author">
              ${renderAvatar("avatar-lg")}
              <div>
                <h2 class="bridge-name">${escapeHtml(name)}</h2>
                <div class="bridge-handle">${escapeHtml(handle)}</div>
              </div>
            </div>
            <p class="bridge-bio">${escapeHtml(bio)}</p>
            <div class="bridge-stats">
              ${stats
                .map(
                  (s) => `
                  <div>
                    <div class="stat-value">${escapeHtml(s.value)}</div>
                    <div class="stat-label">${escapeHtml(s.label)}</div>
                  </div>`
                )
                .join("")}
            </div>
            <div class="bridge-actions">
              <a href="${escapeHtml(profileUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-accent btn-md">
                ${ICONS.x}
                <span>Follow on X</span>
              </a>
              <button type="button" class="btn btn-secondary btn-md" data-copy-handle>
                ${ICONS.copy}
                <span>Copy handle</span>
              </button>
            </div>
          </div>

          <div class="bridge-notes">
            <p class="bridge-notes-label">Recent notes on X</p>
            ${SITE.recentNotes
              .map(
                (note) => `
                <a href="${escapeHtml(note.url)}" target="_blank" rel="noopener noreferrer" class="note-slip">
                  <div class="note-slip-head">
                    <span>${escapeHtml(handle)}</span>
                    <span>${escapeHtml(note.date)}</span>
                  </div>
                  <p class="note-slip-text">${escapeHtml(note.text)}</p>
                  <div class="note-slip-meta">
                    <span class="note-slip-stats">
                      <span class="x-metric">${ICONS.reply} ${escapeHtml(note.replies)}</span>
                      <span class="x-metric">${ICONS.heart} ${escapeHtml(note.likes)}</span>
                    </span>
                    <span>Open ${ICONS.arrowUpRight}</span>
                  </div>
                </a>`
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}

function getFilteredArticles() {
  const q = inlineQuery.trim().toLowerCase();
  return ARTICLES.filter((a) => {
    const matchTopic = activeTopic === "All" || a.topic === activeTopic;
    if (!matchTopic) return false;
    if (!q) return true;
    return (
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.topic.toLowerCase().includes(q)
    );
  });
}

function renderEssayRowsHtml(items) {
  if (!items.length) {
    return `
      <div class="empty-state">
        <p class="empty-state-title">No matching essays</p>
        <p class="empty-state-desc">Try a different keyword or switch back to all topics.</p>
        <button type="button" class="btn btn-secondary btn-sm" id="resetFiltersBtn">Reset filters</button>
      </div>
    `;
  }
  return items
    .map(
      (a) => `
      <a href="#/article/${escapeHtml(a.slug)}" class="essay-row">
        <span class="essay-row-num">${escapeHtml(a.number)}</span>
        <div class="essay-row-main">
          <h3 class="essay-row-title">${escapeHtml(a.title)}</h3>
          <p class="essay-row-excerpt">${escapeHtml(a.excerpt)}</p>
        </div>
        <span class="essay-row-topic">${escapeHtml(a.topic)}</span>
        <span class="essay-row-time">${escapeHtml(a.readTime)}</span>
        <span class="essay-row-date">${escapeHtml(a.date)}</span>
      </a>`
    )
    .join("");
}

function renderHome() {
  teardownReaderListeners();
  setActiveNav("home");
  document.title = `${SITE.brand} — Dispatches from X`;

  const featured = ARTICLES.find((a) => a.featured) || ARTICLES[0];
  const filtered = getFilteredArticles();

  mainEl.innerHTML = `
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy enter">
          <p class="hero-kicker">
            <span class="hero-kicker-num">${escapeHtml(SITE.author.handle)}</span>
            <span>·</span>
            <span>Dispatches from X</span>
          </p>
          <h1 class="hero-title">${escapeHtml(SITE.tagline)}</h1>
          <p class="hero-subhead">${escapeHtml(SITE.description)}</p>
          <div class="hero-actions">
            <a href="${escapeHtml(SITE.author.profileUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-md">
              ${ICONS.x}
              <span>Follow ${escapeHtml(SITE.author.handle)}</span>
            </a>
            <a href="#/article/${escapeHtml(featured.slug)}" class="btn btn-secondary btn-md">
              <span>Read latest essay</span>
              ${ICONS.arrowRight}
            </a>
          </div>
        </div>

        <div class="hero-moment enter enter-d2">
          <a href="${escapeHtml(featured.xPost.url)}" target="_blank" rel="noopener noreferrer" class="hero-x-slip">
            <div class="x-head">
              <div class="x-author">
                ${renderAvatar()}
                <div class="x-identity">
                  <span class="x-name">${escapeHtml(SITE.author.name)}</span>
                  <span class="x-handle">${escapeHtml(SITE.author.handle)} · ${escapeHtml(featured.xPost.date)}</span>
                </div>
              </div>
              <span class="x-logo-muted">${ICONS.x}</span>
            </div>
            <p class="x-text">${escapeHtml(featured.xPost.text)}</p>
            <div class="x-metrics">
              <span class="x-metric">${ICONS.reply} ${escapeHtml(featured.xPost.replies)}</span>
              <span class="x-metric">${ICONS.repost} ${escapeHtml(featured.xPost.reposts)}</span>
              <span class="x-metric">${ICONS.heart} ${escapeHtml(featured.xPost.likes)}</span>
            </div>
          </a>

          <div class="hero-connector" aria-hidden="true">
            <span class="hero-connector-line"></span>
            <span class="hero-connector-label">Expanded into essay ${escapeHtml(featured.number)}</span>
          </div>

          <a href="#/article/${escapeHtml(featured.slug)}" class="hero-folio">
            <div class="hero-folio-head">
              <span class="dispatch-num">Dispatch ${escapeHtml(featured.number)}</span>
              <span class="hero-folio-meta">
                <span>${escapeHtml(featured.topic)}</span>
                <span>·</span>
                <span>${escapeHtml(featured.readTime)}</span>
              </span>
            </div>
            <h2 class="hero-folio-title">${escapeHtml(featured.title)}</h2>
            <p class="hero-folio-excerpt">${escapeHtml(featured.excerpt)}</p>
            <div class="hero-folio-rule"></div>
            <div class="hero-folio-foot">
              <span class="hero-folio-meta">${escapeHtml(featured.date)}</span>
              <span class="text-action">Read essay ${ICONS.arrowRight}</span>
            </div>
          </a>
        </div>
      </div>
    </section>

    <section class="section section-border-top" id="essaysSection">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">All essays</h2>
          <span class="section-meta" id="essayCount">${String(filtered.length).padStart(2, "0")} published</span>
        </div>

        <div class="archive-controls">
          <div class="topic-tabs" role="tablist" aria-label="Filter essays by topic">
            ${SITE.topics
              .map(
                (t) => `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${activeTopic === t ? "true" : "false"}"
                  class="topic-tab ${activeTopic === t ? "is-active" : ""}"
                  data-topic="${escapeHtml(t)}"
                >${escapeHtml(t)}</button>`
              )
              .join("")}
          </div>

          <div class="inline-search">
            ${ICONS.search}
            <input
              type="search"
              id="inlineSearchInput"
              value="${escapeHtml(inlineQuery)}"
              placeholder="Search"
              aria-label="Filter essays by keyword"
              autocomplete="off"
            />
            <kbd class="keycap">/</kbd>
          </div>
        </div>

        <div class="essay-list" id="essayList">
          ${renderEssayRowsHtml(filtered)}
        </div>
      </div>
    </section>

    ${renderBridgeCard()}
  `;

  bindHomeEvents();
}

function updateArchiveList() {
  const listEl = document.getElementById("essayList");
  const countEl = document.getElementById("essayCount");
  if (!listEl || !countEl) return;

  const filtered = getFilteredArticles();
  countEl.textContent = `${String(filtered.length).padStart(2, "0")} published`;
  listEl.innerHTML = renderEssayRowsHtml(filtered);

  const resetBtn = document.getElementById("resetFiltersBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      activeTopic = "All";
      inlineQuery = "";
      const input = document.getElementById("inlineSearchInput");
      if (input) input.value = "";
      document.querySelectorAll(".topic-tab").forEach((b) => {
        const active = b.getAttribute("data-topic") === "All";
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      updateArchiveList();
    });
  }
}

function bindHomeEvents() {
  document.querySelectorAll(".topic-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTopic = btn.getAttribute("data-topic");
      document.querySelectorAll(".topic-tab").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      updateArchiveList();
    });
  });

  const inlineInput = document.getElementById("inlineSearchInput");
  if (inlineInput) {
    inlineInput.addEventListener("input", (e) => {
      inlineQuery = e.target.value;
      updateArchiveList();
    });
  }

  bindCopyButtons();
  const resetBtn = document.getElementById("resetFiltersBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      activeTopic = "All";
      inlineQuery = "";
      renderHome();
    });
  }
}

function renderTopics() {
  teardownReaderListeners();
  setActiveNav("topics");
  document.title = `Topics — ${SITE.brand}`;

  const topics = SITE.topics.filter((t) => t !== "All");

  mainEl.innerHTML = `
    <section class="about-page">
      <div class="container">
        <div class="section-header enter" style="margin-bottom: 36px;">
          <div>
            <p class="hero-kicker" style="margin-bottom: 12px;">Archive index</p>
            <h1 class="about-title" style="margin-bottom: 0;">Topics</h1>
          </div>
          <span class="section-meta">${String(ARTICLES.length).padStart(2, "0")} essays total</span>
        </div>

        <div class="topics-grid enter enter-d1">
          ${topics
            .map((topic) => {
              const items = ARTICLES.filter((a) => a.topic === topic);
              return `
                <div class="topic-card">
                  <div class="topic-card-head">
                    <h2 class="topic-card-title">${escapeHtml(topic)}</h2>
                    <span class="topic-card-count">${String(items.length).padStart(2, "0")} ${items.length === 1 ? "essay" : "essays"}</span>
                  </div>
                  <div class="topic-card-links">
                    ${items
                      .map(
                        (a) => `
                        <a href="#/article/${escapeHtml(a.slug)}" class="topic-mini-link">
                          <span>${escapeHtml(a.title)}</span>
                          <span class="topic-mini-date">${escapeHtml(a.date.replace(/, \d{4}$/, ""))}</span>
                        </a>`
                      )
                      .join("")}
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    </section>

    ${renderBridgeCard()}
  `;

  bindCopyButtons();
}

function renderAbout() {
  teardownReaderListeners();
  setActiveNav("about");
  document.title = `About — ${SITE.brand}`;

  const { name, handle, role, location, joined, profileUrl } = SITE.author;

  mainEl.innerHTML = `
    <section class="about-page">
      <div class="container about-grid">
        <div class="enter">
          <p class="hero-kicker">About</p>
          <h1 class="about-title">${escapeHtml(SITE.about.headline)}</h1>
          <p class="about-lead">${escapeHtml(SITE.about.lead)}</p>
          <div class="about-body">
            ${SITE.about.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
          </div>

          <div class="principles-list">
            ${SITE.about.principles
              .map(
                (item, idx) => `
                <div class="principle-row">
                  <span class="dispatch-num">${String(idx + 1).padStart(2, "0")}</span>
                  <div>
                    <h2 class="principle-title">${escapeHtml(item.title)}</h2>
                    <p class="principle-detail">${escapeHtml(item.detail)}</p>
                  </div>
                </div>`
              )
              .join("")}
          </div>
        </div>

        <aside class="about-profile-card enter enter-d2">
          <div class="bridge-author">
            ${renderAvatar("avatar-lg")}
            <div>
              <h2 class="bridge-name">${escapeHtml(name)}</h2>
              <div class="bridge-handle">${escapeHtml(handle)}</div>
            </div>
          </div>

          <div class="profile-row-meta">
            <div class="profile-meta-line">
              <span class="profile-meta-key">Focus</span>
              <span class="profile-meta-val">${escapeHtml(role)}</span>
            </div>
            <div class="profile-meta-line">
              <span class="profile-meta-key">Based in</span>
              <span class="profile-meta-val">${escapeHtml(location)}</span>
            </div>
            <div class="profile-meta-line">
              <span class="profile-meta-key">Writing since</span>
              <span class="profile-meta-val">${escapeHtml(joined)}</span>
            </div>
          </div>

          <div class="bridge-actions" style="flex-direction: column; align-items: stretch;">
            <a href="${escapeHtml(profileUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-accent btn-md">
              ${ICONS.x}
              <span>Follow ${escapeHtml(handle)}</span>
            </a>
            <button type="button" class="btn btn-secondary btn-md" data-copy-handle>
              ${ICONS.copy}
              <span>Copy handle</span>
            </button>
          </div>
        </aside>
      </div>
    </section>
  `;

  bindCopyButtons();
}

function renderBlock(block) {
  if (block.type === "p") return `<p>${escapeHtml(block.text)}</p>`;
  if (block.type === "quote") return `<blockquote class="article-quote">${escapeHtml(block.text)}</blockquote>`;
  if (block.type === "ul") {
    return `<ul>${block.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
  }
  if (block.type === "code") {
    return `<pre class="article-code"><code>${escapeHtml(block.text)}</code></pre>`;
  }
  return "";
}

function renderArticle(slug) {
  teardownReaderListeners();
  setActiveNav("home");

  const index = ARTICLES.findIndex((a) => a.slug === slug);
  if (index === -1) {
    renderHome();
    return;
  }

  const article = ARTICLES[index];
  const prev = index > 0 ? ARTICLES[index - 1] : null;
  const next = index < ARTICLES.length - 1 ? ARTICLES[index + 1] : null;

  document.title = `${article.title} — ${SITE.brand}`;

  mainEl.innerHTML = `
    <article class="reader-page" id="articleRoot">
      <div class="container">
        <div class="reader-topbar">
          <a href="#/" class="back-link">
            ${ICONS.arrowLeft}
            <span>All essays</span>
          </a>

          <div class="reader-actions">
            <button type="button" class="btn btn-secondary btn-sm" id="copyArticleLink">
              ${ICONS.link}
              <span>Copy link</span>
            </button>
            <a href="${escapeHtml(buildXShareUrl(article))}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
              ${ICONS.x}
              <span>Share on X</span>
            </a>
          </div>
        </div>

        <div class="reader-layout">
          <aside class="reader-toc" aria-label="On this page">
            <p class="reader-toc-label">Sections</p>
            ${article.sections
              .map(
                (sec, i) => `
                <a href="#${escapeHtml(sec.id)}" class="toc-link ${i === 0 ? "is-active" : ""}" data-toc-link="${escapeHtml(sec.id)}">
                  ${escapeHtml(sec.heading)}
                </a>`
              )
              .join("")}
          </aside>

          <div class="article-column enter">
            <div class="article-meta">
              <span class="dispatch-num">Dispatch ${escapeHtml(article.number)}</span>
              <span class="article-meta-sep">·</span>
              <span>${escapeHtml(article.topic)}</span>
              <span class="article-meta-sep">·</span>
              <span>${escapeHtml(article.date)}</span>
              <span class="article-meta-sep">·</span>
              <span>${escapeHtml(article.readTime)}</span>
            </div>

            <h1 class="article-title">${escapeHtml(article.title)}</h1>
            <p class="article-excerpt">${escapeHtml(article.excerpt)}</p>

            <div class="origin-x-box">
              <div class="origin-x-label">
                <span>Started as a post on X</span>
                <a href="${escapeHtml(article.xPost.url)}" target="_blank" rel="noopener noreferrer" class="origin-x-link">
                  View post ${ICONS.arrowUpRight}
                </a>
              </div>
              <div class="x-head">
                <div class="x-author">
                  ${renderAvatar()}
                  <div class="x-identity">
                    <span class="x-name">${escapeHtml(SITE.author.name)}</span>
                    <span class="x-handle">${escapeHtml(SITE.author.handle)} · ${escapeHtml(article.xPost.date)}</span>
                  </div>
                </div>
                <span class="x-logo-muted">${ICONS.x}</span>
              </div>
              <p class="x-text">${escapeHtml(article.xPost.text)}</p>
              <div class="x-metrics">
                <span class="x-metric">${ICONS.reply} ${escapeHtml(article.xPost.replies)}</span>
                <span class="x-metric">${ICONS.repost} ${escapeHtml(article.xPost.reposts)}</span>
                <span class="x-metric">${ICONS.heart} ${escapeHtml(article.xPost.likes)}</span>
              </div>
            </div>

            <div class="article-body">
              ${article.sections
                .map(
                  (sec) => `
                  <section id="${escapeHtml(sec.id)}">
                    <h2>${escapeHtml(sec.heading)}</h2>
                    ${sec.blocks.map(renderBlock).join("")}
                  </section>`
                )
                .join("")}
            </div>

            <div class="article-author-box">
              <div class="article-author-left">
                ${renderAvatar("avatar-lg")}
                <div>
                  <h2 class="article-author-title">Published by ${escapeHtml(SITE.author.name)}</h2>
                  <p class="article-author-desc">
                    For shorter updates, live notes, and ongoing threads between full dispatches, follow ${escapeHtml(SITE.author.handle)} on X.
                  </p>
                </div>
              </div>
              <div class="article-author-actions">
                <a href="${escapeHtml(SITE.author.profileUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-accent btn-sm">
                  ${ICONS.x}
                  <span>Follow ${escapeHtml(SITE.author.handle)}</span>
                </a>
                <a href="${escapeHtml(article.xPost.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                  <span>Reply on X</span>
                </a>
              </div>
            </div>

            <nav class="article-pager" aria-label="Adjacent essays">
              ${
                prev
                  ? `
                  <a href="#/article/${escapeHtml(prev.slug)}" class="pager-link">
                    <span class="pager-meta">Previous · ${escapeHtml(prev.number)}</span>
                    <span class="pager-title">${escapeHtml(prev.title)}</span>
                  </a>`
                  : `<div></div>`
              }
              ${
                next
                  ? `
                  <a href="#/article/${escapeHtml(next.slug)}" class="pager-link pager-link--next">
                    <span class="pager-meta">Next · ${escapeHtml(next.number)}</span>
                    <span class="pager-title">${escapeHtml(next.title)}</span>
                  </a>`
                  : `<div></div>`
              }
            </nav>
          </div>
        </div>
      </div>
    </article>
  `;

  document.getElementById("copyArticleLink").addEventListener("click", () => {
    const url = `${window.location.origin}${window.location.pathname}#/article/${article.slug}`;
    copyText(url, "Article link copied");
  });

  // Smooth jump links inside TOC
  document.querySelectorAll("[data-toc-link]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.getElementById(link.getAttribute("data-toc-link"));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // GPU-composited reading progress hairline
  progressWrap.classList.add("is-visible");
  const articleEl = document.getElementById("articleRoot");
  scrollHandler = () => {
    const total = Math.max(1, articleEl.scrollHeight - window.innerHeight * 0.65);
    const current = Math.max(0, window.scrollY - articleEl.offsetTop);
    const ratio = Math.min(1, current / total);
    progressBar.style.transform = `scaleX(${ratio})`;
  };
  window.addEventListener("scroll", scrollHandler, { passive: true });
  scrollHandler();

  // Active section highlight in TOC
  const sectionEls = articleEl.querySelectorAll("section[id]");
  if ("IntersectionObserver" in window && sectionEls.length) {
    tocObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            document.querySelectorAll("[data-toc-link]").forEach((l) => {
              l.classList.toggle("is-active", l.getAttribute("data-toc-link") === id);
            });
          }
        });
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    sectionEls.forEach((s) => tocObserver.observe(s));
  }
}

function bindCopyButtons() {
  document.querySelectorAll("[data-copy-handle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyText(SITE.author.handle, `Copied ${SITE.author.handle}`);
    });
  });
}

// Routing
function handleRoute() {
  closeMobileMenu();
  const hash = window.location.hash || "#/";
  if (hash.startsWith("#/article/")) {
    const slug = hash.replace("#/article/", "").split("?")[0];
    renderArticle(slug);
    window.scrollTo({ top: 0, behavior: "instant" });
    return;
  }
  if (hash === "#/topics") {
    renderTopics();
    window.scrollTo({ top: 0, behavior: "instant" });
    return;
  }
  if (hash === "#/about") {
    renderAbout();
    window.scrollTo({ top: 0, behavior: "instant" });
    return;
  }
  renderHome();
  window.scrollTo({ top: 0, behavior: "instant" });
}

// Mobile menu
function closeMobileMenu() {
  mobileNav.hidden = true;
  mobileMenuBtn.setAttribute("aria-expanded", "false");
}

mobileMenuBtn.addEventListener("click", () => {
  const expanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
  mobileMenuBtn.setAttribute("aria-expanded", String(!expanded));
  mobileNav.hidden = expanded;
});

// Theme toggle
document.getElementById("themeToggle").addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute("content", next === "dark" ? "#161513" : "#f7f4ee");
  try {
    localStorage.setItem("planet-pulse-theme", next);
  } catch (_) {}
});

// Footer copy handle
document.getElementById("footerCopyHandle").addEventListener("click", () => {
  copyText(SITE.author.handle, `Copied ${SITE.author.handle}`);
});

// Header hairline on scroll
window.addEventListener(
  "scroll",
  () => {
    headerEl.classList.toggle("is-scrolled", window.scrollY > 8);
  },
  { passive: true }
);

// Quick search modal
function getModalMatches() {
  const q = modalSearchInput.value.trim().toLowerCase();
  if (!q) return ARTICLES;
  return ARTICLES.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.topic.toLowerCase().includes(q)
  );
}

function renderModalResults() {
  const matches = getModalMatches();
  if (!matches.length) {
    modalSearchResults.innerHTML = `<div class="search-empty">No essays match "${escapeHtml(modalSearchInput.value)}"</div>`;
    return;
  }
  modalSelectedIdx = Math.min(modalSelectedIdx, matches.length - 1);
  modalSearchResults.innerHTML = matches
    .map(
      (a, idx) => `
      <a href="#/article/${escapeHtml(a.slug)}" class="search-result-row ${idx === modalSelectedIdx ? "is-selected" : ""}" data-modal-idx="${idx}">
        <div class="search-result-left">
          <span class="dispatch-num">${escapeHtml(a.number)}</span>
          <span class="search-result-title">${escapeHtml(a.title)}</span>
        </div>
        <span class="search-result-meta">${escapeHtml(a.topic)} · ${escapeHtml(a.readTime)}</span>
      </a>`
    )
    .join("");

  modalSearchResults.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeSearchModal);
  });
}

function openSearchModal() {
  searchModal.hidden = false;
  modalSearchInput.value = "";
  modalSelectedIdx = 0;
  renderModalResults();
  requestAnimationFrame(() => modalSearchInput.focus());
}

function closeSearchModal() {
  searchModal.hidden = true;
}

document.getElementById("searchTrigger").addEventListener("click", openSearchModal);
searchModal.addEventListener("click", (e) => {
  if (e.target === searchModal) closeSearchModal();
});
modalSearchInput.addEventListener("input", () => {
  modalSelectedIdx = 0;
  renderModalResults();
});

// Keyboard navigation: / search, Esc close, Arrow keys inside search
window.addEventListener("keydown", (e) => {
  const tag = document.activeElement?.tagName;
  const typing = tag === "INPUT" || tag === "TEXTAREA";

  if (!searchModal.hidden) {
    const matches = getModalMatches();
    if (e.key === "Escape") {
      e.preventDefault();
      closeSearchModal();
    } else if (e.key === "ArrowDown" && matches.length) {
      e.preventDefault();
      modalSelectedIdx = (modalSelectedIdx + 1) % matches.length;
      renderModalResults();
    } else if (e.key === "ArrowUp" && matches.length) {
      e.preventDefault();
      modalSelectedIdx = (modalSelectedIdx - 1 + matches.length) % matches.length;
      renderModalResults();
    } else if (e.key === "Enter" && matches[modalSelectedIdx]) {
      e.preventDefault();
      const slug = matches[modalSelectedIdx].slug;
      closeSearchModal();
      window.location.hash = `#/article/${slug}`;
    }
    return;
  }

  if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey) {
    e.preventDefault();
    openSearchModal();
  } else if (e.key === "Escape" && !mobileNav.hidden) {
    closeMobileMenu();
  }
});

// Init
hydrateShell();
window.addEventListener("hashchange", handleRoute);
handleRoute();
