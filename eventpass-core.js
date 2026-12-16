// ============================================================================
// SHARED LIQUID GLASS THEME, LIQUID-MOVE PILL & MOTION ENGINE
// ============================================================================
(function initEventPassLiquidGlassEngine() {
  if (typeof document === "undefined") return;

  const style = document.createElement("style");
  style.id = "eventpass-liquid-glass-styles";
  style.textContent = `
    :root {
      --lg-bg-deep: #050d08;
      --lg-surface: rgba(13, 27, 19, 0.64);
      --lg-surface-strong: rgba(10, 22, 15, 0.84);
      --lg-surface-hover: rgba(20, 42, 30, 0.74);
      --lg-rim: rgba(163, 230, 53, 0.18);
      --lg-rim-bright: rgba(163, 230, 53, 0.42);
      --lg-specular: inset 0 1px 0 rgba(255, 255, 255, 0.14), inset 0 0 24px rgba(163, 230, 53, 0.04);
      --lg-lime: #a3e635;
      --lg-emerald: #4ade80;
      --lg-text: #f1f5f9;
      --lg-muted: #94a3b8;
    }

    /* Ambient Obsidian-Emerald Mesh Backdrop */
    body {
      background-color: var(--lg-bg-deep) !important;
      background-image:
        radial-gradient(circle at 14% 12%, rgba(34, 197, 94, 0.22) 0%, transparent 42%),
        radial-gradient(circle at 86% 18%, rgba(163, 230, 53, 0.16) 0%, transparent 38%),
        radial-gradient(circle at 52% 88%, rgba(16, 185, 129, 0.15) 0%, transparent 46%) !important;
      background-attachment: fixed !important;
      color: var(--lg-text) !important;
      animation: epPageEnter 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
      transition: opacity 0.24s ease, transform 0.24s ease;
    }
    body.ep-page-leaving {
      opacity: 0;
      transform: translateY(-10px);
    }

    @keyframes epPageEnter {
      0% { opacity: 0; transform: translateY(14px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes epViewFadeSlide {
      0% { opacity: 0; transform: translateY(12px) scale(0.992); }
      100% { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes epCardPop {
      0% { opacity: 0; transform: translateY(16px) scale(0.98); }
      100% { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes epModalSpring {
      0% { opacity: 0; transform: translateY(20px) scale(0.94); }
      70% { opacity: 1; transform: translateY(-2px) scale(1.008); }
      100% { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes epRippleExpand {
      0% { transform: translate(-50%, -50%) scale(0); opacity: 0.45; }
      100% { transform: translate(-50%, -50%) scale(3.2); opacity: 0; }
    }

    .ep-view-animate {
      animation: epViewFadeSlide 0.36s cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    /* Liquid Glass Header & Hero */
    header {
      background: rgba(8, 19, 13, 0.72) !important;
      backdrop-filter: blur(22px) saturate(170%) !important;
      -webkit-backdrop-filter: blur(22px) saturate(170%) !important;
      border-bottom: 1px solid var(--lg-rim) !important;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.45), var(--lg-specular) !important;
    }
    .hero {
      background: linear-gradient(135deg, rgba(12, 28, 19, 0.76) 0%, rgba(20, 52, 31, 0.62) 100%) !important;
      backdrop-filter: blur(18px) saturate(150%) !important;
      border-bottom: 1px solid var(--lg-rim) !important;
      box-shadow: var(--lg-specular) !important;
    }

    /* Liquid Glass Cards, KPIs, Banners & Sub-Boxes */
    .card, .kpi, .storefront-banner, .feed-strip, .sub-box, .status-box, .pay-qr-panel, .img-preview-box, #speaker-fields-box, [style*="background:#f8fafc"], [style*="background: #f8fafc"], [style*="background:#fff"], [style*="background: #fff"] {
      background: var(--lg-surface) !important;
      backdrop-filter: blur(22px) saturate(165%) !important;
      -webkit-backdrop-filter: blur(22px) saturate(165%) !important;
      border: 1px solid var(--lg-rim) !important;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.38), var(--lg-specular) !important;
      color: var(--lg-text) !important;
      transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.24s ease, border-color 0.24s ease, background 0.24s ease;
    }
    .grid .card {
      animation: epCardPop 0.38s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    .grid .card:nth-child(1) { animation-delay: 0.03s; }
    .grid .card:nth-child(2) { animation-delay: 0.08s; }
    .grid .card:nth-child(3) { animation-delay: 0.13s; }
    .grid .card:nth-child(4) { animation-delay: 0.18s; }
    .grid .card:hover, .kpi:hover {
      transform: translateY(-4px);
      background: var(--lg-surface-hover) !important;
      border-color: var(--lg-rim-bright) !important;
      box-shadow: 0 18px 38px rgba(0, 0, 0, 0.5), 0 0 22px rgba(163, 230, 53, 0.14), var(--lg-specular) !important;
    }

    /* Typography Readability Inside Glass Panels */
    .card h2, .card h3, .kpi h3, .form-group label, #catalog-heading, #view-wallet h2 {
      color: #f8fafc !important;
    }
    .kpi small, .card p, .card small, .log-item, .feed-strip p, .feed-strip div, .feed-strip span {
      color: #cbd5e1 !important;
    }
    .kpi h3 {
      color: var(--lg-lime) !important;
      text-shadow: 0 0 18px rgba(163, 230, 53, 0.28);
    }

    /* Glass Form Inputs & Selects */
    .form-control, select.form-control, textarea.form-control {
      background: rgba(5, 13, 8, 0.68) !important;
      border: 1px solid rgba(163, 230, 53, 0.22) !important;
      color: #f8fafc !important;
      backdrop-filter: blur(10px);
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .form-control:focus {
      outline: none;
      border-color: var(--lg-lime) !important;
      box-shadow: 0 0 0 3px rgba(163, 230, 53, 0.18) !important;
    }
    .form-control::placeholder {
      color: #64748b !important;
    }

    /* Glass Tables */
    table { color: #e2e8f0 !important; }
    th {
      background: rgba(163, 230, 53, 0.1) !important;
      color: var(--lg-lime) !important;
      border-bottom: 1px solid var(--lg-rim) !important;
    }
    td, .log-item {
      border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
    }
    tr:hover td {
      background: rgba(163, 230, 53, 0.05) !important;
    }
    code {
      background: rgba(163, 230, 53, 0.15) !important;
      color: #bef264 !important;
      border: 1px solid rgba(163, 230, 53, 0.28);
    }

    /* Liquid Glass Modals */
    .modal-backdrop {
      background: rgba(2, 6, 4, 0.74) !important;
      backdrop-filter: blur(8px) !important;
    }
    .modal {
      background: var(--lg-surface-strong) !important;
      backdrop-filter: blur(28px) saturate(180%) !important;
      border: 1px solid var(--lg-rim-bright) !important;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65), var(--lg-specular) !important;
      color: #f8fafc !important;
    }
    .modal-backdrop.open .modal {
      animation: epModalSpring 0.34s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    #legal-modal-body, #reg-modal-sub { color: #cbd5e1 !important; }

    /* Liquid-Move Sliding Pill Navigation */
    .nav-btns {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px;
      border-radius: 999px;
      background: rgba(5, 13, 8, 0.6);
      border: 1px solid var(--lg-rim);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
    }
    .nav-btns .ep-liquid-pill {
      position: absolute;
      top: 4px;
      bottom: 4px;
      border-radius: 999px;
      background: linear-gradient(135deg, rgba(163, 230, 53, 0.28), rgba(74, 222, 128, 0.18));
      border: 1px solid rgba(163, 230, 53, 0.55);
      box-shadow: 0 0 18px rgba(163, 230, 53, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.35);
      backdrop-filter: blur(12px);
      pointer-events: none;
      transition: left 0.38s cubic-bezier(0.22, 1.25, 0.36, 1), width 0.38s cubic-bezier(0.22, 1.25, 0.36, 1);
      z-index: 0;
    }
    .nav-btns button {
      position: relative;
      z-index: 1;
      margin-left: 0 !important;
      background: transparent !important;
      color: #cbd5e1 !important;
    }
    .nav-btns button.active {
      color: #ecfccb !important;
      text-shadow: 0 0 10px rgba(163, 230, 53, 0.45);
    }

    /* Luminous Lime-Glass Buttons + Ripple + Sheen */
    button, .btn, .btn-pay, .btn-outline, .btn-warn, .btn-danger {
      position: relative;
      overflow: hidden;
      backdrop-filter: blur(12px);
      transition:
        transform 0.2s cubic-bezier(0.22, 1, 0.36, 1),
        box-shadow 0.2s ease,
        background 0.2s ease,
        border-color 0.2s ease;
    }
    .btn {
      background: linear-gradient(135deg, #a3e635 0%, #4ade80 100%) !important;
      color: #052e16 !important;
      border: 1px solid rgba(255, 255, 255, 0.45) !important;
      box-shadow: 0 4px 16px rgba(163, 230, 53, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.5) !important;
      font-weight: 800 !important;
    }
    .btn-outline {
      background: rgba(163, 230, 53, 0.1) !important;
      color: #d9f99d !important;
      border: 1px solid rgba(163, 230, 53, 0.42) !important;
    }
    .btn-pay {
      background: linear-gradient(135deg, #38bdf8 0%, #0284c7 100%) !important;
      color: #ffffff !important;
      border: 1px solid rgba(255, 255, 255, 0.35) !important;
    }
    .btn-warn {
      background: rgba(245, 158, 11, 0.22) !important;
      color: #fde68a !important;
      border: 1px solid rgba(245, 158, 11, 0.5) !important;
    }
    .btn-danger {
      background: rgba(239, 68, 68, 0.24) !important;
      color: #fecaca !important;
      border: 1px solid rgba(239, 68, 68, 0.5) !important;
    }
    button:not(:disabled):hover,
    .btn:not(:disabled):hover,
    .btn-pay:not(:disabled):hover,
    .btn-outline:not(:disabled):hover,
    .btn-warn:not(:disabled):hover,
    .btn-danger:not(:disabled):hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 22px rgba(163, 230, 53, 0.32) !important;
    }
    button:not(:disabled):active,
    .btn:not(:disabled):active,
    .btn-pay:not(:disabled):active,
    .btn-outline:not(:disabled):active,
    .btn-warn:not(:disabled):active,
    .btn-danger:not(:disabled):active {
      transform: translateY(0) scale(0.955);
    }

    .btn::after, .btn-pay::after, .btn-warn::after, .btn-danger::after {
      content: "";
      position: absolute;
      top: 0;
      left: -120%;
      width: 75%;
      height: 100%;
      background: linear-gradient(120deg, transparent, rgba(255, 255, 255, 0.38), transparent);
      transition: left 0.52s ease;
      pointer-events: none;
    }
    .btn:not(:disabled):hover::after,
    .btn-pay:not(:disabled):hover::after,
    .btn-warn:not(:disabled):hover::after,
    .btn-danger:not(:disabled):hover::after {
      left: 140%;
    }

    .ep-ripple {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.55);
      pointer-events: none;
      animation: epRippleExpand 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    footer {
      background: rgba(6, 14, 9, 0.78) !important;
      backdrop-filter: blur(18px) !important;
      border-top: 1px solid var(--lg-rim) !important;
    }
    footer a {
      color: var(--lg-lime) !important;
      display: inline-block;
      transition: transform 0.18s ease;
    }
    footer a:hover { transform: translateY(-1px); }
  `;
  document.head.appendChild(style);

  // LiquidMove sliding glass pill controller for .nav-btns
  function syncLiquidNavPill() {
    document.querySelectorAll(".nav-btns").forEach(nav => {
      let pill = nav.querySelector(".ep-liquid-pill");
      if (!pill) {
        pill = document.createElement("span");
        pill.className = "ep-liquid-pill";
        nav.insertBefore(pill, nav.firstChild);
      }
      const activeBtn = nav.querySelector("button.active") || nav.querySelector("button");
      if (activeBtn) {
        pill.style.left = activeBtn.offsetLeft + "px";
        pill.style.width = activeBtn.offsetWidth + "px";
      }
    });
  }

  window.addEventListener("DOMContentLoaded", () => {
    syncLiquidNavPill();
    setTimeout(syncLiquidNavPill, 120);
  });
  window.addEventListener("resize", syncLiquidNavPill);
  document.addEventListener("click", e => {
    if (e.target.closest(".nav-btns button")) {
      setTimeout(syncLiquidNavPill, 15);
    }
  });

  // Tactile click ripple on every clickable button
  document.addEventListener("pointerdown", function (e) {
    const target = e.target.closest("button, .btn, .btn-pay, .btn-outline, .btn-warn, .btn-danger");
    if (!target || target.disabled) return;

    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement("span");
    ripple.className = "ep-ripple";
    ripple.style.width = size + "px";
    ripple.style.height = size + "px";
    ripple.style.left = (e.clientX - rect.left) + "px";
    ripple.style.top = (e.clientY - rect.top) + "px";

    target.appendChild(ripple);
    setTimeout(() => ripple.remove(), 580);
  });

  // Smooth page-exit transition between HTML files
  document.addEventListener("click", function (e) {
    const link = e.target.closest("a[href]");
    if (!link) return;
    const href = link.getAttribute("href");
    if (
      !href ||
      href.startsWith("#") ||
      href.startsWith("javascript:") ||
      link.target === "_blank" ||
      e.ctrlKey ||
      e.metaKey ||
      e.shiftKey
    ) {
      return;
    }
    e.preventDefault();
    document.body.classList.add("ep-page-leaving");
    setTimeout(() => {
      window.location.href = link.href;
    }, 210);
  });
  window.triggerViewAnimation = function (el) {
    if (!el) return;
    el.classList.remove("ep-view-animate");
    void el.offsetWidth;
    el.classList.add("ep-view-animate");
  };
})();
// ============================================================================
// EVENTPASS CORE STATE, QR CRYPTOGRAPHY, PRICING & MULTI-TAB SYNC ENGINE
// ============================================================================
const EVENTPASS_STORAGE_KEY = "eventpass_unified_state_v1";

