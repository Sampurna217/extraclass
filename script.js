// BeastHub Interactive Controller

const ZONES = {
  iron: {
    title: 'THE IRON PIT',
    metric: '8,500 SQ FT',
    desc: 'Fourteen competition-spec power racks with deadlift platforms, chalk stations at every bay, specialty bars (trap, safety squat, Swiss), and 12,000+ lbs of calibrated steel.',
    specs: ['14 Power Racks', 'Calibrated Kilogram Plates', 'Dumbbells 5–160 lb', 'Chalk Permitted'],
  },
  turf: {
    title: 'PREDATOR TURF',
    metric: '50M SPRINT LANE',
    desc: 'High-density shock-absorbent sprint turf equipped with torque sleds, prowlers, farmer carry handles, plyo boxes, Concept2 Rowers, SkiErgs, and Rogue Echo bikes.',
    specs: ['50m Dual Lanes', 'Torque Tank Sleds', 'Concept2 & SkiErgs', 'Kettlebells up to 48 kg'],
  },
  combat: {
    title: 'COMBAT CAGE',
    metric: '3,200 SQ FT',
    desc: 'Heavy leather punching bags, hanging aqua bags, padded grappling mats, and rotational cable towers built for explosive power, footwork, and grit.',
    specs: ['16 Heavy Bags', 'Shock-Lock Matting', 'Rotational Cable Pulleys', 'Timer Wall Sync'],
  },
  recovery: {
    title: 'RECOVERY LAB',
    metric: 'CONTRAST SUITE',
    desc: 'Rebuild between heavy training blocks with 190°F cedar infrared saunas, 39°F dual cold plunges, Normatec compression boots, and guided mobility bays.',
    specs: ['Infrared Sauna 190°F', 'Cold Plunge 39°F', 'Compression Boots', 'Percussion Therapy'],
  },
};

const SCHEDULE = {
  mon: [
    { id: 'mon-1', time: '06:00 AM', name: 'IRON PIT POWER', category: 'strength', duration: '60 MIN', coach: 'Marcus Vance', spots: 4 },
    { id: 'mon-2', time: '09:30 AM', name: 'PREDATOR METCON', category: 'metcon', duration: '45 MIN', coach: 'Kira Reyes', spots: 6 },
    { id: 'mon-3', time: '05:30 PM', name: 'APEX PHYSIQUE: UPPER', category: 'strength', duration: '55 MIN', coach: 'Marcus Vance', spots: 3 },
    { id: 'mon-4', time: '07:00 PM', name: 'STRIKE & REBUILD', category: 'combat', duration: '50 MIN', coach: 'Darius Knox', spots: 7 },
  ],
  tue: [
    { id: 'tue-1', time: '06:00 AM', name: 'PREDATOR METCON', category: 'metcon', duration: '45 MIN', coach: 'Kira Reyes', spots: 5 },
    { id: 'tue-2', time: '12:00 PM', name: 'BARBELL VELOCITY LAB', category: 'strength', duration: '50 MIN', coach: 'Marcus Vance', spots: 6 },
    { id: 'tue-3', time: '06:00 PM', name: 'STRIKE & REBUILD', category: 'combat', duration: '50 MIN', coach: 'Darius Knox', spots: 4 },
    { id: 'tue-4', time: '07:15 PM', name: 'APEX PHYSIQUE: LOWER', category: 'strength', duration: '55 MIN', coach: 'Marcus Vance', spots: 5 },
  ],
  wed: [
    { id: 'wed-1', time: '06:30 AM', name: 'IRON PIT POWER', category: 'strength', duration: '60 MIN', coach: 'Marcus Vance', spots: 3 },
    { id: 'wed-2', time: '05:00 PM', name: 'TURF SLED ENGINE', category: 'metcon', duration: '45 MIN', coach: 'Kira Reyes', spots: 8 },
    { id: 'wed-3', time: '06:30 PM', name: 'HEAVY BAG CONDITIONING', category: 'combat', duration: '50 MIN', coach: 'Darius Knox', spots: 5 },
  ],
  thu: [
    { id: 'thu-1', time: '06:00 AM', name: 'PREDATOR METCON', category: 'metcon', duration: '45 MIN', coach: 'Kira Reyes', spots: 4 },
    { id: 'thu-2', time: '05:30 PM', name: 'DEADLIFT & POSTERIOR', category: 'strength', duration: '60 MIN', coach: 'Marcus Vance', spots: 2 },
    { id: 'thu-3', time: '07:00 PM', name: 'STRIKE & REBUILD', category: 'combat', duration: '50 MIN', coach: 'Darius Knox', spots: 6 },
  ],
  fri: [
    { id: 'fri-1', time: '06:00 AM', name: 'APEX PHYSIQUE: FULL', category: 'strength', duration: '55 MIN', coach: 'Marcus Vance', spots: 5 },
    { id: 'fri-2', time: '12:15 PM', name: 'REDLINE ENGINE 45', category: 'metcon', duration: '45 MIN', coach: 'Kira Reyes', spots: 7 },
    { id: 'fri-3', time: '05:30 PM', name: 'FRIDAY NIGHT IRON', category: 'strength', duration: '60 MIN', coach: 'Marcus Vance', spots: 3 },
  ],
  sat: [
    { id: 'sat-1', time: '08:00 AM', name: 'BEAST TEAM THROWDOWN', category: 'metcon', duration: '60 MIN', coach: 'Kira Reyes', spots: 4 },
    { id: 'sat-2', time: '09:30 AM', name: 'COMBAT & MOBILITY FLOW', category: 'combat', duration: '55 MIN', coach: 'Darius Knox', spots: 9 },
    { id: 'sat-3', time: '11:00 AM', name: 'OPEN BARBELL CLINIC', category: 'strength', duration: '60 MIN', coach: 'Marcus Vance', spots: 6 },
  ],
};

