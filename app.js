(function () {
  'use strict';

  const STORAGE_KEY = 'simtrack_registry_v2';
  const RECENT_KEY = 'simtrack_recent_searches_v1';
  const THEME_KEY = 'simtrack_theme_v1';

  const INDIA_OUTLINE = [
    [37.0, 74.7], [36.8, 76.1], [35.9, 76.9], [35.5, 77.8], [34.6, 78.9], [32.9, 79.2],
    [32.1, 78.6], [31.5, 78.9], [30.7, 79.7], [30.1, 80.9], [29.1, 80.1],
    [28.5, 81.1], [27.9, 82.5], [27.4, 84.0], [26.8, 85.6], [26.4, 87.3], [26.6, 88.1],
    [27.2, 88.0], [28.0, 88.2], [27.9, 88.9], [27.1, 88.9],
    [26.9, 89.7], [26.8, 91.6], [27.3, 92.2], [27.8, 92.6], [28.4, 93.8], [29.1, 94.8],
    [29.4, 96.1], [28.2, 97.3], [27.1, 96.8], [26.4, 95.3],
    [25.7, 94.8], [24.6, 94.6], [23.8, 93.4], [22.1, 93.2], [22.0, 92.5], [23.4, 92.2],
    [23.0, 91.6], [23.8, 91.2], [24.2, 91.9], [24.9, 92.1], [25.2, 90.0], [26.0, 89.8],
    [25.4, 89.0], [24.2, 88.6], [22.6, 89.0], [21.7, 89.0],
    [21.5, 87.5], [20.3, 86.7], [19.3, 85.1], [18.3, 84.0], [17.7, 83.3], [16.5, 82.2],
    [15.5, 80.2], [14.1, 80.1], [13.1, 80.3], [11.9, 79.8], [10.3, 79.8], [9.3, 79.2],
    [8.1, 77.5],
    [8.8, 76.6], [10.0, 76.2], [11.8, 75.4], [12.9, 74.8], [14.8, 74.1], [15.5, 73.8],
    [16.9, 73.3], [19.0, 72.8], [20.7, 72.9],
    [21.6, 72.6], [22.2, 72.1], [20.9, 71.1], [20.7, 70.4], [21.6, 69.6], [22.4, 69.0],
    [22.9, 70.1], [22.8, 69.1], [23.6, 68.2], [24.2, 68.9], [24.4, 70.9],
    [25.2, 70.8], [26.9, 69.5], [27.9, 70.5], [28.9, 71.9], [30.1, 73.9], [31.5, 74.5],
    [32.3, 74.8], [32.7, 74.0], [33.8, 73.7], [34.8, 73.9], [35.7, 74.1], [36.5, 74.0]
  ];

  const SRI_LANKA_OUTLINE = [
    [9.8, 80.2], [9.2, 80.9], [8.5, 81.2], [7.2, 81.8], [6.0, 81.2], [5.9, 80.3], [6.9, 79.8], [8.2, 79.7], [9.5, 79.9]
  ];

  const ANDAMAN_ISLANDS = [
    [[13.4, 92.8], [12.6, 92.9], [11.6, 92.7], [11.8, 92.6], [13.2, 92.7]],
    [[8.1, 93.4], [7.0, 93.8], [6.8, 93.7], [7.8, 93.2]]
  ];

  const CITY_PRESETS = [
    { city: 'Mumbai', state: 'Maharashtra', pin: '400001', lat: 19.0760, lng: 72.8777 },
    { city: 'New Delhi', state: 'Delhi', pin: '110001', lat: 28.6139, lng: 77.2090 },
    { city: 'Bengaluru', state: 'Karnataka', pin: '560001', lat: 12.9716, lng: 77.5946 },
    { city: 'Hyderabad', state: 'Telangana', pin: '500001', lat: 17.3850, lng: 78.4867 },
    { city: 'Chennai', state: 'Tamil Nadu', pin: '600001', lat: 13.0827, lng: 80.2707 },
    { city: 'Kolkata', state: 'West Bengal', pin: '700001', lat: 22.5726, lng: 88.3639 },
    { city: 'Pune', state: 'Maharashtra', pin: '411001', lat: 18.5204, lng: 73.8567 },
    { city: 'Ahmedabad', state: 'Gujarat', pin: '380001', lat: 23.0225, lng: 72.5714 },
    { city: 'Jaipur', state: 'Rajasthan', pin: '302001', lat: 26.9124, lng: 75.7873 },
    { city: 'Lucknow', state: 'Uttar Pradesh', pin: '226001', lat: 26.8467, lng: 80.9462 },
    { city: 'Bhopal', state: 'Madhya Pradesh', pin: '462001', lat: 23.2599, lng: 77.4126 },
    { city: 'Guwahati', state: 'Assam', pin: '781001', lat: 26.1445, lng: 91.7362 },
    { city: 'Kochi', state: 'Kerala', pin: '682001', lat: 9.9312, lng: 76.2673 },
    { city: 'Chandigarh', state: 'Chandigarh', pin: '160001', lat: 30.7333, lng: 76.7794 },
    { city: 'Patna', state: 'Bihar', pin: '800001', lat: 25.5941, lng: 85.1376 },
    { city: 'Surat', state: 'Gujarat', pin: '395003', lat: 21.1702, lng: 72.8311 },
    { city: 'Indore', state: 'Madhya Pradesh', pin: '452001', lat: 22.7196, lng: 75.8577 },
    { city: 'Nagpur', state: 'Maharashtra', pin: '440001', lat: 21.1458, lng: 79.0882 },
    { city: 'Visakhapatnam', state: 'Andhra Pradesh', pin: '530001', lat: 17.6868, lng: 83.2185 },
    { city: 'Srinagar', state: 'Jammu & Kashmir', pin: '190001', lat: 34.0837, lng: 74.7973 }
  ];

  const COUNTRY_CODES = [
    { code: '91', country: 'India', mobileDigits: 10, note: 'Standard Indian mobile numbers start with 6, 7, 8, or 9.' },
    { code: '1', country: 'United States / Canada', mobileDigits: 10, note: 'NANP 10-digit format (area code + 7 digits).' },
    { code: '44', country: 'United Kingdom', mobileDigits: 10, note: 'UK mobile numbers typically begin with 07 (+44 7...).' },
    { code: '971', country: 'United Arab Emirates', mobileDigits: 9, note: 'UAE mobile numbers typically begin with 5.' },
    { code: '65', country: 'Singapore', mobileDigits: 8, note: 'Singapore mobile numbers typically begin with 8 or 9.' },
    { code: '61', country: 'Australia', mobileDigits: 9, note: 'Australian mobile numbers typically begin with 4.' },
    { code: '49', country: 'Germany', mobileDigits: 10, note: 'German mobile prefixes typically start with 15, 16, or 17.' },
    { code: '81', country: 'Japan', mobileDigits: 10, note: 'Japanese mobile numbers typically begin with 70, 80, or 90.' }
  ];

  function nowOffset(minutesAgo) {
    return new Date(Date.now() - minutesAgo * 60000).toISOString();
  }

  function createSampleData() {
    return {
      sims: [
        {
          id: 'sim-001', phone: '+91 98201 00142', name: 'Aarav Mehta', role: 'Fleet Lead',
          email: 'aarav.sample@example.com', address: '42 Demo Residency, Lower Parel',
          city: 'Mumbai', state: 'Maharashtra', pincode: '400013', lat: 19.0760, lng: 72.8777,
          carrier: 'Jio', circle: 'Mumbai Metro', simType: 'eSIM', plan: 'Enterprise 5G ₹699/mo',
          iccid: '8991861040001429801F', imei: '354892110445102', device: 'iPhone 15',
          status: 'Active', signal: '5G • -76 dBm', battery: 88, lastSeen: nowOffset(14),
          lastLandmark: 'Bandra-Kurla Complex Gate 4', notes: 'Primary dispatch SIM (sample record).'
        },
        {
          id: 'sim-002', phone: '+91 98110 00219', name: 'Priya Nair', role: 'Field Engineer',
          email: 'priya.sample@example.com', address: '18 Sample Enclave, Connaught Place',
          city: 'New Delhi', state: 'Delhi', pincode: '110001', lat: 28.6139, lng: 77.2090,
          carrier: 'Airtel', circle: 'Delhi NCR', simType: 'Nano SIM', plan: 'Postpaid Infinity ₹599/mo',
          iccid: '8991100021948832104F', imei: '862341059921047', device: 'Samsung Galaxy S24',
          status: 'Active', signal: '5G • -81 dBm', battery: 72, lastSeen: nowOffset(32),
          lastLandmark: 'Barakhamba Road Metro Hub', notes: 'Authorized field diagnostics kit SIM (sample).'
        },
        {
          id: 'sim-003', phone: '+91 98450 00308', name: 'Rohan Kulkarni', role: 'Site Supervisor',
          email: 'rohan.sample@example.com', address: 'Plot 7, Demo Tech Park, Indiranagar',
          city: 'Bengaluru', state: 'Karnataka', pincode: '560038', lat: 12.9716, lng: 77.5946,
          carrier: 'Jio', circle: 'Karnataka', simType: 'eSIM', plan: 'Corporate Roaming ₹799/mo',
          iccid: '8991861040003087712F', imei: '356712098441239', device: 'Pixel 9',
          status: 'Roaming', signal: '4G LTE • -91 dBm', battery: 54, lastSeen: nowOffset(65),
          lastLandmark: 'Electronic City Phase 1', notes: 'National roaming enabled for site visits (sample).'
        },
        {
          id: 'sim-004', phone: '+91 98300 00455', name: 'Ananya Sen', role: 'Logistics Coordinator',
          email: 'ananya.sample@example.com', address: '9 Park Lane Annex, Salt Lake Sector V',
          city: 'Kolkata', state: 'West Bengal', pincode: '700091', lat: 22.5726, lng: 88.3639,
          carrier: 'Vi', circle: 'Kolkata', simType: 'Nano SIM', plan: 'Business Plus ₹499/mo',
          iccid: '8991200045519082231F', imei: '358190442231876', device: 'OnePlus 12R',
          status: 'Active', signal: '4G+ • -84 dBm', battery: 91, lastSeen: nowOffset(22),
          lastLandmark: 'Sector V Logistics Bay', notes: 'East zone hub coordination line (sample).'
        },
        {
          id: 'sim-005', phone: '+91 98490 00512', name: 'Vikram Reddy', role: 'Warehouse Ops',
          email: 'vikram.sample@example.com', address: '104 Example Towers, Hitech City',
          city: 'Hyderabad', state: 'Telangana', pincode: '500081', lat: 17.3850, lng: 78.4867,
          carrier: 'Airtel', circle: 'Andhra Pradesh & Telangana', simType: 'Nano SIM', plan: 'Postpaid Corporate ₹499/mo',
          iccid: '8991100051277634019F', imei: '864419023318920', device: 'Redmi Note 13 Pro',
          status: 'Active', signal: '5G • -79 dBm', battery: 66, lastSeen: nowOffset(48),
          lastLandmark: 'Madhapur Depot South', notes: 'Warehouse scanner hotspot SIM (sample).'
        },
        {
          id: 'sim-006', phone: '+91 98250 00674', name: 'Sneha Patel', role: 'Sales Representative',
          email: 'sneha.sample@example.com', address: '27 Demo Avenue, SG Highway',
          city: 'Ahmedabad', state: 'Gujarat', pincode: '380054', lat: 23.0225, lng: 72.5714,
          carrier: 'Jio', circle: 'Gujarat', simType: 'Nano SIM', plan: 'Postpaid ₹399/mo',
          iccid: '8991861040006745190F', imei: '352908114763218', device: 'Samsung Galaxy A55',
          status: 'Offline', signal: 'No Signal', battery: 12, lastSeen: nowOffset(410),
          lastLandmark: 'Prahlad Nagar Circle', notes: 'Last ping before battery dropped low (sample).'
        },
        {
          id: 'sim-007', phone: '+91 94440 00731', name: 'Karthik Iyer', role: 'Support Technician',
          email: 'karthik.sample@example.com', address: '15 Sample Street, T. Nagar',
          city: 'Chennai', state: 'Tamil Nadu', pincode: '600017', lat: 13.0827, lng: 80.2707,
          carrier: 'BSNL', circle: 'Tamil Nadu', simType: 'Nano SIM', plan: 'Govt/PSU Plan ₹399/mo',
          iccid: '8991044007319820442F', imei: '869012334471829', device: 'Moto G84 5G',
          status: 'Lost / Stolen', signal: 'Flagged • Blocked Req', battery: 0, lastSeen: nowOffset(1180),
          lastLandmark: 'Guindy Industrial Estate', notes: 'Flagged lost — lodge block request on CEIR (sample).'
        },
        {
          id: 'sim-008', phone: '+91 98290 00863', name: 'Meera Joshi', role: 'Regional Manager',
          email: 'meera.sample@example.com', address: '63 Heritage Mock Lane, Malviya Nagar',
          city: 'Jaipur', state: 'Rajasthan', pincode: '302017', lat: 26.9124, lng: 75.7873,
          carrier: 'Airtel', circle: 'Rajasthan', simType: 'eSIM', plan: 'Executive ₹999/mo',
          iccid: '8991100086311092748F', imei: '359012883341009', device: 'iPhone 15 Pro',
          status: 'Active', signal: '5G • -74 dBm', battery: 79, lastSeen: nowOffset(19),
          lastLandmark: 'C-Scheme Regional Office', notes: 'North-West office executive line (sample).'
        },
        {
          id: 'sim-009', phone: '+91 98930 00918', name: 'Arjun Verma', role: 'Survey Agent',
          email: 'arjun.sample@example.com', address: '11 Lakeview Demo Colony, Arera',
          city: 'Bhopal', state: 'Madhya Pradesh', pincode: '462016', lat: 23.2599, lng: 77.4126,
          carrier: 'Vi', circle: 'Madhya Pradesh & Chhattisgarh', simType: 'IoT / M2M SIM', plan: 'M2M Telemetry ₹249/mo',
          iccid: '8991200091844201835F', imei: '867712009483211', device: 'Field GPS Tracker M4',
          status: 'Roaming', signal: '4G • -88 dBm', battery: 43, lastSeen: nowOffset(95),
          lastLandmark: 'MP Nagar Zone II', notes: 'Vehicle asset telemetry SIM (sample).'
        },
        {
          id: 'sim-010', phone: '+91 94350 00194', name: 'Devika Das', role: 'Branch Admin',
          email: 'devika.sample@example.com', address: '88 Sample Road, GS Road',
          city: 'Guwahati', state: 'Assam', pincode: '781005', lat: 26.1445, lng: 91.7362,
          carrier: 'BSNL', circle: 'Assam', simType: 'Nano SIM', plan: 'Standby Backup ₹199/mo',
          iccid: '8991043500194827311F', imei: '354409887123450', device: 'Nokia G42 5G',
          status: 'Suspended', signal: 'Suspended', battery: 100, lastSeen: nowOffset(2880),
          lastLandmark: 'Dispur Branch Locker', notes: 'Temporarily suspended spare SIM (sample).'
        }
      ],
      logs: [
        { id: 'log-1', simId: 'sim-001', type: 'check-in', timestamp: nowOffset(14), city: 'Mumbai, Maharashtra', lat: 19.0760, lng: 72.8777, details: 'Bandra-Kurla Complex Gate 4 • 5G (-76 dBm) • 88% batt' },
        { id: 'log-2', simId: 'sim-008', type: 'check-in', timestamp: nowOffset(19), city: 'Jaipur, Rajasthan', lat: 26.9124, lng: 75.7873, details: 'C-Scheme Regional Office • 5G (-74 dBm) • 79% batt' },
        { id: 'log-3', simId: 'sim-004', type: 'check-in', timestamp: nowOffset(22), city: 'Kolkata, West Bengal', lat: 22.5726, lng: 88.3639, details: 'Sector V Logistics Bay • 4G+ (-84 dBm) • 91% batt' },
        { id: 'log-4', simId: 'sim-002', type: 'check-in', timestamp: nowOffset(32), city: 'New Delhi, Delhi', lat: 28.6139, lng: 77.2090, details: 'Barakhamba Road Metro Hub • 5G (-81 dBm) • 72% batt' },
        { id: 'log-5', simId: 'sim-003', type: 'status', timestamp: nowOffset(65), city: 'Bengaluru, Karnataka', lat: 12.9716, lng: 77.5946, details: 'Status set to Roaming during site deployment' },
        { id: 'log-6', simId: 'sim-006', type: 'status', timestamp: nowOffset(410), city: 'Ahmedabad, Gujarat', lat: 23.0225, lng: 72.5714, details: 'Went Offline — last battery report 12%' },
        { id: 'log-7', simId: 'sim-007', type: 'status', timestamp: nowOffset(1180), city: 'Chennai, Tamil Nadu', lat: 13.0827, lng: 80.2707, details: 'Marked Lost / Stolen — recommended IMEI block via CEIR' },
        { id: 'log-8', simId: 'sim-010', type: 'status', timestamp: nowOffset(2880), city: 'Guwahati, Assam', lat: 26.1445, lng: 91.7362, details: 'Placed on standby suspension in branch locker' }
      ]
    };
  }

  // State
  let state = loadState();
  let recentSearches = loadRecent();
  let activeTab = 'search';
  let selectedSimId = state.sims[0] ? state.sims[0].id : null;
  let searchSelectedId = null;
  let lastSearchQuery = '';
  let mapSelectedId = selectedSimId;
  let mapMode = 'india';
  let mapTransform = { x: 0, y: 0, scale: 1 };
  let deferredInstallPrompt = null;

  // Theme
  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (_) {}
    const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    applyTheme(saved || (prefersLight ? 'light' : 'dark'));
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    document.getElementById('theme-icon-sun').classList.toggle('hidden', theme === 'light');
    document.getElementById('theme-icon-moon').classList.toggle('hidden', theme !== 'light');
    try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
  }

  // Persistence
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.sims)) {
          return { sims: parsed.sims, logs: Array.isArray(parsed.logs) ? parsed.logs : [] };
        }
      }
    } catch (_) {}
    return createSampleData();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      document.getElementById('storage-indicator').textContent =
        'Saved ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch (_) {
      showToast('Storage quota exceeded — export a JSON backup.', 'error');
    }
  }

  function loadRecent() {
    try {
      const raw = localStorage.getItem(RECENT_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.slice(0, 6) : [];
    } catch (_) { return []; }
  }

  function addRecentSearch(q) {
    const clean = String(q || '').trim();
    if (clean.length < 3) return;
    recentSearches = [clean].concat(recentSearches.filter((item) => item !== clean)).slice(0, 6);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(recentSearches)); } catch (_) {}
    renderRecentSearches();
  }

  // Helpers
  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function digitsOnly(str) {
    return String(str || '').replace(/\D+/g, '');
  }

  function initials(name) {
    const parts = String(name || '?').trim().split(/\s+/);
    return ((parts[0] ? parts[0][0] : '') + (parts[1] ? parts[1][0] : '')).toUpperCase() || '?';
  }

  function formatRelative(iso) {
    if (!iso) return 'Unknown';
    const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
    if (diffSec < 60) return 'Just now';
    const min = Math.floor(diffSec / 60);
    if (min < 60) return min + 'm ago';
    const hr = Math.floor(min / 60);
    if (hr < 24) return hr + 'h ago';
    return Math.floor(hr / 24) + 'd ago';
  }

  function formatDateTime(iso) {
    if (!iso) return '—';
    try {
      return new Date(iso).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch (_) { return iso; }
  }

  function statusColorVar(status) {
    switch (status) {
      case 'Active': return 'var(--success)';
      case 'Roaming': return 'var(--warning)';
      case 'Lost / Stolen':
      case 'Offline': return 'var(--error)';
      default: return 'var(--muted)';
    }
  }

  function statusBadgeHtml(status) {
    const c = statusColorVar(status);
    return '<span class="badge" style="color:' + c + ';border-color:color-mix(in srgb,' + c + ' 38%,transparent);background:color-mix(in srgb,' + c + ' 13%,transparent);">' +
      '<span class="dot" style="width:6px;height:6px;background:' + c + ';"></span>' + escapeHtml(status) + '</span>';
  }

  function showToast(msg, kind) {
    const box = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = 'toast';
    el.style.borderColor = kind === 'error' ? 'var(--error)' : kind === 'warning' ? 'var(--warning)' : 'var(--success)';
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.2s';
      setTimeout(() => el.remove(), 220);
    }, 2600);
  }

  function populateCityPresets() {
    ['form-city-preset', 'checkin-city-preset'].forEach((id) => {
      const sel = document.getElementById(id);
      CITY_PRESETS.forEach((p, idx) => {
        const opt = document.createElement('option');
        opt.value = String(idx);
        opt.textContent = p.city + ', ' + p.state;
        sel.appendChild(opt);
      });
    });
  }

  function renderStats() {
    document.getElementById('stat-total').textContent = state.sims.length;
    document.getElementById('stat-active').textContent = state.sims.filter((s) => s.status === 'Active').length;
    document.getElementById('stat-roaming').textContent = state.sims.filter((s) => s.status === 'Roaming').length;
    document.getElementById('stat-alerts').textContent = state.sims.filter((s) => s.status === 'Lost / Stolen' || s.status === 'Offline').length;
  }

  // ================= MAP PROJECTION =================
  function projectIndia(lat, lng) {
    return [50 + (lng - 68.0) * 18.5 * 0.927, 30 + (37.2 - lat) * 18.5];
  }

  function projectWorld(lat, lng) {
    return [20 + ((lng + 180) / 360) * 560, 60 + ((90 - lat) / 180) * 500];
  }

  function pointsToPath(coords, projFn) {
    return coords.map((pt, i) => {
      const xy = projFn(pt[0], pt[1]);
      return (i === 0 ? 'M' : 'L') + xy[0].toFixed(1) + ',' + xy[1].toFixed(1);
    }).join(' ') + ' Z';
  }

  function buildMiniMapSvg(sim) {
    const lat = Number(sim.lat);
    const lng = Number(sim.lng);
    const inIndia = Number.isFinite(lat) && Number.isFinite(lng) && lat >= 6 && lat <= 38 && lng >= 66 && lng <= 99;
    const c = statusColorVar(sim.status);

    if (!inIndia) {
      const xy = projectWorld(Number.isFinite(lat) ? lat : 20, Number.isFinite(lng) ? lng : 78);
      return '<svg viewBox="0 0 600 400" class="mini-map-svg" aria-label="Mini location coordinate plot">' +
        '<rect x="10" y="10" width="580" height="380" rx="8" fill="var(--card)" stroke="var(--border)" />' +
        '<circle class="pin-pulse" cx="' + xy[0].toFixed(1) + '" cy="' + (xy[1] * 0.65).toFixed(1) + '" r="10" fill="none" stroke="' + c + '" stroke-width="2" />' +
        '<circle cx="' + xy[0].toFixed(1) + '" cy="' + (xy[1] * 0.65).toFixed(1) + '" r="8" fill="' + c + '" stroke="var(--card)" stroke-width="2.5" />' +
        '</svg>';
    }

    const pt = projectIndia(lat, lng);
    const viewX = Math.max(0, Math.min(360, pt[0] - 120));
    const viewY = Math.max(0, Math.min(380, pt[1] - 105));
    return '<svg viewBox="' + viewX.toFixed(0) + ' ' + viewY.toFixed(0) + ' 240 210" class="mini-map-svg" aria-label="Mini India map centered on ' + escapeHtml(sim.city) + '">' +
      '<path d="' + pointsToPath(SRI_LANKA_OUTLINE, projectIndia) + '" fill="var(--card)" stroke="var(--border)" stroke-width="1" opacity="0.6" />' +
      '<path d="' + pointsToPath(INDIA_OUTLINE, projectIndia) + '" fill="var(--card)" stroke="var(--border-strong)" stroke-width="1.2" stroke-linejoin="round" />' +
      ANDAMAN_ISLANDS.map((p) => '<path d="' + pointsToPath(p, projectIndia) + '" fill="var(--card)" stroke="var(--border-strong)" stroke-width="0.9" />').join('') +
      '<circle class="pin-pulse" cx="' + pt[0].toFixed(1) + '" cy="' + pt[1].toFixed(1) + '" r="8" fill="none" stroke="' + c + '" stroke-width="2" />' +
      '<circle cx="' + pt[0].toFixed(1) + '" cy="' + pt[1].toFixed(1) + '" r="6.5" fill="' + c + '" stroke="var(--card)" stroke-width="2" />' +
      '<text x="' + (pt[0] + 10).toFixed(1) + '" y="' + (pt[1] + 4).toFixed(1) + '" fill="var(--fg)" font-size="12" font-weight="600">' + escapeHtml(sim.city) + '</text>' +
      '</svg>';
  }

  // ================= NUMBER ANALYSIS =================
  function analyzeNumberMeta(rawInput) {
    const cleaned = String(rawInput || '').trim();
    const digits = digitsOnly(cleaned);
    if (!digits || digits.length < 5) {
      return { valid: false, digits, e164: cleaned, country: null, nationalDigits: digits, label: 'Too short' };
    }

    let country = null;
    let nationalDigits = digits;
    let e164 = '+' + digits;

    if (cleaned.startsWith('+') || digits.length > 10) {
      const sorted = COUNTRY_CODES.slice().sort((a, b) => b.code.length - a.code.length);
      for (const cc of sorted) {
        if (digits.startsWith(cc.code) && digits.length - cc.code.length >= cc.mobileDigits - 1) {
          country = cc;
          nationalDigits = digits.slice(cc.code.length);
          break;
        }
      }
    } else if (digits.length === 10 && /^[6-9]/.test(digits)) {
      country = COUNTRY_CODES[0];
      nationalDigits = digits;
      e164 = '+91' + digits;
    } else if (digits.length === 11 && digits.startsWith('0')) {
      country = COUNTRY_CODES[0];
      nationalDigits = digits.slice(1);
      e164 = '+91' + nationalDigits;
    }

    const isIndiaMobile = country && country.code === '91' && nationalDigits.length === 10 && /^[6-9]/.test(nationalDigits);
    const formatted = country
      ? '+' + country.code + ' ' + (nationalDigits.length === 10 ? nationalDigits.slice(0, 5) + ' ' + nationalDigits.slice(5) : nationalDigits)
      : e164;

    return {
      valid: isIndiaMobile || (Boolean(country) && digits.length >= 7 && digits.length <= 15),
      digits,
      nationalDigits,
      country,
      formatted,
      label: isIndiaMobile ? 'Valid Indian Mobile' : country ? 'Valid Format' : digits.length <= 15 ? 'Needs Country Code' : 'Invalid Length'
    };
  }

  // ================= TAB 1: SEARCH PEOPLE BY NUMBER =================
  function renderRecentSearches() {
    const row = document.getElementById('recent-searches-row');
    if (recentSearches.length === 0) {
      row.classList.add('hidden');
      return;
    }
    row.classList.remove('hidden');
    row.innerHTML = '<span class="chips-label">Recent:</span>' +
      recentSearches.map((q) => '<button type="button" class="chip mono" data-recent-query="' + escapeHtml(q) + '">' + escapeHtml(q) + '</button>').join('') +
      '<button type="button" class="btn-link" id="btn-clear-recent">Clear</button>';
  }

  function findPeopleByQuery(rawQuery) {
    const q = String(rawQuery || '').trim();
    if (!q) return [];
    const qLower = q.toLowerCase();
    const qDigits = digitsOnly(q);

    return state.sims.filter((s) => {
      const sDigits = digitsOnly(s.phone);
      if (qDigits.length >= 2 && sDigits.includes(qDigits)) return true;
      if (qDigits.length >= 8 && sDigits.endsWith(qDigits.slice(-10))) return true;
      if (qLower.length >= 2 && (
        s.name.toLowerCase().includes(qLower) ||
        (s.role || '').toLowerCase().includes(qLower) ||
        s.city.toLowerCase().includes(qLower) ||
        (s.iccid || '').toLowerCase().includes(qLower) ||
        (s.imei || '').toLowerCase().includes(qLower)
      )) return true;
      return false;
    });
  }

  function renderPersonSearchProfile(sim) {
    const logs = state.logs
      .filter((l) => l.simId === sim.id)
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, 4);

    const coordsValid = Number.isFinite(Number(sim.lat)) && Number.isFinite(Number(sim.lng));
    const coordStr = coordsValid ? Number(sim.lat).toFixed(4) + '°N, ' + Number(sim.lng).toFixed(4) + '°E' : 'Not recorded';

    return '<article class="person-result-card">' +
      '<div class="person-result-head">' +
        '<div class="person-identity">' +
          '<div class="avatar">' + escapeHtml(initials(sim.name)) + '</div>' +
          '<div style="min-width:0;">' +
            '<h3 class="person-name">' + escapeHtml(sim.name) + ' ' + statusBadgeHtml(sim.status) + '</h3>' +
            '<div class="person-sub">' +
              '<span class="mono tabular" style="color:var(--fg);font-weight:600;">' + escapeHtml(sim.phone) + '</span>' +
              (sim.role ? '<span>&bull; ' + escapeHtml(sim.role) + '</span>' : '') +
              '<span>&bull; ' + escapeHtml(sim.carrier) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="row-wrap">' +
          '<button type="button" class="btn btn-primary" data-action="checkin" data-id="' + escapeHtml(sim.id) + '">Update Location</button>' +
          '<button type="button" class="btn" data-action="view-on-map" data-id="' + escapeHtml(sim.id) + '">Open Full Map</button>' +
          '<button type="button" class="btn" data-action="edit" data-id="' + escapeHtml(sim.id) + '">Edit</button>' +
          '<button type="button" class="btn" data-action="copy-summary" data-id="' + escapeHtml(sim.id) + '">Copy</button>' +
          '<button type="button" class="btn btn-danger" data-action="delete" data-id="' + escapeHtml(sim.id) + '">Delete</button>' +
        '</div>' +
      '</div>' +

      '<div class="person-result-body">' +
        '<div class="stack-md">' +
          '<div class="info-grid">' +
            '<div class="info-tile info-tile-wide">' +
              '<div class="info-label">Registered Address</div>' +
              '<div class="info-value">' + escapeHtml(sim.address) + ', ' + escapeHtml(sim.city) + (sim.state ? ', ' + escapeHtml(sim.state) : '') + (sim.pincode ? ' — ' + escapeHtml(sim.pincode) : '') + '</div>' +
            '</div>' +
            '<div class="info-tile">' +
              '<div class="info-label">Carrier &amp; Circle</div>' +
              '<div class="info-value">' + escapeHtml(sim.carrier) + ' &bull; ' + escapeHtml(sim.circle || 'N/A') + '</div>' +
            '</div>' +
            '<div class="info-tile">' +
              '<div class="info-label">SIM Type &amp; Plan</div>' +
              '<div class="info-value">' + escapeHtml(sim.simType || '—') + (sim.plan ? ' • ' + escapeHtml(sim.plan) : '') + '</div>' +
            '</div>' +
            '<div class="info-tile">' +
              '<div class="info-label">Signal / Battery</div>' +
              '<div class="info-value tabular">' + escapeHtml(sim.signal || '—') + ' &bull; ' + (sim.battery != null ? sim.battery + '%' : '—') + '</div>' +
            '</div>' +
            '<div class="info-tile">' +
              '<div class="info-label">Handset / Device</div>' +
              '<div class="info-value">' + escapeHtml(sim.device || '—') + '</div>' +
            '</div>' +
            '<div class="info-tile">' +
              '<div class="info-label">ICCID (SIM Serial)</div>' +
              '<div class="info-value mono tabular">' + escapeHtml(sim.iccid || 'Not recorded') + '</div>' +
            '</div>' +
            '<div class="info-tile">' +
              '<div class="info-label">IMEI</div>' +
              '<div class="info-value mono tabular">' + escapeHtml(sim.imei || 'Not recorded') + '</div>' +
            '</div>' +
          '</div>' +

          (sim.notes ? '<div style="font-size:12px;color:var(--muted);"><strong style="color:var(--fg);">Notes:</strong> ' + escapeHtml(sim.notes) + '</div>' : '') +

          '<div class="stack-sm">' +
            '<h4 class="section-title">Recent Location &amp; Status History</h4>' +
            (logs.length === 0
              ? '<div style="font-size:12px;color:var(--muted);">No check-in events recorded yet.</div>'
              : '<div class="history-list">' + logs.map((l) =>
                  '<div class="history-row">' +
                    '<div><strong>' + escapeHtml(l.city || 'Location update') + '</strong><div style="color:var(--muted);">' + escapeHtml(l.details) + '</div></div>' +
                    '<span class="tabular" style="color:var(--muted);white-space:nowrap;">' + formatRelative(l.timestamp) + '</span>' +
                  '</div>'
                ).join('') + '</div>') +
          '</div>' +
        '</div>' +

        '<div class="stack-sm">' +
          '<div class="mini-map-card">' +
            buildMiniMapSvg(sim) +
            '<div class="mini-map-caption">' +
              '<div style="min-width:0;"><div style="font-weight:600;" class="truncate">' + escapeHtml(sim.lastLandmark || sim.city) + '</div>' +
              '<div style="color:var(--muted);font-size:11px;">' + escapeHtml(coordStr) + ' &bull; ' + formatRelative(sim.lastSeen) + '</div></div>' +
              '<button type="button" class="btn-link" data-action="view-on-map" data-id="' + escapeHtml(sim.id) + '">Expand</button>' +
            '</div>' +
          '</div>' +
          '<div class="info-tile">' +
            '<div class="info-label">Contact</div>' +
            '<div class="info-value">' + escapeHtml(sim.email || 'No alternate email/phone') + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function renderSearchView() {
    renderRecentSearches();
    const input = document.getElementById('people-search-input');
    const clearBtn = document.getElementById('people-search-clear');
    const resultsEl = document.getElementById('people-search-results');
    const q = input.value.trim();
    clearBtn.classList.toggle('hidden', q.length === 0);

    if (!q) {
      // Show a clean quick-browse grid of people when search bar is empty
      const preview = state.sims.slice(0, 6);
      resultsEl.innerHTML =
        '<div class="result-count-bar"><span>Quick Lookup — ' + state.sims.length + ' registered people (showing first ' + preview.length + ')</span><button type="button" class="btn-link" data-goto-tab="directory">Browse all &rarr;</button></div>' +
        '<div class="search-matches-grid">' +
          preview.map((s) =>
            '<button type="button" class="match-summary-btn" data-quick-person="' + escapeHtml(s.phone) + '">' +
              '<div class="avatar" style="width:40px;height:40px;font-size:13px;">' + escapeHtml(initials(s.name)) + '</div>' +
              '<div style="min-width:0;flex:1;">' +
                '<div style="font-weight:600;font-size:13px;" class="truncate">' + escapeHtml(s.name) + '</div>' +
                '<div class="mono tabular" style="font-size:12px;color:var(--muted);">' + escapeHtml(s.phone) + '</div>' +
                '<div style="font-size:11px;color:var(--muted);">' + escapeHtml(s.city) + ' &bull; ' + escapeHtml(s.carrier) + '</div>' +
              '</div>' +
              statusBadgeHtml(s.status) +
            '</button>'
          ).join('') +
        '</div>';
      return;
    }

    const matches = findPeopleByQuery(q);
    if (matches.length === 0) {
      const meta = analyzeNumberMeta(q);
      resultsEl.innerHTML =
        '<div class="card card-padded stack-md">' +
          '<div class="row-wrap" style="justify-content:space-between;">' +
            '<div>' +
              '<h3 style="margin:0;font-size:15px;">No registered person matched <span class="mono">' + escapeHtml(q) + '</span></h3>' +
              '<p style="margin:4px 0 0;font-size:12px;color:var(--muted);">Name, home address, and live GPS location for unregistered numbers are restricted to telecom operators and law enforcement.</p>' +
            '</div>' +
            '<button type="button" class="btn btn-primary" data-action="register-query" data-query="' + escapeHtml(meta.formatted || q) + '">+ Register This Person</button>' +
          '</div>' +
          '<div class="info-grid info-grid-3">' +
            '<div class="info-tile"><div class="info-label">Normalized E.164</div><div class="info-value mono tabular">' + escapeHtml(meta.formatted || '—') + '</div></div>' +
            '<div class="info-tile"><div class="info-label">Format Check</div><div class="info-value" style="color:' + (meta.valid ? 'var(--success)' : 'var(--warning)') + ';">' + escapeHtml(meta.label) + '</div></div>' +
            '<div class="info-tile"><div class="info-label">Country / Prefix</div><div class="info-value">' + (meta.country ? escapeHtml(meta.country.country + ' (+' + meta.country.code + ')') : 'Unrecognized') + '</div></div>' +
          '</div>' +
          (meta.country ? '<div style="font-size:12px;color:var(--muted);"><strong>Numbering note:</strong> ' + escapeHtml(meta.country.note) + ' Due to Mobile Number Portability (MNP), current operator/circle cannot be determined reliably from prefix alone.</div>' : '') +
        '</div>';
      return;
    }

    if (!matches.some((m) => m.id === searchSelectedId)) {
      searchSelectedId = matches[0].id;
    }
    const activeMatch = matches.find((m) => m.id === searchSelectedId) || matches[0];

    let selectorHtml = '';
    if (matches.length > 1) {
      selectorHtml =
        '<div class="result-count-bar"><span>Found ' + matches.length + ' matching people for &ldquo;' + escapeHtml(q) + '&rdquo; — select one below</span></div>' +
        '<div class="search-matches-grid">' +
          matches.map((m) =>
            '<button type="button" class="match-summary-btn ' + (m.id === activeMatch.id ? 'selected' : '') + '" data-select-search-match="' + escapeHtml(m.id) + '">' +
              '<div class="avatar" style="width:38px;height:38px;font-size:13px;">' + escapeHtml(initials(m.name)) + '</div>' +
              '<div style="min-width:0;flex:1;">' +
                '<div style="font-weight:600;font-size:13px;" class="truncate">' + escapeHtml(m.name) + '</div>' +
                '<div class="mono tabular" style="font-size:12px;color:var(--muted);">' + escapeHtml(m.phone) + '</div>' +
              '</div>' +
              statusBadgeHtml(m.status) +
            '</button>'
          ).join('') +
        '</div>';
    } else {
      selectorHtml = '<div class="result-count-bar"><span>1 match found in your authorized registry</span></div>';
    }

    resultsEl.innerHTML = selectorHtml + renderPersonSearchProfile(activeMatch);
  }

  // ================= TAB 2: DIRECTORY =================
  function getFilteredSims() {
    const q = (document.getElementById('dir-search-input').value || '').trim().toLowerCase();
    const qDigits = digitsOnly(q);
    const carrier = document.getElementById('filter-carrier').value;
    const status = document.getElementById('filter-status').value;

    return state.sims.filter((s) => {
      if (carrier && s.carrier !== carrier) return false;
      if (status && s.status !== status) return false;
      if (!q) return true;
      const hay = [s.phone, s.name, s.role, s.address, s.city, s.state, s.pincode, s.carrier, s.circle, s.iccid, s.imei, s.device, s.lastLandmark, s.notes].join(' ').toLowerCase();
      if (hay.includes(q)) return true;
      if (qDigits.length >= 2 && digitsOnly(s.phone).includes(qDigits)) return true;
      return false;
    });
  }

  function buildDetailHtml(sim) {
    if (!sim) return '<div class="empty-state">Select a person from the directory to view details.</div>';
    const logs = state.logs.filter((l) => l.simId === sim.id).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).slice(0, 5);
    const coordText = (Number.isFinite(Number(sim.lat)) && Number.isFinite(Number(sim.lng)))
      ? Number(sim.lat).toFixed(4) + '°N, ' + Number(sim.lng).toFixed(4) + '°E' : 'Not recorded';

    return '<div class="person-result-head">' +
        '<div class="person-identity">' +
          '<div class="avatar">' + escapeHtml(initials(sim.name)) + '</div>' +
          '<div style="min-width:0;">' +
            '<h3 class="person-name mono tabular">' + escapeHtml(sim.phone) + ' ' + statusBadgeHtml(sim.status) + '</h3>' +
            '<div class="person-sub"><strong style="color:var(--fg);">' + escapeHtml(sim.name) + '</strong>' + (sim.role ? '<span>&bull; ' + escapeHtml(sim.role) + '</span>' : '') + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="row-wrap">' +
          '<button type="button" class="btn btn-primary" data-action="checkin" data-id="' + escapeHtml(sim.id) + '">Check-In</button>' +
          '<button type="button" class="btn" data-action="view-on-map" data-id="' + escapeHtml(sim.id) + '">Map</button>' +
          '<button type="button" class="btn" data-action="edit" data-id="' + escapeHtml(sim.id) + '">Edit</button>' +
          '<button type="button" class="btn btn-danger" data-action="delete" data-id="' + escapeHtml(sim.id) + '">Delete</button>' +
        '</div>' +
      '</div>' +
      '<div class="card-padded stack-md">' +
        '<div class="info-grid">' +
          '<div class="info-tile info-tile-wide"><div class="info-label">Last Logged Location</div><div class="info-value">' + escapeHtml(sim.lastLandmark || sim.address) + ' <span style="color:var(--muted);font-weight:400;">(' + escapeHtml(sim.city) + ' &bull; ' + escapeHtml(coordText) + ' &bull; ' + formatRelative(sim.lastSeen) + ')</span></div></div>' +
          '<div class="info-tile info-tile-wide"><div class="info-label">Registered Address</div><div class="info-value">' + escapeHtml(sim.address) + ', ' + escapeHtml(sim.city) + (sim.state ? ', ' + escapeHtml(sim.state) : '') + (sim.pincode ? ' ' + escapeHtml(sim.pincode) : '') + '</div></div>' +
          '<div class="info-tile"><div class="info-label">Carrier &amp; Circle</div><div class="info-value">' + escapeHtml(sim.carrier) + ' &bull; ' + escapeHtml(sim.circle || 'N/A') + '</div></div>' +
          '<div class="info-tile"><div class="info-label">SIM Type &amp; Plan</div><div class="info-value">' + escapeHtml(sim.simType || '—') + (sim.plan ? ' • ' + escapeHtml(sim.plan) : '') + '</div></div>' +
          '<div class="info-tile"><div class="info-label">ICCID</div><div class="info-value mono tabular">' + escapeHtml(sim.iccid || '—') + '</div></div>' +
          '<div class="info-tile"><div class="info-label">IMEI</div><div class="info-value mono tabular">' + escapeHtml(sim.imei || '—') + '</div></div>' +
          '<div class="info-tile"><div class="info-label">Device</div><div class="info-value">' + escapeHtml(sim.device || '—') + '</div></div>' +
          '<div class="info-tile"><div class="info-label">Signal / Battery</div><div class="info-value tabular">' + escapeHtml(sim.signal || '—') + ' &bull; ' + (sim.battery != null ? sim.battery + '%' : '—') + '</div></div>' +
        '</div>' +
        '<div class="row-wrap"><span style="font-size:12px;color:var(--muted);">Set status:</span>' +
          ['Active', 'Roaming', 'Offline', 'Lost / Stolen', 'Suspended'].map((st) =>
            '<button type="button" class="btn ' + (sim.status === st ? 'btn-primary' : '') + '" data-action="quick-status" data-id="' + escapeHtml(sim.id) + '" data-status="' + escapeHtml(st) + '">' + escapeHtml(st) + '</button>'
          ).join('') +
        '</div>' +
        '<div class="stack-sm"><h4 class="section-title">Recent History</h4>' +
          (logs.length === 0 ? '<div style="font-size:12px;color:var(--muted);">No events yet.</div>' :
            '<div class="history-list">' + logs.map((l) =>
              '<div class="history-row"><div><strong>' + escapeHtml(l.city || 'Update') + '</strong><div style="color:var(--muted);">' + escapeHtml(l.details) + '</div></div><span class="tabular" style="color:var(--muted);white-space:nowrap;">' + formatRelative(l.timestamp) + '</span></div>'
            ).join('') + '</div>') +
        '</div>' +
      '</div>';
  }

  function renderDirectory() {
    const list = getFilteredSims();
    const listEl = document.getElementById('sim-list');
    document.getElementById('list-count').textContent = 'Showing ' + list.length + ' of ' + state.sims.length + ' people';
    const hasFilters = Boolean(document.getElementById('dir-search-input').value.trim() || document.getElementById('filter-carrier').value || document.getElementById('filter-status').value);
    document.getElementById('clear-filters-btn').classList.toggle('hidden', !hasFilters);

    if (list.length === 0) {
      listEl.innerHTML = '<div class="card empty-state">No records match your filters.</div>';
      document.getElementById('sim-detail-card').innerHTML = buildDetailHtml(null);
      return;
    }

    if (!list.some((s) => s.id === selectedSimId)) selectedSimId = list[0].id;
    listEl.innerHTML = list.map((s) =>
      '<button type="button" class="sim-item ' + (s.id === selectedSimId ? 'selected' : '') + '" data-select-sim="' + escapeHtml(s.id) + '">' +
        '<div class="sim-item-top">' +
          '<div style="min-width:0;">' +
            '<div class="sim-item-phone mono tabular truncate">' + escapeHtml(s.phone) + '</div>' +
            '<div class="sim-item-sub truncate">' + escapeHtml(s.name) + (s.role ? ' &bull; ' + escapeHtml(s.role) : '') + '</div>' +
          '</div>' + statusBadgeHtml(s.status) +
        '</div>' +
        '<div class="sim-item-bottom"><span class="truncate">' + escapeHtml(s.city) + (s.state ? ', ' + escapeHtml(s.state) : '') + '</span><span class="tabular">' + escapeHtml(s.carrier) + ' &bull; ' + formatRelative(s.lastSeen) + '</span></div>' +
      '</button>'
    ).join('');

    document.getElementById('sim-detail-card').innerHTML = buildDetailHtml(state.sims.find((s) => s.id === selectedSimId));
  }

  // ================= TAB 3: FULL INTERACTIVE MAP =================
  function renderMap() {
    const st = document.getElementById('map-filter-status').value;
    const cr = document.getElementById('map-filter-carrier').value;
    const sims = state.sims.filter((s) => (!st || s.status === st) && (!cr || s.carrier === cr) && Number.isFinite(Number(s.lat)) && Number.isFinite(Number(s.lng)));
    const projFn = mapMode === 'india' ? projectIndia : projectWorld;
    document.getElementById('map-mode-toggle').textContent = mapMode === 'india' ? 'View: India Map' : 'View: Global Grid';

    if (!sims.some((s) => s.id === mapSelectedId)) mapSelectedId = sims[0] ? sims[0].id : null;

    const parts = ['<g id="map-viewport" transform="translate(' + mapTransform.x.toFixed(1) + ',' + mapTransform.y.toFixed(1) + ') scale(' + mapTransform.scale.toFixed(2) + ')">'];
    if (mapMode === 'india') {
      for (let lat = 10; lat <= 35; lat += 5) {
        const p1 = projectIndia(lat, 67.5), p2 = projectIndia(lat, 97.5);
        parts.push('<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '" stroke="var(--border)" stroke-width="0.6" stroke-dasharray="3,4" opacity="0.55" />');
      }
      for (let lng = 70; lng <= 95; lng += 5) {
        const p1 = projectIndia(6.5, lng), p2 = projectIndia(37.2, lng);
        parts.push('<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '" stroke="var(--border)" stroke-width="0.6" stroke-dasharray="3,4" opacity="0.55" />');
      }
      parts.push('<path d="' + pointsToPath(SRI_LANKA_OUTLINE, projectIndia) + '" fill="var(--card)" stroke="var(--border)" stroke-width="1" opacity="0.65" />');
      parts.push('<path d="' + pointsToPath(INDIA_OUTLINE, projectIndia) + '" fill="var(--card)" stroke="var(--muted)" stroke-width="1.35" stroke-linejoin="round" />');
      ANDAMAN_ISLANDS.forEach((poly) => parts.push('<path d="' + pointsToPath(poly, projectIndia) + '" fill="var(--card)" stroke="var(--muted)" stroke-width="1" />'));
      [
        { name: 'Delhi', lat: 28.61, lng: 77.21 }, { name: 'Mumbai', lat: 19.07, lng: 72.87 },
        { name: 'Kolkata', lat: 22.57, lng: 88.36 }, { name: 'Bengaluru', lat: 12.97, lng: 77.59 },
        { name: 'Chennai', lat: 13.08, lng: 80.27 }, { name: 'Hyderabad', lat: 17.38, lng: 78.48 }
      ].forEach((c) => {
        const xy = projectIndia(c.lat, c.lng);
        parts.push('<text x="' + (c.name === 'Mumbai' ? xy[0] - 8 : xy[0] + 10).toFixed(1) + '" y="' + (xy[1] + 4).toFixed(1) + '" text-anchor="' + (c.name === 'Mumbai' ? 'end' : 'start') + '" fill="var(--muted)" font-size="12" pointer-events="none">' + c.name + '</text>');
      });
    } else {
      parts.push('<rect x="20" y="60" width="560" height="500" rx="8" fill="var(--card)" stroke="var(--border)" />');
      for (let lat = -60; lat <= 60; lat += 30) {
        const p1 = projectWorld(lat, -180), p2 = projectWorld(lat, 180);
        parts.push('<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '" stroke="var(--border)" stroke-width="0.8" stroke-dasharray="3,4" />');
        parts.push('<text x="26" y="' + (p1[1] - 4) + '" fill="var(--muted)" font-size="12">' + lat + '°</text>');
      }
      for (let lng = -120; lng <= 120; lng += 60) {
        const p1 = projectWorld(90, lng), p2 = projectWorld(-90, lng);
        parts.push('<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '" stroke="var(--border)" stroke-width="0.8" stroke-dasharray="3,4" />');
        parts.push('<text x="' + (p1[0] + 4) + '" y="550" fill="var(--muted)" font-size="12">' + lng + '°</text>');
      }
    }

    sims.forEach((s) => {
      const xy = projFn(Number(s.lat), Number(s.lng));
      const x = Math.max(12, Math.min(588, xy[0])), y = Math.max(16, Math.min(604, xy[1]));
      const c = statusColorVar(s.status), isSel = s.id === mapSelectedId, r = isSel ? 8.5 : 6.2;
      parts.push('<g data-map-pin="' + escapeHtml(s.id) + '" style="cursor:pointer;">');
      if (s.status === 'Active' || s.status === 'Lost / Stolen' || isSel) {
        parts.push('<circle class="pin-pulse" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="none" stroke="' + c + '" stroke-width="2" />');
      }
      if (isSel) parts.push('<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="13" fill="none" stroke="var(--fg)" stroke-width="1.5" opacity="0.65" />');
      parts.push('<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="' + c + '" stroke="var(--card)" stroke-width="2" />');
      parts.push('<title>' + escapeHtml(s.name + ' — ' + s.phone + ' (' + s.city + ')') + '</title></g>');
    });
    parts.push('</g>');

    document.getElementById('india-map-svg').innerHTML = parts.join('');
    document.getElementById('map-pin-count').textContent = sims.length + ' pin' + (sims.length === 1 ? '' : 's') + ' plotted';

    const sel = sims.find((s) => s.id === mapSelectedId);
    document.getElementById('map-selected-panel').innerHTML = sel
      ? '<div class="stack-md"><div class="row-wrap" style="justify-content:space-between;align-items:flex-start;"><div><div class="mono tabular" style="font-weight:700;font-size:14px;">' + escapeHtml(sel.phone) + '</div><div style="font-size:12px;color:var(--muted);">' + escapeHtml(sel.name) + ' &bull; ' + escapeHtml(sel.carrier) + '</div></div>' + statusBadgeHtml(sel.status) + '</div>' +
        '<div style="font-size:12px;" class="stack-sm"><div><span style="color:var(--muted);">Location:</span> ' + escapeHtml(sel.lastLandmark || sel.address) + '</div><div><span style="color:var(--muted);">City:</span> ' + escapeHtml(sel.city) + '</div><div class="mono tabular"><span style="font-family:inherit;color:var(--muted);">Coords:</span> ' + Number(sel.lat).toFixed(4) + '°, ' + Number(sel.lng).toFixed(4) + '°</div><div><span style="color:var(--muted);">Last Ping:</span> ' + formatDateTime(sel.lastSeen) + '</div></div>' +
        '<div class="row-wrap"><button type="button" class="btn btn-primary" style="flex:1;" data-action="checkin" data-id="' + escapeHtml(sel.id) + '">Check-In</button><button type="button" class="btn" data-action="open-in-search" data-id="' + escapeHtml(sel.id) + '">View Profile</button></div></div>'
      : '<div style="font-size:12px;color:var(--muted);">No pins match the filter.</div>';

    document.getElementById('map-sim-list').innerHTML = sims.map((s) =>
      '<button type="button" class="btn" style="width:100%;justify-content:space-between;' + (s.id === mapSelectedId ? 'border-color:var(--primary);background:var(--content);' : '') + '" data-map-list-select="' + escapeHtml(s.id) + '">' +
        '<span style="display:flex;align-items:center;gap:6px;min-width:0;"><i class="dot" style="background:' + statusColorVar(s.status) + ';"></i><span class="truncate"><strong>' + escapeHtml(s.city) + '</strong> • ' + escapeHtml(s.name) + '</span></span>' +
        '<span class="mono tabular" style="color:var(--muted);">' + escapeHtml(s.phone.slice(-5)) + '</span>' +
      '</button>'
    ).join('') || '<div style="font-size:12px;color:var(--muted);">No plotted records.</div>';
  }

  // ================= TAB 4: LOGS =================
  function renderLogs() {
    const simSel = document.getElementById('log-filter-sim');
    const prev = simSel.value;
    simSel.innerHTML = '<option value="">All People / SIMs</option>' + state.sims.map((s) =>
      '<option value="' + escapeHtml(s.id) + '">' + escapeHtml(s.name + ' — ' + s.phone) + '</option>'
    ).join('');
    simSel.value = prev;

    const typeFilter = document.getElementById('log-filter-type').value;
    const filtered = state.logs
      .filter((l) => (!simSel.value || l.simId === simSel.value) && (!typeFilter || l.type === typeFilter))
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    document.getElementById('log-count').textContent = filtered.length + ' event' + (filtered.length === 1 ? '' : 's');
    const tbody = document.getElementById('logs-table-body');
    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="empty-state">No log events match your filter.</td></tr>';
      return;
    }

    tbody.innerHTML = filtered.map((l) => {
      const sim = state.sims.find((s) => s.id === l.simId);
      const label = l.type === 'check-in' ? 'Check-In' : l.type === 'status' ? 'Status Change' : l.type === 'created' ? 'Registered' : 'Updated';
      return '<tr>' +
        '<td class="tabular" style="white-space:nowrap;color:var(--muted);">' + formatDateTime(l.timestamp) + '</td>' +
        '<td style="white-space:nowrap;">' + (sim ? '<div class="mono tabular" style="font-weight:600;">' + escapeHtml(sim.phone) + '</div><div style="color:var(--muted);">' + escapeHtml(sim.name) + '</div>' : '<span style="color:var(--muted);">Deleted</span>') + '</td>' +
        '<td style="white-space:nowrap;"><span class="badge" style="border-color:var(--border);background:var(--content);">' + label + '</span></td>' +
        '<td style="white-space:nowrap;">' + escapeHtml(l.city || '—') + '</td>' +
        '<td style="color:var(--muted);">' + escapeHtml(l.details) + '</td>' +
      '</tr>';
    }).join('');
  }

  // ================= NAVIGATION & MODALS =================
  function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      const isAct = btn.getAttribute('data-tab') === tab;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    });
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('hidden', p.id !== 'view-' + tab));
    renderCurrentTab();
  }

  function renderCurrentTab() {
    renderStats();
    if (activeTab === 'search') renderSearchView();
    else if (activeTab === 'directory') renderDirectory();
    else if (activeTab === 'map') renderMap();
    else if (activeTab === 'logs') renderLogs();
  }

  function openSimForm(sim, prefillPhone) {
    document.getElementById('sim-form-title').textContent = sim ? 'Edit Person / SIM Record' : 'Add Person / SIM Record';
    document.getElementById('form-id').value = sim ? sim.id : '';
    document.getElementById('form-phone').value = sim ? sim.phone : (prefillPhone || '');
    document.getElementById('form-name').value = sim ? sim.name : '';
    document.getElementById('form-role').value = sim ? (sim.role || '') : '';
    document.getElementById('form-email').value = sim ? (sim.email || '') : '';
    document.getElementById('form-address').value = sim ? sim.address : '';
    document.getElementById('form-city-preset').value = '';
    document.getElementById('form-city').value = sim ? sim.city : '';
    document.getElementById('form-state').value = sim ? (sim.state || '') : '';
    document.getElementById('form-pincode').value = sim ? (sim.pincode || '') : '';
    document.getElementById('form-lat').value = sim && sim.lat != null ? sim.lat : '';
    document.getElementById('form-lng').value = sim && sim.lng != null ? sim.lng : '';
    document.getElementById('form-carrier').value = sim ? (sim.carrier || 'Jio') : 'Jio';
    document.getElementById('form-status').value = sim ? (sim.status || 'Active') : 'Active';
    document.getElementById('form-simtype').value = sim ? (sim.simType || 'Nano SIM') : 'Nano SIM';
    document.getElementById('form-plan').value = sim ? (sim.plan || '') : '';
    document.getElementById('form-iccid').value = sim ? (sim.iccid || '') : '';
    document.getElementById('form-imei').value = sim ? (sim.imei || '') : '';
    document.getElementById('form-device').value = sim ? (sim.device || '') : '';
    document.getElementById('form-circle').value = sim ? (sim.circle || '') : '';
    document.getElementById('form-notes').value = sim ? (sim.notes || '') : '';
    document.getElementById('sim-form-modal').classList.remove('hidden');
  }

  function openCheckinModal(sim) {
    if (!sim) return;
    document.getElementById('checkin-sim-id').value = sim.id;
    document.getElementById('checkin-sim-banner').innerHTML = '<strong class="mono tabular">' + escapeHtml(sim.phone) + '</strong> &bull; ' + escapeHtml(sim.name);
    document.getElementById('checkin-city-preset').value = '';
    document.getElementById('checkin-city').value = sim.city || '';
    document.getElementById('checkin-state').value = sim.state || '';
    document.getElementById('checkin-lat').value = sim.lat != null ? sim.lat : 19.0760;
    document.getElementById('checkin-lng').value = sim.lng != null ? sim.lng : 72.8777;
    document.getElementById('checkin-signal').value = sim.signal || '5G • -80 dBm';
    document.getElementById('checkin-battery').value = sim.battery != null ? sim.battery : 85;
    document.getElementById('checkin-address').value = sim.lastLandmark || '';
    document.getElementById('checkin-note').value = '';
    document.getElementById('checkin-modal').classList.remove('hidden');
  }

  function downloadBlob(content, filename, mime) {
    const url = URL.createObjectURL(new Blob([content], { type: mime }));
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
  }

  // ================= INIT & EVENTS =================
  initTheme();
  populateCityPresets();
  renderCurrentTab();

  // PWA Service Worker & Install prompt
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    document.getElementById('btn-install-pwa').classList.remove('hidden');
  });
  document.getElementById('btn-install-pwa').addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const res = await deferredInstallPrompt.userChoice;
    if (res && res.outcome === 'accepted') showToast('SIMTrack installed as standalone app');
    deferredInstallPrompt = null;
    document.getElementById('btn-install-pwa').classList.add('hidden');
  });

  // Theme toggle
  document.getElementById('btn-theme-toggle').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
  });

  // Tabs
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
  });

  // Search tab events
  const searchInput = document.getElementById('people-search-input');
  searchInput.addEventListener('input', () => {
    searchSelectedId = null;
    renderSearchView();
  });
  document.getElementById('people-search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const q = searchInput.value.trim();
    if (q) addRecentSearch(q);
    lastSearchQuery = q;
    renderSearchView();
  });
  document.getElementById('people-search-clear').addEventListener('click', () => {
    searchInput.value = '';
    searchSelectedId = null;
    renderSearchView();
    searchInput.focus();
  });

  // Directory filters
  document.getElementById('dir-search-input').addEventListener('input', renderDirectory);
  document.getElementById('filter-carrier').addEventListener('change', renderDirectory);
  document.getElementById('filter-status').addEventListener('change', renderDirectory);
  document.getElementById('clear-filters-btn').addEventListener('click', () => {
    document.getElementById('dir-search-input').value = '';
    document.getElementById('filter-carrier').value = '';
    document.getElementById('filter-status').value = '';
    renderDirectory();
  });

  // Map controls
  document.getElementById('map-filter-status').addEventListener('change', renderMap);
  document.getElementById('map-filter-carrier').addEventListener('change', renderMap);
  document.getElementById('map-mode-toggle').addEventListener('click', () => {
    mapMode = mapMode === 'india' ? 'world' : 'india';
    mapTransform = { x: 0, y: 0, scale: 1 };
    renderMap();
  });
  document.getElementById('map-zoom-in').addEventListener('click', () => {
    const next = Math.min(4, mapTransform.scale * 1.3);
    mapTransform.x = 300 - (300 - mapTransform.x) * (next / mapTransform.scale);
    mapTransform.y = 310 - (310 - mapTransform.y) * (next / mapTransform.scale);
    mapTransform.scale = next;
    renderMap();
  });
  document.getElementById('map-zoom-out').addEventListener('click', () => {
    const next = Math.max(0.8, mapTransform.scale / 1.3);
    mapTransform.x = 300 - (300 - mapTransform.x) * (next / mapTransform.scale);
    mapTransform.y = 310 - (310 - mapTransform.y) * (next / mapTransform.scale);
    mapTransform.scale = next;
    renderMap();
  });
  document.getElementById('map-zoom-reset').addEventListener('click', () => {
    mapTransform = { x: 0, y: 0, scale: 1 };
    renderMap();
  });

  // Map drag pan & click pin
  (function () {
    const svg = document.getElementById('india-map-svg');
    let dragging = false, moved = false, startPt = { x: 0, y: 0 }, startTrans = { x: 0, y: 0 };
    svg.addEventListener('pointerdown', (e) => {
      if (e.target.closest('[data-map-pin]')) return;
      dragging = true; moved = false;
      startPt = { x: e.clientX, y: e.clientY };
      startTrans = { x: mapTransform.x, y: mapTransform.y };
      svg.setPointerCapture(e.pointerId);
    });
    svg.addEventListener('pointermove', (e) => {
      const rect = svg.getBoundingClientRect();
      const vx = ((e.clientX - rect.left) / rect.width) * 600;
      const vy = ((e.clientY - rect.top) / rect.height) * 620;
      const ux = (vx - mapTransform.x) / mapTransform.scale;
      const uy = (vy - mapTransform.y) / mapTransform.scale;
      const ro = document.getElementById('map-coord-readout');
      ro.textContent = mapMode === 'india'
        ? (37.2 - (uy - 30) / 18.5).toFixed(2) + '°N, ' + (68.0 + (ux - 50) / (18.5 * 0.927)).toFixed(2) + '°E'
        : (90 - ((uy - 60) / 500) * 180).toFixed(1) + '°, ' + (((ux - 20) / 560) * 360 - 180).toFixed(1) + '°';
      if (!dragging) return;
      const dx = (e.clientX - startPt.x) * (600 / rect.width);
      const dy = (e.clientY - startPt.y) * (620 / rect.height);
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) moved = true;
      mapTransform.x = startTrans.x + dx;
      mapTransform.y = startTrans.y + dy;
      const vp = document.getElementById('map-viewport');
      if (vp) vp.setAttribute('transform', 'translate(' + mapTransform.x.toFixed(1) + ',' + mapTransform.y.toFixed(1) + ') scale(' + mapTransform.scale.toFixed(2) + ')');
    });
    svg.addEventListener('pointerup', (e) => { dragging = false; try { svg.releasePointerCapture(e.pointerId); } catch (_) {} });
    svg.addEventListener('click', (e) => {
      if (moved) return;
      const pin = e.target.closest('[data-map-pin]');
      if (pin) { mapSelectedId = pin.getAttribute('data-map-pin'); renderMap(); }
    });
  })();

  // Logs filters
  document.getElementById('log-filter-sim').addEventListener('change', renderLogs);
  document.getElementById('log-filter-type').addEventListener('change', renderLogs);

  // Header Actions
  document.getElementById('btn-add-sim').addEventListener('click', () => openSimForm(null, ''));
  document.getElementById('btn-export-csv').addEventListener('click', () => {
    const headers = ['Phone', 'Name', 'Role', 'Address', 'City', 'State', 'Pincode', 'Lat', 'Lng', 'Carrier', 'Circle', 'SIM Type', 'Plan', 'ICCID', 'IMEI', 'Device', 'Status', 'Signal', 'Battery', 'Last Seen', 'Notes'];
    const rows = state.sims.map((s) => [s.phone, s.name, s.role, s.address, s.city, s.state, s.pincode, s.lat, s.lng, s.carrier, s.circle, s.simType, s.plan, s.iccid, s.imei, s.device, s.status, s.signal, s.battery, s.lastSeen, s.notes].map((v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"').join(','));
    downloadBlob([headers.join(',')].concat(rows).join('\n'), 'simtrack-registry.csv', 'text/csv;charset=utf-8;');
    showToast('Exported CSV backup');
  });
  document.getElementById('btn-export-json').addEventListener('click', () => {
    downloadBlob(JSON.stringify(state, null, 2), 'simtrack-backup.json', 'application/json');
    showToast('Exported JSON backup');
  });
  document.getElementById('btn-import-open').addEventListener('click', () => document.getElementById('import-file-input').click());
  document.getElementById('import-file-input').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const sims = Array.isArray(parsed) ? parsed : parsed.sims;
        if (!Array.isArray(sims)) throw new Error('Invalid');
        state = { sims, logs: Array.isArray(parsed.logs) ? parsed.logs : [] };
        selectedSimId = state.sims[0] ? state.sims[0].id : null;
        mapSelectedId = selectedSimId;
        saveState();
        renderCurrentTab();
        showToast('Imported ' + state.sims.length + ' records');
      } catch (_) { showToast('Invalid JSON backup file', 'error'); }
    };
    reader.readAsText(file);
    e.target.value = '';
  });
  document.getElementById('btn-reset-demo').addEventListener('click', () => {
    if (!confirm('Reset all records back to sample data?')) return;
    state = createSampleData();
    selectedSimId = state.sims[0].id;
    mapSelectedId = selectedSimId;
    saveState();
    renderCurrentTab();
    showToast('Sample dataset restored');
  });

  // Modals close & presets
  document.getElementById('mobile-detail-close').addEventListener('click', () => document.getElementById('mobile-detail-modal').classList.add('hidden'));
  document.querySelectorAll('[data-close-modal]').forEach((btn) => btn.addEventListener('click', () => document.getElementById(btn.getAttribute('data-close-modal')).classList.add('hidden')));
  document.getElementById('form-city-preset').addEventListener('change', (e) => {
    const p = CITY_PRESETS[Number(e.target.value)];
    if (!p) return;
    document.getElementById('form-city').value = p.city;
    document.getElementById('form-state').value = p.state;
    document.getElementById('form-pincode').value = p.pin;
    document.getElementById('form-lat').value = p.lat;
    document.getElementById('form-lng').value = p.lng;
  });
  document.getElementById('checkin-city-preset').addEventListener('change', (e) => {
    const p = CITY_PRESETS[Number(e.target.value)];
    if (!p) return;
    document.getElementById('checkin-city').value = p.city;
    document.getElementById('checkin-state').value = p.state;
    document.getElementById('checkin-lat').value = p.lat;
    document.getElementById('checkin-lng').value = p.lng;
  });
  document.getElementById('btn-use-geolocation').addEventListener('click', () => {
    if (!navigator.geolocation) return showToast('Geolocation not supported', 'warning');
    showToast('Requesting GPS permission...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        document.getElementById('checkin-lat').value = pos.coords.latitude.toFixed(5);
        document.getElementById('checkin-lng').value = pos.coords.longitude.toFixed(5);
        if (!document.getElementById('checkin-city').value) document.getElementById('checkin-city').value = 'GPS Check-In';
        document.getElementById('checkin-note').value = 'Device GPS (±' + Math.round(pos.coords.accuracy) + 'm)';
        showToast('GPS coordinates captured');
      },
      (err) => showToast('GPS unavailable: ' + err.message, 'warning'),
      { timeout: 8000 }
    );
  });

  // Save SIM Form
  document.getElementById('sim-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const existingId = document.getElementById('form-id').value;
    const latRaw = document.getElementById('form-lat').value;
    const lngRaw = document.getElementById('form-lng').value;
    const rec = {
      id: existingId || 'sim-' + Date.now(),
      phone: document.getElementById('form-phone').value.trim(),
      name: document.getElementById('form-name').value.trim(),
      role: document.getElementById('form-role').value.trim(),
      email: document.getElementById('form-email').value.trim(),
      address: document.getElementById('form-address').value.trim(),
      city: document.getElementById('form-city').value.trim(),
      state: document.getElementById('form-state').value.trim(),
      pincode: document.getElementById('form-pincode').value.trim(),
      lat: latRaw !== '' ? Number(latRaw) : 20.5937,
      lng: lngRaw !== '' ? Number(lngRaw) : 78.9629,
      carrier: document.getElementById('form-carrier').value,
      circle: document.getElementById('form-circle').value.trim(),
      simType: document.getElementById('form-simtype').value,
      plan: document.getElementById('form-plan').value.trim(),
      iccid: document.getElementById('form-iccid').value.trim(),
      imei: document.getElementById('form-imei').value.trim(),
      device: document.getElementById('form-device').value.trim(),
      status: document.getElementById('form-status').value,
      notes: document.getElementById('form-notes').value.trim(),
      signal: 'Registered', battery: 100, lastSeen: new Date().toISOString(),
      lastLandmark: document.getElementById('form-address').value.trim()
    };

    if (existingId) {
      const idx = state.sims.findIndex((s) => s.id === existingId);
      if (idx !== -1) {
        rec.signal = state.sims[idx].signal;
        rec.battery = state.sims[idx].battery;
        rec.lastSeen = state.sims[idx].lastSeen;
        rec.lastLandmark = state.sims[idx].lastLandmark || rec.address;
        state.sims[idx] = rec;
        state.logs.unshift({ id: 'log-' + Date.now(), simId: rec.id, type: 'updated', timestamp: new Date().toISOString(), city: rec.city + (rec.state ? ', ' + rec.state : ''), lat: rec.lat, lng: rec.lng, details: 'Record updated' });
      }
      showToast('Updated ' + rec.name);
    } else {
      state.sims.unshift(rec);
      selectedSimId = rec.id;
      searchSelectedId = rec.id;
      mapSelectedId = rec.id;
      state.logs.unshift({ id: 'log-' + Date.now(), simId: rec.id, type: 'created', timestamp: new Date().toISOString(), city: rec.city + (rec.state ? ', ' + rec.state : ''), lat: rec.lat, lng: rec.lng, details: 'Registered (' + rec.carrier + ' ' + rec.simType + ')' });
      showToast('Saved ' + rec.name);
    }

    document.getElementById('sim-form-modal').classList.add('hidden');
    document.getElementById('mobile-detail-modal').classList.add('hidden');
    saveState();
    renderCurrentTab();
  });

  // Save Check-In
  document.getElementById('checkin-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const sim = state.sims.find((s) => s.id === document.getElementById('checkin-sim-id').value);
    if (!sim) return;
    sim.city = document.getElementById('checkin-city').value.trim();
    sim.state = document.getElementById('checkin-state').value.trim() || sim.state;
    sim.lat = Number(document.getElementById('checkin-lat').value);
    sim.lng = Number(document.getElementById('checkin-lng').value);
    sim.signal = document.getElementById('checkin-signal').value.trim() || sim.signal;
    sim.battery = Math.max(0, Math.min(100, Number(document.getElementById('checkin-battery').value) || 0));
    const lm = document.getElementById('checkin-address').value.trim();
    const note = document.getElementById('checkin-note').value.trim();
    sim.lastLandmark = lm || sim.city;
    sim.lastSeen = new Date().toISOString();
    state.logs.unshift({
      id: 'log-' + Date.now(), simId: sim.id, type: 'check-in', timestamp: sim.lastSeen,
      city: sim.city + (sim.state ? ', ' + sim.state : ''), lat: sim.lat, lng: sim.lng,
      details: (lm ? lm + ' • ' : '') + sim.signal + ' • ' + sim.battery + '% batt' + (note ? ' — ' + note : '')
    });
    document.getElementById('checkin-modal').classList.add('hidden');
    saveState();
    renderCurrentTab();
    showToast('Location updated for ' + sim.name);
  });

  // Delegated Body Clicks
  document.body.addEventListener('click', (e) => {
    if (e.target.id === 'btn-clear-recent') {
      recentSearches = [];
      try { localStorage.removeItem(RECENT_KEY); } catch (_) {}
      renderRecentSearches();
      return;
    }

    const gotoTab = e.target.closest('[data-goto-tab]');
    if (gotoTab) { switchTab(gotoTab.getAttribute('data-goto-tab')); return; }

    const sampleChip = e.target.closest('.sample-search-chip');
    if (sampleChip) {
      const q = sampleChip.getAttribute('data-query');
      searchInput.value = q;
      searchSelectedId = null;
      addRecentSearch(q);
      renderSearchView();
      return;
    }

    const recentBtn = e.target.closest('[data-recent-query]');
    if (recentBtn) {
      searchInput.value = recentBtn.getAttribute('data-recent-query');
      searchSelectedId = null;
      renderSearchView();
      return;
    }

    const quickPerson = e.target.closest('[data-quick-person]');
    if (quickPerson) {
      const q = quickPerson.getAttribute('data-quick-person');
      searchInput.value = q;
      searchSelectedId = null;
      addRecentSearch(q);
      renderSearchView();
      return;
    }

    const matchSel = e.target.closest('[data-select-search-match]');
    if (matchSel) {
      searchSelectedId = matchSel.getAttribute('data-select-search-match');
      renderSearchView();
      return;
    }

    const dirSel = e.target.closest('[data-select-sim]');
    if (dirSel) {
      selectedSimId = dirSel.getAttribute('data-select-sim');
      renderDirectory();
      if (window.innerWidth < 980) {
        const sim = state.sims.find((s) => s.id === selectedSimId);
        if (sim) {
          document.getElementById('mobile-detail-body').innerHTML = buildDetailHtml(sim);
          document.getElementById('mobile-detail-modal').classList.remove('hidden');
        }
      }
      return;
    }

    const mapListSel = e.target.closest('[data-map-list-select]');
    if (mapListSel) {
      mapSelectedId = mapListSel.getAttribute('data-map-list-select');
      renderMap();
      return;
    }

    const actBtn = e.target.closest('[data-action]');
    if (!actBtn) return;
    const action = actBtn.getAttribute('data-action');
    const id = actBtn.getAttribute('data-id');
    const sim = state.sims.find((s) => s.id === id);

    if (action === 'edit' && sim) openSimForm(sim, '');
    else if (action === 'checkin' && sim) openCheckinModal(sim);
    else if (action === 'delete' && sim) {
      if (!confirm('Delete ' + sim.name + ' (' + sim.phone + ')?')) return;
      state.sims = state.sims.filter((s) => s.id !== id);
      state.logs = state.logs.filter((l) => l.simId !== id);
      document.getElementById('mobile-detail-modal').classList.add('hidden');
      saveState();
      renderCurrentTab();
      showToast('Deleted ' + sim.name);
    } else if (action === 'quick-status' && sim) {
      const nextSt = actBtn.getAttribute('data-status');
      if (sim.status === nextSt) return;
      const oldSt = sim.status;
      sim.status = nextSt;
      sim.lastSeen = new Date().toISOString();
      state.logs.unshift({ id: 'log-' + Date.now(), simId: sim.id, type: 'status', timestamp: sim.lastSeen, city: sim.city + (sim.state ? ', ' + sim.state : ''), lat: sim.lat, lng: sim.lng, details: 'Status changed from ' + oldSt + ' to ' + nextSt });
      saveState();
      renderCurrentTab();
      if (!document.getElementById('mobile-detail-modal').classList.contains('hidden')) {
        document.getElementById('mobile-detail-body').innerHTML = buildDetailHtml(sim);
      }
      showToast(sim.name + ' set to ' + nextSt);
    } else if (action === 'view-on-map' && sim) {
      mapSelectedId = sim.id;
      document.getElementById('mobile-detail-modal').classList.add('hidden');
      switchTab('map');
    } else if (action === 'open-in-search' && sim) {
      searchInput.value = sim.phone;
      searchSelectedId = sim.id;
      switchTab('search');
    } else if (action === 'register-query') {
      openSimForm(null, actBtn.getAttribute('data-query') || '');
    } else if (action === 'copy-summary' && sim) {
      const text = [
        'Name: ' + sim.name + (sim.role ? ' (' + sim.role + ')' : ''),
        'Phone: ' + sim.phone,
        'Address: ' + sim.address + ', ' + sim.city + (sim.state ? ', ' + sim.state : '') + (sim.pincode ? ' ' + sim.pincode : ''),
        'Carrier: ' + sim.carrier + ' (' + (sim.circle || 'N/A') + ')',
        'Status: ' + sim.status,
        'Last Location: ' + (sim.lastLandmark || sim.city) + ' [' + Number(sim.lat).toFixed(4) + ', ' + Number(sim.lng).toFixed(4) + ']',
        'ICCID: ' + (sim.iccid || 'N/A') + ' | IMEI: ' + (sim.imei || 'N/A')
      ].join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast('Profile copied to clipboard')).catch(() => showToast('Clipboard blocked', 'warning'));
      }
    }
  });
})();
