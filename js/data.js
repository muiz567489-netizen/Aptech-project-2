// Mountaineering JSON Data (offline fallback if fetch() is blocked on file://)
window.MOUNTAINEERING_DATA = {
  "site": {
    "name": "Alpine Ascents",
    "tagline": "International Mountaineering Knowledge & Expedition Portal",
    "summary": "Mountaineering is the discipline of ascending high peaks across rock, snow, and glacier terrain—combining physical endurance, technical rope craft, weather judgment, and self-reliance.",
    "founded": 1986,
    "email": "expeditions@alpineascents-portal.org",
    "phone": "+1 (206) 378-1927",
    "headquarters": "Seattle, Washington, USA"
  },
  "overviewHighlights": [
    {
      "number": "01",
      "title": "Five Core Disciplines",
      "text": "Structured guides covering mountaineering history, climbing styles, technical rope and ice skills, alpine sheltering, and objective mountain hazards.",
      "target": "#guide"
    },
    {
      "number": "02",
      "title": "Verified Summit Records",
      "text": "Searchable ledger of landmark first ascents, speed climbs, altitude milestones, and historic expeditions across all seven continents.",
      "target": "#records"
    },
    {
      "number": "03",
      "title": "Global Clubs & Live Map",
      "text": "Interactive world map powered by HTML5 Geolocation API showing major mountaineering organizations, distances from your position, and camp stories.",
      "target": "#clubs"
    },
    {
      "number": "04",
      "title": "Readiness & Safety",
      "text": "Field-tested general guidelines, Leave No Trace ethics, and an interactive pre-climb preparation checklist saved directly in your browser.",
      "target": "#guidelines"
    }
  ],
  "history": [
    {
      "year": "1786",
      "title": "First Ascent of Mont Blanc",
      "location": "French Alps · 4,808 m",
      "climbers": "Jacques Balmat & Michel-Gabriel Paccard",
      "description": "Widely recognized as the birth of modern mountaineering, Balmat and Paccard reached the highest peak in Western Europe without fixed ropes or modern ice gear."
    },
    {
      "year": "1857",
      "title": "Founding of the Alpine Club",
      "location": "London, United Kingdom",
      "climbers": "William Mathews, John Ball & peers",
      "description": "The world's first dedicated mountaineering club ushered in the Golden Age of Alpinism, formalizing journals, route maps, and guiding standards."
    },
    {
      "year": "1865",
      "title": "Conquest of the Matterhorn",
      "location": "Swiss–Italian Border · 4,478 m",
      "climbers": "Edward Whymper & team",
      "description": "A dramatic milestone that demonstrated both the technical ambition of alpine rock climbing and the unforgiving consequences of rope failure during descent."
    },
    {
      "year": "1950",
      "title": "First 8,000-Meter Peak Summited",
      "location": "Annapurna I, Nepal · 8,091 m",
      "climbers": "Maurice Herzog & Louis Lachenal",
      "description": "Humanity crossed the 8,000 m barrier for the first time, inaugurating the Himalayan expedition era of high-altitude siege climbing."
    },
    {
      "year": "1953",
      "title": "First Ascent of Mount Everest",
      "location": "Nepal–Tibet Border · 8,849 m",
      "climbers": "Tenzing Norgay & Sir Edmund Hillary",
      "description": "On May 29, 1953, Norgay and Hillary reached Earth's highest summit via the Southeast Ridge, transforming global interest in high-altitude exploration."
    },
    {
      "year": "1978",
      "title": "Everest Without Supplemental Oxygen",
      "location": "Himalaya · 8,849 m",
      "climbers": "Reinhold Messner & Peter Habeler",
      "description": "Defying prevailing medical predictions, the pair proved humans could survive and climb in the Death Zone above 8,000 m relying solely on ambient air."
    },
    {
      "year": "1986–Present",
      "title": "Modern Alpine Style & Eco-Expeditions",
      "location": "Global Ranges",
      "climbers": "International Guiding Community",
      "description": "Today's climbers prioritize lightweight alpine-style ascents, satellite weather routing, rigorous Leave No Trace stewardship, and accredited guiding safety."
    }
  ],
  "styles": [
    {
      "id": "alpine",
      "name": "Alpine Style",
      "altitude": "3,000 – 8,000 m",
      "teamSize": "2 – 4 climbers",
      "pace": "Fast & self-contained",
      "description": "Climbers carry all food, fuel, shelter, and protection in a single push without pre-stocking camps or laying fixed ropes. Demands high skill and efficiency.",
      "bestFor": "Experienced teams pursuing technical ridges and steep faces in good weather windows."
    },
    {
      "id": "expedition",
      "name": "Expedition (Siege) Style",
      "altitude": "6,000 – 8,849 m",
      "teamSize": "6 – 20+ climbers & guides",
      "pace": "Multi-week phased",
      "description": "Establishes stocked base camp and numbered high camps linked by fixed ropes. Allows thorough acclimatization rotations and retreat margins in harsh climates.",
      "bestFor": "Eight-thousand-meter peaks, polar ranges, and guided commercial ascents."
    },
    {
      "id": "rock",
      "name": "Traditional & Free Alpine Rock",
      "altitude": "1,500 – 5,000 m",
      "teamSize": "2 climbers",
      "pace": "Single to multi-day",
      "description": "Focuses on ascending steep granite or limestone walls using hands, feet, and removable protection (cams, nuts, slings) placed as the leader climbs.",
      "bestFor": "Dry summer faces in Chamonix, Yosemite, Patagonia, and the Dolomites."
    },
    {
      "id": "ice",
      "name": "Ice & Mixed Climbing",
      "altitude": "2,000 – 6,500 m",
      "teamSize": "2 climbers",
      "pace": "Technical pitch-by-pitch",
      "description": "Combines frozen waterfalls, steep alpine névé, and bare rock using forged steel crampons, twin technical ice axes, and hollow ice screws.",
      "bestFor": "Winter gullies, north faces, and glacier headwalls."
    },
    {
      "id": "skimo",
      "name": "Ski Mountaineering (Skimo)",
      "altitude": "2,000 – 5,500 m",
      "teamSize": "2 – 6 skiers",
      "pace": "High vertical efficiency",
      "description": "Uses alpine touring skis with removable climbing skins to ascend glaciated peaks efficiently, transitioning to crampons on exposed crests before skiing down.",
      "bestFor": "Haute Route traverses, volcanic summits, and spring snowpacks."
    },
    {
      "id": "trekking",
      "name": "High-Altitude Glacier Trekking",
      "altitude": "2,500 – 6,200 m",
      "teamSize": "4 – 12 trekkers",
      "pace": "Steady & acclimatized",
      "description": "Entry discipline involving roped glacier travel, basic crampon footwork, and snow slopes without extreme vertical pitches.",
      "bestFor": "Mount Rainier, Island Peak, Kilimanjaro, and foundational climbing schools."
    }
  ],
  "techniques": [
    {
      "id": "belay",
      "name": "Belaying & Dynamic Rope Work",
      "category": "Safety Systems",
      "summary": "Controlling a dynamic climbing rope through a friction device anchored to solid rock, snow, or ice to arrest a partner's fall safely.",
      "steps": [
        "Tie in with a rewoven Figure-Eight Follow-Through knot dressed flat with a 15 cm tail.",
        "Complete the partner check: harness buckles, knot integrity, belay device orientation, and locking carabiner gate.",
        "Keep the brake hand firmly below the device at all times—never release the brake strand.",
        "Use standardized verbal commands: 'On belay?', 'Belay on', 'Climbing', 'Climb on'."
      ]
    },
    {
      "id": "self-arrest",
      "name": "Crampon Footwork & Self-Arrest",
      "category": "Snow & Ice",
      "summary": "Using balanced French-technique foot placement to prevent slips, and immediately pivoting onto an ice axe pick to halt an uncontrolled snow slide.",
      "steps": [
        "Walk with feet shoulder-width apart to avoid snagging inner crampon points on opposite gaiters.",
        "Keep crampons flat against moderate slopes (French technique) and engage front points only on steep ice.",
        "If sliding, roll face-down toward the slope with the axe adze at the shoulder and pick planted diagonally across the chest.",
        "Lift crampon toes off the snow during arrest so points do not catch and flip the body."
      ]
    },
    {
      "id": "crevasse",
      "name": "Glacier Travel & Crevasse Rescue",
      "category": "Glacier Craft",
      "summary": "Preventing hidden crevasse falls through disciplined rope spacing and executing mechanical pulley systems (3:1 Z-pulley) for extraction.",
      "steps": [
        "Maintain taut rope spacing of 10–15 meters between roped teammates and keep rescue prusiks clipped to your harness.",
        "Upon a fall, immediately drop into self-arrest position and shout 'Falling!' so teammates absorb the shock.",
        "Build a deadman or T-slot snow anchor perpendicular to the fall line and transfer the load off your harness.",
        "Pad the crevasse lip with a pack or axe, drop a haul loop, or rig a 3:1 Z-pulley to raise the climber."
      ]
    },
    {
      "id": "acclimatization",
      "name": "Staged Acclimatization",
      "category": "Physiology",
      "summary": "Allowing the body to increase red blood cell production and ventilatory drive gradually so climbers perform safely in lower oxygen pressure.",
      "steps": [
        "Above 3,000 m, limit net sleeping-altitude gain to roughly 300–500 meters per day.",
        "Follow the 'climb high, sleep low' rotation principle with a rest day every 3 to 4 days.",
        "Hydrate continuously (3–4 liters daily) and maintain balanced carbohydrate intake even when appetite drops.",
        "Monitor morning resting pulse and Lake Louise symptom scores before advancing higher."
      ]
    },
    {
      "id": "navigation",
      "name": "Route Finding & Whiteout Navigation",
      "category": "Orientation",
      "summary": "Combining topographic maps, magnetic compass bearings, altimeters, and GPS tracks to stay on safe terrain when fog or snow obscures visibility.",
      "steps": [
        "Record key waypoints, bearings, and turnaround times on paper before leaving camp.",
        "Cross-check barometric altimeter elevation against contour lines at every saddle or ridge junction.",
        "In low visibility on glaciers, use a pacing count plus compass bearing while the front climber probes snow bridges.",
        "Carry spare lithium batteries for GPS devices inside an insulated inner jacket pocket."
      ]
    }
  ],
  "sheltering": [
    {
      "type": "Four-Season Expedition Dome Tent",
      "rating": "Extreme wind & snow load",
      "weight": "2.8 – 4.2 kg",
      "capacity": "2 – 3 climbers",
      "description": "Geodesic aluminum-pole dome design that sheds heavy snowfall and withstands 90+ km/h ridge gusts. Anchored with snow stakes, buried stuff sacks, or ice screws.",
      "tip": "Always build a low curved wind wall perpendicular to prevailing gusts and keep roof vents cracked to limit condensation."
    },
    {
      "type": "Base Camp Communal Dome",
      "rating": "Multi-week base support",
      "weight": "12 – 28 kg",
      "capacity": "6 – 12 climbers",
      "description": "Standing-height expedition shelters serving as dining halls, medical stations, radio hubs, and weather-briefing rooms at glacier base camps.",
      "tip": "Pitch on flat moraine or compacted snow leveled carefully away from active serac fall or drainage channels."
    },
    {
      "type": "Bivouac (Bivy) Sack",
      "rating": "Emergency & ultralight fast-pack",
      "weight": "240 – 650 g",
      "capacity": "1 climber",
      "description": "Waterproof, breathable shell enveloping a single sleeping bag for minimal ledge camps or forced overnight stops high on rock and ice faces.",
      "tip": "Select a model with a face hood vent and secure your pack beneath your legs to insulate against frozen rock."
    },
    {
      "type": "Snow Cave & Quinzee",
      "rating": "Sub-zero insulation (0°C inside)",
      "weight": "Shovel only",
      "capacity": "2 – 4 climbers",
      "description": "Excavated directly into deep consolidated snow drifts or compacted mounds. Dead air trapped in thick snow walls shields climbers completely from hurricane winds.",
      "tip": "Raise the sleeping platform above the entrance tunnel so cold dense air sinks away, and poke a ski-pole breathing hole through the ceiling."
    },
    {
      "type": "Alpine Refuge & Mountain Hut",
      "rating": "Structured high-alpine shelter",
      "weight": "Permanent structure",
      "capacity": "15 – 120 guests",
      "description": "Operated across Europe, New Zealand, Japan, and North America by alpine clubs, offering bunks, warm meals, radio weather updates, and emergency blankets.",
      "tip": "Reserve bunks ahead of peak summer windows, bring a lightweight liner sheet, and respect quiet hours starting at 22:00 for dawn departures."
    }
  ],
  "hazards": [
    {
      "name": "Avalanches",
      "severity": "Critical",
      "nature": "Snowpack Instability",
      "description": "Rapid slides of snow slabs triggered by fresh storm loading, wind drift, solar warming, or a climber's weight on slopes between 30° and 45°.",
      "prevention": "Check regional avalanche bulletins daily, avoid convex terrain traps, space travelers one at a time across suspect slopes, and carry transceiver, probe, and shovel."
    },
    {
      "name": "Altitude Sickness (AMS / HAPE / HACE)",
      "severity": "Critical",
      "nature": "Physiological",
      "description": "Progressive hypoxia above 2,500 m causing headache, nausea, and insomnia (AMS), which can escalate to fluid in the lungs (HAPE) or brain swelling (HACE).",
      "prevention": "Ascend slowly, stay hydrated, recognize early ataxia or persistent dry cough immediately, and descend at least 500–1,000 m without delay."
    },
    {
      "name": "Crevasses & Seracs",
      "severity": "High",
      "nature": "Glacial Terrain",
      "description": "Deep fractures in moving glaciers often hidden by fragile snow bridges, alongside towering overhanging ice towers (seracs) that collapse unpredictably.",
      "prevention": "Travel roped on glaciers, move swiftly beneath serac zones during cold pre-dawn hours, and keep constant tension on the rope between partners."
    },
    {
      "name": "Hypothermia & Frostbite",
      "severity": "High",
      "nature": "Cold Exposure",
      "description": "Core body temperature dropping below 35°C from wet layers and wind chill, combined with freezing tissue injury in fingers, toes, nose, and cheeks.",
      "prevention": "Use moisture-wicking layering (never cotton), swap damp gloves early, eat calorie-dense snacks, and shelter immediately at the onset of uncontrollable shivering."
    },
    {
      "name": "Sudden Storms & Lightning",
      "severity": "High",
      "nature": "Weather",
      "description": "Rapid afternoon convective buildup, whiteout winds, and exposed ridge lightning strikes on metal hardware and summit crosses.",
      "prevention": "Use alpine starts (02:00–04:00) to descend high ridges before noon storms, honor strict turnaround times, and crouch low away from single tall rocks if caught."
    },
    {
      "name": "Rockfall & Objective Debris",
      "severity": "Moderate–High",
      "nature": "Gravity Hazard",
      "description": "Loose stones loosened by freeze-thaw cycles, wind, rain, or climbers higher on the route funneling rapidly down gullies and couloirs.",
      "prevention": "Wear a certified climbing helmet continuously in alpine terrain, cross gullies before morning sun melts holding ice, and call 'Rock!' loudly if debris falls."
    }
  ],
  "records": [
    {
      "category": "First Ascent",
      "achievement": "Mount Everest (8,849 m)",
      "holder": "Tenzing Norgay & Sir Edmund Hillary",
      "year": 1953,
      "region": "Himalaya, Nepal/Tibet",
      "metric": "8,849 m"
    },
    {
      "category": "First Ascent",
      "achievement": "K2 (8,611 m)",
      "holder": "Achille Compagnoni & Lino Lacedelli",
      "year": 1954,
      "region": "Karakoram, Pakistan",
      "metric": "8,611 m"
    },
    {
      "category": "First Ascent",
      "achievement": "First Winter Ascent of K2",
      "holder": "10-member Nepali Sherpa Team",
      "year": 2021,
      "region": "Karakoram, Pakistan",
      "metric": "8,611 m (Winter)"
    },
    {
      "category": "Altitude & Endurance",
      "achievement": "First to Summit All 14 Eight-Thousanders",
      "holder": "Reinhold Messner",
      "year": 1986,
      "region": "Himalaya & Karakoram",
      "metric": "14 × 8,000 m"
    },
    {
      "category": "Altitude & Endurance",
      "achievement": "Most Mount Everest Summits",
      "holder": "Kami Rita Sherpa",
      "year": 2024,
      "region": "Khumbu, Nepal",
      "metric": "30 summits"
    },
    {
      "category": "Altitude & Endurance",
      "achievement": "Most Women's Everest Summits",
      "holder": "Lhakpa Sherpa",
      "year": 2022,
      "region": "Khumbu, Nepal",
      "metric": "10 summits"
    },
    {
      "category": "Speed Record",
      "achievement": "Fastest Ascent of All 14 Eight-Thousanders",
      "holder": "Kristin Harila & Tenjen Lama Sherpa",
      "year": 2023,
      "region": "Himalaya & Karakoram",
      "metric": "92 days"
    },
    {
      "category": "Speed Record",
      "achievement": "Mont Blanc Round Trip (Chamonix)",
      "holder": "Kilian Jornet",
      "year": 2013,
      "region": "French Alps",
      "metric": "4 h 57 m"
    },
    {
      "category": "Speed Record",
      "achievement": "The Nose, El Capitan (Yosemite)",
      "holder": "Alex Honnold & Tommy Caldwell",
      "year": 2018,
      "region": "Sierra Nevada, USA",
      "metric": "1 h 58 m 07 s"
    },
    {
      "category": "Historic Milestone",
      "achievement": "First Woman to Summit Mount Everest",
      "holder": "Junko Tabei",
      "year": 1975,
      "region": "Khumbu, Nepal",
      "metric": "8,849 m"
    },
    {
      "category": "Historic Milestone",
      "achievement": "First Seven Summits Completion",
      "holder": "Richard Bass",
      "year": 1985,
      "region": "All 7 Continents",
      "metric": "7 peaks"
    },
    {
      "category": "Historic Milestone",
      "achievement": "Fastest Solo Ascent of Everest (North Ridge)",
      "holder": "Hans Kammerlander (North Ridge Solo)",
      "year": 1996,
      "region": "Tibet Side",
      "metric": "16 h 45 m"
    }
  ],
  "clubs": [
    {
      "id": "aai",
      "name": "Alpine Ascents International",
      "city": "Seattle, WA, USA",
      "region": "North America",
      "founded": 1986,
      "lat": 47.6245,
      "lng": -122.3567,
      "specialties": "Mount Rainier, Denali, Seven Summits, Glacier School",
      "expeditions": "Everest, Aconcagua, Kilimanjaro, North Cascades",
      "website": "https://www.alpineascents.com",
      "description": "Premier guided mountaineering school and international expedition outfitter setting modern safety and guiding benchmarks across six continents."
    },
    {
      "id": "aac",
      "name": "American Alpine Club",
      "city": "Golden, CO, USA",
      "region": "North America",
      "founded": 1902,
      "lat": 39.7549,
      "lng": -105.2211,
      "specialties": "Grants, Conservation, Safety Reports, Rescue Insurance",
      "expeditions": "Rocky Mountains, Alaska Range, Yosemite, Andes",
      "website": "https://americanalpineclub.org",
      "description": "National nonprofit uniting climbers through annual accident reports, conservation advocacy, alpine huts, and exploration grants."
    },
    {
      "id": "acuk",
      "name": "The Alpine Club",
      "city": "London, United Kingdom",
      "region": "Europe",
      "founded": 1857,
      "lat": 51.5236,
      "lng": -0.0752,
      "specialties": "Historic Archives, Alpine Journal, Lectures",
      "expeditions": "European Alps, Scottish Highlands, Greater Ranges",
      "website": "https://www.alpine-club.org.uk",
      "description": "The world's oldest mountaineering organization, stewarding over 165 years of expedition literature, cartography, and alpine heritage."
    },
    {
      "id": "sac",
      "name": "Swiss Alpine Club (SAC-CAS)",
      "city": "Bern, Switzerland",
      "region": "Europe",
      "founded": 1863,
      "lat": 46.948,
      "lng": 7.4474,
      "specialties": "153 Mountain Huts, Training Courses, Trail Network",
      "expeditions": "Bernese Oberland, Valais Alps, Matterhorn, Monte Rosa",
      "website": "https://www.sac-cas.ch",
      "description": "Maintains an extensive network of solar-powered high-alpine refuges, youth climbing academies, and avalanche safety education programs."
    },
    {
      "id": "caf",
      "name": "Compagnie des Guides de Chamonix",
      "city": "Chamonix, France",
      "region": "Europe",
      "founded": 1821,
      "lat": 45.9237,
      "lng": 6.8694,
      "specialties": "Mont Blanc Guiding, Technical Alpinism, Haute Route",
      "expeditions": "Mont Blanc Massif, Aiguille du Midi, Grand Paradiso",
      "website": "https://www.chamonix-guides.com",
      "description": "The oldest guiding company in the world, operating year-round rock, ice, ski-mountaineering, and high-altitude expeditions out of Chamonix."
    },
    {
      "id": "hmi",
      "name": "Himalayan Mountaineering Institute",
      "city": "Darjeeling, India",
      "region": "Asia",
      "founded": 1954,
      "lat": 27.0583,
      "lng": 88.2557,
      "specialties": "Basic & Advanced Mountaineering Courses, Museum",
      "expeditions": "Sikkim Himalaya, Kangchenjunga Region, Stok Kangri",
      "website": "https://hmidarjeeling.com",
      "description": "Established to honor the 1953 Everest ascent, with Tenzing Norgay as its founding Director of Field Training, educating thousands of climbers annually."
    },
    {
      "id": "nma",
      "name": "Nepal Mountaineering Association",
      "city": "Kathmandu, Nepal",
      "region": "Asia",
      "founded": 1973,
      "lat": 27.7172,
      "lng": 85.324,
      "specialties": "Trekking Peak Permits, Rescue, Sherpa Training",
      "expeditions": "Everest, Island Peak, Mera Peak, Manaslu, Lobuche",
      "website": "https://www.nepalmountaineering.org",
      "description": "National alpine body advancing sustainable Himalayan tourism, climber certification, climbing permits, and the International Mountain Museum in Pokhara."
    },
    {
      "id": "jac",
      "name": "Japanese Alpine Club",
      "city": "Tokyo, Japan",
      "region": "Asia",
      "founded": 1905,
      "lat": 35.6946,
      "lng": 139.7347,
      "specialties": "Winter Alpinism, Ecological Preservation, Expeditions",
      "expeditions": "Northern Japan Alps, Mount Fuji, Karakoram, Andes",
      "website": "https://jac1.or.jp",
      "description": "Asia's pioneering alpine society promoting safe four-season climbing, route mapping, and international expedition cooperation."
    },
    {
      "id": "nzac",
      "name": "New Zealand Alpine Club",
      "city": "Christchurch, New Zealand",
      "region": "Oceania",
      "founded": 1891,
      "lat": -43.5321,
      "lng": 172.6362,
      "specialties": "Southern Alps Huts, Glaciology, Volunteer Guiding",
      "expeditions": "Aoraki / Mount Cook, Mount Aspiring, Tasman Glacier",
      "website": "https://alpineclub.org.nz",
      "description": "Champions safe alpine exploration across New Zealand's rugged Southern Alps through hut stewardship, training grants, and local sections."
    },
    {
      "id": "caam",
      "name": "Club Andino Bariloche",
      "city": "Bariloche, Argentina",
      "region": "South America",
      "founded": 1931,
      "lat": -41.1335,
      "lng": -71.3103,
      "specialties": "Andean Refuges, Mountain Rescue, Ski Touring",
      "expeditions": "Cerro Tronador, Fitz Roy, Aconcagua Approaches",
      "website": "https://www.clubandino.org",
      "description": "South America's premier alpine club maintaining high-Andean mountain shelters, volunteer rescue brigades, and youth mountaineering schools."
    }
  ],
  "stories": [
    {
      "title": "Mount Rainier Kautz Glacier Camp",
      "camp": "North Cascades, USA · 4,392 m",
      "year": "Summer 2025",
      "team": "12 First-Time Glacier Climbers & 4 Guides",
      "outcome": "100% summit success rate with zero cold injuries over a 4-day progression.",
      "quote": "Practicing self-arrest and rope travel at 3,000 meters turned nervousness into steady confidence when we pushed onto the steep ice chute before dawn.",
      "author": "Elena Rostova, Participant",
      "image": "assets/images/basecamp-team.jpg"
    },
    {
      "title": "Mera Peak Acclimatization Expedition",
      "camp": "Hinku Valley, Nepal · 6,476 m",
      "year": "Autumn 2025",
      "team": "9 International Members & Sherpa Support",
      "outcome": "Complete team ascent above 6,400 m with daily pulse-oximetry screening.",
      "quote": "Holding an extra acclimatization day at Khare camp let every single climber enjoy sunrise across five eight-thousanders under clear skies.",
      "author": "Rajesh Thapa, Lead Expedition Guide",
      "image": "assets/images/himalaya-ridge.jpg"
    },
    {
      "title": "Chamonix Granite & Ridge Progression",
      "camp": "Mont Blanc Massif, France · 3,842 m",
      "year": "July 2025",
      "team": "8 Intermediate Alpine Rock Climbers",
      "outcome": "Completed three classic multi-pitch ridges using zero fixed gear left behind.",
      "quote": "Learning rapid anchor building and pacing on exposed granite transformed how our rope team manages alpine turnaround times.",
      "author": "David Lindholm, Club Member",
      "image": "assets/images/rock-climbing.jpg"
    }
  ],
  "gallery": [
    {
      "id": "g1",
      "kind": "photo",
      "category": "Summits",
      "title": "Golden Hour Ridge Approach",
      "location": "Western Alps · 4,150 m",
      "src": "assets/images/hero-summit.jpg",
      "caption": "A two-person rope team ascending a sunlit knife-edge glacier ridge under calm morning conditions prior to the midday cloud build-up."
    },
    {
      "id": "g2",
      "kind": "photo",
      "category": "Techniques",
      "title": "Vertical Glacier Ice Lead",
      "location": "Mont Blanc Massif · 3,680 m",
      "src": "assets/images/ice-technique.jpg",
      "caption": "Technical front-pointing with twin forged ice axes and hollow steel ice screw protection on steep blue glacier ice."
    },
    {
      "id": "g3",
      "kind": "photo",
      "category": "Sheltering",
      "title": "High Col Dusk Camp",
      "location": "Karakoram Range · 5,240 m",
      "src": "assets/images/alpine-shelter.jpg",
      "caption": "Geodesic four-season dome tent anchored securely on a windy snow saddle as granite spires catch the last twilight glow."
    },
    {
      "id": "g4",
      "kind": "photo",
      "category": "Summits",
      "title": "Above the Himalayan Sea of Clouds",
      "location": "Khumbu Region, Nepal · 6,120 m",
      "src": "assets/images/himalaya-ridge.jpg",
      "caption": "Dawn summit push tracing a narrow snow arête high above the valley cloud deck."
    },
    {
      "id": "g5",
      "kind": "photo",
      "category": "Techniques",
      "title": "Traditional Alpine Granite Pitch",
      "location": "Valais Alps, Switzerland · 2,940 m",
      "src": "assets/images/rock-climbing.jpg",
      "caption": "Climber placing removable protection in clean granite cracks with sweeping glacial valleys stretching below."
    },
    {
      "id": "g6",
      "kind": "photo",
      "category": "Sheltering",
      "title": "Base Camp Crew Briefing",
      "location": "Everest Approach · 4,800 m",
      "src": "assets/images/basecamp-team.jpg",
      "caption": "Expedition team reviewing daily acclimatization rotations and weather bulletins outside base camp domes."
    },
    {
      "id": "g7",
      "kind": "video",
      "category": "Techniques",
      "title": "Self-Arrest & Crampon Fundamentals",
      "location": "Training Film · 06:42",
      "duration": "06:42",
      "src": "assets/images/ice-technique.jpg",
      "videoUrl": "https://www.youtube-nocookie.com/embed/L3K9-q1793A",
      "caption": "Field demonstration explaining flat-footed French technique, rope management, and the four-position ice axe self-arrest."
    },
    {
      "id": "g8",
      "kind": "video",
      "category": "Summits",
      "title": "High-Altitude Expedition Documentary",
      "location": "Expedition Film · 11:18",
      "duration": "11:18",
      "src": "assets/images/himalaya-ridge.jpg",
      "videoUrl": "https://www.youtube-nocookie.com/embed/d0yGdNEWdn0",
      "caption": "Behind-the-scenes look at acclimatization rotations, glacier camp logistics, and dawn ridge travel above 6,000 meters."
    },
    {
      "id": "g9",
      "kind": "video",
      "category": "Sheltering",
      "title": "Pitching a Four-Season Tent in High Wind",
      "location": "Gear Clinic · 05:15",
      "duration": "05:15",
      "src": "assets/images/alpine-shelter.jpg",
      "videoUrl": "https://www.youtube-nocookie.com/embed/2Vv-BfVoq4g",
      "caption": "Step-by-step anchor deadman technique, wind-wall construction, and condensation control inside alpine dome shelters."
    }
  ],
  "developments": [
    {
      "date": "2026",
      "topic": "Equipment",
      "title": "Ultralight Dyneema & Carbon-Matrix Fabrics",
      "summary": "Next-generation expedition packs and single-wall shelters drop base weights by 35–45% while improving tear strength in sub-zero windstorms.",
      "detail": "Ultra-high-molecular-weight polyethylene (UHMWPE / Dyneema) laminates do not absorb moisture, preventing packs and ropes from freezing stiff during multi-day alpine pushes. Combined with hollow carbon tent poles and forged alloy crampons, climbers can move faster and spend less time exposed to objective hazards."
    },
    {
      "date": "2026",
      "topic": "Safety & Comms",
      "title": "Two-Way Satellite SOS & Direct-to-Cell Beacons",
      "summary": "Pocket-sized satellite messengers and modern smartphones now deliver real-time GPS breadcrumbing and emergency dispatch from remote glaciated valleys.",
      "detail": "Paired with low-Earth-orbit satellite constellations, expedition leaders receive continuous barometric pressure updates, localized wind-shear forecasts, and two-way medical consultations directly from base or high camp without relying on VHF repeaters."
    },
    {
      "date": "2025",
      "topic": "Forecasting",
      "title": "High-Resolution Alpine Weather Modeling",
      "summary": "Machine-learning weather ensembles now predict micro-climate summit windows down to 1 km terrain resolution up to 96 hours in advance.",
      "detail": "Historically, summit pushes relied on broad synoptic charts that missed localized jet-stream gusts around towering peaks. Modern ensembles combine satellite telemetry with high-altitude station data, giving teams far clearer go/no-go decision windows."
    },
    {
      "date": "2025",
      "topic": "Sustainability",
      "title": "Biodegradable Waste Bags & Solar Mountain Huts",
      "summary": "Major clubs and national parks now enforce pack-it-out waste protocols and retrofit alpine refuges with solar micro-grids and meltwater filtration.",
      "detail": "Across Mount Rainier, Denali, Chamonix, and Everest Base Camp, expeditions carry engineered clean-mountain waste bags, swap kerosene stoves for efficient canister hybrids, and contribute to annual glacier clean-up campaigns that have removed tons of historic debris."
    },
    {
      "date": "2025",
      "topic": "Avalanche Tech",
      "title": "Electronic Supercapacitor Avalanche Airbags",
      "summary": "Battery-powered fan airbags replace single-use compressed gas canisters, allowing multiple test deployments and unrestricted commercial air travel.",
      "detail": "Using fast-charging supercapacitors rated to -30°C, modern avalanche packs inflate a 150-liter buoyancy balloon in under four seconds, dramatically improving survival odds during slab releases."
    },
    {
      "date": "2024",
      "topic": "Physiology",
      "title": "Smart Oxygen Regulators & Continuous SpO2 Patches",
      "summary": "Demand-flow oxygen valves synchronize flow with inhalation to stretch cylinder duration, paired with wearable patches alerting guides to early hypoxia.",
      "detail": "By metering oxygen only when the climber inhales rather than continuously, regulators cut cylinder weight nearly in half for high-altitude rescue teams while reducing frostbite risks around frozen face masks."
    }
  ],
  "guidelines": {
    "principles": [
      {
        "title": "Turnaround Time Discipline",
        "text": "Agree on a firm summit turnaround time before departure. The summit is only halfway—most mountaineering accidents happen during descent when fatigue peaks."
      },
      {
        "title": "Leave No Trace Ethics",
        "text": "Pack out all food wrappers, spent fuel canisters, tape, and human waste in designated alpine zones. Respect fragile tundra flora and wildlife corridors."
      },
      {
        "title": "Check Three Forecasts",
        "text": "Cross-reference wind speed at summit elevation, freezing level, and avalanche danger ratings the evening before and morning of every climb."
      },
      {
        "title": "Climb Within Your Experience",
        "text": "Build progressive fluency on local crags and moderate glacier courses before attempting steep technical faces or high-altitude peaks above 5,000 meters."
      },
      {
        "title": "Always File a Trip Plan",
        "text": "Leave your exact route, vehicle description, emergency contact, and overdue return deadline with a trusted person or ranger station."
      },
      {
        "title": "Medical & Rescue Readiness",
        "text": "Carry a tailored wilderness first-aid kit, understand emergency shelter building, and verify alpine rescue insurance coverage before international travel."
      }
    ],
    "checklist": [
      {
        "id": "chk1",
        "group": "Navigation & Safety",
        "label": "Topographic map, compass, and offline GPS route downloaded"
      },
      {
        "id": "chk2",
        "group": "Navigation & Safety",
        "label": "Satellite messenger or charged headlamp with spare lithium batteries"
      },
      {
        "id": "chk3",
        "group": "Navigation & Safety",
        "label": "Avalanche transceiver (fresh batteries), probe, and compact shovel"
      },
      {
        "id": "chk4",
        "group": "Technical Gear",
        "label": "UIAA-certified climbing helmet, harness, and locking carabiners"
      },
      {
        "id": "chk5",
        "group": "Technical Gear",
        "label": "Dry-treated dynamic rope, prusik cords, and belay device"
      },
      {
        "id": "chk6",
        "group": "Technical Gear",
        "label": "Fitted crampons (checked against boots) and ice axe"
      },
      {
        "id": "chk7",
        "group": "Clothing & Shelter",
        "label": "Moisture-wicking base layer, insulating fleece/down, and waterproof shell"
      },
      {
        "id": "chk8",
        "group": "Clothing & Shelter",
        "label": "Two pairs of gloves (light liner + insulated waterproof shell)"
      },
      {
        "id": "chk9",
        "group": "Clothing & Shelter",
        "label": "Emergency bivy sack or four-season tent with snow stakes"
      },
      {
        "id": "chk10",
        "group": "Health & Nutrition",
        "label": "Minimum 2–3 L insulated water capacity + stove for melting snow"
      },
      {
        "id": "chk11",
        "group": "Health & Nutrition",
        "label": "High-calorie trail rations (3,500+ kcal/day) and electrolyte packets"
      },
      {
        "id": "chk12",
        "group": "Health & Nutrition",
        "label": "UV400 glacier sunglasses, SPF 50+ sunscreen, and wilderness first-aid kit"
      }
    ]
  },
  "destinations": [
    {
      "id": "everest",
      "name": "Mount Everest",
      "location": "Nepal / Tibet (Himalaya)",
      "elevation": "8,849 m",
      "range": "Mahalangur Himal",
      "firstAscent": "1953 · Tenzing Norgay & Sir Edmund Hillary",
      "season": "April – May (Pre-monsoon)",
      "difficulty": "Extreme Altitude",
      "image": "assets/images/dest-everest.jpg",
      "alt": "Mount Everest rising above morning clouds at golden sunrise",
      "description": "Earth's highest peak above sea level, renowned for its South Col and North Ridge expedition routes through extreme altitude terrain.",
      "detail": "Standing at 8,849 m on the border between Nepal and Tibet, Mount Everest attracts experienced high-altitude expeditions each spring. Successful ascents require staged acclimatization rotations across Base Camp, the Khumbu Icefall, Western Cwm, and South Col before entering the Death Zone above 8,000 m.",
      "targetSection": "records",
      "targetQuery": "Everest",
      "actionLabel": "View Everest Records"
    },
    {
      "id": "k2",
      "name": "K2",
      "location": "Pakistan (Karakoram)",
      "elevation": "8,611 m",
      "range": "Baltoro Muztagh",
      "firstAscent": "1954 · Achille Compagnoni & Lino Lacedelli",
      "season": "June – August",
      "difficulty": "Technical & Severe",
      "image": "assets/images/dest-k2.jpg",
      "alt": "K2 rising steeply above Baltoro Glacier in the Karakoram range",
      "description": "The world's second-highest summit, famed for its steep pyramidal rock and ice walls, demanding technical routes, and volatile weather.",
      "detail": "Located in the remote Karakoram range of Gilgit-Baltistan, Pakistan, K2 rises dramatically above the Baltoro Glacier. Its standard Abruzzi Spur route involves sustained mixed climbing, objective icefall hazards beneath the Bottleneck, and narrow weather windows—earning its reputation as one of mountaineering's toughest climbs.",
      "targetSection": "records",
      "targetQuery": "K2",
      "actionLabel": "View K2 Records"
    },
    {
      "id": "mont-blanc",
      "name": "Mont Blanc",
      "location": "France / Italy (Alps)",
      "elevation": "4,808 m",
      "range": "Mont Blanc Massif",
      "firstAscent": "1786 · Jacques Balmat & Michel-Gabriel Paccard",
      "season": "June – September",
      "difficulty": "Moderate Alpine",
      "image": "assets/images/dest-mont-blanc.jpg",
      "alt": "Mont Blanc snow dome and granite spires above Chamonix valley",
      "description": "Western Europe's highest peak and the birthplace of modern alpinism, celebrated for accessible glacier routes and iconic granite ridges.",
      "detail": "Rising above Chamonix (France) and Courmayeur (Italy), Mont Blanc offers classic glaciated terrain linked by high-alpine refuges. Its 1786 first ascent launched modern mountaineering, and routes like the Goûter and Trois Monts remain foundational objectives for aspiring alpinists.",
      "targetSection": "guide",
      "targetTab": "history",
      "actionLabel": "Read Alpine History"
    },
    {
      "id": "denali",
      "name": "Denali",
      "location": "Alaska, USA",
      "elevation": "6,190 m",
      "range": "Alaska Range",
      "firstAscent": "1913 · Hudson Stuck, Harry Karstens & team",
      "season": "May – June",
      "difficulty": "Extreme Cold & Endurance",
      "image": "assets/images/dest-denali.jpg",
      "alt": "Denali massif rising over Alaskan glacial rivers and tundra",
      "description": "North America's tallest summit, prized for its immense vertical relief, sub-arctic storms, and fully self-supported glacier expedition climbing.",
      "detail": "Located inside Denali National Park, Alaska, Denali boasts one of the greatest base-to-summit vertical rises on Earth. Climbers on the West Buttress route haul sleds across the Kahiltna Glacier, endure sub-zero winds amplified by high latitude, and practice strict Leave No Trace clean-mountain protocols.",
      "targetSection": "guide",
      "targetTab": "techniques",
      "actionLabel": "Explore Glacier Skills"
    }
  ]
};
