(() => {
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ── Theme: snapshot dissolve where supported ─────────── */
  const toggle = $("#themeToggle");
  const label = () => toggle?.setAttribute("aria-label", root.dataset.theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  label();
  function applyTheme(next) {
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
    label();
    document.dispatchEvent(new CustomEvent("themechange", { detail: next }));
  }
  toggle?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    if (reduced || !document.startViewTransition) return applyTheme(next);
    root.classList.add("theme-fade");
    const vt = document.startViewTransition(() => applyTheme(next));
    vt.finished.finally(() => root.classList.remove("theme-fade"));
  });
  matchMedia("(prefers-color-scheme: light)").addEventListener("change", (e) => {
    let saved = null; try { saved = localStorage.getItem("theme"); } catch {}
    if (!saved) applyTheme(e.matches ? "light" : "dark");
  });

  /* ── Hand-drawn visuals ───────────────────────────────── */
  $$("[data-visual]").forEach((el) => { const v = window.VISUALS?.[el.dataset.visual]; if (v) el.innerHTML = v; });

  /* ── Reveal on scroll ─────────────────────────────────── */
  const rv = $$(".rv");
  if (reduced || !("IntersectionObserver" in window)) rv.forEach((el) => el.classList.add("in"));
  else {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in"); io.unobserve(en.target);
    }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    rv.forEach((el) => io.observe(el));
  }

  /* ── Nav: solid once scrolled, hides on the way down ──── */
  const nav = $(".nav");
  let lastY = scrollY;
  const onNav = () => {
    const y = scrollY;
    nav?.classList.toggle("solid", y > 24);
    nav?.classList.toggle("hide", y > 400 && y > lastY + 4);
    if (y < lastY - 4) nav?.classList.remove("hide");
    lastY = y;
  };
  addEventListener("scroll", onNav, { passive: true }); onNav();

  const links = $$('.nav-links a[href^="#"]');
  const secs = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  if (secs.length && "IntersectionObserver" in window) {
    const so = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach((s) => so.observe(s));
  }

  /* ── PennyPair story: phone follows the chapters ──────── */
  const phone = $("#phone");
  const shots = $$(".phone-screen img");
  const chapters = $$(".chapter");
  if (phone && chapters.length && "IntersectionObserver" in window) {
    const co = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const i = +en.target.dataset.chapter;
      shots.forEach((s) => s.classList.toggle("on", +s.dataset.shot === i));
      chapters.forEach((c) => c.classList.toggle("current", c === en.target));
    }), { rootMargin: "-45% 0px -45% 0px" });
    chapters.forEach((c) => co.observe(c));
    /* The phone arrives showing its metal back, then turns round to the screen. */
    if (!reduced) {
      phone.style.setProperty("--spin", "-180deg");
      const to = new IntersectionObserver(([en]) => {
        if (!en.isIntersecting) return;
        to.disconnect();
        phone.classList.add("turning");
        phone.style.setProperty("--spin", "0deg");
        setTimeout(() => phone.classList.remove("turning"), 2300);
      }, { threshold: 0.35 });
      to.observe(phone);
    }
  }

  /* Scroll-linked motion: phone turns through the story, the desktop shot lies back then stands up. */
  const story = $(".story");
  let ticking = false, px = 0, py = 0;
  function frame() {
    ticking = false;
    const vh = innerHeight;
    if (phone && story) {
      const r = story.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
      phone.style.setProperty("--ry", `${(-16 + p * 30 + px * 8).toFixed(2)}deg`);
      phone.style.setProperty("--rx", `${(7 - p * 4 - py * 6).toFixed(2)}deg`);
    }
    for (const el of document.querySelectorAll("[data-tilt]")) {
      const r = el.getBoundingClientRect();
      if (r.top > vh || r.bottom < 0) continue;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * .9)));
      el.style.setProperty("--tilt", `${((1 - p) * 26).toFixed(2)}deg`);
      el.style.setProperty("--sc", (.9 + p * .1).toFixed(3));
    }
  }
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  if (!reduced) {
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", request);
    addEventListener("pointermove", (e) => { px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; request(); }, { passive: true });
    frame();
  }

  /* ── Copy buttons ─────────────────────────────────────── */
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest?.("[data-copy]");
    if (!btn) return;
    const lbl = btn.querySelector(".copy-label");
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      if (lbl) { lbl.textContent = "Copied"; setTimeout(() => (lbl.textContent = "Copy"), 1600); }
    } catch {
      const t = document.getElementById(btn.dataset.copyTarget);
      if (t) getSelection().selectAllChildren(t);
    }
  });

  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
})();
