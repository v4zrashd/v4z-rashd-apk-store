/* ============================================================
   V4Z RASHD APK STORE — home page
   Renders the hero, category chips, app grid and store stats.
   ============================================================ */
(function () {
  "use strict";

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  const STORE = window.STORE;
  if (!STORE) return;

  const ALL = STORE.apps;
  const state = { cat: "all", q: "" };

  /* ---------- helpers ---------- */
  const fmtSize = (b) => {
    if (!b && b !== 0) return "—";
    const mb = b / (1024 * 1024);
    return (mb >= 1 ? mb.toFixed(mb >= 100 ? 0 : 1) + " MB" : (b / 1024).toFixed(0) + " KB");
  };

  const fmtNum = (n) => Number(n).toLocaleString("en-US");

  const catLabel = (id) => {
    const c = STORE.categories.find((x) => x.id === id);
    return c ? c.label : id;
  };

  const byId = (id) => ALL.find((a) => a.id === id);

  /* unique apps (ids are unique already) */
  const uniq = ALL;

  /* ---------- hero background (exact URL from the brief) ---------- */
  const heroBg = $("#heroBg");
  if (heroBg && STORE.meta.background) {
    heroBg.style.setProperty("--hero-img", `url("${STORE.meta.background}")`);
    // preload so first paint is not empty
    const pre = new Image();
    pre.src = STORE.meta.background;
  }

  /* ---------- hero + sidebar numbers (all computed from real data) ---------- */
  const totalApps = uniq.length;
  const totalCats = STORE.categories.filter((c) => c.id !== "all").length;
  const totalBytes = uniq.reduce((s, a) => s + (a.size || 0), 0);
  const totalDl = ALL.reduce((s, a) => s + (a.dl || 0), 0);
  const totalShots = ALL.reduce((s, a) => s + (a.shots ? a.shots.length : 0), 0);
  const sources = new Set(ALL.map((a) => a.src)).size;

  const set = (id, v) => { const el = $(id); if (el) el.textContent = v; };

  set("#heroApps", fmtNum(totalApps));
  set("#heroCats", fmtNum(totalCats));
  set("#heroSize", fmtNum(Math.round(totalBytes / (1024 * 1024))) + " MB");
  set("#statApps", fmtNum(totalApps));
  set("#statDl", fmtNum(totalDl));
  set("#statShots", fmtNum(totalShots));
  set("#statSrc", fmtNum(sources));

  /* ---------- category chips ---------- */
  const chipsEl = $("#chips");

  function countFor(id) {
    if (id === "all") return ALL.length;
    if (id === "premium") return ALL.filter((a) => a.premium).length;
    return ALL.filter((a) => a.cat === id).length;
  }

  function renderChips() {
    if (!chipsEl) return;
    chipsEl.innerHTML = "";
    STORE.categories.forEach((c) => {
      const b = document.createElement("button");
      b.className = "chip" + (state.cat === c.id ? " active" : "");
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", String(state.cat === c.id));
      b.dataset.cat = c.id;
      b.innerHTML = `${c.label}<span class="count">${countFor(c.id)}</span>`;
      b.addEventListener("click", () => {
        state.cat = c.id;
        renderChips();
        renderCards();
        const apps = $("#apps");
        if (apps) apps.scrollIntoView({ behavior: "smooth" });
      });
      chipsEl.appendChild(b);
    });
  }

  /* ---------- app cards ---------- */
  const cardsEl = $("#cards");
  const resultLine = $("#resultLine");

  function visible() {
    const q = state.q.toLowerCase();
    return ALL.filter((a) => {
      const catOk = state.cat === "all"
        ? true
        : state.cat === "premium"
          ? !!a.premium
          : a.cat === state.cat;
      if (!catOk) return false;
      if (!q) return true;
      return (a.name + " " + a.dev + " " + a.desc + " " + a.pkg).toLowerCase().includes(q);
    });
  }

  function cardNode(a) {
    const el = document.createElement("article");
    el.className = "card";
    el.setAttribute("role", "listitem");

    const dlTxt = a.dl ? `<span class="dl-count"><b>${fmtNum(a.dl)}</b> downloads</span>`
                       : `<span class="dl-count">${a.src} package</span>`;

    el.innerHTML = `
      ${a.premium ? '<span class="crown">Premium</span>' : ''}
      <div class="card-top">
        <img class="card-icon" src="assets/icons/${a.id}.png" alt="${a.name} icon" width="58" height="58" loading="lazy"
             onerror="this.src='assets/avatar.png'" />
        <div class="card-id">
          <h3 class="card-name">${a.name}</h3>
          <div class="card-dev">${a.dev}</div>
          <span class="card-cat">${catLabel(a.cat)}</span>
        </div>
      </div>

      <div class="card-specs">
        <span class="spec">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>
          ${a.ver}
        </span>
        <span class="spec">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6"/><path d="M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></svg>
          ${fmtSize(a.size)}
        </span>
      </div>

      <div class="card-foot">
        ${dlTxt}
        <a class="btn btn-red btn-sm" href="${a.apk}" target="_blank" rel="noopener"
           aria-label="Download ${a.name} APK">Download</a>
      </div>
    `;

    // whole card opens the detail page, except the download button
    el.style.cursor = "pointer";
    el.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      location.href = "app.html?id=" + encodeURIComponent(a.id);
    });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter") location.href = "app.html?id=" + encodeURIComponent(a.id);
    });
    el.tabIndex = 0;

    return el;
  }

  function renderCards() {
    if (!cardsEl) return;
    const list = visible();
    cardsEl.innerHTML = "";

    if (!list.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.innerHTML = `<h4>No matching apps</h4><p>Nothing found for “${state.q || catLabel(state.cat)}”. Try another keyword or category.</p>`;
      cardsEl.appendChild(empty);
    } else {
      list.forEach((a) => cardsEl.appendChild(cardNode(a)));
    }

    if (resultLine) {
      const label = state.cat === "all" ? "all categories" : catLabel(state.cat);
      const q = state.q ? ` matching “${state.q}”` : "";
      resultLine.textContent = `Showing ${list.length} of ${ALL.length} apps in ${label}${q} — versions and sizes come from the official release.`;
    }
  }

  /* ---------- search wiring ---------- */
  document.addEventListener("store:search", (e) => {
    state.q = e.detail || "";
    renderCards();
  });

  /* ---------- premium shortcut ---------- */
  const showPremium = $("#showPremium");
  if (showPremium) {
    showPremium.addEventListener("click", () => {
      state.cat = "premium";
      state.q = "";
      const si = $("#searchInput");
      if (si) si.value = "";
      renderChips();
      renderCards();
      const apps = $("#apps");
      if (apps) apps.scrollIntoView({ behavior: "smooth" });
    });
  }

  /* ---------- boot ---------- */
  // restore a category chosen from the footer
  try {
    const saved = sessionStorage.getItem("store:cat");
    if (saved && STORE.categories.some((c) => c.id === saved)) {
      state.cat = saved;
      sessionStorage.removeItem("store:cat");
    }
  } catch (err) { /* ignore */ }

  // ?q= deep link
  const qp = new URLSearchParams(location.search).get("q");
  if (qp) {
    state.q = qp;
    const si = $("#searchInput");
    if (si) si.value = qp;
  }

  renderChips();
  renderCards();

  /* ---------- contact form ---------- */
  const form = $("#contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const note = $("#contactNote");
      const name = $("#cName").value.trim();
      const mail = $("#cMail").value.trim();
      const msg = $("#cMsg").value.trim();
      note.classList.remove("ok", "err");

      if (name.length < 2) {
        note.textContent = "⚠ Please tell us your name.";
        note.classList.add("err");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) {
        note.textContent = "⚠ That email address does not look right.";
        note.classList.add("err");
        return;
      }
      if (msg.length < 10) {
        note.textContent = "⚠ Message should be at least 10 characters long.";
        note.classList.add("err");
        return;
      }
      note.textContent = "✓ Message validated. This static demo stores nothing — connect a backend to deliver it.";
      note.classList.add("ok");
      form.reset();
    });
  }
})();
