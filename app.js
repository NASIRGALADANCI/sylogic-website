/**
 * SyLogic Corporate Website — Interactive Controller
 * - Live Flagships (Tsaro, Market 360, FAM 360) prioritized at top with real logos & embedded web app previews
 * - In Progress platforms (SES CarePoint, SFACTORY) cleanly grouped below
 * - Request App & Contact forms send directly as emails to sylogic2026@gmail.com via FormSubmit AJAX + mailto fallback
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

  // ---------------------------------------------------------------------------
  // 1. Immediate Initialization (Zero Blank Frame on Initial Load)
  // ---------------------------------------------------------------------------
  let appInitialized = false;
  function bootApp() {
    if (appInitialized) return;
    appInitialized = true;

    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    renderHomeConsole();
    renderHomeGrids();
    renderPortfolioSections('all');
    renderPrivacyAppSections();
    renderSupportHelpdeskCards();
    initThemeToggle();
    initMobileMenu();
    initForms();
    initVideoFallbackHandlers();
    initModalKeyboardAndBackdrop();

    handleHashNavigation();
    window.addEventListener('hashchange', handleHashNavigation);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootApp);
  } else {
    bootApp();
  }
  // Also run synchronously right away since scripts are placed at bottom of <body>
  bootApp();

  // ---------------------------------------------------------------------------
  // 2. Helpers for App Logo / Icon Rendering
  // ---------------------------------------------------------------------------
  function renderAppLogoBadge(app, size = 'md') {
    if (app.logoPath) {
      if (app.id === 'tsaro') {
        const cls = size === 'sm' ? 'h-8 px-1.5 rounded-lg' : 'h-11 px-2 rounded-xl';
        return `<div class="${cls} bg-slate-100 border border-emerald-500/40 flex items-center justify-center shrink-0 overflow-hidden shadow-sm">
                  <img src="${app.logoPath}" alt="${app.name} Logo" class="h-full w-auto object-contain" />
                </div>`;
      }
      if (app.id === 'market360') {
        const cls = size === 'sm' ? 'w-9 h-9 rounded-lg' : 'w-12 h-12 rounded-2xl';
        return `<div class="${cls} bg-emerald-950 border border-emerald-500/45 flex items-center justify-center shrink-0 overflow-hidden shadow-sm">
                  <img src="${app.logoPath}" alt="${app.name} Logo" class="w-full h-full object-cover" />
                </div>`;
      }
      if (app.id === 'fam360') {
        const cls = size === 'sm' ? 'w-9 h-9 rounded-lg p-0.5' : 'w-12 h-12 rounded-2xl p-1';
        return `<div class="${cls} bg-slate-100 border border-sky-400/50 flex items-center justify-center shrink-0 overflow-hidden shadow-sm">
                  <img src="${app.logoPath}" alt="${app.name} Logo" class="w-full h-full object-contain" />
                </div>`;
      }
      if (app.id === 'bookam') {
        const cls = size === 'sm' ? 'w-9 h-9 rounded-lg p-1' : 'w-12 h-12 rounded-2xl p-1.5';
        return `<div class="${cls} bg-slate-100 border border-emerald-500/45 flex items-center justify-center shrink-0 overflow-hidden shadow-sm">
                  <img src="${app.logoPath}" alt="${app.name} Logo" class="w-full h-full object-contain" />
                </div>`;
      }
    }

    const cls = size === 'sm' ? 'w-9 h-9 rounded-lg' : 'w-12 h-12 rounded-2xl';
    const iconCls = size === 'sm' ? 'text-sm' : 'text-xl';
    return `<div class="${cls} bg-gradient-to-br ${app.accentBg} border ${app.accentBorder} ${app.accentText} flex items-center justify-center shrink-0">
              <i class="fa-solid ${app.icon} ${iconCls}"></i>
            </div>`;
  }

  function getStatusPillClass(app) {
    return app.status === 'live'
      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
      : 'bg-amber-500/15 text-amber-300 border-amber-500/35';
  }

  // ---------------------------------------------------------------------------
  // 3. Zero-Overlap Tab & View Navigation
  // ---------------------------------------------------------------------------
  function navigateTo(viewName, options = {}) {
    const targetView = VALID_VIEWS.includes(viewName) ? viewName : 'home';

    document.querySelectorAll('.page-view').forEach((section) => {
      section.classList.remove('active');
    });

    const activeSection = document.getElementById(`view-${targetView}`);
    if (activeSection) activeSection.classList.add('active');

    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-nav') === targetView);
    });

    // Pause any playing video ads when switching tabs
    pauseAllVideos();

    closeMobileMenu();

    if (!options.skipHashUpdate) {
      const desiredHash = options.anchor ? `#${options.anchor}` : `#${targetView}`;
      if (window.location.hash !== desiredHash) {
        history.replaceState(null, '', desiredHash);
      }
    }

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
    navigateTo(VALID_VIEWS.includes(rawHash) ? rawHash : 'home', { skipHashUpdate: true });
  }

  function openPrivacySection(anchorId) {
    closeAppModal();
    navigateTo('privacy', { anchor: anchorId });
  }

  function scrollToPolicyAnchor(anchorId) {
    const target = document.getElementById(anchorId);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
    if (nameInput) setTimeout(() => nameInput.focus(), 350);
  }

  // ---------------------------------------------------------------------------
  // 4. Dynamic Renderers (Home, App Portfolio, Privacy Policy, Support Center)
  // ---------------------------------------------------------------------------
  function renderHomeConsole() {
    const container = document.getElementById('home-console-list');
    if (!container || !window.SYLOGIC_APPS) return;

    container.innerHTML = window.SYLOGIC_APPS.map((app) => {
      const isLive = app.status === 'live';
      const statusText = isLive ? 'Live App' : 'In Progress';
      const clickTarget = isLive ? `openAppModal('${app.id}', 'webapp')` : `openAppModal('${app.id}', 'overview')`;

      return `
        <button type="button" onclick="${clickTarget}"
                class="w-full text-left p-3 rounded-xl bg-slate-900/75 hover:bg-slate-900 border ${isLive ? 'border-slate-800 hover:border-cyan-400/45' : 'border-slate-800/70 opacity-85 hover:opacity-100 hover:border-amber-400/35'} flex items-center justify-between gap-3 transition group">
          <div class="flex items-center gap-3 min-w-0">
            ${renderAppLogoBadge(app, 'sm')}
            <div class="min-w-0">
              <div class="text-sm font-bold text-white group-hover:text-sycyan transition truncate">${app.name}</div>
              <div class="text-[11px] text-slate-400 truncate">${app.tagline}</div>
            </div>
          </div>
          <span class="text-[10px] font-mono-tech px-2 py-0.5 rounded-full border shrink-0 ${getStatusPillClass(app)}">${statusText}</span>
        </button>
      `;
    }).join('');
  }

  function renderHomeGrids() {
    const liveGrid = document.getElementById('home-live-grid');
    const progGrid = document.getElementById('home-progress-grid');
    if (!liveGrid || !progGrid || !window.SYLOGIC_APPS) return;

    const liveApps = window.SYLOGIC_APPS.filter((a) => a.status === 'live');
    const progApps = window.SYLOGIC_APPS.filter((a) => a.status !== 'live');

    liveGrid.innerHTML = liveApps.map((app) => {
      const heroBannerBg =
        app.id === 'tsaro'
          ? 'from-emerald-950 via-slate-900 to-cyan-950'
          : app.id === 'market360'
          ? 'from-emerald-900 via-teal-950 to-slate-950'
          : app.id === 'bookam'
          ? 'from-slate-900 via-emerald-950 to-teal-950'
          : 'from-blue-950 via-sky-950 to-teal-950';

      return `
      <div class="glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col justify-between">
        <div>
          <!-- SYSTS-style 16:9 Top Visual Header -->
          <div class="aspect-video bg-gradient-to-br ${heroBannerBg} p-5 flex flex-col items-center justify-center relative overflow-hidden">
            <span class="absolute top-3 right-3 text-[10px] font-mono-tech uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/40" style="color:#a7f3d0 !important;">
              <i class="fa-solid fa-circle text-[6px] mr-1"></i>${app.badge}
            </span>
            <div class="scale-110 sm:scale-125 mb-2">${renderAppLogoBadge(app, 'md')}</div>
            <span class="text-[11px] font-mono-tech tracking-wide text-white/80 mt-2 text-center" style="color:rgba(255,255,255,0.85) !important;">${app.category}</span>
          </div>

          <!-- Clean SYSTS-style Card Body -->
          <div class="p-5 sm:p-6">
            <h3 class="font-display text-lg sm:text-xl font-semibold text-white mb-1">${app.name}</h3>
            <p class="text-xs font-medium text-cyan-300 mb-2.5">${app.tagline}</p>
            <p class="text-xs sm:text-sm text-slate-400 leading-relaxed">${app.summary}</p>
          </div>
        </div>

        <!-- SYSTS-style Subtle Footer Link Bar -->
        <div class="systs-card-footer px-5 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
          <button type="button" onclick="openAppModal('${app.id}', 'webapp')" class="text-xs font-semibold text-sycyan hover:underline inline-flex items-center gap-1.5">
            <span>${app.demoUrl ? 'Try Interactive Demo' : 'View Live Web App'}</span>
            <i class="fa-solid fa-arrow-right text-[10px]"></i>
          </button>
          <div class="flex items-center gap-3 text-xs">
            ${
              app.hasVideo
                ? `<button type="button" onclick="openAppModal('${app.id}', 'overview')" class="text-emerald-400 hover:text-sycyan font-semibold inline-flex items-center gap-1"><i class="fa-solid fa-circle-play text-[10px]"></i><span>Watch Ad</span></button>`
                : `<button type="button" onclick="openAppModal('${app.id}', 'overview')" class="text-slate-400 hover:text-sycyan font-medium">Read more</button>`
            }
            <a href="${app.liveUrl}" target="_blank" rel="noopener noreferrer" class="text-slate-400 hover:text-sycyan font-medium inline-flex items-center gap-1">
              <span>Live</span> <i class="fa-solid fa-arrow-up-right-from-square text-[9px]"></i>
            </a>
          </div>
        </div>
      </div>`;
    }).join('');

    progGrid.innerHTML = progApps.map((app) => `
      <div class="glass-card rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-amber-500/20">
        <div class="flex items-start gap-3.5">
          ${renderAppLogoBadge(app, 'md')}
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <h3 class="font-display text-base font-bold text-white">${app.name}</h3>
              <span class="text-[10px] font-mono-tech uppercase tracking-wider px-2 py-0.5 rounded-full border ${getStatusPillClass(app)}">${app.badge}</span>
            </div>
            <p class="text-xs text-slate-400 mt-1 leading-relaxed">${app.summary}</p>
          </div>
        </div>
        <div class="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
          <button type="button" onclick="openAppModal('${app.id}', 'overview')" class="btn-ghost-cyan px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap">Overview &amp; Policy</button>
          <button type="button" onclick="requestSpecificApp('${app.name}')" class="text-xs font-semibold text-amber-300 hover:text-amber-200 whitespace-nowrap">Request Early Access</button>
        </div>
      </div>
    `).join('');
  }

  function filterPortfolio(filterKey) {
    document.querySelectorAll('.filter-pill').forEach((pill) => {
      const isMatch = pill.getAttribute('data-filter') === filterKey;
      if (isMatch) {
        pill.className = 'filter-pill px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white text-slate-900';
        pill.style.cssText = 'color:#0f172a !important;';
      } else {
        pill.className = 'filter-pill px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-950/35 text-white border border-white/35 hover:bg-slate-950/55';
        pill.style.cssText = '';
      }
    });
    renderPortfolioSections(filterKey);
  }

  function renderPortfolioSections(filterKey) {
    const liveSection = document.getElementById('portfolio-live-section');
    const progSection = document.getElementById('portfolio-progress-section');
    const liveGrid = document.getElementById('portfolio-live-grid');
    const progGrid = document.getElementById('portfolio-progress-grid');
    if (!liveGrid || !progGrid || !window.SYLOGIC_APPS) return;

    liveSection.classList.toggle('hidden', filterKey === 'in_progress');
    progSection.classList.toggle('hidden', filterKey === 'live');

    const liveApps = window.SYLOGIC_APPS.filter((app) => app.status === 'live');
    const progApps = window.SYLOGIC_APPS.filter((app) => app.status !== 'live');

    // TOP: Rich Flagship Cards with Real Logos + Inline Interactive Live Web App Preview
    liveGrid.innerHTML = liveApps.map((app) => {
      const checklistHtml = app.features
        .map(
          (feat) => `
          <li class="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-300">
            <i class="fa-solid fa-circle-check ${app.accentText} mt-0.5 text-[11px] shrink-0"></i>
            <span>${feat}</span>
          </li>`
        )
        .join('');

      const portalsSource = app.rolePortals || app.portals || [];
      const portalsHtml = portalsSource.length
        ? `
          <div class="mb-5 p-3.5 rounded-2xl bg-slate-950/75 border border-slate-800">
            <div class="text-[11px] font-mono-tech uppercase tracking-wider text-cyan-300 mb-2">
              <i class="fa-solid fa-users-gear mr-1"></i>
              ${app.id === 'fam360' ? '6 Dedicated Role Portals' : 'Authorized Role Portals'}
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${portalsSource
                .map(
                  (p) =>
                    `<span class="text-[11px] px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">${p.title}</span>`
                )
                .join('')}
            </div>
          </div>`
        : '';

      return `
        <article class="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-8 border-cyan-500/20 overflow-hidden">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 items-start">
            <!-- Left: Logo, Real Details, Portals & Checklist -->
            <div class="lg:col-span-6 min-w-0 flex flex-col justify-between">
              <div>
                <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div class="flex items-center gap-3 min-w-0">
                    ${renderAppLogoBadge(app, 'md')}
                    <div class="min-w-0">
                      <div class="text-[10px] sm:text-[11px] font-mono-tech uppercase tracking-wider text-slate-400 truncate">${app.category}</div>
                      <h3 class="font-display text-xl sm:text-2xl font-bold text-white truncate">${app.name}</h3>
                    </div>
                  </div>
                  <span class="text-[10px] font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full border ${getStatusPillClass(app)} shrink-0">
                    <i class="fa-solid fa-circle text-[7px] mr-1"></i>${app.badge}
                  </span>
                </div>

                <p class="text-xs sm:text-sm font-semibold text-cyan-200 mb-2">${app.tagline}</p>
                <p class="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">${app.summary}</p>

                ${portalsHtml}

                <div class="mb-5">
                  <div class="text-[11px] font-mono-tech uppercase tracking-wider text-slate-400 mb-2.5">Verified Platform Capabilities</div>
                  <ul class="space-y-2">${checklistHtml}</ul>
                </div>
              </div>

              <div class="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
                <a href="${app.liveUrl}" target="_blank" rel="noopener noreferrer"
                   class="btn-cyan px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5">
                  <span>${app.liveButtonLabel}</span>
                  <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                </a>
                ${
                  app.apkUrl
                    ? `<a href="${app.apkUrl}" download
                          class="px-3.5 py-2 rounded-full text-xs font-semibold bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 hover:bg-emerald-500/25 transition inline-flex items-center gap-1.5">
                         <i class="fa-brands fa-android text-xs"></i> ${app.apkLabel || 'Download APK'}
                       </a>`
                    : ''
                }
                ${
                  app.hasVideo
                    ? `<button type="button" onclick="openAppModal('${app.id}', 'overview')"
                               class="px-3.5 py-2 rounded-full text-xs font-semibold bg-cyan-500/15 border border-cyan-400/40 text-cyan-200 hover:bg-cyan-500/25 transition inline-flex items-center gap-1.5">
                         <i class="fa-solid fa-circle-play text-[11px]"></i> Watch Ad
                       </button>`
                    : ''
                }
                <button type="button" onclick="openAppModal('${app.id}', 'overview')"
                        class="btn-ghost-cyan px-3.5 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5">
                  <i class="fa-solid fa-circle-info text-[11px]"></i> Overview
                </button>
                <button type="button" onclick="openAppModal('${app.id}', 'policy')"
                        class="px-3.5 py-2 rounded-full text-xs font-semibold bg-slate-900/90 border border-slate-700/80 text-slate-300 hover:border-cyan-400/50 transition inline-flex items-center gap-1.5">
                  <i class="fa-solid fa-shield-halved text-[11px]"></i> Privacy Policy
                </button>
                <button type="button" onclick="requestSpecificApp('${app.name}')"
                        class="px-3.5 py-2 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20 transition inline-flex items-center gap-1.5">
                  <i class="fa-solid fa-paper-plane text-[10px]"></i> Request App
                </button>
              </div>
            </div>

            <!-- Right: Embedded Interactive Demo Sandbox / Live Login Switcher -->
            <div class="lg:col-span-6 min-w-0 w-full">
              <div class="rounded-2xl overflow-hidden border border-cyan-500/25 bg-slate-950 shadow-xl w-full max-w-full">
                <div class="px-3 py-2 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-1.5 min-w-0">
                    <span class="w-2.5 h-2.5 rounded-full bg-rose-400/80 shrink-0"></span>
                    <span class="w-2.5 h-2.5 rounded-full bg-amber-400/80 shrink-0"></span>
                    <span class="w-2.5 h-2.5 rounded-full bg-emerald-400/80 shrink-0"></span>
                    ${
                      app.demoUrl
                        ? `<div class="ml-1.5 inline-flex items-center rounded-full bg-slate-950 p-0.5 border border-slate-700">
                             <button type="button" id="card-mode-demo-${app.id}" onclick="switchCardPreview('${app.id}', 'demo')"
                                     class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500 text-slate-950">Demo Sandbox</button>
                             <button type="button" id="card-mode-live-${app.id}" onclick="switchCardPreview('${app.id}', 'live')"
                                     class="px-2 py-0.5 rounded-full text-[10px] font-semibold text-slate-300">Live Login</button>
                           </div>`
                        : `<span class="ml-1.5 text-[10px] sm:text-[11px] font-mono-tech text-slate-400 truncate max-w-[140px] sm:max-w-[230px]">${app.liveUrl.replace('https://', '')}</span>`
                    }
                  </div>
                  <div class="flex items-center gap-1.5 shrink-0">
                    <button type="button" onclick="openAppModal('${app.id}', 'webapp')"
                            class="px-2 py-1 rounded-full bg-slate-800 text-slate-200 text-[10px] font-semibold inline-flex items-center gap-1">
                      <i class="fa-solid fa-expand text-[9px]"></i> Expand
                    </button>
                    <a href="${app.liveUrl}" target="_blank" rel="noopener noreferrer"
                       class="px-2 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-200 text-[10px] font-semibold inline-flex items-center gap-1">
                      Live <i class="fa-solid fa-arrow-up-right-from-square text-[9px]"></i>
                    </a>
                  </div>
                </div>
                <div class="relative bg-slate-950 h-[430px] sm:h-[480px] w-full">
                  <iframe
                    id="card-iframe-${app.id}"
                    src="${app.demoUrl || app.liveUrl}"
                    title="${app.name} ${app.demoUrl ? 'Interactive Demo Sandbox' : 'Live Web App'}"
                    class="w-full h-full bg-white"
                    loading="lazy"
                    allow="clipboard-read; clipboard-write"
                  ></iframe>
                </div>
              </div>
              <div class="text-[11px] text-slate-500 mt-2 flex flex-wrap items-center justify-between gap-2">
                <span>
                  ${
                    app.demoUrl
                      ? '<i class="fa-solid fa-shield-halved text-emerald-400 mr-1"></i>Isolated website demo (sample data only — not linked to live DB)'
                      : '<i class="fa-solid fa-eye text-cyan-400 mr-1"></i>Live interactive customer view'
                  }
                </span>
                <button type="button" onclick="requestSpecificApp('${app.name}')" class="text-sycyan hover:underline font-medium">Request Live Access &rarr;</button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');

    // BOTTOM: In Progress Platforms (SES CarePoint, SFACTORY)
    progGrid.innerHTML = progApps.map((app) => {
      const checklistHtml = app.features
        .map(
          (feat) => `
          <li class="flex items-start gap-2.5 text-xs text-slate-300">
            <i class="fa-solid fa-circle-dot text-amber-300/80 mt-1 text-[9px] shrink-0"></i>
            <span>${feat}</span>
          </li>`
        )
        .join('');

      return `
        <article class="glass-card rounded-3xl p-6 flex flex-col justify-between border-amber-500/20 opacity-95">
          <div>
            <div class="flex items-start justify-between gap-4 mb-4">
              <div class="flex items-center gap-3.5">
                ${renderAppLogoBadge(app, 'md')}
                <div>
                  <div class="text-[11px] font-mono-tech uppercase tracking-wider text-slate-400">${app.category}</div>
                  <h3 class="font-display text-xl font-bold text-white">${app.name}</h3>
                </div>
              </div>
              <span class="text-[10px] font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full border ${getStatusPillClass(app)} shrink-0">
                <i class="fa-solid fa-clock mr-1 text-[9px]"></i>${app.badge}
              </span>
            </div>

            <p class="text-xs sm:text-sm font-semibold text-amber-200 mb-2">${app.tagline}</p>
            <p class="text-xs text-slate-400 leading-relaxed mb-5">${app.summary}</p>

            <div class="mb-6">
              <div class="text-[11px] font-mono-tech uppercase tracking-wider text-slate-400 mb-2">Planned &amp; Active Capabilities</div>
              <ul class="space-y-1.5">${checklistHtml}</ul>
            </div>
          </div>

          <div class="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2.5">
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" onclick="requestSpecificApp('${app.name}')"
                      class="btn-ghost-cyan px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5">
                <i class="fa-solid fa-paper-plane text-[10px]"></i> ${app.liveButtonLabel}
              </button>
              <button type="button" onclick="openAppModal('${app.id}', 'overview')"
                      class="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 border border-slate-700 text-slate-300 hover:border-cyan-400/50 transition">
                Overview
              </button>
              <button type="button" onclick="openAppModal('${app.id}', 'policy')"
                      class="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 border border-slate-700 text-slate-300 hover:border-cyan-400/50 transition">
                Privacy Policy
              </button>
            </div>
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
            ${renderAppLogoBadge(app, 'sm')}
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <h2 class="font-display text-xl sm:text-2xl font-bold text-white">${app.policyTitle}</h2>
                <span class="text-[10px] font-mono-tech uppercase px-2 py-0.5 rounded-full border ${getStatusPillClass(app)}">${app.badge}</span>
              </div>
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
            ${renderAppLogoBadge(app, 'sm')}
            <span class="text-[10px] font-mono-tech px-2.5 py-1 rounded-full border ${getStatusPillClass(app)}">
              ${app.status === 'live' ? 'Live Desk' : 'In Progress'}
            </span>
          </div>
          <h3 class="font-display text-lg font-bold text-white">${app.helpdesk.channel}</h3>
          <p class="text-[11px] font-mono-tech text-cyan-300 mt-1 mb-3">
            <i class="fa-solid fa-clock mr-1"></i>${app.helpdesk.sla}
          </p>
          <p class="text-xs text-slate-400 leading-relaxed mb-4">${app.helpdesk.scope}</p>
          ${app.helpdesk.secondaryContact ? `<p class="text-[11px] font-mono-tech text-slate-400 mb-3 break-words"><i class="${app.helpdesk.secondaryContact.toLowerCase().includes('whatsapp') ? 'fa-brands fa-whatsapp text-emerald-400' : 'fa-solid fa-headset text-sky-400'} mr-1"></i>${app.helpdesk.secondaryContact}</p>` : ''}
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
  // 5. Interactive Modal (Platform Overview + Live Web App + Privacy Policy)
  // ---------------------------------------------------------------------------
  function openAppModal(appId, initialTab = 'overview') {
    const app = (window.SYLOGIC_APPS || []).find((item) => item.id === appId);
    if (!app) return;

    activeModalAppId = appId;

    const backdrop = document.getElementById('app-modal-backdrop');
    const iconWrap = document.getElementById('modal-app-icon-wrap');
    const logoImg = document.getElementById('modal-app-logo-img');
    const iconEl = document.getElementById('modal-app-icon');
    const titleEl = document.getElementById('modal-app-title');
    const badgeEl = document.getElementById('modal-app-badge');
    const taglineEl = document.getElementById('modal-app-tagline');
    const overviewEl = document.getElementById('modal-overview-content');
    const featuresEl = document.getElementById('modal-feature-list');
    const policyEl = document.getElementById('modal-policy-content');
    const videoWrap = document.getElementById('modal-tsaro-video-wrap');
    const tabWebApp = document.getElementById('modal-tab-webapp');
    const iframeEl = document.getElementById('modal-webapp-iframe');
    const urlLabel = document.getElementById('modal-webapp-url');
    const extBtn = document.getElementById('modal-webapp-external');
    const apkLink = document.getElementById('modal-apk-link');
    const apkLabel = document.getElementById('modal-apk-label');
    const liveLink = document.getElementById('modal-live-link');
    const liveLinkLabel = document.getElementById('modal-live-link-label');
    const requestBtn = document.getElementById('modal-request-btn');
    const fullPolicyBtn = document.getElementById('modal-full-policy-btn');

    if (app.logoPath) {
      iconWrap.className = `min-w-[3rem] h-12 rounded-2xl flex items-center justify-center border shrink-0 overflow-hidden px-1.5 ${app.logoBadgeBg || 'bg-slate-100 border-cyan-400/40'}`;
      logoImg.src = app.logoPath;
      logoImg.alt = `${app.name} Logo`;
      logoImg.classList.remove('hidden');
      iconEl.classList.add('hidden');
    } else {
      iconWrap.className = `w-12 h-12 rounded-2xl flex items-center justify-center border shrink-0 bg-gradient-to-br ${app.accentBg} ${app.accentBorder} ${app.accentText}`;
      logoImg.classList.add('hidden');
      iconEl.className = `fa-solid ${app.icon} text-xl`;
      iconEl.classList.remove('hidden');
    }

    titleEl.textContent = app.name;
    badgeEl.textContent = app.badge;
    badgeEl.className = `text-[10px] font-mono-tech uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${getStatusPillClass(app)}`;
    taglineEl.textContent = app.tagline;

    overviewEl.innerHTML = app.overviewHtml;
    featuresEl.innerHTML = app.features
      .map(
        (f) =>
          `<li class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300"><i class="fa-solid fa-circle-check ${app.accentText} mt-1 text-xs shrink-0"></i><span>${f}</span></li>`
      )
      .join('');

    policyEl.innerHTML = app.policyHtml;

    // Video wrap for any app with an official video ad (Tsaro, Market 360, FAM 360)
    const modalVideo = document.getElementById('modal-tsaro-video');
    const modalVideoFallback = document.getElementById('modal-tsaro-video-fallback');
    const modalVideoTitle = document.getElementById('modal-video-title');
    const modalVideoSwitcher = document.getElementById('modal-video-switcher');
    pauseAllVideos();

    if (app.hasVideo && app.videoPath && modalVideo) {
      videoWrap.classList.remove('hidden');
      if (modalVideoFallback) modalVideoFallback.classList.add('hidden');
      modalVideo.dataset.primarySrc = app.videoPath;
      modalVideo.dataset.primaryTitle = app.videoTitle || `${app.name} — Official Video Ad`;
      modalVideo.dataset.secondarySrc = app.secondaryVideoPath || '';
      modalVideo.dataset.secondaryTitle = app.secondaryVideoTitle || '';
      modalVideo.src = app.videoPath;
      modalVideo.load();
      if (modalVideoTitle) modalVideoTitle.textContent = modalVideo.dataset.primaryTitle;

      if (modalVideoSwitcher) {
        const btnPrimary = document.getElementById('modal-vid-primary');
        const btnSecondary = document.getElementById('modal-vid-secondary');
        if (app.secondaryVideoPath) {
          if (btnPrimary) btnPrimary.textContent = app.primaryVideoLabel || 'Primary Ad';
          if (btnSecondary) btnSecondary.textContent = app.secondaryVideoLabel || 'Alternate Ad';
          modalVideoSwitcher.classList.remove('hidden');
          styleModalVideoButtons('primary');
        } else {
          modalVideoSwitcher.classList.add('hidden');
        }
      }
    } else {
      videoWrap.classList.add('hidden');
      if (modalVideoSwitcher) modalVideoSwitcher.classList.add('hidden');
      if (modalVideo) {
        if (!modalVideo.paused) modalVideo.pause();
        modalVideo.removeAttribute('src');
        modalVideo.load();
      }
    }

    // Live Web App / Interactive Demo tab visibility
    const tabWebAppLabel = document.getElementById('modal-tab-webapp-label');
    const modeSwitcher = document.getElementById('modal-mode-switcher');
    const demoDisclaimer = document.getElementById('modal-demo-disclaimer');

    if (app.hasLiveEmbed && app.liveUrl) {
      tabWebApp.classList.remove('hidden');
      extBtn.href = app.liveUrl;
      iframeEl.dataset.liveUrl = app.liveUrl;
      iframeEl.dataset.demoUrl = app.demoUrl || '';

      if (app.demoUrl) {
        if (tabWebAppLabel) tabWebAppLabel.textContent = 'Interactive Demo';
        if (modeSwitcher) modeSwitcher.classList.remove('hidden');
        if (demoDisclaimer) demoDisclaimer.classList.remove('hidden');
        iframeEl.dataset.targetUrl = app.demoUrl;
        urlLabel.textContent = `${app.name} Offline Sandbox`;
        styleModalModeButtons('demo');
      } else {
        if (tabWebAppLabel) tabWebAppLabel.textContent = 'Live Web App';
        if (modeSwitcher) modeSwitcher.classList.add('hidden');
        if (demoDisclaimer) demoDisclaimer.classList.add('hidden');
        iframeEl.dataset.targetUrl = app.liveUrl;
        urlLabel.textContent = app.liveUrl;
      }
      iframeEl.src = initialTab === 'webapp' ? iframeEl.dataset.targetUrl : 'about:blank';
    } else {
      tabWebApp.classList.add('hidden');
      iframeEl.dataset.targetUrl = '';
      iframeEl.dataset.liveUrl = '';
      iframeEl.dataset.demoUrl = '';
      iframeEl.src = 'about:blank';
    }

    // Optional Android APK download link (e.g. BookAM)
    if (apkLink) {
      if (app.apkUrl) {
        apkLink.classList.remove('hidden');
        apkLink.href = app.apkUrl;
        if (apkLabel) apkLabel.textContent = app.apkLabel || 'Download APK';
      } else {
        apkLink.classList.add('hidden');
      }
    }

    // Footer Launch button (only for Live apps)
    if (app.status === 'live' && app.liveUrl) {
      liveLink.classList.remove('hidden');
      liveLink.href = app.liveUrl;
      liveLinkLabel.textContent = app.liveButtonLabel;
    } else {
      liveLink.classList.add('hidden');
    }

    requestBtn.onclick = () => requestSpecificApp(app.name);
    fullPolicyBtn.onclick = () => openPrivacySection(app.policyAnchor);

    const safeInitialTab = initialTab === 'webapp' && !app.hasLiveEmbed ? 'overview' : initialTab;
    switchModalTab(safeInitialTab);
    backdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function switchModalTab(tabName) {
    const tabOverview = document.getElementById('modal-tab-overview');
    const tabWebApp = document.getElementById('modal-tab-webapp');
    const tabPolicy = document.getElementById('modal-tab-policy');
    const panelOverview = document.getElementById('modal-panel-overview');
    const panelWebApp = document.getElementById('modal-panel-webapp');
    const panelPolicy = document.getElementById('modal-panel-policy');

    tabOverview.classList.toggle('active', tabName === 'overview');
    tabWebApp.classList.toggle('active', tabName === 'webapp');
    tabPolicy.classList.toggle('active', tabName === 'policy');

    panelOverview.classList.toggle('hidden', tabName !== 'overview');
    panelWebApp.classList.toggle('hidden', tabName !== 'webapp');
    panelPolicy.classList.toggle('hidden', tabName !== 'policy');

    if (tabName === 'webapp') {
      const iframeEl = document.getElementById('modal-webapp-iframe');
      if (iframeEl && iframeEl.dataset.targetUrl && iframeEl.src !== iframeEl.dataset.targetUrl) {
        iframeEl.src = iframeEl.dataset.targetUrl;
      }
    }

    if (tabName !== 'overview') {
      const modalVideo = document.getElementById('modal-tsaro-video');
      if (modalVideo && !modalVideo.paused) modalVideo.pause();
    }
  }

  function styleModalModeButtons(mode) {
    const btnDemo = document.getElementById('modal-mode-demo');
    const btnLive = document.getElementById('modal-mode-live');
    if (!btnDemo || !btnLive) return;
    if (mode === 'demo') {
      btnDemo.className = 'px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500 text-slate-950';
      btnLive.className = 'px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-slate-300';
    } else {
      btnDemo.className = 'px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-slate-300';
      btnLive.className = 'px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-cyan-400 text-slate-950';
    }
  }

  function setModalPreviewMode(mode) {
    const iframeEl = document.getElementById('modal-webapp-iframe');
    const urlLabel = document.getElementById('modal-webapp-url');
    const disclaimer = document.getElementById('modal-demo-disclaimer');
    if (!iframeEl) return;
    const nextUrl = mode === 'demo' && iframeEl.dataset.demoUrl ? iframeEl.dataset.demoUrl : iframeEl.dataset.liveUrl;
    if (!nextUrl) return;
    iframeEl.dataset.targetUrl = nextUrl;
    iframeEl.src = nextUrl;
    styleModalModeButtons(mode);
    if (urlLabel) {
      urlLabel.textContent = mode === 'demo' ? 'Offline Sandbox (Sample Data)' : nextUrl;
    }
    if (disclaimer) {
      disclaimer.classList.toggle('hidden', mode !== 'demo');
    }
  }

  function switchCardPreview(appId, mode) {
    const app = (window.SYLOGIC_APPS || []).find((a) => a.id === appId);
    const iframe = document.getElementById(`card-iframe-${appId}`);
    const btnDemo = document.getElementById(`card-mode-demo-${appId}`);
    const btnLive = document.getElementById(`card-mode-live-${appId}`);
    if (!app || !iframe) return;
    const isDemo = mode === 'demo' && Boolean(app.demoUrl);
    iframe.src = isDemo ? app.demoUrl : app.liveUrl;
    if (btnDemo && btnLive) {
      btnDemo.className = isDemo
        ? 'px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500 text-slate-950'
        : 'px-2 py-0.5 rounded-full text-[10px] font-semibold text-slate-300';
      btnLive.className = !isDemo
        ? 'px-2 py-0.5 rounded-full text-[10px] font-semibold bg-cyan-400 text-slate-950'
        : 'px-2 py-0.5 rounded-full text-[10px] font-semibold text-slate-300';
    }
  }

  function reloadModalWebApp() {
    const iframeEl = document.getElementById('modal-webapp-iframe');
    if (iframeEl && iframeEl.dataset.targetUrl) {
      iframeEl.src = iframeEl.dataset.targetUrl;
    }
  }

  function closeAppModal() {
    const backdrop = document.getElementById('app-modal-backdrop');
    if (!backdrop || backdrop.classList.contains('hidden')) return;

    const modalVideo = document.getElementById('modal-tsaro-video');
    if (modalVideo && !modalVideo.paused) modalVideo.pause();

    const iframeEl = document.getElementById('modal-webapp-iframe');
    if (iframeEl) iframeEl.src = 'about:blank';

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
      if (e.key === 'Escape' && activeModalAppId) closeAppModal();
    });
  }

  // ---------------------------------------------------------------------------
  // 6. Official Video Ads Playback, Switching & Fallback Handling
  // ---------------------------------------------------------------------------
  function pauseAllVideos(exceptEl = null) {
    document.querySelectorAll('video').forEach((v) => {
      if (v !== exceptEl && !v.paused) {
        v.pause();
      }
    });
  }

  function initVideoFallbackHandlers() {
    bindVideoFallback('portfolio-tsaro-video', 'portfolio-tsaro-video-fallback');
    bindVideoFallback('modal-tsaro-video', 'modal-tsaro-video-fallback');

    // Auto-pause any other playing video when a user starts playing one
    document.querySelectorAll('video').forEach((video) => {
      video.addEventListener('play', () => pauseAllVideos(video));
    });
  }

  function bindVideoFallback(videoId, fallbackId) {
    const video = document.getElementById(videoId);
    const fallback = document.getElementById(fallbackId);
    if (!video || !fallback) return;
    video.addEventListener('error', () => {
      if (video.getAttribute('src')) fallback.classList.remove('hidden');
    });
    video.addEventListener('loadeddata', () => fallback.classList.add('hidden'));
  }

  function switchTsaroPortfolioVideo(variant) {
    const video = document.getElementById('portfolio-tsaro-video');
    const titleEl = document.getElementById('portfolio-tsaro-video-title');
    const descEl = document.getElementById('portfolio-tsaro-video-desc');
    const btnEnt = document.getElementById('tsaro-ad-btn-enterprise');
    const btnCls = document.getElementById('tsaro-ad-btn-classic');
    if (!video || !window.SYLOGIC_CONFIG) return;

    const isClassic = variant === 'classic';
    const nextSrc = isClassic
      ? window.SYLOGIC_CONFIG.tsaroClassicVideoPath
      : window.SYLOGIC_CONFIG.tsaroVideoPath;

    pauseAllVideos();
    video.src = nextSrc;
    video.load();

    if (titleEl) {
      titleEl.innerHTML = isClassic
        ? 'Tsaro in Action &mdash; Estate Access &amp; SOS'
        : 'Tsaro in Action &mdash; Enterprise Edition';
    }
    if (descEl) {
      descEl.innerHTML = isClassic
        ? 'Watch how <strong class="text-white">Tsaro</strong> delivers pre-approved estate access control, Zero-Knowledge QR gate clearance, and instant 2-second hold Emergency SOS dispatch (0:50).'
        : 'Watch our brand-new <strong class="text-white">Tsaro Enterprise Edition</strong> ad (1:15) showcasing pre-approved estate access control, Zero-Knowledge QR gate clearance, Guard Sentry terminal, and 2-second hold Emergency SOS dispatch.';
    }
    if (btnEnt && btnCls) {
      btnEnt.className = !isClassic
        ? 'px-3 py-1.5 rounded-full text-[11px] font-semibold bg-emerald-500 text-slate-950 transition'
        : 'px-3 py-1.5 rounded-full text-[11px] font-semibold text-slate-300 hover:text-white transition';
      btnCls.className = isClassic
        ? 'px-3 py-1.5 rounded-full text-[11px] font-semibold bg-emerald-500 text-slate-950 transition'
        : 'px-3 py-1.5 rounded-full text-[11px] font-semibold text-slate-300 hover:text-white transition';
    }
  }

  function switchMarket360Video(scope, lang) {
    const video = document.getElementById(`${scope}-market360-video`);
    const btnEn = document.getElementById(`${scope}-m360-btn-en`);
    const btnHa = document.getElementById(`${scope}-m360-btn-ha`);
    if (!video || !window.SYLOGIC_CONFIG) return;

    const isHausa = lang === 'ha';
    const nextSrc = isHausa
      ? window.SYLOGIC_CONFIG.market360HausaVideoPath
      : window.SYLOGIC_CONFIG.market360VideoPath;

    pauseAllVideos();
    video.src = nextSrc;
    video.load();

    if (scope === 'home') {
      const durEl = document.getElementById('home-market360-duration');
      const titleEl = document.getElementById('home-market360-title');
      const descEl = document.getElementById('home-market360-desc');
      if (durEl) durEl.innerHTML = isHausa ? '1:22 &bull; HD (HA)' : '1:10 &bull; HD';
      if (titleEl) {
        titleEl.innerHTML = isHausa
          ? 'Market 360 &mdash; Tallan Hausa (Smart POS)'
          : 'Market 360 &mdash; Smart Retail POS';
      }
      if (descEl) {
        descEl.textContent = isHausa
          ? 'Kalli tallan Market 360 da harshen Hausa — tsarin ciniki, kula da kaya, bashi (Credit), rasiti, da lissafin riba a shagonka.'
          : 'Bilingual English & Hausa (EN/HA) shop POS, multi-unit selling, Credit (Bashi) control, thermal receipts, and live profit tracking.';
      }
    } else if (scope === 'portfolio') {
      const subEl = document.getElementById('portfolio-market360-subtitle');
      const titleEl = document.getElementById('portfolio-market360-title');
      if (titleEl) {
        titleEl.textContent = isHausa ? 'Market 360 — Tallan Hausa' : 'Market 360 in Action';
      }
      if (subEl) {
        subEl.innerHTML = isHausa
          ? 'Official Retail POS Promo Ad (Hausa) &bull; 1:22 HD'
          : 'Official Retail POS Promo Ad (English) &bull; 1:10 HD';
      }
    }

    if (btnEn && btnHa) {
      btnEn.className = !isHausa
        ? 'px-2.5 py-1 rounded-full text-[10px] font-semibold bg-emerald-500 text-slate-950 transition'
        : 'px-2.5 py-1 rounded-full text-[10px] font-semibold text-slate-300 hover:text-white transition';
      btnHa.className = isHausa
        ? 'px-2.5 py-1 rounded-full text-[10px] font-semibold bg-emerald-500 text-slate-950 transition'
        : 'px-2.5 py-1 rounded-full text-[10px] font-semibold text-slate-300 hover:text-white transition';
    }
  }

  function styleModalVideoButtons(which) {
    const btnPrimary = document.getElementById('modal-vid-primary');
    const btnSecondary = document.getElementById('modal-vid-secondary');
    if (!btnPrimary || !btnSecondary) return;
    btnPrimary.className =
      which === 'primary'
        ? 'px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500 text-slate-950'
        : 'px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-slate-300';
    btnSecondary.className =
      which === 'secondary'
        ? 'px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500 text-slate-950'
        : 'px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-slate-300';
  }

  function switchModalVideo(which) {
    const video = document.getElementById('modal-tsaro-video');
    const titleEl = document.getElementById('modal-video-title');
    if (!video) return;
    const src = which === 'secondary' ? video.dataset.secondarySrc : video.dataset.primarySrc;
    const title = which === 'secondary' ? video.dataset.secondaryTitle : video.dataset.primaryTitle;
    if (!src) return;
    pauseAllVideos();
    video.src = src;
    video.load();
    if (titleEl && title) titleEl.textContent = title;
    styleModalVideoButtons(which);
  }

  function reloadTsaroVideos() {
    ['portfolio-tsaro-video', 'modal-tsaro-video'].forEach((id) => {
      const video = document.getElementById(id);
      const fallback = document.getElementById(`${id}-fallback`);
      if (!video) return;
      if (fallback) fallback.classList.add('hidden');
      const current = (video.getAttribute('src') || window.SYLOGIC_CONFIG.tsaroVideoPath).split('?')[0];
      video.src = `${current}?v=${Date.now()}`;
      video.load();
    });
  }

  // ---------------------------------------------------------------------------
  // 7. Direct Email Delivery to sylogic2026@gmail.com (FormSubmit AJAX + Fallback)
  // ---------------------------------------------------------------------------
  async function sendDirectEmail(payload) {
    const endpoint = window.SYLOGIC_CONFIG.formSubmitEndpoint;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(payload)
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.message || 'Email relay temporarily unavailable');
    }
    return data;
  }

  function initForms() {
    const reqForm = document.getElementById('request-app-form');
    if (reqForm) {
      reqForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const errBox = document.getElementById('request-error-msg');
        const submitBtn = document.getElementById('req-submit-btn');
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
        const mailtoBody = [
          `Reference ID: ${refId}`,
          `Full Name: ${fullName}`,
          `Email: ${email}`,
          `Location / Organization: ${org}`,
          `Requested Solution: ${solution}`,
          '',
          `Deployment Details:\n${details}`
        ].join('\n');
        const mailtoHref = `mailto:${window.SYLOGIC_CONFIG.supportEmail}?subject=${encodeURIComponent(`[SyLogic App Request ${refId}] ${solution}`)}&body=${encodeURIComponent(mailtoBody)}`;

        const originalBtnHtml = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin text-xs"></i><span>Sending to sylogic2026@gmail.com...</span>';

        let emailedDirectly = false;
        try {
          await sendDirectEmail({
            _subject: `[SyLogic App Request ${refId}] ${solution} — ${org}`,
            _template: 'table',
            _replyto: email,
            Reference_ID: refId,
            Full_Name: fullName,
            Requester_Email: email,
            Organization_Location: org,
            Requested_App: solution,
            Deployment_Details: details
          });
          emailedDirectly = true;
        } catch (err) {
          emailedDirectly = false;
        } finally {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }

        document.getElementById('request-ref-id').textContent = refId;
        document.getElementById('request-confirm-title').textContent = emailedDirectly
          ? 'Deployment Request Emailed Directly to sylogic2026@gmail.com'
          : 'Request Logged — Click Below to Complete Direct Email';
        document.getElementById('request-confirm-summary').innerHTML = emailedDirectly
          ? `Thank you, <strong class="text-white">${escapeHtml(fullName)}</strong>. Your deployment request for <strong class="text-cyan-300">${escapeHtml(solution)}</strong> at <strong class="text-white">${escapeHtml(org)}</strong> has been dispatched directly to <strong class="text-emerald-300">sylogic2026@gmail.com</strong>. We will reply to <strong class="text-white">${escapeHtml(email)}</strong> shortly.`
          : `Thank you, <strong class="text-white">${escapeHtml(fullName)}</strong>. Direct background relay could not connect right now—please click <strong>"Send Copy via Mail App"</strong> below to send your pre-filled request straight to <strong class="text-cyan-300">sylogic2026@gmail.com</strong>.`;

        document.getElementById('request-mailto-link').href = mailtoHref;
        document.getElementById('request-confirmation').classList.remove('hidden');
        reqForm.classList.add('hidden');
      });
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const errBox = document.getElementById('contact-error-msg');
        const submitBtn = document.getElementById('contact-submit-btn');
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

        const mailtoBody = `Name: ${name}\nEmail: ${email}\nOrganization: ${org}\nTopic: ${topic}\n\nMessage:\n${message}`;
        const mailtoHref = `mailto:${window.SYLOGIC_CONFIG.supportEmail}?cc=${encodeURIComponent(window.SYLOGIC_CONFIG.contactEmail)}&subject=${encodeURIComponent(`[SyLogic Contact] ${topic}`)}&body=${encodeURIComponent(mailtoBody)}`;

        const originalBtnHtml = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin text-xs"></i><span>Sending to sylogic2026@gmail.com...</span>';

        let emailedDirectly = false;
        try {
          await sendDirectEmail({
            _subject: `[SyLogic Contact] ${topic} — ${name}`,
            _template: 'table',
            _replyto: email,
            Name: name,
            Email: email,
            Organization: org,
            Topic: topic,
            Message: message
          });
          emailedDirectly = true;
        } catch (err) {
          emailedDirectly = false;
        } finally {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }

        document.getElementById('contact-confirm-title').textContent = emailedDirectly
          ? 'Inquiry Emailed Directly to sylogic2026@gmail.com'
          : 'Message Ready — Click Below to Open in Mail App';
        document.getElementById('contact-confirm-text').innerHTML = emailedDirectly
          ? `Thank you, <strong class="text-white">${escapeHtml(name)}</strong>. Your inquiry regarding <strong class="text-cyan-300">${escapeHtml(topic)}</strong> has been emailed directly to <strong class="text-emerald-300">sylogic2026@gmail.com</strong>. Our team will respond to <strong class="text-white">${escapeHtml(email)}</strong>.`
          : `Thank you, <strong class="text-white">${escapeHtml(name)}</strong>. Please click <strong>"Send Copy via Mail App"</strong> below to deliver your pre-filled message to <strong class="text-cyan-300">sylogic2026@gmail.com</strong>.`;

        document.getElementById('contact-mailto-link').href = mailtoHref;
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
  // 8. Dark / Light Theme Sync (Core engine lives inline in index.html <head>)
  // ---------------------------------------------------------------------------
  function initThemeToggle() {
    if (typeof window.applyTheme === 'function') {
      const isLight = document.documentElement.classList.contains('light');
      window.applyTheme(isLight ? 'light' : 'dark', false);
    }
  }

  // ---------------------------------------------------------------------------
  // 9. Mobile Navigation Drawer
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
  // 9. Utilities & Global Exports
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
  window.setModalPreviewMode = setModalPreviewMode;
  window.switchCardPreview = switchCardPreview;
  window.reloadModalWebApp = reloadModalWebApp;
  window.closeAppModal = closeAppModal;
  window.filterPortfolio = filterPortfolio;
  window.requestSpecificApp = requestSpecificApp;
  window.switchTsaroPortfolioVideo = switchTsaroPortfolioVideo;
  window.switchMarket360Video = switchMarket360Video;
  window.switchModalVideo = switchModalVideo;
  window.reloadTsaroVideos = reloadTsaroVideos;
  window.resetRequestForm = resetRequestForm;
  window.resetContactForm = resetContactForm;
})();
