let map;
let directionsService;
let directionsRenderers = [];
let userMarker;
let dangerZoneCircles = [];
let pendingReportMarker = null;
let currentMode = 'live';

let currentPage = 1;
const ITEMS_PER_PAGE = 4;
let currentFilter = 'all';
let viewMode = 'preview'; 

let INCIDENTS = [
  {
    id: 1, lat: 32.5093, lng: -92.1193, level: 'danger',
    type: 'theft', title: 'Vehicle Break-ins',
    location: 'Downtown Monroe — DeSiard St',
    description: 'Multiple vehicles broken into near downtown shops over the past 3 nights.',
    time: '15 minutes ago', radius: 400,
    verified: true, reportCount: 7, area: 'Monroe'
  },
  {
    id: 2, lat: 32.5302, lng: -92.0935, level: 'warn',
    type: 'lighting', title: 'Streetlights Out',
    location: 'Forsythe Park area',
    description: 'Several streetlights out along the park perimeter. Walk in groups after dark.',
    time: '1 hour ago', radius: 300,
    verified: true, reportCount: 4, area: 'Monroe'
  },
  {
    id: 3, lat: 32.4898, lng: -92.1426, level: 'danger',
    type: 'suspicious', title: 'Suspicious Vehicle',
    location: 'South Monroe — Winnsboro Rd',
    description: 'Unmarked white van seen circling residential blocks repeatedly.',
    time: '2 hours ago', radius: 350,
    verified: false, reportCount: 2, area: 'South Monroe'
  },
  {
    id: 4, lat: 32.5410, lng: -92.1352, level: 'warn',
    type: 'vandalism', title: 'Mailbox Vandalism',
    location: 'North Monroe — Bon Aire Dr',
    description: 'Several mailboxes damaged overnight. Police aware.',
    time: '4 hours ago', radius: 280,
    verified: true, reportCount: 5, area: 'North Monroe'
  },
  {
    id: 5, lat: 32.5182, lng: -92.1487, level: 'danger',
    type: 'theft', title: 'Package Theft Wave',
    location: 'West Monroe — Cypress St',
    description: 'Porch package theft reported by 6 households this week.',
    time: '5 hours ago', radius: 380,
    verified: true, reportCount: 6, area: 'West Monroe'
  },
  {
    id: 6, lat: 32.5165, lng: -92.1568, level: 'warn',
    type: 'suspicious', title: 'Loitering Reported',
    location: 'West Monroe — Trenton St',
    description: 'Group of individuals loitering near businesses after closing hours.',
    time: '6 hours ago', radius: 250,
    verified: false, reportCount: 1, area: 'West Monroe'
  },
  {
    id: 7, lat: 32.5234, lng: -92.1612, level: 'safe',
    type: 'other', title: 'Community Patrol Active',
    location: 'West Monroe — Kiroli Park',
    description: 'Volunteer neighborhood watch patrolling park area. Reports all clear.',
    time: '7 hours ago', radius: 320,
    verified: true, reportCount: 3, area: 'West Monroe'
  },
  // NORTH MONROE
  {
    id: 8, lat: 32.5588, lng: -92.0871, level: 'warn',
    type: 'lighting', title: 'Poor Visibility Area',
    location: 'North Monroe — Sterlington Rd',
    description: 'Construction has reduced lighting along this stretch. Use caution.',
    time: '8 hours ago', radius: 290,
    verified: true, reportCount: 4, area: 'North Monroe'
  },
  {
    id: 9, lat: 32.5642, lng: -92.0998, level: 'danger',
    type: 'assault', title: 'Reported Assault',
    location: 'North Monroe — Louisville Ave',
    description: 'Late-night incident reported. Police investigating. Avoid area after dark.',
    time: '10 hours ago', radius: 400,
    verified: true, reportCount: 8, area: 'North Monroe'
  },
  {
    id: 10, lat: 32.5475, lng: -92.0810, level: 'warn',
    type: 'suspicious', title: 'Unfamiliar Vehicles',
    location: 'North Monroe — Tower Dr',
    description: 'Residents report two unfamiliar vehicles parked overnight.',
    time: '12 hours ago', radius: 260,
    verified: false, reportCount: 2, area: 'North Monroe'
  },
  // SOUTH MONROE
  {
    id: 11, lat: 32.4795, lng: -92.1245, level: 'danger',
    type: 'theft', title: 'Bike Thefts',
    location: 'South Monroe — Renwick St',
    description: 'Multiple bicycles stolen from yards and porches this week.',
    time: '14 hours ago', radius: 340,
    verified: true, reportCount: 5, area: 'South Monroe'
  },
  {
    id: 12, lat: 32.4720, lng: -92.1108, level: 'warn',
    type: 'vandalism', title: 'Graffiti Reports',
    location: 'South Monroe — Jackson St',
    description: 'New graffiti on businesses and signage. City notified.',
    time: '16 hours ago', radius: 270,
    verified: true, reportCount: 3, area: 'South Monroe'
  },
  {
    id: 13, lat: 32.4855, lng: -92.1320, level: 'safe',
    type: 'other', title: 'Block Party Success',
    location: 'South Monroe — Park Ave',
    description: 'Community block party held safely. Strong neighborhood turnout.',
    time: '1 day ago', radius: 200,
    verified: true, reportCount: 1, area: 'South Monroe'
  },
  {
    id: 14, lat: 32.5025, lng: -92.1195, level: 'warn',
    type: 'lighting', title: 'Broken Streetlight',
    location: 'Monroe — Civic Center Blvd',
    description: 'Single streetlight out near intersection. Reported to city.',
    time: '1 day ago', radius: 220,
    verified: false, reportCount: 1, area: 'Monroe'
  },
  {
    id: 15, lat: 32.5210, lng: -92.1540, level: 'danger',
    type: 'theft', title: 'Storage Unit Break-in',
    location: 'West Monroe — Thomas Rd',
    description: 'Multiple storage units broken into. Owners reviewing security footage.',
    time: '1 day ago', radius: 360,
    verified: true, reportCount: 4, area: 'West Monroe'
  },
  {
    id: 16, lat: 32.5395, lng: -92.1085, level: 'warn',
    type: 'suspicious', title: 'Door-to-Door Scam',
    location: 'North Monroe — Lamy Lane',
    description: 'Reports of fake utility workers asking to enter homes. Always verify ID.',
    time: '2 days ago', radius: 320,
    verified: true, reportCount: 6, area: 'North Monroe'
  }
];

