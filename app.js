const STORAGE_KEY = "thadam-demo-v1";
const initialCases = [
  { id: "NCRP-TN-26-1142", date: "25 Dec 2026", time: "09:42", district: "Chennai", category: "Part-time job fraud", domain: "quicktask-careers.example", payee: "brightstar.pay@upi", bank: "UPI · HDFC Bank", score: 94, risk: "High", status: "Needs review", complaint: "I saw a work from home job in a Telegram group. They asked me to pay a small training fee through the QR code on quicktask-careers.example. After I paid, they asked for another deposit and stopped replying.", links: 4, amount: "₹18,500", confidence: 96, source: "NCRP complaint", flags: ["UPI payee linked to 3 other complaints", "New domain registered 11 days ago", "Payment requested before employment"], hash: "sha256: 4bd1e62f9a8c…7a30", related: ["NCRP-TN-26-1138", "NCRP-TN-26-1091", "NCRP-TN-26-1026"] },
  { id: "NCRP-TN-26-1138", date: "25 Dec 2026", time: "08:17", district: "Coimbatore", category: "Investment fraud", domain: "growwell-trade.example", payee: "brightstar.pay@upi", bank: "UPI · HDFC Bank", score: 89, risk: "High", status: "Needs review", complaint: "An Instagram ad promised daily returns from a trading app. I was redirected to growwell-trade.example and asked to pay a joining amount. The UPI name shown was Bright Star Services.", links: 3, amount: "₹42,000", confidence: 92, source: "NCRP complaint", flags: ["Same UPI payee as NCRP-TN-26-1142", "Look-alike brand language", "Domain shares nameserver with 1 flagged site"], hash: "sha256: 938ef180ab62…2d1c", related: ["NCRP-TN-26-1142", "NCRP-TN-26-1091"] },
  { id: "NCRP-TN-26-1115", date: "24 Dec 2026", time: "17:06", district: "Madurai", category: "Online shopping fraud", domain: "dealbasket-now.example", payee: "deals.basket@okaxis", bank: "UPI · Axis Bank", score: 72, risk: "Medium", status: "Officer verified", complaint: "A discount store advertised on social media collected advance payment for a phone. The order page stopped loading and the seller's WhatsApp number is now unavailable.", links: 2, amount: "₹12,999", confidence: 83, source: "NCRP complaint", flags: ["Recently created storefront", "Payment requested outside marketplace"], hash: "sha256: 0b1a99465bf3…811e", related: [] },
  { id: "NCRP-TN-26-1091", date: "24 Dec 2026", time: "13:28", district: "Salem", category: "Part-time job fraud", domain: "taskpilot-work.example", payee: "brightstar.pay@upi", bank: "UPI · HDFC Bank", score: 91, risk: "High", status: "Needs review", complaint: "A recruiter sent a link to taskpilot-work.example on WhatsApp. The page asked for a refundable verification payment. After payment they blocked me.", links: 3, amount: "₹6,500", confidence: 95, source: "NCRP complaint", flags: ["Same UPI payee as 3 complaints", "Verification fee requested", "Site snapshot captured"], hash: "sha256: 194fbca72116…8a02", related: ["NCRP-TN-26-1142", "NCRP-TN-26-1138"] },
  { id: "NCRP-TN-26-1077", date: "23 Dec 2026", time: "15:51", district: "Tiruchirappalli", category: "Loan app impersonation", domain: "instantcash-help.example", payee: "cashassist@paytm", bank: "UPI · Paytm Payments Bank", score: 58, risk: "Medium", status: "Under monitoring", complaint: "An instant loan app charged a processing fee before disbursing a loan. The app disappeared from the store the next day.", links: 1, amount: "₹3,200", confidence: 74, source: "NCRP complaint", flags: ["Advance processing fee", "App listing no longer available"], hash: "sha256: 7e01bc30d5d1…131b", related: [] },
  { id: "NCRP-TN-26-1054", date: "23 Dec 2026", time: "11:32", district: "Erode", category: "Phishing / impersonation", domain: "tnpower-bill.example", payee: "service.tneb@upi", bank: "UPI · State Bank of India", score: 86, risk: "High", status: "Officer verified", complaint: "A message said my electricity connection would be disconnected unless I paid a small bill through a link. The page used a power board logo and requested a UPI transfer.", links: 2, amount: "₹4,850", confidence: 91, source: "NCRP complaint", flags: ["Government service impersonation", "Urgency and disconnection threat", "UPI collection"], hash: "sha256: 7f220ab89173…aa31", related: [] },
  { id: "NCRP-TN-26-1026", date: "22 Dec 2026", time: "16:20", district: "Vellore", category: "Investment fraud", domain: "primewealth-club.example", payee: "brightstar.pay@upi", bank: "UPI · HDFC Bank", score: 82, risk: "High", status: "Under monitoring", complaint: "A message in a local investment group promised a guaranteed return. The website asked for a deposit by QR code. No withdrawal was possible.", links: 2, amount: "₹25,000", confidence: 88, source: "NCRP complaint", flags: ["Guaranteed return claim", "Payee appears in other complaints"], hash: "sha256: 58cb90f770f2…d109", related: ["NCRP-TN-26-1142", "NCRP-TN-26-1138"] },
  { id: "NCRP-TN-26-0988", date: "21 Dec 2026", time: "10:04", district: "Thanjavur", category: "Online shopping fraud", domain: "trendcart-sale.example", payee: "trend.cart@okicici", bank: "UPI · ICICI Bank", score: 37, risk: "Low", status: "Officer verified", complaint: "I paid for shoes from a social media page. The seller replied once, then stopped responding. The transaction is disputed with my bank.", links: 1, amount: "₹2,400", confidence: 61, source: "NCRP complaint", flags: ["Social-media storefront", "No independent payment trail match"], hash: "sha256: 1f89190b00c5…b210", related: [] }
];

const seedEvents = [
  { icon: "⌁", tone: "teal", title: "Payment trail connected", description: "brightstar.pay@upi links 4 complaints across 4 districts.", time: "4 min ago" },
  { icon: "◉", tone: "amber", title: "Domain changed since last visit", description: "taskpilot-work.example now redirects to a parked page.", time: "22 min ago" },
  { icon: "▣", tone: "blue", title: "Evidence snapshot sealed", description: "quicktask-careers.example · SHA-256 recorded.", time: "38 min ago" }
];

