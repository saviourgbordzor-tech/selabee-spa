/* ============================================================
   SELABEE SPA — Interactions & Package Builder
   ============================================================ */

'use strict';

/* ---------- Service catalogue ---------- */
const SERVICES = [
  {
    id: 'aromatherapy',
    name: 'Signature Aromatherapy Full-Body Massage',
    category: 'massage',
    categoryLabel: 'Massage & Body',
    duration: 60,
    price: 260,
    icon: '💆',
    desc: 'A deeply restorative full-body ritual using warm botanical oils to melt away tension and restore inner balance.'
  },
  {
    id: 'deep-tissue',
    name: 'Deep Tissue & Hot Stone Therapy',
    category: 'massage',
    categoryLabel: 'Massage & Body',
    duration: 75,
    price: 330,
    icon: '🪨',
    desc: 'Targeted deep tissue work paired with volcanic hot stones to release chronic tightness and renew circulation.'
  },
  {
    id: 'glow-facial',
    name: 'Brightening & Hydrating Glow Facial',
    category: 'facial',
    categoryLabel: 'Facials & Skincare',
    duration: 60,
    price: 230,
    icon: '✨',
    desc: 'A clinical-grade brightening treatment that deeply hydrates, evens tone and reveals a luminous complexion.'
  },
  {
    id: 'detox-scrub',
    name: 'Detox Body Scrub & Steam Polish',
    category: 'massage',
    categoryLabel: 'Massage & Body',
    duration: 60,
    price: 290,
    icon: '🌿',
    desc: 'An invigorating exfoliation followed by a steam polish that leaves skin silky, refreshed and radiant.'
  },
  {
    id: 'acrylic-nails',
    name: 'Luxury Acrylic Nail Extensions & Gel Art',
    category: 'nails',
    categoryLabel: 'Luxury Nail Bar',
    duration: 90,
    price: 180,
    icon: '💅',
    desc: 'Bespoke acrylic extensions sculpted to perfection with flawless gel art and a long-lasting glossy finish.'
  },
  {
    id: 'spa-pedicure',
    name: 'Deluxe Spa Pedicure & Paraffin Foot Therapy',
    category: 'nails',
    categoryLabel: 'Luxury Nail Bar',
    duration: 60,
    price: 160,
    icon: '🦶',
    desc: 'An indulgent foot ritual with soaking, precise cuticle care and soothing paraffin therapy for soft, renewed feet.'
  },
  {
    id: 'lashes-brows',
    name: 'Classic Lash Extensions & Brow Sculpt',
    category: 'lashes',
    categoryLabel: 'Waxing & Lashes',
    duration: 90,
    price: 200,
    icon: '👁️',
    desc: 'Natural-looking classic lash extensions paired with a precise brow sculpt to beautifully frame your face.'
  },
  {
    id: 'waxing',
    name: 'Full Body / Bikini Smooth Waxing Session',
    category: 'lashes',
    categoryLabel: 'Waxing & Lashes',
    duration: 45,
    price: 140,
    icon: '🕯️',
    desc: 'Smooth, confident skin with gentle, hygienic full-body or bikini waxing tailored entirely to your comfort.'
  }
];

const WHATSAPP_NUMBER = '233248478499';
const selectedIds = new Set();
let activeFilter = 'all';

/* ---------- DOM references ---------- */
const servicesGrid = document.getElementById('servicesGrid');
const filterTabs = document.getElementById('filterTabs');
const selectedList = document.getElementById('selectedList');
const itemCount = document.getElementById('itemCount');
const totalPriceEl = document.getElementById('totalPrice');
const totalDurationEl = document.getElementById('totalDuration');
const clearBtn = document.getElementById('clearBtn');
const bookingForm = document.getElementById('bookingForm');
const clientName = document.getElementById('clientName');
const preferredDate = document.getElementById('preferredDate');
const preferredTime = document.getElementById('preferredTime');

/* ---------- Helpers ---------- */
function getService(id) {
  return SERVICES.find(function (service) { return service.id === id; });
}