// === INITIALIZE MAP ===
function initMap() {
  // Centered on Monroe, Louisiana
  const monroeCenter = { lat: 32.5093, lng: -92.1193 };

  map = new google.maps.Map(document.getElementById("map"), {
    center: monroeCenter,
    zoom: 12,
    styles: [
      { featureType: "poi", stylers: [{ visibility: "simplified" }] }
    ]
  });

  directionsService = new google.maps.DirectionsService();

  renderIncidentsOnMap();
  renderIncidentList();

  const startInput = document.getElementById('start-input');
  const endInput = document.getElementById('end-input');
  if (startInput) {
    new google.maps.places.Autocomplete(startInput, {
      bounds: new google.maps.LatLngBounds(
        { lat: 32.45, lng: -92.20 },
        { lat: 32.60, lng: -92.05 }
      )
    });
  }
  if (endInput) {
    new google.maps.places.Autocomplete(endInput, {
      bounds: new google.maps.LatLngBounds(
        { lat: 32.45, lng: -92.20 },
        { lat: 32.60, lng: -92.05 }
      )
    });
  }

  map.addListener('click', (e) => {
    if (currentMode === 'live') {
      placePendingReportMarker(e.latLng);
    }
  });

  showMapHint();
}

// === RENDER INCIDENTS ON MAP ===
function renderIncidentsOnMap() {
  dangerZoneCircles.forEach(c => c.setMap(null));
  dangerZoneCircles = [];

  INCIDENTS.forEach(incident => {
    const color = incident.level === 'danger' ? '#ef4444'
                : incident.level === 'warn' ? '#f97316'
                : '#10b981';

    const circle = new google.maps.Circle({
      strokeColor: color, strokeOpacity: 0.8, strokeWeight: 2,
      fillColor: color, fillOpacity: 0.25,
      map: map,
      center: { lat: incident.lat, lng: incident.lng },
      radius: incident.radius, clickable: true
    });

    const verifyHtml = incident.verified
      ? `<span style="color:#1e40af; font-weight:700;">✓ Verified</span>`
      : `<span style="color:#64748b;">? Unverified</span>`;

    const infoWindow = new google.maps.InfoWindow({
      content: `
        <div style="padding:8px; max-width:260px; font-family:system-ui;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <strong style="color:${color};">${incident.title}</strong>
            ${verifyHtml}
          </div>
          <p style="margin:4px 0; font-size:13px; font-weight:600;">${incident.location}</p>
          <p style="margin:4px 0; font-size:12px; color:#64748b;">${incident.description}</p>
          <div style="margin-top:6px; display:flex; justify-content:space-between; font-size:11px; color:#94a3b8;">
            <span>${incident.time}</span>
            <span>${incident.reportCount} report${incident.reportCount !== 1 ? 's' : ''}</span>
          </div>
        </div>`
    });

    circle.addListener('click', () => {
      infoWindow.setPosition({ lat: incident.lat, lng: incident.lng });
      infoWindow.open(map);
    });

    dangerZoneCircles.push(circle);
  });
}

