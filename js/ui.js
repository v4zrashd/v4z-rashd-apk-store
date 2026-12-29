/* ============================================================
   V4Z RASHD APK STORE — shared UI behaviour
   (header, drawer, modals, login, search, footer)
   ============================================================ */
(function () {
  "use strict";

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  /* ---------- year ---------- */
  const y = $("#year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- mobile drawer ---------- */
  const burger = $("#hamburger");
  const drawer = $("#drawer");

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove("open");
    burger.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  }

  if (burger && drawer) {
    burger.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      burger.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", String(open));
    });
    $$("a", drawer).forEach((a) => a.addEventListener("click", closeDrawer));
  }

  /* ---------- modals ---------- */
  function openModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.add("open");
    document.body.style.overflow = "hidden";
    const f = m.querySelector("input, button");
    if (f) setTimeout(() => f.focus(), 60);
  }

  function closeModal(m) {
    if (!m) return;
    m.classList.remove("open");
    if (!document.querySelector(".modal.open")) document.body.style.overflow = "";
  }

  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open-modal]");
    if (opener) {
      e.preventDefault();
      openModal(opener.getAttribute("data-open-modal"));
      return;
    }
    const closer = e.target.closest("[data-close-modal]");
    if (closer) {
      e.preventDefault();
      closeModal(closer.closest(".modal"));
      return;
    }
    // click on the dark backdrop closes the modal
    if (e.target.classList.contains("modal")) closeModal(e.target);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      $$(".modal.open").forEach(closeModal);
      closeDrawer();
    }
  });

  /* ---------- login (client-side demo) ---------- */
  const loginForm = $("#loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const note = $("#loginNote");
      const user = $("#lUser").value.trim();
      const pass = $("#lPass").value;
      note.classList.remove("ok", "err");

      if (user.length < 3) {
        note.textContent = "⚠ Enter at least 3 characters for your username.";
        note.classList.add("err");
        return;
      }
      if (pass.length < 6) {
        note.textContent = "⚠ Password must be at least 6 characters.";
        note.classList.add("err");
        return;
      }
      note.textContent = "✓ Credentials accepted — welcome to the hub, " + user + ".";
      note.classList.add("ok");
      setTimeout(() => closeModal($("#loginModal")), 1400);
    });
  }

  /* ---------- search ---------- */
  const search = $("#searchInput");
  if (search) {
    const params = new URLSearchParams(location.search);
    const pre = params.get("q");
    if (pre) search.value = pre;

    const go = () => {
      const q = search.value.trim();
      const onHome = /index\.html?$|^$|\/$/.test(location.pathname.split("/").pop() || "");
      if (onHome) {
        // home page: let main.js filter in place
        document.dispatchEvent(new CustomEvent("store:search", { detail: q }));
        const apps = document.getElementById("apps");
        if (apps && q) apps.scrollIntoView({ behavior: "smooth" });
      } else {
        location.href = "index.html" + (q ? "?q=" + encodeURIComponent(q) : "") + "#apps";
      }
    };

    search.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); go(); }
    });
    search.addEventListener("input", () => {
      if (/index\.html?$|^$|\/$/.test(location.pathname.split("/").pop() || "")) {
        document.dispatchEvent(new CustomEvent("store:search", { detail: search.value.trim() }));
      }
    });
  }

  /* ---------- footer category shortcuts ---------- */
  $$("[data-cat]").forEach((el) => {
    el.addEventListener("click", () => {
      try { sessionStorage.setItem("store:cat", el.getAttribute("data-cat")); } catch (err) { /* ignore */ }
    });
  });

  /* ---------- expose tiny helpers ---------- */
  window.UI = { openModal, closeModal, $, $$ };
})();
