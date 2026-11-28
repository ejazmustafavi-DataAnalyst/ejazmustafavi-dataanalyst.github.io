/* ============================================
   CONFIG
   ============================================ */
const GITHUB_USERNAME = "ejazmustafavi-DataAnalyst";
const GITHUB_REPO_BASE = "ejazmustafavi-dataanalyst.github.io";
const RAW_BASE = `https://raw.githubusercontent.com/${GITHUB_USERNAME}/${GITHUB_REPO_BASE}/main`;
const THUMB_BASE = `${RAW_BASE}/thumbnail/`;
const THUMB_FALLBACK = `${THUMB_BASE}thumTemp.png`;

const EXCLUDED_REPOS = [
  "ejazmustafavi-dataanalyst.github.io",
  "ejazmustafavi-DataAnalyst"
];

const PINNED = [
  "CDM-analytics-dashboard",
  "Nexus_AI_internship_projects",
  "Decodelabs_internship_projects",
  "ShopKart_India_Ecommerce",
  "ATM_Transaction_Analysis_Power-BI",
  "CreditCardFinancialReportPBI",
  "CarSaleAnalysis",
  "Marketing_Analytics_Dashboard_by_Power_BI",
  "HR_DataAnalyticsDashboard"
];

const CERTIFICATES = [
  { name: "Power BI Program Certificate",                                 file: "MuhammadEjaz_PowerBI.pdf",               issuer: "Accounts Expert",                      icon: "🎓" },
  { name: "Google Data Analytics Professional Certificate",               file: "Google DataAnalytics_certificate.pdf",               issuer: "Google",                      icon: "🎓" },
  { name: "AI using Python Certificate by DigiSkill",                     file: "AI_using_Python_Certificate.pdf",                     issuer: "DigiSkill",                   icon: "💡" },
  { name: "Google Business Intelligence Certificate",                     file: "google business intelligence.pdf",                    issuer: "Google",                      icon: "📊" },
  { name: "Data Analytics & Business Intelligence Certificate by DigiSkill", file: "DataAnalytics_Certificate_by_DigiSkill.pdf",       issuer: "DigiSkill",                   icon: "💡" },
  { name: "Google Batch Certificate",                                     file: "google batch.pdf",                                    issuer: "Google",                      icon: "📋" },
  { name: "DecodeLabs Data Analyst Internship Certificate",               file: "Decode Data Analyst_Certificate.pdf",                 issuer: "Decodelabs",                  icon: "🔍" },
  { name: "Nexus Data Analyst Internship Certificate",                    file: "Nexus Data Analyst Certificate.pdf",                  issuer: "Nexus AI",                    icon: "🤖" },
  { name: "Power BI & AI Certificate",                                    file: "PowerBI with AI certificate.pdf",                     issuer: "Exodus Experts",              icon: "📈" },
  { name: "Power BI Certificate",                                         file: "powerBI certificate.pdf",                             issuer: "Anexas Europe (UAE)",         icon: "📉" },
  { name: "Advanced MS Excel Certificate",                                file: "advance ms excel Certificate.pdf",                    issuer: "Microsoft",                   icon: "📗" },
  { name: "Claude 101 Course Certificate by Anthropic",                   file: "Claude 101 course Certificate_by_Anthropic.pdf",      issuer: "Anthropic",                   icon: "🤖" },
  { name: "Creative Writing Certificate",                                 file: "creative writing certificate.pdf",                    issuer: "DigiSkill",                   icon: "🏅" },
];

const TAG_META = {
  powerbi: { label: "Power BI", color: "#E8A020", bg: "#FEF3DC" },
  tableau: { label: "Tableau",  color: "#E05252", bg: "#FDE8E8" },
  python:  { label: "Python",   color: "#4C5FD5", bg: "#EEF0FC" },
  sql:     { label: "SQL",      color: "#0E9F8E", bg: "#E0F5F2" },
  excel:   { label: "Excel",    color: "#5E8A3E", bg: "#E8F4E1" },
  other:   { label: "Other",    color: "#718096", bg: "#F0F2F5" }
};

/* ============================================
   HELPERS
   ============================================ */
const $ = id => document.getElementById(id);
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let allRepos = [];
let activeFilter = "all";

