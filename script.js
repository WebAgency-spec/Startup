(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("open", open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("open");
    }));
  }

  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    items.forEach(item => observer.observe(item));
  } else {
    items.forEach(item => item.classList.add("is-visible"));
  }


  const spiral = document.querySelector(".spiral-section");
  const stage = document.querySelector(".spiral-stage");
  if (spiral && stage && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let ticking = false;
    const updateSpiral = () => {
      const rect = spiral.getBoundingClientRect();
      const travel = Math.max(1, spiral.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / travel));
      stage.style.setProperty("--turn", (progress * 540).toFixed(2) + "deg");
      stage.style.setProperty("--drift", ((progress - 0.5) * 90).toFixed(1) + "px");
      ticking = false;
    };
    const requestSpiralUpdate = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateSpiral);
      }
    };
    window.addEventListener("scroll", requestSpiralUpdate, { passive: true });
    window.addEventListener("resize", requestSpiralUpdate, { passive: true });
    updateSpiral();
  }

  // Keep the page usable if scripts or observers fail.
  window.addEventListener("pageshow", () => {
    if (!("IntersectionObserver" in window)) {
      items.forEach(item => item.classList.add("is-visible"));
    }
  });
})();