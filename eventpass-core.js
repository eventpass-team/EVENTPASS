// EVENTPASS CORE ENGINE (SaaS Multi-Tenant Storefront, Automated QR Payment & Motion UI Edition)
// EventPass: A Web-Based Smart Event Management and Pre-Registration System Using QR Code Technology

const EVENTPASS_STORAGE_KEY = "eventpass_saas_v3_state";

function escapeHtml(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ============================================================================
// SHARED MOTION, PAGE TRANSITION & BUTTON RIPPLE ENGINE
// ============================================================================
(function initEventPassMotionEngine() {
  if (typeof document === "undefined") return;

  const style = document.createElement("style");
  style.id = "eventpass-motion-styles";
  style.textContent = `
    /* Smooth Page Entry Animation */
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

    body {
      animation: epPageEnter 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
      transition: opacity 0.24s ease, transform 0.24s ease;
    }
    body.ep-page-leaving {
      opacity: 0;
      transform: translateY(-10px);
    }

    .ep-view-animate {
      animation: epViewFadeSlide 0.36s cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    .card, .kpi, .storefront-banner, .feed-strip {
      transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.24s ease, border-color 0.24s ease;
    }
    .grid .card {
      animation: epCardPop 0.38s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    .grid .card:nth-child(1) { animation-delay: 0.03s; }
    .grid .card:nth-child(2) { animation-delay: 0.08s; }
    .grid .card:nth-child(3) { animation-delay: 0.13s; }
    .grid .card:nth-child(4) { animation-delay: 0.18s; }
    .grid .card:nth-child(5) { animation-delay: 0.23s; }
    .grid .card:nth-child(6) { animation-delay: 0.28s; }
    .grid .card:hover {
      transform: translateY(-4px);
      box-shadow: 0 14px 28px rgba(15, 23, 42, 0.11);
    }

    /* Modal Backdrop & Dialog Spring */
    .modal-backdrop {
      transition: opacity 0.24s ease;
    }
    .modal-backdrop.open .modal {
      animation: epModalSpring 0.34s cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    /* Universal Clickable Button Tactile Motion + Shimmer + Ripple */
    button, .btn, .btn-pay, .btn-outline, .btn-warn, .btn-danger, .nav-btns button {
      position: relative;
      overflow: hidden;
      transition:
        transform 0.2s cubic-bezier(0.22, 1, 0.36, 1),
        box-shadow 0.2s ease,
        background-color 0.2s ease,
        border-color 0.2s ease,
        opacity 0.2s ease;
      will-change: transform;
    }
    button:not(:disabled):hover,
    .btn:not(:disabled):hover,
    .btn-pay:not(:disabled):hover,
    .btn-outline:not(:disabled):hover,
    .btn-warn:not(:disabled):hover,
    .btn-danger:not(:disabled):hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(15, 23, 42, 0.16);
    }
    button:not(:disabled):active,
    .btn:not(:disabled):active,
    .btn-pay:not(:disabled):active,
    .btn-outline:not(:disabled):active,
    .btn-warn:not(:disabled):active,
    .btn-danger:not(:disabled):active {
      transform: translateY(0) scale(0.955);
      box-shadow: 0 2px 6px rgba(15, 23, 42, 0.12);
    }

    /* Subtle Hover Sheen Sweep on Primary/Action Buttons */
    .btn::after, .btn-pay::after, .btn-warn::after, .btn-danger::after {
      content: "";
      position: absolute;
      top: 0;
      left: -120%;
      width: 75%;
      height: 100%;
      background: linear-gradient(120deg, transparent, rgba(255, 255, 255, 0.26), transparent);
      transition: left 0.52s ease;
      pointer-events: none;
    }
    .btn:not(:disabled):hover::after,
    .btn-pay:not(:disabled):hover::after,
    .btn-warn:not(:disabled):hover::after,
    .btn-danger:not(:disabled):hover::after {
      left: 140%;
    }

    /* Click Ripple Circle */
    .ep-ripple {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.55);
      pointer-events: none;
      animation: epRippleExpand 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    .btn-outline .ep-ripple,
    .nav-btns button.active .ep-ripple {
      background: rgba(26, 58, 24, 0.22);
    }

    /* Footer & Header Links Micro-Motion */
    footer a {
      display: inline-block;
      transition: transform 0.18s ease, color 0.18s ease;
    }
    footer a:hover {
      transform: translateY(-1px);
    }
  `;
  document.head.appendChild(style);

  // Attach tactile ripple wave to every clickable button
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

  // Smooth page-exit transition when navigating between HTML pages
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
})();

function triggerViewAnimation(elementOrId) {
  const el = typeof elementOrId === "string" ? document.getElementById(elementOrId) : elementOrId;
  if (!el) return;
  el.classList.remove("ep-view-animate");
  void el.offsetWidth; // Force reflow so animation replays cleanly
  el.classList.add("ep-view-animate");
}

const DEFAULT_EVENTPASS_STATE = {
  organizers: [
    {
      id: "ORG-101",
      organizationName: "Pateros Technological College Events & Admin Office",
      tagline: "Official Campus Seminars, Tech Summits, Concerts & Student Assemblies",
      brandColor: "#1a3a18",
      socialHandle: "@PTCEventsOfficial",
      payoutAccount: "GCash Merchant: 0917-000-1122 (PTC Events Office)",
      email: "admin@eventpass.ph",
      pass: "admin123",
      posts: [
        {
          id: "POST-101",
          time: "Today • 8:30 AM",
          tag: "EARLY BIRD PROMO",
          content: "Use promo code EARLYBIRD50 at checkout to get ₱50 OFF on Metro Indie Music & Arts Fest 2026 tickets! Limited slots remaining—pay instantly via QR Ph to unlock your Event Pass QR."
        }
      ]
    }
  ],
  attendees: [],
  promoCodes: [
    {
      id: "PROMO-101",
      organizerId: "ORG-101",
      code: "EARLYBIRD50",
      discountAmount: 50,
      description: "₱50 Early Bird Ticket Discount"
    }
  ],
  events: [
    {
      id: "EVT-101",
      organizerId: "ORG-101",
      organizerName: "Pateros Technological College Events & Admin Office",
      payoutDestination: "GCash Merchant: 0917-000-1122 (PTC Events Office)",
      title: "National Tech & AI Innovation Seminar 2026",
      category: "School Event / Seminar",
      date: "November 28, 2026 • 1:00 PM",
      venue: "PTC Main Auditorium",
      capacity: 150,
      isPaid: false,
      price: 0,
      budget: {
        venue: 5000,
        props: 3000,
        logistics: 2500
      },
      speakerName: "Dr. Elena Reyes, PhD (AI Research Lead)",
      speakerTopic: "Practical AI & Web Systems in Higher Education",
      gatePin: "482910",
      status: "OPEN"
    },
    {
      id: "EVT-102",
      organizerId: "ORG-101",
      organizerName: "Pateros Technological College Events & Admin Office",
      payoutDestination: "GCash / Maya Business: 0917-000-1122",
      title: "Metro Indie Music & Arts Fest 2026",
      category: "Concert / Festival",
      date: "December 05, 2026 • 6:00 PM",
      venue: "Makati Open Grounds",
      capacity: 300,
      isPaid: true,
      price: 500,
      budget: {
        venue: 35000,
        props: 25000,
        logistics: 12000
      },
      speakerName: "",
      speakerTopic: "",
      gatePin: "910344",
      status: "OPEN"
    },
    {
      id: "EVT-103",
      organizerId: "ORG-101",
      organizerName: "Pateros Technological College Events & Admin Office",
      payoutDestination: "BDO Corporate Account: 0045-8812-9901 (PTC Events)",
      title: "Executive Gala & Corporate Banquet",
      category: "Catering / Banquet",
      date: "December 12, 2026 • 7:00 PM",
      venue: "Grand Ballroom, BGC",
      capacity: 120,
      isPaid: true,
      price: 1200,
      budget: {
        venue: 45000,
        props: 18000,
        logistics: 32000
      },
      speakerName: "",
      speakerTopic: "",
      gatePin: "774120",
      status: "OPEN"
    }
  ],
  registrations: [],
  evaluations: [],
  auditLogs: [
    {
      time: "08:00 AM",
      actor: "System Kernel",
      action: "EventPass Multi-Tenant Storefront & Direct QR Payment Gateway initialized."
    }
  ]
};

function loadEventPassState() {
  try {
    const raw = localStorage.getItem(EVENTPASS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(EVENTPASS_STORAGE_KEY, JSON.stringify(DEFAULT_EVENTPASS_STATE));
      return JSON.parse(JSON.stringify(DEFAULT_EVENTPASS_STATE));
    }
    const parsed = JSON.parse(raw);
    if (!parsed.promoCodes) parsed.promoCodes = [];
    return parsed;
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_EVENTPASS_STATE));
  }
}

