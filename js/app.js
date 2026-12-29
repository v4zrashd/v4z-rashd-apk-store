/* ============================================================
   V4Z RASHD APK STORE — app detail page
   Reads ?id= and renders the real record from js/data.js
   ============================================================ */
(function () {
  "use strict";

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const STORE = window.STORE;
  if (!STORE) return;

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

  const params = new URLSearchParams(location.search);
  const id = params.get("id") || STORE.apps[0].id;
  const app = STORE.apps.find((a) => a.id === id);

  /* ---------- not found ---------- */
  if (!app) {
    $("#dName").textContent = "App not found";
    $("#dDev").textContent = "No record matches “" + id + "”";
    $("#dDesc").textContent = "This application is not in the catalogue. Head back to the store and pick one from the grid.";
    $("#crumbName").textContent = "Not found";
    const btn = $("#dDownload");
    btn.textContent = "Back to the store";
    btn.href = "index.html#apps";
    btn.target = "_self";
    $("#dDownload2").textContent = "Back to the store";
    $("#dDownload2").href = "index.html#apps";
    $("#dDownload2").target = "_self";
    $("#dNote").textContent = "Requested id: " + id;
    $$("#dPills .pill, .meta-row b").forEach((el) => { if (el.textContent === "—") el.textContent = "—"; });
    return;
  }

  /* ---------- document title ---------- */
  document.title = `${app.name} ${app.ver} — V4Z RASHD APK STORE`;
  const og = document.querySelector('meta[property="og:title"]');
  if (og) og.setAttribute("content", `${app.name} — V4Z RASHD APK STORE`);

  /* ---------- header card ---------- */
  const icon = $("#dIcon");
  icon.src = `assets/icons/${app.id}.png`;
  icon.alt = `${app.name} icon`;
  icon.onerror = () => { icon.src = "assets/avatar.png"; };

  $("#dName").textContent = app.name;
  $("#dDev").textContent = app.dev;
  $("#crumbName").textContent = app.name;

  /* pills */
  const pills = $("#dPills");
  pills.innerHTML = "";
  const addPill = (txt, gold) => {
    const s = document.createElement("span");
    s.className = "pill" + (gold ? " gold" : "");
    s.textContent = txt;
    pills.appendChild(s);
  };
  if (app.premium) addPill("★ Premium", true);
  addPill(catLabel(app.cat));
  addPill(app.ver);
  addPill(app.src);

  /* download buttons */
  const dl = $("#dDownload");
  const dl2 = $("#dDownload2");
  [dl, dl2].forEach((b) => { b.href = app.apk; });

  $("#dNote").innerHTML = `${fmtSize(app.size)} · package <b>${app.pkg}</b>`;
  $("#dSrcLine").textContent = app.src === "F-Droid"
    ? "the F-Droid repository"
    : "the project's GitHub release page";

  /* ---------- meta list ---------- */
  $("#mVer").textContent = app.ver;
  $("#mSize").textContent = fmtSize(app.size) + ` (${fmtNum(app.size)} bytes)`;
  $("#mDev").textContent = app.dev;
  $("#mCat").textContent = catLabel(app.cat);
  $("#mPkg").textContent = app.pkg;
  $("#mSrc").textContent = app.src;
  $("#mUpd").textContent = app.updated
    ? new Date(app.updated + "T00:00:00").toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
    : "—";
  $("#mDl").textContent = app.dl ? fmtNum(app.dl) + " (release assets)" : "Not published";

  /* ---------- description ---------- */
  $("#dDesc").textContent = app.desc;

  /* ---------- screenshots ---------- */
  const shotsEl = $("#dShots");
  const noShots = $("#dNoShots");
  shotsEl.innerHTML = "";

  if (app.shots && app.shots.length) {
    noShots.hidden = true;
    app.shots.forEach((file, i) => {
      const fig = document.createElement("figure");
      fig.className = "shot";
      fig.style.margin = "0";
      fig.innerHTML = `<img src="assets/shots/${file}" alt="${app.name} screenshot ${i + 1}" loading="lazy" />`;
      fig.addEventListener("click", () => openLightbox(`assets/shots/${file}`, `${app.name} — screenshot ${i + 1}`));
      shotsEl.appendChild(fig);
    });
  } else {
    noShots.hidden = false;
    const nsIcon = $("#dNoShotsIcon");
    nsIcon.src = `assets/icons/${app.id}.png`;
    nsIcon.onerror = () => { nsIcon.src = "assets/avatar.png"; };
  }

  /* ---------- related apps ---------- */
  const related = STORE.apps
    .filter((a) => a.id !== app.id && a.cat === app.cat)
    .slice(0, 4);

  const fill = related.length
    ? related
    : STORE.apps.filter((a) => a.id !== app.id).slice(0, 4);

  const relEl = $("#dRelated");
  relEl.innerHTML = "";

  fill.forEach((a) => {
    const el = document.createElement("article");
    el.className = "card";
    el.tabIndex = 0;
    el.style.cursor = "pointer";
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
        <span class="spec">${a.ver}</span>
        <span class="spec">${fmtSize(a.size)}</span>
      </div>
      <div class="card-foot">
        <span class="dl-count">${a.src} package</span>
        <a class="btn btn-red btn-sm" href="${a.apk}" target="_blank" rel="noopener">Download</a>
      </div>`;
    const open = () => { location.href = "app.html?id=" + encodeURIComponent(a.id); };
    el.addEventListener("click", (e) => { if (!e.target.closest("a")) open(); });
    el.addEventListener("keydown", (e) => { if (e.key === "Enter") open(); });
    relEl.appendChild(el);
  });

  /* ---------- lightbox ---------- */
  const lb = $("#lightbox");
  const lbImg = $("#lightboxImg");

  function openLightbox(src, alt) {
    lbImg.src = src;
    lbImg.alt = alt || "Screenshot";
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  lb.addEventListener("click", (e) => {
    if (e.target === lb || e.target.closest("[data-close-modal]")) {
      lb.classList.remove("open");
      document.body.style.overflow = "";
    }
  });
})();
