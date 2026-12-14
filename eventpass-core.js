// EVENTPASS CORE ENGINE (SaaS Multi-Tenant Storefront & Automated QR Payment Edition)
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

// Unique website storefront link per organizer (?org=ORG-XXX)
function getOrganizerStorefrontLink(orgId) {
  return `${getBaseAttendeePortalUrl()}?org=${encodeURIComponent(orgId)}`;
}

// Direct ticket checkout link scoped to the organizer's page (?org=ORG-XXX&event=EVT-XXX)
function getShareableEventLink(eventId, organizerId = null) {
  const base = getBaseAttendeePortalUrl();
  if (organizerId) {
    return `${base}?org=${encodeURIComponent(organizerId)}&event=${encodeURIComponent(eventId)}`;
  }
  return `${base}?event=${encodeURIComponent(eventId)}`;
}

// ============================================================================
// DYNAMIC PAYMENT QR PAYLOAD GENERATOR (DIRECT-TO-ORGANIZER QR PH / PAYMONGO)
// ============================================================================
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

// ============================================================================
// ZERO-LOOPHOLE SINGLE-USE ANTI-PASSBACK QR GATE VALIDATOR
// ============================================================================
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