function saveEventPassState(state) {
  localStorage.setItem(EVENTPASS_STORAGE_KEY, JSON.stringify(state));
}

function appendAuditLog(state, actor, action, organizerId = null) {
  const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  state.auditLogs.unshift({ time: now, actor, action, organizerId });
  if (state.auditLogs.length > 100) state.auditLogs.pop();
}

function getEventById(state, eventId) {
  return state.events.find(e => e.id === eventId) || null;
}

function getOrganizerById(state, orgId) {
  return (state.organizers || []).find(o => o.id === orgId) || null;
}

function isSeminarEvent(ev) {
  if (!ev) return false;
  const cat = (ev.category || "").toLowerCase();
  return cat.includes("seminar") || cat.includes("webinar");
}

function getBaseAttendeePortalUrl() {
  const currentHref = window.location.href.split("?")[0];
  return currentHref.endsWith("organizer.html")
    ? currentHref.replace(/organizer\.html$/, "index.html")
    : currentHref;
}

function getOrganizerStorefrontLink(orgId) {
  return `${getBaseAttendeePortalUrl()}?org=${encodeURIComponent(orgId)}`;
}

function getShareableEventLink(eventId, organizerId = null) {
  const base = getBaseAttendeePortalUrl();
  if (organizerId) {
    return `${base}?org=${encodeURIComponent(organizerId)}&event=${encodeURIComponent(eventId)}`;
  }
  return `${base}?event=${encodeURIComponent(eventId)}`;
}

