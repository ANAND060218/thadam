# THADAM

**Agentic Cyber Patrolling and Payment-Trail Intelligence Platform**  
Tamil Nadu Police Hackathon 2026 · Cyber Crime Wing

> Websites disappear. The trail does not.

THADAM is an investigator-led prototype for bringing complaint intake, digital-identifier review, payment-trail correlation, evidence records and human verification into one workspace.

## Run the demo

The app is a dependency-free static website. From this folder, run:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000>. You can also open `index.html` directly, although browser storage and file import work most consistently over localhost.

## Try the workflows

1. **Overview:** inspect the synthetic queue, high-risk signals and payment-trail network.
2. **Complaints:** search and filter cases; select one to review its narrative, rationale and evidence record.
3. **Officer verification:** choose a complaint, open **Verify findings**, and confirm the reversible demo review action.
4. **Notice drafts:** create a local illustrative draft from a verified record. Downloading produces a clearly marked text draft; it is never sent.
5. **Payment trails / Entity network:** inspect the shared-identifier correlation and its alternative explanations. Record a disputed link with a reason.
6. **Evidence vault:** record a fingerprint of a synthetic observation payload and export the local evidence manifest.
7. **Watchlist:** add fictional `.example` domains or simulate a check cycle. No domain is resolved or visited.
8. **Import / export:** import CSV or XLSX (first worksheet) with a header row containing fields such as `complaint_id`, `district`, `complaint`, `url`, and `date`. Imported cases remain unclassified and require review. Export the current synthetic/local records as CSV.

A sample import file is included at [`sample-complaints.csv`](./sample-complaints.csv).

## Prototype boundaries

- All preloaded complaints, people, locations, payment handles, scores, evidence hashes and observations are fictional demo data. Domains use the reserved `.example` suffix.
- Imported CSV content is kept in browser `localStorage` on the current device. Use synthetic data only; this prototype has no authentication, encryption-at-rest, access controls, backup, or production case-management integration.
- No website, DNS, RDAP, certificate, bank, UPI, QR, NCRP, police or government endpoint is contacted. Observation and agent activity are simulated.
- Risk scores and correlation labels are illustrative rules, not evidence of guilt, attribution, or a legal conclusion.
- The notice workflow is a UI demonstration only. It does not provide legal advice or issue, transmit, or submit notices. Any real-world notice needs authorized legal and procedural review.
- Hashes shown in the seed dataset are illustrative. The **Record demo observation** action hashes a synthetic text payload in the browser; that is not a website capture or a chain-of-custody guarantee.
- This project is a hackathon prototype, not an operational law-enforcement system. Do not enter real complainant, suspect, payment, or case data.

## Implementation

- Plain HTML, CSS and JavaScript; no package install, server API, or third-party runtime dependency. XLSX import reads standard ZIP/worksheet XML in the browser.
- Responsive dashboard with complaint triage, evidence ledger, entity graph, monitoring queue, agent activity and notice-draft views.
- Local-only interaction state, CSV parsing/import, CSV exports, human verification/reopen actions, draft gating, local observation fingerprint, and synthetic watchlist.
- User-provided and imported text is HTML-escaped before display.

## Team

- **Team lead:** Anand V · Chennai Institute of Technology
- **Team member:** Karthik Venkatasubramanian

Contact details and demo-video link can be added by the team before submission.
