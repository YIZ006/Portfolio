(function () {
  "use strict";

  const baseData = window.PORTFOLIO_DATA;
  if (!baseData) return;

  const DRAFT_KEY = "pmc-portfolio-draft";
  const urlParams = new URLSearchParams(window.location.search);
  let isDraftMode = false;
  let data = baseData;

  if (urlParams.get("preview") === "draft") {
    try {
      const rawDraft = localStorage.getItem(DRAFT_KEY);
      if (rawDraft) {
        const parsed = JSON.parse(rawDraft);
        if (parsed && parsed.profile && Array.isArray(parsed.projects)) {
          data = parsed;
          isDraftMode = true;
        }
      }
    } catch {
      data = baseData;
    }
  }

  const uiStrings = {
    vi: {
      "nav.overview": "Tổng quan",
      "nav.projects": "Dự án",
      "nav.architecture": "Kiến trúc",
      "nav.experience": "Kinh nghiệm",
      "nav.skills": "Kỹ năng",
      "nav.contact": "Liên hệ",
      "nav.edit": "✎ Sửa CV",
      "draft.notice": "Đang xem bản nháp cục bộ (chưa xuất bản lên GitHub)",
      "draft.backToEdit": "Quay lại /edit",
      "draft.exit": "Thoát xem trước",
      "hero.ctaProjects": "Khám phá Dự án ↓",
      "hero.ctaContact": "Liên hệ trực tiếp",
      "bento.eduLabel": "HỌC VẤN",
      "bento.langLabel": "NGÔN NGỮ",
      "bento.focusLabel": "TRỌNG TÂM KỸ THUẬT",
      "marquee.label": "SYSTEMS & PROJECTS SNAPSHOT",
      "philosophy.kicker": "ENGINEERING APPROACH",
      "projects.kicker": "SELECTED WORK",
      "projects.title": "Dự án Nổi bật & Hệ thống đã xây dựng",
      "projects.subtitle": "Lọc theo lĩnh vực hoặc mở từng thẻ để xem kiến trúc, vai trò và các điểm nhấn kỹ thuật.",
      "projects.manageBtn": "✎ Sửa dự án",
      "arch.kicker": "INTERACTIVE PIPELINE",
      "arch.title": "Luồng Kiến trúc & Hạ tầng Vận hành",
      "exp.kicker": "EXPERIENCE & ACTIVITIES",
      "exp.title": "Kinh nghiệm, Cuộc thi & Hoạt động",
      "skills.kicker": "TECH STACK MATRIX",
      "skills.title": "Công nghệ & Công cụ sử dụng thực tế",
      "contact.kicker": "GET IN TOUCH",
      "contact.title": "Kết nối & Trao đổi cơ hội Thực tập",
      "contact.subtitle": "Mở tìm cơ hội thực tập / kiến tập Software Engineering, Full-Stack, Mobile hoặc AI Application tại Hà Nội và Remote.",
      "modal.highlights": "ĐIỂM NỔI BẬT",
      "modal.stack": "TECH STACK",
      "modal.visitLive": "Mở Live Site",
      "modal.viewRepo": "Xem GitHub",
      "modal.editProject": "Chỉnh sửa dự án",
      "card.featured": "Nổi bật",
      "card.details": "Chi tiết",
      "card.editTitle": "Chỉnh sửa dự án này",
      "card.live": "Live",
      "card.repo": "Repo",
      "contact.copy": "Sao chép",
      "contact.copied": "Đã sao chép: "
    },
    en: {
      "nav.overview": "Overview",
      "nav.projects": "Projects",
      "nav.architecture": "Architecture",
      "nav.experience": "Experience",
      "nav.skills": "Skills",
      "nav.contact": "Contact",
      "nav.edit": "✎ Edit CV",
      "draft.notice": "Viewing local draft preview (not yet published to GitHub)",
      "draft.backToEdit": "Back to /edit",
      "draft.exit": "Exit preview",
      "hero.ctaProjects": "Explore Projects ↓",
      "hero.ctaContact": "Get in Touch",
      "bento.eduLabel": "EDUCATION",
      "bento.langLabel": "LANGUAGES",
      "bento.focusLabel": "TECHNICAL FOCUS",
      "marquee.label": "SYSTEMS & PROJECTS SNAPSHOT",
      "philosophy.kicker": "ENGINEERING APPROACH",
      "projects.kicker": "SELECTED WORK",
      "projects.title": "Featured Work & Engineered Systems",
      "projects.subtitle": "Filter by engineering domain or inspect each project card for architecture, role, and key highlights.",
      "projects.manageBtn": "✎ Edit Projects",
      "arch.kicker": "INTERACTIVE PIPELINE",
      "arch.title": "Systems Architecture & Delivery Flow",
      "exp.kicker": "EXPERIENCE & ACTIVITIES",
      "exp.title": "Experience, Competitions & Community",
      "skills.kicker": "TECH STACK MATRIX",
      "skills.title": "Core Technologies & Production Tooling",
      "contact.kicker": "GET IN TOUCH",
      "contact.title": "Connect & Internship Inquiries",
      "contact.subtitle": "Open to Software Engineering, Full-Stack, Mobile, and AI Application internship or trainee opportunities in Hanoi or Remote.",
      "modal.highlights": "KEY HIGHLIGHTS",
      "modal.stack": "TECH STACK",
      "modal.visitLive": "Visit Live Site",
      "modal.viewRepo": "View GitHub",
      "modal.editProject": "Edit Project",
      "card.featured": "Featured",
      "card.details": "Details",
      "card.editTitle": "Edit this project",
      "card.live": "Live",
      "card.repo": "Repo",
      "contact.copy": "Copy",
      "contact.copied": "Copied: "
    }
  };

  let currentLang = localStorage.getItem("pmc-lang") || data.meta.defaultLang || "vi";
  let currentTheme = localStorage.getItem("pmc-theme") || data.meta.defaultTheme || "dark";
  let activeCategory = "all";
  let activeArchMode = data.architectureNodes.modes[0].id;

  const t = (obj) => (typeof obj === "string" ? obj : obj?.[currentLang] || obj?.vi || "");
  const ui = (key) => uiStrings[currentLang]?.[key] || uiStrings.vi[key] || key;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("pmc-theme", theme);
    const sun = document.getElementById("theme-icon-sun");
    const moon = document.getElementById("theme-icon-moon");
    if (sun && moon) {
      sun.classList.toggle("hidden", theme === "dark");
      moon.classList.toggle("hidden", theme === "light");
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", theme === "light" ? "#F8FAFC" : "#0B0F19");
  }

  function renderStaticTranslations() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = ui(key);
    });
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) langBtn.textContent = currentLang === "vi" ? "VI / EN" : "EN / VI";
  }

  function renderHeroAndProfile() {
    const { profile } = data;
    const availEl = document.getElementById("hero-availability");
    const titleEl = document.getElementById("hero-title");
    const identityEl = document.getElementById("hero-identity");
    const summaryEl = document.getElementById("hero-summary");
    const eduSchool = document.getElementById("edu-school");
    const eduMajor = document.getElementById("edu-major");
    const eduGpa = document.getElementById("edu-gpa");
    const eduLoc = document.getElementById("edu-location");
    const langList = document.getElementById("languages-list");
    const bentoHeadline = document.getElementById("bento-headline-text");
    const philText = document.getElementById("philosophy-text");

    if (availEl) availEl.textContent = t(profile.availability);
    if (titleEl) {
      const ht = profile.heroTitle;
      titleEl.innerHTML =
        escapeHtml(t(ht.prefix)) +
        '<span class="pmc-highlight-mark">' + escapeHtml(t(ht.highlight)) + "</span>" +
        '<span class="hero-title-sub">' +
        escapeHtml(t(ht.suffixBeforeUnderline)) +
        '<span class="pmc-underline-wrap">' +
        escapeHtml(t(ht.underline)) +
        '<svg class="pmc-hand-underline" viewBox="0 0 380 14" preserveAspectRatio="none" aria-hidden="true">' +
        '<path d="M4 9 C95 2, 235 12, 376 5" /></svg></span></span>';
    }
    if (identityEl) {
      identityEl.textContent = `${profile.fullName} (${profile.shortName}) — ${t(profile.headline)}`;
    }
    if (summaryEl) summaryEl.textContent = t(profile.summary);
    if (eduSchool) eduSchool.textContent = t(profile.education.school);
    if (eduMajor) eduMajor.textContent = t(profile.education.major);
    if (eduGpa) eduGpa.textContent = profile.education.gpa;
    if (eduLoc) eduLoc.textContent = t(profile.education.location);
    if (bentoHeadline) bentoHeadline.textContent = t(profile.headline);
    if (philText) philText.textContent = t(profile.philosophy);

    const navGh = document.getElementById("nav-github-link");
    const heroGh = document.getElementById("hero-github-link");
    const footerOwner = document.getElementById("footer-owner-name");
    const footerSite = document.getElementById("footer-site-link");
    const footerGh = document.getElementById("footer-github-link");
    const footerLi = document.getElementById("footer-linkedin-link");
    const footerEmail = document.getElementById("footer-email-link");
    if (navGh) navGh.href = profile.contact.github;
    if (heroGh) {
      heroGh.href = profile.contact.github;
      const handleEl = heroGh.querySelector("span");
      if (handleEl) handleEl.textContent = profile.contact.githubHandle || "@YIZ006";
    }
    if (footerOwner) footerOwner.textContent = profile.fullName;
    if (footerSite) footerSite.href = profile.contact.website;
    if (footerGh) footerGh.href = profile.contact.github;
    if (footerLi) footerLi.href = profile.contact.linkedin;
    if (footerEmail) footerEmail.href = `mailto:${profile.contact.email}`;

    const projKicker = document.getElementById("projects-kicker");
    if (projKicker) {
      projKicker.textContent = `${ui("projects.kicker")} (${String(data.projects.length).padStart(2, "0")})`;
    }

    if (langList) {
      langList.innerHTML = profile.languages
        .map(
          (item) => `
          <li>
            <span class="lang-name">${escapeHtml(t(item.name))}</span>
            <span class="lang-level mono">${escapeHtml(t(item.level))}</span>
          </li>`
        )
        .join("");
    }
  }

  function renderMarquee() {
    const track = document.getElementById("pmc-marquee-track");
    if (!track) return;
    const cardsHtml = data.marqueeItems
      .map(
        (item) => `
        <button type="button" class="pmc-marquee-card" data-project-id="${escapeHtml(item.projectId)}">
          <span class="pmc-marquee-tag mono">${escapeHtml(item.tag)}</span>
          <span class="pmc-marquee-title">${escapeHtml(item.title)}</span>
          <span class="pmc-marquee-desc">${escapeHtml(t(item.desc))}</span>
        </button>`
      )
      .join("");
    track.innerHTML = cardsHtml + cardsHtml;

    track.querySelectorAll(".pmc-marquee-card").forEach((card) => {
      card.addEventListener("click", () => {
        const pid = card.getAttribute("data-project-id");
        if (pid) openProjectModal(pid);
      });
    });
  }

  function renderProjectFilters() {
    const bar = document.getElementById("project-filters");
    if (!bar) return;

    bar.innerHTML = data.categories
      .map((cat) => {
        const count =
          cat.id === "all"
            ? data.projects.length
            : data.projects.filter((p) => p.categories.includes(cat.id)).length;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${activeCategory === cat.id}"
            class="filter-btn ${activeCategory === cat.id ? "active" : ""}"
            data-cat="${escapeHtml(cat.id)}"
          >
            <span>${escapeHtml(t(cat.label))}</span>
            <span class="filter-count mono">${count}</span>
          </button>`;
      })
      .join("");

    bar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-cat") || "all";
        renderProjectFilters();
        renderProjectsGrid();
      });
    });
  }

  function renderProjectsGrid() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const filtered = data.projects
      .filter((p) => activeCategory === "all" || p.categories.includes(activeCategory))
      .sort((a, b) => Number(b.featured) - Number(a.featured));

    grid.innerHTML = filtered
      .map((p) => {
        const badges = p.techStack
          .map((tech) => `<span class="tech-badge mono">${escapeHtml(tech)}</span>`)
          .join("");
        const featuredBadge = p.featured
          ? `<span class="status-badge tone-pink mono">★ ${escapeHtml(ui("card.featured"))}</span>`
          : `<span class="status-badge tone-neutral mono">${escapeHtml(p.categories[0])}</span>`;
        const liveLink = p.liveUrl
          ? `<a href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="text-link mono">${escapeHtml(ui("card.live"))} ↗</a>`
          : "";
        return `
          <article class="glass-card spotlight-card project-card ${p.featured ? "is-featured" : ""}">
            <div class="project-top">
              ${featuredBadge}
              <span class="project-period mono">${escapeHtml(t(p.period))}</span>
            </div>
            <div>
              <h3 class="project-title">${escapeHtml(p.title)}</h3>
              ${p.subtitle ? `<div class="project-subtitle">${escapeHtml(t(p.subtitle))}</div>` : ""}
              <div class="project-role mono">${escapeHtml(t(p.role))}</div>
            </div>
            <p class="project-desc">${escapeHtml(t(p.shortDesc))}</p>
            <div class="tag-list">${badges}</div>
            <div class="project-actions">
              <div class="project-links">
                ${liveLink}
                <a href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="text-link mono">${escapeHtml(ui("card.repo"))} ↗</a>
              </div>
              <div class="project-card-btns">
                <a href="./edit/#project-${escapeHtml(p.id)}" class="icon-btn-sm" title="${escapeHtml(ui("card.editTitle"))}" aria-label="${escapeHtml(ui("card.editTitle"))}">✎</a>
                <button type="button" class="btn btn-sm btn-outline js-open-project" data-id="${escapeHtml(p.id)}">
                  ${escapeHtml(ui("card.details"))} →
                </button>
              </div>
            </div>
          </article>`;
      })
      .join("");

    grid.querySelectorAll(".js-open-project").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.getAttribute("data-id")));
    });

    document.dispatchEvent(new CustomEvent("pmc:rendered"));
  }

  function renderArchitecture() {
    const modeBtns = document.getElementById("arch-mode-buttons");
    const nodesGrid = document.getElementById("arch-nodes-grid");
    const summaryEl = document.getElementById("arch-summary");
    const { modes, nodes } = data.architectureNodes;
    const currentMode = modes.find((m) => m.id === activeArchMode) || modes[0];

    if (summaryEl) summaryEl.textContent = t(currentMode.summary);

    if (modeBtns) {
      modeBtns.innerHTML = modes
        .map(
          (m) => `
          <button type="button" class="filter-btn ${m.id === currentMode.id ? "active" : ""}" data-arch="${escapeHtml(m.id)}">
            ${escapeHtml(t(m.label))}
          </button>`
        )
        .join("");

      modeBtns.querySelectorAll("[data-arch]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeArchMode = btn.getAttribute("data-arch");
          renderArchitecture();
        });
      });
    }

    if (nodesGrid) {
      nodesGrid.innerHTML = nodes
        .map((node, idx) => {
          const lit = currentMode.activeNodes.includes(idx);
          return `
            <div class="arch-node ${lit ? "is-lit" : ""}">
              <div class="arch-node-code mono">LAYER ${escapeHtml(node.code)}</div>
              <div class="arch-node-title">${escapeHtml(node.title)}</div>
              <div class="arch-node-sub mono">${escapeHtml(node.sub)}</div>
            </div>`;
        })
        .join("");
    }

    document.querySelectorAll(".pmc-bezier-pulse").forEach((path) => {
      const pair = (path.getAttribute("data-pair") || "").split("-").map(Number);
      const isLit = pair.length === 2 && pair.every((idx) => currentMode.activeNodes.includes(idx));
      path.classList.toggle("is-lit", isLit);
    });
  }

  function renderExperience() {
    const list = document.getElementById("experience-timeline");
    if (!list) return;
    list.innerHTML = data.experiences
      .map(
        (exp) => `
        <article class="glass-card spotlight-card timeline-item">
          <div class="timeline-period mono">${escapeHtml(exp.period)}</div>
          <div>
            <div class="timeline-head">
              <h3 class="timeline-title">${escapeHtml(t(exp.title))}</h3>
              <span class="status-badge tone-cyan mono">${escapeHtml(t(exp.badge))}</span>
            </div>
            <p class="timeline-desc">${escapeHtml(t(exp.description))}</p>
          </div>
        </article>`
      )
      .join("");
  }

  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    if (!grid) return;
    grid.innerHTML = data.skillsMatrix
      .map(
        (group) => `
        <article class="glass-card spotlight-card skill-card">
          <div class="skill-head">
            <h3 class="skill-title">${escapeHtml(t(group.label))}</h3>
            <span class="skill-code mono">[${escapeHtml(group.code)}]</span>
          </div>
          <div class="skill-badges">
            ${group.items.map((item) => `<span class="skill-pill mono">${escapeHtml(item)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");
  }

  function renderContact() {
    const grid = document.getElementById("contact-cards");
    if (!grid) return;
    const { contact } = data.profile;

    const cards = [
      { label: "Email", value: contact.email, href: `mailto:${contact.email}`, copy: contact.email },
      { label: "Website", value: "pmchien.cv", href: contact.website, external: true },
      { label: "GitHub", value: "github.com/YIZ006", href: contact.github, external: true },
      { label: "LinkedIn", value: "Chiến Phạm", href: contact.linkedin, external: true }
    ];

    if (data.meta.showPhone && contact.phone) {
      cards.push({ label: currentLang === "vi" ? "Điện thoại" : "Phone", value: contact.phone, href: `tel:${contact.phone}`, copy: contact.phone });
    }

    grid.innerHTML = cards
      .map(
        (c) => `
        <div class="contact-card">
          <span class="contact-label mono">${escapeHtml(c.label)}</span>
          <a
            href="${escapeHtml(c.href)}"
            ${c.external ? 'target="_blank" rel="noopener noreferrer"' : ""}
            class="contact-val"
          >${escapeHtml(c.value)} ↗</a>
          ${
            c.copy
              ? `<div class="contact-actions"><button type="button" class="copy-mini mono js-copy-btn" data-copy="${escapeHtml(c.copy)}">${escapeHtml(ui("contact.copy"))}</button></div>`
              : ""
          }
        </div>`
      )
      .join("");

    grid.querySelectorAll(".js-copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-copy");
        if (!val) return;
        navigator.clipboard?.writeText(val).then(
          () => showToast(ui("contact.copied") + val),
          () => showToast(val)
        );
      });
    });
  }

  function openProjectModal(projectId) {
    const proj = data.projects.find((p) => p.id === projectId);
    const backdrop = document.getElementById("project-modal-backdrop");
    if (!proj || !backdrop) return;

    document.getElementById("modal-project-meta").textContent = `${t(proj.period)} · ${t(proj.role)}`;
    document.getElementById("modal-project-title").textContent = proj.subtitle ? `${proj.title} (${t(proj.subtitle)})` : proj.title;
    document.getElementById("modal-project-desc").textContent = t(proj.shortDesc);

    const hlEl = document.getElementById("modal-project-highlights");
    hlEl.innerHTML = (t(proj.highlights) || []).map((line) => `<li>${escapeHtml(line)}</li>`).join("");

    const stackEl = document.getElementById("modal-project-stack");
    stackEl.innerHTML = proj.techStack.map((tech) => `<span class="tech-badge mono">${escapeHtml(tech)}</span>`).join("");

    const liveBtn = document.getElementById("modal-live-link");
    if (proj.liveUrl) {
      liveBtn.href = proj.liveUrl;
      liveBtn.classList.remove("hidden");
    } else {
      liveBtn.classList.add("hidden");
    }

    const repoBtn = document.getElementById("modal-repo-link");
    repoBtn.href = proj.repoUrl;

    const editBtn = document.getElementById("modal-edit-link");
    if (editBtn) editBtn.href = `./edit/#project-${encodeURIComponent(proj.id)}`;

    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    const backdrop = document.getElementById("project-modal-backdrop");
    if (!backdrop) return;
    backdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  function renderAll() {
    renderStaticTranslations();
    renderHeroAndProfile();
    renderMarquee();
    renderProjectFilters();
    renderProjectsGrid();
    renderArchitecture();
    renderExperience();
    renderSkills();
    renderContact();
    document.dispatchEvent(new CustomEvent("pmc:rendered"));
  }

  function initEvents() {
    const langBtn = document.getElementById("lang-toggle");
    const themeBtn = document.getElementById("theme-toggle");
    const modalClose = document.getElementById("modal-close-btn");
    const modalBackdrop = document.getElementById("project-modal-backdrop");

    if (langBtn) {
      langBtn.addEventListener("click", () => {
        currentLang = currentLang === "vi" ? "en" : "vi";
        localStorage.setItem("pmc-lang", currentLang);
        renderAll();
      });
    }

    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        applyTheme(currentTheme === "dark" ? "light" : "dark");
      });
    }

    if (modalClose) modalClose.addEventListener("click", closeProjectModal);
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", (e) => {
        if (e.target === modalBackdrop) closeProjectModal();
      });
    }
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProjectModal();
    });

    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const draftBanner = document.getElementById("draft-banner");
    const exitDraftBtn = document.getElementById("exit-draft-btn");
    if (draftBanner && isDraftMode) {
      draftBanner.classList.remove("hidden");
    }
    if (exitDraftBtn) {
      exitDraftBtn.addEventListener("click", () => {
        const cleanUrl = window.location.pathname + window.location.hash;
        window.location.href = cleanUrl || "./";
      });
    }
  }

  applyTheme(currentTheme);
  initEvents();
  renderAll();
})();
