/**
 * SyLogic Corporate Website — Product Catalog, Privacy Policies & Helpdesk Data
 * All media paths are strictly relative for zero-build static deployment.
 */

window.SYLOGIC_CONFIG = {
  brandName: 'SyLogic',
  tagline: 'Everyday Needs, Connected.',
  parentCompany: 'SYSTS Engineering Services Ltd. (SESL)',
  parentWebsite: 'https://www.systsengineering.com/',
  contactEmail: 'sesplastics@gmail.com',
  supportEmail: 'sylogic2026@gmail.com',
  domainUrl: 'https://sylogic.systsengineering.com',
  logoPngPath: './assets/sylogic-logo.png',
  logoSvgPath: './assets/sylogic-logo.svg',
  tsaroVideoPath: './assets/LATEST TSARO AD 1210.mp4'
};

window.SYLOGIC_APPS = [
  {
    id: 'tsaro',
    name: 'Tsaro',
    category: 'Security & Emergency Response',
    tagline: 'Estate Access Control & Emergency SOS',
    badge: 'Live Cloud Platform',
    statusColor: 'emerald',
    icon: 'fa-shield-halved',
    accentBg: 'from-cyan-500/20 to-sky-600/10',
    accentText: 'text-cyan-400',
    accentBorder: 'border-cyan-500/30',
    liveUrl: 'https://tsaro-estate-access-emergency-response-platform-716514168796.us-west1.run.app',
    liveButtonLabel: 'Launch Tsaro Platform',
    hasVideo: true,
    videoPath: './assets/LATEST TSARO AD 1210.mp4',
    summary:
      'Next-generation gated community security combining digital visitor clearance, real-time gate verification, and one-tap Emergency SOS dispatch for residents and estate security teams.',
    features: [
      'Time-bound digital visitor passes, QR verification & gate check-in/out logs',
      'One-tap Emergency SOS panic trigger with instant estate control-room alerts',
      'Resident household directory, domestic staff registry & vehicle access records',
      'Live security guard dashboard with shift handover & incident audit trails',
      'Automated estate broadcast notifications and emergency escalation routing'
    ],
    overviewHtml: `
      <p class="text-slate-300 leading-relaxed mb-4">
        <strong class="text-white">Tsaro</strong> modernizes residential estate and gated-facility security by replacing paper gate logs and slow phone confirmations with an encrypted, real-time access control and emergency response platform engineered by SyLogic.
      </p>
      <div class="grid sm:grid-cols-2 gap-3 mb-5">
        <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-mono-tech uppercase tracking-wider text-cyan-400 mb-1">Access Governance</div>
          <p class="text-xs text-slate-300 leading-relaxed">Residents generate verified digital entry tokens for guests, couriers, and contractors with instant arrival notifications and exit tracking.</p>
        </div>
        <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-mono-tech uppercase tracking-wider text-rose-400 mb-1">Emergency SOS Dispatch</div>
          <p class="text-xs text-slate-300 leading-relaxed">In critical incidents, residents activate an SOS alert that transmits unit metadata and high-priority distress signals directly to estate security responders.</p>
        </div>
      </div>
      <div class="p-4 rounded-xl bg-cyan-950/25 border border-cyan-500/25 text-xs text-slate-300">
        <span class="font-semibold text-cyan-300"><i class="fa-solid fa-cloud-bolt mr-1.5"></i>Deployment Architecture:</span>
        Cloud-hosted multi-estate platform with isolated estate tenants, role-based guard terminals, and mobile-first resident access.
      </div>
    `,
    policyAnchor: 'privacy-tsaro',
    policyEffectiveDate: 'September 13, 2026',
    policyTitle: 'Tsaro — Estate Access Control & Emergency SOS Privacy Policy',
    policyHtml: `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-800">
        <span class="text-xs font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">Effective Date: September 13, 2026</span>
        <span class="text-xs text-slate-400">Operator: SyLogic / SYSTS Engineering Services Ltd. (SESL)</span>
      </div>
      <div class="policy-prose">
        <p>This Privacy Policy governs the collection, processing, storage, and protection of personal and operational information within <strong>Tsaro</strong>, the Estate Access Control and Emergency SOS platform developed and operated by <strong>SyLogic</strong>, the enterprise software division of <strong>SYSTS Engineering Services Ltd. (SESL)</strong>. By registering an estate, activating a resident account, operating a guard terminal, or presenting a visitor pass through Tsaro, you acknowledge the practices described in this policy effective <strong>September 13, 2026</strong>.</p>

        <h4>1. Scope & Data Controllers</h4>
        <p>When Tsaro is deployed for a residential estate, business park, or managed compound, the Estate Management Association or Facility Operator acts as the primary Data Controller for resident and visitor rosters, while SyLogic (SESL) operates as the authorized Data Processor and Platform Provider maintaining cloud infrastructure, security controls, and software availability.</p>

        <h4>2. Categories of Information Collected</h4>
        <ul>
          <li><strong>Resident & Account Identity Data:</strong> Full name, residential unit or plot identifier, verified phone number, email address, household role, and authentication credentials.</li>
          <li><strong>Visitor & Contractor Access Records:</strong> Guest full name, host unit reference, generated access code/QR token, purpose of visit, optional vehicle plate number, check-in timestamp, and check-out timestamp recorded by estate security personnel.</li>
          <li><strong>Emergency SOS & Safety Telemetry:</strong> Alert trigger timestamp, incident category (Security, Medical, Fire, or General Distress), unit location metadata, device-supplied geolocation coordinates (collected <em>only</em> when an SOS alert is actively triggered and permitted by the user), and responder resolution logs.</li>
          <li><strong>Guard & Administrative Audit Logs:</strong> Operator ID, gate terminal session metadata, pass validation timestamps, and estate configuration updates for accountability and anti-tampering compliance.</li>
          <li><strong>Technical & Diagnostic Data:</strong> Encrypted session tokens, device OS/browser type, push notification tokens, and anonymized uptime telemetry used strictly to maintain platform reliability.</li>
        </ul>

        <h4>3. Purpose & Lawful Basis of Processing</h4>
        <ul>
          <li>Authenticating residents, domestic staff, and authorized visitors entering and exiting controlled premises.</li>
          <li>Delivering low-latency Emergency SOS notifications to designated estate security desks and authorized emergency contacts.</li>
          <li>Maintaining verifiable entry/exit audit trails to protect community safety and resolve security incidents.</li>
          <li>Preventing unauthorized access, credential sharing abuse, and system intrusion.</li>
        </ul>

        <h4>4. Location & Real-Time SOS Data Protection</h4>
        <p>Tsaro does <strong>not</strong> perform continuous background GPS tracking of residents or visitors. Location data is processed exclusively during an active Emergency SOS event to help first responders and estate guards pinpoint the distress origin swiftly, and is sealed within the estate's encrypted incident log once the emergency is cleared.</p>

        <h4>5. Data Sharing & Strict Non-Monetization</h4>
        <p>SyLogic does <strong>not</strong> sell, rent, or trade resident, visitor, or security records to third-party advertisers or data brokers. Data is shared strictly with:</p>
        <ul>
          <li>Authorized estate administrators and on-duty security personnel scoped strictly to your specific estate tenant.</li>
          <li>Designated emergency response services or nominated emergency contacts when an SOS alert is initiated.</li>
          <li>Encrypted cloud hosting, SMS/push notification gateways, and infrastructure sub-processors bound by confidentiality and data-processing agreements.</li>
          <li>Competent law enforcement or judicial authorities solely when compelled by a valid legal mandate.</li>
        </ul>

        <h4>6. Security Safeguards & Tenant Isolation</h4>
        <p>All Tsaro traffic is encrypted in transit via TLS 1.2/1.3 and sensitive records are encrypted at rest. Each estate operates within a logically isolated tenant boundary enforced by role-based access control (RBAC), short-lived cryptographic visitor tokens, and immutable security audit logs.</p>

        <h4>7. Data Retention & Erasure</h4>
        <ul>
          <li><strong>Visitor Pass & Gate Logs:</strong> Retained according to estate governance policy (default 90 to 365 days) for security auditing, after which records are automatically purged or anonymized.</li>
          <li><strong>Emergency SOS Incident Logs:</strong> Retained for up to 24 months to support safety reviews, insurance verification, or legal compliance unless earlier lawful deletion is requested by the estate controller.</li>
          <li><strong>Resident Accounts:</strong> Deactivated promptly upon move-out confirmation by estate management and purged in accordance with statutory retention schedules.</li>
        </ul>

        <h4>8. Your Privacy Rights</h4>
        <p>In alignment with the Nigeria Data Protection Act (NDPA) and international privacy standards, users have the right to request access to their personal records, correct inaccurate profile details, withdraw optional notification permissions, and request deletion of account data through their Estate Administrator or by contacting SyLogic Data Privacy Support at <strong>sylogic2026@gmail.com</strong>.</p>

        <h4>9. Policy Updates & Contact</h4>
        <p>Material revisions to this September 13, 2026 Tsaro Privacy Policy will be communicated via in-app notices and updated on this official SyLogic portal. Direct privacy inquiries to <strong>sylogic2026@gmail.com</strong> with the subject line <em>"Tsaro Privacy Inquiry"</em>.</p>
      </div>
    `,
    helpdesk: {
      channel: 'Tsaro Security & SOS Desk',
      email: 'sylogic2026@gmail.com',
      sla: 'Priority 24/7 SOS & Gate Ops Support',
      scope: 'Estate onboarding, guard terminal setup, QR pass troubleshooting, and SOS escalation testing.'
    }
  },
  {
    id: 'carepoint',
    name: 'SES CarePoint',
    category: 'Healthcare & Clinical Ops',
    tagline: 'Hospital Nurse Call & Patient Management',
    badge: 'Live Healthcare App',
    statusColor: 'cyan',
    icon: 'fa-heart-pulse',
    accentBg: 'from-sky-500/20 to-blue-600/10',
    accentText: 'text-sky-400',
    accentBorder: 'border-sky-500/30',
    liveUrl: 'https://ses-carepoint.ai.studio',
    liveButtonLabel: 'Launch SES CarePoint',
    hasVideo: false,
    summary:
      'Clinical ward coordination platform uniting real-time nurse call escalation, bedside request tracking, and streamlined patient admission workflows for modern hospitals and clinics.',
    features: [
      'Instant bedside nurse call alerts with priority triage (Routine, Urgent, Code)',
      'Centralized nursing station board tracking response times & shift handovers',
      'Digital patient intake, ward/bed allocation & care-plan task tracking',
      'Clinical escalation timers ensuring unattended patient calls escalate automatically',
      'Audit-ready shift analytics and ward performance reporting for hospital leadership'
    ],
    overviewHtml: `
      <p class="text-slate-300 leading-relaxed mb-4">
        <strong class="text-white">SES CarePoint</strong> bridges bedside patient responsiveness with structured clinical ward operations. Built alongside SYSTS Engineering's healthcare product ecosystem, it empowers nursing stations to respond faster, coordinate handovers accurately, and elevate patient safety metrics.
      </p>
      <div class="grid sm:grid-cols-2 gap-3 mb-5">
        <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-mono-tech uppercase tracking-wider text-sky-400 mb-1">Smart Nurse Call Routing</div>
          <p class="text-xs text-slate-300 leading-relaxed">Prioritizes patient call alerts by severity, displays exact ward and bed location, and records acknowledgment-to-resolution latency.</p>
        </div>
        <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-mono-tech uppercase tracking-wider text-emerald-400 mb-1">Ward & Patient Flow</div>
          <p class="text-xs text-slate-300 leading-relaxed">Monitors bed occupancy, scheduled nursing tasks, vital-check reminders, and smooth discharge turnover from a unified clinical view.</p>
        </div>
      </div>
      <div class="p-4 rounded-xl bg-sky-950/25 border border-sky-500/25 text-xs text-slate-300">
        <span class="font-semibold text-sky-300"><i class="fa-solid fa-hospital mr-1.5"></i>Built for Clinical Environments:</span>
        Designed for general hospitals, maternity wards, specialist clinics, and diagnostic centers requiring low-friction clinical workflows.
      </div>
    `,
    policyAnchor: 'privacy-carepoint',
    policyEffectiveDate: '2026 Master Healthcare Addendum',
    policyTitle: 'SES CarePoint — Clinical & Patient Data Privacy Policy',
    policyHtml: `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-800">
        <span class="text-xs font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30">Healthcare Data Addendum</span>
        <span class="text-xs text-slate-400">Operator: SyLogic / SESL</span>
      </div>
      <div class="policy-prose">
        <p><strong>SES CarePoint</strong> processes hospital workflow data, nurse call events, and authorized patient care records strictly on behalf of deploying healthcare institutions. Hospitals and clinics retain full legal ownership and control of all clinical records entered into their dedicated tenant.</p>
        <h4>1. Clinical & Operational Data Processed</h4>
        <ul>
          <li>Bed assignment metadata, nurse call request categories, response timestamps, and escalation records.</li>
          <li>Authorized patient admission identifiers and nursing task logs required for shift continuity.</li>
          <li>Clinician and nursing staff role credentials, ward assignments, and audit access trails.</li>
        </ul>
        <h4>2. Confidentiality & Role-Restricted Access</h4>
        <p>Access to ward dashboards and patient care queues is governed by strict role-based permissions. All clinical data transmissions are encrypted via TLS, and SyLogic never uses healthcare facility data for advertising, profiling, or unauthorized third-party sharing.</p>
        <h4>3. Retention & Institutional Control</h4>
        <p>Retention schedules follow the deploying hospital's medical records governance policy and applicable healthcare data protection laws. Institutional administrators may export or request secure deletion of tenant records via <strong>sylogic2026@gmail.com</strong>.</p>
      </div>
    `,
    helpdesk: {
      channel: 'SES CarePoint Clinical Desk',
      email: 'sylogic2026@gmail.com',
      sla: 'High-Priority Hospital Ops SLA',
      scope: 'Ward display configuration, nurse call routing rules, staff role onboarding, and clinical workflow training.'
    }
  },
  {
    id: 'market360',
    name: 'Market 360',
    category: 'Retail & Commerce Ops',
    tagline: 'Retail Inventory & POS Operations',
    badge: 'Live Commerce App',
    statusColor: 'amber',
    icon: 'fa-store',
    accentBg: 'from-amber-500/20 to-orange-600/10',
    accentText: 'text-amber-400',
    accentBorder: 'border-amber-500/30',
    liveUrl: 'https://market-360.ai.studio',
    liveButtonLabel: 'Launch Market 360',
    hasVideo: false,
    summary:
      'End-to-end retail point-of-sale, real-time stock ledger, supplier replenishment, and multi-branch sales analytics built for supermarkets, pharmacies, and wholesale distributors.',
    features: [
      'High-speed barcode/SKU checkout POS with digital & thermal receipt support',
      'Live inventory ledger with automated low-stock alerts & expiry monitoring',
      'Multi-store branch synchronization, stock transfers & supplier purchase orders',
      'Cashier shift reconciliation, margin tracking & daily revenue summaries',
      'Role-locked manager overrides, discount controls & shrinkage audit reports'
    ],
    overviewHtml: `
      <p class="text-slate-300 leading-relaxed mb-4">
        <strong class="text-white">Market 360</strong> gives retail operators complete command over every shelf, cashier counter, and warehouse transfer. Built for high-turnover commerce, it eliminates stockouts, simplifies daily reconciliation, and delivers live profit visibility.
      </p>
      <div class="grid sm:grid-cols-2 gap-3 mb-5">
        <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-mono-tech uppercase tracking-wider text-amber-400 mb-1">Unified POS & Stock Sync</div>
          <p class="text-xs text-slate-300 leading-relaxed">Every counter checkout instantaneously updates central inventory counts, recalculates reorder thresholds, and logs cashier shift totals.</p>
        </div>
        <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-mono-tech uppercase tracking-wider text-cyan-400 mb-1">Executive Margin Insights</div>
          <p class="text-xs text-slate-300 leading-relaxed">Track fast-moving SKUs, supplier lead times, branch comparisons, and net margins from any desktop or mobile browser.</p>
        </div>
      </div>
      <div class="p-4 rounded-xl bg-amber-950/20 border border-amber-500/25 text-xs text-slate-300">
        <span class="font-semibold text-amber-300"><i class="fa-solid fa-barcode mr-1.5"></i>Multi-Outlet Ready:</span>
        Scale effortlessly from a single retail outlet to a distributed chain of stores with centralized pricing and role permissions.
      </div>
    `,
    policyAnchor: 'privacy-market360',
    policyEffectiveDate: '2026 Master Commerce Addendum',
    policyTitle: 'Market 360 — Retail & POS Operations Privacy Policy',
    policyHtml: `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-800">
        <span class="text-xs font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">Retail & POS Addendum</span>
        <span class="text-xs text-slate-400">Operator: SyLogic / SESL</span>
      </div>
      <div class="policy-prose">
        <p><strong>Market 360</strong> safeguards commercial inventory, point-of-sale transactions, supplier directories, and staff accounts belonging to subscribing retail businesses.</p>
        <h4>1. Commercial & Transaction Data</h4>
        <ul>
          <li>Product catalogs, SKU pricing, stock movements, purchase orders, and branch inventory adjustments.</li>
          <li>Point-of-sale receipt records, payment method tags, cashier shift summaries, and optional customer loyalty contacts.</li>
          <li>Employee user accounts, role permissions, and manager override audit trails.</li>
        </ul>
        <h4>2. Commercial Confidentiality</h4>
        <p>Merchant sales volumes, supplier pricing, and inventory valuations are strictly confidential to the subscribing business tenant. SyLogic does not disclose merchant commercial metrics to competitors or external marketing networks.</p>
        <h4>3. Export & Account Closure</h4>
        <p>Retail operators retain full ownership of their sales and stock ledgers and may export records or request tenant termination at any time via <strong>sylogic2026@gmail.com</strong>.</p>
      </div>
    `,
    helpdesk: {
      channel: 'Market 360 Retail Desk',
      email: 'sylogic2026@gmail.com',
      sla: 'Business & Peak Retail Hours Support',
      scope: 'SKU catalog import, barcode/POS hardware guidance, multi-branch sync, and cashier permission setup.'
    }
  },
  {
    id: 'fam360',
    name: 'FAM 360',
    category: 'Facility Administration',
    tagline: 'Facility Administration & Management Across 6 Role Portals',
    badge: '6-Portal Enterprise Suite',
    statusColor: 'violet',
    icon: 'fa-building-shield',
    accentBg: 'from-indigo-500/20 to-cyan-500/10',
    accentText: 'text-indigo-400',
    accentBorder: 'border-indigo-500/30',
    liveUrl: 'https://fam360.ai.studio',
    liveButtonLabel: 'Launch FAM 360',
    hasVideo: false,
    summary:
      'Comprehensive facility administration suite orchestrating assets, preventive maintenance, service charges, vendor dispatch, security coordination, and occupant requests across 6 dedicated role portals.',
    rolePortals: [
      { title: '1. Super Admin Portal', desc: 'Multi-site governance, tenant provisioning, global SLA policies & full audit oversight.' },
      { title: '2. Facility Manager Portal', desc: 'Work-order dispatch, preventive asset scheduling, vendor KPIs & operational dashboards.' },
      { title: '3. Maintenance & Tech Portal', desc: 'Mobile ticket checklists, spare-parts consumption, photo proof of completion & asset logs.' },
      { title: '4. Occupant / Tenant Portal', desc: 'Self-service maintenance tickets, utility/service statements, announcements & facility bookings.' },
      { title: '5. Finance & Billing Portal', desc: 'Service charge invoicing, automated arrears tracking, vendor payouts & ledger exports.' },
      { title: '6. Security & Access Portal', desc: 'Contractor clearance, delivery dock verification, incident logs & patrol checkpoints.' }
    ],
    features: [
      '6 specialized role portals with strict role-based data isolation & workflows',
      'Preventive & reactive maintenance ticketing with SLA escalation timers',
      'Complete physical asset registry, warranty tracking & lifecycle cost history',
      'Automated service charge billing, utility metering & financial reconciliation',
      'Vendor/contractor SLA scoring, work-permit approvals & executive KPI reporting'
    ],
    overviewHtml: `
      <p class="text-slate-300 leading-relaxed mb-4">
        <strong class="text-white">FAM 360</strong> unifies every stakeholder involved in running commercial complexes, corporate campuses, residential estates, and industrial parks into one synchronized ecosystem powered by <strong class="text-cyan-300">6 dedicated role portals</strong>.
      </p>
      <div class="grid sm:grid-cols-2 gap-2.5 mb-5">
        <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-semibold text-cyan-300 mb-0.5"><i class="fa-solid fa-crown mr-1.5 text-[11px]"></i>1. Super Admin Portal</div>
          <p class="text-[11.5px] text-slate-400">Multi-site governance, role controls, SLA configuration & compliance logs.</p>
        </div>
        <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-semibold text-cyan-300 mb-0.5"><i class="fa-solid fa-clipboard-list mr-1.5 text-[11px]"></i>2. Facility Manager Portal</div>
          <p class="text-[11.5px] text-slate-400">Work-order routing, preventive maintenance calendars & asset telemetry.</p>
        </div>
        <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-semibold text-cyan-300 mb-0.5"><i class="fa-solid fa-screwdriver-wrench mr-1.5 text-[11px]"></i>3. Maintenance & Tech Portal</div>
          <p class="text-[11.5px] text-slate-400">Field job cards, inspection checklists, parts logs & completion photos.</p>
        </div>
        <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-semibold text-cyan-300 mb-0.5"><i class="fa-solid fa-users mr-1.5 text-[11px]"></i>4. Occupant / Tenant Portal</div>
          <p class="text-[11.5px] text-slate-400">Issue reporting, real-time ticket status, notices & shared space bookings.</p>
        </div>
        <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-semibold text-cyan-300 mb-0.5"><i class="fa-solid fa-file-invoice-dollar mr-1.5 text-[11px]"></i>5. Finance & Billing Portal</div>
          <p class="text-[11.5px] text-slate-400">Service charge billing, payment receipts, budgets & vendor disbursement tracking.</p>
        </div>
        <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-semibold text-cyan-300 mb-0.5"><i class="fa-solid fa-user-shield mr-1.5 text-[11px]"></i>6. Security & Access Portal</div>
          <p class="text-[11.5px] text-slate-400">Contractor permit checks, site incident reporting & perimeter shift logs.</p>
        </div>
      </div>
      <div class="p-4 rounded-xl bg-indigo-950/30 border border-indigo-500/25 text-xs text-slate-300">
        <span class="font-semibold text-indigo-300"><i class="fa-solid fa-layer-group mr-1.5"></i>Zero Silos, Strict Governance:</span>
        Each user sees only the tools and records authorized for their role portal while leadership gains real-time visibility across every building and site.
      </div>
    `,
    policyAnchor: 'privacy-fam360',
    policyEffectiveDate: 'October 19, 2026',
    policyTitle: 'FAM360 — Facility Administration & Management Privacy Policy',
    policyHtml: `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-800">
        <span class="text-xs font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">Effective Date: October 19, 2026</span>
        <span class="text-xs text-slate-400">Operator: SyLogic / SYSTS Engineering Services Ltd. (SESL)</span>
      </div>
      <div class="policy-prose">
        <p>This Privacy Policy explains how <strong>FAM360</strong> (Facility Administration &amp; Management Platform), operated by <strong>SyLogic</strong>—the enterprise software branch of <strong>SYSTS Engineering Services Ltd. (SESL)</strong>—collects, segregates, uses, and safeguards data across all six (6) operational role portals. This policy takes effect on <strong>October 19, 2026</strong>.</p>

        <h4>1. Role-Portal Architecture & Responsibility</h4>
        <p>FAM360 serves organizations managing commercial properties, residential complexes, campuses, and institutional facilities through six role-segregated portals: <em>Super Admin, Facility Manager, Maintenance &amp; Technical Staff, Occupant/Tenant, Finance &amp; Billing, and Security &amp; Access Operations</em>. The subscribing Facility Management Organization acts as the Data Controller for its property ecosystem, while SyLogic (SESL) acts as the authorized Platform Processor.</p>

        <h4>2. Data Collected Across the 6 Role Portals</h4>
        <ul>
          <li><strong>Account & Identity Information:</strong> Full name, organizational or unit affiliation, role designation, corporate/personal email address, telephone number, and encrypted authentication credentials.</li>
          <li><strong>Facility Operations & Maintenance Data:</strong> Work orders, asset serial numbers, preventive maintenance schedules, technician notes, uploaded inspection images, spare-parts logs, and SLA turnaround records.</li>
          <li><strong>Occupant & Tenant Service Records:</strong> Service request submissions, unit/suite references, shared-amenity reservations, and official management announcements.</li>
          <li><strong>Financial & Billing Information:</strong> Service-charge invoices, utility meter readings, payment confirmations, receipt references, and vendor procurement records. FAM360 does not store raw payment card numbers directly; external payment gateways handle card processing under PCI-DSS standards where enabled.</li>
          <li><strong>Contractor & Security Desk Records:</strong> Authorized vendor contacts, work-permit validity windows, site check-in/out logs, and operational incident notes.</li>
          <li><strong>System Audit & Telemetry Data:</strong> Role-change logs, timestamped portal actions, IP/session security metadata, and diagnostic logs used exclusively to prevent unauthorized activity and maintain uptime.</li>
        </ul>

        <h4>3. How We Use Information</h4>
        <ul>
          <li>Routing maintenance tickets, preventive asset inspections, and vendor jobs to authorized personnel.</li>
          <li>Enforcing strict Role-Based Access Control (RBAC) so financial, security, technical, and occupant views remain strictly compartmentalized.</li>
          <li>Generating transparent service-charge statements, operational KPI reports, and compliance audit trails for property leadership.</li>
          <li>Delivering critical facility alerts, scheduled downtime advisories, and ticket resolution updates.</li>
        </ul>

        <h4>4. Cross-Portal Segregation & Confidentiality</h4>
        <p>FAM360 enforces strict logical separation between subscribing organizations (multi-tenant isolation) and between role portals within an organization. Occupants cannot view other tenants' billing or personal tickets, maintenance technicians access only assigned job specifications, and finance records are restricted to authorized billing and super-admin roles.</p>

        <h4>5. Data Sharing & Third-Party Processors</h4>
        <p>SyLogic never sells or monetizes facility, tenant, or financial records. Information is disclosed solely to:</p>
        <ul>
          <li>Authorized users within the subscribing facility's governance hierarchy according to their assigned portal permissions.</li>
          <li>Assigned third-party maintenance contractors solely to the extent required to execute an approved work order.</li>
          <li>Vetted cloud infrastructure, email/SMS notification, and backup sub-processors bound by strict confidentiality and data security agreements.</li>
          <li>Regulatory or judicial bodies where disclosure is strictly required under applicable law.</li>
        </ul>

        <h4>6. Data Security & Retention</h4>
        <p>All FAM360 sessions utilize HTTPS/TLS encryption in transit and industry-standard encryption at rest, supported by automated backups and immutable administrative audit trails. Operational tickets, asset logs, and financial records are retained for the duration of the subscribing organization's active contract plus any statutory accounting or legal retention period, after which records are securely purged or anonymized upon verified controller instruction.</p>

        <h4>7. User & Tenant Privacy Rights</h4>
        <p>In compliance with the Nigeria Data Protection Act (NDPA) and global privacy best practices, individuals may request access to their personal profile data, seek correction of inaccurate unit or contact records, or request account erasure through their Facility Administrator or by contacting <strong>sylogic2026@gmail.com</strong>.</p>

        <h4>8. Policy Revisions & Inquiries</h4>
        <p>Updates to this October 19, 2026 FAM360 Privacy Policy will be published on this SyLogic portal and surfaced inside administrative dashboards. For privacy governance questions or Data Processing Agreements (DPAs), email <strong>sylogic2026@gmail.com</strong> with the subject line <em>"FAM360 Privacy Inquiry"</em>.</p>
      </div>
    `,
    helpdesk: {
      channel: 'FAM 360 Enterprise Desk',
      email: 'sylogic2026@gmail.com',
      sla: 'Dedicated Facility Ops & Billing Support',
      scope: '6-portal role provisioning, asset registry imports, preventive SLA rules, and service-charge billing setup.'
    }
  },
  {
    id: 'sfactory',
    name: 'SFACTORY',
    category: 'Industrial Automation & S-DRAPE Ops',
    tagline: 'Internal Factory Automation & Lot Batching for S-DRAPE Manufacturing',
    badge: 'Internal Industrial Core',
    statusColor: 'slate',
    icon: 'fa-industry',
    accentBg: 'from-teal-500/20 to-cyan-600/10',
    accentText: 'text-teal-400',
    accentBorder: 'border-teal-500/30',
    liveUrl: null,
    internalOnly: true,
    liveButtonLabel: 'Request Enterprise Access',
    hasVideo: false,
    summary:
      'Purpose-built industrial MES and lot-batching engine powering SYSTS Engineering Services Ltd. (SESL) S-DRAPE medical manufacturing lines—tracking raw materials, sterile QA checkpoints, and serialized finished lots.',
    features: [
      'End-to-end lot batching & serialized batch genealogy for S-DRAPE production',
      'Digital raw-material intake, polymer specification & resin traceability logs',
      'In-process QA/QC inspection gates with non-conformance hold workflows',
      'Shift yield analytics, machine uptime telemetry & scrap-reduction dashboards',
      'Cloud-synced production audit trails engineered for medical-grade compliance'
    ],
    overviewHtml: `
      <p class="text-slate-300 leading-relaxed mb-4">
        <strong class="text-white">SFACTORY</strong> is SyLogic's flagship industrial execution platform built specifically to power <strong class="text-cyan-300">S-DRAPE</strong> medical drape manufacturing and industrial production operations at SYSTS Engineering Services Ltd. (SESL).
      </p>
      <div class="grid sm:grid-cols-2 gap-3 mb-5">
        <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-mono-tech uppercase tracking-wider text-teal-400 mb-1">Precision Lot Batching</div>
          <p class="text-xs text-slate-300 leading-relaxed">Assigns traceable batch IDs from raw polymer intake through extrusion, cutting, packaging, and final sterile QA release—guaranteeing instant recall-ready genealogy.</p>
        </div>
        <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="text-xs font-mono-tech uppercase tracking-wider text-cyan-400 mb-1">Industrial-to-Cloud Telemetry</div>
          <p class="text-xs text-slate-300 leading-relaxed">Bridges shop-floor stations with cloud analytics so plant engineers monitor shift output, defect thresholds, and machine efficiency in real time.</p>
        </div>
      </div>
      <div class="p-4 rounded-xl bg-teal-950/25 border border-teal-500/25 text-xs text-slate-300">
        <span class="font-semibold text-teal-300"><i class="fa-solid fa-lock mr-1.5"></i>Private Industrial Deployment:</span>
        SFACTORY operates as an internal SESL production system and is available for custom industrial adaptation through SyLogic Enterprise Deployment.
      </div>
    `,
    policyAnchor: 'privacy-sfactory',
    policyEffectiveDate: '2026 Internal Industrial Governance Policy',
    policyTitle: 'SFACTORY — Industrial Automation & Manufacturing Data Policy',
    policyHtml: `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-800">
        <span class="text-xs font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full bg-teal-500/15 text-teal-300 border border-teal-500/30">Industrial & MES Governance</span>
        <span class="text-xs text-slate-400">Operator: SyLogic / SESL Internal Operations</span>
      </div>
      <div class="policy-prose">
        <p><strong>SFACTORY</strong> is an internal manufacturing execution and lot-batching platform supporting S-DRAPE and industrial manufacturing lines within SYSTS Engineering Services Ltd. (SESL), as well as private enterprise factory deployments commissioned through SyLogic.</p>
        <h4>1. Operational & Personnel Telemetry</h4>
        <ul>
          <li>Production lot IDs, raw material batch certificates, machine run parameters, shift output totals, and QA/QC inspection sign-offs.</li>
          <li>Authorized plant operator IDs, shift attendance timestamps, and quality-assurance supervisor approval records.</li>
        </ul>
        <h4>2. Proprietary Industrial Confidentiality</h4>
        <p>Manufacturing formulas, S-DRAPE batch yields, QA telemetry, and production schedules are classified as confidential industrial assets secured behind private authentication, encrypted cloud synchronization, and role-based plant access controls.</p>
        <h4>3. Compliance & Retention</h4>
        <p>Lot genealogy and medical-product QA records are preserved in accordance with industrial quality-management standards and regulatory traceability obligations. Authorized personnel may contact <strong>sylogic2026@gmail.com</strong> for internal system governance inquiries.</p>
      </div>
    `,
    helpdesk: {
      channel: 'SFACTORY Industrial Ops Desk',
      email: 'sylogic2026@gmail.com',
      sla: 'Internal Plant & Enterprise MES Support',
      scope: 'S-DRAPE lot batching workflows, QA gate calibration, label serialization, and custom factory deployment inquiries.'
    }
  }
];
