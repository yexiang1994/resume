(function () {
const data = window.resumeData;
const { shared } = data;

function getResumeKey() {
  if (window.__RESUME_KEY__ && window.resumeData.resumes[window.__RESUME_KEY__]) {
    return window.__RESUME_KEY__;
  }

  const pathname = window.location.pathname;
  if (pathname.includes("/c-yx/") || pathname.endsWith("/c-yx")) {
    return "csharp";
  }
  if (pathname.includes("/flutter-yx/") || pathname.endsWith("/flutter-yx")) {
    return "flutter";
  }

  return data.defaultResumeKey || "flutter";
}

const activeKey = getResumeKey();
const activeResume = Object.assign({}, shared, window.resumeData.resumes[activeKey]);
const assetBase =
  window.__ASSET_BASE__ ||
  (window.location.pathname.includes("/flutter-yx/") || window.location.pathname.includes("/c-yx/") ? "../" : "./");

const app = document.querySelector("#app");
const themeToggle = document.querySelector("#themeToggle");
const body = document.body;

body.dataset.resume = activeKey;
document.title = `${activeResume.name} | ${activeResume.role}`;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function assetPath(src) {
  return src.startsWith("./") ? `${assetBase}${src.slice(2)}` : src;
}

function list(items, className = "") {
  return `<ul${className ? ` class="${className}"` : ""}>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function chips(items) {
  return `<div class="chips">${items.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}</div>`;
}

function projectDetail(label, value, className = "") {
  return `
    <div class="project-detail${className ? ` ${className}` : ""}">
      <span class="project-detail-label">${escapeHtml(label)}</span>
      <p>${escapeHtml(value)}</p>
    </div>
  `;
}

function imageFrame(src, alt, className, fallback = "图片") {
  return `
    <figure class="image-frame ${className}" data-fallback="${escapeHtml(fallback)}">
      <img src="${escapeHtml(assetPath(src))}" alt="${escapeHtml(alt)}" loading="lazy" onerror="this.closest('.image-frame').classList.add('is-fallback'); this.remove();" />
    </figure>
  `;
}

function renderContactItems(className = "contact-list") {
  return `
    <div class="${className}">
      ${activeResume.contact
        .map((item) => `<span><b>${escapeHtml(item.label)}</b>${escapeHtml(item.value)}</span>`)
        .join("")}
    </div>
  `;
}

function renderRoleSwitch() {
  return `
    <div class="role-switch" aria-label="简历版本">
      <a href="/flutter-yx/" aria-current="${activeKey === "flutter" ? "page" : "false"}">Flutter 版</a>
      <a href="/c-yx/" aria-current="${activeKey === "csharp" ? "page" : "false"}">C# / WPF 版</a>
    </div>
  `;
}

function renderHero() {
  return `
    <section id="home" class="hero-section snap-section">
      <div class="hero-portrait-wrap">
        ${imageFrame(activeResume.heroImage, `${activeResume.name} 头像占位图`, "hero-portrait", activeResume.name)}
      </div>
      <div class="hero-copy">
        <p class="eyebrow">${escapeHtml(activeResume.profile)}</p>
        <p class="hero-greeting">${escapeHtml(activeResume.greeting)}</p>
        <h1 class="hero-title">${escapeHtml(activeResume.name)}</h1>
        <h2>${escapeHtml(activeResume.role)}</h2>
        <p class="hero-summary">${escapeHtml(activeResume.positioning)}</p>
        ${renderRoleSwitch()}
        <div class="circle-links" aria-label="主要页面入口">
          <a class="circle-link circle-resume" href="#resume"><span>简历</span></a>
          <a class="circle-link circle-projects" href="#projects"><span>项目</span></a>
          <a class="circle-link circle-contact" href="#contact"><span>联系</span></a>
        </div>
      </div>
    </section>
  `;
}

function renderRoleEvidence() {
  return `
    <div class="role-evidence">
      <div class="system-flow">
        ${activeResume.systemFlow
          .map(
            (item) => `
              <article>
                <span>${escapeHtml(item.key)}</span>
                <h3>${escapeHtml(item.title)}</h3>
                <p>${escapeHtml(item.detail)}</p>
              </article>
            `,
          )
          .join("")}
      </div>
      <article class="project-bullets">
        <h3>项目证据</h3>
        ${list(activeResume.projectBullets)}
      </article>
    </div>
  `;
}

function renderResume() {
  return `
    <section id="resume" class="resume-section snap-section">
      <div class="section-heading">
        <p class="eyebrow">简历</p>
      </div>

      <div class="summary-grid">
        <article class="profile-panel">
          <h3>个人简介</h3>
          <p>${escapeHtml(activeResume.positioning)}</p>
          ${list(activeResume.evidence, "evidence-list")}
        </article>
        <div class="metric-grid">
          ${activeResume.highlights
            .map((item) => `<article><strong>${escapeHtml(item.value)}</strong><span>${escapeHtml(item.label)}</span></article>`)
            .join("")}
        </div>
      </div>

      ${renderRoleEvidence()}

      <div class="skill-matrix">
        ${activeResume.skills
          .map(
            (skill) => `
              <article>
                <h3>${escapeHtml(skill.title)}</h3>
                ${list(skill.items)}
              </article>
            `,
          )
          .join("")}
      </div>

      <div class="experience-list">
        <h3>工作经历</h3>
        ${activeResume.experience
          .map(
            (job) => `
              <article>
                <time>${escapeHtml(job.period)}</time>
                <div>
                  <h4>${escapeHtml(job.company)}</h4>
                  <strong>${escapeHtml(job.role)}</strong>
                  <p>${escapeHtml(job.content)}</p>
                </div>
              </article>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderProjects() {
  return `
    <section id="projects" class="projects-section snap-section">
      <div class="section-heading">
        <p class="eyebrow">项目</p>
      </div>
      <div class="project-timeline">
        ${activeResume.projects
          .map((project, index) => {
            const image = activeResume.projectImages[index % activeResume.projectImages.length];
            return `
              <article class="project-row">
                ${imageFrame(image, `${project.name} 项目占位图`, "project-image", "项目")}
                <div class="project-content">
                  <time>${escapeHtml(project.period)}</time>
                  <h3>${escapeHtml(project.name)}</h3>
                  <p class="project-company">${escapeHtml(project.company)}</p>
                  ${chips(project.tags)}
                  ${projectDetail("项目概述", project.overview)}
                  ${projectDetail("个人职责", project.responsibilities)}
                  ${projectDetail("项目成果", project.outcome, "project-result")}
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

function renderContact() {
  return `
    <section id="contact" class="contact-footer snap-section">
      <div class="contact-intro">
        <p class="eyebrow">联系</p>
        <p class="footer-note">${activeResume.evaluation.map(escapeHtml).join(" ")}</p>
      </div>
      ${renderContactItems("footer-contact")}
    </section>
  `;
}

function renderApp() {
  app.innerHTML = `
    ${renderHero()}
    ${renderResume()}
    ${renderProjects()}
    ${renderContact()}
  `;
}

function setTheme(theme) {
  const nextTheme = theme === "black" ? "black" : "blue";
  body.dataset.theme = nextTheme;
  for (const button of themeToggle.querySelectorAll("[data-theme-value]")) {
    button.setAttribute("aria-pressed", String(button.dataset.themeValue === nextTheme));
  }
}

themeToggle.addEventListener("click", (event) => {
  const button = event.target.closest("[data-theme-value]");
  if (!button) return;
  setTheme(button.dataset.themeValue);
});

renderApp();
setTheme(body.dataset.theme);
})();