function getDefaultEventPassState() {
  return {
    organizers: [
      {
        id: "ORG-DEFAULT-01",
        organizationName: "EventPass Official",
        tagline: "Flagship Tech Conferences, Campus Seminars & Live Concerts",
        brandColor: "#1a3a18",
        socialHandle: "@eventpass.ph",
        payoutAccount: "GCash: 0917-555-0192 (EventPass Treasury)",
        email: "admin@eventpass.local",
        pass: "admin123",
        posts: [
          {
            id: "POST-101",
            time: "09:00 AM",
            tag: "Announcement",
            content: "Welcome to EventPass! Pre-register online to receive your encrypted single-use QR Pass immediately."
          }
        ]
      }
    ],
    attendees: [],
    events: [
      {
        id: "EVT-2026-TECH",
        organizerId: "ORG-DEFAULT-01",
        organizerName: "EventPass Official",
        title: "Philippine AI & Cloud Innovation Summit 2026",
        category: "Seminar / Academic Conference",
        date: "2026-12-20 • 09:00 AM",
        venue: "SMX Convention Center, Manila",
        capacity: 250,
        price: 0,
        payoutDestination: "",
        gatePin: "202601",
        status: "OPEN",
        speakerName: "Dr. Elena Santos",
        speakerTopic: "Applied Generative AI & Edge Systems",
        bannerUrl: ""
      },
      {
        id: "EVT-2026-LIVE",
        organizerId: "ORG-DEFAULT-01",
        organizerName: "EventPass Official",
        title: "Makati Indie Night & Rooftop Sessions",
        category: "Concert / Live Music",
        date: "2026-12-28 • 07:00 PM",
        venue: "Ayala Triangle Amphitheater, Makati",
        capacity: 180,
        price: 350,
        payoutDestination: "GCash: 0917-555-0192 (EventPass Treasury)",
        gatePin: "884920",
        status: "OPEN",
        speakerName: "",
        speakerTopic: "",
        bannerUrl: ""
      }
    ],
    registrations: [],
    promoCodes: [
      {
        id: "PROMO-EARLY100",
        organizerId: "ORG-DEFAULT-01",
        code: "EARLY100",
        discountAmount: 100,
        description: "₱100 Early-Bird Ticket Discount"
      }
    ],
    evaluations: [],
    auditLogs: [
      {
        id: "LOG-INIT",
        organizerId: "ORG-DEFAULT-01",
        actor: "System Kernel",
        action: "Initialized EventPass Unified Multi-Tenant Database.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      }
    ]
  };
}

function loadEventPassState() {
  try {
    const raw = localStorage.getItem(EVENTPASS_STORAGE_KEY);
    if (!raw) {
      const initial = getDefaultEventPassState();
      localStorage.setItem(EVENTPASS_STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw);
    const defaults = getDefaultEventPassState();
    return {
      organizers: parsed.organizers || defaults.organizers,
      attendees: parsed.attendees || [],
      events: parsed.events || defaults.events,
      registrations: parsed.registrations || [],
      promoCodes: parsed.promoCodes || defaults.promoCodes,
      evaluations: parsed.evaluations || [],
      auditLogs: parsed.auditLogs || defaults.auditLogs
    };
  } catch (err) {
    return getDefaultEventPassState();
  }
}

function saveEventPassState(state) {
  localStorage.setItem(EVENTPASS_STORAGE_KEY, JSON.stringify(state));
  window.dispatchEvent(new Event("eventpass-state-updated"));
}
function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
window.escapeHtml = escapeHtml;
function isSeminarEvent(evOrCategory) {
  const raw = typeof evOrCategory === "string"
    ? evOrCategory
    : (evOrCategory && (evOrCategory.category || evOrCategory.industry || evOrCategory.type)) || "";
  const val = String(raw).toLowerCase();
  return val.includes("seminar") || val.includes("school") || val.includes("webinar") || val.includes("talk");
}
window.isSeminarEvent = isSeminarEvent;
function subscribeEventPassSync(callback) {
  if (typeof callback !== "function") return;
  window.addEventListener("storage", function (e) {
    if (e.key === EVENTPASS_STORAGE_KEY) callback();
  });
  window.addEventListener("eventpass-state-updated", callback);
}

function getEventById(state, eventId) {
  return (state.events || []).find(ev => ev.id === eventId) || null;
}

function getOrganizerById(state, organizerId) {
  return (state.organizers || []).find(o => o.id === organizerId) || null;
}

function appendAuditLog(state, actor, action, organizerId = "GLOBAL") {
  if (!state.auditLogs) state.auditLogs = [];
  state.auditLogs.unshift({
    id: "LOG-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
    organizerId,
    actor,
    action,
    timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  });
  if (state.auditLogs.length > 150) state.auditLogs.length = 150;
}

function computeTicketPricing(state, event, rawPromoCode) {
  const basePrice = Number(event.price) || 0;
  const code = (rawPromoCode || "").trim().toUpperCase();
  if (!code || basePrice <= 0) {
    return { basePrice, discount: 0, finalPrice: basePrice, appliedCode: null };
  }
  const promo = (state.promoCodes || []).find(
    p => p.organizerId === event.organizerId && p.code.toUpperCase() === code
  );
  if (!promo) {
    return { basePrice, discount: 0, finalPrice: basePrice, appliedCode: null };
  }
  const discount = Math.min(basePrice, Number(promo.discountAmount) || 0);
  return {
    basePrice,
    discount,
    finalPrice: Math.max(0, basePrice - discount),
    appliedCode: promo.code
  };
}

function generateEncryptedTicketCode(eventId) {
  const rand = Math.random().toString(36).substring(2, 7).toUpperCase();
  const stamp = Date.now().toString(36).slice(-4).toUpperCase();
  return `EP-${eventId}-${stamp}-${rand}`;
}

function getOrganizerStorefrontLink(organizerId) {
  const base = window.location.origin + window.location.pathname.replace(/[^/]*$/, "index.html");
  return `${base}?org=${encodeURIComponent(organizerId)}`;
}

function getShareableEventLink(eventId, organizerId) {
  const base = window.location.origin + window.location.pathname.replace(/[^/]*$/, "index.html");
  return `${base}?org=${encodeURIComponent(organizerId)}&event=${encodeURIComponent(eventId)}`;
}

function validateAndConsumeQrScan(rawText, expectedEventId, scannerActor) {
  const state = loadEventPassState();
  const code = (rawText || "").trim();
  const reg = (state.registrations || []).find(r => r.ticketCode === code);
  if (!reg) {
    return { valid: false, status: "INVALID", message: "Unrecognized QR Code — Ticket not found in EventPass ledger." };
  }
  if (expectedEventId && reg.eventId !== expectedEventId) {
    return { valid: false, status: "WRONG_EVENT", message: `Ticket belongs to a different event (${reg.eventId}).`, reg };
  }
  if (reg.qrState === "REVOKED" || reg.paymentStatus === "Rejected") {
    return { valid: false, status: "REVOKED", message: "Ticket has been REVOKED or payment was rejected.", reg };
  }
  if (reg.paymentStatus && reg.paymentStatus.startsWith("Pending")) {
    return { valid: false, status: "UNPAID", message: "Payment is still Pending Organizer Verification.", reg };
  }
  if (reg.qrState === "CONSUMED") {
    return {
      valid: false,
      status: "DUPLICATE",
      message: `ANTI-PASSBACK ALERT: Already scanned at ${reg.scannedAt || "earlier"}.`,
      reg
    };
  }
  reg.qrState = "CONSUMED";
  reg.scannedAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  appendAuditLog(state, scannerActor || "Gate Scanner", `Verified & checked in ${reg.attendeeName} (${reg.ticketCode}).`, reg.organizerId);
  saveEventPassState(state);
  return { valid: true, status: "VALID", message: "ACCESS GRANTED — Single-use QR Pass verified & locked.", reg };
}
// ============================================================================
// EVENTPASS B2B PAGE-PURCHASE MONETIZATION & DEVELOPER ANALYTICS ENGINE
// ============================================================================
const EVENTPASS_PAGE_PACKAGES = {
  BASIC: {
    id: "BASIC",
    name: "Basic Organizer Page",
    pagePrice: 1499,
    description: "Dedicated ?org= Storefront, QR Ph Checkout & 1-Time Gate Scanner"
  },
  PRO: {
    id: "PRO",
    name: "Pro White-Label Brand Page",
    pagePrice: 2999,
    description: "Custom Brand Colors, Promo Codes, Unlimited Events & Live Analytics"
  },
  ENTERPRISE: {
    id: "ENTERPRISE",
    name: "Enterprise Campus / Organization Suite",
    pagePrice: 5999,
    description: "Multi-Event High-Capacity Suite, Priority Support & Full Audit Logs"
  }
};

function computeDeveloperPlatformAnalytics(state) {
  const orgs = state.organizers || [];
  const events = state.events || [];
  const regs = (state.registrations || []).filter(r => r.qrState !== "REVOKED");

  let totalDeveloperEarnings = 0;
  let totalOrganizerTicketGmv = 0;

  const organizerLedgers = orgs.map(org => {
    const pkgKey = (org.pagePackage && EVENTPASS_PAGE_PACKAGES[org.pagePackage]) ? org.pagePackage : "PRO";
    const pkg = EVENTPASS_PAGE_PACKAGES[pkgKey];

    const isSystemRoot = org.id === "ORG-DEFAULT-01";
    const pageFeePaid = org.pagePurchaseAmount != null
      ? Number(org.pagePurchaseAmount)
      : (isSystemRoot ? 0 : pkg.pagePrice);

    const paymentStatus = isSystemRoot
      ? "Platform Root"
      : (org.pagePaymentStatus || "Paid & Activated");

    const orgEvents = events.filter(e => e.organizerId === org.id);
    const orgEventIds = new Set(orgEvents.map(e => e.id));
    const orgRegs = regs.filter(r => orgEventIds.has(r.eventId));

    const organizerTicketSales = orgRegs.reduce((sum, r) => {
      const ev = orgEvents.find(e => e.id === r.eventId);
      const amt = r.amountPaid != null ? Number(r.amountPaid) : (ev && ev.isPaid ? Number(ev.price) || 0 : 0);
      return sum + amt;
    }, 0);

    totalDeveloperEarnings += pageFeePaid;
    totalOrganizerTicketGmv += organizerTicketSales;

    return {
      orgId: org.id,
      organizationName: org.organizationName || "Organizer Page",
      socialHandle: org.socialHandle || `@${org.id}`,
      packageName: isSystemRoot ? "Platform Kernel" : pkg.name,
      pageFeePaid,
      paymentStatus,
      paymentRef: org.pagePaymentRef || (isSystemRoot ? "ROOT-SYS" : `PAGE-${org.id}`),
      purchasedAt: org.pagePurchasedAt || "Active License",
      eventCount: orgEvents.length,
      passesIssued: orgRegs.length,
      organizerTicketSales,
      storefrontUrl: getOrganizerStorefrontLink(org.id)
    };
  });

  const paidOrganizersCount = organizerLedgers.filter(o => o.pageFeePaid > 0).length;
  const consumedCount = regs.filter(r => r.qrState === "CONSUMED").length;

  return {
    totalDeveloperEarnings,
    paidOrganizersCount,
    totalOrganizers: orgs.length,
    totalEventsPosted: events.length,
    totalPassesIssued: regs.length,
    consumedCount,
    totalOrganizerTicketGmv,
    organizerLedgers
  };
}
// ============================================================================
// INTERACTIVE PHYSICS PULL-CORD LAMP & LIGHT/DARK LIQUID GLASS THEME SWITCHER
// ============================================================================
(function initPullCordLampThemeEngine() {
  const THEME_KEY = "eventpass_lamp_theme_v1";

  function applyLampTheme(mode) {
    const isLight = mode === "light";
    document.documentElement.classList.toggle("ep-light-theme", isLight);
    localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
    window.dispatchEvent(new CustomEvent("eventpass-theme-changed", { detail: { mode: isLight ? "light" : "dark" } }));
  }

  function injectLampThemeStyles() {
    if (document.getElementById("ep-pull-lamp-styles")) return;
    const style = document.createElement("style");
    style.id = "ep-pull-lamp-styles";
    style.textContent = `
      html.ep-light-theme {
        --lg-bg-deep: #eef6f1 !important;
        --lg-surface: rgba(255, 255, 255, 0.92) !important;
        --lg-surface-strong: rgba(255, 255, 255, 0.96) !important;
        --lg-surface-hover: #ffffff !important;
        --lg-rim: rgba(16, 105, 62, 0.18) !important;
        --lg-rim-bright: rgba(16, 105, 62, 0.35) !important;
        --lg-text: #0b2418 !important;
        --lg-muted: #2d4f3e !important;
        --bg: #eef6f1 !important;
        --card: rgba(255, 255, 255, 0.92) !important;
        --text: #0b2418 !important;
        --muted: #2d4f3e !important;
        --border: rgba(16, 105, 62, 0.18) !important;
      }
      html.ep-light-theme body {
        background-color: #eef6f1 !important;
        background-image:
          radial-gradient(circle at 14% 12%, rgba(74, 222, 128, 0.22) 0%, transparent 44%),
          radial-gradient(circle at 86% 18%, rgba(163, 230, 53, 0.20) 0%, transparent 40%),
          radial-gradient(circle at 52% 88%, rgba(16, 185, 129, 0.14) 0%, transparent 48%) !important;
        color: #0b2418 !important;
      }
      /* Convert ALL glass cards, KPIs, banners, sub-boxes & dropzones to bright frosted white in light mode */
      html.ep-light-theme .card,
      html.ep-light-theme #speaker-fields-box,
      html.ep-light-theme .kpi,
      html.ep-light-theme .storefront-banner,
      html.ep-light-theme .feed-strip,
      html.ep-light-theme .sub-box,
      html.ep-light-theme .status-box,
      html.ep-light-theme .pay-qr-panel,
      html.ep-light-theme .img-preview-box,
      html.ep-light-theme .event-card,
      html.ep-light-theme .ticket-card,
      html.ep-light-theme .lg-panel,
      html.ep-light-theme .modal {
        background: rgba(255, 255, 255, 0.92) !important;
        border: 1px solid rgba(16, 105, 62, 0.20) !important;
        color: #0b2418 !important;
        box-shadow: 0 12px 30px rgba(10, 46, 28, 0.08) !important;
      }
      /* Override dark-mode #f8fafc and #cbd5e1 text inside all panels in light mode */
      html.ep-light-theme .card h1,
      html.ep-light-theme .card h2,
      html.ep-light-theme .card h3,
      html.ep-light-theme .card h4,
      html.ep-light-theme .card p,
      html.ep-light-theme .card small,
      html.ep-light-theme .card label,
      html.ep-light-theme .card span,
      html.ep-light-theme .card div,
      html.ep-light-theme .kpi small,
      html.ep-light-theme .kpi span,
      html.ep-light-theme .kpi p,
      html.ep-light-theme .storefront-banner *,
      html.ep-light-theme .feed-strip *,
      html.ep-light-theme .sub-box *,
      html.ep-light-theme .status-box *,
      html.ep-light-theme .pay-qr-panel *,
      html.ep-light-theme .form-group label,
      html.ep-light-theme #catalog-heading,
      html.ep-light-theme #view-wallet h2,
      html.ep-light-theme .log-item,
      html.ep-light-theme .modal *,
      html.ep-light-theme th,
      html.ep-light-theme td {
        color: #0b2418 !important;
      }
      html.ep-light-theme .kpi h3 {
        color: var(--primary, #15803d) !important;
        text-shadow: none !important;
      }
      /* Light mode inputs & selects (.form-control) */
      html.ep-light-theme .form-control,
      html.ep-light-theme select.form-control,
      html.ep-light-theme textarea.form-control,
      html.ep-light-theme input,
      html.ep-light-theme select,
      html.ep-light-theme textarea {
        background: #ffffff !important;
        color: #0b2418 !important;
        border: 1px solid rgba(16, 105, 62, 0.28) !important;
      }
      html.ep-light-theme .form-control::placeholder,
      html.ep-light-theme input::placeholder,
      html.ep-light-theme textarea::placeholder {
        color: #5c7a6b !important;
      }
      /* Light mode header, topbar & sidebar */
      html.ep-light-theme header,
      html.ep-light-theme .topbar,
      html.ep-light-theme .lg-sidebar {
        background: rgba(255, 255, 255, 0.92) !important;
        border-color: rgba(16, 105, 62, 0.18) !important;
        color: #0b2418 !important;
      }
      html.ep-light-theme header *,
      html.ep-light-theme .topbar *,
      html.ep-light-theme .lg-sidebar button,
      html.ep-light-theme .lg-sidebar a,
      html.ep-light-theme .lg-nav-item {
        color: #0b2418 !important;
      }
      html.ep-light-theme .btn-outline,
      html.ep-light-theme .btn-secondary {
        background: #ffffff !important;
        color: #0b2418 !important;
        border: 1px solid rgba(16, 105, 62, 0.28) !important;
      }
      /* Respect every organization's chosen brandColor (--primary) across Dark & Light modes */
      html[style*="--primary"] .btn-primary,
      html[style*="--primary"] button.primary,
      html[style*="--primary"] .pill.active,
      html[style*="--primary"] .lg-nav-item.active {
        background: var(--primary) !important;
        border-color: var(--primary) !important;
        color: #ffffff !important;
      }
      html[style*="--primary"] .hero {
        background: linear-gradient(135deg, var(--primary), #050d08) !important;
      }
      html.ep-light-theme .hero,
      html.ep-light-theme .hero h1,
      html.ep-light-theme .hero p,
      html.ep-light-theme .hero span {
        color: #f0fdf4 !important;
      }
      html.ep-light-theme .btn-primary,
      html.ep-light-theme button.primary,
      html.ep-light-theme .pill.active,
      html.ep-light-theme .lg-nav-item.active {
        background: var(--primary, #15803d) !important;
        color: #ffffff !important;
      }
      /* Keep top-right header clear of the Pull-Cord Lamp */
      header, .topbar {
        padding-right: 118px !important;
      }
      #ep-lamp-dock {
        position: fixed;
        top: 0;
        right: 8px;
        width: 104px;
        height: 175px;
        z-index: 9999;
        pointer-events: none;
        user-select: none;
      }
      #ep-lamp-canvas {
        width: 104px;
        height: 175px;
        display: block;
        pointer-events: auto;
        cursor: grab;
      }
      #ep-lamp-canvas.grabbing {
        cursor: grabbing;
      }
      #ep-lamp-hint {
        position: absolute;
        bottom: 6px;
        left: 50%;
        transform: translateX(-50%);
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.04em;
        padding: 2px 7px;
        border-radius: 999px;
        background: rgba(5, 13, 8, 0.78);
        color: #a3e635;
        border: 1px solid rgba(163, 230, 53, 0.35);
        white-space: nowrap;
        opacity: 0;
        transition: opacity 0.25s ease;
        pointer-events: none;
      }
      #ep-lamp-dock:hover #ep-lamp-hint {
        opacity: 1;
      }
      @media (max-width: 640px) {
        header, .topbar {
          padding-right: 88px !important;
        }
        #ep-lamp-dock {
          right: 2px;
          transform: scale(0.82);
          transform-origin: top right;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function mountPullCordLamp() {
    if (document.getElementById("ep-lamp-dock") || !document.body) return;
    injectLampThemeStyles();

    const saved = localStorage.getItem(THEME_KEY) || "dark";
    applyLampTheme(saved);

    const dock = document.createElement("div");
    dock.id = "ep-lamp-dock";
    dock.innerHTML = `
      <canvas id="ep-lamp-canvas" width="112" height="185" title="Pull cord to switch theme"></canvas>
      <div id="ep-lamp-hint">Pull cord</div>
    `;
    document.body.appendChild(dock);

    const canvas = document.getElementById("ep-lamp-canvas");
    const ctx = canvas.getContext("2d");

    // Verlet rope physics configuration
    const GRAVITY = 0.42;
    const PULL_THRESHOLD = 26;
    const SEGMENTS = 7;
    const SEG_LEN = 11;
    const ANCHOR_X = 68;
    const ANCHOR_Y = 58;

    const rope = [];
    for (let i = 0; i <= SEGMENTS; i++) {
      rope.push({
        x: ANCHOR_X,
        y: ANCHOR_Y + i * SEG_LEN,
        ox: ANCHOR_X,
        oy: ANCHOR_Y + i * SEG_LEN
      });
    }
    const restY = ANCHOR_Y + SEGMENTS * SEG_LEN;

    let isDragging = false;
    let wasPulled = false;
    let heat = saved === "light" ? 1 : 0;
    let bulbAngle = 0;
    let bulbVel = 0;

    function getPointerPos(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: ((clientX - rect.left) / rect.width) * canvas.width,
        y: ((clientY - rect.top) / rect.height) * canvas.height
      };
    }

    function onPointerDown(e) {
      const pos = getPointerPos(e);
      const bead = rope[rope.length - 1];
      const dist = Math.hypot(pos.x - bead.x, pos.y - bead.y);
      // Allow grabbing the bead or the bulb/cord area
      if (dist < 28 || (pos.x > 25 && pos.x < 92 && pos.y > 40 && pos.y < 165)) {
        isDragging = true;
        canvas.classList.add("grabbing");
        if (dist >= 28) {
          // Gentle tap nudge if they clicked the bulb directly
          bead.y += 30;
          bulbVel += (Math.random() - 0.5) * 0.12;
        }
        e.preventDefault();
      }
    }

    function onPointerMove(e) {
      if (!isDragging) return;
      const pos = getPointerPos(e);
      const bead = rope[rope.length - 1];
      bead.x = Math.max(20, Math.min(98, pos.x));
      bead.y = Math.max(ANCHOR_Y + 20, Math.min(176, pos.y));
      bead.ox = bead.x;
      bead.oy = bead.y;
      e.preventDefault();
    }

    function onPointerUp() {
      if (!isDragging) return;
      isDragging = false;
      canvas.classList.remove("grabbing");
    }

    canvas.addEventListener("mousedown", onPointerDown);
    window.addEventListener("mousemove", onPointerMove);
    window.addEventListener("mouseup", onPointerUp);

    canvas.addEventListener("touchstart", onPointerDown, { passive: false });
    window.addEventListener("touchmove", onPointerMove, { passive: false });
    window.addEventListener("touchend", onPointerUp);

    function keepLength() {
      rope[0].x = ANCHOR_X + Math.sin(bulbAngle) * 10;
      rope[0].y = ANCHOR_Y;
      for (let i = 0; i < rope.length - 1; i++) {
        const p1 = rope[i];
        const p2 = rope[i + 1];
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const d = Math.hypot(dx, dy) || 0.001;
        const diff = (SEG_LEN - d) / d;
        if (i === 0) {
          if (!(isDragging && i + 1 === rope.length - 1)) {
            p2.x += dx * diff;
            p2.y += dy * diff;
          }
        } else {
          const m1 = 0.5;
          const m2 = isDragging && i + 1 === rope.length - 1 ? 0 : 0.5;
          const sum = m1 + m2 || 1;
          p1.x -= dx * diff * (m1 / sum);
          p1.y -= dy * diff * (m1 / sum);
          p2.x += dx * diff * (m2 / sum);
          p2.y += dy * diff * (m2 / sum);
        }
      }
    }

    function stepAndRender() {
      // Verlet integration for rope points
      for (let i = 1; i < rope.length; i++) {
        if (isDragging && i === rope.length - 1) continue;
        const p = rope[i];
        const vx = (p.x - p.ox) * 0.96;
        const vy = (p.y - p.oy) * 0.96;
        p.ox = p.x;
        p.oy = p.y;
        p.x += vx;
        p.y += vy + GRAVITY;
      }

      for (let iter = 0; iter < 20; iter++) {
        keepLength();
      }

      const bead = rope[rope.length - 1];
      const down = bead.y - restY > PULL_THRESHOLD;
      if (down && !wasPulled) {
        const nextMode = document.documentElement.classList.contains("ep-light-theme") ? "dark" : "light";
        applyLampTheme(nextMode);
        bulbVel += (bead.x - ANCHOR_X) * 0.0035;
      }
      wasPulled = down;

      // Subtle bulb sway physics
      const targetAngle = (bead.x - ANCHOR_X) * 0.004;
      bulbVel += (targetAngle - bulbAngle) * 0.08;
      bulbVel *= 0.9;
      bulbAngle += bulbVel;

      // Smooth filament glow transition
      const isLit = document.documentElement.classList.contains("ep-light-theme");
      const targetHeat = isLit ? 1 : 0;
      heat += (targetHeat - heat) * 0.14;

      // Draw scene
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Ambient radial glow when lit
      if (heat > 0.02) {
        const glow = ctx.createRadialGradient(48, 86, 4, 48, 86, 54);
        glow.addColorStop(0, `rgba(254, 240, 138, ${0.65 * heat})`);
        glow.addColorStop(0.5, `rgba(163, 230, 53, ${0.28 * heat})`);
        glow.addColorStop(1, "rgba(163, 230, 53, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(48, 86, 54, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw hanging cord from top edge
      ctx.strokeStyle = "#1f2937";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(48, 0);
      ctx.lineTo(48 + Math.sin(bulbAngle) * 6, 30);
      ctx.stroke();

      // Rotate and draw brass socket + glass Edison bulb
      ctx.save();
      ctx.translate(48 + Math.sin(bulbAngle) * 6, 30);
      ctx.rotate(bulbAngle);

      // Brass socket cap
      const brassGrad = ctx.createLinearGradient(-13, 0, 13, 0);
      brassGrad.addColorStop(0, "#785a28");
      brassGrad.addColorStop(0.45, "#e0b868");
      brassGrad.addColorStop(1, "#6b4e1f");
      ctx.fillStyle = brassGrad;
      ctx.beginPath();
      ctx.roundRect(-12, 0, 24, 24, 4);
      ctx.fill();

      // Socket ridges
      ctx.strokeStyle = "rgba(40, 26, 8, 0.55)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-12, 8);
      ctx.lineTo(12, 8);
      ctx.moveTo(-12, 15);
      ctx.lineTo(12, 15);
      ctx.stroke();

      // Glass bulb envelope
      ctx.beginPath();
      ctx.moveTo(-10, 24);
      ctx.bezierCurveTo(-12, 34, -22, 42, -22, 58);
      ctx.arc(0, 58, 22, Math.PI, 0, true);
      ctx.bezierCurveTo(22, 42, 12, 34, 10, 24);
      ctx.closePath();

      ctx.fillStyle = heat > 0.1
        ? `rgba(254, 249, 195, ${0.22 + 0.52 * heat})`
        : "rgba(255, 255, 255, 0.08)";
      ctx.fill();
      ctx.strokeStyle = heat > 0.1
        ? `rgba(253, 224, 71, ${0.45 + 0.55 * heat})`
        : "rgba(226, 232, 240, 0.35)";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Glass specular highlight
      ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(-6, 56, 14, Math.PI * 1.05, Math.PI * 1.45);
      ctx.stroke();

      // Internal glass stem & glowing tungsten filament
      ctx.strokeStyle = "rgba(203, 213, 225, 0.45)";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-4, 24);
      ctx.lineTo(-5, 48);
      ctx.moveTo(4, 24);
      ctx.lineTo(5, 48);
      ctx.stroke();

      ctx.strokeStyle = heat > 0.1
        ? `rgba(255, 230, 100, ${0.5 + 0.5 * heat})`
        : "rgba(251, 146, 60, 0.35)";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-5, 48);
      ctx.lineTo(-2, 42);
      ctx.lineTo(0, 48);
      ctx.lineTo(2, 42);
      ctx.lineTo(5, 48);
      ctx.stroke();

      ctx.restore();

      // Draw pull chain segments
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(rope[0].x, rope[0].y);
      for (let i = 1; i < rope.length; i++) {
        ctx.lineTo(rope[i].x, rope[i].y);
      }
      ctx.stroke();

      // Draw brass pull bead at the end of the cord
      ctx.fillStyle = "#eab308";
      ctx.beginPath();
      ctx.arc(bead.x, bead.y, 4.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#fef08a";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      requestAnimationFrame(stepAndRender);
    }

    requestAnimationFrame(stepAndRender);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountPullCordLamp);
  } else {
    mountPullCordLamp();
  }
})();