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
    .card, .kpi, .storefront-banner, .feed-strip, .sub-box, .status-box, .pay-qr-panel, .img-preview-box {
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
    .kpi small, .card p, .card small, .log-item {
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