function getTags(repo) {
  const hay = `${repo.name} ${repo.description || ""} ${repo.language || ""} ${(repo.topics || []).join(" ")}`.toLowerCase();
  const tags = [];
  if (/power\s*bi|\bpbi\b/.test(hay))    tags.push("powerbi");
  if (/tableau/.test(hay))               tags.push("tableau");
  if (/excel/.test(hay))                 tags.push("excel");
  if (/\bsql\b|plpgsql/.test(hay) || /^sql$/i.test(repo.language || "")) tags.push("sql");
  if (/python|pandas|numpy|\beda\b/.test(hay) || repo.language === "Python" || repo.language === "Jupyter Notebook") tags.push("python");
  if (tags.length === 0) tags.push("other");
  return tags;
}

function relativeTime(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const d = Math.floor(diff / 86400000);
  if (d < 1)  return "today";
  if (d === 1) return "yesterday";
  if (d < 30)  return `${d}d ago`;
  const m = Math.floor(d / 30);
  if (m < 12)  return `${m}mo ago`;
  return `${Math.floor(m / 12)}y ago`;
}

function escHtml(s) {
  const d = document.createElement("div");
  d.textContent = s;
  return d.innerHTML;
}

/* ============================================
   CERTIFICATES
   ============================================ */
function buildCertificates() {
  const grid = $("certGrid");
  if (!grid) return;
  grid.innerHTML = "";

  CERTIFICATES.forEach(cert => {
    const pdfUrl  = `${RAW_BASE}/certificates/${encodeURIComponent(cert.file)}`;
    const pngName = cert.file.replace(/\.pdf$/i, ".png");
    const imgUrl  = `${RAW_BASE}/certificates/${encodeURIComponent(pngName)}`;

    const card  = document.createElement("div");
    card.className = "cert-card";

    const thumb = document.createElement("div");
    thumb.className = "cert-thumb cert-thumb-img";

    const img = document.createElement("img");
    img.src     = imgUrl;
    img.alt     = cert.name;
    img.loading = "lazy";
    img.addEventListener("error", function() {
      thumb.classList.remove("cert-thumb-img");
      thumb.innerHTML = cert.icon;
    });
    thumb.appendChild(img);

    const body   = document.createElement("div");
    body.className = "cert-body";

    const name   = document.createElement("p");
    name.className   = "cert-name";
    name.textContent = cert.name;

    const issuer = document.createElement("p");
    issuer.className   = "cert-issuer";
    issuer.textContent = cert.issuer;

    const actions = document.createElement("div");
    actions.className = "cert-actions";

    const viewLink = document.createElement("a");
    viewLink.className   = "cert-link";
    viewLink.href        = pdfUrl;
    viewLink.target      = "_blank";
    viewLink.rel         = "noopener";
    viewLink.textContent = "View ↗";

    const dlLink = document.createElement("a");
    dlLink.className   = "cert-link cert-download";
    dlLink.href        = pdfUrl;
    dlLink.download    = "";
    dlLink.textContent = "Download PDF ↓";

    actions.appendChild(viewLink);
    actions.appendChild(dlLink);
    body.appendChild(name);
    body.appendChild(issuer);
    body.appendChild(actions);
    card.appendChild(thumb);
    card.appendChild(body);
    grid.appendChild(card);
  });
}

/* ============================================
   FILTERS
   ============================================ */
function buildFilters(repos) {
  const bar = $("filterBar");
  if (!bar) return;
  const present = new Set();
  repos.forEach(r => getTags(r).forEach(t => present.add(t)));
  const order = ["powerbi", "tableau", "python", "sql", "excel", "other"];
  const chips = [{ key: "all", label: "All" }, ...order.filter(t => present.has(t)).map(t => ({ key: t, label: TAG_META[t].label }))];
  bar.innerHTML = "";
  chips.forEach(chip => {
    const btn = document.createElement("button");
    btn.className   = "chip" + (chip.key === activeFilter ? " active" : "");
    btn.textContent = chip.label;
    btn.type        = "button";
    btn.addEventListener("click", () => {
      activeFilter = chip.key;
      bar.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
      btn.classList.add("active");
      renderCards(allRepos);
    });
    bar.appendChild(btn);
  });
}

/* ============================================
   PROJECT CARDS
   ============================================ */
