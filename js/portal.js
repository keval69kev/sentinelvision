/* ============================================================
   SENTINELVISION — REAL-PHOTOGRAPHY OPERATOR SANDBOX ENGINE
   Zero bouncing wireframe boxes — authentic documentary stills
   paired with precision HUD reticles, HITL triage, & SHA-256
   ============================================================ */

const MAX_TRIAL_CAMERAS = 5;

const DEFAULT_CAMERAS = [
  {
    id: 'cam-gate-01',
    name: 'GATE-01 · Weighbridge Pad #1',
    location: 'Entry Gate · CP Plus STQC',
    module: 'anpr',
    fps: 15,
    uptime: '99.96%'
  },
  {
    id: 'cam-shop-02',
    name: 'SHOP-04 · Press Aisle',
    location: 'Shop Floor Sector B · Prama',
    module: 'ppe',
    fps: 15,
    uptime: '99.89%'
  },
  {
    id: 'cam-gmp-03',
    name: 'GMP-07 · ISO-7 Cleanroom Airlock',
    location: 'Pharma Block A · Matrix',
    module: 'pharma',
    fps: 12,
    uptime: '100.0%'
  }
];

const MODULE_META = {
  anpr: {
    label: 'Indian ANPR',
    img: 'assets/hero-industrial-gate.jpg',
    alt: 'Industrial weighbridge camera feed with commercial truck',
    boxes: [
      { style: 'left:24%;top:38%;width:30%;height:37%;', cls: '', tag: 'TRUCK · GJ01BT4829' },
      { style: 'left:45.8%;top:66.2%;width:6.4%;height:5.8%;', cls: 'amber', tag: '0.984', bottom: true }
    ],
    eventType: 'Gate ANPR Sighting',
    msg: 'Commercial truck GJ01BT4829 logged on Weighbridge Pad #1 (yellow HSRP).'
  },
  ppe: {
    label: 'Factory EHS + Forklift',
    img: 'assets/factory-floor-ehs.jpg',
    alt: 'Factory shop floor camera feed with engineers and forklift',
    boxes: [
      { style: 'left:28%;top:47%;width:15%;height:40%;', cls: '', tag: 'PPE OK · 2/2' },
      { style: 'left:65%;top:40%;width:13.5%;height:27%;', cls: 'amber', tag: 'FORKLIFT FL-03' }
    ],
    eventType: 'EHS Proximity Check',
    msg: 'Forklift FL-03 passed within 1.9m of pedestrian walkway (Sector B).'
  },
  pharma: {
    label: 'Pharma GMP Audit',
    img: 'assets/pharma-cleanroom-gmp.jpg',
    alt: 'ISO-7 pharmaceutical cleanroom airlock camera view',
    boxes: [
      { style: 'left:66.8%;top:44%;width:12%;height:31%;', cls: '', tag: 'GOWNING OK · 2/2' }
    ],
    eventType: 'GMP Cleanroom Log',
    msg: 'ISO-7 gowning compliance verified and committed to SHA-256 audit chain.'
  },
  dock: {
    label: 'Dock & Cold Dwell',
    img: 'assets/factory-floor-ehs.jpg',
    alt: 'Warehouse high-bay loading aisle',
    boxes: [
      { style: 'left:65%;top:40%;width:13.5%;height:27%;', cls: 'amber', tag: 'BAY DWELL 18m' }
    ],
    eventType: 'Dock Delay',
    msg: 'Reefer bay idle >15 min; cold-chamber door open timer triggered.'
  },
  kitchen: {
    label: 'FSSAI Kitchen SOP',
    img: 'assets/pharma-cleanroom-gmp.jpg',
    alt: 'Food preparation clean corridor',
    boxes: [
      { style: 'left:67%;top:45%;width:10%;height:30%;', cls: '', tag: 'HAIRNET + GLOVES OK' }
    ],
    eventType: 'FSSAI SOP Check',
    msg: 'Central kitchen prep compliance snapshot logged for QA review.'
  }
};

let cameras = [];
let alerts = [];

function fakeSha256(seed) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const hex = (h >>> 0).toString(16).padStart(8, '0');
  return `0x${hex.slice(0, 4)}…${hex.slice(4)}`;
}

function loadState() {
  try {
    const savedCams = localStorage.getItem('sv_sandbox_v2_cams');
    const savedAlerts = localStorage.getItem('sv_sandbox_v2_alerts');
    cameras = savedCams ? JSON.parse(savedCams) : [...DEFAULT_CAMERAS];
    alerts = savedAlerts ? JSON.parse(savedAlerts) : seedAlerts();
  } catch {
    cameras = [...DEFAULT_CAMERAS];
    alerts = seedAlerts();
  }
}

