/**
 * SyLogic Corporate Website — Interactive Controller
 * Handles zero-overlap tab views, hash deep-linking, portfolio rendering,
 * dual-tab product modals, Tsaro video fallback, and deployment/contact forms.
 */

(function () {
  'use strict';

  const VALID_VIEWS = [
    'home',
    'portfolio',
    'request',
    'about',
    'contact',
    'privacy',
    'terms',
    'support'
  ];

  let activeModalAppId = null;
  let currentPortfolioFilter = 'all';

  // ---------------------------------------------------------------------------
  // 1. Initialization
  // ---------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    renderHomeConsole();
    renderHomeEcosystemGrid();
    renderPortfolioGrid('all');
    renderPrivacyAppSections();
    renderSupportHelpdeskCards();
    initMobileMenu();
    initForms();
    initVideoFallbackHandlers();
    initModalKeyboardAndBackdrop();

    // Resolve initial view from URL hash
    handleHashNavigation();
    window.addEventListener('hashchange', handleHashNavigation);
  });

  // ---------------------------------------------------------------------------
  // 2. Zero-Overlap Tab & View Navigation
  // ---------------------------------------------------------------------------
  function navigateTo(viewName, options = {}) {
    const targetView = VALID_VIEWS.includes(viewName) ? viewName : 'home';

    // Hide all views and reveal only the active view (zero overlap)
    document.querySelectorAll('.page-view').forEach((section) => {
      section.classList.remove('active');
    });

    const activeSection = document.getElementById(`view-${targetView}`);
    if (activeSection) {
      activeSection.classList.add('active');
    }

    // Highlight active primary nav tab
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      if (btn.getAttribute('data-nav') === targetView) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Pause Tsaro portfolio video when leaving portfolio view
    if (targetView !== 'portfolio') {
      const portfolioVideo = document.getElementById('portfolio-tsaro-video');
      if (portfolioVideo && !portfolioVideo.paused) {
        portfolioVideo.pause();
      }
    }

    // Close mobile menu if open
    closeMobileMenu();

    // Update URL hash cleanly without jumping unexpectedly
    if (!options.skipHashUpdate) {
      const desiredHash = options.anchor ? `#${options.anchor}` : `#${targetView}`;
      if (window.location.hash !== desiredHash) {
        history.replaceState(null, '', desiredHash);
      }
    }

    // Scroll to anchor or cleanly to top
    if (options.anchor) {
      setTimeout(() => scrollToPolicyAnchor(options.anchor), 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleHashNavigation() {
    const rawHash = (window.location.hash || '#home').replace('#', '').trim();
    if (!rawHash) {
      navigateTo('home', { skipHashUpdate: true });
      return;
    }

    if (rawHash.startsWith('privacy-')) {
      navigateTo('privacy', { skipHashUpdate: true, anchor: rawHash });
      return;
    }

    if (VALID_VIEWS.includes(rawHash)) {
      navigateTo(rawHash, { skipHashUpdate: true });
    } else {
      navigateTo('home', { skipHashUpdate: true });
    }
  }

  function openPrivacySection(anchorId) {
    closeAppModal();
    navigateTo('privacy', { anchor: anchorId });
  }

  function scrollToPolicyAnchor(anchorId) {
    const target = document.getElementById(anchorId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function requestSpecificApp(appName) {
    closeAppModal();
    navigateTo('request');
    const select = document.getElementById('req-solution');
    if (select) {
      for (const option of select.options) {
        if (option.value.toLowerCase().includes(appName.toLowerCase())) {
          select.value = option.value;
          break;
        }
      }
    }
    const nameInput = document.getElementById('req-fullname');
    if (nameInput) {
      setTimeout(() => nameInput.focus(), 350);
    }
  }

  // ---------------------------------------------------------------------------
  // 3. Dynamic Renderers (Home, App Portfolio, Privacy Policy, Support Center)
  // ---------------------------------------------------------------------------
  function renderHomeConsole() {
    const container = document.getElementById('home-console-list');
    if (!container || !window.SYLOGIC_APPS) return;

    container.innerHTML = window.SYLOGIC_APPS.map((app) => {
      const statusText = app.internalOnly ? 'Internal MES' : 'Live Cloud';
      const statusBadge = app.internalOnly
        ? 'bg-teal-500/15 text-teal-300 border-teal-500/30'
        : 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30';

      return `
        <button type="button" onclick="openAppModal('${app.id}', 'overview')"
                class="w-full text-left p-3 rounded-xl bg-slate-900/75 hover:bg-slate-900 border border-slate-800 hover:border-cyan-400/40 flex items-center justify-between gap-3 transition group">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-9 h-9 rounded-lg bg-gradient-to-br ${app.accentBg} border ${app.accentBorder} ${app.accentText} flex items-center justify-center shrink-0">
              <i class="fa-solid ${app.icon} text-sm"></i>
            </div>
            <div class="min-w-0">
              <div class="text-sm font-bold text-white group-hover:text-sycyan transition truncate">${app.name}</div>
              <div class="text-[11px] text-slate-400 truncate">${app.tagline}</div>
            </div>
          </div>
          <span class="text-[10px] font-mono-tech px-2 py-0.5 rounded-full border shrink-0 ${statusBadge}">${statusText}</span>
        </button>
      `;
    }).join('');
  }

  function renderHomeEcosystemGrid() {
    const grid = document.getElementById('home-ecosystem-grid');
    if (!grid || !window.SYLOGIC_APPS) return;

    grid.innerHTML = window.SYLOGIC_APPS.map((app) => `
      <div class="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-3 mb-4">
            <div class="w-11 h-11 rounded-xl bg-gradient-to-br ${app.accentBg} border ${app.accentBorder} ${app.accentText} flex items-center justify-center">
              <i class="fa-solid ${app.icon} text-lg"></i>
            </div>
            <span class="text-[10px] font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-300">${app.badge}</span>
          </div>
          <h3 class="font-display text-lg font-bold text-white">${app.name}</h3>
          <p class="text-xs font-medium text-cyan-300 mt-0.5 mb-2.5">${app.tagline}</p>
          <p class="text-xs text-slate-400 leading-relaxed mb-5">${app.summary}</p>
        </div>

        <div class="flex items-center justify-between gap-2 pt-4 border-t border-slate-800/80">
          <button type="button" onclick="openAppModal('${app.id}', 'overview')" class="text-xs font-semibold text-sycyan hover:text-cyan-200 inline-flex items-center gap-1.5">
            <span>Details &amp; Policy</span>
            <i class="fa-solid fa-arrow-right text-[10px]"></i>
          </button>
          ${
            app.liveUrl
              ? `<a href="${app.liveUrl}" target="_blank" rel="noopener noreferrer" class="text-xs font-semibold text-slate-300 hover:text-white inline-flex items-center gap-1">
                   <span>Launch</span>
                   <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                 </a>`
              : `<button type="button" onclick="requestSpecificApp('${app.name}')" class="text-xs font-semibold text-teal-300 hover:text-teal-200 inline-flex items-center gap-1">
                   <span>Request Access</span>
                   <i class="fa-solid fa-lock text-[10px]"></i>
                 </button>`
          }
        </div>
      </div>
    `).join('');
  }

  function filterPortfolio(filterKey) {
    currentPortfolioFilter = filterKey;
    document.querySelectorAll('.filter-pill').forEach((pill) => {
      const isMatch = pill.getAttribute('data-filter') === filterKey;
      pill.className = isMatch
        ? 'filter-pill px-3.5 py-2 rounded-xl text-xs font-semibold bg-cyan-500/20 text-cyan-200 border border-cyan-400/40'
        : 'filter-pill px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-cyan-400/40';
    });
    renderPortfolioGrid(filterKey);
  }

  function renderPortfolioGrid(filterKey) {
    const grid = document.getElementById('portfolio-grid');
    if (!grid || !window.SYLOGIC_APPS) return;

    const apps = window.SYLOGIC_APPS.filter((app) => {
      if (filterKey === 'live') return !app.internalOnly;
      if (filterKey === 'internal') return Boolean(app.internalOnly);
      return true;
    });

    grid.innerHTML = apps.map((app) => {
      const checklistHtml = app.features
        .map(
          (feat) => `
          <li class="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-300">
            <i class="fa-solid fa-circle-check ${app.accentText} mt-0.5 text-[11px] shrink-0"></i>
            <span>${feat}</span>
          </li>`
        )
        .join('');

      const famPortalsBadgeHtml =
        app.id === 'fam360' && app.rolePortals
          ? `
            <div class="mb-5 p-3.5 rounded-2xl bg-slate-950/70 border border-indigo-500/20">
              <div class="text-[11px] font-mono-tech uppercase tracking-wider text-indigo-300 mb-2">
                <i class="fa-solid fa-users-gear mr-1"></i> 6 Dedicated Role Portals
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${app.rolePortals
                  .map(
                    (p) =>
                      `<span class="text-[11px] px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">${p.title.replace(/^\d+\.\s*/, '')}</span>`
                  )
                  .join('')}
              </div>
            </div>`
          : '';

      const launchActionHtml = app.liveUrl
        ? `<a href="${app.liveUrl}" target="_blank" rel="noopener noreferrer"
              class="btn-cyan px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2">
             <span>${app.liveButtonLabel}</span>
             <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
           </a>`
        : `<button type="button" onclick="requestSpecificApp('${app.name}')"
                   class="btn-cyan px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2">
             <i class="fa-solid fa-key text-[10px]"></i>
             <span>${app.liveButtonLabel}</span>
           </button>`;

      return `
        <article class="glass-card glass-card-hover rounded-3xl p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <!-- Card Header -->
            <div class="flex items-start justify-between gap-4 mb-4">
              <div class="flex items-center gap-3.5">
                <div class="w-13 h-13 w-12 h-12 rounded-2xl bg-gradient-to-br ${app.accentBg} border ${app.accentBorder} ${app.accentText} flex items-center justify-center shrink-0">
                  <i class="fa-solid ${app.icon} text-xl"></i>
                </div>
                <div>
                  <div class="text-[11px] font-mono-tech uppercase tracking-wider text-slate-400">${app.category}</div>
                  <h3 class="font-display text-xl sm:text-2xl font-bold text-white">${app.name}</h3>
                </div>
              </div>
              <span class="text-[10px] font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-900 border border-slate-700 text-cyan-300 shrink-0">
                ${app.badge}
              </span>
            </div>

            <p class="text-xs sm:text-sm font-semibold text-cyan-200 mb-2">${app.tagline}</p>
            <p class="text-xs sm:text-sm text-slate-400 leading-relaxed mb-5">${app.summary}</p>

            ${famPortalsBadgeHtml}

            <!-- Feature Checklist -->
            <div class="mb-6">
              <div class="text-[11px] font-mono-tech uppercase tracking-wider text-slate-400 mb-2.5">Platform Capabilities</div>
              <ul class="space-y-2">${checklistHtml}</ul>
            </div>
          </div>

          <!-- Card Action Bar -->
          <div class="pt-5 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2.5">
            <div class="flex flex-wrap items-center gap-2">
              ${launchActionHtml}
              <button type="button" onclick="openAppModal('${app.id}', 'overview')"
                      class="btn-ghost-cyan px-3.5 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5">
                <i class="fa-solid fa-circle-info text-[11px]"></i> Overview
              </button>
              <button type="button" onclick="openAppModal('${app.id}', 'policy')"
                      class="px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-slate-900/90 border border-slate-700/80 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200 transition inline-flex items-center gap-1.5">
                <i class="fa-solid fa-shield-halved text-[11px]"></i> Privacy Policy
              </button>
            </div>
            <button type="button" onclick="requestSpecificApp('${app.name}')"
                    class="text-xs font-semibold text-slate-400 hover:text-sycyan transition inline-flex items-center gap-1">
              Deploy <i class="fa-solid fa-arrow-right text-[10px]"></i>
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderPrivacyAppSections() {
    const container = document.getElementById('privacy-app-sections');
    if (!container || !window.SYLOGIC_APPS) return;

    container.innerHTML = window.SYLOGIC_APPS.map((app) => `
      <article id="${app.policyAnchor}" class="glass-card rounded-3xl p-6 sm:p-8 scroll-mt-28">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br ${app.accentBg} border ${app.accentBorder} ${app.accentText} flex items-center justify-center shrink-0">
              <i class="fa-solid ${app.icon}"></i>
            </div>
            <div>
              <h2 class="font-display text-xl sm:text-2xl font-bold text-white">${app.policyTitle}</h2>
              <p class="text-xs text-slate-400">${app.tagline}</p>
            </div>
          </div>
          <button type="button" onclick="openAppModal('${app.id}', 'overview')" class="text-xs font-semibold text-sycyan hover:underline">
            View App Details
          </button>
        </div>
        ${app.policyHtml}
      </article>
    `).join('');
  }

  function renderSupportHelpdeskCards() {
    const grid = document.getElementById('support-helpdesk-grid');
    if (!grid || !window.SYLOGIC_APPS) return;

    grid.innerHTML = window.SYLOGIC_APPS.map((app) => `
      <div class="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-3 mb-4">
            <div class="w-11 h-11 rounded-xl bg-gradient-to-br ${app.accentBg} border ${app.accentBorder} ${app.accentText} flex items-center justify-center">
              <i class="fa-solid ${app.icon} text-lg"></i>
            </div>
            <span class="text-[10px] font-mono-tech px-2.5 py-1 rounded-full bg-slate-900 border border-slate-700 text-cyan-300">
              ${app.name} Desk
            </span>
          </div>
          <h3 class="font-display text-lg font-bold text-white">${app.helpdesk.channel}</h3>
          <p class="text-[11px] font-mono-tech text-emerald-300 mt-1 mb-3">
            <i class="fa-solid fa-clock mr-1"></i>${app.helpdesk.sla}
          </p>
          <p class="text-xs text-slate-400 leading-relaxed mb-4">${app.helpdesk.scope}</p>
        </div>

        <div class="space-y-2.5 pt-4 border-t border-slate-800/80">
          <a href="mailto:${app.helpdesk.email}?subject=${encodeURIComponent(app.name + ' Support Ticket')}"
             class="btn-ghost-cyan w-full py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2">
            <i class="fa-solid fa-envelope"></i>
            <span>${app.helpdesk.email}</span>
          </a>
          <div class="flex items-center justify-between text-[11px] px-1">
            <button type="button" onclick="requestSpecificApp('${app.name}')" class="text-slate-300 hover:text-sycyan font-medium">Request Deployment</button>
            <button type="button" onclick="openPrivacySection('${app.policyAnchor}')" class="text-slate-400 hover:text-sycyan">Privacy Policy</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  // ---------------------------------------------------------------------------
  // 4. Dual-Tab Interactive Modal (Platform Overview & Privacy Policy)
  // ---------------------------------------------------------------------------
  function openAppModal(appId, initialTab = 'overview') {
    const app = (window.SYLOGIC_APPS || []).find((item) => item.id === appId);
    if (!app) return;

    activeModalAppId = appId;

    const backdrop = document.getElementById('app-modal-backdrop');
    const iconWrap = document.getElementById('modal-app-icon-wrap');
    const iconEl = document.getElementById('modal-app-icon');
    const titleEl = document.getElementById('modal-app-title');
    const badgeEl = document.getElementById('modal-app-badge');
    const taglineEl = document.getElementById('modal-app-tagline');
    const overviewEl = document.getElementById('modal-overview-content');
    const featuresEl = document.getElementById('modal-feature-list');
    const policyEl = document.getElementById('modal-policy-content');
    const videoWrap = document.getElementById('modal-tsaro-video-wrap');
    const liveLink = document.getElementById('modal-live-link');
    const liveLinkLabel = document.getElementById('modal-live-link-label');
    const requestBtn = document.getElementById('modal-request-btn');
    const fullPolicyBtn = document.getElementById('modal-full-policy-btn');

    iconWrap.className = `w-12 h-12 rounded-2xl flex items-center justify-center border shrink-0 bg-gradient-to-br ${app.accentBg} ${app.accentBorder} ${app.accentText}`;
    iconEl.className = `fa-solid ${app.icon} text-xl`;
    titleEl.textContent = app.name;
    badgeEl.textContent = app.badge;
    taglineEl.textContent = app.tagline;

    overviewEl.innerHTML = app.overviewHtml;
    featuresEl.innerHTML = app.features
      .map(
        (f) =>
          `<li class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300"><i class="fa-solid fa-circle-check ${app.accentText} mt-1 text-xs shrink-0"></i><span>${f}</span></li>`
      )
      .join('');

    policyEl.innerHTML = app.policyHtml;

    // Show embedded video preview specifically for Tsaro
    if (app.hasVideo) {
      videoWrap.classList.remove('hidden');
    } else {
      videoWrap.classList.add('hidden');
      const modalVideo = document.getElementById('modal-tsaro-video');
      if (modalVideo && !modalVideo.paused) modalVideo.pause();
    }

    // Live link vs Internal request
    if (app.liveUrl) {
      liveLink.classList.remove('hidden');
      liveLink.href = app.liveUrl;
      liveLinkLabel.textContent = app.liveButtonLabel;
    } else {
      liveLink.classList.add('hidden');
    }

    requestBtn.onclick = () => requestSpecificApp(app.name);
    fullPolicyBtn.onclick = () => openPrivacySection(app.policyAnchor);

    switchModalTab(initialTab);
    backdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function switchModalTab(tabName) {
    const isPolicy = tabName === 'policy';
    const tabOverview = document.getElementById('modal-tab-overview');
    const tabPolicy = document.getElementById('modal-tab-policy');
    const panelOverview = document.getElementById('modal-panel-overview');
    const panelPolicy = document.getElementById('modal-panel-policy');

    tabOverview.classList.toggle('active', !isPolicy);
    tabPolicy.classList.toggle('active', isPolicy);
    panelOverview.classList.toggle('hidden', isPolicy);
    panelPolicy.classList.toggle('hidden', !isPolicy);

    if (isPolicy) {
      const modalVideo = document.getElementById('modal-tsaro-video');
      if (modalVideo && !modalVideo.paused) modalVideo.pause();
    }
  }

  function closeAppModal() {
    const backdrop = document.getElementById('app-modal-backdrop');
    if (!backdrop || backdrop.classList.contains('hidden')) return;

    const modalVideo = document.getElementById('modal-tsaro-video');
    if (modalVideo && !modalVideo.paused) modalVideo.pause();

    backdrop.classList.add('hidden');
    document.body.style.overflow = '';
    activeModalAppId = null;
  }

  function initModalKeyboardAndBackdrop() {
    const backdrop = document.getElementById('app-modal-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeAppModal();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && activeModalAppId) {
        closeAppModal();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 5. Tsaro Video Graceful Fallback Handling
  // ---------------------------------------------------------------------------
  function initVideoFallbackHandlers() {
    bindVideoFallback('portfolio-tsaro-video', 'portfolio-tsaro-video-fallback');
    bindVideoFallback('modal-tsaro-video', 'modal-tsaro-video-fallback');
  }

  function bindVideoFallback(videoId, fallbackId) {
    const video = document.getElementById(videoId);
    const fallback = document.getElementById(fallbackId);
    if (!video || !fallback) return;

    video.addEventListener('error', () => {
      fallback.classList.remove('hidden');
    });

    video.addEventListener('loadeddata', () => {
      fallback.classList.add('hidden');
    });
  }

  function reloadTsaroVideos() {
    ['portfolio-tsaro-video', 'modal-tsaro-video'].forEach((id) => {
      const video = document.getElementById(id);
      const fallback = document.getElementById(`${id}-fallback`);
      if (!video) return;
      if (fallback) fallback.classList.add('hidden');
      const baseSrc = window.SYLOGIC_CONFIG.tsaroVideoPath;
      video.src = `${baseSrc}?v=${Date.now()}`;
      video.load();
    });
  }

  // ---------------------------------------------------------------------------
  // 6. Forms & Inline Confirmation Alerts
  // ---------------------------------------------------------------------------
  function initForms() {
    const reqForm = document.getElementById('request-app-form');
    if (reqForm) {
      reqForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const errBox = document.getElementById('request-error-msg');
        errBox.classList.add('hidden');

        const fullName = document.getElementById('req-fullname').value.trim();
        const email = document.getElementById('req-email').value.trim();
        const org = document.getElementById('req-org').value.trim();
        const solution = document.getElementById('req-solution').value.trim();
        const details = document.getElementById('req-details').value.trim();

        if (!fullName || !email || !org || !solution || !details) {
          errBox.textContent = 'Please complete all required fields before submitting your deployment request.';
          errBox.classList.remove('hidden');
          return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          errBox.textContent = 'Please enter a valid email address so our engineering team can reach you.';
          errBox.classList.remove('hidden');
          return;
        }

        const refId = `SYL-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
        document.getElementById('request-ref-id').textContent = refId;
        document.getElementById('request-confirm-summary').innerHTML = `
          Thank you, <strong class="text-white">${escapeHtml(fullName)}</strong>. Your deployment inquiry for
          <strong class="text-cyan-300">${escapeHtml(solution)}</strong> at <strong class="text-white">${escapeHtml(org)}</strong>
          has been captured. Our onboarding engineers will follow up at <strong class="text-white">${escapeHtml(email)}</strong>.
        `;

        const mailtoBody = [
          `Reference ID: ${refId}`,
          `Full Name: ${fullName}`,
          `Email: ${email}`,
          `Location / Organization: ${org}`,
          `Requested Solution: ${solution}`,
          '',
          `Deployment Details:\n${details}`
        ].join('\n');

        const mailtoHref = `mailto:${window.SYLOGIC_CONFIG.supportEmail}?cc=${encodeURIComponent(window.SYLOGIC_CONFIG.contactEmail)}&subject=${encodeURIComponent(`[SyLogic Deployment ${refId}] ${solution}`)}&body=${encodeURIComponent(mailtoBody)}`;
        document.getElementById('request-mailto-link').href = mailtoHref;

        document.getElementById('request-confirmation').classList.remove('hidden');
        reqForm.classList.add('hidden');
      });
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const errBox = document.getElementById('contact-error-msg');
        errBox.classList.add('hidden');

        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const org = document.getElementById('contact-org').value.trim() || 'Not specified';
        const topic = document.getElementById('contact-topic').value;
        const message = document.getElementById('contact-message').value.trim();

        if (!name || !email || !message) {
          errBox.textContent = 'Please fill in your name, email address, and message.';
          errBox.classList.remove('hidden');
          return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          errBox.textContent = 'Please enter a valid email address.';
          errBox.classList.remove('hidden');
          return;
        }

        document.getElementById('contact-confirm-text').innerHTML = `
          Thank you, <strong class="text-white">${escapeHtml(name)}</strong>. Your message regarding
          <strong class="text-cyan-300">${escapeHtml(topic)}</strong> has been recorded. Our corporate desk will respond to
          <strong class="text-white">${escapeHtml(email)}</strong> shortly.
        `;

        const mailtoBody = `Name: ${name}\nEmail: ${email}\nOrganization: ${org}\nTopic: ${topic}\n\nMessage:\n${message}`;
        document.getElementById('contact-mailto-link').href = `mailto:${window.SYLOGIC_CONFIG.supportEmail}?cc=${encodeURIComponent(window.SYLOGIC_CONFIG.contactEmail)}&subject=${encodeURIComponent(`[SyLogic Contact] ${topic}`)}&body=${encodeURIComponent(mailtoBody)}`;

        document.getElementById('contact-confirmation').classList.remove('hidden');
        contactForm.classList.add('hidden');
      });
    }
  }

  function resetRequestForm() {
    const form = document.getElementById('request-app-form');
    const confirmBox = document.getElementById('request-confirmation');
    if (form) {
      form.reset();
      form.classList.remove('hidden');
    }
    if (confirmBox) confirmBox.classList.add('hidden');
  }

  function resetContactForm() {
    const form = document.getElementById('contact-form');
    const confirmBox = document.getElementById('contact-confirmation');
    if (form) {
      form.reset();
      form.classList.remove('hidden');
    }
    if (confirmBox) confirmBox.classList.add('hidden');
  }

  // ---------------------------------------------------------------------------
  // 7. Mobile Navigation Drawer
  // ---------------------------------------------------------------------------
  function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const menu = document.getElementById('mobile-menu');
      const icon = document.getElementById('mobile-menu-icon');
      const isHidden = menu.classList.contains('hidden');
      menu.classList.toggle('hidden', !isHidden);
      btn.setAttribute('aria-expanded', String(isHidden));
      icon.className = isHidden ? 'fa-solid fa-xmark text-lg' : 'fa-solid fa-bars text-base';
    });
  }

  function closeMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const btn = document.getElementById('mobile-menu-btn');
    const icon = document.getElementById('mobile-menu-icon');
    if (menu && !menu.classList.contains('hidden')) {
      menu.classList.add('hidden');
      if (btn) btn.setAttribute('aria-expanded', 'false');
      if (icon) icon.className = 'fa-solid fa-bars text-base';
    }
  }

  // ---------------------------------------------------------------------------
  // 8. Utilities & Global Exports
  // ---------------------------------------------------------------------------
  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  window.navigateTo = navigateTo;
  window.openPrivacySection = openPrivacySection;
  window.scrollToPolicyAnchor = scrollToPolicyAnchor;
  window.openAppModal = openAppModal;
  window.switchModalTab = switchModalTab;
  window.closeAppModal = closeAppModal;
  window.filterPortfolio = filterPortfolio;
  window.requestSpecificApp = requestSpecificApp;
  window.reloadTsaroVideos = reloadTsaroVideos;
  window.resetRequestForm = resetRequestForm;
  window.resetContactForm = resetContactForm;
})();
