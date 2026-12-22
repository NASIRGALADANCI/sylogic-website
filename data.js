/**
 * SyLogic Corporate Website — Live Product Catalog, Real App Details,
 * Updated Privacy Policies & Helpdesk Data
 *
 * Order:
 *  TOP (Live Flagship Platforms): 1. Tsaro, 2. Market 360, 3. FAM 360, 4. BookAM
 *  BOTTOM (In Progress Pipeline): 5. SES CarePoint, 6. SFACTORY
 */

window.SYLOGIC_CONFIG = {
  brandName: 'SyLogic',
  tagline: 'Everyday Needs, Connected.',
  parentCompany: 'SYSTS Engineering Services Ltd. (SESL)',
  parentWebsite: 'https://www.systsengineering.com/',
  contactEmail: 'sesplastics@gmail.com',
  supportEmail: 'sylogic2026@gmail.com',
  formSubmitEndpoint: 'https://formsubmit.co/ajax/sylogic2026@gmail.com',
  domainUrl: 'https://sylogic.systsengineering.com',
  logoPngPath: './assets/sylogic-logo.png',
  brandCardPath: './assets/sylogic-brand-card.png',
  tsaroVideoPath: './assets/Tsaro_App_Ad_2_Enterprise_Edition.mp4',
  tsaroClassicVideoPath: './assets/LATEST TSARO AD 1210.mp4',
  market360VideoPath: './assets/Market360-Promo-Ad.mp4',
  market360HausaVideoPath: './assets/Market360-Promo-Ad-Hausa.mp4',
  fam360VideoPath: './assets/FAM360-Promo-Ad.mp4?v=20261222'
};

