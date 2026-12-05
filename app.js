// =============================================================================
// TripCraft CRM — Travel Agency Pipeline, Bookings, Quotes & Sync Engine
// =============================================================================

const STORAGE_KEY = 'tripcraft_crm_v1';

const STAGES = [
  { id: 'New Inquiry', emoji: '🆕', pill: 'bg-sky-100 text-sky-800', bar: 'bg-sky-500' },
  { id: 'Contacted', emoji: '📞', pill: 'bg-amber-100 text-amber-800', bar: 'bg-amber-500' },
  { id: 'Quote Sent', emoji: '📝', pill: 'bg-purple-100 text-purple-800', bar: 'bg-purple-500' },
  { id: 'Payment Pending', emoji: '💳', pill: 'bg-orange-100 text-orange-800', bar: 'bg-orange-500' },
  { id: 'Booked', emoji: '✅', pill: 'bg-emerald-100 text-emerald-800', bar: 'bg-emerald-500' },
  { id: 'Traveled', emoji: '✈️', pill: 'bg-teal-100 text-teal-800', bar: 'bg-teal-500' },
  { id: 'Lost', emoji: '❌', pill: 'bg-rose-100 text-rose-800', bar: 'bg-rose-500' }
];

function getDefaultData() {
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  const nextWeek = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];

  return {
    consultants: ['Afzal', 'Ayesha', 'Rohan', 'Priya'],
    webhookUrl: '',
    lastSync: null,
    leads: [
      {
        id: 'TC-842190',
        name: 'Aarav & Meera Sharma',
        phone: '+91 98765 43210',
        email: 'aarav.sharma@example.com',
        destination: 'Bali',
        crew: 'Couple',
        nights: 6,
        travelers: 2,
        startDate: nextWeek,
        tier: 'Comfortable',
        packageType: 'Flights + Hotel + Transfers',
        chargeMode: '25% Deposit',
        hotel: 'Alaya Resort Ubud',
        flightRoute: 'DEL -> DPS',
        totalInr: 184000,
        paidInr: 46000,
        stage: 'Booked',
        consultant: 'Afzal',
        source: 'TripCraft Website',
        createdAt: today,
        notes: [
          { time: `${today} 11:20`, text: 'Confirmed 25% deposit via UPI. Requested honeymoon flower bed setup in Ubud.' }
        ],
        tasks: [
          { id: 't1', title: 'Send Bali VOA & hotel voucher PDF', due: tomorrow, done: false }
        ]
      },
      {
        id: 'TC-739204',
        name: 'Vikram Nair Family',
        phone: '+91 99887 76655',
        email: 'vikram.nair@example.com',
        destination: 'Singapore',
        crew: 'Family',
        nights: 5,
        travelers: 4,
        startDate: '2027-01-14',
        tier: 'Ultra Comfortable',
        packageType: 'Luxury All-Inclusive VIP',
        chargeMode: 'Full Amount',
        hotel: 'Marina Bay Sands Hotel',
        flightRoute: 'BLR -> SIN',
        totalInr: 420000,
        paidInr: 0,
        stage: 'Payment Pending',
        consultant: 'Ayesha',
        source: 'TripCraft Website',
        createdAt: today,
        notes: [
          { time: `${today} 14:05`, text: 'Sent Sentosa + Universal Studios VIP pass quote. Customer reviewing with spouse.' }
        ],
        tasks: [
          { id: 't2', title: 'Follow up for Singapore e-Visa passport scans', due: today, done: false }
        ]
      },
      {
        id: 'TC-619482',
        name: 'Zoya Khan & Friends',
        phone: '+91 91234 56789',
        email: 'zoya.k@example.com',
        destination: 'Thailand',
        crew: 'Friends',
        nights: 5,
        travelers: 4,
        startDate: '2027-01-22',
        tier: 'Value',
        packageType: 'Flights + Hotel + Transfers',
        chargeMode: '25% Deposit',
        hotel: 'Lub d Bangkok Siam',
        flightRoute: 'HYD -> BKK',
        totalInr: 204000,
        paidInr: 0,
        stage: 'Quote Sent',
        consultant: 'Rohan',
        source: 'WhatsApp',
        createdAt: today,
        notes: [
          { time: `${today} 16:40`, text: 'Shared Phuket + Phi Phi speedboat option via WhatsApp summary.' }
        ],
        tasks: [
          { id: 't3', title: 'Confirm group flight seat availability', due: today, done: false }
        ]
      },
      {
        id: 'TC-554109',
        name: 'Ramesh & Sunita Gupta',
        phone: '+91 97654 32109',
        email: 'ramesh.g@example.com',
        destination: 'Switzerland',
        crew: 'Seniors',
        nights: 7,
        travelers: 2,
        startDate: '2027-05-10',
        tier: 'Pure Customizing',
        packageType: 'Pure Customizing (Tailor-Made)',
        chargeMode: 'Custom Final Quote',
        hotel: 'Hotel des Balances Lucerne',
        flightRoute: 'BOM -> ZRH',
        totalInr: 365000,
        paidInr: 0,
        stage: 'New Inquiry',
        consultant: 'Priya',
        source: 'TripCraft Website',
        createdAt: today,
        notes: [
          { time: `${today} 18:10`, text: 'Selected Pure Customizing with Private Cab + All Vegetarian Meals + Swiss Pass.' }
        ],
        tasks: [
          { id: 't4', title: 'Call with custom Zurich–Lucerne–Interlaken pace plan', due: tomorrow, done: false }
        ]
      },
      {
        id: 'CB-401288',
        name: 'Kabir Malhotra',
        phone: '+91 98111 22334',
        email: 'kabir.m@example.com',
        destination: 'Dubai',
        crew: 'Solo',
        nights: 4,
        travelers: 1,
        startDate: '2026-12-26',
        tier: 'Comfortable',
        packageType: 'Callback Request',
        chargeMode: 'Full Amount',
        hotel: 'JW Marriott Marquis',
        flightRoute: 'DEL -> DXB',
        totalInr: 86500,
        paidInr: 86500,
        stage: 'Traveled',
        consultant: 'Afzal',
        source: 'TripCraft Callback',
        createdAt: today,
        notes: [
          { time: `${today} 10:00`, text: 'Full payment settled. Desert safari & Burj Khalifa At The Top booked.' }
        ],
        tasks: []
      }
    ]
  };
}