// === GET FILTERED INCIDENTS ===
function getFilteredIncidents() {
  if (currentFilter === 'verified') return INCIDENTS.filter(i => i.verified);
  if (currentFilter === 'danger') return INCIDENTS.filter(i => i.level === 'danger');
  return INCIDENTS;
}

// === RENDER INCIDENT LIST WITH PAGINATION ===
function renderIncidentList() {
  const list = document.getElementById('alert-list');
  const pagination = document.getElementById('pagination');
  if (!list || !pagination) return;

  const filtered = getFilteredIncidents();

  if (filtered.length === 0) {
    list.innerHTML = '<div class="empty-state">No incidents match this filter.</div>';
    pagination.innerHTML = '';
    return;
  }

  let displayed;
  if (viewMode === 'preview') {
    // Show first 4 incidents
    displayed = filtered.slice(0, ITEMS_PER_PAGE);
  } else {
    // Pagination mode
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    displayed = filtered.slice(start, start + ITEMS_PER_PAGE);
  }

  list.innerHTML = displayed.map(inc => createIncidentCard(inc)).join('');

  renderPagination(filtered.length);
}

// === CREATE INCIDENT CARD HTML ===
function createIncidentCard(inc) {
  const verifyClass = inc.verified ? 'verified' : 'unverified';
  const verifyText = inc.verified ? 'Verified' : 'Unverified';

  return `
    <div class="alert-card ${inc.level}" onclick="focusIncident(${inc.id})">
      <div class="card-top">
        <div class="card-meta">
          <span class="severity-badge ${inc.level}">${inc.level === 'danger' ? 'High Risk' : inc.level === 'warn' ? 'Caution' : 'Safe'}</span>
          <span class="verify-badge ${verifyClass}">${verifyText}</span>
        </div>
      </div>
      <h4>${inc.title}</h4>
      <p>${inc.description}</p>
      <div class="card-footer">
        <span>${inc.location}</span>
        <span class="reports-count">${inc.reportCount} report${inc.reportCount !== 1 ? 's' : ''} • ${inc.time}</span>
      </div>
    </div>
  `;
}

// === RENDER PAGINATION CONTROLS ===
function renderPagination(totalItems) {
  const pagination = document.getElementById('pagination');
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

  if (viewMode === 'preview') {
    if (totalItems <= ITEMS_PER_PAGE) {
      pagination.innerHTML = `
        <div class="pagination-info">Showing all ${totalItems} incident${totalItems !== 1 ? 's' : ''}</div>
      `;
    } else {
      pagination.innerHTML = `
        <div class="pagination-info">Showing ${ITEMS_PER_PAGE} of ${totalItems} incidents</div>
        <button class="see-more-btn" onclick="seeMoreIncidents()">
          See More Incidents (${totalItems - ITEMS_PER_PAGE} more)
        </button>
      `;
    }
    return;
  }

  // Paginated view
  const start = (currentPage - 1) * ITEMS_PER_PAGE + 1;
  const end = Math.min(currentPage * ITEMS_PER_PAGE, totalItems);

  let buttons = `
    <button class="page-btn" onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>‹</button>
  `;

  // Page numbers (smart truncation)
  const maxVisible = 5;
  let startPage = Math.max(1, currentPage - 2);
  let endPage = Math.min(totalPages, startPage + maxVisible - 1);
  if (endPage - startPage < maxVisible - 1) {
    startPage = Math.max(1, endPage - maxVisible + 1);
  }

  if (startPage > 1) {
    buttons += `<button class="page-btn" onclick="changePage(1)">1</button>`;
    if (startPage > 2) buttons += `<span style="color:#94a3b8;">...</span>`;
  }

  for (let i = startPage; i <= endPage; i++) {
    buttons += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
  }

  if (endPage < totalPages) {
    if (endPage < totalPages - 1) buttons += `<span style="color:#94a3b8;">...</span>`;
    buttons += `<button class="page-btn" onclick="changePage(${totalPages})">${totalPages}</button>`;
  }

  buttons += `
    <button class="page-btn" onclick="changePage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>›</button>
  `;

  pagination.innerHTML = `
    <div class="pagination-info">Showing ${start}–${end} of ${totalItems} incidents</div>
    <div class="pagination-buttons">${buttons}</div>
    <button class="page-btn" onclick="showPreviewMode()" style="width:100%; margin-top:.3rem;">
      Back to Recent Only
    </button>
  `;
}

