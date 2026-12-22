/* ==================================================================
   Alpine Ascents — Mountaineering Information Portal
   Clean HTML5 + CSS3 + Bootstrap 5 + JavaScript + jQuery + JSON
   ================================================================== */

// ---------------- GLOBAL STATE ----------------
let siteData = null;
let currentTheme = "light";
let currentGuideTab = "history";
let recordCategory = "All";
let recordSearch = "";
let recordSortAsc = false;
let galleryFilter = "All";
let clubRegion = "All";
let selectedClubId = null;
let userCoords = null;
let locationStatus = "Permission required"; // Only updated after real geolocation result
let checklistState = loadChecklist();

let clubsMap = null;
let clubMarkers = [];
let userMarker = null;
let mediaModal = null;
let articleModal = null;
let destinationModal = null;
let activeDestination = null;
let currentSlide = 0;

// Hero Discipline Preview Options
const HERO_SCENES = {
  summit: {
    src: "assets/images/hero-summit.jpg",
    alt: "Two roped mountaineers ascending a sunlit snow ridge",
    meta: "4,150 m · Western Alps",
    title: "Summit Ridge Progression"
  },
  ice: {
    src: "assets/images/ice-technique.jpg",
    alt: "Mountaineer climbing steep glacier ice with crampons and twin axes",
    meta: "3,680 m · Mont Blanc Massif",
    title: "Technical Glacier Ice Craft"
  },
  shelter: {
    src: "assets/images/alpine-shelter.jpg",
    alt: "Four-season expedition dome tent glowing at twilight",
    meta: "5,240 m · Karakoram Range",
    title: "High-Altitude Base Sheltering"
  }
};

// 4 Scroll Showcase Chapters
const SHOWCASE_CHAPTERS = [
  {
    chapter: "01 / 04 · History & Purpose",
    title: "Above the Cloud Line",
    sub: "High-altitude mountaineering uniting endurance, judgment, and alpine heritage since 1786."
  },
  {
    chapter: "02 / 04 · Technical Craft",
    title: "Steel, Ice & Balance",
    sub: "Disciplined crampon footwork, self-arrest mastery, and dynamic rope protection."
  },
  {
    chapter: "03 / 04 · High Sheltering",
    title: "Calm Inside the Storm",
    sub: "Four-season geodesic domes, emergency bivies, and insulated snow caves built for wind."
  },
  {
    chapter: "04 / 04 · Teamwork",
    title: "Shared Summit Judgment",
    sub: "Staged acclimatization, turnaround discipline, and Leave No Trace mountain ethics."
  }
];

// ---------------- HELPER FUNCTIONS ----------------
function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function distanceInKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// ---------------- BROWSER-LOCAL VISITOR COUNTER ----------------
// Note: LocalStorage only tracks visits per browser on this device.
// It is NOT a global server-side visitor counter.
function setupVisitorCounter() {
  const el = document.getElementById("visitorCountValue");
  if (!el) return;
  let count = 0;
  try {
    const saved = parseInt(localStorage.getItem("alpine_browser_visits") || "0", 10);
    count = isNaN(saved) || saved < 0 ? 0 : saved;
    if (!sessionStorage.getItem("alpine_session_counted")) {
      count += 1;
      localStorage.setItem("alpine_browser_visits", String(count));
      sessionStorage.setItem("alpine_session_counted", "1");
    } else if (count === 0) {
      count = 1;
    }
  } catch (e) {
    count = 1;
  }
  el.textContent = count.toLocaleString();
}

// ---------------- CHECKLIST LOCALSTORAGE ----------------
function loadChecklist() {
  try {
    const saved = localStorage.getItem("alpine_checklist_state");
    return saved ? JSON.parse(saved) : {};
  } catch (e) {
    return {};
  }
}

function saveChecklist() {
  try {
    localStorage.setItem("alpine_checklist_state", JSON.stringify(checklistState));
  } catch (e) {}
}

// ---------------- LIVE DATE, TIME & LOCATION TICKER ----------------
function updateTicker() {
  const now = new Date();
  const dateText = now.toLocaleDateString(undefined, {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric"
  });
  const timeText = now.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  const line =
    "ALPINE ASCENTS  ·  DATE: " +
    dateText +
    "  ·  TIME: " +
    timeText +
    "  ·  LOCATION: " +
    locationStatus +
    "  ·  REFERENCE PEAK: EVEREST 8,849 m  ·  ";

  const primary = document.getElementById("tickerTextPrimary");
  const clone = document.getElementById("tickerTextClone");
  if (primary) primary.textContent = line;
  if (clone) clone.textContent = line;
}

// ---------------- HTML5 GEOLOCATION API ----------------
function locateUser(isManualClick) {
  const statusEl = document.getElementById("geoStatusText");
  if (!navigator.geolocation) {
    locationStatus = "Geolocation unavailable";
    updateTicker();
    if (isManualClick && statusEl) {
      statusEl.textContent = "HTML5 Geolocation is not supported by your browser.";
    }
    return;
  }

  if (isManualClick && statusEl) {
    statusEl.textContent = "Requesting your coordinates via HTML5 Geolocation…";
  }

  navigator.geolocation.getCurrentPosition(
    function (pos) {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      userCoords = { lat: lat, lng: lng };
      const label =
        lat.toFixed(3) + "° " + (lat >= 0 ? "N" : "S") + ", " +
        Math.abs(lng).toFixed(3) + "° " + (lng >= 0 ? "E" : "W");

      locationStatus = label;
      updateTicker();
      if (statusEl) {
        statusEl.textContent = "Your location: " + label + ". Organizations are sorted by nearest distance.";
      }
      if (clubsMap) {
        addUserMarker();
        renderClubs();
        clubsMap.flyTo([lat, lng], 4);
      }
    },
    function (err) {
      if (err && err.code === 1) {
        locationStatus = "Unavailable (permission denied)";
        if (isManualClick && statusEl) {
          statusEl.textContent = "Location permission was denied. Showing global organizations without distance sorting.";
        }
      } else {
        locationStatus = "Unavailable";
        if (isManualClick && statusEl) {
          statusEl.textContent = "Unable to retrieve your location right now. Showing global organizations.";
        }
      }
      updateTicker();
    },
    { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 }
  );
}