let db = loadDB();
let currentView = 'dashboard';
let activeDealId = null;

function loadDB() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.leads)) return parsed;
    }
  } catch (_) {}
  const initial = getDefaultData();
  saveDB(initial);
  return initial;
}

function saveDB(nextDb = db) {
  db = nextDb;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function formatInr(val) {
  return '₹' + Math.round(Number(val) || 0).toLocaleString('en-IN');
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(msg) {
  const el = document.getElementById('crm-toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.add('hidden'), 3000);
}

// Check URL import handoff from TripCraft Holiday Planner (`?import=...`)
function checkUrlImport() {
  const params = new URLSearchParams(window.location.search);
  const rawImport = params.get('import');
  if (!rawImport) return;
  try {
    const item = JSON.parse(decodeURIComponent(rawImport));
    upsertImportedLead(item);
    window.history.replaceState({}, document.title, window.location.pathname);
    showToast(`✅ Imported ${item.name} (${item.destination}) from TripCraft!`);
  } catch (err) {
    console.error('Import parse error:', err);
  }
}

function upsertImportedLead(item) {
  const ref = item.refId || item.id || ('TC-' + Math.floor(100000 + Math.random() * 900000));
  if (db.leads.some((l) => l.id === ref)) return false;
  const today = new Date().toISOString().split('T')[0];
  db.leads.unshift({
    id: ref,
    name: item.name || 'Website Traveler',
    phone: item.phone || '',
    email: item.email || '',
    destination: item.destination || 'Bali',
    crew: item.crew || 'Couple',
    nights: Number(item.nights) || 5,
    travelers: Number(item.travelers) || 2,
    startDate: item.startDate || '',
    tier: item.tier || (String(item.packageType || '').includes('Custom') ? 'Pure Customizing' : 'Comfortable'),
    packageType: item.packageType || 'Flights + Hotel + Transfers',
    chargeMode: item.chargeMode || 'Full Amount',
    hotel: item.hotel || 'Best-Matched Resort',
    flightRoute: item.flightRoute || 'DEL -> DPS',
    totalInr: Number(item.totalInr) || 65000,
    paidInr: 0,
    stage: 'New Inquiry',
    consultant: db.consultants[0] || 'Afzal',
    source: item.type === 'Callback' ? 'TripCraft Callback' : 'TripCraft Website',
    createdAt: today,
    notes: item.notes ? [{ time: `${today} Now`, text: item.notes }] : [],
    tasks: [{ id: 't-' + Date.now(), title: `First callback to ${item.name || 'customer'}`, due: today, done: false }]
  });
  saveDB();
  return true;
}

// =============================================================================
// NAVIGATION & FILTERS
// =============================================================================
function switchView(view) {
  currentView = view;
  document.querySelectorAll('.crm-view').forEach((v) => v.classList.add('hidden'));
  const target = document.getElementById(`view-${view}`);
  if (target) target.classList.remove('hidden');

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    const active = btn.dataset.view === view;
    btn.className = active
      ? 'nav-btn flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-bold text-left bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 text-white shadow cursor-pointer'
      : 'nav-btn flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-bold text-left text-slate-300 hover:bg-slate-900 cursor-pointer';
  });
  renderAll();
}

function getFilteredLeads() {
  const q = (document.getElementById('global-search').value || '').trim().toLowerCase();
  const stageF = document.getElementById('filter-stage').value;
  const tierF = document.getElementById('filter-tier').value;
  const consF = document.getElementById('filter-consultant').value;

  return db.leads.filter((l) => {
    if (stageF !== 'ALL' && l.stage !== stageF) return false;
    if (tierF !== 'ALL' && l.tier !== tierF) return false;
    if (consF !== 'ALL' && l.consultant !== consF) return false;
    if (!q) return true;
    return [l.id, l.name, l.phone, l.email, l.destination, l.hotel, l.consultant]
      .some((f) => String(f || '').toLowerCase().includes(q));
  });
}

// =============================================================================
// RENDERERS
// =============================================================================
function renderAll() {
  populateFilterDropdowns();
  updateTaskBadge();
  renderDashboard();
  renderKanban();
  renderLeadsTable();
  renderTasksBoard();
  renderQuotesLedger();
  renderSyncSettings();
}

function populateFilterDropdowns() {
  const stageSel = document.getElementById('filter-stage');
  const prevStage = stageSel.value;
  stageSel.innerHTML = '<option value="ALL">All Stages</option>' +
    STAGES.map((s) => `<option value="${s.id}">${s.emoji} ${s.id}</option>`).join('');
  stageSel.value = prevStage || 'ALL';

  const consSel = document.getElementById('filter-consultant');
  const prevCons = consSel.value;
  consSel.innerHTML = '<option value="ALL">All Consultants</option>' +
    db.consultants.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
  consSel.value = prevCons || 'ALL';
}

function updateTaskBadge() {
  const pendingCount = db.leads.reduce((cnt, l) => cnt + (l.tasks || []).filter((t) => !t.done).length, 0);
  document.getElementById('nav-task-badge').textContent = pendingCount;
}

function renderDashboard() {
  const leads = db.leads;
  const activePipeline = leads
    .filter((l) => !['Lost'].includes(l.stage))
    .reduce((s, l) => s + (Number(l.totalInr) || 0), 0);
  const booked = leads.filter((l) => ['Booked', 'Traveled'].includes(l.stage));
  const collected = leads.reduce((s, l) => s + (Number(l.paidInr) || 0), 0);
  const convRate = leads.length ? Math.round((booked.length / leads.length) * 100) : 0;

  const kpis = [
    { label: 'Total Inquiries', val: leads.length, sub: 'All sources', icon: '📥', grad: 'from-sky-500 to-indigo-500' },
    { label: 'Pipeline Value', val: formatInr(activePipeline), sub: 'Active opportunities', icon: '💼', grad: 'from-orange-500 to-pink-500' },
    { label: 'Confirmed Bookings', val: `${booked.length} (${convRate}%)`, sub: 'Booked & Traveled', icon: '✅', grad: 'from-emerald-500 to-teal-500' },
    { label: 'Payments Collected', val: formatInr(collected), sub: 'Verified INR receipts', icon: '💳', grad: 'from-purple-600 to-fuchsia-500' }
  ];

  document.getElementById('kpi-grid').innerHTML = kpis.map((k) => `
    <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-center justify-between gap-3">
      <div>
        <div class="text-xs font-bold text-slate-400 uppercase tracking-wider">${k.label}</div>
        <div class="font-display text-2xl font-bold text-slate-900 mt-1">${k.val}</div>
        <div class="text-xs text-slate-500 mt-0.5">${k.sub}</div>
      </div>
      <div class="w-12 h-12 rounded-2xl bg-gradient-to-br ${k.grad} text-white text-xl flex items-center justify-center shadow">${k.icon}</div>
    </div>
  `).join('');

  // Stage chart
  const maxStage = Math.max(1, ...STAGES.map((s) => leads.filter((l) => l.stage === s.id).length));
  document.getElementById('stage-chart').innerHTML = STAGES.map((s) => {
    const group = leads.filter((l) => l.stage === s.id);
    const pct = Math.round((group.length / maxStage) * 100);
    const val = group.reduce((sum, x) => sum + (Number(x.totalInr) || 0), 0);
    return `
      <div>
        <div class="flex justify-between text-xs font-bold text-slate-700 mb-1">
          <span>${s.emoji} ${s.id} (${group.length})</span>
          <span class="text-purple-700">${formatInr(val)}</span>
        </div>
        <div class="h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div class="h-full ${s.bar} rounded-full transition-all" style="width:${pct}%"></div>
        </div>
      </div>
    `;
  }).join('');

  // Destinations chart
  const destCounts = {};
  leads.forEach((l) => { destCounts[l.destination] = (destCounts[l.destination] || 0) + 1; });
  const topDests = Object.entries(destCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const maxD = Math.max(1, ...topDests.map((x) => x[1]));
  document.getElementById('dest-chart').innerHTML = topDests.length
    ? topDests.map(([name, cnt]) => {
        const pct = Math.round((cnt / maxD) * 100);
        return `
          <div>
            <div class="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>🌍 ${escapeHtml(name)}</span>
              <span>${cnt} lead${cnt > 1 ? 's' : ''}</span>
            </div>
            <div class="h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div class="h-full brand-gradient rounded-full" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      }).join('')
    : '<p class="text-xs text-slate-400">No destination data yet.</p>';

  // Dashboard upcoming tasks
  const pending = [];
  leads.forEach((l) => (l.tasks || []).forEach((t) => {
    if (!t.done) pending.push({ lead: l, task: t });
  }));
  pending.sort((a, b) => a.task.due.localeCompare(b.task.due));
  document.getElementById('dash-tasks-list').innerHTML = pending.length
    ? pending.slice(0, 5).map(({ lead, task }) => `
        <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
          <div class="min-w-0">
            <div class="font-bold text-slate-800 truncate">${escapeHtml(task.title)}</div>
            <div class="text-slate-500">${escapeHtml(lead.name)} · Due ${task.due}</div>
          </div>
          <button type="button" onclick="openDeal('${lead.id}')" class="px-2.5 py-1 rounded-lg bg-pink-50 text-pink-600 font-bold shrink-0 cursor-pointer">Open</button>
        </div>
      `).join('')
    : '<p class="text-xs text-slate-400">All follow-up tasks completed! 🎉</p>';

  // Team performance
  document.getElementById('team-stats-list').innerHTML = db.consultants.map((c) => {
    const owned = leads.filter((l) => l.consultant === c);
    const won = owned.filter((l) => ['Booked', 'Traveled'].includes(l.stage)).length;
    const rev = owned.reduce((s, l) => s + (Number(l.totalInr) || 0), 0);
    return `
      <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
        <div class="font-extrabold text-slate-800">👤 ${escapeHtml(c)}</div>
        <div class="flex items-center gap-3">
          <span class="text-slate-500 font-semibold">${owned.length} deals · ${won} won</span>
          <span class="font-extrabold text-purple-700">${formatInr(rev)}</span>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('last-sync-label').textContent = db.lastSync
    ? `Synced: ${db.lastSync}`
    : 'Local Storage Active';
}

function renderKanban() {
  const leads = getFilteredLeads();
  const board = document.getElementById('kanban-board');

  board.innerHTML = STAGES.map((stage) => {
    const cards = leads.filter((l) => l.stage === stage.id);
    const sum = cards.reduce((s, c) => s + (Number(c.totalInr) || 0), 0);
    return `
      <div class="kanban-col w-72 shrink-0 bg-slate-100/90 border border-slate-200 rounded-2xl p-3 flex flex-col gap-2.5 min-h-[420px]" data-stage="${stage.id}">
        <div class="flex items-center justify-between px-1">
          <div class="flex items-center gap-1.5">
            <span>${stage.emoji}</span>
            <h3 class="font-bold text-sm text-slate-800">${stage.id}</h3>
            <span class="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-white text-slate-600 shadow-xs">${cards.length}</span>
          </div>
          <span class="text-[11px] font-extrabold text-purple-700">${formatInr(sum)}</span>
        </div>

        <div class="space-y-2.5 flex-1">
          ${cards.map((c) => `
            <div draggable="true" data-deal-id="${c.id}" onclick="openDeal('${c.id}')" class="deal-card bg-white rounded-xl p-3.5 border border-slate-200 cursor-pointer space-y-2">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[10px] font-extrabold text-pink-600 bg-pink-50 px-2 py-0.5 rounded-full">${escapeHtml(c.id)}</span>
                <span class="text-[10px] font-bold text-slate-400">${escapeHtml(c.consultant)}</span>
              </div>
              <div class="font-bold text-sm text-slate-900 leading-snug">${escapeHtml(c.name)}</div>
              <div class="text-xs text-slate-600 font-medium">🌍 ${escapeHtml(c.destination)} · ${c.nights}N · ${escapeHtml(c.crew)}</div>
              <div class="flex items-center justify-between pt-1.5 border-t border-slate-100">
                <span class="text-xs font-extrabold text-purple-700">${formatInr(c.totalInr)}</span>
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">${escapeHtml(c.tier)}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');

  // Wire drag & drop
  board.querySelectorAll('.deal-card').forEach((card) => {
    card.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', card.dataset.dealId);
    });
  });

  board.querySelectorAll('.kanban-col').forEach((col) => {
    col.addEventListener('dragover', (e) => {
      e.preventDefault();
      col.classList.add('drag-over');
    });
    col.addEventListener('dragleave', () => col.classList.remove('drag-over'));
    col.addEventListener('drop', (e) => {
      e.preventDefault();
      col.classList.remove('drag-over');
      const dealId = e.dataTransfer.getData('text/plain');
      const lead = db.leads.find((l) => l.id === dealId);
      if (lead && lead.stage !== col.dataset.stage) {
        lead.stage = col.dataset.stage;
        saveDB();
        renderAll();
        showToast(`Moved ${lead.name} to ${lead.stage}`);
      }
    });
  });
}

function renderLeadsTable() {
  const leads = getFilteredLeads();
  const tbody = document.getElementById('leads-tbody');

  if (!leads.length) {
    tbody.innerHTML = '<tr><td colspan="7" class="py-10 text-center text-sm text-slate-400">No leads match your filters.</td></tr>';
    return;
  }

  tbody.innerHTML = leads.map((l) => {
    const st = STAGES.find((s) => s.id === l.stage) || STAGES[0];
    const balance = Math.max(0, (Number(l.totalInr) || 0) - (Number(l.paidInr) || 0));
    const payStatus = l.paidInr >= l.totalInr && l.totalInr > 0
      ? '<span class="text-[11px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">Paid 100%</span>'
      : l.paidInr > 0
        ? `<span class="text-[11px] font-extrabold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">Paid ${formatInr(l.paidInr)}</span>`
        : `<span class="text-[11px] font-bold text-slate-500">Due ${formatInr(balance)}</span>`;

    return `
      <tr class="hover:bg-pink-50/40 transition">
        <td class="py-3 px-4">
          <div class="font-bold text-slate-900">${escapeHtml(l.name)}</div>
          <div class="text-xs text-slate-500">${escapeHtml(l.id)} · ${escapeHtml(l.phone)}</div>
        </td>
        <td class="py-3 px-4">
          <div class="font-bold text-slate-800">${escapeHtml(l.destination)} (${l.nights}N)</div>
          <div class="text-xs text-slate-500">${escapeHtml(l.crew)} · ${l.travelers} Guests · ${escapeHtml(l.startDate || 'Flexible')}</div>
        </td>
        <td class="py-3 px-4">
          <div class="font-extrabold text-purple-700">${formatInr(l.totalInr)}</div>
          <div class="text-xs text-slate-500">${escapeHtml(l.tier)}</div>
        </td>
        <td class="py-3 px-4">
          <span class="text-xs font-extrabold px-2.5 py-1 rounded-full ${st.pill}">${st.emoji} ${st.id}</span>
        </td>
        <td class="py-3 px-4 text-xs font-bold text-slate-700">${escapeHtml(l.consultant)}</td>
        <td class="py-3 px-4">${payStatus}</td>
        <td class="py-3 px-4 text-right">
          <button type="button" onclick="openDeal('${l.id}')" class="px-3 py-1.5 rounded-lg bg-purple-50 hover:bg-purple-600 text-purple-700 hover:text-white text-xs font-extrabold cursor-pointer transition">
            Manage
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

function renderTasksBoard() {
  const allTasks = [];
  db.leads.forEach((l) => (l.tasks || []).forEach((t) => allTasks.push({ lead: l, task: t })));
  const pending = allTasks.filter((x) => !x.task.done).sort((a, b) => a.task.due.localeCompare(b.task.due));
  const done = allTasks.filter((x) => x.task.done);

  const renderGroup = (title, list, emptyMsg) => `
    <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
      <h2 class="font-display text-lg font-bold text-slate-800">${title} (${list.length})</h2>
      <div class="space-y-2">
        ${list.length ? list.map(({ lead, task }) => `
          <div class="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
            <label class="flex items-start gap-2.5 cursor-pointer flex-1">
              <input type="checkbox" ${task.done ? 'checked' : ''} onchange="toggleTask('${lead.id}', '${task.id}')" class="mt-0.5 w-4 h-4 accent-emerald-500 cursor-pointer" />
              <div>
                <div class="font-bold ${task.done ? 'line-through text-slate-400' : 'text-slate-800'}">${escapeHtml(task.title)}</div>
                <div class="text-slate-500 mt-0.5">${escapeHtml(lead.name)} · ${escapeHtml(lead.destination)} · Due ${task.due}</div>
              </div>
            </label>
            <button type="button" onclick="openDeal('${lead.id}')" class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-purple-700 font-bold cursor-pointer">View</button>
          </div>
        `).join('') : `<p class="text-xs text-slate-400">${emptyMsg}</p>`}
      </div>
    </div>
  `;

  document.getElementById('tasks-board').innerHTML =
    renderGroup('⏰ Pending Follow-Ups', pending, 'No pending tasks right now!') +
    renderGroup('✅ Completed Tasks', done, 'Completed tasks will appear here.');
}

function renderQuotesLedger() {
  const totalQuoted = db.leads.reduce((s, l) => s + (Number(l.totalInr) || 0), 0);
  const totalPaid = db.leads.reduce((s, l) => s + (Number(l.paidInr) || 0), 0);
  const balance = Math.max(0, totalQuoted - totalPaid);

  document.getElementById('quotes-summary-cards').innerHTML = [
    { label: 'Total Quoted Value', val: formatInr(totalQuoted), cls: 'text-purple-700' },
    { label: 'Payments Received', val: formatInr(totalPaid), cls: 'text-emerald-600' },
    { label: 'Balance Receivable', val: formatInr(balance), cls: 'text-orange-600' }
  ].map((c) => `
    <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
      <div class="text-xs font-bold text-slate-400 uppercase">${c.label}</div>
      <div class="font-display text-2xl font-bold ${c.cls} mt-1">${c.val}</div>
    </div>
  `).join('');

  document.getElementById('quotes-ledger-list').innerHTML = db.leads.map((l) => {
    const due = Math.max(0, (Number(l.totalInr) || 0) - (Number(l.paidInr) || 0));
    return `
      <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col justify-between gap-3">
        <div class="flex items-start justify-between gap-2">
          <div>
            <span class="text-[11px] font-extrabold text-pink-600">${escapeHtml(l.id)} · ${escapeHtml(l.tier)}</span>
            <h3 class="font-bold text-base text-slate-900">${escapeHtml(l.name)}</h3>
            <p class="text-xs text-slate-500">${escapeHtml(l.destination)} · ${l.nights}N · ${escapeHtml(l.hotel)}</p>
          </div>
          <div class="text-right">
            <div class="font-extrabold text-purple-700">${formatInr(l.totalInr)}</div>
            <div class="text-[11px] font-bold ${due === 0 ? 'text-emerald-600' : 'text-orange-600'}">
              ${due === 0 ? 'Settled ✅' : `Due: ${formatInr(due)}`}
            </div>
          </div>
        </div>
        <div class="flex gap-2 pt-2 border-t border-slate-100">
          <button type="button" onclick="openDeal('${l.id}')" class="flex-1 py-1.5 rounded-lg bg-purple-50 text-purple-700 text-xs font-extrabold cursor-pointer">Record Payment</button>
          <button type="button" onclick="copyQuoteText('${l.id}')" class="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-extrabold cursor-pointer">💬 Copy Quote</button>
        </div>
      </div>
    `;
  }).join('');
}

function renderSyncSettings() {
  document.getElementById('crm-webhook-input').value = db.webhookUrl || '';
  document.getElementById('consultants-input').value = db.consultants.join(', ');
  const badge = document.getElementById('crm-sheet-status');
  if (db.webhookUrl) {
    badge.textContent = 'Linked ✅';
    badge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700';
  } else {
    badge.textContent = 'Not Linked';
    badge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600';
  }
}

// =============================================================================
// DEAL DETAIL DRAWER & ACTIONS
// =============================================================================
window.openDeal = function (id) {
  const lead = db.leads.find((l) => l.id === id);
  if (!lead) return;
  activeDealId = id;

  document.getElementById('drawer-ref').textContent = lead.id;
  document.getElementById('drawer-source').textContent = lead.source || 'TripCraft';
  document.getElementById('drawer-name').textContent = lead.name;
  document.getElementById('drawer-contact').textContent = `${lead.phone} · ${lead.email || 'No email'}`;

  const stSel = document.getElementById('drawer-stage');
  stSel.innerHTML = STAGES.map((s) => `<option value="${s.id}">${s.emoji} ${s.id}</option>`).join('');
  stSel.value = lead.stage;

  const conSel = document.getElementById('drawer-consultant');
  conSel.innerHTML = db.consultants.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
  conSel.value = lead.consultant;

  document.getElementById('drawer-tier').value = lead.tier;
  document.getElementById('drawer-total-input').value = lead.totalInr;
  document.getElementById('drawer-paid-input').value = lead.paidInr || 0;

  document.getElementById('drawer-trip-grid').innerHTML = [
    ['Destination', lead.destination],
    ['Crew & Guests', `${lead.crew} (${lead.travelers})`],
    ['Duration', `${lead.nights} Nights`],
    ['Start Date', lead.startDate || 'Flexible'],
    ['Flight Route', lead.flightRoute || 'TBD'],
    ['Hotel', lead.hotel || 'Best-Matched']
  ].map(([k, v]) => `
    <div class="bg-white/90 rounded-xl p-2.5 border border-white">
      <div class="text-[10px] font-bold uppercase text-slate-400">${k}</div>
      <div class="font-bold text-slate-800 truncate">${escapeHtml(v)}</div>
    </div>
  `).join('');

  document.getElementById('drawer-task-due').value = new Date().toISOString().split('T')[0];
  renderDrawerLists(lead);
  document.getElementById('deal-drawer').classList.remove('hidden');
};

function renderDrawerLists(lead) {
  document.getElementById('drawer-tasks-list').innerHTML = (lead.tasks || []).length
    ? lead.tasks.map((t) => `
        <label class="flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-50 text-xs cursor-pointer">
          <span class="flex items-center gap-2">
            <input type="checkbox" ${t.done ? 'checked' : ''} onchange="toggleTask('${lead.id}', '${t.id}')" class="accent-emerald-500" />
            <span class="${t.done ? 'line-through text-slate-400' : 'font-semibold text-slate-700'}">${escapeHtml(t.title)}</span>
          </span>
          <span class="text-slate-400 font-semibold">${t.due}</span>
        </label>
      `).join('')
    : '<p class="text-xs text-slate-400">No tasks scheduled yet.</p>';

  document.getElementById('drawer-notes-list').innerHTML = (lead.notes || []).length
    ? lead.notes.map((n) => `
        <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
          <div class="text-[10px] font-bold text-slate-400 mb-0.5">${escapeHtml(n.time)}</div>
          <div class="text-slate-700 font-medium">${escapeHtml(n.text)}</div>
        </div>
      `).join('')
    : '<p class="text-xs text-slate-400">No notes logged yet.</p>';
}

window.toggleTask = function (leadId, taskId) {
  const lead = db.leads.find((l) => l.id === leadId);
  if (!lead) return;
  const task = (lead.tasks || []).find((t) => t.id === taskId);
  if (task) task.done = !task.done;
  saveDB();
  renderAll();
  if (activeDealId === leadId) renderDrawerLists(lead);
};

window.copyQuoteText = async function (id) {
  const l = db.leads.find((x) => x.id === id);
  if (!l) return;
  const due = Math.max(0, (Number(l.totalInr) || 0) - (Number(l.paidInr) || 0));
  const txt = `✈️ *TripCraft Official Quote (${l.id})*\n👤 Traveler: ${l.name}\n📍 Destination: ${l.destination} (${l.nights} Nights · ${l.crew})\n🏨 Stay: ${l.hotel}\n✨ Package Tier: ${l.tier}\n💰 Total Package: ${formatInr(l.totalInr)}\n✅ Paid: ${formatInr(l.paidInr)}\n💳 Balance Due: ${formatInr(due)}\n\n_Reply YES to confirm your holiday!_`;
  try { await navigator.clipboard.writeText(txt); } catch (_) {}
  showToast('💬 Quote copied for WhatsApp!');
};

// =============================================================================
// EXPORT / GOOGLE SHEETS PULL
// =============================================================================
function exportCsv() {
  const headers = ['ID', 'Name', 'Phone', 'Email', 'Destination', 'Crew', 'Nights', 'Travelers', 'StartDate', 'Tier', 'Hotel', 'TotalINR', 'PaidINR', 'Stage', 'Consultant'];
  const rows = db.leads.map((l) =>
    [l.id, l.name, l.phone, l.email, l.destination, l.crew, l.nights, l.travelers, l.startDate, l.tier, l.hotel, l.totalInr, l.paidInr, l.stage, l.consultant]
      .map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')
  );
  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `tripcraft-crm-leads-${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  showToast('📥 Exported CSV file!');
}

async function pullFromGoogleSheet() {
  if (!db.webhookUrl) {
    switchView('sync');
    showToast('⚠️ Add your Google Apps Script URL first in Planner Sync.');
    return;
  }
  try {
    const res = await fetch(db.webhookUrl);
    const json = await res.json();
    if (Array.isArray(json.rows)) {
      let added = 0;
      json.rows.forEach((r) => {
        if (upsertImportedLead(r)) added++;
      });
      db.lastSync = new Date().toLocaleTimeString('en-IN');
      saveDB();
      renderAll();
      showToast(`🔄 Synced! ${added} new lead(s) imported from Google Sheet.`);
    } else {
      showToast('Sheet connected, no new rows found.');
    }
  } catch (err) {
    showToast('Could not read Sheet JSON yet — make sure Apps Script includes doGet().');
  }
}

// =============================================================================
// INITIALIZE EVENT LISTENERS
// =============================================================================
function init() {
  checkUrlImport();
  renderAll();

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  document.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.jump));
  });

  ['global-search', 'filter-stage', 'filter-tier', 'filter-consultant'].forEach((id) => {
    document.getElementById(id).addEventListener('input', () => {
      renderKanban();
      renderLeadsTable();
    });
  });

  // Drawer events
  document.getElementById('close-drawer-btn').addEventListener('click', () => {
    document.getElementById('deal-drawer').classList.add('hidden');
    activeDealId = null;
  });

  ['drawer-stage', 'drawer-consultant', 'drawer-tier'].forEach((id) => {
    document.getElementById(id).addEventListener('change', () => {
      const lead = db.leads.find((l) => l.id === activeDealId);
      if (!lead) return;
      lead.stage = document.getElementById('drawer-stage').value;
      lead.consultant = document.getElementById('drawer-consultant').value;
      lead.tier = document.getElementById('drawer-tier').value;
      saveDB();
      renderAll();
      showToast('✅ Deal updated');
    });
  });

  document.getElementById('drawer-save-finance-btn').addEventListener('click', () => {
    const lead = db.leads.find((l) => l.id === activeDealId);
    if (!lead) return;
    lead.totalInr = Number(document.getElementById('drawer-total-input').value) || 0;
    lead.paidInr = Number(document.getElementById('drawer-paid-input').value) || 0;
    saveDB();
    renderAll();
    showToast('💳 Quote & payment updated');
  });

  document.getElementById('drawer-wa-quote-btn').addEventListener('click', () => copyQuoteText(activeDealId));

  document.getElementById('drawer-delete-btn').addEventListener('click', () => {
    if (!activeDealId) return;
    db.leads = db.leads.filter((l) => l.id !== activeDealId);
    saveDB();
    document.getElementById('deal-drawer').classList.add('hidden');
    activeDealId = null;
    renderAll();
    showToast('🗑️ Lead deleted');
  });

  document.getElementById('drawer-task-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const lead = db.leads.find((l) => l.id === activeDealId);
    if (!lead) return;
    const title = document.getElementById('drawer-task-title').value.trim();
    const due = document.getElementById('drawer-task-due').value;
    if (!title || !due) return;
    lead.tasks = lead.tasks || [];
    lead.tasks.unshift({ id: 't-' + Date.now(), title, due, done: false });
    document.getElementById('drawer-task-title').value = '';
    saveDB();
    renderAll();
    renderDrawerLists(lead);
    showToast('⏰ Follow-up task scheduled');
  });

  document.getElementById('drawer-note-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const lead = db.leads.find((l) => l.id === activeDealId);
    if (!lead) return;
    const text = document.getElementById('drawer-note-input').value.trim();
    if (!text) return;
    lead.notes = lead.notes || [];
    lead.notes.unshift({ time: new Date().toLocaleString('en-IN'), text });
    document.getElementById('drawer-note-input').value = '';
    saveDB();
    renderDrawerLists(lead);
    showToast('📝 Note logged');
  });

  // New Lead modal
  document.getElementById('open-new-lead-btn').addEventListener('click', () => {
    document.getElementById('new-lead-modal').classList.remove('hidden');
  });
  document.getElementById('close-new-lead-btn').addEventListener('click', () => {
    document.getElementById('new-lead-modal').classList.add('hidden');
  });
  document.getElementById('new-lead-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const today = new Date().toISOString().split('T')[0];
    const lead = {
      id: 'TC-' + Math.floor(100000 + Math.random() * 900000),
      name: document.getElementById('nl-name').value.trim(),
      phone: document.getElementById('nl-phone').value.trim(),
      email: document.getElementById('nl-email').value.trim(),
      destination: document.getElementById('nl-dest').value,
      crew: document.getElementById('nl-crew').value,
      tier: document.getElementById('nl-tier').value,
      nights: Number(document.getElementById('nl-nights').value) || 5,
      travelers: Number(document.getElementById('nl-travelers').value) || 2,
      totalInr: Number(document.getElementById('nl-total').value) || 65000,
      paidInr: 0,
      startDate: document.getElementById('nl-date').value,
      packageType: 'Manual Entry',
      chargeMode: 'Full Amount',
      hotel: 'To be confirmed',
      flightRoute: 'TBD',
      stage: 'New Inquiry',
      consultant: db.consultants[0] || 'Afzal',
      source: 'Manual CRM',
      createdAt: today,
      notes: document.getElementById('nl-notes').value.trim()
        ? [{ time: today, text: document.getElementById('nl-notes').value.trim() }]
        : [],
      tasks: [{ id: 't-' + Date.now(), title: 'Initial discovery call', due: today, done: false }]
    };
    db.leads.unshift(lead);
    saveDB();
    document.getElementById('new-lead-form').reset();
    document.getElementById('new-lead-modal').classList.add('hidden');
    renderAll();
    showToast(`✅ Added ${lead.name} to CRM!`);
  });

  // Top bar & Sync view buttons
  document.getElementById('export-csv-btn').addEventListener('click', exportCsv);
  document.getElementById('sync-sheets-now-btn').addEventListener('click', pullFromGoogleSheet);
  document.getElementById('pull-sheets-btn').addEventListener('click', pullFromGoogleSheet);

  document.getElementById('save-crm-webhook-btn').addEventListener('click', () => {
    db.webhookUrl = document.getElementById('crm-webhook-input').value.trim();
    saveDB();
    renderSyncSettings();
    showToast('🔗 Webhook URL saved!');
  });

  document.getElementById('export-json-btn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `tripcraft-crm-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    showToast('💾 Backup downloaded!');
  });

  document.getElementById('import-json-input').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (Array.isArray(parsed.leads)) {
          saveDB(parsed);
          renderAll();
          showToast('📂 CRM backup restored!');
        }
      } catch (_) {
        showToast('❌ Invalid JSON backup file.');
      }
    };
    reader.readAsText(file);
  });

  document.getElementById('reset-demo-btn').addEventListener('click', () => {
    saveDB(getDefaultData());
    renderAll();
    showToast('✨ Sample travel leads loaded!');
  });

  document.getElementById('save-consultants-btn').addEventListener('click', () => {
    const list = document.getElementById('consultants-input').value
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (list.length) {
      db.consultants = list;
      saveDB();
      renderAll();
      showToast('👥 Team updated!');
    }
  });
}

init();