// === PAGINATION ACTIONS ===
function seeMoreIncidents() {
  viewMode = 'paginated';
  currentPage = 1;
  renderIncidentList();
}

function showPreviewMode() {
  viewMode = 'preview';
  currentPage = 1;
  renderIncidentList();
}

function changePage(page) {
  const filtered = getFilteredIncidents();
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  if (page < 1 || page > totalPages) return;
  currentPage = page;
  renderIncidentList();

  // Scroll to top of list
  document.getElementById('alert-list').scrollTop = 0;
}

// === FILTER ===
function filterIncidents(filter) {
  currentFilter = filter;
  currentPage = 1;
  viewMode = 'preview';
  document.querySelectorAll('.chip').forEach(c => {
    c.classList.toggle('active', c.dataset.filter === filter);
  });
  renderIncidentList();
}

// === FOCUS INCIDENT ON MAP ===
function focusIncident(id) {
  const inc = INCIDENTS.find(i => i.id === id);
  if (!inc || !map) return;
  map.panTo({ lat: inc.lat, lng: inc.lng });
  map.setZoom(15);
}

// === SWITCH MODES ===
function switchMode(mode) {
  currentMode = mode;
  document.querySelectorAll('.mode-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.mode === mode);
  });
  document.getElementById('live-panel').classList.toggle('active', mode === 'live');
  document.getElementById('route-panel').classList.toggle('active', mode === 'route');

  if (mode === 'live') {
    clearRoute();
    showMapHint();
  } else {
    hideMapHint();
    if (pendingReportMarker) {
      pendingReportMarker.setMap(null);
      pendingReportMarker = null;
    }
  }
}

// === MAP HINT ===
function showMapHint() {
  const hint = document.getElementById('map-hint');
  if (!hint) return;
  hint.classList.add('show');
  setTimeout(() => hint.classList.remove('show'), 4000);
}
function hideMapHint() {
  const hint = document.getElementById('map-hint');
  if (hint) hint.classList.remove('show');
}

// === ROUTE: ANALYZE SAFETY ===
function analyzeRouteSafety(route) {
  let dangerCount = 0, warnCount = 0;
  const path = route.overview_path;

  path.forEach(point => {
    INCIDENTS.forEach(inc => {
      if (inc.level === 'safe') return;
      const distance = google.maps.geometry.spherical.computeDistanceBetween(
        point, new google.maps.LatLng(inc.lat, inc.lng)
      );
      if (distance <= inc.radius) {
        if (inc.level === 'danger') dangerCount++;
        else if (inc.level === 'warn') warnCount++;
      }
    });
  });

  if (dangerCount > 0) return { level: 'danger', dangerCount, warnCount };
  if (warnCount > 0) return { level: 'warn', dangerCount, warnCount };
  return { level: 'safe', dangerCount, warnCount };
}