// State
let activeDay = 'mon';
let activeFilter = 'all';
const reservedSessions = new Set();

// DOM Elements
const menuToggle = document.getElementById('menuToggle');
const mobileDrawer = document.getElementById('mobileDrawer');
const zoneTabs = document.querySelectorAll('.zone-tab');
const zoneTitle = document.getElementById('zoneTitle');
const zoneMetric = document.getElementById('zoneMetric');
const zoneDesc = document.getElementById('zoneDesc');
const zoneSpecs = document.getElementById('zoneSpecs');

const dayBtns = document.querySelectorAll('.day-btn');
const filterPills = document.querySelectorAll('.filter-pill');
const scheduleList = document.getElementById('scheduleList');

const liftWeightInput = document.getElementById('liftWeight');
const liftRepsInput = document.getElementById('liftReps');
const rmOutput = document.getElementById('rmOutput');
const rm90 = document.getElementById('rm90');
const rm80 = document.getElementById('rm80');
const rm70 = document.getElementById('rm70');

const billingBtns = document.querySelectorAll('.billing-btn');
const priceAmounts = document.querySelectorAll('.plan-price .amount');

const passModal = document.getElementById('passModal');
const closeModalBtn = document.getElementById('closeModal');
const doneModalBtn = document.getElementById('doneModal');
const openModalBtns = document.querySelectorAll('.open-pass-modal');
const passForm = document.getElementById('passForm');
const memberPlanSelect = document.getElementById('memberPlan');
const modalFormWrap = document.getElementById('modalFormWrap');
const modalSuccessWrap = document.getElementById('modalSuccessWrap');
const successMessage = document.getElementById('successMessage');
const passCodeEl = document.getElementById('passCode');
const passPlanDisplay = document.getElementById('passPlanDisplay');
const toast = document.getElementById('toast');

let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// Mobile Menu Toggle
menuToggle?.addEventListener('click', () => {
  const isOpen = mobileDrawer.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
});

document.querySelectorAll('.drawer-link, .drawer-cta').forEach((el) => {
  el.addEventListener('click', () => {
    mobileDrawer.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.setAttribute('aria-hidden', 'true');
  });
});

// Facility Zone Tabs
zoneTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const key = tab.dataset.zone;
    const data = ZONES[key];
    if (!data) return;

    zoneTabs.forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');

    zoneTitle.textContent = data.title;
    zoneMetric.textContent = data.metric;
    zoneDesc.textContent = data.desc;
    zoneSpecs.innerHTML = data.specs.map((spec) => `<span>${spec}</span>`).join('');
  });
});

