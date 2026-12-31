import { PORTFOLIO } from './data.js';

// =========================================================
// Render Dynamic Sections from PORTFOLIO data
// =========================================================
function renderSkills() {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;

  grid.innerHTML = PORTFOLIO.skills
    .map(
      (s) => `
      <article class="skill-card reveal">
        <div class="skill-card-top">
          <span class="skill-num">${s.num}</span>
          <span class="skill-tag">${s.tag}</span>
        </div>
        <h3>${s.title}</h3>
        <p>${s.description}</p>
        <ul class="skill-list">
          ${s.items.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </article>`
    )
    .join('');

  const toolsEl = document.getElementById('tools-items');
  if (toolsEl) {
    toolsEl.innerHTML = PORTFOLIO.tools.map((t) => `<span>${t}</span>`).join('');
  }
}

function renderProjects(filter = 'Featured') {
  const grid = document.getElementById('work-grid');
  if (!grid) return;

  const isArchive = document.body.dataset.page === 'archive';
  const list = PORTFOLIO.projects.filter((p) => {
    if (filter === 'All') return true;
    if (filter === 'Featured') return isArchive ? true : p.featured;
    return p.category === filter;
  });

  grid.innerHTML = list
    .map((p) => {
      const sizeClass =
        p.aspect === '9:16'
          ? 'work-card work-card--vertical'
          : 'work-card';

      const fallbackAttr = p.fallbackThumb
        ? ` onerror="this.onerror=null;this.src='${p.fallbackThumb}';"`
        : '';

      return `
      <article class="${sizeClass} reveal is-visible" data-project-id="${p.id}" tabindex="0" role="button" aria-label="Play ${p.title}">
        <div class="work-media">
          <img src="${p.thumbnail}" alt="${p.title}"${fallbackAttr} />
          <span class="work-aspect-tag">${p.aspect}</span>
          <div class="work-play" aria-hidden="true">
            <span class="work-play-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </span>
          </div>
        </div>
        <div class="work-body">
          <div class="work-meta">
            <span>${p.category}</span>
            <span>${p.year}</span>
          </div>
          <h3 class="work-title">${p.title}</h3>
          <p class="work-summary">${p.summary}</p>
        </div>
      </article>`;
    })
    .join('');

  grid.querySelectorAll('.work-card').forEach((card) => {
    const open = () => openProjectModal(card.dataset.projectId);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function renderScripts() {
  const grid = document.getElementById('scripts-grid');
  if (!grid) return;

  grid.innerHTML = PORTFOLIO.scripts
    .map(
      (sc) => `
      <article class="script-sheet">
        <div class="script-sheet-header">
          <h3>${sc.title}</h3>
          <span class="script-badge">${sc.badge}</span>
        </div>
        ${sc.beats
          .map(
            (b) => `
          <div class="script-beat">
            <strong>${b.label}</strong>
            <div>Visual: ${b.visual}</div>
            <div>Audio: ${b.audio}</div>
          </div>`
          )
          .join('')}
        <span class="script-annotation">${sc.note}</span>
      </article>`
    )
    .join('');
}

function renderResume() {
  const container = document.getElementById('resume-timeline');
  if (container) {
    container.innerHTML = PORTFOLIO.timeline
      .map(
        (t) => `
        <article class="timeline-item reveal">
          <div class="timeline-item-meta">${t.meta}</div>
          <h3>${t.title}</h3>
          <ul class="timeline-bullets">
            ${t.bullets.map((b) => `<li>${b}</li>`).join('')}
          </ul>
        </article>`
      )
      .join('');
  }

  const eduEl = document.getElementById('resume-education');
  if (eduEl && PORTFOLIO.education) {
    eduEl.innerHTML = PORTFOLIO.education
      .map(
        (e) => `
        <div class="edu-item">
          <div class="edu-degree">${e.degree}</div>
          <div class="edu-meta">${e.school} · ${e.period}</div>
        </div>`
      )
      .join('');
  }

  const docLink = document.getElementById('resume-doc-link');
  if (docLink) docLink.href = PORTFOLIO.resumeUrl;

  const driveLink = document.getElementById('resume-drive-link');
  if (driveLink) driveLink.href = PORTFOLIO.portfolioDriveUrl;
}

function renderSocials() {
  const el = document.getElementById('contact-socials');
  if (!el) return;

  el.innerHTML = PORTFOLIO.socials
    .map(
      (s) => `
      <a class="social-row" href="${s.url}" ${s.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>
        <span>${s.label}</span>
        <span>${s.handle} ↗</span>
      </a>`
    )
    .join('');
}

// =========================================================
// Filter Tabs
// =========================================================
function setupFilters() {
  const tabs = document.querySelectorAll('#filter-tabs .filter-tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderProjects(tab.dataset.filter);
    });
  });
}

