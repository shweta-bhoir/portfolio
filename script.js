/* ===========================================================
   Shweta Bhoir — Portfolio interactions
   =========================================================== */
(function () {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Year in footer ---- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Theme toggle (persisted) ---- */
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) root.setAttribute("data-theme", savedTheme);
  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  /* ---- Nav scroll state + scroll progress ---- */
  const nav = document.getElementById("nav");
  const progress = document.getElementById("scrollProgress");
  const onScroll = () => {
    const y = window.scrollY;
    nav?.classList.toggle("scrolled", y > 40);
    if (progress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Mobile menu ---- */
  const burger = document.getElementById("navBurger");
  const navLinks = document.getElementById("navLinks");
  burger?.addEventListener("click", () => navLinks?.classList.toggle("open"));
  navLinks?.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => navLinks.classList.remove("open"))
  );

  /* ---- Active section highlight ---- */
  const sections = document.querySelectorAll("main section[id]");
  const linkFor = {};
  document.querySelectorAll(".nav__links a").forEach((a) => {
    linkFor[a.getAttribute("href").slice(1)] = a;
  });
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          Object.values(linkFor).forEach((l) => l.classList.remove("active"));
          linkFor[e.target.id]?.classList.add("active");
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => navObserver.observe(s));

  /* ---- Reveal on scroll ---- */
  const reveals = document.querySelectorAll(".reveal");
  if (prefersReduced) {
    reveals.forEach((r) => r.classList.add("visible"));
  } else {
    const revObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((e, i) => {
          if (e.isIntersecting) {
            // small stagger for groups
            setTimeout(() => e.target.classList.add("visible"), (i % 4) * 90);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((r) => revObserver.observe(r));
  }

  /* ---- Typewriter effect ---- */
  const typeEl = document.getElementById("typewriter");
  if (typeEl) {
    const words = ["feel effortless.", "perform.", "delight users.", "scale cleanly."];
    if (prefersReduced) {
      typeEl.textContent = words[0];
    } else {
      let w = 0, c = 0, deleting = false;
      const tick = () => {
        const word = words[w];
        typeEl.textContent = deleting ? word.slice(0, c--) : word.slice(0, c++);
        let delay = deleting ? 45 : 90;
        if (!deleting && c === word.length + 1) { deleting = true; delay = 1600; }
        else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 350; }
        setTimeout(tick, delay);
      };
      tick();
    }
  }

  /* ---- Animated stat counters ---- */
  const stats = document.querySelectorAll(".stat__num");
  const animateCount = (el) => {
    const target = +el.dataset.count;
    if (prefersReduced) { el.textContent = target; return; }
    const dur = 1400, start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const statObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { animateCount(e.target); obs.unobserve(e.target); }
      });
    },
    { threshold: 0.6 }
  );
  stats.forEach((s) => statObserver.observe(s));
})();