// Schedule Renderer
function renderSchedule() {
  const classes = (SCHEDULE[activeDay] || []).filter(
    (item) => activeFilter === 'all' || item.category === activeFilter
  );

  if (classes.length === 0) {
    scheduleList.innerHTML = `
      <div class="schedule-row" style="grid-template-columns: 1fr; text-align: center; color: var(--text-muted);">
        No ${activeFilter} classes scheduled on this day. Switch discipline or pick another day.
      </div>
    `;
    return;
  }

  scheduleList.innerHTML = classes
    .map((item) => {
      const isReserved = reservedSessions.has(item.id);
      const spotsLeft = Math.max(0, item.spots - (isReserved ? 1 : 0));
      return `
        <div class="schedule-row">
          <div class="class-time">${item.time}</div>
          <div class="class-title">
            <strong>${item.name}</strong>
            <span>${item.category.toUpperCase()} &bull; ${item.duration}</span>
          </div>
          <div class="class-coach">Coach ${item.coach}</div>
          <div class="class-spots">${spotsLeft} spots left</div>
          <button class="reserve-btn ${isReserved ? 'reserved' : ''}" data-session-id="${item.id}" data-session-name="${item.name}">
            ${isReserved ? 'Spot Locked ✓' : 'Reserve Spot'}
          </button>
        </div>
      `;
    })
    .join('');

  scheduleList.querySelectorAll('.reserve-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.sessionId;
      const name = btn.dataset.sessionName;
      if (reservedSessions.has(id)) {
        reservedSessions.delete(id);
        showToast(`Released spot for ${name}`);
      } else {
        reservedSessions.add(id);
        showToast(`Spot locked for ${name} — Let the beast out!`);
      }
      renderSchedule();
    });
  });
}

dayBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    activeDay = btn.dataset.day;
    dayBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderSchedule();
  });
});

filterPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    activeFilter = pill.dataset.filter;
    filterPills.forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    renderSchedule();
  });
});

// 1RM Epley Estimator
function update1RM() {
  const weight = parseFloat(liftWeightInput.value) || 0;
  const reps = Math.min(12, Math.max(1, parseInt(liftRepsInput.value, 10) || 1));
  const est = reps === 1 ? weight : weight * (1 + reps / 30);
  const rounded = Math.round(est);

  rmOutput.textContent = `${rounded} LBS`;
  rm90.textContent = `${Math.round(rounded * 0.9)} lbs`;
  rm80.textContent = `${Math.round(rounded * 0.8)} lbs`;
  rm70.textContent = `${Math.round(rounded * 0.7)} lbs`;
}

liftWeightInput?.addEventListener('input', update1RM);
liftRepsInput?.addEventListener('input', update1RM);

// Billing Toggle
billingBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.billing;
    billingBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    priceAmounts.forEach((el) => {
      el.textContent = mode === 'annual' ? el.dataset.annual : el.dataset.monthly;
    });
  });
});

// Modal Controls
function openPassModal(selectedPlan = '7-Day Free Trial') {
  modalFormWrap.hidden = false;
  modalSuccessWrap.hidden = true;
  if (memberPlanSelect && selectedPlan) {
    const match = Array.from(memberPlanSelect.options).find((o) => o.value === selectedPlan);
    if (match) memberPlanSelect.value = selectedPlan;
  }
  passModal.classList.add('open');
  passModal.setAttribute('aria-hidden', 'false');
  document.getElementById('memberName')?.focus();
}

function closePassModal() {
  passModal.classList.remove('open');
  passModal.setAttribute('aria-hidden', 'true');
}

openModalBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    openPassModal(btn.dataset.plan);
  });
});

closeModalBtn?.addEventListener('click', closePassModal);
doneModalBtn?.addEventListener('click', closePassModal);
passModal?.addEventListener('click', (e) => {
  if (e.target === passModal) closePassModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && passModal.classList.contains('open')) closePassModal();
});

passForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('memberName').value.trim();
  const plan = memberPlanSelect.value;
  const randomCode = Math.floor(1000 + Math.random() * 9000);

  successMessage.textContent = `${name}, your BeastHub pass is active. Show this code at the front desk.`;
  passCodeEl.textContent = `BH-${randomCode}-OUT`;
  passPlanDisplay.textContent = plan;

  modalFormWrap.hidden = true;
  modalSuccessWrap.hidden = false;
  passForm.reset();
});

// Initialize
renderSchedule();
update1RM();
