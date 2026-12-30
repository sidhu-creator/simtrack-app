# SIMTrack — Standalone App

An offline-capable, installable Progressive Web App (PWA) for searching registered people by phone number, managing authorized SIM records, and logging consent-based locations.

## Features
- **Search by Number (default tab):** Search people using full numbers (`+91 98201 00142`), raw digits (`9811000219`), partial digits (`00731`, `984`), or names. Shows a full profile card with avatar, address, carrier, SIM identifiers, check-in history, and an embedded mini India map pin. For unregistered numbers, runs client-side E.164/format analysis with a one-click **Register This Person** button.
- **Directory:** Browse and filter all registered people/SIMs by carrier and status.
- **Location Map:** Interactive pan/zoom India SVG map (plus Global lat/lng grid view).
- **Check-In Log:** Chronological log of consent-based GPS/manual location check-ins and status updates.
- **Offline Storage & Backup:** Saved locally in browser `localStorage`, with CSV/JSON export and JSON import.
- **Installable Standalone PWA:** Includes `manifest.json`, `sw.js`, and `icon.svg`.

## Privacy Note
Real-time telecom cell-tower tracking, private subscriber names, and home addresses cannot be pulled from arbitrary public phone numbers — those are restricted to telecom operators and law enforcement. All initial records are fictional sample data.

## Run Locally & Install
```bash
# Option 1: Node.js
node server.js

# Option 2: Python 3
python3 -m http.server 4173
```
Open `http://localhost:4173` in Chrome, Edge, or Safari, then click **Install App** (or *Add to Home Screen* on mobile) to run SIMTrack as a standalone window that works offline.
