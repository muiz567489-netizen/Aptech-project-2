# Alpine Ascents — Mountaineering Information Portal

## 1. Project Introduction

**Alpine Ascents** is a responsive single-page mountaineering information portal developed as an Aptech HTML5 eProject. It provides climbers, students, and outdoor enthusiasts with structured information about mountaineering history, climbing styles, technical skills, sheltering options, objective mountain hazards, landmark records, global mountaineering organizations, camp success stories, gallery media, recent field developments, general safety guidelines, and contact information.

## 2. Project Objectives

- Build a user-friendly, responsive single-page website using core front-end web technologies.
- Organize mountaineering reference data in clean, structured JSON (`data/mountaineering.json`).
- Provide smooth navigation with hover/active link states and fade-in/fade-out dropdown and chapter transitions using **jQuery**.
- Display global mountaineering organizations on an interactive map with **HTML5 Geolocation API** distance sorting.
- Implement a live continuous bottom scrolling ticker displaying current date, time, and permission-gated GPS location.
- Include a top-right visitor counter beside the brand logo image.

## 3. Technologies Used

- **HTML5** — semantic markup, Canvas 2D, and Geolocation API
- **CSS3** — responsive layouts, custom properties (light/dark themes), CSS sticky scroll wipe, and marquee ticker animation
- **Bootstrap 5.3.3** — responsive grid, navbar collapse, modals, tables, and form controls
- **Bootstrap Icons 1.11.3** — clean UI icons
- **JavaScript (ES6)** — dynamic JSON rendering, canvas visuals, records filtering/sorting, checklist persistence, and geolocation math (Haversine formula)
- **jQuery 3.7.1** — smooth scrolling navigation, fade-in/fade-out dropdown menu, chapter transitions, delegated events, and contact form validation
- **Leaflet 1.9.4** — interactive world map for mountaineering organizations (OpenStreetMap / CARTO tiles)
- **JSON** — structured data store (`data/mountaineering.json`) with offline fallback (`js/data.js`)

## 4. Folder Structure

```text
alpine-ascents/
├── index.html                  # Main single-page application entry file
├── README.md                   # Project documentation
├── package.json                # Minimal dev-server & lint scripts
├── vite.config.js              # Optional local dev server / preview copy config
├── css/
│   ├── style.css                           # Main portal stylesheet (light/dark themes, animations)
│   ├── Alpine_Ascents_Presentation.pptx    # Editable 12-slide PowerPoint presentation
│   └── Alpine_Ascents_Project_Report.docx  # Formatted A4 Microsoft Word project report
├── js/
│   ├── data.js                             # Offline fallback dataset (used if fetch() fails on file://)
│   └── script.js                           # Core JavaScript & jQuery interactivity
├── data/
│   └── mountaineering.json                 # Primary JSON data store
└── assets/
    ├── logo.svg                # Alpine Ascents logo mark
    ├── fonts/                  # Local DM Sans & DM Mono fonts
    └── images/                 # Mountaineering photography assets
```

## 5. Installation Instructions

No framework installation or build step is required to view the website.

- Ensure all folders (`css/`, `js/`, `data/`, `assets/`) remain in the same directory alongside `index.html`.
- An internet connection is recommended to load CDN libraries (Bootstrap 5, jQuery 3.7.1, Bootstrap Icons, Leaflet), map tiles, and embedded gallery videos. Local fonts and all project images load directly from `assets/`.

## 6. How to Run the Project

### Option A — Local Web Server (Recommended for JSON `fetch()`)
Using a local server allows `fetch('data/mountaineering.json')` to run cleanly without browser `file://` CORS restrictions:

- **VS Code Live Server**: Right-click `index.html` → **Open with Live Server**.
- **Python**: Run `python -m http.server 8000` in the project folder and visit `http://localhost:8000`.
- **Node / Vite**: Run `npm install && npm run dev` and open `http://localhost:3000`.

### Option B — Opening `index.html` Directly
You can also double-click `index.html` directly in Chrome, Edge, or Firefox. If the browser blocks `fetch('data/mountaineering.json')` on the `file://` protocol, the app automatically falls back to `js/data.js` so all sections still render.

## 7. Features and Functionalities

1. **Home & Interactive Hero** — Animated mountain contour canvas, 3D pointer-tilt hero stage, and discipline scene switcher (`Summit Ridge`, `Glacier Ice`, `High Col Camp`).
2. **About Mountaineering** — Sport overview and four linked navigation pillars loaded from JSON.
3. **Scroll-Driven 4-Chapter Showcase** — Full-viewport sticky showcase that wipes smoothly between chapters as you scroll, with clickable dot navigation.
4. **Popular Mountaineering Destinations** — Responsive 2×2 showcase of Mount Everest, K2, Mont Blanc, and Denali with photography, elevation, location, descriptions, and detail modals linking to related records or guide chapters.
5. **Mountaineering Guide** — Five chapters (`History`, `Types & Styles`, `Techniques`, `Sheltering`, `Hazards`) loaded from JSON with jQuery `fadeOut()` / `fadeIn()` transitions.
6. **Mountaineering Records** — Category filter buttons, live search (peak, holder, region, or year), and clickable Year sorting.
7. **Organizations & Clubs Map** — Interactive Leaflet map with individual markers, clickable popups, region filter, and HTML5 Geolocation API distance sorting (`Locate Me`).
8. **Expedition Success Stories** — Highlight cards showcasing organized camp outcomes and participant feedback.
9. **Photo & Video Gallery** — Filterable media archive with Bootstrap lightbox modal for photos and responsive video modal with a direct YouTube fallback link.
10. **Latest Developments** — Modern alpinism briefs with a reader modal.
11. **General Guidelines & Pre-Climb Checklist** — Safety principles and an interactive 12-item checklist saved in `localStorage`.
12. **Contact Section** — Headquarters info from JSON and a jQuery-validated inquiry form.
13. **Light / Dark Theme Toggle** — Switches cleanly between Alpine Mineral (light) and Alpine Basalt (dark) palettes.
14. **Visitor Counter & Live Ticker** — Top-right browser-local visit counter beside the logo and fixed bottom scrolling ticker displaying live date, time, and permission-gated location.

## 8. Known Limitations (Features Requiring a Backend)

- **Visitor Counter**: Uses browser `localStorage` + `sessionStorage` to avoid counting page navigations as new visits. It only tracks visits on the current browser/device and does **not** represent global visitors across users. A real global counter requires a backend database and API endpoint.
- **Contact Form Delivery**: Performs full client-side validation and shows confirmation feedback, but does **not** actually send emails. Real email delivery requires a backend mail service (e.g., Node.js/PHP SMTP or form endpoint).
- **Dynamic Content Editing / User Accounts**: Mountaineering records, clubs, and articles are read from static JSON (`data/mountaineering.json`). Adding/editing records online or supporting user logins requires a backend server and database.
- **Geolocation Availability**: HTML5 Geolocation requires user permission and HTTPS (or `localhost`). If denied or unavailable, exact coordinates are not shown and no fake location is invented.
- **Embedded Videos & Map Tiles**: Require internet access. Some networks or browsers may restrict embedded YouTube iframes; a direct YouTube link is provided inside the modal.

## 9. Browser Compatibility

Tested and structured for modern versions of:
- Google Chrome
- Microsoft Edge
- Mozilla Firefox
- Safari
