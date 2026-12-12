(function () {
  "use strict";

  const baseData = window.PORTFOLIO_DATA;
  if (!baseData) return;

  const DRAFT_KEY = "pmc-portfolio-draft";
  const TOKEN_LOCAL_KEY = "pmc-gh-pat";
  const TOKEN_SESSION_KEY = "pmc-gh-pat-session";
  const CATEGORY_IDS = ["Full-Stack", "AI & Data", "Mobile", "Systems & Hardware"];

  let state = loadInitialState();
  let expandedProjects = new Set();
  let highlightedProjectId = null;

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadInitialState() {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.profile && Array.isArray(parsed.projects)) {
          setStatusText("Đang mở bản nháp cục bộ (localStorage)");
          return parsed;
        }
      }
    } catch {
      // Fallback to live data
    }
    setStatusText("Đang nạp dữ liệu live từ data/portfolio.js");
    return deepClone(baseData);
  }

  function setStatusText(text) {
    const el = document.getElementById("draft-status-text");
    if (el) el.textContent = text;
  }

  function escapeHtml(str) {
    return String(str ?? "")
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
    toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function saveDraftQuiet() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(state));
      setStatusText("Đã lưu bản nháp cục bộ (" + new Date().toLocaleTimeString("vi-VN") + ")");
    } catch (err) {
      showToast("Không thể lưu localStorage: " + err.message);
    }
  }

  function serializePortfolioJs(dataObj) {
    const jsonText = JSON.stringify(dataObj, null, 2);
    // Annotate temporary repo URLs with TODO comment matching data/portfolio.js convention
    const annotated = jsonText.replace(
      /"repoUrl": "https:\/\/github\.com\/YIZ006"([^\n]*)/g,
      '"repoUrl": "https://github.com/YIZ006"$1 // TODO: update exact repo URL'
    );
    return (
      "// Centralized Portfolio Configuration — Phạm Minh Chiến (pmchien.cv)\n" +
      "// Maintain all profile, projects, experience, and tech stack entries here.\n\n" +
      "window.PORTFOLIO_DATA = " +
      annotated +
      ";\n"
    );
  }

  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(binary);
  }

  function slugify(text) {
    return String(text || "project")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "project-" + Date.now();
  }

  function splitOutsideParens(str) {
    const out = [];
    let cur = "";
    let depth = 0;
    for (const ch of String(str || "")) {
      if (ch === "(") depth++;
      else if (ch === ")" && depth > 0) depth--;
      if (ch === "," && depth === 0) {
        if (cur.trim()) out.push(cur.trim());
        cur = "";
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  /* Bind Profile Fields */
  function renderProfileTab() {
    const { profile, meta } = state;
    const setVal = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.value = v ?? "";
    };

    setVal("p-fullName", profile.fullName);
    setVal("p-shortName", profile.shortName);
    setVal("p-initials", profile.initials);
    setVal("p-headline-vi", profile.headline?.vi);
    setVal("p-headline-en", profile.headline?.en);
    setVal("p-avail-vi", profile.availability?.vi);
    setVal("p-avail-en", profile.availability?.en);
    setVal("p-summary-vi", profile.summary?.vi);
    setVal("p-summary-en", profile.summary?.en);
    setVal("p-phil-vi", profile.philosophy?.vi);
    setVal("p-phil-en", profile.philosophy?.en);

    setVal("edu-school-vi", profile.education?.school?.vi);
    setVal("edu-school-en", profile.education?.school?.en);
    setVal("edu-major-vi", profile.education?.major?.vi);
    setVal("edu-major-en", profile.education?.major?.en);
    setVal("edu-gpa", profile.education?.gpa);
    setVal("edu-loc-vi", profile.education?.location?.vi);
    setVal("edu-loc-en", profile.education?.location?.en);

    setVal("c-website", profile.contact?.website);
    setVal("c-github", profile.contact?.github);
    setVal("c-github-handle", profile.contact?.githubHandle);
    setVal("c-linkedin", profile.contact?.linkedin);
    setVal("c-email", profile.contact?.email);
    setVal("c-phone", profile.contact?.phone);

    const showPhoneEl = document.getElementById("m-showPhone");
    if (showPhoneEl) showPhoneEl.checked = Boolean(meta?.showPhone);

    renderLanguagesList();
  }

  function renderLanguagesList() {
    const container = document.getElementById("edit-languages-list");
    if (!container) return;
    container.innerHTML = state.profile.languages
      .map(
        (lang, idx) => `
        <div class="item-box" data-lang-idx="${idx}">
          <div class="item-box-head">
            <span class="item-box-title mono">Ngôn ngữ #${idx + 1}</span>
            <button type="button" class="btn btn-sm btn-outline btn-danger js-del-lang" data-idx="${idx}">Xóa</button>
          </div>
          <div class="form-grid-2">
            <label class="field">
              <span class="field-label">Tên (VI)</span>
              <input type="text" data-lang-field="name.vi" value="${escapeHtml(lang.name?.vi)}" />
            </label>
            <label class="field">
              <span class="field-label">Name (EN)</span>
              <input type="text" data-lang-field="name.en" value="${escapeHtml(lang.name?.en)}" />
            </label>
            <label class="field">
              <span class="field-label">Trình độ (VI)</span>
              <input type="text" data-lang-field="level.vi" value="${escapeHtml(lang.level?.vi)}" />
            </label>
            <label class="field">
              <span class="field-label">Level (EN)</span>
              <input type="text" data-lang-field="level.en" value="${escapeHtml(lang.level?.en)}" />
            </label>
          </div>
        </div>`
      )
      .join("");

    container.querySelectorAll("[data-lang-field]").forEach((input) => {
      input.addEventListener("input", () => {
        const box = input.closest("[data-lang-idx]");
        const idx = Number(box.getAttribute("data-lang-idx"));
        const [group, langKey] = input.getAttribute("data-lang-field").split(".");
        state.profile.languages[idx][group] = state.profile.languages[idx][group] || {};
        state.profile.languages[idx][group][langKey] = input.value;
        saveDraftQuiet();
      });
    });

    container.querySelectorAll(".js-del-lang").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-idx"));
        state.profile.languages.splice(idx, 1);
        saveDraftQuiet();
        renderLanguagesList();
      });
    });
  }

  function bindProfileInputs() {
    const map = [
      ["p-fullName", (v) => (state.profile.fullName = v)],
      ["p-shortName", (v) => (state.profile.shortName = v)],
      ["p-initials", (v) => (state.profile.initials = v)],
      ["p-headline-vi", (v) => (state.profile.headline.vi = v)],
      ["p-headline-en", (v) => (state.profile.headline.en = v)],
      ["p-avail-vi", (v) => (state.profile.availability.vi = v)],
      ["p-avail-en", (v) => (state.profile.availability.en = v)],
      ["p-summary-vi", (v) => (state.profile.summary.vi = v)],
      ["p-summary-en", (v) => (state.profile.summary.en = v)],
      ["p-phil-vi", (v) => (state.profile.philosophy.vi = v)],
      ["p-phil-en", (v) => (state.profile.philosophy.en = v)],
      ["edu-school-vi", (v) => (state.profile.education.school.vi = v)],
      ["edu-school-en", (v) => (state.profile.education.school.en = v)],
      ["edu-major-vi", (v) => (state.profile.education.major.vi = v)],
      ["edu-major-en", (v) => (state.profile.education.major.en = v)],
      ["edu-gpa", (v) => (state.profile.education.gpa = v)],
      ["edu-loc-vi", (v) => (state.profile.education.location.vi = v)],
      ["edu-loc-en", (v) => (state.profile.education.location.en = v)],
      ["c-website", (v) => (state.profile.contact.website = v)],
      ["c-github", (v) => (state.profile.contact.github = v)],
      ["c-github-handle", (v) => (state.profile.contact.githubHandle = v)],
      ["c-linkedin", (v) => (state.profile.contact.linkedin = v)],
      ["c-email", (v) => (state.profile.contact.email = v)],
      ["c-phone", (v) => (state.profile.contact.phone = v)]
    ];

    map.forEach(([id, setter]) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("input", () => {
        setter(el.value);
        saveDraftQuiet();
      });
    });

    const showPhoneEl = document.getElementById("m-showPhone");
    if (showPhoneEl) {
      showPhoneEl.addEventListener("change", () => {
        state.meta.showPhone = showPhoneEl.checked;
        saveDraftQuiet();
      });
    }

    const addLangBtn = document.getElementById("btn-add-lang");
    if (addLangBtn) {
      addLangBtn.addEventListener("click", () => {
        state.profile.languages.push({
          name: { vi: "Ngôn ngữ mới", en: "New Language" },
          level: { vi: "Cơ bản", en: "Basic" }
        });
        saveDraftQuiet();
        renderLanguagesList();
      });
    }
  }

  /* Projects Tab */
  function renderProjectsTab() {
    const countEl = document.getElementById("tab-proj-count");
    if (countEl) countEl.textContent = String(state.projects.length);

    const list = document.getElementById("edit-projects-list");
    if (!list) return;

    list.innerHTML = state.projects
      .map((p, idx) => {
        const isOpen = expandedProjects.has(p.id);
        const isTarget = highlightedProjectId === p.id;
        const catChecks = CATEGORY_IDS.map(
          (cat) => `
            <label class="checkbox-inline">
              <input type="checkbox" class="js-proj-cat" value="${escapeHtml(cat)}" ${(p.categories || []).includes(cat) ? "checked" : ""} />
              <span>${escapeHtml(cat)}</span>
            </label>`
        ).join("");

        return `
          <div class="item-box ${isTarget ? "is-highlighted" : ""}" id="edit-proj-${escapeHtml(p.id)}" data-proj-idx="${idx}">
            <div class="item-box-head">
              <div class="item-box-title">
                <span class="status-badge ${p.featured ? "tone-pink" : "tone-neutral"} mono">${p.featured ? "★ Featured" : "#" + (idx + 1)}</span>
                <span>${escapeHtml(p.title || "Untitled Project")}</span>
                <span class="edit-muted mono">(${escapeHtml(p.period?.vi || "")})</span>
              </div>
              <div class="item-box-actions">
                <button type="button" class="btn btn-sm btn-ghost js-move-proj" data-dir="-1" ${idx === 0 ? "disabled" : ""}>↑</button>
                <button type="button" class="btn btn-sm btn-ghost js-move-proj" data-dir="1" ${idx === state.projects.length - 1 ? "disabled" : ""}>↓</button>
                <button type="button" class="btn btn-sm btn-outline js-toggle-proj">${isOpen ? "Thu gọn" : "Chỉnh sửa"}</button>
                <button type="button" class="btn btn-sm btn-outline btn-danger js-del-proj">Xóa</button>
              </div>
            </div>

            <div class="item-box-body ${isOpen ? "" : "is-collapsed"}">
              <div class="form-grid-3">
                <label class="field">
                  <span class="field-label">Tên dự án</span>
                  <input type="text" data-p="title" value="${escapeHtml(p.title)}" />
                </label>
                <label class="field">
                  <span class="field-label">ID (slug)</span>
                  <input type="text" data-p="id" value="${escapeHtml(p.id)}" />
                </label>
                <label class="field">
                  <span class="field-label">Phụ đề (tùy chọn, VI)</span>
                  <input type="text" data-p="subtitle.vi" value="${escapeHtml(p.subtitle?.vi || "")}" />
                </label>
              </div>

              <div class="form-grid-3" style="margin-top: 10px;">
                <label class="field">
                  <span class="field-label">Thời gian (VI)</span>
                  <input type="text" data-p="period.vi" value="${escapeHtml(p.period?.vi)}" />
                </label>
                <label class="field">
                  <span class="field-label">Period (EN)</span>
                  <input type="text" data-p="period.en" value="${escapeHtml(p.period?.en)}" />
                </label>
                <label class="field">
                  <span class="field-label">Phụ đề (EN)</span>
                  <input type="text" data-p="subtitle.en" value="${escapeHtml(p.subtitle?.en || "")}" />
                </label>
              </div>

              <div class="form-grid-2" style="margin-top: 10px;">
                <label class="field">
                  <span class="field-label">Vai trò (VI)</span>
                  <input type="text" data-p="role.vi" value="${escapeHtml(p.role?.vi)}" />
                </label>
                <label class="field">
                  <span class="field-label">Role (EN)</span>
                  <input type="text" data-p="role.en" value="${escapeHtml(p.role?.en)}" />
                </label>
              </div>

              <div class="form-grid-2" style="margin-top: 10px;">
                <label class="field">
                  <span class="field-label">Live URL (để trống nếu không có)</span>
                  <input type="url" data-p="liveUrl" value="${escapeHtml(p.liveUrl || "")}" placeholder="https://..." />
                </label>
                <label class="field">
                  <span class="field-label">GitHub Repo URL</span>
                  <input type="url" data-p="repoUrl" value="${escapeHtml(p.repoUrl || "")}" />
                </label>
              </div>

              <div style="margin-top: 12px; display: flex; flex-wrap: wrap; gap: 18px; align-items: center;">
                <label class="checkbox-inline">
                  <input type="checkbox" class="js-proj-featured" ${p.featured ? "checked" : ""} />
                  <span><strong>Dự án Nổi bật (Featured)</strong></span>
                </label>
                <div class="cat-pills">${catChecks}</div>
              </div>

              <div class="form-grid-2" style="margin-top: 10px;">
                <label class="field">
                  <span class="field-label">Mô tả ngắn (VI)</span>
                  <textarea rows="3" data-p="shortDesc.vi">${escapeHtml(p.shortDesc?.vi)}</textarea>
                </label>
                <label class="field">
                  <span class="field-label">Short Description (EN)</span>
                  <textarea rows="3" data-p="shortDesc.en">${escapeHtml(p.shortDesc?.en)}</textarea>
                </label>
              </div>

              <div class="form-grid-2" style="margin-top: 10px;">
                <label class="field">
                  <span class="field-label">Điểm nổi bật (VI — mỗi dòng 1 ý)</span>
                  <textarea rows="4" data-p="highlights.vi">${escapeHtml((p.highlights?.vi || []).join("\n"))}</textarea>
                </label>
                <label class="field">
                  <span class="field-label">Highlights (EN — one per line)</span>
                  <textarea rows="4" data-p="highlights.en">${escapeHtml((p.highlights?.en || []).join("\n"))}</textarea>
                </label>
              </div>

              <label class="field" style="margin-top: 10px;">
                <span class="field-label">Tech Stack (ngăn cách bởi dấu phẩy)</span>
                <input type="text" data-p="techStack" value="${escapeHtml((p.techStack || []).join(", "))}" />
              </label>
            </div>
          </div>`;
      })
      .join("");

    list.querySelectorAll("[data-proj-idx]").forEach((box) => {
      const idx = Number(box.getAttribute("data-proj-idx"));
      const proj = state.projects[idx];

      box.querySelector(".js-toggle-proj")?.addEventListener("click", () => {
        if (expandedProjects.has(proj.id)) expandedProjects.delete(proj.id);
        else expandedProjects.add(proj.id);
        renderProjectsTab();
      });

      box.querySelectorAll(".js-move-proj").forEach((btn) => {
        btn.addEventListener("click", () => {
          const dir = Number(btn.getAttribute("data-dir"));
          const target = idx + dir;
          if (target < 0 || target >= state.projects.length) return;
          const [moved] = state.projects.splice(idx, 1);
          state.projects.splice(target, 0, moved);
          saveDraftQuiet();
          renderProjectsTab();
        });
      });

      box.querySelector(".js-del-proj")?.addEventListener("click", () => {
        state.projects.splice(idx, 1);
        saveDraftQuiet();
        renderProjectsTab();
      });

      box.querySelector(".js-proj-featured")?.addEventListener("change", (e) => {
        proj.featured = e.target.checked;
        saveDraftQuiet();
        renderProjectsTab();
      });

      box.querySelectorAll(".js-proj-cat").forEach((chk) => {
        chk.addEventListener("change", () => {
          const selected = Array.from(box.querySelectorAll(".js-proj-cat:checked")).map((c) => c.value);
          proj.categories = selected.length ? selected : ["Full-Stack"];
          saveDraftQuiet();
        });
      });

      box.querySelectorAll("[data-p]").forEach((input) => {
        input.addEventListener("input", () => {
          const key = input.getAttribute("data-p");
          const val = input.value;
          if (key === "title") {
            proj.title = val;
            const titleEl = box.querySelector(".item-box-title span:nth-child(2)");
            if (titleEl) titleEl.textContent = val || "Untitled Project";
          } else if (key === "id") {
            const oldId = proj.id;
            const nextId = val.trim() || oldId;
            proj.id = nextId;
            if (expandedProjects.has(oldId)) {
              expandedProjects.delete(oldId);
              expandedProjects.add(nextId);
            }
          } else if (key === "liveUrl") {
            proj.liveUrl = val.trim() ? val.trim() : null;
          } else if (key === "repoUrl") {
            proj.repoUrl = val.trim() || "https://github.com/YIZ006";
          } else if (key === "techStack") {
            proj.techStack = splitOutsideParens(val);
          } else if (key.startsWith("highlights.")) {
            const lang = key.split(".")[1];
            proj.highlights = proj.highlights || { vi: [], en: [] };
            proj.highlights[lang] = val
              .split("\n")
              .map((s) => s.trim())
              .filter(Boolean);
          } else if (key.startsWith("subtitle.")) {
            const lang = key.split(".")[1];
            proj.subtitle = proj.subtitle || { vi: "", en: "" };
            proj.subtitle[lang] = val;
            if (!proj.subtitle.vi?.trim() && !proj.subtitle.en?.trim()) delete proj.subtitle;
          } else if (key.includes(".")) {
            const [objKey, lang] = key.split(".");
            proj[objKey] = proj[objKey] || { vi: "", en: "" };
            proj[objKey][lang] = val;
          }
          saveDraftQuiet();
        });
      });
    });
  }

  /* Experience & Skills Tab */
  function renderExpSkillsTab() {
    const expList = document.getElementById("edit-exp-list");
    if (expList) {
      expList.innerHTML = state.experiences
        .map(
          (exp, idx) => `
          <div class="item-box" data-exp-idx="${idx}">
            <div class="item-box-head">
              <span class="item-box-title mono">#${idx + 1} · ${escapeHtml(exp.period)}</span>
              <button type="button" class="btn btn-sm btn-outline btn-danger js-del-exp">Xóa</button>
            </div>
            <div class="form-grid-3">
              <label class="field">
                <span class="field-label">Thời gian</span>
                <input type="text" data-exp="period" value="${escapeHtml(exp.period)}" />
              </label>
              <label class="field">
                <span class="field-label">Nhãn (VI)</span>
                <input type="text" data-exp="badge.vi" value="${escapeHtml(exp.badge?.vi)}" />
              </label>
              <label class="field">
                <span class="field-label">Badge (EN)</span>
                <input type="text" data-exp="badge.en" value="${escapeHtml(exp.badge?.en)}" />
              </label>
            </div>
            <div class="form-grid-2">
              <label class="field">
                <span class="field-label">Tiêu đề (VI)</span>
                <input type="text" data-exp="title.vi" value="${escapeHtml(exp.title?.vi)}" />
              </label>
              <label class="field">
                <span class="field-label">Title (EN)</span>
                <input type="text" data-exp="title.en" value="${escapeHtml(exp.title?.en)}" />
              </label>
            </div>
            <div class="form-grid-2">
              <label class="field">
                <span class="field-label">Mô tả (VI)</span>
                <textarea rows="2" data-exp="description.vi">${escapeHtml(exp.description?.vi)}</textarea>
              </label>
              <label class="field">
                <span class="field-label">Description (EN)</span>
                <textarea rows="2" data-exp="description.en">${escapeHtml(exp.description?.en)}</textarea>
              </label>
            </div>
          </div>`
        )
        .join("");

      expList.querySelectorAll("[data-exp-idx]").forEach((box) => {
        const idx = Number(box.getAttribute("data-exp-idx"));
        const exp = state.experiences[idx];

        box.querySelector(".js-del-exp")?.addEventListener("click", () => {
          state.experiences.splice(idx, 1);
          saveDraftQuiet();
          renderExpSkillsTab();
        });

        box.querySelectorAll("[data-exp]").forEach((input) => {
          input.addEventListener("input", () => {
            const key = input.getAttribute("data-exp");
            if (key === "period") exp.period = input.value;
            else {
              const [objKey, lang] = key.split(".");
              exp[objKey] = exp[objKey] || { vi: "", en: "" };
              exp[objKey][lang] = input.value;
            }
            saveDraftQuiet();
          });
        });
      });
    }

    const skillsList = document.getElementById("edit-skills-list");
    if (skillsList) {
      skillsList.innerHTML = state.skillsMatrix
        .map(
          (grp, idx) => `
          <div class="item-box" data-skill-idx="${idx}">
            <div class="item-box-head">
              <span class="item-box-title mono js-skill-heading">[${escapeHtml(grp.code)}] ${escapeHtml(grp.label?.vi)}</span>
              <div class="item-box-actions">
                <button type="button" class="btn btn-sm btn-ghost js-move-skill" data-dir="-1" ${idx === 0 ? "disabled" : ""}>↑</button>
                <button type="button" class="btn btn-sm btn-ghost js-move-skill" data-dir="1" ${idx === state.skillsMatrix.length - 1 ? "disabled" : ""}>↓</button>
                <button type="button" class="btn btn-sm btn-outline btn-danger js-del-skill">Xóa</button>
              </div>
            </div>
            <div class="form-grid-3">
              <label class="field">
                <span class="field-label">Mã nhóm</span>
                <input type="text" data-sk="code" value="${escapeHtml(grp.code)}" />
              </label>
              <label class="field">
                <span class="field-label">Tên nhóm (VI)</span>
                <input type="text" data-sk="label.vi" value="${escapeHtml(grp.label?.vi)}" />
              </label>
              <label class="field">
                <span class="field-label">Group Label (EN)</span>
                <input type="text" data-sk="label.en" value="${escapeHtml(grp.label?.en)}" />
              </label>
            </div>
            <label class="field">
              <span class="field-label">Danh sách kỹ năng (ngăn cách bởi dấu phẩy ngoài ngoặc)</span>
              <input type="text" data-sk="items" value="${escapeHtml((grp.items || []).join(", "))}" />
            </label>
          </div>`
        )
        .join("");

      skillsList.querySelectorAll("[data-skill-idx]").forEach((box) => {
        const idx = Number(box.getAttribute("data-skill-idx"));
        const grp = state.skillsMatrix[idx];

        box.querySelectorAll(".js-move-skill").forEach((btn) => {
          btn.addEventListener("click", () => {
            const dir = Number(btn.getAttribute("data-dir"));
            const target = idx + dir;
            if (target < 0 || target >= state.skillsMatrix.length) return;
            const [moved] = state.skillsMatrix.splice(idx, 1);
            state.skillsMatrix.splice(target, 0, moved);
            saveDraftQuiet();
            renderExpSkillsTab();
          });
        });

        box.querySelector(".js-del-skill")?.addEventListener("click", () => {
          state.skillsMatrix.splice(idx, 1);
          saveDraftQuiet();
          renderExpSkillsTab();
        });

        box.querySelectorAll("[data-sk]").forEach((input) => {
          input.addEventListener("input", () => {
            const key = input.getAttribute("data-sk");
            if (key === "code") grp.code = input.value;
            else if (key === "items") {
              grp.items = splitOutsideParens(input.value);
            } else {
              const [objKey, lang] = key.split(".");
              grp[objKey] = grp[objKey] || { vi: "", en: "" };
              grp[objKey][lang] = input.value;
            }
            const headingEl = box.querySelector(".js-skill-heading");
            if (headingEl) headingEl.textContent = `[${grp.code}] ${grp.label?.vi || ""}`;
            saveDraftQuiet();
          });
        });
      });
    }
  }

  /* JSON Tab */
  function refreshRawJson() {
    const ta = document.getElementById("raw-json-editor");
    if (ta) ta.value = JSON.stringify(state, null, 2);
  }

  /* Tabs & Hash Navigation */
  function switchTab(tabId) {
    document.querySelectorAll(".edit-tabs-bar .filter-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-tab") === tabId);
    });
    document.querySelectorAll(".edit-tab-pane").forEach((pane) => {
      pane.classList.toggle("hidden", pane.id !== "tab-" + tabId);
    });
    if (tabId === "json") refreshRawJson();
  }

  function handleHashRouting() {
    const hash = window.location.hash || "";
    if (hash === "#projects") {
      switchTab("projects");
    } else if (hash.startsWith("#project-")) {
      const id = decodeURIComponent(hash.slice("#project-".length));
      expandedProjects.add(id);
      highlightedProjectId = id;
      switchTab("projects");
      renderProjectsTab();
      setTimeout(() => {
        const el = document.getElementById("edit-proj-" + id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 80);
    }
  }

  /* GitHub REST API Publishing */
  function showGhStatus(msg, isError = false) {
    const box = document.getElementById("gh-status-box");
    if (!box) return;
    box.textContent = msg;
    box.classList.remove("hidden", "is-ok", "is-err");
    box.classList.add(isError ? "is-err" : "is-ok");
  }

  function getGhConfig() {
    return {
      repo: document.getElementById("gh-repo")?.value.trim() || "YIZ006/Portfolio",
      branch: document.getElementById("gh-branch")?.value.trim() || "main",
      path: document.getElementById("gh-path")?.value.trim() || "data/portfolio.js",
      token: document.getElementById("gh-token")?.value.trim() || "",
      message: document.getElementById("gh-commit-msg")?.value.trim() || "chore(portfolio): update CV via /edit"
    };
  }

  function syncTokenStorage() {
    const token = document.getElementById("gh-token")?.value.trim() || "";
    const remember = document.getElementById("gh-remember-token")?.checked;
    if (token) {
      sessionStorage.setItem(TOKEN_SESSION_KEY, token);
      if (remember) localStorage.setItem(TOKEN_LOCAL_KEY, token);
      else localStorage.removeItem(TOKEN_LOCAL_KEY);
    } else {
      sessionStorage.removeItem(TOKEN_SESSION_KEY);
      localStorage.removeItem(TOKEN_LOCAL_KEY);
    }
  }

  async function verifyGithubToken() {
    const cfg = getGhConfig();
    if (!cfg.token) {
      showGhStatus("Vui lòng nhập GitHub Personal Access Token.", true);
      return;
    }
    syncTokenStorage();
    showGhStatus("Đang kiểm tra quyền truy cập " + cfg.repo + "...");
    try {
      const res = await fetch(`https://api.github.com/repos/${cfg.repo}`, {
        headers: {
          Authorization: `Bearer ${cfg.token}`,
          Accept: "application/vnd.github+json"
        }
      });
      const body = await res.json();
      if (!res.ok) {
        showGhStatus(`Lỗi ${res.status}: ${body.message || "Token không hợp lệ"}`, true);
        return;
      }
      const canPush = Boolean(body.permissions?.push);
      const acceptedPerms = res.headers.get("x-accepted-github-permissions") || "";
      if (!canPush) {
        showGhStatus(
          `Token kết nối được tới ${body.full_name} nhưng CHƯA có quyền ghi (${acceptedPerms || "push=false"}). Hãy vào GitHub chỉnh Fine-grained PAT: Repository access chọn "${cfg.repo}" và Repository permissions -> Contents chọn "Read and write".`,
          true
        );
        return;
      }
      showGhStatus(`Kết nối thành công tới ${body.full_name} (quyền push: OK).`);
    } catch (err) {
      showGhStatus("Lỗi mạng: " + err.message, true);
    }
  }

  async function publishToGithub() {
    const cfg = getGhConfig();
    if (!cfg.token) {
      showGhStatus("Vui lòng nhập GitHub Token có quyền Contents: Read & Write.", true);
      return;
    }
    syncTokenStorage();

    const btn = document.getElementById("btn-gh-publish");
    if (btn) btn.disabled = true;
    showGhStatus("Đang lấy SHA hiện tại của " + cfg.path + "...");

    try {
      const endpoint = `https://api.github.com/repos/${cfg.repo}/contents/${cfg.path}`;
      const getRes = await fetch(`${endpoint}?ref=${encodeURIComponent(cfg.branch)}`, {
        headers: {
          Authorization: `Bearer ${cfg.token}`,
          Accept: "application/vnd.github+json"
        }
      });

      let sha;
      if (getRes.ok) {
        const fileMeta = await getRes.json();
        sha = fileMeta.sha;
      } else if (getRes.status !== 404) {
        const errBody = await getRes.json().catch(() => ({}));
        throw new Error(`HTTP ${getRes.status}: ${errBody.message || "Không đọc được file hiện tại"}`);
      }

      const contentStr = serializePortfolioJs(state);
      const putRes = await fetch(endpoint, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${cfg.token}`,
          Accept: "application/vnd.github+json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: cfg.message,
          content: utf8ToBase64(contentStr),
          branch: cfg.branch,
          sha
        })
      });

      const putBody = await putRes.json();
      if (!putRes.ok) {
        if (putRes.status === 403 && String(putBody.message || "").includes("Resource not accessible")) {
          throw new Error(
            `HTTP 403: Token chưa được cấp quyền ghi vào repo ${cfg.repo}. Khi tạo Fine-grained PAT trên GitHub, kiểm tra 2 mục: (1) Repository access phải chọn đúng "${cfg.repo}" (hoặc All repositories), (2) Repository permissions -> Contents phải để "Read and write".`
          );
        }
        throw new Error(`HTTP ${putRes.status}: ${putBody.message || "Không thể tạo commit"}`);
      }

      localStorage.removeItem(DRAFT_KEY);
      setStatusText("Đã xuất bản lên GitHub (" + (putBody.commit?.sha?.slice(0, 7) || "ok") + ")");
      showGhStatus(
        `Đã commit thành công (${putBody.commit?.sha?.slice(0, 7) || "main"})! GitHub Pages thường cập nhật live trong ~30–60 giây.`
      );
      showToast("Đã xuất bản lên GitHub thành công!");
    } catch (err) {
      showGhStatus("Xuất bản thất bại: " + err.message, true);
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  /* Global Action Buttons */
  function initTopControls() {
    document.querySelectorAll(".edit-tabs-bar .filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
    });

    document.getElementById("btn-save-preview")?.addEventListener("click", () => {
      saveDraftQuiet();
      window.open("../?preview=draft", "_blank", "noopener");
    });

    document.getElementById("btn-download-js")?.addEventListener("click", () => {
      const blob = new Blob([serializePortfolioJs(state)], { type: "application/javascript;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "portfolio.js";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Đã tải file data/portfolio.js");
    });

    document.getElementById("btn-copy-js")?.addEventListener("click", () => {
      navigator.clipboard?.writeText(serializePortfolioJs(state)).then(
        () => showToast("Đã sao chép nội dung data/portfolio.js"),
        () => showToast("Trình duyệt từ chối quyền Clipboard")
      );
    });

    const pubPanel = document.getElementById("github-publish-panel");
    document.getElementById("btn-toggle-publish")?.addEventListener("click", () => {
      pubPanel?.classList.toggle("hidden");
    });
    document.getElementById("btn-close-publish")?.addEventListener("click", () => {
      pubPanel?.classList.add("hidden");
    });

    document.getElementById("btn-gh-verify")?.addEventListener("click", verifyGithubToken);
    document.getElementById("btn-gh-publish")?.addEventListener("click", publishToGithub);

    document.getElementById("btn-add-project")?.addEventListener("click", () => {
      const id = "project-" + Date.now().toString(36);
      state.projects.unshift({
        id,
        featured: false,
        title: "Dự án mới",
        categories: ["Full-Stack"],
        period: { vi: "12/2026", en: "12/2026" },
        role: { vi: "Developer", en: "Developer" },
        liveUrl: null,
        repoUrl: state.profile.contact?.github || "https://github.com/YIZ006",
        shortDesc: { vi: "Mô tả ngắn dự án...", en: "Short project description..." },
        highlights: { vi: ["Điểm nổi bật 1"], en: ["Key highlight 1"] },
        techStack: ["JavaScript"]
      });
      expandedProjects.add(id);
      highlightedProjectId = id;
      saveDraftQuiet();
      renderProjectsTab();
    });

    document.getElementById("btn-sync-marquee")?.addEventListener("click", () => {
      state.marqueeItems = state.projects.slice(0, 7).map((p) => ({
        projectId: p.id,
        tag: (p.categories && p.categories[0] ? p.categories[0] : "PROJECT").toUpperCase(),
        title: p.title,
        desc: {
          vi: (p.techStack || []).slice(0, 4).join(" + "),
          en: (p.techStack || []).slice(0, 4).join(" + ")
        }
      }));
      saveDraftQuiet();
      showToast("Đã đồng bộ thanh Marquee từ danh sách dự án");
    });

    document.getElementById("btn-add-exp")?.addEventListener("click", () => {
      state.experiences.unshift({
        period: "2026",
        title: { vi: "Hoạt động / Kinh nghiệm mới", en: "New Experience / Activity" },
        badge: { vi: "Role", en: "Role" },
        description: { vi: "Mô tả ngắn...", en: "Short description..." }
      });
      saveDraftQuiet();
      renderExpSkillsTab();
    });

    document.getElementById("btn-add-skill-group")?.addEventListener("click", () => {
      state.skillsMatrix.push({
        id: "group-" + Date.now().toString(36),
        label: { vi: "Nhóm kỹ năng mới", en: "New Skill Group" },
        code: String(state.skillsMatrix.length + 1).padStart(2, "0"),
        items: ["Skill 1", "Skill 2"]
      });
      saveDraftQuiet();
      renderExpSkillsTab();
    });

    document.getElementById("btn-apply-json")?.addEventListener("click", () => {
      try {
        const parsed = JSON.parse(document.getElementById("raw-json-editor").value);
        if (!parsed.profile || !Array.isArray(parsed.projects)) {
          throw new Error("Thiếu trường profile hoặc projects[]");
        }
        state = parsed;
        saveDraftQuiet();
        renderAllTabs();
        showToast("Đã áp dụng dữ liệu JSON mới");
      } catch (err) {
        showToast("JSON không hợp lệ: " + err.message);
      }
    });

    const resetAction = () => {
      localStorage.removeItem(DRAFT_KEY);
      state = deepClone(baseData);
      setStatusText("Đã khôi phục theo bản live (data/portfolio.js)");
      renderAllTabs();
      refreshRawJson();
      showToast("Đã nạp lại dữ liệu bản live");
    };
    document.getElementById("btn-reset-live")?.addEventListener("click", resetAction);
    document.getElementById("btn-clear-draft")?.addEventListener("click", resetAction);

    // Restore token if user previously saved it in session or localStorage
    const savedLocal = localStorage.getItem(TOKEN_LOCAL_KEY);
    const savedSession = sessionStorage.getItem(TOKEN_SESSION_KEY);
    const tokenInput = document.getElementById("gh-token");
    const rememberChk = document.getElementById("gh-remember-token");
    if (tokenInput) {
      if (savedLocal) {
        tokenInput.value = savedLocal;
        if (rememberChk) rememberChk.checked = true;
      } else if (savedSession) {
        tokenInput.value = savedSession;
      }
    }
  }

  function renderAllTabs() {
    renderProfileTab();
    renderProjectsTab();
    renderExpSkillsTab();
  }

  const savedTheme = localStorage.getItem("pmc-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }

  bindProfileInputs();
  initTopControls();
  renderAllTabs();
  handleHashRouting();
  window.addEventListener("hashchange", handleHashRouting);
})();