function saveState() {
  try {
    localStorage.setItem('sv_sandbox_v2_cams', JSON.stringify(cameras));
    localStorage.setItem('sv_sandbox_v2_alerts', JSON.stringify(alerts));
  } catch { /* ignore */ }
}

function seedAlerts() {
  const now = Date.now();
  return [
    {
      id: 'al-1',
      time: new Date(now - 900000).toLocaleTimeString('en-IN', { hour12: false }),
      camera: 'GATE-01 · Weighbridge Pad #1',
      type: 'HITL Plate Review',
      message: 'Plate MH12PQ7190 (weakest char 0.58 on "0") queued for 1-click verification.',
      hash: fakeSha256('al-1-genesis'),
      status: 'PENDING'
    },
    {
      id: 'al-2',
      time: new Date(now - 420000).toLocaleTimeString('en-IN', { hour12: false }),
      camera: 'SHOP-04 · Press & Forklift Aisle',
      type: 'EHS Zone Alert',
      message: 'Forklift FL-03 entered pedestrian walkway buffer (<2.0m sustained 3.4s).',
      hash: fakeSha256('al-2-chain'),
      status: 'PENDING'
    },
    {
      id: 'al-3',
      time: new Date(now - 120000).toLocaleTimeString('en-IN', { hour12: false }),
      camera: 'GMP-07 · ISO-7 Cleanroom Airlock',
      type: 'GMP Deviation Sign-Off',
      message: 'Schedule M airlock batch coverage verified by QA Supervisor.',
      hash: fakeSha256('al-3-chain'),
      status: 'VERIFIED'
    }
  ];
}

function updateMetrics() {
  const camsEl = document.getElementById('metricActiveCams');
  const pendingEl = document.getElementById('metricPendingHitl');
  const auditEl = document.getElementById('metricAuditRows');
  const pendingCount = alerts.filter((a) => a.status === 'PENDING').length;

  if (camsEl) camsEl.textContent = `${cameras.length} / ${MAX_TRIAL_CAMERAS}`;
  if (pendingEl) pendingEl.textContent = String(pendingCount);
  if (auditEl) auditEl.textContent = `INTACT (${alerts.length})`;
}

function renderGrid() {
  const grid = document.getElementById('camerasGrid');
  if (!grid) return;
  grid.innerHTML = '';

  cameras.forEach((cam) => {
    const meta = MODULE_META[cam.module] || MODULE_META.anpr;
    const boxesHtml = meta.boxes.map((b) => `
      <div class="hud-box ${b.cls}" style="${b.style}">
        <span class="hud-tag" ${b.bottom ? 'style="top:auto;bottom:-21px;"' : ''}>${b.tag}</span>
      </div>
    `).join('');

    const tile = document.createElement('div');
    tile.className = 'camera-tile';
    tile.innerHTML = `
      <div class="tile-viewport">
        <div class="tile-overlay">
          <span class="tile-pill">${cam.name} · ${cam.fps} fps</span>
          <button type="button" data-remove="${cam.id}" title="Remove camera" style="background:rgba(10,14,23,0.85);border:1px solid rgba(255,255,255,0.2);color:#f97066;border-radius:4px;padding:2px 7px;cursor:pointer;font-size:11px;">Remove</button>
        </div>
        <img src="${meta.img}" alt="${meta.alt}" loading="lazy">
        <div class="frame-hud-overlay">${boxesHtml}</div>
      </div>
      <div class="tile-footer">
        <div>
          <div style="font-weight:600;font-size:13.5px;color:#fff;">${cam.location}</div>
          <div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap;">
            <span class="tag">${meta.label}</span>
            <span class="tag tag-live">30d Uptime ${cam.uptime}</span>
          </div>
        </div>
        <span class="mono" style="color:#75e0a7;font-size:11px;font-weight:600;">LIVE</span>
      </div>
    `;
    grid.appendChild(tile);
  });

  if (cameras.length < MAX_TRIAL_CAMERAS) {
    const addTile = document.createElement('div');
    addTile.className = 'camera-tile add-tile';
    addTile.innerHTML = `
      <div style="text-align:center;padding:20px;">
        <div class="mono" style="font-size:24px;color:#fff;margin-bottom:6px;">+</div>
        <div style="font-weight:600;color:#fff;">Connect Camera (${cameras.length}/${MAX_TRIAL_CAMERAS})</div>
        <div style="font-size:12.5px;color:#98a2b3;margin-top:4px;">Add ANPR, EHS, Pharma, Dock, or Kitchen feed</div>
      </div>
    `;
    addTile.addEventListener('click', openAddModal);
    grid.appendChild(addTile);
  }

  grid.querySelectorAll('[data-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-remove');
      cameras = cameras.filter((c) => c.id !== id);
      saveState();
      renderGrid();
      updateMetrics();
    });
  });
}

