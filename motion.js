(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Lenis-style Exponential Inertia Smooth Scroll */
  const smoothScroll = (function createSmoothScroller() {
    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let lastProgrammaticY = window.scrollY;
    let rafId = null;
    let lastTime = 0;
    const listeners = [];

    function maxScrollY() {
      return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    }

    function notify(y) {
      for (let i = 0; i < listeners.length; i++) {
        listeners[i](y);
      }
    }

    function applyScroll(y) {
      lastProgrammaticY = y;
      window.scrollTo({ top: y, left: 0, behavior: "instant" });
      notify(y);
    }

    function step(now) {
      const dt = lastTime ? Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000)) : 0.016;
      lastTime = now;

      const alpha = 1 - Math.exp(-6.8 * dt);
      const diff = targetY - currentY;

      if (Math.abs(diff) < 0.4) {
        currentY = targetY;
        applyScroll(currentY);
        rafId = null;
        lastTime = 0;
        return;
      }

      currentY += diff * alpha;
      applyScroll(currentY);
      rafId = requestAnimationFrame(step);
    }

    function ensureRunning() {
      if (!rafId) {
        currentY = window.scrollY;
        lastProgrammaticY = currentY;
        lastTime = 0;
        rafId = requestAnimationFrame(step);
      }
    }

    function scrollToY(y, instant = false) {
      const clamped = Math.min(maxScrollY(), Math.max(0, y));
      if (instant || prefersReducedMotion) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
          lastTime = 0;
        }
        currentY = clamped;
        targetY = clamped;
        applyScroll(clamped);
        return;
      }
      targetY = clamped;
      ensureRunning();
    }

    if (!prefersReducedMotion) {
      window.addEventListener(
        "wheel",
        (e) => {
          if (e.ctrlKey || e.metaKey) return;
          if (document.querySelector(".modal-backdrop.open")) return;
          if (e.target && e.target.closest("input, textarea, select")) return;

          let delta = e.deltaY;
          if (e.deltaMode === 1) delta *= 36;
          else if (e.deltaMode === 2) delta *= window.innerHeight * 0.85;

          if (Math.abs(delta) < 0.01) return;

          e.preventDefault();
          if (!rafId) {
            currentY = window.scrollY;
            targetY = window.scrollY;
            lastProgrammaticY = currentY;
          }
          targetY = Math.min(maxScrollY(), Math.max(0, targetY + delta * 1.06));
          ensureRunning();
        },
        { passive: false }
      );
    }

    window.addEventListener(
      "scroll",
      () => {
        const sy = window.scrollY;
        if (rafId && Math.abs(sy - lastProgrammaticY) <= 4) {
          return;
        }
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
          lastTime = 0;
        }
        currentY = sy;
        targetY = sy;
        lastProgrammaticY = sy;
        notify(sy);
      },
      { passive: true }
    );

    document.querySelectorAll('a.js-smooth-anchor[href^="#"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");
        if (!href || href === "#") return;
        const targetEl = document.querySelector(href);
        if (targetEl) {
          e.preventDefault();
          const top = href === "#top" ? 0 : targetEl.getBoundingClientRect().top + window.scrollY - 78;
          scrollToY(top, false);
        }
      });
    });

    return {
      onScroll(fn) {
        listeners.push(fn);
      },
      scrollToY
    };
  })();

  /* 2. Fast Preloader Curtain */
  function initPreloader() {
    const preloader = document.getElementById("pmc-preloader");
    if (!preloader) return;
    const pctEl = document.getElementById("pmc-preloader-pct");
    const fillEl = document.getElementById("pmc-preloader-fill");
    const statusEl = document.getElementById("pmc-preloader-status");

    const steps = [
      "Loading profile & projects...",
      "Hydrating architecture pipeline...",
      "Ready · pmchien.cv"
    ];

    if (prefersReducedMotion) {
      preloader.remove();
      return;
    }

    let pct = 22;
    const timer = setInterval(() => {
      pct = Math.min(100, pct + Math.floor(Math.random() * 24 + 18));
      if (pctEl) pctEl.textContent = pct + "%";
      if (fillEl) fillEl.style.width = pct + "%";
      if (statusEl) {
        statusEl.textContent = pct < 55 ? steps[0] : pct < 95 ? steps[1] : steps[2];
      }
      if (pct >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          preloader.classList.add("is-done");
          setTimeout(() => preloader.remove(), 700);
        }, 110);
      }
    }, 50);
  }

  /* 3. Scroll Rail & Circular SVG Back-to-Top Ring */
  function initScrollChrome() {
    const railFill = document.getElementById("pmc-scroll-rail-fill");
    const backTop = document.getElementById("pmc-back-top");
    const ringProgress = document.getElementById("pmc-ring-progress");
    const circumference = 138.23;

    function updateChrome(scrollY) {
      const y = typeof scrollY === "number" ? scrollY : window.scrollY;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, y / docHeight));

      if (railFill) railFill.style.height = (ratio * 100).toFixed(2) + "%";
      if (ringProgress) {
        ringProgress.style.strokeDashoffset = (circumference * (1 - ratio)).toFixed(2);
      }
      if (backTop) backTop.classList.toggle("visible", y > 320);
    }

    if (backTop) {
      backTop.addEventListener("click", () => smoothScroll.scrollToY(0, false));
    }

    smoothScroll.onScroll(updateChrome);
    window.addEventListener("resize", () => updateChrome(window.scrollY), { passive: true });
    updateChrome(window.scrollY);
  }

  /* 4. Interactive Hero Mesh Canvas */
  function initHeroMeshCanvas() {
    const canvas = document.getElementById("hero-mesh-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let visible = true;
    const pointer = { x: -9999, y: -9999 };

    const io = new IntersectionObserver((entries) => {
      visible = entries[0] ? entries[0].isIntersecting : true;
    });
    io.observe(canvas);

    const nodes = Array.from({ length: 34 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0007,
      vy: (Math.random() - 0.5) * 0.0007,
      r: 1.5 + Math.random() * 1.8,
      pink: Math.random() > 0.6
    }));

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener(
      "mousemove",
      (e) => {
        const rect = canvas.getBoundingClientRect();
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
      },
      { passive: true }
    );
    resize();

    function draw() {
      requestAnimationFrame(draw);
      if (!visible || w < 10) return;

      ctx.clearRect(0, 0, w, h);

      for (const n of nodes) {
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > 1) n.vx *= -1;
          if (n.y < 0 || n.y > 1) n.vy *= -1;
        }
        n.px = n.x * w;
        n.py = n.y * h;
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.px - b.px, a.py - b.py);
          if (d < 155) {
            ctx.strokeStyle = "rgba(6, 182, 212, " + ((1 - d / 155) * 0.2).toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.stroke();
          }
        }
        const dp = Math.hypot(a.px - pointer.x, a.py - pointer.y);
        if (dp < 170) {
          ctx.strokeStyle = "rgba(216, 45, 139, " + ((1 - dp / 170) * 0.38).toFixed(3) + ")";
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(a.px, a.py);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      for (const n of nodes) {
        ctx.fillStyle = n.pink ? "rgba(216, 45, 139, 0.72)" : "rgba(6, 182, 212, 0.78)";
        ctx.beginPath();
        ctx.arc(n.px, n.py, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    draw();
  }

  /* 5. Spotlight & Subtle 3D Tilt */
  function bindInteractiveCards() {
    const cards = document.querySelectorAll(".spotlight-card");
    cards.forEach((card) => {
      if (card.dataset.motionBound) return;
      card.dataset.motionBound = "1";

      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        card.style.setProperty("--mx", x.toFixed(1) + "px");
        card.style.setProperty("--my", y.toFixed(1) + "px");

        if (!prefersReducedMotion && window.innerWidth > 980 && card.classList.contains("project-card")) {
          const nx = x / r.width - 0.5;
          const ny = y / r.height - 0.5;
          card.style.transform = `perspective(900px) rotateX(${(-ny * 3.2).toFixed(2)}deg) rotateY(${(nx * 3.8).toFixed(2)}deg) translateY(-2px)`;
        }
      });

      card.addEventListener("mouseleave", () => {
        if (card.classList.contains("project-card")) {
          card.style.transform = "";
        }
      });
    });
  }

  /* 6. Word-by-Word Scroll Reveal & Staggered Cards */
  let wordRevealListenerAdded = false;
  function initWordAndCardReveals() {
    const wordTargets = Array.from(document.querySelectorAll(".pmc-reveal-words"));
    wordTargets.forEach((el) => {
      if (el.querySelector(".pmc-word")) return;
      const raw = el.textContent.trim();
      if (!raw) return;
      const words = raw.split(/\s+/);
      el.innerHTML = words
        .map((w) => '<span class="pmc-word">' + w.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") + "</span>")
        .join(" ");
    });

    function updateWords() {
      const vh = window.innerHeight;
      document.querySelectorAll(".pmc-reveal-words").forEach((el) => {
        const r = el.getBoundingClientRect();
        const prog = Math.min(1, Math.max(0, (vh * 0.88 - r.top) / (vh * 0.45)));
        const spans = el.querySelectorAll(".pmc-word");
        const litCount = Math.ceil(prog * spans.length);
        spans.forEach((sp, idx) => sp.classList.toggle("is-lit", idx < litCount));
      });
    }

    if (!wordRevealListenerAdded) {
      smoothScroll.onScroll(updateWords);
      wordRevealListenerAdded = true;
    }
    updateWords();

    const cards = Array.from(
      document.querySelectorAll(".bento-profile-grid .glass-card, .projects-grid .glass-card, .timeline-list .glass-card, .skills-grid .glass-card")
    );
    cards.forEach((c) => c.classList.add("pmc-reveal-card"));

    const cardIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            cardIo.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    cards.forEach((c, idx) => {
      c.style.transitionDelay = (idx % 3) * 75 + "ms";
      cardIo.observe(c);
    });

    bindInteractiveCards();
  }

  /* 7. Closing 3D Rotating Geometric Emblem Canvas (Adapted from ShieldLink) */
  function initClosingEmblem() {
    const canvas = document.getElementById("pmc-closing-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let visible = true;
    const io = new IntersectionObserver((entries) => {
      visible = entries[0] ? entries[0].isIntersecting : true;
    });
    io.observe(canvas);

    const particles = Array.from({ length: 30 }, () => ({
      x: Math.random() * 440,
      y: Math.random() * 200,
      vy: -0.25 - Math.random() * 0.45,
      r: 1.1 + Math.random() * 1.7,
      pink: Math.random() > 0.55
    }));

    let t = 0;
    function draw() {
      requestAnimationFrame(draw);
      if (!visible) return;
      t += prefersReducedMotion ? 0 : 0.02;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = 440;
      const ch = 200;
      if (canvas.width !== cw * dpr) {
        canvas.width = cw * dpr;
        canvas.height = ch * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      ctx.clearRect(0, 0, cw, ch);

      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.y += p.vy;
          if (p.y < -6) {
            p.y = ch + 6;
            p.x = Math.random() * cw;
          }
        }
        ctx.fillStyle = p.pink ? "rgba(216, 45, 139, 0.65)" : "rgba(6, 182, 212, 0.72)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      const cx = cw / 2;
      const cy = ch / 2 + 4;
      const scaleX = Math.cos(t * 0.85);

      const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, 90);
      glow.addColorStop(0, "rgba(6, 182, 212, 0.25)");
      glow.addColorStop(0.55, "rgba(216, 45, 139, 0.14)");
      glow.addColorStop(1, "rgba(5, 8, 17, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, 90, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.18);
      ctx.scale(1, 0.34);
      ctx.strokeStyle = "rgba(6, 182, 212, 0.45)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, 82, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Rotating Hexagon Engineering Core
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(Math.max(0.28, Math.abs(scaleX)), 1);
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI / 3) * i - Math.PI / 2;
        const hx = Math.cos(ang) * 46;
        const hy = Math.sin(ang) * 46;
        if (i === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();

      const hexGrad = ctx.createLinearGradient(0, -46, 0, 46);
      hexGrad.addColorStop(0, "rgba(216, 45, 139, 0.34)");
      hexGrad.addColorStop(1, "rgba(6, 182, 212, 0.22)");
      ctx.fillStyle = hexGrad;
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = scaleX >= 0 ? "#67e8f9" : "#f9a8d4";
      ctx.stroke();

      // Code brackets < / >
      ctx.strokeStyle = "#6ee7b7";
      ctx.lineWidth = 2.6;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(-11, -10);
      ctx.lineTo(-20, 0);
      ctx.lineTo(-11, 10);
      ctx.moveTo(11, -10);
      ctx.lineTo(20, 0);
      ctx.lineTo(11, 10);
      ctx.moveTo(4, -13);
      ctx.lineTo(-4, 13);
      ctx.stroke();
      ctx.restore();
    }

    draw();
  }

  initPreloader();
  initScrollChrome();
  initHeroMeshCanvas();
  initWordAndCardReveals();
  initClosingEmblem();

  document.addEventListener("pmc:rendered", () => {
    initWordAndCardReveals();
  });
})();