function formatDuration(minutes) {
  if (!minutes) return '0 mins';
  if (minutes < 60) return minutes + ' mins';
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  const hourText = hours + (hours === 1 ? ' hr' : ' hrs');
  return remainder ? hourText + ' ' + remainder + ' mins' : hourText;
}

function formatDate(value) {
  if (!value) return '';
  const parts = value.split('-').map(Number);
  if (parts.length !== 3) return value;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  }).format(date);
}

/* ---------- Render service cards ---------- */
function renderServices() {
  servicesGrid.innerHTML = '';

  SERVICES.forEach(function (service, index) {
    const card = document.createElement('article');
    card.className = 'service-card';
    card.dataset.category = service.category;
    card.dataset.id = service.id;
    card.style.animationDelay = (index % 4) * 0.06 + 's';

    if (activeFilter !== 'all' && service.category !== activeFilter) {
      card.classList.add('hidden');
    }
    if (selectedIds.has(service.id)) card.classList.add('selected');

    const isSelected = selectedIds.has(service.id);

    card.innerHTML =
      '<div class="service-top">' +
        '<span class="service-icon" aria-hidden="true">' + service.icon + '</span>' +
        '<span class="service-cat">' + service.categoryLabel + '</span>' +
      '</div>' +
      '<h3>' + service.name + '</h3>' +
      '<p class="service-desc">' + service.desc + '</p>' +
      '<div class="service-meta"><span>◷ ' + formatDuration(service.duration) + '</span><span class="dot"></span><span>Private suite</span></div>' +
      '<div class="service-bottom">' +
        '<span class="price">GHS ' + service.price + '</span>' +
        '<button type="button" class="add-btn" data-id="' + service.id + '" aria-pressed="' + isSelected + '">' +
          (isSelected ? '✓ Added' : '+ Add to My Session') +
        '</button>' +
      '</div>';

    servicesGrid.appendChild(card);
  });

  servicesGrid.querySelectorAll('.add-btn').forEach(function (button) {
    button.addEventListener('click', function () {
      toggleService(button.dataset.id);
    });
  });
}

/* ---------- Selection / builder ---------- */
function toggleService(id) {
  if (selectedIds.has(id)) {
    selectedIds.delete(id);
  } else {
    selectedIds.add(id);
  }
  renderServices();
  updateBuilder();
}

function updateBuilder() {
  const chosen = Array.from(selectedIds).map(getService).filter(Boolean);
  const total = chosen.reduce(function (sum, service) { return sum + service.price; }, 0);
  const duration = chosen.reduce(function (sum, service) { return sum + service.duration; }, 0);

  totalPriceEl.textContent = 'GHS ' + total.toLocaleString('en-GH');
  totalDurationEl.textContent = formatDuration(duration);
  itemCount.textContent = chosen.length + (chosen.length === 1 ? ' service' : ' services');
  clearBtn.hidden = chosen.length === 0;

  selectedList.innerHTML = '';

  if (!chosen.length) {
    selectedList.innerHTML =
      '<div class="empty-state">' +
        '<span class="empty-icon">✧</span>' +
        '<strong>Your session is waiting</strong>' +
        '<p>Add treatments from the menu to see your total and duration update instantly.</p>' +
        '<a href="#menu" class="link-arrow">Browse treatments <span>→</span></a>' +
      '</div>';
    return;
  }

  chosen.forEach(function (service) {
    const item = document.createElement('div');
    item.className = 'selected-item';
    item.innerHTML =
      '<span class="si-icon" aria-hidden="true">' + service.icon + '</span>' +
      '<span class="si-info"><strong>' + service.name + '</strong><small>' + formatDuration(service.duration) + '</small></span>' +
      '<span class="si-price">GHS ' + service.price + '</span>' +
      '<button type="button" class="remove-btn" data-id="' + service.id + '" aria-label="Remove ' + service.name + '">×</button>';
    selectedList.appendChild(item);
  });

  selectedList.querySelectorAll('.remove-btn').forEach(function (button) {
    button.addEventListener('click', function () {
      toggleService(button.dataset.id);
    });
  });
}

