/**
 * Padma — Portfolio Interactive Behavior
 * Handles: Case study slide-over drawer, field notes modal,
 * skill domain filtering, experience accordions, scroll-spy nav,
 * reading progress indicator, and accessible inquiry preparation.
 */

(function () {
  'use strict';

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // DOM References
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('reading-progress');
  const navToggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'));
  const printBtn = document.getElementById('btn-print-resume');

  const skillsLedger = document.getElementById('skills-ledger');
  const filterTabs = Array.from(document.querySelectorAll('[data-skill-filter]'));

  const notesList = document.getElementById('notes-list');

  const overlay = document.getElementById('overlay');
  const drawer = document.getElementById('case-drawer');
  const drawerKicker = document.getElementById('drawer-kicker');
  const drawerBody = document.getElementById('drawer-body');
  const drawerClose = document.getElementById('drawer-close');

  const modal = document.getElementById('note-modal');
  const modalKicker = document.getElementById('modal-kicker');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  const contactForm = document.getElementById('contact-form');
  const contactFeedback = document.getElementById('contact-feedback');
  const contactLinksContainer = document.getElementById('contact-links');
  const credentialsStrip = document.getElementById('credentials-strip');
  const footerYear = document.getElementById('footer-year');

  let lastFocusedElement = null;

  // =========================================================================
  // 1. Dynamic Hydration for Optional Profile Fields (Email, LinkedIn, Education)
  // =========================================================================
  function hydrateOptionalProfileFields() {
    const { email, linkedinUrl, education } = data.profile;

    if (email && contactLinksContainer && !document.getElementById('link-email')) {
      const emailRow = document.createElement('a');
      emailRow.className = 'contact-link-row';
      emailRow.href = `mailto:${email}`;
      emailRow.id = 'link-email';
      emailRow.innerHTML = `
        <span class="contact-link-row__label">Email</span>
        <span class="contact-link-row__value">${escapeHtml(email)} &nearr;</span>
      `;
      contactLinksContainer.prepend(emailRow);
    }

    if (linkedinUrl && contactLinksContainer && !document.getElementById('link-linkedin')) {
      const liRow = document.createElement('a');
      liRow.className = 'contact-link-row';
      liRow.href = linkedinUrl;
      liRow.target = '_blank';
      liRow.rel = 'noopener noreferrer';
      liRow.id = 'link-linkedin';
      liRow.innerHTML = `
        <span class="contact-link-row__label">LinkedIn</span>
        <span class="contact-link-row__value">Connect on LinkedIn &nearr;</span>
      `;
      contactLinksContainer.appendChild(liRow);
    }

    if (education && credentialsStrip) {
      const eduBlock = document.createElement('div');
      eduBlock.className = 'credential-block';
      eduBlock.innerHTML = `
        <div class="credential-block__label">Education</div>
        <h3 class="credential-block__title">${escapeHtml(education.degree)}</h3>
        <p class="credential-block__sub">${escapeHtml(education.institution)}${education.period ? ` · ${escapeHtml(education.period)}` : ''}</p>
      `;
      credentialsStrip.appendChild(eduBlock);
    }

    if (footerYear) {
      footerYear.textContent = String(new Date().getFullYear());
    }
  }

  // =========================================================================
  // 2. Skills & Capabilities Matrix Filtering
  // =========================================================================
  function renderSkills(filter) {
    if (!skillsLedger) return;
    const filtered =
      filter === 'all'
        ? data.skills
        : data.skills.filter((item) => item.category === filter);

    skillsLedger.innerHTML = filtered
      .map(
        (skill) => `
          <article class="skill-entry">
            <div class="skill-entry__top">
              <h3 class="skill-entry__name">${escapeHtml(skill.name)}</h3>
              <span class="skill-entry__category">${escapeHtml(skill.categoryLabel)}</span>
            </div>
            <p class="skill-entry__desc">${escapeHtml(skill.description)}</p>
          </article>
        `
      )
      .join('');
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.getAttribute('data-skill-filter') || 'all';
      filterTabs.forEach((t) => {
        const isCurrent = t === tab;
        t.classList.toggle('is-active', isCurrent);
        t.setAttribute('aria-selected', String(isCurrent));
      });
      renderSkills(filter);
    });
  });

  // =========================================================================
  // 3. Field Notes List & Reader Modal
  // =========================================================================
  function renderFieldNotes() {
    if (!notesList) return;
    notesList.innerHTML = data.fieldNotes
      .map(
        (note) => `
          <button
            class="note-row"
            type="button"
            id="open-${escapeHtml(note.id)}"
            data-note-id="${escapeHtml(note.id)}"
          >
            <div class="note-row__meta">
              <div>${escapeHtml(note.date)}</div>
              <div>${escapeHtml(note.readTime)}</div>
            </div>
            <div>
              <h3 class="note-row__title">${escapeHtml(note.title)}</h3>
              <p class="note-row__excerpt">${escapeHtml(note.excerpt)}</p>
            </div>
            <span class="note-row__cta">Read Note &rarr;</span>
          </button>
        `
      )
      .join('');

    notesList.querySelectorAll('[data-note-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-note-id');
        openNoteModal(id);
      });
    });
  }

  function openNoteModal(noteId) {
    const note = data.fieldNotes.find((n) => n.id === noteId);
    if (!note || !modal) return;

    lastFocusedElement = document.activeElement;
    modalKicker.textContent = `${note.topic} · ${note.readTime}`;
    modalBody.innerHTML = `
      <h2 class="drawer__title" id="modal-title">${escapeHtml(note.title)}</h2>
      <div class="modal__prose">
        ${note.body.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
        ${note.snippet ? `<pre><code>${escapeHtml(note.snippet)}</code></pre>` : ''}
      </div>
    `;

    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  // =========================================================================
  // 4. Case Study Slide-Over Drawer
  // =========================================================================
  function openCaseDrawer(caseId) {
    const item = data.caseStudies.find((c) => c.id === caseId);
    if (!item || !drawer) return;

    lastFocusedElement = document.activeElement;
    drawerKicker.textContent = `Project ${item.index} · ${item.client}`;

    const pipelineHtml = item.pipeline
      .map(
        (stage) => `
          <div class="pipeline-stage">
            <div class="pipeline-stage__step">${escapeHtml(stage.step)}</div>
            <div class="pipeline-stage__label">${escapeHtml(stage.label)}</div>
          </div>
        `
      )
      .join('');

    const tagsHtml = item.tags
      .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
      .join('');

    const contributionsHtml = item.contributions
      .map((point) => `<li>${escapeHtml(point)}</li>`)
      .join('');

    drawerBody.innerHTML = `
      <h2 class="drawer__title" id="drawer-title">${escapeHtml(item.title)}</h2>
      <p style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--ink-muted); margin: 0 0 1.25rem;">
        Project Period: ${escapeHtml(item.period)}
      </p>
      <div class="drawer__media">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt)}">
      </div>

      <h3 class="drawer__section-title">Project Overview</h3>
      <p style="margin: 0; color: var(--ink-secondary);">${escapeHtml(item.context)}</p>

      <h3 class="drawer__section-title">Workflow Steps</h3>
      <div class="pipeline-flow">${pipelineHtml}</div>

      <h3 class="drawer__section-title">Key Responsibilities</h3>
      <ul class="editorial-list">${contributionsHtml}</ul>

      <h3 class="drawer__section-title">Tools Used</h3>
      <div class="tag-row" style="margin-bottom: 0;">${tagsHtml}</div>
    `;

    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    drawerClose.focus();
  }

  function closeOverlays() {
    if (drawer.classList.contains('is-open')) {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
    }
    if (modal.classList.contains('is-open')) {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    }
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll('[data-case-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openCaseDrawer(btn.getAttribute('data-case-id'));
    });
  });

  if (drawerClose) drawerClose.addEventListener('click', closeOverlays);
  if (modalClose) modalClose.addEventListener('click', closeOverlays);
  if (overlay) overlay.addEventListener('click', closeOverlays);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
      closeOverlays();
    }
  });

  // =========================================================================
  // 5. Experience Responsibility Accordions
  // =========================================================================
  document.querySelectorAll('[data-timeline-toggle]').forEach((btn) => {
    const controlsId = btn.getAttribute('aria-controls');
    const panel = controlsId ? document.getElementById(controlsId) : null;
    if (!panel) return;

    const itemCount = panel.querySelectorAll('li').length;

    btn.addEventListener('click', () => {
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      const nextState = !isExpanded;
      btn.setAttribute('aria-expanded', String(nextState));
      panel.hidden = !nextState;
      btn.textContent = nextState
        ? 'Hide Responsibilities'
        : `Show ${itemCount} Responsibilities`;
    });
  });

  // =========================================================================
  // 6. Navigation, Mobile Drawer, Print Resume & Scroll Progress
  // =========================================================================
  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  function updateScrollUI() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;

    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }
    if (header) {
      header.classList.toggle('is-scrolled', scrollTop > 16);
    }

    // Active section scroll-spy
    const sections = navLinks
      .map((link) => {
        const target = document.querySelector(link.getAttribute('href'));
        return target ? { link, target } : null;
      })
      .filter(Boolean);

    let activeLink = sections[0]?.link;
    const offset = 150;
    for (const item of sections) {
      if (item.target.getBoundingClientRect().top <= offset) {
        activeLink = item.link;
      }
    }

    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link === activeLink);
    });
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  // =========================================================================
  // 7. Progressive Scroll Reveal
  // =========================================================================
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  // =========================================================================
  // 8. Contact Inquiry Form (Honest Client-Side Preparation + Clipboard / Mailto)
  // =========================================================================
  if (contactForm && contactFeedback) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = contactForm.elements.name.value.trim();
      const email = contactForm.elements.email.value.trim();
      const message = contactForm.elements.message.value.trim();

      contactFeedback.classList.remove('form-feedback--error');

      if (!name || !email || !message) {
        contactFeedback.textContent = 'Please complete your name, email, and message.';
        contactFeedback.classList.add('form-feedback--error');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        contactFeedback.textContent = 'Please enter a valid email address.';
        contactFeedback.classList.add('form-feedback--error');
        return;
      }

      const formattedNote = `From: ${name} <${email}>\n\n${message}`;

      if (data.profile.email) {
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(formattedNote);
        window.location.href = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;
        contactFeedback.textContent = 'Opening your email client with your prepared message.';
        return;
      }

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(formattedNote);
          contactFeedback.textContent =
            'Inquiry formatted and copied to your clipboard—ready to send via email or GitHub.';
        } else {
          contactFeedback.textContent =
            'Message validated! Add your email in js/data.js to enable one-click email launch.';
        }
        contactForm.reset();
      } catch {
        contactFeedback.textContent =
          'Message validated! Reach out directly via GitHub @padmaSpace.';
      }
    });
  }

  // =========================================================================
  // Utility
  // =========================================================================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Initialize dynamic sections
  hydrateOptionalProfileFields();
  renderSkills('all');
  renderFieldNotes();
})();