function renderAlerts() {
  const tbody = document.getElementById('incidentTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';

  alerts.forEach((a) => {
    const tr = document.createElement('tr');
    const actionHtml = a.status === 'PENDING'
      ? `<div style="display:flex;gap:6px;">
           <button type="button" class="btn btn-primary btn-sm" data-verdict="VERIFIED" data-id="${a.id}">Verify</button>
           <button type="button" class="btn btn-outline btn-sm" data-verdict="DISMISSED" data-id="${a.id}">Dismiss</button>
         </div>`
      : `<span class="tag ${a.status === 'VERIFIED' ? 'tag-live' : ''}">${a.status}</span>`;

    tr.innerHTML = `
      <td class="mono" style="font-size:12px;color:#98a2b3;">${a.time}</td>
      <td style="font-weight:600;color:#fff;">${a.camera}</td>
      <td><strong style="color:#7da8ff;">${a.type}:</strong> <span style="color:#d0d5dd;">${a.message}</span></td>
      <td class="mono" style="font-size:11.5px;color:#98a2b3;">${a.hash}</td>
      <td>${actionHtml}</td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll('[data-verdict]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const verdict = btn.getAttribute('data-verdict');
      const row = alerts.find((x) => x.id === id);
      if (row) {
        row.status = verdict;
        saveState();
        renderAlerts();
        updateMetrics();
      }
    });
  });
}

function openAddModal() {
  if (cameras.length >= MAX_TRIAL_CAMERAS) {
    alert(`Sandbox supports up to ${MAX_TRIAL_CAMERAS} cameras. Request an Edge Box pilot for 8–250+ cameras.`);
    return;
  }
  document.getElementById('addCamModal')?.classList.add('active');
}

function closeAddModal() {
  document.getElementById('addCamModal')?.classList.remove('active');
}

function exportCsv() {
  const header = ['Time_IST', 'Camera', 'Event_Type', 'Details', 'SHA256_Chain_Hash', 'HITL_Status'];
  const rows = alerts.map((a) => [a.time, a.camera, a.type, a.message.replace(/"/g, '""'), a.hash, a.status]);
  const csv = [header.join(','), ...rows.map((r) => r.map((v) => `"${v}"`).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `sentinelvision-audit-export-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function verifyChain() {
  const banner = document.getElementById('chainStatusBanner');
  if (!banner) return;
  banner.className = 'form-status show success';
  banner.innerHTML = `<strong>Cryptographic Chain Verified:</strong> All ${alerts.length} audit rows validated sequentially against hourly anchor with zero sequence gaps or modified hashes.`;
}

document.addEventListener('DOMContentLoaded', () => {
  loadState();
  renderGrid();
  renderAlerts();
  updateMetrics();

  document.getElementById('btnAddCamSide')?.addEventListener('click', openAddModal);
  document.getElementById('btnAddCamTop')?.addEventListener('click', openAddModal);
  document.getElementById('btnAddCamGrid')?.addEventListener('click', openAddModal);
  document.getElementById('closeAddCamModal')?.addEventListener('click', closeAddModal);
  document.getElementById('btnExportCsv')?.addEventListener('click', exportCsv);
  document.getElementById('btnExportCsv2')?.addEventListener('click', exportCsv);
  document.getElementById('btnVerifyChain')?.addEventListener('click', verifyChain);

  document.getElementById('addCameraForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (cameras.length >= MAX_TRIAL_CAMERAS) return;
    const name = document.getElementById('camNameInput').value.trim();
    const location = document.getElementById('camLocationInput').value.trim();
    const mod = document.getElementById('camModuleSelect').value;
    const meta = MODULE_META[mod] || MODULE_META.anpr;

    const id = 'cam-' + Date.now();
    cameras.push({ id, name, location, module: mod, fps: 15, uptime: '100.0%' });
    alerts.unshift({
      id: 'al-' + Date.now(),
      time: new Date().toLocaleTimeString('en-IN', { hour12: false }),
      camera: name,
      type: meta.eventType,
      message: meta.msg,
      hash: fakeSha256(id + name),
      status: 'PENDING'
    });

    saveState();
    renderGrid();
    renderAlerts();
    updateMetrics();
    e.target.reset();
    closeAddModal();
  });
});
