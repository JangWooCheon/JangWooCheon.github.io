// 공통 레이아웃(상단 메뉴, 좌측 고정 사이드바, A4 인쇄용 헤더, 스크롤 바, 테마 전환)
const PROFILE_CONFIG = {
  nameKo: "천장우",
  nameEn: "Jangwoo Cheon, Ph.D.",
  role: "㈜이노팸 책임연구원<br>서울시립대학교 강사",
  rolePlain: "㈜이노팸 책임연구원 · 서울시립대학교 강사 · 공학박사 (공간정보공학)",
  degree: "공학박사 (공간정보공학)",
  email: "cjw@innopam.com",
  phone: "010-9089-7679",
  location: "Seoul, Republic of Korea",
  // 프로필 사진 준비 시 assets/img/profile.jpg 업로드 후 true로 변경
  usePhoto: false,
  photoPath: "assets/img/profile.jpg",
  links: {
    scholar: "#",      // Google Scholar URL 입력
    orcid: "#",        // ORCID URL 입력
    github: "#",       // GitHub URL 입력
    linkedin: "#"      // LinkedIn URL 입력
  }
};

function renderLayout(activePage) {
  const progressHtml = `<div id="scrollProgress" class="scroll-progress"></div>`;

  const printHeaderHtml = `
    <div class="print-header">
      <h1>${PROFILE_CONFIG.nameKo} (${PROFILE_CONFIG.nameEn})</h1>
      <div class="print-meta">${PROFILE_CONFIG.rolePlain} | Email: ${PROFILE_CONFIG.email} | Tel: ${PROFILE_CONFIG.phone}</div>
    </div>
  `;

  const navHtml = `
    <header class="top-nav">
      <div class="top-nav-inner">
        <a href="index.html" class="nav-brand">Jangwoo Cheon, Ph.D.</a>
        <nav class="nav-links">
          <a href="index.html" class="${activePage === 'about' ? 'active' : ''}">About</a>
          <a href="skills.html" class="${activePage === 'skills' ? 'active' : ''}">Skills & IP</a>
          <a href="projects.html" class="${activePage === 'projects' ? 'active' : ''}">Projects</a>
          <a href="publications.html" class="${activePage === 'publications' ? 'active' : ''}">Publications</a>
          <a href="teaching.html" class="${activePage === 'teaching' ? 'active' : ''}">Teaching</a>
          <div class="nav-actions">
            <button id="printPdfBtn" class="nav-btn primary" title="현재 페이지를 A4 PDF로 인쇄/저장">PDF 저장</button>
            <button id="themeToggle" class="nav-btn" title="라이트/다크 테마 전환">Dark</button>
          </div>
        </nav>
      </div>
    </header>
  `;

  const avatarInner = PROFILE_CONFIG.usePhoto
    ? `<img src="${PROFILE_CONFIG.photoPath}" alt="${PROFILE_CONFIG.nameKo}">`
    : `JC`;

  const makeLink = (url, label) => {
    const isPlaceholder = !url || url === "#";
    return `<a href="${url}" target="_blank" rel="noopener" class="social-btn ${isPlaceholder ? 'placeholder' : ''}" title="${isPlaceholder ? 'assets/js/site.js에서 URL을 입력하세요' : label}">${label}</a>`;
  };

  const sidebarHtml = `
    <aside class="sidebar">
      <div class="avatar-box">${avatarInner}</div>
      <h1 class="profile-name">${PROFILE_CONFIG.nameKo}</h1>
      <div class="profile-name-en">${PROFILE_CONFIG.nameEn}</div>
      <div class="profile-role">${PROFILE_CONFIG.role}</div>
      <ul class="profile-meta">
        <li><span class="icon">🎓</span><span>${PROFILE_CONFIG.degree}</span></li>
        <li><span class="icon">📍</span><span>${PROFILE_CONFIG.location}</span></li>
        <li><span class="icon">✉️</span><a href="mailto:${PROFILE_CONFIG.email}">${PROFILE_CONFIG.email}</a></li>
      </ul>
      <div class="social-links">
        ${makeLink(PROFILE_CONFIG.links.scholar, "Scholar")}
        ${makeLink(PROFILE_CONFIG.links.orcid, "ORCID")}
        ${makeLink(PROFILE_CONFIG.links.github, "GitHub")}
        ${makeLink(PROFILE_CONFIG.links.linkedin, "LinkedIn")}
      </div>
    </aside>
  `;

  const footerHtml = `
    <footer class="site-footer">
      © 2026 Jangwoo Cheon (천장우). Built with A-Style Academic Portfolio Template.
    </footer>
  `;

  document.body.insertAdjacentHTML("afterbegin", progressHtml + navHtml);
  const wrapper = document.querySelector(".page-wrapper");
  if (wrapper) {
    wrapper.insertAdjacentHTML("beforebegin", printHeaderHtml);
    wrapper.insertAdjacentHTML("afterbegin", sidebarHtml);
  }
  document.body.insertAdjacentHTML("beforeend", footerHtml);

  // Scroll Progress Bar
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    const bar = document.getElementById("scrollProgress");
    if (bar) bar.style.width = pct + "%";
  });

  // Print / Save PDF Button
  const printBtn = document.getElementById("printPdfBtn");
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      if (typeof window.resetFiltersBeforePrint === "function") {
        window.resetFiltersBeforePrint();
      }
      setTimeout(() => window.print(), 80);
    });
  }

  // Dark Mode Toggle
  const savedTheme = localStorage.getItem("theme") || "light";
  if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  }
  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.textContent = savedTheme === "dark" ? "Light" : "Dark";
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      themeBtn.textContent = next === "dark" ? "Light" : "Dark";
    });
  }
}