// === CALCULATE ROUTE ===
function calculateSafeRoute() {
  const start = document.getElementById('start-input').value.trim();
  const end = document.getElementById('end-input').value.trim();

  if (!start || !end) {
    showToast('Please enter both starting point and destination', 'error');
    return;
  }

  directionsRenderers.forEach(r => r.setMap(null));
  directionsRenderers = [];

  directionsService.route({
    origin: start, destination: end,
    travelMode: google.maps.TravelMode.WALKING,
    provideRouteAlternatives: true
  }, (response, status) => {
    if (status !== 'OK') {
      showRouteInfo('danger', 'Route Error',
        `Could not calculate route: ${status}. Please check your locations.`);
      return;
    }

    const analyzed = response.routes.map((route, i) => ({
      route, index: i, safety: analyzeRouteSafety(route)
    }));

    const order = { safe: 0, warn: 1, danger: 2 };
    analyzed.sort((a, b) => order[a.safety.level] - order[b.safety.level]);

    const safest = analyzed[0];

    analyzed.forEach((item) => {
      const isSafest = item.index === safest.index;
      const color = item.safety.level === 'safe' ? '#10b981'
                  : item.safety.level === 'warn' ? '#f97316'
                  : '#ef4444';

      const renderer = new google.maps.DirectionsRenderer({
        map: map, directions: response, routeIndex: item.index,
        polylineOptions: {
          strokeColor: color,
          strokeWeight: isSafest ? 7 : 4,
          strokeOpacity: isSafest ? 0.95 : 0.5
        },
        suppressMarkers: false
      });
      directionsRenderers.push(renderer);
    });

    const leg = safest.route.legs[0];
    const distance = leg.distance.text;
    const duration = leg.duration.text;

    if (safest.safety.level === 'safe') {
      showRouteInfo('safe', 'Safe Route Found',
        `<strong>Distance:</strong> ${distance}<br>
         <strong>Duration:</strong> ${duration}<br>
         This route avoids known incident areas in Monroe. Walk with confidence.`);
    } else if (safest.safety.level === 'warn') {
      showRouteInfo('warn', 'Use Caution',
        `<strong>Distance:</strong> ${distance}<br>
         <strong>Duration:</strong> ${duration}<br>
         Passes near ${safest.safety.warnCount} caution zone(s). Consider:
         <ul>
           <li>Travel during daylight hours</li>
           <li>Walk with a companion</li>
           <li>Stay alert to surroundings</li>
         </ul>`);
    } else {
      const altCount = analyzed.length - 1;
      showRouteInfo('danger', 'Unsafe Route Detected',
        `<strong>Warning:</strong> All routes pass through ${safest.safety.dangerCount} high-risk area(s).<br>
         <strong>Distance:</strong> ${distance} • ${duration}<br><br>
         <strong>Recommendations:</strong>
         <ul>
           <li>Use rideshare or call a friend</li>
           <li>Travel only during daylight</li>
           <li>Notify someone of your ETA</li>
           ${altCount > 0 ? `<li>${altCount} alternate route(s) shown — also pass risky areas</li>` : ''}
         </ul>`);
    }
  });
}

// === SHOW ROUTE INFO ===
function showRouteInfo(level, title, message) {
  const box = document.getElementById('route-info');
  box.className = 'route-info show ' + level;
  box.innerHTML = `<h4>${title}</h4><div>${message}</div>`;
}

// === CLEAR ROUTE ===
function clearRoute() {
  directionsRenderers.forEach(r => r.setMap(null));
  directionsRenderers = [];
  const info = document.getElementById('route-info');
  if (info) {
    info.classList.remove('show');
    info.innerHTML = '';
  }
}

// === USE CURRENT LOCATION ===
function useCurrentLocation() {
  if (!navigator.geolocation) {
    showToast('Geolocation not supported by your browser', 'error');
    return;
  }
  navigator.geolocation.getCurrentPosition(
    pos => {
      const userPos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      document.getElementById('start-input').value =
        `${userPos.lat.toFixed(5)}, ${userPos.lng.toFixed(5)}`;

      map.setCenter(userPos);
      map.setZoom(15);
      if (userMarker) userMarker.setMap(null);
      userMarker = new google.maps.Marker({
        position: userPos, map: map, title: 'Your Location',
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 10, fillColor: '#1e40af', fillOpacity: 1,
          strokeColor: 'white', strokeWeight: 3
        }
      });
      showToast('Location set!', 'success');
    },
    () => showToast('Unable to get your location', 'error')
  );
}


