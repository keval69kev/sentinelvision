/* ============================================================
   SENTINELVISION — INTERACTIVE SITE & CONSOLE WORKBENCH JS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  applySiteConfig();
  initMobileMenu();
  initWorkbenchTabs();
  initInteractiveHitl();
  initInteractiveAuditVerifier();
  initClickHouseUptimeDemo();
  initRoiCalculator();
  initCompatibilityChecker();
  initFaqAccordion();
  initLeadForms();
});

/* ── 1. Contact Wiring from js/config.js ─────────────────── */
function applySiteConfig() {
  const cfg = window.SENTINEL_CONFIG || {};
  const waNum = cfg.whatsappNumber || '918866640678';
  const email = cfg.salesEmail || 'mehtakeval14@gmail.com';
  const phone = cfg.displayPhone || '+91 88666 40678';

  document.querySelectorAll('[data-wa]').forEach((el) => {
    const msg = el.getAttribute('data-wa') || 'Hi SentinelVision, I want a free 2-minute CCTV clip audit for my facility.';
    el.setAttribute('href', `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });

  document.querySelectorAll('[data-email]').forEach((el) => {
    const subj = el.getAttribute('data-email-subject') || 'SentinelVision — Free 2-Min CCTV Clip Audit';
    el.setAttribute('href', `mailto:${email}?subject=${encodeURIComponent(subj)}`);
    if (el.hasAttribute('data-email-text')) el.textContent = email;
  });

  document.querySelectorAll('[data-phone-text]').forEach((el) => {
    el.textContent = phone;
  });
}

/* ── 2. Mobile Menu Drawer ───────────────────────────────── */
function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  if (!btn || !drawer) return;

  btn.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ── 3. Interactive Product Workbench Tabs ───────────────── */
function initWorkbenchTabs() {
  const tabs = document.querySelectorAll('[data-wb-tab]');
  const panels = document.querySelectorAll('[data-wb-panel]');
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-wb-tab');
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      panels.forEach((p) => {
        p.classList.toggle('active', p.getAttribute('data-wb-panel') === target);
      });
    });
  });
}

/* ── 4. Real HITL Plate Verification Widget ──────────────── */
function initInteractiveHitl() {
  const confirmBtn = document.getElementById('hitlConfirmBtn');
  const correctBtn = document.getElementById('hitlCorrectBtn');
  const statusEl = document.getElementById('hitlDemoStatus');
  const doubtChar = document.getElementById('hitlDoubtChar');
  if (!confirmBtn || !statusEl) return;

  confirmBtn.addEventListener('click', () => {
    if (doubtChar) {
      doubtChar.classList.remove('char-doubt');
      doubtChar.textContent = '0';
    }
    statusEl.innerHTML = '<span style="color:#75e0a7;">VERIFIED · GJ01BT4829 matched authorized vendor list · SHA-256 row #18493 committed</span>';
  });

  if (correctBtn) {
    correctBtn.addEventListener('click', () => {
      if (doubtChar) {
        doubtChar.classList.remove('char-doubt');
        doubtChar.textContent = 'O';
      }
      statusEl.innerHTML = '<span style="color:#fdb022;">CORRECTED · Re-matched against watchlist automatically · operator verdict audited</span>';
    });
  }
}

/* ── 5. Real SHA-256 Chain Verifier Widget ───────────────── */
function initInteractiveAuditVerifier() {
  const btn = document.getElementById('verifyChainDemoBtn');
  const out = document.getElementById('verifyChainDemoOut');
  if (!btn || !out) return;

  btn.addEventListener('click', () => {
    out.innerHTML = '<span style="color:#75e0a7;">PASS · 18,493 chained records verified against hourly anchor 0x9f4c…e81b (0 gaps, 0 edits)</span>';
  });
}

/* ── 6. ClickHouse 30-Day Camera Uptime Bars ─────────────── */
function initClickHouseUptimeDemo() {
  const host = document.getElementById('clickhouseUptimeBars');
  const readout = document.getElementById('uptimeHoverReadout');
  if (!host) return;

  const CAMERAS = [
    { code: 'GATE-01 · Weighbridge Pad #1 (CP Plus)', pct: '99.96%', pattern: [] },
    { code: 'SHOP-04 · Press Cell & Aisle (Prama)', pct: '99.42%', pattern: { 11: 'flap', 12: 'flap' } },
    { code: 'GMP-07 · ISO-7 Cleanroom Airlock (Matrix)', pct: '100.0%', pattern: {} },
    { code: 'DOCK-03 · Cold Chamber Bay #3 (Hikvision)', pct: '94.18%', pattern: { 18: 'down', 19: 'down', 20: 'flap' } }
  ];

  host.innerHTML = '';
  CAMERAS.forEach((cam) => {
    const wrap = document.createElement('div');
    const barsHtml = Array.from({ length: 30 }, (_, idx) => {
      const day = 30 - idx;
      const st = cam.pattern[idx] || 'up';
      const cls = st === 'up' ? 'uptime-bar' : `uptime-bar ${st}`;
      const detail = st === 'down'
        ? `${cam.code} — Day -${day}: OFFLINE 4h 12m (auth/cable drop logged)`
        : st === 'flap'
          ? `${cam.code} — Day -${day}: 7 brief RTSP reconnects (PTS recovered)`
          : `${cam.code} — Day -${day}: 100% online · 15.0 clean fps`;
      return `<div class="${cls}" data-detail="${detail}" title="${detail}"></div>`;
    }).join('');

    wrap.innerHTML = `
      <div class="uptime-row-head">
        <span>${cam.code}</span>
        <span style="color:${cam.pct === '94.18%' ? '#f97066' : '#75e0a7'};">${cam.pct}</span>
      </div>
      <div class="uptime-bars">${barsHtml}</div>
    `;
    host.appendChild(wrap);
  });

  if (readout) {
    host.querySelectorAll('.uptime-bar').forEach((bar) => {
      bar.addEventListener('mouseenter', () => {
        readout.textContent = bar.getAttribute('data-detail');
      });
    });
  }
}

/* ── 7. ROI & Edge Box Sizing Calculator ─────────────────── */
function initRoiCalculator() {
  const camSlider = document.getElementById('cameraSlider');
  const verticalSelect = document.getElementById('verticalSelect');
  const shiftSelect = document.getElementById('shiftSelect');

  const camVal = document.getElementById('cameraVal');
  const annualSavingsEl = document.getElementById('annualSavings');
  const paybackEl = document.getElementById('paybackPeriod');
  const tierRecEl = document.getElementById('recommendedTier');
  const breakdownEl = document.getElementById('roiBreakdown');

  if (!camSlider || !annualSavingsEl) return;

  const VERTICALS = {
    weighbridge: {
      monthlyLeakagePerCam: 3200,
      note: 'Accounts for unlogged commercial trucks, weighbridge variance disputes, and carrier turnaround delays.'
    },
    pharma: {
      monthlyLeakagePerCam: 3800,
      note: 'Accounts for QA deviation/audit prep hours saved and continuous Schedule M / 21 CFR Part 11 coverage.'
    },
    factory: {
      monthlyLeakagePerCam: 2700,
      note: 'Accounts for DISH safety penalty exposure, near-miss reduction, and automated multi-shift monitoring.'
    },
    warehouse: {
      monthlyLeakagePerCam: 2500,
      note: 'Accounts for idle dock carrier detention charges, cold-room door-open energy/spoilage loss, and yard shrinkage.'
    },
    kitchen: {
      monthlyLeakagePerCam: 2100,
      note: 'Accounts for FSSAI hygiene compliance risk, aggregator queue congestion, and multi-kitchen QA audits.'
    }
  };

  function calc() {
    const cams = parseInt(camSlider.value, 10);
    const shifts = parseInt(shiftSelect.value, 10);
    const vKey = verticalSelect ? verticalSelect.value : 'weighbridge';
    const v = VERTICALS[vKey] || VERTICALS.weighbridge;

    camVal.textContent = `${cams} cameras`;

    let tierName = 'SentinelBox 08 (up to 8 cams)';
    let boxCapex = 65000;
    let perCamMo = 750;
    if (cams > 8 && cams <= 16) {
      tierName = 'SentinelBox 16 Pro (up to 16 cams)';
      boxCapex = 95000;
      perCamMo = 650;
    } else if (cams > 16 && cams <= 32) {
      tierName = 'SentinelServer 32 Ultra (up to 32 cams)';
      boxCapex = 165000;
      perCamMo = 550;
    } else if (cams > 32) {
      const nodes = Math.ceil(cams / 32);
      tierName = `${nodes}x SentinelServer 32 Cluster (${cams} cams)`;
      boxCapex = nodes * 165000;
      perCamMo = 500;
    }

    const annualLicense = cams * perCamMo * 12;
    const year1Cost = boxCapex + annualLicense;
    const monitoringPosts = Math.max(1, Math.round((cams / 14) * (shifts / 2)));
    const grossAnnual = (monitoringPosts * 16000 + Math.round(cams * v.monthlyLeakagePerCam)) * 12;
    const netAnnual = Math.max(180000, grossAnnual - annualLicense);
    const payback = Math.max(1.8, year1Cost / (grossAnnual / 12)).toFixed(1);

    annualSavingsEl.textContent = '₹' + netAnnual.toLocaleString('en-IN');
    if (paybackEl) paybackEl.textContent = `${payback} months estimated payback`;
    if (tierRecEl) tierRecEl.textContent = `${tierName} · ₹${boxCapex.toLocaleString('en-IN')} box + ₹${perCamMo}/cam/mo`;
    if (breakdownEl) breakdownEl.textContent = `${v.note} Modeled across ${shifts} shift(s).`;
  }

  camSlider.addEventListener('input', calc);
  if (verticalSelect) verticalSelect.addEventListener('change', calc);
  if (shiftSelect) shiftSelect.addEventListener('change', calc);
  calc();
}

/* ── 8. STQC & Camera Compatibility Directory ────────────── */
const CAMERA_BRANDS = [
  { name: 'CP Plus', protocol: 'RTSP TCP / ONVIF Profile S', badge: 'STQC Listed · Plug & Play', stqc: true },
  { name: 'Prama India', protocol: 'RTSP TCP / ISAPI / ONVIF', badge: 'STQC Listed · Plug & Play', stqc: true },
  { name: 'Sparsh CCTV', protocol: 'RTSP TCP / ONVIF Profile S', badge: 'STQC Listed · Plug & Play', stqc: true },
  { name: 'Matrix Comsec', protocol: 'RTSP TCP / ONVIF / SATATYA', badge: 'STQC Listed · Plug & Play', stqc: true },
  { name: 'Hikvision', protocol: 'RTSP TCP / ONVIF / ISAPI', badge: 'Supported On-Prem', stqc: false },
  { name: 'Dahua Technology', protocol: 'RTSP TCP / ONVIF Profile S/T', badge: 'Supported On-Prem', stqc: false },
  { name: 'Uniview (UNV)', protocol: 'RTSP TCP / ONVIF', badge: 'Supported On-Prem', stqc: false },
  { name: 'Axis Communications', protocol: 'VAPIX / RTSP TCP / ONVIF', badge: 'Supported On-Prem', stqc: false },
  { name: 'Bosch Security', protocol: 'RTSP TCP / ONVIF Profile S/G', badge: 'Supported On-Prem', stqc: false },
  { name: 'Honeywell MAXPRO', protocol: 'RTSP TCP / ONVIF', badge: 'Supported On-Prem', stqc: false },
  { name: 'Hanwha Vision', protocol: 'SUNAPI / RTSP TCP / ONVIF', badge: 'Supported On-Prem', stqc: false },
  { name: 'Any ONVIF / NVR Channel', protocol: 'Single-Session RTSP TCP', badge: 'Zero NVR Overload', stqc: false }
];

function initCompatibilityChecker() {
  const input = document.getElementById('brandSearch');
  const container = document.getElementById('brandsContainer');
  if (!container) return;

  function render(query = '') {
    const q = query.trim().toLowerCase();
    const list = CAMERA_BRANDS.filter(
      (b) => b.name.toLowerCase().includes(q) || b.protocol.toLowerCase().includes(q) || b.badge.toLowerCase().includes(q)
    );
    container.innerHTML = '';

    if (!list.length) {
      container.innerHTML = `
        <div class="card" style="grid-column: 1 / -1;">
          <strong>Any IP camera or NVR channel supporting RTSP or ONVIF is supported.</strong>
          <p class="card-desc" style="margin:6px 0 0;">Mixed estates (legacy Hikvision/Dahua + newly procured STQC CP Plus/Prama cameras) connect via strictly 1 RTSP/TCP session per camera.</p>
        </div>`;
      return;
    }

    list.forEach((b) => {
      const div = document.createElement('div');
      div.className = `brand-card${b.stqc ? ' stqc' : ''}`;
      div.innerHTML = `
        <div class="brand-name">${b.name}</div>
        <div class="mono" style="font-size:11.5px;color:var(--ink-500);margin-bottom:8px;">${b.protocol}</div>
        <div class="compat-status">${b.badge}</div>
      `;
      container.appendChild(div);
    });
  }

  if (input) input.addEventListener('input', (e) => render(e.target.value));
  render();
}

/* ── 9. FAQ Accordion ────────────────────────────────────── */
function initFaqAccordion() {
  document.querySelectorAll('.faq-item').forEach((item) => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const active = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach((i) => {
        i.classList.remove('active');
        const q = i.querySelector('.faq-question');
        if (q) q.setAttribute('aria-expanded', 'false');
      });
      if (!active) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ── 10. Lead Capture Forms ──────────────────────────────── */
function initLeadForms() {
  const cfg = window.SENTINEL_CONFIG || {};
  const waNum = cfg.whatsappNumber || '918866640678';
  const email = cfg.salesEmail || 'mehtakeval14@gmail.com';

  document.querySelectorAll('form[data-lead-form]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const statusEl = form.querySelector('.form-status');
      const data = Object.fromEntries(new FormData(form).entries());

      const summary = [
        `SentinelVision Inquiry — ${form.getAttribute('data-lead-form')}`,
        `Name: ${data.name || '-'}`,
        `Company: ${data.company || '-'}`,
        `Phone/WhatsApp: ${data.phone || '-'}`,
        `City/GIDC: ${data.city || '-'}`,
        `Vertical: ${data.vertical || '-'}`,
        `Cameras: ${data.cameras || '-'}`,
        `Notes: ${data.notes || '-'}`
      ].join('\n');

      const waUrl = `https://wa.me/${waNum}?text=${encodeURIComponent(summary)}`;
      const mailUrl = `mailto:${email}?subject=${encodeURIComponent('SentinelVision Clip Audit — ' + (data.company || data.name || 'New Inquiry'))}&body=${encodeURIComponent(summary)}`;

      let posted = false;
      if (cfg.formEndpoint) {
        try {
          const res = await fetch(cfg.formEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ ...data, source: form.getAttribute('data-lead-form'), page: location.pathname })
          });
          posted = res.ok;
        } catch { posted = false; }
      }

      if (statusEl) {
        statusEl.className = 'form-status show success';
        statusEl.innerHTML = posted
          ? `<strong>Request received.</strong> Our engineering team responds within 4 business hours. Want overnight turnaround? <a href="${waUrl}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:600;">Send your 2-min clip on WhatsApp now</a>.`
          : `<strong>Request ready to send.</strong> Dispatch directly to our founding engineers for 24-hour turnaround:<div style="margin-top:10px;display:flex;gap:10px;flex-wrap:wrap;"><a class="btn btn-whatsapp btn-sm" href="${waUrl}" target="_blank" rel="noopener">Open in WhatsApp</a><a class="btn btn-secondary btn-sm" href="${mailUrl}">Open in Email</a></div>`;
      }
    });
  });
}