// ---------------- HERO TOPOGRAPHIC CONTOUR CANVAS ----------------
function startHeroCanvas() {
  const canvas = document.getElementById("heroCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let time = 0;

  function resize() {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  function draw() {
    time += 0.008;
    const w = canvas.width;
    const h = canvas.height;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";

    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = isDark ? "rgba(104, 148, 112, 0.16)" : "rgba(61, 87, 64, 0.13)";
    ctx.lineWidth = 1.1;

    for (let line = 0; line < 14; line++) {
      ctx.beginPath();
      const baseY = (h / 14) * line + 20;
      for (let x = 0; x <= w; x += 28) {
        const wave =
          Math.sin(x * 0.004 + time + line * 0.5) * 28 +
          Math.cos(x * 0.008 - time * 0.7 + line) * 14;
        if (x === 0) ctx.moveTo(x, baseY + wave);
        else ctx.lineTo(x, baseY + wave);
      }
      ctx.stroke();
    }
    if (!prefersReducedMotion) {
      requestAnimationFrame(draw);
    }
  }
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  draw();
}

// ---------------- 3D ROTATING MOUNTAIN WIREFRAME CANVAS ----------------
function startMountainWireframe() {
  const canvas = document.getElementById("mountainCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let angle = 0.4;
  let speed = 0.006;

  if (canvas.parentElement) {
    canvas.parentElement.addEventListener("pointerenter", function () { speed = 0.02; });
    canvas.parentElement.addEventListener("pointerleave", function () { speed = 0.006; });
  }

  function resize() {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  const N = 14;
  const heights = [];
  for (let i = 0; i <= N; i++) {
    heights[i] = [];
    const nx = (i / N - 0.5) * 2;
    for (let j = 0; j <= N; j++) {
      const nz = (j / N - 0.5) * 2;
      const d1 = Math.hypot(nx - 0.1, nz + 0.05);
      const d2 = Math.hypot(nx + 0.4, nz - 0.2);
      heights[i][j] = Math.exp(-d1 * d1 * 4) * 1.1 + Math.exp(-d2 * d2 * 6) * 0.6;
    }
  }

  function project(x, y, z, cx, cy, scale) {
    const rx = x * Math.cos(angle) - z * Math.sin(angle);
    const rz = x * Math.sin(angle) + z * Math.cos(angle);
    const py = y * Math.cos(0.55) - rz * Math.sin(0.55);
    return { x: cx + rx * scale, y: cy - py * scale };
  }

  function draw() {
    angle += speed;
    const w = canvas.width;
    const h = canvas.height;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    ctx.clearRect(0, 0, w, h);

    const cx = w * 0.64;
    const cy = h * 0.56;
    const scale = Math.min(w, h) * 0.5;

    for (let i = 0; i <= N; i++) {
      ctx.beginPath();
      ctx.strokeStyle = i % 3 === 0
        ? (isDark ? "rgba(104,148,112,0.85)" : "rgba(61,87,64,0.82)")
        : (isDark ? "rgba(239,243,241,0.22)" : "rgba(17,22,20,0.18)");
      const nx = (i / N - 0.5) * 1.85;
      for (let j = 0; j <= N; j++) {
        const nz = (j / N - 0.5) * 1.85;
        const p = project(nx, heights[i][j] - 0.2, nz, cx, cy, scale);
        if (j === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }

    for (let j = 0; j <= N; j++) {
      ctx.beginPath();
      ctx.strokeStyle = j % 3 === 0
        ? (isDark ? "rgba(104,148,112,0.85)" : "rgba(61,87,64,0.82)")
        : (isDark ? "rgba(239,243,241,0.22)" : "rgba(17,22,20,0.18)");
      const nz = (j / N - 0.5) * 1.85;
      for (let i = 0; i <= N; i++) {
        const nx = (i / N - 0.5) * 1.85;
        const p = project(nx, heights[i][j] - 0.2, nz, cx, cy, scale);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }

    if (!prefersReducedMotion) {
      requestAnimationFrame(draw);
    }
  }
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  draw();
}

// ---------------- HERO 3D TILT & SCENE SWITCHER ----------------
function setupHeroInteractions() {
  const stage = document.getElementById("heroStage");
  const tiltBox = document.getElementById("heroTiltWrap");

  if (stage && tiltBox) {
    stage.addEventListener("pointermove", function (e) {
      const rect = stage.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      tiltBox.style.transform = "rotateY(" + (x * 8) + "deg) rotateX(" + (-y * 6) + "deg)";
    });
    stage.addEventListener("pointerleave", function () {
      tiltBox.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }

  document.querySelectorAll("[data-hero-scene]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const scene = HERO_SCENES[btn.dataset.heroScene];
      if (!scene) return;
      document.querySelectorAll("[data-hero-scene]").forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
      const img = document.getElementById("heroStageImg");
      if (!img) return;
      img.style.opacity = "0.25";
      setTimeout(function () {
        img.src = scene.src;
        img.alt = scene.alt;
        const metaEl = document.getElementById("heroStageMeta");
        const titleEl = document.getElementById("heroStageTitle");
        if (metaEl) metaEl.textContent = scene.meta;
        if (titleEl) titleEl.textContent = scene.title;
        img.style.opacity = "1";
      }, 150);
    });
  });
}

// ---------------- 4-CHAPTER SCROLL WIPE SHOWCASE ----------------
function setShowcaseCaption(index) {
  if (index === currentSlide) return;
  currentSlide = index;
  document.querySelectorAll(".stage-dot").forEach(function (dot, i) {
    dot.classList.toggle("active", i === index);
  });
  const captionBox = document.getElementById("showcaseCaption");
  const info = SHOWCASE_CHAPTERS[index];
  if (!captionBox || !info) return;

  captionBox.classList.add("is-blurring");
  setTimeout(function () {
    document.getElementById("captionChapter").textContent = info.chapter;
    document.getElementById("captionTitle").textContent = info.title;
    document.getElementById("captionSub").textContent = info.sub;
    captionBox.classList.remove("is-blurring");
  }, 110);
}

function clamp01(val) {
  return Math.max(0, Math.min(1, val));
}

function updateShowcaseOnScroll() {
  const track = document.getElementById("showcaseSection");
  const slides = document.querySelectorAll(".showcase-slide");
  if (!track || slides.length < 4) return;

  const rect = track.getBoundingClientRect();
  const scrollSpace = track.offsetHeight - window.innerHeight;
  if (scrollSpace <= 0) return;

  const p = clamp01(-rect.top / scrollSpace);

  slides[0].style.clipPath = "inset(0 0 0 0%)";
  const w1 = clamp01((p - 0.10) / 0.22);
  const w2 = clamp01((p - 0.40) / 0.22);
  const w3 = clamp01((p - 0.70) / 0.22);

  slides[1].style.clipPath = "inset(0 0 0 " + ((1 - w1) * 100).toFixed(2) + "%)";
  slides[2].style.clipPath = "inset(0 0 0 " + ((1 - w2) * 100).toFixed(2) + "%)";
  slides[3].style.clipPath = "inset(0 0 0 " + ((1 - w3) * 100).toFixed(2) + "%)";

  let activeIdx = 0;
  if (w3 >= 0.85) activeIdx = 3;
  else if (w2 >= 0.85) activeIdx = 2;
  else if (w1 >= 0.85) activeIdx = 1;
  setShowcaseCaption(activeIdx);
}

function setupShowcase() {
  const track = document.getElementById("showcaseSection");
  let ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(function () {
        updateShowcaseOnScroll();
        ticking = false;
      });
    }
  }, { passive: true });
  window.addEventListener("resize", updateShowcaseOnScroll, { passive: true });
  updateShowcaseOnScroll();

  const targets = [0.02, 0.34, 0.64, 0.94];
  document.querySelectorAll(".stage-dot").forEach(function (dot) {
    dot.addEventListener("click", function () {
      if (!track) return;
      const idx = Number(dot.dataset.stageDot);
      const scrollSpace = track.offsetHeight - window.innerHeight;
      const topY = track.offsetTop + scrollSpace * targets[idx];
      window.scrollTo({ top: topY, behavior: "smooth" });
    });
  });
}

// ---------------- POPULAR MOUNTAINEERING DESTINATIONS ----------------
function renderDestinations() {
  const grid = document.getElementById("destinationsGrid");
  if (!grid || !siteData || !Array.isArray(siteData.destinations)) return;

  grid.innerHTML = siteData.destinations.map(function (dest) {
    return (
      '<div class="col-md-6">' +
      '<article class="destination-card">' +
      '<div class="ratio ratio-16x9 destination-media">' +
      '<img src="' + escapeHtml(dest.image) + '" alt="' + escapeHtml(dest.alt || dest.name) + '" class="destination-img" />' +
      '</div>' +
      '<div class="p-4 d-flex flex-column flex-grow-1">' +
      '<div class="d-flex justify-content-between align-items-baseline gap-2 mb-2">' +
      '<span class="destination-meta">' + escapeHtml(dest.location) + '</span>' +
      '<span class="destination-elevation">' + escapeHtml(dest.elevation) + '</span>' +
      '</div>' +
      '<h3 class="h4 fw-bold mb-2 text-main-alpine">' + escapeHtml(dest.name) + '</h3>' +
      '<p class="small text-muted-alpine lh-base mb-4">' + escapeHtml(dest.description) + '</p>' +
      '<div class="mt-auto d-flex flex-wrap align-items-center justify-content-between gap-2 pt-3 border-top border-alpine">' +
      '<span class="small text-muted-alpine">' + escapeHtml(dest.difficulty) + '</span>' +
      '<button type="button" class="btn-alpine py-2 px-3 small" data-dest-id="' + escapeHtml(dest.id) + '">' +
      escapeHtml(dest.actionLabel || "View Details") + ' <i class="bi bi-arrow-right ms-1"></i>' +
      '</button>' +
      '</div>' +
      '</div>' +
      '</article>' +
      '</div>'
    );
  }).join("");
}

function openDestinationModal(destId) {
  const dest = siteData && Array.isArray(siteData.destinations)
    ? siteData.destinations.find(function (d) { return d.id === destId; })
    : null;
  if (!dest || !destinationModal) return;

  activeDestination = dest;
  document.getElementById("destinationModalMeta").textContent = dest.location + " · " + dest.elevation;
  document.getElementById("destinationModalTitle").textContent = dest.name;
  const img = document.getElementById("destinationModalImg");
  img.src = dest.image;
  img.alt = dest.alt || dest.name;
  document.getElementById("destinationModalElev").textContent = dest.elevation;
  document.getElementById("destinationModalRange").textContent = dest.range;
  document.getElementById("destinationModalSeason").textContent = dest.season;
  document.getElementById("destinationModalDiff").textContent = dest.difficulty;
  document.getElementById("destinationModalAscent").textContent = dest.firstAscent;
  document.getElementById("destinationModalDetail").textContent = dest.detail;
  document.getElementById("destinationModalJumpBtn").textContent = dest.actionLabel || "Explore Related Info";
  destinationModal.show();
}

// ---------------- ABOUT MOUNTAINEERING & CONTACT INFO ----------------
function renderAboutAndContact() {
  const grid = document.getElementById("aboutHighlightsGrid");
  if (grid && siteData && Array.isArray(siteData.overviewHighlights)) {
    grid.innerHTML = siteData.overviewHighlights.map(function (item) {
      const target = String(item.target || "#guide").replace("#", "");
      return (
        '<div class="col-sm-6">' +
        '<a href="#' + escapeHtml(target) + '" class="about-pillar" data-jump="' + escapeHtml(target) + '">' +
        '<span class="mono small text-accent-alpine fw-bold mb-2">' + escapeHtml(item.number) + '</span>' +
        '<h3 class="h5 fw-bold mb-2">' + escapeHtml(item.title) + '</h3>' +
        '<p class="small text-muted-alpine mb-0">' + escapeHtml(item.text) + '</p>' +
        '</a></div>'
      );
    }).join("");
  }

  if (siteData && siteData.site) {
    const addr = document.getElementById("contactAddress");
    const email = document.getElementById("contactEmail");
    const phone = document.getElementById("contactPhone");
    if (addr && siteData.site.headquarters) addr.textContent = siteData.site.headquarters;
    if (email && siteData.site.email) {
      email.textContent = siteData.site.email;
      email.href = "mailto:" + siteData.site.email;
    }
    if (phone && siteData.site.phone) phone.textContent = siteData.site.phone;
  }
}

// ---------------- GUIDE TABS (uses jQuery fadeOut / fadeIn) ----------------
function buildGuideHtml(tab) {
  if (tab === "history") {
    return (
      '<div class="card-alpine p-4 p-md-5">' +
      siteData.history.map(function (ev) {
        return (
          '<div class="timeline-row row g-3">' +
          '<div class="col-md-2"><div class="timeline-year">' + escapeHtml(ev.year) + '</div></div>' +
          '<div class="col-md-4"><h3 class="h6 fw-bold mb-1">' + escapeHtml(ev.title) + '</h3>' +
          '<div class="small text-muted-alpine">' + escapeHtml(ev.location) + '</div></div>' +
          '<div class="col-md-6"><p class="small mb-1">' + escapeHtml(ev.description) + '</p>' +
          '<div class="small text-muted-alpine">Climbers: ' + escapeHtml(ev.climbers) + '</div></div>' +
          '</div>'
        );
      }).join("") +
      '</div>'
    );
  }
  if (tab === "styles") {
    return (
      '<div class="row g-4">' +
      siteData.styles.map(function (st) {
        return (
          '<div class="col-md-6 col-lg-4"><div class="card-alpine p-4 h-100 d-flex flex-column">' +
          '<div class="small mono text-muted-alpine mb-2">' + escapeHtml(st.altitude) + ' · ' + escapeHtml(st.teamSize) + '</div>' +
          '<h3 class="h5 fw-bold mb-2">' + escapeHtml(st.name) + '</h3>' +
          '<p class="small mb-3">' + escapeHtml(st.description) + '</p>' +
          '<div class="mt-auto pt-3 border-top border-alpine small text-muted-alpine">' +
          '<div><strong>Pace:</strong> ' + escapeHtml(st.pace) + '</div>' +
          '<div><strong>Best for:</strong> ' + escapeHtml(st.bestFor) + '</div>' +
          '</div></div></div>'
        );
      }).join("") +
      '</div>'
    );
  }
  if (tab === "techniques") {
    return (
      '<div class="row g-4">' +
      siteData.techniques.map(function (t, i) {
        return (
          '<div class="col-lg-6"><div class="card-alpine p-4 h-100">' +
          '<div class="small mono text-accent-alpine mb-1">0' + (i + 1) + ' · ' + escapeHtml(t.category) + '</div>' +
          '<h3 class="h5 fw-bold mb-2">' + escapeHtml(t.name) + '</h3>' +
          '<p class="small text-muted-alpine mb-3">' + escapeHtml(t.summary) + '</p>' +
          '<ol class="ps-3 mb-0 small">' +
          t.steps.map(function (s) { return '<li class="mb-2">' + escapeHtml(s) + '</li>'; }).join("") +
          '</ol></div></div>'
        );
      }).join("") +
      '</div>'
    );
  }
  if (tab === "sheltering") {
    return (
      '<div class="row g-4">' +
      siteData.sheltering.map(function (sh) {
        return (
          '<div class="col-md-6"><div class="card-alpine p-4 h-100 d-flex flex-column">' +
          '<div class="small mono text-muted-alpine mb-1">' + escapeHtml(sh.weight) + ' · ' + escapeHtml(sh.capacity) + '</div>' +
          '<h3 class="h5 fw-bold mb-1">' + escapeHtml(sh.type) + '</h3>' +
          '<div class="small text-accent-alpine fw-medium mb-2">' + escapeHtml(sh.rating) + '</div>' +
          '<p class="small mb-3">' + escapeHtml(sh.description) + '</p>' +
          '<div class="mt-auto pt-3 border-top border-alpine small text-muted-alpine"><strong>Tip:</strong> ' + escapeHtml(sh.tip) + '</div>' +
          '</div></div>'
        );
      }).join("") +
      '</div>'
    );
  }
  return (
    '<div class="row g-4">' +
    siteData.hazards.map(function (hz) {
      const cls = hz.severity === "Critical" ? "severity-critical" : (hz.severity === "High" ? "severity-high" : "severity-moderate");
      return (
        '<div class="col-md-6"><div class="card-alpine p-4 h-100 d-flex flex-column">' +
        '<div class="d-flex justify-content-between small mb-2">' +
        '<span class="text-muted-alpine">' + escapeHtml(hz.nature) + '</span>' +
        '<span class="' + cls + '">Risk: ' + escapeHtml(hz.severity) + '</span></div>' +
        '<h3 class="h5 fw-bold mb-2">' + escapeHtml(hz.name) + '</h3>' +
        '<p class="small mb-3">' + escapeHtml(hz.description) + '</p>' +
        '<div class="mt-auto pt-3 border-top border-alpine small text-muted-alpine"><strong>Prevention:</strong> ' + escapeHtml(hz.prevention) + '</div>' +
        '</div></div>'
      );
    }).join("") +
    '</div>'
  );
}

function renderGuideTab(tab, animate) {
  currentGuideTab = tab;
  const box = document.getElementById("guidePanelContent");
  if (!box || !siteData) return;

  document.querySelectorAll(".guide-tab-btn").forEach(function (btn) {
    const active = btn.dataset.guideTab === tab;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll(".dropdown-menu-alpine .dropdown-item").forEach(function (item) {
    item.classList.toggle("active", item.dataset.tab === tab);
  });

  const html = buildGuideHtml(tab);
  if (animate && typeof window.jQuery !== "undefined") {
    window.jQuery(box).stop(true, true).fadeOut(140, function () {
      window.jQuery(this).html(html).fadeIn(220);
    });
  } else {
    box.innerHTML = html;
  }
}

// ---------------- RECORDS TABLE ----------------
function renderRecords() {
  const bar = document.getElementById("recordFilterBar");
  const tbody = document.getElementById("recordsTableBody");
  const empty = document.getElementById("recordsEmptyState");
  if (!bar || !tbody || !empty || !siteData) return;

  const categories = ["All"].concat(Array.from(new Set(siteData.records.map(function (r) { return r.category; }))));
  bar.innerHTML = categories.map(function (cat) {
    return '<button type="button" class="filter-btn ' + (recordCategory === cat ? "active" : "") + '" data-rec-cat="' + escapeHtml(cat) + '">' + escapeHtml(cat) + '</button>';
  }).join("");

  const q = recordSearch.trim().toLowerCase();
  const rows = siteData.records.filter(function (r) {
    const matchCat = recordCategory === "All" || r.category === recordCategory;
    const matchText =
      !q ||
      r.achievement.toLowerCase().includes(q) ||
      r.holder.toLowerCase().includes(q) ||
      r.region.toLowerCase().includes(q) ||
      String(r.year).includes(q);
    return matchCat && matchText;
  }).sort(function (a, b) {
    return recordSortAsc ? a.year - b.year : b.year - a.year;
  });

  if (rows.length === 0) {
    tbody.innerHTML = "";
    empty.classList.remove("d-none");
    return;
  }
  empty.classList.add("d-none");
  tbody.innerHTML = rows.map(function (r) {
    return (
      '<tr>' +
      '<td class="mono fw-bold text-accent-alpine">' + escapeHtml(r.year) + '</td>' +
      '<td class="fw-semibold">' + escapeHtml(r.achievement) + '</td>' +
      '<td>' + escapeHtml(r.holder) + '</td>' +
      '<td class="text-muted-alpine">' + escapeHtml(r.region) + '</td>' +
      '<td class="small text-muted-alpine">' + escapeHtml(r.category) + '</td>' +
      '<td class="text-end mono">' + escapeHtml(r.metric) + '</td>' +
      '</tr>'
    );
  }).join("");
}

// ---------------- CLUBS MAP & STORIES ----------------
function initClubsMap() {
  const el = document.getElementById("clubsMap");
  if (!el || typeof L === "undefined") return;
  if (!clubsMap) {
    clubsMap = L.map(el, { center: [24, 10], zoom: 2, scrollWheelZoom: false, worldCopyJump: true });
    L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
      attribution: "&copy; OpenStreetMap &copy; CARTO",
      maxZoom: 18
    }).addTo(clubsMap);
  }
  renderClubs();
}

function addUserMarker() {
  if (!clubsMap || !userCoords || typeof L === "undefined") return;
  const icon = L.divIcon({ className: "", html: '<div class="user-pin" title="Your location"></div>', iconSize: [16, 16], iconAnchor: [8, 8] });
  if (userMarker) userMarker.setLatLng([userCoords.lat, userCoords.lng]);
  else userMarker = L.marker([userCoords.lat, userCoords.lng], { icon: icon }).addTo(clubsMap).bindPopup("<strong>Your Current Location</strong>");
}

function renderClubs() {
  const listEl = document.getElementById("clubsListContainer");
  if (!listEl || !siteData) return;

  const list = siteData.clubs
    .filter(function (c) { return clubRegion === "All" || c.region === clubRegion; })
    .map(function (c) {
      return Object.assign({}, c, {
        dist: userCoords ? distanceInKm(userCoords.lat, userCoords.lng, c.lat, c.lng) : null
      });
    });

  if (userCoords) list.sort(function (a, b) { return a.dist - b.dist; });

  if (clubsMap && typeof L !== "undefined") {
    clubMarkers.forEach(function (m) { clubsMap.removeLayer(m); });
    clubMarkers = [];
    const pin = L.divIcon({
      className: "",
      html: '<div class="club-pin"><i class="bi bi-triangle-fill" style="font-size:10px;"></i></div>',
      iconSize: [28, 28],
      iconAnchor: [14, 14],
      popupAnchor: [0, -14]
    });

    list.forEach(function (c) {
      const m = L.marker([c.lat, c.lng], { icon: pin })
        .addTo(clubsMap)
        .bindPopup(
          '<strong>' + escapeHtml(c.name) + '</strong><br>' +
          '<small>' + escapeHtml(c.city) + ' · Est. ' + escapeHtml(c.founded) + '</small><br>' +
          (c.dist !== null ? '<small style="color:#b45309;font-weight:600;">' + Math.round(c.dist).toLocaleString() + ' km away</small><br>' : '') +
          '<p style="font-size:12px;margin:6px 0;">' + escapeHtml(c.description) + '</p>' +
          '<a href="' + escapeHtml(c.website) + '" target="_blank" rel="noopener noreferrer">Official website &rarr;</a>'
        );
      m.clubId = c.id;
      m.on("click", function () {
        selectedClubId = c.id;
        highlightClubRow(c.id);
      });
      clubMarkers.push(m);
    });
  }

  listEl.innerHTML = list.map(function (c) {
    return (
      '<button type="button" class="club-item ' + (selectedClubId === c.id ? "active" : "") + '" data-club="' + escapeHtml(c.id) + '">' +
      '<div class="d-flex justify-content-between gap-2">' +
      '<span class="fw-semibold small">' + escapeHtml(c.name) + '</span>' +
      '<span class="mono small text-accent-alpine">' + (c.dist !== null ? Math.round(c.dist).toLocaleString() + ' km' : escapeHtml(c.founded)) + '</span>' +
      '</div><div class="small text-muted-alpine">' + escapeHtml(c.city) + ' · ' + escapeHtml(c.region) + '</div></button>'
    );
  }).join("");
}

function highlightClubRow(id) {
  document.querySelectorAll(".club-item").forEach(function (btn) {
    btn.classList.toggle("active", btn.dataset.club === id);
  });
}

function renderStories() {
  const grid = document.getElementById("storiesGrid");
  if (!grid || !siteData) return;
  grid.innerHTML = siteData.stories.map(function (s) {
    return (
      '<div class="col-md-4"><div class="card-alpine overflow-hidden h-100 d-flex flex-column">' +
      '<div class="ratio ratio-4x3"><img src="' + escapeHtml(s.image) + '" alt="' + escapeHtml(s.title) + '" class="w-100 h-100 object-cover"></div>' +
      '<div class="p-4 d-flex flex-column flex-grow-1">' +
      '<div class="small text-muted-alpine mb-1">' + escapeHtml(s.camp) + ' · ' + escapeHtml(s.year) + '</div>' +
      '<h4 class="h5 fw-bold mb-2">' + escapeHtml(s.title) + '</h4>' +
      '<p class="small fw-medium mb-2">' + escapeHtml(s.outcome) + '</p>' +
      '<p class="small text-muted-alpine fst-italic mb-3">&ldquo;' + escapeHtml(s.quote) + '&rdquo;</p>' +
      '<div class="small text-muted-alpine mt-auto pt-2 border-top border-alpine">' + escapeHtml(s.author) + '</div>' +
      '</div></div></div>'
    );
  }).join("");
}

// ---------------- GALLERY ----------------
function renderGallery() {
  const bar = document.getElementById("galleryFilterBar");
  const grid = document.getElementById("galleryGrid");
  if (!bar || !grid || !siteData) return;

  const filters = ["All", "Photos", "Videos", "Summits", "Techniques", "Sheltering"];
  bar.innerHTML = filters.map(function (f) {
    return '<button type="button" class="filter-btn ' + (galleryFilter === f ? "active" : "") + '" data-g-filter="' + escapeHtml(f) + '">' + escapeHtml(f) + '</button>';
  }).join("");

  const items = siteData.gallery.filter(function (item) {
    if (galleryFilter === "All") return true;
    if (galleryFilter === "Photos") return item.kind === "photo";
    if (galleryFilter === "Videos") return item.kind === "video";
    return item.category === galleryFilter;
  });

  grid.innerHTML = items.map(function (item) {
    return (
      '<div class="col-sm-6 col-lg-4">' +
      '<button type="button" class="gallery-card h-100 d-flex flex-column" data-media="' + escapeHtml(item.id) + '">' +
      '<div class="ratio ratio-4x3 position-relative w-100">' +
      '<img src="' + escapeHtml(item.src) + '" alt="' + escapeHtml(item.title) + '" class="w-100 h-100 object-cover">' +
      (item.kind === "video" ? '<div class="video-scrim"><span class="video-play-btn"><i class="bi bi-play-fill ms-1"></i></span></div>' : '') +
      '</div>' +
      '<div class="p-3">' +
      '<div class="small text-muted-alpine mb-1">' + escapeHtml(item.kind === "video" ? "Video" : "Photo") + ' · ' + escapeHtml(item.category) + '</div>' +
      '<div class="fw-bold">' + escapeHtml(item.title) + '</div>' +
      '</div></button></div>'
    );
  }).join("");
}

function openGalleryModal(mediaId) {
  const item = siteData && siteData.gallery.find(function (g) { return g.id === mediaId; });
  if (!item || !mediaModal) return;

  document.getElementById("mediaModalMeta").textContent = (item.kind === "video" ? "Video" : "Photo") + " · " + item.location;
  document.getElementById("mediaModalTitle").textContent = item.title;
  document.getElementById("mediaModalCaption").textContent = item.caption;

  const body = document.getElementById("mediaModalBody");
  const extLink = document.getElementById("mediaModalExternalLink");
  if (item.kind === "video") {
    const watchUrl = String(item.videoUrl || "").replace("/embed/", "/watch?v=").replace("youtube-nocookie.com", "youtube.com");
    body.innerHTML = '<div class="ratio ratio-16x9 bg-dark"><iframe src="' + escapeHtml(item.videoUrl) + '?rel=0" title="' + escapeHtml(item.title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>';
    if (extLink) {
      extLink.href = watchUrl;
      extLink.classList.remove("d-none");
    }
  } else {
    body.innerHTML = '<img src="' + escapeHtml(item.src) + '" alt="' + escapeHtml(item.title) + '" class="w-100 d-block object-cover" style="max-height:70vh;">';
    if (extLink) extLink.classList.add("d-none");
  }
  mediaModal.show();
}

// ---------------- LATEST DEVELOPMENTS ----------------
function renderDevelopments() {
  const grid = document.getElementById("developmentsGrid");
  if (!grid || !siteData) return;

  grid.innerHTML = siteData.developments.map(function (dev, i) {
    return (
      '<div class="col-md-6 col-lg-4"><div class="card-alpine p-4 h-100 d-flex flex-column">' +
      '<div class="small mono text-muted-alpine mb-2">' + escapeHtml(dev.date) + ' · ' + escapeHtml(dev.topic) + '</div>' +
      '<h3 class="h5 fw-bold mb-2">' + escapeHtml(dev.title) + '</h3>' +
      '<p class="small text-muted-alpine mb-4">' + escapeHtml(dev.summary) + '</p>' +
      '<button type="button" class="btn-alpine-outline py-2 px-3 small mt-auto align-self-start" data-dev="' + i + '">Read brief &rarr;</button>' +
      '</div></div>'
    );
  }).join("");
}

// ---------------- GUIDELINES & CHECKLIST ----------------
function renderGuidelines() {
  const pGrid = document.getElementById("guidelinesPrinciplesGrid");
  if (!pGrid || !siteData) return;
  pGrid.innerHTML = siteData.guidelines.principles.map(function (p, i) {
    return (
      '<div class="col-md-6 col-lg-4"><div class="card-alpine p-4 h-100">' +
      '<div class="mono small text-accent-alpine fw-bold mb-2">0' + (i + 1) + '</div>' +
      '<h3 class="h5 fw-bold mb-2">' + escapeHtml(p.title) + '</h3>' +
      '<p class="small text-muted-alpine mb-0">' + escapeHtml(p.text) + '</p>' +
      '</div></div>'
    );
  }).join("");
  renderChecklist();
}

function renderChecklist() {
  const container = document.getElementById("checklistContainer");
  if (!container || !siteData) return;
  const groups = Array.from(new Set(siteData.guidelines.checklist.map(function (i) { return i.group; })));
  container.innerHTML = groups.map(function (g) {
    const items = siteData.guidelines.checklist.filter(function (i) { return i.group === g; });
    return (
      '<div class="col-md-6"><h4 class="h6 fw-bold mb-2">' + escapeHtml(g) + '</h4>' +
      items.map(function (item) {
        return (
          '<label class="checklist-row">' +
          '<input type="checkbox" class="form-check-input mt-1 flex-shrink-0" data-chk="' + escapeHtml(item.id) + '" ' + (checklistState[item.id] ? "checked" : "") + '>' +
          '<span class="small">' + escapeHtml(item.label) + '</span></label>'
        );
      }).join("") +
      '</div>'
    );
  }).join("");
  updateChecklistProgress();
}

function updateChecklistProgress() {
  const total = siteData ? siteData.guidelines.checklist.length : 0;
  const done = siteData ? siteData.guidelines.checklist.filter(function (i) { return Boolean(checklistState[i.id]); }).length : 0;
  const pct = total ? Math.round((done / total) * 100) : 0;
  const txt = document.getElementById("checklistProgressText");
  const bar = document.getElementById("checklistProgressBar");
  if (txt) txt.textContent = done + " / " + total + " completed";
  if (bar) {
    bar.style.width = pct + "%";
    bar.setAttribute("aria-valuenow", String(pct));
  }
}

// ---------------- EVENT BINDINGS (Single Delegated Setup — No Duplicates) ----------------
function setupEvents() {
  const $ = window.jQuery;

  // Theme Toggle (persisted and synced with presentation & report pages)
  $("#themeToggleBtn").on("click", function () {
    currentTheme = currentTheme === "light" ? "dark" : "light";
    $("html").attr("data-theme", currentTheme);
    try {
      localStorage.setItem("alpine-ascents-theme", currentTheme);
    } catch (e) {}
  });

  // jQuery fadeIn / fadeOut Dropdown Menu
  $(".dropdown-fade").on("mouseenter", function () {
    if (window.innerWidth >= 992) {
      $(this).find(".dropdown-menu-alpine").stop(true, true).fadeIn(180);
    }
  }).on("mouseleave", function () {
    if (window.innerWidth >= 992) {
      $(this).find(".dropdown-menu-alpine").stop(true, true).fadeOut(160);
    }
  });

  $("#guideDropdown").on("click", function (e) {
    if (window.innerWidth < 992) {
      e.preventDefault();
      $(this).next(".dropdown-menu-alpine").stop(true, true).fadeToggle(180);
    }
  });

  // Delegated smooth scrolling for all navigation & in-page links
  $(document).on("click", "[data-jump]", function (e) {
    const targetId = this.dataset.jump;
    const tab = this.dataset.tab;
    const targetEl = document.getElementById(targetId);

    if (tab) {
      renderGuideTab(tab, true);
    }
    if (targetEl) {
      e.preventDefault();
      $("html, body").stop().animate({ scrollTop: $(targetEl).offset().top - 60 }, 520);
    }

    $(".nav-link-alpine").each(function () {
      const match = this.dataset.jump === targetId;
      $(this).toggleClass("active", match);
      if (match) $(this).addClass("clicked");
    });

    // Close dropdown & mobile menu cleanly after click
    $(".dropdown-menu-alpine").fadeOut(140);
    if (window.innerWidth < 992) {
      const menuEl = document.getElementById("mainMenu");
      if (menuEl && menuEl.classList.contains("show") && typeof bootstrap !== "undefined") {
        const inst = bootstrap.Collapse.getInstance(menuEl);
        if (inst) inst.hide();
      }
    }

    if (targetId === "clubs" && clubsMap) {
      setTimeout(function () { clubsMap.invalidateSize(); }, 550);
    }
  });

  // Guide Tabs
  $(document).on("click", ".guide-tab-btn", function () {
    renderGuideTab(this.dataset.guideTab, true);
  });

  // Records Controls (delegated to prevent duplicate handlers)
  $(document).on("click", "[data-rec-cat]", function () {
    recordCategory = this.dataset.recCat;
    renderRecords();
  });
  $("#recordSearchInput").on("input", function () {
    recordSearch = this.value;
    renderRecords();
  });
  $("#sortYearBtn").on("click keydown", function (e) {
    if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
    if (e.type === "keydown") e.preventDefault();
    recordSortAsc = !recordSortAsc;
    renderRecords();
  });

  // Clubs Controls
  $("#clubRegionFilter").on("change", function () {
    clubRegion = this.value;
    renderClubs();
  });
  $("#locateUserBtn").on("click", function () {
    locateUser(true);
  });
  $(document).on("click", ".club-item", function () {
    const id = this.dataset.club;
    selectedClubId = id;
    highlightClubRow(id);
    const target = siteData && siteData.clubs.find(function (c) { return c.id === id; });
    const marker = clubMarkers.find(function (m) { return m.clubId === id; });
    if (target && clubsMap) {
      clubsMap.flyTo([target.lat, target.lng], 6);
      if (marker) setTimeout(function () { marker.openPopup(); }, 400);
    }
  });

  // Gallery Filter & Modal
  $(document).on("click", "[data-g-filter]", function () {
    galleryFilter = this.dataset.gFilter;
    renderGallery();
  });
  $(document).on("click", ".gallery-card", function () {
    openGalleryModal(this.dataset.media);
  });
  $("#mediaModal").on("hidden.bs.modal", function () {
    document.getElementById("mediaModalBody").innerHTML = "";
  });

  // Latest Developments Modal
  $(document).on("click", "[data-dev]", function () {
    const dev = siteData && siteData.developments[Number(this.dataset.dev)];
    if (!dev || !articleModal) return;
    document.getElementById("articleModalMeta").textContent = dev.date + " · " + dev.topic;
    document.getElementById("articleModalTitle").textContent = dev.title;
    document.getElementById("articleModalSummary").textContent = dev.summary;
    document.getElementById("articleModalDetail").textContent = dev.detail;
    articleModal.show();
  });

  // Destination cards & modal jump action
  $(document).on("click", "[data-dest-id]", function () {
    openDestinationModal(this.dataset.destId);
  });
  $("#destinationModalJumpBtn").on("click", function () {
    if (!activeDestination) return;
    const dest = activeDestination;
    if (destinationModal) destinationModal.hide();

    if (dest.targetSection === "records") {
      recordCategory = "All";
      recordSearch = dest.targetQuery || "";
      const input = document.getElementById("recordSearchInput");
      if (input) input.value = recordSearch;
      renderRecords();
    } else if (dest.targetSection === "guide" && dest.targetTab) {
      renderGuideTab(dest.targetTab, true);
    }

    const targetEl = document.getElementById(dest.targetSection);
    if (targetEl) {
      setTimeout(function () {
        $("html, body").stop().animate({ scrollTop: $(targetEl).offset().top - 60 }, 520);
      }, 220);
    }
  });

  // Checklist checkboxes & reset
  $(document).on("change", "[data-chk]", function () {
    checklistState[this.dataset.chk] = this.checked;
    saveChecklist();
    updateChecklistProgress();
  });
  $("#resetChecklistBtn").on("click", function () {
    checklistState = {};
    saveChecklist();
    renderChecklist();
  });

  // Contact Form Validation & Feedback
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    const name = $("#contactName").val().trim();
    const email = $("#contactUserEmail").val().trim();
    const subject = $("#contactSubject").val().trim();
    const message = $("#contactMessage").val().trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const $feedback = $("#contactFormFeedback");

    if (!name || !email || !subject || !message) {
      $feedback.removeClass("d-none").text("Please fill in all fields before submitting.").hide().fadeIn(180);
      return;
    }
    if (!emailPattern.test(email)) {
      $feedback.removeClass("d-none").text("Please enter a valid email address.").hide().fadeIn(180);
      return;
    }

    $feedback
      .removeClass("d-none")
      .text("Thank you, " + name + ". Your message passed validation. Note: actual email delivery requires connecting a backend mail server.")
      .hide()
      .fadeIn(220);
    this.reset();
  });
}

// ---------------- RENDER ALL JSON SECTIONS ----------------
function renderAllData() {
  renderAboutAndContact();
  renderDestinations();
  renderGuideTab(currentGuideTab, false);
  renderRecords();
  initClubsMap();
  renderStories();
  renderGallery();
  renderDevelopments();
  renderGuidelines();
}

// ---------------- LOAD JSON WITH FETCH() + SAFE FALLBACK ----------------
function loadSiteData() {
  if (location.protocol.startsWith("http")) {
    fetch("data/mountaineering.json")
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (json) {
        siteData = json;
        renderAllData();
      })
      .catch(function () {
        if (window.MOUNTAINEERING_DATA) {
          siteData = window.MOUNTAINEERING_DATA;
          renderAllData();
        }
      });
  } else if (window.MOUNTAINEERING_DATA) {
    // When opened directly via file://, browsers block fetch() CORS requests.
    siteData = window.MOUNTAINEERING_DATA;
    renderAllData();
  }
}

// ---------------- START APPLICATION ----------------
function startApp() {
  const yearEl = document.getElementById("footerYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  setupVisitorCounter();
  updateTicker();
  setInterval(updateTicker, 1000);

  // Only check real geolocation automatically if permission was ALREADY granted earlier
  if (navigator.geolocation && navigator.permissions && navigator.permissions.query) {
    navigator.permissions.query({ name: "geolocation" }).then(function (result) {
      if (result.state === "granted") {
        locateUser(false);
      } else if (result.state === "denied") {
        locationStatus = "Unavailable (permission denied)";
        updateTicker();
      }
    }).catch(function () {});
  }

  try {
    const savedTheme = localStorage.getItem("alpine-ascents-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      currentTheme = savedTheme;
      document.documentElement.setAttribute("data-theme", currentTheme);
    }
  } catch (e) {}

  if (typeof bootstrap !== "undefined") {
    const mediaEl = document.getElementById("mediaModal");
    const articleEl = document.getElementById("articleModal");
    const destEl = document.getElementById("destinationModal");
    if (mediaEl) mediaModal = new bootstrap.Modal(mediaEl);
    if (articleEl) articleModal = new bootstrap.Modal(articleEl);
    if (destEl) destinationModal = new bootstrap.Modal(destEl);
  }

  startHeroCanvas();
  startMountainWireframe();
  setupHeroInteractions();
  setupShowcase();
  setupEvents();
  loadSiteData();
}

document.addEventListener("DOMContentLoaded", startApp);