const LI_ICON = `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`;
const FB_ICON = `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.994 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`;

function renderCards(repos) {
  const grid  = $("cardGrid");
  const empty = $("emptyState");
  if (!grid) return;

  const filtered = activeFilter === "all"
    ? repos
    : repos.filter(r => getTags(r).includes(activeFilter));

  grid.innerHTML = "";
  if (empty) empty.hidden = filtered.length !== 0;

  filtered.forEach((repo, i) => {
    const tags     = getTags(repo);
    const tag      = tags[0];
    const meta     = TAG_META[tag];
    const isPinned = PINNED.includes(repo.name);
    const thumbSrc = `${THUMB_BASE}${encodeURIComponent(repo.name)}.png`;
    const liUrl    = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(repo.html_url)}`;
    const fbUrl    = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(repo.html_url)}`;

    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-thumb">
        <img
          src="${thumbSrc}"
          alt="${escHtml(repo.name)} preview"
          loading="lazy"
          onerror="if(this.src!=='${THUMB_FALLBACK}'){this.src='${THUMB_FALLBACK}';}else{this.closest('.card-thumb').style.display='none';}"
        >
      </div>
      <div class="card-accent" style="background:${meta.color}"></div>
      <div class="card-body">
        <div class="card-top">
          <h3>${escHtml(repo.name.replace(/_/g, " "))}</h3>
          ${isPinned ? '<span class="featured-badge">Featured</span>' : ""}
        </div>
        <p class="card-desc">${repo.description ? escHtml(repo.description) : "No description provided."}</p>
        <button class="readmore-btn" type="button">Read more →</button>
        <div class="card-meta">
          <span class="tag-dot" style="color:${meta.color}">
            <span class="dot-sm" style="background:${meta.color}"></span>${meta.label}
          </span>
          ${repo.language ? `<span>${escHtml(repo.language)}</span>` : ""}
          <span>★ ${repo.stargazers_count}</span>
          <span>${relativeTime(repo.pushed_at)}</span>
        </div>
        <div class="card-actions">
          <a class="card-link" href="${repo.html_url}" target="_blank" rel="noopener">View on GitHub ↗</a>
          <a class="card-link share-li" href="${liUrl}" target="_blank" rel="noopener">${LI_ICON} LinkedIn</a>
          <a class="card-link share-fb" href="${fbUrl}" target="_blank" rel="noopener">${FB_ICON} Facebook</a>
        </div>
      </div>`;

    card.querySelector(".readmore-btn").addEventListener("click", () => openReadme(repo));

    grid.appendChild(card);
    requestAnimationFrame(() => {
      setTimeout(() => card.classList.add("in"), prefersReducedMotion ? 0 : i * 40);
    });
  });
}

function showSkeletons(n = 6) {
  const grid = $("cardGrid");
  if (!grid) return;
  grid.innerHTML = "";
  for (let i = 0; i < n; i++) {
    const s = document.createElement("div");
    s.className = "skeleton";
    grid.appendChild(s);
  }
}

/* ============================================
   NAV — scroll spy + mobile toggle
   ============================================ */
function initNav() {
  const hamburger = $("hamburger");
  const navLinks  = $("navLinks");
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("open");
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => {
        hamburger.classList.remove("open");
        navLinks.classList.remove("open");
      });
    });
  }

  const sections = document.querySelectorAll("section[id]");
  const links    = document.querySelectorAll(".nav-link");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove("active"));
        const active = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
        if (active) active.classList.add("active");
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });

  sections.forEach(s => observer.observe(s));
}

/* ============================================
   README MODAL
   ============================================ */
const readmeCache = {};

function ensureModal() {
  let m = document.getElementById("readmeModal");
  if (m) return m;

  m = document.createElement("div");
  m.id = "readmeModal";
  m.className = "modal";
  m.hidden = true;
  m.innerHTML = `
    <div class="modal-backdrop" data-close></div>
    <div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="readmeTitle">
      <div class="modal-head">
        <h3 id="readmeTitle"></h3>
        <button class="modal-close" type="button" aria-label="Close" data-close>✕</button>
      </div>
      <div class="modal-body markdown-body" id="readmeBody"></div>
      <div class="modal-foot">
        <a id="readmeGh" class="card-link" target="_blank" rel="noopener">Open on GitHub ↗</a>
      </div>
    </div>`;
  document.body.appendChild(m);

  m.addEventListener("click", e => {
    if (e.target.hasAttribute("data-close")) closeReadme();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeReadme();
  });
  return m;
}

function closeReadme() {
  const m = document.getElementById("readmeModal");
  if (!m || m.hidden) return;
  m.hidden = true;
  document.body.classList.remove("modal-open");
}

function fixReadmeLinks(html, repo) {
  const branch   = repo.default_branch || "main";
  const rawBase  = `https://raw.githubusercontent.com/${GITHUB_USERNAME}/${repo.name}/${branch}/`;
  const blobBase = `${repo.html_url}/blob/${branch}/`;
  const doc = new DOMParser().parseFromString(html, "text/html");

  doc.querySelectorAll("a.anchor").forEach(a => a.remove());

  doc.querySelectorAll("img").forEach(img => {
    const src = img.getAttribute("src") || "";
    if (src && !/^(https?:|data:)/i.test(src)) {
      img.setAttribute("src", rawBase + src.replace(/^\.?\//, ""));
    }
    img.removeAttribute("srcset");
    img.loading = "lazy";
  });

  doc.querySelectorAll("a[href]").forEach(a => {
    const href = a.getAttribute("href");
    if (href.startsWith("#")) { a.removeAttribute("href"); return; }
    if (!/^(https?:|mailto:)/i.test(href)) {
      a.setAttribute("href", blobBase + href.replace(/^\.?\//, ""));
    }
    a.target = "_blank";
    a.rel = "noopener";
  });

  return doc.body.innerHTML;
}

async function openReadme(repo) {
  const modal = ensureModal();
  const body  = document.getElementById("readmeBody");

  document.getElementById("readmeTitle").textContent = repo.name.replace(/_/g, " ");
  document.getElementById("readmeGh").href = repo.html_url;
  body.innerHTML = '<p class="state-msg">Loading README…</p>';
  modal.hidden = false;
  document.body.classList.add("modal-open");

  try {
    if (!readmeCache[repo.name]) {
      const res = await fetch(
        `https://api.github.com/repos/${GITHUB_USERNAME}/${repo.name}/readme`,
        { headers: { Accept: "application/vnd.github.html+json" } }
      );
      if (res.status === 404) {
        readmeCache[repo.name] = "<p>This repository doesn't have a README yet.</p>";
      } else if (!res.ok) {
        throw new Error(`GitHub ${res.status}`);
      } else {
        readmeCache[repo.name] = await res.text();
      }
    }
    body.innerHTML = fixReadmeLinks(readmeCache[repo.name], repo);
    body.scrollTop = 0;
  } catch (err) {
    console.error(err);
    body.innerHTML = `<p class="state-msg">Couldn't load the README right now. <a href="${repo.html_url}" target="_blank" rel="noopener">View it on GitHub ↗</a></p>`;
  }
}

/* ============================================
   INIT
   ============================================ */
async function init() {
  document.getElementById("footerYear").textContent = new Date().getFullYear();
  buildCertificates();
  initNav();
  showSkeletons(6);

  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`);
    if (!res.ok) throw new Error(`GitHub ${res.status}`);
    const data = await res.json();

    allRepos = data
      .filter(r => !r.fork)
      .filter(r => !EXCLUDED_REPOS.map(e => e.toLowerCase()).includes(r.name.toLowerCase()))
      .sort((a, b) => {
        const aIdx = PINNED.indexOf(a.name);
        const bIdx = PINNED.indexOf(b.name);
        const aPin = aIdx !== -1;
        const bPin = bIdx !== -1;

        if (aPin && bPin) return aIdx - bIdx;   // both pinned: follow PINNED list order
        if (aPin) return -1;                    // pinned before unpinned
        if (bPin) return 1;
        return new Date(b.pushed_at) - new Date(a.pushed_at);  // others: newest first
      });

    buildFilters(allRepos);
    renderCards(allRepos);
  } catch (err) {
    console.error(err);
    const grid = $("cardGrid");
    if (grid) grid.innerHTML = "";
    const errEl = $("errorState");
    if (errEl) errEl.hidden = false;
  }
}

init();