// =========================================================
// Project Lightbox Modal
// =========================================================
function openProjectModal(id) {
  const project = PORTFOLIO.projects.find((p) => p.id === id);
  const modal = document.getElementById('project-modal');
  if (!project || !modal) return;

  const media = document.getElementById('modal-media');
  if (project.videoUrl) {
    if (
      project.videoUrl.includes('youtube.com') ||
      project.videoUrl.includes('vimeo.com') ||
      project.videoUrl.includes('drive.google.com')
    ) {
      media.innerHTML = `<iframe src="${project.videoUrl}" title="${project.title}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    } else {
      media.innerHTML = `<video src="${project.videoUrl}" controls autoplay playsinline poster="${project.fallbackThumb || project.thumbnail}"></video>`;
    }
  } else {
    media.innerHTML = `<img src="${project.thumbnail}" alt="${project.title}" />`;
  }

  document.getElementById('modal-kicker').textContent = `${project.category} · ${project.aspect} · ${project.year}`;
  document.getElementById('modal-title').textContent = project.title;
  const extLink = project.externalUrl
    ? `<span><a href="${project.externalUrl}" target="_blank" rel="noopener noreferrer" style="color: var(--graphite); font-weight: 600; text-decoration: none; border-bottom: 1.5px solid var(--pencil-yellow);">Open in Drive ↗</a></span>`
    : '';
  document.getElementById('modal-details').innerHTML = `
    <span><strong>Role:</strong> ${project.role}</span>
    <span><strong>Tools:</strong> ${project.tools}</span>
    ${extLink}
  `;
  document.getElementById('modal-summary').textContent = project.summary;
  document.getElementById('modal-note').textContent = `Director's note: "${project.note}"`;

  modal.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

function setupModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');
  if (!modal || !closeBtn) return;

  const close = () => {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    const media = document.getElementById('modal-media');
    if (media) media.innerHTML = '';
  };

  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
  });
}

// =========================================================
// Interactive Eraser Reveal (scroll-driven + manual slider!)
// =========================================================
function setupEraserReveal() {
  const stage = document.getElementById('eraser-stage');
  const slider = document.getElementById('eraser-slider');
  const label = document.getElementById('eraser-pct-label');
  if (!stage || !slider || !label) return;

  let userScrubbed = false;

  const applyPct = (pct) => {
    const clamped = Math.max(0, Math.min(100, Math.round(pct)));
    stage.style.setProperty('--erase-pct', `${clamped}%`);
    slider.value = String(clamped);
    label.textContent = clamped >= 98 ? 'Final script revealed ✓' : `${clamped}% erased`;
  };

  slider.addEventListener('input', () => {
    userScrubbed = true;
    applyPct(Number(slider.value));
  });

  const onScroll = () => {
    if (userScrubbed) return;
    const rect = stage.getBoundingClientRect();
    const vh = window.innerHeight;
    // Start erasing as stage enters middle of viewport; finish erasing cleanly before it leaves
    const progress = (vh * 0.85 - rect.top) / (vh * 0.65);
    applyPct(progress * 100);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// =========================================================
// Scroll Progress Bar, Reveal Observer, Nav & Contact Form
// =========================================================
function setupScrollChrome() {
  const fill = document.getElementById('scroll-progress');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('main section[id]');

  const onScroll = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
    if (fill) fill.style.width = `${pct}%`;

    let current = '';
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 180) {
        current = sec.id;
      }
    });
    navLinks.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal observer
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

function setupMobileNav() {
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  links.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      links.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function setupContact() {
  const copyBtn = document.getElementById('copy-email-btn');
  const status = document.getElementById('form-status');
  const form = document.getElementById('contact-form');

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(PORTFOLIO.email);
        copyBtn.textContent = `Copied ${PORTFOLIO.email} ✓`;
        setTimeout(() => {
          copyBtn.textContent = 'Copy Email Address';
        }, 2200);
      } catch {
        copyBtn.textContent = PORTFOLIO.email;
      }
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('c-name').value.trim();
      const email = document.getElementById('c-email').value.trim();
      const scope = document.getElementById('c-scope').value;
      const msg = document.getElementById('c-message').value.trim();

      const subject = encodeURIComponent(`[paras.saydie.in] ${scope} inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nProject Type: ${scope}\n\n${msg}`);
      window.location.href = `mailto:${PORTFOLIO.email}?subject=${subject}&body=${body}`;

      if (status) {
        status.textContent = 'Opening your email client with the draft ready ✓';
      }
      form.reset();
    });
  }
}

// Boot
renderSkills();
renderProjects(document.body.dataset.page === 'archive' ? 'All' : 'Featured');
renderScripts();
renderResume();
renderSocials();
setupFilters();
setupModal();
setupEraserReveal();
setupScrollChrome();
setupMobileNav();
setupContact();

const yearEl = document.getElementById('footer-year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