function placePendingReportMarker(latLng) {
  if (pendingReportMarker) pendingReportMarker.setMap(null);

  pendingReportMarker = new google.maps.Marker({
    position: latLng, map: map,
    animation: google.maps.Animation.DROP,
    icon: {
      path: google.maps.SymbolPath.BACKWARD_CLOSED_ARROW,
      scale: 6, fillColor: '#1e40af', fillOpacity: 1,
      strokeColor: 'white', strokeWeight: 2
    }
  });

  const lat = latLng.lat().toFixed(5);
  const lng = latLng.lng().toFixed(5);

  const infoWindow = new google.maps.InfoWindow({
    content: `
      <div style="padding:6px; text-align:center;">
        <strong>Report incident here?</strong><br>
        <small>${lat}, ${lng}</small><br>
        <button onclick="openReportModal(${lat},${lng})" style="
          margin-top:8px; padding:6px 14px; background:#1e40af;
          color:white; border:none; border-radius:20px;
          cursor:pointer; font-weight:600;">Report Now</button>
      </div>`
  });
  infoWindow.open(map, pendingReportMarker);
}

function openReportModal(lat, lng) {
  const modal = document.getElementById('report-modal');
  modal.classList.add('show');

  if (lat && lng) {
    document.getElementById('report-location').value = `${lat}, ${lng}`;
    document.getElementById('report-location').dataset.lat = lat;
    document.getElementById('report-location').dataset.lng = lng;
  }
}

function closeReportModal() {
  document.getElementById('report-modal').classList.remove('show');
  document.getElementById('report-form').reset();
  if (pendingReportMarker) {
    pendingReportMarker.setMap(null);
    pendingReportMarker = null;
  }
}

function submitReport(e) {
  e.preventDefault();

  const type = document.getElementById('report-type').value;
  const severity = document.querySelector('input[name="severity"]:checked').value;
  const locationInput = document.getElementById('report-location');
  const location = locationInput.value;
  const description = document.getElementById('report-description').value;

  let lat = parseFloat(locationInput.dataset.lat);
  let lng = parseFloat(locationInput.dataset.lng);

  if (isNaN(lat) || isNaN(lng)) {
    const geocoder = new google.maps.Geocoder();
    geocoder.geocode({ address: location + ', Monroe, LA' }, (results, status) => {
      if (status === 'OK' && results[0]) {
        const pos = results[0].geometry.location;
        addIncident(pos.lat(), pos.lng(), type, severity, location, description);
      } else {
        showToast('Could not find that location in Monroe', 'error');
      }
    });
  } else {
    addIncident(lat, lng, type, severity, location, description);
  }
}

function addIncident(lat, lng, type, severity, location, description) {
  const titleMap = {
    theft: 'Theft Reported', suspicious: 'Suspicious Activity',
    vandalism: 'Vandalism Reported', assault: 'Assault Reported',
    lighting: 'Unsafe Area / Poor Lighting', other: 'Safety Concern'
  };

  const newIncident = {
    id: Date.now(),
    lat: lat, lng: lng,
    level: severity,
    type: type,
    title: titleMap[type] || 'Incident Reported',
    location: location,
    description: description,
    time: 'Just now',
    radius: severity === 'danger' ? 350 : 250,
    verified: false,    
    reportCount: 1,
    area: 'Monroe'
  };

  INCIDENTS.unshift(newIncident);

  viewMode = 'preview';
  currentPage = 1;

  renderIncidentsOnMap();
  renderIncidentList();

  closeReportModal();
  showToast('Report submitted! It will be verified by community moderators.', 'success');

  map.panTo({ lat, lng });
  map.setZoom(15);
}


function showToast(message, type = '') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = 'toast show ' + type;
  setTimeout(() => toast.classList.remove('show'), 3500);
}

function subscribe(e) {
  e.preventDefault();
  const email = e.target.querySelector('input[type="email"]').value;
  showToast(`Welcome! Confirmation sent to ${email}`, 'success');
  e.target.reset();
}

document.addEventListener('click', e => {
  if (e.target.id === 'report-modal') closeReportModal();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeReportModal();
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const targetId = link.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (!nav) return;
  if (window.scrollY > 50) {
    nav.style.boxShadow = '0 4px 30px rgba(0,0,0,0.1)';
  } else {
    nav.style.boxShadow = '0 2px 20px rgba(0,0,0,0.05)';
  }
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.feature, .tip').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});