window.SYLOGIC_APPS = [
  // =========================================================================
  // 1. TSARO — LIVE FLAGSHIP
  // =========================================================================
  {
    id: 'tsaro',
    name: 'Tsaro',
    status: 'live',
    category: 'Smart Estate Security & SOS',
    tagline: 'Secure Access. Instant Emergency Response.',
    badge: 'Live Platform',
    icon: 'fa-shield-halved',
    logoPath: './assets/tsaro-logo.svg',
    logoClass: 'w-24 h-10 object-contain',
    logoBadgeBg: 'bg-slate-100 border-emerald-500/40',
    accentBg: 'from-emerald-500/20 to-cyan-600/10',
    accentText: 'text-emerald-400',
    accentBorder: 'border-emerald-500/35',
    liveUrl: 'https://tsaro-estate-access-emergency-response-platform-716514168796.us-west1.run.app',
    demoUrl: './demos/tsaro-demo.html',
    liveButtonLabel: 'Open Tsaro Full Screen',
    hasLiveEmbed: true,
    hasVideo: true,
    videoPath: './assets/Tsaro_App_Ad_2_Enterprise_Edition.mp4',
    videoTitle: 'Tsaro Enterprise Edition — Official Video Ad',
    videoDuration: '1:15',
    primaryVideoLabel: 'Enterprise Ad (1:15)',
    secondaryVideoPath: './assets/LATEST TSARO AD 1210.mp4',
    secondaryVideoTitle: 'Tsaro Estate Access & SOS — Classic Ad',
    secondaryVideoDuration: '0:50',
    secondaryVideoLabel: 'Classic Ad (0:50)',
    summary:
      'Tsaro Smart Access & Emergency Response OS replaces manual estate gate books with pre-approved member authentication, Zero-Knowledge SHA-256 HMAC QR clearance, Gatehouse Sentry verification, and 2-second hold Emergency SOS dispatch.',
    portals: [
      { title: 'Resident Member App', desc: 'Pre-approved phone + Security PIN / 6-digit SMS OTP sign-in, guest QR pass creation & 2-second hold SOS.' },
      { title: 'Gatehouse Sentry Portal', desc: 'Real-time Guard Gate terminal for instant visitor QR validation, check-in/out timestamps & SOS alert reception.' },
      { title: 'Tsaro HQ Governance', desc: 'Multi-Estate Directory & Central Operations secured by HQ Master Passkey with Emergency Fail Key recovery.' }
    ],
    features: [
      'Registered Enterprise Auto-Detection linking pre-approved member phone numbers automatically',
      'Dual operational portals: Resident Member App & Gatehouse Sentry + Tsaro HQ Governance',
      'Security PIN authentication paired with 6-digit SMS OTP backup and in-app Residents Access Guide',
      '2-second hold Emergency SOS panic trigger with immediate estate security dispatch',
      'AES-256 encryption at rest, Hardware Keystore isolation & Zero-Knowledge SHA-256 HMAC QR codes'
    ],
    overviewHtml: `
      <p class="text-slate-300 leading-relaxed mb-4">
        <strong class="text-white">Tsaro</strong> (<em>"Secure Access. Instant Emergency Response."</em>) is SyLogic's flagship smart estate access and emergency response operating system. Public registration is closed by design—only pre-approved estate members and authorized gatehouse personnel can authenticate via <strong class="text-emerald-300">Registered Enterprise Auto-Detection</strong>.
      </p>
      <div class="grid sm:grid-cols-3 gap-3 mb-5">
        <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-mono-tech uppercase tracking-wider text-emerald-400 mb-1">Resident Member</div>
          <p class="text-xs text-slate-300 leading-relaxed">Sign in with registered phone + Security PIN or 6-digit SMS OTP to issue cryptographic guest passes and trigger 2-second hold SOS alerts.</p>
        </div>
        <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-mono-tech uppercase tracking-wider text-cyan-400 mb-1">Gatehouse Sentry</div>
          <p class="text-xs text-slate-300 leading-relaxed">Dedicated guard terminal validating Zero-Knowledge SHA-256 HMAC visitor tokens with tamper-proof arrival and exit logs.</p>
        </div>
        <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-mono-tech uppercase tracking-wider text-sky-400 mb-1">Tsaro HQ Governance</div>
          <p class="text-xs text-slate-300 leading-relaxed">Centralized Multi-Estate Directory &amp; Operations protected by HQ Master Passkey and Emergency Fail Key governance.</p>
        </div>
      </div>
      <div class="p-4 rounded-xl bg-emerald-950/25 border border-emerald-500/25 text-xs text-slate-300">
        <span class="font-semibold text-emerald-300"><i class="fa-solid fa-shield-halved mr-1.5"></i>Security &amp; Compliance Charter:</span>
        NDPA 2023 &amp; NDPR Compliant (Version 3.4.0 — 2026 Edition) with AES-256 encryption at rest, Hardware Keystore isolation, and strict Zero-Sale data protection.
      </div>
    `,
    policyAnchor: 'privacy-tsaro',
    policyEffectiveDate: 'September 13, 2026 (v3.4.0 — NDPA 2023 & NDPR)',
    policyTitle: 'Tsaro Privacy Policy & Data Protection Charter',
    policyHtml: `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-800">
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">Effective: September 13, 2026</span>
          <span class="text-xs font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">Version 3.4.0 &bull; NDPA 2023 &amp; NDPR</span>
        </div>
        <span class="text-xs text-slate-400">Operator: SyLogic / SYSTS Engineering Services Ltd. (SESL)</span>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        <div class="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] text-emerald-300 font-semibold text-center">AES-256 Encrypted at Rest</div>
        <div class="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] text-cyan-300 font-semibold text-center">Zero-Sale Never Sold/Rented</div>
        <div class="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] text-sky-300 font-semibold text-center">Keystore Hardware Isolation</div>
        <div class="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] text-indigo-300 font-semibold text-center">NDPA 2023 Statutory Rights</div>
      </div>
      <div class="policy-prose">
        <p>This Privacy Policy &amp; Data Protection Charter (<strong>Version 3.4.0 — 2026 Edition</strong>, effective <strong>September 13, 2026</strong>) governs how <strong>Tsaro Smart Access &amp; Emergency Response OS</strong>—engineered by <strong>SyLogic</strong>, a branch of <strong>SYSTS Engineering Services Ltd. (SESL)</strong>—collects, processes, encrypts, and safeguards resident, visitor, and gatehouse security data in full compliance with the <strong>Nigeria Data Protection Act (NDPA 2023)</strong> and NDPR.</p>

        <h4>1. Operating Identity &amp; Data Controller Roles</h4>
        <p>Because Tsaro operates strictly on a <em>Pre-Approved Member Sign-In Only (Public Registration Closed)</em> model, each subscribing Estate or Corporate Management body acts as the <strong>Data Controller</strong> governing its pre-approved resident roster, while SyLogic / SESL operates as the authorized <strong>Data Processor</strong> delivering encrypted cloud infrastructure, Gatehouse Sentry software, and Tsaro HQ Governance tools.</p>

        <h4>2. Data Minimization &amp; Categories Processed</h4>
        <ul>
          <li><strong>Pre-Approved Member Credentials:</strong> Registered phone number (used for Registered Enterprise Auto-Detection), unit/household identifier, hashed Security Access PIN, and 6-digit SMS OTP verification tokens.</li>
          <li><strong>Visitor &amp; Gatehouse Sentry Records:</strong> Guest identity reference, host unit, Zero-Knowledge SHA-256 HMAC cryptographic QR pass payload, gate check-in timestamp, and exit verification logs.</li>
          <li><strong>2-Second Hold Emergency SOS Telemetry:</strong> High-priority distress trigger timestamp, resident unit metadata, emergency category, responder acknowledgment logs, and active emergency location data captured <em>strictly</em> during an active SOS dispatch.</li>
          <li><strong>Governance &amp; Security Audit Trails:</strong> Guard terminal shift logs, estate service levy status indicators, and HQ administrative access audits.</li>
        </ul>

        <h4>3. Lawful Basis Under NDPA 2023 (Section 25)</h4>
        <p>Processing is anchored in contractual necessity (estate access governance), vital interests (rapid 2-second hold Emergency SOS protection of life and property), legitimate security interests, and explicit resident consent during first-time PIN customization and estate agreement sign-off.</p>

        <h4>4. Cryptographic Security &amp; Zero-Knowledge QR Verification</h4>
        <p>Tsaro enforces <strong>AES-256 encryption at rest</strong>, TLS 1.2/1.3 in transit, <strong>Hardware Keystore isolation</strong> for device credentials, and <strong>Zero-Knowledge SHA-256 HMAC QR validation</strong> so gatehouse verification confirms authenticity without exposing unnecessary personal resident records.</p>

        <h4>5. Strict Zero Commercial Sale Policy</h4>
        <p>Resident phone numbers, visitor movement logs, and emergency records are <strong>never sold, rented, brokered, or shared</strong> with third-party advertisers or data marketers. Access is restricted strictly to authorized estate security officers, designated emergency responders during SOS alerts, and legally mandated authorities.</p>

        <h4>6. Retention, Erasure &amp; Statutory Rights</h4>
        <p>Gatehouse logs are retained per estate security governance cycles (default 90–365 days) and emergency incident logs up to 24 months for safety auditing before automatic purging or anonymization. Under NDPA 2023, members may exercise rights of access, rectification, restriction, or erasure through their Estate Administrator or by emailing <strong>sylogic2026@gmail.com</strong> (Subject: <em>"Tsaro Privacy Inquiry"</em>).</p>
      </div>
    `,
    helpdesk: {
      channel: 'Tsaro Security & SOS Desk',
      email: 'sylogic2026@gmail.com',
      sla: 'Priority 24/7 SOS & Gate Ops Support',
      scope: 'Enterprise auto-detection onboarding, Gatehouse Sentry setup, PIN/OTP reset support, and SOS escalation testing.'
    }
  },

  // =========================================================================
  // 2. MARKET 360 — LIVE FLAGSHIP
  // =========================================================================
  {
    id: 'market360',
    name: 'Market 360',
    status: 'live',
    category: 'Smart Retail & POS Terminal',
    tagline: 'Bilingual Retail POS & Inventory Terminal (EN / HA)',
    badge: 'Live Platform',
    icon: 'fa-store',
    logoPath: './assets/market360-logo.jpg',
    logoClass: 'w-12 h-12 object-cover rounded-xl',
    logoBadgeBg: 'bg-emerald-950 border-emerald-500/40',
    accentBg: 'from-emerald-600/20 to-teal-500/10',
    accentText: 'text-emerald-400',
    accentBorder: 'border-emerald-500/35',
    liveUrl: 'https://market-360.ai.studio',
    demoUrl: './demos/market360-demo.html',
    liveButtonLabel: 'Open Market 360 Full Screen',
    hasLiveEmbed: true,
    hasVideo: true,
    videoPath: './assets/Market360-Promo-Ad.mp4',
    videoTitle: 'Market 360 — Official Retail POS Promo Ad (English)',
    videoDuration: '1:10',
    primaryVideoLabel: 'English (1:10)',
    secondaryVideoPath: './assets/Market360-Promo-Ad-Hausa.mp4',
    secondaryVideoTitle: 'Market 360 — Tallan Kasuwanci (Hausa)',
    secondaryVideoDuration: '1:22',
    secondaryVideoLabel: 'Hausa (1:22)',
    summary:
      'OWASP-hardened retail terminal and inventory POS engineered by SyLogic for supermarkets, shops, and distributors—featuring instant English & Hausa (EN/HA) switching, touch 4-digit PIN keypad, and HQ-authorized biometric sign-in.',
    portals: [
      { title: 'Shop Owner / Mai Shago', desc: 'Pre-approved Admin portal controlling inventory stock ledger, pricing, staff approvals, margins & daily reconciliation.' },
      { title: 'Sales Boy / Yaron Shago', desc: 'Authorized Staff POS terminal for rapid counter sales, touch PIN login, receipt checkout & shift accountability.' }
    ],
    features: [
      'Instant bilingual English (EN) & Hausa (HA) interface (Shop Owner / Mai Shago & Sales Boy / Yaron Shago)',
      'Fast 4-Digit Security PIN login with built-in touch-friendly numeric keypad & PIN visibility toggle',
      'HQ-Authorized Biometric Login (Touch ID / Face ID) with Strict Pre-Approval Merchant Gating',
      'OWASP-hardened retail security architecture with Light & Dark terminal theme switching',
      'Real-time counter POS sales sync, live stock tracking & cashier shift accountability'
    ],
    overviewHtml: `
      <p class="text-slate-300 leading-relaxed mb-4">
        <strong class="text-white">Market 360 by SyLogic</strong> is a smart retail and point-of-sale operating terminal built specifically for high-velocity African and emerging-market retail stores. It pairs <strong class="text-emerald-300">Strict Pre-Approval Gating</strong> and <strong class="text-emerald-300">OWASP Hardening</strong> with effortless bilingual operation in both <strong>English (EN)</strong> and <strong>Hausa (HA)</strong>.
      </p>
      <div class="grid sm:grid-cols-2 gap-3 mb-5">
        <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-mono-tech uppercase tracking-wider text-emerald-400 mb-1">Shop Owner (Mai Shago)</div>
          <p class="text-xs text-slate-300 leading-relaxed">Pre-approved Merchant Admin access for stock ledgers, product pricing, sales staff oversight, and live revenue reconciliation.</p>
        </div>
        <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-mono-tech uppercase tracking-wider text-cyan-400 mb-1">Sales Boy (Yaron Shago)</div>
          <p class="text-xs text-slate-300 leading-relaxed">Authorized counter staff login via phone/username + on-screen 4-digit PIN keypad or HQ-authorized Touch ID / Face ID biometrics.</p>
        </div>
      </div>
      <div class="p-4 rounded-xl bg-emerald-950/25 border border-emerald-500/25 text-xs text-slate-300">
        <span class="font-semibold text-emerald-300"><i class="fa-solid fa-language mr-1.5"></i>Built for Real Retail Floors:</span>
        Zero-friction counter checkout with native EN/HA bilingual toggle, dark/light terminal modes, and strict pre-onboarded merchant security.
      </div>
    `,
    policyAnchor: 'privacy-market360',
    policyEffectiveDate: '2026 OWASP-Hardened Retail Policy',
    policyTitle: 'Market 360 — Retail Terminal & POS Privacy Policy',
    policyHtml: `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-800">
        <span class="text-xs font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">OWASP Hardened &bull; Pre-Approved Merchant Policy</span>
        <span class="text-xs text-slate-400">Operator: SyLogic / SYSTS Engineering Services Ltd. (SESL)</span>
      </div>
      <div class="policy-prose">
        <p>This Privacy Policy governs merchant, staff, and point-of-sale data processed within <strong>Market 360 by SyLogic</strong>, operated by <strong>SYSTS Engineering Services Ltd. (SESL)</strong>. Market 360 enforces strict pre-approval onboarding so only verified Shop Owners (<em>Mai Shago</em>) and authorized Sales Staff (<em>Yaron Shago</em>) can access a merchant's retail terminal.</p>

        <h4>1. Merchant &amp; Staff Identity Data</h4>
        <ul>
          <li>Registered phone numbers, merchant business identifiers, assigned role tiers (Shop Owner Admin vs. Authorized Sales Staff), and hashed 4-digit Security PINs.</li>
          <li><strong>Biometric Authentication (Touch ID / Face ID):</strong> Biometric verification relies exclusively on the user's native OS secure enclave / hardware authenticator; Market 360 never captures, transmits, or stores raw fingerprint or facial templates on SyLogic servers.</li>
        </ul>

        <h4>2. Commercial Inventory &amp; POS Ledger Data</h4>
        <ul>
          <li>Product catalogs, unit pricing, live stock adjustments, supplier restock logs, and counter sales receipts.</li>
          <li>Cashier shift opening/closing totals, language preference (English / Hausa), and staff transaction audit trails.</li>
        </ul>

        <h4>3. Commercial Confidentiality &amp; Strict Non-Disclosure</h4>
        <p>Merchant sales figures, profit margins, stock valuations, and supplier records belong exclusively to the subscribing Shop Owner. SyLogic operates isolated merchant tenants under OWASP-hardened controls and never shares or sells retail performance data to competitors or advertising networks.</p>

        <h4>4. Data Export, Retention &amp; Rights</h4>
        <p>Merchants may export sales/inventory logs or request account modification or deletion under NDPA 2023 by contacting <strong>sylogic2026@gmail.com</strong> (Subject: <em>"Market 360 Privacy Inquiry"</em>).</p>
      </div>
    `,
    helpdesk: {
      channel: 'Market 360 Retail Desk',
      email: 'sylogic2026@gmail.com',
      sla: 'Business & Peak Retail Hours Support',
      scope: 'Merchant pre-approval onboarding, Shop Owner / Sales Boy PIN & biometric setup, EN/HA configuration, and inventory import.'
    }
  },

  // =========================================================================
  // 3. FAM 360 — LIVE FLAGSHIP
  // =========================================================================
  {
    id: 'fam360',
    name: 'FAM 360',
    status: 'live',
    category: 'Enterprise Facility Administration',
    tagline: 'Facility Administration & Management Across 6 Role Portals',
    badge: 'Live 6-Portal Suite',
    icon: 'fa-building-shield',
    logoPath: './assets/fam360-mark.png',
    logoClass: 'w-12 h-12 object-contain',
    logoBadgeBg: 'bg-slate-100 border-sky-400/45',
    accentBg: 'from-blue-600/20 to-teal-500/10',
    accentText: 'text-sky-400',
    accentBorder: 'border-sky-500/35',
    liveUrl: 'https://fam360.ai.studio',
    demoUrl: './demos/fam360-demo.html?v=20261222',
    apkUrl: 'https://github.com/NASIRGALADANCI/sylogic-website/raw/main/downloads/fam360-v1.0.0.apk',
    apkLabel: 'Download Android APK (v1.0.0)',
    packageId: 'COM.SYLOGIC.FAM360',
    version: '1.0.0',
    platforms: ['Web App (PWA)', 'Android APK'],
    liveButtonLabel: 'Open FAM 360 Full Screen',
    hasLiveEmbed: true,
    hasVideo: true,
    videoPath: './assets/FAM360-Promo-Ad.mp4?v=20261222',
    videoTitle: 'FAM 360 — Official 6-Portal Facility Promo Ad',
    videoDuration: '0:52',
    summary:
      'Cloud-active enterprise facility administration platform (PWA & Android APK v1.0.0) uniting 6 isolated role portals—Staff, Service Officer, Field Technician, Facility Manager, Admin Manager, and SyLogic HQ Directorate—with 3-party sign-off, live FMPI scoring, and Nigerian Naira (₦) settlement.',
    rolePortals: [
      { title: '1. Staff Portal', desc: 'Staff workspace with Smart Privilege Detection for logging maintenance issues, 5-stage tracking & 5-star job verification.' },
      { title: '2. Service Officer Portal', desc: 'Service Officer & Head of Service (HoS) oversight for SLA approvals, inspections, 3-party sign-off & Naira voucher sign-offs.' },
      { title: '3. Field Technician Portal', desc: 'Field Technician execution across 8 disciplines & expanded trade presets (Generator Operator, HVAC, Electrical, Plumbing, Grounds, Janitorial, Carpentry).' },
      { title: '4. Facility Manager Portal', desc: 'Facility Manager & Facility Secretary command coordinating work orders, technician dispatch, live duty rosters, parts & FMPI KPIs.' },
      { title: '5. Admin Manager Portal', desc: 'Admin Manager (Admin Mgr) governance console managing facility users, 2-step invite onboarding, Google Cloud Sign-In controls & dual Naira billing.' },
      { title: '6. SyLogic HQ Directorate', desc: 'Sovereign HQ Directorate with SyLogic Staff Roster granular permissions, Flutterwave switchboard, Stalled Account guard & Dual Failsafe.' }
    ],
    features: [
      '6 strictly isolated portals: Staff, Service Officer, Field Technician, Facility Manager, Admin Manager & SyLogic HQ Directorate',
      '8 maintenance disciplines & expanded trade presets (Mechanical, Electrical, Civil, Janitorial, Carpentry, Plumbing, HVAC, Generator & Grounds)',
      '3-party verification sign-off (Staff, Service Officer, Head of Service) & live FMPI performance scoring',
      'Dual Nigerian Naira (₦) payment pathways (PCI-DSS Flutterwave Checkout & Direct Corporate Bank Transfer) + Stalled Account billing guard',
      'Offline PWA + Native Android APK (COM.SYLOGIC.FAM360 v1.0.0), Saved Device Profiles, 2-step onboarding EULA v2026.1, AES-256-GCM & FLAG_SECURE shield'
    ],
    overviewHtml: `
      <p class="text-slate-300 leading-relaxed mb-4">
        <strong class="text-white">FAM360</strong> (<em>Facility Administration &amp; Management by SyLogic Technologies Ltd</em>) orchestrates end-to-end corporate and estate facility operations through <strong class="text-sky-300">Smart Privilege Detection</strong>, <strong class="text-sky-300">Saved Device Profiles</strong>, and <strong class="text-sky-300">6 dedicated role-based portals</strong>—complete with 3-party verification sign-offs, live FMPI scoring, and Naira (₦) financial governance.
      </p>
      <div class="grid sm:grid-cols-2 gap-2.5 mb-4">
        <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-semibold text-sky-300 mb-0.5"><i class="fa-solid fa-user-tie mr-1.5 text-[11px]"></i>Portal 1 — Staff Workspace</div>
          <p class="text-[11.5px] text-slate-400">Auto-routed via Staff &amp; Officers gateway for submitting faults, tracking 5-stage progress &amp; completing 5-star closure.</p>
        </div>
        <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-semibold text-sky-300 mb-0.5"><i class="fa-solid fa-clipboard-check mr-1.5 text-[11px]"></i>Portal 2 — Service Officer (HoS)</div>
          <p class="text-[11.5px] text-slate-400">Service Officer &amp; Head of Service oversight managing SLA approvals, 3-party sign-off &amp; Naira (₦) voucher authorization.</p>
        </div>
        <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-semibold text-teal-300 mb-0.5"><i class="fa-solid fa-screwdriver-wrench mr-1.5 text-[11px]"></i>Portal 3 — Field Technician</div>
          <p class="text-[11.5px] text-slate-400">Field execution across 8 disciplines &amp; expanded trade presets (Generator Operator, HVAC, Electrical, Plumbing, Grounds, Janitorial, Carpentry).</p>
        </div>
        <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-semibold text-teal-300 mb-0.5"><i class="fa-solid fa-chart-gantt mr-1.5 text-[11px]"></i>Portal 4 — Facility Manager</div>
          <p class="text-[11.5px] text-slate-400">Facility Manager &amp; Secretary command overseeing dispatch timelines, live technician duty status, FMPI analytics &amp; parts approvals.</p>
        </div>
        <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-semibold text-indigo-300 mb-0.5"><i class="fa-solid fa-user-gear mr-1.5 text-[11px]"></i>Portal 5 — Admin Manager</div>
          <p class="text-[11.5px] text-slate-400">Admin Manager console (formerly IT Admin) controlling tenant onboarding, Google Cloud Sign-In toggle &amp; Dual Naira BillingModule.</p>
        </div>
        <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-semibold text-cyan-300 mb-0.5"><i class="fa-solid fa-crown mr-1.5 text-[11px]"></i>Portal 6 — SyLogic HQ Directorate</div>
          <p class="text-[11.5px] text-slate-400">Sovereign HQ Directorate featuring SyLogic Staff Roster granular permissions, Flutterwave switchboard, Stalled Account guard &amp; Dual Failsafe.</p>
        </div>
      </div>
      <div class="p-4 rounded-xl bg-sky-950/30 border border-sky-500/25 text-xs text-slate-300 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span class="font-semibold text-sky-300"><i class="fa-brands fa-android mr-1.5"></i>Multi-Platform Release (v1.0.0 &middot; OWASP MASVS v2026.1):</span>
          Offline PWA + Native Android APK (<code class="font-mono-tech text-cyan-300">COM.SYLOGIC.FAM360</code> &middot; Android 7.0+ / API 24&ndash;35) with AES-256-GCM, Biometrics/Passkeys, Saved Device Profiles, 15-min timeout &amp; <code class="font-mono-tech text-cyan-300">FLAG_SECURE</code> privacy shield.
        </div>
        <a href="https://github.com/NASIRGALADANCI/sylogic-website/raw/main/downloads/fam360-v1.0.0.apk" download class="btn-cyan px-3.5 py-1.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1.5 shrink-0">
          <i class="fa-solid fa-download text-[10px]"></i> Download APK
        </a>
      </div>
    `,
    policyAnchor: 'privacy-fam360',
    policyEffectiveDate: 'October 19, 2026 (NDPR & OWASP MASVS v2026.1)',
    policyTitle: 'FAM360 — Facility Administration & Management Privacy Policy',
    policyHtml: `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-800">
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30">Effective: October 19, 2026</span>
          <span class="text-xs font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">NDPR &amp; OWASP MASVS &bull; v2026.1</span>
        </div>
        <span class="text-xs text-slate-400">Operator: SyLogic Technologies Ltd / SESL</span>
      </div>
      <div class="policy-prose">
        <p>This Official Legal Disclosure &amp; Privacy Policy (<strong>Effective: October 19, 2026</strong>, aligned with <strong>FAM360 EULA &amp; Governance Gateway v2026.1</strong>) details how <strong>FAM360</strong> (<code>COM.SYLOGIC.FAM360</code>)—engineered by <strong>SyLogic Technologies Ltd</strong>, the enterprise software division of <strong>SYSTS Engineering Services Ltd. (SESL)</strong>—collects, compartmentalizes, and protects operational and personal data across its six independent role portals under <strong>NDPR / NDPA 2023</strong> and <strong>OWASP MASVS / MASTG</strong> standards.</p>

        <h4>§1. Six Independent Role Portals &amp; Governance Scope</h4>
        <p>FAM360 strictly segregates data and privileges across six portals: <strong>(1) Staff Workspace</strong>, <strong>(2) Service Officer Portal</strong>, <strong>(3) Field Technician Portal</strong>, <strong>(4) Facility Manager &amp; Secretary Portal</strong>, <strong>(5) Admin Manager Portal</strong> (formerly IT Admin), and <strong>(6) SyLogic HQ Directorate Portal</strong> (including the granular SyLogic Staff Roster). Smart Privilege Detection routes pre-approved users solely into their authorized portal scope.</p>

        <h4>§2. Onboarding, Saved Device Profiles, Maintenance &amp; FMPI Data</h4>
        <ul>
          <li><strong>Account &amp; Identity Records:</strong> Staff/Officer ID, Technician username &amp; trade specialty, 2-step post-onboarding password setup &amp; EULA v2026.1 acceptance logs, optional non-HQ Saved Device Profiles (never cached for HQ Directorate accounts), optional Google Cloud Sign-In (controlled by Admin Manager), and Passkey/Biometric flags.</li>
          <li><strong>8 Maintenance Categories:</strong> Work orders, diagnostic notes, job timelines, and photographic evidence across <em>Mechanical, Electrical, Civil, Janitorial, Carpentry, Plumbing, HVAC, and Others</em>.</li>
          <li><strong>3-Party Verification &amp; FMPI Audit Trail:</strong> Timestamped completion sign-offs by Staff, Service Officer, and Head of Service (HoS) used to compute the <strong>Facility Management Performance Index (FMPI)</strong>.</li>
        </ul>

        <h4>§3. Financial &amp; Dual Naira (₦ / NGN) Settlement Records</h4>
        <p>FAM360 logs job cost estimates, reimbursable expense vouchers, and Nigerian Naira (<strong>₦ / NGN</strong>) subscription &amp; disbursement references processed via <strong>Pathway 1 (PCI-DSS Level 1 Flutterwave Checkout)</strong> or <strong>Pathway 2 (Direct Corporate Bank Transfer proof verification)</strong>. Raw payment card numbers are never stored on FAM360 servers.</p>

        <h4>§4. OWASP MASVS Security Controls</h4>
        <ul>
          <li><strong>AES-256-GCM</strong> encryption (PBKDF2 100,000 iterations) at rest and strict TLS 1.2/1.3 HTTPS with certificate pinning in transit.</li>
          <li><strong>15-Minute Inactivity Timeout</strong> &amp; anti-brute-force rate limiting (5 failed attempts &rarr; 60-second lockout).</li>
          <li><strong>Hardware-Backed Key Storage</strong> (Android Keystore / iOS Secure Enclave) and configurable <strong><code>FLAG_SECURE</code> Privacy Shield</strong> blocking screenshots and screen recording on Android APK builds.</li>
          <li>Sovereign Master Key, Firebase Auth &amp; Dual Failsafe recovery protecting SyLogic HQ Directorate access.</li>
        </ul>

        <h4>§5. Zero Commercial Monetization &amp; Tenant Isolation</h4>
        <p>SyLogic enforces strict multi-tenant isolation and never sells, rents, or monetizes organizational facility data, staff profiles, FMPI metrics, or reimbursable financial logs to external parties.</p>

        <h4>§6. Retention &amp; Statutory Rights</h4>
        <p>Operational work orders, 3-party sign-off records, and Naira financial audit trails are preserved in line with organizational governance and statutory accounting obligations. Users may exercise NDPR / NDPA 2023 access, correction, or erasure rights via their <strong>Admin Manager</strong> or by emailing <strong>privacy@sylogic.io</strong>, <strong>compliance@sesl.ng</strong>, or <strong>sylogic2026@gmail.com</strong> (Subject: <em>"FAM360 Privacy Inquiry"</em>).</p>
      </div>
    `,
    helpdesk: {
      channel: 'FAM 360 Enterprise Desk',
      email: 'sylogic2026@gmail.com',
      secondaryContact: 'hq.support@sylogic.io · +234 800-SYLOGIC-HQ',
      sla: 'Dedicated 6-Portal, APK & FMPI Support',
      scope: '6-portal tenant onboarding, Admin Manager Google Sign-In & billing setup, Android APK v1.0.0 support, FMPI reporting, and Naira settlement workflows.'
    }
  },

  // =========================================================================
  // 4. BOOKAM — LIVE FLAGSHIP
  // =========================================================================
  {
    id: 'bookam',
    name: 'BookAM',
    status: 'live',
    category: 'Venue & Hospitality Booking',
    tagline: 'Check Live. Lock Fast. BookAM.',
    badge: 'Live Booking',
    icon: 'fa-location-dot',
    logoPath: './assets/bookam-logo.svg',
    logoClass: 'w-12 h-12 object-contain',
    logoBadgeBg: 'bg-slate-100 border-emerald-500/45',
    accentBg: 'from-emerald-600/20 to-cyan-600/10',
    accentText: 'text-emerald-400',
    accentBorder: 'border-emerald-500/35',
    liveUrl: 'https://bookam-sylogic.web.app/?app=1',
    websiteUrl: 'https://bookam-sylogic.web.app',
    apkUrl: 'https://github.com/NASIRGALADANCI/sylogic-website/raw/main/downloads/bookam-v1.0.0.apk',
    apkLabel: 'Download Android APK (v1.0.0)',
    packageId: 'com.sylogic.bookam',
    version: '1.0.0',
    platforms: ['Web App (PWA)', 'Android APK'],
    liveButtonLabel: 'Open BookAM Full Screen',
    hasLiveEmbed: true,
    hasVideo: false,
    summary:
      "Nigeria's unified venue and hospitality booking marketplace for Hotels, Event Centres, Banquet Halls, and Sports Centres across Kano, Lagos, and Abuja—featuring 24-hour escrow slot locks, Verified NIBSS NIP Bank Transfer + Instant Flutterwave checkout, and QR Gate Check-In passes.",
    portals: [
      { title: 'Customer Portal', desc: 'Live venue & map search across 4 categories, 24h slot locks, NIP proof upload or Instant Flutterwave checkout, Digital Receipts, WhatsApp sharing, Guest QR Pass & Gate Check-In.' },
      { title: 'Venue Owner Portal', desc: 'Live 30-min/hourly/daily/nightly slot scheduler, walk-in blocker, 1-click availability & NIP receipt verification, and venue registration.' },
      { title: 'SyLogic HQ Admin Portal', desc: 'CAC registration & bank due diligence vetting, per-venue commission rates with Naira (₦) caps, and escrow analytics dashboard.' }
    ],
    features: [
      'Real-time availability across Hotels, Event Centres, Banquet Halls & Sports Centres (Kano, Lagos, Abuja)',
      '24-hour Request-to-Book & escrow slot lock state machine eliminating double-bookings',
      'Dual Nigerian payment rails: Instant Flutterwave Checkout & Verified NIBSS NIP Bank Transfer',
      'Printable Digital Receipts, WhatsApp sharing, Guest QR Pass generator & Live Gate Check-In scanner',
      'Local-First Offline PWA + Native Kotlin Android APK (com.sylogic.bookam v1.0.0 · Android 7.0+ / SDK 35)'
    ],
    overviewHtml: `
      <p class="text-slate-300 leading-relaxed mb-4">
        <strong class="text-white">BookAM</strong> (<em>"Check Live. Lock Fast. BookAM."</em>) is Nigeria's unified venue and hospitality booking marketplace engineered by <strong class="text-emerald-300">SyLogic Technologies Ltd</strong> (Enterprise Software Branch of SESL) for <strong>Hotels</strong>, <strong>Event Centres</strong>, <strong>Banquet Halls</strong>, and <strong>Sports Centres</strong> across Kano, Lagos, and Abuja.
      </p>
      <div class="grid sm:grid-cols-3 gap-3 mb-5">
        <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-mono-tech uppercase tracking-wider text-emerald-400 mb-1">1. Customer Portal</div>
          <p class="text-xs text-slate-300 leading-relaxed">Interactive map &amp; grid explorer, 24h escrow slot lock, Flutterwave or NIP bank transfer receipt upload, WhatsApp sharing, and Guest QR Gate Check-In.</p>
        </div>
        <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-mono-tech uppercase tracking-wider text-cyan-400 mb-1">2. Venue Owner Portal</div>
          <p class="text-xs text-slate-300 leading-relaxed">Live 30-min, hourly, daily, or nightly slot scheduler with walk-in blocking, 1-click availability approval, and NIP transfer verification.</p>
        </div>
        <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-mono-tech uppercase tracking-wider text-sky-400 mb-1">3. SyLogic HQ Admin</div>
          <p class="text-xs text-slate-300 leading-relaxed">CAC &amp; receiving bank due diligence vetting, per-venue commission &amp; Naira (₦) cap governance, and escrow settlement analytics.</p>
        </div>
      </div>
      <div class="p-4 rounded-xl bg-emerald-950/25 border border-emerald-500/25 text-xs text-slate-300 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span class="font-semibold text-emerald-300"><i class="fa-brands fa-android mr-1.5"></i>Multi-Platform Release (v1.0.0):</span>
          Local-First Offline PWA + Native Kotlin Android APK (<code class="font-mono-tech text-cyan-300">com.sylogic.bookam</code> · Android 7.0+ / API 24–35).
        </div>
        <a href="https://github.com/NASIRGALADANCI/sylogic-website/raw/main/downloads/bookam-v1.0.0.apk" download class="btn-cyan px-3.5 py-1.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1.5 shrink-0">
          <i class="fa-solid fa-download text-[10px]"></i> Download APK
        </a>
      </div>
    `,
    policyAnchor: 'privacy-bookam',
    policyEffectiveDate: '2026 NDPA 2023 Compliant Privacy Policy & EULA',
    policyTitle: 'BookAM — Venue & Hospitality Booking Privacy Policy',
    policyHtml: `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-800">
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">NDPA 2023 Compliant</span>
          <span class="text-xs font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">v1.0.0 &bull; PWA &amp; Android APK</span>
        </div>
        <span class="text-xs text-slate-400">Operator: SyLogic Technologies Ltd / SESL</span>
      </div>
      <div class="policy-prose">
        <p>This Privacy Policy &amp; Booking Governance Disclosure governs personal, booking, payment-verification, and venue due-diligence information processed within <strong>BookAM</strong> (<code>com.sylogic.bookam</code>), developed by <strong>SyLogic Technologies Ltd</strong>, the enterprise software branch of <strong>SYSTS Engineering Services Ltd. (SESL)</strong>, in compliance with the <strong>Nigeria Data Protection Act (NDPA 2023)</strong>.</p>

        <h4>1. Booking &amp; Customer Portal Information</h4>
        <ul>
          <li><strong>Customer &amp; Guest Details:</strong> Customer name, phone/WhatsApp contact, email address, selected venue/slot timestamps, 24-hour slot-lock state, and named/numbered Guest QR Check-In pass identifiers.</li>
          <li><strong>Payment Verification Records:</strong> Nigerian Naira (₦ / NGN) booking totals, Flutterwave transaction references (card/USSD/transfer handled under PCI-DSS by Flutterwave—BookAM never stores raw card credentials), and user-uploaded NIBSS NIP bank transfer proof receipts for venue confirmation.</li>
        </ul>

        <h4>2. Venue Owner &amp; CAC Due Diligence Data</h4>
        <p>Venue owners registering Hotels, Event Centres, Banquet Halls, or Sports Centres provide facility descriptions, slot schedules, corporate CAC vetting details, and designated receiving bank account information reviewed strictly inside the SyLogic HQ Admin Portal to prevent fraudulent listings.</p>

        <h4>3. Local-First PWA &amp; Android App Permissions</h4>
        <p>BookAM supports local-first offline caching for rapid booking recall and digital receipt viewing. Optional camera access on the Android APK or web browser is utilized solely for scanning Guest QR Gate Check-In passes and uploading NIP transfer receipts.</p>

        <h4>4. Zero Commercial Sale, Retention &amp; Statutory Rights</h4>
        <p>SyLogic never sells or rents customer booking histories, guest lists, or venue financial data to external marketers. Records are retained for escrow auditing and statutory financial compliance. Exercise your NDPA 2023 access, correction, or erasure rights by contacting <strong>privacy@sylogic.io</strong>, <strong>compliance@sesl.ng</strong>, or <strong>sylogic2026@gmail.com</strong>.</p>
      </div>
    `,
    helpdesk: {
      channel: 'BookAM Booking & Venue Desk',
      email: 'sylogic2026@gmail.com',
      secondaryContact: 'hq.support@sylogic.io · WhatsApp +234 800 795 6442',
      sla: '24h Escrow, Venue Vetting & APK Support',
      scope: 'Venue CAC onboarding, 24h slot-lock & NIP transfer verification, Flutterwave checkout, QR gate check-in, and Android APK v1.0.0 assistance.'
    }
  },

  // =========================================================================
  // 5. SES CAREPOINT — IN PROGRESS
  // =========================================================================
  {
    id: 'carepoint',
    name: 'SES CarePoint',
    status: 'in_progress',
    category: 'Healthcare & Clinical Ops',
    tagline: 'Hospital Nurse Call & Patient Management',
    badge: 'In Progress',
    icon: 'fa-heart-pulse',
    logoPath: null,
    accentBg: 'from-amber-500/20 to-sky-600/10',
    accentText: 'text-amber-300',
    accentBorder: 'border-amber-500/35',
    liveUrl: 'https://ses-carepoint.ai.studio',
    liveButtonLabel: 'Request Early Access',
    hasLiveEmbed: false,
    hasVideo: false,
    summary:
      'Currently in active development — clinical ward coordination platform uniting real-time bedside nurse call escalation, priority triage, and patient admission workflows for hospitals and clinics.',
    features: [
      'Bedside nurse call alerts with Routine, Urgent, and Code priority triage',
      'Centralized nursing station response board & automated escalation timers',
      'Digital patient intake, ward/bed allocation & shift handover tracking',
      'Clinical audit analytics & ward response-time reporting (In Progress)',
      'Designed alongside SESL healthcare & S-DRAPE clinical product lines'
    ],
    overviewHtml: `
      <div class="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-xs text-amber-200 mb-4 flex items-center gap-2.5">
        <i class="fa-solid fa-helmet-safety text-amber-400"></i>
        <span><strong>Development Status: In Progress.</strong> SES CarePoint is currently undergoing clinical workflow refinement and hospital pilot preparation. Submit a deployment request to join our early-access hospital pilot program.</span>
      </div>
      <p class="text-slate-300 leading-relaxed mb-4">
        <strong class="text-white">SES CarePoint</strong> bridges bedside patient responsiveness with structured clinical ward operations—built alongside SYSTS Engineering's healthcare ecosystem to shorten nurse response latency and elevate patient safety.
      </p>
      <div class="grid sm:grid-cols-2 gap-3">
        <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-mono-tech uppercase tracking-wider text-sky-400 mb-1">Smart Nurse Call Routing</div>
          <p class="text-xs text-slate-300 leading-relaxed">Prioritizes patient call alerts by severity, displays exact ward/bed location, and logs acknowledgment-to-resolution latency.</p>
        </div>
        <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-mono-tech uppercase tracking-wider text-amber-300 mb-1">Ward &amp; Shift Continuity</div>
          <p class="text-xs text-slate-300 leading-relaxed">Monitors bed occupancy, scheduled nursing tasks, and structured shift handover summaries from a unified station dashboard.</p>
        </div>
      </div>
    `,
    policyAnchor: 'privacy-carepoint',
    policyEffectiveDate: '2026 Clinical Pilot Privacy Framework (In Progress)',
    policyTitle: 'SES CarePoint — Clinical & Patient Data Privacy Policy',
    policyHtml: `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-800">
        <span class="text-xs font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">In Progress &bull; Healthcare Data Framework</span>
        <span class="text-xs text-slate-400">Operator: SyLogic / SESL</span>
      </div>
      <div class="policy-prose">
        <p><strong>SES CarePoint</strong> is being engineered under strict clinical confidentiality principles so deploying hospitals and clinics retain complete ownership and control of all patient workflow and nurse call records.</p>
        <h4>1. Clinical &amp; Operational Scope</h4>
        <ul>
          <li>Ward/bed assignment references, bedside nurse call priority logs, acknowledgment timestamps, and escalation histories.</li>
          <li>Authorized nursing staff role credentials and clinical shift handover logs.</li>
        </ul>
        <h4>2. Encryption, Isolation &amp; Pilot Governance</h4>
        <p>All clinical communications are designed for TLS encryption in transit, AES-256 encryption at rest, strict ward-level RBAC, and zero secondary commercial use. Pilot hospital inquiries may be directed to <strong>sylogic2026@gmail.com</strong>.</p>
      </div>
    `,
    helpdesk: {
      channel: 'SES CarePoint Pilot Desk',
      email: 'sylogic2026@gmail.com',
      sla: 'In Progress • Hospital Pilot Onboarding',
      scope: 'Early-access hospital demos, ward display requirements, and clinical workflow consultation.'
    }
  },

  // =========================================================================
  // 5. SFACTORY — IN PROGRESS (INTERNAL MES)
  // =========================================================================
  {
    id: 'sfactory',
    name: 'SFACTORY',
    status: 'in_progress',
    internalOnly: true,
    category: 'Industrial Automation & S-DRAPE Ops',
    tagline: 'Internal Factory Automation & Lot Batching for S-DRAPE Manufacturing',
    badge: 'In Progress • Internal MES',
    icon: 'fa-industry',
    logoPath: null,
    accentBg: 'from-amber-500/15 to-teal-600/10',
    accentText: 'text-teal-300',
    accentBorder: 'border-amber-500/30',
    liveUrl: null,
    liveButtonLabel: 'Request Enterprise Access',
    hasLiveEmbed: false,
    hasVideo: false,
    summary:
      'Currently in active development — internal MES and lot-batching engine being engineered for SYSTS Engineering Services Ltd. (SESL) S-DRAPE medical manufacturing lines to digitize raw-material genealogy and sterile QA gates.',
    features: [
      'Serialized lot batching & batch genealogy for S-DRAPE medical production lines',
      'Digital raw-material polymer intake & resin traceability certification logs',
      'In-process QA/QC inspection gates with non-conformance hold workflows',
      'Shift yield analytics, machine uptime telemetry & scrap-reduction dashboards',
      'Private cloud-synced production audit trails (In Progress)'
    ],
    overviewHtml: `
      <div class="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-xs text-amber-200 mb-4 flex items-center gap-2.5">
        <i class="fa-solid fa-gears text-amber-400"></i>
        <span><strong>Development Status: In Progress (Internal MES).</strong> SFACTORY is actively being built for SESL's S-DRAPE industrial production lines and custom factory automation deployments.</span>
      </div>
      <p class="text-slate-300 leading-relaxed mb-4">
        <strong class="text-white">SFACTORY</strong> is SyLogic's dedicated industrial manufacturing execution system powering <strong class="text-teal-300">S-DRAPE</strong> medical drape production at SYSTS Engineering Services Ltd. (SESL).
      </p>
      <div class="grid sm:grid-cols-2 gap-3">
        <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-mono-tech uppercase tracking-wider text-teal-400 mb-1">Precision Lot Batching</div>
          <p class="text-xs text-slate-300 leading-relaxed">Assigns traceable batch IDs from raw polymer intake through extrusion, cutting, packaging, and final sterile QA release.</p>
        </div>
        <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-mono-tech uppercase tracking-wider text-cyan-400 mb-1">Shop-Floor to Cloud</div>
          <p class="text-xs text-slate-300 leading-relaxed">Links production stations with cloud quality analytics for shift throughput, defect thresholds, and compliance reporting.</p>
        </div>
      </div>
    `,
    policyAnchor: 'privacy-sfactory',
    policyEffectiveDate: '2026 Internal Industrial Governance (In Progress)',
    policyTitle: 'SFACTORY — Industrial Automation & Manufacturing Data Policy',
    policyHtml: `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-800">
        <span class="text-xs font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">In Progress &bull; Internal MES Governance</span>
        <span class="text-xs text-slate-400">Operator: SyLogic / SESL Internal Operations</span>
      </div>
      <div class="policy-prose">
        <p><strong>SFACTORY</strong> is an internal manufacturing execution and lot-batching platform under development for SYSTS Engineering Services Ltd. (SESL) S-DRAPE production lines and private industrial deployments.</p>
        <h4>1. Production &amp; Personnel Telemetry</h4>
        <ul>
          <li>Production lot IDs, raw polymer batch records, machine parameters, shift output metrics, and QA/QC supervisor sign-offs.</li>
          <li>Authorized plant operator access IDs and quality-assurance audit trails.</li>
        </ul>
        <h4>2. Proprietary Industrial Confidentiality</h4>
        <p>Manufacturing formulas, S-DRAPE yields, and quality telemetry are protected as confidential industrial assets behind private authentication and encrypted cloud synchronization. Direct inquiries to <strong>sylogic2026@gmail.com</strong>.</p>
      </div>
    `,
    helpdesk: {
      channel: 'SFACTORY Industrial Ops Desk',
      email: 'sylogic2026@gmail.com',
      sla: 'In Progress • Internal Plant & Enterprise MES',
      scope: 'S-DRAPE lot batching architecture, QA gate workflows, and custom factory automation inquiries.'
    }
  }
];
