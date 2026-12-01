// keeping plain deferred scripts instead of ES modules so index.html also works directly over file://
document.addEventListener('DOMContentLoaded', () => {
  const toastEl = document.getElementById('toast');
  let toastTimer;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  document.querySelectorAll('[data-resume-download]').forEach((link) => {
    link.setAttribute('href', SITE_CONFIG.resumePath);
    link.setAttribute('download', SITE_CONFIG.resumeFilename);
  });

  if (SITE_CONFIG.githubUrl) {
    const ghLabel = document.getElementById('github-display-label');
    if (ghLabel) {
      ghLabel.textContent = SITE_CONFIG.githubUrl.replace(/^https?:\/\//, '');
      if (ghLabel.tagName === 'A') ghLabel.href = SITE_CONFIG.githubUrl;
    }
  }

  document.querySelectorAll('[data-github-trigger]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (SITE_CONFIG.githubUrl) {
        window.open(SITE_CONFIG.githubUrl, '_blank', 'noopener,noreferrer');
      } else {
        showToast('ADD YOUR GITHUB URL IN js/portfolio-data.js');
      }
    });
  });

  function renderPlaceholderMarkup(code, title, note) {
    return `
      <div class="project-placeholder">
        <div class="placeholder-top">
          <span>${escapeHtml(code)}</span>
          <span class="placeholder-badge">PLACEHOLDER</span>
        </div>
        <div class="placeholder-center">
          <div class="placeholder-title">${escapeHtml(title)}</div>
          <div class="placeholder-note">${escapeHtml(note)}</div>
        </div>
        <div class="placeholder-top" style="color: var(--ink-muted);">
          <span>IMAGE SLOT</span>
          <span>16 : 10</span>
        </div>
      </div>
    `;
  }

  function renderProjectLinkButtons(project) {
    const links = [];
    if (project.links.github) {
      links.push(`<a href="${escapeHtml(project.links.github)}" target="_blank" rel="noopener noreferrer" class="btn project-link-pill">GitHub &nearr;</a>`);
    }
    if (project.links.live) {
      links.push(`<a href="${escapeHtml(project.links.live)}" target="_blank" rel="noopener noreferrer" class="btn project-link-pill">Live Demo &nearr;</a>`);
    }
    return links.join('');
  }

  const projectsGridEl = document.getElementById('projects-grid');
  const filterStatusEl = document.getElementById('filter-status');
  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  let filterTimer = 0;

  function renderProjects(filter = 'all', announce = false, animate = false) {
    if (!projectsGridEl) return;
    const filtered = filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

    projectsGridEl.innerHTML = filtered.map((p, idx) => {
      const mediaMarkup = p.thumbType === 'image'
        ? `<img src="${escapeHtml(p.thumbSrc)}" alt="${escapeHtml(p.title)}" width="${p.thumbWidth || 640}" height="${p.thumbHeight || 400}" loading="lazy" decoding="async" />`
        : renderPlaceholderMarkup(p.placeholderCode, p.placeholderTitle, p.placeholderNote);
      const linkButtons = renderProjectLinkButtons(p);
      const cardClass = animate ? 'project-card project-card--entering w-100' : 'project-card w-100';
      const staggerStyle = animate ? ` style="--stagger: ${idx}"` : '';

      return `
        <div class="col-12 col-md-6 d-flex">
          <article class="${cardClass}" data-project-id="${p.id}"${staggerStyle}>
            <div class="project-media">${mediaMarkup}</div>
            <div class="project-body">
              <div class="project-meta-row">
                <span class="project-num-date">${p.index} &middot; ${escapeHtml(p.date)}</span>
                <span class="badge project-cat-tag">${escapeHtml(p.category)}</span>
              </div>
              <div class="project-highlight">${escapeHtml(p.highlight)}</div>
              <h3 class="project-title">${escapeHtml(p.title)}</h3>
              <div class="project-role">${escapeHtml(p.role)}</div>
              <p class="project-summary">${escapeHtml(p.summary)}</p>
              <div class="project-stack-line">${p.stack.map(escapeHtml).join(' &middot; ')}</div>
            </div>
            <div class="project-footer">
              <button type="button" class="btn project-open-btn" data-open-case="${p.id}">
                <span>View Details</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
              ${linkButtons ? `<div class="project-links-pair">${linkButtons}</div>` : ''}
            </div>
          </article>
        </div>
      `;
    }).join('');

    if (announce && filterStatusEl) {
      filterStatusEl.textContent = `Showing ${filtered.length} of ${PROJECTS.length} projects.`;
    }
  }

  document.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.getAttribute('aria-pressed') === 'true') return;
      document.querySelectorAll('[data-filter]').forEach((item) => {
        item.setAttribute('aria-pressed', String(item === btn));
      });

      const nextFilter = btn.dataset.filter;
      clearTimeout(filterTimer);

      if (!projectsGridEl || prefersReducedMotion?.matches) {
        renderProjects(nextFilter, true, false);
        return;
      }

      projectsGridEl.classList.add('is-filtering');
      filterTimer = setTimeout(() => {
        renderProjects(nextFilter, true, true);
        requestAnimationFrame(() => {
          projectsGridEl.classList.remove('is-filtering');
        });
      }, 125);
    });
  });

  projectsGridEl?.addEventListener('click', (event) => {
    const openBtn = event.target.closest('[data-open-case]');
    if (openBtn) {
      openCaseModal(openBtn.dataset.openCase);
      return;
    }

    if (window.getSelection()?.toString()) return;
    if (event.target.closest('a, button')) return;
    const card = event.target.closest('.project-card');
    if (card) openCaseModal(card.dataset.projectId);
  });

  renderProjects('all');

  // Probe transition: display allow-discrete because browsers without full top-layer support need data-closing wait
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return Boolean(window.CSS?.supports?.('overlay', 'auto')) && canTransitionDisplay();
  }

  async function closeDialog(dialog) {
    if (!dialog || !dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => setTimeout(resolve, 250))
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }
    dialog.close();
  }

  function setupDialog(dialog) {
    if (!dialog) return;
    dialog.addEventListener('cancel', (event) => {
      if (event.cancelable) {
        event.preventDefault();
        closeDialog(dialog);
      }
    });

    // Backdrop click fallback for browsers that don't support closedby="any" yet
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e)) closeDialog(dialog);
      });
    }
  }

  const mobileDrawer = document.getElementById('mobile-drawer');
  const menuOpenBtn = document.getElementById('menu-open-btn');
  const menuCloseBtn = document.getElementById('menu-close-btn');

  setupDialog(mobileDrawer);

  menuOpenBtn?.addEventListener('click', () => {
    mobileDrawer.removeAttribute('data-closing');
    mobileDrawer.showModal();
    menuOpenBtn.setAttribute('aria-expanded', 'true');
  });

  menuCloseBtn?.addEventListener('click', () => closeDialog(mobileDrawer));
  mobileDrawer?.addEventListener('close', () => {
    menuOpenBtn?.setAttribute('aria-expanded', 'false');
  });

  mobileDrawer?.querySelectorAll('.mobile-nav-link, [data-github-trigger], [data-resume-preview]').forEach((el) => {
    el.addEventListener('click', () => closeDialog(mobileDrawer));
  });

  const resumeModal = document.getElementById('resume-modal');
  const resumeFrame = document.getElementById('resume-frame');

  setupDialog(resumeModal);

  document.querySelectorAll('[data-resume-preview]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (resumeFrame && resumeFrame.getAttribute('src') === 'about:blank') {
        resumeFrame.setAttribute('src', SITE_CONFIG.resumePath);
      }
      resumeModal.removeAttribute('data-closing');
      resumeModal.showModal();
    });
  });

  document.getElementById('resume-close-btn')?.addEventListener('click', () => closeDialog(resumeModal));

  const caseModal = document.getElementById('case-modal');
  const modalKicker = document.getElementById('modal-kicker');
  const modalTitle = document.getElementById('modal-title');
  const modalRole = document.getElementById('modal-role');
  const modalBody = document.getElementById('modal-body');
  const modalCounter = document.getElementById('modal-counter');
  let currentProjectIndex = 0;

  setupDialog(caseModal);

  function renderModalVisual(project, visualIdx = 0, animate = true) {
    const stage = document.getElementById('modal-visual-stage');
    if (!stage) return;
    const v = project.visuals[visualIdx];
    const animClass = animate ? ' class="stage-media-in"' : '';
    if (v.type === 'image') {
      stage.innerHTML = `<img${animClass} src="${escapeHtml(v.src)}" alt="${escapeHtml(v.alt)}" width="${v.width || 640}" height="${v.height || 360}" />`;
    } else if (v.type === 'placeholder') {
      stage.innerHTML = renderPlaceholderMarkup(v.code, v.title, v.note);
    } else {
      stage.innerHTML = v.svg;
    }

    modalBody.querySelectorAll('.visual-tab-btn').forEach((btn, idx) => {
      btn.setAttribute('aria-pressed', String(idx === visualIdx));
    });
  }

  function populateCaseModal(projectId, swapDir = null) {
    const idx = PROJECTS.findIndex((p) => p.id === projectId);
    if (idx === -1) return false;
    currentProjectIndex = idx;
    const p = PROJECTS[idx];

    modalKicker.textContent = `PROJECT ${p.index} // ${p.category.toUpperCase()} · ${p.date}`;
    modalTitle.textContent = p.title;
    modalRole.textContent = p.role;
    modalCounter.textContent = `${p.index} / 0${PROJECTS.length}`;

    const tabsMarkup = p.visuals.length > 1
      ? `<div class="drawer-visual-tabs" role="group" aria-label="Project visuals">
          ${p.visuals.map((v, i) => `
            <button type="button" class="btn visual-tab-btn" aria-pressed="${i === 0}" data-vidx="${i}">
              ${escapeHtml(v.label)}
            </button>
          `).join('')}
        </div>`
      : '';

    const linkButtons = renderProjectLinkButtons(p);

    modalBody.innerHTML = `
      <div class="drawer-visual-box">
        <div class="drawer-visual-stage" id="modal-visual-stage"></div>
        ${tabsMarkup}
      </div>

      ${linkButtons ? `<div class="drawer-links-bar">${linkButtons}</div>` : ''}

      <div class="drawer-section">
        <span class="drawer-section-label">01 / Overview</span>
        <p class="drawer-text">${escapeHtml(p.overview)}</p>
      </div>

      <div class="drawer-section">
        <span class="drawer-section-label">02 / Role &amp; Ownership</span>
        <p class="drawer-text">${escapeHtml(p.ownership)}</p>
      </div>

      <div class="drawer-section">
        <span class="drawer-section-label">03 / Key Features</span>
        <div class="feature-ledger">
          ${p.features.map((f, i) => `
            <div class="feature-ledger-item">
              <span class="feature-ledger-num">0${i + 1}</span>
              <div>
                <div class="feature-ledger-title">${escapeHtml(f.title)}</div>
                <p class="feature-ledger-desc">${escapeHtml(f.desc)}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="drawer-section" style="margin-block-end: 0;">
        <span class="drawer-section-label">04 / Technical Specification</span>
        <table class="table table-borderless stack-spec-table">
          <tbody>
            ${p.specs.map((s) => `
              <tr>
                <th scope="row">${escapeHtml(s.label)}</th>
                <td>${escapeHtml(s.value)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

    renderModalVisual(p, 0, false);
    modalBody.scrollTop = 0;

    if (swapDir && !prefersReducedMotion?.matches) {
      modalBody.classList.remove('is-swapping-prev', 'is-swapping-next');
      void modalBody.offsetWidth;
      modalBody.classList.add(swapDir === 'prev' ? 'is-swapping-prev' : 'is-swapping-next');
    }
    return true;
  }

  function openCaseModal(projectId) {
    if (!populateCaseModal(projectId)) return;
    caseModal.removeAttribute('data-closing');
    if (!caseModal.open) caseModal.showModal();
  }

  modalBody?.addEventListener('click', (event) => {
    const tabBtn = event.target.closest('.visual-tab-btn');
    if (tabBtn) {
      renderModalVisual(PROJECTS[currentProjectIndex], Number(tabBtn.dataset.vidx), true);
    }
  });

  document.getElementById('modal-close-btn')?.addEventListener('click', () => closeDialog(caseModal));
  document.getElementById('modal-prev-btn')?.addEventListener('click', () => {
    const prev = (currentProjectIndex - 1 + PROJECTS.length) % PROJECTS.length;
    populateCaseModal(PROJECTS[prev].id, 'prev');
  });
  document.getElementById('modal-next-btn')?.addEventListener('click', () => {
    const next = (currentProjectIndex + 1) % PROJECTS.length;
    populateCaseModal(PROJECTS[next].id, 'next');
  });

  const galleryGridEl = document.getElementById('gallery-grid');
  if (galleryGridEl) {
    galleryGridEl.innerHTML = GALLERY_ITEMS.map((item, idx) => `
      <div class="col-12 col-md-6 d-flex">
        <figure class="gallery-card w-100">
          <button type="button" class="gallery-trigger" data-gallery-idx="${idx}" aria-label="Enlarge ${item.fig}: ${escapeHtml(item.caption)}">
            <div class="gallery-frame">
              <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.caption)}" width="${item.width}" height="${item.height}" loading="lazy" decoding="async" />
              <span class="gallery-zoom-tag" aria-hidden="true">VIEW &nearr;</span>
            </div>
          </button>
          <figcaption class="gallery-caption">
            <div class="gallery-meta">
              <span>${item.fig}</span>
              <span>${escapeHtml(item.date)}</span>
            </div>
            <p class="gallery-text">${escapeHtml(item.caption)}</p>
          </figcaption>
        </figure>
      </div>
    `).join('');
  }

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxFig = document.getElementById('lightbox-fig');
  const lightboxCaption = document.getElementById('lightbox-caption');
  let currentGalleryIndex = 0;

  setupDialog(lightbox);

  function showGalleryItem(idx) {
    currentGalleryIndex = (idx + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[currentGalleryIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    lightboxFig.textContent = `${item.fig} · ${item.date}`;
    lightboxCaption.textContent = item.caption;
  }

  galleryGridEl?.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-gallery-idx]');
    if (!trigger) return;
    showGalleryItem(Number(trigger.dataset.galleryIdx));
    lightbox.removeAttribute('data-closing');
    lightbox.showModal();
  });

  document.getElementById('lightbox-close-btn')?.addEventListener('click', () => closeDialog(lightbox));
  document.getElementById('lightbox-prev-btn')?.addEventListener('click', () => showGalleryItem(currentGalleryIndex - 1));
  document.getElementById('lightbox-next-btn')?.addEventListener('click', () => showGalleryItem(currentGalleryIndex + 1));

  // Clipboard helper with execCommand fallback when opened over file:// without secure context
  function reportCopy(button, ok, copiedValue) {
    const control = button.closest('.copy-control');
    const status = control?.querySelector('.copy-status');
    delete button.dataset.copied;
    delete button.dataset.failed;
    button.dataset[ok ? 'copied' : 'failed'] = '';
    if (status) status.textContent = ok ? 'Copied' : 'Failed';
    showToast(ok ? `COPIED: ${copiedValue}` : 'COPY FAILED — PLEASE COPY MANUALLY');
    setTimeout(() => {
      delete button.dataset.copied;
      delete button.dataset.failed;
      if (status) status.textContent = '';
    }, 1800);
  }

  function legacyCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;inset-block-start:0;inset-inline-start:0;opacity:0;pointer-events:none';
    document.body.appendChild(ta);
    ta.focus({ preventScroll: true });
    ta.select();
    ta.setSelectionRange(0, text.length);
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    ta.remove();
    return ok;
  }

  async function copyTargetText(button, target) {
    const text = target.textContent.trim();
    if (navigator.clipboard?.writeText && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        reportCopy(button, true, text);
        return;
      } catch {
        // fall through to synchronous execCommand fallback
      }
    }
    reportCopy(button, legacyCopy(text), text);
  }

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-copy-target]');
    if (!button) return;
    const target = document.getElementById(button.dataset.copyTarget);
    if (target) copyTargetText(button, target);
  });

  const heroEl = document.getElementById('hero');
  const heroCanvas = document.getElementById('hero-stars-canvas');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');
  const spySections = document.querySelectorAll('section[id], footer[id]');

  function initHeroStarfield(section, canvas) {
    if (!section || !canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let reduceMotion = Boolean(motionQuery?.matches);

    let width = 0;
    let height = 0;
    let rectLeft = 0;
    let rectTop = 0;
    let dpr = 1;
    let stars = [];
    const pulses = [];
    let meteor = null;
    let nextMeteorAt = 3200;

    const pointer = {
      active: false,
      x: 0,
      y: 0,
      smoothX: 0,
      smoothY: 0,
      strength: 0
    };

    const STAR_COLORS = [
      '255, 255, 255',
      '226, 236, 255',
      '164, 194, 252'
    ];

    function seedStars() {
      const targetCount = Math.min(120, Math.max(65, Math.round((width * height) / 7600)));
      stars = Array.from({ length: targetCount }, () => {
        const depth = 0.25 + Math.random() * 0.85;
        const size = depth > 0.92 ? 1.85 : depth > 0.58 ? 1.25 : 0.8;
        const angle = -0.35 + (Math.random() - 0.5) * 0.45;
        const speed = 0.08 + depth * 0.22;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          ox: 0,
          oy: 0,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.03,
          depth,
          size,
          baseAlpha: 0.28 + Math.random() * 0.52,
          twinkleSpeed: 0.0012 + Math.random() * 0.0022,
          twinklePhase: Math.random() * Math.PI * 2,
          color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
          isHeroStar: depth > 0.95 && Math.random() > 0.55
        };
      });
    }

    // Cache bounds on scroll/resize so pointermove never forces layout reads
    function updateBounds() {
      const rect = section.getBoundingClientRect();
      rectLeft = rect.left;
      rectTop = rect.top;
      return rect;
    }

    function resizeCanvas() {
      const rect = updateBounds();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedStars();
      if (!pointer.active) {
        pointer.x = width * 0.5;
        pointer.y = height * 0.45;
        pointer.smoothX = pointer.x;
        pointer.smoothY = pointer.y;
      }
      renderFrame(performance.now(), 16);
    }

    function spawnMeteor() {
      const startX = width * (0.15 + Math.random() * 0.65);
      const startY = height * (0.04 + Math.random() * 0.28);
      meteor = {
        x: startX,
        y: startY,
        vx: 7.5 + Math.random() * 3.5,
        vy: 3.1 + Math.random() * 1.4,
        len: 75 + Math.random() * 45,
        life: 0,
        maxLife: 42
      };
    }

    function renderFrame(now, dtScale) {
      ctx.clearRect(0, 0, width, height);

      pointer.smoothX += (pointer.x - pointer.smoothX) * 0.09;
      pointer.smoothY += (pointer.y - pointer.smoothY) * 0.09;
      pointer.strength += ((pointer.active ? 1 : 0) - pointer.strength) * 0.08;

      const parallaxX = ((pointer.smoothX / (width || 1)) - 0.5) * -18 * pointer.strength;
      const parallaxY = ((pointer.smoothY / (height || 1)) - 0.5) * -14 * pointer.strength;

      if (pointer.strength > 0.02) {
        const glowRadius = 190;
        const glow = ctx.createRadialGradient(
          pointer.smoothX,
          pointer.smoothY,
          0,
          pointer.smoothX,
          pointer.smoothY,
          glowRadius
        );
        glow.addColorStop(0, `rgba(38, 92, 232, ${0.14 * pointer.strength})`);
        glow.addColorStop(0.55, `rgba(18, 56, 160, ${0.06 * pointer.strength})`);
        glow.addColorStop(1, 'rgba(3, 9, 26, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(
          pointer.smoothX - glowRadius,
          pointer.smoothY - glowRadius,
          glowRadius * 2,
          glowRadius * 2
        );
      }

      const nearCursor = [];
      const linkDist = 148;
      const linkDistSq = linkDist * linkDist;

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        if (!reduceMotion) {
          s.x += s.vx * dtScale;
          s.y += s.vy * dtScale;
          s.ox *= 0.92;
          s.oy *= 0.92;

          if (s.x < -12) s.x = width + 12;
          else if (s.x > width + 12) s.x = -12;
          if (s.y < -12) s.y = height + 12;
          else if (s.y > height + 12) s.y = -12;
        }

        const drawX = s.x + parallaxX * s.depth + s.ox;
        const drawY = s.y + parallaxY * s.depth + s.oy;
        const twinkle = 0.65 + 0.35 * Math.sin(now * s.twinkleSpeed + s.twinklePhase);
        let alpha = s.baseAlpha * twinkle;

        if (pointer.strength > 0.02) {
          const dx = drawX - pointer.smoothX;
          const dy = drawY - pointer.smoothY;
          const dSq = dx * dx + dy * dy;
          if (dSq < linkDistSq) {
            const dist = Math.sqrt(dSq);
            const closeness = 1 - dist / linkDist;
            alpha = Math.min(1, alpha + closeness * 0.45 * pointer.strength);
            nearCursor.push({ x: drawX, y: drawY, closeness });
          }
        }

        if (s.isHeroStar) {
          ctx.fillStyle = `rgba(${s.color}, ${alpha * 0.16})`;
          ctx.beginPath();
          ctx.arc(drawX, drawY, s.size * 3.1, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${s.color}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(drawX, drawY, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (pointer.strength > 0.02 && nearCursor.length > 0) {
        ctx.lineWidth = 0.8;
        const cap = Math.min(nearCursor.length, 14);
        for (let i = 0; i < cap; i += 1) {
          const a = nearCursor[i];
          ctx.strokeStyle = `rgba(147, 186, 255, ${a.closeness * 0.24 * pointer.strength})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.smoothX, pointer.smoothY);
          ctx.stroke();

          for (let j = i + 1; j < cap; j += 1) {
            const b = nearCursor[j];
            const ndx = a.x - b.x;
            const ndy = a.y - b.y;
            if (ndx * ndx + ndy * ndy < 8800) {
              ctx.strokeStyle = `rgba(147, 186, 255, ${Math.min(a.closeness, b.closeness) * 0.22 * pointer.strength})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }

      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const p = pulses[i];
        p.radius += p.speed * dtScale;
        p.alpha *= 0.94;
        if (p.alpha < 0.015 || p.radius > p.maxRadius) {
          pulses.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(147, 186, 255, ${p.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (!reduceMotion) {
        if (!meteor && now >= nextMeteorAt) {
          spawnMeteor();
        }
        if (meteor) {
          meteor.x += meteor.vx * dtScale;
          meteor.y += meteor.vy * dtScale;
          meteor.life += dtScale;
          const progress = meteor.life / meteor.maxLife;
          const fade = Math.sin(progress * Math.PI);
          const mag = Math.hypot(meteor.vx, meteor.vy) || 1;
          const tailX = meteor.x - (meteor.vx / mag) * meteor.len;
          const tailY = meteor.y - (meteor.vy / mag) * meteor.len;

          const grad = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
          grad.addColorStop(0, `rgba(255, 255, 255, ${0.82 * fade})`);
          grad.addColorStop(1, 'rgba(130, 178, 255, 0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(meteor.x, meteor.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          if (meteor.life >= meteor.maxLife) {
            meteor = null;
            nextMeteorAt = now + 4500 + Math.random() * 4500;
          }
        }
      }
    }

    let rafId = 0;
    let isVisible = true;
    let lastTime = performance.now();

    function loop(now) {
      if (reduceMotion || !isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      const dtScale = Math.min(2.4, Math.max(0.4, (now - lastTime) / 16.67));
      lastTime = now;
      renderFrame(now, dtScale);
      rafId = requestAnimationFrame(loop);
    }

    function startLoop() {
      if (reduceMotion || !isVisible || document.hidden || rafId) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(loop);
    }

    function stopLoop() {
      if (!rafId) return;
      cancelAnimationFrame(rafId);
      rafId = 0;
    }

    section.addEventListener('pointerenter', () => {
      updateBounds();
    }, { passive: true });

    section.addEventListener('pointermove', (event) => {
      pointer.x = event.clientX - rectLeft;
      pointer.y = event.clientY - rectTop;
      pointer.active = true;
    }, { passive: true });

    section.addEventListener('pointerleave', () => {
      pointer.active = false;
    }, { passive: true });

    section.addEventListener('pointerdown', (event) => {
      if (reduceMotion || event.target.closest('a, button')) return;
      updateBounds();
      const cx = event.clientX - rectLeft;
      const cy = event.clientY - rectTop;
      pulses.push({ x: cx, y: cy, radius: 6, maxRadius: 170, speed: 4.5, alpha: 0.45 });

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        const dx = s.x - cx;
        const dy = s.y - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > 4 && dist < 165) {
          const push = (1 - dist / 165) * 10;
          s.ox += (dx / dist) * push;
          s.oy += (dy / dist) * push;
        }
      }
    }, { passive: true });

    window.addEventListener('scroll', updateBounds, { passive: true });

    if ('ResizeObserver' in window) {
      let resizeTimer = 0;
      const ro = new ResizeObserver(() => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resizeCanvas, 90);
      });
      ro.observe(section);
    } else {
      window.addEventListener('resize', resizeCanvas, { passive: true });
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopLoop();
      else startLoop();
    });

    motionQuery?.addEventListener?.('change', (e) => {
      reduceMotion = e.matches;
      if (reduceMotion) {
        stopLoop();
        renderFrame(performance.now(), 16);
      } else {
        startLoop();
      }
    });

    resizeCanvas();
    startLoop();

    return {
      setVisible(next) {
        isVisible = next;
        if (isVisible) startLoop();
        else stopLoop();
      }
    };
  }

  const starfieldController = initHeroStarfield(heroEl, heroCanvas);

  function initScrollReveal() {
    if (!('IntersectionObserver' in window) || prefersReducedMotion?.matches) return;

    const groups = [
      { els: document.querySelectorAll('.section-header-row, .contact-header, .colophon'), staggerMs: 0 },
      { els: document.querySelectorAll('#projects-grid > .col-12'), staggerMs: 70, mod: 2 },
      { els: document.querySelectorAll('.about-card, .strengths-grid > .col-12'), staggerMs: 65, mod: 3 },
      { els: document.querySelectorAll('.spec-grid > .col-12'), staggerMs: 65, mod: 4 },
      { els: document.querySelectorAll('.credentials-grid > .col-12'), staggerMs: 80, mod: 2 },
      { els: document.querySelectorAll('#gallery-grid > .col-12'), staggerMs: 70, mod: 2 },
      { els: document.querySelectorAll('.contact-cards-grid > .col-12'), staggerMs: 65, mod: 2 }
    ];

    const targets = [];
    groups.forEach(({ els, staggerMs, mod }) => {
      els.forEach((el, idx) => {
        el.classList.add('reveal-item');
        if (staggerMs && mod) {
          el.style.setProperty('--reveal-delay', `${(idx % mod) * staggerMs}ms`);
        }
        targets.push(el);
      });
    });

    if (!targets.length) return;
    document.documentElement.classList.add('has-reveal');

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
          entry.target.classList.add('is-revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -36px 0px', threshold: 0.04 });

    targets.forEach((el) => revealObserver.observe(el));

    prefersReducedMotion?.addEventListener?.('change', (e) => {
      if (e.matches) {
        revealObserver.disconnect();
        document.documentElement.classList.remove('has-reveal');
      }
    });
  }

  initScrollReveal();

  if ('IntersectionObserver' in window) {
    if (heroEl && starfieldController) {
      const heroObserver = new IntersectionObserver((entries) => {
        const entry = entries[0];
        if (entry) starfieldController.setVisible(entry.isIntersecting);
      }, { threshold: 0.02 });
      heroObserver.observe(heroEl);
    }

    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { rootMargin: '-32% 0px -56% 0px' });

    spySections.forEach((sec) => spyObserver.observe(sec));
  }
});