function buildDynamicPaymentQrPayload({ sessionId, gatewayRef, channel, amount, currency, merchant, eventId, eventTitle }) {
  return JSON.stringify({
    standard: "QRPH-EMVCO-EVENTPASS",
    gateway: "EventPass Direct Merchant QR",
    sessionId,
    gatewayRef,
    channel,
    currency: currency || "PHP",
    exactAmount: Number(amount).toFixed(2),
    directMerchantPayout: merchant,
    eventId,
    eventTitle,
    autoUnlockOnSettlement: true
  });
}

function validateAndConsumeQrScan(rawScannedText, expectedEventId, scannerActor) {
  const state = loadEventPassState();
  const clean = (rawScannedText || "").trim();
  if (!clean) {
    return { ok: false, status: "EMPTY", message: "No QR token or Ticket Code provided." };
  }

  let parsedToken = clean;
  let parsedTicket = clean;
  try {
    const obj = JSON.parse(clean);
    if (obj.qrToken) parsedToken = String(obj.qrToken).trim();
    if (obj.ticketCode) parsedTicket = String(obj.ticketCode).trim();
  } catch (e) {}

  const reg = state.registrations.find(
    r =>
      r.qrToken.toLowerCase() === parsedToken.toLowerCase() ||
      r.ticketCode.toLowerCase() === parsedTicket.toLowerCase()
  );

  if (!reg) {
    appendAuditLog(state, scannerActor, `SECURITY ALERT: Unknown/Forged QR token "${clean}" rejected.`);
    saveEventPassState(state);
    return {
      ok: false,
      status: "INVALID",
      message: "ACCESS DENIED: Invalid or forged QR ticket. Record does not exist."
    };
  }

  const ev = getEventById(state, reg.eventId);
  const orgId = ev ? ev.organizerId : null;

  if (expectedEventId && reg.eventId !== expectedEventId) {
    appendAuditLog(state, scannerActor, `REJECTED: Cross-event ticket ${reg.ticketCode} (${ev ? ev.title : reg.eventId}).`, orgId);
    saveEventPassState(state);
    return {
      ok: false,
      status: "WRONG_EVENT",
      message: `WRONG EVENT GATE: Ticket ${reg.ticketCode} is registered for "${ev ? ev.title : reg.eventId}".`,
      reg,
      event: ev
    };
  }

  if (reg.qrState === "REVOKED" || reg.paymentStatus === "Rejected") {
    appendAuditLog(state, scannerActor, `REJECTED: Revoked/Rejected ticket ${reg.ticketCode} (${reg.attendeeName}).`, orgId);
    saveEventPassState(state);
    return {
      ok: false,
      status: "REVOKED",
      message: `ACCESS DENIED (REVOKED): Ticket ${reg.ticketCode} was rejected/revoked by the Organizer.`,
      reg,
      event: ev
    };
  }

  if (reg.qrState === "LOCKED" || reg.paymentStatus === "Pending Verification") {
    appendAuditLog(state, scannerActor, `REJECTED: Unpaid/Locked ticket ${reg.ticketCode} (${reg.attendeeName}).`, orgId);
    saveEventPassState(state);
    return {
      ok: false,
      status: "LOCKED",
      message: `ACCESS DENIED (UNPAID): Ticket ${reg.ticketCode} is LOCKED pending payment receipt.`,
      reg,
      event: ev
    };
  }

  if (reg.qrState === "CONSUMED") {
    appendAuditLog(state, scannerActor, `ANTI-PASSBACK BLOCKED: Duplicate scan of ${reg.ticketCode} (already consumed at ${reg.scannedAt}).`, orgId);
    saveEventPassState(state);
    return {
      ok: false,
      status: "DUPLICATE",
      message: `ACCESS DENIED — ALREADY CONSUMED! Ticket ${reg.ticketCode} (${reg.attendeeName}) was already scanned at ${reg.scannedAt}.`,
      reg,
      event: ev
    };
  }

  const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  reg.qrState = "CONSUMED";
  reg.scannedAt = timestamp;
  reg.scannedBy = scannerActor;
  appendAuditLog(state, scannerActor, `VERIFIED & CONSUMED: ${reg.ticketCode} (${reg.attendeeName}) entered at ${timestamp}.`, orgId);
  saveEventPassState(state);

  return {
    ok: true,
    status: "GRANTED",
    message: `ACCESS GRANTED — TICKET CONSUMED! ${reg.attendeeName} (${reg.ticketCode}) verified at ${timestamp}.`,
    reg,
    event: ev
  };
}

function subscribeEventPassSync(onUpdateCallback) {
  window.addEventListener("storage", function (e) {
    if (e.key === EVENTPASS_STORAGE_KEY && typeof onUpdateCallback === "function") {
      onUpdateCallback(loadEventPassState());
    }
  });
}