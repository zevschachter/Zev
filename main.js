(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js-ready");

  const yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  document.querySelectorAll("[data-todo-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
    });
  });

  const tagline = document.querySelector("[data-scrub-tagline]");
  const heroCta = document.querySelector("[data-hero-cta]");
  const scrollCue = document.querySelector("[data-scroll-cue]");
  const heroTrack = document.querySelector(".hero-track");
  const mobileCta = document.querySelector("[data-mobile-cta]");
  const contact = document.querySelector("#contact");

  /** @type {HTMLElement[]} */
  const words = [];

  if (tagline) {
    const lines = Array.from(tagline.querySelectorAll(".hero-line"));
    lines.forEach((line) => {
      const text = line.textContent || "";
      const parts = text.trim().split(/(\s+)/);
      line.textContent = "";
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          line.appendChild(document.createTextNode(part));
          return;
        }
        const span = document.createElement("span");
        span.className = "w";
        span.textContent = part;
        line.appendChild(span);
        words.push(span);
      });
    });
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  /** Unclamped progress; > 1 means scrolled past the hero track. */
  function getRawProgress() {
    if (!heroTrack) return 1;
    const trackHeight = heroTrack.offsetHeight;
    const viewportHeight = window.innerHeight;
    const maxScroll = Math.max(1, trackHeight - viewportHeight);
    const trackTop = heroTrack.offsetTop;
    const scrolled = window.scrollY - trackTop;
    return scrolled / maxScroll;
  }

  function applyScrub(rawP) {
    const p = clamp(rawP, 0, 1);
    const n = words.length || 1;
    words.forEach((word, i) => {
      const threshold = 0.04 + i * (0.55 / n);
      word.classList.toggle("is-in", p > threshold);
    });

    if (heroCta) {
      heroCta.classList.toggle("is-in", p > 0.8);
    }

    if (scrollCue) {
      scrollCue.classList.toggle("is-hidden", p > 0.05);
    }
  }

  function revealAll() {
    words.forEach((word) => word.classList.add("is-in"));
    if (heroCta) heroCta.classList.add("is-in");
    if (scrollCue) scrollCue.classList.add("is-hidden");
  }

  document.querySelectorAll('a[href="#contact"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      if (!contact) return;
      event.preventDefault();
      contact.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      history.replaceState(null, "", "#contact");
    });
  });

  const steps = Array.from(document.querySelectorAll("[data-fade-step]"));
  if (!reduceMotion && "IntersectionObserver" in window && steps.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = /** @type {HTMLElement} */ (entry.target);
          const index = steps.indexOf(el);
          window.setTimeout(() => {
            el.classList.add("is-in");
          }, Math.max(0, index) * 60);
          io.unobserve(el);
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
    );
    steps.forEach((step) => io.observe(step));
  } else {
    steps.forEach((step) => step.classList.add("is-in"));
  }

  let contactInView = false;
  if (contact && "IntersectionObserver" in window) {
    const contactIo = new IntersectionObserver(
      (entries) => {
        contactInView = entries.some((entry) => entry.isIntersecting);
        updateMobileCta(getRawProgress());
      },
      { threshold: 0.15 },
    );
    contactIo.observe(contact);
  }

  function updateMobileCta(rawP) {
    if (!mobileCta) return;
    const visible = window.innerWidth < 768 && rawP > 1 && !contactInView;
    mobileCta.classList.toggle("is-visible", visible);
    mobileCta.hidden = !visible;
  }

  let ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const rawP = getRawProgress();
      if (!reduceMotion) {
        applyScrub(rawP);
      }
      updateMobileCta(rawP);
      ticking = false;
    });
  }

  if (reduceMotion) {
    revealAll();
  } else {
    applyScrub(getRawProgress());
  }
  updateMobileCta(getRawProgress());

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
})();