/* ---------- Filter tabs ---------- */
function setFilter(filter) {
  activeFilter = filter;

  filterTabs.querySelectorAll('.tab').forEach(function (tab) {
    const isActive = tab.dataset.filter === filter;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });

  servicesGrid.querySelectorAll('.service-card').forEach(function (card) {
    const visible = filter === 'all' || card.dataset.category === filter;
    card.classList.toggle('hidden', !visible);
    if (visible) {
      card.style.animation = 'none';
      void card.offsetWidth;
      card.style.animation = '';
    }
  });
}

filterTabs.addEventListener('click', function (event) {
  const tab = event.target.closest('.tab');
  if (tab) setFilter(tab.dataset.filter);
});

document.querySelectorAll('a[data-filter]').forEach(function (link) {
  link.addEventListener('click', function () {
    setFilter(link.dataset.filter);
    closeNav();
  });
});

/* ---------- Booking form ---------- */
bookingForm.addEventListener('submit', function (event) {
  event.preventDefault();

  let valid = true;
  [clientName, preferredDate, preferredTime].forEach(function (field) {
    const ok = field.value.trim() !== '';
    field.classList.toggle('invalid', !ok);
    if (!ok) valid = false;
  });

  if (!selectedIds.size) {
    valid = false;
    totalPriceEl.animate(
      [{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }],
      { duration: 320 }
    );
  }

  if (!valid) {
    document.getElementById('builder').scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  const chosen = Array.from(selectedIds).map(getService).filter(Boolean);
  const total = chosen.reduce(function (sum, service) { return sum + service.price; }, 0);
  const duration = chosen.reduce(function (sum, service) { return sum + service.duration; }, 0);

  const lines = [];
  lines.push('*SELABEE SPA — SESSION REQUEST* ✨');
  lines.push('');
  lines.push('Hello Selabee Spa, I would love to confirm my custom session:');
  lines.push('');
  chosen.forEach(function (service, index) {
    lines.push((index + 1) + '. ' + service.name + ' — GHS ' + service.price + ' (' + formatDuration(service.duration) + ')');
  });
  lines.push('');
  lines.push('*Estimated Total: GHS ' + total.toLocaleString('en-GH') + '*');
  lines.push('*Total Session Time: ' + formatDuration(duration) + '*');
  lines.push('');
  lines.push('*My Details*');
  lines.push('Name: ' + clientName.value.trim());
  lines.push('Preferred Date: ' + formatDate(preferredDate.value));
  lines.push('Preferred Time: ' + preferredTime.value);
  lines.push('');
  lines.push('Please confirm availability. Thank you! 🌿');

  const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
  window.open(url, '_blank', 'noopener,noreferrer');
});

[clientName, preferredDate, preferredTime].forEach(function (field) {
  field.addEventListener('input', function () { field.classList.remove('invalid'); });
  field.addEventListener('change', function () { field.classList.remove('invalid'); });
});

clearBtn.addEventListener('click', function () {
  selectedIds.clear();
  renderServices();
  updateBuilder();
});

/* ---------- Mobile navigation ---------- */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

function closeNav() {
  navLinks.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
}

navToggle.addEventListener('click', function () {
  const open = !navLinks.classList.contains('open');
  navLinks.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
});

navLinks.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', closeNav);
});

/* ---------- Sticky navbar shadow ---------- */
const navbar = document.getElementById('navbar');
function handleScroll() {
  navbar.classList.toggle('scrolled', window.scrollY > 12);
}
window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

/* ---------- Scroll reveal ---------- */
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealElements.forEach(function (el) { observer.observe(el); });
} else {
  revealElements.forEach(function (el) { el.classList.add('visible'); });
}

/* ---------- Init ---------- */
const today = new Date();
const offset = today.getTimezoneOffset();
const localToday = new Date(today.getTime() - offset * 60000).toISOString().split('T')[0];
preferredDate.min = localToday;

document.getElementById('year').textContent = new Date().getFullYear();

renderServices();
updateBuilder();
