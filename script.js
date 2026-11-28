// ==========================================
// LAXMAN PARIYAR PORTFOLIO 2026
// Progress, reveals, parallax, nav, slideshow
// ==========================================

(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const root = document.documentElement;

  // ---------- Scroll progress, header state, back-to-top, parallax ----------
  const progressBar = document.querySelector(".progress-bar");
  const header = document.querySelector(".header");
  const heroImage = document.querySelector(".hero-image");
  const hero = document.querySelector(".hero");

  const backToTop = document.createElement("button");
  backToTop.className = "back-to-top";
  backToTop.type = "button";
  backToTop.setAttribute("aria-label", "Back to top");
  backToTop.innerHTML = "↑";
  document.body.appendChild(backToTop);
  backToTop.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" })
  );

  let ticking = false;
  function onScroll() {
    const y = window.scrollY;
    const max = root.scrollHeight - window.innerHeight;
    progressBar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    header.classList.toggle("is-scrolled", y > 40);
    backToTop.classList.toggle("is-visible", y > 600);

    if (heroImage && !reduceMotion.matches && y < hero.offsetHeight) {
      heroImage.style.transform = `translate3d(0, ${y * 0.18}px, 0) scale(1.08)`;
    }
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  // ---------- Scroll reveals ----------
  const revealEls = document.querySelectorAll(".reveal");
  revealEls.forEach((el) => {
    // Stagger siblings inside the same grid
    const siblings = el.parentElement.querySelectorAll(":scope > .reveal");
    el.style.setProperty("--i", Array.prototype.indexOf.call(siblings, el));
  });

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach((el) => io.observe(el));
  }

  // ---------- Active navigation ----------
  const navLinks = [...document.querySelectorAll("nav a")];
  const targets = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const navIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const on = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("active", on);
          if (on) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    targets.forEach((t) => navIO.observe(t));
  }

  // ---------- Smooth scroll (offset handled by CSS scroll-margin) ----------
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href === "#") {
        if (link.classList.contains("logo")) {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
        }
        return;
      }
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth" });
      closeMenu();
    });
  });

  // ---------- Mobile menu ----------
  const nav = document.getElementById("site-nav");
  const headerInner = document.querySelector(".header .container");
  const toggle = document.createElement("button");
  toggle.className = "menu-toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-label", "Toggle menu");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", "site-nav");
  toggle.innerHTML = '<span class="bar"></span><span class="bar"></span>';
  headerInner.insertBefore(toggle, nav);

  function closeMenu() {
    nav.classList.remove("mobile-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("mobile-open");
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
  window.addEventListener("resize", () => { if (window.innerWidth > 768) closeMenu(); });

  // ---------- Featured project slideshow ----------
  const slides = document.querySelectorAll(".logo-image");
  if (slides.length > 1 && !reduceMotion.matches) {
    let current = 0;
    setInterval(() => {
      const next = (current + 1) % slides.length;
      slides[next].classList.add("active");
      const prev = current;
      current = next;
      setTimeout(() => slides[prev].classList.remove("active"), 2000);
    }, 4000);
  }
})();