const state = loadState();
let activeView = "overview";
let selectedCaseId = state.cases[0]?.id || null;
let activeFilter = "All cases";
let searchQuery = "";

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && Array.isArray(saved.cases)) return { cases: saved.cases, events: saved.events || seedEvents, customWatch: saved.customWatch || [] };
  } catch (error) {
    console.warn("Could not read the local THADAM demo workspace.", error);
  }
  return { cases: initialCases.map(item => ({ ...item })), events: [...seedEvents], customWatch: [] };
}
function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch (error) { toast("Could not save this change", "Browser storage may be full or unavailable."); console.error(error); }
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function getCase(id = selectedCaseId) { return state.cases.find(item => item.id === id) || state.cases[0]; }
function riskClass(risk) { return risk === "High" ? "risk-high" : risk === "Medium" ? "risk-medium" : "risk-low"; }
function statusClass(status) { return status === "Officer verified" ? "status-verified" : status === "Needs review" ? "status-review" : "status-draft"; }
function riskTag(item) { return `<span class="risk-pill ${riskClass(item.risk)}">${escapeHtml(item.risk)} · ${Number(item.score) || 0}</span>`; }
function statusTag(status) { return `<span class="status-pill ${statusClass(status)}">${escapeHtml(status)}</span>`; }
function toast(message, detail = "") {
  const region = document.getElementById("toast-region");
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = `${escapeHtml(message)}${detail ? `<small>${escapeHtml(detail)}</small>` : ""}`;
  region.append(el);
  window.setTimeout(() => el.remove(), 3600);
}
function recordEvent(title, description, icon = "✳", tone = "teal") {
  state.events.unshift({ title, description, icon, tone, time: "Just now" });
  state.events = state.events.slice(0, 12);
  persist();
}
function setView(view) {
  activeView = view;
  document.querySelectorAll(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.view === view));
  document.getElementById("breadcrumb-current").textContent = viewTitle(view);
  render();
  document.getElementById("sidebar").classList.remove("mobile-open");
}
function viewTitle(view) {
  return ({ overview: "Overview", complaints: "Complaints", "payment-trails": "Payment trails", evidence: "Evidence vault", monitoring: "Watchlist", notices: "Notice drafts", network: "Entity network", agents: "Agent activity" })[view] || "Overview";
}
function heading(title, subtitle, action = "") {
  return `<div class="page-heading"><div><div class="eyebrow">THADAM INTELLIGENCE WORKSPACE</div><h1>${title}</h1><p>${subtitle}</p></div>${action ? `<div class="heading-actions">${action}</div>` : ""}</div>`;
}
function render() {
  const page = document.getElementById("page-content");
  const views = { overview: renderOverview, complaints: renderComplaints, "payment-trails": renderPaymentTrails, evidence: renderEvidence, monitoring: renderMonitoring, notices: renderNotices, network: renderNetwork, agents: renderAgents };
  page.innerHTML = (views[activeView] || renderOverview)();
  document.getElementById("complaint-count").textContent = String(state.cases.length).padStart(2, "0");
}
function renderOverview() {
  const total = state.cases.length;
  const high = state.cases.filter(item => item.risk === "High").length;
  const verified = state.cases.filter(item => item.status === "Officer verified").length;
  const unresolved = state.cases.filter(item => item.status !== "Officer verified").length;
  const newest = [...state.cases].slice(0, 5);
  const openCasesButton = `<button class="btn" data-action="view-complaints"><span class="btn-icon">▤</span> View complaint queue</button>`;
  return `${heading("Good morning, Anand", "Here is the latest view of reported cyber incidents across Tamil Nadu.", `<button class="btn" data-action="import"><span class="btn-icon">↑</span> Import NCRP file</button><button class="btn btn-primary" data-action="new-case"><span class="btn-icon">＋</span> Add complaint</button>`)}
    <section class="overview-hero"><div class="hero-copy"><div class="hero-tag">THURSDAY, 25 DECEMBER 2026 <span style="color:#637d7d">/</span> PATROLLING BRIEF</div><h2>One payee. Four complaints. Four districts.</h2><p>Payment-trail intelligence surfaced a possible network across Chennai, Coimbatore, Salem and Vellore.</p></div><div class="hero-actions"><button class="btn" data-action="open-trail">Inspect payment trail <span>→</span></button><button class="btn btn-outline" data-action="view-network">View network</button></div></section>
    <section class="metrics-grid">
      <div class="metric-card"><div class="metric-top"><span>Complaints in queue</span><span class="metric-icon teal">▤</span></div><div class="metric-value-row"><span class="metric-value">${total}</span><span class="metric-change">+3 today</span></div><div class="metric-sub"><b>Across ${new Set(state.cases.map(item => item.district)).size} districts</b> · NCRP intake</div></div>
      <div class="metric-card"><div class="metric-top"><span>High-risk clusters</span><span class="metric-icon red">⌁</span></div><div class="metric-value-row"><span class="metric-value">${high}</span><span class="metric-change" style="color:#ae6d19">1 new</span></div><div class="metric-sub">Shared payment identifiers detected</div></div>
      <div class="metric-card"><div class="metric-top"><span>Evidence snapshots</span><span class="metric-icon blue">▣</span></div><div class="metric-value-row"><span class="metric-value">${total + 16}</span><span class="metric-change">↑ 12%</span></div><div class="metric-sub">Timestamped · hashes recorded</div></div>
      <div class="metric-card"><div class="metric-top"><span>Officer verified</span><span class="metric-icon amber">✓</span></div><div class="metric-value-row"><span class="metric-value">${verified}</span><span class="metric-change" style="color:#a0702a">${unresolved} to review</span></div><div class="metric-sub">Classification remains human-led</div></div>
    </section>
    <section class="dashboard-grid">
      <div class="panel"><div class="panel-header"><div><div class="panel-title">Recent complaints</div><div class="panel-subtitle">Latest NCRP reports with linked digital identifiers</div></div><button class="text-link" data-action="view-complaints">View all →</button></div>
      <div class="table-wrap"><table><thead><tr><th>COMPLAINT / DOMAIN</th><th>DISTRICT</th><th>RISK</th><th>STATUS</th></tr></thead><tbody>${newest.map(item => `<tr class="clickable-row" data-case="${escapeHtml(item.id)}"><td><div class="complaint-id">${escapeHtml(item.id)}</div><div class="domain-name" style="margin-top:4px">${escapeHtml(item.domain)}</div></td><td>${escapeHtml(item.district)}</td><td>${riskTag(item)}</td><td>${statusTag(item.status)}</td></tr>`).join("")}</tbody></table></div>
      <div class="panel-header"><span class="panel-subtitle">${total} records · sorted by latest report</span>${openCasesButton}</div></div>
      <div class="right-stack">
        <div class="panel network-panel"><div class="panel-header"><div><div class="panel-title">Emerging network</div><div class="panel-subtitle">Shared UPI · 4 complaints · 4 districts</div></div><button class="text-link" data-action="view-network">Explore →</button></div>
          <div class="network-canvas"><svg viewBox="0 0 300 190" aria-hidden="true"><line class="network-line" x1="144" y1="94" x2="55" y2="38"/><line class="network-line" x1="144" y1="94" x2="247" y2="37"/><line class="network-line" x1="144" y1="94" x2="55" y2="150"/><line class="network-line" x1="144" y1="94" x2="249" y2="146"/><line class="network-line" x1="55" y1="38" x2="247" y2="37"/></svg>
          <button class="network-node node-domain" style="left:18%;top:21%" title="quicktask-careers.example" data-case="NCRP-TN-26-1142">↗</button><button class="network-node node-domain" style="left:82%;top:20%" title="growwell-trade.example" data-case="NCRP-TN-26-1138">↗</button><button class="network-node node-payee" style="left:48%;top:49%" title="brightstar.pay@upi" data-action="open-trail">₹</button><button class="network-node node-complaint" style="left:19%;top:80%" title="NCRP-TN-26-1091" data-case="NCRP-TN-26-1091">C</button><button class="network-node node-domain" style="left:83%;top:78%" title="primewealth-club.example" data-case="NCRP-TN-26-1026">↗</button></div>
          <div class="network-legend"><span><i class="legend-dot" style="background:#dc9383"></i>Domain</span><span><i class="legend-dot" style="background:#64b795"></i>Payment ID</span><span><i class="legend-dot" style="background:#87a7c0"></i>Complaint</span></div></div>
        <div class="panel"><div class="panel-header"><div><div class="panel-title">Agent activity</div><div class="panel-subtitle">Latest observations · demo simulation</div></div><button class="text-link" data-action="view-agents">All activity →</button></div><div class="signal-list">${state.events.slice(0, 3).map(event => `<div class="signal-item"><span class="signal-icon ${escapeHtml(event.tone)}">${escapeHtml(event.icon)}</span><div class="signal-copy"><b>${escapeHtml(event.title)}</b><div>${escapeHtml(event.description)}</div><small>${escapeHtml(event.time)}</small></div></div>`).join("")}</div></div>
      </div>
    </section>`;
}
function filteredCases() {
  return state.cases.filter(item => {
    const text = `${item.id} ${item.domain} ${item.district} ${item.category} ${item.payee}`.toLowerCase();
    const matchesSearch = !searchQuery || text.includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === "All cases" || (activeFilter === "Needs review" && item.status === "Needs review") || (activeFilter === "Officer verified" && item.status === "Officer verified") || (activeFilter === "High risk" && item.risk === "High");
    return matchesSearch && matchesFilter;
  });
}
function renderCaseTable(items) {
  return `<div class="table-wrap"><table class="case-table"><thead><tr><th>COMPLAINT</th><th>DISTRICT / CATEGORY</th><th>PAYMENT IDENTIFIER</th><th>RISK</th><th>OFFICER STATUS</th></tr></thead><tbody>${items.length ? items.map(item => `<tr class="clickable-row" data-case="${escapeHtml(item.id)}"><td><div class="complaint-id">${escapeHtml(item.id)}</div><div class="domain-name" style="margin-top:4px">${escapeHtml(item.domain)}</div><div class="cell-secondary">${escapeHtml(item.date)} · ${escapeHtml(item.time)}</div></td><td>${escapeHtml(item.district)}<div class="cell-secondary">${escapeHtml(item.category)}</div></td><td><span class="domain-name">${escapeHtml(item.payee)}</span><div class="cell-secondary">${escapeHtml(item.bank)}</div></td><td>${riskTag(item)}</td><td>${statusTag(item.status)}</td></tr>`).join("") : `<tr><td colspan="5"><div class="empty-state">No complaints match these filters.</div></td></tr>`}</tbody></table></div>`;
}
function renderCaseDetail(item) {
  if (!item) return `<div class="panel empty-state">Select a complaint to inspect the evidence.</div>`;
  const related = item.related?.length ? item.related.length : 0;
  return `<aside class="panel case-detail"><div class="detail-heading"><div class="detail-heading-top">${riskTag(item)}${statusTag(item.status)}<span class="complaint-id">${escapeHtml(item.id)}</span></div><h3>${escapeHtml(item.category)}</h3><div class="detail-domain">${escapeHtml(item.domain)}</div></div>
    <div class="detail-section"><div class="detail-label">Complaint details</div><div class="detail-grid"><div class="detail-field"><small>District</small><b>${escapeHtml(item.district)}</b></div><div class="detail-field"><small>Reported</small><b>${escapeHtml(item.date)} · ${escapeHtml(item.time)}</b></div><div class="detail-field"><small>Reported loss</small><b>${escapeHtml(item.amount || "Not provided")}</b></div><div class="detail-field"><small>Linked cases</small><b>${related} related</b></div></div></div>
    <div class="detail-section"><div class="detail-label">Complaint narrative</div><div style="font-size:9px;line-height:1.65;color:#647477">${escapeHtml(item.complaint)}</div></div>
    <div class="detail-section"><div class="detail-label">Agent findings · ${Number(item.confidence) || 0}% confidence</div>${(item.flags || []).slice(0, 3).map(flag => `<div class="evidence-line"><span class="evidence-check">!</span><span><b>${escapeHtml(flag)}</b><small>Requires officer review · rule-based demo signal</small></span></div>`).join("")}</div>
    <div class="detail-section"><div class="detail-label">Evidence integrity</div><div class="evidence-line"><span class="evidence-check">✓</span><span><b>Complaint record captured</b><small>${escapeHtml(item.hash || "Hash pending")} · local demo record</small></span></div></div>
    <div class="detail-actions">${item.status !== "Officer verified" ? `<button class="btn btn-primary btn-small" data-action="verify" data-id="${escapeHtml(item.id)}">✓ Verify findings</button>` : `<button class="btn btn-small" data-action="reopen" data-id="${escapeHtml(item.id)}">↶ Reopen review</button>`}<button class="btn btn-small" data-action="draft-notice" data-id="${escapeHtml(item.id)}">Draft notice</button></div>
    <div style="padding:0 14px 13px;color:#a0aaa7;font-size:8px">No notice is issued or transmitted by this demo.</div></aside>`;
}
function renderComplaints() {
  const items = filteredCases();
  const action = `<button class="btn" data-action="export"><span class="btn-icon">↓</span> Export CSV</button><button class="btn btn-primary" data-action="import"><span class="btn-icon">↑</span> Import NCRP file</button>`;
  return `${heading("Complaint intelligence", "Review extracted identifiers, supporting evidence and explainable risk signals.", action)}
    <div class="case-layout"><section class="panel"><div class="filter-bar"><div class="search-box"><input id="case-search" type="search" placeholder="Search complaint, domain, district or UPI…" value="${escapeHtml(searchQuery)}"></div><select id="case-filter" class="select-filter"><option ${activeFilter === "All cases" ? "selected" : ""}>All cases</option><option ${activeFilter === "Needs review" ? "selected" : ""}>Needs review</option><option ${activeFilter === "Officer verified" ? "selected" : ""}>Officer verified</option><option ${activeFilter === "High risk" ? "selected" : ""}>High risk</option></select><span class="case-count">${items.length} of ${state.cases.length} complaints</span></div>${renderCaseTable(items)}</section>${renderCaseDetail(getCase())}</div>`;
}
function renderPaymentTrails() {
  const brightStar = state.cases.filter(item => item.payee === "brightstar.pay@upi");
  const groups = [
    { payee: "brightstar.pay@upi", bank: "UPI · HDFC Bank · synthetic identifier", cases: brightStar, amount: "₹92,000", last: "Last observed 4 min ago" },
    { payee: "deals.basket@okaxis", bank: "UPI · Axis Bank · synthetic identifier", cases: state.cases.filter(item => item.payee === "deals.basket@okaxis"), amount: "₹12,999", last: "Last observed 1 day ago" },
    { payee: "service.tneb@upi", bank: "UPI · State Bank of India · synthetic identifier", cases: state.cases.filter(item => item.payee === "service.tneb@upi"), amount: "₹4,850", last: "Last observed 2 days ago" }
  ];
  return `${heading("Payment-trail intelligence", "A repeated payment identifier can connect changing domains to the same investigation thread.", `<button class="btn" data-action="export">↓ Export trail summary</button>`)}
    <div class="overview-hero"><div class="hero-copy"><div class="hero-tag">PAYEE CORRELATION <span style="color:#637d7d">/</span> EXPLAINABLE SIGNAL</div><h2>${brightStar.length} complaints may share a payment destination.</h2><p>Domain, claim and district differ. The payment identifier repeats. Shared identifiers are leads—not proof of common control.</p></div><div class="hero-actions"><button class="btn" data-action="view-network">Open entity network →</button></div></div>
    <div class="content-grid">${groups.map(group => `<article class="panel trail-card"><div class="trail-top"><div class="payee-icon">₹</div><div class="trail-title"><h3>${escapeHtml(group.payee)}</h3><p>${escapeHtml(group.bank)}</p></div><div class="trail-stat">${group.cases.length}<small>complaint${group.cases.length === 1 ? "" : "s"}</small></div></div><div class="trail-domains">${group.cases.map(item => `<button class="domain-chip" data-case="${escapeHtml(item.id)}">${escapeHtml(item.domain)}</button>`).join("") || '<span class="domain-chip">No linked reports</span>'}</div><div class="trail-foot"><span>Reported loss · ${escapeHtml(group.amount)}</span><span>${escapeHtml(group.last)}</span></div><div class="trail-foot" style="border:0;padding-top:7px"><span>Correlation confidence · ${group.cases.length > 2 ? "High" : "Needs more evidence"}</span><button class="text-link" data-action="view-network">Inspect links →</button></div></article>`).join("")}</div>
    <div class="panel" style="margin-top:14px"><div class="panel-header"><div><div class="panel-title">Why these records are grouped</div><div class="panel-subtitle">Review the visible evidence before treating an association as meaningful.</div></div></div><div class="signal-list"><div class="signal-item"><span class="signal-icon teal">✓</span><div class="signal-copy"><b>Exact payment handle match</b><div>All four linked complaints contain the same normalized UPI identifier in the complainant narrative.</div></div></div><div class="signal-item"><span class="signal-icon amber">!</span><div class="signal-copy"><b>Shared payment services can create false positives</b><div>A common aggregator, family account or transcribed identifier may not indicate shared control. Confirm attribution independently.</div></div></div></div></div>`;
}
function renderEvidence() {
  const rows = state.cases.map(item => `<tr class="clickable-row" data-case="${escapeHtml(item.id)}"><td><div class="complaint-id">${escapeHtml(item.id)}</div><div class="cell-secondary">${escapeHtml(item.domain)}</div></td><td>${escapeHtml(item.date)} · ${escapeHtml(item.time)}</td><td><span class="status-pill status-verified">SHA-256 recorded</span></td><td><span class="domain-name">${escapeHtml(item.hash || "Pending")}</span></td><td><button class="text-link" data-action="evidence-detail" data-id="${escapeHtml(item.id)}">Inspect →</button></td></tr>`).join("");
  return `${heading("Evidence vault", "An append-only demo ledger of complaint records and simulated site observations.", `<button class="btn" data-action="export">↓ Export evidence manifest</button>`)}
    <div class="overview-hero"><div class="hero-copy"><div class="hero-tag">CHAIN OF CUSTODY <span style="color:#637d7d">/</span> LOCAL DEMO LEDGER</div><h2>Evidence is a record. Not a verdict.</h2><p>Snapshots, timestamps and hashes help preserve what was observed. They do not establish authenticity or guilt on their own.</p></div><div class="hero-actions"><button class="btn" data-action="capture">＋ Record demo observation</button></div></div>
    <div class="panel"><div class="panel-header"><div><div class="panel-title">Evidence manifest</div><div class="panel-subtitle">${state.cases.length} complaint records · locally stored · synthetic data</div></div><span class="status-pill status-verified">● LOCAL ONLY</span></div><div class="table-wrap"><table><thead><tr><th>RECORD / SOURCE</th><th>OBSERVED AT</th><th>INTEGRITY STATUS</th><th>HASH (SHORT FORM)</th><th></th></tr></thead><tbody>${rows}</tbody></table></div></div>
    <div class="content-grid" style="margin-top:14px"><div class="panel"><div class="panel-header"><div><div class="panel-title">Evidence handling notes</div><div class="panel-subtitle">Demonstration safeguards</div></div></div><div class="signal-list"><div class="signal-item"><span class="signal-icon teal">⌁</span><div class="signal-copy"><b>Hash on capture</b><div>SHA-256 is calculated over bytes when a file is captured; the digest alone is not proof of source or provenance.</div></div></div><div class="signal-item"><span class="signal-icon blue">◷</span><div class="signal-copy"><b>Record failures too</b><div>CAPTCHA, timeout and unavailable-site outcomes should remain explicit, not be silently treated as successful capture.</div></div></div></div></div><div class="panel"><div class="panel-header"><div><div class="panel-title">Collection boundary</div><div class="panel-subtitle">What this prototype does not do</div></div></div><div class="signal-list"><div class="signal-item"><span class="signal-icon amber">!</span><div class="signal-copy"><b>No live website browsing or QR decoding</b><div>Capture rows are labelled synthetic. No target site is contacted and no real payment identifier should be entered.</div></div></div></div></div></div>`;
}
function renderMonitoring() {
  const watched = [
    { domain: "quicktask-careers.example", reason: "Linked payee · repeat observation", status: "Monitored", last: "4 min ago", cases: 3 },
    { domain: "taskpilot-work.example", reason: "Prior redirect changed", status: "Changed", last: "22 min ago", cases: 2 },
    { domain: "growwell-trade.example", reason: "High-risk complaint · human review", status: "Monitored", last: "1 hr ago", cases: 2 },
    ...state.customWatch.map(domain => ({ domain, reason: "Officer-added demo watch", status: "Queued", last: "Not yet observed", cases: 0 }))
  ];
  return `${heading("Domain watchlist", "Queue repeat observations for officer-selected domains. Scheduled checks are simulated in this demo.", `<button class="btn btn-primary" data-action="add-watch">＋ Add to watchlist</button>`)}
    <div class="overview-hero"><div class="hero-copy"><div class="hero-tag">SCHEDULED OBSERVATION <span style="color:#637d7d">/</span> SIMULATED</div><h2>Changes become part of the trail.</h2><p>Repeated observations can show when a redirect, page or payment method changes. No websites are visited in this prototype.</p></div><div class="hero-actions"><button class="btn btn-outline" data-action="refresh-watch">↻ Simulate check cycle</button></div></div>
    <div class="panel"><div class="panel-header"><div><div class="panel-title">Monitored domains</div><div class="panel-subtitle">${watched.length} domains · checks are illustrative and do not access the internet</div></div><span class="status-pill status-review">DEMO SIMULATION</span></div><div class="table-wrap"><table><thead><tr><th>DOMAIN</th><th>REASON FOR MONITORING</th><th>OBSERVATION</th><th>LAST CHECK</th><th>LINKED CASES</th></tr></thead><tbody>${watched.map((item, index) => `<tr><td><span class="domain-name">${escapeHtml(item.domain)}</span></td><td>${escapeHtml(item.reason)}</td><td><span class="status-pill ${index === 1 ? "status-review" : "status-verified"}">${escapeHtml(item.status)}</span></td><td>${escapeHtml(item.last)}</td><td>${item.cases}</td></tr>`).join("")}</tbody></table></div></div>
    <div class="panel" style="margin-top:14px"><div class="panel-header"><div><div class="panel-title">Observation cadence</div><div class="panel-subtitle">Demo schedule only</div></div></div><div class="signal-list"><div class="signal-item"><span class="signal-icon teal">◷</span><div class="signal-copy"><b>Every 6 hours · public page snapshot</b><div>Capture timestamp, final URL, redirect chain, visible text and evidence hash.</div></div></div><div class="signal-item"><span class="signal-icon amber">!</span><div class="signal-copy"><b>Failures remain visible</b><div>DNS error, timeout and CAPTCHA outcomes are recorded as collection failures, never inferred as a clean site.</div></div></div></div></div>`;
}
function renderNotices() {
  const drafts = state.cases.filter(item => item.noticeDraft);
  return `${heading("Notice drafts", "Drafts are generated only for officer-verified findings. THADAM never sends or submits a notice.", `<button class="btn" data-action="notice-guidance">ⓘ Review safeguards</button>`)}
    <div class="overview-hero"><div class="hero-copy"><div class="hero-tag">HUMAN APPROVAL REQUIRED <span style="color:#637d7d">/</span> NO AUTOMATIC RELEASE</div><h2>${drafts.length} draft${drafts.length === 1 ? "" : "s"} prepared · ${state.cases.filter(item => item.status === "Officer verified").length} verified case${state.cases.filter(item => item.status === "Officer verified").length === 1 ? "" : "s"}</h2><p>A draft is not legal advice, a finding of fact, or an issued notice. An authorized officer must review the legal basis and supporting record.</p></div><div class="hero-actions"><button class="btn btn-outline" data-action="view-complaints">Review complaints →</button></div></div>
    ${drafts.length ? `<div class="content-grid">${drafts.map(item => noticeCard(item)).join("")}</div>` : `<div class="panel empty-state" style="padding:43px"><div style="font-size:25px;color:#b2c2b9;margin-bottom:8px">▧</div><b style="display:block;color:#536469;font:700 12px Manrope,sans-serif">No notice drafts prepared</b><span>Verify a complaint before creating a local draft.</span></div>`}
    <div class="panel" style="margin-top:14px"><div class="panel-header"><div><div class="panel-title">Before any real-world action</div><div class="panel-subtitle">A mandatory review checklist for a future production implementation</div></div></div><div class="signal-list"><div class="signal-item"><span class="signal-icon teal">1</span><div class="signal-copy"><b>Confirm authority and applicable law</b><div>Validate the current legal basis, jurisdiction, recipient and procedural requirements with authorized legal personnel.</div></div></div><div class="signal-item"><span class="signal-icon teal">2</span><div class="signal-copy"><b>Verify evidence and attribution</b><div>Inspect source records, capture integrity and counter-indicators; a payment match or model score alone is not attribution.</div></div></div><div class="signal-item"><span class="signal-icon amber">3</span><div class="signal-copy"><b>Record authorized approval and delivery</b><div>Keep the reviewer, approver, version and delivery receipt in an auditable system. This demo cannot transmit notices.</div></div></div></div></div>`;
}
function noticeCard(item) {
  return `<article class="panel notice-card"><div class="notice-top"><div><h3>Draft · ${escapeHtml(item.domain)}</h3><p>${escapeHtml(item.id)} · ${escapeHtml(item.district)} · verified by officer</p></div><span class="status-pill status-draft">DRAFT ONLY</span></div><div class="notice-preview"><b>For review only · illustrative template</b><br><br>To: [Authorized recipient]<br>Subject: Request for review regarding reported online content<br><br>This draft references complaint ${escapeHtml(item.id)} and the reported domain ${escapeHtml(item.domain)}. Before any use, the authorized reviewer must verify the evidence, legal basis, recipient, scope, current procedural requirements and applicable statutory provisions. This generated text is not a legal determination or an issued notice.</div><div class="notice-meta"><span>● Classification verified</span><span>● No recipient set</span><span>● Not sent</span></div><div style="display:flex;gap:7px"><button class="btn btn-small" data-action="view-case" data-id="${escapeHtml(item.id)}">View evidence</button><button class="btn btn-small" data-action="download-notice" data-id="${escapeHtml(item.id)}">↓ Download draft</button></div></article>`;
}
function renderNetwork() {
  const linked = ["NCRP-TN-26-1142", "NCRP-TN-26-1138", "NCRP-TN-26-1091", "NCRP-TN-26-1026"].map(id => state.cases.find(item => item.id === id)).filter(Boolean);
  const labels = [
    { x: 18, y: 18, id: linked[0]?.id, text: linked[0]?.domain || "quicktask-careers.example", type: "domain" },
    { x: 77, y: 20, id: linked[1]?.id, text: linked[1]?.domain || "growwell-trade.example", type: "domain" },
    { x: 20, y: 75, id: linked[2]?.id, text: linked[2]?.domain || "taskpilot-work.example", type: "domain" },
    { x: 77, y: 77, id: linked[3]?.id, text: linked[3]?.domain || "primewealth-club.example", type: "domain" }
  ];
  return `${heading("Entity network", "Explore why complaints are grouped. Edges are reviewable leads, not proof of common ownership.", `<button class="btn" data-action="export">↓ Export network CSV</button>`)}
    <div class="network-page-grid"><div class="panel"><div class="panel-header"><div><div class="panel-title">Payment identifier correlation</div><div class="panel-subtitle">Visible edge = normalized identifier match · synthetic records only</div></div><span class="risk-pill risk-high">4 linked complaints</span></div>
      <div class="large-network"><svg viewBox="0 0 700 380" aria-hidden="true"><line class="network-line" x1="350" y1="185" x2="120" y2="75"/><line class="network-line" x1="350" y1="185" x2="570" y2="75"/><line class="network-line" x1="350" y1="185" x2="120" y2="290"/><line class="network-line" x1="350" y1="185" x2="570" y2="290"/><line class="network-line" x1="120" y1="75" x2="570" y2="75"/><line class="network-line" x1="120" y1="290" x2="570" y2="290"/></svg>
      ${labels.map(label => `<button class="network-node node-domain" style="left:${label.x}%;top:${label.y}%" data-case="${escapeHtml(label.id || "")}" title="${escapeHtml(label.text)}">↗<span class="network-label">${escapeHtml(label.text)}</span></button>`).join("")}
      <button class="network-node node-payee" style="left:50%;top:49%" data-action="open-trail" title="brightstar.pay@upi">₹<span class="network-label">brightstar.pay@upi</span></button></div>
      <div class="network-legend"><span><i class="legend-dot" style="background:#dc9383"></i>Reported domain</span><span><i class="legend-dot" style="background:#64b795"></i>Payment identifier</span></div></div>
      <div class="panel"><div class="panel-header"><div><div class="panel-title">Link explanation</div><div class="panel-subtitle">The evidence and limitations</div></div></div><div class="signal-list"><div class="signal-item"><span class="signal-icon teal">⌁</span><div class="signal-copy"><b>Exact identifier match</b><div>UPI handle is present in four independent complaint narratives.</div></div></div><div class="signal-item"><span class="signal-icon blue">⌖</span><div class="signal-copy"><b>Geographic spread</b><div>${new Set(linked.map(item => item.district)).size} districts reported the identifier.</div></div></div><div class="signal-item"><span class="signal-icon amber">!</span><div class="signal-copy"><b>Alternative explanations</b><div>Shared merchant, payment intermediary, copied payment text or data-entry error. Confirm with lawful records.</div></div></div></div><div class="detail-actions"><button class="btn btn-small" data-action="review-link">Mark link disputed</button><button class="btn btn-primary btn-small" data-action="view-complaints">Review cases</button></div></div></div>`;
}
function renderAgents() {
  const agents = [
    ["◎", "Intake & extraction", "Complaint text → cited identifiers", "Completed"],
    ["↗", "Safe observation", "Simulated site visit · no network access", "Simulated"],
    ["⌖", "Domain intelligence", "RDAP / DNS / certificate fields", "Simulated"],
    ["▦", "Payment analysis", "UPI / QR fields · no live QR decode", "Completed"],
    ["⌁", "Correlation & scoring", "Explainable rules · shared-service cautions", "Completed"],
    ["✓", "Officer verification", "Human classification and notice gate", "Awaiting review"]
  ];
  return `${heading("Agent activity", "A transparent view of the planned agent workflow. No agents contact external services in this demo.", `<button class="btn" data-action="simulate-run">↻ Simulate analysis run</button>`)}
    <div class="overview-hero"><div class="hero-copy"><div class="hero-tag">ORCHESTRATOR <span style="color:#637d7d">/</span> HUMAN-IN-THE-LOOP</div><h2>Agents prepare evidence. Officers make decisions.</h2><p>Each step records a result or an explicit failure. Classification and notice release remain behind human approval.</p></div><div class="hero-actions"><button class="btn" data-action="view-complaints">Open review queue →</button></div></div>
    <div class="content-grid"><div class="panel"><div class="panel-header"><div><div class="panel-title">Agent runbook</div><div class="panel-subtitle">One demo pass · stages can be skipped or returned for more evidence</div></div></div>${agents.map((agent, index) => `<div class="agent-row"><span class="agent-avatar">${escapeHtml(agent[0])}</span><div class="agent-row-copy"><b>${index + 1}. ${escapeHtml(agent[1])}</b><small>${escapeHtml(agent[2])}</small></div><span class="agent-state">${escapeHtml(agent[3])}</span></div>`).join("")}</div><div class="panel"><div class="panel-header"><div><div class="panel-title">Recent observations</div><div class="panel-subtitle">Locally stored demo events</div></div></div><div class="signal-list">${state.events.map(event => `<div class="signal-item"><span class="signal-icon ${escapeHtml(event.tone)}">${escapeHtml(event.icon)}</span><div class="signal-copy"><b>${escapeHtml(event.title)}</b><div>${escapeHtml(event.description)}</div><small>${escapeHtml(event.time)}</small></div></div>`).join("")}</div></div></div>`;
}
function openModal(title, body, actions) {
  const backdrop = document.getElementById("modal-backdrop");
  backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><h2 id="modal-title">${title}</h2><button class="modal-close" data-action="close-modal" aria-label="Close">×</button></div><div class="modal-body">${body}</div><div class="modal-actions">${actions}</div></section>`;
  backdrop.hidden = false;
}
function closeModal() { const modal = document.getElementById("modal-backdrop"); modal.hidden = true; modal.innerHTML = ""; }
function addComplaint() {
  openModal("Add a demo complaint", `<p>Enter synthetic case information only. This local prototype does not connect to NCRP or external services.</p><label class="form-label" for="new-domain">Reported domain</label><input class="form-input" id="new-domain" placeholder="sample-scam.example"><label class="form-label" for="new-district">District</label><input class="form-input" id="new-district" placeholder="e.g. Chennai"><label class="form-label" for="new-narrative">Narrative excerpt</label><textarea class="form-textarea" id="new-narrative" placeholder="Use a fictional example; avoid real victim data."></textarea>`, `<button class="btn" data-action="close-modal">Cancel</button><button class="btn btn-primary" data-action="save-case">Add local record</button>`);
}
function createComplaint() {
  const domain = document.getElementById("new-domain")?.value.trim();
  const district = document.getElementById("new-district")?.value.trim();
  const narrative = document.getElementById("new-narrative")?.value.trim();
  if (!domain || !district || !narrative) { toast("Complete all fields", "A domain, district and narrative excerpt are required."); return; }
  if (domain.length > 160 || district.length > 80 || narrative.length > 2000) { toast("Input is too long", "Keep the domain, district and narrative within the indicated demo limits."); return; }
  const id = `DEMO-TN-${new Date().getFullYear()}-${String(Date.now()).slice(-5)}`;
  state.cases.unshift({ id, date: new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(new Date()), time: new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit" }).format(new Date()), district, category: "Unclassified · officer review", domain, payee: "Not extracted", bank: "Not established", score: 0, risk: "Low", status: "Needs review", complaint: narrative, links: 0, amount: "Not provided", confidence: 0, source: "Officer-entered demo record", flags: ["Not yet analyzed", "No corroborating data attached"], hash: "pending · not yet sealed", related: [] });
  selectedCaseId = id;
  persist();
  recordEvent("Demo complaint added", `${domain} · ${district}`, "＋", "blue");
  closeModal(); setView("complaints"); toast("Complaint added to local demo", "No external system was contacted.");
}
function verifyCase(id, verified) {
  const item = state.cases.find(record => record.id === id);
  if (!item) return;
  if (verified) {
    openModal("Verify this finding?", `<p>You are changing the demo review status for <b>${escapeHtml(item.id)}</b>. This records a local prototype action only; it is not an official determination.</p><div class="notice-preview"><b>Classification considered</b><br>${escapeHtml(item.domain)} · ${escapeHtml(item.risk)} risk<br><br><b>Evidence to review</b><br>${(item.flags || []).map(escapeHtml).join("<br>") || "No extracted flags"}</div><p>Confirm only for this synthetic demonstration. The action is reversible in the case workspace.</p>`, `<button class="btn" data-action="close-modal">Cancel</button><button class="btn btn-primary" data-action="confirm-verify" data-id="${escapeHtml(id)}">Confirm demo review</button>`);
    return;
  }
  item.status = "Needs review"; delete item.noticeDraft;
  persist(); recordEvent("Case returned for review", `${item.id} · verification reopened`, "↶", "amber"); render(); toast("Case returned to review");
}
function finishVerification(id) {
  const item = state.cases.find(record => record.id === id);
  if (!item) return;
  item.status = "Officer verified";
  persist(); recordEvent("Officer verification recorded", `${item.id} · local demo action`, "✓", "teal");
  closeModal(); render(); toast("Demo verification recorded", "This prototype action is local and reversible.");
}
function createNotice(id) {
  const item = state.cases.find(record => record.id === id);
  if (!item) return;
  if (item.status !== "Officer verified") {
    toast("Verification required", "A notice draft is available only after officer verification.");
    return;
  }
  item.noticeDraft = true; persist();
  recordEvent("Illustrative notice draft prepared", `${item.id} · not issued`, "▧", "blue");
  setView("notices"); toast("Local draft prepared", "Not legal advice. It has not been sent or submitted.");
}
function csvEscape(value) {
  const text = String(value ?? "");
  const safeText = /^[\s]*[=+\-@\t\r]/.test(text) ? `'${text}` : text;
  return `"${safeText.replace(/"/g, '""')}"`;
}
function downloadCsv(filename, rows) {
  const csv = rows.map(row => row.map(csvEscape).join(",")).join("\r\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }));
  link.download = filename; document.body.append(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  toast("Export ready", `${filename} · contains local synthetic demo records.`);
}
function exportCases() {
  downloadCsv("thadam-demo-complaints.csv", [["complaint_id","reported_at","district","category","domain","payment_identifier","risk_score","risk","officer_status","evidence_hash"], ...state.cases.map(item => [item.id, `${item.date} ${item.time}`, item.district, item.category, item.domain, item.payee, item.score, item.risk, item.status, item.hash])]);
}
function exportEvidence() {
  downloadCsv("thadam-demo-evidence-manifest.csv", [["record_id","domain","observed_at","source","sha256_short_form","classification"], ...state.cases.map(item => [item.id,item.domain,`${item.date} ${item.time}`,item.source || "NCRP complaint",item.hash,item.status])]);
}
function exportNetwork() {
  downloadCsv("thadam-demo-payment-trails.csv", [["complaint_id","domain","payment_identifier","district","risk_score","linked_complaints"], ...state.cases.map(item => [item.id,item.domain,item.payee,item.district,item.score,(item.related || []).join("; ")])]);
}
function parseCsv(text) {
  const rows = []; let row = []; let field = ""; let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quoted && char === '"' && text[i + 1] === '"') { field += '"'; i++; }
    else if (char === '"') quoted = !quoted;
    else if (char === "," && !quoted) { row.push(field); field = ""; }
    else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(field); if (row.some(value => value.trim())) rows.push(row); row = []; field = "";
    } else field += char;
  }
  row.push(field); if (row.some(value => value.trim())) rows.push(row);
  return rows;
}
function normalizeHeader(value) { return value.toLowerCase().replace(/[^a-z0-9]/g, ""); }
function importComplaintRows(rows, sourceType) {
  if (rows.length < 2) { toast("No complaint rows found", "Upload a file with a header row and at least one record."); return; }
  const headers = rows[0].map(normalizeHeader);
  const findIndex = names => headers.findIndex(header => names.some(name => header.includes(name)));
  const idx = { id: findIndex(["complaintid","acknowledgement","ackno","id"]), district: findIndex(["district"]), narrative: findIndex(["complaint","narrative","description","details","incident"]), url: findIndex(["url","website","domain"]), date: findIndex(["date","reportedat","created"]) };
  const imported = [];
  rows.slice(1).forEach((cells, rowIndex) => {
    const get = index => index >= 0 ? String(cells[index] || "").trim() : "";
    const narrative = get(idx.narrative);
    const urlMatch = (get(idx.url) + " " + narrative).match(/(?:https?:\/\/)?(?:www\.)?[a-z0-9][a-z0-9.-]*\.[a-z]{2,}(?:\/[^\s,]*)?/i);
    if (!narrative && !urlMatch) return;
    const domain = (get(idx.url) || (urlMatch && urlMatch[0]) || "unresolved.example").replace(/^https?:\/\//i, "").replace(/^www\./i, "").split(/[/?#\s]/)[0];
    const payeeMatch = narrative.match(/[A-Z0-9._-]{2,}@[A-Z]{2,}/i);
    const complaintId = get(idx.id) || `IMPORT-${new Date().getFullYear()}-${String(Date.now() + rowIndex).slice(-6)}`;
    imported.push({ id: complaintId, date: get(idx.date) || new Intl.DateTimeFormat("en-IN", { day:"2-digit",month:"short",year:"numeric" }).format(new Date()), time: "Imported", district: get(idx.district) || "Not specified", category: "Unclassified · officer review", domain, payee: payeeMatch?.[0] || "Not extracted", bank: "Not established", score: 0, risk: "Low", status: "Needs review", complaint: narrative || "Complaint imported without narrative.", links: 0, amount: "Not provided", confidence: 0, source: `${sourceType} · row ${rowIndex + 2}`, flags: ["Unclassified · officer review required", "No score inferred from imported data"], hash: "pending · not yet sealed", related: [] });
  });
  if (!imported.length) { toast("No usable complaints found", "Expected complaint text, a URL, or both in the file."); return; }
  const known = new Set(state.cases.map(item => item.id));
  const fresh = imported.filter(item => !known.has(item.id));
  state.cases.unshift(...fresh); persist();
  recordEvent(`${sourceType} complaints imported`, `${fresh.length} new local rows · ${imported.length - fresh.length} duplicates skipped`, "↑", "blue");
  setView("complaints"); toast(`${fresh.length} complaint${fresh.length === 1 ? "" : "s"} imported`, `${imported.length - fresh.length} duplicate row(s) skipped. All imported cases await officer review.`);
}
async function readZipEntry(data, filename) {
  const bytes = new Uint8Array(data);
  const view = new DataView(data);
  const minEnd = Math.max(0, bytes.length - 65557);
  let endRecord = -1;
  for (let offset = bytes.length - 22; offset >= minEnd; offset--) {
    if (view.getUint32(offset, true) === 0x06054b50) { endRecord = offset; break; }
  }
  if (endRecord < 0) throw new Error("ZIP end record is missing");
  const entryCount = view.getUint16(endRecord + 10, true);
  let cursor = view.getUint32(endRecord + 16, true);
  for (let entry = 0; entry < entryCount; entry++) {
    if (view.getUint32(cursor, true) !== 0x02014b50) throw new Error("Invalid ZIP directory");
    const method = view.getUint16(cursor + 10, true);
    const compressedSize = view.getUint32(cursor + 20, true);
    const nameLength = view.getUint16(cursor + 28, true);
    const extraLength = view.getUint16(cursor + 30, true);
    const commentLength = view.getUint16(cursor + 32, true);
    const localOffset = view.getUint32(cursor + 42, true);
    const entryName = new TextDecoder().decode(bytes.subarray(cursor + 46, cursor + 46 + nameLength));
    cursor += 46 + nameLength + extraLength + commentLength;
    if (entryName !== filename) continue;
    if (view.getUint16(cursor - (46 + nameLength + extraLength + commentLength) + 8, true) & 1) throw new Error("Encrypted workbook entries are unsupported");
    const localNameLength = view.getUint16(localOffset + 26, true);
    const localExtraLength = view.getUint16(localOffset + 28, true);
    const start = localOffset + 30 + localNameLength + localExtraLength;
    const compressed = bytes.slice(start, start + compressedSize);
    if (method === 0) return compressed;
    if (method !== 8 || typeof DecompressionStream === "undefined") throw new Error("Unsupported workbook compression");
    const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    const reader = stream.getReader();
    const chunks = []; let total = 0;
    while (true) {
      const result = await reader.read();
      if (result.done) break;
      total += result.value.length;
      if (total > 10 * 1024 * 1024) { await reader.cancel(); throw new Error("Workbook XML exceeds the demo size limit"); }
      chunks.push(result.value);
    }
    const output = new Uint8Array(total); let offset = 0;
    for (const chunk of chunks) { output.set(chunk, offset); offset += chunk.length; }
    return output;
  }
  return null;
}
function parseXlsxRows(xmlText, sharedStrings) {
  const xml = new DOMParser().parseFromString(xmlText, "application/xml");
  if (xml.querySelector("parsererror")) throw new Error("Invalid worksheet XML");
  const columnIndex = reference => {
    const letters = String(reference).match(/^[A-Z]+/i)?.[0]?.toUpperCase() || "A";
    return [...letters].reduce((index, letter) => index * 26 + letter.charCodeAt(0) - 64, 0) - 1;
  };
  return [...xml.getElementsByTagName("row")].map(row => {
    const values = [];
    for (const cell of row.getElementsByTagName("c")) {
      const index = columnIndex(cell.getAttribute("r"));
      const type = cell.getAttribute("t");
      let value = cell.getElementsByTagName("v")[0]?.textContent || "";
      if (type === "s") value = sharedStrings[Number(value)] ?? "";
      else if (type === "inlineStr") value = [...cell.getElementsByTagName("t")].map(node => node.textContent || "").join("");
      values[index] = value;
    }
    return values.map(value => value || "");
  });
}
async function importXlsxFile(file) {
  try {
    const data = await file.arrayBuffer();
    const workbookBytes = await readZipEntry(data, "xl/workbook.xml");
    const relationsBytes = await readZipEntry(data, "xl/_rels/workbook.xml.rels");
    if (!workbookBytes || !relationsBytes) throw new Error("Workbook metadata is missing");
    const workbook = new DOMParser().parseFromString(new TextDecoder().decode(workbookBytes), "application/xml");
    const relations = new DOMParser().parseFromString(new TextDecoder().decode(relationsBytes), "application/xml");
    if (workbook.querySelector("parsererror") || relations.querySelector("parsererror")) throw new Error("Invalid workbook metadata");
    const sheet = workbook.getElementsByTagName("sheet")[0];
    const relationId = sheet?.getAttribute("r:id") || sheet?.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id");
    const relation = [...relations.getElementsByTagName("Relationship")].find(item => item.getAttribute("Id") === relationId);
    if (!relation) throw new Error("First worksheet reference is missing");
    let target = relation.getAttribute("Target") || "";
    target = target.replace(/^\/+/, "").replace(/^(\.\.\/)+/, "");
    const sheetPath = target.startsWith("xl/") ? target : `xl/${target}`;
    const sheetBytes = await readZipEntry(data, sheetPath);
    if (!sheetBytes) throw new Error("First worksheet is missing");
    const sharedBytes = await readZipEntry(data, "xl/sharedStrings.xml");
    const shared = sharedBytes ? new DOMParser().parseFromString(new TextDecoder().decode(sharedBytes), "application/xml") : null;
    if (shared?.querySelector("parsererror")) throw new Error("Invalid shared strings");
    const sharedStrings = shared ? [...shared.getElementsByTagName("si")].map(item => [...item.getElementsByTagName("t")].map(node => node.textContent || "").join("")) : [];
    importComplaintRows(parseXlsxRows(new TextDecoder().decode(sheetBytes), sharedStrings), "XLSX import");
  } catch (error) {
    console.error("XLSX import failed.", error);
    toast("Could not read XLSX file", "Use a standard, unencrypted .xlsx workbook with complaints in the first worksheet, or import CSV.");
  }
}
function importCsvFile(file) {
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) { toast("File too large", "For this demo, import files must be under 5 MB."); return; }
  if (/\.xlsx$/i.test(file.name)) { importXlsxFile(file); return; }
  const reader = new FileReader();
  reader.onerror = () => toast("Could not read file", "Check the file and try again.");
  reader.onload = () => {
    try { importComplaintRows(parseCsv(String(reader.result || "")), "CSV import"); }
    catch (error) { console.error("CSV import failed.", error); toast("CSV import failed", "Check the file encoding and column structure."); }
  };
  reader.readAsText(file);
}
async function addEvidenceObservation() {
  const item = getCase();
  if (!item) { toast("No complaint selected"); return; }
  const payload = `${item.id}|${item.domain}|${new Date().toISOString()}|SIMULATED_OBSERVATION`;
  let digest = "";
  try {
    if (globalThis.crypto?.subtle) {
      const bytes = new TextEncoder().encode(payload);
      const hash = await crypto.subtle.digest("SHA-256", bytes);
      digest = [...new Uint8Array(hash)].map(byte => byte.toString(16).padStart(2, "0")).join("");
    } else {
      digest = Array.from(payload).reduce((hash, char) => Math.imul(hash ^ char.charCodeAt(0), 16777619) >>> 0, 2166136261).toString(16).padStart(8,"0");
      toast("Web Crypto unavailable", "Recording a demo fingerprint only; this is not a SHA-256 digest.");
    }
    item.hash = `${globalThis.crypto?.subtle ? "sha256: " : "demo fingerprint: "}${digest}`;
    persist(); recordEvent("Simulated observation recorded", `${item.domain} · ${item.hash.slice(0,32)}…`, "▣", "teal");
    render(); toast("Observation fingerprint recorded", "Hashes synthetic text in this demo; it is not a website capture.");
  } catch (error) { console.error("Evidence fingerprint failed.", error); toast("Could not fingerprint observation", "The observation was not recorded."); }
}
function openAddWatch() {
  openModal("Add a domain to the demo watchlist", `<p>Only fictional example domains are accepted in this demo. No external domain is visited.</p><label class="form-label" for="watch-domain">Domain ending in .example</label><input class="form-input" id="watch-domain" placeholder="sample-site.example">`, `<button class="btn" data-action="close-modal">Cancel</button><button class="btn btn-primary" data-action="save-watch">Add to local watchlist</button>`);
}
function addWatchDomain() {
  const domain = document.getElementById("watch-domain")?.value.trim().toLowerCase();
  if (!domain || !/^[a-z0-9.-]+\.example$/.test(domain)) { toast("Use a fictional .example domain", "This demo does not accept real domains."); return; }
  if (state.customWatch.includes(domain)) { toast("Already on the watchlist"); return; }
  state.customWatch.push(domain); persist(); recordEvent("Domain added to demo watchlist", `${domain} · observation not yet run`, "◉", "blue");
  closeModal(); render(); toast("Added to local demo watchlist", "No DNS lookup or website visit was made.");
}
function simulateWatchCycle() {
  recordEvent("Demo observation cycle", "Simulated check · no external network request", "◷", "amber");
  render(); toast("Demo check cycle complete", "No domains were resolved or contacted.");
}
function downloadNotice(id) {
  const item = state.cases.find(record => record.id === id);
  if (!item || item.status !== "Officer verified" || !item.noticeDraft) { toast("Draft unavailable", "Only verified cases can have a local draft."); return; }
  const text = `THADAM — ILLUSTRATIVE DRAFT ONLY\nNOT LEGAL ADVICE · NOT AN ISSUED NOTICE · NOT FOR SERVICE\n\nComplaint: ${item.id}\nDistrict: ${item.district}\nReported domain: ${item.domain}\nOfficer review status: ${item.status}\n\nTo: [Authorized recipient]\nSubject: Request for review regarding reported online content\n\nThis draft references complaint ${item.id} and reported domain ${item.domain}. Before any use, an authorized reviewer must independently verify the source evidence, legal basis, jurisdiction, recipient, scope and current applicable procedure. This generated text does not determine any violation and has not been sent or submitted.\n`;
  const link = document.createElement("a"); link.href = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" })); link.download = `thadam-draft-${item.id}.txt`; document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  toast("Illustrative draft downloaded", "It is not a notice, legal advice or authorization to act.");
}
function handleAction(button) {
  const action = button.dataset.action;
  const id = button.dataset.id || button.dataset.case;
  if (action === "view-complaints") setView("complaints");
  else if (action === "view-network") setView("network");
  else if (action === "view-agents") setView("agents");
  else if (action === "open-trail") setView("payment-trails");
  else if (action === "import") document.getElementById("file-input").click();
  else if (action === "export") activeView === "evidence" ? exportEvidence() : activeView === "network" || activeView === "payment-trails" ? exportNetwork() : exportCases();
  else if (action === "new-case") addComplaint();
  else if (action === "save-case") createComplaint();
  else if (action === "close-modal") closeModal();
  else if (action === "verify") verifyCase(id, true);
  else if (action === "confirm-verify") finishVerification(id);
  else if (action === "reopen") verifyCase(id, false);
  else if (action === "draft-notice") createNotice(id);
  else if (action === "view-case") { selectedCaseId = id; setView("complaints"); }
  else if (action === "download-notice") downloadNotice(id);
  else if (action === "capture") addEvidenceObservation();
  else if (action === "evidence-detail") { selectedCaseId = id; toast("Evidence record selected", `${id} · synthetic demo record`); }
  else if (action === "add-watch") openAddWatch();
  else if (action === "save-watch") addWatchDomain();
  else if (action === "refresh-watch") simulateWatchCycle();
  else if (action === "review-link") openModal("Dispute this correlation?", `<p>Disputing a payment edge removes it from the demo network view and records the officer's reason. It does not delete complaint records.</p><label class="form-label" for="dispute-reason">Reason for dispute</label><textarea class="form-textarea" id="dispute-reason" placeholder="e.g. shared payment intermediary; attribution not established"></textarea>`, `<button class="btn" data-action="close-modal">Cancel</button><button class="btn btn-primary" data-action="confirm-dispute">Record dispute</button>`);
  else if (action === "confirm-dispute") { const reason = document.getElementById("dispute-reason")?.value.trim(); if (!reason) { toast("Add a reason", "The correlation is unchanged until the review rationale is recorded."); return; } closeModal(); recordEvent("Correlation marked disputed", reason.slice(0, 100), "!", "amber"); toast("Dispute recorded", "Demo graph retains its synthetic link; this action adds review context."); }
  else if (action === "notice-guidance") toast("Notice safeguards", "Verification is necessary, not sufficient. Legal and procedural review remains mandatory.");
  else if (action === "simulate-run") { recordEvent("Orchestrator demo run completed", "Local sample records · no remote model or intelligence services used", "✳", "teal"); render(); toast("Demo workflow simulated", "No external tools or services were contacted."); }
}
document.addEventListener("click", event => {
  const target = event.target.closest("[data-action], [data-view], [data-case]");
  if (!target) return;
  if (target.dataset.view) { event.preventDefault(); setView(target.dataset.view); return; }
  if (target.dataset.case && !target.dataset.action) { selectedCaseId = target.dataset.case; if (activeView === "overview") setView("complaints"); else render(); return; }
  if (target.dataset.action) handleAction(target);
});
document.addEventListener("input", event => {
  if (event.target.id === "case-search") { searchQuery = event.target.value; const selection = event.target.selectionStart; render(); const input = document.getElementById("case-search"); input.focus(); input.setSelectionRange(selection, selection); }
});
document.addEventListener("change", event => {
  if (event.target.id === "case-filter") { activeFilter = event.target.value; render(); }
  if (event.target.id === "file-input") { importCsvFile(event.target.files?.[0]); event.target.value = ""; }
});
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });
document.getElementById("help-button").addEventListener("click", () => openModal("About this THADAM demo", `<p><b>THADAM</b> demonstrates how reported websites and payment identifiers could be reviewed together while keeping the investigator in control.</p><div class="notice-preview"><b>Prototype boundary</b><br>All preloaded data is synthetic. Domain names use the reserved .example suffix. Nothing is sent to the internet, NCRP, a bank, a payment network, or a government service. Scores and agent findings are illustrative, not investigative conclusions.</div><p>Use the demo CSV template available from the README. Imported files remain in this browser's local storage.</p>`, `<button class="btn btn-primary" data-action="close-modal">Got it</button>`));
document.getElementById("today-date").textContent = new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "2-digit", month: "short", year: "numeric" }).format(new Date());
render();
