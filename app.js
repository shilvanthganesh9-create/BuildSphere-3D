 /* ==========================================================================
   BuildSphere 3D - Architectural, Civil & Electrical Engineering Studio
   Master Complete Application Script (Unreduced: 65 Civil + 100 Electrical +
   Open-Interface Multi-Floor 3D Builder, Realistic Balcony & Surroundings)
   ========================================================================== */

const State = {
  activeView: 'login-view',
  selectedLocation: {
    name: 'Kalaburagi, Karnataka, India',
    lat: 17.3297,
    lng: 76.8343
  },
  config: {
    plotSize: '40x60',
    floors: 2,                  // 1, 2, 3, or 4 floors dynamically built
    bhk: 3,                     // 2, 3, or 4 BHK room layout
    bathType: 'all-attached',
    parking: 'single',          // 'single', 'double', 'none'
    balconyType: 'panoramic',   // 'panoramic', 'wrap-around', 'terrace-pergola', 'none'
    surroundings: 'pool-garden',// 'standard-lawn', 'pool-garden', 'zen-courtyard'
    styleIndex: 0               // 0 to 9 architectural facade styles
  },
  currentHouseIndex: 0,
  houseIsGenerated: false,
  mapMinimized: false,
  autoRotate: false,
  orbitRadius: 30,
  orbitHeight: 11,
  fppActive: false,

  // Default to Open-Interface View so floors, rooms & balconies are clearly visible
  activeInspectionMode: 'open-interface', // 'open-interface', 'exploded', 'exterior', 'floor-0', 'floor-1', 'floor-2'
  constructionTimeline: null,

  // Civil Consequence System
  activeCivilCategory: 'all',
  activeCivilBrand: 'all',
  selectedCivilIds: new Set(),

  // Electrical Consequence System
  activeCategoryFilter: 'all',
  activeBrandFilter: 'all',
  selectedApplianceIds: new Set(),

  // Safe Plain Vector for FPP Player
  fppPos: { x: -3.8, y: 1.65, z: 8.5 },
  fppYaw: Math.PI,
  fppPitch: 0,
  keys: { KeyW: false, KeyA: false, KeyS: false, KeyD: false }
};

// ==========================================================================
// 1. DEDICATED VECTOR PRODUCT ENGINE (ALL 17 CIVIL & ELECTRICAL VISUALS)
// ==========================================================================
function generateProductSVG(type, brandName) {
  let inner = '';

  switch (type) {
    // --- CIVIL CONSEQUENCE: 6 FLAGSHIP CEMENT BRANDS ---
    case 'cement-ultratech':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <polygon points="55,18 145,18 152,118 48,118" fill="#facc15" stroke="#991b1b" stroke-width="2"/>
        <rect x="48" y="18" width="104" height="10" fill="#991b1b"/>
        <rect x="48" y="108" width="104" height="10" fill="#991b1b"/>
        <rect x="52" y="40" width="96" height="36" rx="4" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>
        <text x="100" y="56" font-size="10" font-family="sans-serif" font-weight="bold" fill="#ffffff" text-anchor="middle">ULTRATECH</text>
        <text x="100" y="69" font-size="6.5" font-family="sans-serif" font-weight="bold" fill="#fef08a" text-anchor="middle">ADITYA BIRLA GROUP</text>
        <rect x="62" y="82" width="76" height="16" rx="3" fill="#0f172a"/>
        <text x="100" y="93" font-size="8" font-family="monospace" font-weight="bold" fill="#facc15" text-anchor="middle">50 KG • 4.8/5</text>
        <text x="100" y="135" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">YELLOW + RED CEMENT BAG</text>
      `;
      break;

    case 'cement-ambuja':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <polygon points="55,18 145,18 152,118 48,118" fill="#f97316" stroke="#1e3a8a" stroke-width="2"/>
        <rect x="48" y="18" width="104" height="10" fill="#1e3a8a"/>
        <rect x="48" y="108" width="104" height="10" fill="#1e3a8a"/>
        <rect x="52" y="40" width="96" height="36" rx="4" fill="#1d4ed8" stroke="#ffffff" stroke-width="1.5"/>
        <text x="100" y="56" font-size="10" font-family="sans-serif" font-weight="bold" fill="#ffffff" text-anchor="middle">AMBUJA CEMENT</text>
        <text x="100" y="69" font-size="6.5" font-family="sans-serif" font-weight="bold" fill="#fef08a" text-anchor="middle">MICRO-PORE WATERPROOF</text>
        <rect x="62" y="82" width="76" height="16" rx="3" fill="#0f172a"/>
        <text x="100" y="93" font-size="8" font-family="monospace" font-weight="bold" fill="#38bdf8" text-anchor="middle">50 KG • 4.7/5</text>
        <text x="100" y="135" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">ORANGE + BLUE CEMENT BAG</text>
      `;
      break;

    case 'cement-acc':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <polygon points="55,18 145,18 152,118 48,118" fill="#f8fafc" stroke="#1d4ed8" stroke-width="2"/>
        <rect x="48" y="18" width="104" height="10" fill="#1d4ed8"/>
        <rect x="48" y="108" width="104" height="10" fill="#1d4ed8"/>
        <rect x="52" y="40" width="96" height="36" rx="4" fill="#dc2626" stroke="#1d4ed8" stroke-width="1.5"/>
        <text x="100" y="56" font-size="10" font-family="sans-serif" font-weight="bold" fill="#ffffff" text-anchor="middle">ACC CEMENT</text>
        <text x="100" y="69" font-size="6.5" font-family="sans-serif" font-weight="bold" fill="#fef08a" text-anchor="middle">SURAKSHA / CONCRETE+</text>
        <rect x="62" y="82" width="76" height="16" rx="3" fill="#0f172a"/>
        <text x="100" y="93" font-size="8" font-family="monospace" font-weight="bold" fill="#f8fafc" text-anchor="middle">50 KG • 4.6/5</text>
        <text x="100" y="135" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">RED + WHITE + BLUE BAG</text>
      `;
      break;

    case 'cement-dalmia':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <polygon points="55,18 145,18 152,118 48,118" fill="#1e3a8a" stroke="#eab308" stroke-width="2"/>
        <rect x="48" y="18" width="104" height="10" fill="#eab308"/>
        <rect x="48" y="108" width="104" height="10" fill="#eab308"/>
        <rect x="52" y="40" width="96" height="36" rx="4" fill="#16a34a" stroke="#ffffff" stroke-width="1.5"/>
        <text x="100" y="56" font-size="10" font-family="sans-serif" font-weight="bold" fill="#ffffff" text-anchor="middle">DALMIA CEMENT</text>
        <text x="100" y="69" font-size="6.5" font-family="sans-serif" font-weight="bold" fill="#fef08a" text-anchor="middle">DSP + INFRA PRO</text>
        <rect x="62" y="82" width="76" height="16" rx="3" fill="#0f172a"/>
        <text x="100" y="93" font-size="8" font-family="monospace" font-weight="bold" fill="#4ade80" text-anchor="middle">50 KG • 4.5/5</text>
        <text x="100" y="135" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">BLUE + GREEN + YELLOW BAG</text>
      `;
      break;

    case 'cement-jsw':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <polygon points="55,18 145,18 152,118 48,118" fill="#0284c7" stroke="#22c55e" stroke-width="2"/>
        <rect x="48" y="18" width="104" height="10" fill="#22c55e"/>
        <rect x="48" y="108" width="104" height="10" fill="#22c55e"/>
        <rect x="52" y="40" width="96" height="36" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
        <text x="100" y="56" font-size="10" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">JSW CEMENT</text>
        <text x="100" y="69" font-size="6.5" font-family="sans-serif" font-weight="bold" fill="#4ade80" text-anchor="middle">COMPCEM GREEN SLAG</text>
        <rect x="62" y="82" width="76" height="16" rx="3" fill="#090d16"/>
        <text x="100" y="93" font-size="8" font-family="monospace" font-weight="bold" fill="#38bdf8" text-anchor="middle">50 KG • 4.4/5</text>
        <text x="100" y="135" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">SOLID BLUE SLAG BAG</text>
      `;
      break;

    case 'cement-bangur':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <polygon points="55,18 145,18 152,118 48,118" fill="#eab308" stroke="#2563eb" stroke-width="2"/>
        <rect x="48" y="18" width="104" height="10" fill="#2563eb"/>
        <rect x="48" y="108" width="104" height="10" fill="#2563eb"/>
        <rect x="52" y="40" width="96" height="36" rx="4" fill="#16a34a" stroke="#ffffff" stroke-width="1.5"/>
        <text x="100" y="56" font-size="10" font-family="sans-serif" font-weight="bold" fill="#ffffff" text-anchor="middle">BANGUR CEMENT</text>
        <text x="100" y="69" font-size="6.5" font-family="sans-serif" font-weight="bold" fill="#fef08a" text-anchor="middle">MAGNA • ROCKSTRONG</text>
        <rect x="62" y="82" width="76" height="16" rx="3" fill="#0f172a"/>
        <text x="100" y="93" font-size="8" font-family="monospace" font-weight="bold" fill="#facc15" text-anchor="middle">50 KG • 4.3/5</text>
        <text x="100" y="135" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">YELLOW + GREEN + BLUE BAG</text>
      `;
      break;

    // --- CIVIL CONSEQUENCE: STRUCTURAL & FINISHING MATERIAL VISUALS ---
    case 'civil-steel':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <rect x="34" y="30" width="132" height="14" rx="7" fill="#64748b" stroke="#cbd5e1" stroke-width="1.5"/>
        <rect x="34" y="54" width="132" height="14" rx="7" fill="#475569" stroke="#cbd5e1" stroke-width="1.5"/>
        <rect x="34" y="78" width="132" height="14" rx="7" fill="#334155" stroke="#cbd5e1" stroke-width="1.5"/>
        <line x1="48" y1="30" x2="56" y2="44" stroke="#f8fafc" stroke-width="2"/>
        <line x1="72" y1="30" x2="80" y2="44" stroke="#f8fafc" stroke-width="2"/>
        <line x1="96" y1="30" x2="104" y2="44" stroke="#f8fafc" stroke-width="2"/>
        <line x1="120" y1="30" x2="128" y2="44" stroke="#f8fafc" stroke-width="2"/>
        <line x1="144" y1="30" x2="152" y2="44" stroke="#f8fafc" stroke-width="2"/>
        <rect x="55" y="98" width="90" height="16" rx="3" fill="#0f172a"/>
        <text x="100" y="109" font-size="7.5" font-family="monospace" font-weight="bold" fill="#facc15" text-anchor="middle">Fe550D • IS 1786</text>
        <text x="100" y="135" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">RIBBED TMT STEEL REBARS</text>
      `;
      break;

    case 'civil-sand':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <polygon points="100,28 162,110 38,110" fill="#d97706" stroke="#fbbf24" stroke-width="2"/>
        <polygon points="100,28 142,110 58,110" fill="#f59e0b" opacity="0.75"/>
        <rect x="56" y="86" width="88" height="16" rx="3" fill="#0f172a"/>
        <text x="100" y="97" font-size="7.5" font-family="monospace" font-weight="bold" fill="#fef08a" text-anchor="middle">ZONE-II • IS 383</text>
        <text x="100" y="135" font-size="8" font-family="sans-serif" font-weight="bold" fill="#f59e0b" text-anchor="middle">GRADED M-SAND / P-SAND</text>
      `;
      break;

    case 'civil-aggregate':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <polygon points="65,45 95,30 120,48 110,80 60,78" fill="#64748b" stroke="#cbd5e1" stroke-width="1.5"/>
        <polygon points="95,48 135,38 152,72 125,98 88,88" fill="#475569" stroke="#cbd5e1" stroke-width="1.5"/>
        <polygon points="48,65 85,58 102,95 68,108 42,92" fill="#94a3b8" stroke="#0f172a" stroke-width="1.5"/>
        <rect x="54" y="94" width="92" height="16" rx="3" fill="#0f172a"/>
        <text x="100" y="105" font-size="7.5" font-family="monospace" font-weight="bold" fill="#38bdf8" text-anchor="middle">20MM / 12MM • IS 383</text>
        <text x="100" y="135" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">CRUSHED GRANITE AGGREGATE</text>
      `;
      break;

    case 'civil-block':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <polygon points="42,48 115,24 162,38 89,62" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
        <polygon points="42,48 89,62 89,112 42,98" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>
        <polygon points="89,62 162,38 162,88 89,112" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
        <text x="125" y="78" font-size="8.5" font-family="sans-serif" font-weight="bold" fill="#0f172a" text-anchor="middle">AAC BLOCK</text>
        <text x="100" y="135" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">LIGHTWEIGHT AAC BLOCK • IS 2185</text>
      `;
      break;

    case 'civil-brick':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <polygon points="42,48 115,24 162,38 89,62" fill="#ea580c" stroke="#7c2d12" stroke-width="1.5"/>
        <polygon points="42,48 89,62 89,112 42,98" fill="#c2410c" stroke="#7c2d12" stroke-width="1.5"/>
        <polygon points="89,62 162,38 162,88 89,112" fill="#9a3412" stroke="#7c2d12" stroke-width="1.5"/>
        <circle cx="85" cy="44" r="4" fill="#7c2d12"/>
        <circle cx="105" cy="38" r="4" fill="#7c2d12"/>
        <circle cx="125" cy="32" r="4" fill="#7c2d12"/>
        <text x="100" y="135" font-size="8" font-family="sans-serif" font-weight="bold" fill="#fb923c" text-anchor="middle">POROTHERM CLAY BLOCK • IS 1077</text>
      `;
      break;

    case 'civil-rmc':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <rect x="34" y="62" width="42" height="36" rx="4" fill="#334155" stroke="#94a3b8" stroke-width="1.5"/>
        <polygon points="78,36 142,48 162,86 78,86" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
        <rect x="30" y="94" width="136" height="8" rx="2" fill="#0f172a"/>
        <circle cx="52" cy="106" r="10" fill="#090d16" stroke="#94a3b8" stroke-width="2.5"/>
        <circle cx="118" cy="106" r="10" fill="#090d16" stroke="#94a3b8" stroke-width="2.5"/>
        <circle cx="144" cy="106" r="10" fill="#090d16" stroke="#94a3b8" stroke-width="2.5"/>
        <text x="118" y="72" font-size="9" font-family="monospace" font-weight="bold" fill="#0f172a" text-anchor="middle">M25 / M30</text>
        <text x="100" y="135" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">READY-MIX CONCRETE • IS 4926</text>
      `;
      break;

    case 'civil-tile':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <rect x="44" y="22" width="96" height="88" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
        <rect x="54" y="30" width="96" height="88" rx="4" fill="#e2e8f0" stroke="#0284c7" stroke-width="2"/>
        <path d="M 62,45 Q 95,75 130,50 T 144,105" fill="none" stroke="#94a3b8" stroke-width="2"/>
        <text x="102" y="76" font-size="8.5" font-family="sans-serif" font-weight="bold" fill="#0f172a" text-anchor="middle">800 x 800 MM</text>
        <text x="100" y="135" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">GLAZED VITRIFIED FLOOR TILE</text>
      `;
      break;

    case 'civil-granite':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <rect x="38" y="24" width="124" height="90" rx="6" fill="#090d16" stroke="#f59e0b" stroke-width="2"/>
        <path d="M 45,40 Q 85,80 125,45 T 155,95" fill="none" stroke="#facc15" stroke-width="1.8"/>
        <circle cx="70" cy="55" r="2" fill="#fef08a"/>
        <circle cx="115" cy="75" r="2" fill="#fef08a"/>
        <circle cx="135" cy="45" r="2" fill="#fef08a"/>
        <text x="100" y="98" font-size="8" font-family="monospace" font-weight="bold" fill="#fef08a" text-anchor="middle">20MM MIRROR POLISH</text>
        <text x="100" y="135" font-size="8" font-family="sans-serif" font-weight="bold" fill="#f59e0b" text-anchor="middle">NATURAL GRANITE / MARBLE SLAB</text>
      `;
      break;

    case 'civil-waterproof':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <polygon points="58,34 142,34 136,114 64,114" fill="#0284c7" stroke="#facc15" stroke-width="2"/>
        <rect x="54" y="26" width="92" height="10" rx="4" fill="#facc15"/>
        <rect x="68" y="54" width="64" height="36" rx="4" fill="#0f172a"/>
        <text x="100" y="70" font-size="8.5" font-family="sans-serif" font-weight="bold" fill="#facc15" text-anchor="middle">2K POLYMER</text>
        <text x="100" y="82" font-size="6.5" font-family="monospace" fill="#38bdf8" text-anchor="middle">WATERPROOF SHIELD</text>
        <text x="100" y="135" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">ELASTOMERIC WATERPROOFING</text>
      `;
      break;

    case 'civil-paint':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <polygon points="56,36 144,36 138,114 62,114" fill="#f8fafc" stroke="#0284c7" stroke-width="2"/>
        <rect x="52" y="28" width="96" height="10" rx="4" fill="#0284c7"/>
        <path d="M 60,38 Q 100,68 140,38" fill="#10b981" opacity="0.85"/>
        <rect x="68" y="62" width="64" height="34" rx="4" fill="#0f172a"/>
        <text x="100" y="77" font-size="8" font-family="sans-serif" font-weight="bold" fill="#ffffff" text-anchor="middle">20L EMULSION</text>
        <text x="100" y="89" font-size="6.5" font-family="monospace" fill="#4ade80" text-anchor="middle">10-YR WARRANTY</text>
        <text x="100" y="135" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">INTERIOR / EXTERIOR EMULSION</text>
      `;
      break;

    case 'civil-plumbing':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <rect x="34" y="34" width="132" height="16" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
        <line x1="34" y1="42" x2="166" y2="42" stroke="#dc2626" stroke-width="2"/>
        <rect x="34" y="58" width="132" height="16" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
        <line x1="34" y1="66" x2="166" y2="66" stroke="#dc2626" stroke-width="2"/>
        <rect x="34" y="84" width="132" height="20" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
        <text x="100" y="97" font-size="7.5" font-family="monospace" font-weight="bold" fill="#0f172a" text-anchor="middle">SDR-11 CPVC / SWR UPVC</text>
        <text x="100" y="135" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">HIGH-PRESSURE PLUMBING PIPES</text>
      `;
      break;

    case 'civil-putty':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <polygon points="56,20 144,20 150,116 50,116" fill="#f8fafc" stroke="#0284c7" stroke-width="2"/>
        <rect x="50" y="20" width="100" height="10" fill="#0284c7"/>
        <rect x="50" y="106" width="100" height="10" fill="#0284c7"/>
        <rect x="56" y="42" width="88" height="34" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
        <text x="100" y="57" font-size="9.5" font-family="sans-serif" font-weight="bold" fill="#ffffff" text-anchor="middle">WALLCARE PUTTY</text>
        <text x="100" y="69" font-size="6.5" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">WHITE CEMENT BASED</text>
        <rect x="64" y="82" width="72" height="16" rx="3" fill="#0284c7"/>
        <text x="100" y="93" font-size="8" font-family="monospace" font-weight="bold" fill="#ffffff" text-anchor="middle">40 KG • 4.9/5</text>
        <text x="100" y="135" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">SMOOTH WALL PUTTY / GYPSUM</text>
      `;
      break;

    case 'civil-adhesive':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <polygon points="56,20 144,20 150,116 50,116" fill="#e2e8f0" stroke="#16a34a" stroke-width="2"/>
        <rect x="50" y="20" width="100" height="10" fill="#16a34a"/>
        <rect x="50" y="106" width="100" height="10" fill="#16a34a"/>
        <rect x="56" y="42" width="88" height="34" rx="4" fill="#15803d" stroke="#ffffff" stroke-width="1.5"/>
        <text x="100" y="57" font-size="9.5" font-family="sans-serif" font-weight="bold" fill="#ffffff" text-anchor="middle">TILE ADHESIVE</text>
        <text x="100" y="69" font-size="6.5" font-family="sans-serif" font-weight="bold" fill="#fef08a" text-anchor="middle">POLYMER MODIFIED</text>
        <rect x="64" y="82" width="72" height="16" rx="3" fill="#0f172a"/>
        <text x="100" y="93" font-size="8" font-family="monospace" font-weight="bold" fill="#4ade80" text-anchor="middle">20 KG • IS 15477</text>
        <text x="100" y="135" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">VITRIFIED TILE / STONE GLUE</text>
      `;
      break;

    case 'civil-tank':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <rect x="56" y="28" width="88" height="86" rx="12" fill="#f8fafc" stroke="#0284c7" stroke-width="2.5"/>
        <rect x="78" y="18" width="44" height="10" rx="3" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
        <line x1="56" y1="50" x2="144" y2="50" stroke="#cbd5e1" stroke-width="2.5"/>
        <line x1="56" y1="72" x2="144" y2="72" stroke="#cbd5e1" stroke-width="2.5"/>
        <line x1="56" y1="94" x2="144" y2="94" stroke="#cbd5e1" stroke-width="2.5"/>
        <rect x="66" y="55" width="68" height="16" rx="3" fill="#0284c7"/>
        <text x="100" y="66" font-size="8" font-family="monospace" font-weight="bold" fill="#ffffff" text-anchor="middle">1000L 4-LAYER</text>
        <text x="100" y="135" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">UV ANTIBACTERIAL WATER TANK</text>
      `;
      break;

    case 'civil-window':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <rect x="38" y="24" width="124" height="88" rx="4" fill="#f8fafc" stroke="#64748b" stroke-width="3"/>
        <rect x="46" y="32" width="52" height="72" fill="#38bdf8" opacity="0.45" stroke="#0284c7" stroke-width="1.5"/>
        <rect x="102" y="32" width="52" height="72" fill="#38bdf8" opacity="0.65" stroke="#0284c7" stroke-width="1.5"/>
        <line x1="56" y1="90" x2="86" y2="45" stroke="#ffffff" stroke-width="2"/>
        <line x1="112" y1="90" x2="142" y2="45" stroke="#ffffff" stroke-width="2"/>
        <text x="100" y="135" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">UPVC WINDOW / TOUGHENED GLASS</text>
      `;
      break;

    case 'civil-door':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <rect x="62" y="20" width="76" height="96" rx="3" fill="#7c4a24" stroke="#f59e0b" stroke-width="2"/>
        <rect x="70" y="28" width="60" height="36" rx="2" fill="#9a5b2d" stroke="#542a0c" stroke-width="1.5"/>
        <rect x="70" y="72" width="60" height="36" rx="2" fill="#9a5b2d" stroke="#542a0c" stroke-width="1.5"/>
        <rect x="122" y="56" width="4" height="22" rx="2" fill="#fef08a"/>
        <text x="100" y="135" font-size="8" font-family="sans-serif" font-weight="bold" fill="#f59e0b" text-anchor="middle">TEAK / BWP MARINE FLUSH DOOR</text>
      `;
      break;

    case 'civil-default':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <rect x="42" y="26" width="116" height="84" rx="8" fill="#0f172a" stroke="#475569" stroke-width="1.5"/>
        <circle cx="100" cy="68" r="18" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
        <text x="100" y="135" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">IS CERTIFIED CIVIL MATERIAL</text>
      `;
      break;

    // --- ELECTRICAL APPLIANCES ---
    case 'socket':
      inner = `
        <rect x="20" y="10" width="160" height="130" rx="14" fill="#1e2638" stroke="#38bdf8" stroke-width="2"/>
        <rect x="35" y="25" width="70" height="100" rx="8" fill="#0f172a" stroke="#475569" stroke-width="1.5"/>
        <circle cx="70" cy="50" r="10" fill="#090d16" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="55" cy="85" r="7" fill="#090d16" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="85" cy="85" r="7" fill="#090d16" stroke="#94a3b8" stroke-width="1.5"/>
        <rect x="115" y="35" width="40" height="80" rx="6" fill="#0f172a" stroke="#475569" stroke-width="1.5"/>
        <rect x="120" y="55" width="30" height="40" rx="4" fill="#334155"/>
        <line x1="135" y1="58" x2="135" y2="70" stroke="#ef4444" stroke-width="2"/>
        <text x="100" y="136" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">3-PIN SHUTTERED SOCKET</text>
      `;
      break;

    case 'switch':
      inner = `
        <rect x="30" y="10" width="140" height="130" rx="12" fill="#1e2638" stroke="#06b6d4" stroke-width="2"/>
        <rect x="50" y="25" width="100" height="100" rx="6" fill="#0f172a" stroke="#475569" stroke-width="1.5"/>
        <rect x="60" y="35" width="80" height="80" rx="4" fill="#334155"/>
        <polygon points="60,75 140,75 135,115 65,115" fill="#1e293b"/>
        <circle cx="100" cy="48" r="4" fill="#10b981"/>
        <text x="100" y="136" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">MODULAR ROCKER SWITCH</text>
      `;
      break;

    case 'fan':
      inner = `
        <circle cx="100" cy="75" r="22" fill="#334155" stroke="#f59e0b" stroke-width="2.5"/>
        <circle cx="100" cy="75" r="9" fill="#0f172a"/>
        <path d="M 100,53 C 95,20 120,5 145,5 C 150,25 125,48 100,53 Z" fill="#b77339"/>
        <path d="M 83,87 C 55,105 35,90 20,70 C 40,60 70,72 83,87 Z" fill="#b77339"/>
        <path d="M 117,87 C 145,105 165,90 180,70 C 160,60 130,72 117,87 Z" fill="#b77339"/>
        <rect x="97" y="10" width="6" height="45" fill="#64748b"/>
        <text x="100" y="142" font-size="8" font-family="sans-serif" font-weight="bold" fill="#f59e0b" text-anchor="middle">AERODYNAMIC CEILING FAN</text>
      `;
      break;

    case 'tv':
      inner = `
        <rect x="15" y="12" width="170" height="105" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
        <rect x="20" y="17" width="160" height="95" fill="#0284c7"/>
        <path d="M 20,95 L 60,60 L 100,85 L 140,45 L 180,95 Z" fill="#0369a1"/>
        <circle cx="150" cy="35" r="8" fill="#fef08a"/>
        <rect x="96" y="117" width="8" height="16" fill="#64748b"/>
        <rect x="75" y="133" width="50" height="4" rx="2" fill="#94a3b8"/>
        <text x="100" y="145" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">4K ULTRA HD SMART OLED TV</text>
      `;
      break;

    case 'ac':
      inner = `
        <rect x="15" y="30" width="170" height="65" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
        <line x1="25" y1="80" x2="175" y2="80" stroke="#94a3b8" stroke-width="2"/>
        <rect x="135" y="42" width="40" height="20" rx="3" fill="#0f172a"/>
        <text x="155" y="56" font-size="11" font-family="monospace" font-weight="bold" fill="#10b981" text-anchor="middle">18°C</text>
        <circle cx="165" cy="70" r="2.5" fill="#38bdf8"/>
        <text x="100" y="122" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">INVERTER SPLIT AIR CONDITIONER</text>
      `;
      break;

    case 'fridge':
      inner = `
        <rect x="50" y="10" width="100" height="130" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
        <line x1="50" y1="52" x2="150" y2="52" stroke="#64748b" stroke-width="2"/>
        <rect x="58" y="25" width="4" height="20" rx="2" fill="#1e293b"/>
        <rect x="58" y="65" width="4" height="45" rx="2" fill="#1e293b"/>
        <rect x="110" y="20" width="30" height="15" rx="2" fill="#0f172a"/>
        <text x="125" y="31" font-size="7" font-family="monospace" fill="#38bdf8" text-anchor="middle">-18°C</text>
        <text x="100" y="146" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">DOUBLE DOOR REFRIGERATOR</text>
      `;
      break;

    case 'chimney':
      inner = `
        <polygon points="75,10 125,10 145,55 55,55" fill="#334155" stroke="#94a3b8" stroke-width="1.5"/>
        <rect x="30" y="55" width="140" height="30" rx="4" fill="#0f172a" stroke="#06b6d4" stroke-width="2"/>
        <rect x="45" y="85" width="110" height="10" fill="#475569"/>
        <circle cx="60" cy="70" r="3" fill="#f59e0b"/>
        <circle cx="140" cy="70" r="3" fill="#f59e0b"/>
        <text x="100" y="130" font-size="8" font-family="sans-serif" font-weight="bold" fill="#06b6d4" text-anchor="middle">AUTO-CLEAN KITCHEN CHIMNEY</text>
      `;
      break;

    case 'oven':
      inner = `
        <rect x="25" y="18" width="150" height="105" rx="8" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
        <rect x="35" y="28" width="95" height="85" rx="4" fill="#090d16" stroke="#475569" stroke-width="1.5"/>
        <line x1="45" y1="55" x2="120" y2="55" stroke="#64748b" stroke-width="1"/>
        <line x1="45" y1="75" x2="120" y2="75" stroke="#64748b" stroke-width="1"/>
        <rect x="138" y="32" width="30" height="15" rx="2" fill="#0f172a"/>
        <text x="153" y="43" font-size="8" font-family="monospace" fill="#ef4444" text-anchor="middle">02:30</text>
        <circle cx="153" cy="65" r="9" fill="#334155"/>
        <circle cx="153" cy="95" r="9" fill="#334155"/>
        <text x="100" y="138" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">MICROWAVE & GRILL OVEN</text>
      `;
      break;

    case 'washer':
      inner = `
        <rect x="40" y="10" width="120" height="130" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>
        <circle cx="100" cy="80" r="35" fill="#334155" stroke="#0284c7" stroke-width="3"/>
        <circle cx="100" cy="80" r="26" fill="#0f172a"/>
        <path d="M 85,80 Q 100,65 115,80 Q 100,95 85,80" fill="#38bdf8" opacity="0.6"/>
        <rect x="50" y="20" width="35" height="15" rx="2" fill="#cbd5e1"/>
        <circle cx="120" cy="28" r="7" fill="#64748b"/>
        <text x="100" y="146" font-size="8" font-family="sans-serif" font-weight="bold" fill="#0284c7" text-anchor="middle">FRONT LOAD WASHING MACHINE</text>
      `;
      break;

    case 'geyser':
      inner = `
        <rect x="55" y="12" width="90" height="120" rx="35" fill="#f8fafc" stroke="#0284c7" stroke-width="2.5"/>
        <rect x="85" y="55" width="30" height="15" rx="3" fill="#0f172a"/>
        <text x="100" y="66" font-size="9" font-family="monospace" fill="#ef4444" text-anchor="middle">65°C</text>
        <rect x="75" y="125" width="8" height="18" fill="#0284c7"/>
        <rect x="117" y="125" width="8" height="18" fill="#ef4444"/>
        <text x="100" y="146" font-size="8" font-family="sans-serif" font-weight="bold" fill="#0284c7" text-anchor="middle">STORAGE WATER GEYSER</text>
      `;
      break;

    case 'mcb':
      inner = `
        <rect x="40" y="10" width="120" height="130" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
        <rect x="65" y="35" width="70" height="75" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>
        <rect x="85" y="50" width="30" height="45" rx="4" fill="#ef4444"/>
        <circle cx="100" cy="22" r="5" fill="#94a3b8"/>
        <circle cx="100" cy="125" r="5" fill="#94a3b8"/>
        <text x="100" y="105" font-size="8" font-family="monospace" font-weight="bold" fill="#0f172a" text-anchor="middle">C32 10kA</text>
        <text x="100" y="145" font-size="8" font-family="sans-serif" font-weight="bold" fill="#0f172a" text-anchor="middle">MINIATURE CIRCUIT BREAKER</text>
      `;
      break;

    case 'wire':
      inner = `
        <path d="M 20,40 Q 100,10 180,40 Q 100,70 20,40" fill="none" stroke="#ef4444" stroke-width="8"/>
        <path d="M 20,65 Q 100,35 180,65 Q 100,95 20,65" fill="none" stroke="#000000" stroke-width="8"/>
        <path d="M 20,90 Q 100,60 180,90 Q 100,120 20,90" fill="none" stroke="#10b981" stroke-width="8"/>
        <circle cx="178" cy="40" r="5" fill="#d97706"/>
        <circle cx="178" cy="65" r="5" fill="#d97706"/>
        <circle cx="178" cy="90" r="5" fill="#d97706"/>
        <text x="100" y="136" font-size="8" font-family="sans-serif" font-weight="bold" fill="#f59e0b" text-anchor="middle">FR-LSH PURE COPPER WIRE</text>
      `;
      break;

    case 'smartlock':
      inner = `
        <rect x="65" y="10" width="70" height="135" rx="10" fill="#090d16" stroke="#f59e0b" stroke-width="2"/>
        <circle cx="100" cy="35" r="12" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
        <rect x="78" y="55" width="44" height="35" rx="3" fill="#0f172a"/>
        <circle cx="85" cy="63" r="2" fill="#fff"/><circle cx="100" cy="63" r="2" fill="#fff"/><circle cx="115" cy="63" r="2" fill="#fff"/>
        <circle cx="85" cy="72" r="2" fill="#fff"/><circle cx="100" cy="72" r="2" fill="#fff"/><circle cx="115" cy="72" r="2" fill="#fff"/>
        <circle cx="85" cy="81" r="2" fill="#fff"/><circle cx="100" cy="81" r="2" fill="#fff"/><circle cx="115" cy="81" r="2" fill="#fff"/>
        <rect x="88" y="98" width="55" height="14" rx="4" fill="#334155"/>
        <text x="100" y="145" font-size="7" font-family="sans-serif" font-weight="bold" fill="#f59e0b" text-anchor="middle">SMART BIOMETRIC LOCK</text>
      `;
      break;

    case 'cctv':
      inner = `
        <rect x="90" y="10" width="20" height="40" fill="#64748b"/>
        <polygon points="60,40 140,40 160,85 40,85" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
        <circle cx="100" cy="85" r="26" fill="#0f172a" stroke="#0284c7" stroke-width="2"/>
        <circle cx="100" cy="85" r="10" fill="#0284c7"/>
        <circle cx="100" cy="85" r="4" fill="#38bdf8"/>
        <text x="100" y="136" font-size="8" font-family="sans-serif" font-weight="bold" fill="#38bdf8" text-anchor="middle">2K PTZ SECURITY CAMERA</text>
      `;
      break;

    default:
      inner = `
        <circle cx="100" cy="65" r="35" fill="#fef08a" stroke="#f59e0b" stroke-width="2"/>
        <rect x="88" y="98" width="24" height="25" fill="#94a3b8"/>
        <line x1="88" y1="108" x2="112" y2="108" stroke="#475569" stroke-width="1.5"/>
        <line x1="88" y1="116" x2="112" y2="116" stroke="#475569" stroke-width="1.5"/>
        <text x="100" y="140" font-size="8" font-family="sans-serif" font-weight="bold" fill="#f59e0b" text-anchor="middle">ENERGY SAVER LED LIGHT</text>
      `;
  }

  const svgStr = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 150" width="100%" height="100%">
      <rect width="200" height="150" fill="#0d1424"/>
      ${inner}
    </svg>
  `;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgStr)}`;
}

// ==========================================================================
// 1B. EXPANDED 65-ITEM CIVIL CONSEQUENCE DATABASE (100% UNREDUCED)
// ==========================================================================
const CivilDatabase = [
  // 1. CEMENT (Items 1–6)
  { id: 1, name: "UltraTech Cement (OPC 53 / PPC — 50 kg)", brand: "UltraTech", company: "UltraTech Cement (Aditya Birla Group)", cat: "Cement", sub: "YELLOW & RED PACKAGING", spec: "Best For: Heavy RCC structures, columns, beams, and high-rise slab casting requiring high early strength.", rating: "4.8 / 5", priceBand: "₹400 – ₹470 / bag", price: 435, rooms: ["RCC Columns", "Beams", "High-Rise Slabs"], standard: "IS 269 / IS 1489", type: "cement-ultratech" },
  { id: 2, name: "Ambuja Cement (Waterproof — 50 kg)", brand: "Ambuja", company: "Ambuja Cement (Adani Group)", cat: "Cement", sub: "ORANGE & BLUE PACKAGING", spec: "Best For: Roof slabs, underground water tanks, and exterior retaining walls where moisture protection is critical.", rating: "4.7 / 5", priceBand: "₹390 – ₹460 / bag", price: 425, rooms: ["Roof Slabs", "Underground Tanks", "Retaining Walls"], standard: "IS 1489 (Part 1)", type: "cement-ambuja" },
  { id: 3, name: "ACC Suraksha Power & Concrete+ (50 kg)", brand: "ACC", company: "ACC Cement (Adani Group)", cat: "Cement", sub: "RED, WHITE & BLUE BAG", spec: "Best For: Brick masonry, general plastering, and standard residential load-bearing frames.", rating: "4.6 / 5", priceBand: "₹380 – ₹450 / bag", price: 415, rooms: ["Brick Masonry", "General Plastering", "Residential Frames"], standard: "IS 269 / IS 1489", type: "cement-acc" },
  { id: 4, name: "Dalmia DSP & Infra Pro Cement (50 kg)", brand: "Dalmia Bharat", company: "Dalmia Cement (Dalmia Bharat)", cat: "Cement", sub: "BLUE, GREEN & YELLOW", spec: "Best For: Coastal or high-salinity soil foundations, deep footings, and chloride-resistant structures.", rating: "4.5 / 5", priceBand: "₹380 – ₹440 / bag", price: 410, rooms: ["Deep Footings", "Coastal Foundations", "Substructures"], standard: "IS 269", type: "cement-dalmia" },
  { id: 5, name: "JSW Compcem Green Slag Cement (50 kg)", brand: "JSW Cement", company: "JSW Cement (JSW Group)", cat: "Cement", sub: "SOLID BLUE PACKAGING", spec: "Best For: Underground basements, substructures, and eco-friendly construction exposed to aggressive chemical soils.", rating: "4.4 / 5", priceBand: "₹350 – ₹420 / bag", price: 385, rooms: ["Underground Basements", "Substructures", "Chemical Soils"], standard: "IS 455 (PSC)", type: "cement-jsw" },
  { id: 6, name: "Bangur Magna, Rockstrong & Roofon (50 kg)", brand: "Bangur", company: "Bangur Cement (Shree Cement)", cat: "Cement", sub: "YELLOW, GREEN & BLUE", spec: "Best For: Cost-effective residential housing slabs, mass concrete pours, and general masonry work.", rating: "4.3 / 5", priceBand: "₹340 – ₹410 / bag", price: 375, rooms: ["Residential Slabs", "Mass Concrete Pours", "Masonry"], standard: "IS 269 / IS 1489", type: "cement-bangur" },

  // 2. TMT STEEL REBARS & STRUCTURAL STEEL (Items 7–11)
  { id: 7, name: "Tata Tiscon 550SD Super Ductile TMT (12mm)", brand: "Tata Tiscon", company: "Tata Steel Limited", cat: "TMT Steel", sub: "SUPER DUCTILE REBAR", spec: "Best For: Earthquake-resistant Zone-II/III/IV RCC columns, main beams, and cantilevered duplex slabs.", rating: "4.9 / 5", priceBand: "₹63 – ₹88 / kg", price: 78, rooms: ["RCC Columns", "Main Beams", "Cantilever Slabs"], standard: "IS 1786 (Fe550D)", type: "civil-steel" },
  { id: 8, name: "JSW NeoSteel Fe550D Pure TMT Bar (16mm)", brand: "JSW NeoSteel", company: "JSW Steel Limited", cat: "TMT Steel", sub: "VIRGIN IRON ORE TMT", spec: "Best For: Heavy foundation footings, plinth beams, and high-load multi-storey columns with fish-bone ribs.", rating: "4.8 / 5", priceBand: "₹65 – ₹85 / kg", price: 75, rooms: ["Foundation Footings", "Plinth Beams", "Columns"], standard: "IS 1786 (Fe550D)", type: "civil-steel" },
  { id: 9, name: "Jindal Panther Fe550D HYQST TMT Rebar (12mm)", brand: "Jindal Panther", company: "Jindal Steel & Power Ltd (JSPL)", cat: "TMT Steel", sub: "HYQST TECH REBAR", spec: "Best For: High weldability and superior bendability in residential roof slab meshes and lintel beams.", rating: "4.7 / 5", priceBand: "₹64 – ₹82 / kg", price: 73, rooms: ["Roof Slab Mesh", "Lintels", "Staircase Waist Slab"], standard: "IS 1786 (Fe550D)", type: "civil-steel" },
  { id: 10, name: "SAIL SeQR Earthquake-Resistant TMT Bar (16mm)", brand: "SAIL SeQR", company: "Steel Authority of India Limited (SAIL)", cat: "TMT Steel", sub: "SEISMIC GRADE TMT", spec: "Best For: Heavy structural frames, retaining walls, and public/residential foundations requiring high UTS/YS ratio.", rating: "4.7 / 5", priceBand: "₹62 – ₹78 / kg", price: 70, rooms: ["Retaining Walls", "Deep Footings", "Main Columns"], standard: "IS 1786 (Fe500D)", type: "civil-steel" },
  { id: 11, name: "Kamdhenu NXT Double-Rib TMT Bar (10mm)", brand: "Kamdhenu NXT", company: "Kamdhenu Limited", cat: "TMT Steel", sub: "INTERLOCK RIB TMT", spec: "Best For: Angular double-ribbed 2.5x concrete grip in two-way residential floor slabs and stirrup rings.", rating: "4.5 / 5", priceBand: "₹60 – ₹71 / kg", price: 68, rooms: ["Floor Slabs", "Beam Stirrups", "Chajja Projections"], standard: "IS 1786 (Fe500D)", type: "civil-steel" },

  // 3. SAND & FINE AGGREGATES (Items 12–14)
  { id: 12, name: "Zone-II Double-Washed Concrete M-Sand", brand: "M-Sand Zone-II", company: "Bengaluru VSI Quarry Supplier", cat: "Sand", sub: "CONCRETE GRADE SAND", spec: "Best For: Cubical VSI-crushed granite sand (0–4.75mm) with zero clay/silt for high-strength M20/M25 RCC mixes.", rating: "4.7 / 5", priceBand: "₹1,100 – ₹1,400 / T", price: 1250, rooms: ["RCC Concrete", "Footings", "Floor Screeding"], standard: "IS 383 (Zone-II)", type: "civil-sand" },
  { id: 13, name: "Triple-Washed Fine Plastering P-Sand", brand: "P-Sand Fine", company: "Bengaluru VSI Quarry Supplier", cat: "Sand", sub: "PLASTERING GRADE SAND", spec: "Best For: Ultra-fine graded sand (less than 2.36mm) for crack-free internal ceiling and exterior wall plastering.", rating: "4.6 / 5", priceBand: "₹1,300 – ₹1,650 / T", price: 1450, rooms: ["Internal Wall Plaster", "Ceiling Plaster", "Exterior Facade"], standard: "IS 1542", type: "civil-sand" },
  { id: 14, name: "UltraTech Readymix Polymer Plaster (40 kg)", brand: "UltraTech", company: "UltraTech Building Products Division", cat: "Sand", sub: "PRE-MIXED DRY MORTAR", spec: "Best For: Ready-to-use polymer-modified sand-cement plaster with minimal rebound loss and smooth finish.", rating: "4.8 / 5", priceBand: "₹260 – ₹320 / bag", price: 290, rooms: ["Brickwork Joints", "AAC Block Plastering"], standard: "IS 2250", type: "civil-sand" },

  // 4. COARSE AGGREGATES (Items 15–17)
  { id: 15, name: "20mm Angular Crushed Granite Aggregate (Blue Metal)", brand: "20mm Blue Metal", company: "Bengaluru Stone Crusher", cat: "Aggregates", sub: "20MM COARSE JELLY", spec: "Best For: Primary coarse aggregate for RCC columns, beams, footings, and G+1 duplex roof slabs.", rating: "4.7 / 5", priceBand: "₹950 – ₹1,450 / T", price: 1200, rooms: ["RCC Slabs", "Columns", "Beams"], standard: "IS 383", type: "civil-aggregate" },
  { id: 16, name: "12mm Dense Graded Baby Jelly Aggregate", brand: "12mm Baby Jelly", company: "Bengaluru Stone Crusher", cat: "Aggregates", sub: "12MM COMPACT JELLY", spec: "Best For: Congested reinforcement zones, thin architectural fins, window lintels, and waterproof roof screeds.", rating: "4.6 / 5", priceBand: "₹900 – ₹1,350 / T", price: 1150, rooms: ["Window Lintels", "Parapet Fins", "Roof Screed"], standard: "IS 383", type: "civil-aggregate" },
  { id: 17, name: "40mm Coarse Foundation Soling Aggregate", brand: "40mm Metal", company: "Regional Granite Quarry", cat: "Aggregates", sub: "40MM PCC BASE JELLY", spec: "Best For: Plain Cement Concrete (PCC 1:4:8) foundation leveling beds, driveway sub-bases, and plinth filling.", rating: "4.6 / 5", priceBand: "₹900 – ₹1,500 / T", price: 1180, rooms: ["Foundation PCC Bed", "Carport Driveway Base"], standard: "IS 383", type: "civil-aggregate" },

  // 5. BRICKS & BLOCKS (Items 18–22)
  { id: 18, name: "UltraTech Xtralite 6-Inch AAC Block (600x200x150mm)", brand: "UltraTech", company: "UltraTech Cement (Aditya Birla Group)", cat: "Bricks & Blocks", sub: "AUTOCLAVED AERATED BLOCK", spec: "Best For: 4-hour fire-resistant, 44 dB sound-insulated lightweight exterior walls reducing dead load by 50%.", rating: "4.8 / 5", priceBand: "₹59 – ₹76 / pc", price: 64, rooms: ["Exterior Envelope Walls", "Bedroom Partitions"], standard: "IS 2185 (Part 3)", type: "civil-block" },
  { id: 19, name: "Magicrete 6-Inch AAC Lightweight Block (600x200x150mm)", brand: "Magicrete", company: "Magicrete Building Solutions", cat: "Bricks & Blocks", sub: "PRECISION AAC BLOCK", spec: "Best For: Fast-track modular wall construction with thin-bed jointing mortar and high thermal insulation.", rating: "4.7 / 5", priceBand: "₹48 – ₹72 / pc", price: 60, rooms: ["Living Hall Walls", "Kitchen Partitions"], standard: "IS 2185 (Part 3)", type: "civil-block" },
  { id: 20, name: "Birla Aerocon 8-Inch Heavy AAC Block (600x200x200mm)", brand: "Birla Aerocon", company: "HIL Limited (CK Birla Group)", cat: "Bricks & Blocks", sub: "HEAVY EXTERIOR AAC", spec: "Best For: High-security perimeter facade walls and west-facing thermal barrier walls in hot Indian climates.", rating: "4.7 / 5", priceBand: "₹78 – ₹108 / pc", price: 88, rooms: ["Front Facade Wall", "West Perimeter Wall"], standard: "IS 2185 (Part 3)", type: "civil-block" },
  { id: 21, name: "Siporex Grade-1 Cellular Lightweight Block (150mm)", brand: "Siporex", company: "Siporex India Pvt. Ltd.", cat: "Bricks & Blocks", sub: "GRADE-1 CELLULAR BLOCK", spec: "Best For: Upper-floor duplex walls and cantilevered room enclosures where minimum structural weight is vital.", rating: "4.6 / 5", priceBand: "₹72 – ₹91 / pc", price: 80, rooms: ["First Floor Duplex", "Cantilever Lounge"], standard: "IS 2185 (Part 3)", type: "civil-block" },
  { id: 22, name: "Wienerberger Porotherm Smart Terracotta Clay Block", brand: "Porotherm", company: "Wienerberger India Pvt. Ltd.", cat: "Bricks & Blocks", sub: "HOLLOW CLAY BRICK", spec: "Best For: Horizontally perforated natural clay blocks providing lifetime zero-efflorescence and cool interiors.", rating: "4.8 / 5", priceBand: "₹68 – ₹95 / pc", price: 82, rooms: ["Master Bedroom", "Exposed Brick Feature Wall"], standard: "IS 3952", type: "civil-brick" },

  // 6. CONCRETE / RMC (Items 23–25)
  { id: 23, name: "UltraTech Ready-Mix Concrete (M25 Structural Grade)", brand: "UltraTech", company: "UltraTech RMC Division", cat: "Concrete / RMC", sub: "M25 TRANSIT-MIX RMC", spec: "Best For: Automated computer-batched M25 structural concrete for monolithic G+1 roof slabs and beams.", rating: "4.8 / 5", priceBand: "₹5,600 – ₹6,800 / m³", price: 6200, rooms: ["Ground Floor Slab", "First Floor Slab"], standard: "IS 4926 / IS 10262", type: "civil-rmc" },
  { id: 24, name: "ACC Ready Mix Concrete (M30 High-Strength Grade)", brand: "ACC", company: "ACC Concrete (Adani Group)", cat: "Concrete / RMC", sub: "M30 HIGH-LOAD RMC", spec: "Best For: Long-span cantilevered balconies, dark granite portal frames, and heavy double-carport columns.", rating: "4.7 / 5", priceBand: "₹6,000 – ₹7,400 / m³", price: 6700, rooms: ["Cantilever Balcony", "Portal Frame", "Columns"], standard: "IS 4926", type: "civil-rmc" },
  { id: 25, name: "RDC Concrete Fiber-Reinforced M20 Grade RMC", brand: "RDC Concrete", company: "RDC Concrete (India) Pvt. Ltd.", cat: "Concrete / RMC", sub: "MICRO-FIBER M20 RMC", spec: "Best For: Shrinkage-crack-resistant floor slabs, driveways, and grade slabs with polypropylene micro-fibers.", rating: "4.6 / 5", priceBand: "₹5,200 – ₹6,200 / m³", price: 5700, rooms: ["Plinth Grade Slab", "Driveway Apron"], standard: "IS 4926", type: "civil-rmc" },

  // 7. TILES & FLOORING (Items 26–29)
  { id: 26, name: "Kajaria Eternity Glazed Vitrified Tile (800x800mm)", brand: "Kajaria", company: "Kajaria Ceramics Limited", cat: "Tiles", sub: "GLAZED VITRIFIED (GVT)", spec: "Best For: Stain-proof, zero-water-absorption (<0.05%) luxury living room, dining, and bedroom flooring.", rating: "4.9 / 5", priceBand: "₹98 – ₹145 / sq.ft", price: 110, rooms: ["Living Hall", "Dining Area", "Master Bedroom"], standard: "IS 15622", type: "civil-tile" },
  { id: 27, name: "Somany Duragres Double-Charge Vitrified Tile (800x800mm)", brand: "Somany", company: "Somany Ceramics Limited", cat: "Tiles", sub: "DOUBLE-CHARGE VITRIFIED", spec: "Best For: Heavy-traffic entrance foyers, corridors, and family lounges with a 3mm thick dual pigment layer.", rating: "4.7 / 5", priceBand: "₹80 – ₹130 / sq.ft", price: 102, rooms: ["Foyer", "Corridors", "Family Lounge"], standard: "IS 15622", type: "civil-tile" },
  { id: 28, name: "Orientbell PGVT Emperador Marble Finish Tile (600x1200mm)", brand: "Orientbell", company: "Orient Bell Limited", cat: "Tiles", sub: "LARGE SLAB MARBLE TILE", spec: "Best For: High-gloss Italian marble-veined floor and bathroom feature walls with fewer grout joints.", rating: "4.6 / 5", priceBand: "₹70 – ₹110 / sq.ft", price: 88, rooms: ["Master Bathroom", "Study Room", "Guest Bedroom"], standard: "IS 15622", type: "civil-tile" },
  { id: 29, name: "H&R Johnson Endura Anti-Skid Parking & Terrace Tile", brand: "Johnson", company: "Prism Johnson Limited", cat: "Tiles", sub: "HEAVY DUTY PAVING TILE", spec: "Best For: High flexural strength R11 anti-skid tiles for covered carports, external setbacks, and open terraces.", rating: "4.7 / 5", priceBand: "₹65 – ₹105 / sq.ft", price: 82, rooms: ["Carport Portico", "Open Terrace", "Balcony"], standard: "IS 15622", type: "civil-tile" },

  // 8. GRANITE & MARBLE (Items 30–32)
  { id: 30, name: "Black Galaxy Mirror-Polished Granite Slab (20mm)", brand: "A-Class Stones", company: "South India Granite Exports", cat: "Granite & Marble", sub: "NATURAL BLACK GRANITE", spec: "Best For: Exterior dark granite portal box cladding, staircase treads, and scratch-proof kitchen countertops.", rating: "4.8 / 5", priceBand: "₹160 – ₹280 / sq.ft", price: 220, rooms: ["Elevation Portal Frame", "Staircase", "Kitchen Island"], standard: "IS 1124", type: "civil-granite" },
  { id: 31, name: "Italian Statuario Book-Matched White Marble (20mm)", brand: "Classic Marble", company: "Classic Marble Company (CMC)", cat: "Granite & Marble", sub: "IMPORTED ITALIAN MARBLE", spec: "Best For: Ultra-luxury double-height living room floors and book-matched TV feature backdrop walls.", rating: "4.9 / 5", priceBand: "₹400 – ₹950 / sq.ft", price: 580, rooms: ["Double-Height Living", "Master Suite", "Lobby"], standard: "IS 1124", type: "civil-granite" },
  { id: 32, name: "Makrana Pure White Sangemarmar Marble Slab (18mm)", brand: "Makrana White", company: "Rajasthan Makrana Stone Mines", cat: "Granite & Marble", sub: "98% CALCIUM WHITE MARBLE", spec: "Best For: Lifetime non-yellowing traditional pooja rooms, foyer borders, and cool residential flooring.", rating: "4.7 / 5", priceBand: "₹180 – ₹350 / sq.ft", price: 250, rooms: ["Pooja Room", "Dining Hall", "Veranda"], standard: "IS 1124", type: "civil-granite" },

  // 9. WATERPROOFING CHEMICALS (Items 33–36)
  { id: 33, name: "Dr. Fixit 112 Pidifin 2K Elastomeric Waterproofing (15kg)", brand: "Dr. Fixit", company: "Pidilite Industries Limited", cat: "Waterproofing", sub: "2K POLYMER MEMBRANE", spec: "Best For: Sunken bathroom slabs, wet kitchen zones, balconies, and underground water sumps.", rating: "4.9 / 5", priceBand: "₹2,400 – ₹4,200 / kit", price: 3400, rooms: ["En-Suite Bathrooms", "Underground Sump", "Balcony"], standard: "IS 2645", type: "civil-waterproof" },
  { id: 34, name: "Asian Paints SmartCare Damp Proof Ultra Cool PU (20L)", brand: "Asian Paints", company: "Asian Paints Limited", cat: "Waterproofing", sub: "12-YR ROOF PU COATING", spec: "Best For: Exposed rooftop terraces and parapets; reflects solar heat to reduce indoor temperature by up to 10°C.", rating: "4.8 / 5", priceBand: "₹5,200 – ₹6,100 / 20L", price: 5650, rooms: ["Rooftop Terrace", "Parapet Walls", "Chajjas"], standard: "ASTM D6083", type: "civil-waterproof" },
  { id: 35, name: "Fosroc Brushbond Grey 2K Cementitious Coating (27kg)", brand: "Fosroc", company: "Fosroc Chemicals (India) Pvt. Ltd.", cat: "Waterproofing", sub: "HEAVY SUBSTRUCTURE SEAL", spec: "Best For: Positive and negative side hydrostatic pressure waterproofing in basements and retaining walls.", rating: "4.7 / 5", priceBand: "₹2,100 – ₹2,600 / kit", price: 2300, rooms: ["Basement Retaining Wall", "Lift Pit", "Water Tank"], standard: "BS 6920", type: "civil-waterproof" },
  { id: 36, name: "SikaTop Seal-107 Two-Part Polymer Modified Mortar (25kg)", brand: "Sika", company: "Sika India Pvt. Ltd.", cat: "Waterproofing", sub: "SWISS CEMENTITIOUS SEAL", spec: "Best For: Sealing hairline concrete cracks, potable overhead water tanks, and open terrace planters.", rating: "4.8 / 5", priceBand: "₹2,500 – ₹3,200 / kit", price: 2850, rooms: ["Overhead Water Tank", "Terrace Planter Box"], standard: "IS 2645", type: "civil-waterproof" },

  // 10. ARCHITECTURAL PAINTS (Items 37–40)
  { id: 37, name: "Asian Paints Apex Ultima Weatherproof Exterior (20L)", brand: "Asian Paints", company: "Asian Paints Limited", cat: "Paints", sub: "10-YR EXTERIOR EMULSION", spec: "Best For: Pure white grooved exterior facade walls with Colour Stay technology and anti-algal bio-pack.", rating: "4.9 / 5", priceBand: "₹8,400 – ₹10,200 / 20L", price: 9200, rooms: ["Exterior Facade", "Compound Wall", "Portico"], standard: "IS 15489", type: "civil-paint" },
  { id: 38, name: "Asian Paints Royale Luxury Interior Sheen Emulsion (20L)", brand: "Asian Paints", company: "Asian Paints Limited", cat: "Paints", sub: "TEFLON SURFACE INTERIOR", spec: "Best For: Washable high-sheen anti-bacterial interior walls in living rooms, dining halls, and master bedrooms.", rating: "4.9 / 5", priceBand: "₹8,400 – ₹11,500 / 20L", price: 9800, rooms: ["Living Room", "Master Bedroom", "Study Room"], standard: "IS 15489", type: "civil-paint" },
  { id: 39, name: "Berger WeatherCoat Long Life 10 PU Exterior Paint (20L)", brand: "Berger", company: "Berger Paints India Limited", cat: "Paints", sub: "PU SILICON EXTERIOR", spec: "Best For: Heavy monsoon coastal/urban exteriors requiring elastomeric crack-bridging and dust repellence.", rating: "4.7 / 5", priceBand: "₹7,800 – ₹9,600 / 20L", price: 8600, rooms: ["Exterior Tower Wall", "Balcony Soffit"], standard: "IS 15489", type: "civil-paint" },
  { id: 40, name: "Birla Opus Calista Ever Wash Luxury Emulsion (20L)", brand: "Birla Opus", company: "Grasim Industries (Aditya Birla Group)", cat: "Paints", sub: "STAIN-GUARD INTERIOR", spec: "Best For: Low-VOC odorless interior walls with superior scuff resistance and smooth velvety finish.", rating: "4.7 / 5", priceBand: "₹7,500 – ₹9,200 / 20L", price: 8400, rooms: ["Kids Bedroom", "Guest Room", "Hallway"], standard: "IS 15489", type: "civil-paint" },

  // 11. PLUMBING PIPES & FITTINGS (Items 41–44)
  { id: 41, name: "Astral CPVC Pro SDR-11 Hot & Cold Pipe (1 Inch / 5m)", brand: "Astral", company: "Astral Limited", cat: "Plumbing", sub: "SDR-11 HOT WATER CPVC", spec: "Best For: Concealed hot and cold water bathroom lines rated up to 93°C for geysers and solar water heaters.", rating: "4.9 / 5", priceBand: "₹522 – ₹1,030 / 5m", price: 720, rooms: ["En-Suite Bathrooms", "Kitchen Sink Line", "Solar Riser"], standard: "IS 15778", type: "civil-plumbing" },
  { id: 42, name: "Ashirvad FlowGuard Plus SDR-11 CPVC Pipe (3/4 Inch / 5m)", brand: "Ashirvad", company: "Ashirvad Pipes (Aliaxis Group)", cat: "Plumbing", sub: "LUBRIZOL CPVC COMPOUND", spec: "Best For: High-pressure internal bathroom distribution loops and concealed diverter connections.", rating: "4.8 / 5", priceBand: "₹435 – ₹818 / 5m", price: 620, rooms: ["Bathroom Shower Loop", "Utility Washing Line"], standard: "IS 15778", type: "civil-plumbing" },
  { id: 43, name: "Supreme Lifeline SDR-11 CPVC Hot Water Pipe (1 Inch / 5m)", brand: "Supreme", company: "The Supreme Industries Limited", cat: "Plumbing", sub: "POTABLE WATER CPVC", spec: "Best For: Lead-free antimicrobial terrace overhead tank down-take risers and main manifold lines.", rating: "4.7 / 5", priceBand: "₹622 – ₹1,187 / 5m", price: 840, rooms: ["Overhead Tank Riser", "Main Manifold"], standard: "IS 15778", type: "civil-plumbing" },
  { id: 44, name: "Finolex 110mm SWR Ring-Fit UPVC Drainage Pipe (3m)", brand: "Finolex", company: "Finolex Industries Limited", cat: "Plumbing", sub: "110MM SWR SOIL PIPE", spec: "Best For: Leak-proof rubber ring-fit vertical soil, waste, and rainwater harvesting down-take stacks.", rating: "4.7 / 5", priceBand: "₹750 – ₹950 / 3m", price: 850, rooms: ["Sanitary Soil Stack", "Rainwater Harvesting"], standard: "IS 13592", type: "civil-plumbing" },

  // 12. ADDITIONAL ESSENTIAL HOUSE-BUILDING REQUIREMENTS (Items 45–65)
  { id: 45, name: "Birla White WallCare Water-Resistant Putty (40 kg)", brand: "Birla White", company: "UltraTech / Aditya Birla Group", cat: "Paints", sub: "WHITE CEMENT WALL PUTTY", spec: "Best For: Silky-smooth, water-resistant base coat over internal and external plastered walls before priming.", rating: "4.9 / 5", priceBand: "₹850 – ₹1,050 / 40kg", price: 940, rooms: ["Living Hall Walls", "Bedrooms", "Exterior Facade"], standard: "IS 269 (White Cement)", type: "civil-putty" },
  { id: 46, name: "JK Cement ShieldMaxX Waterproof White Putty (40 kg)", brand: "JK White", company: "JK Cement Limited", cat: "Paints", sub: "SILANE WATERPROOF PUTTY", spec: "Best For: Damp-prone interior walls, ceiling surfaces, and exterior elevations requiring high whiteness and sheen.", rating: "4.8 / 5", priceBand: "₹820 – ₹1,020 / 40kg", price: 910, rooms: ["Ceilings", "Exterior Groove Walls", "Dining Hall"], standard: "IS 269", type: "civil-putty" },
  { id: 47, name: "MYK Laticrete 335 High-Flex Tile & Stone Adhesive (20 kg)", brand: "MYK Laticrete", company: "MYK Laticrete India Pvt. Ltd.", cat: "Tiles", sub: "POLYMER TILE ADHESIVE", spec: "Best For: Fixing large-format 800x800mm vitrified tiles, Italian marble, and vertical exterior stone cladding.", rating: "4.9 / 5", priceBand: "₹550 – ₹720 / 20kg", price: 640, rooms: ["Living Room Floor", "Bathroom Dado Walls", "Stone Niche"], standard: "IS 15477 (Type 3)", type: "civil-adhesive" },
  { id: 48, name: "Roff New Construction Tile Adhesive T02 (20 kg)", brand: "Roff (Pidilite)", company: "Pidilite Industries Limited", cat: "Tiles", sub: "NO-HOLLOW TILE GLUE", spec: "Best For: Zero-debonding vitrified floor tile installation and tile-on-tile renovation without hacking.", rating: "4.7 / 5", priceBand: "₹420 – ₹560 / 20kg", price: 480, rooms: ["Kitchen Flooring", "Bedroom Flooring", "Balcony"], standard: "IS 15477 (Type 2)", type: "civil-adhesive" },
  { id: 49, name: "Tata Wiron 18-Gauge Annealed MS Binding Wire (25 kg Coil)", brand: "Tata Wiron", company: "Tata Steel Limited", cat: "TMT Steel", sub: "18G REBAR BINDING WIRE", spec: "Best For: Tying TMT reinforcement intersections in column cages, beam stirrups, and two-way slab meshes.", rating: "4.8 / 5", priceBand: "₹1,850 – ₹2,250 / coil", price: 2050, rooms: ["Slab Reinforcement", "Column Cages", "Footing Meshes"], standard: "IS 280", type: "civil-steel" },
  { id: 50, name: "JSW Structural MS I-Beam / ISMB 200 Cantilever Section", brand: "JSW Steel", company: "JSW Steel Limited", cat: "TMT Steel", sub: "ROLLED STEEL I-BEAM", spec: "Best For: Architectural terrace pergolas, floating staircase stringers, and long-span carport canopies.", rating: "4.8 / 5", priceBand: "₹66 – ₹78 / kg", price: 72, rooms: ["Terrace Pergola", "Carport Canopy", "Floating Stairs"], standard: "IS 2062 (E250)", type: "civil-steel" },
  { id: 51, name: "UltraTech Fixoblock Thin-Bed AAC Block Mortar (40 kg)", brand: "UltraTech", company: "UltraTech Building Products Division", cat: "Bricks & Blocks", sub: "3MM BLOCK JOINTING GLUE", spec: "Best For: High-strength 3mm thin-bed jointing of AAC blocks with zero water curing required.", rating: "4.8 / 5", priceBand: "₹340 – ₹420 / 40kg", price: 380, rooms: ["AAC Block Partitions", "Exterior Envelope Walls"], standard: "ASTM C1660", type: "cement-ultratech" },
  { id: 52, name: "Wienerberger Porotherm Dryfix Block Jointing Adhesive", brand: "Porotherm", company: "Wienerberger India Pvt. Ltd.", cat: "Bricks & Blocks", sub: "CLAY BLOCK JOINT MORTAR", spec: "Best For: Rapid thin-joint bonding of horizontally perforated Porotherm terracotta clay blocks.", rating: "4.7 / 5", priceBand: "₹380 – ₹460 / bag", price: 420, rooms: ["Terracotta Clay Walls", "Master Bedroom Envelope"], standard: "EN 998-2", type: "civil-brick" },
  { id: 53, name: "M40 Heavy-Duty Interlocking Driveway Paver Block (80mm)", brand: "Precast M40", company: "Bengaluru Precast Concrete Works", cat: "Bricks & Blocks", sub: "M40 CARPORT PAVER", spec: "Best For: Heavy SUV carport driveways, garden walkways, and rainwater-permeable setback paving.", rating: "4.7 / 5", priceBand: "₹45 – ₹68 / sq.ft", price: 56, rooms: ["Carport Driveway", "Setback Walkways", "Entrance Ramp"], standard: "IS 15658", type: "civil-block" },
  { id: 54, name: "Dr. Fixit Pidiproof LW+ Integral Liquid Waterproofing (20L)", brand: "Dr. Fixit", company: "Pidilite Industries Limited", cat: "Waterproofing", sub: "INTEGRAL CONCRETE ADDITIVE", spec: "Best For: Mixing directly into M20/M25 concrete and plaster mortar (200ml per 50kg bag) to prevent dampness.", rating: "4.9 / 5", priceBand: "₹2,450 – ₹2,950 / 20L", price: 2700, rooms: ["Roof Slab Concrete", "External Plaster", "Beams"], standard: "IS 2645", type: "civil-waterproof" },
  { id: 55, name: "Fosroc Conplast SP430 Superplasticizer Admixture (20L)", brand: "Fosroc", company: "Fosroc Chemicals (India) Pvt. Ltd.", cat: "Concrete / RMC", sub: "HIGH-RANGE WATER REDUCER", spec: "Best For: Producing high-workability, self-compacting, honeycombing-free RCC columns and dense slabs.", rating: "4.8 / 5", priceBand: "₹2,800 – ₹3,500 / 20L", price: 3150, rooms: ["Congested RCC Columns", "Portal Frames", "Slabs"], standard: "IS 9103", type: "civil-rmc" },
  { id: 56, name: "Saint-Gobain Webertec SBR Latex Bonding Polymer (20 kg)", brand: "Saint-Gobain", company: "Saint-Gobain India Pvt. Ltd. (Weber)", cat: "Waterproofing", sub: "SBR BONDING & REPAIR LATEX", spec: "Best For: Old-to-new concrete bonding coats, sunken toilet waterproof screeds, and spalled concrete repair.", rating: "4.8 / 5", priceBand: "₹3,600 – ₹4,400 / 20kg", price: 3950, rooms: ["Bathroom Sunken Slab", "Terrace Screed", "Joints"], standard: "ASTM C1059", type: "civil-waterproof" },
  { id: 57, name: "Sintex Pure 1000L Triple-Layer Antimicrobial Water Tank", brand: "Sintex Pure", company: "Sintex BAPL Limited (Welspun Group)", cat: "Plumbing", sub: "1000L VIRGIN LLDPE TANK", spec: "Best For: Hygienic rooftop potable water storage with active silver-ion antibacterial inner layer and UV lid.", rating: "4.9 / 5", priceBand: "₹7,500 – ₹9,800 / unit", price: 8600, rooms: ["Rooftop Terrace Tower", "Utility Water Supply"], standard: "IS 12701 (Food Grade)", type: "civil-tank" },
  { id: 58, name: "Ashirvad 1000L 4-Layer UV Foam-Insulated Overhead Tank", brand: "Ashirvad", company: "Ashirvad Pipes (Aliaxis Group)", cat: "Plumbing", sub: "4-LAYER FOAM THERMAL TANK", spec: "Best For: Keeping rooftop stored water cool during peak Indian summers with an insulated polyurethane foam core.", rating: "4.8 / 5", priceBand: "₹8,200 – ₹10,500 / unit", price: 9300, rooms: ["Rooftop Terrace", "Solar Heater Feed"], standard: "IS 12701", type: "civil-tank" },
  { id: 59, name: "Jaquar Continental Concealed Diverter & Wall-Hung WC Set", brand: "Jaquar", company: "Jaquar & Company Pvt. Ltd.", cat: "Plumbing", sub: "CONCEALED BATH SUITE", spec: "Best For: Complete en-suite bathroom rough-in and finishing with 40mm high-flow brass cartridge and rimless WC.", rating: "4.9 / 5", priceBand: "₹14,500 – ₹22,000 / set", price: 17800, rooms: ["Master Bathroom", "Guest Bathroom", "Powder Room"], standard: "IS 2556 / IS 8931", type: "civil-plumbing" },
  { id: 60, name: "Kohler Memoirs Rimless Wall-Hung Sanitaryware & Basin Suite", brand: "Kohler", company: "Kohler India Corporation Pvt. Ltd.", cat: "Plumbing", sub: "LUXURY SANITARYWARE SET", spec: "Best For: Luxury master bathrooms with concealed cistern tank, soft-close seat, and pedestal/countertop basin.", rating: "4.8 / 5", priceBand: "₹18,000 – ₹28,000 / set", price: 22500, rooms: ["Master En-Suite Bath", "VIP Bedroom Bath"], standard: "IS 2556", type: "civil-plumbing" },
  { id: 61, name: "Fenesta Double-Glazed Soundproof UPVC Sliding Window", brand: "Fenesta", company: "Fenesta Building Systems (DCM Shriram)", cat: "Granite & Marble", sub: "DGU SOUNDPROOF UPVC WINDOW", spec: "Best For: Weather-sealed, 35 dB noise-reducing, steel-reinforced UPVC balcony sliders and bedroom windows.", rating: "4.9 / 5", priceBand: "₹550 – ₹850 / sq.ft", price: 680, rooms: ["Front Balcony Slider", "Master Bedroom", "Living Hall"], standard: "BS EN 12608", type: "civil-window" },
  { id: 62, name: "Saint-Gobain 12mm Toughened Laminated Balcony Railing Glass", brand: "Saint-Gobain", company: "Saint-Gobain India Pvt. Ltd.", cat: "Granite & Marble", sub: "12MM SGP TOUGHENED GLASS", spec: "Best For: Frameless cantilevered balcony balustrades, staircase railings, and double-height skylight glazing.", rating: "4.9 / 5", priceBand: "₹280 – ₹450 / sq.ft", price: 360, rooms: ["First Floor Balcony Rail", "Internal Staircase", "Skylight"], standard: "IS 2553 (Part 1)", type: "civil-window" },
  { id: 63, name: "CenturyPly Club Prime BWP Grade Marine Flush Door & Teak Frame", brand: "CenturyPly", company: "Century Plyboards (India) Limited", cat: "Tiles", sub: "BWP 710 MARINE FLUSH DOOR", spec: "Best For: Boiling-water-proof, borer/termite-proof 35mm main entrance and bedroom doors with Burma teak veneer.", rating: "4.8 / 5", priceBand: "₹115 – ₹165 / sq.ft", price: 140, rooms: ["Main Entrance Door", "Bedrooms", "Bathrooms"], standard: "IS 2202 / IS 710", type: "civil-door" },
  { id: 64, name: "Saint-Gobain Gyproc 12.5mm Moisture-Resistant Ceiling Board", brand: "Gyproc", company: "Saint-Gobain Gyproc India", cat: "Paints", sub: "FALSE CEILING GYPSUM BOARD", spec: "Best For: Designer cove-lit living room and bedroom false ceilings with GI perimeter channels (6x4 ft board).", rating: "4.8 / 5", priceBand: "₹520 – ₹680 / board", price: 590, rooms: ["Living Hall Cove Ceiling", "Master Bedroom Ceiling"], standard: "IS 2095", type: "civil-putty" },
  { id: 65, name: "MYK Laticrete SpectraLOCK PRO Stain-Free Epoxy Tile Grout", brand: "MYK Laticrete", company: "MYK Laticrete India Pvt. Ltd.", cat: "Tiles", sub: "100% SOLIDS EPOXY GROUT", spec: "Best For: Anti-fungal, crack-proof, 100% stain-proof tile joint filling in bathrooms, kitchens, and living halls.", rating: "4.9 / 5", priceBand: "₹1,450 – ₹1,850 / 4kg", price: 1650, rooms: ["Bathroom Tile Joints", "Kitchen Backsplash", "Living Floor"], standard: "ANSI A118.3", type: "civil-adhesive" }
];

// ==========================================================================
// 2. 100-ITEM ELECTRICAL DATABASE WITH VERIFIED CORPORATE COMPANIES
// ==========================================================================
const ElectricalDatabase = [
  { id: 1, name: "1-Way Modular Switch 6A", brand: "Legrand", company: "Legrand India Private Limited", cat: "switches", sub: "Modular Switches", spec: "6A, 240V AC, Arteor Series", powerW: 0, price: 85, rooms: ["Living Room", "Bedroom", "Study Room"], standard: "IS 3854", type: "switch" },
  { id: 2, name: "2-Way Staircase Switch 6A", brand: "Schneider Electric", company: "Schneider Electric India Pvt. Ltd.", cat: "switches", sub: "Modular Switches", spec: "6A, 240V AC, AvatarOn Series", powerW: 0, price: 110, rooms: ["Staircase", "Bedroom"], standard: "IS 3854", type: "switch" },
  { id: 3, name: "16A Heavy Power Switch", brand: "Legrand", company: "Legrand India Private Limited", cat: "switches", sub: "Power Controls", spec: "16A, 240V AC, Silver Contacts", powerW: 0, price: 175, rooms: ["Kitchen", "Bathroom", "Bedroom"], standard: "IS 3854", type: "switch" },
  { id: 4, name: "Bell Push Momentary Switch", brand: "Crabtree", company: "Havells India Limited", cat: "switches", sub: "Signaling", spec: "Momentary 6A with LED indicator", powerW: 0, price: 135, rooms: ["Entrance"], standard: "IS 3854", type: "switch" },
  { id: 5, name: "Step Fan Electronic Regulator", brand: "Anchor", company: "Panasonic Life Solutions India Pvt. Ltd.", cat: "switches", sub: "Speed Controls", spec: "100W 360° Rotary 4-Step Hum-free", powerW: 0, price: 320, rooms: ["Living Room", "Bedroom"], standard: "IS 11037", type: "switch" },
  { id: 6, name: "6A 3-Pin Shuttered Socket", brand: "Schneider Electric", company: "Schneider Electric India Pvt. Ltd.", cat: "switches", sub: "Plug Outlets", spec: "3-Pin 240V AC Child-Safety Shutter", powerW: 0, price: 120, rooms: ["Living Room", "Bedroom", "Study Room"], standard: "IS 1293", type: "socket" },
  { id: 7, name: "16A Heavy Duty Power Socket", brand: "Legrand", company: "Legrand India Private Limited", cat: "switches", sub: "Plug Outlets", spec: "16A 240V AC for Geysers & Ovens", powerW: 0, price: 210, rooms: ["Kitchen", "Bathroom"], standard: "IS 1293", type: "socket" },
  { id: 8, name: "Combined 6A/16A Twin Socket", brand: "Havells", company: "Havells India Limited", cat: "switches", sub: "Universal Outlets", spec: "Dual Rated Current 6A/16A Universal", powerW: 0, price: 265, rooms: ["Living Room", "Kitchen"], standard: "IS 1293", type: "socket" },
  { id: 9, name: "Dual USB Fast Charging Socket", brand: "Schneider Electric", company: "Schneider Electric India Pvt. Ltd.", cat: "switches", sub: "DC Charging", spec: "USB-A + Type-C PD 20W Quick Charge", powerW: 20, price: 890, rooms: ["Bedroom", "Study Room"], standard: "IS 13252", type: "socket" },
  { id: 10, name: "TV Coaxial Cable Socket", brand: "Legrand", company: "Legrand India Private Limited", cat: "switches", sub: "Audio/Video", spec: "F-Type 75 Ohm Screened Coaxial", powerW: 0, price: 145, rooms: ["Living Room", "Bedroom"], standard: "IEC 60169", type: "socket" },
  { id: 11, name: "RJ45 Cat6 Gigabit Data Socket", brand: "Schneider Electric", company: "Schneider Electric India Pvt. Ltd.", cat: "switches", sub: "Networking", spec: "1000 Mbps Ethernet Toolless Keystone", powerW: 0, price: 220, rooms: ["Study Room", "Living Room"], standard: "TIA/EIA-568", type: "socket" },
  { id: 12, name: "RJ11 Dual Line Telephone Socket", brand: "Anchor", company: "Panasonic Life Solutions India Pvt. Ltd.", cat: "switches", sub: "Telecom", spec: "4-Wire Gold Plated Pins Shuttered", powerW: 0, price: 95, rooms: ["Study Room"], standard: "FCC Part 68", type: "socket" },
  { id: 13, name: "HDMI 2.1 4K/8K Wall Module", brand: "Legrand", company: "Legrand India Private Limited", cat: "switches", sub: "Audio/Video", spec: "48Gbps 4K@120Hz Gold Plated", powerW: 0, price: 460, rooms: ["Living Room"], standard: "HDMI 2.1", type: "socket" },
  { id: 14, name: "8-Module Glass Architectural Plate", brand: "Schneider Electric", company: "Schneider Electric India Pvt. Ltd.", cat: "switches", sub: "Plates & Frames", spec: "Toughened Beveled Glass, White/Charcoal", powerW: 0, price: 680, rooms: ["Living Room", "Bedroom"], standard: "IS 3854", type: "switch" },
  { id: 15, name: "Concealed GI Metal Gang Box", brand: "Havells", company: "Havells India Limited", cat: "switches", sub: "Concealed Boxes", spec: "8-Module Heavy Zinc Galvanized 1.2mm", powerW: 0, price: 160, rooms: ["All Rooms"], standard: "IS 5133", type: "mcb" },
  { id: 16, name: "Smart Touch Switch 4-Gang", brand: "Legrand", company: "Legrand India Private Limited", cat: "switches", sub: "Smart Automation", spec: "Wi-Fi + Zigbee Capacitive Glass Touch", powerW: 5, price: 2850, rooms: ["Living Room", "Master Bedroom"], standard: "Matter/Zigbee", type: "switch" },
  { id: 17, name: "Smart LED Dimmer Module", brand: "Schneider Electric", company: "Schneider Electric India Pvt. Ltd.", cat: "switches", sub: "Dimming", spec: "Leading/Trailing Edge 300W LED Load", powerW: 0, price: 740, rooms: ["Living Room", "Bedroom"], standard: "IEC 60669", type: "switch" },
  { id: 18, name: "32A DP Main Isolator Switch", brand: "Havells", company: "Havells India Limited", cat: "switches", sub: "Heavy Isolation", spec: "32A Double Pole with Neon Indicator", powerW: 0, price: 410, rooms: ["Kitchen", "AC Line"], standard: "IS 13947", type: "mcb" },
  { id: 19, name: "Intermediate Cross Switch", brand: "Legrand", company: "Legrand India Private Limited", cat: "switches", sub: "Multi-Way Controls", spec: "6A, 240V AC 4-Terminal Corridor Control", powerW: 0, price: 230, rooms: ["Corridor"], standard: "IS 3854", type: "switch" },
  { id: 20, name: "Weatherproof IP55 Bell Push", brand: "Schneider Electric", company: "Schneider Electric India Pvt. Ltd.", cat: "switches", sub: "Signaling", spec: "IP55 Silicone Gasket Exterior Bell", powerW: 0, price: 220, rooms: ["Main Entrance"], standard: "IS 3854", type: "switch" },
  { id: 21, name: "EyeComfort LED Bulb 10W", brand: "Philips", company: "Signify Innovations India Limited (Philips)", cat: "lighting", sub: "Lamps", spec: "10W, B22, 1050 lm, 6500K / 3000K", powerW: 10, price: 110, rooms: ["All Rooms"], standard: "BEE 5-Star", type: "light" },
  { id: 22, name: "LED Linear Batten 20W", brand: "Philips", company: "Signify Innovations India Limited (Philips)", cat: "lighting", sub: "Linear", spec: "4ft Extruded Aluminium, 2400 lm", powerW: 20, price: 290, rooms: ["Kitchen", "Garage"], standard: "IS 2418", type: "light" },
  { id: 23, name: "Recessed Slim LED Panel 15W", brand: "Wipro", company: "Wipro Enterprises (P) Ltd (Wipro Lighting)", cat: "lighting", sub: "Recessed Ceiling", spec: "15W Round Edge-lit, Anti-Glare PMMA", powerW: 15, price: 420, rooms: ["Living Room", "Bedroom"], standard: "IS 10322", type: "downlight" },
  { id: 24, name: "Deep Recessed COB Downlight 12W", brand: "Havells", company: "Havells India Limited", cat: "lighting", sub: "Accent Spot", spec: "12W Bridgelux COB, 3000K Golden Warm", powerW: 12, price: 580, rooms: ["Living Room", "Balcony"], standard: "IS 10322", type: "downlight" },
  { id: 25, name: "Surface IP44 Ceiling Oyster Light", brand: "Philips", company: "Signify Innovations India Limited (Philips)", cat: "lighting", sub: "Ceiling Fixtures", spec: "24W Circular Flush, 2100 lm Diffused", powerW: 24, price: 890, rooms: ["Balcony", "Bathroom"], standard: "IP44 Rated", type: "downlight" },
  { id: 26, name: "Nordic Minimalist Pendant Lamp", brand: "Havells", company: "Havells India Limited", cat: "lighting", sub: "Decorative Suspended", spec: "E27 Solid Teak Wood with Matte Aluminium", powerW: 15, price: 2100, rooms: ["Dining Area", "Kitchen Island"], standard: "CE Certified", type: "light" },
  { id: 27, name: "K9 Modern Crystal Chandelier", brand: "Philips", company: "Signify Innovations India Limited (Philips)", cat: "lighting", sub: "Decorative Ceiling", spec: "8-Lamp Warm Gold Chandelier, 60W Total", powerW: 60, price: 14500, rooms: ["Living Room"], standard: "IS 10322", type: "light" },
  { id: 28, name: "High-Density SMD LED Strip (5m)", brand: "Wipro", company: "Wipro Enterprises (P) Ltd (Wipro Lighting)", cat: "lighting", sub: "Linear Strips", spec: "12V 14.4W/m, 240 LEDs/m Seamless Dotless", powerW: 72, price: 950, rooms: ["False Ceiling", "TV Slat Wall"], standard: "RoHS", type: "light" },
  { id: 29, name: "Warm Amber Cove Concealed Light", brand: "Philips", company: "Signify Innovations India Limited (Philips)", cat: "lighting", sub: "False Ceiling", spec: "3000K Warm Gold, Constant Current Driver", powerW: 50, price: 1400, rooms: ["Living Room", "Master Bedroom"], standard: "IS 10322", type: "light" },
  { id: 30, name: "Magnetic 48V Low-Voltage Track Light", brand: "Havells", company: "Havells India Limited", cat: "lighting", sub: "Track Systems", spec: "15W Magnetic Snap-in, 24° Beam Focus", powerW: 15, price: 1850, rooms: ["Living Room"], standard: "CE Certified", type: "downlight" },
  { id: 31, name: "Up & Down Dual-Beam Wall Sconce", brand: "Philips", company: "Signify Innovations India Limited (Philips)", cat: "lighting", sub: "Wall Lights", spec: "2x6W Warm Amber, IP65 Die-Cast Aluminium", powerW: 12, price: 1100, rooms: ["Front Facade", "Pillars"], standard: "IP65 Rated", type: "light" },
  { id: 32, name: "Flexible Bedside Reading Light", brand: "Wipro", company: "Wipro Enterprises (P) Ltd (Wipro Lighting)", cat: "lighting", sub: "Task Reading", spec: "3W Focused Lens with Integrated USB Slot", powerW: 3, price: 850, rooms: ["Bedroom"], standard: "IS 10322", type: "light" },
  { id: 33, name: "LED Anti-Fog Bathroom Mirror Light", brand: "Havells", company: "Havells India Limited", cat: "lighting", sub: "Vanity", spec: "12W Natural Daylight 4000K, IP44 Sealed", powerW: 12, price: 1150, rooms: ["Bathroom"], standard: "IP44 Rated", type: "light" },
  { id: 34, name: "Low-Glare Staircase Footlight", brand: "Legrand", company: "Legrand India Private Limited", cat: "lighting", sub: "Safety Path", spec: "3W Warm LED with Concealed Louver Shroud", powerW: 3, price: 380, rooms: ["Staircase"], standard: "IS 10322", type: "downlight" },
  { id: 35, name: "Outdoor Garden Bollard Pillar Light", brand: "Philips", company: "Signify Innovations India Limited (Philips)", cat: "lighting", sub: "Landscape", spec: "15W 600mm Height, IP65 Weatherproof", powerW: 15, price: 1850, rooms: ["Garden Lawn", "Driveway"], standard: "IP65 Rated", type: "light" },
  { id: 36, name: "PIR Motion Sensor Exterior Light", brand: "Wipro", company: "Wipro Enterprises (P) Ltd (Wipro Lighting)", cat: "lighting", sub: "Security", spec: "20W, 120° Wide 8m Auto Detection", powerW: 20, price: 1550, rooms: ["Carport Driveway"], standard: "IP65 Rated", type: "light" },
  { id: 37, name: "Automatic Backup Emergency Light", brand: "Havells", company: "Havells India Limited", cat: "lighting", sub: "Backup", spec: "LiFePO4 Battery, 4h Continuous Illumination", powerW: 8, price: 1100, rooms: ["Corridor", "Staircase"], standard: "IS 16098", type: "light" },
  { id: 38, name: "Solar Outdoor Spike Lawn Light", brand: "Philips", company: "Signify Innovations India Limited (Philips)", cat: "lighting", sub: "Solar Landscape", spec: "Built-in Monocrystalline Panel & Li-Ion", powerW: 0, price: 750, rooms: ["Perimeter Garden"], standard: "IP65 Solar", type: "light" },
  { id: 39, name: "Heavy Duty Architectural Floodlight", brand: "Havells", company: "Havells India Limited", cat: "lighting", sub: "Area Illumination", spec: "50W 5000 lm, Toughened Front Glass", powerW: 50, price: 2100, rooms: ["Terrace", "Gate"], standard: "IP66 Rated", type: "light" },
  { id: 40, name: "Smart App RGBW Tunable Strip (5m)", brand: "Philips", company: "Signify Innovations India Limited (Philips)", cat: "lighting", sub: "Smart Mood", spec: "16 Million Colors, Alexa & Apple Home Sync", powerW: 24, price: 3200, rooms: ["TV Slat Wall", "Bedroom"], standard: "Matter/Zigbee", type: "light" },
  { id: 41, name: "Triple Inverter Split AC 1.5 Ton", brand: "Daikin", company: "Daikin Airconditioning India Pvt. Ltd.", cat: "cooling", sub: "Air Conditioners", spec: "5-Star BEE, PM2.5 Filter, 5.2 kW Cooling", powerW: 1350, price: 44500, rooms: ["Living Room", "Master Bedroom"], standard: "BEE 5-Star", type: "ac" },
  { id: 42, name: "Dual Inverter Window AC 1.5 Ton", brand: "LG", company: "LG Electronics India Pvt. Ltd.", cat: "cooling", sub: "Air Conditioners", spec: "4-Star BEE, Dual Rotary Compressor", powerW: 1400, price: 31000, rooms: ["Guest Room"], standard: "BEE 4-Star", type: "ac" },
  { id: 43, name: "Ceiling Concealed Cassette AC 2.0 Ton", brand: "Daikin", company: "Daikin Airconditioning India Pvt. Ltd.", cat: "cooling", sub: "Concealed AC", spec: "360° Round Flow Air Discharge, Inverter", powerW: 1980, price: 74000, rooms: ["Living Room"], standard: "BEE 4-Star", type: "ac" },
  { id: 44, name: "Smart Portable Inverter AC 1.0 Ton", brand: "Voltas", company: "Voltas Limited (A Tata Enterprise)", cat: "cooling", sub: "Portable AC", spec: "Rollable Casters, Self-Evaporative System", powerW: 1050, price: 32000, rooms: ["Study Room"], standard: "BEE 3-Star", type: "ac" },
  { id: 45, name: "High-Speed Ceiling Fan 1200mm", brand: "Havells", company: "Havells India Limited", cat: "cooling", sub: "Fans", spec: "1200mm Sweep, 390 RPM, Double Ball Bearing", powerW: 72, price: 2150, rooms: ["Living Room", "Bedroom", "Study Room"], standard: "IS 374", type: "fan" },
  { id: 46, name: "BLDC Energy Saver Smart Fan 28W", brand: "Atomberg", company: "Atomberg Technologies Private Limited", cat: "cooling", sub: "BLDC Fans", spec: "28W at Speed 5, Point-Anywhere Smart Remote", powerW: 28, price: 3650, rooms: ["Master Bedroom", "Living Room"], standard: "BEE 5-Star", type: "fan" },
  { id: 47, name: "High-Airflow Wall Mount Fan", brand: "Crompton", company: "Crompton Greaves Consumer Electricals Limited", cat: "cooling", sub: "Wall Fans", spec: "400mm Sweep, Wide Angle Auto Oscillation", powerW: 55, price: 2350, rooms: ["Kitchen", "Dining Area"], standard: "IS 374", type: "fan" },
  { id: 48, name: "Telescopic Heavy Pedestal Fan", brand: "Havells", company: "Havells India Limited", cat: "cooling", sub: "Portable Fans", spec: "Aerodynamic ABS Blades, Thermal Overload Fuse", powerW: 60, price: 2850, rooms: ["Veranda"], standard: "IS 374", type: "fan" },
  { id: 49, name: "Metal Blade Kitchen Exhaust Fan", brand: "Havells", company: "Havells India Limited", cat: "cooling", sub: "Ventilation", spec: "250mm Sweep, Steel Body, 950 m³/h Suction", powerW: 45, price: 1450, rooms: ["Kitchen"], standard: "IS 2312", type: "fan" },
  { id: 50, name: "Silent Bathroom Axial Exhaust Fan", brand: "Havells", company: "Havells India Limited", cat: "cooling", sub: "Ventilation", spec: "150mm Sweep, Backdraft Damper, <32 dB", powerW: 20, price: 1650, rooms: ["Bathroom"], standard: "IPX4 Rated", type: "fan" },
  { id: 51, name: "Smart Air Purifier with HEPA H13", brand: "Philips", company: "Signify Innovations India Limited (Philips)", cat: "cooling", sub: "Air Quality", spec: "CADR 400 m³/h, AeraSense PM2.5 Live Display", powerW: 45, price: 12900, rooms: ["Living Room", "Master Bedroom"], standard: "AHAM Certified", type: "ac" },
  { id: 52, name: "Refrigerant Dehumidifier 25L/Day", brand: "Voltas", company: "Voltas Limited (A Tata Enterprise)", cat: "cooling", sub: "Dehumidifiers", spec: "25 Litres/Day Extraction, Continuous Drain Port", powerW: 340, price: 18500, rooms: ["Master Bedroom", "Walk-in Closet"], standard: "CE Certified", type: "ac" },
  { id: 53, name: "Ultrasonic Ambient Mist Humidifier", brand: "Philips", company: "Signify Innovations India Limited (Philips)", cat: "cooling", sub: "Humidifiers", spec: "NanoCloud Tech, Zero White Dust, 4L Tank", powerW: 25, price: 3400, rooms: ["Bedroom"], standard: "CE Certified", type: "ac" },
  { id: 54, name: "Tower Air Cooler with Remote 55L", brand: "Havells", company: "Havells India Limited", cat: "cooling", sub: "Coolers", spec: "Honeycomb Cooling Pads, i-Pure Air Filtration", powerW: 170, price: 8900, rooms: ["Living Room"], standard: "IS 3315", type: "ac" },
  { id: 55, name: "Smart Glass Touch HVAC Thermostat", brand: "Schneider Electric", company: "Schneider Electric India Pvt. Ltd.", cat: "cooling", sub: "Climate Controls", spec: "Tuya / Matter Protocol, Multi-Zone Relay", powerW: 3, price: 5200, rooms: ["Main Hallway"], standard: "Matter/Zigbee", type: "switch" },
  { id: 56, name: "Centrifugal Air Curtain 900mm", brand: "Crompton", company: "Crompton Greaves Consumer Electricals Limited", cat: "cooling", sub: "Air Curtains", spec: "Magnetic Door Sensor Trigger, High Velocity Barrier", powerW: 180, price: 8500, rooms: ["Main Entrance"], standard: "CE Certified", type: "ac" },
  { id: 57, name: "Direct Cool Single Door Fridge 200L", brand: "LG", company: "LG Electronics India Pvt. Ltd.", cat: "kitchen", sub: "Refrigeration", spec: "5-Star BEE, Smart Inverter, Stabilizer-Free", powerW: 110, price: 16500, rooms: ["Kitchen"], standard: "BEE 5-Star", type: "fridge" },
  { id: 58, name: "Frost Free Double Door Fridge 360L", brand: "Samsung", company: "Samsung India Electronics Pvt. Ltd.", cat: "kitchen", sub: "Refrigeration", spec: "Convertible 5-in-1, Twin Cooling Plus", powerW: 175, price: 36000, rooms: ["Kitchen"], standard: "BEE 3-Star", type: "fridge" },
  { id: 59, name: "Side-by-Side Smart Refrigerator 670L", brand: "Bosch", company: "BSH Household Appliances (Bosch)", cat: "kitchen", sub: "Refrigeration", spec: "MultiAirFlow, In-Door Ice Maker, Home Connect", powerW: 240, price: 78000, rooms: ["Kitchen"], standard: "BEE 3-Star", type: "fridge" },
  { id: 60, name: "Hard Top Deep Chest Freezer 220L", brand: "Voltas", company: "Voltas Limited (A Tata Enterprise)", cat: "kitchen", sub: "Freezers", spec: "-18°C Tropicalized Deep Freezing, Eco R600a", powerW: 165, price: 19500, rooms: ["Utility Yard"], standard: "BEE 3-Star", type: "fridge" },
  { id: 61, name: "Convection Microwave Oven 30L", brand: "LG", company: "LG Electronics India Pvt. Ltd.", cat: "kitchen", sub: "Ovens", spec: "Charcoal Lighting Heater, Diet Fry 1400W", powerW: 1400, price: 14200, rooms: ["Kitchen"], standard: "IS 302", type: "oven" },
  { id: 62, name: "Built-in Convection Oven 71L", brand: "Bosch", company: "BSH Household Appliances (Bosch)", cat: "kitchen", sub: "Built-in Ovens", spec: "3D HotAir, 10 Auto Programs, Pyrolytic Clean", powerW: 2800, price: 38000, rooms: ["Kitchen Island"], standard: "CE Certified", type: "oven" },
  { id: 63, name: "Smart Induction Cooktop 2100W", brand: "Philips", company: "Signify Innovations India Limited (Philips)", cat: "kitchen", sub: "Cooktops", spec: "Full Glass Ceramic Top, Indian Cooking Presets", powerW: 2100, price: 3100, rooms: ["Kitchen Island"], standard: "IS 302", type: "oven" },
  { id: 64, name: "Built-in Schott Glass Gas-Electric Hob", brand: "Bosch", company: "BSH Household Appliances (Bosch)", cat: "kitchen", sub: "Hobs", spec: "4 Brass Burners + 1 Electric Induction Zone", powerW: 2200, price: 24500, rooms: ["Kitchen"], standard: "IS 302", type: "oven" },
  { id: 65, name: "Filterless Auto-Clean Chimney 90cm", brand: "Faber", company: "Franke Faber India Private Limited", cat: "kitchen", sub: "Chimneys", spec: "1350 m³/h Suction, Touch & Gesture Control", powerW: 240, price: 16500, rooms: ["Kitchen"], standard: "IS 302", type: "chimney" },
  { id: 66, name: "Commercial Heavy Mixer Grinder 1000W", brand: "Havells", company: "Havells India Limited", cat: "kitchen", sub: "Food Prep", spec: "1000W Turbo Motor, Triple Stainless Steel Jars", powerW: 1000, price: 4200, rooms: ["Kitchen"], standard: "IS 4250", type: "oven" },
  { id: 67, name: "Professional Food Processor 1200W", brand: "Bosch", company: "BSH Household Appliances (Bosch)", cat: "kitchen", sub: "Food Prep", spec: "MultiTalent 8, Slicing, Kneading, Citrus Press", powerW: 1200, price: 8900, rooms: ["Kitchen"], standard: "IS 4250", type: "oven" },
  { id: 68, name: "Double Wall Electric Kettle 1.7L", brand: "Havells", company: "Havells India Limited", cat: "kitchen", sub: "Small Appliances", spec: "Cool Touch 304 Stainless Steel, Auto Shut-Off", powerW: 1500, price: 1350, rooms: ["Kitchen", "Dining Area"], standard: "IS 302", type: "oven" },
  { id: 69, name: "Wide-Slot Automatic Toaster", brand: "Philips", company: "Signify Innovations India Limited (Philips)", cat: "kitchen", sub: "Small Appliances", spec: "830W, Integrated Bun Warmer, 8 Settings", powerW: 830, price: 1650, rooms: ["Kitchen"], standard: "IS 302", type: "oven" },
  { id: 70, name: "Digital Rapid Air Fryer 6.2L", brand: "Philips", company: "Signify Innovations India Limited (Philips)", cat: "kitchen", sub: "Cooking", spec: "2000W Rapid Air Technology, Touch Display", powerW: 2000, price: 6900, rooms: ["Kitchen"], standard: "CE Certified", type: "oven" },
  { id: 71, name: "Built-in Dishwasher 14 Place Settings", brand: "Bosch", company: "BSH Household Appliances (Bosch)", cat: "kitchen", sub: "Dishwashers", spec: "Intensive 70°C, SpeedPerfect+, EcoSilence", powerW: 1800, price: 42500, rooms: ["Kitchen"], standard: "BEE 3-Star", type: "washer" },
  { id: 72, name: "RO+UV+Mineral Water Purifier 10L", brand: "AO Smith", company: "A. O. Smith India Water Products Pvt. Ltd.", cat: "kitchen", sub: "Water Filtration", spec: "8-Stage SCMT Purification, Hot Water Dispenser", powerW: 55, price: 16800, rooms: ["Kitchen"], standard: "IS 16240", type: "geyser" },
  { id: 73, name: "15-Bar Espresso & Cappuccino Maker", brand: "Bosch", company: "BSH Household Appliances (Bosch)", cat: "kitchen", sub: "Beverage", spec: "Professional Portafilter, Steam Frothing Wand", powerW: 1100, price: 11500, rooms: ["Kitchen", "Dining Area"], standard: "CE Certified", type: "oven" },
  { id: 74, name: "Electric Automatic Rice Cooker 2.8L", brand: "Panasonic", company: "Panasonic Life Solutions India Pvt. Ltd.", cat: "kitchen", sub: "Cooking", spec: "Anodized Aluminium Pan, Keep Warm 5h", powerW: 750, price: 2600, rooms: ["Kitchen"], standard: "IS 302", type: "oven" },
  { id: 75, name: "Heavy Duct Kitchen Blower Assembly", brand: "Faber", company: "Franke Faber India Private Limited", cat: "kitchen", sub: "Ducting", spec: "160mm Heavy Anti-Backdraft Exterior Hood", powerW: 90, price: 3800, rooms: ["Kitchen"], standard: "IS 2312", type: "chimney" },
  { id: 76, name: "AI Direct Drive Front Load Washer 8kg", brand: "LG", company: "LG Electronics India Pvt. Ltd.", cat: "bathroom", sub: "Laundry", spec: "1400 RPM Steam Allergy Care, 5-Star BEE", powerW: 1900, price: 38500, rooms: ["Utility Yard", "Bathroom"], standard: "BEE 5-Star", type: "washer" },
  { id: 77, name: "Smart Inverter Top Load Washer 7.5kg", brand: "Samsung", company: "Samsung India Electronics Pvt. Ltd.", cat: "bathroom", sub: "Laundry", spec: "Ecobubble Wash, Soft Closing Door, 700 RPM", powerW: 420, price: 19800, rooms: ["Utility Yard"], standard: "BEE 5-Star", type: "washer" },
  { id: 78, name: "Integrated Washer & Condenser Dryer", brand: "Bosch", company: "BSH Household Appliances (Bosch)", cat: "bathroom", sub: "Laundry", spec: "9kg Wash / 6kg 100% Dry, Anti-Vibration Design", powerW: 2200, price: 58000, rooms: ["Utility Yard"], standard: "BEE 4-Star", type: "washer" },
  { id: 79, name: "Heat Pump Eco Clothes Dryer 8kg", brand: "Bosch", company: "BSH Household Appliances (Bosch)", cat: "bathroom", sub: "Laundry", spec: "Self-Cleaning Condenser, A+++ Efficiency", powerW: 850, price: 48000, rooms: ["Utility Yard"], standard: "CE Certified", type: "washer" },
  { id: 80, name: "Glasslined Storage Geyser 25L", brand: "Racold", company: "Ariston Group India Private Limited (Racold)", cat: "bathroom", sub: "Water Heating", spec: "Titanium Plus Enamel Tank, 8-Bar High Rise Safe", powerW: 2000, price: 10400, rooms: ["Bathroom"], standard: "BEE 5-Star", type: "geyser" },
  { id: 81, name: "Instant Electric Water Heater 3L", brand: "AO Smith", company: "A. O. Smith India Water Products Pvt. Ltd.", cat: "bathroom", sub: "Water Heating", spec: "3000W Blue Diamond Glass Lining Tank", powerW: 3000, price: 4100, rooms: ["Kitchen", "Bathroom"], standard: "IS 8978", type: "geyser" },
  { id: 82, name: "Stainless Heated Towel Rail 120W", brand: "Havells", company: "Havells India Limited", cat: "bathroom", sub: "Bathroom Comfort", spec: "Grade 304 Stainless Steel, IP44 Splashproof", powerW: 120, price: 7800, rooms: ["Master Bathroom"], standard: "IP44 Rated", type: "geyser" },
  { id: 83, name: "High-Speed Dual Jet Hand Dryer", brand: "Havells", company: "Havells India Limited", cat: "bathroom", sub: "Hygiene", spec: "Brushless Motor 1200W, 10-Second Fast Drying", powerW: 1200, price: 4600, rooms: ["Bathroom"], standard: "IS 302", type: "geyser" },
  { id: 84, name: "Mini Monoblock Water Pump 1.0 HP", brand: "Crompton", company: "Crompton Greaves Consumer Electricals Limited", cat: "bathroom", sub: "Pumping", spec: "High Head 28m, Cast Iron Body, Brass Impeller", powerW: 750, price: 6900, rooms: ["Utility Yard"], standard: "IS 8472", type: "geyser" },
  { id: 85, name: "Microcontroller Auto Water Level Controller", brand: "Havells", company: "Havells India Limited", cat: "bathroom", sub: "Automation", spec: "Magnetic Float Sensor, Dry Run Auto Cut-off", powerW: 10, price: 2400, rooms: ["Utility Yard"], standard: "CE Certified", type: "geyser" },
  { id: 86, name: "FR-LSH Pure Copper Wire 2.5mm² (100m)", brand: "Polycab", company: "Polycab India Limited", cat: "wiring", sub: "Concealed Wires", spec: "Flame Retardant Low Smoke, 1100V Grade", powerW: 0, price: 2950, rooms: ["All Circuits"], standard: "IS 694", type: "wire" },
  { id: 87, name: "3-Core Submersible Flat Cable 4.0mm²", brand: "Finolex", company: "Finolex Cables Limited", cat: "wiring", sub: "Power Cables", spec: "Heavy Electrolytic Copper for Main AC & Geysers", powerW: 0, price: 4600, rooms: ["AC Circuits"], standard: "IS 694", type: "wire" },
  { id: 88, name: "Rigid Heavy PVC Electrical Conduit 25mm", brand: "Polycab", company: "Polycab India Limited", cat: "wiring", sub: "Conduits", spec: "2.0mm Wall Thickness, Non-Flammable (3m Length)", powerW: 0, price: 85, rooms: ["Slab & Walls"], standard: "IS 9537", type: "wire" },
  { id: 89, name: "Heavy Duty 4-Way Ceiling Junction Box", brand: "Finolex", company: "Finolex Cables Limited", cat: "wiring", sub: "Junctions", spec: "Unbreakable Polycarbonate with Screw Lid", powerW: 0, price: 55, rooms: ["Ceiling Slabs"], standard: "IS 5133", type: "mcb" },
  { id: 90, name: "Double Door Distribution Board (DB) 12-Way", brand: "Schneider Electric", company: "Schneider Electric India Pvt. Ltd.", cat: "wiring", sub: "Distribution", spec: "IP42 Enclosure, Busbar Included, Reversible Door", powerW: 0, price: 3800, rooms: ["Main Hallway"], standard: "IS 13032", type: "mcb" },
  { id: 91, name: "Miniature Circuit Breaker (MCB) 32A C-Curve", brand: "Schneider Electric", company: "Schneider Electric India Pvt. Ltd.", cat: "wiring", sub: "Protection", spec: "10kA Breaking Capacity, Acti9 Series", powerW: 0, price: 240, rooms: ["Main DB"], standard: "IS/IEC 60898", type: "mcb" },
  { id: 92, name: "Human Safe RCCB 40A 30mA", brand: "Legrand", company: "Legrand India Private Limited", cat: "wiring", sub: "Shock Protection", spec: "2-Pole 30mA Instant Earth Leakage Tripping", powerW: 0, price: 2450, rooms: ["Main DB"], standard: "IS 12640", type: "mcb" },
  { id: 93, name: "RCBO Integrated Dual Breaker Unit", brand: "Schneider Electric", company: "Schneider Electric India Pvt. Ltd.", cat: "wiring", sub: "Protection", spec: "Overload + Short Circuit + 30mA Shock Safe", powerW: 0, price: 3100, rooms: ["Wet Areas (Bath/Kitchen)"], standard: "IEC 61009", type: "mcb" },
  { id: 94, name: "Type 2 Lightning Surge Protection (SPD)", brand: "Legrand", company: "Legrand India Private Limited", cat: "wiring", sub: "Lightning & Surge", spec: "40kA 4-Pole Surge Arrestor for Home Electronics", powerW: 0, price: 4600, rooms: ["Main Panel"], standard: "IEC 61643", type: "mcb" },
  { id: 95, name: "Chemical Copper Earthing Electrode 2m", brand: "Polycab", company: "Polycab India Limited", cat: "wiring", sub: "Earthing", spec: "50mm Pipe Electrode + 25kg Backfill Compound", powerW: 0, price: 4100, rooms: ["Ground Yard"], standard: "IS 3043", type: "wire" },
  { id: 96, name: "Matter/Zigbee Smart Home Gateway Hub", brand: "Schneider Electric", company: "Schneider Electric India Pvt. Ltd.", cat: "smarthome", sub: "Automation", spec: "Multi-Protocol: Zigbee 3.0, Thread, Matter, Wi-Fi", powerW: 5, price: 4400, rooms: ["Living Room"], standard: "Matter Certified", type: "smartlock" },
  { id: 97, name: "360° All-in-One Smart Wi-Fi IR Controller", brand: "Havells", company: "Havells India Limited", cat: "smarthome", sub: "IR Controls", spec: "Controls Split AC, TV & Soundbar from Mobile", powerW: 2, price: 1250, rooms: ["Living Room", "Bedroom"], standard: "CE Certified", type: "tv" },
  { id: 98, name: "Biometric Smart Digital Door Lock", brand: "Yale", company: "ASSA ABLOY India Private Limited (Yale)", cat: "smarthome", sub: "Security Access", spec: "Fingerprint, RFID Card, PIN, App BLE Unlock", powerW: 4, price: 15500, rooms: ["Main Door Entrance"], standard: "ANSI Grade 2", type: "smartlock" },
  { id: 99, name: "Outdoor 2K Pan-Tilt Security CCTV Camera", brand: "CP PLUS", company: "Aditya Infotech Limited (CP PLUS)", cat: "smarthome", sub: "Surveillance", spec: "Color Night Vision, IP66 Waterproof, AI Motion", powerW: 10, price: 3900, rooms: ["Carport Driveway", "Terrace"], standard: "IP66 Rated", type: "cctv" },
  { id: 100, name: "mmWave Human Radar Presence Sensor", brand: "Schneider Electric", company: "Schneider Electric India Pvt. Ltd.", cat: "smarthome", sub: "Presence Sensors", spec: "24GHz Micro-Motion Detection (Even Breathing)", powerW: 2, price: 2850, rooms: ["Living Room", "Bathroom"], standard: "Zigbee 3.0", type: "smartlock" }
];

const RoomPresetMapping = {
  "Living Room": [1, 5, 6, 8, 10, 13, 14, 16, 23, 24, 27, 28, 29, 41, 46, 51, 96, 97],
  "Bedroom": [1, 2, 3, 5, 6, 8, 9, 10, 16, 21, 23, 28, 32, 41, 46],
  "Kitchen": [3, 7, 8, 14, 22, 23, 47, 49, 57, 58, 61, 63, 64, 65, 66, 68, 70, 71, 72],
  "Bathroom": [3, 7, 23, 33, 50, 80, 81, 82, 93],
  "Study Room": [1, 6, 9, 11, 23, 44, 45, 96]
};

// ==========================================================================
// 3. ROUTING & EVENT CONTROLLER
// ==========================================================================
function switchView(viewId) {
  ['login-view', 'hub-view', 'workspace-view', 'civil-view', 'electrical-view'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      if (id === viewId) {
        el.classList.remove('view-hidden');
        el.classList.add('view-active');
      } else {
        el.classList.remove('view-active');
        el.classList.add('view-hidden');
      }
    }
  });
  State.activeView = viewId;

  if (viewId === 'workspace-view') {
    setTimeout(() => {
      initGoogleMap();
      initThreeEngine();
    }, 150);
  } else if (viewId === 'civil-view') {
    renderCivilCatalog();
  } else if (viewId === 'electrical-view') {
    renderElectricalCatalog();
  }
}

function setupLoginAndRoutingEvents() {
  const loginForm = document.getElementById('login-form');
  const loginBtn = document.getElementById('btn-login-submit');

  if (loginBtn) {
    loginBtn.addEventListener('click', () => switchView('hub-view'));
  }
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      switchView('hub-view');
    });
  }

  document.getElementById('btn-mode-realworld')?.addEventListener('click', () => switchView('workspace-view'));
  document.getElementById('btn-mode-civil')?.addEventListener('click', () => switchView('civil-view'));
  document.getElementById('btn-mode-electrical')?.addEventListener('click', () => switchView('electrical-view'));

  document.getElementById('btn-back-hub')?.addEventListener('click', () => switchView('hub-view'));
  document.getElementById('btn-back-hub-from-civil')?.addEventListener('click', () => switchView('hub-view'));
  document.getElementById('btn-back-hub-from-elec')?.addEventListener('click', () => switchView('hub-view'));

  document.getElementById('btn-switch-to-civil')?.addEventListener('click', () => switchView('civil-view'));
  document.getElementById('btn-switch-to-electrical')?.addEventListener('click', () => switchView('electrical-view'));
  document.getElementById('btn-switch-to-elec-from-civil')?.addEventListener('click', () => switchView('electrical-view'));
  document.getElementById('btn-switch-to-civil-from-elec')?.addEventListener('click', () => switchView('civil-view'));
}

// ==========================================================================
// 3B. CIVIL CONSEQUENCE ENGINE (IDENTICAL STRUCTURE TO ELECTRICAL)
// ==========================================================================
function applyElectricalLayoutClassesToCivilView() {
  const civilView = document.getElementById('civil-view');
  if (!civilView) return;

  civilView.style.flexDirection = 'column';
  civilView.style.background = '#080c14';
  civilView.style.width = '100vw';
  civilView.style.height = '100vh';

  civilView.querySelector('.civil-navbar')?.classList.add('elec-navbar');
  civilView.querySelector('.civil-brand')?.classList.add('elec-brand');
  civilView.querySelector('.civil-header-stats')?.classList.add('elec-header-stats');
  civilView.querySelector('.civil-nav-buttons')?.classList.add('elec-nav-buttons');
  civilView.querySelector('.civil-layout-body')?.classList.add('elec-layout-body');
  civilView.querySelector('.civil-sidebar')?.classList.add('elec-sidebar');
  civilView.querySelector('.civil-main-content')?.classList.add('elec-main-content');
  document.getElementById('civil-cards-container')?.classList.add('appliance-cards-grid');

  civilView.querySelectorAll('.civil-cat-btn').forEach(btn => btn.classList.add('cat-filter-btn'));
  civilView.querySelectorAll('.civil-preset-btn').forEach(btn => btn.classList.add('room-preset-btn'));
}

function renderCivilCatalog() {
  applyElectricalLayoutClassesToCivilView();

  const container = document.getElementById('civil-cards-container');
  if (!container) return;

  const query = (document.getElementById('civil-search-input')?.value || '').toLowerCase().trim();
  const catFilter = State.activeCivilCategory;
  const brandFilter = State.activeCivilBrand;

  container.innerHTML = '';

  const filtered = CivilDatabase.filter(item => {
    const matchCat = (catFilter === 'all') || (item.cat.toLowerCase() === catFilter.toLowerCase());
    const matchBrand = (brandFilter === 'all') ||
                       item.brand.toLowerCase().includes(brandFilter.toLowerCase()) ||
                       item.company.toLowerCase().includes(brandFilter.toLowerCase());
    const matchQuery = item.name.toLowerCase().includes(query) ||
                       item.spec.toLowerCase().includes(query) ||
                       item.brand.toLowerCase().includes(query) ||
                       item.company.toLowerCase().includes(query) ||
                       item.sub.toLowerCase().includes(query);
    return matchCat && matchBrand && matchQuery;
  });

  const countEl = document.getElementById('civil-results-count');
  if (countEl) {
    countEl.textContent = `Showing ${filtered.length} of ${CivilDatabase.length} house-building civil components with verified product images`;
  }

  filtered.forEach(item => {
    const isSelected = State.selectedCivilIds.has(item.id);
    const card = document.createElement('div');
    card.className = `appliance-card ${isSelected ? 'selected' : ''}`;

    const svgImgUrl = generateProductSVG(item.type, item.brand);

    card.innerHTML = `
      <div class="card-img-wrap">
        <img src="${svgImgUrl}" alt="${item.name}">
        <span class="brand-floating-badge">${item.brand}</span>
      </div>
      <div class="item-company-name"><i class="fa-solid fa-building"></i> ${item.company}</div>
      <div class="card-top-row">
        <span class="item-badge-num">#${String(item.id).padStart(3, '0')}</span>
        <span class="item-category-tag">${item.sub}</span>
      </div>
      <h4>${item.name}</h4>
      <div class="item-specs-line">${item.spec}</div>
      <div class="item-meta-row">
        <span class="item-power"><i class="fa-solid fa-star"></i> ${item.rating} (${item.priceBand})</span>
        <span class="item-price">₹${item.price.toLocaleString('en-IN')}</span>
      </div>
      <div class="card-action-row">
        <button type="button" class="btn-toggle-select civil-select-btn ${isSelected ? 'selected' : ''}" data-id="${item.id}">
          <i class="fa-solid ${isSelected ? 'fa-check' : 'fa-plus'}"></i> ${isSelected ? 'Included' : 'Add to Plan'}
        </button>
        <button type="button" class="btn-view-spec civil-info-btn" data-id="${item.id}" title="View Technical Datasheet & Manufacturer">
          <i class="fa-solid fa-circle-info"></i>
        </button>
      </div>
    `;

    container.appendChild(card);
  });

  container.querySelectorAll('.civil-select-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.currentTarget.dataset.id);
      if (State.selectedCivilIds.has(id)) {
        State.selectedCivilIds.delete(id);
      } else {
        State.selectedCivilIds.add(id);
      }
      renderCivilCatalog();
      updateCivilSummaryStats();
    });
  });

  container.querySelectorAll('.civil-info-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.currentTarget.dataset.id);
      openCivilDetailModal(id);
    });
  });
}

function updateCivilSummaryStats() {
  let totalCost = 0;
  State.selectedCivilIds.forEach(id => {
    const item = CivilDatabase.find(x => x.id === id);
    if (item) totalCost += item.price;
  });

  const countEl = document.getElementById('stat-civil-count');
  const totalEl = document.getElementById('stat-civil-total');
  if (countEl) countEl.textContent = State.selectedCivilIds.size;
  if (totalEl) totalEl.textContent = totalCost.toLocaleString('en-IN');
}

function openCivilDetailModal(id) {
  const item = CivilDatabase.find(x => x.id === id);
  if (!item) return;

  const modal = document.getElementById('civil-detail-modal') || document.getElementById('item-detail-modal');
  if (!modal) return;

  const isSharedModal = (modal.id === 'item-detail-modal');
  document.getElementById(isSharedModal ? 'modal-product-id' : 'modal-civil-id').textContent = `CIV-${String(item.id).padStart(4, '0')}`;
  document.getElementById(isSharedModal ? 'modal-product-name' : 'modal-civil-name').textContent = item.name;
  document.getElementById(isSharedModal ? 'modal-product-sub' : 'modal-civil-sub').textContent = `${item.cat.toUpperCase()} • ${item.sub} • Company: ${item.company}`;
  document.getElementById(isSharedModal ? 'modal-product-img' : 'modal-civil-img').src = generateProductSVG(item.type, item.brand);

  document.getElementById(isSharedModal ? 'modal-specs-table' : 'modal-civil-specs-table').innerHTML = `
    <div class="spec-row"><span class="spec-label">Registered Manufacturer</span><span class="spec-val">${item.company}</span></div>
    <div class="spec-row"><span class="spec-label">Brand / Packaging</span><span class="spec-val">${item.brand} (${item.sub})</span></div>
    <div class="spec-row"><span class="spec-label">Market Rating</span><span class="spec-val">★ ${item.rating}</span></div>
    <div class="spec-row"><span class="spec-label">Conformity Standard</span><span class="spec-val">${item.standard}</span></div>
    <div class="spec-row"><span class="spec-label">Approx. Price Range</span><span class="spec-val">${item.priceBand}</span></div>
    <div class="spec-row"><span class="spec-label">Unit Rate</span><span class="spec-val">₹${item.price.toLocaleString('en-IN')}</span></div>
  `;

  document.getElementById(isSharedModal ? 'modal-elec-table' : 'modal-civil-price-table').innerHTML = `
    <div class="spec-row" style="grid-column: span 2;"><span class="spec-label">Best For</span><span class="spec-val">${item.spec}</span></div>
    <div class="spec-row" style="grid-column: span 2;"><span class="spec-label">Structural Zones</span><span class="spec-val">${item.rooms.join(', ')}</span></div>
  `;

  document.getElementById(isSharedModal ? 'modal-json-preview' : 'modal-civil-json-preview').textContent = JSON.stringify(item, null, 2);
  modal.classList.remove('hidden');
}

function setupCivilInteractions() {
  applyElectricalLayoutClassesToCivilView();

  const brandDropdown = document.getElementById('civil-brand-filter');
  if (brandDropdown) {
    brandDropdown.innerHTML = `
      <option value="all">All Manufacturers / Companies (65 Items)</option>
      <option value="UltraTech">1. UltraTech Cement, RMC & Fixoblock (Aditya Birla)</option>
      <option value="Ambuja">2. Ambuja Cement (Adani Group)</option>
      <option value="ACC">3. ACC Cement & Concrete (Adani Group)</option>
      <option value="Dalmia">4. Dalmia Cement (Dalmia Bharat)</option>
      <option value="JSW">5. JSW Cement & JSW NeoSteel (JSW Group)</option>
      <option value="Bangur">6. Bangur Cement (Shree Cement)</option>
      <option value="Tata">7. Tata Steel Limited (Tata Tiscon & Tata Wiron)</option>
      <option value="Jindal Panther">8. Jindal Steel & Power (Jindal Panther)</option>
      <option value="SAIL">9. Steel Authority of India (SAIL SeQR)</option>
      <option value="Kamdhenu">10. Kamdhenu Limited (Kamdhenu NXT)</option>
      <option value="Magicrete">11. Magicrete Building Solutions (AAC)</option>
      <option value="Birla Aerocon">12. HIL Limited (Birla Aerocon AAC)</option>
      <option value="Porotherm">13. Wienerberger India (Porotherm Clay & Dryfix)</option>
      <option value="Kajaria">14. Kajaria Ceramics Limited (Tiles)</option>
      <option value="Somany">15. Somany Ceramics Limited (Tiles)</option>
      <option value="MYK Laticrete">16. MYK Laticrete (Tile Adhesive & Epoxy Grout)</option>
      <option value="Pidilite">17. Pidilite Industries (Dr. Fixit & Roff)</option>
      <option value="Fosroc">18. Fosroc Chemicals India</option>
      <option value="Sika">19. Sika India Pvt. Ltd.</option>
      <option value="Saint-Gobain">20. Saint-Gobain (Toughened Glass, Gyproc & Weber)</option>
      <option value="Fenesta">21. Fenesta Building Systems (UPVC Windows)</option>
      <option value="CenturyPly">22. Century Plyboards (BWP Marine Flush Doors)</option>
      <option value="Birla White">23. Birla White & JK White (WallCare Putty)</option>
      <option value="Asian Paints">24. Asian Paints Limited</option>
      <option value="Berger">25. Berger Paints India Limited</option>
      <option value="Astral">26. Astral Limited (CPVC Pipes)</option>
      <option value="Ashirvad">27. Ashirvad Pipes & Water Tanks (Aliaxis)</option>
      <option value="Sintex">28. Sintex BAPL (1000L Overhead Water Tanks)</option>
      <option value="Jaquar">29. Jaquar Group (Diverters & Sanitaryware)</option>
      <option value="Kohler">30. Kohler India (Luxury Sanitaryware)</option>
    `;
    brandDropdown.addEventListener('change', (e) => {
      State.activeCivilBrand = e.target.value;
      renderCivilCatalog();
    });
  }

  document.querySelectorAll('.civil-cat-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.civil-cat-btn').forEach(b => b.classList.remove('active'));
      const target = e.currentTarget;
      target.classList.add('active');
      State.activeCivilCategory = target.dataset.category;
      renderCivilCatalog();
    });
  });

  document.querySelectorAll('.civil-preset-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const preset = e.currentTarget.dataset.preset;
      const presetMap = {
        rcc: [1, 2, 4, 7, 8, 9, 10, 12, 15, 16, 23, 24, 49, 50, 55],
        masonry: [3, 6, 13, 14, 18, 19, 20, 21, 22, 51, 52, 53],
        finishing: [26, 27, 28, 29, 30, 31, 32, 37, 38, 39, 40, 45, 46, 47, 48, 61, 62, 63, 64, 65],
        waterproofing: [2, 5, 33, 34, 35, 36, 41, 42, 43, 44, 54, 56, 57, 58, 59, 60]
      };
      (presetMap[preset] || []).forEach(id => State.selectedCivilIds.add(id));
      renderCivilCatalog();
      updateCivilSummaryStats();
    });
  });

  document.getElementById('civil-search-input')?.addEventListener('input', renderCivilCatalog);

  document.getElementById('btn-clear-civil-selection')?.addEventListener('click', () => {
    State.selectedCivilIds.clear();
    renderCivilCatalog();
    updateCivilSummaryStats();
  });

  document.getElementById('btn-close-civil-modal')?.addEventListener('click', () => {
    document.getElementById('civil-detail-modal')?.classList.add('hidden');
  });

  document.getElementById('btn-open-blueprint-gallery-from-civil')?.addEventListener('click', () => {
    document.getElementById('blueprint-gallery-modal')?.classList.remove('hidden');
    drawArchitecturalGalleryPreviews();
  });
}

// ==========================================================================
// 4. ELECTRICAL CATALOG ENGINE WITH ACCURATE PRODUCT VISUALS
// ==========================================================================
function renderElectricalCatalog() {
  const container = document.getElementById('appliance-cards-container');
  if (!container) return;

  const query = (document.getElementById('elec-search-input')?.value || '').toLowerCase().trim();
  const catFilter = State.activeCategoryFilter;
  const brandFilter = State.activeBrandFilter;

  container.innerHTML = '';

  const filtered = ElectricalDatabase.filter(item => {
    const matchCat = (catFilter === 'all') || (item.cat === catFilter);
    const matchBrand = (brandFilter === 'all') || (item.company.toLowerCase().includes(brandFilter.toLowerCase()));
    const matchQuery = item.name.toLowerCase().includes(query) ||
                       item.spec.toLowerCase().includes(query) ||
                       item.brand.toLowerCase().includes(query) ||
                       item.company.toLowerCase().includes(query) ||
                       item.sub.toLowerCase().includes(query);
    return matchCat && matchBrand && matchQuery;
  });

  const countText = document.getElementById('results-count-text');
  if (countText) {
    countText.textContent = `Showing ${filtered.length} of 100 components with verified product images`;
  }

  filtered.forEach(item => {
    const isSelected = State.selectedApplianceIds.has(item.id);
    const card = document.createElement('div');
    card.className = `appliance-card ${isSelected ? 'selected' : ''}`;

    const svgImgUrl = generateProductSVG(item.type, item.brand);

    card.innerHTML = `
      <div class="card-img-wrap">
        <img src="${svgImgUrl}" alt="${item.name}">
        <span class="brand-floating-badge">${item.brand}</span>
      </div>
      <div class="item-company-name"><i class="fa-solid fa-building"></i> ${item.company}</div>
      <div class="card-top-row">
        <span class="item-badge-num">#${String(item.id).padStart(3, '0')}</span>
        <span class="item-category-tag">${item.sub}</span>
      </div>
      <h4>${item.name}</h4>
      <div class="item-specs-line">${item.spec}</div>
      <div class="item-meta-row">
        <span class="item-power"><i class="fa-solid fa-bolt"></i> ${item.powerW > 0 ? item.powerW + ' W' : '0 W (Passive)'}</span>
        <span class="item-price">₹${item.price.toLocaleString('en-IN')}</span>
      </div>
      <div class="card-action-row">
        <button type="button" class="btn-toggle-select elec-select-btn ${isSelected ? 'selected' : ''}" data-id="${item.id}">
          <i class="fa-solid ${isSelected ? 'fa-check' : 'fa-plus'}"></i> ${isSelected ? 'Included' : 'Add to Plan'}
        </button>
        <button type="button" class="btn-view-spec elec-info-btn" data-id="${item.id}" title="View Technical Datasheet & Manufacturer">
          <i class="fa-solid fa-circle-info"></i>
        </button>
      </div>
    `;

    container.appendChild(card);
  });

  container.querySelectorAll('.elec-select-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.currentTarget.dataset.id);
      if (State.selectedApplianceIds.has(id)) {
        State.selectedApplianceIds.delete(id);
      } else {
        State.selectedApplianceIds.add(id);
      }
      renderElectricalCatalog();
      updateElectricalSummaryStats();
    });
  });

  container.querySelectorAll('.elec-info-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.currentTarget.dataset.id);
      openItemDetailModal(id);
    });
  });
}

function updateElectricalSummaryStats() {
  let totalWatts = 0;
  let totalCost = 0;

  State.selectedApplianceIds.forEach(id => {
    const item = ElectricalDatabase.find(x => x.id === id);
    if (item) {
      totalWatts += item.powerW;
      totalCost += item.price;
    }
  });

  const countEl = document.getElementById('stat-selected-count');
  const loadEl = document.getElementById('stat-total-load');
  const costEl = document.getElementById('stat-total-cost');
  if (countEl) countEl.textContent = State.selectedApplianceIds.size;
  if (loadEl) loadEl.textContent = (totalWatts / 1000).toFixed(2);
  if (costEl) costEl.textContent = totalCost.toLocaleString('en-IN');
}

function setupElectricalInteractions() {
  document.querySelectorAll('#electrical-view .cat-filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('#electrical-view .cat-filter-btn').forEach(b => b.classList.remove('active'));
      const target = e.currentTarget;
      target.classList.add('active');
      State.activeCategoryFilter = target.dataset.category;
      renderElectricalCatalog();
    });
  });

  document.getElementById('elec-brand-filter')?.addEventListener('change', (e) => {
    State.activeBrandFilter = e.target.value;
    renderElectricalCatalog();
  });

  document.querySelectorAll('#electrical-view .room-preset-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const room = e.currentTarget.dataset.room;
      const ids = RoomPresetMapping[room] || [];
      ids.forEach(id => State.selectedApplianceIds.add(id));
      renderElectricalCatalog();
      updateElectricalSummaryStats();
    });
  });

  document.getElementById('elec-search-input')?.addEventListener('input', renderElectricalCatalog);

  document.getElementById('btn-clear-selection')?.addEventListener('click', () => {
    State.selectedApplianceIds.clear();
    renderElectricalCatalog();
    updateElectricalSummaryStats();
  });

  document.getElementById('btn-close-detail-modal')?.addEventListener('click', () => {
    document.getElementById('item-detail-modal')?.classList.add('hidden');
  });

  document.getElementById('btn-open-blueprint-gallery')?.addEventListener('click', () => {
    document.getElementById('blueprint-gallery-modal')?.classList.remove('hidden');
    drawArchitecturalGalleryPreviews();
  });
  document.getElementById('btn-close-gallery-modal')?.addEventListener('click', () => {
    document.getElementById('blueprint-gallery-modal')?.classList.add('hidden');
  });
}

function openItemDetailModal(id) {
  const item = ElectricalDatabase.find(x => x.id === id);
  if (!item) return;

  const modal = document.getElementById('item-detail-modal');
  if (!modal) return;

  document.getElementById('modal-product-id').textContent = `ELEC-${String(item.id).padStart(4, '0')}`;
  document.getElementById('modal-product-name').textContent = item.name;
  document.getElementById('modal-product-sub').textContent = `${item.cat.toUpperCase()} • ${item.sub} • Company: ${item.company}`;
  document.getElementById('modal-product-img').src = generateProductSVG(item.type, item.brand);

  document.getElementById('modal-specs-table').innerHTML = `
    <div class="spec-row"><span class="spec-label">Registered Manufacturer</span><span class="spec-val">${item.company}</span></div>
    <div class="spec-row"><span class="spec-label">Brand / Range</span><span class="spec-val">${item.brand}</span></div>
    <div class="spec-row"><span class="spec-label">Parameters & Rating</span><span class="spec-val">${item.spec}</span></div>
    <div class="spec-row"><span class="spec-label">Conformity Standard</span><span class="spec-val">${item.standard}</span></div>
    <div class="spec-row"><span class="spec-label">Rated Wattage</span><span class="spec-val">${item.powerW} Watts</span></div>
    <div class="spec-row"><span class="spec-label">Market Estimated Price</span><span class="spec-val">₹${item.price.toLocaleString('en-IN')}</span></div>
  `;

  document.getElementById('modal-elec-table').innerHTML = `
    <div class="spec-row"><span class="spec-label">Rated Voltage</span><span class="spec-val">230V AC, 50 Hz Single Phase</span></div>
    <div class="spec-row"><span class="spec-label">Suitable Placement</span><span class="spec-val">${item.rooms.join(', ')}</span></div>
    <div class="spec-row"><span class="spec-label">Earthing Protection</span><span class="spec-val">${item.powerW > 1000 ? 'Mandatory (IS 3043)' : 'Recommended'}</span></div>
    <div class="spec-row"><span class="spec-label">Circuit Breaker Rating</span><span class="spec-val">${item.powerW > 1500 ? '16A/25A C-Curve' : '6A/10A B-Curve'}</span></div>
  `;

  const mongoDoc = {
    productId: `ELEC-${String(item.id).padStart(4, '0')}`,
    name: item.name,
    brand: item.brand,
    manufacturer: item.company,
    category: item.cat,
    subcategory: item.sub,
    specifications: {
      rating: item.spec,
      powerConsumptionWatts: item.powerW,
      voltageGrade: "230V / 50Hz",
      complianceStandard: item.standard
    },
    pricing: {
      currency: "INR",
      estimatedPrice: item.price
    },
    placement: {
      suitableRooms: item.rooms,
      mountingType: item.cat === 'switches' ? 'Modular Wall Flush' : 'Surface / Ceiling'
    }
  };
  document.getElementById('modal-json-preview').textContent = JSON.stringify(mongoDoc, null, 2);

  modal.classList.remove('hidden');
}

function drawArchitecturalGalleryPreviews() {
  function createCardPreview(id, renderFn) {
    const el = document.getElementById(id);
    if (!el || el.children.length > 0) return;
    const canvas = document.createElement('canvas');
    canvas.width = 440;
    canvas.height = 220;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    const ctx = canvas.getContext('2d');
    renderFn(ctx, 440, 220);
    el.appendChild(canvas);
  }

  createCardPreview('preview-elevation-1', (ctx, w, h) => {
    ctx.fillStyle = '#7bb3e6'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#2e663a'; ctx.fillRect(0, 180, w, 40);
    ctx.fillStyle = '#1e242d'; ctx.fillRect(0, 195, w, 25);
    ctx.fillStyle = '#f8fafc'; ctx.fillRect(100, 30, 240, 150);
    ctx.fillStyle = '#161a22'; ctx.fillRect(110, 40, 110, 70);
    ctx.fillStyle = '#b77339'; ctx.fillRect(120, 50, 90, 50);
    ctx.fillStyle = '#232931'; ctx.fillRect(230, 20, 100, 160);
    ctx.fillStyle = '#ffe2b3'; ctx.fillRect(250, 70, 60, 60);
    ctx.fillStyle = '#c5a074'; ctx.fillRect(254, 74, 52, 52);
    ctx.fillStyle = '#cbd5e1'; ctx.fillRect(110, 120, 110, 60);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(130, 140, 70, 30);
  });

  createCardPreview('preview-elevation-2', (ctx, w, h) => {
    ctx.fillStyle = '#82b5df'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#2e663a'; ctx.fillRect(0, 180, w, 40);
    ctx.fillStyle = '#f8fafc'; ctx.fillRect(120, 45, 200, 135);
    ctx.fillStyle = '#b77339'; ctx.fillRect(120, 45, 90, 65);
    ctx.fillStyle = '#161a22'; ctx.strokeRect(135, 60, 60, 40);
    ctx.fillStyle = '#94a3b8'; ctx.fillRect(215, 45, 105, 70);
    ctx.fillStyle = '#0f172a'; ctx.fillRect(225, 55, 85, 50);
  });

  createCardPreview('preview-plan-top', (ctx, w, h) => {
    ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4;
    ctx.strokeRect(60, 20, 320, 180);
    ctx.fillStyle = '#334155'; ctx.fillRect(65, 25, 90, 80);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(75, 35, 30, 60);
    ctx.fillStyle = '#dc2626'; ctx.fillRect(115, 35, 30, 60);
    ctx.fillStyle = '#b7915b'; ctx.fillRect(160, 25, 140, 80);
    ctx.fillStyle = '#f8fafc'; ctx.fillRect(190, 45, 40, 30);
    ctx.fillStyle = '#475569'; ctx.fillRect(305, 25, 70, 80);
    ctx.fillStyle = '#b7915b'; ctx.fillRect(65, 110, 150, 85);
    ctx.fillStyle = '#38bdf8'; ctx.font = '10px JetBrains Mono';
    ctx.fillText('DUAL GARAGE', 75, 100);
    ctx.fillText('ISLAND KITCHEN', 170, 70);
    ctx.fillText('MASTER BEDROOM', 290, 160);
  });

  createCardPreview('preview-plan-iso', (ctx, w, h) => {
    ctx.fillStyle = '#1e293b'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#06b6d4'; ctx.lineWidth = 2;
    ctx.strokeRect(80, 40, 120, 70);
    ctx.strokeRect(210, 40, 150, 70);
    ctx.strokeRect(80, 120, 280, 70);
    ctx.fillStyle = '#cbd5e1'; ctx.font = '11px sans-serif';
    ctx.fillText('Living Hall & Media Wall (IS 1293 Sockets)', 90, 75);
    ctx.fillText('Kitchen (Chimney, 16A Dedicated Hobs)', 220, 75);
    ctx.fillText('En-Suite Bedrooms & Climate BLDC Automation', 90, 155);
  });
}

// ==========================================================================
// 4B. LIVE BOQ ESTIMATE SUMMARY MODAL (CIVIL + ELECTRICAL AGGREGATOR)
// ==========================================================================
function openBOQSummaryModal() {
  let modal = document.getElementById('boq-summary-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'boq-summary-modal';
    modal.className = 'modal-overlay hidden';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(8,12,20,0.88);backdrop-filter:blur(8px);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;';
    modal.innerHTML = `
      <div style="background:#0f172a;border:1px solid #06b6d4;border-radius:16px;max-width:860px;width:100%;max-height:88vh;display:flex;flex-direction:column;color:#f8fafc;box-shadow:0 20px 50px rgba(0,0,0,0.7);">
        <div style="padding:18px 24px;border-bottom:1px solid #1e293b;display:flex;justify-content:space-between;align-items:center;">
          <div>
            <h3 style="margin:0;font-size:18px;color:#38bdf8;"><i class="fa-solid fa-file-invoice-dollar"></i> BuildSphere 3D — Live House BOQ Estimate</h3>
            <p id="boq-subtitle" style="margin:4px 0 0;font-size:12px;color:#94a3b8;"></p>
          </div>
          <div style="display:flex;gap:10px;">
            <button type="button" id="btn-print-boq" style="background:#10b981;color:#fff;border:none;padding:8px 14px;border-radius:8px;cursor:pointer;font-weight:700;"><i class="fa-solid fa-print"></i> Print / Save PDF</button>
            <button type="button" id="btn-close-boq" style="background:#ef4444;color:#fff;border:none;padding:8px 14px;border-radius:8px;cursor:pointer;font-weight:700;">✕</button>
          </div>
        </div>
        <div id="boq-modal-body" style="padding:20px 24px;overflow-y:auto;flex:1;"></div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById('btn-close-boq').addEventListener('click', () => {
      modal.classList.add('hidden');
      modal.style.display = 'none';
    });
    document.getElementById('btn-print-boq').addEventListener('click', () => window.print());
  }

  let civilTotal = 0;
  let elecTotal = 0;
  let totalWatts = 0;

  const civilRows = [];
  State.selectedCivilIds.forEach(id => {
    const item = CivilDatabase.find(x => x.id === id);
    if (item) {
      civilTotal += item.price;
      civilRows.push(`
        <tr style="border-bottom:1px solid #1e293b;">
          <td style="padding:8px;">#CIV-${String(item.id).padStart(3, '0')}</td>
          <td style="padding:8px;font-weight:600;">${item.name}</td>
          <td style="padding:8px;color:#94a3b8;">${item.brand}</td>
          <td style="padding:8px;color:#38bdf8;">${item.cat}</td>
          <td style="padding:8px;text-align:right;font-weight:700;color:#10b981;">₹${item.price.toLocaleString('en-IN')}</td>
        </tr>
      `);
    }
  });

  const elecRows = [];
  State.selectedApplianceIds.forEach(id => {
    const item = ElectricalDatabase.find(x => x.id === id);
    if (item) {
      elecTotal += item.price;
      totalWatts += item.powerW;
      elecRows.push(`
        <tr style="border-bottom:1px solid #1e293b;">
          <td style="padding:8px;">#ELEC-${String(item.id).padStart(3, '0')}</td>
          <td style="padding:8px;font-weight:600;">${item.name}</td>
          <td style="padding:8px;color:#94a3b8;">${item.brand}</td>
          <td style="padding:8px;color:#facc15;">${item.powerW} W</td>
          <td style="padding:8px;text-align:right;font-weight:700;color:#10b981;">₹${item.price.toLocaleString('en-IN')}</td>
        </tr>
      `);
    }
  });

  const grandTotal = civilTotal + elecTotal;
  document.getElementById('boq-subtitle').textContent =
    `Site: ${State.selectedLocation.name} • Structure: ${State.config.floors} Floors (${State.config.bhk} BHK) • Style #${State.currentHouseIndex + 1}`;

  document.getElementById('boq-modal-body').innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:20px;">
      <div style="background:#1e293b;padding:14px;border-radius:10px;border-left:4px solid #38bdf8;">
        <div style="font-size:11px;color:#94a3b8;">CIVIL MATERIALS (${civilRows.length} Items)</div>
        <div style="font-size:20px;font-weight:800;color:#f8fafc;margin-top:4px;">₹${civilTotal.toLocaleString('en-IN')}</div>
      </div>
      <div style="background:#1e293b;padding:14px;border-radius:10px;border-left:4px solid #facc15;">
        <div style="font-size:11px;color:#94a3b8;">ELECTRICAL (${elecRows.length} Items • ${(totalWatts / 1000).toFixed(2)} kW)</div>
        <div style="font-size:20px;font-weight:800;color:#f8fafc;margin-top:4px;">₹${elecTotal.toLocaleString('en-IN')}</div>
      </div>
      <div style="background:#1e293b;padding:14px;border-radius:10px;border-left:4px solid #10b981;">
        <div style="font-size:11px;color:#94a3b8;">COMBINED BOQ UNIT RATE TOTAL</div>
        <div style="font-size:20px;font-weight:800;color:#10b981;margin-top:4px;">₹${grandTotal.toLocaleString('en-IN')}</div>
      </div>
    </div>
    <h4 style="margin:12px 0 8px;color:#38bdf8;">1. Selected Civil Materials</h4>
    ${civilRows.length > 0 ? `<table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:18px;"><thead><tr style="background:#1e293b;text-align:left;"><th style="padding:8px;">Code</th><th style="padding:8px;">Material</th><th style="padding:8px;">Brand</th><th style="padding:8px;">Category</th><th style="padding:8px;text-align:right;">Unit Price</th></tr></thead><tbody>${civilRows.join('')}</tbody></table>` : `<p style="color:#64748b;font-size:13px;">No civil materials selected yet. Click "+ Add to Plan" on any Civil card.</p>`}
    <h4 style="margin:16px 0 8px;color:#facc15;">2. Selected Electrical Appliances & Components</h4>
    ${elecRows.length > 0 ? `<table style="width:100%;border-collapse:collapse;font-size:13px;"><thead><tr style="background:#1e293b;text-align:left;"><th style="padding:8px;">Code</th><th style="padding:8px;">Component</th><th style="padding:8px;">Brand</th><th style="padding:8px;">Load</th><th style="padding:8px;text-align:right;">Unit Price</th></tr></thead><tbody>${elecRows.join('')}</tbody></table>` : `<p style="color:#64748b;font-size:13px;">No electrical items selected yet. Click "+ Add to Plan" on any Electrical card.</p>`}
  `;

  modal.classList.remove('hidden');
  modal.style.display = 'flex';
}

// ==========================================================================
// 5. LIVE GOOGLE MAPS ENGINE & BGMI MINIMAP DOCKING
// ==========================================================================
let mapInstance = null;
let googleTileLayer = null;
let sitePolygon = null;

const GoogleMapLayers = {
  hybrid: 'https://{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',
  satellite: 'https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
  streets: 'https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
};

function initGoogleMap() {
  if (mapInstance) {
    mapInstance.invalidateSize();
    return;
  }

  mapInstance = L.map('leaflet-map', {
    zoomControl: true,
    dragging: true,
    touchZoom: true,
    scrollWheelZoom: true,
    worldCopyJump: true
  }).setView([State.selectedLocation.lat, State.selectedLocation.lng], 18);

  setGoogleMapLayer('hybrid');
  drawSiteBoundary(State.selectedLocation.lat, State.selectedLocation.lng);

  mapInstance.on('click', (e) => {
    if (State.mapMinimized) return;
    drawSiteBoundary(e.latlng.lat, e.latlng.lng);
  });

  setTimeout(() => mapInstance.invalidateSize(), 300);
  window.addEventListener('resize', () => mapInstance.invalidateSize());
}

function setGoogleMapLayer(layerKey) {
  if (googleTileLayer) mapInstance.removeLayer(googleTileLayer);
  googleTileLayer = L.tileLayer(GoogleMapLayers[layerKey], {
    maxZoom: 20,
    subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
    attribution: '&copy; Google Maps'
  }).addTo(mapInstance);
}

document.getElementById('btn-pan-left')?.addEventListener('click', () => mapInstance?.panBy([-150, 0]));
document.getElementById('btn-pan-right')?.addEventListener('click', () => mapInstance?.panBy([150, 0]));
document.getElementById('btn-pan-up')?.addEventListener('click', () => mapInstance?.panBy([0, -150]));
document.getElementById('btn-pan-down')?.addEventListener('click', () => mapInstance?.panBy([0, 150]));

const layerBtns = {
  hybrid: document.getElementById('btn-layer-hybrid'),
  satellite: document.getElementById('btn-layer-sat'),
  streets: document.getElementById('btn-layer-roads')
};

Object.keys(layerBtns).forEach(key => {
  layerBtns[key]?.addEventListener('click', () => {
    Object.values(layerBtns).forEach(b => b?.classList.remove('active'));
    layerBtns[key]?.classList.add('active');
    setGoogleMapLayer(key);
  });
});

function drawSiteBoundary(lat, lng) {
  if (sitePolygon) mapInstance.removeLayer(sitePolygon);

  State.selectedLocation.lat = lat;
  State.selectedLocation.lng = lng;

  const offsetLat = 0.00016;
  const offsetLng = 0.00014;

  const latlngs = [
    [lat - offsetLat / 2, lng - offsetLng / 2],
    [lat + offsetLat / 2, lng - offsetLng / 2],
    [lat + offsetLat / 2, lng + offsetLng / 2],
    [lat - offsetLat / 2, lng + offsetLng / 2]
  ];

  sitePolygon = L.polygon(latlngs, {
    color: '#06b6d4',
    weight: 3,
    fillColor: '#0284c7',
    fillOpacity: 0.35,
    dashArray: '5, 5',
    interactive: false
  }).addTo(mapInstance);
}

async function searchGeocode(query) {
  if (!query) return;
  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query + ', India')}`);
    const data = await res.json();
    if (data && data.length > 0) {
      const { lat, lon, display_name } = data[0];
      mapInstance.setView([parseFloat(lat), parseFloat(lon)], 18);
      drawSiteBoundary(parseFloat(lat), parseFloat(lon));
      State.selectedLocation.name = display_name;
    }
  } catch (err) {
    console.error('Geocoding error:', err);
  }
}

document.getElementById('map-search-btn')?.addEventListener('click', () => searchGeocode(document.getElementById('map-search-input')?.value));
document.getElementById('map-search-input')?.addEventListener('keypress', (e) => { if (e.key === 'Enter') searchGeocode(e.target.value); });
document.getElementById('map-gps-btn')?.addEventListener('click', () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(pos => {
      mapInstance.setView([pos.coords.latitude, pos.coords.longitude], 18);
      drawSiteBoundary(pos.coords.latitude, pos.coords.longitude);
    });
  }
});

const mapWrapper = document.getElementById('map-wrapper');
const confirmSiteBtn = document.getElementById('btn-confirm-site');
const minimapOverlay = document.getElementById('minimap-click-overlay');
const formModal = document.getElementById('form-modal');

confirmSiteBtn?.addEventListener('click', () => {
  State.mapMinimized = true;
  mapWrapper?.classList.remove('map-state-fullscreen');
  mapWrapper?.classList.add('map-state-minimap');

  setTimeout(() => {
    mapInstance?.invalidateSize();
    if (sitePolygon) mapInstance?.fitBounds(sitePolygon.getBounds(), { padding: [20, 20] });
    formModal?.classList.remove('hidden');
  }, 400);
});

minimapOverlay?.addEventListener('click', () => {
  State.mapMinimized = false;
  mapWrapper?.classList.remove('map-state-minimap');
  mapWrapper?.classList.add('map-state-fullscreen');
  setTimeout(() => mapInstance?.invalidateSize(), 400);
});

// ==========================================================================
// 6. THREE.JS 3D SCENE & PROCEDURAL PBR MATERIALS
// ==========================================================================
let scene, camera, renderer, controls;
let houseRoot = null;
let M = null;

function generateCanvasTexture(w, h, renderFn) {
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  renderFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

function initPBRMaterials() {
  const graniteTexture = generateCanvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#161a22'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)'; ctx.lineWidth = 1.5;
    for (let i = 0; i < 9; i++) {
      ctx.beginPath();
      let cx = Math.random() * w, cy = 0;
      ctx.moveTo(cx, cy);
      while (cy < h) {
        cx += (Math.random() - 0.48) * 40;
        cy += Math.random() * 50;
        ctx.lineTo(cx, cy);
      }
      ctx.stroke();
    }
  });

  const teakLouverTexture = generateCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#b77339'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#613412';
    for (let y = 0; y < h; y += 14) ctx.fillRect(0, y, w, 2.5);
  });
  teakLouverTexture.repeat.set(1, 4);

  const charcoalSidingTexture = generateCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#232931'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#14181c';
    for (let y = 0; y < h; y += 12) ctx.fillRect(0, y, w, 2);
  });
  charcoalSidingTexture.repeat.set(1, 6);

  const stackedStoneTexture = generateCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#c5a074'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#6f4a24'; ctx.lineWidth = 2;
    for (let y = 0; y < h; y += 22) {
      for (let x = 0; x < w; x += 38) {
        ctx.strokeRect(x + (y % 44 === 0 ? 0 : 19), y, 38, 22);
      }
    }
  });

  const whiteGrooveTexture = generateCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#cbd5e1';
    for (let y = 0; y < h; y += 24) ctx.fillRect(0, y, w, 1.5);
  });

  const vitrifiedFloorTexture = generateCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#f1f5f9'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
    for (let x = 0; x <= w; x += 64) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, x); ctx.lineTo(w, x); ctx.stroke();
    }
  });
  vitrifiedFloorTexture.repeat.set(3, 3);

  const woodFloorTexture = generateCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#c89d66'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#8c5e2a'; ctx.lineWidth = 1.5;
    for (let y = 0; y < h; y += 20) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
  });
  woodFloorTexture.repeat.set(2, 2);

  const asphaltTexture = generateCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#1e242d'; ctx.fillRect(0, 0, w, h);
  });

  M = {
    granitePortal: new THREE.MeshStandardMaterial({ map: graniteTexture, roughness: 0.25, metalness: 0.1 }),
    teakLouver: new THREE.MeshStandardMaterial({ map: teakLouverTexture, roughness: 0.4 }),
    charcoalTower: new THREE.MeshStandardMaterial({ map: charcoalSidingTexture, roughness: 0.45 }),
    stackedStone: new THREE.MeshStandardMaterial({ map: stackedStoneTexture, roughness: 0.6 }),
    whiteGroove: new THREE.MeshStandardMaterial({ map: whiteGrooveTexture, roughness: 0.3 }),
    pureWhite: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 }),
    concreteGrey: new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.5 }),
    windowFrame: new THREE.MeshStandardMaterial({ color: 0x11161d, roughness: 0.2, metalness: 0.8 }),
    doorWood: new THREE.MeshStandardMaterial({ color: 0x7c4a24, roughness: 0.35 }),
    doorWalnut: new THREE.MeshStandardMaterial({ color: 0x4a2c11, roughness: 0.3 }),
    doorHandle: new THREE.MeshStandardMaterial({ color: 0xfef08a, metalness: 0.95, roughness: 0.1 }),
    darkMetal: new THREE.MeshStandardMaterial({ color: 0x1f242d, metalness: 0.8, roughness: 0.3 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0xcfe8ff, transparent: true, opacity: 0.45, roughness: 0.05, transmission: 0.85, ior: 1.5 }),
    tintedGlass: new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.5, roughness: 0.05, transmission: 0.75 }),
    cutawayWall: new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.18, roughness: 0.2 }),
    interiorWall: new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.55 }),
    floorVitrified: new THREE.MeshStandardMaterial({ map: vitrifiedFloorTexture, roughness: 0.2 }),
    floorWood: new THREE.MeshStandardMaterial({ map: woodFloorTexture, roughness: 0.35 }),
    sofaFabric: new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.7 }),
    bedFabric: new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.6 }),
    mattressWhite: new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 }),
    kitchenCounter: new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15, metalness: 0.2 }),
    sanitaryWhite: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1 }),
    interiorWarmGlow: new THREE.MeshBasicMaterial({ color: 0xffeacc }),
    grass: new THREE.MeshStandardMaterial({ color: 0x2e663a, roughness: 0.9 }),
    asphalt: new THREE.MeshStandardMaterial({ map: asphaltTexture, roughness: 0.85 }),
    carWhite: new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.85, roughness: 0.2 }),
    carRed: new THREE.MeshStandardMaterial({ color: 0xdc2626, metalness: 0.8, roughness: 0.2 }),
    carTire: new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.9 }),
    warmGlow: new THREE.MeshBasicMaterial({ color: 0xffe2b3 }),
    flowerBed: new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.8 })
  };
}

function initThreeEngine() {
  const canvas = document.getElementById('webgl-canvas');
  if (renderer) return;

  initPBRMaterials();

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x7bb3e6);
  scene.fog = new THREE.FogExp2(0xb8d9f7, 0.007);
if (typeof AIArchitect !== "undefined") {
    AIArchitect.init(scene);
  }
  camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.set(0, State.orbitHeight + 4, State.orbitRadius + 4);

  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;

  controls = new THREE.OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.maxPolarAngle = Math.PI / 2.02;
  controls.minDistance = 6;
  controls.maxDistance = 95;
  controls.target.set(0, 4.5, 0);

  const hemiLight = new THREE.HemisphereLight(0xfff7ed, 0x334455, 0.9);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff4db, 1.45);
  sunLight.position.set(28, 50, 32);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 2048;
  sunLight.shadow.mapSize.height = 2048;
  sunLight.shadow.bias = -0.0003;
  scene.add(sunLight);

  houseRoot = new THREE.Group();
  scene.add(houseRoot);

  buildScenicEnvironment();
  constructSeamlessHouse(State.currentHouseIndex);
  setupHUD();
  setupFPPController();

  window.addEventListener('resize', onWindowResize);

  function animate() {
    requestAnimationFrame(animate);

    if (State.fppActive) {
      updateFPP();
    } else {
      controls.autoRotate = Boolean(State.autoRotate);
      controls.autoRotateSpeed = 2.0;
      controls.update();
    }
    renderer.render(scene, camera);
  }
  animate();
}

function onWindowResize() {
  if (!camera || !renderer) return;
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function buildScenicEnvironment() {
  const envGroup = new THREE.Group();

  const lawn = new THREE.Mesh(new THREE.BoxGeometry(100, 0.4, 100), M.grass);
  lawn.position.set(0, -0.2, 0);
  lawn.receiveShadow = true;
  envGroup.add(lawn);

  const street = new THREE.Mesh(new THREE.BoxGeometry(100, 0.42, 12), M.asphalt);
  street.position.set(0, -0.19, 21);
  street.receiveShadow = true;
  envGroup.add(street);

  for (let x = -45; x <= 45; x += 6) {
    const line = new THREE.Mesh(new THREE.BoxGeometry(3, 0.44, 0.25), M.pureWhite);
    line.position.set(x, -0.17, 21);
    envGroup.add(line);
  }

  const curb = new THREE.Mesh(new THREE.BoxGeometry(100, 0.55, 1.2), M.pureWhite);
  curb.position.set(0, -0.12, 14.5);
  envGroup.add(curb);

  function createPalmTree(x, z, scale = 1) {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.25 * scale, 0.35 * scale, 8 * scale, 8), M.doorWood);
    trunk.position.set(x, 4 * scale, z);
    trunk.rotation.z = (Math.random() - 0.5) * 0.12;
    trunk.castShadow = true;
    tree.add(trunk);

    for (let f = 0; f < 8; f++) {
      const frond = new THREE.Mesh(new THREE.BoxGeometry(0.5 * scale, 0.08, 4.2 * scale), M.grass);
      frond.position.set(x, 7.8 * scale, z);
      frond.rotation.y = (f * Math.PI) / 4;
      frond.rotation.x = 0.55;
      tree.add(frond);
    }
    return tree;
  }

  envGroup.add(createPalmTree(-18, 5, 1.3));
  envGroup.add(createPalmTree(-16, -6, 1.1));
  envGroup.add(createPalmTree(18, 4, 1.4));
  envGroup.add(createPalmTree(19, -8, 1.2));

  scene.add(envGroup);
}

// ==========================================================================
// 7. ARCHITECTURAL DOORS, WINDOWS, VEHICLES & INTERIOR ROOM BUILDERS
// ==========================================================================
function createDetailedWindow(w, h, mullionsX = 1, mullionsY = 1) {
  const winGroup = new THREE.Group();
  const frameThickness = 0.12;
  const frameDepth = 0.18;

  const outer = new THREE.Mesh(new THREE.BoxGeometry(w, h, frameDepth), M.windowFrame);
  winGroup.add(outer);

  const sill = new THREE.Mesh(new THREE.BoxGeometry(w + 0.2, 0.08, frameDepth + 0.15), M.pureWhite);
  sill.position.set(0, -h / 2, 0.06);
  winGroup.add(sill);

  const glassPane = new THREE.Mesh(new THREE.BoxGeometry(w - frameThickness * 2, h - frameThickness * 2, 0.02), M.glass);
  winGroup.add(glassPane);

  for (let i = 1; i <= mullionsX; i++) {
    const mul = new THREE.Mesh(new THREE.BoxGeometry(0.04, h - frameThickness * 2, frameDepth * 1.05), M.windowFrame);
    mul.position.x = -w / 2 + (w / (mullionsX + 1)) * i;
    winGroup.add(mul);
  }

  for (let j = 1; j <= mullionsY; j++) {
    const mulH = new THREE.Mesh(new THREE.BoxGeometry(w - frameThickness * 2, 0.04, frameDepth * 1.05), M.windowFrame);
    mulH.position.y = -h / 2 + (h / (mullionsY + 1)) * j;
    winGroup.add(mulH);
  }

  return winGroup;
}

function createArchitecturalDoor(w = 1.8, h = 2.8, isInterior = false) {
  const doorGroup = new THREE.Group();
  const frame = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.22), M.windowFrame);
  doorGroup.add(frame);

  const panelMat = isInterior ? M.doorWalnut : M.doorWood;
  const panel = new THREE.Mesh(new THREE.BoxGeometry(w - 0.16, h - 0.1, 0.12), panelMat);
  panel.position.z = 0.03;
  doorGroup.add(panel);

  // Decorative horizontal brass/chrome inlay strips on main exterior doors
  if (!isInterior) {
    for (let s = -0.8; s <= 0.8; s += 0.5) {
      const inlay = new THREE.Mesh(new THREE.BoxGeometry(w - 0.36, 0.025, 0.14), M.doorHandle);
      inlay.position.set(0, s, 0.03);
      doorGroup.add(inlay);
    }
  }

  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, isInterior ? 0.4 : 1.3, 16), M.doorHandle);
  handle.position.set(-w / 4, 0, 0.14);
  doorGroup.add(handle);

  return doorGroup;
}

function addArchitecturalWallSconce(group, x, y, z, rotY = 0) {
  const sconce = new THREE.Group();
  sconce.position.set(x, y, z);
  sconce.rotation.y = rotY;

  const cylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.35, 12), M.darkMetal);
  sconce.add(cylinder);

  const upGlow = new THREE.Mesh(new THREE.SphereGeometry(0.04), M.warmGlow);
  upGlow.position.y = 0.18;
  sconce.add(upGlow);

  const downGlow = new THREE.Mesh(new THREE.SphereGeometry(0.04), M.warmGlow);
  downGlow.position.y = -0.18;
  sconce.add(downGlow);

  const light = new THREE.PointLight(0xffb74d, 1.2, 6.0);
  light.position.set(0, 0, 0.2);
  sconce.add(light);

  group.add(sconce);
}

function createRealistic3DCar(bodyMat) {
  const car = new THREE.Group();
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.55, 4.3), bodyMat);
  chassis.position.y = 0.5;
  chassis.castShadow = true;
  car.add(chassis);

  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.48, 2.3), M.tintedGlass);
  cabin.position.set(0, 0.98, -0.2);
  car.add(cabin);

  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.06, 2.1), bodyMat);
  roof.position.set(0, 1.23, -0.2);
  car.add(roof);

  const wheelPositions = [
    [-0.95, 0.3, 1.35], [0.95, 0.3, 1.35],
    [-0.95, 0.3, -1.35], [0.95, 0.3, -1.35]
  ];
  wheelPositions.forEach(([wx, wy, wz]) => {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.22, 16), M.carTire);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(wx, wy, wz);
    car.add(wheel);
  });

  return car;
}

// Create floating 3D room label sprite for clear interior inspection
function createRoomLabelSprite(text, x, y, z) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, 248, 56);
  ctx.fillRect(4, 4, 248, 56);
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 32);

  const tex = new THREE.CanvasTexture(canvas);
  const mat = new THREE.SpriteMaterial({ map: tex, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(2.8, 0.7, 1);
  sprite.position.set(x, y, z);
  return sprite;
}

// ==========================================================================
// 8. LUXURY ARCHITECTURAL MATERIALS, INTERIORS & NON-MERGING MULTI-FLOOR ENGINE
// ==========================================================================
const ARCH_CONST = {
  PLINTH_HT: 0.60,
  FLOOR_PITCH: 4.00,    // Strict floor-to-floor spacing (zero roof overlap)
  SLAB_THICK: 0.28,     // Structural RCC floor slab
  WALL_HT: 3.32,        // Clear interior room height
  CEILING_THICK: 0.14,  // Independent cutaway ceiling lid
  REVEAL_GAP: 0.26      // Recessed LED architectural cornice band between floors
};

function ensureLuxuryMaterials() {
  if (!M || M._luxuryReady) return;

  M.ledWarmGold = new THREE.MeshStandardMaterial({
    color: 0xffd580,
    emissive: 0xffb347,
    emissiveIntensity: 1.6,
    roughness: 0.2
  });
  M.obsidianMat = new THREE.MeshStandardMaterial({ color: 0x11151c, roughness: 0.32, metalness: 0.35 });
  M.champagneStucco = new THREE.MeshStandardMaterial({ color: 0xf3ece1, roughness: 0.38 });
  M.travertineStone = new THREE.MeshStandardMaterial({ color: 0xd8c8b4, roughness: 0.52 });
  M.bronzeMetal = new THREE.MeshStandardMaterial({ color: 0x8c6239, metalness: 0.85, roughness: 0.22 });
  M.chromeSteel = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.92, roughness: 0.12 });
  M.showerGlass = new THREE.MeshPhysicalMaterial({
    color: 0xbae6fd, transparent: true, opacity: 0.38, roughness: 0.05, transmission: 0.8
  });
  M.poolWater = new THREE.MeshPhysicalMaterial({
    color: 0x06b6d4, emissive: 0x0369a1, emissiveIntensity: 0.35, transparent: true, opacity: 0.78, roughness: 0.08
  });
  M.solarBlue = new THREE.MeshStandardMaterial({ color: 0x0f2a5c, metalness: 0.75, roughness: 0.18 });
  M.bathTile = new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.25 });
  M.cinemaScreen = new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: 0x0284c7, emissiveIntensity: 0.45 });
  M._luxuryReady = true;
}

// Reusable 3D Attached / Common Bathroom Suite (Door + Glass Shower + Vanity + Mirror + WC)
function createAttachedBathroomSuite(w = 2.6, d = 2.4, wallHt = 3.32, doorSide = 'front', labelText = 'ATTACHED BATH') {
  const bath = new THREE.Group();

  const tilePad = new THREE.Mesh(new THREE.BoxGeometry(w - 0.1, 0.05, d - 0.1), M.bathTile);
  tilePad.position.y = 0.025;
  bath.add(tilePad);

  const backW = new THREE.Mesh(new THREE.BoxGeometry(w, wallHt, 0.14), M.interiorWall);
  backW.position.set(0, wallHt / 2, -d / 2);
  bath.add(backW);

  const leftW = new THREE.Mesh(new THREE.BoxGeometry(0.14, wallHt, d), M.interiorWall);
  leftW.position.set(-w / 2, wallHt / 2, 0);
  bath.add(leftW);

  const rightW = new THREE.Mesh(new THREE.BoxGeometry(0.14, wallHt, d), M.interiorWall);
  rightW.position.set(w / 2, wallHt / 2, 0);
  bath.add(rightW);

  const frontW = new THREE.Mesh(new THREE.BoxGeometry(w, wallHt, 0.14), M.interiorWall);
  frontW.position.set(0, wallHt / 2, d / 2);
  bath.add(frontW);

  const bathDoor = createArchitecturalDoor(0.88, 2.15, true);
  if (doorSide === 'front') {
    bathDoor.position.set(0, 1.08, d / 2 + 0.02);
  } else if (doorSide === 'right') {
    bathDoor.rotation.y = Math.PI / 2;
    bathDoor.position.set(w / 2 + 0.02, 1.08, 0);
  } else if (doorSide === 'left') {
    bathDoor.rotation.y = Math.PI / 2;
    bathDoor.position.set(-w / 2 - 0.02, 1.08, 0);
  } else {
    bathDoor.position.set(0, 1.08, -d / 2 - 0.02);
  }
  bath.add(bathDoor);

  const wcBase = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.56), M.sanitaryWhite);
  wcBase.position.set(-w / 2 + 0.45, 0.26, -d / 2 + 0.45);
  bath.add(wcBase);

  const vanity = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.78, 0.46), M.doorWalnut);
  vanity.position.set(0.25, 0.42, -d / 2 + 0.34);
  bath.add(vanity);

  const basin = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.16, 0.14, 16), M.sanitaryWhite);
  basin.position.set(0.25, 0.86, -d / 2 + 0.34);
  bath.add(basin);

  const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.9, 0.04), M.chromeSteel);
  mirror.position.set(0.25, 1.55, -d / 2 + 0.1);
  bath.add(mirror);

  const showerPartition = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.2, d * 0.48), M.showerGlass);
  showerPartition.position.set(w / 2 - 0.85, 1.1, d / 2 - d * 0.28);
  bath.add(showerPartition);

  const showerHead = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.04, 16), M.chromeSteel);
  showerHead.position.set(w / 2 - 0.42, 2.25, d / 2 - 0.42);
  bath.add(showerHead);

  bath.add(createRoomLabelSprite(labelText, 0, 2.45, 0));
  return bath;
}

function createPujaMandirAltar() {
  const mandir = new THREE.Group();
  mandir.name = 'Puja_Mandir_Unit';

  const base = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.45, 1.05), M.doorWood);
  base.position.y = 0.225;
  mandir.add(base);

  const altar = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.36, 0.52), M.doorHandle);
  altar.position.set(0, 0.55, -0.18);
  mandir.add(altar);

  const idolBody = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.46, 16), M.doorHandle);
  idolBody.position.set(0, 0.96, -0.18);
  mandir.add(idolBody);

  const idolHalo = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.04, 16), M.doorHandle);
  idolHalo.rotation.x = Math.PI / 2;
  idolHalo.position.set(0, 1.16, -0.24);
  mandir.add(idolHalo);

  const diyaLight = new THREE.PointLight(0xffb74d, 1.6, 4.2);
  diyaLight.position.set(0, 1.1, 0.18);
  mandir.add(diyaLight);

  return mandir;
}

function createEquippedKitchenSuite() {
  const kitchen = new THREE.Group();
  kitchen.name = 'Equipped_Kitchen_Suite';

  const baseCabinet = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.85, 0.75), M.charcoalTower);
  baseCabinet.position.set(0, 0.425, -0.2);
  kitchen.add(baseCabinet);

  const graniteTop = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.08, 0.85), M.kitchenCounter || M.granitePortal);
  graniteTop.position.set(0, 0.89, -0.2);
  kitchen.add(graniteTop);

  const stoveBase = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.05, 0.55), M.obsidianMat);
  stoveBase.position.set(-0.6, 0.95, -0.2);
  kitchen.add(stoveBase);

  [-0.35, 0, 0.35].forEach(bx => {
    const burner = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.04, 16), M.doorHandle);
    burner.position.set(-0.6 + bx, 0.99, -0.2);
    kitchen.add(burner);
  });

  const lpgCylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.7, 16), M.carRed);
  lpgCylinder.position.set(-1.75, 0.35, -0.2);
  kitchen.add(lpgCylinder);

  const lpgCap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.14, 16), M.darkMetal);
  lpgCap.position.set(-1.75, 0.76, -0.2);
  kitchen.add(lpgCap);

  const overheadKaboard = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.78, 0.44), M.doorWood);
  overheadKaboard.position.set(0, 2.32, -0.35);
  kitchen.add(overheadKaboard);

  const chimneyHood = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.14, 0.62), M.darkMetal);
  chimneyHood.position.set(-0.6, 1.82, -0.2);
  kitchen.add(chimneyHood);

  const chimneyDuct = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.15, 0.32), M.darkMetal);
  chimneyDuct.position.set(-0.6, 2.45, -0.34);
  kitchen.add(chimneyDuct);

  const fridge = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.9, 0.75), M.chromeSteel);
  fridge.position.set(2.85, 0.95, -0.2);
  kitchen.add(fridge);

  const purifier = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.65, 0.32), M.pureWhite);
  purifier.position.set(1.5, 1.55, -0.36);
  kitchen.add(purifier);

  const sintexTank = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.8, 16), M.pureWhite);
  sintexTank.position.set(2.0, 2.3, -0.34);
  kitchen.add(sintexTank);

  return kitchen;
}

// Builds Distinct-Sized, Door-Interconnected Rooms for Floors 0, 1, 2, and 3
function buildFloorInteriorLayout(floorIdx, totalFloors, width, depth, wallHt, config) {
  const interiorGroup = new THREE.Group();
  interiorGroup.name = `Interior_Layout_F${floorIdx}`;

  const halfW = width / 2;
  const halfD = depth / 2;
  const bathMode = config.bathType || 'all-attached';
  const includePuja = (config.includePuja !== 'no');

  if (floorIdx === 0) {
    // GROUND FLOOR: GRAND LIVING HALL (LARGEST) > DINING > KITCHEN > TEMPLE > BATH
    const hallDividerRight = new THREE.Mesh(new THREE.BoxGeometry(width * 0.44, wallHt, 0.16), M.interiorWall);
    hallDividerRight.position.set(halfW - (width * 0.22), wallHt / 2, 0.4);
    interiorGroup.add(hallDividerRight);

    const hallDividerLeft = new THREE.Mesh(new THREE.BoxGeometry(width * 0.26, wallHt, 0.16), M.interiorWall);
    hallDividerLeft.position.set(-halfW + (width * 0.13), wallHt / 2, 0.4);
    interiorGroup.add(hallDividerLeft);

    const hallToDiningDoor = createArchitecturalDoor(1.6, 2.35, true);
    hallToDiningDoor.position.set(-0.6, 1.18, 0.4);
    interiorGroup.add(hallToDiningDoor);

    const sofaMain = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.78, 1.1), M.sofaFabric);
    sofaMain.position.set(1.6, 0.39, 2.6);
    interiorGroup.add(sofaMain);

    const sofaL = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.78, 2.6), M.sofaFabric);
    sofaL.position.set(3.3, 0.39, 3.8);
    interiorGroup.add(sofaL);

    const coffeeTable = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.4, 1.0), M.travertineStone);
    coffeeTable.position.set(1.4, 0.2, 4.0);
    interiorGroup.add(coffeeTable);

    const tvWall = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.2, 0.2), M.obsidianMat);
    tvWall.position.set(1.4, 1.35, halfD - 0.28);
    interiorGroup.add(tvWall);

    const oledTv = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.3, 0.06), M.cinemaScreen);
    oledTv.position.set(1.4, 1.45, halfD - 0.4);
    interiorGroup.add(oledTv);

    const diningTable = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.78, 1.3), M.doorWood);
    diningTable.position.set(-0.8, 0.39, -1.8);
    interiorGroup.add(diningTable);

    if (includePuja) {
      const pujaWallRight = new THREE.Mesh(new THREE.BoxGeometry(0.16, wallHt, 3.0), M.interiorWall);
      pujaWallRight.position.set(0.8, wallHt / 2, -halfD + 1.5);
      interiorGroup.add(pujaWallRight);

      const pujaWallLeft = new THREE.Mesh(new THREE.BoxGeometry(0.16, wallHt, 3.0), M.interiorWall);
      pujaWallLeft.position.set(-1.6, wallHt / 2, -halfD + 1.5);
      interiorGroup.add(pujaWallLeft);

      const pujaWallFront = new THREE.Mesh(new THREE.BoxGeometry(2.4, wallHt, 0.16), M.interiorWall);
      pujaWallFront.position.set(-0.4, wallHt / 2, -halfD + 3.0);
      interiorGroup.add(pujaWallFront);

      const pujaDoor = createArchitecturalDoor(1.0, 2.25, true);
      pujaDoor.position.set(-0.4, 1.12, -halfD + 3.0);
      interiorGroup.add(pujaDoor);

      const mandir = createPujaMandirAltar();
      mandir.position.set(-0.4, 0, -halfD + 1.0);
      interiorGroup.add(mandir);

      interiorGroup.add(createRoomLabelSprite('TEMPLE (PUJA ROOM)', -0.4, 2.45, -halfD + 1.6));
    }

    const kitchenDivider = new THREE.Mesh(new THREE.BoxGeometry(0.16, wallHt, 4.4), M.interiorWall);
    kitchenDivider.position.set(1.2, wallHt / 2, -halfD + 2.2);
    interiorGroup.add(kitchenDivider);

    const kitchenDoor = createArchitecturalDoor(1.15, 2.25, true);
    kitchenDoor.rotation.y = Math.PI / 2;
    kitchenDoor.position.set(1.2, 1.12, -halfD + 3.4);
    interiorGroup.add(kitchenDoor);

    const kitchenSuite = createEquippedKitchenSuite();
    kitchenSuite.position.set(halfW - 3.6, 0, -halfD + 1.0);
    interiorGroup.add(kitchenSuite);

    const gfBath = createAttachedBathroomSuite(2.8, 2.6, wallHt, 'right', 'GROUND BATHROOM');
    gfBath.position.set(-halfW + 1.5, 0, -halfD + 1.45);
    interiorGroup.add(gfBath);

    interiorGroup.add(createRoomLabelSprite('GRAND LIVING HALL (LARGEST)', 1.5, 2.45, 3.4));
    interiorGroup.add(createRoomLabelSprite('DINING HALL', -1.8, 2.45, -1.6));
    interiorGroup.add(createRoomLabelSprite('KITCHEN (STOVE • KABOARD • SINTEX)', halfW - 3.4, 2.45, -halfD + 1.9));

  } else if (floorIdx === 1) {
    // FIRST FLOOR: 1. MASTER BEDROOM (BIGGEST) > 2. BEDROOM 2 > 3. GUEST ROOM > 4. STUDY ROOM
    const leftCorridorWall = new THREE.Mesh(new THREE.BoxGeometry(0.16, wallHt, depth - 0.8), M.interiorWall);
    leftCorridorWall.position.set(-0.8, wallHt / 2, 0);
    interiorGroup.add(leftCorridorWall);

    const rightCorridorWall = new THREE.Mesh(new THREE.BoxGeometry(0.16, wallHt, depth - 0.8), M.interiorWall);
    rightCorridorWall.position.set(0.8, wallHt / 2, 0);
    interiorGroup.add(rightCorridorWall);

    const leftCross = new THREE.Mesh(new THREE.BoxGeometry(halfW - 0.8, wallHt, 0.16), M.interiorWall);
    leftCross.position.set((-halfW - 0.8) / 2, wallHt / 2, -1.2);
    interiorGroup.add(leftCross);

    const rightCross = new THREE.Mesh(new THREE.BoxGeometry(halfW - 0.8, wallHt, 0.16), M.interiorWall);
    rightCross.position.set((halfW + 0.8) / 2, wallHt / 2, 0.0);
    interiorGroup.add(rightCross);

    // 1. Master Bedroom
    const masterBed = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.55, 2.5), M.bedFabric);
    masterBed.position.set(-halfW + 3.2, 0.28, 3.6);
    interiorGroup.add(masterBed);

    const masterMattress = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.22, 2.3), M.mattressWhite);
    masterMattress.position.set(-halfW + 3.2, 0.62, 3.6);
    interiorGroup.add(masterMattress);

    const masterWardrobe = new THREE.Mesh(new THREE.BoxGeometry(0.6, 2.4, 3.6), M.doorWalnut);
    masterWardrobe.position.set(-halfW + 0.45, 1.2, 3.6);
    interiorGroup.add(masterWardrobe);

    const masterDoor = createArchitecturalDoor(1.1, 2.28, true);
    masterDoor.rotation.y = Math.PI / 2;
    masterDoor.position.set(-0.8, 1.14, 2.0);
    interiorGroup.add(masterDoor);

    if (bathMode === 'all-attached' || bathMode === 'master-attached') {
      const masterBath = createAttachedBathroomSuite(2.8, 2.4, wallHt, 'front', 'MASTER ATTACHED BATH');
      masterBath.position.set(-halfW + 1.55, 0, 0.15);
      interiorGroup.add(masterBath);
    }

    // 2. Bedroom 2
    const bed2 = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.52, 2.2), M.bedFabric);
    bed2.position.set(halfW - 3.0, 0.26, 3.8);
    interiorGroup.add(bed2);

    const mattress2 = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.2, 2.0), M.mattressWhite);
    mattress2.position.set(halfW - 3.0, 0.58, 3.8);
    interiorGroup.add(mattress2);

    const bed2Door = createArchitecturalDoor(1.05, 2.25, true);
    bed2Door.rotation.y = Math.PI / 2;
    bed2Door.position.set(0.8, 1.12, 2.2);
    interiorGroup.add(bed2Door);

    if (bathMode === 'all-attached') {
      const bed2Bath = createAttachedBathroomSuite(2.3, 2.1, wallHt, 'front', 'BED 2 ATTACHED BATH');
      bed2Bath.position.set(halfW - 1.35, 0, 1.2);
      interiorGroup.add(bed2Bath);
    }

    // 3. Guest Room
    const guestBed = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.5, 2.0), M.bedFabric);
    guestBed.position.set(-halfW + 3.4, 0.25, -halfD + 2.5);
    interiorGroup.add(guestBed);

    const guestMattress = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.18, 1.85), M.mattressWhite);
    guestMattress.position.set(-halfW + 3.4, 0.55, -halfD + 2.5);
    interiorGroup.add(guestMattress);

    const guestDoor = createArchitecturalDoor(1.05, 2.25, true);
    guestDoor.rotation.y = Math.PI / 2;
    guestDoor.position.set(-0.8, 1.12, -2.8);
    interiorGroup.add(guestDoor);

    if (bathMode === 'all-attached') {
      const guestBath = createAttachedBathroomSuite(2.4, 2.1, wallHt, 'right', 'GUEST ATTACHED BATH');
      guestBath.position.set(-halfW + 1.35, 0, -halfD + 1.2);
      interiorGroup.add(guestBath);
    } else {
      const commonBath = createAttachedBathroomSuite(2.4, 2.1, wallHt, 'right', 'COMMON BATHROOM');
      commonBath.position.set(-halfW + 1.35, 0, -halfD + 1.2);
      interiorGroup.add(commonBath);
    }

    // 4. Study Room
    const studyDesk = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.76, 0.95), M.doorWood);
    studyDesk.position.set(2.6, 0.38, -halfD + 2.2);
    interiorGroup.add(studyDesk);

    const laptop = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.3, 0.04), M.cinemaScreen);
    laptop.position.set(2.6, 0.92, -halfD + 2.0);
    interiorGroup.add(laptop);

    const bookKaboard = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.2, 0.42), M.charcoalTower);
    bookKaboard.position.set(2.6, 1.1, -halfD + 0.38);
    interiorGroup.add(bookKaboard);

    const studyDoor = createArchitecturalDoor(0.95, 2.2, true);
    studyDoor.rotation.y = Math.PI / 2;
    studyDoor.position.set(0.8, 1.1, -2.8);
    interiorGroup.add(studyDoor);

    interiorGroup.add(createRoomLabelSprite('1. MASTER BEDROOM (BIGGEST)', -halfW + 3.6, 2.45, 3.8));
    interiorGroup.add(createRoomLabelSprite('2. BEDROOM 2 (MEDIUM)', halfW - 3.2, 2.45, 4.0));
    interiorGroup.add(createRoomLabelSprite('3. GUEST ROOM (COMPACT)', -halfW + 3.6, 2.45, -halfD + 3.0));
    interiorGroup.add(createRoomLabelSprite('4. STUDY ROOM (SMALLEST)', 2.6, 2.45, -halfD + 2.4));

  } else {
    // FLOOR 2 & FLOOR 3 (3-FLOOR / 4-FLOOR LUXURY LEVELS)
    const leftCorridorWall = new THREE.Mesh(new THREE.BoxGeometry(0.16, wallHt, depth - 0.8), M.interiorWall);
    leftCorridorWall.position.set(-0.7, wallHt / 2, 0);
    interiorGroup.add(leftCorridorWall);

    const rightCorridorWall = new THREE.Mesh(new THREE.BoxGeometry(0.16, wallHt, depth - 0.8), M.interiorWall);
    rightCorridorWall.position.set(0.7, wallHt / 2, 0);
    interiorGroup.add(rightCorridorWall);

    const leftCross = new THREE.Mesh(new THREE.BoxGeometry(halfW - 0.7, wallHt, 0.16), M.interiorWall);
    leftCross.position.set((-halfW - 0.7) / 2, wallHt / 2, -1.0);
    interiorGroup.add(leftCross);

    const rightCross = new THREE.Mesh(new THREE.BoxGeometry(halfW - 0.7, wallHt, 0.16), M.interiorWall);
    rightCross.position.set((halfW + 0.7) / 2, wallHt / 2, 0.2);
    interiorGroup.add(rightCross);

    const pentBed = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.55, 2.5), M.bedFabric);
    pentBed.position.set(-halfW + 3.3, 0.28, 3.5);
    interiorGroup.add(pentBed);

    const pentMattress = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.22, 2.3), M.mattressWhite);
    pentMattress.position.set(-halfW + 3.3, 0.62, 3.5);
    interiorGroup.add(pentMattress);

    const pentDoor = createArchitecturalDoor(1.1, 2.28, true);
    pentDoor.rotation.y = Math.PI / 2;
    pentDoor.position.set(-0.7, 1.14, 2.0);
    interiorGroup.add(pentDoor);

    if (bathMode !== 'common-only') {
      const spaBath = createAttachedBathroomSuite(2.8, 2.3, wallHt, 'front', 'SPA ATTACHED BATH');
      spaBath.position.set(-halfW + 1.55, 0, 0.25);
      interiorGroup.add(spaBath);
    }

    const cinemaSofa = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.78, 1.1), M.sofaFabric);
    cinemaSofa.position.set(halfW - 3.2, 0.39, 3.2);
    interiorGroup.add(cinemaSofa);

    const bigScreen = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.75, 0.08), M.cinemaScreen);
    bigScreen.position.set(halfW - 3.2, 1.6, halfD - 0.35);
    interiorGroup.add(bigScreen);

    const loungeDoor = createArchitecturalDoor(1.1, 2.28, true);
    loungeDoor.rotation.y = Math.PI / 2;
    loungeDoor.position.set(0.7, 1.14, 2.2);
    interiorGroup.add(loungeDoor);

    const vipBed = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.5, 2.1), M.bedFabric);
    vipBed.position.set(-halfW + 3.4, 0.25, -halfD + 2.4);
    interiorGroup.add(vipBed);

    const vipDoor = createArchitecturalDoor(1.05, 2.25, true);
    vipDoor.rotation.y = Math.PI / 2;
    vipDoor.position.set(-0.7, 1.12, -2.6);
    interiorGroup.add(vipDoor);

    const deskOrBench = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.65, 0.9), M.charcoalTower);
    deskOrBench.position.set(2.5, 0.32, -halfD + 2.1);
    interiorGroup.add(deskOrBench);

    const gymDoor = createArchitecturalDoor(0.95, 2.2, true);
    gymDoor.rotation.y = Math.PI / 2;
    gymDoor.position.set(0.7, 1.1, -2.6);
    interiorGroup.add(gymDoor);

    interiorGroup.add(createRoomLabelSprite(floorIdx === 2 ? '1. PENTHOUSE MASTER (BIGGEST)' : '1. SKY VILLA MASTER', -halfW + 3.6, 2.45, 3.6));
    interiorGroup.add(createRoomLabelSprite(floorIdx === 2 ? '2. HOME THEATER LOUNGE' : '2. SKY BANQUET LOUNGE', halfW - 3.2, 2.45, 3.6));
    interiorGroup.add(createRoomLabelSprite('3. EXECUTIVE GUEST SUITE', -halfW + 3.5, 2.45, -halfD + 2.8));
    interiorGroup.add(createRoomLabelSprite(floorIdx === 2 ? '4. FITNESS & LIBRARY' : '4. OBSERVATORY STUDY', 2.5, 2.45, -halfD + 2.3));
  }

  // UNIVERSAL FLOATING TEAK STAIRCASE CORE ON EVERY FLOOR
  const stairCore = new THREE.Group();
  stairCore.name = `Staircase_Flight_F${floorIdx}`;
  const numSteps = 13;
  const stepRise = ARCH_CONST.FLOOR_PITCH / numSteps;
  const stairX = halfW - 1.15;

  for (let s = 0; s < numSteps; s++) {
    const tread = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.12, 0.32), M.doorWood);
    tread.position.set(stairX, (s + 0.5) * stepRise, -0.4 - (s * 0.34));
    tread.castShadow = true;
    stairCore.add(tread);

    if (s % 2 === 0) {
      const baluster = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.92, 12), M.chromeSteel);
      baluster.position.set(stairX - 0.62, (s + 0.5) * stepRise + 0.46, -0.4 - (s * 0.34));
      stairCore.add(baluster);
    }
  }

  const handrail = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 4.9, 12), M.bronzeMetal);
  handrail.rotation.x = Math.atan2(numSteps * 0.34, ARCH_CONST.FLOOR_PITCH);
  handrail.position.set(stairX - 0.62, ARCH_CONST.FLOOR_PITCH * 0.52 + 0.4, -0.4 - (numSteps * 0.17));
  stairCore.add(handrail);

  stairCore.add(createRoomLabelSprite('STAIRS (UP / DOWN)', stairX, 2.25, -2.2));
  interiorGroup.add(stairCore);

  return interiorGroup;
}

// ==========================================================================
// 8B. CONTEMPORARY LUXURY MULTI-FLOOR HOUSE GENERATOR (ZERO ROOF MERGING)
// ==========================================================================
function constructSeamlessHouse(index = State.currentHouseIndex) {
  if (!renderer) {
    initThreeEngine();
  }
  if (!houseRoot) return;
  ensureLuxuryMaterials();

  while (houseRoot.children.length > 0) houseRoot.remove(houseRoot.children[0]);

  const styleIdx = index % 10;
  const totalFloors = Math.min(Math.max(parseInt(State.config.floors, 10) || 2, 1), 4);
  const bhk = parseInt(State.config.bhk, 10) || 3;
  const parkingMode = State.config.parking || 'single';
  const theme = State.config.facadeTheme || 'modern-white-teak';
  const terraceFeature = State.config.terraceFeature || 'pergola-lounge';

  const villa = new THREE.Group();
  villa.name = `Luxury_Villa_M${styleIdx}_${totalFloors}F_${bhk}BHK`;

  const width = bhk >= 5 ? 18.0 : (bhk === 4 ? 17.2 : (bhk === 2 ? 14.8 : 16.4));
  const depth = bhk >= 4 ? 14.8 : 14.2;

  let mainWallMat = M.pureWhite;
  let accentMat = M.granitePortal;
  let trimMat = M.teakLouver;

  if (theme === 'obsidian-gold') {
    mainWallMat = M.obsidianMat;
    accentMat = M.charcoalTower;
    trimMat = M.bronzeMetal;
  } else if (theme === 'travertine-glass') {
    mainWallMat = M.travertineStone;
    accentMat = M.obsidianMat;
    trimMat = M.teakLouver;
  } else if (theme === 'champagne-minimal') {
    mainWallMat = M.champagneStucco;
    accentMat = M.bronzeMetal;
    trimMat = M.stackedStone;
  } else {
    const styleWalls = [M.pureWhite, M.champagneStucco, M.charcoalTower, M.pureWhite, M.whiteGroove, M.pureWhite, M.travertineStone, M.obsidianMat, M.pureWhite, M.champagneStucco];
    const styleAccents = [M.granitePortal, M.concreteGrey, M.pureWhite, M.stackedStone, M.granitePortal, M.charcoalTower, M.bronzeMetal, M.teakLouver, M.darkMetal, M.obsidianMat];
    mainWallMat = styleWalls[styleIdx];
    accentMat = styleAccents[styleIdx];
    trimMat = M.teakLouver;
  }

  // --- 1. FOUNDATION PLINTH & INDEPENDENT SIDE-WING LUXURY CARPORT ---
  const foundationGroup = new THREE.Group();
  foundationGroup.name = 'Foundation_Base';
  foundationGroup.userData = { buildStage: 'foundation' };

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(width + 2.4, ARCH_CONST.PLINTH_HT, depth + 2.4), M.obsidianMat);
  plinth.position.set(0, ARCH_CONST.PLINTH_HT / 2, 0);
  plinth.receiveShadow = true;
  foundationGroup.add(plinth);

  for (let st = 0; st < 3; st++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(3.6 + st * 0.4, 0.18, 0.45), M.travertineStone);
    step.position.set(0, 0.09 + (2 - st) * 0.18, depth / 2 + 1.3 + st * 0.42);
    foundationGroup.add(step);
  }

  if (parkingMode !== 'none') {
    const isDual = (parkingMode === 'double' || parkingMode === 'dual');
    const carportW = isDual ? 7.0 : 4.4;
    const carportD = 6.6;
    const carportGap = 0.35;
    const carportCenterX = -(width / 2) - carportGap - (carportW / 2);
    const carportCenterZ = 1.6;
    const carportClearHt = 3.05;

    const carportGroup = new THREE.Group();
    carportGroup.name = 'Carport_Shelter';

    const carportPad = new THREE.Mesh(new THREE.BoxGeometry(carportW + 0.6, 0.12, carportD + 4.0), M.asphalt);
    carportPad.position.set(carportCenterX, 0.06, carportCenterZ + 1.6);
    carportPad.receiveShadow = true;
    carportGroup.add(carportPad);

    const cpRoofTop = new THREE.Mesh(new THREE.BoxGeometry(carportW + 0.5, 0.24, carportD + 0.6), M.obsidianMat);
    cpRoofTop.position.set(carportCenterX, ARCH_CONST.PLINTH_HT + carportClearHt, carportCenterZ);
    cpRoofTop.castShadow = true;
    carportGroup.add(cpRoofTop);

    const cpSoffit = new THREE.Mesh(new THREE.BoxGeometry(carportW + 0.2, 0.06, carportD + 0.2), M.teakLouver);
    cpSoffit.position.set(carportCenterX, ARCH_CONST.PLINTH_HT + carportClearHt - 0.15, carportCenterZ);
    carportGroup.add(cpSoffit);

    const cpLedTrim = new THREE.Mesh(new THREE.BoxGeometry(carportW + 0.54, 0.05, carportD + 0.64), M.ledWarmGold);
    cpLedTrim.position.set(carportCenterX, ARCH_CONST.PLINTH_HT + carportClearHt - 0.11, carportCenterZ);
    carportGroup.add(cpLedTrim);

    const stonePier = new THREE.Mesh(new THREE.BoxGeometry(0.45, carportClearHt, 1.4), M.stackedStone);
    stonePier.position.set(carportCenterX - carportW / 2 + 0.15, ARCH_CONST.PLINTH_HT + carportClearHt / 2, carportCenterZ + carportD / 2 - 0.9);
    stonePier.castShadow = true;
    carportGroup.add(stonePier);

    const rearOuterCol = new THREE.Mesh(new THREE.BoxGeometry(0.28, carportClearHt, 0.28), M.darkMetal);
    rearOuterCol.position.set(carportCenterX - carportW / 2 + 0.15, ARCH_CONST.PLINTH_HT + carportClearHt / 2, carportCenterZ - carportD / 2 + 0.3);
    carportGroup.add(rearOuterCol);

    const frontInnerCol = new THREE.Mesh(new THREE.BoxGeometry(0.24, carportClearHt, 0.24), M.darkMetal);
    frontInnerCol.position.set(carportCenterX + carportW / 2 - 0.15, ARCH_CONST.PLINTH_HT + carportClearHt / 2, carportCenterZ + carportD / 2 - 0.3);
    carportGroup.add(frontInnerCol);

    const rearInnerCol = new THREE.Mesh(new THREE.BoxGeometry(0.24, carportClearHt, 0.24), M.darkMetal);
    rearInnerCol.position.set(carportCenterX + carportW / 2 - 0.15, ARCH_CONST.PLINTH_HT + carportClearHt / 2, carportCenterZ - carportD / 2 + 0.3);
    carportGroup.add(rearInnerCol);

    const car1 = createRealistic3DCar(M.carWhite);
    car1.position.set(isDual ? carportCenterX - 1.5 : carportCenterX, 0.12, carportCenterZ + 0.2);
    carportGroup.add(car1);

    if (isDual) {
      const car2 = createRealistic3DCar(M.carRed);
      car2.position.set(carportCenterX + 1.5, 0.12, carportCenterZ + 0.2);
      carportGroup.add(car2);
    }

    foundationGroup.add(carportGroup);
  }

  villa.add(foundationGroup);

  // --- 2. DYNAMIC FLOOR-BY-FLOOR GENERATION (1, 2, 3, OR 4 FLOORS) ---
  for (let f = 0; f < totalFloors; f++) {
    const floorGroup = new THREE.Group();
    floorGroup.name = `Floor_Level_${f}`;
    floorGroup.userData = { floorIndex: f };

    const yBase = ARCH_CONST.PLINTH_HT + f * ARCH_CONST.FLOOR_PITCH;
    const wallHt = ARCH_CONST.WALL_HT;

    const slabGroup = new THREE.Group();
    slabGroup.name = `Slab_F${f}`;
    const slab = new THREE.Mesh(new THREE.BoxGeometry(width + 0.3, ARCH_CONST.SLAB_THICK, depth + 0.3), M.obsidianMat);
    slab.position.set(0, ARCH_CONST.SLAB_THICK / 2, 0);
    slab.receiveShadow = true;
    slabGroup.add(slab);

    if (f > 0) {
      const corniceLed = new THREE.Mesh(new THREE.BoxGeometry(width + 0.36, 0.05, depth + 0.36), M.ledWarmGold);
      corniceLed.position.set(0, 0.04, 0);
      slabGroup.add(corniceLed);
    }

    const floorFinish = new THREE.Mesh(
      new THREE.BoxGeometry(width - 0.3, 0.04, depth - 0.3),
      f === 0 ? M.floorVitrified : M.floorWood
    );
    floorFinish.position.set(0, ARCH_CONST.SLAB_THICK + 0.02, 0);
    floorFinish.receiveShadow = true;
    slabGroup.add(floorFinish);
    floorGroup.add(slabGroup);

    const interiorLayout = buildFloorInteriorLayout(f, totalFloors, width, depth, wallHt, State.config);
    interiorLayout.position.set(0, ARCH_CONST.SLAB_THICK + 0.02, 0);
    floorGroup.add(interiorLayout);

    const exteriorShell = new THREE.Group();
    exteriorShell.name = `Exterior_Shell_F${f}`;
    const wallMidY = ARCH_CONST.SLAB_THICK + wallHt / 2;

    const rearWall = new THREE.Mesh(new THREE.BoxGeometry(width, wallHt, 0.24), mainWallMat);
    rearWall.position.set(0, wallMidY, -depth / 2);
    rearWall.castShadow = true;
    exteriorShell.add(rearWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.24, wallHt, depth), mainWallMat);
    leftWall.position.set(-width / 2, wallMidY, 0);
    leftWall.castShadow = true;
    exteriorShell.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.24, wallHt, depth), accentMat);
    rightWall.position.set(width / 2, wallMidY, 0);
    rightWall.castShadow = true;
    exteriorShell.add(rightWall);

    const frontWall = new THREE.Mesh(new THREE.BoxGeometry(width, wallHt, 0.24), mainWallMat);
    frontWall.name = `Front_Wall_F${f}`;
    frontWall.position.set(0, wallMidY, depth / 2);
    frontWall.castShadow = true;
    exteriorShell.add(frontWall);

    const sideWinL = createDetailedWindow(3.0, 2.0, 2, 1);
    sideWinL.rotation.y = Math.PI / 2;
    sideWinL.position.set(-width / 2 - 0.06, wallMidY + 0.1, -2.5);
    exteriorShell.add(sideWinL);

    const sideWinR = createDetailedWindow(3.0, 2.0, 2, 1);
    sideWinR.rotation.y = Math.PI / 2;
    sideWinR.position.set(width / 2 + 0.06, wallMidY + 0.1, 2.2);
    exteriorShell.add(sideWinR);

    if (f === 0) {
      const entryFrame = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.1, 0.5), accentMat);
      entryFrame.position.set(-0.2, ARCH_CONST.SLAB_THICK + 1.55, depth / 2 + 0.18);
      exteriorShell.add(entryFrame);

      const mainDoor = createArchitecturalDoor(2.2, 2.75, false);
      mainDoor.position.set(-0.2, ARCH_CONST.SLAB_THICK + 1.38, depth / 2 + 0.35);
      exteriorShell.add(mainDoor);

      const grandWinR = createDetailedWindow(4.8, 2.4, 3, 1);
      grandWinR.position.set(4.2, wallMidY + 0.05, depth / 2 + 0.1);
      exteriorShell.add(grandWinR);

      const grandWinL = createDetailedWindow(3.6, 2.2, 2, 1);
      grandWinL.position.set(-4.8, wallMidY + 0.05, depth / 2 + 0.1);
      exteriorShell.add(grandWinL);

      addArchitecturalWallSconce(exteriorShell, -2.1, ARCH_CONST.SLAB_THICK + 2.2, depth / 2 + 0.25);
      addArchitecturalWallSconce(exteriorShell, 1.7, ARCH_CONST.SLAB_THICK + 2.2, depth / 2 + 0.25);
    } else {
      const balconyDepth = 2.0;
      const balconySlab = new THREE.Mesh(new THREE.BoxGeometry(width * 0.92, 0.24, balconyDepth), M.obsidianMat);
      balconySlab.position.set(0, 0.12, depth / 2 + balconyDepth / 2);
      exteriorShell.add(balconySlab);

      const balconyLed = new THREE.Mesh(new THREE.BoxGeometry(width * 0.92, 0.04, 0.06), M.ledWarmGold);
      balconyLed.position.set(0, 0.02, depth / 2 + balconyDepth);
      exteriorShell.add(balconyLed);

      const variant = (styleIdx + (f >= 2 ? 1 : 0)) % 3;
      if (variant === 0) {
        const portalTop = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.28, balconyDepth + 0.1), accentMat);
        portalTop.position.set(-3.4, ARCH_CONST.SLAB_THICK + wallHt - 0.14, depth / 2 + balconyDepth / 2);
        exteriorShell.add(portalTop);

        const portalSideL = new THREE.Mesh(new THREE.BoxGeometry(0.35, wallHt, balconyDepth), accentMat);
        portalSideL.position.set(-7.0, wallMidY, depth / 2 + balconyDepth / 2);
        exteriorShell.add(portalSideL);

        for (let lv = 0; lv < 5; lv++) {
          const fin = new THREE.Mesh(new THREE.BoxGeometry(0.12, wallHt - 0.2, 0.35), trimMat);
          fin.position.set(-6.4 + lv * 0.36, wallMidY, depth / 2 + balconyDepth - 0.2);
          exteriorShell.add(fin);
        }

        const sliderL = createDetailedWindow(4.2, 2.55, 2, 0);
        sliderL.position.set(-2.4, ARCH_CONST.SLAB_THICK + 1.35, depth / 2 + 0.1);
        exteriorShell.add(sliderL);

        const sliderR = createDetailedWindow(4.4, 2.55, 2, 0);
        sliderR.position.set(3.8, ARCH_CONST.SLAB_THICK + 1.35, depth / 2 + 0.1);
        exteriorShell.add(sliderR);
      } else if (variant === 1) {
        const stonePier = new THREE.Mesh(new THREE.BoxGeometry(2.2, wallHt, 0.45), M.stackedStone);
        stonePier.position.set(0.0, wallMidY, depth / 2 + 0.18);
        exteriorShell.add(stonePier);

        const panL = createDetailedWindow(5.0, 2.6, 3, 0);
        panL.position.set(-4.2, ARCH_CONST.SLAB_THICK + 1.4, depth / 2 + 0.1);
        exteriorShell.add(panL);

        const panR = createDetailedWindow(5.0, 2.6, 3, 0);
        panR.position.set(4.2, ARCH_CONST.SLAB_THICK + 1.4, depth / 2 + 0.1);
        exteriorShell.add(panR);
      } else {
        const woodBay = new THREE.Mesh(new THREE.BoxGeometry(6.0, wallHt - 0.15, 1.1), trimMat);
        woodBay.position.set(3.6, wallMidY, depth / 2 + 0.55);
        exteriorShell.add(woodBay);

        const bayGlass = createDetailedWindow(4.4, 2.2, 2, 1);
        bayGlass.position.set(3.6, wallMidY, depth / 2 + 1.12);
        exteriorShell.add(bayGlass);

        const masterGlass = createDetailedWindow(5.2, 2.6, 3, 0);
        masterGlass.position.set(-3.8, ARCH_CONST.SLAB_THICK + 1.4, depth / 2 + 0.1);
        exteriorShell.add(masterGlass);
      }

      const glassRail = new THREE.Mesh(new THREE.BoxGeometry(width * 0.90, 1.05, 0.06), M.tintedGlass);
      glassRail.position.set(0, 0.76, depth / 2 + balconyDepth - 0.05);
      exteriorShell.add(glassRail);

      const railCap = new THREE.Mesh(new THREE.BoxGeometry(width * 0.90, 0.05, 0.09), M.chromeSteel);
      railCap.position.set(0, 1.30, depth / 2 + balconyDepth - 0.05);
      exteriorShell.add(railCap);

      addArchitecturalWallSconce(exteriorShell, -width / 2 + 1.2, wallMidY + 0.8, depth / 2 + 0.22);
      addArchitecturalWallSconce(exteriorShell, width / 2 - 1.2, wallMidY + 0.8, depth / 2 + 0.22);
    }

    const ceilingSlab = new THREE.Mesh(
      new THREE.BoxGeometry(width - 0.08, ARCH_CONST.CEILING_THICK, depth - 0.08),
      M.pureWhite
    );
    ceilingSlab.name = `Ceiling_Slab_F${f}`;
    ceilingSlab.position.set(0, ARCH_CONST.SLAB_THICK + wallHt + ARCH_CONST.CEILING_THICK / 2, 0);
    floorGroup.add(ceilingSlab);

    floorGroup.add(exteriorShell);
    floorGroup.position.y = yBase;
    villa.add(floorGroup);
  }

  // --- 3. INDEPENDENT ROOFTOP TERRACE CROWN ---
  const roofY = ARCH_CONST.PLINTH_HT + totalFloors * ARCH_CONST.FLOOR_PITCH;
  const roofGroup = new THREE.Group();
  roofGroup.name = 'Roof_Terrace_Crown';
  roofGroup.userData = { isRoof: true };

  const mainRoofSlab = new THREE.Mesh(new THREE.BoxGeometry(width + 0.9, 0.34, depth + 0.9), M.obsidianMat);
  mainRoofSlab.position.set(0, 0.17, 0);
  mainRoofSlab.castShadow = true;
  roofGroup.add(mainRoofSlab);

  const roofLed = new THREE.Mesh(new THREE.BoxGeometry(width + 0.96, 0.06, depth + 0.96), M.ledWarmGold);
  roofLed.position.set(0, 0.05, 0);
  roofGroup.add(roofLed);

  const parapetFront = new THREE.Mesh(new THREE.BoxGeometry(width + 0.4, 1.05, 0.08), M.tintedGlass);
  parapetFront.position.set(0, 0.86, depth / 2 + 0.25);
  roofGroup.add(parapetFront);

  const parapetBack = new THREE.Mesh(new THREE.BoxGeometry(width + 0.5, 1.05, 0.24), mainWallMat);
  parapetBack.position.set(0, 0.86, -depth / 2 - 0.22);
  roofGroup.add(parapetBack);

  const parapetLeft = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.05, depth + 0.5), mainWallMat);
  parapetLeft.position.set(-width / 2 - 0.22, 0.86, 0);
  roofGroup.add(parapetLeft);

  const mumty = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.75, 4.6), accentMat);
  mumty.position.set(width / 2 - 1.9, 1.7, -1.6);
  mumty.castShadow = true;
  roofGroup.add(mumty);

  const mumtyCap = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.22, 5.0), M.obsidianMat);
  mumtyCap.position.set(width / 2 - 1.9, 3.15, -1.6);
  roofGroup.add(mumtyCap);

  if (terraceFeature === 'infinity-deck') {
    const poolDeck = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.28, 5.2), M.floorWood);
    poolDeck.position.set(-2.5, 0.48, 1.2);
    roofGroup.add(poolDeck);

    const poolWater = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.24, 3.6), M.poolWater);
    poolWater.position.set(-2.5, 0.54, 1.2);
    roofGroup.add(poolWater);
  } else if (terraceFeature === 'solar-canopy') {
    const solarFrame = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.16, 5.4), M.darkMetal);
    solarFrame.position.set(-2.2, 2.65, 0.6);
    solarFrame.rotation.x = 0.14;
    roofGroup.add(solarFrame);

    for (let sx = -5.4; sx <= 1.0; sx += 1.6) {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.08, 4.8), M.solarBlue);
      panel.position.set(sx, 2.76, 0.6);
      panel.rotation.x = 0.14;
      roofGroup.add(panel);
    }
    [-6.0, 1.6].forEach(px => {
      [-1.8, 3.0].forEach(pz => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.4, 0.18), M.darkMetal);
        post.position.set(px, 1.5, pz);
        roofGroup.add(post);
      });
    });
  } else {
    [-6.2, 1.2].forEach(px => {
      [-1.4, 3.6].forEach(pz => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.5, 0.22), M.obsidianMat);
        post.position.set(px, 1.58, pz);
        roofGroup.add(post);
      });
    });
    for (let b = -6.2; b <= 1.4; b += 0.95) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.26, 5.4), M.teakLouver);
      beam.position.set(b, 2.86, 1.1);
      roofGroup.add(beam);
    }
  }

  roofGroup.position.y = roofY;
  villa.add(roofGroup);
  houseRoot.add(villa);

  if (controls) {
    controls.target.set(0, (totalFloors * ARCH_CONST.FLOOR_PITCH) / 2 + 1.0, 0);
  }

  updatePinnedSpecsBanner();
  applyFloorInspectionFilter(State.activeInspectionMode || 'exterior');
  update3DSatelliteGroundAtSelectedLocation();
  render3DBuildingFootprintOnLeafletMap();
  applyVastuRotation(State.buildingRotationDeg, false);
}

function updatePinnedSpecsBanner() {
  let banner = document.getElementById('pinned-specs-banner');
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'pinned-specs-banner';
    banner.style.cssText = 'position:fixed;top:14px;left:50%;transform:translateX(-50%);background:rgba(15,23,42,0.9);border:1px solid rgba(56,189,248,0.55);color:#f8fafc;padding:6px 16px;border-radius:999px;font-size:12px;font-weight:600;z-index:1150;display:flex;gap:10px;align-items:center;backdrop-filter:blur(8px);box-shadow:0 6px 18px rgba(0,0,0,0.45);';
    document.getElementById('workspace-view')?.appendChild(banner);
  }
  const bathLabel = State.config.bathType === 'all-attached'
    ? 'All Attached Baths'
    : (State.config.bathType === 'master-attached' ? 'Master Attached Bath' : 'Common Baths');
  const parkLabel = State.config.parking === 'double'
    ? '2-Car Side Carport'
    : (State.config.parking === 'none' ? 'Garden Side' : '1-Car Side Carport');
  const pujaLabel = State.config.includePuja === 'no' ? 'Extended Dining' : 'Puja Mandir';
  const info = getVastuDirectionInfo(State.buildingRotationDeg);

  banner.innerHTML = `
    <span style="color:#38bdf8;"><i class="fa-solid fa-building"></i> ${State.config.floors} Floors</span>
    <span>•</span>
    <span>${State.config.bhk} BHK</span>
    <span>•</span>
    <span style="color:#4ade80;">${bathLabel}</span>
    <span>•</span>
    <span>${parkLabel}</span>
    <span>•</span>
    <span style="color:#facc15;">${pujaLabel}</span>
    <span>•</span>
    <span id="pinned-vastu-badge" style="color:${info.color};"><i class="fa-solid fa-compass"></i> ${info.name} (${info.deg}°)</span>
  `;
}

// ==========================================================================
// 9. INTERIOR CUTAWAY, FLOOR-BY-FLOOR INSPECTION & GRADUAL BUILD ANIMATION
// ==========================================================================
function applyFloorInspectionFilter(mode) {
  State.activeInspectionMode = mode;
  if (!houseRoot || houseRoot.children.length === 0) return;

  const villa = houseRoot.children[0];
  const floorGroups = villa.children.filter(c => c.userData && typeof c.userData.floorIndex === 'number');
  const roofGroup = villa.children.find(c => c.userData && c.userData.isRoof);
  const pitch = ARCH_CONST.FLOOR_PITCH;

  floorGroups.forEach(fg => {
    const fIdx = fg.userData.floorIndex;
    const shell = fg.getObjectByName(`Exterior_Shell_F${fIdx}`);
    const frontWall = shell?.getObjectByName(`Front_Wall_F${fIdx}`);
    const ceiling = fg.getObjectByName(`Ceiling_Slab_F${fIdx}`);
    const interior = fg.getObjectByName(`Interior_Layout_F${fIdx}`);

    if (frontWall) {
      frontWall.visible = true;
      frontWall.material.transparent = false;
      frontWall.material.opacity = 1.0;
    }

    if (mode === 'exterior') {
      fg.visible = true;
      if (shell) shell.visible = true;
      if (ceiling) ceiling.visible = true;
      if (interior) interior.visible = true;
      gsap.to(fg.position, { y: ARCH_CONST.PLINTH_HT + fIdx * pitch, duration: 0.6, ease: 'power2.out' });
      if (roofGroup) {
        roofGroup.visible = true;
        gsap.to(roofGroup.position, { y: ARCH_CONST.PLINTH_HT + floorGroups.length * pitch, duration: 0.6 });
      }
    } else if (mode === 'cutaway') {
      fg.visible = true;
      if (shell) shell.visible = true;
      if (frontWall) frontWall.visible = false;
      if (ceiling) ceiling.visible = false;
      if (interior) interior.visible = true;
      gsap.to(fg.position, { y: ARCH_CONST.PLINTH_HT + fIdx * pitch, duration: 0.6, ease: 'power2.out' });
      if (roofGroup) roofGroup.visible = true;
    } else if (mode === 'exploded') {
      fg.visible = true;
      if (shell) shell.visible = true;
      if (frontWall) frontWall.visible = false;
      if (ceiling) ceiling.visible = false;
      if (interior) interior.visible = true;
      gsap.to(fg.position, { y: ARCH_CONST.PLINTH_HT + fIdx * (pitch + 3.8), duration: 0.8, ease: 'power2.out' });
      if (roofGroup) {
        roofGroup.visible = true;
        gsap.to(roofGroup.position, { y: ARCH_CONST.PLINTH_HT + floorGroups.length * (pitch + 3.8), duration: 0.8 });
      }
    } else if (mode.startsWith('floor-')) {
      const targetFloor = parseInt(mode.split('-')[1], 10);
      if (fIdx === targetFloor) {
        fg.visible = true;
        if (shell) shell.visible = true;
        if (frontWall) frontWall.visible = false;
        if (ceiling) ceiling.visible = false;
        if (interior) interior.visible = true;
        gsap.to(fg.position, { y: ARCH_CONST.PLINTH_HT, duration: 0.6, ease: 'power2.out' });
      } else {
        fg.visible = false;
      }
      if (roofGroup) roofGroup.visible = false;
    }
  });
}

function updateBuildStatusBadge(text) {
  let badge = document.getElementById('build-stage-badge');
  if (!badge) {
    badge = document.createElement('div');
    badge.id = 'build-stage-badge';
    badge.style.cssText = 'position:fixed;top:56px;left:50%;transform:translateX(-50%);background:rgba(15,23,42,0.92);border:1px solid #06b6d4;color:#38bdf8;padding:8px 18px;border-radius:20px;font-size:13px;font-weight:700;z-index:1200;pointer-events:none;box-shadow:0 8px 20px rgba(0,0,0,0.4);transition:opacity 0.3s;';
    document.body.appendChild(badge);
  }
  badge.style.opacity = text ? '1' : '0';
  if (text) badge.innerHTML = `<i class="fa-solid fa-helmet-safety"></i> ${text}`;
}

function playFrontFacadeBuildAnimation() {
  if (!houseRoot || houseRoot.children.length === 0) return;
  if (State.constructionTimeline) State.constructionTimeline.kill();

  const inspectSelect = document.getElementById('select-inspection-mode');
  if (inspectSelect) inspectSelect.value = 'exterior';
  applyFloorInspectionFilter('exterior');

  const villa = houseRoot.children[0];
  const foundation = villa.getObjectByName('Foundation_Base');
  const floorGroups = villa.children.filter(c => c.userData && typeof c.userData.floorIndex === 'number');
  const roofGroup = villa.children.find(c => c.userData && c.userData.isRoof);

  if (foundation) {
    foundation.scale.set(0.9, 0.01, 0.9);
    foundation.visible = true;
  }

  floorGroups.forEach(fg => {
    const fIdx = fg.userData.floorIndex;
    const slab = fg.getObjectByName(`Slab_F${fIdx}`);
    const interior = fg.getObjectByName(`Interior_Layout_F${fIdx}`);
    const shell = fg.getObjectByName(`Exterior_Shell_F${fIdx}`);
    const ceiling = fg.getObjectByName(`Ceiling_Slab_F${fIdx}`);

    fg.visible = false;
    if (slab) slab.scale.set(0.1, 1, 0.1);
    if (interior) interior.scale.set(1, 0.001, 1);
    if (shell) shell.scale.set(1, 0.001, 1);
    if (ceiling) { ceiling.scale.set(0.1, 1, 0.1); ceiling.visible = false; }
  });

  if (roofGroup) {
    roofGroup.visible = false;
    roofGroup.scale.set(1, 0.001, 1);
  }

  const tl = gsap.timeline({
    onComplete: () => {
      updateBuildStatusBadge(`Completed: ${floorGroups.length}-Floor ${State.config.bhk} BHK Luxury Residence`);
      setTimeout(() => updateBuildStatusBadge(''), 3200);
      const pauseBtn = document.getElementById('btn-pause-build');
      if (pauseBtn) pauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i> Pause';
    }
  });

  State.constructionTimeline = tl;
  State.isAnimationPaused = false;

  tl.add(() => updateBuildStatusBadge('Stage 1: Casting Foundation Plinth & Detached Luxury Side Carport...'));
  if (foundation) {
    tl.to(foundation.scale, { x: 1, y: 1, z: 1, duration: 0.9, ease: 'power2.out' });
  }

  floorGroups.forEach((fg) => {
    const fIdx = fg.userData.floorIndex;
    const floorNames = ['Ground Floor (Level 1)', 'First Floor (Level 2)', 'Second Floor (Level 3)', 'Third Floor (Level 4)'];
    const floorTitle = floorNames[fIdx] || `Floor ${fIdx + 1}`;
    const slab = fg.getObjectByName(`Slab_F${fIdx}`);
    const interior = fg.getObjectByName(`Interior_Layout_F${fIdx}`);
    const shell = fg.getObjectByName(`Exterior_Shell_F${fIdx}`);
    const ceiling = fg.getObjectByName(`Ceiling_Slab_F${fIdx}`);

    tl.add(() => {
      fg.visible = true;
      updateBuildStatusBadge(`Building ${floorTitle}: Casting Structural Floor Slab...`);
    });
    if (slab) tl.to(slab.scale, { x: 1, y: 1, z: 1, duration: 0.6, ease: 'power2.out' });

    tl.add(() => updateBuildStatusBadge(`Building ${floorTitle}: Erecting Distinct Rooms, Attached Baths, Doors & Stairs...`));
    if (interior) tl.to(interior.scale, { y: 1, duration: 1.0, ease: 'power2.out' });

    tl.add(() => updateBuildStatusBadge(`Building ${floorTitle}: Enclosing Luxury Facade, Balconies & LED Trim...`));
    if (shell) tl.to(shell.scale, { y: 1, duration: 0.85, ease: 'power2.out' });

    tl.add(() => {
      if (ceiling) ceiling.visible = true;
      updateBuildStatusBadge(`Building ${floorTitle}: Installing Independent Ceiling Slab...`);
    });
    if (ceiling) tl.to(ceiling.scale, { x: 1, y: 1, z: 1, duration: 0.5, ease: 'power2.inOut' });
  });

  if (roofGroup) {
    tl.add(() => {
      roofGroup.visible = true;
      updateBuildStatusBadge('Final Stage: Installing Rooftop Terrace Crown, Glass Parapet & Sky Pavilion...');
    });
    tl.to(roofGroup.scale, { y: 1, duration: 0.85, ease: 'back.out(1.2)' });
  }
}

// ==========================================================================
// 10. FIRST-PERSON WALKTHROUGH (FPP) & ENHANCED REQUIREMENTS FORM + HUD
// ==========================================================================
let fppInitialized = false;
function setupFPPController() {
  if (fppInitialized || !renderer) return;
  fppInitialized = true;

  const btnEnter = document.getElementById('btn-enter-fpp');
  const btnExit = document.getElementById('btn-exit-fpp');
  const crosshair = document.getElementById('fpp-crosshair');
  const banner = document.getElementById('fpp-banner');
  const canvas = renderer.domElement;

  btnEnter?.addEventListener('click', () => {
    State.fppActive = true;
    controls.enabled = false;
    crosshair?.classList.remove('hidden');
    banner?.classList.remove('hidden');

    State.fppPos = { x: -0.2, y: 1.8, z: 12.5 };
    State.fppYaw = Math.PI;
    State.fppPitch = 0;
    camera.position.set(State.fppPos.x, State.fppPos.y, State.fppPos.z);

    canvas.requestPointerLock = canvas.requestPointerLock || canvas.mozRequestPointerLock;
    canvas.requestPointerLock();
  });

  function exitFPP() {
    State.fppActive = false;
    controls.enabled = true;
    crosshair?.classList.add('hidden');
    banner?.classList.add('hidden');

    if (document.exitPointerLock) document.exitPointerLock();
    gsap.to(camera.position, { x: 0, y: State.orbitHeight + 4, z: State.orbitRadius + 6, duration: 1.5, ease: 'power2.inOut' });
    controls.target.set(0, (State.config.floors * ARCH_CONST.FLOOR_PITCH) / 2, 0);
  }

  btnExit?.addEventListener('click', exitFPP);

  document.addEventListener('pointerlockchange', () => {
    if (document.pointerLockElement !== canvas && State.fppActive) exitFPP();
  });

  document.addEventListener('mousemove', (e) => {
    if (!State.fppActive || document.pointerLockElement !== canvas) return;
    const sens = 0.0024;
    State.fppYaw -= e.movementX * sens;
    State.fppPitch -= e.movementY * sens;
    State.fppPitch = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, State.fppPitch));
  });

  window.addEventListener('keydown', (e) => {
    if (e.code in State.keys) State.keys[e.code] = true;
    if (e.key === 'Escape' && State.fppActive) exitFPP();
  });
  window.addEventListener('keyup', (e) => {
    if (e.code in State.keys) State.keys[e.code] = false;
  });
}

function updateFPP() {
  const euler = new THREE.Euler(0, 0, 0, 'YXZ');
  euler.x = State.fppPitch;
  euler.y = State.fppYaw;
  camera.quaternion.setFromEuler(euler);

  const forward = new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), State.fppYaw);
  const right = new THREE.Vector3(1, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), State.fppYaw);

  const speed = 0.12;
  const move = new THREE.Vector3();

  if (State.keys.KeyW) move.add(forward);
  if (State.keys.KeyS) move.sub(forward);
  if (State.keys.KeyA) move.sub(right);
  if (State.keys.KeyD) move.add(right);

  if (move.lengthSq() > 0) {
    move.normalize().multiplyScalar(speed);
    State.fppPos.x += move.x;
    State.fppPos.z += move.z;
    State.fppPos.y = 1.8;
  }
  camera.position.set(State.fppPos.x, State.fppPos.y, State.fppPos.z);
}

function ensureFormHasAllFloorAndDesignOptions() {
  const floorsSelect = document.getElementById('cfg-floors');
  if (floorsSelect) {
    floorsSelect.innerHTML = `
      <option value="1">1 Floor (Single-Storey Luxury Bungalow)</option>
      <option value="2" selected>2 Floors (G+1 Modern Duplex)</option>
      <option value="3">3 Floors (G+2 Luxury Triplex)</option>
      <option value="4">4 Floors (G+3 Penthouse Villa)</option>
    `;
  }

  const bhkSelect = document.getElementById('cfg-bhk');
  if (bhkSelect) {
    bhkSelect.innerHTML = `
      <option value="2">2 BHK (Compact Luxury)</option>
      <option value="3" selected>3 BHK (Master + Bed 2 + Guest + Study)</option>
      <option value="4">4 BHK (Expanded Duplex / Triplex)</option>
      <option value="5">5 BHK (Grand Estate Villa)</option>
    `;
  }

  const reqForm = document.getElementById('requirements-form');
  if (reqForm && !document.getElementById('cfg-luxury-extras')) {
    const extrasDiv = document.createElement('div');
    extrasDiv.id = 'cfg-luxury-extras';
    extrasDiv.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0 14px;';

    const makeField = (id, label, optionsHtml) => `
      <div style="display:flex;flex-direction:column;gap:4px;">
        <label for="${id}" style="font-size:12px;color:#94a3b8;font-weight:600;">${label}</label>
        <select id="${id}" style="background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:8px 10px;font-size:13px;">
          ${optionsHtml}
        </select>
      </div>
    `;

    let fieldsHtml = '';
    if (!document.getElementById('cfg-bath')) {
      fieldsHtml += makeField('cfg-bath', 'Bathroom Configuration', `
        <option value="all-attached" selected>All Bedrooms Attached Baths</option>
        <option value="master-attached">Master Bedroom Attached Only</option>
        <option value="common-only">Common Bathrooms Only</option>
      `);
    }
    if (!document.getElementById('cfg-parking')) {
      fieldsHtml += makeField('cfg-parking', 'Car Parking Shelter (Detached Wing)', `
        <option value="single" selected>Single Luxury Side Carport (1 Car)</option>
        <option value="double">Double Wide Side Carport (2 Cars)</option>
        <option value="none">No Carport (Side Garden Lawn)</option>
      `);
    }
    fieldsHtml += makeField('cfg-puja', 'Dedicated Temple (Puja Room)', `
      <option value="yes" selected>Yes — Temple Before Kitchen</option>
      <option value="no">No — Extended Dining Hall</option>
    `);
    fieldsHtml += makeField('cfg-theme', 'Luxury Exterior Material Theme', `
      <option value="modern-white-teak" selected>Modern White & Warm Teak</option>
      <option value="obsidian-gold">Obsidian Charcoal & Warm Gold</option>
      <option value="travertine-glass">Travertine Stone & Glass</option>
      <option value="champagne-minimal">Champagne Stucco & Bronze</option>
    `);
    fieldsHtml += makeField('cfg-terrace', 'Rooftop Terrace Feature', `
      <option value="pergola-lounge" selected>Teak Sky Pergola & Lounge</option>
      <option value="infinity-deck">Rooftop Plunge Pool & Sun Deck</option>
      <option value="solar-canopy">Elevated Solar Panel Pavilion</option>
    `);

    extrasDiv.innerHTML = fieldsHtml;

    const submitBtn = reqForm.querySelector('button[type="submit"]');
    if (submitBtn && submitBtn.parentNode) {
      submitBtn.parentNode.insertBefore(extrasDiv, submitBtn);
    } else {
      reqForm.appendChild(extrasDiv);
    }
  }
}

function updateInspectionDropdownOptions() {
  const inspectSelect = document.getElementById('select-inspection-mode');
  if (!inspectSelect) return;
  const fCount = State.config.floors;
  inspectSelect.innerHTML = `
    <option value="exterior">View: Full Luxury Exterior</option>
    <option value="cutaway">View: 3D Cutaway (Open Front)</option>
    <option value="exploded">View: Exploded Floors (All Interiors)</option>
    <option value="floor-0">Inspect Floor 1: Grand Hall, Temple & Kitchen</option>
    ${fCount >= 2 ? '<option value="floor-1">Inspect Floor 2: Master + Attached Bath, Bed 2, Guest & Study</option>' : ''}
    ${fCount >= 3 ? '<option value="floor-2">Inspect Floor 3: Penthouse Suite, Home Theater & Library</option>' : ''}
    ${fCount >= 4 ? '<option value="floor-3">Inspect Floor 4: Sky Villa Lounge & VIP Suite</option>' : ''}
  `;
  inspectSelect.value = State.activeInspectionMode;
}

let hudInitialized = false;
function setupHUD() {
  if (hudInitialized) return;
  hudInitialized = true;

  ensureFormHasAllFloorAndDesignOptions();

  const reqForm = document.getElementById('requirements-form');
  const modalEl = document.getElementById('form-modal');
  const btnOpenForm = document.getElementById('btn-open-form');
  const btnCloseForm = document.getElementById('btn-close-form');

  btnOpenForm?.addEventListener('click', () => modalEl?.classList.remove('hidden'));
  btnCloseForm?.addEventListener('click', () => modalEl?.classList.add('hidden'));

  reqForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    e.stopPropagation();
    modalEl?.classList.add('hidden');

    if (State.activeView !== 'workspace-view') {
      switchView('workspace-view');
    }
    const mapWrapEl = document.getElementById('map-wrapper');
    if (!State.mapMinimized && mapWrapEl) {
      State.mapMinimized = true;
      mapWrapEl.classList.remove('map-state-fullscreen');
      mapWrapEl.classList.add('map-state-minimap');
      setTimeout(() => mapInstance?.invalidateSize(), 350);
    }

    State.config.plotSize = document.getElementById('cfg-plot-size')?.value || '40x60';
    State.config.floors = Math.min(Math.max(parseInt(document.getElementById('cfg-floors')?.value, 10) || 2, 1), 4);
    State.config.bhk = parseInt(document.getElementById('cfg-bhk')?.value, 10) || 3;
    State.config.bathType = document.getElementById('cfg-bath')?.value || 'all-attached';
    State.config.parking = document.getElementById('cfg-parking')?.value || 'single';
    State.config.includePuja = document.getElementById('cfg-puja')?.value || 'yes';
    State.config.facadeTheme = document.getElementById('cfg-theme')?.value || 'modern-white-teak';
    State.config.terraceFeature = document.getElementById('cfg-terrace')?.value || 'pergola-lounge';
    State.config.styleIndex = parseInt(document.getElementById('cfg-style')?.value, 10) || 0;
    State.currentHouseIndex = State.config.styleIndex;
    State.activeInspectionMode = 'exterior';

    if (!renderer) {
      initThreeEngine();
    }

    updateHouseModelLabel();
    updateInspectionDropdownOptions();
    constructSeamlessHouse(State.currentHouseIndex);
    playFrontFacadeBuildAnimation();
    State.houseIsGenerated = true;
  });

  const btnCycleHouse = document.getElementById('btn-cycle-house');
  btnCycleHouse?.addEventListener('click', () => {
    State.currentHouseIndex = (State.currentHouseIndex + 1) % 10;
    State.config.styleIndex = State.currentHouseIndex;
    updateHouseModelLabel();
    constructSeamlessHouse(State.currentHouseIndex);
    playFrontFacadeBuildAnimation();
  });

  function updateHouseModelLabel() {
    const label = document.getElementById('label-house-model');
    if (label) {
      label.textContent = `Model #${State.currentHouseIndex + 1}/10 (${State.config.floors}F • ${State.config.bhk} BHK)`;
    }
  }
  updateHouseModelLabel();

  const btnToggleOrbit = document.getElementById('btn-toggle-orbit');
  const labelAutoOrbit = document.getElementById('label-auto-orbit');
  btnToggleOrbit?.addEventListener('click', () => {
    State.autoRotate = !State.autoRotate;
    if (labelAutoOrbit) labelAutoOrbit.textContent = State.autoRotate ? 'Auto 360°: ON' : 'Auto 360°: OFF';
    btnToggleOrbit.classList.toggle('active', State.autoRotate);
  });

  function snapCameraToAngle(x, y, z) {
    if (!camera || !controls) return;
    State.autoRotate = false;
    if (labelAutoOrbit) labelAutoOrbit.textContent = 'Auto 360°: OFF';
    btnToggleOrbit?.classList.remove('active');

    gsap.to(camera.position, {
      x, y, z,
      duration: 1.4,
      ease: 'power2.inOut',
      onUpdate: () => controls.target.set(0, (State.config.floors * ARCH_CONST.FLOOR_PITCH) / 2 + 1.0, 0)
    });
  }

  document.getElementById('btn-view-front')?.addEventListener('click', () => snapCameraToAngle(0, State.orbitHeight + 4, State.orbitRadius + 6));
  document.getElementById('btn-view-right')?.addEventListener('click', () => snapCameraToAngle(State.orbitRadius + 6, State.orbitHeight + 4, 0));
  document.getElementById('btn-view-rear')?.addEventListener('click', () => snapCameraToAngle(0, State.orbitHeight + 4, -State.orbitRadius - 6));
  document.getElementById('btn-view-left')?.addEventListener('click', () => snapCameraToAngle(-State.orbitRadius - 6, State.orbitHeight + 4, 0));
  document.getElementById('btn-view-iso')?.addEventListener('click', () => snapCameraToAngle(24, 22, 26));
  document.getElementById('btn-view-top')?.addEventListener('click', () => snapCameraToAngle(0.1, 46, 0.1));

  const hudBar = document.querySelector('.camera-hud-bar');
  if (hudBar && !document.getElementById('hud-inspection-controls')) {
    const controlsWrap = document.createElement('div');
    controlsWrap.id = 'hud-inspection-controls';
    controlsWrap.className = 'camera-angle-presets';
    controlsWrap.style.cssText = 'display:flex;align-items:center;gap:6px;flex-wrap:wrap;';

    controlsWrap.innerHTML = `
      <select id="select-inspection-mode" class="angle-btn" style="background:#0f172a;color:#38bdf8;border:1px solid #06b6d4;padding:6px 10px;border-radius:12px;font-weight:600;cursor:pointer;"></select>
      <button type="button" id="btn-pause-build" class="angle-btn" style="background:#0284c7;color:#fff;font-weight:700;"><i class="fa-solid fa-pause"></i> Pause</button>
      <button type="button" id="btn-replay-build" class="angle-btn" style="background:#10b981;color:#fff;font-weight:700;"><i class="fa-solid fa-rotate-left"></i> Replay Build</button>
      <button type="button" id="btn-hud-boq" class="angle-btn" style="background:#f59e0b;color:#0f172a;font-weight:700;"><i class="fa-solid fa-file-invoice"></i> BOQ Estimate</button>
      <button type="button" id="btn-toggle-satellite-ground" class="angle-btn" style="background:#0ea5e9;color:#fff;font-weight:700;"><i class="fa-solid fa-satellite"></i> Map Terrain: ON</button>
    `;
    hudBar.appendChild(controlsWrap);
    updateInspectionDropdownOptions();

    document.getElementById('select-inspection-mode')?.addEventListener('change', (e) => {
      applyFloorInspectionFilter(e.target.value);
      if (e.target.value.startsWith('floor-') || e.target.value === 'exploded') {
        snapCameraToAngle(15, 25, 20);
      }
    });

    document.getElementById('btn-pause-build')?.addEventListener('click', (e) => {
      if (!State.constructionTimeline) return;
      const btn = e.currentTarget;
      if (State.constructionTimeline.paused()) {
        State.constructionTimeline.resume();
        btn.innerHTML = '<i class="fa-solid fa-pause"></i> Pause';
      } else {
        State.constructionTimeline.pause();
        btn.innerHTML = '<i class="fa-solid fa-play"></i> Play';
      }
    });

    document.getElementById('btn-replay-build')?.addEventListener('click', () => {
      playFrontFacadeBuildAnimation();
    });

    document.getElementById('btn-hud-boq')?.addEventListener('click', openBOQSummaryModal);

    document.getElementById('btn-toggle-satellite-ground')?.addEventListener('click', (e) => {
      const satBtn = e.currentTarget;
      satelliteTerrainEnabled = !satelliteTerrainEnabled;
      satBtn.innerHTML = satelliteTerrainEnabled
        ? '<i class="fa-solid fa-satellite"></i> Map Terrain: ON'
        : '<i class="fa-solid fa-tree"></i> Map Terrain: Lawn';
      satBtn.style.background = satelliteTerrainEnabled ? '#0ea5e9' : '#334155';
      update3DSatelliteGroundAtSelectedLocation();
    });
  }

  injectVastuCompassHUD();

  document.querySelectorAll('[id*="boq"], .btn-generate-boq').forEach(btn => {
    btn.addEventListener('click', openBOQSummaryModal);
  });
}

 // ==========================================================================
// 11. REAL-WORLD GOOGLE MAP PLOT ALIGNMENT + CLEAN MAP SELECTION ENGINE
// Replace everything from "// 11." to the very bottom of app.js with this block
// ==========================================================================
let satelliteGroundGroup = null;
let plotBoundary3DGroup = null;
let leafletBuildingOverlay = null;
let plotCornerMarkers = [];
let plotCenterMarker = null;
let satelliteTerrainEnabled = true;

let customPlotHalfLat = 0.00012;
let customPlotHalfLng = 0.00014;

State.buildingRotationDeg = typeof State.buildingRotationDeg === 'number' ? State.buildingRotationDeg : 180;
State.vastuPlotOffsetX = 0; // Meters shifted East(+) / West(-) inside selected plot
State.vastuPlotOffsetZ = 0; // Meters shifted South(+) / North(-) inside selected plot
State.vastuPanelOpen = false;

// Hide all 3D HUD/Vastu/Spec overlays whenever the Google Map is in Fullscreen Selection Mode
function syncMapVs3DOverlayVisibility() {
  const mapEl = document.getElementById('map-wrapper');
  const isMapFullscreen = Boolean(mapEl && mapEl.classList.contains('map-state-fullscreen'));

  const specsBanner = document.getElementById('pinned-specs-banner');
  if (specsBanner) {
    specsBanner.style.display = isMapFullscreen ? 'none' : 'flex';
  }

  const stageBadge = document.getElementById('build-stage-badge');
  if (stageBadge && isMapFullscreen) {
    stageBadge.style.opacity = '0';
  }

  const vastuPanel = document.getElementById('vastu-compliance-panel');
  if (vastuPanel) {
    if (isMapFullscreen) {
      vastuPanel.style.display = 'none';
    } else {
      vastuPanel.style.display = State.vastuPanelOpen ? 'block' : 'none';
    }
  }
}

function getSelectedPlotMeters() {
  const lat = State.selectedLocation.lat || 17.3297;
  const metersPerDegLat = 111320;
  const metersPerDegLng = 111320 * Math.cos((lat * Math.PI) / 180);
  const plotW = Math.max(customPlotHalfLng * 2 * metersPerDegLng, 16);
  const plotD = Math.max(customPlotHalfLat * 2 * metersPerDegLat, 16);
  return { plotW, plotD };
}

function getHouseDimensionsForPlot() {
  const bhk = parseInt(State.config.bhk, 10) || 3;
  const width = bhk >= 5 ? 18.0 : (bhk === 4 ? 17.2 : (bhk === 2 ? 14.8 : 16.4));
  const depth = bhk >= 4 ? 14.8 : 14.2;
  const parkingMode = State.config.parking || 'single';
  const extraCarportW = parkingMode === 'none' ? 0 : (parkingMode === 'double' || parkingMode === 'dual' ? 7.4 : 4.8);
  return { width, depth, totalWidth: width + extraCarportW };
}

// Automatically scales and aligns the 3D house accurately inside the user's selected map plot
function alignHouseToSelectedMapPlot(animate = false) {
  if (!houseRoot) return;

  const { plotW, plotD } = getSelectedPlotMeters();
  const { totalWidth, depth } = getHouseDimensionsForPlot();

  // Scale house smoothly to fit naturally inside the selected plot with realistic setbacks
  const fitRatioW = (plotW * 0.84) / (totalWidth + 1.8);
  const fitRatioD = (plotD * 0.84) / (depth + 2.8);
  const targetScale = Math.min(Math.max(Math.min(fitRatioW, fitRatioD), 0.48), 1.25);

  // Keep any Vastu plot shift strictly within the selected plot perimeter
  const maxShiftX = Math.max((plotW - totalWidth * targetScale) * 0.35, 0);
  const maxShiftZ = Math.max((plotD - depth * targetScale) * 0.35, 0);
  const clampedX = Math.max(-maxShiftX, Math.min(maxShiftX, State.vastuPlotOffsetX));
  const clampedZ = Math.max(-maxShiftZ, Math.min(maxShiftZ, State.vastuPlotOffsetZ));

  State.vastuPlotOffsetX = clampedX;
  State.vastuPlotOffsetZ = clampedZ;

  const targetRotY = ((180 - State.buildingRotationDeg) * Math.PI) / 180;

  if (animate && typeof gsap !== 'undefined') {
    gsap.to(houseRoot.position, { x: clampedX, z: clampedZ, duration: 0.7, ease: 'power2.out' });
    gsap.to(houseRoot.scale, { x: targetScale, y: targetScale, z: targetScale, duration: 0.5, ease: 'power2.out' });
  } else {
    houseRoot.position.x = clampedX;
    houseRoot.position.z = clampedZ;
    houseRoot.scale.set(targetScale, targetScale, targetScale);
    houseRoot.rotation.y = targetRotY;
  }
}

function latLngToTileXY(lat, lng, zoom) {
  const n = Math.pow(2, zoom);
  const xFloat = ((lng + 180) / 360) * n;
  const latRad = (lat * Math.PI) / 180;
  const yFloat =
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n;

  const tileX = Math.floor(xFloat);
  const tileY = Math.floor(yFloat);
  const fracX = xFloat - tileX;
  const fracY = yFloat - tileY;

  const metersPerPixel = (156543.03392 * Math.cos(latRad)) / n;
  const tileSizeMeters = metersPerPixel * 256;

  return { tileX, tileY, fracX, fracY, tileSizeMeters };
}

// Renders live high-resolution city/location satellite ground view directly beneath the 3D house
function update3DSatelliteGroundAtSelectedLocation() {
  if (!scene) return;

  const lat = State.selectedLocation.lat;
  const lng = State.selectedLocation.lng;
  const zoom = 19;

  if (!satelliteGroundGroup) {
    satelliteGroundGroup = new THREE.Group();
    satelliteGroundGroup.name = 'Google_Satellite_3D_Terrain';
    scene.add(satelliteGroundGroup);
  }

  while (satelliteGroundGroup.children.length > 0) {
    const child = satelliteGroundGroup.children[0];
    if (child.geometry) child.geometry.dispose();
    if (child.material?.map) child.material.map.dispose();
    if (child.material) child.material.dispose();
    satelliteGroundGroup.remove(child);
  }

  scene.children.forEach(obj => {
    if (
      obj !== houseRoot &&
      obj !== satelliteGroundGroup &&
      obj !== plotBoundary3DGroup &&
      obj !== vastuCompass3DGroup &&
      obj.type === 'Group'
    ) {
      obj.visible = !satelliteTerrainEnabled;
    }
  });

  if (!satelliteTerrainEnabled) {
    satelliteGroundGroup.visible = false;
    if (plotBoundary3DGroup) plotBoundary3DGroup.visible = false;
    syncMapVs3DOverlayVisibility();
    return;
  }

  satelliteGroundGroup.visible = true;

  const { tileX, tileY, fracX, fracY, tileSizeMeters } = latLngToTileXY(lat, lng, zoom);
  const loader = new THREE.TextureLoader();
  loader.setCrossOrigin('anonymous');

  // True 1:1 real-world meter scale so the 3D house matches surrounding buildings & roads
  const tileWorldSize = Math.max(tileSizeMeters, 32);
  const offsetX = (0.5 - fracX) * tileWorldSize;
  const offsetZ = (0.5 - fracY) * tileWorldSize;

  // 7x7 stitched neighborhood grid for realistic city ground-view surroundings
  const gridRadius = 3;
  for (let dx = -gridRadius; dx <= gridRadius; dx++) {
    for (let dy = -gridRadius; dy <= gridRadius; dy++) {
      const tx = tileX + dx;
      const ty = tileY + dy;
      const sub = Math.abs(tx + ty) % 4;
      const googleSatUrl = `https://mt${sub}.google.com/vt/lyrs=s&x=${tx}&y=${ty}&z=${zoom}`;
      const esriSatUrl = `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${zoom}/${ty}/${tx}`;

      const geom = new THREE.PlaneGeometry(tileWorldSize, tileWorldSize);
      geom.rotateX(-Math.PI / 2);

      const mat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.92,
        metalness: 0.02
      });

      const applyTex = (tex) => {
        tex.anisotropy = renderer ? renderer.capabilities.getMaxAnisotropy() : 4;
        mat.map = tex;
        mat.needsUpdate = true;
      };

      // Load CORS-guaranteed Esri high-res satellite immediately; fall back to Google Satellite if needed
      loader.load(esriSatUrl, applyTex, undefined, () => {
        loader.load(googleSatUrl, applyTex);
      });

      const tileMesh = new THREE.Mesh(geom, mat);
      tileMesh.position.set(dx * tileWorldSize + offsetX, 0.01, dy * tileWorldSize + offsetZ);
      tileMesh.receiveShadow = true;
      satelliteGroundGroup.add(tileMesh);
    }
  }

  // Dedicated Shadow Catcher plane so the 3D building casts natural shadows onto the real-world site
  const shadowPlaneGeom = new THREE.PlaneGeometry(tileWorldSize * 5, tileWorldSize * 5);
  shadowPlaneGeom.rotateX(-Math.PI / 2);
  const shadowPlaneMat = new THREE.ShadowMaterial({ opacity: 0.38 });
  const shadowPlane = new THREE.Mesh(shadowPlaneGeom, shadowPlaneMat);
  shadowPlane.position.y = 0.03;
  shadowPlane.receiveShadow = true;
  satelliteGroundGroup.add(shadowPlane);

  draw3DPlotBoundaryOnSatellite(lat, lng);
  alignHouseToSelectedMapPlot(false);
  syncMapVs3DOverlayVisibility();
}

function draw3DPlotBoundaryOnSatellite(lat, lng) {
  if (!scene) return;
  if (!plotBoundary3DGroup) {
    plotBoundary3DGroup = new THREE.Group();
    plotBoundary3DGroup.name = 'Plot_Boundary_3D';
    scene.add(plotBoundary3DGroup);
  }

  while (plotBoundary3DGroup.children.length > 0) {
    plotBoundary3DGroup.remove(plotBoundary3DGroup.children[0]);
  }
  plotBoundary3DGroup.visible = satelliteTerrainEnabled;

  const { plotW, plotD } = getSelectedPlotMeters();
  const borderMat = new THREE.MeshBasicMaterial({ color: 0x06b6d4 });
  const thickness = 0.22;

  const frontLine = new THREE.Mesh(new THREE.BoxGeometry(plotW, 0.1, thickness), borderMat);
  frontLine.position.set(0, 0.06, plotD / 2);
  plotBoundary3DGroup.add(frontLine);

  const backLine = new THREE.Mesh(new THREE.BoxGeometry(plotW, 0.1, thickness), borderMat);
  backLine.position.set(0, 0.06, -plotD / 2);
  plotBoundary3DGroup.add(backLine);

  const leftLine = new THREE.Mesh(new THREE.BoxGeometry(thickness, 0.1, plotD), borderMat);
  leftLine.position.set(-plotW / 2, 0.06, 0);
  plotBoundary3DGroup.add(leftLine);

  const rightLine = new THREE.Mesh(new THREE.BoxGeometry(thickness, 0.1, plotD), borderMat);
  rightLine.position.set(plotW / 2, 0.06, 0);
  plotBoundary3DGroup.add(rightLine);
}

// CLEAN Google Map Footprint Overlay — ZERO text about Vastu, floors, 5BHK, or attached baths
function render3DBuildingFootprintOnLeafletMap() {
  if (!mapInstance || !sitePolygon) return;

  try {
    if (leafletBuildingOverlay) {
      mapInstance.removeLayer(leafletBuildingOverlay);
      leafletBuildingOverlay = null;
    }

    const bounds = sitePolygon.getBounds();
    const { plotW, plotD } = getSelectedPlotMeters();
    const floors = State.config.floors || 2;
    const roofShift = floors * 4;
    const svgAngle = ((State.buildingRotationDeg - 180) % 360 + 360) % 360;

    // Mirror the exact Vastu plot offset inside the 200x200 SVG plot coordinate space
    const shiftSvgX = Math.max(-22, Math.min(22, (State.vastuPlotOffsetX / plotW) * 160));
    const shiftSvgY = Math.max(-22, Math.min(22, (State.vastuPlotOffsetZ / plotD) * 160));

    const svgElement = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svgElement.setAttribute('viewBox', '0 0 200 200');
    svgElement.style.pointerEvents = 'none';

    svgElement.innerHTML = `
      <rect x="8" y="8" width="184" height="184" rx="6" fill="rgba(6, 182, 212, 0.10)" stroke="#06b6d4" stroke-width="2" stroke-dasharray="5,4"/>
      <g id="leaflet-bldg-rotatable" transform="translate(${shiftSvgX.toFixed(1)} ${shiftSvgY.toFixed(1)}) rotate(${svgAngle} 100 100)">
        <rect x="24" y="86" width="26" height="48" rx="3" fill="#1e293b" stroke="#f59e0b" stroke-width="1.5"/>
        <rect x="30" y="96" width="14" height="28" rx="3" fill="#ffffff" stroke="#0284c7" stroke-width="1.2"/>
        <polygon points="56,${144 - roofShift} 56,149 162,149 162,${144 - roofShift}" fill="#334155"/>
        <polygon points="162,${50 - roofShift} 169,57 169,149 162,${144 - roofShift}" fill="#1e293b"/>
        <rect x="56" y="${50 - roofShift}" width="106" height="94" rx="4" fill="#f8fafc" stroke="#0f172a" stroke-width="2.5"/>
        <rect x="64" y="${58 - roofShift}" width="50" height="36" fill="#b77339" stroke="#613412" stroke-width="1.5"/>
        <rect x="120" y="${60 - roofShift}" width="34" height="38" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
        <circle cx="137" cy="${79 - roofShift}" r="6" fill="#38bdf8"/>
        <rect x="64" y="${134 - roofShift}" width="90" height="7" fill="#38bdf8" opacity="0.88"/>
        <polygon points="109,154 102,145 116,145" fill="#facc15"/>
      </g>
    `;

    leafletBuildingOverlay = L.svgOverlay(svgElement, bounds, {
      opacity: 0.92,
      interactive: false
    }).addTo(mapInstance);
  } catch (err) {
    console.warn('Map building overlay warning:', err);
  }
}

window.drawSiteBoundary = function (lat, lng) {
  if (!mapInstance) return;

  State.selectedLocation.lat = lat;
  State.selectedLocation.lng = lng;

  if (sitePolygon) mapInstance.removeLayer(sitePolygon);
  plotCornerMarkers.forEach(m => mapInstance.removeLayer(m));
  plotCornerMarkers = [];
  if (plotCenterMarker) {
    mapInstance.removeLayer(plotCenterMarker);
    plotCenterMarker = null;
  }

  const corners = [
    [lat - customPlotHalfLat, lng - customPlotHalfLng],
    [lat + customPlotHalfLat, lng - customPlotHalfLng],
    [lat + customPlotHalfLat, lng + customPlotHalfLng],
    [lat - customPlotHalfLat, lng + customPlotHalfLng]
  ];

  sitePolygon = L.polygon(corners, {
    color: '#06b6d4',
    weight: 3,
    fillColor: '#0284c7',
    fillOpacity: 0.22,
    dashArray: '6, 4',
    interactive: false
  }).addTo(mapInstance);

  const cornerIcon = L.divIcon({
    className: 'plot-corner-handle',
    html: '<div style="width:14px;height:14px;background:#38bdf8;border:2px solid #0f172a;border-radius:50%;cursor:nwse-resize;box-shadow:0 0 8px #06b6d4;"></div>',
    iconSize: [14, 14],
    iconAnchor: [7, 7]
  });

  corners.forEach((cPos) => {
    const marker = L.marker(cPos, { draggable: true, icon: cornerIcon, title: 'Drag to resize plot area' }).addTo(mapInstance);
    marker.on('drag', (e) => {
      const pos = e.target.getLatLng();
      customPlotHalfLat = Math.max(Math.abs(pos.lat - State.selectedLocation.lat), 0.00004);
      customPlotHalfLng = Math.max(Math.abs(pos.lng - State.selectedLocation.lng), 0.00004);

      const updatedCorners = [
        [State.selectedLocation.lat - customPlotHalfLat, State.selectedLocation.lng - customPlotHalfLng],
        [State.selectedLocation.lat + customPlotHalfLat, State.selectedLocation.lng - customPlotHalfLng],
        [State.selectedLocation.lat + customPlotHalfLat, State.selectedLocation.lng + customPlotHalfLng],
        [State.selectedLocation.lat - customPlotHalfLat, State.selectedLocation.lng + customPlotHalfLng]
      ];
      sitePolygon.setLatLngs(updatedCorners);
      plotCornerMarkers.forEach((m, i) => {
        if (m !== marker) m.setLatLng(updatedCorners[i]);
      });
      render3DBuildingFootprintOnLeafletMap();
    });

    marker.on('dragend', () => {
      update3DSatelliteGroundAtSelectedLocation();
    });

    plotCornerMarkers.push(marker);
  });

  const centerIcon = L.divIcon({
    className: 'plot-center-handle',
    html: '<div style="width:22px;height:22px;background:#10b981;color:#fff;border:2px solid #0f172a;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;cursor:move;box-shadow:0 0 10px rgba(0,0,0,0.6);">✥</div>',
    iconSize: [22, 22],
    iconAnchor: [11, 11]
  });

  plotCenterMarker = L.marker([lat, lng], { draggable: true, icon: centerIcon, title: 'Drag to move plot location' }).addTo(mapInstance);
  plotCenterMarker.on('dragend', (e) => {
    const newCenter = e.target.getLatLng();
    window.drawSiteBoundary(newCenter.lat, newCenter.lng);
  });

  render3DBuildingFootprintOnLeafletMap();
  update3DSatelliteGroundAtSelectedLocation();
  syncMapVs3DOverlayVisibility();
};

// ==========================================================================
// 12. ON-DEMAND VASTU BUTTON, POP-OUT INTERFACE & BEST VASTU ALIGNMENT ENGINE
// ==========================================================================
let vastuCompass3DGroup = null;
let vastuTweenProxy = { deg: 180 };

const VASTU_ROOM_RULES = [
  {
    key: 'entrance',
    label: 'Main Entrance',
    icon: 'fa-door-open',
    getLocalPos: (w, d) => ({ x: -0.2, z: d / 2 }),
    ideal: ['N', 'NE', 'E'],
    good: ['W', 'NW'],
    avoid: ['SW', 'S'],
    idealText: 'N / NE / E',
    isActive: () => true
  },
  {
    key: 'puja',
    label: 'Puja / Temple Room',
    icon: 'fa-om',
    getLocalPos: (w, d) => ({ x: -0.4, z: -(d / 2) + 1.6 }),
    ideal: ['NE'],
    good: ['N', 'E'],
    avoid: ['SW', 'S', 'SE'],
    idealText: 'NE (Ishanya) / N / E',
    isActive: () => State.config.includePuja !== 'no'
  },
  {
    key: 'kitchen',
    label: 'Modular Kitchen',
    icon: 'fa-fire-burner',
    getLocalPos: (w, d) => ({ x: (w / 2) - 3.6, z: -(d / 2) + 1.0 }),
    ideal: ['SE'],
    good: ['NW', 'E', 'S'],
    avoid: ['NE', 'SW'],
    idealText: 'SE (Agni) / NW',
    isActive: () => true
  },
  {
    key: 'master',
    label: 'Master Bedroom',
    icon: 'fa-bed',
    getLocalPos: (w, d) => ({ x: -(w / 2) + 3.2, z: 3.6 }),
    ideal: ['SW'],
    good: ['S', 'W'],
    avoid: ['NE', 'SE'],
    idealText: 'SW (Nairutya) / S / W',
    isActive: () => (parseInt(State.config.floors, 10) || 2) >= 2
  },
  {
    key: 'stairs',
    label: 'Staircase Core',
    icon: 'fa-stairs',
    getLocalPos: (w, d) => ({ x: (w / 2) - 1.15, z: -2.2 }),
    ideal: ['SW', 'S', 'W'],
    good: ['NW', 'SE'],
    avoid: ['NE'],
    idealText: 'SW / S / W',
    isActive: () => true
  }
];

function getVastuDirectionInfo(deg) {
  const norm = ((Math.round(deg || 0) % 360) + 360) % 360;
  if (norm >= 338 || norm < 23)  return { deg: norm, code: 'N',  name: 'North-Facing',      vastu: 'Vastu Ideal',    color: '#4ade80' };
  if (norm >= 23  && norm < 68)  return { deg: norm, code: 'NE', name: 'North-East Facing', vastu: 'Ishanya (Best)', color: '#22c55e' };
  if (norm >= 68  && norm < 113) return { deg: norm, code: 'E',  name: 'East-Facing',       vastu: 'Vastu Ideal',    color: '#4ade80' };
  if (norm >= 113 && norm < 158) return { deg: norm, code: 'SE', name: 'South-East Facing', vastu: 'Agni Corner',    color: '#facc15' };
  if (norm >= 158 && norm < 203) return { deg: norm, code: 'S',  name: 'South-Facing',      vastu: 'Custom Align',   color: '#fb923c' };
  if (norm >= 203 && norm < 248) return { deg: norm, code: 'SW', name: 'South-West Facing', vastu: 'Nairutya',       color: '#fb923c' };
  if (norm >= 248 && norm < 293) return { deg: norm, code: 'W',  name: 'West-Facing',       vastu: 'Vastu Balanced', color: '#38bdf8' };
  return                                { deg: norm, code: 'NW', name: 'North-West Facing', vastu: 'Vayavya',        color: '#38bdf8' };
}

function getVastuZoneFromBearing(bearingDeg) {
  const b = ((bearingDeg % 360) + 360) % 360;
  if (b >= 337.5 || b < 22.5) return 'N';
  if (b < 67.5)  return 'NE';
  if (b < 112.5) return 'E';
  if (b < 157.5) return 'SE';
  if (b < 202.5) return 'S';
  if (b < 247.5) return 'SW';
  if (b < 292.5) return 'W';
  return 'NW';
}

function computeVastuReportForAngle(buildingDeg) {
  const { width, depth } = getHouseDimensionsForPlot();
  const theta = ((180 - buildingDeg) * Math.PI) / 180;
  const cosT = Math.cos(theta);
  const sinT = Math.sin(theta);

  const activeRules = VASTU_ROOM_RULES.filter(r => r.isActive());
  let scoreSum = 0;

  const items = activeRules.map(rule => {
    const { x, z } = rule.getLocalPos(width, depth);
    const wx = x * cosT + z * sinT;
    const wz = -x * sinT + z * cosT;
    const bearing = ((Math.atan2(wx, -wz) * 180) / Math.PI + 360) % 360;
    const zone = getVastuZoneFromBearing(bearing);

    let score = 55;
    let status = 'Moderate';
    let color = '#facc15';
    let bg = 'rgba(250, 204, 21, 0.14)';

    if (rule.ideal.includes(zone)) {
      score = 100;
      status = 'Ideal';
      color = '#4ade80';
      bg = 'rgba(74, 222, 128, 0.16)';
    } else if (rule.good.includes(zone)) {
      score = 78;
      status = 'Good';
      color = '#38bdf8';
      bg = 'rgba(56, 189, 248, 0.16)';
    } else if (rule.avoid.includes(zone)) {
      score = 35;
      status = 'Avoid';
      color = '#f87171';
      bg = 'rgba(248, 113, 113, 0.16)';
    }

    scoreSum += score;
    return {
      key: rule.key,
      label: rule.label,
      icon: rule.icon,
      zone,
      bearing: Math.round(bearing),
      score,
      status,
      color,
      bg,
      idealText: rule.idealText
    };
  });

  const overallScore = items.length > 0 ? Math.round(scoreSum / items.length) : 0;
  let grade = 'Needs Alignment';
  let gradeColor = '#f87171';
  if (overallScore >= 78) {
    grade = 'High Vastu Harmony';
    gradeColor = '#4ade80';
  } else if (overallScore >= 60) {
    grade = 'Balanced Vastu';
    gradeColor = '#facc15';
  }

  return { overallScore, grade, gradeColor, items };
}

function findOptimalVastuBearing() {
  let bestDeg = 0;
  let bestScore = -1;
  for (let d = 0; d < 360; d += 5) {
    const report = computeVastuReportForAngle(d);
    if (report.overallScore > bestScore) {
      bestScore = report.overallScore;
      bestDeg = d;
    }
  }
  return { bestDeg, bestScore };
}

function ensure3DCompassRose() {
  if (!scene || vastuCompass3DGroup) return;

  vastuCompass3DGroup = new THREE.Group();
  vastuCompass3DGroup.name = 'Vastu_Compass_Ring_3D';

  const ringRadius = 15.8;
  const ringGeom = new THREE.RingGeometry(ringRadius - 0.14, ringRadius, 64);
  ringGeom.rotateX(-Math.PI / 2);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x06b6d4,
    transparent: true,
    opacity: 0.42,
    side: THREE.DoubleSide
  });
  const ringMesh = new THREE.Mesh(ringGeom, ringMat);
  ringMesh.position.y = 0.08;
  vastuCompass3DGroup.add(ringMesh);

  const makeCompassMarker = (letter, bgColor, textColor, x, z) => {
    const c = document.createElement('canvas');
    c.width = 96;
    c.height = 96;
    const ctx = c.getContext('2d');
    ctx.beginPath();
    ctx.arc(48, 48, 40, 0, Math.PI * 2);
    ctx.fillStyle = bgColor;
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#38bdf8';
    ctx.stroke();
    ctx.fillStyle = textColor;
    ctx.font = 'bold 44px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(letter, 48, 50);

    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false })
    );
    sprite.scale.set(2.0, 2.0, 1);
    sprite.position.set(x, 0.85, z);
    return sprite;
  };

  vastuCompass3DGroup.add(makeCompassMarker('N', '#dc2626', '#ffffff', 0, -ringRadius - 1.2));
  vastuCompass3DGroup.add(makeCompassMarker('S', '#0f172a', '#cbd5e1', 0, ringRadius + 1.2));
  vastuCompass3DGroup.add(makeCompassMarker('E', '#15803d', '#ffffff', ringRadius + 1.2, 0));
  vastuCompass3DGroup.add(makeCompassMarker('W', '#0f172a', '#38bdf8', -ringRadius - 1.2, 0));

  vastuCompass3DGroup.visible = Boolean(State.vastuPanelOpen);
  scene.add(vastuCompass3DGroup);
}

function syncLeafletFootprintRotation(deg) {
  if (!leafletBuildingOverlay || typeof leafletBuildingOverlay.getElement !== 'function') return;
  const svgEl = leafletBuildingOverlay.getElement();
  if (!svgEl) return;

  const rotatableGroup = svgEl.querySelector('#leaflet-bldg-rotatable');
  if (rotatableGroup) {
    const { plotW, plotD } = getSelectedPlotMeters();
    const shiftSvgX = Math.max(-22, Math.min(22, (State.vastuPlotOffsetX / plotW) * 160));
    const shiftSvgY = Math.max(-22, Math.min(22, (State.vastuPlotOffsetZ / plotD) * 160));
    const svgAngle = ((deg - 180) % 360 + 360) % 360;
    rotatableGroup.setAttribute(
      'transform',
      `translate(${shiftSvgX.toFixed(1)} ${shiftSvgY.toFixed(1)}) rotate(${svgAngle} 100 100)`
    );
  }
}

function applyVastuRotation(targetDeg, animate = false) {
  const normTarget = ((Math.round(targetDeg) % 360) + 360) % 360;

  const commitAngle = (degVal) => {
    State.buildingRotationDeg = ((degVal % 360) + 360) % 360;
    if (houseRoot) {
      houseRoot.rotation.y = ((180 - State.buildingRotationDeg) * Math.PI) / 180;
    }
    ensure3DCompassRose();
    syncLeafletFootprintRotation(State.buildingRotationDeg);
    updateVastuPanelContents(State.buildingRotationDeg);
  };

  if (animate && typeof gsap !== 'undefined') {
    vastuTweenProxy.deg = State.buildingRotationDeg;
    const delta = ((normTarget - vastuTweenProxy.deg + 540) % 360) - 180;
    gsap.killTweensOf(vastuTweenProxy);
    gsap.to(vastuTweenProxy, {
      deg: vastuTweenProxy.deg + delta,
      duration: 0.65,
      ease: 'power2.out',
      onUpdate: () => commitAngle(vastuTweenProxy.deg),
      onComplete: () => commitAngle(normTarget)
    });
  } else {
    commitAngle(normTarget);
  }
}

// Moves & Rotates the 3D House to the Optimal Vastu Orientation + South-West Plot Setback
function applyBestVastuAlignmentToHouse() {
  const { bestDeg, bestScore } = findOptimalVastuBearing();
  const { plotW, plotD } = getSelectedPlotMeters();

  // Vastu Shastra plot placement: shift building slightly SW (-X West, +Z South)
  // leaving wider open positive space in North (-Z) and East (+X) inside the selected plot
  State.vastuPlotOffsetX = -Math.min(plotW * 0.14, 3.2);
  State.vastuPlotOffsetZ = Math.min(plotD * 0.14, 3.2);

  alignHouseToSelectedMapPlot(true);
  applyVastuRotation(bestDeg, true);

  const info = getVastuDirectionInfo(bestDeg);
  const noteEl = document.getElementById('vastu-align-status');
  if (noteEl) {
    noteEl.style.display = 'block';
    noteEl.innerHTML = `<i class="fa-solid fa-circle-check"></i> Aligned to <strong>${info.name} (${bestDeg}°)</strong> + SW Setback (${bestScore}% Score)`;
  }
}

function resetHouseCenterOnPlot() {
  State.vastuPlotOffsetX = 0;
  State.vastuPlotOffsetZ = 0;
  alignHouseToSelectedMapPlot(true);
  syncLeafletFootprintRotation(State.buildingRotationDeg);

  const noteEl = document.getElementById('vastu-align-status');
  if (noteEl) {
    noteEl.style.display = 'block';
    noteEl.innerHTML = `<i class="fa-solid fa-crosshairs"></i> House re-centered inside selected plot`;
  }
}

// Creates the On-Demand Vastu Interface Panel (Hidden until user clicks the "Vastu" button)
function ensureVastuInterfacePanel() {
  const workspace = document.getElementById('workspace-view');
  if (!workspace) return null;

  let panel = document.getElementById('vastu-compliance-panel');
  if (!panel) {
    panel = document.createElement('div');
    panel.id = 'vastu-compliance-panel';
    panel.style.cssText = [
      'position:fixed',
      'top:74px',
      'right:18px',
      'width:308px',
      'max-height:calc(100vh - 165px)',
      'overflow-y:auto',
      'background:rgba(15,23,42,0.95)',
      'border:1px solid rgba(6,182,212,0.65)',
      'border-radius:16px',
      'color:#f8fafc',
      'z-index:1180',
      'backdrop-filter:blur(12px)',
      'box-shadow:0 18px 44px rgba(0,0,0,0.65)',
      'display:none'
    ].join(';');

    panel.innerHTML = `
      <div style="padding:12px 14px;border-bottom:1px solid rgba(51,65,85,0.85);display:flex;justify-content:space-between;align-items:center;">
        <div style="display:flex;align-items:center;gap:8px;">
          <i class="fa-solid fa-compass" style="color:#38bdf8;font-size:15px;"></i>
          <span style="font-size:13.5px;font-weight:800;letter-spacing:0.3px;">Vastu Alignment Studio</span>
        </div>
        <button type="button" id="btn-close-vastu-panel" style="background:rgba(239,68,68,0.18);color:#f87171;border:1px solid rgba(248,113,113,0.45);border-radius:8px;padding:3px 9px;font-size:12px;font-weight:700;cursor:pointer;">✕</button>
      </div>
      <div style="padding:13px 14px;">
        <!-- Best Alignment Primary Action -->
        <div style="display:flex;gap:8px;margin-bottom:12px;">
          <button type="button" id="btn-vastu-best-align" style="flex:1;background:linear-gradient(135deg,#059669,#10b981);color:#fff;border:none;border-radius:10px;padding:9px 10px;font-size:12px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;box-shadow:0 4px 14px rgba(16,185,129,0.35);">
            <i class="fa-solid fa-wand-magic-sparkles"></i> Best Vastu Alignment
          </button>
          <button type="button" id="btn-vastu-center-plot" title="Center house on plot" style="background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:10px;padding:9px 10px;font-size:11px;font-weight:700;cursor:pointer;">
            <i class="fa-solid fa-crosshairs"></i>
          </button>
        </div>
        <div id="vastu-align-status" style="display:none;margin-bottom:10px;padding:7px 10px;border-radius:8px;background:rgba(16,185,129,0.14);border:1px solid rgba(74,222,128,0.45);color:#4ade80;font-size:11px;line-height:1.35;"></div>

        <!-- Compass Direction Controls -->
        <div style="background:rgba(30,41,59,0.65);border:1px solid rgba(51,65,85,0.8);border-radius:12px;padding:10px;margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span style="font-size:11px;color:#94a3b8;font-weight:700;">ROTATE ON SELECTED PLOT</span>
            <span id="vastu-compass-readout" style="font-size:11px;font-weight:800;color:#38bdf8;"></span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:8px;">
            <button type="button" class="vastu-snap-btn" data-deg="0" style="border:none;border-radius:7px;padding:5px 0;font-size:11px;font-weight:700;cursor:pointer;">North</button>
            <button type="button" class="vastu-snap-btn" data-deg="90" style="border:none;border-radius:7px;padding:5px 0;font-size:11px;font-weight:700;cursor:pointer;">East</button>
            <button type="button" class="vastu-snap-btn" data-deg="180" style="border:none;border-radius:7px;padding:5px 0;font-size:11px;font-weight:700;cursor:pointer;">South</button>
            <button type="button" class="vastu-snap-btn" data-deg="270" style="border:none;border-radius:7px;padding:5px 0;font-size:11px;font-weight:700;cursor:pointer;">West</button>
          </div>
          <input id="vastu-compass-slider" type="range" min="0" max="360" step="1" value="${State.buildingRotationDeg}" style="width:100%;accent-color:#06b6d4;cursor:pointer;" />
        </div>

        <!-- Live Score Gauge -->
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:11px;">
          <svg viewBox="0 0 64 64" width="56" height="56" style="flex-shrink:0;">
            <circle cx="32" cy="32" r="26" fill="none" stroke="#1e293b" stroke-width="6"/>
            <circle id="vastu-gauge-arc" cx="32" cy="32" r="26" fill="none" stroke="#4ade80" stroke-width="6"
              stroke-linecap="round" stroke-dasharray="163.36" stroke-dashoffset="163.36"
              transform="rotate(-90 32 32)" style="transition:stroke-dashoffset 0.2s ease, stroke 0.2s ease;"/>
            <text id="vastu-gauge-text" x="32" y="36" font-size="14" font-weight="800" fill="#f8fafc" text-anchor="middle">0%</text>
          </svg>
          <div>
            <div id="vastu-grade-label" style="font-size:13px;font-weight:800;color:#4ade80;">Analyzing...</div>
            <div id="vastu-facing-sub" style="font-size:11px;color:#94a3b8;margin-top:2px;">Live Room Direction Check</div>
          </div>
        </div>

        <!-- Room-by-Room Breakdown -->
        <div id="vastu-rooms-list" style="display:flex;flex-direction:column;gap:6px;"></div>
      </div>
    `;

    workspace.appendChild(panel);

    document.getElementById('btn-close-vastu-panel')?.addEventListener('click', () => {
      toggleVastuInterfacePanel(false);
    });

    document.getElementById('btn-vastu-best-align')?.addEventListener('click', () => {
      applyBestVastuAlignmentToHouse();
    });

    document.getElementById('btn-vastu-center-plot')?.addEventListener('click', () => {
      resetHouseCenterOnPlot();
    });

    document.getElementById('vastu-compass-slider')?.addEventListener('input', (e) => {
      applyVastuRotation(parseInt(e.target.value, 10), false);
    });

    panel.querySelectorAll('.vastu-snap-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        applyVastuRotation(parseInt(e.currentTarget.dataset.deg, 10), true);
      });
    });
  }

  return panel;
}

function toggleVastuInterfacePanel(forceState) {
  const panel = ensureVastuInterfacePanel();
  if (!panel) return;

  State.vastuPanelOpen = typeof forceState === 'boolean' ? forceState : !State.vastuPanelOpen;
  panel.style.display = State.vastuPanelOpen ? 'block' : 'none';

  ensure3DCompassRose();
  if (vastuCompass3DGroup) {
    vastuCompass3DGroup.visible = State.vastuPanelOpen;
  }

  const vastuBtn = document.getElementById('btn-open-vastu-panel');
  if (vastuBtn) {
    vastuBtn.style.background = State.vastuPanelOpen ? '#10b981' : '#7c3aed';
  }

  if (State.vastuPanelOpen) {
    updateVastuPanelContents(State.buildingRotationDeg);
  }
}

function updateVastuPanelContents(deg = State.buildingRotationDeg) {
  const report = computeVastuReportForAngle(deg);
  const info = getVastuDirectionInfo(deg);

  const slider = document.getElementById('vastu-compass-slider');
  if (slider && parseInt(slider.value, 10) !== info.deg) {
    slider.value = info.deg;
  }

  const readout = document.getElementById('vastu-compass-readout');
  if (readout) {
    readout.innerHTML = `<span style="color:${info.color};">${info.code} (${info.deg}°)</span>`;
  }

  document.querySelectorAll('.vastu-snap-btn').forEach(btn => {
    const isMatch = parseInt(btn.dataset.deg, 10) === info.deg;
    btn.style.background = isMatch ? '#06b6d4' : '#0f172a';
    btn.style.color = isMatch ? '#0f172a' : '#e2e8f0';
  });

  const circumference = 2 * Math.PI * 26;
  const dashOffset = circumference * (1 - report.overallScore / 100);
  const arcEl = document.getElementById('vastu-gauge-arc');
  const textEl = document.getElementById('vastu-gauge-text');
  const gradeEl = document.getElementById('vastu-grade-label');
  const subEl = document.getElementById('vastu-facing-sub');
  const listEl = document.getElementById('vastu-rooms-list');

  if (arcEl) {
    arcEl.style.strokeDashoffset = dashOffset.toFixed(2);
    arcEl.style.stroke = report.gradeColor;
  }
  if (textEl) textEl.textContent = `${report.overallScore}%`;
  if (gradeEl) {
    gradeEl.textContent = report.grade;
    gradeEl.style.color = report.gradeColor;
  }
  if (subEl) {
    subEl.textContent = `Front: ${info.name} (${info.deg}°)`;
  }

  if (listEl) {
    listEl.innerHTML = report.items.map(item => `
      <div style="background:rgba(30,41,59,0.72);border:1px solid rgba(51,65,85,0.75);border-radius:10px;padding:7px 9px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <div style="min-width:0;">
          <div style="font-size:11.5px;font-weight:700;color:#f1f5f9;">
            <i class="fa-solid ${item.icon}" style="color:#38bdf8;width:14px;"></i> ${item.label}
          </div>
          <div style="font-size:10px;color:#94a3b8;margin-top:2px;">
            Now: <strong style="color:#e2e8f0;">${item.zone} (${item.bearing}°)</strong> • Ideal: ${item.idealText}
          </div>
        </div>
        <span style="flex-shrink:0;font-size:10px;font-weight:800;color:${item.color};background:${item.bg};border:1px solid ${item.color};border-radius:999px;padding:2px 7px;">
          ${item.status}
        </span>
      </div>
    `).join('');
  }

  const badge = document.getElementById('pinned-vastu-badge');
  if (badge) {
    badge.style.color = info.color;
    badge.innerHTML = `<i class="fa-solid fa-compass"></i> ${info.name} (${info.deg}°)`;
  }
}

// Adds a single clean "Vastu" button + "Ground View" street preview button to the 3D HUD bar
function injectVastuCompassHUD() {
  const hudBar = document.querySelector('.camera-hud-bar');
  if (!hudBar || document.getElementById('btn-open-vastu-panel')) return;

  const btnGroup = document.createElement('div');
  btnGroup.id = 'hud-vastu-btn-wrap';
  btnGroup.className = 'camera-angle-presets';
  btnGroup.style.cssText = 'display:flex;align-items:center;gap:6px;';

  btnGroup.innerHTML = `
    <button type="button" id="btn-open-vastu-panel" class="angle-btn" style="background:#7c3aed;color:#fff;font-weight:700;">
      <i class="fa-solid fa-compass"></i> Vastu
    </button>
    <button type="button" id="btn-ground-street-view" class="angle-btn" style="background:#0f766e;color:#fff;font-weight:700;" title="Preview building from real-world ground/street eye level">
      <i class="fa-solid fa-street-view"></i> Ground View
    </button>
  `;

  hudBar.appendChild(btnGroup);

  document.getElementById('btn-open-vastu-panel')?.addEventListener('click', () => {
    toggleVastuInterfacePanel();
  });

  // Ground-Level Real-World Site Preview Camera (lets users visually see their house on the live location before building)
  document.getElementById('btn-ground-street-view')?.addEventListener('click', () => {
    if (!camera || !controls) return;
    State.autoRotate = false;
    const labelAuto = document.getElementById('label-auto-orbit');
    if (labelAuto) labelAuto.textContent = 'Auto 360°: OFF';

    const { plotD } = getSelectedPlotMeters();
    const rotRad = ((180 - State.buildingRotationDeg) * Math.PI) / 180;
    const dist = Math.max(plotD * 0.85, 22);
    const camX = (houseRoot ? houseRoot.position.x : 0) + Math.sin(rotRad) * dist;
    const camZ = (houseRoot ? houseRoot.position.z : 0) + Math.cos(rotRad) * dist;
    const lookY = Math.min((State.config.floors || 2) * 1.9, 5.5);

    gsap.to(camera.position, {
      x: camX,
      y: 2.3, // Real human eye-level street ground view
      z: camZ,
      duration: 1.3,
      ease: 'power2.inOut',
      onUpdate: () => {
        controls.target.set(
          houseRoot ? houseRoot.position.x : 0,
          lookY,
          houseRoot ? houseRoot.position.z : 0
        );
      }
    });
  });

  ensureVastuInterfacePanel();
}

// ==========================================================================
// 13. SINGLE CLEAN APP INITIALIZER & MAP FULLSCREEN CLEANUP OBSERVER
// ==========================================================================
function bootBuildSphereApp() {
  if (window._buildSphereBooted) return;
  window._buildSphereBooted = true;

  if (typeof setupLoginAndRoutingEvents === 'function') setupLoginAndRoutingEvents();
  if (typeof setupCivilInteractions === 'function') setupCivilInteractions();
  if (typeof setupElectricalInteractions === 'function') setupElectricalInteractions();
  if (typeof setupHUD === 'function') setupHUD();

  // Watch #map-wrapper class changes so Google Map fullscreen never shows Vastu/Floors/BHK/Bath overlays
  const mapEl = document.getElementById('map-wrapper');
  if (mapEl && typeof MutationObserver !== 'undefined') {
    const observer = new MutationObserver(() => syncMapVs3DOverlayVisibility());
    observer.observe(mapEl, { attributes: true, attributeFilter: ['class'] });
  }
  syncMapVs3DOverlayVisibility();
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', bootBuildSphereApp);
} else {
  bootBuildSphereApp();
}
// ==========================================================================
// 14. TIME-OF-DAY SUNLIGHT, SHADOW PATH & NIGHT LIGHTING STUDIO
// Paste at the very bottom of app.js — zero deletions required
// ==========================================================================
State.sunTimeHours = 10.5; // Default 10:30 AM
State.sunPanelOpen = false;
State.sunCyclePlaying = false;

let sunCycleRafId = null;
let sunCycleLastTs = 0;
let sunVisualOrb = null;

function formatSunClock(hoursFloat) {
  const totalMins = Math.round(hoursFloat * 60);
  const h24 = Math.floor(totalMins / 60) % 24;
  const mins = totalMins % 60;
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(mins).padStart(2, '0')} ${period}`;
}

function getSunPhaseMeta(hoursFloat) {
  if (hoursFloat < 6.0)  return { label: 'Pre-Dawn',      icon: 'fa-moon',      color: '#818cf8' };
  if (hoursFloat < 8.5)  return { label: 'Morning Sun',   icon: 'fa-sun',       color: '#fb923c' };
  if (hoursFloat < 11.5) return { label: 'Late Morning',  icon: 'fa-sun',       color: '#facc15' };
  if (hoursFloat < 14.5) return { label: 'Midday Noon',   icon: 'fa-sun',       color: '#fef08a' };
  if (hoursFloat < 16.8) return { label: 'Afternoon',     icon: 'fa-sun',       color: '#fbbf24' };
  if (hoursFloat < 18.6) return { label: 'Golden Hour',   icon: 'fa-cloud-sun', color: '#f97316' };
  if (hoursFloat < 19.6) return { label: 'Dusk Twilight', icon: 'fa-moon',      color: '#a78bfa' };
  return                        { label: 'Night Lights',  icon: 'fa-moon',      color: '#60a5fa' };
}

function lerpHexColor(hexA, hexB, t) {
  const cA = new THREE.Color(hexA);
  const cB = new THREE.Color(hexB);
  return cA.lerp(cB, Math.max(0, Math.min(1, t)));
}

function ensureSunShadowFrustumAndOrb() {
  if (!scene) return { sunLight: null, hemiLight: null };

  const sunLight = scene.children.find(o => o.isDirectionalLight) || null;
  const hemiLight = scene.children.find(o => o.isHemisphereLight) || null;

  if (sunLight && !sunLight.userData._frustumConfigured) {
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 180;
    sunLight.shadow.camera.left = -42;
    sunLight.shadow.camera.right = 42;
    sunLight.shadow.camera.top = 42;
    sunLight.shadow.camera.bottom = -42;
    sunLight.shadow.bias = -0.0004;
    sunLight.shadow.camera.updateProjectionMatrix();
    sunLight.userData._frustumConfigured = true;
  }

  if (!sunVisualOrb) {
    sunVisualOrb = new THREE.Mesh(
      new THREE.SphereGeometry(2.2, 20, 20),
      new THREE.MeshBasicMaterial({ color: 0xfff3c4 })
    );
    sunVisualOrb.name = 'Dynamic_Sun_Orb';
    scene.add(sunVisualOrb);
  }

  return { sunLight, hemiLight };
}

// Compute realistic solar arc for the selected latitude (East +X -> South +Z -> West -X)
function applyTimeOfDayLighting(hoursFloat) {
  State.sunTimeHours = Math.max(5.0, Math.min(22.0, Number(hoursFloat) || 10.5));
  const h = State.sunTimeHours;

  if (scene) {
    const { sunLight, hemiLight } = ensureSunShadowFrustumAndOrb();

    // Sunrise at 6:00 AM, Solar Noon at 12:15 PM, Sunset at 6:30 PM
    const dayProgress = (h - 6.0) / 12.5;
    const isDaytime = dayProgress > 0 && dayProgress < 1;

    const latDeg = (State.selectedLocation && typeof State.selectedLocation.lat === 'number')
      ? State.selectedLocation.lat
      : 17.33;
    const southTiltRad = (Math.min(Math.max(latDeg, 8), 35) * Math.PI) / 180;
    const arcRadius = 72;

    let sunX = 0;
    let sunY = 38;
    let sunZ = 18;
    let altitudeDeg = 0;

    if (isDaytime) {
      const angle = dayProgress * Math.PI;
      sunX = Math.cos(angle) * arcRadius; // +X East in morning, -X West in evening
      const rawY = Math.sin(angle) * arcRadius;
      sunY = Math.max(rawY * Math.cos(southTiltRad), 3.5);
      sunZ = rawY * Math.sin(southTiltRad) + 8; // Realistic southern solar arc for India
      altitudeDeg = Math.round((Math.atan2(sunY, Math.hypot(sunX, sunZ)) * 180) / Math.PI);
    } else {
      sunX = -32;
      sunY = 46;
      sunZ = -24;
      altitudeDeg = 0;
    }

    let skyColor;
    let fogColor;
    let sunColor;
    let sunIntensity;
    let hemiIntensity;
    let nightFactor = 0;

    if (h < 6.0) {
      const t = (h - 5.0) / 1.0;
      skyColor = lerpHexColor(0x0b1224, 0x3b4d7a, t);
      fogColor = lerpHexColor(0x0b1224, 0x4c5d87, t);
      sunColor = lerpHexColor(0x6488ea, 0xffa066, t);
      sunIntensity = 0.25 + t * 0.4;
      hemiIntensity = 0.30 + t * 0.25;
      nightFactor = 1.0 - t * 0.5;
    } else if (h < 8.5) {
      const t = (h - 6.0) / 2.5;
      skyColor = lerpHexColor(0xf6a97a, 0x7bb3e6, t);
      fogColor = lerpHexColor(0xf7c59f, 0xb8d9f7, t);
      sunColor = lerpHexColor(0xff9b54, 0xfff1d6, t);
      sunIntensity = 0.75 + t * 0.7;
      hemiIntensity = 0.55 + t * 0.35;
      nightFactor = Math.max(0, 0.5 - t * 0.5);
    } else if (h < 16.0) {
      const noonProx = 1 - Math.abs(h - 12.25) / 3.75;
      skyColor = lerpHexColor(0x74afe6, 0x5ea6eb, noonProx);
      fogColor = lerpHexColor(0xb8d9f7, 0xcbe4fa, noonProx);
      sunColor = lerpHexColor(0xfff1d6, 0xffffff, noonProx);
      sunIntensity = 1.45 + noonProx * 0.25;
      hemiIntensity = 0.90 + noonProx * 0.15;
      nightFactor = 0;
    } else if (h < 18.6) {
      const t = (h - 16.0) / 2.6;
      skyColor = lerpHexColor(0x74afe6, 0xd96b43, t);
      fogColor = lerpHexColor(0xb8d9f7, 0xe88b5a, t);
      sunColor = lerpHexColor(0xfff1d6, 0xff7b3b, t);
      sunIntensity = 1.45 - t * 0.75;
      hemiIntensity = 0.88 - t * 0.38;
      nightFactor = t * 0.65;
    } else if (h < 19.6) {
      const t = (h - 18.6) / 1.0;
      skyColor = lerpHexColor(0xd96b43, 0x0b132b, t);
      fogColor = lerpHexColor(0xe88b5a, 0x0f172a, t);
      sunColor = lerpHexColor(0xff7b3b, 0x7aa2f7, t);
      sunIntensity = 0.70 - t * 0.42;
      hemiIntensity = 0.50 - t * 0.22;
      nightFactor = 0.65 + t * 0.35;
    } else {
      skyColor = new THREE.Color(0x090f1f);
      fogColor = new THREE.Color(0x0d1528);
      sunColor = new THREE.Color(0x7aa2f7);
      sunIntensity = 0.28;
      hemiIntensity = 0.28;
      nightFactor = 1.0;
    }

    scene.background = skyColor;
    if (scene.fog) scene.fog.color.copy(fogColor);

    if (sunLight) {
      sunLight.position.set(sunX, sunY, sunZ);
      sunLight.color.copy(sunColor);
      sunLight.intensity = sunIntensity;
    }

    if (hemiLight) {
      hemiLight.intensity = hemiIntensity;
      hemiLight.color.copy(isDaytime ? new THREE.Color(0xfff7ed) : new THREE.Color(0x3b4f7a));
    }

    if (renderer) {
      renderer.toneMappingExposure = 1.25 - nightFactor * 0.22;
    }

    if (sunVisualOrb) {
      sunVisualOrb.visible = isDaytime;
      sunVisualOrb.position.set(sunX * 1.15, sunY * 1.15, sunZ * 1.15);
      sunVisualOrb.material.color.copy(sunColor);
    }

    // Brighten architectural LED cornices & warm wall sconces automatically at dusk/night
    if (M && M.ledWarmGold) {
      M.ledWarmGold.emissiveIntensity = 0.9 + nightFactor * 2.4;
    }
    if (houseRoot) {
      houseRoot.traverse(obj => {
        if (obj.isPointLight) {
          obj.intensity = 1.0 + nightFactor * 2.2;
        }
      });
    }

    // Modulate shadow opacity on live satellite terrain for realistic day vs dusk shadows
    if (satelliteGroundGroup) {
      satelliteGroundGroup.traverse(obj => {
        if (obj.isMesh && obj.material && obj.material.isShadowMaterial) {
          obj.material.opacity = isDaytime ? (0.42 - Math.abs(dayProgress - 0.5) * 0.14) : 0.15;
        }
      });
    }

    const altEl = document.getElementById('sun-altitude-readout');
    if (altEl) {
      const sideText = !isDaytime
        ? 'Moonlight Mode'
        : (dayProgress < 0.45 ? 'East Sky (Morning)' : (dayProgress > 0.55 ? 'West Sky (Evening)' : 'Overhead Zenith'));
      altEl.textContent = `${sideText} • Elev ${altitudeDeg}°`;
    }
  }

  updateSunPanelUI(h);
}

function updateSunPanelUI(hoursFloat) {
  const meta = getSunPhaseMeta(hoursFloat);
  const clockStr = formatSunClock(hoursFloat);

  const slider = document.getElementById('sun-time-slider');
  if (slider && Math.abs(parseFloat(slider.value) - hoursFloat) > 0.01) {
    slider.value = hoursFloat.toFixed(2);
  }

  const timeEl = document.getElementById('sun-clock-readout');
  if (timeEl) {
    timeEl.innerHTML = `<i class="fa-solid ${meta.icon}" style="color:${meta.color};"></i> <span style="color:#f8fafc;">${clockStr}</span> <span style="color:${meta.color};font-size:11px;">(${meta.label})</span>`;
  }

  document.querySelectorAll('.sun-preset-btn').forEach(btn => {
    const targetH = parseFloat(btn.dataset.hour);
    const active = Math.abs(targetH - hoursFloat) < 0.35;
    btn.style.background = active ? '#f59e0b' : '#0f172a';
    btn.style.color = active ? '#0f172a' : '#e2e8f0';
  });
}

function stopSunCyclePlayback() {
  State.sunCyclePlaying = false;
  if (sunCycleRafId) {
    cancelAnimationFrame(sunCycleRafId);
    sunCycleRafId = null;
  }
  const playBtn = document.getElementById('btn-sun-cycle-play');
  if (playBtn) {
    playBtn.innerHTML = '<i class="fa-solid fa-play"></i> Play Day Cycle';
    playBtn.style.background = 'linear-gradient(135deg,#d97706,#f59e0b)';
  }
}

function toggleSunCyclePlayback() {
  if (State.sunCyclePlaying) {
    stopSunCyclePlayback();
    return;
  }
  State.sunCyclePlaying = true;
  sunCycleLastTs = performance.now();

  const playBtn = document.getElementById('btn-sun-cycle-play');
  if (playBtn) {
    playBtn.innerHTML = '<i class="fa-solid fa-pause"></i> Pause Sun Cycle';
    playBtn.style.background = '#ef4444';
  }

  const stepCycle = (now) => {
    if (!State.sunCyclePlaying) return;
    const dtSec = Math.min((now - sunCycleLastTs) / 1000, 0.1);
    sunCycleLastTs = now;

    let nextH = State.sunTimeHours + dtSec * 1.4;
    if (nextH > 21.5) nextH = 5.5;
    applyTimeOfDayLighting(nextH);
    sunCycleRafId = requestAnimationFrame(stepCycle);
  };
  sunCycleRafId = requestAnimationFrame(stepCycle);
}

function ensureSunLightingPanel() {
  const workspace = document.getElementById('workspace-view');
  if (!workspace) return null;

  let panel = document.getElementById('sun-lighting-panel');
  if (!panel) {
    panel = document.createElement('div');
    panel.id = 'sun-lighting-panel';
    panel.style.cssText = [
      'position:fixed',
      'top:74px',
      'left:18px',
      'width:300px',
      'background:rgba(15,23,42,0.94)',
      'border:1px solid rgba(245,158,11,0.65)',
      'border-radius:16px',
      'color:#f8fafc',
      'z-index:1180',
      'backdrop-filter:blur(12px)',
      'box-shadow:0 18px 44px rgba(0,0,0,0.65)',
      'display:none'
    ].join(';');

    panel.innerHTML = `
      <div style="padding:11px 14px;border-bottom:1px solid rgba(51,65,85,0.85);display:flex;justify-content:space-between;align-items:center;">
        <div style="display:flex;align-items:center;gap:8px;">
          <i class="fa-solid fa-sun" style="color:#f59e0b;font-size:15px;"></i>
          <span style="font-size:13.5px;font-weight:800;letter-spacing:0.3px;">Sunlight & Shadow Studio</span>
        </div>
        <button type="button" id="btn-close-sun-panel" style="background:rgba(239,68,68,0.18);color:#f87171;border:1px solid rgba(248,113,113,0.45);border-radius:8px;padding:3px 9px;font-size:12px;font-weight:700;cursor:pointer;">✕</button>
      </div>
      <div style="padding:13px 14px;">
        <div id="sun-clock-readout" style="font-size:15px;font-weight:800;margin-bottom:3px;">10:30 AM</div>
        <div id="sun-altitude-readout" style="font-size:11px;color:#94a3b8;margin-bottom:11px;">East Sky (Morning) • Elev 52°</div>

        <input id="sun-time-slider" type="range" min="5" max="21.5" step="0.1" value="${State.sunTimeHours}"
          style="width:100%;accent-color:#f59e0b;cursor:pointer;margin-bottom:6px;" />
        <div style="display:flex;justify-content:space-between;font-size:10px;color:#64748b;margin-bottom:12px;">
          <span>5 AM</span><span>9 AM</span><span>12 PM</span><span>5 PM</span><span>9 PM</span>
        </div>

        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:11px;">
          <button type="button" class="sun-preset-btn" data-hour="7.0" style="border:1px solid #334155;border-radius:7px;padding:6px 2px;font-size:10.5px;font-weight:700;cursor:pointer;">Morning</button>
          <button type="button" class="sun-preset-btn" data-hour="12.25" style="border:1px solid #334155;border-radius:7px;padding:6px 2px;font-size:10.5px;font-weight:700;cursor:pointer;">Noon</button>
          <button type="button" class="sun-preset-btn" data-hour="17.5" style="border:1px solid #334155;border-radius:7px;padding:6px 2px;font-size:10.5px;font-weight:700;cursor:pointer;">Evening</button>
          <button type="button" class="sun-preset-btn" data-hour="20.5" style="border:1px solid #334155;border-radius:7px;padding:6px 2px;font-size:10.5px;font-weight:700;cursor:pointer;">Night</button>
        </div>

        <button type="button" id="btn-sun-cycle-play" style="width:100%;background:linear-gradient(135deg,#d97706,#f59e0b);color:#0f172a;border:none;border-radius:10px;padding:8px 10px;font-size:12px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;">
          <i class="fa-solid fa-play"></i> Play Day Cycle
        </button>
      </div>
    `;

    workspace.appendChild(panel);

    document.getElementById('btn-close-sun-panel')?.addEventListener('click', () => {
      toggleSunLightingPanel(false);
    });

    document.getElementById('sun-time-slider')?.addEventListener('input', (e) => {
      stopSunCyclePlayback();
      applyTimeOfDayLighting(parseFloat(e.target.value));
    });

    panel.querySelectorAll('.sun-preset-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        stopSunCyclePlayback();
        applyTimeOfDayLighting(parseFloat(e.currentTarget.dataset.hour));
      });
    });

    document.getElementById('btn-sun-cycle-play')?.addEventListener('click', toggleSunCyclePlayback);
  }

  return panel;
}

function toggleSunLightingPanel(forceState) {
  const panel = ensureSunLightingPanel();
  if (!panel) return;

  State.sunPanelOpen = typeof forceState === 'boolean' ? forceState : !State.sunPanelOpen;
  panel.style.display = State.sunPanelOpen ? 'block' : 'none';

  const sunBtn = document.getElementById('btn-open-sun-panel');
  if (sunBtn) {
    sunBtn.style.background = State.sunPanelOpen ? '#f59e0b' : '#b45309';
    sunBtn.style.color = State.sunPanelOpen ? '#0f172a' : '#ffffff';
  }

  if (State.sunPanelOpen) {
    applyTimeOfDayLighting(State.sunTimeHours);
  } else {
    stopSunCyclePlayback();
  }
}

function injectSunLightingHUDButton() {
  const wrap = document.getElementById('hud-vastu-btn-wrap') || document.querySelector('.camera-hud-bar');
  if (!wrap || document.getElementById('btn-open-sun-panel')) return;

  const sunBtn = document.createElement('button');
  sunBtn.type = 'button';
  sunBtn.id = 'btn-open-sun-panel';
  sunBtn.className = 'angle-btn';
  sunBtn.style.cssText = 'background:#b45309;color:#ffffff;font-weight:700;';
  sunBtn.title = 'Preview morning, noon, evening & night sunlight and shadows';
  sunBtn.innerHTML = '<i class="fa-solid fa-sun"></i> Sun & Light';

  sunBtn.addEventListener('click', () => toggleSunLightingPanel());
  wrap.appendChild(sunBtn);
  ensureSunLightingPanel();
}

// Keep Sun Panel hidden when Google Map is fullscreen & reapply lighting on house rebuild
(function wireSunLightingStudio() {
  const prevSyncVisibility = window.syncMapVs3DOverlayVisibility;
  if (typeof prevSyncVisibility === 'function') {
    window.syncMapVs3DOverlayVisibility = function () {
      prevSyncVisibility();
      const mapEl = document.getElementById('map-wrapper');
      const isMapFullscreen = Boolean(mapEl && mapEl.classList.contains('map-state-fullscreen'));
      const sunPanel = document.getElementById('sun-lighting-panel');
      if (sunPanel) {
        sunPanel.style.display = isMapFullscreen ? 'none' : (State.sunPanelOpen ? 'block' : 'none');
      }
      if (isMapFullscreen) stopSunCyclePlayback();
    };
  }

  const prevConstruct = window.constructSeamlessHouse;
  if (typeof prevConstruct === 'function') {
    window.constructSeamlessHouse = function (index) {
      prevConstruct(index);
      applyTimeOfDayLighting(State.sunTimeHours);
    };
  }

  const bootSun = () => {
    injectSunLightingHUDButton();
    setTimeout(injectSunLightingHUDButton, 450);
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootSun);
  } else {
    bootSun();
  }
})();
// ==========================================================================
// 15. HIGH-RES 3D SITE SNAPSHOT EXPORT (PNG WITH PLOT COORDS & DESIGN SPECS)
// Paste at the very bottom of app.js — zero deletions required
// ==========================================================================
function showSnapshotToast(message, isError = false) {
  let toast = document.getElementById('snapshot-export-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'snapshot-export-toast';
    toast.style.cssText = [
      'position:fixed',
      'bottom:86px',
      'left:50%',
      'transform:translateX(-50%)',
      'padding:10px 18px',
      'border-radius:999px',
      'font-size:12.5px',
      'font-weight:700',
      'z-index:1300',
      'pointer-events:none',
      'backdrop-filter:blur(10px)',
      'box-shadow:0 10px 28px rgba(0,0,0,0.55)',
      'transition:opacity 0.25s ease'
    ].join(';');
    document.body.appendChild(toast);
  }

  toast.style.background = isError ? 'rgba(127,29,29,0.94)' : 'rgba(15,23,42,0.94)';
  toast.style.border = isError ? '1px solid #f87171' : '1px solid #10b981';
  toast.style.color = isError ? '#fecaca' : '#4ade80';
  toast.innerHTML = `<i class="fa-solid ${isError ? 'fa-triangle-exclamation' : 'fa-camera'}"></i> ${message}`;
  toast.style.opacity = '1';

  clearTimeout(window._snapshotToastTimer);
  window._snapshotToastTimer = setTimeout(() => {
    toast.style.opacity = '0';
  }, 3200);
}

function triggerCameraShutterFlash() {
  const workspace = document.getElementById('workspace-view');
  if (!workspace) return;
  const flash = document.createElement('div');
  flash.style.cssText = 'position:fixed;inset:0;background:#ffffff;opacity:0.55;pointer-events:none;z-index:1290;transition:opacity 0.35s ease;';
  workspace.appendChild(flash);
  requestAnimationFrame(() => {
    flash.style.opacity = '0';
    setTimeout(() => flash.remove(), 380);
  });
}

function formatReadableSpecMeta() {
  const cfg = State.config || {};
  const floors = cfg.floors || 2;
  const bhk = cfg.bhk || 3;
  const modelNum = (State.currentHouseIndex || 0) + 1;

  const bathMap = {
    'all-attached': 'All Attached Baths',
    'master-attached': 'Master Attached Bath',
    'common-only': 'Common Bathrooms'
  };
  const parkMap = {
    single: '1-Car Side Carport',
    double: '2-Car Side Carport',
    dual: '2-Car Side Carport',
    none: 'No Carport (Garden)'
  };
  const themeMap = {
    'modern-white-teak': 'Modern White & Teak',
    'obsidian-gold': 'Obsidian & Warm Gold',
    'travertine-glass': 'Travertine & Glass',
    'champagne-minimal': 'Champagne & Bronze'
  };
  const terraceMap = {
    'pergola-lounge': 'Teak Sky Pergola',
    'infinity-deck': 'Rooftop Plunge Pool',
    'solar-canopy': 'Solar Panel Pavilion'
  };

  const lat = Number(State.selectedLocation?.lat || 17.3297);
  const lng = Number(State.selectedLocation?.lng || 76.8343);
  const latDir = lat >= 0 ? 'N' : 'S';
  const lngDir = lng >= 0 ? 'E' : 'W';
  const coordsStr = `${Math.abs(lat).toFixed(5)}° ${latDir}, ${Math.abs(lng).toFixed(5)}° ${lngDir}`;

  const plotDims = typeof getSelectedPlotMeters === 'function'
    ? getSelectedPlotMeters()
    : { plotW: 26, plotD: 24 };

  const vastuInfo = typeof getVastuDirectionInfo === 'function'
    ? getVastuDirectionInfo(State.buildingRotationDeg || 180)
    : { name: 'South-Facing', code: 'S', deg: 180, color: '#38bdf8' };

  const vastuReport = typeof computeVastuReportForAngle === 'function'
    ? computeVastuReportForAngle(State.buildingRotationDeg || 180)
    : { overallScore: 0, grade: 'N/A', gradeColor: '#38bdf8' };

  const sunClock = typeof formatSunClock === 'function'
    ? formatSunClock(State.sunTimeHours || 10.5)
    : '10:30 AM';
  const sunMeta = typeof getSunPhaseMeta === 'function'
    ? getSunPhaseMeta(State.sunTimeHours || 10.5)
    : { label: 'Daylight', color: '#facc15' };

  return {
    title: `LUXURY VILLA #${modelNum} — ${floors} FLOORS • ${bhk} BHK`,
    locationName: (State.selectedLocation?.name || 'Selected Site Location').slice(0, 62),
    coordsStr,
    plotSizeStr: `${Math.round(plotDims.plotW)}m × ${Math.round(plotDims.plotD)}m (${Math.round(plotDims.plotW * plotDims.plotD)} m²)`,
    bathStr: bathMap[cfg.bathType] || 'All Attached Baths',
    parkStr: parkMap[cfg.parking] || '1-Car Side Carport',
    pujaStr: cfg.includePuja === 'no' ? 'Extended Dining' : 'Puja / Temple Room',
    themeStr: themeMap[cfg.facadeTheme] || 'Modern White & Teak',
    terraceStr: terraceMap[cfg.terraceFeature] || 'Teak Sky Pergola',
    viewMode: (State.activeInspectionMode || 'exterior').toUpperCase(),
    vastuInfo,
    vastuReport,
    sunClock,
    sunMeta,
    floors,
    bhk,
    modelNum
  };
}

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function captureAndExport3DSnapshot() {
  if (!renderer || !scene || !camera) {
    showSnapshotToast('Generate or open the 3D house view first!', true);
    return;
  }

  const prevPixelRatio = renderer.getPixelRatio();
  try {
    // Render synchronously at 2x pixel ratio right before readback (prevents blank WebGL frames)
    const exportPixelRatio = Math.min(Math.max(window.devicePixelRatio || 1, 2), 2.5);
    renderer.setPixelRatio(exportPixelRatio);
    renderer.render(scene, camera);

    const glCanvas = renderer.domElement;
    const renderW = glCanvas.width;
    const renderH = glCanvas.height;

    const outW = Math.max(renderW, 1920);
    const sceneDrawH = Math.round(outW * (renderH / renderW));
    const footerH = Math.round(outW * 0.115);
    const outH = sceneDrawH + footerH;

    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = outW;
    exportCanvas.height = outH;
    const ctx = exportCanvas.getContext('2d');

    // 1. Copy the freshly rendered 3D house on live satellite terrain
    ctx.drawImage(glCanvas, 0, 0, outW, sceneDrawH);

    // Restore live viewport pixel ratio immediately
    renderer.setPixelRatio(prevPixelRatio);
    renderer.render(scene, camera);

    const meta = formatReadableSpecMeta();
    const s = outW / 1920;

    // 2. Top-Left Studio Watermark Pill
    ctx.save();
    drawRoundedRectPath(ctx, 28 * s, 24 * s, 455 * s, 46 * s, 12 * s);
    ctx.fillStyle = 'rgba(11, 18, 32, 0.82)';
    ctx.fill();
    ctx.lineWidth = 2 * s;
    ctx.strokeStyle = 'rgba(6, 182, 212, 0.75)';
    ctx.stroke();

    ctx.fillStyle = '#38bdf8';
    ctx.font = `800 ${17 * s}px sans-serif`;
    ctx.fillText('BUILDSPHERE 3D', 46 * s, 53 * s);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = `600 ${14 * s}px sans-serif`;
    ctx.fillText(`•  LIVE SATELLITE SITE SNAPSHOT (${meta.viewMode})`, 205 * s, 52 * s);
    ctx.restore();

    // 3. Top-Right Sun & Orientation Pill
    ctx.save();
    const pillW = 390 * s;
    const pillX = outW - pillW - 28 * s;
    drawRoundedRectPath(ctx, pillX, 24 * s, pillW, 46 * s, 12 * s);
    ctx.fillStyle = 'rgba(11, 18, 32, 0.82)';
    ctx.fill();
    ctx.lineWidth = 2 * s;
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.75)';
    ctx.stroke();

    ctx.fillStyle = meta.sunMeta.color;
    ctx.font = `700 ${14 * s}px sans-serif`;
    ctx.fillText(`☀ ${meta.sunClock} (${meta.sunMeta.label})`, pillX + 18 * s, 52 * s);
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(`|  ${meta.vastuInfo.code} ${meta.vastuInfo.deg}°`, pillX + 265 * s, 52 * s);
    ctx.restore();

    // 4. Bottom Architectural Title Block Footer
    const fy = sceneDrawH;
    const grad = ctx.createLinearGradient(0, fy, outW, outH);
    grad.addColorStop(0, '#090f1d');
    grad.addColorStop(1, '#111c33');
    ctx.fillStyle = grad;
    ctx.fillRect(0, fy, outW, footerH);

    ctx.fillStyle = '#06b6d4';
    ctx.fillRect(0, fy, outW, 4 * s);

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1.5 * s;
    [680 * s, 1410 * s].forEach(divX => {
      ctx.beginPath();
      ctx.moveTo(divX, fy + 22 * s);
      ctx.lineTo(divX, outH - 22 * s);
      ctx.stroke();
    });

    // Column 1: Project Title, Site Location, GPS Coordinates & Plot Area
    const padX = 34 * s;
    ctx.fillStyle = '#38bdf8';
    ctx.font = `800 ${24 * s}px sans-serif`;
    ctx.fillText(meta.title, padX, fy + 48 * s);

    ctx.fillStyle = '#f1f5f9';
    ctx.font = `600 ${16 * s}px sans-serif`;
    ctx.fillText(`Site: ${meta.locationName}`, padX, fy + 84 * s);

    ctx.fillStyle = '#94a3b8';
    ctx.font = `600 ${15 * s}px monospace`;
    ctx.fillText(`GPS: ${meta.coordsStr}`, padX, fy + 118 * s);

    ctx.fillStyle = '#4ade80';
    ctx.font = `700 ${15 * s}px sans-serif`;
    ctx.fillText(`Selected Plot Area: ${meta.plotSizeStr}`, padX, fy + 150 * s);

    // Column 2: Architectural & Interior Specifications
    const col2X = 710 * s;
    ctx.fillStyle = '#94a3b8';
    ctx.font = `800 ${13 * s}px sans-serif`;
    ctx.fillText('ARCHITECTURAL & INTERIOR SPECIFICATIONS', col2X, fy + 40 * s);

    const specLines = [
      `Bathrooms: ${meta.bathStr}   |   Car Parking: ${meta.parkStr}`,
      `Ground Feature: ${meta.pujaStr}   |   Rooftop: ${meta.terraceStr}`,
      `Facade Theme: ${meta.themeStr}   |   Facing: ${meta.vastuInfo.name} (${meta.vastuInfo.deg}°)`
    ];
    ctx.fillStyle = '#e2e8f0';
    ctx.font = `600 ${15.5 * s}px sans-serif`;
    specLines.forEach((line, i) => {
      ctx.fillText(line, col2X, fy + (76 + i * 34) * s);
    });

    // Column 3: Vastu Compliance Badge, BOQ Counts & Timestamp
    const col3X = 1440 * s;
    drawRoundedRectPath(ctx, col3X, fy + 28 * s, 444 * s, 72 * s, 12 * s);
    ctx.fillStyle = 'rgba(30, 41, 59, 0.85)';
    ctx.fill();
    ctx.strokeStyle = meta.vastuReport.gradeColor;
    ctx.lineWidth = 2 * s;
    ctx.stroke();

    ctx.fillStyle = meta.vastuReport.gradeColor;
    ctx.font = `800 ${28 * s}px sans-serif`;
    ctx.fillText(`${meta.vastuReport.overallScore}%`, col3X + 20 * s, fy + 74 * s);

    ctx.fillStyle = '#f8fafc';
    ctx.font = `800 ${16 * s}px sans-serif`;
    ctx.fillText(meta.vastuReport.grade, col3X + 106 * s, fy + 58 * s);
    ctx.fillStyle = '#94a3b8';
    ctx.font = `600 ${13 * s}px sans-serif`;
    ctx.fillText('Live Vastu Orientation Score', col3X + 106 * s, fy + 82 * s);

    const civilCount = State.selectedCivilIds ? State.selectedCivilIds.size : 0;
    const elecCount = State.selectedApplianceIds ? State.selectedApplianceIds.size : 0;
    const dateStamp = new Date().toLocaleString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });

    ctx.fillStyle = '#cbd5e1';
    ctx.font = `600 ${13.5 * s}px sans-serif`;
    ctx.fillText(`BOQ Plan: ${civilCount} Civil + ${elecCount} Electrical Items`, col3X, fy + 130 * s);
    ctx.fillStyle = '#64748b';
    ctx.font = `600 ${12.5 * s}px monospace`;
    ctx.fillText(`Exported: ${dateStamp}`, col3X, fy + 158 * s);

    // 5. Download PNG Automatically
    const dataUrl = exportCanvas.toDataURL('image/png', 1.0);
    const safeDate = new Date().toISOString().slice(0, 10);
    const fileName = `BuildSphere3D_Model${meta.modelNum}_${meta.floors}F_${meta.bhk}BHK_${safeDate}.png`;

    const link = document.createElement('a');
    link.download = fileName;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    link.remove();

    triggerCameraShutterFlash();
    showSnapshotToast(`Exported ${outW}×${outH} PNG Snapshot (${fileName})`);
  } catch (err) {
    renderer.setPixelRatio(prevPixelRatio);
    renderer.render(scene, camera);
    console.error('Snapshot export error:', err);
    showSnapshotToast('Snapshot blocked by cross-origin map tile. Toggle Map Terrain to Lawn or retry.', true);
  }
}

function injectSnapshotExportHUDButton() {
  const wrap = document.getElementById('hud-vastu-btn-wrap') || document.querySelector('.camera-hud-bar');
  if (!wrap || document.getElementById('btn-export-snapshot')) return;

  const snapBtn = document.createElement('button');
  snapBtn.type = 'button';
  snapBtn.id = 'btn-export-snapshot';
  snapBtn.className = 'angle-btn';
  snapBtn.style.cssText = 'background:linear-gradient(135deg,#0284c7,#10b981);color:#ffffff;font-weight:700;';
  snapBtn.title = 'Capture high-resolution PNG snapshot of the 3D house on the satellite plot with coordinates and specs';
  snapBtn.innerHTML = '<i class="fa-solid fa-camera"></i> Snapshot PNG';

  snapBtn.addEventListener('click', captureAndExport3DSnapshot);
  wrap.appendChild(snapBtn);
}

(function wireSnapshotExportStudio() {
  const bootSnap = () => {
    injectSnapshotExportHUDButton();
    setTimeout(injectSnapshotExportHUDButton, 500);
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootSnap);
  } else {
    bootSnap();
  }
})();
// ==========================================================================
// 17. ZERO-FLASH PRE-GENERATION GUARD & SEAMLESS ZERO-GAP FLOOR STACK FIX
// Paste at the very bottom of app.js — zero deletions required
// ==========================================================================
(function applyZeroFlashAndZeroGapFixes() {
  // 1. Eliminate the 0.26m air gap between floors so every floor & roof stacks flush (0.00m gap)
  if (typeof ARCH_CONST !== 'undefined') {
    ARCH_CONST.SLAB_THICK = 0.28;
    ARCH_CONST.WALL_HT = 3.32;
    ARCH_CONST.CEILING_THICK = 0.14;
    ARCH_CONST.REVEAL_GAP = 0.00;
    ARCH_CONST.FLOOR_PITCH = Number(
      (ARCH_CONST.SLAB_THICK + ARCH_CONST.WALL_HT + ARCH_CONST.CEILING_THICK).toFixed(4)
    ); // Exactly 3.74m — flush contact from Floor 0 -> Floor 1 -> Floor 2 -> Roof
  }

  State._hideUntilBuildAnimStarts = false;

  // Seal exterior ceiling-lid seam so walls & floor slabs meet seamlessly with zero gap
  function sealSeamlessFloorSeams() {
    if (!houseRoot || houseRoot.children.length === 0) return;
    const villa = houseRoot.children[0];
    const pitch = ARCH_CONST.FLOOR_PITCH;
    const floorGroups = villa.children.filter(c => c.userData && typeof c.userData.floorIndex === 'number');
    const roofGroup = villa.children.find(c => c.userData && c.userData.isRoof);

    floorGroups.forEach(fg => {
      const fIdx = fg.userData.floorIndex;
      fg.position.y = ARCH_CONST.PLINTH_HT + fIdx * pitch;

      const ceiling = fg.getObjectByName(`Ceiling_Slab_F${fIdx}`);
      if (ceiling) {
        ceiling.scale.set(1.006, 1.0, 1.006);
        ceiling.position.y = ARCH_CONST.SLAB_THICK + ARCH_CONST.WALL_HT + (ARCH_CONST.CEILING_THICK / 2);
      }
    });

    if (roofGroup) {
      roofGroup.position.y = ARCH_CONST.PLINTH_HT + floorGroups.length * pitch;
    }
  }

  // 2. Prevent ANY 3D house from building or flashing before clicking "Generate 3D House"
  const prevConstructHouse = window.constructSeamlessHouse;
  if (typeof prevConstructHouse === 'function') {
    window.constructSeamlessHouse = function (index) {
      // Keep the 3D plot empty (satellite terrain + cyan boundary only) until Generate is clicked
      if (!State.houseIsGenerated) {
        if (houseRoot) {
          while (houseRoot.children.length > 0) {
            houseRoot.remove(houseRoot.children[0]);
          }
          houseRoot.visible = false;
        }
        const specsBanner = document.getElementById('pinned-specs-banner');
        if (specsBanner) specsBanner.style.display = 'none';

        if (typeof update3DSatelliteGroundAtSelectedLocation === 'function') {
          update3DSatelliteGroundAtSelectedLocation();
        }
        return;
      }

      // Keep houseRoot hidden while constructing so zero full-house frame can flash before animation
      if (State._hideUntilBuildAnimStarts && houseRoot) {
        houseRoot.visible = false;
      }

      prevConstructHouse(index);
      sealSeamlessFloorSeams();

      if (State._hideUntilBuildAnimStarts && houseRoot) {
        houseRoot.visible = false;
      } else if (houseRoot) {
        houseRoot.visible = true;
      }
    };
  }

  // 3. Reveal houseRoot ONLY AFTER playFrontFacadeBuildAnimation collapses all floors to start state
  const prevPlayBuildAnim = window.playFrontFacadeBuildAnimation;
  if (typeof prevPlayBuildAnim === 'function') {
    window.playFrontFacadeBuildAnimation = function () {
      if (!State.houseIsGenerated || !houseRoot || houseRoot.children.length === 0) return;

      houseRoot.visible = false;
      prevPlayBuildAnim();
      State._hideUntilBuildAnimStarts = false;
      houseRoot.visible = true;

      if (typeof syncMapVs3DOverlayVisibility === 'function') {
        syncMapVs3DOverlayVisibility();
      }
    };
  }

  // 4. Keep Google Map clean (cyan plot boundary only) until the user generates the 3D house
  const prevRenderLeafletFootprint = window.render3DBuildingFootprintOnLeafletMap;
  if (typeof prevRenderLeafletFootprint === 'function') {
    window.render3DBuildingFootprintOnLeafletMap = function () {
      if (!State.houseIsGenerated) {
        if (typeof mapInstance !== 'undefined' && mapInstance && typeof leafletBuildingOverlay !== 'undefined' && leafletBuildingOverlay) {
          mapInstance.removeLayer(leafletBuildingOverlay);
          leafletBuildingOverlay = null;
        }
        return;
      }
      prevRenderLeafletFootprint();
    };
  }

  // 5. Ensure Loading a Saved JSON Project marks houseIsGenerated = true before rebuilding
  const prevRestoreProject = window.restoreBuildSphereProjectData;
  if (typeof prevRestoreProject === 'function') {
    window.restoreBuildSphereProjectData = function (data) {
      State.houseIsGenerated = true;
      State._hideUntilBuildAnimStarts = false;
      prevRestoreProject(data);
      sealSeamlessFloorSeams();
      if (houseRoot) houseRoot.visible = true;
    };
  }

  // 6. Keep specs banner hidden before the house is generated even when map is minimized
  const prevSyncVisibility = window.syncMapVs3DOverlayVisibility;
  if (typeof prevSyncVisibility === 'function') {
    window.syncMapVs3DOverlayVisibility = function () {
      prevSyncVisibility();
      if (!State.houseIsGenerated) {
        const specsBanner = document.getElementById('pinned-specs-banner');
        if (specsBanner) specsBanner.style.display = 'none';
      }
    };
  }

  // 7. Capture-phase listeners run BEFORE setupHUD's handlers so houseIsGenerated flips on exact click
  document.addEventListener('submit', (e) => {
    if (e.target && e.target.id === 'requirements-form') {
      State.houseIsGenerated = true;
      State._hideUntilBuildAnimStarts = true;
      if (houseRoot) houseRoot.visible = false;
    }
  }, true);

  document.addEventListener('click', (e) => {
    const cycleBtn = e.target && e.target.closest ? e.target.closest('#btn-cycle-house') : null;
    if (cycleBtn) {
      if (!State.houseIsGenerated) {
        e.preventDefault();
        e.stopImmediatePropagation();
        document.getElementById('form-modal')?.classList.remove('hidden');
        return;
      }
      State._hideUntilBuildAnimStarts = true;
      if (houseRoot) houseRoot.visible = false;
    }
  }, true);
})();
// ==========================================================================
// 18A. AI EXTERIOR STUDIO — STEP 1: DOCKED BUTTON, HUD FIX & BRIGHT STUDIO SHELL
// Replace your old Section 18 (from "// 18." to bottom of app.js) with this block
// ==========================================================================
(function initAIStudioStep1Shell() {
  if (window._aiStudioStep1Ready) return;
  window._aiStudioStep1Ready = true;

  State.aiPanelOpen = false;
  State.config.aiExteriorId = State.config.aiExteriorId || null;
  State.config.aiWallFinish = State.config.aiWallFinish || 'pure-white';
  State.config.aiAccentFinish = State.config.aiAccentFinish || 'burmese-teak';
  State.config.aiExtras = State.config.aiExtras || {
    planters: false,
    sunBreakers: false,
    entryCanopy: true,
    brightStudioLight: true
  };

  // Shared modular bus so Steps 18B (Catalog/Chat) & 18C (3D Sculptor) plug in cleanly
  window.BuildSphereAI = {
    history: [],
    favorites: [],
    compareOriginal: false,
    onChatPrompt: null,
    onUndo: null,
    onReset: null,
    onCompareToggle: null,
    onPinFavorite: null,
    onReapply3D: null,
    onSyncInspection: null,

    updateHeaderStatus() {
      const f = Math.min(Math.max(parseInt(State.config.floors, 10) || 2, 1), 4);
      const b = parseInt(State.config.bhk, 10) || 3;

      const lockPill = document.getElementById('ai-floor-lock-pill');
      if (lockPill) {
        lockPill.innerHTML = `<i class="fa-solid fa-lock"></i> Structure Locked: ${f} Floor${f > 1 ? 's' : ''} • ${b} BHK`;
      }

      const undoBtn = document.getElementById('btn-ai-undo-design');
      if (undoBtn) {
        const empty = this.history.length === 0;
        undoBtn.disabled = empty;
        undoBtn.style.opacity = empty ? '0.45' : '1';
        undoBtn.style.cursor = empty ? 'not-allowed' : 'pointer';
      }

      const cmpBtn = document.getElementById('btn-ai-compare-toggle');
      if (cmpBtn) {
        cmpBtn.style.background = this.compareOriginal ? '#f59e0b' : '#e2e8f0';
        cmpBtn.innerHTML = this.compareOriginal
          ? '<i class="fa-solid fa-eye"></i> Original'
          : '<i class="fa-solid fa-code-compare"></i> Compare';
      }
    },

    switchTab(tabName) {
      const chatBox = document.getElementById('ai-tab-chat-content');
      const studioBox = document.getElementById('ai-tab-studio-content');
      const chatForm = document.getElementById('ai-chat-form');

      if (chatBox) chatBox.style.display = tabName === 'chat' ? 'flex' : 'none';
      if (chatForm) chatForm.style.display = tabName === 'chat' ? 'flex' : 'none';
      if (studioBox) studioBox.style.display = tabName === 'studio' ? 'block' : 'none';

      document.querySelectorAll('.ai-tab-btn').forEach(btn => {
        const active = btn.dataset.tab === tabName;
        btn.style.background = active ? '#0284c7' : '#e2e8f0';
        btn.style.color = active ? '#ffffff' : '#334155';
      });
    },

    appendBubble(role, htmlContent) {
      const feed = document.getElementById('ai-chat-messages');
      if (!feed) return null;

      const wrap = document.createElement('div');
      wrap.style.cssText = role === 'user'
        ? 'display:flex;justify-content:flex-end;margin-bottom:9px;'
        : 'display:flex;flex-direction:column;align-items:flex-start;margin-bottom:11px;';

      const bubble = document.createElement('div');
      bubble.style.cssText = role === 'user'
        ? 'max-width:85%;background:linear-gradient(135deg,#0284c7,#2563eb);color:#ffffff;padding:8px 12px;border-radius:14px 14px 3px 14px;font-size:12px;line-height:1.42;'
        : 'width:100%;background:#ffffff;border:1px solid #e2e8f0;color:#1e293b;padding:10px 11px;border-radius:14px 14px 14px 3px;font-size:12px;line-height:1.45;box-shadow:0 2px 8px rgba(15,23,42,0.06);';
      bubble.innerHTML = htmlContent;

      wrap.appendChild(bubble);
      feed.appendChild(wrap);
      feed.scrollTop = feed.scrollHeight;
      return bubble;
    },

    togglePanel(forceState) {
      const panel = ensureBrightAIStudioPanel();
      if (!panel) return;

      State.aiPanelOpen = typeof forceState === 'boolean' ? forceState : !State.aiPanelOpen;
      panel.style.display = State.aiPanelOpen ? 'flex' : 'none';
      this.updateHeaderStatus();

      // Prevent overlap with right-side Vastu panel
      if (State.aiPanelOpen && State.vastuPanelOpen && typeof toggleVastuInterfacePanel === 'function') {
        toggleVastuInterfacePanel(false);
      }

      const fab = document.getElementById('btn-floating-ai-architect');
      if (fab) {
        fab.innerHTML = State.aiPanelOpen
          ? '<i class="fa-solid fa-xmark"></i> Close AI Studio'
          : '<i class="fa-solid fa-wand-magic-sparkles"></i> AI Exterior Designer';
        fab.style.background = State.aiPanelOpen
          ? 'linear-gradient(135deg,#059669,#0284c7)'
          : 'linear-gradient(135deg,#0284c7,#2563eb)';
      }
    }
  };

  function ensureBrightAIStudioPanel() {
    const workspace = document.getElementById('workspace-view');
    if (!workspace) return null;

    let panel = document.getElementById('ai-architect-panel');
    if (panel) return panel;

    panel = document.createElement('div');
    panel.id = 'ai-architect-panel';
    panel.style.cssText = [
      'position:fixed',
      'top:66px',
      'right:18px',
      'bottom:146px',
      'width:372px',
      'max-width:calc(100vw - 32px)',
      'background:rgba(248,250,252,0.97)',
      'border:1px solid rgba(2,132,199,0.35)',
      'border-radius:18px',
      'color:#0f172a',
      'z-index:1195',
      'backdrop-filter:blur(16px)',
      'box-shadow:0 18px 46px rgba(15,23,42,0.25)',
      'display:none',
      'flex-direction:column',
      'overflow:hidden'
    ].join(';');

    panel.innerHTML = `
      <div style="padding:11px 14px;border-bottom:1px solid #e2e8f0;display:flex;justify-content:space-between;align-items:center;background:linear-gradient(135deg,#eff6ff,#f0f9ff);">
        <div style="display:flex;align-items:center;gap:8px;">
          <div style="width:30px;height:30px;border-radius:10px;background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;display:flex;align-items:center;justify-content:center;font-size:14px;">
            <i class="fa-solid fa-wand-magic-sparkles"></i>
          </div>
          <div>
            <div style="font-size:13.5px;font-weight:800;color:#0f172a;">AI Exterior Studio</div>
            <div id="ai-floor-lock-pill" style="font-size:10px;font-weight:700;color:#0284c7;"></div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:4px;">
          <button type="button" id="btn-ai-compare-toggle" title="Compare Original vs Upgraded Exterior" style="background:#e2e8f0;color:#0f172a;border:none;border-radius:7px;padding:4px 7px;font-size:10px;font-weight:700;cursor:pointer;">Compare</button>
          <button type="button" id="btn-ai-undo-design" disabled title="Undo" style="background:#e2e8f0;color:#334155;border:none;border-radius:7px;padding:4px 7px;font-size:10px;font-weight:700;"><i class="fa-solid fa-rotate-left"></i></button>
          <button type="button" id="btn-ai-reset-ext" title="Reset Exterior" style="background:#e2e8f0;color:#334155;border:none;border-radius:7px;padding:4px 7px;font-size:10px;font-weight:700;cursor:pointer;">Reset</button>
          <button type="button" id="btn-close-ai-panel" style="background:#fee2e2;color:#dc2626;border:none;border-radius:7px;padding:4px 8px;font-size:11px;font-weight:800;cursor:pointer;">✕</button>
        </div>
      </div>

      <div style="padding:7px 12px;border-bottom:1px solid #e2e8f0;display:flex;justify-content:space-between;align-items:center;gap:6px;background:#ffffff;">
        <div style="display:flex;gap:6px;">
          <button type="button" class="ai-tab-btn" data-tab="chat" style="border:none;border-radius:8px;padding:5px 11px;font-size:11px;font-weight:800;cursor:pointer;background:#0284c7;color:#fff;">
            <i class="fa-solid fa-comments"></i> AI Chat
          </button>
          <button type="button" class="ai-tab-btn" data-tab="studio" style="border:none;border-radius:8px;padding:5px 11px;font-size:11px;font-weight:800;cursor:pointer;background:#e2e8f0;color:#334155;">
            <i class="fa-solid fa-sliders"></i> Live Customizer
          </button>
        </div>
        <button type="button" id="btn-ai-pin-favorite" title="Pin current exterior for A/B compare" style="background:#fef3c7;color:#b45309;border:1px solid #fcd34d;border-radius:8px;padding:4px 8px;font-size:10.5px;font-weight:800;cursor:pointer;">
          ★ Pin Look
        </button>
      </div>

      <div id="ai-favorites-bar" style="display:none;padding:6px 12px;gap:6px;flex-wrap:wrap;border-bottom:1px solid #e2e8f0;background:#f8fafc;"></div>

      <div id="ai-tab-chat-content" style="flex:1;display:flex;flex-direction:column;min-height:0;">
        <div id="ai-quick-chips-bar" style="padding:7px 12px;border-bottom:1px solid #e2e8f0;display:flex;gap:5px;flex-wrap:wrap;background:#f8fafc;">
          <button type="button" class="ai-quick-chip" data-prompt="Show me bright ultra-modern glass exteriors" style="background:#e0f2fe;color:#0369a1;border:1px solid #7dd3fc;border-radius:999px;padding:4px 9px;font-size:10px;font-weight:700;cursor:pointer;">Glass Pavilion</button>
          <button type="button" class="ai-quick-chip" data-prompt="Parametric wave futuristic modern exterior" style="background:#fef3c7;color:#b45309;border:1px solid #fcd34d;border-radius:999px;padding:4px 9px;font-size:10px;font-weight:700;cursor:pointer;">Parametric Wave</button>
          <button type="button" class="ai-quick-chip" data-prompt="Biophilic sky garden exterior with solar roof" style="background:#dcfce7;color:#15803d;border:1px solid #86efac;border-radius:999px;padding:4px 9px;font-size:10px;font-weight:700;cursor:pointer;">Sky-Garden Eco</button>
          <button type="button" class="ai-quick-chip" data-prompt="Modern Indian jaali sandstone and warm teak exterior" style="background:#ffedd5;color:#c2410c;border:1px solid #fdba74;border-radius:999px;padding:4px 9px;font-size:10px;font-weight:700;cursor:pointer;">Modern Indian Jaali</button>
        </div>
        <div id="ai-chat-messages" style="flex:1;overflow-y:auto;padding:11px;background:#f1f5f9;"></div>
      </div>

      <div id="ai-tab-studio-content" style="display:none;flex:1;overflow-y:auto;padding:13px;background:#f8fafc;">
        <div style="font-size:11.5px;color:#64748b;">Step 3 (Live Customizer) will mount bright wall/accent swatches and 3D add-on toggles here.</div>
      </div>

      <form id="ai-chat-form" style="padding:9px 11px;border-top:1px solid #e2e8f0;display:flex;gap:7px;background:#ffffff;">
        <input id="ai-chat-input" type="text" autocomplete="off" placeholder="Describe modern exterior upgrade..."
          style="flex:1;background:#f1f5f9;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;padding:9px 11px;font-size:12px;outline:none;" />
        <button type="submit" style="background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;border:none;border-radius:10px;padding:0 14px;font-size:12px;font-weight:800;cursor:pointer;">
          <i class="fa-solid fa-paper-plane"></i>
        </button>
      </form>
    `;

    workspace.appendChild(panel);

    window.BuildSphereAI.appendBubble(
      'ai',
      'Hi! I\'m your <strong>AI Exterior Studio</strong>. Your selected <strong>floor count & interior rooms stay locked</strong>—I only upgrade the exterior architecture with bright modern designs.'
    );

    document.getElementById('btn-close-ai-panel')?.addEventListener('click', () => window.BuildSphereAI.togglePanel(false));
    document.getElementById('btn-ai-undo-design')?.addEventListener('click', () => window.BuildSphereAI.onUndo?.());
    document.getElementById('btn-ai-reset-ext')?.addEventListener('click', () => window.BuildSphereAI.onReset?.());
    document.getElementById('btn-ai-compare-toggle')?.addEventListener('click', () => window.BuildSphereAI.onCompareToggle?.());
    document.getElementById('btn-ai-pin-favorite')?.addEventListener('click', () => window.BuildSphereAI.onPinFavorite?.());

    panel.querySelectorAll('.ai-tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => window.BuildSphereAI.switchTab(e.currentTarget.dataset.tab));
    });

    panel.querySelectorAll('.ai-quick-chip').forEach(chip => {
      chip.addEventListener('click', (e) => {
        const prompt = e.currentTarget.dataset.prompt;
        if (window.BuildSphereAI.onChatPrompt) window.BuildSphereAI.onChatPrompt(prompt);
      });
    });

    document.getElementById('ai-chat-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const input = document.getElementById('ai-chat-input');
      const prompt = (input?.value || '').trim();
      if (!prompt) return;
      if (input) input.value = '';
      if (window.BuildSphereAI.onChatPrompt) {
        window.BuildSphereAI.onChatPrompt(prompt);
      } else {
        window.BuildSphereAI.appendBubble('user', prompt.replace(/</g, '&lt;').replace(/>/g, '&gt;'));
        window.BuildSphereAI.appendBubble('ai', 'UI Shell is ready! Paste <strong>Step 2 (Section 18B)</strong> next to enable the 10 bright modern exterior designs.');
      }
    });

    window.BuildSphereAI.updateHeaderStatus();
    return panel;
  }

  // Fix HUD bar overflow AND mount a permanently visible floating AI button (never slides off-screen)
  function mountDockedAIButtonAndFixHUD() {
    const hudBar = document.querySelector('.camera-hud-bar');
    if (hudBar) {
      hudBar.style.maxWidth = 'calc(100vw - 24px)';
      hudBar.style.flexWrap = 'wrap';
      hudBar.style.justifyContent = 'center';
      hudBar.style.rowGap = '6px';
    }

    document.getElementById('btn-open-ai-architect')?.remove();

    const workspace = document.getElementById('workspace-view');
    if (!workspace || document.getElementById('btn-floating-ai-architect')) return;

    const fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'btn-floating-ai-architect';
    fab.style.cssText = [
      'position:fixed',
      'right:20px',
      'bottom:96px',
      'z-index:1196',
      'background:linear-gradient(135deg,#0284c7,#2563eb)',
      'color:#ffffff',
      'border:1px solid rgba(255,255,255,0.45)',
      'border-radius:999px',
      'padding:11px 18px',
      'font-size:12.5px',
      'font-weight:800',
      'cursor:pointer',
      'display:flex',
      'align-items:center',
      'gap:8px',
      'box-shadow:0 10px 26px rgba(2,132,199,0.42)',
      'transition:transform 0.18s ease'
    ].join(';');
    fab.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> AI Exterior Designer';

    fab.addEventListener('mouseenter', () => { fab.style.transform = 'translateY(-2px)'; });
    fab.addEventListener('mouseleave', () => { fab.style.transform = 'translateY(0)'; });
    fab.addEventListener('click', () => window.BuildSphereAI.togglePanel());

    workspace.appendChild(fab);
    ensureBrightAIStudioPanel();
    syncAIVisibilityWithMap();
  }

  function syncAIVisibilityWithMap() {
    const mapEl = document.getElementById('map-wrapper');
    const isMapFullscreen = Boolean(mapEl && mapEl.classList.contains('map-state-fullscreen'));
    const fab = document.getElementById('btn-floating-ai-architect');
    const panel = document.getElementById('ai-architect-panel');

    if (fab) fab.style.display = isMapFullscreen ? 'none' : 'flex';
    if (panel) panel.style.display = isMapFullscreen ? 'none' : (State.aiPanelOpen ? 'flex' : 'none');
  }

  // Keep button & drawer hidden on fullscreen Google Map, and auto-hook 3D rebuilds for Steps 18B/18C
  const prevSyncVis = window.syncMapVs3DOverlayVisibility;
  if (typeof prevSyncVis === 'function') {
    window.syncMapVs3DOverlayVisibility = function () {
      prevSyncVis();
      syncAIVisibilityWithMap();
    };
  }

  const prevConstruct = window.constructSeamlessHouse;
  if (typeof prevConstruct === 'function') {
    window.constructSeamlessHouse = function (index) {
      prevConstruct(index);
      window.BuildSphereAI.updateHeaderStatus();
      if (State.houseIsGenerated && State.config.aiExteriorId && !window.BuildSphereAI.compareOriginal) {
        window.BuildSphereAI.onReapply3D?.(State.config.aiExteriorId);
      }
    };
  }

  const prevFilter = window.applyFloorInspectionFilter;
  if (typeof prevFilter === 'function') {
    window.applyFloorInspectionFilter = function (mode) {
      prevFilter(mode);
      window.BuildSphereAI.onSyncInspection?.(mode);
    };
  }

  document.addEventListener('click', (e) => {
    const vastuBtn = e.target && e.target.closest ? e.target.closest('#btn-open-vastu-panel') : null;
    if (vastuBtn && State.aiPanelOpen) window.BuildSphereAI.togglePanel(false);
  }, true);

  const bootStep1 = () => {
    mountDockedAIButtonAndFixHUD();
    setTimeout(mountDockedAIButtonAndFixHUD, 450);
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootStep1);
  } else {
    bootStep1();
  }
})();
// ==========================================================================
// 18B. AI EXTERIOR STUDIO — STEP 2: 10 MODERN-ERA DESIGNS & FLOOR-LOCKED CHAT
// Paste directly below Section 18A at the bottom of app.js (zero deletions)
// ==========================================================================
(function initAIStudioStep2ChatEngine() {
  if (window._aiStudioStep2Ready) return;
  if (!window.BuildSphereAI) {
    console.warn('BuildSphereAI Step 1 (Section 18A) must be pasted before Section 18B.');
    return;
  }
  window._aiStudioStep2Ready = true;

  const AI = window.BuildSphereAI;

  // Bright, Daylight-Clear Modern-Era Wall & Accent Palettes (Zero Dark Overshadowing)
  AI.wallFinishes = {
    'pure-white':  { label: 'Porcelain White',  hex: '#f8fafc', color: 0xf8fafc, rough: 0.24, metal: 0.04 },
    'warm-ivory':  { label: 'Warm Ivory',       hex: '#faf5eb', color: 0xfaf5eb, rough: 0.30, metal: 0.02 },
    'travertine':  { label: 'Travertine Stone', hex: '#e7dccb', color: 0xe7dccb, rough: 0.44, metal: 0.03 },
    'pearl-grey':  { label: 'Pearl Concrete',   hex: '#dbe3ec', color: 0xdbe3ec, rough: 0.38, metal: 0.06 },
    'sandstone':   { label: 'Sunlit Sandstone', hex: '#ebd5b8', color: 0xebd5b8, rough: 0.48, metal: 0.02 }
  };

  AI.accentFinishes = {
    'burmese-teak':   { label: 'Burmese Teak',    hex: '#c47e3e', color: 0xc47e3e, rough: 0.38, metal: 0.05 },
    'champagne-gold': { label: 'Champagne Gold',  hex: '#d4af6a', color: 0xd4af6a, rough: 0.24, metal: 0.72 },
    'brushed-silver': { label: 'Brushed Silver',  hex: '#cbd5e1', color: 0xcbd5e1, rough: 0.22, metal: 0.80 },
    'terracotta':     { label: 'Warm Terracotta', hex: '#d2734a', color: 0xd2734a, rough: 0.46, metal: 0.04 },
    'coastal-oak':    { label: 'Nordic Oak',      hex: '#d8a972', color: 0xd8a972, rough: 0.42, metal: 0.03 }
  };

  // 10 Bright Modern-Era Architectural Exterior Upgrades (Strictly Floor-Locked)
  AI.catalog = [
    {
      id: 'skyline-glass',
      name: 'Skyline Curtain-Glass Pavilion',
      tag: '2026 Glass Modern',
      palette: ['#f8fafc', '#38bdf8', '#cbd5e1'],
      wallFinish: 'pure-white',
      accentFinish: 'brushed-silver',
      terraceFeature: 'infinity-deck',
      summary: 'Floor-to-ceiling sky-reflective curtain glass, brushed silver mullions, floating white cantilever brows & sunlit wrap-around glazing.',
      keywords: ['glass', 'modern', 'ultra', 'luxury', 'transparent', 'mansion', 'contemporary', 'sleek', 'bright', 'skyline']
    },
    {
      id: 'cantilever-horizon',
      name: 'Asymmetrical Cantilever Horizon',
      tag: 'Floating Volumes',
      palette: ['#faf5eb', '#c47e3e', '#94a3b8'],
      wallFinish: 'warm-ivory',
      accentFinish: 'burmese-teak',
      terraceFeature: 'pergola-lounge',
      summary: 'Sculptural offset floating ivory & Burmese teak overhangs, wrap-around ribbon windows & crisp architectural shadow frames.',
      keywords: ['cantilever', 'floating', 'modern', 'box', 'asymmetrical', 'different', 'architectural', 'horizon', 'villa']
    },
    {
      id: 'parametric-wave',
      name: 'Parametric Wave Louver Villa',
      tag: 'Parametric 2026',
      palette: ['#f8fafc', '#d4af6a', '#38bdf8'],
      wallFinish: 'pure-white',
      accentFinish: 'champagne-gold',
      terraceFeature: 'infinity-deck',
      summary: 'Dynamic sculpted wave-profile horizontal champagne louvers sweeping across every floor for an iconic futuristic luxury elevation.',
      keywords: ['parametric', 'wave', 'curved', 'futuristic', 'unique', 'different', 'iconic', 'modern', '2026', 'sculptural']
    },
    {
      id: 'tropical-teak-fin',
      name: 'Tropical Burmese Teak Pavilion',
      tag: 'Warm Resort Modern',
      palette: ['#e7dccb', '#c47e3e', '#22c55e'],
      wallFinish: 'travertine',
      accentFinish: 'burmese-teak',
      terraceFeature: 'pergola-lounge',
      summary: 'Full-height vertical Burmese teak privacy fins, travertine limestone ledges, deep shaded balconies & botanical accents.',
      keywords: ['wood', 'teak', 'timber', 'louver', 'fin', 'tropical', 'warm', 'resort', 'modern', 'natural']
    },
    {
      id: 'biophilic-skygarden',
      name: 'Biophilic Sky-Garden Residence',
      tag: 'Eco-Luxury Green',
      palette: ['#faf5eb', '#22c55e', '#d8a972'],
      wallFinish: 'warm-ivory',
      accentFinish: 'coastal-oak',
      terraceFeature: 'solar-canopy',
      summary: 'Continuous ivory balcony planter gardens brimming with layered greenery on every floor, Nordic oak trellises & eco solar roof.',
      keywords: ['green', 'garden', 'eco', 'biophilic', 'nature', 'plant', 'plants', 'sustainable', 'solar', 'fresh', 'balcony']
    },
    {
      id: 'modern-jaali',
      name: 'Contemporary Indian Jaali Villa',
      tag: 'Modern Indian',
      palette: ['#ebd5b8', '#d2734a', '#f8fafc'],
      wallFinish: 'sandstone',
      accentFinish: 'terracotta',
      terraceFeature: 'pergola-lounge',
      summary: 'Sunlit sandstone & white geometric jaali breeze-block screens filtering natural daylight, paired with terracotta fins & airy balconies.',
      keywords: ['indian', 'jaali', 'jali', 'breeze', 'courtyard', 'terracotta', 'sandstone', 'climate', 'traditional', 'modern']
    },
    {
      id: 'pearl-champagne-frame',
      name: 'Minimalist Pearl & Gold Frame',
      tag: 'Quiet Luxury',
      palette: ['#f8fafc', '#d4af6a', '#e2e8f0'],
      wallFinish: 'pure-white',
      accentFinish: 'champagne-gold',
      terraceFeature: 'infinity-deck',
      summary: 'Clean porcelain-white architectural portal frames accented by slim brushed champagne-gold blades & frameless crystal glass railings.',
      keywords: ['minimal', 'minimalist', 'white', 'pearl', 'gold', 'champagne', 'luxury', 'clean', 'elegant', 'bright']
    },
    {
      id: 'mediterranean-colonnade',
      name: 'Sunlit Mediterranean Colonnade',
      tag: 'Neo-Classical Light',
      palette: ['#faf5eb', '#e7dccb', '#d4af6a'],
      wallFinish: 'warm-ivory',
      accentFinish: 'champagne-gold',
      terraceFeature: 'pergola-lounge',
      summary: 'Warm limestone stucco, graceful sunlit colonnade pillars, sculpted cornice entablatures & bright arched glazing bays.',
      keywords: ['classic', 'classical', 'arch', 'arched', 'royal', 'palace', 'european', 'mediterranean', 'elegant', 'ivory']
    },
    {
      id: 'nordic-timber-glass',
      name: 'Nordic Oak & Daylight Loft',
      tag: 'Scandinavian Modern',
      palette: ['#dbe3ec', '#d8a972', '#38bdf8'],
      wallFinish: 'pearl-grey',
      accentFinish: 'coastal-oak',
      terraceFeature: 'solar-canopy',
      summary: 'Bright pearl-grey architectural panels paired with light Nordic oak cladding bays, crisp corner glazing & clean-line cantilevered roof.',
      keywords: ['nordic', 'scandinavian', 'oak', 'loft', 'grey', 'pearl', 'clean', 'minimal', 'modern', 'light']
    },
    {
      id: 'smart-solar-aero',
      name: 'Smart Aero-Solar Residence',
      tag: 'Smart Eco-Tech',
      palette: ['#f8fafc', '#0ea5e9', '#cbd5e1'],
      wallFinish: 'pure-white',
      accentFinish: 'brushed-silver',
      terraceFeature: 'solar-canopy',
      summary: 'Aerodynamic white sun-breaker fins, sky-blue architectural accent trims, daylight glazing & cantilevered aero wing roof.',
      keywords: ['smart', 'solar', 'tech', 'aero', 'futuristic', 'cyan', 'blue', 'eco', 'energy', 'modern']
    }
  ];

  // Crisp Daylight SVG Elevation Preview (Always Draws Exact Locked Floor Count)
  function generateDaylightThumbnailSVG(bp, lockedFloors) {
    const pal = Array.isArray(bp.palette) && bp.palette.length >= 3
      ? bp.palette
      : ['#f8fafc', '#38bdf8', '#cbd5e1'];
    const [cWall, cAccent, cTrim] = pal;
    const fCount = Math.min(Math.max(lockedFloors || 2, 1), 4);
    const baseY = 104;
    const fh = fCount >= 4 ? 19 : (fCount === 3 ? 23 : 29);
    let floorSvg = '';

    for (let i = 0; i < fCount; i++) {
      const y = baseY - (i + 1) * fh;
      const shiftX = bp.id === 'cantilever-horizon' ? (i % 2 === 1 ? -9 : 6) : 0;
      const w = 124;
      const x = 44 + shiftX;

      floorSvg += `<rect x="${x}" y="${y}" width="${w}" height="${fh - 1.5}" rx="2" fill="${cWall}" stroke="#64748b" stroke-width="1.1"/>`;

      if (bp.id === 'skyline-glass') {
        floorSvg += `<rect x="${x + 5}" y="${y + 3}" width="${w - 10}" height="${fh - 6.5}" fill="#7dd3fc" opacity="0.72"/>`;
        for (let mx = x + 22; mx < x + w - 10; mx += 20) {
          floorSvg += `<line x1="${mx}" y1="${y + 3}" x2="${mx}" y2="${y + fh - 3.5}" stroke="#ffffff" stroke-width="1.3"/>`;
        }
        floorSvg += `<rect x="${x - 6}" y="${y}" width="${w + 12}" height="3" fill="#ffffff"/>`;
      } else if (bp.id === 'parametric-wave') {
        floorSvg += `<rect x="${x + 8}" y="${y + 4}" width="${w - 16}" height="${fh - 8}" fill="#bae6fd" opacity="0.65"/>`;
        floorSvg += `<path d="M ${x - 6},${y + 3} Q ${x + w * 0.25},${y - 2} ${x + w * 0.5},${y + 3} T ${x + w + 6},${y + 3}" fill="none" stroke="${cAccent}" stroke-width="2.6"/>`;
        floorSvg += `<path d="M ${x - 6},${y + fh - 4} Q ${x + w * 0.25},${y + fh - 8} ${x + w * 0.5},${y + fh - 4} T ${x + w + 6},${y + fh - 4}" fill="none" stroke="#ffffff" stroke-width="2.2"/>`;
      } else if (bp.id === 'tropical-teak-fin') {
        floorSvg += `<rect x="${x + 8}" y="${y + 4}" width="46" height="${fh - 8}" fill="#7dd3fc" opacity="0.55"/>`;
        for (let lx = x + 62; lx < x + w - 8; lx += 6) {
          floorSvg += `<rect x="${lx}" y="${y + 2}" width="3" height="${fh - 4}" fill="${cAccent}"/>`;
        }
      } else if (bp.id === 'biophilic-skygarden') {
        floorSvg += `<rect x="${x + 8}" y="${y + 3.5}" width="${w - 16}" height="${fh - 10}" fill="#bae6fd" opacity="0.6"/>`;
        floorSvg += `<rect x="${x + 3}" y="${y + fh - 7}" width="${w - 6}" height="4" fill="#16a34a"/>`;
        for (let gx = x + 10; gx < x + w - 8; gx += 14) {
          floorSvg += `<circle cx="${gx}" cy="${y + fh - 8}" r="3.6" fill="#4ade80"/>`;
        }
      } else if (bp.id === 'modern-jaali') {
        floorSvg += `<rect x="${x + 8}" y="${y + 4}" width="52" height="${fh - 8}" fill="#7dd3fc" opacity="0.55"/>`;
        floorSvg += `<rect x="${x + 68}" y="${y + 3}" width="48" height="${fh - 6}" fill="${cAccent}" opacity="0.88"/>`;
        for (let jx = x + 74; jx < x + 114; jx += 8) {
          floorSvg += `<circle cx="${jx}" cy="${y + fh / 2}" r="2" fill="#faf5eb"/>`;
        }
      } else if (bp.id === 'mediterranean-colonnade') {
        for (let ax = x + 12; ax < x + w - 18; ax += 28) {
          floorSvg += `<path d="M ${ax},${y + fh - 2.5} L ${ax},${y + 8} A 9,8 0 0 1 ${ax + 18},${y + 8} L ${ax + 18},${y + fh - 2.5} Z" fill="#93c5fd" opacity="0.7" stroke="${cTrim}" stroke-width="1.2"/>`;
        }
      } else if (bp.id === 'smart-solar-aero') {
        floorSvg += `<rect x="${x - 5}" y="${y}" width="${w + 10}" height="2.4" fill="#38bdf8"/>`;
        floorSvg += `<rect x="${x + 10}" y="${y + 4.5}" width="${w - 20}" height="${fh - 9}" rx="2" fill="#bae6fd" opacity="0.7" stroke="#0ea5e9" stroke-width="1"/>`;
      } else {
        floorSvg += `<rect x="${x + 10}" y="${y + 4.5}" width="${w - 20}" height="${fh - 9}" fill="#7dd3fc" opacity="0.62"/>`;
        floorSvg += `<rect x="${x - 5}" y="${y + fh - 3.5}" width="${w + 10}" height="2.2" fill="${cAccent}"/>`;
      }
    }

    const roofY = baseY - fCount * fh;
    const roofType = bp.effectiveTerrace || bp.terraceFeature || 'pergola-lounge';
    let roofSvg = `<rect x="38" y="${roofY - 3.5}" width="136" height="3.5" fill="#94a3b8"/>`;
    if (roofType === 'infinity-deck') {
      roofSvg += `<rect x="52" y="${roofY - 7.5}" width="54" height="4" fill="#06b6d4"/>`;
    } else if (roofType === 'solar-canopy') {
      roofSvg += `<polygon points="50,${roofY - 11} 118,${roofY - 15} 118,${roofY - 11} 50,${roofY - 7}" fill="#0284c7"/>`;
    } else if (roofType === 'butterfly-roof') {
      roofSvg += `<polygon points="36,${roofY - 11} 106,${roofY - 4} 176,${roofY - 11} 176,${roofY - 7} 106,${roofY - 1} 36,${roofY - 7}" fill="#ffffff"/>`;
    } else {
      roofSvg += `<rect x="50" y="${roofY - 10}" width="66" height="3" fill="${cAccent}"/>`;
    }

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 212 118" width="100%" height="100%">
        <defs>
          <linearGradient id="daySky_${bp.id}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#e0f2fe"/>
          </linearGradient>
        </defs>
        <rect width="212" height="104" fill="url(#daySky_${bp.id})"/>
        <circle cx="182" cy="20" r="10" fill="#fef08a" opacity="0.92"/>
        <rect x="0" y="104" width="212" height="14" fill="#475569"/>
        <rect x="14" y="84" width="28" height="20" rx="2" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>
        ${floorSvg}
        ${roofSvg}
      </svg>
    `;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  // Strictly FLOOR-LOCKED Prompt Parser: NEVER changes floors, BHK, parking, baths, or Puja
  function parseExteriorOnlyPrompt(promptText) {
    const text = (promptText || '').toLowerCase();
    const lockedFloors = Math.min(Math.max(parseInt(State.config.floors, 10) || 2, 1), 4);
    const lockedBhk = parseInt(State.config.bhk, 10) || 3;

    const overrides = {};
    const mentionedFloors = /\b(1|2|3|4|one|two|three|four|single|double|triple)\s*(floor|storey|story)\b|\b(bungalow|duplex|triplex)\b/.test(text);

    // Rooftop crown exterior tweaks only
    if (/\b(pool|plunge|infinity|swim)\b/.test(text)) overrides.terraceFeature = 'infinity-deck';
    else if (/\b(solar|panel)\b/.test(text)) overrides.terraceFeature = 'solar-canopy';
    else if (/\b(butterfly|sloped|angled\s*roof)\b/.test(text)) overrides.terraceFeature = 'butterfly-roof';
    else if (/\b(pergola|lounge)\b/.test(text)) overrides.terraceFeature = 'pergola-lounge';

    // Exterior add-ons
    if (/\b(plant|green|garden|foliage|balcony\s*garden)\b/.test(text)) overrides.planters = true;
    if (/\b(fin|louver|sun\s*breaker|shade)\b/.test(text)) overrides.sunBreakers = true;

    const wantsDifferent = /\b(different|another|new|other|change|fresh|variety|options|modern|more|surprise|upgrade)\b/.test(text);
    const currentExtId = State.config.aiExteriorId;

    const scored = AI.catalog.map((bp, idx) => {
      let score = 0;
      bp.keywords.forEach(kw => {
        if (text.includes(kw)) score += 10;
      });
      if (text.includes(bp.name.toLowerCase())) score += 25;
      if (wantsDifferent && bp.id === currentExtId) score -= 50;
      score += ((idx * 3 + text.length) % 9) * 0.28;
      return { bp, score };
    });

    scored.sort((a, b) => b.score - a.score);
    const options = scored.slice(0, 4).map(({ bp }) => ({
      ...bp,
      appliedOverrides: { ...overrides },
      lockedFloors,
      lockedBhk,
      effectiveTerrace: overrides.terraceFeature || bp.terraceFeature
    }));

    return { mentionedFloors, lockedFloors, lockedBhk, options };
  }

  // Hybrid Resolver: routes to FastAPI Gemini backend if configured, else uses local engine
  async function resolveAIExteriorOptions(promptText) {
    const lockedFloors = Math.min(Math.max(parseInt(State.config.floors, 10) || 2, 1), 4);
    const lockedBhk = parseInt(State.config.bhk, 10) || 3;

    if (typeof window.BUILDSPHERE_AI_ENDPOINT === 'string' && window.BUILDSPHERE_AI_ENDPOINT.trim()) {
      try {
        const res = await fetch(window.BUILDSPHERE_AI_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: promptText,
            currentConfig: State.config,
            lockedStructure: { floors: lockedFloors, bhk: lockedBhk },
            exteriorOnly: true,
            brightDaylightOnly: true,
            availableArchetypes: AI.catalog.map(a => a.id)
          })
        });
        if (res.ok) {
          const payload = await res.json();
          if (payload && Array.isArray(payload.options) && payload.options.length > 0) {
            return {
              replyText: payload.replyText || `Generated <strong>${payload.options.length} bright modern exteriors</strong> for your locked <strong>${lockedFloors}-Floor ${lockedBhk} BHK</strong> house:`,
              options: payload.options.map(opt => ({
                ...opt,
                lockedFloors,
                lockedBhk,
                effectiveTerrace: opt.effectiveTerrace || opt.terraceFeature || 'pergola-lounge'
              }))
            };
          }
        }
      } catch (err) {
        console.warn('AI backend unreachable; using built-in AI Architect engine:', err);
      }
    }

    const { mentionedFloors, options } = parseExteriorOnlyPrompt(promptText);
    const lockNote = mentionedFloors
      ? ` <span style="color:#0284c7;">(Structure kept strictly locked at <strong>${lockedFloors} Floors • ${lockedBhk} BHK</strong>—upgrading exterior only.)</span>`
      : ` tailored to your locked <strong>${lockedFloors}-Floor ${lockedBhk} BHK</strong> house`;

    return {
      replyText: `Here are <strong>${options.length} bright modern-era 3D exterior options</strong>${lockNote}. Select any card to apply it live:`,
      options
    };
  }

  // Shared Helpers exposed on window.BuildSphereAI for Step 3 (Live Customizer)
  AI.pushUndo = function () {
    AI.history.push({
      aiExteriorId: State.config.aiExteriorId,
      aiWallFinish: State.config.aiWallFinish,
      aiAccentFinish: State.config.aiAccentFinish,
      terraceFeature: State.config.terraceFeature,
      aiExtras: { ...(State.config.aiExtras || {}) }
    });
    if (AI.history.length > 15) AI.history.shift();
    AI.updateHeaderStatus();
  };

  AI.rebuild3D = function () {
    State.houseIsGenerated = true;
    State._hideUntilBuildAnimStarts = false;

    const mapEl = document.getElementById('map-wrapper');
    if (mapEl && mapEl.classList.contains('map-state-fullscreen')) {
      State.mapMinimized = true;
      mapEl.classList.remove('map-state-fullscreen');
      mapEl.classList.add('map-state-minimap');
      setTimeout(() => mapInstance?.invalidateSize(), 350);
    }

    if (!renderer && typeof initThreeEngine === 'function') initThreeEngine();

    // Keep bright modern base facade (never dark obsidian theme)
    State.config.facadeTheme = 'modern-white-teak';
    const themeSel = document.getElementById('cfg-theme');
    if (themeSel) themeSel.value = 'modern-white-teak';

    const terraceSel = document.getElementById('cfg-terrace');
    if (terraceSel && ['pergola-lounge', 'infinity-deck', 'solar-canopy'].includes(State.config.terraceFeature)) {
      terraceSel.value = State.config.terraceFeature;
    }

    if (typeof constructSeamlessHouse === 'function') {
      constructSeamlessHouse(State.currentHouseIndex);
    }

    AI.updateHeaderStatus();
    if (typeof AI.onSyncCustomizerUI === 'function') AI.onSyncCustomizerUI();
    syncCardApplyButtons();
  };

  function syncCardApplyButtons() {
    document.querySelectorAll('.ai-apply-card-btn').forEach(btn => {
      const isActive = Boolean(State.config.aiExteriorId) && btn.dataset.extId === State.config.aiExteriorId;
      btn.innerHTML = isActive
        ? '<i class="fa-solid fa-check"></i> Applied to 3D'
        : '<i class="fa-solid fa-wand-magic-sparkles"></i> Apply to 3D';
      btn.style.background = isActive
        ? '#059669'
        : 'linear-gradient(135deg,#0284c7,#2563eb)';
    });
  }

  function applyExteriorOption(opt) {
    AI.pushUndo();
    AI.compareOriginal = false;

    const ov = opt.appliedOverrides || {};
    State.config.aiExteriorId = opt.id || null;
    State.config.aiWallFinish = opt.wallFinish || State.config.aiWallFinish || 'pure-white';
    State.config.aiAccentFinish = opt.accentFinish || State.config.aiAccentFinish || 'burmese-teak';
    State.config.terraceFeature = opt.effectiveTerrace || opt.terraceFeature || State.config.terraceFeature;

    if (!State.config.aiExtras) {
      State.config.aiExtras = { planters: false, sunBreakers: false, entryCanopy: true, brightStudioLight: true };
    }
    if (typeof ov.planters === 'boolean') State.config.aiExtras.planters = ov.planters;
    if (typeof ov.sunBreakers === 'boolean') State.config.aiExtras.sunBreakers = ov.sunBreakers;

    const labelEl = document.getElementById('label-house-model');
    if (labelEl) {
      labelEl.textContent = `${opt.name} (${State.config.floors}F • ${State.config.bhk} BHK)`;
    }

    AI.rebuild3D();

    if (typeof showSnapshotToast === 'function') {
      showSnapshotToast(`Applied "${opt.name}" on your ${State.config.floors}-Floor house`);
    }
  }

  function renderFavoritesChips() {
    const bar = document.getElementById('ai-favorites-bar');
    if (!bar) return;
    if (AI.favorites.length === 0) {
      bar.style.display = 'none';
      return;
    }
    bar.style.display = 'flex';
    bar.innerHTML = AI.favorites.map((fav, idx) => `
      <button type="button" class="ai-fav-chip" data-fav-idx="${idx}" style="background:#e0f2fe;color:#0369a1;border:1px solid #7dd3fc;border-radius:999px;padding:3px 9px;font-size:10px;font-weight:700;cursor:pointer;white-space:nowrap;">
        ★ ${fav.label}
      </button>
    `).join('');

    bar.querySelectorAll('.ai-fav-chip').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const fav = AI.favorites[parseInt(e.currentTarget.dataset.favIdx, 10)];
        if (!fav) return;
        AI.pushUndo();
        AI.compareOriginal = false;
        State.config.aiExteriorId = fav.snap.aiExteriorId;
        State.config.aiWallFinish = fav.snap.aiWallFinish;
        State.config.aiAccentFinish = fav.snap.aiAccentFinish;
        State.config.terraceFeature = fav.snap.terraceFeature;
        State.config.aiExtras = { ...fav.snap.aiExtras };
        AI.rebuild3D();
      });
    });
  }

  function renderExteriorCardsInChat(replyText, options) {
    const bubble = AI.appendBubble('ai', `<div style="margin-bottom:9px;">${replyText}</div>`);
    if (!bubble) return;

    const grid = document.createElement('div');
    grid.style.cssText = 'display:grid;grid-template-columns:1fr;gap:9px;';

    options.forEach(opt => {
      const isCurrent = State.config.aiExteriorId === opt.id;
      const thumbUrl = generateDaylightThumbnailSVG(opt, opt.lockedFloors);
      const card = document.createElement('div');
      card.style.cssText = 'background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;';

      card.innerHTML = `
        <div style="position:relative;height:94px;background:#e0f2fe;">
          <img src="${thumbUrl}" alt="${opt.name}" style="width:100%;height:100%;object-fit:cover;display:block;" />
          <span style="position:absolute;top:7px;left:8px;background:rgba(255,255,255,0.92);border:1px solid #0284c7;color:#0369a1;font-size:9.5px;font-weight:800;padding:2px 7px;border-radius:999px;">
            ${opt.tag}
          </span>
          <span style="position:absolute;top:7px;right:8px;background:rgba(15,23,42,0.82);color:#ffffff;font-size:9.5px;font-weight:700;padding:2px 7px;border-radius:999px;">
            ${opt.lockedFloors}F • ${opt.lockedBhk} BHK
          </span>
        </div>
        <div style="padding:9px 10px;">
          <div style="font-size:12.5px;font-weight:800;color:#0f172a;margin-bottom:3px;">${opt.name}</div>
          <div style="font-size:10.5px;color:#475569;line-height:1.38;margin-bottom:8px;">${opt.summary}</div>
          <button type="button" class="ai-apply-card-btn" data-ext-id="${opt.id}" style="width:100%;background:${isCurrent ? '#059669' : 'linear-gradient(135deg,#0284c7,#2563eb)'};color:#fff;border:none;border-radius:8px;padding:7px 10px;font-size:11.5px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;">
            <i class="fa-solid ${isCurrent ? 'fa-check' : 'fa-wand-magic-sparkles'}"></i> ${isCurrent ? 'Applied to 3D' : 'Apply to 3D'}
          </button>
        </div>
      `;

      card.querySelector('.ai-apply-card-btn')?.addEventListener('click', () => applyExteriorOption(opt));
      grid.appendChild(card);
    });

    bubble.appendChild(grid);
    const feed = document.getElementById('ai-chat-messages');
    if (feed) feed.scrollTop = feed.scrollHeight;
  }

  // Wire Step 2 Callbacks into Step 1's window.BuildSphereAI Shell
  AI.onChatPrompt = async function (rawPrompt) {
    const prompt = (rawPrompt || '').trim();
    if (!prompt) return;

    AI.switchTab('chat');
    AI.appendBubble('user', prompt.replace(/</g, '&lt;').replace(/>/g, '&gt;'));

    const thinking = AI.appendBubble(
      'ai',
      '<span style="color:#0284c7;"><i class="fa-solid fa-sparkles fa-spin"></i> Designing bright modern exterior options for your locked structure...</span>'
    );

    await new Promise(r => setTimeout(r, 260));
    const { replyText, options } = await resolveAIExteriorOptions(prompt);

    if (thinking && thinking.parentElement) thinking.parentElement.remove();
    renderExteriorCardsInChat(replyText, options);
  };

  AI.onUndo = function () {
    if (AI.history.length === 0) return;
    const prev = AI.history.pop();
    AI.compareOriginal = false;
    State.config.aiExteriorId = prev.aiExteriorId;
    State.config.aiWallFinish = prev.aiWallFinish;
    State.config.aiAccentFinish = prev.aiAccentFinish;
    State.config.terraceFeature = prev.terraceFeature;
    State.config.aiExtras = { ...prev.aiExtras };
    AI.rebuild3D();
    if (typeof showSnapshotToast === 'function') showSnapshotToast('Restored previous exterior look.');
  };

  AI.onReset = function () {
    if (!State.config.aiExteriorId) return;
    AI.pushUndo();
    AI.compareOriginal = false;
    State.config.aiExteriorId = null;
    AI.rebuild3D();
    if (typeof showSnapshotToast === 'function') showSnapshotToast('Reset to original exterior facade.');
  };

  AI.onCompareToggle = function () {
    if (!State.config.aiExteriorId) {
      if (typeof showSnapshotToast === 'function') showSnapshotToast('Apply an AI exterior first to compare Before/After!', true);
      return;
    }
    AI.compareOriginal = !AI.compareOriginal;
    if (typeof constructSeamlessHouse === 'function') constructSeamlessHouse(State.currentHouseIndex);
    AI.updateHeaderStatus();
  };

  AI.onPinFavorite = function () {
    if (!State.config.aiExteriorId) {
      if (typeof showSnapshotToast === 'function') showSnapshotToast('Apply an AI exterior first to pin it!', true);
      return;
    }
    const bp = AI.catalog.find(x => x.id === State.config.aiExteriorId);
    const shortName = bp ? bp.name.split(' ').slice(0, 2).join(' ') : 'Custom Look';
    AI.favorites.push({
      label: `${AI.favorites.length + 1}. ${shortName}`,
      snap: {
        aiExteriorId: State.config.aiExteriorId,
        aiWallFinish: State.config.aiWallFinish,
        aiAccentFinish: State.config.aiAccentFinish,
        terraceFeature: State.config.terraceFeature,
        aiExtras: { ...(State.config.aiExtras || {}) }
      }
    });
    if (AI.favorites.length > 4) AI.favorites.shift();
    renderFavoritesChips();
    if (typeof showSnapshotToast === 'function') showSnapshotToast(`Pinned "${shortName}" for A/B comparison.`);
  };
})();
// ==========================================================================
// 18C. AI EXTERIOR STUDIO — STEP 3: 3D EXTERIOR SCULPTOR & LIVE CUSTOMIZER
// Paste directly below Section 18B at the bottom of app.js (zero deletions)
// ==========================================================================
(function initAIStudioStep3Sculptor() {
  if (window._aiStudioStep3Ready) return;
  if (!window.BuildSphereAI) {
    console.warn('BuildSphereAI Steps 1 & 2 (18A & 18B) must be pasted before Section 18C.');
    return;
  }
  window._aiStudioStep3Ready = true;

  const AI = window.BuildSphereAI;

  // Bright, Daylight-Clear PBR Materials (Never Dark or Muddy)
  function ensureBrightSculptorMaterials() {
    if (!M) return;
    if (typeof ensureLuxuryMaterials === 'function') ensureLuxuryMaterials();

    if (!M._aiStep3Ready) {
      M.aiClearCurtainGlass = new THREE.MeshPhysicalMaterial({
        color: 0xbae6fd,
        metalness: 0.08,
        roughness: 0.05,
        transparent: true,
        opacity: 0.46,
        transmission: 0.72
      });
      M.aiSilverMullion = new THREE.MeshStandardMaterial({
        color: 0xcbd5e1,
        metalness: 0.78,
        roughness: 0.22
      });
      M.aiWarmGlowStrip = new THREE.MeshStandardMaterial({
        color: 0xfff3c4,
        emissive: 0xffd166,
        emissiveIntensity: 0.95,
        roughness: 0.2
      });
      M.aiSkyAccent = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.85,
        roughness: 0.2
      });
      M.aiFoliageLush = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.78 });
      M.aiFoliageBright = new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.76 });
      M.aiPlanterStone = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.45 });
      M.aiInteriorGlow = new THREE.MeshStandardMaterial({
        color: 0xfff7ed,
        emissive: 0xfef3c7,
        emissiveIntensity: 0.38,
        transparent: true,
        opacity: 0.28
      });
      M._aiStep3Ready = true;
    }

    const wallSpec = (AI.wallFinishes && AI.wallFinishes[State.config.aiWallFinish])
      || { color: 0xf8fafc, rough: 0.24, metal: 0.04 };
    const accSpec = (AI.accentFinishes && AI.accentFinishes[State.config.aiAccentFinish])
      || { color: 0xc47e3e, rough: 0.38, metal: 0.05 };

    if (!M.aiDynamicWall) {
      M.aiDynamicWall = new THREE.MeshStandardMaterial({
        color: wallSpec.color,
        roughness: wallSpec.rough,
        metalness: wallSpec.metal
      });
    } else {
      M.aiDynamicWall.color.setHex(wallSpec.color);
      M.aiDynamicWall.roughness = wallSpec.rough;
      M.aiDynamicWall.metalness = wallSpec.metal;
    }

    if (!M.aiDynamicAccent) {
      M.aiDynamicAccent = new THREE.MeshStandardMaterial({
        color: accSpec.color,
        roughness: accSpec.rough,
        metalness: accSpec.metal
      });
    } else {
      M.aiDynamicAccent.color.setHex(accSpec.color);
      M.aiDynamicAccent.roughness = accSpec.rough;
      M.aiDynamicAccent.metalness = accSpec.metal;
    }
  }

  // Bright Architectural Daylight Boost so upgraded facades stay crisp and clearly visible
  function applyBrightStudioDaylightBoost() {
    const extras = State.config.aiExtras || {};
    if (!extras.brightStudioLight) return;

    if (typeof applyTimeOfDayLighting === 'function') {
      const h = typeof State.sunTimeHours === 'number' ? State.sunTimeHours : 10.5;
      if (h < 8.0 || h > 16.5) {
        applyTimeOfDayLighting(10.5);
      }
    }
    if (scene) {
      const hemi = scene.children.find(o => o.isHemisphereLight);
      if (hemi) hemi.intensity = Math.max(hemi.intensity, 1.08);
      const dir = scene.children.find(o => o.isDirectionalLight);
      if (dir) dir.intensity = Math.max(dir.intensity, 1.48);
    }
    if (renderer) {
      renderer.toneMappingExposure = Math.max(renderer.toneMappingExposure || 1.25, 1.28);
    }
  }

  // Sculpt Real 3D Exterior Architecture for All 10 Modern Designs on the User's Locked Floors
  function sculptModernExterior3D(extId) {
    if (!extId || !houseRoot || houseRoot.children.length === 0) return;
    if (AI.compareOriginal) return;

    ensureBrightSculptorMaterials();

    const villa = houseRoot.children[0];
    const floorGroups = villa.children.filter(c => c.userData && typeof c.userData.floorIndex === 'number');
    const roofGroup = villa.children.find(c => c.userData && c.userData.isRoof);
    if (floorGroups.length === 0) return;

    const bhk = parseInt(State.config.bhk, 10) || 3;
    const width = bhk >= 5 ? 18.0 : (bhk === 4 ? 17.2 : (bhk === 2 ? 14.8 : 16.4));
    const depth = bhk >= 4 ? 14.8 : 14.2;
    const wallHt = typeof ARCH_CONST !== 'undefined' ? ARCH_CONST.WALL_HT : 3.32;
    const slabT = typeof ARCH_CONST !== 'undefined' ? ARCH_CONST.SLAB_THICK : 0.28;
    const wallMidY = slabT + wallHt / 2;

    const wallMat = M.aiDynamicWall;
    const accentMat = M.aiDynamicAccent;
    const extras = State.config.aiExtras || {};

    floorGroups.forEach(fg => {
      const fIdx = fg.userData.floorIndex;
      const shell = fg.getObjectByName(`Exterior_Shell_F${fIdx}`);
      if (!shell) return;

      // Brighten base exterior walls & balcony slabs so dark shadows never obscure upgrades
      shell.children.forEach(ch => {
        if (ch.isMesh && ch.geometry && ch.geometry.type === 'BoxGeometry') {
          const p = ch.geometry.parameters;
          if (Math.abs(p.height - wallHt) < 0.08 && (p.width >= width - 0.5 || p.depth >= depth - 0.5)) {
            ch.material = wallMat;
          }
          if (Math.abs(p.height - 0.24) < 0.04 && p.depth >= 1.8 && p.depth <= 2.3) {
            ch.material = M.pureWhite;
          }
        }
      });

      ['AI_Front_Overlay', 'AI_Side_Overlay', 'AI_Extras_Overlay'].forEach(gName => {
        const old = shell.getObjectByName(gName);
        if (old) shell.remove(old);
      });

      const frontOverlay = new THREE.Group();
      frontOverlay.name = 'AI_Front_Overlay';
      const sideOverlay = new THREE.Group();
      sideOverlay.name = 'AI_Side_Overlay';
      const extrasOverlay = new THREE.Group();
      extrasOverlay.name = 'AI_Extras_Overlay';

      // 1. Skyline Curtain-Glass Pavilion
      if (extId === 'skyline-glass') {
        const curtain = new THREE.Mesh(new THREE.BoxGeometry(width - 0.4, wallHt - 0.14, 0.12), M.aiClearCurtainGlass);
        curtain.position.set(0, wallMidY, depth / 2 + 0.16);
        frontOverlay.add(curtain);

        const glowBack = new THREE.Mesh(new THREE.BoxGeometry(width - 1.0, wallHt - 0.4, 0.04), M.aiInteriorGlow);
        glowBack.position.set(0, wallMidY, depth / 2 + 0.09);
        frontOverlay.add(glowBack);

        for (let mx = -width / 2 + 0.4; mx <= width / 2 - 0.4; mx += 2.2) {
          const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.08, wallHt, 0.2), M.aiSilverMullion);
          mullion.position.set(mx, wallMidY, depth / 2 + 0.19);
          frontOverlay.add(mullion);
        }

        const brow = new THREE.Mesh(new THREE.BoxGeometry(width + 1.5, 0.2, depth + 1.7), M.pureWhite);
        brow.position.set(0, slabT + wallHt - 0.05, 0.4);
        sideOverlay.add(brow);

        [-1, 1].forEach(side => {
          const sGlass = new THREE.Mesh(new THREE.BoxGeometry(0.1, wallHt - 0.25, depth * 0.74), M.aiClearCurtainGlass);
          sGlass.position.set(side * (width / 2 + 0.15), wallMidY, 0);
          sideOverlay.add(sGlass);
        });

      // 2. Asymmetrical Cantilever Horizon
      } else if (extId === 'cantilever-horizon') {
        const dir = fIdx % 2 === 0 ? 1 : -1;
        const boxW = width * 0.60;
        const boxDepthExt = fIdx === 0 ? 0.95 : 2.35;
        const xOff = dir * (width * 0.21);

        const topLip = new THREE.Mesh(new THREE.BoxGeometry(boxW + 0.9, 0.26, boxDepthExt + 0.6), wallMat);
        topLip.position.set(xOff, slabT + wallHt - 0.08, depth / 2 + boxDepthExt / 2);
        topLip.castShadow = true;
        frontOverlay.add(topLip);

        const soffit = new THREE.Mesh(new THREE.BoxGeometry(boxW + 0.6, 0.06, boxDepthExt + 0.35), accentMat);
        soffit.position.set(xOff, slabT + wallHt - 0.23, depth / 2 + boxDepthExt / 2);
        frontOverlay.add(soffit);

        const sideCheek = new THREE.Mesh(new THREE.BoxGeometry(0.34, wallHt, boxDepthExt + 0.45), wallMat);
        sideCheek.position.set(xOff + dir * (boxW / 2 + 0.28), wallMidY, depth / 2 + boxDepthExt / 2);
        sideCheek.castShadow = true;
        frontOverlay.add(sideCheek);

        const ribbonGlow = new THREE.Mesh(new THREE.BoxGeometry(boxW + 0.7, 0.06, 0.08), M.aiWarmGlowStrip);
        ribbonGlow.position.set(xOff, slabT + 0.08, depth / 2 + boxDepthExt + 0.25);
        frontOverlay.add(ribbonGlow);

      // 3. Parametric Wave Louver Villa
      } else if (extId === 'parametric-wave') {
        const finCount = 6;
        for (let k = 0; k < finCount; k++) {
          const yFin = slabT + 0.45 + (k * (wallHt - 0.8)) / (finCount - 1);
          const waveDepth = 0.42 + Math.sin((k + fIdx * 1.4) * 0.9) * 0.26;
          const waveRibbon = new THREE.Mesh(
            new THREE.BoxGeometry(width + 1.0, 0.11, waveDepth),
            k % 2 === 0 ? wallMat : accentMat
          );
          waveRibbon.position.set(0, yFin, depth / 2 + (fIdx > 0 ? 1.85 : 0.35) + waveDepth * 0.3);
          waveRibbon.castShadow = true;
          frontOverlay.add(waveRibbon);
        }

        [-1, 1].forEach(side => {
          for (let k = 0; k < 4; k++) {
            const yFin = slabT + 0.6 + k * 0.72;
            const sFin = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.1, depth + 0.6), accentMat);
            sFin.position.set(side * (width / 2 + 0.18), yFin, 0.15);
            sideOverlay.add(sFin);
          }
        });

      // 4. Tropical Burmese Teak Pavilion
      } else if (extId === 'tropical-teak-fin') {
        for (let fx = -width / 2 + 0.5; fx <= -width / 2 + 4.3; fx += 0.34) {
          const fin = new THREE.Mesh(new THREE.BoxGeometry(0.1, wallHt - 0.1, 0.44), accentMat);
          fin.position.set(fx, wallMidY, depth / 2 + (fIdx > 0 ? 1.85 : 0.32));
          fin.castShadow = true;
          frontOverlay.add(fin);
        }
        for (let fx = width / 2 - 4.3; fx <= width / 2 - 0.5; fx += 0.34) {
          const fin = new THREE.Mesh(new THREE.BoxGeometry(0.1, wallHt - 0.1, 0.44), accentMat);
          fin.position.set(fx, wallMidY, depth / 2 + (fIdx > 0 ? 1.85 : 0.32));
          fin.castShadow = true;
          frontOverlay.add(fin);
        }

        const browBand = new THREE.Mesh(new THREE.BoxGeometry(width + 0.8, 0.22, depth + 0.8), wallMat);
        browBand.position.set(0, slabT + wallHt - 0.04, 0.2);
        sideOverlay.add(browBand);

      // 5. Biophilic Sky-Garden Residence
      } else if (extId === 'biophilic-skygarden') {
        const troughZ = depth / 2 + (fIdx > 0 ? 1.75 : 0.48);
        const trough = new THREE.Mesh(new THREE.BoxGeometry(width * 0.94, 0.52, 0.62), M.aiPlanterStone);
        trough.position.set(0, 0.45, troughZ);
        frontOverlay.add(trough);

        for (let bx = -width * 0.43; bx <= width * 0.43; bx += 0.82) {
          if (fIdx === 0 && Math.abs(bx + 0.2) < 2.2) continue;
          const foliageMat = Math.abs(Math.round(bx)) % 2 === 0 ? M.aiFoliageLush : M.aiFoliageBright;
          const shrub = new THREE.Mesh(new THREE.DodecahedronGeometry(0.4, 0), foliageMat);
          shrub.position.set(bx, 0.88, troughZ);
          frontOverlay.add(shrub);
        }

        [-1, 1].forEach(side => {
          for (let tz = -3.6; tz <= 3.6; tz += 1.4) {
            const slat = new THREE.Mesh(new THREE.BoxGeometry(0.12, wallHt, 0.22), accentMat);
            slat.position.set(side * (width / 2 + 0.18), wallMidY, tz);
            sideOverlay.add(slat);
          }
        });

      // 6. Contemporary Indian Jaali Villa
      } else if (extId === 'modern-jaali') {
        const panelZ = depth / 2 + (fIdx > 0 ? 1.85 : 0.35);
        [-width / 2 + 2.4, width / 2 - 2.4].forEach(px => {
          const frameOuter = new THREE.Mesh(new THREE.BoxGeometry(3.4, wallHt - 0.15, 0.26), accentMat);
          frameOuter.position.set(px, wallMidY, panelZ);
          frameOuter.castShadow = true;
          frontOverlay.add(frameOuter);

          for (let gx = -1.2; gx <= 1.2; gx += 0.6) {
            for (let gy = -1.1; gy <= 1.1; gy += 0.55) {
              const cell = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.32, 0.3), wallMat);
              cell.rotation.z = Math.PI / 4;
              cell.position.set(px + gx, wallMidY + gy, panelZ + 0.02);
              frontOverlay.add(cell);
            }
          }
        });

        const overhang = new THREE.Mesh(new THREE.BoxGeometry(width + 1.0, 0.24, 2.3), wallMat);
        overhang.position.set(0, slabT + wallHt - 0.08, depth / 2 + 1.05);
        frontOverlay.add(overhang);

      // 7. Minimalist Pearl & Gold Frame
      } else if (extId === 'pearl-champagne-frame') {
        const frameTop = new THREE.Mesh(new THREE.BoxGeometry(width + 1.1, 0.28, depth + 1.1), wallMat);
        frameTop.position.set(0, slabT + wallHt - 0.05, 0.3);
        sideOverlay.add(frameTop);

        const goldTrim = new THREE.Mesh(new THREE.BoxGeometry(width + 1.18, 0.08, depth + 1.18), accentMat);
        goldTrim.position.set(0, slabT + wallHt - 0.18, 0.3);
        sideOverlay.add(goldTrim);

        [-width / 2 - 0.28, 0, width / 2 + 0.28].forEach(bx => {
          const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.24, wallHt, 0.65), accentMat);
          pillar.position.set(bx, wallMidY, depth / 2 + (fIdx > 0 ? 1.8 : 0.32));
          pillar.castShadow = true;
          frontOverlay.add(pillar);
        });

      // 8. Sunlit Mediterranean Colonnade
      } else if (extId === 'mediterranean-colonnade') {
        const colCount = 5;
        const span = width - 1.2;
        const archZ = depth / 2 + (fIdx > 0 ? 1.82 : 0.46);

        for (let c = 0; c < colCount; c++) {
          const cx = -span / 2 + (span / (colCount - 1)) * c;
          const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, wallHt, 16), wallMat);
          col.position.set(cx, wallMidY, archZ);
          col.castShadow = true;
          frontOverlay.add(col);

          const cap = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.22, 0.66), accentMat);
          cap.position.set(cx, slabT + wallHt - 0.11, archZ);
          frontOverlay.add(cap);

          const base = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.24, 0.64), wallMat);
          base.position.set(cx, slabT + 0.12, archZ);
          frontOverlay.add(base);
        }

        const entablature = new THREE.Mesh(new THREE.BoxGeometry(width + 0.85, 0.34, 0.7), wallMat);
        entablature.position.set(0, slabT + wallHt - 0.08, archZ);
        frontOverlay.add(entablature);

      // 9. Nordic Oak & Daylight Loft
      } else if (extId === 'nordic-timber-glass') {
        const timberBay = new THREE.Mesh(new THREE.BoxGeometry(width * 0.44, wallHt - 0.1, 0.55), accentMat);
        timberBay.position.set(fIdx % 2 === 0 ? -width * 0.26 : width * 0.26, wallMidY, depth / 2 + 0.28);
        timberBay.castShadow = true;
        frontOverlay.add(timberBay);

        const cornerGlass = new THREE.Mesh(new THREE.BoxGeometry(width * 0.48, wallHt - 0.22, 0.14), M.aiClearCurtainGlass);
        cornerGlass.position.set(fIdx % 2 === 0 ? width * 0.24 : -width * 0.24, wallMidY, depth / 2 + 0.18);
        frontOverlay.add(cornerGlass);

        const cleanLine = new THREE.Mesh(new THREE.BoxGeometry(width + 0.9, 0.2, depth + 0.9), M.pureWhite);
        cleanLine.position.set(0, slabT + wallHt - 0.06, 0.25);
        sideOverlay.add(cleanLine);

      // 10. Smart Aero-Solar Residence
      } else if (extId === 'smart-solar-aero') {
        const ribTop = new THREE.Mesh(new THREE.BoxGeometry(width + 1.3, 0.24, depth + 1.4), M.pureWhite);
        ribTop.position.set(0, slabT + wallHt - 0.06, 0.38);
        sideOverlay.add(ribTop);

        const skyLine = new THREE.Mesh(new THREE.BoxGeometry(width + 1.36, 0.07, depth + 1.46), M.aiSkyAccent);
        skyLine.position.set(0, slabT + wallHt - 0.16, 0.38);
        sideOverlay.add(skyLine);

        const frontGlassBand = new THREE.Mesh(new THREE.BoxGeometry(width - 1.0, wallHt - 0.4, 0.12), M.aiClearCurtainGlass);
        frontGlassBand.position.set(0, wallMidY, depth / 2 + 0.18);
        frontOverlay.add(frontGlassBand);

        [-width / 2 - 0.54, width / 2 + 0.54].forEach(rx => {
          const aeroFin = new THREE.Mesh(new THREE.BoxGeometry(0.22, wallHt + slabT, 1.35), M.pureWhite);
          aeroFin.position.set(rx, wallMidY, depth / 2 + 0.45);
          sideOverlay.add(aeroFin);
        });
      }

      // Live Modern 3D Add-Ons (Work on top of ANY selected exterior)
      if (extras.planters && fIdx > 0 && extId !== 'biophilic-skygarden') {
        const pBox = new THREE.Mesh(new THREE.BoxGeometry(width * 0.52, 0.44, 0.5), M.aiPlanterStone);
        pBox.position.set(0, 0.42, depth / 2 + 1.65);
        extrasOverlay.add(pBox);
        for (let px = -width * 0.22; px <= width * 0.22; px += 0.85) {
          const plant = new THREE.Mesh(new THREE.DodecahedronGeometry(0.34, 0), M.aiFoliageLush);
          plant.position.set(px, 0.8, depth / 2 + 1.65);
          extrasOverlay.add(plant);
        }
      }

      if (extras.sunBreakers && fIdx > 0) {
        for (let sx = -width / 2 + 1.4; sx <= width / 2 - 1.4; sx += 2.6) {
          const fin = new THREE.Mesh(new THREE.BoxGeometry(0.08, wallHt - 0.3, 0.48), accentMat);
          fin.rotation.y = 0.35;
          fin.position.set(sx, wallMidY, depth / 2 + 1.9);
          extrasOverlay.add(fin);
        }
      }

      if (extras.entryCanopy && fIdx === 0) {
        const canopyGlass = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.12, 2.2), M.aiClearCurtainGlass);
        canopyGlass.position.set(-0.2, slabT + 3.02, depth / 2 + 1.15);
        extrasOverlay.add(canopyGlass);

        const canopyTrim = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.16, 2.3), accentMat);
        canopyTrim.position.set(-0.2, slabT + 3.12, depth / 2 + 1.15);
        extrasOverlay.add(canopyTrim);

        [-2.35, 1.95].forEach(cx => {
          const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.0, 10), M.aiSilverMullion);
          rod.rotation.x = Math.PI / 4;
          rod.position.set(cx, slabT + 3.7, depth / 2 + 0.85);
          extrasOverlay.add(rod);
        });
      }

      shell.add(frontOverlay);
      shell.add(sideOverlay);
      shell.add(extrasOverlay);
    });

    // Bright Rooftop Crown Upgrades (Including Modern Butterfly Aero Roof)
    if (roofGroup) {
      const oldRoofExtra = roofGroup.getObjectByName('AI_Roof_Overlay');
      if (oldRoofExtra) roofGroup.remove(oldRoofExtra);

      roofGroup.children.forEach(ch => {
        if (ch.isMesh && ch.geometry && ch.geometry.type === 'BoxGeometry' && Math.abs(ch.geometry.parameters.height - 0.34) < 0.04) {
          ch.material = M.pureWhite;
        }
      });

      const roofExtra = new THREE.Group();
      roofExtra.name = 'AI_Roof_Overlay';

      if (State.config.terraceFeature === 'butterfly-roof') {
        const leftWing = new THREE.Mesh(new THREE.BoxGeometry(width * 0.58, 0.22, depth + 1.4), M.pureWhite);
        leftWing.position.set(-width * 0.26, 3.15, 0);
        leftWing.rotation.z = -0.14;
        roofExtra.add(leftWing);

        const rightWing = new THREE.Mesh(new THREE.BoxGeometry(width * 0.58, 0.22, depth + 1.4), M.pureWhite);
        rightWing.position.set(width * 0.26, 3.15, 0);
        rightWing.rotation.z = 0.14;
        roofExtra.add(rightWing);
      } else if (extId === 'smart-solar-aero' || extId === 'parametric-wave') {
        const wing = new THREE.Mesh(new THREE.BoxGeometry(width + 2.4, 0.22, depth + 2.2), M.pureWhite);
        wing.position.set(0, 3.25, 0.3);
        wing.rotation.x = -0.05;
        roofExtra.add(wing);

        const wingTrim = new THREE.Mesh(new THREE.BoxGeometry(width + 2.46, 0.08, 0.1), M.aiSkyAccent);
        wingTrim.position.set(0, 3.16, depth / 2 + 1.38);
        roofExtra.add(wingTrim);
      } else if (extId === 'mediterranean-colonnade') {
        const cornice = new THREE.Mesh(new THREE.BoxGeometry(width + 1.6, 0.42, depth + 1.6), wallMat);
        cornice.position.set(0, 1.35, 0);
        roofExtra.add(cornice);
      }

      if (roofExtra.children.length > 0) {
        roofGroup.add(roofExtra);
      }
    }

    applyBrightStudioDaylightBoost();
    syncFrontOverlayVisibility(State.activeInspectionMode || 'exterior');
  }

  function syncFrontOverlayVisibility(mode) {
    if (!houseRoot || houseRoot.children.length === 0) return;
    const villa = houseRoot.children[0];
    const showFront = (mode === 'exterior');
    villa.traverse(obj => {
      if (obj.name === 'AI_Front_Overlay' || obj.name === 'AI_Extras_Overlay') {
        obj.visible = showFront;
      }
    });
  }

  // Mount Live Customizer Tab (All 10 Looks + Bright Swatches + Rooftop + 3D Add-Ons)
  function mountLiveCustomizerUI() {
    const container = document.getElementById('ai-tab-studio-content');
    if (!container || container.dataset.mounted === 'true') return;
    container.dataset.mounted = 'true';

    const wallSwatchesHtml = Object.entries(AI.wallFinishes || {}).map(([key, info]) => `
      <button type="button" class="ai-wall-swatch" data-wall="${key}" title="${info.label}"
        style="width:32px;height:32px;border-radius:50%;background:${info.hex};border:2px solid #ffffff;cursor:pointer;transition:transform 0.15s;"></button>
    `).join('');

    const accentSwatchesHtml = Object.entries(AI.accentFinishes || {}).map(([key, info]) => `
      <button type="button" class="ai-accent-swatch" data-accent="${key}" title="${info.label}"
        style="width:32px;height:32px;border-radius:50%;background:${info.hex};border:2px solid #ffffff;cursor:pointer;transition:transform 0.15s;"></button>
    `).join('');

    const stylePillsHtml = (AI.catalog || []).map(bp => `
      <button type="button" class="ai-style-quick-btn" data-style-id="${bp.id}"
        style="border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;font-size:10.5px;font-weight:700;cursor:pointer;text-align:left;background:#ffffff;color:#0f172a;">
        ${bp.name}
      </button>
    `).join('');

    container.innerHTML = `
      <div style="margin-bottom:13px;">
        <div style="font-size:10.5px;font-weight:800;color:#475569;margin-bottom:7px;">DAYLIGHT EXTERIOR WALL FINISH</div>
        <div style="display:flex;gap:9px;flex-wrap:wrap;">${wallSwatchesHtml}</div>
      </div>

      <div style="margin-bottom:13px;">
        <div style="font-size:10.5px;font-weight:800;color:#475569;margin-bottom:7px;">MODERN CLADDING & FIN ACCENT</div>
        <div style="display:flex;gap:9px;flex-wrap:wrap;">${accentSwatchesHtml}</div>
      </div>

      <div style="margin-bottom:13px;">
        <div style="font-size:10.5px;font-weight:800;color:#475569;margin-bottom:7px;">ROOFTOP CROWN UPGRADE</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
          <button type="button" class="ai-roof-pill" data-roof="pergola-lounge" style="border:1px solid #cbd5e1;border-radius:8px;padding:7px;font-size:11px;font-weight:700;cursor:pointer;">Teak Sky Pergola</button>
          <button type="button" class="ai-roof-pill" data-roof="infinity-deck" style="border:1px solid #cbd5e1;border-radius:8px;padding:7px;font-size:11px;font-weight:700;cursor:pointer;">Plunge Pool Deck</button>
          <button type="button" class="ai-roof-pill" data-roof="solar-canopy" style="border:1px solid #cbd5e1;border-radius:8px;padding:7px;font-size:11px;font-weight:700;cursor:pointer;">Solar Pavilion</button>
          <button type="button" class="ai-roof-pill" data-roof="butterfly-roof" style="border:1px solid #cbd5e1;border-radius:8px;padding:7px;font-size:11px;font-weight:700;cursor:pointer;">Butterfly Aero Roof</button>
        </div>
      </div>

      <div style="margin-bottom:14px;">
        <div style="font-size:10.5px;font-weight:800;color:#475569;margin-bottom:7px;">LIVE 3D MODERN ADD-ONS (FLOOR-LOCKED)</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
          <button type="button" class="ai-extra-toggle" data-extra="planters" style="border:1px solid #cbd5e1;border-radius:8px;padding:8px 6px;font-size:11px;font-weight:700;cursor:pointer;"><i class="fa-solid fa-leaf"></i> Balcony Planters</button>
          <button type="button" class="ai-extra-toggle" data-extra="sunBreakers" style="border:1px solid #cbd5e1;border-radius:8px;padding:8px 6px;font-size:11px;font-weight:700;cursor:pointer;"><i class="fa-solid fa-bars"></i> Sun-Breaker Fins</button>
          <button type="button" class="ai-extra-toggle" data-extra="entryCanopy" style="border:1px solid #cbd5e1;border-radius:8px;padding:8px 6px;font-size:11px;font-weight:700;cursor:pointer;"><i class="fa-solid fa-archway"></i> Glass Entry Canopy</button>
          <button type="button" class="ai-extra-toggle" data-extra="brightStudioLight" style="border:1px solid #cbd5e1;border-radius:8px;padding:8px 6px;font-size:11px;font-weight:700;cursor:pointer;"><i class="fa-solid fa-sun"></i> Bright Studio Light</button>
        </div>
      </div>

      <div>
        <div style="font-size:10.5px;font-weight:800;color:#475569;margin-bottom:7px;">QUICK-SWITCH ALL 10 MODERN EXTERIORS</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">${stylePillsHtml}</div>
      </div>
    `;

    container.querySelectorAll('.ai-wall-swatch').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (AI.pushUndo) AI.pushUndo();
        AI.compareOriginal = false;
        if (!State.config.aiExteriorId) State.config.aiExteriorId = 'skyline-glass';
        State.config.aiWallFinish = e.currentTarget.dataset.wall;
        if (AI.rebuild3D) AI.rebuild3D();
      });
    });

    container.querySelectorAll('.ai-accent-swatch').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (AI.pushUndo) AI.pushUndo();
        AI.compareOriginal = false;
        if (!State.config.aiExteriorId) State.config.aiExteriorId = 'skyline-glass';
        State.config.aiAccentFinish = e.currentTarget.dataset.accent;
        if (AI.rebuild3D) AI.rebuild3D();
      });
    });

    container.querySelectorAll('.ai-roof-pill').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (AI.pushUndo) AI.pushUndo();
        AI.compareOriginal = false;
        if (!State.config.aiExteriorId) State.config.aiExteriorId = 'skyline-glass';
        State.config.terraceFeature = e.currentTarget.dataset.roof;
        if (AI.rebuild3D) AI.rebuild3D();
      });
    });

    container.querySelectorAll('.ai-extra-toggle').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const key = e.currentTarget.dataset.extra;
        if (AI.pushUndo) AI.pushUndo();
        AI.compareOriginal = false;
        if (!State.config.aiExteriorId) State.config.aiExteriorId = 'skyline-glass';
        State.config.aiExtras[key] = !State.config.aiExtras[key];
        if (AI.rebuild3D) AI.rebuild3D();
      });
    });

    container.querySelectorAll('.ai-style-quick-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const bp = (AI.catalog || []).find(x => x.id === e.currentTarget.dataset.styleId);
        if (!bp) return;
        if (AI.pushUndo) AI.pushUndo();
        AI.compareOriginal = false;
        State.config.aiExteriorId = bp.id;
        State.config.aiWallFinish = bp.wallFinish;
        State.config.aiAccentFinish = bp.accentFinish;
        State.config.terraceFeature = bp.terraceFeature;
        if (AI.rebuild3D) AI.rebuild3D();
      });
    });

    syncCustomizerUI();
  }

  function syncCustomizerUI() {
    document.querySelectorAll('.ai-wall-swatch').forEach(btn => {
      const active = btn.dataset.wall === State.config.aiWallFinish;
      btn.style.outline = active ? '2.5px solid #0284c7' : '1px solid #cbd5e1';
      btn.style.transform = active ? 'scale(1.12)' : 'scale(1)';
    });
    document.querySelectorAll('.ai-accent-swatch').forEach(btn => {
      const active = btn.dataset.accent === State.config.aiAccentFinish;
      btn.style.outline = active ? '2.5px solid #0284c7' : '1px solid #cbd5e1';
      btn.style.transform = active ? 'scale(1.12)' : 'scale(1)';
    });
    document.querySelectorAll('.ai-roof-pill').forEach(btn => {
      const active = btn.dataset.roof === State.config.terraceFeature;
      btn.style.background = active ? '#0284c7' : '#f1f5f9';
      btn.style.color = active ? '#ffffff' : '#334155';
    });
    document.querySelectorAll('.ai-extra-toggle').forEach(btn => {
      const key = btn.dataset.extra;
      const on = Boolean(State.config.aiExtras && State.config.aiExtras[key]);
      btn.style.background = on ? '#059669' : '#f1f5f9';
      btn.style.color = on ? '#ffffff' : '#334155';
      btn.style.borderColor = on ? '#059669' : '#cbd5e1';
    });
    document.querySelectorAll('.ai-style-quick-btn').forEach(btn => {
      const active = btn.dataset.styleId === State.config.aiExteriorId;
      btn.style.background = active ? '#0284c7' : '#ffffff';
      btn.style.color = active ? '#ffffff' : '#0f172a';
      btn.style.borderColor = active ? '#0284c7' : '#cbd5e1';
    });
  }

  // Register Step 3 Hooks onto window.BuildSphereAI
  AI.onReapply3D = sculptModernExterior3D;
  AI.onSyncInspection = syncFrontOverlayVisibility;
  AI.onSyncCustomizerUI = syncCustomizerUI;

  const bootStep3 = () => {
    mountLiveCustomizerUI();
    setTimeout(mountLiveCustomizerUI, 550);
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootStep3);
  } else {
    bootStep3();
  }
})();
window.BUILDSPHERE_AI_ENDPOINT = 'http://127.0.0.1:8000/api/ai-architect';
// ==========================================================================
// 18D. VARIETY & LIVE-STATUS FIX (STOPS REPEATED DESIGNS + SHOWS GEMINI STATUS)
// Paste at the very bottom of app.js (below window.BUILDSPHERE_AI_ENDPOINT)
// ==========================================================================
(function upgradeAIStudioVarietyAndStatus() {
  if (window._aiStudioVarietyFixReady || !window.BuildSphereAI) return;
  window._aiStudioVarietyFixReady = true;

  const AI = window.BuildSphereAI;
  AI.recentlyShownIds = AI.recentlyShownIds || [];

  function shuffleCopy(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function pickFreshLocalOptions(promptText, lockedFloors, lockedBhk) {
    const text = (promptText || '').toLowerCase();
    const overrides = {};
    if (/\b(pool|plunge|infinity)\b/.test(text)) overrides.terraceFeature = 'infinity-deck';
    else if (/\b(solar|panel)\b/.test(text)) overrides.terraceFeature = 'solar-canopy';
    else if (/\b(butterfly|sloped|angled)\b/.test(text)) overrides.terraceFeature = 'butterfly-roof';
    else if (/\b(pergola|lounge)\b/.test(text)) overrides.terraceFeature = 'pergola-lounge';

    if (/\b(plant|green|garden|eco)\b/.test(text)) overrides.planters = true;
    if (/\b(fin|louver|shade|sun)\b/.test(text)) overrides.sunBreakers = true;

    const catalog = Array.isArray(AI.catalog) ? AI.catalog : [];
    const activeId = State.config.aiExteriorId;

    if (AI.recentlyShownIds.length >= Math.max(catalog.length - 3, 4)) {
      AI.recentlyShownIds = activeId ? [activeId] : [];
    }

    const scored = shuffleCopy(catalog).map(bp => {
      let score = Math.random() * 4;
      (bp.keywords || []).forEach(kw => {
        if (text.includes(kw)) score += 12;
      });
      if (bp.id === activeId) score -= 40;
      if (AI.recentlyShownIds.includes(bp.id)) score -= 28;
      return { bp, score };
    });

    scored.sort((a, b) => b.score - a.score);
    const chosen = scored.slice(0, 4).map(({ bp }) => ({
      ...bp,
      appliedOverrides: { ...overrides },
      lockedFloors,
      lockedBhk,
      effectiveTerrace: overrides.terraceFeature || bp.terraceFeature
    }));

    chosen.forEach(c => {
      if (!AI.recentlyShownIds.includes(c.id)) AI.recentlyShownIds.push(c.id);
    });
    return chosen;
  }

  function addFreshDesignsButton() {
    const bar = document.getElementById('ai-quick-chips-bar');
    if (!bar || document.getElementById('btn-ai-fresh-batch')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'btn-ai-fresh-batch';
    btn.style.cssText = 'background:#0284c7;color:#ffffff;border:none;border-radius:999px;padding:4px 10px;font-size:10px;font-weight:800;cursor:pointer;';
    btn.innerHTML = '<i class="fa-solid fa-shuffle"></i> 4 New Styles';
    btn.addEventListener('click', () => {
      AI.onChatPrompt?.('Show me 4 completely different modern exterior designs I have not seen yet');
    });
    bar.prepend(btn);
  }

  AI.onChatPrompt = async function (rawPrompt) {
    const prompt = (rawPrompt || '').trim();
    if (!prompt) return;

    AI.switchTab('chat');
    AI.appendBubble('user', prompt.replace(/</g, '&lt;').replace(/>/g, '&gt;'));

    const thinking = AI.appendBubble(
      'ai',
      '<span style="color:#0284c7;"><i class="fa-solid fa-sparkles fa-spin"></i> Generating 4 fresh modern exterior designs...</span>'
    );

    const lockedFloors = Math.min(Math.max(parseInt(State.config.floors, 10) || 2, 1), 4);
    const lockedBhk = parseInt(State.config.bhk, 10) || 3;
    const allIds = (AI.catalog || []).map(a => a.id);

    // Send shuffled unseen styles first so Gemini stops repeating the same top 4
    const unseenIds = shuffleCopy(allIds.filter(id => !AI.recentlyShownIds.includes(id) && id !== State.config.aiExteriorId));
    const orderedIds = unseenIds.length >= 4 ? unseenIds : shuffleCopy(allIds);

    let replyText = '';
    let options = [];
    let statusBadge = '';

    const endpoint = typeof window.BUILDSPHERE_AI_ENDPOINT === 'string' ? window.BUILDSPHERE_AI_ENDPOINT.trim() : '';

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: `${prompt}. IMPORTANT: Pick 4 fresh designs and avoid repeating: ${AI.recentlyShownIds.slice(-6).join(', ') || 'none'}.`,
            currentConfig: State.config,
            lockedStructure: { floors: lockedFloors, bhk: lockedBhk },
            exteriorOnly: true,
            brightDaylightOnly: true,
            availableArchetypes: orderedIds
          })
        });

        if (res.ok) {
          const payload = await res.json();
          if (payload && Array.isArray(payload.options) && payload.options.length > 0) {
            options = payload.options.map(opt => ({
              ...opt,
              lockedFloors,
              lockedBhk,
              effectiveTerrace: opt.effectiveTerrace || opt.terraceFeature || 'pergola-lounge'
            }));
            options.forEach(o => {
              if (!AI.recentlyShownIds.includes(o.id)) AI.recentlyShownIds.push(o.id);
            });
            if (AI.recentlyShownIds.length >= Math.max(allIds.length - 2, 4)) {
              AI.recentlyShownIds = options.map(o => o.id);
            }
            replyText = payload.replyText || `Generated 4 fresh designs for your locked ${lockedFloors}-Floor ${lockedBhk} BHK house:`;
            statusBadge = `<div style="display:inline-flex;align-items:center;gap:5px;background:#dcfce7;color:#15803d;border:1px solid #86efac;border-radius:999px;padding:2px 8px;font-size:10px;font-weight:800;margin-bottom:6px;"><i class="fa-solid fa-bolt"></i> Gemini Live (${payload.model || 'API'})</div>`;
          } else {
            throw new Error('Empty options returned from server');
          }
        } else {
          const errText = await res.text();
          throw new Error(`HTTP ${res.status}: ${errText.slice(0, 120)}`);
        }
      } catch (err) {
        console.warn('Gemini backend error:', err);
        statusBadge = `<div style="display:inline-flex;align-items:center;gap:5px;background:#fef3c7;color:#b45309;border:1px solid #fcd34d;border-radius:999px;padding:2px 8px;font-size:10px;font-weight:800;margin-bottom:6px;"><i class="fa-solid fa-triangle-exclamation"></i> Local Fallback (${String(err.message || err).slice(0, 58)})</div>`;
      }
    } else {
      statusBadge = '<div style="display:inline-flex;align-items:center;gap:5px;background:#e2e8f0;color:#475569;border-radius:999px;padding:2px 8px;font-size:10px;font-weight:800;margin-bottom:6px;">Local Mode (No Backend URL)</div>';
    }

    if (options.length === 0) {
      options = pickFreshLocalOptions(prompt, lockedFloors, lockedBhk);
      replyText = `Here are <strong>4 fresh modern exterior designs</strong> for your locked <strong>${lockedFloors}-Floor ${lockedBhk} BHK</strong> house:`;
    }

    if (thinking && thinking.parentElement) thinking.parentElement.remove();

    const bubble = AI.appendBubble('ai', `${statusBadge}<div style="margin-bottom:9px;">${replyText}</div>`);
    if (!bubble) return;

    const grid = document.createElement('div');
    grid.style.cssText = 'display:grid;grid-template-columns:1fr;gap:9px;';

    options.forEach(opt => {
      const isCurrent = State.config.aiExteriorId === opt.id;
      const wallHex = (opt.palette && opt.palette[0]) || '#f8fafc';
      const accHex = (opt.palette && opt.palette[1]) || '#0284c7';
      const card = document.createElement('div');
      card.style.cssText = 'background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;';

      card.innerHTML = `
        <div style="padding:10px 11px;background:linear-gradient(135deg,${wallHex},${accHex}33);border-bottom:1px solid #e2e8f0;display:flex;justify-content:space-between;align-items:center;">
          <span style="background:rgba(255,255,255,0.92);border:1px solid #0284c7;color:#0369a1;font-size:9.5px;font-weight:800;padding:2px 8px;border-radius:999px;">${opt.tag || 'Modern 2026'}</span>
          <span style="background:rgba(15,23,42,0.82);color:#fff;font-size:9.5px;font-weight:700;padding:2px 8px;border-radius:999px;">${opt.lockedFloors}F • ${opt.lockedBhk} BHK</span>
        </div>
        <div style="padding:9px 10px;">
          <div style="font-size:12.5px;font-weight:800;color:#0f172a;margin-bottom:3px;">${opt.name}</div>
          <div style="font-size:10.5px;color:#475569;line-height:1.38;margin-bottom:8px;">${opt.summary}</div>
          <div style="font-size:10px;color:#64748b;margin-bottom:8px;">
            Wall: <strong>${opt.wallFinish || 'pure-white'}</strong> • Accent: <strong>${opt.accentFinish || 'burmese-teak'}</strong> • Roof: <strong>${opt.effectiveTerrace || 'pergola-lounge'}</strong>
          </div>
          <button type="button" class="ai-apply-card-btn" data-ext-id="${opt.id}" style="width:100%;background:${isCurrent ? '#059669' : 'linear-gradient(135deg,#0284c7,#2563eb)'};color:#fff;border:none;border-radius:8px;padding:7px 10px;font-size:11.5px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;">
            <i class="fa-solid ${isCurrent ? 'fa-check' : 'fa-wand-magic-sparkles'}"></i> ${isCurrent ? 'Applied to 3D' : 'Apply to 3D'}
          </button>
        </div>
      `;

      card.querySelector('.ai-apply-card-btn')?.addEventListener('click', () => {
        if (AI.pushUndo) AI.pushUndo();
        AI.compareOriginal = false;
        const ov = opt.appliedOverrides || {};
        State.config.aiExteriorId = opt.id || null;
        State.config.aiWallFinish = opt.wallFinish || 'pure-white';
        State.config.aiAccentFinish = opt.accentFinish || 'burmese-teak';
        State.config.terraceFeature = opt.effectiveTerrace || opt.terraceFeature || 'pergola-lounge';
        if (!State.config.aiExtras) State.config.aiExtras = { planters: false, sunBreakers: false, entryCanopy: true, brightStudioLight: true };
        if (typeof ov.planters === 'boolean') State.config.aiExtras.planters = ov.planters;
        if (typeof ov.sunBreakers === 'boolean') State.config.aiExtras.sunBreakers = ov.sunBreakers;
        const labelEl = document.getElementById('label-house-model');
        if (labelEl) labelEl.textContent = `${opt.name} (${State.config.floors}F • ${State.config.bhk} BHK)`;
        if (AI.rebuild3D) AI.rebuild3D();
        if (typeof showSnapshotToast === 'function') showSnapshotToast(`Applied "${opt.name}" to your 3D house!`);
      });

      grid.appendChild(card);
    });

    bubble.appendChild(grid);
    const feed = document.getElementById('ai-chat-messages');
    if (feed) feed.scrollTop = feed.scrollHeight;
  };

  addFreshDesignsButton();
  setTimeout(addFreshDesignsButton, 600);
})();
// ==========================================================================
// 18E. UNLIMITED 3D EXTERIOR DNA SCULPTOR (STEP 2 OF DNA UPGRADE)
// Paste directly at the bottom of app.js (below Section 18D) — zero deletions
// ==========================================================================
(function initAIStudioStep5DNASculptor() {
  if (window._aiStudioStep5DNAReady) return;
  if (!window.BuildSphereAI) {
    console.warn('BuildSphereAI (Sections 18A–18D) must be loaded before Section 18E.');
    return;
  }
  window._aiStudioStep5DNAReady = true;

  const AI = window.BuildSphereAI;
  State.config.aiExteriorDNA = State.config.aiExteriorDNA || null;

  // Safely parse any #RRGGBB hex string into a Three.js integer color
  function parseHexColor(hexStr, fallbackHex) {
    if (typeof hexStr === 'string' && /^#[0-9a-fA-F]{6}$/.test(hexStr.trim())) {
      return parseInt(hexStr.trim().slice(1), 16);
    }
    return fallbackHex;
  }

  function clamp(val, min, max, fallback) {
    const n = Number(val);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, n));
  }

  // Build fresh PBR materials directly from Gemini's custom hex palette
  function createDNAMaterials(dna) {
    const wallHex = parseHexColor(dna.wallHex, 0xf8fafc);
    const accentHex = parseHexColor(dna.accentHex, 0xc47e3e);
    const trimHex = parseHexColor(dna.trimHex, 0xcbd5e1);
    const glassHex = parseHexColor(dna.glassTintHex, 0x93c5fd);

    return {
      wall: new THREE.MeshStandardMaterial({ color: wallHex, roughness: 0.30, metalness: 0.04 }),
      accent: new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.36, metalness: 0.14 }),
      trim: new THREE.MeshStandardMaterial({ color: trimHex, roughness: 0.24, metalness: 0.68 }),
      glass: new THREE.MeshPhysicalMaterial({
        color: glassHex,
        metalness: 0.08,
        roughness: 0.05,
        transparent: true,
        opacity: 0.48,
        transmission: 0.72
      }),
      glow: new THREE.MeshStandardMaterial({
        color: 0xfff3c4,
        emissive: dna.facadeMode === 'diagrid' || dna.roofType === 'solar-wing' ? 0x38bdf8 : 0xffd166,
        emissiveIntensity: 0.92,
        roughness: 0.2
      }),
      planterBox: new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.45 }),
      foliageA: new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.78 }),
      foliageB: new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.75 }),
      poolWater: new THREE.MeshPhysicalMaterial({
        color: 0x06b6d4,
        metalness: 0.05,
        roughness: 0.08,
        transparent: true,
        opacity: 0.78
      }),
      solarCell: new THREE.MeshStandardMaterial({ color: 0x1e3a8a, metalness: 0.55, roughness: 0.22 })
    };
  }

  // Keep studio lighting bright so custom colors and silhouettes stay crisp in daylight
  function boostDaylightForDNA() {
    if (typeof applyTimeOfDayLighting === 'function') {
      const h = typeof State.sunTimeHours === 'number' ? State.sunTimeHours : 10.5;
      if (h < 8.0 || h > 16.5) applyTimeOfDayLighting(10.5);
    }
    if (scene) {
      const hemi = scene.children.find(o => o.isHemisphereLight);
      if (hemi) hemi.intensity = Math.max(hemi.intensity, 1.08);
      const dir = scene.children.find(o => o.isDirectionalLight);
      if (dir) dir.intensity = Math.max(dir.intensity, 1.48);
    }
    if (renderer) {
      renderer.toneMappingExposure = Math.max(renderer.toneMappingExposure || 1.25, 1.28);
    }
  }

  // Build balcony edge & railing profile based on dna.balconyStyle
  function addDNABalconyProfile(frontOverlay, dna, mats, width, depth, slabT, fIdx, overhang) {
    if (fIdx === 0) return;
    const zEdge = depth / 2 + Math.max(1.75, overhang * 0.85);
    const style = dna.balconyStyle || 'frameless-glass';

    if (style === 'frameless-glass') {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(width * 0.92, 1.02, 0.06), mats.glass);
      rail.position.set(0, slabT + 0.54, zEdge);
      frontOverlay.add(rail);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(width * 0.93, 0.05, 0.09), mats.trim);
      cap.position.set(0, slabT + 1.06, zEdge);
      frontOverlay.add(cap);
    } else if (style === 'horizontal-rails') {
      for (let r = 0; r < 4; r++) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(width * 0.92, 0.05, 0.06), mats.trim);
        bar.position.set(0, slabT + 0.25 + r * 0.25, zEdge);
        frontOverlay.add(bar);
      }
      for (let px = -width * 0.44; px <= width * 0.44; px += 2.2) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.05, 0.06), mats.accent);
        post.position.set(px, slabT + 0.54, zEdge);
        frontOverlay.add(post);
      }
    } else if (style === 'planter-trough') {
      const box = new THREE.Mesh(new THREE.BoxGeometry(width * 0.94, 0.56, 0.58), mats.planterBox);
      box.position.set(0, slabT + 0.30, zEdge);
      frontOverlay.add(box);
      for (let bx = -width * 0.42; bx <= width * 0.42; bx += 0.9) {
        const bush = new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.38, 0),
          Math.abs(Math.round(bx)) % 2 === 0 ? mats.foliageA : mats.foliageB
        );
        bush.position.set(bx, slabT + 0.74, zEdge);
        frontOverlay.add(bush);
      }
    } else if (style === 'curved-slab') {
      const curveLip = new THREE.Mesh(
        new THREE.CylinderGeometry(width * 0.51, width * 0.51, 0.22, 24, 1, false, -Math.PI / 2, Math.PI),
        mats.wall
      );
      curveLip.scale.set(1, 1, 0.22);
      curveLip.position.set(0, slabT + 0.08, depth / 2 + 1.35);
      frontOverlay.add(curveLip);

      const curveRail = new THREE.Mesh(
        new THREE.CylinderGeometry(width * 0.50, width * 0.50, 0.98, 24, 1, true, -Math.PI / 2, Math.PI),
        mats.glass
      );
      curveRail.scale.set(1, 1, 0.22);
      curveRail.position.set(0, slabT + 0.62, depth / 2 + 1.35);
      frontOverlay.add(curveRail);
    }
  }

  // Build one of 10 parametric 3D facade geometry systems per floor
  function buildDNAFacadeForFloor(frontOverlay, sideOverlay, dna, mats, dims, fIdx) {
    const { width, depth, wallHt, slabT, wallMidY } = dims;
    const mode = dna.facadeMode || 'curtain-glass';
    const overhang = clamp(dna.overhangDepth, 0.6, 2.6, 1.4);
    const finDensity = Math.round(clamp(dna.finDensity, 4, 14, 8));
    const staggerShift = clamp(dna.staggerShift, 0.0, 1.8, 0.7);
    const frontZ = depth / 2 + (fIdx > 0 ? Math.max(1.75, overhang * 0.8) : 0.34);

    if (mode === 'diagrid') {
      const bays = Math.max(4, Math.min(10, Math.round(finDensity * 0.75)));
      const bayW = (width - 0.6) / bays;
      const diagLen = Math.hypot(bayW, wallHt - 0.16);
      const angle = Math.atan2(bayW, wallHt - 0.16);

      const glassBack = new THREE.Mesh(new THREE.BoxGeometry(width - 0.5, wallHt - 0.14, 0.10), mats.glass);
      glassBack.position.set(0, wallMidY, depth / 2 + 0.18);
      frontOverlay.add(glassBack);

      for (let i = 0; i < bays; i++) {
        const cx = -width / 2 + 0.3 + bayW * (i + 0.5);
        [-1, 1].forEach(dir => {
          const strut = new THREE.Mesh(new THREE.BoxGeometry(0.14, diagLen, 0.24), mats.accent);
          strut.position.set(cx, wallMidY, depth / 2 + 0.34);
          strut.rotation.z = dir * angle;
          strut.castShadow = true;
          frontOverlay.add(strut);
        });
      }
      const band = new THREE.Mesh(new THREE.BoxGeometry(width + overhang, 0.22, depth + overhang), mats.trim);
      band.position.set(0, slabT + wallHt - 0.06, overhang * 0.25);
      sideOverlay.add(band);

    } else if (mode === 'cantilever' || mode === 'staggered') {
      const dir = fIdx % 2 === 0 ? 1 : -1;
      const shiftX = dir * Math.max(0.65, staggerShift);
      const proj = mode === 'cantilever' ? Math.max(1.3, overhang) : Math.max(0.9, overhang * 0.78);
      const boxW = mode === 'cantilever' ? width * 0.64 : width * 0.78;
      const xCenter = mode === 'cantilever' ? dir * (width * 0.19) : shiftX;

      const topSlab = new THREE.Mesh(new THREE.BoxGeometry(boxW + 0.7, 0.28, proj + 0.5), mats.wall);
      topSlab.position.set(xCenter, slabT + wallHt - 0.08, depth / 2 + proj / 2);
      topSlab.castShadow = true;
      frontOverlay.add(topSlab);

      const soffit = new THREE.Mesh(new THREE.BoxGeometry(boxW + 0.5, 0.08, proj + 0.3), mats.accent);
      soffit.position.set(xCenter, slabT + wallHt - 0.24, depth / 2 + proj / 2);
      frontOverlay.add(soffit);

      const cheekSide = mode === 'cantilever' ? [dir] : [-1, 1];
      cheekSide.forEach(sd => {
        const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.32, wallHt, proj + 0.4), mats.wall);
        cheek.position.set(xCenter + sd * (boxW / 2 + 0.22), wallMidY, depth / 2 + proj / 2);
        cheek.castShadow = true;
        frontOverlay.add(cheek);
      });

      const ribbonWin = new THREE.Mesh(new THREE.BoxGeometry(boxW - 0.2, wallHt - 0.55, 0.10), mats.glass);
      ribbonWin.position.set(xCenter, wallMidY, depth / 2 + 0.22);
      frontOverlay.add(ribbonWin);

    } else if (mode === 'wave-louvers') {
      const count = Math.max(5, Math.min(10, finDensity));
      for (let k = 0; k < count; k++) {
        const yFin = slabT + 0.38 + (k * (wallHt - 0.72)) / (count - 1);
        const waveZ = 0.35 + Math.sin((k + fIdx * 1.35) * 0.95) * (0.28 + overhang * 0.14);
        const ribbon = new THREE.Mesh(
          new THREE.BoxGeometry(width + overhang * 0.7, 0.11, Math.max(0.24, waveZ)),
          k % 2 === 0 ? mats.wall : mats.accent
        );
        ribbon.position.set(0, yFin, frontZ + waveZ * 0.28);
        ribbon.castShadow = true;
        frontOverlay.add(ribbon);
      }

    } else if (mode === 'vertical-fins' || mode === 'brise-soleil') {
      const finCount = Math.max(6, Math.min(14, finDensity));
      const span = width - 1.0;
      for (let i = 0; i < finCount; i++) {
        const fx = -span / 2 + (span / (finCount - 1)) * i;
        if (fIdx === 0 && Math.abs(fx) < 2.1) continue;
        const fin = new THREE.Mesh(
          new THREE.BoxGeometry(mode === 'brise-soleil' ? 0.12 : 0.10, wallHt - 0.12, 0.48 + overhang * 0.12),
          i % 3 === 0 ? mats.trim : mats.accent
        );
        fin.position.set(fx, wallMidY, frontZ);
        if (mode === 'brise-soleil') fin.rotation.y = 0.42;
        fin.castShadow = true;
        frontOverlay.add(fin);
      }
      const ledge = new THREE.Mesh(new THREE.BoxGeometry(width + overhang * 0.65, 0.22, depth + overhang * 0.65), mats.wall);
      ledge.position.set(0, slabT + wallHt - 0.05, overhang * 0.2);
      sideOverlay.add(ledge);

    } else if (mode === 'jaali-screen') {
      const cols = Math.max(4, Math.min(8, Math.round(finDensity * 0.6)));
      [-width * 0.32, width * 0.32].forEach(px => {
        const screenW = width * 0.28;
        const frame = new THREE.Mesh(new THREE.BoxGeometry(screenW, wallHt - 0.16, 0.24), mats.accent);
        frame.position.set(px, wallMidY, frontZ);
        frame.castShadow = true;
        frontOverlay.add(frame);

        for (let c = 0; c < cols; c++) {
          for (let r = 0; r < 4; r++) {
            const dx = -screenW * 0.38 + (c / Math.max(1, cols - 1)) * (screenW * 0.76);
            const dy = -1.0 + r * 0.66;
            const diamond = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.28), mats.wall);
            diamond.rotation.z = Math.PI / 4;
            diamond.position.set(px + dx, wallMidY + dy, frontZ + 0.02);
            frontOverlay.add(diamond);
          }
        }
      });

    } else if (mode === 'colonnade') {
      const colCount = Math.max(4, Math.min(8, Math.round(finDensity * 0.65)));
      const span = width - 1.2;
      for (let c = 0; c < colCount; c++) {
        const cx = -span / 2 + (span / (colCount - 1)) * c;
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, wallHt, 16), mats.wall);
        col.position.set(cx, wallMidY, frontZ);
        col.castShadow = true;
        frontOverlay.add(col);

        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.20, 0.64), mats.accent);
        cap.position.set(cx, slabT + wallHt - 0.10, frontZ);
        frontOverlay.add(cap);
      }
      const beam = new THREE.Mesh(new THREE.BoxGeometry(width + overhang * 0.5, 0.32, 0.66), mats.trim);
      beam.position.set(0, slabT + wallHt - 0.06, frontZ);
      frontOverlay.add(beam);

    } else if (mode === 'ribbon-bands') {
      const bandTop = new THREE.Mesh(new THREE.BoxGeometry(width + overhang, 0.28, depth + overhang), mats.wall);
      bandTop.position.set(0, slabT + wallHt - 0.05, overhang * 0.22);
      sideOverlay.add(bandTop);

      const bandAccent = new THREE.Mesh(new THREE.BoxGeometry(width + overhang + 0.12, 0.10, depth + overhang + 0.12), mats.accent);
      bandAccent.position.set(0, slabT + wallHt - 0.20, overhang * 0.22);
      sideOverlay.add(bandAccent);

      const glassStrip = new THREE.Mesh(new THREE.BoxGeometry(width - 0.6, wallHt - 0.45, 0.10), mats.glass);
      glassStrip.position.set(0, wallMidY, depth / 2 + 0.18);
      frontOverlay.add(glassStrip);

    } else {
      // Default: 'curtain-glass'
      const curtain = new THREE.Mesh(new THREE.BoxGeometry(width - 0.4, wallHt - 0.14, 0.12), mats.glass);
      curtain.position.set(0, wallMidY, depth / 2 + 0.17);
      frontOverlay.add(curtain);

      const step = Math.max(1.2, (width - 0.8) / Math.max(4, finDensity));
      for (let mx = -width / 2 + 0.4; mx <= width / 2 - 0.35; mx += step) {
        const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.08, wallHt, 0.20), mats.trim);
        mullion.position.set(mx, wallMidY, depth / 2 + 0.20);
        frontOverlay.add(mullion);
      }

      const brow = new THREE.Mesh(new THREE.BoxGeometry(width + overhang, 0.20, depth + overhang), mats.wall);
      brow.position.set(0, slabT + wallHt - 0.04, overhang * 0.24);
      sideOverlay.add(brow);
    }

    // Subtle architectural cove light trim if enabled by DNA
    if (dna.accentGlow) {
      const cove = new THREE.Mesh(new THREE.BoxGeometry(width + overhang * 0.4, 0.06, 0.08), mats.glow);
      cove.position.set(0, slabT + wallHt - 0.22, frontZ + 0.15);
      frontOverlay.add(cove);
    }
  }

  // Build one of 8 custom 3D rooftop silhouettes based on dna.roofType & dna.roofPitchDeg
  function buildDNARoof(roofGroup, dna, mats, width, depth) {
    if (!roofGroup) return;
    const oldRoof = roofGroup.getObjectByName('AI_Roof_Overlay');
    if (oldRoof) roofGroup.remove(oldRoof);

    // Match parapet coping to custom wall hex
    roofGroup.children.forEach(ch => {
      if (ch.isMesh && ch.geometry && ch.geometry.type === 'BoxGeometry' && Math.abs(ch.geometry.parameters.height - 0.34) < 0.04) {
        ch.material = mats.wall;
      }
    });

    const roofExtra = new THREE.Group();
    roofExtra.name = 'AI_Roof_Overlay';

    const roofType = dna.roofType || 'floating-canopy';
    const overhang = clamp(dna.overhangDepth, 0.6, 2.6, 1.4);
    const pitchRad = (clamp(dna.roofPitchDeg, 8, 28, 16) * Math.PI) / 180;
    const roofW = width + overhang * 1.4;
    const roofD = depth + overhang * 1.4;

    if (roofType === 'butterfly') {
      const wingW = roofW * 0.54;
      [-1, 1].forEach(side => {
        const wing = new THREE.Mesh(new THREE.BoxGeometry(wingW, 0.24, roofD), mats.wall);
        wing.position.set(side * (wingW * 0.46), 3.05 + Math.sin(pitchRad) * 1.1, 0);
        wing.rotation.z = side * pitchRad;
        wing.castShadow = true;
        roofExtra.add(wing);

        const trim = new THREE.Mesh(new THREE.BoxGeometry(wingW + 0.08, 0.08, roofD + 0.08), mats.accent);
        trim.position.set(side * (wingW * 0.46), 2.91 + Math.sin(pitchRad) * 1.1, 0);
        trim.rotation.z = side * pitchRad;
        roofExtra.add(trim);
      });

    } else if (roofType === 'sloped-shed') {
      const shed = new THREE.Mesh(new THREE.BoxGeometry(roofW, 0.26, roofD), mats.accent);
      shed.position.set(0, 3.1 + Math.sin(pitchRad) * 1.2, 0);
      shed.rotation.x = -pitchRad * 0.65;
      shed.castShadow = true;
      roofExtra.add(shed);

      const soffit = new THREE.Mesh(new THREE.BoxGeometry(roofW - 0.3, 0.08, roofD - 0.3), mats.wall);
      soffit.position.set(0, 2.94 + Math.sin(pitchRad) * 1.2, 0);
      soffit.rotation.x = -pitchRad * 0.65;
      roofExtra.add(soffit);

      // Clerestory glass band underneath the high front edge
      const clerestory = new THREE.Mesh(new THREE.BoxGeometry(width - 0.8, 1.25, 0.12), mats.glass);
      clerestory.position.set(0, 2.55, depth / 2 - 0.4);
      roofExtra.add(clerestory);

    } else if (roofType === 'curved-barrel') {
      const radius = width * 0.56;
      const archSpan = Math.PI * (0.42 + (pitchRad / Math.PI) * 0.9);
      const barrel = new THREE.Mesh(
        new THREE.CylinderGeometry(radius, radius, roofD, 28, 1, true, -archSpan / 2, archSpan),
        mats.wall
      );
      barrel.material.side = THREE.DoubleSide;
      barrel.rotation.x = Math.PI / 2;
      barrel.scale.set(1, 1, 0.46);
      barrel.position.set(0, 0.35, 0);
      barrel.castShadow = true;
      roofExtra.add(barrel);

      // Structural accent ribs along the barrel vault
      for (let rz = -roofD * 0.42; rz <= roofD * 0.42; rz += roofD * 0.21) {
        const rib = new THREE.Mesh(
          new THREE.TorusGeometry(radius, 0.12, 8, 24, archSpan),
          mats.accent
        );
        rib.rotation.z = (Math.PI - archSpan) / 2;
        rib.scale.set(1, 0.46, 1);
        rib.position.set(0, 0.35, rz);
        roofExtra.add(rib);
      }

    } else if (roofType === 'double-gable') {
      [-width * 0.26, width * 0.26].forEach(gx => {
        const halfW = width * 0.29;
        [-1, 1].forEach(side => {
          const slope = new THREE.Mesh(new THREE.BoxGeometry(halfW * 1.16, 0.20, roofD), mats.accent);
          slope.position.set(gx + side * (halfW * 0.46), 2.75 + Math.sin(pitchRad) * 0.9, 0);
          slope.rotation.z = -side * pitchRad;
          slope.castShadow = true;
          roofExtra.add(slope);
        });
      });

    } else if (roofType === 'infinity-pool') {
      const deck = new THREE.Mesh(new THREE.BoxGeometry(width * 0.72, 0.42, depth * 0.42), mats.wall);
      deck.position.set(0, 1.35, depth * 0.18);
      roofExtra.add(deck);

      const water = new THREE.Mesh(new THREE.BoxGeometry(width * 0.66, 0.28, depth * 0.34), mats.poolWater);
      water.position.set(0, 1.54, depth * 0.18);
      roofExtra.add(water);

      const glassEdge = new THREE.Mesh(new THREE.BoxGeometry(width * 0.68, 0.55, 0.08), mats.glass);
      glassEdge.position.set(0, 1.56, depth * 0.36);
      roofExtra.add(glassEdge);

    } else if (roofType === 'solar-wing') {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(roofW, 0.20, roofD * 0.85), mats.trim);
      wing.position.set(0, 3.35, -0.2);
      wing.rotation.x = -0.14;
      roofExtra.add(wing);

      for (let px = -width * 0.4; px <= width * 0.4; px += 2.6) {
        const panel = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.08, depth * 0.65), mats.solarCell);
        panel.position.set(px, 3.50, -0.2);
        panel.rotation.x = -0.14;
        roofExtra.add(panel);
      }

    } else if (roofType === 'pergola') {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(width * 0.82, 0.22, depth * 0.68), mats.accent);
      frame.position.set(0, 3.1, 0);
      roofExtra.add(frame);

      for (let lx = -width * 0.36; lx <= width * 0.36; lx += 0.9) {
        const slat = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, depth * 0.64), mats.wall);
        slat.position.set(lx, 3.12, 0);
        roofExtra.add(slat);
      }
    } else {
      // 'floating-canopy'
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(roofW + 0.6, 0.24, roofD + 0.6), mats.wall);
      canopy.position.set(0, 3.25, 0.25);
      canopy.castShadow = true;
      roofExtra.add(canopy);

      const rim = new THREE.Mesh(new THREE.BoxGeometry(roofW + 0.66, 0.08, roofD + 0.66), mats.accent);
      rim.position.set(0, 3.10, 0.25);
      roofExtra.add(rim);
    }

    if (roofExtra.children.length > 0) {
      roofGroup.add(roofExtra);
    }
  }

  // Main Unlimited 3D DNA Sculptor
  AI.sculptExteriorDNA = function (dna) {
    if (!dna || !houseRoot || houseRoot.children.length === 0) return;
    if (AI.compareOriginal) return;

    const villa = houseRoot.children[0];
    const floorGroups = villa.children.filter(c => c.userData && typeof c.userData.floorIndex === 'number');
    const roofGroup = villa.children.find(c => c.userData && c.userData.isRoof);
    if (floorGroups.length === 0) return;

    const bhk = parseInt(State.config.bhk, 10) || 3;
    const width = bhk >= 5 ? 18.0 : (bhk === 4 ? 17.2 : (bhk === 2 ? 14.8 : 16.4));
    const depth = bhk >= 4 ? 14.8 : 14.2;
    const wallHt = typeof ARCH_CONST !== 'undefined' ? ARCH_CONST.WALL_HT : 3.32;
    const slabT = typeof ARCH_CONST !== 'undefined' ? ARCH_CONST.SLAB_THICK : 0.28;
    const wallMidY = slabT + wallHt / 2;
    const dims = { width, depth, wallHt, slabT, wallMidY };

    const mats = createDNAMaterials(dna);
    const overhang = clamp(dna.overhangDepth, 0.6, 2.6, 1.4);

    floorGroups.forEach(fg => {
      const fIdx = fg.userData.floorIndex;
      const shell = fg.getObjectByName(`Exterior_Shell_F${fIdx}`);
      if (!shell) return;

      // Apply Gemini's custom wall hex directly onto base structural walls
      shell.children.forEach(ch => {
        if (ch.isMesh && ch.geometry && ch.geometry.type === 'BoxGeometry') {
          const p = ch.geometry.parameters;
          if (Math.abs(p.height - wallHt) < 0.08 && (p.width >= width - 0.5 || p.depth >= depth - 0.5)) {
            ch.material = mats.wall;
          }
          if (Math.abs(p.height - 0.24) < 0.04 && p.depth >= 1.8 && p.depth <= 2.3) {
            ch.material = mats.wall;
          }
        }
      });

      ['AI_Front_Overlay', 'AI_Side_Overlay', 'AI_Extras_Overlay'].forEach(gName => {
        const old = shell.getObjectByName(gName);
        if (old) shell.remove(old);
      });

      const frontOverlay = new THREE.Group();
      frontOverlay.name = 'AI_Front_Overlay';
      const sideOverlay = new THREE.Group();
      sideOverlay.name = 'AI_Side_Overlay';
      const extrasOverlay = new THREE.Group();
      extrasOverlay.name = 'AI_Extras_Overlay';

      buildDNAFacadeForFloor(frontOverlay, sideOverlay, dna, mats, dims, fIdx);
      addDNABalconyProfile(frontOverlay, dna, mats, width, depth, slabT, fIdx, overhang);

      // Optional DNA 3D add-ons
      if (dna.planters && fIdx > 0 && dna.balconyStyle !== 'planter-trough') {
        const pBox = new THREE.Mesh(new THREE.BoxGeometry(width * 0.52, 0.44, 0.50), mats.planterBox);
        pBox.position.set(0, 0.42, depth / 2 + 1.65);
        extrasOverlay.add(pBox);
        for (let px = -width * 0.22; px <= width * 0.22; px += 0.85) {
          const shrub = new THREE.Mesh(new THREE.DodecahedronGeometry(0.34, 0), mats.foliageA);
          shrub.position.set(px, 0.80, depth / 2 + 1.65);
          extrasOverlay.add(shrub);
        }
      }

      if (dna.sunBreakers && fIdx > 0 && dna.facadeMode !== 'brise-soleil') {
        for (let sx = -width / 2 + 1.5; sx <= width / 2 - 1.5; sx += 2.6) {
          const blade = new THREE.Mesh(new THREE.BoxGeometry(0.08, wallHt - 0.3, 0.46), mats.accent);
          blade.rotation.y = 0.36;
          blade.position.set(sx, wallMidY, depth / 2 + 1.9);
          extrasOverlay.add(blade);
        }
      }

      if (dna.entryCanopy && fIdx === 0) {
        const cGlass = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.12, 2.2), mats.glass);
        cGlass.position.set(-0.2, slabT + 3.02, depth / 2 + 1.15);
        extrasOverlay.add(cGlass);

        const cTrim = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.16, 2.3), mats.accent);
        cTrim.position.set(-0.2, slabT + 3.12, depth / 2 + 1.15);
        extrasOverlay.add(cTrim);
      }

      shell.add(frontOverlay);
      shell.add(sideOverlay);
      shell.add(extrasOverlay);
    });

    buildDNARoof(roofGroup, dna, mats, width, depth);
    boostDaylightForDNA();

    if (typeof AI.onSyncInspection === 'function') {
      AI.onSyncInspection(State.activeInspectionMode || 'exterior');
    }
  };

  // Route 3D rebuilds: use DNA sculptor for Gemini DNA designs, else keep Section 18C presets working
  const prevReapply3D = AI.onReapply3D;
  AI.onReapply3D = function (extId) {
    if (State.config.aiExteriorDNA && String(extId || '').startsWith('dna-')) {
      AI.sculptExteriorDNA(State.config.aiExteriorDNA);
    } else if (typeof prevReapply3D === 'function') {
      prevReapply3D(extId);
    }
  };

  // Preserve custom DNA inside Undo & Reset flows cleanly
  const prevPushUndo = AI.pushUndo;
  if (typeof prevPushUndo === 'function') {
    AI.pushUndo = function () {
      prevPushUndo();
      const top = AI.history[AI.history.length - 1];
      if (top) {
        top.aiExteriorDNA = State.config.aiExteriorDNA ? { ...State.config.aiExteriorDNA } : null;
      }
    };
  }

  const prevOnUndo = AI.onUndo;
  if (typeof prevOnUndo === 'function') {
    AI.onUndo = function () {
      const nextTop = AI.history.length > 0 ? AI.history[AI.history.length - 1] : null;
      State.config.aiExteriorDNA = nextTop && nextTop.aiExteriorDNA ? { ...nextTop.aiExteriorDNA } : null;
      prevOnUndo();
    };
  }

  const prevOnReset = AI.onReset;
  if (typeof prevOnReset === 'function') {
    AI.onReset = function () {
      State.config.aiExteriorDNA = null;
      prevOnReset();
    };
  }
})();
// ==========================================================================
// 18F. UNLIMITED 3D DNA CHAT CARDS & ONE-CLICK APPLY (STEP 3 OF DNA UPGRADE)
// Paste directly at the bottom of app.js (below Section 18E) — zero deletions
// ==========================================================================
(function initAIStudioStep6DNACards() {
  if (window._aiStudioStep6DNACardsReady) return;
  if (!window.BuildSphereAI) {
    console.warn('BuildSphereAI (Sections 18A–18E) must be loaded before Section 18F.');
    return;
  }
  window._aiStudioStep6DNACardsReady = true;

  const AI = window.BuildSphereAI;
  AI.recentDNACombos = AI.recentDNACombos || [];

  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function prettyLabel(slug) {
    return String(slug || '')
      .split('-')
      .map(w => w ? w.charAt(0).toUpperCase() + w.slice(1) : '')
      .join(' ');
  }

  // Generate 4 fresh local DNA concepts if server.py is offline
  function buildLocalFallbackDNA(promptText, floors, bhk) {
    const text = (promptText || '').toLowerCase();
    const presets = [
      {
        name: 'Azure Diagrid Butterfly Villa',
        tag: 'Diagrid Butterfly',
        summary: 'Crisp porcelain walls wrapped in structural teal diagrid bracing beneath a pitched butterfly roof.',
        dna: {
          facadeMode: 'diagrid', roofType: 'butterfly', balconyStyle: 'frameless-glass',
          wallHex: '#F8FAFC', accentHex: '#0EA5E9', trimHex: '#CBD5E1', glassTintHex: '#7DD3FC',
          overhangDepth: 1.6, finDensity: 8, roofPitchDeg: 16, staggerShift: 0.4,
          planters: false, sunBreakers: false, entryCanopy: true, accentGlow: true
        }
      },
      {
        name: 'Sunlit Terracotta Cantilever',
        tag: 'Staggered Shed',
        summary: 'Warm ivory staggered volumes with deep terracotta overhangs, clerestory glass, and sloped shed roof.',
        dna: {
          facadeMode: 'staggered', roofType: 'sloped-shed', balconyStyle: 'horizontal-rails',
          wallHex: '#FAF5EB', accentHex: '#D2734A', trimHex: '#94A3B8', glassTintHex: '#93C5FD',
          overhangDepth: 2.1, finDensity: 6, roofPitchDeg: 14, staggerShift: 1.2,
          planters: true, sunBreakers: false, entryCanopy: true, accentGlow: true
        }
      },
      {
        name: 'Barrel-Vault Teak Pavilion',
        tag: 'Curved Barrel',
        summary: 'Travertine stone facade with rhythmic Burmese teak vertical fins crowned by a ribbed barrel-vault roof.',
        dna: {
          facadeMode: 'vertical-fins', roofType: 'curved-barrel', balconyStyle: 'planter-trough',
          wallHex: '#EAE2D3', accentHex: '#C47E3E', trimHex: '#D4AF6A', glassTintHex: '#BAE6FD',
          overhangDepth: 1.4, finDensity: 10, roofPitchDeg: 18, staggerShift: 0.0,
          planters: true, sunBreakers: true, entryCanopy: true, accentGlow: false
        }
      },
      {
        name: 'Emerald Wave Solar Residence',
        tag: 'Wave Louvers',
        summary: 'Sculpted wave louvers in coastal sage and alabaster with curved glass balconies and angled solar wing.',
        dna: {
          facadeMode: 'wave-louvers', roofType: 'solar-wing', balconyStyle: 'curved-slab',
          wallHex: '#F4F7F5', accentHex: '#2A9D8F', trimHex: '#E2E8F0', glassTintHex: '#A7F3D0',
          overhangDepth: 1.8, finDensity: 7, roofPitchDeg: 12, staggerShift: 0.5,
          planters: true, sunBreakers: false, entryCanopy: true, accentGlow: true
        }
      }
    ];

    if (/\b(pool|infinity)\b/.test(text)) presets[0].dna.roofType = 'infinity-pool';
    if (/\b(jaali|indian|sandstone)\b/.test(text)) presets[1].dna.facadeMode = 'jaali-screen';
    if (/\b(gable|nordic)\b/.test(text)) presets[2].dna.roofType = 'double-gable';

    return presets.map((p, idx) => ({
      id: `dna-local-${p.dna.facadeMode}-${p.dna.roofType}-${Date.now() % 10000}-${idx + 1}`,
      name: p.name,
      tag: p.tag,
      summary: p.summary,
      palette: [p.dna.wallHex, p.dna.accentHex, p.dna.trimHex],
      lockedFloors: floors,
      lockedBhk: bhk,
      dna: p.dna
    }));
  }

  function applyDNAOptionTo3D(opt) {
    if (!opt) return;
    if (AI.pushUndo) AI.pushUndo();
    AI.compareOriginal = false;

    const dna = opt.dna || null;
    State.config.aiExteriorId = opt.id || (dna ? `dna-${dna.facadeMode}-${dna.roofType}` : 'skyline-glass');
    State.config.aiExteriorDNA = dna ? { ...dna } : null;

    if (dna) {
      if (!State.config.aiExtras) {
        State.config.aiExtras = { planters: false, sunBreakers: false, entryCanopy: true, brightStudioLight: true };
      }
      State.config.aiExtras.planters = Boolean(dna.planters);
      State.config.aiExtras.sunBreakers = Boolean(dna.sunBreakers);
      State.config.aiExtras.entryCanopy = Boolean(dna.entryCanopy);
    }

    const labelEl = document.getElementById('label-house-model');
    if (labelEl) {
      labelEl.textContent = `${opt.name} (${State.config.floors}F • ${State.config.bhk} BHK)`;
    }

    if (AI.rebuild3D) AI.rebuild3D();

    document.querySelectorAll('.ai-dna-apply-btn').forEach(btn => {
      const active = btn.dataset.dnaId === State.config.aiExteriorId;
      btn.innerHTML = active
        ? '<i class="fa-solid fa-check"></i> Applied to 3D'
        : '<i class="fa-solid fa-wand-magic-sparkles"></i> Apply Custom 3D DNA';
      btn.style.background = active ? '#059669' : 'linear-gradient(135deg,#0284c7,#2563eb)';
    });

    if (typeof showSnapshotToast === 'function') {
      showSnapshotToast(`Sculpted "${opt.name}" (${dna ? prettyLabel(dna.facadeMode) + ' + ' + prettyLabel(dna.roofType) : 'Custom'})`);
    }
  }

  // Upgrade Pin Favorite so pinned looks also remember custom DNA
  const prevPin = AI.onPinFavorite;
  AI.onPinFavorite = function () {
    if (!State.config.aiExteriorDNA) {
      if (typeof prevPin === 'function') prevPin();
      return;
    }
    const labelText = document.getElementById('label-house-model')?.textContent || 'Custom DNA';
    const shortName = labelText.split('(')[0].trim().split(' ').slice(0, 2).join(' ');
    AI.favorites.push({
      label: `${AI.favorites.length + 1}. ${shortName}`,
      snap: {
        aiExteriorId: State.config.aiExteriorId,
        aiExteriorDNA: { ...State.config.aiExteriorDNA },
        aiWallFinish: State.config.aiWallFinish,
        aiAccentFinish: State.config.aiAccentFinish,
        terraceFeature: State.config.terraceFeature,
        aiExtras: { ...(State.config.aiExtras || {}) }
      }
    });
    if (AI.favorites.length > 4) AI.favorites.shift();

    const bar = document.getElementById('ai-favorites-bar');
    if (bar) {
      bar.style.display = 'flex';
      bar.innerHTML = AI.favorites.map((fav, idx) => `
        <button type="button" class="ai-fav-dna-chip" data-fav-idx="${idx}" style="background:#e0f2fe;color:#0369a1;border:1px solid #7dd3fc;border-radius:999px;padding:3px 9px;font-size:10px;font-weight:700;cursor:pointer;white-space:nowrap;">
          ★ ${escHtml(fav.label)}
        </button>
      `).join('');

      bar.querySelectorAll('.ai-fav-dna-chip').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const fav = AI.favorites[parseInt(e.currentTarget.dataset.favIdx, 10)];
          if (!fav) return;
          if (AI.pushUndo) AI.pushUndo();
          AI.compareOriginal = false;
          State.config.aiExteriorId = fav.snap.aiExteriorId;
          State.config.aiExteriorDNA = fav.snap.aiExteriorDNA ? { ...fav.snap.aiExteriorDNA } : null;
          State.config.aiWallFinish = fav.snap.aiWallFinish;
          State.config.aiAccentFinish = fav.snap.aiAccentFinish;
          State.config.terraceFeature = fav.snap.terraceFeature;
          State.config.aiExtras = { ...fav.snap.aiExtras };
          if (AI.rebuild3D) AI.rebuild3D();
        });
      });
    }
    if (typeof showSnapshotToast === 'function') showSnapshotToast(`Pinned "${shortName}" for A/B comparison.`);
  };

  // Override AI.onChatPrompt to render rich DNA cards with custom hex swatches & one-click Apply
  AI.onChatPrompt = async function (rawPrompt) {
    const prompt = (rawPrompt || '').trim();
    if (!prompt) return;

    AI.switchTab('chat');
    AI.appendBubble('user', escHtml(prompt));

    const thinking = AI.appendBubble(
      'ai',
      '<span style="color:#0284c7;"><i class="fa-solid fa-sparkles fa-spin"></i> Inventing 4 custom 3D Exterior DNA concepts...</span>'
    );

    const lockedFloors = Math.min(Math.max(parseInt(State.config.floors, 10) || 2, 1), 4);
    const lockedBhk = parseInt(State.config.bhk, 10) || 3;
    const endpoint = typeof window.BUILDSPHERE_AI_ENDPOINT === 'string' ? window.BUILDSPHERE_AI_ENDPOINT.trim() : '';

    let replyText = '';
    let options = [];
    let statusBadge = '';

    if (endpoint) {
      try {
        const avoidNote = AI.recentDNACombos.length > 0
          ? ` Avoid repeating these recent combos: ${AI.recentDNACombos.slice(-6).join(', ')}.`
          : '';
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: `${prompt}.${avoidNote}`,
            currentConfig: State.config,
            lockedStructure: { floors: lockedFloors, bhk: lockedBhk },
            exteriorOnly: true,
            brightDaylightOnly: true
          })
        });

        if (res.ok) {
          const payload = await res.json();
          if (payload && Array.isArray(payload.options) && payload.options.length > 0) {
            options = payload.options.map(opt => ({
              ...opt,
              lockedFloors,
              lockedBhk
            }));
            options.forEach(o => {
              if (o.dna) AI.recentDNACombos.push(`${o.dna.facadeMode}+${o.dna.roofType}`);
            });
            if (AI.recentDNACombos.length > 12) AI.recentDNACombos = AI.recentDNACombos.slice(-8);

            replyText = payload.replyText || `Invented 4 custom 3D Exterior DNA designs for your locked ${lockedFloors}-Floor ${lockedBhk} BHK house:`;
            statusBadge = `<div style="display:inline-flex;align-items:center;gap:5px;background:#dcfce7;color:#15803d;border:1px solid #86efac;border-radius:999px;padding:2px 8px;font-size:10px;font-weight:800;margin-bottom:6px;"><i class="fa-solid fa-dna"></i> Gemini Live DNA v2 (${escHtml(payload.model || 'API')})</div>`;
          } else {
            throw new Error('Empty DNA options returned');
          }
        } else {
          const errText = await res.text();
          throw new Error(`HTTP ${res.status}: ${errText.slice(0, 100)}`);
        }
      } catch (err) {
        console.warn('Gemini DNA backend error:', err);
        statusBadge = `<div style="display:inline-flex;align-items:center;gap:5px;background:#fef3c7;color:#b45309;border:1px solid #fcd34d;border-radius:999px;padding:2px 8px;font-size:10px;font-weight:800;margin-bottom:6px;"><i class="fa-solid fa-triangle-exclamation"></i> Local DNA Fallback (${escHtml(String(err.message || err).slice(0, 52))})</div>`;
      }
    } else {
      statusBadge = '<div style="display:inline-flex;align-items:center;gap:5px;background:#e2e8f0;color:#475569;border-radius:999px;padding:2px 8px;font-size:10px;font-weight:800;margin-bottom:6px;">Local DNA Mode</div>';
    }

    if (options.length === 0) {
      options = buildLocalFallbackDNA(prompt, lockedFloors, lockedBhk);
      replyText = `Here are <strong>4 custom 3D Exterior DNA concepts</strong> for your locked <strong>${lockedFloors}-Floor ${lockedBhk} BHK</strong> house:`;
    }

    if (thinking && thinking.parentElement) thinking.parentElement.remove();

    const bubble = AI.appendBubble('ai', `${statusBadge}<div style="margin-bottom:9px;">${replyText}</div>`);
    if (!bubble) return;

    const grid = document.createElement('div');
    grid.style.cssText = 'display:grid;grid-template-columns:1fr;gap:9px;';

    options.forEach(opt => {
      const dna = opt.dna || {};
      const wallHex = dna.wallHex || (opt.palette && opt.palette[0]) || '#F8FAFC';
      const accentHex = dna.accentHex || (opt.palette && opt.palette[1]) || '#C47E3E';
      const trimHex = dna.trimHex || (opt.palette && opt.palette[2]) || '#CBD5E1';
      const glassHex = dna.glassTintHex || '#93C5FD';
      const isCurrent = State.config.aiExteriorId === opt.id;

      const card = document.createElement('div');
      card.style.cssText = 'background:#ffffff;border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;box-shadow:0 2px 6px rgba(15,23,42,0.05);';

      card.innerHTML = `
        <div style="padding:9px 11px;background:linear-gradient(135deg,${wallHex} 0%,${accentHex}33 100%);border-bottom:1px solid #e2e8f0;display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <span style="background:rgba(255,255,255,0.92);border:1px solid #0284c7;color:#0369a1;font-size:9.5px;font-weight:800;padding:2px 8px;border-radius:999px;">
            ${escHtml(opt.tag || 'Custom DNA')}
          </span>
          <span style="background:rgba(15,23,42,0.84);color:#ffffff;font-size:9.5px;font-weight:700;padding:2px 8px;border-radius:999px;">
            ${opt.lockedFloors}F • ${opt.lockedBhk} BHK
          </span>
        </div>
        <div style="padding:9px 10px;">
          <div style="font-size:12.5px;font-weight:800;color:#0f172a;margin-bottom:3px;">${escHtml(opt.name)}</div>
          <div style="font-size:10.5px;color:#475569;line-height:1.38;margin-bottom:8px;">${escHtml(opt.summary)}</div>

          <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;">
            <span style="background:#f1f5f9;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;padding:2px 6px;font-size:9.5px;font-weight:700;">
              <i class="fa-solid fa-layer-group" style="color:#0284c7;"></i> ${escHtml(prettyLabel(dna.facadeMode || 'curtain-glass'))}
            </span>
            <span style="background:#f1f5f9;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;padding:2px 6px;font-size:9.5px;font-weight:700;">
              <i class="fa-solid fa-house-chimney" style="color:#059669;"></i> ${escHtml(prettyLabel(dna.roofType || 'floating-canopy'))}
            </span>
            <span style="background:#f1f5f9;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;padding:2px 6px;font-size:9.5px;font-weight:700;">
              ${escHtml(prettyLabel(dna.balconyStyle || 'frameless-glass'))}
            </span>
          </div>

          <div style="display:flex;align-items:center;gap:6px;margin-bottom:9px;font-size:9.5px;color:#64748b;font-weight:700;">
            <span>Palette:</span>
            <span title="Wall ${escHtml(wallHex)}" style="width:15px;height:15px;border-radius:50%;background:${wallHex};border:1px solid #94a3b8;display:inline-block;"></span>
            <span title="Accent ${escHtml(accentHex)}" style="width:15px;height:15px;border-radius:50%;background:${accentHex};border:1px solid #94a3b8;display:inline-block;"></span>
            <span title="Trim ${escHtml(trimHex)}" style="width:15px;height:15px;border-radius:50%;background:${trimHex};border:1px solid #94a3b8;display:inline-block;"></span>
            <span title="Glass ${escHtml(glassHex)}" style="width:15px;height:15px;border-radius:50%;background:${glassHex};border:1px solid #94a3b8;display:inline-block;"></span>
            <span style="margin-left:auto;color:#475569;">${dna.overhangDepth || 1.4}m • ${dna.roofPitchDeg || 16}°</span>
          </div>

          <button type="button" class="ai-dna-apply-btn" data-dna-id="${escHtml(opt.id)}" style="width:100%;background:${isCurrent ? '#059669' : 'linear-gradient(135deg,#0284c7,#2563eb)'};color:#ffffff;border:none;border-radius:8px;padding:7.5px 10px;font-size:11.5px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;">
            <i class="fa-solid ${isCurrent ? 'fa-check' : 'fa-wand-magic-sparkles'}"></i> ${isCurrent ? 'Applied to 3D' : 'Apply Custom 3D DNA'}
          </button>
        </div>
      `;

      card.querySelector('.ai-dna-apply-btn')?.addEventListener('click', () => applyDNAOptionTo3D(opt));
      grid.appendChild(card);
    });

    bubble.appendChild(grid);
    const feed = document.getElementById('ai-chat-messages');
    if (feed) feed.scrollTop = feed.scrollHeight;
  };
})();
// ==========================================================================
// 18G. LIVE DNA SLIDERS & CUSTOM HEX COLOR PICKERS IN LIVE CUSTOMIZER
// Paste directly at the bottom of app.js (below Section 18F) — zero deletions
// ==========================================================================
(function initAIStudioStep7LiveDNAControls() {
  if (window._aiStudioStep7DNAControlsReady) return;
  if (!window.BuildSphereAI) {
    console.warn('BuildSphereAI (Sections 18A–18F) must be loaded before Section 18G.');
    return;
  }
  window._aiStudioStep7DNAControlsReady = true;

  const AI = window.BuildSphereAI;
  let sliderUndoTimer = null;

  function ensureActiveDNA() {
    if (!State.config.aiExteriorDNA) {
      const wallFinish = (AI.wallFinishes && AI.wallFinishes[State.config.aiWallFinish]) || { hex: '#F8FAFC' };
      const accFinish = (AI.accentFinishes && AI.accentFinishes[State.config.aiAccentFinish]) || { hex: '#C47E3E' };
      const roofMap = {
        'butterfly-roof': 'butterfly',
        'infinity-deck': 'infinity-pool',
        'solar-canopy': 'solar-wing',
        'pergola-lounge': 'pergola'
      };
      const facadeMap = {
        'skyline-glass': 'curtain-glass',
        'cantilever-horizon': 'cantilever',
        'parametric-wave': 'wave-louvers',
        'tropical-teak-fin': 'vertical-fins',
        'biophilic-skygarden': 'brise-soleil',
        'modern-jaali': 'jaali-screen',
        'pearl-champagne-frame': 'ribbon-bands',
        'mediterranean-colonnade': 'colonnade',
        'nordic-timber-glass': 'brise-soleil',
        'smart-solar-aero': 'diagrid'
      };
      const extras = State.config.aiExtras || {};
      State.config.aiExteriorDNA = {
        facadeMode: facadeMap[State.config.aiExteriorId] || 'curtain-glass',
        roofType: roofMap[State.config.terraceFeature] || 'floating-canopy',
        balconyStyle: extras.planters ? 'planter-trough' : 'frameless-glass',
        wallHex: wallFinish.hex || '#F8FAFC',
        accentHex: accFinish.hex || '#C47E3E',
        trimHex: '#CBD5E1',
        glassTintHex: '#93C5FD',
        overhangDepth: 1.4,
        finDensity: 8,
        roofPitchDeg: 16,
        staggerShift: 0.6,
        planters: Boolean(extras.planters),
        sunBreakers: Boolean(extras.sunBreakers),
        entryCanopy: extras.entryCanopy !== false,
        accentGlow: true
      };
    }
    if (!String(State.config.aiExteriorId || '').startsWith('dna-')) {
      State.config.aiExteriorId = `dna-live-${Date.now() % 100000}`;
    }
    return State.config.aiExteriorDNA;
  }

  function recordDebouncedUndo() {
    if (sliderUndoTimer) return;
    if (typeof AI.pushUndo === 'function') AI.pushUndo();
    sliderUndoTimer = setTimeout(() => {
      sliderUndoTimer = null;
    }, 850);
  }

  function applyLiveDNAUpdate() {
    AI.compareOriginal = false;
    if (typeof AI.rebuild3D === 'function') {
      AI.rebuild3D();
    } else if (typeof AI.sculptExteriorDNA === 'function' && State.config.aiExteriorDNA) {
      AI.sculptExteriorDNA(State.config.aiExteriorDNA);
    }
  }

  function syncDNAControlsUI() {
    const dna = State.config.aiExteriorDNA;
    if (!dna) return;

    const pitchEl = document.getElementById('ai-dna-pitch-slider');
    const pitchVal = document.getElementById('ai-dna-pitch-val');
    if (pitchEl) pitchEl.value = String(dna.roofPitchDeg ?? 16);
    if (pitchVal) pitchVal.textContent = `${dna.roofPitchDeg ?? 16}°`;

    const overEl = document.getElementById('ai-dna-overhang-slider');
    const overVal = document.getElementById('ai-dna-overhang-val');
    if (overEl) overEl.value = String(dna.overhangDepth ?? 1.4);
    if (overVal) overVal.textContent = `${Number(dna.overhangDepth ?? 1.4).toFixed(1)}m`;

    const finEl = document.getElementById('ai-dna-fins-slider');
    const finVal = document.getElementById('ai-dna-fins-val');
    if (finEl) finEl.value = String(dna.finDensity ?? 8);
    if (finVal) finVal.textContent = `${dna.finDensity ?? 8}`;

    const wallPick = document.getElementById('ai-dna-wall-picker');
    const wallCode = document.getElementById('ai-dna-wall-hex');
    const wHex = String(dna.wallHex || '#F8FAFC').toUpperCase();
    if (wallPick) wallPick.value = wHex;
    if (wallCode) wallCode.textContent = wHex;

    const accPick = document.getElementById('ai-dna-accent-picker');
    const accCode = document.getElementById('ai-dna-accent-hex');
    const aHex = String(dna.accentHex || '#C47E3E').toUpperCase();
    if (accPick) accPick.value = aHex;
    if (accCode) accCode.textContent = aHex;
  }

  function mountLiveDNAControls() {
    const studioTab = document.getElementById('ai-tab-studio-content');
    if (!studioTab || document.getElementById('ai-live-dna-controls-box')) return;

    const box = document.createElement('div');
    box.id = 'ai-live-dna-controls-box';
    box.style.cssText = 'margin-bottom:14px;padding:10px;background:#ffffff;border:1px solid #cbd5e1;border-radius:12px;';

    box.innerHTML = `
      <div style="font-size:10.5px;font-weight:800;color:#0284c7;margin-bottom:9px;display:flex;align-items:center;justify-content:space-between;">
        <span><i class="fa-solid fa-dna"></i> LIVE 3D DNA TUNER</span>
        <span style="font-size:9.5px;color:#64748b;font-weight:700;">Floor-Locked</span>
      </div>

      <div style="margin-bottom:9px;">
        <div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:700;color:#334155;margin-bottom:3px;">
          <span>Roof Pitch / Curve</span>
          <span id="ai-dna-pitch-val" style="color:#0284c7;font-weight:800;">16°</span>
        </div>
        <input id="ai-dna-pitch-slider" type="range" min="8" max="28" step="1" value="16" style="width:100%;accent-color:#0284c7;cursor:pointer;" />
      </div>

      <div style="margin-bottom:9px;">
        <div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:700;color:#334155;margin-bottom:3px;">
          <span>Cantilever Overhang</span>
          <span id="ai-dna-overhang-val" style="color:#0284c7;font-weight:800;">1.4m</span>
        </div>
        <input id="ai-dna-overhang-slider" type="range" min="0.6" max="2.6" step="0.1" value="1.4" style="width:100%;accent-color:#0284c7;cursor:pointer;" />
      </div>

      <div style="margin-bottom:11px;">
        <div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:700;color:#334155;margin-bottom:3px;">
          <span>Fin / Louver / Bay Density</span>
          <span id="ai-dna-fins-val" style="color:#0284c7;font-weight:800;">8</span>
        </div>
        <input id="ai-dna-fins-slider" type="range" min="4" max="14" step="1" value="8" style="width:100%;accent-color:#0284c7;cursor:pointer;" />
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <label style="display:flex;align-items:center;gap:7px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;cursor:pointer;">
          <input id="ai-dna-wall-picker" type="color" value="#F8FAFC" style="width:26px;height:26px;border:none;background:none;padding:0;cursor:pointer;" />
          <div>
            <div style="font-size:9.5px;font-weight:800;color:#475569;">Wall Hex</div>
            <div id="ai-dna-wall-hex" style="font-size:10px;font-weight:700;color:#0f172a;">#F8FAFC</div>
          </div>
        </label>

        <label style="display:flex;align-items:center;gap:7px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;cursor:pointer;">
          <input id="ai-dna-accent-picker" type="color" value="#C47E3E" style="width:26px;height:26px;border:none;background:none;padding:0;cursor:pointer;" />
          <div>
            <div style="font-size:9.5px;font-weight:800;color:#475569;">Accent Hex</div>
            <div id="ai-dna-accent-hex" style="font-size:10px;font-weight:700;color:#0f172a;">#C47E3E</div>
          </div>
        </label>
      </div>
    `;

    studioTab.prepend(box);

    document.getElementById('ai-dna-pitch-slider')?.addEventListener('input', (e) => {
      recordDebouncedUndo();
      const dna = ensureActiveDNA();
      dna.roofPitchDeg = parseInt(e.currentTarget.value, 10) || 16;
      syncDNAControlsUI();
      applyLiveDNAUpdate();
    });

    document.getElementById('ai-dna-overhang-slider')?.addEventListener('input', (e) => {
      recordDebouncedUndo();
      const dna = ensureActiveDNA();
      dna.overhangDepth = parseFloat(e.currentTarget.value) || 1.4;
      syncDNAControlsUI();
      applyLiveDNAUpdate();
    });

    document.getElementById('ai-dna-fins-slider')?.addEventListener('input', (e) => {
      recordDebouncedUndo();
      const dna = ensureActiveDNA();
      dna.finDensity = parseInt(e.currentTarget.value, 10) || 8;
      syncDNAControlsUI();
      applyLiveDNAUpdate();
    });

    document.getElementById('ai-dna-wall-picker')?.addEventListener('input', (e) => {
      recordDebouncedUndo();
      const dna = ensureActiveDNA();
      dna.wallHex = String(e.currentTarget.value || '#F8FAFC').toUpperCase();
      syncDNAControlsUI();
      applyLiveDNAUpdate();
    });

    document.getElementById('ai-dna-accent-picker')?.addEventListener('input', (e) => {
      recordDebouncedUndo();
      const dna = ensureActiveDNA();
      dna.accentHex = String(e.currentTarget.value || '#C47E3E').toUpperCase();
      syncDNAControlsUI();
      applyLiveDNAUpdate();
    });

    syncDNAControlsUI();
  }

  const prevSyncUI = AI.onSyncCustomizerUI;
  AI.onSyncCustomizerUI = function () {
    if (typeof prevSyncUI === 'function') prevSyncUI();
    syncDNAControlsUI();
  };

  const bootStep7 = () => {
    mountLiveDNAControls();
    setTimeout(mountLiveDNAControls, 650);
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootStep7);
  } else {
    bootStep7();
  }
})();
// ==========================================================================
// 18H. FIX 1 — UNIVERSAL 3D BUILDING PERMISSION & UNIFIED DNA/CUSTOMIZER SYNC
// Paste directly at the bottom of app.js (below Section 18G) — zero deletions
// ==========================================================================
(function initAIStudioFix1UniversalPermission() {
  if (window._aiStudioFix1UniversalReady) return;
  if (!window.BuildSphereAI) {
    console.warn('BuildSphereAI (Sections 18A–18G) must be loaded before Section 18H.');
    return;
  }
  window._aiStudioFix1UniversalReady = true;

  const AI = window.BuildSphereAI;

  // 1. Dynamically locate the currently active 3D building (works on EVERY house template, not just starting model)
  AI.getActiveVilla = function () {
    if (!houseRoot || !houseRoot.children || houseRoot.children.length === 0) return null;
    for (let i = houseRoot.children.length - 1; i >= 0; i--) {
      const child = houseRoot.children[i];
      if (!child || !child.visible) continue;
      const hasFloors = child.children && child.children.some(c => c.userData && typeof c.userData.floorIndex === 'number');
      if (hasFloors) return child;
    }
    return houseRoot.children[0];
  };

  // 2. Measure exact building dimensions from the active 3D model so overlays fit ANY house style accurately
  AI.measureActiveVilla = function (villa) {
    const bhk = parseInt(State.config.bhk, 10) || 3;
    let width = bhk >= 5 ? 18.0 : (bhk === 4 ? 17.2 : (bhk === 2 ? 14.8 : 16.4));
    let depth = bhk >= 4 ? 14.8 : 14.2;
    const wallHt = typeof ARCH_CONST !== 'undefined' ? ARCH_CONST.WALL_HT : 3.32;
    const slabT = typeof ARCH_CONST !== 'undefined' ? ARCH_CONST.SLAB_THICK : 0.28;

    if (villa) {
      const floorGroups = villa.children.filter(c => c.userData && typeof c.userData.floorIndex === 'number');
      const f0 = floorGroups[0];
      if (f0) {
        const shell = f0.getObjectByName(`Exterior_Shell_F${f0.userData.floorIndex}`) || f0;
        shell.children.forEach(ch => {
          if (ch.isMesh && ch.geometry && ch.geometry.type === 'BoxGeometry') {
            const p = ch.geometry.parameters;
            if (p && Math.abs(p.height - wallHt) < 0.25) {
              if (p.width > 10 && p.width < 26 && p.depth < 1.2) width = Math.max(width, p.width);
              if (p.depth > 9 && p.depth < 24 && p.width < 1.2) depth = Math.max(depth, p.depth);
            }
          }
        });
      }
    }
    return { width, depth, wallHt, slabT, wallMidY: slabT + wallHt / 2 };
  };

  // 3. Universal permission: Ensure constructSeamlessHouse applies AI modifications to EVERY house style index
  const prevConstruct = window.constructSeamlessHouse;
  if (typeof prevConstruct === 'function') {
    window.constructSeamlessHouse = function (index) {
      if (typeof index === 'number' && !Number.isNaN(index)) {
        State.currentHouseIndex = index;
      }
      prevConstruct(State.currentHouseIndex);
      AI.updateHeaderStatus?.();

      // Always re-apply active AI exterior (DNA or Preset) on ANY house model once generated
      if (State.houseIsGenerated && (State.config.aiExteriorDNA || State.config.aiExteriorId) && !AI.compareOriginal) {
        const targetId = State.config.aiExteriorId || 'dna-active';
        AI.onReapply3D?.(targetId);
      }
    };
  }

  // 4. Keep AI.rebuild3D locked to whichever house model the user is currently viewing (never resets to index 0)
  AI.rebuild3D = function () {
    State.houseIsGenerated = true;
    State._hideUntilBuildAnimStarts = false;

    const mapEl = document.getElementById('map-wrapper');
    if (mapEl && mapEl.classList.contains('map-state-fullscreen')) {
      State.mapMinimized = true;
      mapEl.classList.remove('map-state-fullscreen');
      mapEl.classList.add('map-state-minimap');
      setTimeout(() => mapInstance?.invalidateSize(), 350);
    }

    if (!renderer && typeof initThreeEngine === 'function') initThreeEngine();

    // Keep bright daylight facade material base
    State.config.facadeTheme = 'modern-white-teak';
    const themeSel = document.getElementById('cfg-theme');
    if (themeSel) themeSel.value = 'modern-white-teak';

    const activeIndex = typeof State.currentHouseIndex === 'number' ? State.currentHouseIndex : 0;
    if (typeof constructSeamlessHouse === 'function') {
      constructSeamlessHouse(activeIndex);
    }

    AI.updateHeaderStatus?.();
    AI.onSyncCustomizerUI?.();
  };

  // 5. Unify Live Customizer buttons so they ALWAYS update the active 3D model (even when Gemini DNA is active)
  function bindUnifiedCustomizerSync() {
    const studioTab = document.getElementById('ai-tab-studio-content');
    if (!studioTab || studioTab.dataset.unifiedSyncBound === 'true') return;
    studioTab.dataset.unifiedSyncBound = 'true';

    // Capture phase ensures DNA state is synced BEFORE Section 18C's click handlers trigger rebuild3D()
    studioTab.addEventListener('click', (e) => {
      const target = e.target && e.target.closest ? e.target.closest('button') : null;
      if (!target) return;

      // Wall finish swatch -> sync into active DNA wallHex
      if (target.classList.contains('ai-wall-swatch')) {
        const key = target.dataset.wall;
        const spec = AI.wallFinishes && AI.wallFinishes[key];
        if (State.config.aiExteriorDNA && spec && spec.hex) {
          State.config.aiExteriorDNA.wallHex = spec.hex.toUpperCase();
        }
      }

      // Accent finish swatch -> sync into active DNA accentHex
      if (target.classList.contains('ai-accent-swatch')) {
        const key = target.dataset.accent;
        const spec = AI.accentFinishes && AI.accentFinishes[key];
        if (State.config.aiExteriorDNA && spec && spec.hex) {
          State.config.aiExteriorDNA.accentHex = spec.hex.toUpperCase();
        }
      }

      // Rooftop pill -> sync into active DNA roofType
      if (target.classList.contains('ai-roof-pill')) {
        const roofKey = target.dataset.roof;
        const roofMap = {
          'pergola-lounge': 'pergola',
          'infinity-deck': 'infinity-pool',
          'solar-canopy': 'solar-wing',
          'butterfly-roof': 'butterfly'
        };
        if (State.config.aiExteriorDNA && roofMap[roofKey]) {
          State.config.aiExteriorDNA.roofType = roofMap[roofKey];
        }
      }

      // 3D Add-on toggle -> sync into active DNA booleans
      if (target.classList.contains('ai-extra-toggle')) {
        const extraKey = target.dataset.extra;
        if (State.config.aiExteriorDNA && ['planters', 'sunBreakers', 'entryCanopy'].includes(extraKey)) {
          const nextVal = !(State.config.aiExtras && State.config.aiExtras[extraKey]);
          State.config.aiExteriorDNA[extraKey] = nextVal;
        }
      }

      // Quick-switch one of the 10 preset styles -> clear old DNA so the clicked preset renders cleanly
      if (target.classList.contains('ai-style-quick-btn')) {
        State.config.aiExteriorDNA = null;
      }
    }, true);
  }

  // 6. If user clicks any Next/Prev House Style button in BuildSphere HUD, keep AI exterior applied automatically
  document.addEventListener('click', (e) => {
    const switchBtn = e.target && e.target.closest
      ? e.target.closest('[id*="next-house"],[id*="prev-house"],[id*="cycle-house"],[data-house-index]')
      : null;
    if (switchBtn && State.houseIsGenerated && (State.config.aiExteriorDNA || State.config.aiExteriorId) && !AI.compareOriginal) {
      setTimeout(() => {
        AI.onReapply3D?.(State.config.aiExteriorId || 'dna-active');
      }, 60);
    }
  });

  const bootFix1 = () => {
    bindUnifiedCustomizerSync();
    setTimeout(bindUnifiedCustomizerSync, 700);
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootFix1);
  } else {
    bootFix1();
  }
})();
// ==========================================================================
// 18I. FIX 2 — ZERO ROOF MERGING, REAL COLUMN CONNECTIVITY & CLEAN SOLAR ROOF
// Paste directly at the bottom of app.js (below Section 18H) — zero deletions
// ==========================================================================
(function initAIStudioFix2ConnectedCleanRoofs() {
  if (window._aiStudioFix2RoofsReady) return;
  if (!window.BuildSphereAI) {
    console.warn('BuildSphereAI (Sections 18A–18H) must be loaded before Section 18I.');
    return;
  }
  window._aiStudioFix2RoofsReady = true;

  const AI = window.BuildSphereAI;

  function parseHex(val, fallback) {
    if (typeof val === 'number') return val;
    if (typeof val === 'string' && /^#[0-9a-fA-F]{6}$/.test(val.trim())) {
      return parseInt(val.trim().slice(1), 16);
    }
    return fallback;
  }

  function clampNum(v, lo, hi, fb) {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : fb;
  }

  // Resolve the single active roof specification (prevents DNA vs Preset conflicts)
  function getActiveRoofSpec() {
    const dna = State.config.aiExteriorDNA;
    const isDNA = Boolean(dna && String(State.config.aiExteriorId || '').startsWith('dna-'));

    const legacyMap = {
      'pergola-lounge': 'pergola',
      'infinity-deck': 'infinity-pool',
      'solar-canopy': 'solar-wing',
      'butterfly-roof': 'butterfly'
    };

    if (isDNA) {
      return {
        roofType: dna.roofType || 'floating-canopy',
        pitchDeg: clampNum(dna.roofPitchDeg, 8, 28, 16),
        overhang: clampNum(dna.overhangDepth, 0.6, 2.4, 1.3),
        wallColor: parseHex(dna.wallHex, 0xf8fafc),
        accentColor: parseHex(dna.accentHex, 0xc47e3e),
        trimColor: parseHex(dna.trimHex, 0xcbd5e1),
        glassColor: parseHex(dna.glassTintHex, 0x93c5fd)
      };
    }

    const wallSpec = (AI.wallFinishes && AI.wallFinishes[State.config.aiWallFinish]) || { color: 0xf8fafc };
    const accSpec = (AI.accentFinishes && AI.accentFinishes[State.config.aiAccentFinish]) || { color: 0xc47e3e };

    return {
      roofType: legacyMap[State.config.terraceFeature] || 'pergola',
      pitchDeg: clampNum(dna && dna.roofPitchDeg, 8, 28, 16),
      overhang: clampNum(dna && dna.overhangDepth, 0.6, 2.4, 1.3),
      wallColor: wallSpec.color || 0xf8fafc,
      accentColor: accSpec.color || 0xc47e3e,
      trimColor: 0xcbd5e1,
      glassColor: 0x93c5fd
    };
  }

  // Safely hide ALL base terrace structures (old pergolas, pools, canopies, solar) while keeping ONLY the flat roof slab & perimeter parapet
  function isolateBaseTerraceSlabAndParapet(roofGroup, width, depth, restoreOriginal) {
    if (!roofGroup) return;

    const oldAI = roofGroup.getObjectByName('AI_Roof_Overlay');
    if (oldAI) roofGroup.remove(oldAI);

    roofGroup.children.forEach(ch => {
      if (!ch) return;

      if (restoreOriginal) {
        if (ch.userData && ch.userData._aiHiddenBaseRoof) {
          ch.visible = true;
          delete ch.userData._aiHiddenBaseRoof;
        }
        return;
      }

      // Always hide sub-groups (base terrace pergola/pool/solar/gazebo assemblies) so they NEVER merge with the new roof
      if (ch.isGroup) {
        ch.visible = false;
        ch.userData = ch.userData || {};
        ch.userData._aiHiddenBaseRoof = true;
        return;
      }

      if (ch.isMesh && ch.geometry) {
        const p = ch.geometry.parameters || {};
        const h = p.height || 0;
        const w = p.width || 0;
        const d = p.depth || 0;
        const y = ch.position ? ch.position.y : 0;
        const absX = Math.abs(ch.position ? ch.position.x : 0);
        const absZ = Math.abs(ch.position ? ch.position.z : 0);

        // Keep the main flat roof floor slab (wide & thin near y <= 0.55)
        const isBaseSlab = (w >= width * 0.72 && d >= depth * 0.72 && h <= 0.6 && y <= 0.55);
        // Keep the 4 outer perimeter parapet walls/coping (near outer edges & low height <= 1.35)
        const isPerimeterParapet = (
          y <= 1.25 && h <= 1.35 && (
            (absZ >= depth * 0.42 && w >= width * 0.65 && d <= 0.65) ||
            (absX >= width * 0.42 && d >= depth * 0.65 && w <= 0.65)
          )
        );

        if (!isBaseSlab && !isPerimeterParapet) {
          ch.visible = false;
          ch.userData = ch.userData || {};
          ch.userData._aiHiddenBaseRoof = true;
        }
      }
    });
  }

  // Place a vertical structural column seated cleanly on the terrace slab (y=0.12) up to exact roof underside topY
  function addGroundedPillar(group, x, z, topY, mat, radiusOrWidth, isRound) {
    const baseY = 0.12;
    const colH = Math.max(0.4, topY - baseY);
    const geom = isRound
      ? new THREE.CylinderGeometry(radiusOrWidth, radiusOrWidth * 1.08, colH, 14)
      : new THREE.BoxGeometry(radiusOrWidth, colH, radiusOrWidth);
    const col = new THREE.Mesh(geom, mat);
    col.position.set(x, baseY + colH / 2, z);
    col.castShadow = true;
    col.receiveShadow = true;
    group.add(col);

    // Base plinth shoe anchored into the terrace slab for crisp visual connectivity
    const shoe = new THREE.Mesh(
      new THREE.BoxGeometry(radiusOrWidth * 1.9, 0.16, radiusOrWidth * 1.9),
      mat
    );
    shoe.position.set(x, baseY + 0.08, z);
    group.add(shoe);
  }

  // Master Roof Builder: 100% single clean roof, grounded columns, zero merging, zero extra roof on solar
  AI.buildConnectedRoof = function () {
    const villa = AI.getActiveVilla ? AI.getActiveVilla() : (houseRoot && houseRoot.children[0]);
    if (!villa) return;

    const roofGroup = villa.children.find(c => c.userData && c.userData.isRoof);
    if (!roofGroup) return;

    const dims = AI.measureActiveVilla ? AI.measureActiveVilla(villa) : { width: 16.4, depth: 14.2 };
    const width = dims.width;
    const depth = dims.depth;

    if (AI.compareOriginal) {
      isolateBaseTerraceSlabAndParapet(roofGroup, width, depth, true);
      return;
    }

    // 1. Hide every old/base terrace structure so ZERO merging can ever happen
    isolateBaseTerraceSlabAndParapet(roofGroup, width, depth, false);

    const spec = getActiveRoofSpec();
    const pitchRad = (spec.pitchDeg * Math.PI) / 180;
    const overhang = spec.overhang;

    const wallMat = new THREE.MeshStandardMaterial({ color: spec.wallColor, roughness: 0.28, metalness: 0.05 });
    const accentMat = new THREE.MeshStandardMaterial({ color: spec.accentColor, roughness: 0.34, metalness: 0.16 });
    const steelMat = new THREE.MeshStandardMaterial({ color: spec.trimColor, roughness: 0.24, metalness: 0.72 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: spec.glassColor,
      metalness: 0.08,
      roughness: 0.06,
      transparent: true,
      opacity: 0.48,
      transmission: 0.70
    });
    const solarCellMat = new THREE.MeshStandardMaterial({ color: 0x172554, metalness: 0.58, roughness: 0.18 });
    const poolWaterMat = new THREE.MeshPhysicalMaterial({
      color: 0x06b6d4,
      metalness: 0.05,
      roughness: 0.08,
      transparent: true,
      opacity: 0.80
    });

    const roofExtra = new THREE.Group();
    roofExtra.name = 'AI_Roof_Overlay';

    const roofW = width + overhang * 1.1;
    const roofD = depth + overhang * 0.9;
    const colXs = [-width * 0.42, 0, width * 0.42];
    const colZs = [-depth * 0.40, depth * 0.40];

    // ------------------------------------------------------------------
    // A. SOLAR ROOF ('solar-wing'): ONLY angled solar racks grounded to slab — NO extra top roof!
    // ------------------------------------------------------------------
    if (spec.roofType === 'solar-wing') {
      const tilt = Math.max(0.14, Math.min(0.42, pitchRad * 0.85));
      const rackRows = [-depth * 0.22, depth * 0.20];
      const panelCols = 4;
      const arrayW = width * 0.84;
      const panelW = (arrayW - 0.9) / panelCols;
      const panelD = depth * 0.30;

      rackRows.forEach(rz => {
        const centerH = 1.05 + Math.sin(tilt) * (panelD * 0.35);

        const rail = new THREE.Mesh(new THREE.BoxGeometry(arrayW + 0.2, 0.10, 0.12), steelMat);
        rail.position.set(0, centerH - 0.14, rz);
        roofExtra.add(rail);

        // Grounded mounting struts from slab (y=0.12) directly into the tilted solar rack (front low + back high)
        const strutXs = [-arrayW * 0.44, -arrayW * 0.15, arrayW * 0.15, arrayW * 0.44];
        strutXs.forEach(sx => {
          const backZ = rz - panelD * 0.32;
          const frontZ = rz + panelD * 0.32;
          const backTopY = centerH + Math.sin(tilt) * (panelD * 0.32) - 0.06;
          const frontTopY = centerH - Math.sin(tilt) * (panelD * 0.32) - 0.06;

          addGroundedPillar(roofExtra, sx, backZ, Math.max(0.55, backTopY), steelMat, 0.09, false);
          addGroundedPillar(roofExtra, sx, frontZ, Math.max(0.45, frontTopY), steelMat, 0.09, false);
        });

        // Individual framed monocrystalline solar panels (zero solid canopy roof above or below)
        for (let c = 0; c < panelCols; c++) {
          const px = -arrayW / 2 + panelW * (c + 0.5) + c * 0.3;

          const frame = new THREE.Mesh(new THREE.BoxGeometry(panelW, 0.08, panelD), steelMat);
          frame.position.set(px, centerH, rz);
          frame.rotation.x = tilt;
          frame.castShadow = true;
          roofExtra.add(frame);

          const pvSurface = new THREE.Mesh(new THREE.BoxGeometry(panelW - 0.14, 0.04, panelD - 0.14), solarCellMat);
          pvSurface.position.set(px, centerH + 0.045, rz);
          pvSurface.rotation.x = tilt;
          roofExtra.add(pvSurface);
        }
      });

    // ------------------------------------------------------------------
    // B. BUTTERFLY ROOF ('butterfly'): V-wings with exact connected pillars
    // ------------------------------------------------------------------
    } else if (spec.roofType === 'butterfly') {
      const wingW = roofW * 0.52;
      const valleyY = 2.45;

      const spine = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, roofD), accentMat);
      spine.position.set(0, valleyY, 0);
      roofExtra.add(spine);

      [-1, 1].forEach(side => {
        const cx = side * (wingW * 0.48);
        const cy = valleyY + Math.sin(pitchRad) * (wingW * 0.48);

        const wing = new THREE.Mesh(new THREE.BoxGeometry(wingW, 0.24, roofD), wallMat);
        wing.position.set(cx, cy, 0);
        wing.rotation.z = side * pitchRad;
        wing.castShadow = true;
        roofExtra.add(wing);

        const fascia = new THREE.Mesh(new THREE.BoxGeometry(wingW + 0.08, 0.09, roofD + 0.08), accentMat);
        fascia.position.set(cx, cy - 0.14, 0);
        fascia.rotation.z = side * pitchRad;
        roofExtra.add(fascia);
      });

      // Pillars grounded to slab & reaching exact height of the V-wing underside at each (x, z)
      colXs.forEach(px => {
        colZs.forEach(pz => {
          const exactUndersideY = valleyY + Math.tan(pitchRad) * Math.abs(px) - 0.05;
          addGroundedPillar(roofExtra, px, pz, exactUndersideY, px === 0 ? accentMat : wallMat, 0.24, false);
        });
      });

    // ------------------------------------------------------------------
    // C. SLOPED SHED ROOF ('sloped-shed'): Single dramatic pitch + clerestory glass + grounded pillars
    // ------------------------------------------------------------------
    } else if (spec.roofType === 'sloped-shed') {
      const slopeRad = pitchRad * 0.72;
      const midY = 2.65 + Math.sin(slopeRad) * (depth * 0.22);

      const slab = new THREE.Mesh(new THREE.BoxGeometry(roofW, 0.26, roofD), accentMat);
      slab.position.set(0, midY, 0);
      slab.rotation.x = -slopeRad;
      slab.castShadow = true;
      roofExtra.add(slab);

      const soffit = new THREE.Mesh(new THREE.BoxGeometry(roofW - 0.25, 0.09, roofD - 0.25), wallMat);
      soffit.position.set(0, midY - 0.15, 0);
      soffit.rotation.x = -slopeRad;
      roofExtra.add(soffit);

      colXs.forEach(px => {
        colZs.forEach(pz => {
          const exactY = midY + pz * Math.tan(slopeRad) - 0.08;
          addGroundedPillar(roofExtra, px, pz, Math.max(1.5, exactY), wallMat, 0.24, false);
        });
      });

      const frontZ = depth * 0.40;
      const frontH = Math.max(1.4, (midY + frontZ * Math.tan(slopeRad)) - 0.25);
      const clerestory = new THREE.Mesh(new THREE.BoxGeometry(width * 0.82, frontH, 0.10), glassMat);
      clerestory.position.set(0, 0.15 + frontH / 2, frontZ);
      roofExtra.add(clerestory);

    // ------------------------------------------------------------------
    // D. CURVED BARREL ROOF ('curved-barrel'): Vaulted ribs + vertical columns anchored to slab
    // ------------------------------------------------------------------
    } else if (spec.roofType === 'curved-barrel') {
      const springY = 2.35;
      const rise = 0.75 + (spec.pitchDeg / 28) * 1.45;
      const segs = 14;
      const halfSpan = roofW / 2;

      for (let i = 0; i < segs; i++) {
        const t0 = -1 + (2 * i) / segs;
        const t1 = -1 + (2 * (i + 1)) / segs;
        const x0 = t0 * halfSpan;
        const x1 = t1 * halfSpan;
        const y0 = springY + rise * (1 - t0 * t0);
        const y1 = springY + rise * (1 - t1 * t1);

        const segLen = Math.hypot(x1 - x0, y1 - y0) + 0.05;
        const segAng = Math.atan2(y1 - y0, x1 - x0);

        const panel = new THREE.Mesh(new THREE.BoxGeometry(segLen, 0.18, roofD), wallMat);
        panel.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0);
        panel.rotation.z = segAng;
        panel.castShadow = true;
        roofExtra.add(panel);

        [-roofD * 0.44, 0, roofD * 0.44].forEach(rz => {
          const rib = new THREE.Mesh(new THREE.BoxGeometry(segLen, 0.24, 0.22), accentMat);
          rib.position.set((x0 + x1) / 2, (y0 + y1) / 2 - 0.06, rz);
          rib.rotation.z = segAng;
          roofExtra.add(rib);
        });
      }

      [-width * 0.44, width * 0.44].forEach(px => {
        const t = px / halfSpan;
        const exactArchY = springY + rise * (1 - t * t);
        [-depth * 0.40, 0, depth * 0.40].forEach(pz => {
          addGroundedPillar(roofExtra, px, pz, exactArchY, accentMat, 0.24, false);
        });
      });

    // ------------------------------------------------------------------
    // E. DOUBLE GABLE ROOF ('double-gable'): Twin pitched peaks + grounded columns
    // ------------------------------------------------------------------
    } else if (spec.roofType === 'double-gable') {
      const eaveY = 2.35;
      const halfSpan = width * 0.26;
      const peakRise = Math.tan(pitchRad) * halfSpan;

      [-width * 0.25, width * 0.25].forEach(gx => {
        [-1, 1].forEach(side => {
          const slopeLen = Math.hypot(halfSpan + 0.35, peakRise);
          const slope = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.20, roofD), accentMat);
          slope.position.set(gx + side * (halfSpan * 0.5), eaveY + peakRise * 0.5, 0);
          slope.rotation.z = -side * pitchRad;
          slope.castShadow = true;
          roofExtra.add(slope);
        });

        colZs.forEach(pz => {
          addGroundedPillar(roofExtra, gx, pz, eaveY + peakRise - 0.05, wallMat, 0.20, false);
        });
      });

      [-width * 0.46, 0, width * 0.46].forEach(px => {
        colZs.forEach(pz => {
          addGroundedPillar(roofExtra, px, pz, eaveY + 0.05, wallMat, 0.24, false);
        });
      });

    // ------------------------------------------------------------------
    // F. INFINITY POOL DECK ('infinity-pool'): Seated directly on terrace slab (no floating roof above)
    // ------------------------------------------------------------------
    } else if (spec.roofType === 'infinity-pool') {
      const deckW = width * 0.78;
      const deckD = depth * 0.46;
      const deck = new THREE.Mesh(new THREE.BoxGeometry(deckW, 0.72, deckD), wallMat);
      deck.position.set(0, 0.44, depth * 0.14);
      deck.castShadow = true;
      deck.receiveShadow = true;
      roofExtra.add(deck);

      const water = new THREE.Mesh(new THREE.BoxGeometry(deckW - 0.7, 0.18, deckD - 0.65), poolWaterMat);
      water.position.set(0, 0.78, depth * 0.14);
      roofExtra.add(water);

      const infinityGlass = new THREE.Mesh(new THREE.BoxGeometry(deckW - 0.6, 0.78, 0.08), glassMat);
      infinityGlass.position.set(0, 0.54, depth * 0.14 + deckD / 2 + 0.02);
      roofExtra.add(infinityGlass);

      const sunDeck = new THREE.Mesh(new THREE.BoxGeometry(deckW, 0.18, depth * 0.24), accentMat);
      sunDeck.position.set(0, 0.18, -depth * 0.24);
      roofExtra.add(sunDeck);

    // ------------------------------------------------------------------
    // G. TEAK SKY PERGOLA ('pergola'): Grounded 4-pillar architectural pergola pavilion
    // ------------------------------------------------------------------
    } else if (spec.roofType === 'pergola') {
      const pergW = width * 0.78;
      const pergD = depth * 0.64;
      const pergH = 2.75;

      const frontBeam = new THREE.Mesh(new THREE.BoxGeometry(pergW, 0.26, 0.24), accentMat);
      frontBeam.position.set(0, pergH, pergD / 2);
      roofExtra.add(frontBeam);

      const backBeam = new THREE.Mesh(new THREE.BoxGeometry(pergW, 0.26, 0.24), accentMat);
      backBeam.position.set(0, pergH, -pergD / 2);
      roofExtra.add(backBeam);

      [-pergW / 2 + 0.12, pergW / 2 - 0.12].forEach(sx => {
        const sideBeam = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.26, pergD), accentMat);
        sideBeam.position.set(sx, pergH, 0);
        roofExtra.add(sideBeam);
      });

      const slatCount = Math.max(8, Math.round(pergW / 0.95));
      for (let i = 0; i < slatCount; i++) {
        const lx = -pergW / 2 + 0.55 + (i / (slatCount - 1)) * (pergW - 1.1);
        const slat = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, pergD - 0.1), wallMat);
        slat.position.set(lx, pergH + 0.04, 0);
        slat.castShadow = true;
        roofExtra.add(slat);
      }

      [-pergW / 2 + 0.18, pergW / 2 - 0.18].forEach(px => {
        [-pergD / 2 + 0.18, pergD / 2 - 0.18].forEach(pz => {
          addGroundedPillar(roofExtra, px, pz, pergH, accentMat, 0.26, false);
        });
      });

    // ------------------------------------------------------------------
    // H. FLOATING CANOPY ('floating-canopy'): Connected pavilion roof with 6 grounded columns
    // ------------------------------------------------------------------
    } else {
      const roofH = 2.85;
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(roofW, 0.24, roofD), wallMat);
      canopy.position.set(0, roofH, 0.15);
      canopy.castShadow = true;
      roofExtra.add(canopy);

      const rim = new THREE.Mesh(new THREE.BoxGeometry(roofW + 0.08, 0.08, roofD + 0.08), accentMat);
      rim.position.set(0, roofH - 0.14, 0.15);
      roofExtra.add(rim);

      colXs.forEach(px => {
        colZs.forEach(pz => {
          addGroundedPillar(roofExtra, px, pz, roofH - 0.08, wallMat, 0.24, false);
        });
      });
    }

    roofGroup.add(roofExtra);
  };

  // Hook directly after Section 18C/18E/18H reapply so our clean connected roof ALWAYS wins
  const prevReapply = AI.onReapply3D;
  AI.onReapply3D = function (extId) {
    if (typeof prevReapply === 'function') prevReapply(extId);
    AI.buildConnectedRoof();
  };

  // Restore original base terrace cleanly when toggling Compare
  const prevCompare = AI.onCompareToggle;
  if (typeof prevCompare === 'function') {
    AI.onCompareToggle = function () {
      prevCompare();
      if (AI.compareOriginal) {
        AI.buildConnectedRoof();
      }
    };
  }
})();
// ==========================================================================
// 18J. FIX 3 — REAL-TIME ROOF PITCH / CURVE SLIDER + ROOF SHAPE SELECTOR
// Paste directly at the bottom of app.js (below Section 18I) — zero deletions
// ==========================================================================
(function initAIStudioFix3LiveRoofPitchAndSelector() {
  if (window._aiStudioFix3RoofPitchReady) return;
  if (!window.BuildSphereAI) {
    console.warn('BuildSphereAI (Sections 18A–18I) must be loaded before Section 18J.');
    return;
  }
  window._aiStudioFix3RoofPitchReady = true;

  const AI = window.BuildSphereAI;

  const ROOF_OPTIONS = [
    { value: 'butterfly',       label: 'Butterfly V-Roof (Pitched)',     pitched: true },
    { value: 'sloped-shed',     label: 'Sloped Shed + Clerestory',       pitched: true },
    { value: 'curved-barrel',   label: 'Curved Barrel Vault (Arch)',     pitched: true },
    { value: 'double-gable',    label: 'Double Gable Peaks',             pitched: true },
    { value: 'solar-wing',      label: 'Solar Panel Array (Tilted)',     pitched: true },
    { value: 'pergola',         label: 'Teak Sky Pergola (Flat)',        pitched: false },
    { value: 'infinity-pool',   label: 'Infinity Pool Deck (Flat)',      pitched: false },
    { value: 'floating-canopy', label: 'Floating Pavilion Canopy (Flat)', pitched: false }
  ];

  const PITCHED_ROOFS = new Set(ROOF_OPTIONS.filter(r => r.pitched).map(r => r.value));

  const LEGACY_TO_DNA_ROOF = {
    'pergola-lounge': 'pergola',
    'infinity-deck': 'infinity-pool',
    'solar-canopy': 'solar-wing',
    'butterfly-roof': 'butterfly'
  };

  const FACADE_FROM_PRESET = {
    'skyline-glass': 'curtain-glass',
    'cantilever-horizon': 'cantilever',
    'parametric-wave': 'wave-louvers',
    'tropical-teak-fin': 'vertical-fins',
    'biophilic-skygarden': 'brise-soleil',
    'modern-jaali': 'jaali-screen',
    'pearl-champagne-frame': 'ribbon-bands',
    'mediterranean-colonnade': 'colonnade',
    'nordic-timber-glass': 'brise-soleil',
    'smart-solar-aero': 'diagrid'
  };

  // Ensure State.config.aiExteriorDNA exists and is active so Section 18I reads our roofType & roofPitchDeg
  function ensureDNAForRoofEdit() {
    if (!State.config.aiExteriorDNA) {
      const wallSpec = (AI.wallFinishes && AI.wallFinishes[State.config.aiWallFinish]) || { hex: '#F8FAFC' };
      const accSpec = (AI.accentFinishes && AI.accentFinishes[State.config.aiAccentFinish]) || { hex: '#C47E3E' };
      const extras = State.config.aiExtras || {};
      State.config.aiExteriorDNA = {
        facadeMode: FACADE_FROM_PRESET[State.config.aiExteriorId] || 'curtain-glass',
        roofType: LEGACY_TO_DNA_ROOF[State.config.terraceFeature] || 'butterfly',
        balconyStyle: extras.planters ? 'planter-trough' : 'frameless-glass',
        wallHex: wallSpec.hex || '#F8FAFC',
        accentHex: accSpec.hex || '#C47E3E',
        trimHex: '#CBD5E1',
        glassTintHex: '#93C5FD',
        overhangDepth: 1.4,
        finDensity: 8,
        roofPitchDeg: 16,
        staggerShift: 0.6,
        planters: Boolean(extras.planters),
        sunBreakers: Boolean(extras.sunBreakers),
        entryCanopy: extras.entryCanopy !== false,
        accentGlow: true
      };
    }

    // Ensure Section 18I's getActiveRoofSpec() enters DNA mode instead of falling back to legacy 4-roof map
    if (!String(State.config.aiExteriorId || '').startsWith('dna-')) {
      State.config.aiExteriorId = `dna-roof-${Date.now() % 100000}`;
    }

    return State.config.aiExteriorDNA;
  }

  function updateRoofLiveWithoutFlicker() {
    AI.compareOriginal = false;

    // If no house is built yet, generate it first
    if (!State.houseIsGenerated || !houseRoot || houseRoot.children.length === 0) {
      if (typeof AI.rebuild3D === 'function') AI.rebuild3D();
      return;
    }

    // Instant 60fps roof-only geometry rebuild via Section 18I (zero full-house flicker)
    if (typeof AI.buildConnectedRoof === 'function') {
      AI.buildConnectedRoof();
    } else if (typeof AI.rebuild3D === 'function') {
      AI.rebuild3D();
    }
  }

  function syncRoofSelectorAndPitchUI(hintMsg) {
    const dna = State.config.aiExteriorDNA;
    const activeRoof = (dna && dna.roofType) || LEGACY_TO_DNA_ROOF[State.config.terraceFeature] || 'pergola';
    const activePitch = (dna && typeof dna.roofPitchDeg === 'number') ? dna.roofPitchDeg : 16;

    const selectEl = document.getElementById('ai-dna-roof-select');
    if (selectEl && selectEl.value !== activeRoof) {
      selectEl.value = activeRoof;
    }

    const pitchSlider = document.getElementById('ai-dna-pitch-slider');
    const pitchVal = document.getElementById('ai-dna-pitch-val');
    if (pitchSlider) pitchSlider.value = String(activePitch);
    if (pitchVal) {
      const unitLabel = activeRoof === 'curved-barrel' ? `${activePitch}° Arch` : `${activePitch}° Tilt`;
      pitchVal.textContent = unitLabel;
    }

    const hintEl = document.getElementById('ai-dna-pitch-hint');
    if (hintEl) {
      if (hintMsg) {
        hintEl.textContent = hintMsg;
        hintEl.style.color = '#059669';
      } else if (PITCHED_ROOFS.has(activeRoof)) {
        hintEl.textContent = activeRoof === 'curved-barrel'
          ? 'Dragging adjusts the barrel-vault arch height live.'
          : (activeRoof === 'solar-wing'
              ? 'Dragging tilts the solar panel array angle live.'
              : 'Dragging tilts the roof pitch & pillars live.');
        hintEl.style.color = '#64748b';
      } else {
        hintEl.textContent = 'Flat roof active — drag slider to auto-switch to Butterfly V-Roof.';
        hintEl.style.color = '#b45309';
      }
    }
  }

  function upgradeDNATunerRoofControls() {
    const box = document.getElementById('ai-live-dna-controls-box');
    const oldSlider = document.getElementById('ai-dna-pitch-slider');
    if (!box || !oldSlider || box.dataset.fix3Mounted === 'true') return;
    box.dataset.fix3Mounted = 'true';

    // 1. Insert the Roof Shape dropdown right above the Roof Pitch / Curve slider
    const pitchWrapper = oldSlider.parentElement;
    const shapeWrap = document.createElement('div');
    shapeWrap.style.cssText = 'margin-bottom:9px;';
    shapeWrap.innerHTML = `
      <div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:700;color:#334155;margin-bottom:4px;">
        <span>Roof Shape</span>
        <span style="font-size:9.5px;color:#0284c7;font-weight:700;">8 3D Profiles</span>
      </div>
      <select id="ai-dna-roof-select" style="width:100%;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;font-size:11px;font-weight:700;cursor:pointer;outline:none;">
        ${ROOF_OPTIONS.map(opt => `<option value="${opt.value}">${opt.label}</option>`).join('')}
      </select>
    `;
    box.insertBefore(shapeWrap, pitchWrapper);

    // 2. Replace the pitch slider with a clean clone (8°–28° matching Section 18I) to detach Section 18G's heavy rebuild3D listener
    const freshSlider = oldSlider.cloneNode(true);
    freshSlider.min = '8';
    freshSlider.max = '28';
    freshSlider.step = '1';
    oldSlider.parentNode.replaceChild(freshSlider, oldSlider);

    const hintDiv = document.createElement('div');
    hintDiv.id = 'ai-dna-pitch-hint';
    hintDiv.style.cssText = 'font-size:9.5px;color:#64748b;margin-top:2px;line-height:1.3;';
    pitchWrapper.appendChild(hintDiv);

    // 3. Wire Roof Shape selector -> instant connected 3D roof swap
    const selectEl = document.getElementById('ai-dna-roof-select');
    selectEl?.addEventListener('change', (e) => {
      if (typeof AI.pushUndo === 'function') AI.pushUndo();
      const dna = ensureDNAForRoofEdit();
      dna.roofType = e.currentTarget.value;

      // Sync legacy terraceFeature field so Live Customizer roof pills stay highlighted accurately
      const reverseMap = {
        'pergola': 'pergola-lounge',
        'infinity-pool': 'infinity-deck',
        'solar-wing': 'solar-canopy',
        'butterfly': 'butterfly-roof'
      };
      if (reverseMap[dna.roofType]) {
        State.config.terraceFeature = reverseMap[dna.roofType];
      }

      updateRoofLiveWithoutFlicker();
      syncRoofSelectorAndPitchUI();
      AI.onSyncCustomizerUI?.();
    });

    // 4. Wire Roof Pitch / Curve slider -> auto-switches flat roofs to Butterfly + instant 60fps 3D roof morph
    let pitchUndoLock = null;
    freshSlider.addEventListener('input', (e) => {
      if (!pitchUndoLock) {
        if (typeof AI.pushUndo === 'function') AI.pushUndo();
        pitchUndoLock = setTimeout(() => { pitchUndoLock = null; }, 800);
      }

      const dna = ensureDNAForRoofEdit();
      let autoNote = '';

      // If current roof is flat (pergola / pool / floating canopy), auto-switch to Butterfly so the pitch change is immediately visible
      if (!PITCHED_ROOFS.has(dna.roofType)) {
        dna.roofType = 'butterfly';
        State.config.terraceFeature = 'butterfly-roof';
        autoNote = 'Switched to Butterfly V-Roof so you can see the pitch live!';
      }

      dna.roofPitchDeg = parseInt(e.currentTarget.value, 10) || 16;
      updateRoofLiveWithoutFlicker();
      syncRoofSelectorAndPitchUI(autoNote);
    });

    syncRoofSelectorAndPitchUI();
  }

  // Keep the new Roof Shape dropdown & pitch hint synced whenever any preset/pill/DNA card changes
  const prevSync = AI.onSyncCustomizerUI;
  AI.onSyncCustomizerUI = function () {
    if (typeof prevSync === 'function') prevSync();
    syncRoofSelectorAndPitchUI();
  };

  const bootFix3 = () => {
    upgradeDNATunerRoofControls();
    setTimeout(upgradeDNATunerRoofControls, 750);
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootFix3);
  } else {
    bootFix3();
  }
})();
// ==========================================================================
// 18K. FIX 4 — SLEEK PARAMETRIC WAVE RIBBON FACADE REDESIGN
// Paste directly at the bottom of app.js (below Section 18J) — zero deletions
// ==========================================================================
(function initAIStudioFix4ParametricWaveRedesign() {
  if (window._aiStudioFix4WaveReady) return;
  if (!window.BuildSphereAI) {
    console.warn('BuildSphereAI (Sections 18A–18J) must be loaded before Section 18K.');
    return;
  }
  window._aiStudioFix4WaveReady = true;

  const AI = window.BuildSphereAI;

  function parseHex(val, fallback) {
    if (typeof val === 'number') return val;
    if (typeof val === 'string' && /^#[0-9a-fA-F]{6}$/.test(val.trim())) {
      return parseInt(val.trim().slice(1), 16);
    }
    return fallback;
  }

  function clampNum(v, lo, hi, fb) {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : fb;
  }

  function isParametricWaveActive(extId) {
    const dna = State.config.aiExteriorDNA;
    const isDNA = Boolean(dna && String(extId || State.config.aiExteriorId || '').startsWith('dna-'));
    if (isDNA) return dna.facadeMode === 'wave-louvers';
    return (extId || State.config.aiExteriorId) === 'parametric-wave';
  }

  // Build a smooth extruded 3D wave slab/ribbon in the X-Z plane (extrudes upward along +Y)
  // Using sy = -zWorld with rotation.x = -PI/2 maps (sx, sy, sz) -> (sx, +sz, +zWorld) cleanly.
  function createWaveExtrudedMesh(halfW, zBack, zFrontFn, thickness, mat, segments) {
    const segs = Math.max(24, segments || 44);
    const shape = new THREE.Shape();

    // Start at left back anchor (inside the building wall for zero gaps)
    shape.moveTo(-halfW, -zBack);
    shape.lineTo(halfW, -zBack);

    // Sweep right-to-left along the sculpted sinusoidal front wave edge
    for (let i = segs; i >= 0; i--) {
      const t = i / segs;
      const x = -halfW + t * (2 * halfW);
      const zFront = zFrontFn(x, t);
      shape.lineTo(x, -zFront);
    }
    shape.closePath();

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: thickness,
      bevelEnabled: false,
      curveSegments: 12
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  // Build a thin curved strip (for frameless curved glass balustrades & slim accent edge trims)
  function createWaveStripMesh(halfW, zInnerFn, zOuterFn, height, mat, segments) {
    const segs = Math.max(24, segments || 44);
    const shape = new THREE.Shape();

    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const x = -halfW + t * (2 * halfW);
      const zIn = zInnerFn(x, t);
      if (i === 0) shape.moveTo(x, -zIn);
      else shape.lineTo(x, -zIn);
    }
    for (let i = segs; i >= 0; i--) {
      const t = i / segs;
      const x = -halfW + t * (2 * halfW);
      const zOut = zOuterFn(x, t);
      shape.lineTo(x, -zOut);
    }
    shape.closePath();

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: height,
      bevelEnabled: false
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.rotation.x = -Math.PI / 2;
    return mesh;
  }

  // Sculpt a crisp, luxury architectural Parametric Wave Ribbon facade across all locked floors
  AI.sculptParametricWaveFacade = function () {
    const villa = AI.getActiveVilla ? AI.getActiveVilla() : (houseRoot && houseRoot.children[0]);
    if (!villa || AI.compareOriginal) return;

    const floorGroups = villa.children.filter(c => c.userData && typeof c.userData.floorIndex === 'number');
    if (floorGroups.length === 0) return;

    const dims = AI.measureActiveVilla ? AI.measureActiveVilla(villa) : {
      width: 16.4, depth: 14.2, wallHt: 3.32, slabT: 0.28, wallMidY: 1.94
    };
    const { width, depth, wallHt, slabT, wallMidY } = dims;

    const dna = State.config.aiExteriorDNA;
    const isDNA = Boolean(dna && String(State.config.aiExteriorId || '').startsWith('dna-'));

    const wallSpec = (AI.wallFinishes && AI.wallFinishes[State.config.aiWallFinish]) || { color: 0xf8fafc };
    const accSpec = (AI.accentFinishes && AI.accentFinishes[State.config.aiAccentFinish]) || { color: 0xd4af6a };

    const wallHex = isDNA ? parseHex(dna.wallHex, 0xf8fafc) : (wallSpec.color || 0xf8fafc);
    const accentHex = isDNA ? parseHex(dna.accentHex, 0xd4af6a) : (accSpec.color || 0xd4af6a);
    const trimHex = isDNA ? parseHex(dna.trimHex, 0xcbd5e1) : 0xcbd5e1;
    const glassHex = isDNA ? parseHex(dna.glassTintHex, 0x93c5fd) : 0xbae6fd;

    const overhang = isDNA ? clampNum(dna.overhangDepth, 0.8, 2.4, 1.5) : 1.55;
    const finDensity = isDNA ? Math.round(clampNum(dna.finDensity, 4, 12, 7)) : 7;
    const showGlow = isDNA ? Boolean(dna.accentGlow) : true;

    const wallMat = new THREE.MeshStandardMaterial({ color: wallHex, roughness: 0.24, metalness: 0.05 });
    const accentMat = new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.26, metalness: 0.52 });
    const mullionMat = new THREE.MeshStandardMaterial({ color: trimHex, roughness: 0.22, metalness: 0.75 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: glassHex,
      metalness: 0.06,
      roughness: 0.05,
      transparent: true,
      opacity: 0.44,
      transmission: 0.74
    });
    const warmCoveMat = new THREE.MeshStandardMaterial({
      color: 0xfff3c4,
      emissive: 0xffd166,
      emissiveIntensity: 0.85,
      roughness: 0.2
    });

    const halfW = width / 2 + 0.35;
    const wallFaceZ = depth / 2;
    const waveFreq = (Math.PI * 2.0) / width; // One full, graceful S-wave across the elevation

    floorGroups.forEach(fg => {
      const fIdx = fg.userData.floorIndex;
      const shell = fg.getObjectByName(`Exterior_Shell_F${fIdx}`);
      if (!shell) return;

      // Cleanly remove the old clunky horizontal box bars from 18C/18E
      ['AI_Front_Overlay', 'AI_Side_Overlay'].forEach(gName => {
        const old = shell.getObjectByName(gName);
        if (old) shell.remove(old);
      });

      // Keep base structural walls crisp and bright
      shell.children.forEach(ch => {
        if (ch.isMesh && ch.geometry && ch.geometry.type === 'BoxGeometry') {
          const p = ch.geometry.parameters;
          if (p && Math.abs(p.height - wallHt) < 0.12 && (p.width >= width - 0.6 || p.depth >= depth - 0.6)) {
            ch.material = wallMat;
          }
        }
      });

      const frontOverlay = new THREE.Group();
      frontOverlay.name = 'AI_Front_Overlay';
      const sideOverlay = new THREE.Group();
      sideOverlay.name = 'AI_Side_Overlay';

      // Smooth architectural phase progression between floors (gentle organic rhythm, never jagged)
      const phase = fIdx * 0.85;
      const baseProj = fIdx === 0 ? Math.min(1.05, overhang * 0.68) : Math.max(1.45, overhang);
      const waveAmp = fIdx === 0 ? 0.34 : 0.56;

      // Exact wave Z-curve along X for this floor's top fascia & balcony edge
      const waveTopZ = (x) => wallFaceZ + baseProj + waveAmp * Math.sin(waveFreq * x + phase);
      const waveBotZ = (x) => wallFaceZ + Math.max(1.35, baseProj - 0.12) + (waveAmp * 0.88) * Math.sin(waveFreq * x + phase - 0.35);

      // 1. Open, Unobstructed Full-Width Architectural Glazing Band (clean sightlines)
      const glassBand = new THREE.Mesh(
        new THREE.BoxGeometry(width - 0.5, wallHt - 0.36, 0.08),
        glassMat
      );
      glassBand.position.set(0, wallMidY, wallFaceZ + 0.14);
      frontOverlay.add(glassBand);

      // 2. Sculpted Upper Wave Slab Ribbon (anchored solidly into the building wall at wallFaceZ - 0.18)
      const upperRibbon = createWaveExtrudedMesh(halfW, wallFaceZ - 0.18, waveTopZ, 0.28, wallMat, 46);
      upperRibbon.position.y = slabT + wallHt - 0.26;
      frontOverlay.add(upperRibbon);

      // Crisp Champagne / Accent Edge Lip hugging the exact front wave curve
      const upperAccentLip = createWaveStripMesh(
        halfW,
        (x) => waveTopZ(x) - 0.12,
        (x) => waveTopZ(x) + 0.03,
        0.09,
        accentMat,
        46
      );
      upperAccentLip.position.y = slabT + wallHt - 0.31;
      frontOverlay.add(upperAccentLip);

      if (showGlow) {
        const coveStrip = createWaveStripMesh(
          halfW - 0.15,
          (x) => waveTopZ(x) - 0.22,
          (x) => waveTopZ(x) - 0.14,
          0.035,
          warmCoveMat,
          42
        );
        coveStrip.position.y = slabT + wallHt - 0.29;
        frontOverlay.add(coveStrip);
      }

      // 3. Upper Floors: Sculpted Wave Balcony Deck + Frameless Curved Glass Balustrade + Accent Handrail
      if (fIdx > 0) {
        const botDeck = createWaveExtrudedMesh(halfW, wallFaceZ - 0.18, waveBotZ, 0.24, wallMat, 46);
        botDeck.position.y = slabT - 0.06;
        frontOverlay.add(botDeck);

        const deckTrim = createWaveStripMesh(
          halfW,
          (x) => waveBotZ(x) - 0.10,
          (x) => waveBotZ(x) + 0.025,
          0.08,
          accentMat,
          46
        );
        deckTrim.position.y = slabT - 0.08;
        frontOverlay.add(deckTrim);

        // Frameless curved glass balustrade seated directly onto the sculpted balcony deck
        const glassRail = createWaveStripMesh(
          halfW - 0.12,
          (x) => waveBotZ(x) - 0.11,
          (x) => waveBotZ(x) - 0.05,
          0.98,
          glassMat,
          46
        );
        glassRail.position.y = slabT + 0.18;
        frontOverlay.add(glassRail);

        // Slim metallic handrail capping the curved glass cleanly
        const handrail = createWaveStripMesh(
          halfW - 0.10,
          (x) => waveBotZ(x) - 0.13,
          (x) => waveBotZ(x) - 0.03,
          0.055,
          accentMat,
          46
        );
        handrail.position.y = slabT + 1.16;
        frontOverlay.add(handrail);
      }

      // 4. Clean Ground-to-Slab Vertical Structural Mullions (Real physical connectivity, open sightlines)
      const colCount = Math.max(5, Math.min(10, finDensity));
      const span = width - 0.9;
      for (let i = 0; i < colCount; i++) {
        const mx = -span / 2 + (span / (colCount - 1)) * i;

        // Keep ground-floor main entrance portal completely clear & welcoming
        if (fIdx === 0 && Math.abs(mx + 0.2) < 2.25) continue;

        const zFrontLocal = waveTopZ(mx) - 0.18;
        const finDepth = Math.max(0.28, Math.min(1.15, (zFrontLocal - wallFaceZ) * 0.52));
        const isCorner = (i === 0 || i === colCount - 1);

        const colBaseY = fIdx === 0 ? 0.04 : slabT;
        const colH = (slabT + wallHt - 0.24) - colBaseY;

        // Slim vertical structural mullion connecting floor slab straight into upper wave fascia underside
        const mullion = new THREE.Mesh(
          new THREE.BoxGeometry(isCorner ? 0.18 : 0.09, colH, finDepth),
          isCorner ? accentMat : mullionMat
        );
        mullion.position.set(mx, colBaseY + colH / 2, wallFaceZ + finDepth / 2 - 0.04);
        mullion.castShadow = true;
        frontOverlay.add(mullion);

        // Slender vertical drop-tie column at the outer corners & flanking bays anchoring wave ribbon edges
        if (isCorner || i === 1 || i === colCount - 2) {
          const tieZ = Math.min(waveTopZ(mx), fIdx > 0 ? waveBotZ(mx) : waveTopZ(mx)) - 0.14;
          const tieCol = new THREE.Mesh(
            new THREE.CylinderGeometry(0.065, 0.065, colH, 12),
            accentMat
          );
          tieCol.position.set(mx, colBaseY + colH / 2, tieZ);
          tieCol.castShadow = true;
          frontOverlay.add(tieCol);
        }
      }

      // 5. Seamless 360-Degree Side Facade Wrap-Around Cornice Bands
      [-1, 1].forEach(side => {
        const sideBand = new THREE.Mesh(
          new THREE.BoxGeometry(0.46, 0.28, depth + 0.55),
          wallMat
        );
        sideBand.position.set(side * (width / 2 + 0.16), slabT + wallHt - 0.12, 0.08);
        sideOverlay.add(sideBand);

        const sideAccent = new THREE.Mesh(
          new THREE.BoxGeometry(0.50, 0.08, depth + 0.60),
          accentMat
        );
        sideAccent.position.set(side * (width / 2 + 0.16), slabT + wallHt - 0.27, 0.08);
        sideOverlay.add(sideAccent);
      });

      shell.add(frontOverlay);
      shell.add(sideOverlay);
    });

    if (typeof AI.onSyncInspection === 'function') {
      AI.onSyncInspection(State.activeInspectionMode || 'exterior');
    }
  };

  // Intercept reapply pipeline: if Parametric Wave / wave-louvers is active, replace old bars with the sculpted wave ribbon
  const prevReapply = AI.onReapply3D;
  AI.onReapply3D = function (extId) {
    if (typeof prevReapply === 'function') prevReapply(extId);
    if (isParametricWaveActive(extId)) {
      AI.sculptParametricWaveFacade();
      // Keep Section 18I's connected roof intact on top
      if (typeof AI.buildConnectedRoof === 'function') AI.buildConnectedRoof();
    }
  };
})();
// ==========================================================================
// 18L. FACADE STYLE DROPDOWN INSIDE LIVE 3D DNA TUNER (ALL 10 DNA FACADES)
// Paste directly at the bottom of app.js (below Section 18K) — zero deletions
// ==========================================================================
(function initAIStudioStep8FacadeStyleDropdown() {
  if (window._aiStudioStep8FacadeDropdownReady) return;
  if (!window.BuildSphereAI) {
    console.warn('BuildSphereAI (Sections 18A–18K) must be loaded before Section 18L.');
    return;
  }
  window._aiStudioStep8FacadeDropdownReady = true;

  const AI = window.BuildSphereAI;

  const FACADE_OPTIONS = [
    { value: 'diagrid',       label: 'Diagrid Structural Glass' },
    { value: 'cantilever',    label: 'Asymmetrical Cantilever' },
    { value: 'staggered',     label: 'Staggered Offset Volumes' },
    { value: 'wave-louvers',  label: 'Sculpted Wave Ribbon' },
    { value: 'vertical-fins', label: 'Vertical Architectural Fins' },
    { value: 'jaali-screen',  label: 'Contemporary Indian Jaali' },
    { value: 'colonnade',     label: 'Sunlit Colonnade Pillars' },
    { value: 'ribbon-bands',  label: 'Horizontal Ribbon Bands' },
    { value: 'brise-soleil',  label: 'Angled Brise-Soleil Shades' },
    { value: 'curtain-glass', label: 'Full Curtain-Wall Glass' }
  ];

  const PRESET_TO_FACADE = {
    'skyline-glass': 'curtain-glass',
    'cantilever-horizon': 'cantilever',
    'parametric-wave': 'wave-louvers',
    'tropical-teak-fin': 'vertical-fins',
    'biophilic-skygarden': 'brise-soleil',
    'modern-jaali': 'jaali-screen',
    'pearl-champagne-frame': 'ribbon-bands',
    'mediterranean-colonnade': 'colonnade',
    'nordic-timber-glass': 'brise-soleil',
    'smart-solar-aero': 'diagrid'
  };

  const LEGACY_ROOF_TO_DNA = {
    'pergola-lounge': 'pergola',
    'infinity-deck': 'infinity-pool',
    'solar-canopy': 'solar-wing',
    'butterfly-roof': 'butterfly'
  };

  function ensureDNAForFacadeEdit() {
    if (!State.config.aiExteriorDNA) {
      const wallSpec = (AI.wallFinishes && AI.wallFinishes[State.config.aiWallFinish]) || { hex: '#F8FAFC' };
      const accSpec = (AI.accentFinishes && AI.accentFinishes[State.config.aiAccentFinish]) || { hex: '#C47E3E' };
      const extras = State.config.aiExtras || {};
      State.config.aiExteriorDNA = {
        facadeMode: PRESET_TO_FACADE[State.config.aiExteriorId] || 'curtain-glass',
        roofType: LEGACY_ROOF_TO_DNA[State.config.terraceFeature] || 'pergola',
        balconyStyle: extras.planters ? 'planter-trough' : 'frameless-glass',
        wallHex: wallSpec.hex || '#F8FAFC',
        accentHex: accSpec.hex || '#C47E3E',
        trimHex: '#CBD5E1',
        glassTintHex: '#93C5FD',
        overhangDepth: 1.5,
        finDensity: 8,
        roofPitchDeg: 16,
        staggerShift: 0.9,
        planters: Boolean(extras.planters),
        sunBreakers: Boolean(extras.sunBreakers),
        entryCanopy: extras.entryCanopy !== false,
        accentGlow: true
      };
    }

    if (!String(State.config.aiExteriorId || '').startsWith('dna-')) {
      State.config.aiExteriorId = `dna-facade-${Date.now() % 100000}`;
    }

    return State.config.aiExteriorDNA;
  }

  function syncFacadeDropdownUI() {
    const selectEl = document.getElementById('ai-dna-facade-select');
    if (!selectEl) return;

    const dna = State.config.aiExteriorDNA;
    const isDNA = Boolean(dna && String(State.config.aiExteriorId || '').startsWith('dna-'));
    const activeFacade = isDNA
      ? (dna.facadeMode || 'curtain-glass')
      : (PRESET_TO_FACADE[State.config.aiExteriorId] || 'curtain-glass');

    if (selectEl.value !== activeFacade) {
      selectEl.value = activeFacade;
    }
  }

  function applyFacadeChangeLive(selectedMode) {
    if (typeof AI.pushUndo === 'function') AI.pushUndo();
    AI.compareOriginal = false;

    const dna = ensureDNAForFacadeEdit();
    dna.facadeMode = selectedMode;

    // Ensure cantilever/staggered modes have a clear visible horizontal shift
    if ((selectedMode === 'staggered' || selectedMode === 'cantilever') && (!dna.staggerShift || dna.staggerShift < 0.7)) {
      dna.staggerShift = 1.05;
    }

    const opt = FACADE_OPTIONS.find(o => o.value === selectedMode);
    const labelEl = document.getElementById('label-house-model');
    if (labelEl && opt) {
      labelEl.textContent = `${opt.label} (${State.config.floors}F • ${State.config.bhk} BHK)`;
    }

    // Apply immediately on the active 3D building with zero full-house flicker
    if (State.houseIsGenerated && houseRoot && houseRoot.children.length > 0 && typeof AI.onReapply3D === 'function') {
      AI.onReapply3D(State.config.aiExteriorId);
    } else if (typeof AI.rebuild3D === 'function') {
      AI.rebuild3D();
    }

    AI.updateHeaderStatus?.();
    AI.onSyncCustomizerUI?.();

    if (opt && typeof showSnapshotToast === 'function') {
      showSnapshotToast(`Switched 3D facade to "${opt.label}"`);
    }
  }

  function mountFacadeStyleDropdown() {
    const box = document.getElementById('ai-live-dna-controls-box');
    if (!box || document.getElementById('ai-dna-facade-select')) return;

    const wrap = document.createElement('div');
    wrap.style.cssText = 'margin-bottom:9px;';
    wrap.innerHTML = `
      <div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:700;color:#334155;margin-bottom:4px;">
        <span>Facade Style</span>
        <span style="font-size:9.5px;color:#0284c7;font-weight:700;">10 DNA Systems</span>
      </div>
      <select id="ai-dna-facade-select" style="width:100%;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;font-size:11px;font-weight:700;cursor:pointer;outline:none;">
        ${FACADE_OPTIONS.map(opt => `<option value="${opt.value}">${opt.label}</option>`).join('')}
      </select>
    `;

    // Place right below the LIVE 3D DNA TUNER header (above Roof Shape)
    const roofSelect = document.getElementById('ai-dna-roof-select');
    if (roofSelect && roofSelect.parentElement && roofSelect.parentElement.parentElement === box) {
      box.insertBefore(wrap, roofSelect.parentElement);
    } else if (box.children.length > 1) {
      box.insertBefore(wrap, box.children[1]);
    } else {
      box.appendChild(wrap);
    }

    document.getElementById('ai-dna-facade-select')?.addEventListener('change', (e) => {
      applyFacadeChangeLive(e.currentTarget.value);
    });

    syncFacadeDropdownUI();
  }

  const prevSync = AI.onSyncCustomizerUI;
  AI.onSyncCustomizerUI = function () {
    if (typeof prevSync === 'function') prevSync();
    syncFacadeDropdownUI();
  };

  const bootStep8 = () => {
    mountFacadeStyleDropdown();
    setTimeout(mountFacadeStyleDropdown, 850);
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootStep8);
  } else {
    bootStep8();
  }
})();
// ==========================================================================
// 18M. BALCONY STYLE DROPDOWN + COPY / PASTE DNA JSON (SAVE & RELOAD EXTERIOR)
// Paste directly at the bottom of app.js (below Section 18L) — zero deletions
// ==========================================================================
(function initAIStudioStep9BalconyAndDNAJSON() {
  if (window._aiStudioStep9BalconyJsonReady) return;
  if (!window.BuildSphereAI) {
    console.warn('BuildSphereAI (Sections 18A–18L) must be loaded before Section 18M.');
    return;
  }
  window._aiStudioStep9BalconyJsonReady = true;

  const AI = window.BuildSphereAI;

  const BALCONY_OPTIONS = [
    { value: 'frameless-glass',  label: 'Frameless Crystal Glass' },
    { value: 'horizontal-rails', label: 'Horizontal Metal Rails' },
    { value: 'planter-trough',   label: 'Green Planter Trough' },
    { value: 'curved-slab',      label: 'Curved Balcony Slab' }
  ];

  const VALID_FACADES = [
    'diagrid', 'cantilever', 'staggered', 'curtain-glass', 'wave-louvers',
    'vertical-fins', 'jaali-screen', 'colonnade', 'ribbon-bands', 'brise-soleil'
  ];
  const VALID_ROOFS = [
    'butterfly', 'sloped-shed', 'curved-barrel', 'double-gable',
    'floating-canopy', 'infinity-pool', 'solar-wing', 'pergola'
  ];
  const VALID_BALCONIES = BALCONY_OPTIONS.map(o => o.value);

  const PRESET_TO_FACADE = {
    'skyline-glass': 'curtain-glass',
    'cantilever-horizon': 'cantilever',
    'parametric-wave': 'wave-louvers',
    'tropical-teak-fin': 'vertical-fins',
    'biophilic-skygarden': 'brise-soleil',
    'modern-jaali': 'jaali-screen',
    'pearl-champagne-frame': 'ribbon-bands',
    'mediterranean-colonnade': 'colonnade',
    'nordic-timber-glass': 'brise-soleil',
    'smart-solar-aero': 'diagrid'
  };

  const LEGACY_ROOF_TO_DNA = {
    'pergola-lounge': 'pergola',
    'infinity-deck': 'infinity-pool',
    'solar-canopy': 'solar-wing',
    'butterfly-roof': 'butterfly'
  };

  const DNA_ROOF_TO_LEGACY = {
    'pergola': 'pergola-lounge',
    'infinity-pool': 'infinity-deck',
    'solar-wing': 'solar-canopy',
    'butterfly': 'butterfly-roof'
  };

  function cleanHex(val, fallback) {
    return typeof val === 'string' && /^#[0-9a-fA-F]{6}$/.test(val.trim())
      ? val.trim().toUpperCase()
      : fallback;
  }

  function clampNum(val, lo, hi, fallback, asInt) {
    const n = Number(val);
    if (!Number.isFinite(n)) return fallback;
    const clamped = Math.max(lo, Math.min(hi, n));
    return asInt ? Math.round(clamped) : Math.round(clamped * 100) / 100;
  }

  function ensureActiveDNA() {
    if (!State.config.aiExteriorDNA) {
      const wallSpec = (AI.wallFinishes && AI.wallFinishes[State.config.aiWallFinish]) || { hex: '#F8FAFC' };
      const accSpec = (AI.accentFinishes && AI.accentFinishes[State.config.aiAccentFinish]) || { hex: '#C47E3E' };
      const extras = State.config.aiExtras || {};
      State.config.aiExteriorDNA = {
        facadeMode: PRESET_TO_FACADE[State.config.aiExteriorId] || 'curtain-glass',
        roofType: LEGACY_ROOF_TO_DNA[State.config.terraceFeature] || 'pergola',
        balconyStyle: extras.planters ? 'planter-trough' : 'frameless-glass',
        wallHex: (wallSpec.hex || '#F8FAFC').toUpperCase(),
        accentHex: (accSpec.hex || '#C47E3E').toUpperCase(),
        trimHex: '#CBD5E1',
        glassTintHex: '#93C5FD',
        overhangDepth: 1.5,
        finDensity: 8,
        roofPitchDeg: 16,
        staggerShift: 0.7,
        planters: Boolean(extras.planters),
        sunBreakers: Boolean(extras.sunBreakers),
        entryCanopy: extras.entryCanopy !== false,
        accentGlow: true
      };
    }

    if (!String(State.config.aiExteriorId || '').startsWith('dna-')) {
      State.config.aiExteriorId = `dna-custom-${Date.now() % 100000}`;
    }

    return State.config.aiExteriorDNA;
  }

  // Validate and sanitize pasted DNA JSON (accepts raw DNA object or { name, dna } wrapper)
  function sanitizeImportedDNA(parsed) {
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error('JSON must be an object containing DNA fields.');
    }

    const src = (parsed.dna && typeof parsed.dna === 'object' && !Array.isArray(parsed.dna))
      ? parsed.dna
      : parsed;

    const hasKnownKey = ['facadeMode', 'roofType', 'balconyStyle', 'wallHex', 'accentHex'].some(k => k in src);
    if (!hasKnownKey) {
      throw new Error('Missing BuildSphere DNA fields (e.g. facadeMode, roofType, wallHex).');
    }

    const cur = ensureActiveDNA();
    const facadeMode = VALID_FACADES.includes(String(src.facadeMode || '').trim().toLowerCase())
      ? String(src.facadeMode).trim().toLowerCase()
      : cur.facadeMode;
    const roofType = VALID_ROOFS.includes(String(src.roofType || '').trim().toLowerCase())
      ? String(src.roofType).trim().toLowerCase()
      : cur.roofType;
    const balconyStyle = VALID_BALCONIES.includes(String(src.balconyStyle || '').trim().toLowerCase())
      ? String(src.balconyStyle).trim().toLowerCase()
      : cur.balconyStyle;

    return {
      customName: typeof parsed.name === 'string' && parsed.name.trim() ? parsed.name.trim().slice(0, 56) : null,
      dna: {
        facadeMode,
        roofType,
        balconyStyle,
        wallHex: cleanHex(src.wallHex, cur.wallHex || '#F8FAFC'),
        accentHex: cleanHex(src.accentHex, cur.accentHex || '#C47E3E'),
        trimHex: cleanHex(src.trimHex, cur.trimHex || '#CBD5E1'),
        glassTintHex: cleanHex(src.glassTintHex, cur.glassTintHex || '#93C5FD'),
        overhangDepth: clampNum(src.overhangDepth, 0.6, 2.6, cur.overhangDepth ?? 1.5, false),
        finDensity: clampNum(src.finDensity, 4, 14, cur.finDensity ?? 8, true),
        roofPitchDeg: clampNum(src.roofPitchDeg, 8, 28, cur.roofPitchDeg ?? 16, true),
        staggerShift: clampNum(src.staggerShift, 0.0, 1.8, cur.staggerShift ?? 0.7, false),
        planters: typeof src.planters === 'boolean' ? src.planters : Boolean(cur.planters),
        sunBreakers: typeof src.sunBreakers === 'boolean' ? src.sunBreakers : Boolean(cur.sunBreakers),
        entryCanopy: typeof src.entryCanopy === 'boolean' ? src.entryCanopy : (cur.entryCanopy !== false),
        accentGlow: typeof src.accentGlow === 'boolean' ? src.accentGlow : Boolean(cur.accentGlow)
      }
    };
  }

  function applyLiveDNAAndSync(toastMsg, customTitle) {
    AI.compareOriginal = false;

    const dna = State.config.aiExteriorDNA;
    if (dna) {
      if (DNA_ROOF_TO_LEGACY[dna.roofType]) {
        State.config.terraceFeature = DNA_ROOF_TO_LEGACY[dna.roofType];
      }
      if (!State.config.aiExtras) {
        State.config.aiExtras = { planters: false, sunBreakers: false, entryCanopy: true, brightStudioLight: true };
      }
      State.config.aiExtras.planters = Boolean(dna.planters);
      State.config.aiExtras.sunBreakers = Boolean(dna.sunBreakers);
      State.config.aiExtras.entryCanopy = Boolean(dna.entryCanopy);
    }

    const labelEl = document.getElementById('label-house-model');
    if (labelEl && customTitle) {
      labelEl.textContent = `${customTitle} (${State.config.floors}F • ${State.config.bhk} BHK)`;
    }

    if (State.houseIsGenerated && houseRoot && houseRoot.children.length > 0 && typeof AI.onReapply3D === 'function') {
      AI.onReapply3D(State.config.aiExteriorId);
    } else if (typeof AI.rebuild3D === 'function') {
      AI.rebuild3D();
    }

    AI.updateHeaderStatus?.();
    AI.onSyncCustomizerUI?.();

    if (toastMsg && typeof showSnapshotToast === 'function') {
      showSnapshotToast(toastMsg);
    }
  }

  function syncBalconyDropdownUI() {
    const sel = document.getElementById('ai-dna-balcony-select');
    if (!sel) return;

    const dna = State.config.aiExteriorDNA;
    const isDNA = Boolean(dna && String(State.config.aiExteriorId || '').startsWith('dna-'));
    const activeBalcony = isDNA
      ? (dna.balconyStyle || 'frameless-glass')
      : ((State.config.aiExtras && State.config.aiExtras.planters) ? 'planter-trough' : 'frameless-glass');

    if (sel.value !== activeBalcony && VALID_BALCONIES.includes(activeBalcony)) {
      sel.value = activeBalcony;
    }
  }

  async function copyTextSafe(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_err) {
        // Fallback below for non-HTTPS or restricted contexts
      }
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (_err) {
      return false;
    }
  }

  function mountBalconyAndDNAJSONControls() {
    const box = document.getElementById('ai-live-dna-controls-box');
    if (!box || document.getElementById('ai-dna-balcony-select')) return;

    // 1. Insert Balcony Style dropdown right below Roof Shape (so Facade, Roof & Balcony sit together)
    const balconyWrap = document.createElement('div');
    balconyWrap.style.cssText = 'margin-bottom:9px;';
    balconyWrap.innerHTML = `
      <div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:700;color:#334155;margin-bottom:4px;">
        <span>Balcony Style</span>
        <span style="font-size:9.5px;color:#0284c7;font-weight:700;">4 Profiles</span>
      </div>
      <select id="ai-dna-balcony-select" style="width:100%;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;font-size:11px;font-weight:700;cursor:pointer;outline:none;">
        ${BALCONY_OPTIONS.map(opt => `<option value="${opt.value}">${opt.label}</option>`).join('')}
      </select>
    `;

    const roofSelect = document.getElementById('ai-dna-roof-select');
    if (roofSelect && roofSelect.parentElement && roofSelect.parentElement.parentElement === box) {
      roofSelect.parentElement.insertAdjacentElement('afterend', balconyWrap);
    } else {
      const pitchSlider = document.getElementById('ai-dna-pitch-slider');
      if (pitchSlider && pitchSlider.parentElement && pitchSlider.parentElement.parentElement === box) {
        box.insertBefore(balconyWrap, pitchSlider.parentElement);
      } else {
        box.appendChild(balconyWrap);
      }
    }

    // 2. Append Copy DNA JSON & Paste / Load DNA JSON buttons + inline drawer at the bottom of the tuner
    const ioWrap = document.createElement('div');
    ioWrap.id = 'ai-dna-json-io-wrap';
    ioWrap.style.cssText = 'margin-top:10px;padding-top:9px;border-top:1px dashed #cbd5e1;';
    ioWrap.innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
        <button type="button" id="btn-ai-copy-dna-json" style="background:#f1f5f9;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;padding:6.5px 8px;font-size:10.5px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:5px;">
          <i class="fa-regular fa-copy" style="color:#0284c7;"></i> Copy DNA JSON
        </button>
        <button type="button" id="btn-ai-toggle-paste-dna" style="background:#eff6ff;color:#0369a1;border:1px solid #7dd3fc;border-radius:8px;padding:6.5px 8px;font-size:10.5px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:5px;">
          <i class="fa-solid fa-file-import"></i> Paste DNA JSON
        </button>
      </div>

      <div id="ai-dna-json-drawer" style="display:none;margin-top:8px;">
        <textarea id="ai-dna-json-textarea" rows="5" placeholder='Paste BuildSphere DNA JSON here, e.g. {"facadeMode":"diagrid","roofType":"butterfly","wallHex":"#F8FAFC"}'
          style="width:100%;box-sizing:border-box;font-family:monospace;font-size:10px;line-height:1.35;background:#f8fafc;color:#0f172a;border:1px solid #94a3b8;border-radius:8px;padding:7px;resize:vertical;outline:none;"></textarea>
        <div id="ai-dna-json-feedback" style="font-size:10px;margin:4px 0 6px;display:none;"></div>
        <div style="display:flex;gap:6px;">
          <button type="button" id="btn-ai-apply-dna-json" style="flex:1;background:linear-gradient(135deg,#0284c7,#2563eb);color:#ffffff;border:none;border-radius:8px;padding:6.5px 9px;font-size:10.5px;font-weight:800;cursor:pointer;">
            <i class="fa-solid fa-check"></i> Load & Apply DNA
          </button>
          <button type="button" id="btn-ai-close-dna-drawer" style="background:#e2e8f0;color:#334155;border:none;border-radius:8px;padding:6.5px 10px;font-size:10.5px;font-weight:700;cursor:pointer;">
            Cancel
          </button>
        </div>
      </div>
    `;
    box.appendChild(ioWrap);

    // Wire Balcony Style dropdown
    document.getElementById('ai-dna-balcony-select')?.addEventListener('change', (e) => {
      if (typeof AI.pushUndo === 'function') AI.pushUndo();
      const chosen = e.currentTarget.value;
      const dna = ensureActiveDNA();
      dna.balconyStyle = chosen;
      if (chosen === 'planter-trough') dna.planters = true;

      const opt = BALCONY_OPTIONS.find(o => o.value === chosen);
      applyLiveDNAAndSync(opt ? `Switched balcony to "${opt.label}"` : 'Updated balcony style');
    });

    // Wire Copy DNA JSON button
    const copyBtn = document.getElementById('btn-ai-copy-dna-json');
    copyBtn?.addEventListener('click', async () => {
      const dna = ensureActiveDNA();
      const payload = {
        name: (document.getElementById('label-house-model')?.textContent || 'Custom 3D Exterior').split('(')[0].trim(),
        dna: { ...dna }
      };
      const jsonStr = JSON.stringify(payload, null, 2);
      const copied = await copyTextSafe(jsonStr);

      if (copied) {
        const origHtml = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fa-solid fa-check" style="color:#059669;"></i> Copied JSON!';
        copyBtn.style.borderColor = '#34d399';
        setTimeout(() => {
          copyBtn.innerHTML = origHtml;
          copyBtn.style.borderColor = '#cbd5e1';
        }, 1600);
        if (typeof showSnapshotToast === 'function') showSnapshotToast('Copied 3D Exterior DNA JSON to clipboard!');
      } else {
        // Fallback: open drawer prefilled so user can press Ctrl+C manually
        const drawer = document.getElementById('ai-dna-json-drawer');
        const ta = document.getElementById('ai-dna-json-textarea');
        const fb = document.getElementById('ai-dna-json-feedback');
        if (drawer) drawer.style.display = 'block';
        if (ta) { ta.value = jsonStr; ta.focus(); ta.select(); }
        if (fb) {
          fb.style.display = 'block';
          fb.style.color = '#0369a1';
          fb.textContent = 'Press Ctrl+C to copy the JSON above.';
        }
      }
    });

    // Wire Paste / Load drawer toggle
    const togglePasteBtn = document.getElementById('btn-ai-toggle-paste-dna');
    const drawer = document.getElementById('ai-dna-json-drawer');
    const ta = document.getElementById('ai-dna-json-textarea');
    const fb = document.getElementById('ai-dna-json-feedback');

    togglePasteBtn?.addEventListener('click', async () => {
      if (!drawer) return;
      const opening = drawer.style.display === 'none';
      drawer.style.display = opening ? 'block' : 'none';
      if (fb) fb.style.display = 'none';

      if (opening && ta) {
        ta.value = '';
        if (navigator.clipboard && typeof navigator.clipboard.readText === 'function') {
          try {
            const clip = (await navigator.clipboard.readText()).trim();
            if (clip.startsWith('{') && clip.includes('facadeMode')) {
              ta.value = clip;
            }
          } catch (_err) {
            // Browser denied auto-read; user can press Ctrl+V directly
          }
        }
        ta.focus();
      }
    });

    document.getElementById('btn-ai-close-dna-drawer')?.addEventListener('click', () => {
      if (drawer) drawer.style.display = 'none';
      if (fb) fb.style.display = 'none';
    });

    // Wire Load & Apply DNA JSON button
    document.getElementById('btn-ai-apply-dna-json')?.addEventListener('click', () => {
      const raw = (ta?.value || '').trim();
      if (!raw) {
        if (fb) {
          fb.style.display = 'block';
          fb.style.color = '#dc2626';
          fb.textContent = 'Paste a valid DNA JSON object first.';
        }
        return;
      }

      try {
        const parsed = JSON.parse(raw);
        const { customName, dna } = sanitizeImportedDNA(parsed);

        if (typeof AI.pushUndo === 'function') AI.pushUndo();
        State.config.aiExteriorDNA = dna;
        State.config.aiExteriorId = `dna-loaded-${dna.facadeMode}-${dna.roofType}-${Date.now() % 10000}`;

        applyLiveDNAAndSync(
          `Loaded custom 3D DNA (${dna.facadeMode} + ${dna.roofType})!`,
          customName || 'Loaded Custom DNA'
        );

        if (drawer) drawer.style.display = 'none';
        if (fb) fb.style.display = 'none';
      } catch (err) {
        if (fb) {
          fb.style.display = 'block';
          fb.style.color = '#dc2626';
          fb.textContent = `Invalid JSON: ${err.message}`;
        }
      }
    });

    syncBalconyDropdownUI();
  }

  const prevSync = AI.onSyncCustomizerUI;
  AI.onSyncCustomizerUI = function () {
    if (typeof prevSync === 'function') prevSync();
    syncBalconyDropdownUI();
  };

  const bootStep9 = () => {
    mountBalconyAndDNAJSONControls();
    setTimeout(mountBalconyAndDNAJSONControls, 900);
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootStep9);
  } else {
    bootStep9();
  }
})();
// ==========================================================================
// 18N. LOCALSTORAGE-BACKED "SAVED CUSTOM DNA LOOKS" SHELF (SAVE/RENAME/DELETE)
// Paste directly at the bottom of app.js (below Section 18M) — zero deletions
// ==========================================================================
(function initAIStudioStep10SavedDNAShelf() {
  if (window._aiStudioStep10SavedShelfReady) return;
  if (!window.BuildSphereAI) {
    console.warn('BuildSphereAI (Sections 18A–18M) must be loaded before Section 18N.');
    return;
  }
  window._aiStudioStep10SavedShelfReady = true;

  const AI = window.BuildSphereAI;
  const STORAGE_KEY = 'buildsphere_saved_dna_looks_v1';
  const MAX_SAVED_LOOKS = 20;

  const PRESET_TO_FACADE = {
    'skyline-glass': 'curtain-glass',
    'cantilever-horizon': 'cantilever',
    'parametric-wave': 'wave-louvers',
    'tropical-teak-fin': 'vertical-fins',
    'biophilic-skygarden': 'brise-soleil',
    'modern-jaali': 'jaali-screen',
    'pearl-champagne-frame': 'ribbon-bands',
    'mediterranean-colonnade': 'colonnade',
    'nordic-timber-glass': 'brise-soleil',
    'smart-solar-aero': 'diagrid'
  };

  const LEGACY_ROOF_TO_DNA = {
    'pergola-lounge': 'pergola',
    'infinity-deck': 'infinity-pool',
    'solar-canopy': 'solar-wing',
    'butterfly-roof': 'butterfly'
  };

  const DNA_ROOF_TO_LEGACY = {
    'pergola': 'pergola-lounge',
    'infinity-pool': 'infinity-deck',
    'solar-wing': 'solar-canopy',
    'butterfly': 'butterfly-roof'
  };

  let editingId = null;

  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function prettySlug(slug) {
    return String(slug || '')
      .split('-')
      .map(w => (w ? w.charAt(0).toUpperCase() + w.slice(1) : ''))
      .join(' ');
  }

  function readSavedLooks() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter(item => item && item.id && item.dna) : [];
    } catch (_err) {
      return [];
    }
  }

  function writeSavedLooks(list) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      return true;
    } catch (_err) {
      if (typeof showSnapshotToast === 'function') {
        showSnapshotToast('Browser storage is full or unavailable.', true);
      }
      return false;
    }
  }

  function captureCurrentDNA() {
    if (State.config.aiExteriorDNA) {
      return { ...State.config.aiExteriorDNA };
    }
    const wallSpec = (AI.wallFinishes && AI.wallFinishes[State.config.aiWallFinish]) || { hex: '#F8FAFC' };
    const accSpec = (AI.accentFinishes && AI.accentFinishes[State.config.aiAccentFinish]) || { hex: '#C47E3E' };
    const extras = State.config.aiExtras || {};
    return {
      facadeMode: PRESET_TO_FACADE[State.config.aiExteriorId] || 'curtain-glass',
      roofType: LEGACY_ROOF_TO_DNA[State.config.terraceFeature] || 'pergola',
      balconyStyle: extras.planters ? 'planter-trough' : 'frameless-glass',
      wallHex: (wallSpec.hex || '#F8FAFC').toUpperCase(),
      accentHex: (accSpec.hex || '#C47E3E').toUpperCase(),
      trimHex: '#CBD5E1',
      glassTintHex: '#93C5FD',
      overhangDepth: 1.5,
      finDensity: 8,
      roofPitchDeg: 16,
      staggerShift: 0.7,
      planters: Boolean(extras.planters),
      sunBreakers: Boolean(extras.sunBreakers),
      entryCanopy: extras.entryCanopy !== false,
      accentGlow: true
    };
  }

  function applySavedLookTo3D(item) {
    if (!item || !item.dna) return;
    if (typeof AI.pushUndo === 'function') AI.pushUndo();
    AI.compareOriginal = false;

    const dna = { ...item.dna };
    State.config.aiExteriorDNA = dna;
    State.config.aiExteriorId = String(item.id).startsWith('dna-') ? item.id : `dna-saved-${item.id}`;

    if (DNA_ROOF_TO_LEGACY[dna.roofType]) {
      State.config.terraceFeature = DNA_ROOF_TO_LEGACY[dna.roofType];
    }
    if (!State.config.aiExtras) {
      State.config.aiExtras = { planters: false, sunBreakers: false, entryCanopy: true, brightStudioLight: true };
    }
    State.config.aiExtras.planters = Boolean(dna.planters);
    State.config.aiExtras.sunBreakers = Boolean(dna.sunBreakers);
    State.config.aiExtras.entryCanopy = Boolean(dna.entryCanopy);

    const labelEl = document.getElementById('label-house-model');
    if (labelEl) {
      labelEl.textContent = `${item.name} (${State.config.floors}F • ${State.config.bhk} BHK)`;
    }

    if (State.houseIsGenerated && houseRoot && houseRoot.children.length > 0 && typeof AI.onReapply3D === 'function') {
      AI.onReapply3D(State.config.aiExteriorId);
    } else if (typeof AI.rebuild3D === 'function') {
      AI.rebuild3D();
    }

    AI.updateHeaderStatus?.();
    AI.onSyncCustomizerUI?.();
    renderSavedLooksList();

    if (typeof showSnapshotToast === 'function') {
      showSnapshotToast(`Loaded saved look "${item.name}"`);
    }
  }

  function saveCurrentLook() {
    const input = document.getElementById('ai-saved-look-name-input');
    const dna = captureCurrentDNA();
    const list = readSavedLooks();

    let name = (input?.value || '').trim();
    if (!name) {
      name = `${prettySlug(dna.facadeMode)} • ${prettySlug(dna.roofType)}`;
    }
    name = name.slice(0, 44);

    const newEntry = {
      id: `dna-saved-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      name,
      savedAt: Date.now(),
      dna
    };

    list.unshift(newEntry);
    if (list.length > MAX_SAVED_LOOKS) list.length = MAX_SAVED_LOOKS;

    if (writeSavedLooks(list)) {
      State.config.aiExteriorDNA = { ...dna };
      State.config.aiExteriorId = newEntry.id;
      if (input) input.value = '';
      renderSavedLooksList();
      if (typeof showSnapshotToast === 'function') {
        showSnapshotToast(`Saved "${name}" to browser shelf!`);
      }
    }
  }

  function commitRename(id, nextNameRaw) {
    const nextName = String(nextNameRaw || '').trim().slice(0, 44);
    editingId = null;
    if (!nextName) {
      renderSavedLooksList();
      return;
    }
    const list = readSavedLooks();
    const target = list.find(item => item.id === id);
    if (target) {
      target.name = nextName;
      writeSavedLooks(list);
      if (State.config.aiExteriorId === id) {
        const labelEl = document.getElementById('label-house-model');
        if (labelEl) labelEl.textContent = `${nextName} (${State.config.floors}F • ${State.config.bhk} BHK)`;
      }
      if (typeof showSnapshotToast === 'function') {
        showSnapshotToast(`Renamed look to "${nextName}"`);
      }
    }
    renderSavedLooksList();
  }

  function deleteSavedLook(id) {
    const list = readSavedLooks();
    const target = list.find(item => item.id === id);
    const filtered = list.filter(item => item.id !== id);
    if (editingId === id) editingId = null;
    writeSavedLooks(filtered);
    renderSavedLooksList();
    if (target && typeof showSnapshotToast === 'function') {
      showSnapshotToast(`Deleted "${target.name}"`);
    }
  }

  function renderSavedLooksList() {
    const listEl = document.getElementById('ai-saved-looks-list');
    const countEl = document.getElementById('ai-saved-looks-count');
    if (!listEl) return;

    const looks = readSavedLooks();
    if (countEl) countEl.textContent = `${looks.length}/${MAX_SAVED_LOOKS}`;

    if (looks.length === 0) {
      listEl.innerHTML = '<div style="font-size:10px;color:#64748b;text-align:center;padding:8px 4px;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:8px;">No saved looks yet. Name & save your favorite 3D exterior above.</div>';
      return;
    }

    listEl.innerHTML = '';

    looks.forEach(item => {
      const dna = item.dna || {};
      const wallHex = dna.wallHex || '#F8FAFC';
      const accHex = dna.accentHex || '#C47E3E';
      const isActive = State.config.aiExteriorId === item.id;
      const isEditing = editingId === item.id;

      const row = document.createElement('div');
      row.style.cssText = [
        'display:flex',
        'align-items:center',
        'gap:7px',
        'padding:6px 7px',
        'border-radius:9px',
        `background:${isActive ? '#eff6ff' : '#f8fafc'}`,
        `border:1px solid ${isActive ? '#0284c7' : '#e2e8f0'}`
      ].join(';');

      if (isEditing) {
        row.innerHTML = `
          <input type="text" class="ai-rename-input" value="${escHtml(item.name)}" maxlength="44"
            style="flex:1;min-width:0;background:#ffffff;color:#0f172a;border:1px solid #0284c7;border-radius:6px;padding:4px 6px;font-size:10.5px;font-weight:700;outline:none;" />
          <button type="button" class="ai-rename-save-btn" title="Save Name" style="background:#059669;color:#ffffff;border:none;border-radius:6px;padding:4px 7px;font-size:10px;font-weight:800;cursor:pointer;">
            <i class="fa-solid fa-check"></i>
          </button>
          <button type="button" class="ai-rename-cancel-btn" title="Cancel" style="background:#e2e8f0;color:#334155;border:none;border-radius:6px;padding:4px 7px;font-size:10px;font-weight:800;cursor:pointer;">
            ✕
          </button>
        `;

        const renameInput = row.querySelector('.ai-rename-input');
        row.querySelector('.ai-rename-save-btn')?.addEventListener('click', () => commitRename(item.id, renameInput?.value));
        row.querySelector('.ai-rename-cancel-btn')?.addEventListener('click', () => {
          editingId = null;
          renderSavedLooksList();
        });
        renameInput?.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            commitRename(item.id, renameInput.value);
          } else if (e.key === 'Escape') {
            editingId = null;
            renderSavedLooksList();
          }
        });
        setTimeout(() => {
          renameInput?.focus();
          renameInput?.select();
        }, 10);
      } else {
        row.innerHTML = `
          <div style="display:flex;flex-direction:column;gap:2px;flex-shrink:0;" title="Wall ${escHtml(wallHex)} / Accent ${escHtml(accHex)}">
            <span style="width:12px;height:12px;border-radius:50%;background:${wallHex};border:1px solid #94a3b8;display:block;"></span>
            <span style="width:12px;height:12px;border-radius:50%;background:${accHex};border:1px solid #94a3b8;display:block;"></span>
          </div>
          <button type="button" class="ai-load-saved-btn" title="Click to apply to 3D"
            style="flex:1;min-width:0;text-align:left;background:none;border:none;padding:0;cursor:pointer;">
            <div style="font-size:11px;font-weight:800;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
              ${isActive ? '<i class="fa-solid fa-check-circle" style="color:#059669;margin-right:3px;"></i>' : ''}${escHtml(item.name)}
            </div>
            <div style="font-size:9.5px;color:#64748b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
              ${escHtml(prettySlug(dna.facadeMode || 'curtain-glass'))} • ${escHtml(prettySlug(dna.roofType || 'pergola'))}
            </div>
          </button>
          <button type="button" class="ai-edit-saved-btn" title="Rename Look"
            style="background:#ffffff;color:#475569;border:1px solid #cbd5e1;border-radius:6px;padding:4px 6px;font-size:10px;cursor:pointer;">
            <i class="fa-solid fa-pen"></i>
          </button>
          <button type="button" class="ai-del-saved-btn" title="Delete Look"
            style="background:#fef2f2;color:#dc2626;border:1px solid #fecaca;border-radius:6px;padding:4px 6px;font-size:10px;cursor:pointer;">
            <i class="fa-solid fa-trash"></i>
          </button>
        `;

        row.querySelector('.ai-load-saved-btn')?.addEventListener('click', () => applySavedLookTo3D(item));
        row.querySelector('.ai-edit-saved-btn')?.addEventListener('click', () => {
          editingId = item.id;
          renderSavedLooksList();
        });
        row.querySelector('.ai-del-saved-btn')?.addEventListener('click', () => deleteSavedLook(item.id));
      }

      listEl.appendChild(row);
    });
  }

  function mountSavedDNAShelf() {
    const box = document.getElementById('ai-live-dna-controls-box');
    if (!box || document.getElementById('ai-saved-dna-shelf')) return;

    const shelf = document.createElement('div');
    shelf.id = 'ai-saved-dna-shelf';
    shelf.style.cssText = 'margin-top:10px;padding-top:9px;border-top:1px dashed #cbd5e1;';

    shelf.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <span style="font-size:10.5px;font-weight:800;color:#0f172a;">
          <i class="fa-solid fa-bookmark" style="color:#0284c7;"></i> SAVED CUSTOM DNA LOOKS
        </span>
        <span id="ai-saved-looks-count" style="font-size:9.5px;font-weight:700;color:#64748b;">0/${MAX_SAVED_LOOKS}</span>
      </div>

      <div style="display:flex;gap:5px;margin-bottom:8px;">
        <input id="ai-saved-look-name-input" type="text" maxlength="44" autocomplete="off"
          placeholder="Name this look (e.g. Coastal Villa)..."
          style="flex:1;min-width:0;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;font-size:10.5px;outline:none;" />
        <button type="button" id="btn-ai-save-current-dna"
          style="background:linear-gradient(135deg,#059669,#0284c7);color:#ffffff;border:none;border-radius:8px;padding:6px 10px;font-size:10.5px;font-weight:800;cursor:pointer;white-space:nowrap;">
          <i class="fa-solid fa-floppy-disk"></i> Save
        </button>
      </div>

      <div id="ai-saved-looks-list" style="display:flex;flex-direction:column;gap:5px;max-height:175px;overflow-y:auto;"></div>
    `;

    box.appendChild(shelf);

    document.getElementById('btn-ai-save-current-dna')?.addEventListener('click', saveCurrentLook);
    document.getElementById('ai-saved-look-name-input')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        saveCurrentLook();
      }
    });

    renderSavedLooksList();
  }

  const prevSync = AI.onSyncCustomizerUI;
  AI.onSyncCustomizerUI = function () {
    if (typeof prevSync === 'function') prevSync();
    renderSavedLooksList();
  };

  const bootStep10 = () => {
    mountSavedDNAShelf();
    setTimeout(mountSavedDNAShelf, 950);
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootStep10);
  } else {
    bootStep10();
  }
})();
// ==========================================================================
// 18O. SMART COLOR & GRADIENT / METALLIC PARSER + INSTANT PROMPT COLORING
// Paste directly at the bottom of app.js (below Section 18N) — zero deletions
// ==========================================================================
(function initAIStudioStep11SmartColorAndGradientEngine() {
  if (window._aiStudioStep11SmartColorReady) return;
  if (!window.BuildSphereAI) {
    console.warn('BuildSphereAI (Sections 18A–18N) must be loaded before Section 18O.');
    return;
  }
  window._aiStudioStep11SmartColorReady = true;

  const AI = window.BuildSphereAI;
  State.config.aiColorSpec = State.config.aiColorSpec || null;

  // Named color & architectural finish dictionary (includes common typos, woods, metals & hex)
  const COLOR_DICTIONARY = {
    // Yellows & Golds
    'yellow': '#FACC15', 'bright yellow': '#FDE047', 'warm yellow': '#FBBF24', 'lemon': '#FEF08A',
    'mustard': '#EAB308', 'ochre': '#D97706', 'gold': '#EAB308', 'golden': '#F59E0B',
    'champagne': '#E5C17B', 'brass': '#D4AF37', 'honey': '#F59E0B', 'saffron': '#F97316',
    // Browns, Woods & Earths
    'brown': '#8B5A2B', 'browen': '#8B5A2B', 'dark brown': '#5C3A21', 'light brown': '#B47B44',
    'chocolate': '#6F4323', 'coffee': '#6F4E37', 'mocha': '#7F5539', 'caramel': '#C68642',
    'terracotta': '#C85A32', 'rust': '#B84A27', 'sandstone': '#DFC9A6', 'sand': '#E6D5B8',
    'beige': '#EFE6D5', 'ivory': '#FAF5EB', 'cream': '#FFFBEB', 'khaki': '#D6C7A1',
    'teak': '#B97A3D', 'burmese teak': '#B97A3D', 'walnut': '#6E472B', 'mahogany': '#7C3F27',
    'oak': '#C48B4A', 'timber': '#B57B42', 'wood': '#B0743C', 'wooden': '#B0743C',
    // Blues, Cyans & Teals
    'blue': '#2563EB', 'sky blue': '#38BDF8', 'light blue': '#7DD3FC', 'baby blue': '#93C5FD',
    'royal blue': '#1D4ED8', 'navy': '#1E3A8A', 'cobalt': '#1E40AF', 'azure': '#0284C7',
    'cyan': '#06B6D4', 'aqua': '#22D3EE', 'teal': '#0D9488', 'turquoise': '#14B8A6',
    // Greens
    'green': '#16A34A', 'light green': '#4ADE80', 'lime': '#84CC16', 'olive': '#65A30D',
    'sage': '#7C9A82', 'mint': '#6EE7B7', 'emerald': '#059669', 'forest green': '#15803D',
    // Reds, Pinks, Oranges & Purples
    'red': '#DC2626', 'crimson': '#E11D48', 'maroon': '#881337', 'coral': '#F97316',
    'orange': '#EA580C', 'peach': '#FDBA74', 'apricot': '#FB923C', 'pink': '#EC4899',
    'rose': '#F43F5E', 'blush': '#FBCFE8', 'magenta': '#DB2777', 'purple': '#9333EA',
    'violet': '#7C3AED', 'lavender': '#C4B5FD', 'plum': '#86198F',
    // Neutrals, Greys, Silvers, Bronzes & Metals
    'white': '#F8FAFC', 'pure white': '#FFFFFF', 'off white': '#F1F5F9', 'snow': '#F8FAFC',
    'grey': '#94A3B8', 'gray': '#94A3B8', 'light grey': '#CBD5E1', 'light gray': '#CBD5E1',
    'slate': '#64748B', 'charcoal': '#334155', 'dark grey': '#475569', 'dark gray': '#475569',
    'black': '#1E293B', 'jet black': '#0F172A', 'silver': '#CBD5E1', 'chrome': '#E2E8F0',
    'titanium': '#94A3B8', 'platinum': '#E2E8F0', 'copper': '#C86D3B', 'bronze': '#A97142',
    'pewter': '#8E99A8', 'gunmetal': '#475569', 'metallic': '#CBD5E1'
  };

  const METALLIC_KEYWORDS = /\b(metallic|metal|chrome|silver|gold|golden|brass|copper|bronze|titanium|platinum|pewter|gunmetal|foil|shimmer|gloss|glossy|shine|shiny)\b/i;
  const GRADIENT_KEYWORDS = /\b(gradient|ombre|omber|blend|blended|mix|mixed|mixing|fade|faded|transition|two-?tone|dual-?tone|duo-?tone|swirl|shaded)\b/i;

  function normalizeHex(hex, fallback) {
    if (typeof hex === 'string') {
      const clean = hex.trim();
      if (/^#[0-9a-fA-F]{6}$/.test(clean)) return clean.toUpperCase();
      if (/^#[0-9a-fA-F]{3}$/.test(clean)) {
        const r = clean[1], g = clean[2], b = clean[3];
        return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
      }
    }
    return (fallback || '#F8FAFC').toUpperCase();
  }

  function hexToRgb(hex) {
    const h = normalizeHex(hex, '#F8FAFC').slice(1);
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16)
    };
  }

  function rgbToHex(r, g, b) {
    const c = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0').toUpperCase();
    return `#${c(r)}${c(g)}${c(b)}`;
  }

  function mixHexColors(hexA, hexB, t) {
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    const k = Math.max(0, Math.min(1, Number(t) || 0));
    return rgbToHex(
      a.r + (b.r - a.r) * k,
      a.g + (b.g - a.g) * k,
      a.b + (b.b - a.b) * k
    );
  }

  function rgbToHsl(hex) {
    const { r: r255, g: g255, b: b255 } = hexToRgb(hex);
    const r = r255 / 255, g = g255 / 255, b = b255 / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return { h, s, l };
  }

  function hslToHex(h, s, l) {
    const hue = ((h % 1) + 1) % 1;
    const sat = Math.max(0, Math.min(1, s));
    const lig = Math.max(0, Math.min(1, l));
    const q = lig < 0.5 ? lig * (1 + sat) : lig + sat - lig * sat;
    const p = 2 * lig - q;
    const hue2rgb = (t) => {
      let x = t;
      if (x < 0) x += 1;
      if (x > 1) x -= 1;
      if (x < 1 / 6) return p + (q - p) * 6 * x;
      if (x < 1 / 2) return q;
      if (x < 2 / 3) return p + (q - p) * (2 / 3 - x) * 6;
      return p;
    };
    return rgbToHex(hue2rgb(hue + 1 / 3) * 255, hue2rgb(hue) * 255, hue2rgb(hue - 1 / 3) * 255);
  }

  // Parse any natural-language color / gradient / metallic / hex request into a structured color spec
  AI.parseNaturalColorRequest = function (rawText) {
    const text = String(rawText || '').trim();
    if (!text) return null;
    const lower = text.toLowerCase();

    const hexMatches = text.match(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g) || [];
    const foundColors = hexMatches.map(h => ({
      name: h.toUpperCase(),
      hex: normalizeHex(h, '#F8FAFC'),
      pos: lower.indexOf(h.toLowerCase())
    }));

    const keysSorted = Object.keys(COLOR_DICTIONARY).sort((a, b) => b.length - a.length);
    const occupiedSpans = [];

    keysSorted.forEach((key) => {
      const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
      const regex = new RegExp(`(^|[^a-zA-Z0-9#])(${escaped})(?=$|[^a-zA-Z0-9])`, 'gi');
      let match;
      while ((match = regex.exec(lower)) !== null) {
        const start = match.index + match[1].length;
        const end = start + match[2].length;
        const overlaps = occupiedSpans.some(([s, e]) => !(end <= s || start >= e));
        if (!overlaps) {
          occupiedSpans.push([start, end]);
          foundColors.push({
            name: key === 'browen' ? 'brown' : key,
            hex: COLOR_DICTIONARY[key],
            pos: start
          });
        }
      }
    });

    foundColors.sort((a, b) => a.pos - b.pos);

    const hasMetallicWord = METALLIC_KEYWORDS.test(lower);
    const hasGradientWord = GRADIENT_KEYWORDS.test(lower);

    if (foundColors.length === 0 && !hasMetallicWord && !hasGradientWord) {
      return null;
    }

    const baseHex = foundColors[0] ? foundColors[0].hex : '#E2E8F0';
    const hsl = rgbToHsl(baseHex);

    let secondHex = foundColors[1] ? foundColors[1].hex : null;
    if (!secondHex) {
      secondHex = hslToHex(hsl.h + 0.08, Math.max(0.42, hsl.s), Math.max(0.28, Math.min(0.75, hsl.l * 0.75)));
    }

    const isGradient = hasGradientWord || foundColors.length >= 2;
    let metalness = 0.12;
    let roughness = 0.32;

    if (hasMetallicWord) {
      metalness = 0.84;
      roughness = /\b(gloss|glossy|shine|shiny|chrome|mirror|polish|polished)\b/i.test(lower) ? 0.14 : 0.24;
    } else if (isGradient) {
      metalness = 0.22;
      roughness = 0.28;
    }

    let targetScope = 'building';
    if (/\b(roof|terrace|top|canopy|pergola)\b/i.test(lower) && !/\b(wall|facade|building|house|whole)\b/i.test(lower)) {
      targetScope = 'roof';
    } else if (/\b(trim|fin|fins|louver|louvers|border|accent|frame)\b/i.test(lower) && !/\b(wall|facade|building|whole)\b/i.test(lower)) {
      targetScope = 'accent';
    }

    const colorAName = foundColors[0] ? foundColors[0].name : (hasMetallicWord ? 'Metallic' : 'Custom');
    const colorBName = foundColors[1] ? foundColors[1].name : 'Blend';

    return {
      rawText: text,
      colorA: baseHex,
      colorB: secondHex,
      colorAName,
      colorBName,
      isGradient,
      isMetallic: hasMetallicWord,
      metalness,
      roughness,
      targetScope,
      label: isGradient
        ? `${colorAName} × ${colorBName} Gradient${hasMetallicWord ? ' Metallic' : ''}`
        : `${hasMetallicWord ? 'Metallic ' : ''}${colorAName}`
    };
  };

  // Generate an architectural gradient texture on a 2D canvas for Three.js materials
  function createGradientCanvasTexture(colorA, colorB, isMetallic) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const grad = ctx.createLinearGradient(0, 0, 120, 512);
    grad.addColorStop(0.0, colorA);
    grad.addColorStop(0.5, mixHexColors(colorA, colorB, 0.5));
    grad.addColorStop(1.0, colorB);

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 512);

    ctx.fillStyle = isMetallic ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.06)';
    for (let y = 0; y < 512; y += 8) {
      ctx.fillRect(0, y, 256, 2);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  // Apply parsed colorSpec (solid, gradient, metallic, or gradient+metallic) onto the active 3D building
  AI.applySmartColorSpecTo3D = function (spec) {
    if (!spec) return false;
    State.config.aiColorSpec = { ...spec };

    const villa = typeof AI.getActiveVilla === 'function'
      ? AI.getActiveVilla()
      : (houseRoot && houseRoot.children && houseRoot.children[0]);
    if (!villa) return false;

    const gradTex = spec.isGradient ? createGradientCanvasTexture(spec.colorA, spec.colorB, spec.isMetallic) : null;

    const primaryMat = new THREE.MeshStandardMaterial({
      color: gradTex ? 0xffffff : parseInt(spec.colorA.slice(1), 16),
      map: gradTex || null,
      metalness: spec.metalness,
      roughness: spec.roughness
    });

    const accentMat = new THREE.MeshStandardMaterial({
      color: spec.isGradient ? parseInt(spec.colorB.slice(1), 16) : parseInt(spec.colorA.slice(1), 16),
      metalness: Math.min(0.92, spec.metalness + 0.12),
      roughness: Math.max(0.12, spec.roughness - 0.06)
    });

    const floorGroups = villa.children.filter(c => c.userData && typeof c.userData.floorIndex === 'number');
    const roofGroup = villa.children.find(c => c.userData && c.userData.isRoof);

    if (State.config.aiExteriorDNA) {
      State.config.aiExteriorDNA.wallHex = spec.colorA;
      State.config.aiExteriorDNA.accentHex = spec.colorB;
    }

    if (spec.targetScope === 'building' || spec.targetScope === 'accent') {
      floorGroups.forEach(fg => {
        const fIdx = fg.userData.floorIndex;
        const shell = fg.getObjectByName(`Exterior_Shell_F${fIdx}`) || fg;
        shell.traverse(obj => {
          if (!obj || !obj.isMesh || !obj.material) return;
          if (obj.material.transparent && obj.material.opacity < 0.72) return;
          obj.material = spec.targetScope === 'building' ? primaryMat : accentMat;
        });
      });
    }

    if (roofGroup && (spec.targetScope === 'building' || spec.targetScope === 'roof')) {
      roofGroup.traverse(obj => {
        if (!obj || !obj.isMesh || !obj.material) return;
        if (obj.material.transparent && obj.material.opacity < 0.72) return;
        obj.material = spec.targetScope === 'roof' ? primaryMat : accentMat;
      });
    }

    const wallPick = document.getElementById('ai-dna-wall-picker');
    const wallHexEl = document.getElementById('ai-dna-wall-hex');
    if (wallPick) wallPick.value = spec.colorA;
    if (wallHexEl) wallHexEl.textContent = spec.colorA;

    const accPick = document.getElementById('ai-dna-accent-picker');
    const accHexEl = document.getElementById('ai-dna-accent-hex');
    if (accPick) accPick.value = spec.colorB;
    if (accHexEl) accHexEl.textContent = spec.colorB;

    return true;
  };

  // Auto-apply parsed colors whenever user types a color/gradient/metallic request in AI chat
  const prevChatPrompt = AI.onChatPrompt;
  AI.onChatPrompt = async function (rawPrompt) {
    const parsedColor = AI.parseNaturalColorRequest(rawPrompt);
    if (parsedColor) {
      if (!State.houseIsGenerated || !houseRoot || houseRoot.children.length === 0) {
        if (typeof AI.rebuild3D === 'function') AI.rebuild3D();
      }
      if (typeof AI.pushUndo === 'function') AI.pushUndo();
      AI.compareOriginal = false;
      AI.applySmartColorSpecTo3D(parsedColor);
      if (typeof showSnapshotToast === 'function') {
        showSnapshotToast(`Applied ${parsedColor.label} to your 3D building!`);
      }
    }
    if (typeof prevChatPrompt === 'function') {
      return prevChatPrompt.call(this, rawPrompt);
    }
  };

  // Re-apply active custom color/gradient/metallic finish after any 3D rebuild
  const prevReapply = AI.onReapply3D;
  AI.onReapply3D = function (extId) {
    if (typeof prevReapply === 'function') prevReapply(extId);
    if (State.config.aiColorSpec && !AI.compareOriginal) {
      AI.applySmartColorSpecTo3D(State.config.aiColorSpec);
    }
  };

  // Mount Smart Color, Gradient & Metallic studio inside Live Customizer
  function mountSmartColorStudio() {
    const box = document.getElementById('ai-live-dna-controls-box');
    if (!box || document.getElementById('ai-smart-color-studio')) return;

    const studio = document.createElement('div');
    studio.id = 'ai-smart-color-studio';
    studio.style.cssText = 'margin-top:10px;padding-top:9px;border-top:1px dashed #cbd5e1;';

    studio.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <span style="font-size:10.5px;font-weight:800;color:#0f172a;">
          <i class="fa-solid fa-palette" style="color:#0284c7;"></i> SMART COLOR, GRADIENT & METALLIC
        </span>
        <span id="ai-smart-color-badge" style="font-size:9px;font-weight:800;background:#e0f2fe;color:#0369a1;padding:2px 6px;border-radius:999px;">Auto-Match</span>
      </div>

      <div style="display:flex;gap:5px;margin-bottom:7px;">
        <input id="ai-smart-color-input" type="text" autocomplete="off"
          placeholder="Type any color or mix (e.g. yellow mixed brown gradient, metallic gold)..."
          style="flex:1;min-width:0;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;font-size:10.5px;outline:none;" />
        <button type="button" id="btn-ai-apply-smart-color"
          style="background:linear-gradient(135deg,#0284c7,#7c3aed);color:#ffffff;border:none;border-radius:8px;padding:6px 10px;font-size:10.5px;font-weight:800;cursor:pointer;white-space:nowrap;">
          Apply
        </button>
      </div>

      <div id="ai-smart-gradient-preview" style="height:22px;border-radius:8px;border:1px solid #cbd5e1;margin-bottom:8px;background:linear-gradient(135deg,#FACC15,#8B5A2B);display:flex;align-items:center;justify-content:space-between;padding:0 8px;font-size:9.5px;font-weight:800;color:#ffffff;text-shadow:0 1px 2px rgba(0,0,0,0.55);">
        <span id="ai-smart-preview-text">Yellow × Brown Gradient</span>
        <span id="ai-smart-preview-mode">GRADIENT</span>
      </div>

      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:6px;">
        <button type="button" class="ai-color-preset-chip" data-color-prompt="yellow mixed brown gradient" style="background:linear-gradient(135deg,#FACC15,#8B5A2B);color:#fff;border:none;border-radius:6px;padding:5px 4px;font-size:9px;font-weight:800;cursor:pointer;text-shadow:0 1px 2px rgba(0,0,0,0.5);">Yellow+Brown</button>
        <button type="button" class="ai-color-preset-chip" data-color-prompt="metallic gold and bronze gradient" style="background:linear-gradient(135deg,#FBBF24,#92400E);color:#fff;border:none;border-radius:6px;padding:5px 4px;font-size:9px;font-weight:800;cursor:pointer;text-shadow:0 1px 2px rgba(0,0,0,0.5);">Metallic Gold</button>
        <button type="button" class="ai-color-preset-chip" data-color-prompt="metallic silver and chrome finish" style="background:linear-gradient(135deg,#E2E8F0,#64748B);color:#0f172a;border:1px solid #94a3b8;border-radius:6px;padding:5px 4px;font-size:9px;font-weight:800;cursor:pointer;">Silver Metal</button>
        <button type="button" class="ai-color-preset-chip" data-color-prompt="teal to coral gradient" style="background:linear-gradient(135deg,#0D9488,#F97316);color:#fff;border:none;border-radius:6px;padding:5px 4px;font-size:9px;font-weight:800;cursor:pointer;text-shadow:0 1px 2px rgba(0,0,0,0.5);">Teal+Coral</button>
      </div>
    `;

    box.appendChild(studio);

    function runSmartColorText(txt) {
      const parsed = AI.parseNaturalColorRequest(txt);
      if (!parsed) {
        if (typeof showSnapshotToast === 'function') {
          showSnapshotToast('Type a color name, gradient mix, metallic finish, or #HEX code.', true);
        }
        return;
      }
      if (!State.houseIsGenerated || !houseRoot || houseRoot.children.length === 0) {
        if (typeof AI.rebuild3D === 'function') AI.rebuild3D();
      }
      if (typeof AI.pushUndo === 'function') AI.pushUndo();
      AI.compareOriginal = false;
      AI.applySmartColorSpecTo3D(parsed);

      const prevBar = document.getElementById('ai-smart-gradient-preview');
      const prevText = document.getElementById('ai-smart-preview-text');
      const prevMode = document.getElementById('ai-smart-preview-mode');
      const badge = document.getElementById('ai-smart-color-badge');

      if (prevBar) {
        prevBar.style.background = parsed.isGradient
          ? `linear-gradient(135deg, ${parsed.colorA}, ${parsed.colorB})`
          : parsed.colorA;
      }
      if (prevText) prevText.textContent = parsed.label;
      if (prevMode) {
        prevMode.textContent = parsed.isMetallic && parsed.isGradient
          ? 'METAL GRADIENT'
          : (parsed.isMetallic ? 'METALLIC' : (parsed.isGradient ? 'GRADIENT' : 'SOLID'));
      }
      if (badge) badge.textContent = parsed.targetScope.toUpperCase();

      if (typeof showSnapshotToast === 'function') {
        showSnapshotToast(`Applied ${parsed.label} to your 3D building!`);
      }
    }

    const inputEl = document.getElementById('ai-smart-color-input');
    document.getElementById('btn-ai-apply-smart-color')?.addEventListener('click', () => {
      runSmartColorText(inputEl?.value || '');
    });
    inputEl?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        runSmartColorText(inputEl.value);
      }
    });

    studio.querySelectorAll('.ai-color-preset-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = btn.dataset.colorPrompt || '';
        if (inputEl) inputEl.value = p;
        runSmartColorText(p);
      });
    });
  }

  const bootStep11 = () => {
    mountSmartColorStudio();
    setTimeout(mountSmartColorStudio, 1000);
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootStep11);
  } else {
    bootStep11();
  }
})();
// ==========================================================================
// 18P. WALL-ONLY SMART COLORING + "NONE" OPTION + REFRESH 3D MODAL + HUD OVERLAP FIX
// Paste directly at the bottom of app.js (below Section 18O) — zero deletions
// ==========================================================================
(function initAIStudioStep12PrecisionColorRefreshAndHUDFix() {
  if (window._aiStudioStep12FixReady) return;
  if (!window.BuildSphereAI) {
    console.warn('BuildSphereAI (Sections 18A–18O) must be loaded before Section 18P.');
    return;
  }
  window._aiStudioStep12FixReady = true;

  const AI = window.BuildSphereAI;
  const STORAGE_KEY = 'buildsphere_saved_dna_looks_v1';

  // ========================================================================
  // PART 1: PRECISION WALL-ONLY COLORING (NEVER PAINTS DOORS/WINDOWS/GREENERY/SOLAR)
  // ========================================================================
  function hexToRgb(hex) {
    const h = String(hex || '#F8FAFC').replace('#', '');
    return {
      r: parseInt(h.slice(0, 2), 16) || 248,
      g: parseInt(h.slice(2, 4), 16) || 250,
      b: parseInt(h.slice(4, 6), 16) || 252
    };
  }

  function rgbToHex(r, g, b) {
    const c = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0').toUpperCase();
    return `#${c(r)}${c(g)}${c(b)}`;
  }

  function mixHex(aHex, bHex, t) {
    const a = hexToRgb(aHex);
    const b = hexToRgb(bHex);
    return rgbToHex(a.r + (b.r - a.r) * t, a.g + (b.g - a.g) * t, a.b + (b.b - a.b) * t);
  }

  function createArchitecturalGradientTex(colorA, colorB, isMetallic) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const grad = ctx.createLinearGradient(0, 0, 110, 512);
    grad.addColorStop(0.0, colorA);
    grad.addColorStop(0.5, mixHex(colorA, colorB, 0.5));
    grad.addColorStop(1.0, colorB);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 512);

    ctx.fillStyle = isMetallic ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.05)';
    for (let y = 0; y < 512; y += 8) {
      ctx.fillRect(0, y, 256, 2);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  function hasProtectedAncestor(obj, stopAt) {
    let cur = obj;
    while (cur && cur !== stopAt) {
      const nm = String(cur.name || '').toLowerCase();
      if (
        nm === 'ai_extras_overlay' ||
        /(door|window|glass|glaz|frame|mullion|rail|balustrade|plant|shrub|bush|tree|foliage|solar|pool|water|stair|furn|interior|room|lamp|light|handle|knob|car|gate|fence|lawn|grass|road|garden)/.test(nm)
      ) {
        return true;
      }
      cur = cur.parent;
    }
    return false;
  }

  function isProtectedMaterial(mat) {
    if (!mat) return true;
    if (mat.transparent && (typeof mat.opacity === 'number' && mat.opacity < 0.88)) return true;
    if (typeof mat.transmission === 'number' && mat.transmission > 0.15) return true;
    if (mat.emissive && mat.emissiveIntensity && mat.emissiveIntensity > 0.25 && mat.emissive.getHex() !== 0x000000) {
      return true;
    }
    if (mat.color && typeof mat.color.r === 'number') {
      const { r, g, b } = mat.color;
      // Skip green foliage / grass / planters
      if (g > r * 1.18 && g > b * 1.18 && g > 0.25) return true;
      // Skip dark navy solar PV panels
      if (b > r * 1.55 && b > g * 1.15 && r < 0.22) return true;
      // Skip cyan pool water
      if (b > 0.65 && g > 0.55 && r < 0.18) return true;
    }
    return false;
  }

  // Classify each mesh so ONLY exterior walls/slabs/roofs/accents get painted — doors & windows stay 100% intact
  function classifyMeshForPaint(obj, containerRoot, dims, isRoofSection) {
    if (!obj || !obj.isMesh || !obj.geometry || !obj.material) return 'skip';
    if (hasProtectedAncestor(obj, containerRoot)) return 'skip';
    if (isProtectedMaterial(obj.material)) return 'skip';

    const gType = obj.geometry.type || '';
    if (['DodecahedronGeometry', 'SphereGeometry', 'IcosahedronGeometry', 'ConeGeometry'].includes(gType)) {
      return 'skip';
    }

    const p = obj.geometry.parameters || {};
    const w = Number(p.width) || 0;
    const h = Number(p.height) || 0;
    const d = Number(p.depth) || 0;
    const wallHt = dims.wallHt || 3.32;

    if (isRoofSection) {
      // Skip slender metallic solar rack legs/rails and small roof fixtures
      if (gType === 'BoxGeometry' && w < 0.45 && d < 0.45 && h < 1.8) return 'skip';
      if (gType === 'BoxGeometry' && (w >= 1.8 || d >= 1.8)) return 'roof';
      if (gType === 'CylinderGeometry' || gType === 'TorusGeometry') return 'roof';
      return 'skip';
    }

    let inAIOverlay = false;
    let cur = obj.parent;
    while (cur && cur !== containerRoot) {
      if (cur.name === 'AI_Front_Overlay' || cur.name === 'AI_Side_Overlay') {
        inAIOverlay = true;
        break;
      }
      cur = cur.parent;
    }

    if (inAIOverlay) {
      if (gType === 'ExtrudeGeometry') {
        const extrudeDepth = p.options && typeof p.options.depth === 'number' ? p.options.depth : 0.25;
        if (extrudeDepth > 0.55) return 'skip';
        return extrudeDepth <= 0.12 ? 'accent' : 'wall';
      }
      if (gType === 'BoxGeometry') {
        // Skip thin metallic window mullions / horizontal railing bars / slim posts
        if (w <= 0.11 && d <= 0.22) return 'skip';
        if (h <= 0.08 && d <= 0.10) return 'skip';
        if ((w >= 3.2 && h >= 0.18 && h <= 0.45) || (Math.abs(h - wallHt) < 0.35 && Math.max(w, d) >= 1.2)) {
          return 'wall';
        }
        return 'accent';
      }
      if (gType === 'CylinderGeometry') {
        const rad = Number(p.radiusTop) || Number(p.radiusBottom) || 0;
        return rad >= 0.14 ? 'wall' : 'skip';
      }
      return 'skip';
    }

    // Base Exterior_Shell_F{n} meshes: STRICT wall & slab filter (never touches doors, door frames, windows, or sills)
    if (gType === 'BoxGeometry') {
      const horizMax = Math.max(w, d);
      const horizMin = Math.min(w, d);

      // 1. Primary exterior structural walls (~full floor wall height and substantial horizontal span)
      const isFullHeightWall = Math.abs(h - wallHt) < 0.38 && horizMax >= 1.5 && horizMin >= 0.14 && horizMin <= 0.85;
      if (isFullHeightWall) return 'wall';

      // 2. Floor / balcony concrete slabs & exterior fascia bands
      const isFloorOrBalconySlab = h >= 0.16 && h <= 0.48 && horizMax >= 4.0 && horizMin >= 1.2;
      if (isFloorOrBalconySlab) return 'wall';

      // 3. Lower spandrel / apron walls directly below windows (excludes door panels & window frames)
      const isSpandrelWall = h >= 0.65 && h <= 1.35 && horizMax >= 2.6 && horizMin >= 0.16 && horizMin <= 0.55;
      if (isSpandrelWall) return 'wall';
    }

    return 'skip';
  }

  // Override Section 18O's applySmartColorSpecTo3D with selective wall-only painting
  AI.applySmartColorSpecTo3D = function (spec) {
    if (!spec) return false;
    if (spec.isClearNone) {
      AI.clearSmartColorSpec(false);
      return true;
    }
    State.config.aiColorSpec = { ...spec };

    const villa = typeof AI.getActiveVilla === 'function'
      ? AI.getActiveVilla()
      : (houseRoot && houseRoot.children && houseRoot.children[0]);
    if (!villa) return false;

    const dims = typeof AI.measureActiveVilla === 'function'
      ? AI.measureActiveVilla(villa)
      : { width: 16.4, depth: 14.2, wallHt: 3.32, slabT: 0.28 };

    const gradTex = spec.isGradient ? createArchitecturalGradientTex(spec.colorA, spec.colorB, spec.isMetallic) : null;

    const wallPaintMat = new THREE.MeshStandardMaterial({
      color: gradTex ? 0xffffff : parseInt(spec.colorA.slice(1), 16),
      map: gradTex || null,
      metalness: spec.metalness,
      roughness: spec.roughness
    });

    const accentPaintMat = new THREE.MeshStandardMaterial({
      color: spec.isGradient ? parseInt(spec.colorB.slice(1), 16) : parseInt(spec.colorA.slice(1), 16),
      metalness: Math.min(0.90, spec.metalness + 0.12),
      roughness: Math.max(0.14, spec.roughness - 0.05)
    });

    const floorGroups = villa.children.filter(c => c.userData && typeof c.userData.floorIndex === 'number');
    const roofGroup = villa.children.find(c => c.userData && c.userData.isRoof);

    if (State.config.aiExteriorDNA) {
      State.config.aiExteriorDNA.wallHex = spec.colorA;
      State.config.aiExteriorDNA.accentHex = spec.colorB;
    }

    floorGroups.forEach(fg => {
      const fIdx = fg.userData.floorIndex;
      const shell = fg.getObjectByName(`Exterior_Shell_F${fIdx}`) || fg;
      shell.traverse(obj => {
        const role = classifyMeshForPaint(obj, shell, dims, false);
        if (role === 'skip') return;
        if (spec.targetScope === 'building') {
          obj.material = role === 'wall' ? wallPaintMat : accentPaintMat;
        } else if (spec.targetScope === 'accent' && role === 'accent') {
          obj.material = accentPaintMat;
        }
      });
    });

    if (roofGroup && (spec.targetScope === 'building' || spec.targetScope === 'roof')) {
      roofGroup.traverse(obj => {
        const role = classifyMeshForPaint(obj, roofGroup, dims, true);
        if (role === 'skip') return;
        obj.material = spec.targetScope === 'roof' ? wallPaintMat : accentPaintMat;
      });
    }

    const wallPick = document.getElementById('ai-dna-wall-picker');
    const wallHexEl = document.getElementById('ai-dna-wall-hex');
    if (wallPick) wallPick.value = spec.colorA;
    if (wallHexEl) wallHexEl.textContent = spec.colorA;

    const accPick = document.getElementById('ai-dna-accent-picker');
    const accHexEl = document.getElementById('ai-dna-accent-hex');
    if (accPick) accPick.value = spec.colorB;
    if (accHexEl) accHexEl.textContent = spec.colorB;

    return true;
  };

  // Clear Smart Color ("None" option) and restore clean architectural materials
  AI.clearSmartColorSpec = function (silent) {
    if (!silent && typeof AI.pushUndo === 'function') AI.pushUndo();
    State.config.aiColorSpec = null;

    const inputEl = document.getElementById('ai-smart-color-input');
    if (inputEl) inputEl.value = '';

    const prevBar = document.getElementById('ai-smart-gradient-preview');
    const prevText = document.getElementById('ai-smart-preview-text');
    const prevMode = document.getElementById('ai-smart-preview-mode');
    const badge = document.getElementById('ai-smart-color-badge');

    if (prevBar) {
      prevBar.style.background = '#f1f5f9';
      prevBar.style.color = '#475569';
      prevBar.style.textShadow = 'none';
    }
    if (prevText) prevText.textContent = 'None (Default Architectural Finish)';
    if (prevMode) prevMode.textContent = 'NONE';
    if (badge) badge.textContent = 'NONE';

    if (State.houseIsGenerated && typeof AI.rebuild3D === 'function') {
      AI.rebuild3D();
    }
    if (!silent && typeof showSnapshotToast === 'function') {
      showSnapshotToast('Cleared custom color overlay — restored default building finishes.');
    }
  };

  // Support typing "none" / "clear" / "reset color" in chat or Smart Color box
  const prevParseColor = AI.parseNaturalColorRequest;
  AI.parseNaturalColorRequest = function (rawText) {
    const clean = String(rawText || '').trim().toLowerCase();
    if (/^(none|no color|no colour|clear color|clear colour|remove color|remove colour|reset color|reset colour|default color|default colour)$/.test(clean)) {
      return { isClearNone: true };
    }
    return typeof prevParseColor === 'function' ? prevParseColor(rawText) : null;
  };

  // Clear old gradient override when user clicks manual swatches, pickers, or Reset
  const prevReset = AI.onReset;
  if (typeof prevReset === 'function') {
    AI.onReset = function () {
      State.config.aiColorSpec = null;
      prevReset();
    };
  }

  document.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest
      ? e.target.closest('.ai-wall-swatch,.ai-accent-swatch,.ai-dna-apply-btn,.ai-style-quick-btn')
      : null;
    if (btn && State.config.aiColorSpec) {
      State.config.aiColorSpec = null;
    }
  }, true);

  document.addEventListener('input', (e) => {
    const id = e.target && e.target.id;
    if ((id === 'ai-dna-wall-picker' || id === 'ai-dna-accent-picker') && State.config.aiColorSpec) {
      State.config.aiColorSpec = null;
    }
  }, true);

  // Add "None" button right into Section 18O's Smart Color Studio
  function enhanceSmartColorStudioWithNone() {
    const studio = document.getElementById('ai-smart-color-studio');
    if (!studio || document.getElementById('btn-ai-smart-color-none')) return;

    const chipGrid = studio.querySelector('.ai-color-preset-chip')?.parentElement;
    if (chipGrid) {
      chipGrid.style.gridTemplateColumns = 'repeat(5, 1fr)';
      const noneBtn = document.createElement('button');
      noneBtn.type = 'button';
      noneBtn.id = 'btn-ai-smart-color-none';
      noneBtn.title = 'Remove custom color/gradient overlay';
      noneBtn.style.cssText = 'background:#ffffff;color:#334155;border:1.5px solid #94a3b8;border-radius:6px;padding:5px 4px;font-size:9px;font-weight:800;cursor:pointer;';
      noneBtn.innerHTML = '<i class="fa-solid fa-ban" style="color:#dc2626;"></i> None';
      noneBtn.addEventListener('click', () => AI.clearSmartColorSpec(false));
      chipGrid.prepend(noneBtn);
    }

    const applyBtn = document.getElementById('btn-ai-apply-smart-color');
    const inputEl = document.getElementById('ai-smart-color-input');
    const handleIfNone = (e) => {
      const parsed = AI.parseNaturalColorRequest(inputEl?.value || '');
      if (parsed && parsed.isClearNone) {
        e.stopImmediatePropagation();
        e.preventDefault();
        AI.clearSmartColorSpec(false);
      } else {
        const prevBar = document.getElementById('ai-smart-gradient-preview');
        if (prevBar) {
          prevBar.style.color = '#ffffff';
          prevBar.style.textShadow = '0 1px 2px rgba(0,0,0,0.55)';
        }
      }
    };
    applyBtn?.addEventListener('click', handleIfNone, true);
    inputEl?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleIfNone(e);
    }, true);
  }

  // ========================================================================
  // PART 2: REFRESH 3D BUILDING STRUCTURE BUTTON + SAVE / DON'T SAVE MODAL
  // ========================================================================
  function saveCurrentDesignToShelf(customName) {
    const existing = (() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        const arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr : [];
      } catch (_e) {
        return [];
      }
    })();

    const dna = State.config.aiExteriorDNA
      ? { ...State.config.aiExteriorDNA }
      : {
          facadeMode: 'curtain-glass',
          roofType: 'pergola',
          balconyStyle: 'frameless-glass',
          wallHex: '#F8FAFC',
          accentHex: '#C47E3E',
          trimHex: '#CBD5E1',
          glassTintHex: '#93C5FD',
          overhangDepth: 1.4,
          finDensity: 8,
          roofPitchDeg: 16,
          staggerShift: 0.7,
          planters: Boolean(State.config.aiExtras && State.config.aiExtras.planters),
          sunBreakers: Boolean(State.config.aiExtras && State.config.aiExtras.sunBreakers),
          entryCanopy: true,
          accentGlow: true
        };

    if (State.config.aiColorSpec && !State.config.aiColorSpec.isClearNone) {
      dna.wallHex = State.config.aiColorSpec.colorA;
      dna.accentHex = State.config.aiColorSpec.colorB;
      dna.savedColorSpec = { ...State.config.aiColorSpec };
    }

    const timeTag = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const name = String(customName || '').trim() || `Saved Design (${timeTag})`;

    const entry = {
      id: `dna-saved-${Date.now()}`,
      name: name.slice(0, 44),
      savedAt: Date.now(),
      dna
    };
    existing.unshift(entry);
    if (existing.length > 20) existing.length = 20;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
      window.localStorage.setItem('buildsphere_last_saved_design_backup', JSON.stringify({
        name: entry.name,
        config: State.config,
        houseIndex: State.currentHouseIndex || 0,
        savedAt: entry.savedAt
      }));
    } catch (_e) {
      // ignore quota error
    }
    return entry;
  }

  function perform3DStructureRefresh(shouldSave, saveName) {
    if (shouldSave) {
      const saved = saveCurrentDesignToShelf(saveName);
      if (typeof constructSeamlessHouse === 'function') {
        constructSeamlessHouse(State.currentHouseIndex || 0);
      }
      AI.updateHeaderStatus?.();
      AI.onSyncCustomizerUI?.();
      if (typeof showSnapshotToast === 'function') {
        showSnapshotToast(`Saved "${saved.name}" & refreshed 3D building structure!`);
      }
    } else {
      AI.compareOriginal = false;
      State.config.aiColorSpec = null;
      State.config.aiExteriorDNA = null;
      State.config.aiExteriorId = null;
      State.config.aiWallFinish = 'pure-white';
      State.config.aiAccentFinish = 'burmese-teak';
      State.config.terraceFeature = 'pergola-lounge';
      if (State.config.aiExtras) {
        State.config.aiExtras.planters = false;
        State.config.aiExtras.sunBreakers = false;
        State.config.aiExtras.entryCanopy = true;
      }

      AI.clearSmartColorSpec(true);

      if (typeof constructSeamlessHouse === 'function') {
        constructSeamlessHouse(State.currentHouseIndex || 0);
      }
      AI.updateHeaderStatus?.();
      AI.onSyncCustomizerUI?.();
      if (typeof showSnapshotToast === 'function') {
        showSnapshotToast('Refreshed 3D building structure (unsaved changes cleared).');
      }
    }
    setTimeout(fixHUDPanelMerging, 120);
  }

  function openRefreshStructureModal() {
    let modal = document.getElementById('bs-refresh-structure-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'bs-refresh-structure-modal';
      modal.style.cssText = [
        'position:fixed', 'inset:0', 'z-index:99999',
        'background:rgba(15,23,42,0.52)', 'backdrop-filter:blur(4px)',
        'display:flex', 'align-items:center', 'justify-content:center', 'padding:16px'
      ].join(';');

      modal.innerHTML = `
        <div style="width:100%;max-width:390px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:16px;padding:18px;box-shadow:0 20px 45px rgba(15,23,42,0.28);font-family:Inter,system-ui,sans-serif;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
            <div style="display:flex;align-items:center;gap:8px;font-size:14.5px;font-weight:800;color:#0f172a;">
              <span style="width:30px;height:30px;border-radius:10px;background:#e0f2fe;color:#0284c7;display:inline-flex;align-items:center;justify-content:center;">
                <i class="fa-solid fa-rotate"></i>
              </span>
              Refresh 3D Building Structure
            </div>
            <button type="button" id="bs-refresh-modal-close" style="background:none;border:none;color:#64748b;font-size:16px;cursor:pointer;padding:2px 6px;">✕</button>
          </div>

          <p style="font-size:12px;color:#475569;line-height:1.45;margin:0 0 12px;">
            Do you want to save your current 3D exterior design before refreshing the building structure?
          </p>

          <label style="display:block;font-size:10.5px;font-weight:700;color:#334155;margin-bottom:4px;">
            Design Name (if saving):
          </label>
          <input id="bs-refresh-save-name" type="text" maxlength="44" placeholder="e.g. Modern Coastal Villa"
            style="width:100%;box-sizing:border-box;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:9px;padding:8px 10px;font-size:12px;margin-bottom:14px;outline:none;" />

          <div style="display:flex;flex-direction:column;gap:8px;">
            <button type="button" id="bs-btn-save-and-refresh"
              style="width:100%;background:linear-gradient(135deg,#059669,#0284c7);color:#ffffff;border:none;border-radius:10px;padding:10px 12px;font-size:12.5px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:7px;">
              <i class="fa-solid fa-floppy-disk"></i> Save Design & Refresh 3D
            </button>

            <button type="button" id="bs-btn-nosave-and-refresh"
              style="width:100%;background:#fff7ed;color:#c2410c;border:1.5px solid #fdba74;border-radius:10px;padding:9.5px 12px;font-size:12px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:7px;">
              <i class="fa-solid fa-arrows-rotate"></i> Don't Save & Refresh Fresh Structure
            </button>

            <button type="button" id="bs-btn-cancel-refresh"
              style="width:100%;background:#f1f5f9;color:#475569;border:1px solid #cbd5e1;border-radius:10px;padding:8px 12px;font-size:11.5px;font-weight:700;cursor:pointer;">
              Cancel
            </button>
          </div>
        </div>
      `;

      document.body.appendChild(modal);

      const closeModal = () => { modal.style.display = 'none'; };
      modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
      document.getElementById('bs-refresh-modal-close')?.addEventListener('click', closeModal);
      document.getElementById('bs-btn-cancel-refresh')?.addEventListener('click', closeModal);

      document.getElementById('bs-btn-save-and-refresh')?.addEventListener('click', () => {
        const nameVal = document.getElementById('bs-refresh-save-name')?.value || '';
        closeModal();
        perform3DStructureRefresh(true, nameVal);
      });

      document.getElementById('bs-btn-nosave-and-refresh')?.addEventListener('click', () => {
        closeModal();
        perform3DStructureRefresh(false);
      });
    }

    const nameInput = document.getElementById('bs-refresh-save-name');
    if (nameInput) {
      const curLabel = (document.getElementById('label-house-model')?.textContent || '').split('(')[0].trim();
      nameInput.value = curLabel || `Design ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    }
    modal.style.display = 'flex';
  }

  function mountRefresh3DButton() {
    // 1. Refresh 3D button inside AI Exterior Studio header
    const resetBtn = document.getElementById('btn-ai-reset');
    if (resetBtn && resetBtn.parentElement && !document.getElementById('btn-ai-header-refresh3d')) {
      const hdrBtn = document.createElement('button');
      hdrBtn.type = 'button';
      hdrBtn.id = 'btn-ai-header-refresh3d';
      hdrBtn.title = 'Refresh 3D Building Structure (Save or Don\'t Save)';
      hdrBtn.style.cssText = 'background:#e0f2fe;color:#0369a1;border:1px solid #7dd3fc;border-radius:7px;padding:4px 8px;font-size:10px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:4px;';
      hdrBtn.innerHTML = '<i class="fa-solid fa-rotate"></i> Refresh 3D';
      hdrBtn.addEventListener('click', openRefreshStructureModal);
      resetBtn.parentElement.appendChild(hdrBtn);
    }

    // 2. Refresh 3D Structure button docked beside AI Exterior Designer button
    const aiLaunchBtn = document.getElementById('btn-ai-exterior-studio') || document.getElementById('btn-open-ai-architect');
    if (aiLaunchBtn && aiLaunchBtn.parentElement && !document.getElementById('btn-hud-refresh-3d-structure')) {
      const hudBtn = document.createElement('button');
      hudBtn.type = 'button';
      hudBtn.id = 'btn-hud-refresh-3d-structure';
      hudBtn.title = 'Refresh 3D Building Structure';
      hudBtn.style.cssText = [
        'background:rgba(255,255,255,0.95)', 'color:#0369a1',
        'border:1.5px solid #38bdf8', 'border-radius:10px',
        'padding:7px 11px', 'font-size:11.5px', 'font-weight:800',
        'cursor:pointer', 'display:inline-flex', 'align-items:center', 'gap:6px',
        'box-shadow:0 4px 14px rgba(2,132,199,0.18)', 'margin-left:6px', 'white-space:nowrap'
      ].join(';');
      hudBtn.innerHTML = '<i class="fa-solid fa-rotate"></i> Refresh 3D';
      hudBtn.addEventListener('click', openRefreshStructureModal);
      aiLaunchBtn.insertAdjacentElement('afterend', hudBtn);
    }
  }

  // ========================================================================
  // PART 3: FIX HUD PANEL MERGING ("2 Floors 3 BHK All Attached Baths" vs "Electrical / Civil / Edit")
  // ========================================================================
  function injectHUDLayoutSafetyCSS() {
    if (document.getElementById('bs-hud-anti-merge-style')) return;
    const style = document.createElement('style');
    style.id = 'bs-hud-anti-merge-style';
    style.textContent = `
      #label-house-model {
        display: inline-block;
        max-width: min(360px, 42vw) !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
        white-space: nowrap !important;
        vertical-align: middle;
      }
      .bs-hud-safe-row {
        display: flex !important;
        flex-wrap: wrap !important;
        align-items: center !important;
        gap: 8px !important;
        row-gap: 6px !important;
        height: auto !important;
        max-width: calc(100vw - 24px) !important;
      }
      .bs-hud-clean-panel {
        box-sizing: border-box !important;
        max-width: calc(100vw - 24px) !important;
      }
    `;
    document.head.appendChild(style);
  }

  function rectsOverlap(a, b, pad) {
    const p = pad || 8;
    return !(
      a.right + p <= b.left ||
      a.left >= b.right + p ||
      a.bottom + p <= b.top ||
      a.top >= b.bottom + p
    );
  }

  function isHudCandidate(el) {
    if (!el || el.nodeType !== 1) return false;
    const id = String(el.id || '').toLowerCase();
    if (
      id.includes('map') ||
      id.includes('drawer') ||
      id.includes('modal') ||
      id.includes('toast') ||
      id.includes('canvas') ||
      el.tagName === 'CANVAS' ||
      el.tagName === 'SCRIPT' ||
      el.tagName === 'STYLE'
    ) {
      return false;
    }

    const cs = window.getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.05) return false;
    if (cs.position !== 'fixed' && cs.position !== 'absolute') return false;

    const r = el.getBoundingClientRect();
    if (r.width < 40 || r.height < 18) return false;
    if (r.width > window.innerWidth * 0.94 && r.height > window.innerHeight * 0.85) return false;
    if (r.height > window.innerHeight * 0.65) return false;

    const txt = (el.innerText || '').trim();
    if (!txt) return false;
    return /(bhk|floor|bath|electrical|civil|edit|boq|vastu|sun|snapshot|house|model|cost|budget|design|terrace)/i.test(txt);
  }

  let hudFixTimer = null;
  let hudObserver = null;
  let isAdjustingHUD = false;

  function fixHUDPanelMerging() {
    if (isAdjustingHUD) return;
    isAdjustingHUD = true;
    if (hudObserver) hudObserver.disconnect();

    try {
      injectHUDLayoutSafetyCSS();

      const houseLabel = document.getElementById('label-house-model');
      if (houseLabel) {
        houseLabel.title = houseLabel.textContent || '';
        const parentBar = houseLabel.closest('header, nav, [class*="hud"], [class*="toolbar"], [class*="bar"], [id*="hud"], [id*="header"], [id*="panel"]');
        if (parentBar) {
          const cs = window.getComputedStyle(parentBar);
          if (cs.display.includes('flex')) {
            parentBar.classList.add('bs-hud-safe-row');
          }
        }
      }

      const allEls = Array.from(document.querySelectorAll('body *')).filter(isHudCandidate);
      const panels = allEls.filter(el => !allEls.some(other => other !== el && other.contains(el)));

      panels.forEach(p => {
        p.classList.add('bs-hud-clean-panel');
        if (p.dataset.bsAutoShiftedTop === 'true') {
          p.style.top = p.dataset.bsOrigTop || '';
          p.style.bottom = p.dataset.bsOrigBottom || '';
          delete p.dataset.bsAutoShiftedTop;
        }
      });

      panels.sort((a, b) => {
        const ra = a.getBoundingClientRect();
        const rb = b.getBoundingClientRect();
        if (Math.abs(ra.top - rb.top) > 10) return ra.top - rb.top;
        const aIsBhk = /(bhk|attached bath)/i.test(a.innerText || '');
        const bIsBhk = /(bhk|attached bath)/i.test(b.innerText || '');
        if (aIsBhk !== bIsBhk) return aIsBhk ? 1 : -1;
        return ra.left - rb.left;
      });

      for (let pass = 0; pass < 4; pass++) {
        let movedAny = false;
        for (let i = 0; i < panels.length; i++) {
          for (let j = i + 1; j < panels.length; j++) {
            const upper = panels[i];
            const lower = panels[j];
            const ru = upper.getBoundingClientRect();
            const rl = lower.getBoundingClientRect();

            if (rectsOverlap(ru, rl, 8)) {
              if (lower.dataset.bsAutoShiftedTop !== 'true') {
                lower.dataset.bsOrigTop = lower.style.top || '';
                lower.dataset.bsOrigBottom = lower.style.bottom || '';
                lower.dataset.bsAutoShiftedTop = 'true';
              }
              const safeTop = Math.min(window.innerHeight - rl.height - 12, Math.round(ru.bottom + 10));
              lower.style.bottom = 'auto';
              lower.style.top = `${Math.max(8, safeTop)}px`;
              movedAny = true;
            }
          }
        }
        if (!movedAny) break;
      }
    } finally {
      isAdjustingHUD = false;
      if (hudObserver && document.body) {
        hudObserver.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
      }
    }
  }

  function scheduleHUDFix() {
    if (hudFixTimer) clearTimeout(hudFixTimer);
    hudFixTimer = setTimeout(fixHUDPanelMerging, 120);
  }

  const prevUpdateHdr = AI.updateHeaderStatus;
  if (typeof prevUpdateHdr === 'function') {
    AI.updateHeaderStatus = function () {
      prevUpdateHdr();
      scheduleHUDFix();
    };
  }

  window.addEventListener('resize', scheduleHUDFix);

  const bootStep12 = () => {
    enhanceSmartColorStudioWithNone();
    mountRefresh3DButton();
    fixHUDPanelMerging();

    setTimeout(() => {
      enhanceSmartColorStudioWithNone();
      mountRefresh3DButton();
      fixHUDPanelMerging();
    }, 1100);

    if (typeof MutationObserver === 'function' && document.body) {
      hudObserver = new MutationObserver(() => {
        if (!isAdjustingHUD) scheduleHUDFix();
      });
      hudObserver.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
    }
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootStep12);
  } else {
    bootStep12();
  }
})();
// ==========================================================================
// 18Q. INDEPENDENT DOOR FINISH & WINDOW FRAME COLOR SELECTORS IN DNA TUNER
// Paste directly at the bottom of app.js (below Section 18P) — zero deletions
// ==========================================================================
(function initAIStudioStep13DoorAndWindowFrameSelectors() {
  if (window._aiStudioStep13DoorFrameReady) return;
  if (!window.BuildSphereAI) {
    console.warn('BuildSphereAI (Sections 18A–18P) must be loaded before Section 18Q.');
    return;
  }
  window._aiStudioStep13DoorFrameReady = true;

  const AI = window.BuildSphereAI;

  const DOOR_PRESETS = {
    'default':          { label: 'Default (Original)',    hex: null,      roughness: 0.40, metalness: 0.08 },
    'burmese-teak':     { label: 'Burmese Teak Wood',     hex: '#8B4F24', roughness: 0.42, metalness: 0.06 },
    'dark-walnut':      { label: 'Rich Dark Walnut',      hex: '#4A2C18', roughness: 0.38, metalness: 0.06 },
    'natural-oak':      { label: 'Honey Coastal Oak',     hex: '#C48B4A', roughness: 0.46, metalness: 0.05 },
    'matte-charcoal':   { label: 'Matte Charcoal Steel',  hex: '#27303F', roughness: 0.34, metalness: 0.46 },
    'pure-white':       { label: 'Crisp Ivory White',     hex: '#F4F6F8', roughness: 0.30, metalness: 0.05 },
    'champagne-bronze': { label: 'Champagne Bronze',      hex: '#A9824F', roughness: 0.26, metalness: 0.68 },
    'royal-navy':       { label: 'Deep Royal Navy',       hex: '#1E3A5F', roughness: 0.34, metalness: 0.14 },
    'custom':           { label: 'Custom Hex Color',      hex: '#7C4A27', roughness: 0.38, metalness: 0.12 }
  };

  const FRAME_PRESETS = {
    'default':          { label: 'Default (Original)',    hex: null,      roughness: 0.26, metalness: 0.65 },
    'matte-black':      { label: 'Matte Black Aluminum',  hex: '#1E242B', roughness: 0.28, metalness: 0.62 },
    'anodized-bronze':  { label: 'Anodized Bronze',       hex: '#6B4E37', roughness: 0.25, metalness: 0.72 },
    'champagne-gold':   { label: 'Champagne Gold',        hex: '#C9A96E', roughness: 0.23, metalness: 0.75 },
    'brushed-silver':   { label: 'Brushed Silver Steel',  hex: '#CBD5E1', roughness: 0.22, metalness: 0.78 },
    'pure-white-upvc':  { label: 'Pure White uPVC',       hex: '#F8FAFC', roughness: 0.30, metalness: 0.06 },
    'slate-grey':       { label: 'Architectural Slate',   hex: '#475569', roughness: 0.30, metalness: 0.56 },
    'teak-clad':        { label: 'Warm Teak Clad',        hex: '#9C6030', roughness: 0.42, metalness: 0.10 },
    'custom':           { label: 'Custom Hex Color',      hex: '#1E242B', roughness: 0.28, metalness: 0.60 }
  };

  State.config.aiDoorFinish = State.config.aiDoorFinish || { preset: 'default', hex: '#8B4F24' };
  State.config.aiWindowFrameFinish = State.config.aiWindowFrameFinish || { preset: 'default', hex: '#1E242B' };

  function cleanHex(val, fallback) {
    return typeof val === 'string' && /^#[0-9a-fA-F]{6}$/.test(val.trim())
      ? val.trim().toUpperCase()
      : fallback;
  }

  function isTransparentOrSpecial(mat) {
    if (!mat) return true;
    if (mat.transparent && typeof mat.opacity === 'number' && mat.opacity < 0.88) return true;
    if (typeof mat.transmission === 'number' && mat.transmission > 0.15) return true;
    if (mat.emissive && mat.emissiveIntensity && mat.emissiveIntensity > 0.25 && mat.emissive.getHex() !== 0x000000) {
      return true;
    }
    if (mat.color && typeof mat.color.r === 'number') {
      const { r, g, b } = mat.color;
      // Protect foliage, solar PV cells, and pool water
      if (g > r * 1.18 && g > b * 1.18 && g > 0.25) return true;
      if (b > r * 1.55 && b > g * 1.15 && r < 0.22) return true;
      if (b > 0.65 && g > 0.55 && r < 0.18) return true;
    }
    return false;
  }

  function getAncestorNameTrail(obj, stopAt) {
    const names = [];
    let cur = obj;
    while (cur && cur !== stopAt) {
      if (cur.name) names.push(String(cur.name).toLowerCase());
      cur = cur.parent;
    }
    return names.join(' ');
  }

  // Strictly classify ONLY door panels and window frames/mullions — never touches exterior walls, slabs, glass, or railings
  function classifyDoorOrWindowFrame(obj, shell, dims) {
    if (!obj || !obj.isMesh || !obj.geometry || !obj.material) return null;
    if (isTransparentOrSpecial(obj.material)) return null;

    const gType = obj.geometry.type || '';
    if (gType !== 'BoxGeometry') return null;

    const trail = getAncestorNameTrail(obj, shell);
    if (
      trail.includes('ai_extras_overlay') ||
      trail.includes('ai_side_overlay') ||
      /(plant|shrub|bush|foliage|rail|balustrade|solar|pool|stair|furn|lamp|light|handle|knob)/.test(trail)
    ) {
      return null;
    }

    const p = obj.geometry.parameters || {};
    const w = Number(p.width) || 0;
    const h = Number(p.height) || 0;
    const d = Number(p.depth) || 0;
    const wallHt = dims.wallHt || 3.32;
    const depth = dims.depth || 14.2;
    const horizMax = Math.max(w, d);
    const horizMin = Math.min(w, d);
    const inFrontOverlay = trail.includes('ai_front_overlay');

    // Never touch structural exterior walls, slabs, or spandrel walls
    const isFullWall = Math.abs(h - wallHt) < 0.38 && horizMax >= 1.5 && horizMin >= 0.14 && horizMin <= 0.85;
    const isSlab = h >= 0.16 && h <= 0.48 && horizMax >= 4.0 && horizMin >= 1.2;
    const isSpandrel = h >= 0.65 && h <= 1.35 && horizMax >= 2.6 && horizMin >= 0.16 && horizMin <= 0.55;
    if (!inFrontOverlay && (isFullWall || isSlab || isSpandrel)) return null;

    // 1. Explicit name matches first
    if (/(door|entry.?panel|shutter)/.test(trail) && !/(canopy|frame|jamb|trim)/.test(trail)) {
      return 'door';
    }
    if (/(window.?frame|mullion|casement|sill|transom|door.?frame)/.test(trail)) {
      return 'window-frame';
    }

    // 2. Geometric match for AI_Front_Overlay curtain-wall window mullions (anchored near wall face, never outer balcony rails)
    if (inFrontOverlay) {
      const zPos = obj.position ? Math.abs(obj.position.z) : 0;
      const isCurtainMullion = w <= 0.12 && d <= 0.24 && h >= wallHt - 0.5 && zPos <= depth / 2 + 0.65;
      if (isCurtainMullion) return 'window-frame';
      return null;
    }

    // 3. Geometric match inside Exterior_Shell_F{n} for solid door leaves
    // Single or double architectural door: height 1.85–2.55m, width 0.72–2.35m, thin depth 0.03–0.26m
    const isDoorLeaf = (h >= 1.85 && h <= 2.55 && horizMax >= 0.72 && horizMax <= 2.35 && horizMin >= 0.03 && horizMin <= 0.26);
    if (isDoorLeaf) return 'door';

    // 4. Geometric match inside Exterior_Shell_F{n} for window frames, mullions, transoms & sills
    const isVerticalFrameBar = (horizMax <= 0.22 && horizMin <= 0.22 && h >= 0.75 && h <= wallHt + 0.1);
    const isHorizontalFrameBar = (h >= 0.03 && h <= 0.18 && horizMin >= 0.03 && horizMin <= 0.30 && horizMax >= 0.55 && horizMax <= 4.4);
    const isShallowWindowFrame = (h >= 0.75 && h <= 2.4 && horizMax >= 0.65 && horizMax <= 3.8 && horizMin >= 0.02 && horizMin <= 0.14);

    if (isVerticalFrameBar || isHorizontalFrameBar || isShallowWindowFrame) {
      // Keep outer balcony railings (positioned forward of exterior wall face) untouched
      const zPos = obj.position ? Math.abs(obj.position.z) : 0;
      if (zPos <= depth / 2 + 0.75) {
        return 'window-frame';
      }
    }

    return null;
  }

  function buildMaterialFromFinish(cfg, presetMap) {
    if (!cfg || cfg.preset === 'default') return null;
    const spec = presetMap[cfg.preset] || presetMap.custom;
    const hexStr = cfg.preset === 'custom'
      ? cleanHex(cfg.hex, spec.hex || '#475569')
      : cleanHex(spec.hex, '#475569');
    return new THREE.MeshStandardMaterial({
      color: parseInt(hexStr.slice(1), 16),
      roughness: spec.roughness,
      metalness: spec.metalness
    });
  }

  // Apply Door Finish & Window Frame Color independently onto the active 3D building
  AI.applyDoorAndWindowFrameFinishes = function () {
    const villa = typeof AI.getActiveVilla === 'function'
      ? AI.getActiveVilla()
      : (houseRoot && houseRoot.children && houseRoot.children[0]);
    if (!villa) return;

    const dims = typeof AI.measureActiveVilla === 'function'
      ? AI.measureActiveVilla(villa)
      : { width: 16.4, depth: 14.2, wallHt: 3.32, slabT: 0.28 };

    const doorMat = AI.compareOriginal ? null : buildMaterialFromFinish(State.config.aiDoorFinish, DOOR_PRESETS);
    const frameMat = AI.compareOriginal ? null : buildMaterialFromFinish(State.config.aiWindowFrameFinish, FRAME_PRESETS);

    const floorGroups = villa.children.filter(c => c.userData && typeof c.userData.floorIndex === 'number');

    floorGroups.forEach(fg => {
      const fIdx = fg.userData.floorIndex;
      const shell = fg.getObjectByName(`Exterior_Shell_F${fIdx}`) || fg;

      shell.traverse(obj => {
        const role = classifyDoorOrWindowFrame(obj, shell, dims);
        if (!role) return;

        // Preserve original material on first touch so "Default (Original)" restores cleanly
        if (!obj.userData._bsOrigDoorFrameMat) {
          obj.userData._bsOrigDoorFrameMat = obj.material;
        }

        if (role === 'door') {
          obj.material = doorMat || obj.userData._bsOrigDoorFrameMat;
        } else if (role === 'window-frame') {
          obj.material = frameMat || obj.userData._bsOrigDoorFrameMat;
        }
      });
    });

    // Mirror into active DNA object so Saved Custom DNA Looks persist these finishes too
    if (State.config.aiExteriorDNA) {
      State.config.aiExteriorDNA.doorFinish = { ...State.config.aiDoorFinish };
      State.config.aiExteriorDNA.windowFrameFinish = { ...State.config.aiWindowFrameFinish };
    }
  };

  function syncDoorAndFrameUI() {
    const dCfg = State.config.aiDoorFinish || { preset: 'default', hex: '#8B4F24' };
    const fCfg = State.config.aiWindowFrameFinish || { preset: 'default', hex: '#1E242B' };

    const dSel = document.getElementById('ai-dna-door-select');
    const dPick = document.getElementById('ai-dna-door-picker');
    const dHex = document.getElementById('ai-dna-door-hex');
    const dSpec = DOOR_PRESETS[dCfg.preset] || DOOR_PRESETS.default;
    const dActiveHex = dCfg.preset === 'custom' ? cleanHex(dCfg.hex, '#7C4A27') : (dSpec.hex || '#8B4F24');

    if (dSel && dSel.value !== dCfg.preset) dSel.value = dCfg.preset;
    if (dPick) dPick.value = dActiveHex;
    if (dHex) dHex.textContent = dCfg.preset === 'default' ? 'Default' : dActiveHex;

    const fSel = document.getElementById('ai-dna-frame-select');
    const fPick = document.getElementById('ai-dna-frame-picker');
    const fHex = document.getElementById('ai-dna-frame-hex');
    const fSpec = FRAME_PRESETS[fCfg.preset] || FRAME_PRESETS.default;
    const fActiveHex = fCfg.preset === 'custom' ? cleanHex(fCfg.hex, '#1E242B') : (fSpec.hex || '#1E242B');

    if (fSel && fSel.value !== fCfg.preset) fSel.value = fCfg.preset;
    if (fPick) fPick.value = fActiveHex;
    if (fHex) fHex.textContent = fCfg.preset === 'default' ? 'Default' : fActiveHex;
  }

  function mountDoorAndWindowFrameControls() {
    const box = document.getElementById('ai-live-dna-controls-box');
    if (!box || document.getElementById('ai-door-window-controls')) return;

    const wrap = document.createElement('div');
    wrap.id = 'ai-door-window-controls';
    wrap.style.cssText = 'margin-top:10px;padding-top:9px;border-top:1px dashed #cbd5e1;';

    wrap.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;">
        <span style="font-size:10.5px;font-weight:800;color:#0f172a;">
          <i class="fa-solid fa-door-closed" style="color:#0284c7;"></i> DOOR & WINDOW FRAMES
        </span>
        <span style="font-size:9px;font-weight:700;color:#64748b;">Independent</span>
      </div>

      <div style="margin-bottom:8px;">
        <div style="display:flex;justify-content:space-between;font-size:10px;font-weight:700;color:#334155;margin-bottom:3px;">
          <span>Door Finish</span>
          <span id="ai-dna-door-hex" style="color:#0284c7;font-weight:800;">Default</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <select id="ai-dna-door-select" style="flex:1;min-width:0;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;padding:5.5px 7px;font-size:10.5px;font-weight:700;cursor:pointer;outline:none;">
            ${Object.entries(DOOR_PRESETS).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('')}
          </select>
          <input id="ai-dna-door-picker" type="color" value="#8B4F24" title="Pick custom Door color"
            style="width:28px;height:28px;border:1px solid #cbd5e1;border-radius:6px;background:#ffffff;padding:1px;cursor:pointer;flex-shrink:0;" />
        </div>
      </div>

      <div>
        <div style="display:flex;justify-content:space-between;font-size:10px;font-weight:700;color:#334155;margin-bottom:3px;">
          <span>Window Frame Color</span>
          <span id="ai-dna-frame-hex" style="color:#0284c7;font-weight:800;">Default</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <select id="ai-dna-frame-select" style="flex:1;min-width:0;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;padding:5.5px 7px;font-size:10.5px;font-weight:700;cursor:pointer;outline:none;">
            ${Object.entries(FRAME_PRESETS).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('')}
          </select>
          <input id="ai-dna-frame-picker" type="color" value="#1E242B" title="Pick custom Window Frame color"
            style="width:28px;height:28px;border:1px solid #cbd5e1;border-radius:6px;background:#ffffff;padding:1px;cursor:pointer;flex-shrink:0;" />
        </div>
      </div>
    `;

    // Place directly above Smart Color Studio (or above JSON I/O if Smart Color isn't mounted yet)
    const smartColorEl = document.getElementById('ai-smart-color-studio');
    const jsonIoEl = document.getElementById('ai-dna-json-io-wrap');
    if (smartColorEl && smartColorEl.parentElement === box) {
      box.insertBefore(wrap, smartColorEl);
    } else if (jsonIoEl && jsonIoEl.parentElement === box) {
      box.insertBefore(wrap, jsonIoEl);
    } else {
      box.appendChild(wrap);
    }

    let pickerUndoLock = null;
    function debouncedUndo() {
      if (pickerUndoLock) return;
      if (typeof AI.pushUndo === 'function') AI.pushUndo();
      pickerUndoLock = setTimeout(() => { pickerUndoLock = null; }, 750);
    }

    // Wire Door Finish dropdown
    document.getElementById('ai-dna-door-select')?.addEventListener('change', (e) => {
      if (typeof AI.pushUndo === 'function') AI.pushUndo();
      const key = e.currentTarget.value;
      const spec = DOOR_PRESETS[key] || DOOR_PRESETS.default;
      State.config.aiDoorFinish = {
        preset: key,
        hex: key === 'custom' ? (State.config.aiDoorFinish?.hex || '#7C4A27') : (spec.hex || '#8B4F24')
      };
      AI.compareOriginal = false;
      AI.applyDoorAndWindowFrameFinishes();
      syncDoorAndFrameUI();
      if (typeof showSnapshotToast === 'function') {
        showSnapshotToast(`Door finish set to "${spec.label}" (wall paint unchanged).`);
      }
    });

    // Wire Door Custom Hex picker
    document.getElementById('ai-dna-door-picker')?.addEventListener('input', (e) => {
      debouncedUndo();
      State.config.aiDoorFinish = {
        preset: 'custom',
        hex: cleanHex(e.currentTarget.value, '#7C4A27')
      };
      AI.compareOriginal = false;
      AI.applyDoorAndWindowFrameFinishes();
      syncDoorAndFrameUI();
    });

    // Wire Window Frame dropdown
    document.getElementById('ai-dna-frame-select')?.addEventListener('change', (e) => {
      if (typeof AI.pushUndo === 'function') AI.pushUndo();
      const key = e.currentTarget.value;
      const spec = FRAME_PRESETS[key] || FRAME_PRESETS.default;
      State.config.aiWindowFrameFinish = {
        preset: key,
        hex: key === 'custom' ? (State.config.aiWindowFrameFinish?.hex || '#1E242B') : (spec.hex || '#1E242B')
      };
      AI.compareOriginal = false;
      AI.applyDoorAndWindowFrameFinishes();
      syncDoorAndFrameUI();
      if (typeof showSnapshotToast === 'function') {
        showSnapshotToast(`Window frame set to "${spec.label}" (wall paint unchanged).`);
      }
    });

    // Wire Window Frame Custom Hex picker
    document.getElementById('ai-dna-frame-picker')?.addEventListener('input', (e) => {
      debouncedUndo();
      State.config.aiWindowFrameFinish = {
        preset: 'custom',
        hex: cleanHex(e.currentTarget.value, '#1E242B')
      };
      AI.compareOriginal = false;
      AI.applyDoorAndWindowFrameFinishes();
      syncDoorAndFrameUI();
    });

    syncDoorAndFrameUI();
  }

  // Re-apply independent door & window frame finishes after any 3D rebuild or wall smart-color paint
  const prevReapply = AI.onReapply3D;
  AI.onReapply3D = function (extId) {
    if (typeof prevReapply === 'function') prevReapply(extId);
    if (State.config.aiExteriorDNA) {
      if (State.config.aiExteriorDNA.doorFinish && State.config.aiExteriorDNA.doorFinish.preset) {
        State.config.aiDoorFinish = { ...State.config.aiExteriorDNA.doorFinish };
      }
      if (State.config.aiExteriorDNA.windowFrameFinish && State.config.aiExteriorDNA.windowFrameFinish.preset) {
        State.config.aiWindowFrameFinish = { ...State.config.aiExteriorDNA.windowFrameFinish };
      }
    }
    AI.applyDoorAndWindowFrameFinishes();
    syncDoorAndFrameUI();
  };

  const prevSmartColor = AI.applySmartColorSpecTo3D;
  if (typeof prevSmartColor === 'function') {
    AI.applySmartColorSpecTo3D = function (spec) {
      const ok = prevSmartColor(spec);
      AI.applyDoorAndWindowFrameFinishes();
      return ok;
    };
  }

  // Undo, Reset & Compare integration
  const prevPushUndo = AI.pushUndo;
  if (typeof prevPushUndo === 'function') {
    AI.pushUndo = function () {
      prevPushUndo();
      const top = AI.history && AI.history[AI.history.length - 1];
      if (top) {
        top.aiDoorFinish = { ...State.config.aiDoorFinish };
        top.aiWindowFrameFinish = { ...State.config.aiWindowFrameFinish };
      }
    };
  }

  const prevOnUndo = AI.onUndo;
  if (typeof prevOnUndo === 'function') {
    AI.onUndo = function () {
      const nextTop = AI.history && AI.history.length > 0 ? AI.history[AI.history.length - 1] : null;
      if (nextTop) {
        State.config.aiDoorFinish = nextTop.aiDoorFinish ? { ...nextTop.aiDoorFinish } : { preset: 'default', hex: '#8B4F24' };
        State.config.aiWindowFrameFinish = nextTop.aiWindowFrameFinish ? { ...nextTop.aiWindowFrameFinish } : { preset: 'default', hex: '#1E242B' };
      }
      prevOnUndo();
      AI.applyDoorAndWindowFrameFinishes();
      syncDoorAndFrameUI();
    };
  }

  const prevOnReset = AI.onReset;
  if (typeof prevOnReset === 'function') {
    AI.onReset = function () {
      State.config.aiDoorFinish = { preset: 'default', hex: '#8B4F24' };
      State.config.aiWindowFrameFinish = { preset: 'default', hex: '#1E242B' };
      prevOnReset();
      AI.applyDoorAndWindowFrameFinishes();
      syncDoorAndFrameUI();
    };
  }

  const prevCompare = AI.onCompareToggle;
  if (typeof prevCompare === 'function') {
    AI.onCompareToggle = function () {
      prevCompare();
      AI.applyDoorAndWindowFrameFinishes();
    };
  }

  // Reset Door & Window Frame selectors when user chooses "Don't Save & Refresh Fresh Structure"
  document.addEventListener('click', (e) => {
    const noSaveBtn = e.target && e.target.closest ? e.target.closest('#bs-btn-nosave-and-refresh') : null;
    if (noSaveBtn) {
      State.config.aiDoorFinish = { preset: 'default', hex: '#8B4F24' };
      State.config.aiWindowFrameFinish = { preset: 'default', hex: '#1E242B' };
      setTimeout(syncDoorAndFrameUI, 50);
    }
  });

  const prevSync = AI.onSyncCustomizerUI;
  AI.onSyncCustomizerUI = function () {
    if (typeof prevSync === 'function') prevSync();
    syncDoorAndFrameUI();
  };

  const bootStep13 = () => {
    mountDoorAndWindowFrameControls();
    setTimeout(mountDoorAndWindowFrameControls, 1150);
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootStep13);
  } else {
    bootStep13();
  }
})();
// ==========================================================================
// 18Q. CLEAN DOOR FINISH & WINDOW FRAME ENGINE (REPLACES OLD 18Q, 18R & 18S)
// Paste directly at the bottom of app.js (below Section 18P)
// ==========================================================================
(function initAIStudioCleanDoorAndFrameEngine() {
  if (window._aiStudioCleanDoorFrameReady) return;
  if (!window.BuildSphereAI) {
    console.warn('BuildSphereAI (Sections 18A–18P) must be loaded before Section 18Q.');
    return;
  }
  window._aiStudioCleanDoorFrameReady = true;

  const AI = window.BuildSphereAI;

  const DOOR_PRESETS = {
    'default':          { label: 'Default (Original)',    hex: null,      roughness: 0.40, metalness: 0.08, wood: false },
    'burmese-teak':     { label: 'Burmese Teak Wood',     hex: '#8B4F24', roughness: 0.42, metalness: 0.06, wood: true  },
    'dark-walnut':      { label: 'Rich Dark Walnut',      hex: '#4A2C18', roughness: 0.38, metalness: 0.06, wood: true  },
    'natural-oak':      { label: 'Honey Coastal Oak',     hex: '#C48B4A', roughness: 0.46, metalness: 0.05, wood: true  },
    'matte-charcoal':   { label: 'Matte Charcoal Steel',  hex: '#27303F', roughness: 0.32, metalness: 0.48, wood: false },
    'pure-white':       { label: 'Crisp Ivory White',     hex: '#F4F6F8', roughness: 0.30, metalness: 0.05, wood: false },
    'champagne-bronze': { label: 'Champagne Bronze',      hex: '#A9824F', roughness: 0.25, metalness: 0.70, wood: false },
    'royal-navy':       { label: 'Deep Royal Navy',       hex: '#1E3A5F', roughness: 0.34, metalness: 0.14, wood: false },
    'custom':           { label: 'Custom Hex Color',      hex: '#7C4A27', roughness: 0.38, metalness: 0.12, wood: false }
  };

  const FRAME_PRESETS = {
    'default':          { label: 'Default (Original)',    hex: null,      roughness: 0.26, metalness: 0.65 },
    'matte-black':      { label: 'Matte Black Aluminum',  hex: '#1E242B', roughness: 0.28, metalness: 0.62 },
    'anodized-bronze':  { label: 'Anodized Bronze',       hex: '#6B4E37', roughness: 0.25, metalness: 0.72 },
    'champagne-gold':   { label: 'Champagne Gold',        hex: '#C9A96E', roughness: 0.23, metalness: 0.75 },
    'brushed-silver':   { label: 'Brushed Silver Steel',  hex: '#CBD5E1', roughness: 0.22, metalness: 0.78 },
    'pure-white-upvc':  { label: 'Pure White uPVC',       hex: '#F8FAFC', roughness: 0.30, metalness: 0.06 },
    'slate-grey':       { label: 'Architectural Slate',   hex: '#475569', roughness: 0.30, metalness: 0.56 },
    'teak-clad':        { label: 'Warm Teak Clad',        hex: '#9C6030', roughness: 0.42, metalness: 0.10 },
    'custom':           { label: 'Custom Hex Color',      hex: '#1E242B', roughness: 0.28, metalness: 0.60 }
  };

  State.config.aiDoorFinish = State.config.aiDoorFinish || { preset: 'default', hex: '#8B4F24' };
  State.config.aiWindowFrameFinish = State.config.aiWindowFrameFinish || { preset: 'default', hex: '#1E242B' };

  // Persistent memory for any door explicitly clicked with the 3D Pick Door tool
  const learnedDoorSigs = { names: new Set(), origHexes: new Set(), sizes: [] };
  let pickDoorMode = false;

  function cleanHex(val, fallback) {
    return typeof val === 'string' && /^#[0-9a-fA-F]{6}$/.test(val.trim())
      ? val.trim().toUpperCase()
      : fallback;
  }

  function hexToRgb(hex) {
    const h = cleanHex(hex, '#8B4F24').slice(1);
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16)
    };
  }

  function getPrimaryMat(mat) {
    return Array.isArray(mat) ? mat[0] : mat;
  }

  function createDoorWoodTexture(baseHex) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const { r, g, b } = hexToRgb(baseHex);
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 512);

    for (let x = 0; x < 256; x += 3) {
      const wave = Math.sin(x * 0.27) * 14 + Math.cos(x * 0.11) * 9;
      const nr = Math.max(0, Math.min(255, Math.round(r + wave)));
      const ng = Math.max(0, Math.min(255, Math.round(g + wave * 0.85)));
      const nb = Math.max(0, Math.min(255, Math.round(b + wave * 0.7)));
      ctx.fillStyle = `rgb(${nr},${ng},${nb})`;
      ctx.fillRect(x, 0, 3, 512);
    }

    // Recessed horizontal architectural door grooves
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    [110, 210, 310, 410].forEach(y => ctx.fillRect(14, y, 228, 3));

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  function buildDoorMaterial(cfg) {
    if (!cfg || cfg.preset === 'default') return null;
    const spec = DOOR_PRESETS[cfg.preset] || DOOR_PRESETS.custom;
    const hexStr = cfg.preset === 'custom'
      ? cleanHex(cfg.hex, '#7C4A27')
      : cleanHex(spec.hex, '#8B4F24');

    const woodTex = spec.wood ? createDoorWoodTexture(hexStr) : null;
    const mat = new THREE.MeshStandardMaterial({
      color: woodTex ? 0xffffff : parseInt(hexStr.slice(1), 16),
      map: woodTex || null,
      roughness: spec.roughness,
      metalness: spec.metalness
    });
    mat.needsUpdate = true;
    return mat;
  }

  function buildFrameMaterial(cfg) {
    if (!cfg || cfg.preset === 'default') return null;
    const spec = FRAME_PRESETS[cfg.preset] || FRAME_PRESETS.custom;
    const hexStr = cfg.preset === 'custom'
      ? cleanHex(cfg.hex, '#1E242B')
      : cleanHex(spec.hex, '#1E242B');

    const mat = new THREE.MeshStandardMaterial({
      color: parseInt(hexStr.slice(1), 16),
      roughness: spec.roughness,
      metalness: spec.metalness
    });
    mat.needsUpdate = true;
    return mat;
  }

  function isProtectedSpecialMaterial(mat) {
    const m = getPrimaryMat(mat);
    if (!m) return true;
    if (m.transparent && typeof m.opacity === 'number' && m.opacity < 0.80) return true;
    if (typeof m.transmission === 'number' && m.transmission > 0.15) return true;
    if (m.emissive && m.emissiveIntensity && m.emissiveIntensity > 0.35 && m.emissive.getHex() !== 0x000000) {
      return true;
    }
    if (m.color && typeof m.color.r === 'number') {
      const { r, g, b } = m.color;
      // Protect green plants/grass, dark navy solar panels, and cyan pool water
      if (g > r * 1.18 && g > b * 1.18 && g > 0.25) return true;
      if (b > r * 1.55 && b > g * 1.15 && r < 0.22) return true;
      if (b > 0.65 && g > 0.55 && r < 0.18) return true;
    }
    return false;
  }

  function getMeshContext(obj, stopAt) {
    let isRoof = false;
    let inAIOverlay = false;
    let inFrontOverlay = false;
    let inExtrasOverlay = false;
    let isDoorFlag = false;
    const selfName = String(obj.name || '').toLowerCase();
    const parentName = obj.parent && obj.parent !== stopAt ? String(obj.parent.name || '').toLowerCase() : '';

    let cur = obj;
    while (cur && cur !== stopAt) {
      const nm = String(cur.name || '').toLowerCase();
      if (nm === 'ai_front_overlay') { inAIOverlay = true; inFrontOverlay = true; }
      if (nm === 'ai_side_overlay' || nm === 'ai_roof_overlay') inAIOverlay = true;
      if (nm === 'ai_extras_overlay') { inAIOverlay = true; inExtrasOverlay = true; }
      if (cur.userData) {
        if (cur.userData.isRoof) isRoof = true;
        if (cur.userData.isDoor || cur.userData.type === 'door' || cur.userData.role === 'door') isDoorFlag = true;
      }
      cur = cur.parent;
    }

    return { selfName, parentName, isRoof, inAIOverlay, inFrontOverlay, inExtrasOverlay, isDoorFlag };
  }

  // True unrotated dimensions (works even for swung-open/rotated doors & scaled unit cubes)
  function getUnrotatedWorldDims(obj, localSize, worldScale) {
    const geom = obj.geometry;
    if (!geom) return null;
    if (!geom.boundingBox) geom.computeBoundingBox();
    if (!geom.boundingBox || geom.boundingBox.isEmpty()) return null;

    geom.boundingBox.getSize(localSize);
    obj.getWorldScale(worldScale);

    const sx = localSize.x * Math.abs(worldScale.x);
    const sy = localSize.y * Math.abs(worldScale.y);
    const sz = localSize.z * Math.abs(worldScale.z);
    return { sx, sy, sz, horizMax: Math.max(sx, sz), horizMin: Math.min(sx, sz) };
  }

  // Collect all wide floor-slab top Y levels across the building (handles ANY plinth height automatically)
  function collectFloorSlabTops(rootObj, tmpBox, tmpSize) {
    const tops = [];
    rootObj.traverse(ch => {
      if (!ch || !ch.isMesh || !ch.geometry) return;
      tmpBox.setFromObject(ch);
      if (tmpBox.isEmpty()) return;
      tmpBox.getSize(tmpSize);
      if (tmpSize.x >= 5.5 && tmpSize.z >= 4.5 && tmpSize.y >= 0.08 && tmpSize.y <= 0.85) {
        tops.push(tmpBox.max.y);
      }
    });
    tops.sort((a, b) => a - b);
    const unique = [];
    tops.forEach(y => {
      if (unique.length === 0 || Math.abs(y - unique[unique.length - 1]) > 0.6) {
        unique.push(y);
      }
    });
    return unique;
  }

  function distanceAboveNearestSlab(minY, slabTops) {
    if (!slabTops || slabTops.length === 0) return 0;
    let bestDiff = Infinity;
    for (let i = 0; i < slabTops.length; i++) {
      const diff = minY - slabTops[i];
      if (Math.abs(diff) < Math.abs(bestDiff)) {
        bestDiff = diff;
      }
    }
    return bestDiff;
  }

  function matchesLearnedDoor(obj, uDims) {
    if (obj.userData && obj.userData._bsPickedDoor) return true;
    const nm = String(obj.name || '').toLowerCase();
    if (nm && learnedDoorSigs.names.has(nm)) return true;

    const origMat = getPrimaryMat(obj.userData?._bsOrigDoorMat || obj.material);
    const origHex = origMat && origMat.color ? origMat.color.getHexString().toLowerCase() : null;

    if (learnedDoorSigs.sizes.length > 0 && uDims) {
      for (let i = 0; i < learnedDoorSigs.sizes.length; i++) {
        const s = learnedDoorSigs.sizes[i];
        const sizeClose =
          Math.abs(uDims.sy - s.sy) <= 0.28 &&
          Math.abs(uDims.horizMax - s.horizMax) <= 0.48 &&
          Math.abs(uDims.horizMin - s.horizMin) <= 0.18;
        if (sizeClose && (!s.hex || !origHex || s.hex === origHex)) {
          return true;
        }
      }
    }
    return false;
  }

  // Classify a mesh as 'door', 'window-frame', or null (NEVER blocks 'ground' or 'floor' groups)
  function classifyDoorOrFrame(obj, rootObj, dims, slabTops, tmpBox, localSize, worldScale) {
    if (!obj || !obj.isMesh || !obj.geometry || !obj.material) return null;

    const origMat = obj.userData?._bsOrigDoorMat || obj.userData?._bsOrigFrameMat || obj.material;
    if (isProtectedSpecialMaterial(origMat)) return null;

    const gType = obj.geometry.type || '';
    if (!['BoxGeometry', 'PlaneGeometry', 'ExtrudeGeometry', 'BufferGeometry'].includes(gType)) return null;

    const ctx = getMeshContext(obj, rootObj);
    if (ctx.isRoof || ctx.inExtrasOverlay) return null;

    const localLabel = `${ctx.selfName} ${ctx.parentName}`;
    if (/(plant|shrub|bush|foliage|tree|lawn|grass|road|car|solar|pool|water|stair|bed|sofa|couch|table|chair|desk|tv|fridge|kitchen|counter|sink|toilet|shower|tub|wardrobe|cabinet|lamp|light|handle|knob|lock|rail|balustrade|canopy)/.test(localLabel)) {
      return null;
    }

    const uDims = getUnrotatedWorldDims(obj, localSize, worldScale);
    if (!uDims) return null;

    const wallHt = dims.wallHt || 3.32;
    const depth = dims.depth || 14.2;

    // 1. Curtain-wall window mullions inside AI_Front_Overlay -> window-frame ONLY
    if (ctx.inAIOverlay) {
      if (ctx.inFrontOverlay && gType === 'BoxGeometry') {
        const zPos = obj.position ? Math.abs(obj.position.z) : 0;
        if (uDims.horizMax <= 0.24 && uDims.sy >= wallHt - 0.55 && zPos <= depth / 2 + 0.65) {
          return 'window-frame';
        }
      }
      return null;
    }

    // 2. User-picked learned door signature ALWAYS wins
    if (matchesLearnedDoor(obj, uDims)) return 'door';

    // 3. Explicit door flag or mesh/parent name match
    if (
      ctx.isDoorFlag ||
      (/(door|shutter|entry.?leaf|main.?entry|portal)/.test(localLabel) && !/(frame|jamb|handle|knob|canopy|step|mat|sill)/.test(localLabel))
    ) {
      if (uDims.sy >= 1.45 && uDims.sy <= wallHt + 0.1 && uDims.horizMax >= 0.40 && uDims.horizMax <= 3.4) {
        return 'door';
      }
    }

    // 4. Explicit window/door frame name match
    if (/(window.?frame|door.?frame|mullion|casement|transom|sill)/.test(localLabel)) {
      return 'window-frame';
    }

    // Never touch structural exterior/interior full-height walls or floor/balcony slabs
    const isFullWall = Math.abs(uDims.sy - wallHt) < 0.26 && uDims.horizMax >= 1.4 && uDims.horizMin >= 0.12 && uDims.horizMin <= 0.85;
    const isFloorOrBalconySlab = uDims.sy >= 0.14 && uDims.sy <= 0.55 && uDims.horizMax >= 3.6 && uDims.horizMin >= 1.0;
    const isSpandrelWall = uDims.sy >= 0.65 && uDims.sy <= 1.35 && uDims.horizMax >= 2.6 && uDims.horizMin >= 0.16 && uDims.horizMin <= 0.55;
    if (isFullWall || isFloorOrBalconySlab || isSpandrelWall) return null;

    tmpBox.setFromObject(obj);
    if (tmpBox.isEmpty()) return null;

    // 5. Geometric + slab-seated DOOR panel detection (Main Entrance, Bedroom & Attached Bath doors)
    const maxDoorHt = Math.min(2.96, wallHt - 0.16);
    const isDoorHeight = uDims.sy >= 1.65 && uDims.sy <= maxDoorHt;
    const isDoorWidth = uDims.horizMax >= 0.45 && uDims.horizMax <= 3.15;
    const isDoorThickness = uDims.horizMin >= 0.004 && uDims.horizMin <= 0.48;
    const isFlatPanel = (uDims.horizMax / Math.max(0.01, uDims.horizMin)) >= 1.55;

    if (isDoorHeight && isDoorWidth && isDoorThickness && isFlatPanel) {
      const distFromSlab = distanceAboveNearestSlab(tmpBox.min.y, slabTops);
      if (distFromSlab >= -0.35 && distFromSlab <= 0.42) {
        return 'door';
      }
    }

    // 6. Geometric WINDOW FRAME / MULLION detection
    if (gType === 'BoxGeometry') {
      const isVerticalBar = uDims.horizMax <= 0.22 && uDims.horizMin <= 0.22 && uDims.sy >= 0.72 && uDims.sy <= wallHt + 0.08;
      const isHorizontalBar = uDims.sy >= 0.03 && uDims.sy <= 0.18 && uDims.horizMin >= 0.02 && uDims.horizMin <= 0.30 && uDims.horizMax >= 0.50 && uDims.horizMax <= 4.4;
      const isShallowFrame = uDims.sy >= 0.72 && uDims.sy <= 2.35 && uDims.horizMax >= 0.60 && uDims.horizMax <= 3.8 && uDims.horizMin >= 0.02 && uDims.horizMin <= 0.14;

      if (isVerticalBar || isHorizontalBar || isShallowFrame) {
        const centerZ = (tmpBox.min.z + tmpBox.max.z) / 2;
        if (Math.abs(centerZ) <= depth / 2 + 0.78) {
          return 'window-frame';
        }
      }
    }

    return null;
  }

  function isWarmWoodTone(mat) {
    const m = getPrimaryMat(mat);
    if (!m || !m.color) return false;
    const { r, g, b } = m.color;
    return r >= 0.14 && r <= 0.78 && r > g * 1.12 && g >= b * 1.05 && (r - b) >= 0.08;
  }

  function updateDoorBadge(doorCount) {
    const badge = document.getElementById('ai-dna-door-count-badge');
    if (!badge) return;
    const isDefault = !State.config.aiDoorFinish || State.config.aiDoorFinish.preset === 'default';
    if (isDefault) {
      badge.textContent = doorCount > 0 ? `${doorCount} doors detected` : 'Default';
      badge.style.background = '#f1f5f9';
      badge.style.color = '#475569';
    } else if (doorCount > 0) {
      badge.textContent = `${doorCount} doors updated`;
      badge.style.background = '#dcfce7';
      badge.style.color = '#15803d';
    } else {
      badge.textContent = '0 found — click Pick Door';
      badge.style.background = '#fef3c7';
      badge.style.color = '#b45309';
    }
  }

  // Master applier: paints ALL doors and ALL window frames cleanly across the entire houseRoot
  AI.applyDoorAndWindowFrameFinishes = function () {
    const rootTarget = (typeof houseRoot !== 'undefined' && houseRoot && houseRoot.children && houseRoot.children.length > 0)
      ? houseRoot
      : (typeof AI.getActiveVilla === 'function' ? AI.getActiveVilla() : null);
    if (!rootTarget) return { doors: 0, frames: 0 };

    rootTarget.updateMatrixWorld(true);

    const activeVilla = typeof AI.getActiveVilla === 'function' ? AI.getActiveVilla() : rootTarget.children[0];
    const dims = typeof AI.measureActiveVilla === 'function'
      ? AI.measureActiveVilla(activeVilla)
      : { width: 16.4, depth: 14.2, wallHt: 3.32, slabT: 0.28 };

    const doorMat = AI.compareOriginal ? null : buildDoorMaterial(State.config.aiDoorFinish);
    const frameMat = AI.compareOriginal ? null : buildFrameMaterial(State.config.aiWindowFrameFinish);

    const tmpBox = new THREE.Box3();
    const tmpSize = new THREE.Vector3();
    const localSize = new THREE.Vector3();
    const worldScale = new THREE.Vector3();
    const slabTops = collectFloorSlabTops(rootTarget, tmpBox, tmpSize);

    let doorCount = 0;
    let frameCount = 0;

    rootTarget.traverse(obj => {
      const role = classifyDoorOrFrame(obj, rootTarget, dims, slabTops, tmpBox, localSize, worldScale);
      if (!role) return;

      if (role === 'door') {
        if (!obj.userData._bsOrigDoorMat) obj.userData._bsOrigDoorMat = obj.material;
        obj.material = doorMat || obj.userData._bsOrigDoorMat;
        doorCount++;
      } else if (role === 'window-frame') {
        if (!obj.userData._bsOrigFrameMat) obj.userData._bsOrigFrameMat = obj.material;
        obj.material = frameMat || obj.userData._bsOrigFrameMat;
        frameCount++;
      }
    });

    // Fallback pass: if strict slab-seated pass found 0 doors on a custom house template, catch warm-wood vertical door panels
    if (doorCount === 0) {
      const wallHt = dims.wallHt || 3.32;
      rootTarget.traverse(obj => {
        if (!obj || !obj.isMesh || !obj.geometry || !obj.material) return;
        const ctx = getMeshContext(obj, rootTarget);
        if (ctx.isRoof || ctx.inAIOverlay) return;
        const origMat = obj.userData?._bsOrigDoorMat || obj.material;
        if (isProtectedSpecialMaterial(origMat) || !isWarmWoodTone(origMat)) return;
        const uDims = getUnrotatedWorldDims(obj, localSize, worldScale);
        if (!uDims) return;
        if (uDims.sy >= 1.55 && uDims.sy <= wallHt - 0.10 && uDims.horizMax >= 0.45 && uDims.horizMax <= 3.2 && uDims.horizMin <= 0.55) {
          if (!obj.userData._bsOrigDoorMat) obj.userData._bsOrigDoorMat = obj.material;
          obj.material = doorMat || obj.userData._bsOrigDoorMat;
          doorCount++;
        }
      });
    }

    if (State.config.aiExteriorDNA) {
      State.config.aiExteriorDNA.doorFinish = { ...State.config.aiDoorFinish };
      State.config.aiExteriorDNA.windowFrameFinish = { ...State.config.aiWindowFrameFinish };
    }

    bindCanvasDoorPicker();
    updateDoorBadge(doorCount);

    if (typeof renderer !== 'undefined' && renderer && typeof scene !== 'undefined' && scene && typeof camera !== 'undefined' && camera) {
      try { renderer.render(scene, camera); } catch (_e) {}
    }

    return { doors: doorCount, frames: frameCount };
  };

  function applyGuaranteed() {
    const res = AI.applyDoorAndWindowFrameFinishes();
    setTimeout(() => AI.applyDoorAndWindowFrameFinishes(), 85);
    return res;
  }

  // 3D Pick Door Eyedropper (passes right through transparent glass & AI overlays to hit the door behind)
  function togglePickDoorMode(forceOff) {
    bindCanvasDoorPicker();
    pickDoorMode = forceOff ? false : !pickDoorMode;
    const btn = document.getElementById('btn-ai-pick-door-3d');
    if (btn) {
      btn.style.background = pickDoorMode ? '#0284c7' : '#f1f5f9';
      btn.style.color = pickDoorMode ? '#ffffff' : '#0369a1';
      btn.innerHTML = pickDoorMode
        ? '<i class="fa-solid fa-crosshairs fa-beat"></i> Click Door in 3D...'
        : '<i class="fa-solid fa-eye-dropper"></i> Pick Door';
    }
    if (typeof renderer !== 'undefined' && renderer && renderer.domElement) {
      renderer.domElement.style.cursor = pickDoorMode ? 'crosshair' : '';
    }
    if (pickDoorMode && typeof showSnapshotToast === 'function') {
      showSnapshotToast('Click directly on any door in 3D to link it & all matching doors.');
    }
  }

  function onCanvasPointerDown(e) {
    if (!pickDoorMode) return;
    if (typeof renderer === 'undefined' || !renderer || typeof camera === 'undefined' || !camera || typeof houseRoot === 'undefined' || !houseRoot) {
      togglePickDoorMode(true);
      return;
    }

    const rect = renderer.domElement.getBoundingClientRect();
    const mouse = new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(mouse, camera);

    const hits = raycaster.intersectObjects(houseRoot.children, true);
    const hit = hits.find(h => {
      if (!h.object || !h.object.isMesh) return false;
      const ctx = getMeshContext(h.object, houseRoot);
      if (ctx.inAIOverlay || ctx.isRoof) return false;
      return !isProtectedSpecialMaterial(h.object.userData?._bsOrigDoorMat || h.object.material);
    });

    if (hit && hit.object) {
      const obj = hit.object;
      obj.userData._bsPickedDoor = true;

      const localSize = new THREE.Vector3();
      const worldScale = new THREE.Vector3();
      const uDims = getUnrotatedWorldDims(obj, localSize, worldScale);
      const origMat = getPrimaryMat(obj.userData?._bsOrigDoorMat || obj.material);
      const origHex = origMat && origMat.color ? origMat.color.getHexString().toLowerCase() : null;

      if (obj.name) learnedDoorSigs.names.add(String(obj.name).toLowerCase());
      if (origHex) learnedDoorSigs.origHexes.add(origHex);
      if (uDims) {
        learnedDoorSigs.sizes.push({
          sy: uDims.sy,
          horizMax: uDims.horizMax,
          horizMin: uDims.horizMin,
          hex: origHex
        });
      }

      if (!State.config.aiDoorFinish || State.config.aiDoorFinish.preset === 'default') {
        State.config.aiDoorFinish = { preset: 'burmese-teak', hex: '#8B4F24' };
      }

      const res = applyGuaranteed();
      syncDoorAndFrameUI();
      if (typeof showSnapshotToast === 'function') {
        showSnapshotToast(`Linked & updated ${res.doors} door panel(s) across your building!`);
      }
    }
    togglePickDoorMode(true);
  }

  function bindCanvasDoorPicker() {
    if (typeof renderer !== 'undefined' && renderer && renderer.domElement && !renderer.domElement.dataset.bsCleanDoorPickBound) {
      renderer.domElement.dataset.bsCleanDoorPickBound = 'true';
      renderer.domElement.addEventListener('pointerdown', onCanvasPointerDown, true);
    }
  }

  function syncDoorAndFrameUI() {
    const dCfg = State.config.aiDoorFinish || { preset: 'default', hex: '#8B4F24' };
    const fCfg = State.config.aiWindowFrameFinish || { preset: 'default', hex: '#1E242B' };

    const dSel = document.getElementById('ai-dna-door-select');
    const dPick = document.getElementById('ai-dna-door-picker');
    const dHex = document.getElementById('ai-dna-door-hex');
    const dSpec = DOOR_PRESETS[dCfg.preset] || DOOR_PRESETS.default;
    const dActiveHex = dCfg.preset === 'custom' ? cleanHex(dCfg.hex, '#7C4A27') : (dSpec.hex || '#8B4F24');

    if (dSel && dSel.value !== dCfg.preset) dSel.value = dCfg.preset;
    if (dPick) dPick.value = dActiveHex;
    if (dHex) dHex.textContent = dCfg.preset === 'default' ? 'Default' : dActiveHex;

    const fSel = document.getElementById('ai-dna-frame-select');
    const fPick = document.getElementById('ai-dna-frame-picker');
    const fHex = document.getElementById('ai-dna-frame-hex');
    const fSpec = FRAME_PRESETS[fCfg.preset] || FRAME_PRESETS.default;
    const fActiveHex = fCfg.preset === 'custom' ? cleanHex(fCfg.hex, '#1E242B') : (fSpec.hex || '#1E242B');

    if (fSel && fSel.value !== fCfg.preset) fSel.value = fCfg.preset;
    if (fPick) fPick.value = fActiveHex;
    if (fHex) fHex.textContent = fCfg.preset === 'default' ? 'Default' : fActiveHex;
  }

  function mountDoorAndWindowFrameUI() {
    const box = document.getElementById('ai-live-dna-controls-box');
    if (!box || document.getElementById('ai-door-window-controls')) return;

    const wrap = document.createElement('div');
    wrap.id = 'ai-door-window-controls';
    wrap.style.cssText = 'margin-top:10px;padding-top:9px;border-top:1px dashed #cbd5e1;';

    wrap.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;">
        <span style="font-size:10.5px;font-weight:800;color:#0f172a;">
          <i class="fa-solid fa-door-closed" style="color:#0284c7;"></i> DOOR & WINDOW FRAMES
        </span>
        <span style="font-size:9px;font-weight:700;color:#64748b;">Independent</span>
      </div>

      <div style="margin-bottom:8px;">
        <div style="display:flex;justify-content:space-between;font-size:10px;font-weight:700;color:#334155;margin-bottom:3px;">
          <span>Door Finish (All Doors)</span>
          <span id="ai-dna-door-hex" style="color:#0284c7;font-weight:800;">Default</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <select id="ai-dna-door-select" style="flex:1;min-width:0;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;padding:5.5px 7px;font-size:10.5px;font-weight:700;cursor:pointer;outline:none;">
            ${Object.entries(DOOR_PRESETS).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('')}
          </select>
          <input id="ai-dna-door-picker" type="color" value="#8B4F24" title="Pick custom Door color"
            style="width:28px;height:28px;border:1px solid #cbd5e1;border-radius:6px;background:#ffffff;padding:1px;cursor:pointer;flex-shrink:0;" />
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:4px;">
          <span id="ai-dna-door-count-badge" style="font-size:9px;font-weight:800;padding:2px 7px;border-radius:999px;background:#f1f5f9;color:#475569;">Ready</span>
          <button type="button" id="btn-ai-pick-door-3d" title="Click any door in 3D if a custom template door was missed"
            style="background:#f1f5f9;color:#0369a1;border:1px solid #bae6fd;border-radius:6px;padding:2.5px 7px;font-size:9.5px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:4px;">
            <i class="fa-solid fa-eye-dropper"></i> Pick Door
          </button>
        </div>
      </div>

      <div>
        <div style="display:flex;justify-content:space-between;font-size:10px;font-weight:700;color:#334155;margin-bottom:3px;">
          <span>Window Frame Color</span>
          <span id="ai-dna-frame-hex" style="color:#0284c7;font-weight:800;">Default</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <select id="ai-dna-frame-select" style="flex:1;min-width:0;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;padding:5.5px 7px;font-size:10.5px;font-weight:700;cursor:pointer;outline:none;">
            ${Object.entries(FRAME_PRESETS).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('')}
          </select>
          <input id="ai-dna-frame-picker" type="color" value="#1E242B" title="Pick custom Window Frame color"
            style="width:28px;height:28px;border:1px solid #cbd5e1;border-radius:6px;background:#ffffff;padding:1px;cursor:pointer;flex-shrink:0;" />
        </div>
      </div>
    `;

    const smartColorEl = document.getElementById('ai-smart-color-studio');
    const jsonIoEl = document.getElementById('ai-dna-json-io-wrap');
    if (smartColorEl && smartColorEl.parentElement === box) {
      box.insertBefore(wrap, smartColorEl);
    } else if (jsonIoEl && jsonIoEl.parentElement === box) {
      box.insertBefore(wrap, jsonIoEl);
    } else {
      box.appendChild(wrap);
    }

    let pickerUndoLock = null;
    function debouncedUndo() {
      if (pickerUndoLock) return;
      if (typeof AI.pushUndo === 'function') AI.pushUndo();
      pickerUndoLock = setTimeout(() => { pickerUndoLock = null; }, 750);
    }

    document.getElementById('ai-dna-door-select')?.addEventListener('change', (e) => {
      if (typeof AI.pushUndo === 'function') AI.pushUndo();
      const key = e.currentTarget.value;
      const spec = DOOR_PRESETS[key] || DOOR_PRESETS.default;
      State.config.aiDoorFinish = {
        preset: key,
        hex: key === 'custom' ? (State.config.aiDoorFinish?.hex || '#7C4A27') : (spec.hex || '#8B4F24')
      };
      AI.compareOriginal = false;
      const res = applyGuaranteed();
      syncDoorAndFrameUI();
      if (typeof showSnapshotToast === 'function') {
        showSnapshotToast(`Applied "${spec.label}" to ${res.doors} door(s).`);
      }
    });

    document.getElementById('ai-dna-door-picker')?.addEventListener('input', (e) => {
      debouncedUndo();
      State.config.aiDoorFinish = {
        preset: 'custom',
        hex: cleanHex(e.currentTarget.value, '#7C4A27')
      };
      AI.compareOriginal = false;
      applyGuaranteed();
      syncDoorAndFrameUI();
    });

    document.getElementById('btn-ai-pick-door-3d')?.addEventListener('click', () => togglePickDoorMode(false));

    document.getElementById('ai-dna-frame-select')?.addEventListener('change', (e) => {
      if (typeof AI.pushUndo === 'function') AI.pushUndo();
      const key = e.currentTarget.value;
      const spec = FRAME_PRESETS[key] || FRAME_PRESETS.default;
      State.config.aiWindowFrameFinish = {
        preset: key,
        hex: key === 'custom' ? (State.config.aiWindowFrameFinish?.hex || '#1E242B') : (spec.hex || '#1E242B')
      };
      AI.compareOriginal = false;
      applyGuaranteed();
      syncDoorAndFrameUI();
      if (typeof showSnapshotToast === 'function') {
        showSnapshotToast(`Window frame set to "${spec.label}".`);
      }
    });

    document.getElementById('ai-dna-frame-picker')?.addEventListener('input', (e) => {
      debouncedUndo();
      State.config.aiWindowFrameFinish = {
        preset: 'custom',
        hex: cleanHex(e.currentTarget.value, '#1E242B')
      };
      AI.compareOriginal = false;
      applyGuaranteed();
      syncDoorAndFrameUI();
    });

    syncDoorAndFrameUI();
    if (State.houseIsGenerated) applyGuaranteed();
  }

  // Keep ALL doors & frames permanently synced after EVERY building/facade/roof/color change
  const prevReapply = AI.onReapply3D;
  AI.onReapply3D = function (extId) {
    if (typeof prevReapply === 'function') prevReapply(extId);
    if (State.config.aiExteriorDNA) {
      if (State.config.aiExteriorDNA.doorFinish && State.config.aiExteriorDNA.doorFinish.preset) {
        State.config.aiDoorFinish = { ...State.config.aiExteriorDNA.doorFinish };
      }
      if (State.config.aiExteriorDNA.windowFrameFinish && State.config.aiExteriorDNA.windowFrameFinish.preset) {
        State.config.aiWindowFrameFinish = { ...State.config.aiExteriorDNA.windowFrameFinish };
      }
    }
    applyGuaranteed();
    syncDoorAndFrameUI();
  };

  const prevSmartColor = AI.applySmartColorSpecTo3D;
  if (typeof prevSmartColor === 'function') {
    AI.applySmartColorSpecTo3D = function (spec) {
      const ok = prevSmartColor(spec);
      applyGuaranteed();
      return ok;
    };
  }

  const prevSculptDNA = AI.sculptExteriorDNA;
  if (typeof prevSculptDNA === 'function') {
    AI.sculptExteriorDNA = function (dna) {
      prevSculptDNA(dna);
      applyGuaranteed();
    };
  }

  const prevBuildRoof = AI.buildConnectedRoof;
  if (typeof prevBuildRoof === 'function') {
    AI.buildConnectedRoof = function () {
      prevBuildRoof();
      applyGuaranteed();
    };
  }

  const prevConstruct = window.constructSeamlessHouse;
  if (typeof prevConstruct === 'function') {
    window.constructSeamlessHouse = function (index) {
      prevConstruct(index);
      if (State.houseIsGenerated) applyGuaranteed();
    };
  }

  const prevPushUndo = AI.pushUndo;
  if (typeof prevPushUndo === 'function') {
    AI.pushUndo = function () {
      prevPushUndo();
      const top = AI.history && AI.history[AI.history.length - 1];
      if (top) {
        top.aiDoorFinish = { ...State.config.aiDoorFinish };
        top.aiWindowFrameFinish = { ...State.config.aiWindowFrameFinish };
      }
    };
  }

  const prevOnUndo = AI.onUndo;
  if (typeof prevOnUndo === 'function') {
    AI.onUndo = function () {
      const nextTop = AI.history && AI.history.length > 0 ? AI.history[AI.history.length - 1] : null;
      if (nextTop) {
        State.config.aiDoorFinish = nextTop.aiDoorFinish ? { ...nextTop.aiDoorFinish } : { preset: 'default', hex: '#8B4F24' };
        State.config.aiWindowFrameFinish = nextTop.aiWindowFrameFinish ? { ...nextTop.aiWindowFrameFinish } : { preset: 'default', hex: '#1E242B' };
      }
      prevOnUndo();
      applyGuaranteed();
      syncDoorAndFrameUI();
    };
  }

  const prevOnReset = AI.onReset;
  if (typeof prevOnReset === 'function') {
    AI.onReset = function () {
      State.config.aiDoorFinish = { preset: 'default', hex: '#8B4F24' };
      State.config.aiWindowFrameFinish = { preset: 'default', hex: '#1E242B' };
      prevOnReset();
      applyGuaranteed();
      syncDoorAndFrameUI();
    };
  }

  const prevCompare = AI.onCompareToggle;
  if (typeof prevCompare === 'function') {
    AI.onCompareToggle = function () {
      prevCompare();
      applyGuaranteed();
    };
  }

  document.addEventListener('click', (e) => {
    const noSaveBtn = e.target && e.target.closest ? e.target.closest('#bs-btn-nosave-and-refresh') : null;
    if (noSaveBtn) {
      State.config.aiDoorFinish = { preset: 'default', hex: '#8B4F24' };
      State.config.aiWindowFrameFinish = { preset: 'default', hex: '#1E242B' };
      setTimeout(() => { syncDoorAndFrameUI(); applyGuaranteed(); }, 80);
    }
  });

  const prevSync = AI.onSyncCustomizerUI;
  AI.onSyncCustomizerUI = function () {
    if (typeof prevSync === 'function') prevSync();
    syncDoorAndFrameUI();
  };

  const bootCleanDoorEngine = () => {
    mountDoorAndWindowFrameUI();
    setTimeout(mountDoorAndWindowFrameUI, 1150);
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootCleanDoorEngine);
  } else {
    bootCleanDoorEngine();
  }
})();
// ==========================================================================
// 18R. 6 SIGNATURE ARCHITECTURAL EXTERIORS (ADAPTED FROM REFERENCE SHEET)
// Designs: 01 Modern Minimal, 02 Contemporary Luxury, 03 Modern Industrial,
//          04 Neo Classical, 05 Modern Tropical, 06 Futuristic
// Paste directly at the bottom of app.js (below Section 18Q) — zero deletions
// ==========================================================================
(function initAIStudioSignatureArchitecturePack() {
  if (window._aiStudioSignaturePackReady) return;
  if (!window.BuildSphereAI) {
    console.warn('BuildSphereAI (Sections 18A–18Q) must be loaded before Section 18R.');
    return;
  }
  window._aiStudioSignaturePackReady = true;

  const AI = window.BuildSphereAI;

  const SIGNATURE_STYLES = [
    {
      id: 'sig-modern-minimal',
      code: '01',
      name: 'Modern Minimal',
      tag: 'Minimalist White + Wood',
      palette: ['#F8FAFC', '#B8743B', '#262C34'],
      summary: 'Crisp white slabs, charcoal fascia bands, warm vertical wood cladding, glass balustrades, rooftop wood-slat pergola & side car porch.',
      keywords: ['minimal', 'modern minimal', 'white', 'clean', 'pergola', 'wood accent'],
      hasCoreTower: false,
      rooftop: 'minimal-pergola'
    },
    {
      id: 'sig-contemporary-luxury',
      code: '02',
      name: 'Contemporary Luxury',
      tag: 'Marble Stone + Core Tower',
      palette: ['#DDD9D2', '#8B562E', '#242930'],
      summary: 'Textured stone cladding, dark vertical wood panels, black steel sunshades, planted glass balconies, lift/stair core & rooftop lounge.',
      keywords: ['luxury', 'contemporary', 'marble', 'stone', 'lift core', 'lounge'],
      hasCoreTower: true,
      rooftop: 'luxury-lounge'
    },
    {
      id: 'sig-modern-industrial',
      code: '03',
      name: 'Modern Industrial',
      tag: 'Concrete + Exposed Brick',
      palette: ['#93989E', '#A15132', '#1F242B'],
      summary: 'Board-formed concrete finish, exposed brick accents, black metal spindle railings, corner windows, dark steel pergola & lift core.',
      keywords: ['industrial', 'brick', 'concrete', 'metal railing', 'loft', 'steel'],
      hasCoreTower: true,
      rooftop: 'industrial-pergola'
    },
    {
      id: 'sig-neo-classical',
      code: '04',
      name: 'Neo Classical',
      tag: 'Arches + Pilasters + Cornice',
      palette: ['#F5F1E6', '#D8CEBC', '#22262C'],
      summary: 'Warm ivory facade, arched windows with keystones, fluted pilaster columns, ornate stepped cornice, wrought-iron railings & terrace pavilion.',
      keywords: ['neo classical', 'neoclassical', 'classical', 'arch', 'pilaster', 'cornice', 'royal', 'palace'],
      hasCoreTower: false,
      rooftop: 'classical-pavilion'
    },
    {
      id: 'sig-modern-tropical',
      code: '05',
      name: 'Modern Tropical',
      tag: 'Wood Slat Screen + Lush Green',
      palette: ['#BDB9B0', '#8F582C', '#2B3138'],
      summary: 'Natural stone piers, deep cantilevered wood-soffit overhangs, full-height vertical timber slat screen, cascading vines & green-wall roof lounge.',
      keywords: ['tropical', 'slat', 'green wall', 'vines', 'resort', 'nature', 'overhang'],
      hasCoreTower: false,
      rooftop: 'tropical-green-lounge'
    },
    {
      id: 'sig-futuristic',
      code: '06',
      name: 'Futuristic',
      tag: 'Curved Ribbon + LED Strips',
      palette: ['#F5F8FB', '#38BDF8', '#232933'],
      summary: 'Sweeping rounded-corner white ribbon shell, glowing LED strip accents, curved corner glazing, floating glass balconies & curved rooftop canopy.',
      keywords: ['futuristic', 'curved', 'ribbon', 'led strip', 'sci-fi', 'aero', 'smooth'],
      hasCoreTower: true,
      rooftop: 'futuristic-canopy'
    }
  ];

  AI.signatureStyles = SIGNATURE_STYLES;

  // Register into AI.catalog so chat prompts also recognize these 6 styles
  if (Array.isArray(AI.catalog)) {
    SIGNATURE_STYLES.forEach(st => {
      if (!AI.catalog.some(c => c.id === st.id)) {
        AI.catalog.push({
          id: st.id,
          name: `Design ${st.code} – ${st.name}`,
          tag: st.tag,
          palette: st.palette,
          wallFinish: 'pure-white',
          accentFinish: 'burmese-teak',
          terraceFeature: 'pergola-lounge',
          summary: st.summary,
          keywords: st.keywords
        });
      }
    });
  }

  // ========================================================================
  // PROCEDURAL ARCHITECTURAL TEXTURES (STONE, BRICK, CONCRETE, WOOD SLATS)
  // ========================================================================
  const texCache = {};

  function getProceduralTexture(kind) {
    if (texCache[kind]) return texCache[kind];
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    if (kind === 'marble-stone') {
      ctx.fillStyle = '#DDD9D1';
      ctx.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 42; i++) {
        ctx.strokeStyle = i % 2 === 0 ? 'rgba(130,126,118,0.18)' : 'rgba(255,255,255,0.28)';
        ctx.lineWidth = 1 + (i % 3);
        ctx.beginPath();
        const sy = (i * 19) % 256;
        ctx.moveTo(0, sy);
        ctx.bezierCurveTo(85, sy + 18, 170, sy - 16, 256, sy + 10);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(90,88,84,0.28)';
      ctx.lineWidth = 2;
      for (let y = 0; y <= 256; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke(); }
      for (let x = 0; x <= 256; x += 128) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 256); ctx.stroke(); }
    } else if (kind === 'natural-stone') {
      ctx.fillStyle = '#B8B4AB';
      ctx.fillRect(0, 0, 256, 256);
      const shades = ['#C5C1B8', '#ABA79E', '#9C988F', '#CECAC2', '#B3AFA6'];
      let row = 0;
      for (let y = 0; y < 256; y += 32) {
        const offset = (row % 2) * 32;
        for (let x = -32; x < 256; x += 64) {
          ctx.fillStyle = shades[(row * 3 + Math.abs(x)) % shades.length];
          ctx.fillRect(x + offset + 2, y + 2, 60, 28);
        }
        row++;
      }
    } else if (kind === 'exposed-brick') {
      ctx.fillStyle = '#5E5650';
      ctx.fillRect(0, 0, 256, 256);
      const bricks = ['#A45234', '#94472B', '#B55E3D', '#853F26', '#AC5838'];
      let row = 0;
      for (let y = 0; y < 256; y += 22) {
        const off = (row % 2) * 28;
        for (let x = -28; x < 256; x += 56) {
          ctx.fillStyle = bricks[(row * 5 + Math.abs(x)) % bricks.length];
          ctx.fillRect(x + off + 2, y + 2, 52, 18);
        }
        row++;
      }
    } else if (kind === 'raw-concrete') {
      ctx.fillStyle = '#979CA2';
      ctx.fillRect(0, 0, 256, 256);
      for (let y = 0; y < 256; y += 4) {
        const v = 145 + Math.round(Math.sin(y * 0.4) * 7 + Math.cos(y * 0.17) * 5);
        ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
        ctx.fillRect(0, y, 256, 4);
      }
      ctx.strokeStyle = 'rgba(45,52,60,0.34)';
      ctx.lineWidth = 2;
      ctx.strokeRect(1, 1, 254, 126);
      ctx.strokeRect(1, 129, 254, 126);
      ctx.fillStyle = 'rgba(45,52,60,0.45)';
      [32, 224].forEach(x => [32, 96, 160, 224].forEach(y => {
        ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
      }));
    } else if (kind === 'wood-slat') {
      ctx.fillStyle = '#3B2314';
      ctx.fillRect(0, 0, 256, 256);
      const tones = ['#B8743B', '#A86631', '#C48146', '#9D5D2B'];
      for (let x = 0; x < 256; x += 16) {
        ctx.fillStyle = tones[(x / 16) % tones.length];
        ctx.fillRect(x + 2, 0, 12, 256);
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 2);
    tex.needsUpdate = true;
    texCache[kind] = tex;
    return tex;
  }

  function makeMatsForSignature(styleId) {
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x22272f, roughness: 0.30, metalness: 0.62 });
    const darkSlate = new THREE.MeshStandardMaterial({ color: 0x2a3038, roughness: 0.42, metalness: 0.20 });
    const pureWhite = new THREE.MeshStandardMaterial({ color: 0xf7f9fb, roughness: 0.26, metalness: 0.04 });
    const warmIvory = new THREE.MeshStandardMaterial({ color: 0xf4efe4, roughness: 0.32, metalness: 0.04 });
    const classicTrim = new THREE.MeshStandardMaterial({ color: 0xe6decb, roughness: 0.34, metalness: 0.05 });
    const warmWood = new THREE.MeshStandardMaterial({ map: getProceduralTexture('wood-slat'), roughness: 0.44, metalness: 0.06 });
    const deepWood = new THREE.MeshStandardMaterial({ color: 0x7c4a26, roughness: 0.42, metalness: 0.08 });
    const marbleStone = new THREE.MeshStandardMaterial({ map: getProceduralTexture('marble-stone'), roughness: 0.34, metalness: 0.06 });
    const naturalStone = new THREE.MeshStandardMaterial({ map: getProceduralTexture('natural-stone'), roughness: 0.62, metalness: 0.04 });
    const exposedBrick = new THREE.MeshStandardMaterial({ map: getProceduralTexture('exposed-brick'), roughness: 0.72, metalness: 0.03 });
    const rawConcrete = new THREE.MeshStandardMaterial({ map: getProceduralTexture('raw-concrete'), roughness: 0.62, metalness: 0.05 });

    const glass = new THREE.MeshPhysicalMaterial({
      color: styleId === 'sig-futuristic' ? 0x7dd3fc : 0x93c5fd,
      metalness: 0.10,
      roughness: 0.05,
      transparent: true,
      opacity: 0.46,
      transmission: 0.72
    });
    const darkGlass = new THREE.MeshPhysicalMaterial({
      color: 0x1e293b,
      metalness: 0.18,
      roughness: 0.06,
      transparent: true,
      opacity: 0.72
    });
    const warmGlow = new THREE.MeshStandardMaterial({
      color: 0xfff5d6,
      emissive: 0xffc857,
      emissiveIntensity: 1.15,
      roughness: 0.2
    });
    const coolLed = new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      emissive: 0x7dd3fc,
      emissiveIntensity: 1.25,
      roughness: 0.15
    });
    const foliageA = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.80 });
    const foliageB = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.78 });
    const foliageDark = new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.82 });

    let baseWall = pureWhite;
    if (styleId === 'sig-contemporary-luxury') baseWall = marbleStone;
    else if (styleId === 'sig-modern-industrial') baseWall = rawConcrete;
    else if (styleId === 'sig-neo-classical') baseWall = warmIvory;
    else if (styleId === 'sig-modern-tropical') baseWall = naturalStone;

    return {
      baseWall, darkMetal, darkSlate, pureWhite, warmIvory, classicTrim,
      warmWood, deepWood, marbleStone, naturalStone, exposedBrick, rawConcrete,
      glass, darkGlass, warmGlow, coolLed, foliageA, foliageB, foliageDark
    };
  }

  function addPillar(group, x, z, topY, mat, w) {
    const baseY = 0.12;
    const h = Math.max(0.4, topY - baseY);
    const col = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), mat);
    col.position.set(x, baseY + h / 2, z);
    col.castShadow = true;
    group.add(col);
  }

  function addWallSconce(group, x, y, z, mats) {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.34, 0.12), mats.darkMetal);
    body.position.set(x, y, z);
    group.add(body);
    [-0.19, 0.19].forEach(dy => {
      const glow = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.06, 0.10), mats.warmGlow);
      glow.position.set(x, y + dy, z + 0.01);
      group.add(glow);
    });
  }

  function addPlanterStrip(group, x, y, z, lenX, boxMat, mats, addVines) {
    const box = new THREE.Mesh(new THREE.BoxGeometry(lenX, 0.44, 0.50), boxMat);
    box.position.set(x, y, z);
    box.castShadow = true;
    group.add(box);

    const count = Math.max(3, Math.floor(lenX / 0.65));
    for (let i = 0; i < count; i++) {
      const px = x - lenX * 0.42 + (count > 1 ? (i / (count - 1)) * (lenX * 0.84) : 0);
      const r = 0.24 + (i % 3) * 0.06;
      const bush = new THREE.Mesh(
        new THREE.DodecahedronGeometry(r, 0),
        i % 3 === 0 ? mats.foliageA : (i % 3 === 1 ? mats.foliageB : mats.foliageDark)
      );
      bush.position.set(px, y + 0.32 + (i % 2) * 0.06, z);
      group.add(bush);

      if (addVines && i % 2 === 0) {
        const vine = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.85, 0.12), mats.foliageA);
        vine.position.set(px, y - 0.18, z + 0.24);
        group.add(vine);
      }
    }
  }

  function addMetalBalustrade(group, width, yBase, zPos, mats, ornate) {
    const span = width * 0.90;
    const h = 1.02;
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(span, 0.06, 0.07), mats.darkMetal);
    topRail.position.set(0, yBase + h, zPos);
    group.add(topRail);

    const botRail = new THREE.Mesh(new THREE.BoxGeometry(span, 0.05, 0.06), mats.darkMetal);
    botRail.position.set(0, yBase + 0.08, zPos);
    group.add(botRail);

    const spindles = Math.max(14, Math.round(span / 0.45));
    for (let i = 0; i <= spindles; i++) {
      const sx = -span / 2 + (i / spindles) * span;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.035, h - 0.08, 0.035), mats.darkMetal);
      bar.position.set(sx, yBase + h / 2 + 0.02, zPos);
      group.add(bar);

      if (ornate && i % 3 === 1) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.018, 6, 12), mats.darkMetal);
        ring.position.set(sx, yBase + h * 0.56, zPos);
        group.add(ring);
      }
    }
  }

  function createRoundedRibbonFrame(outerW, outerH, thickness, radius, depthZ, mat) {
    const hw = outerW / 2;
    const hh = outerH / 2;
    const r = Math.min(radius, hw * 0.4, hh * 0.45);

    const shape = new THREE.Shape();
    shape.moveTo(-hw + r, -hh);
    shape.lineTo(hw - r, -hh);
    shape.absarc(hw - r, -hh + r, r, -Math.PI / 2, 0, false);
    shape.lineTo(hw, hh - r);
    shape.absarc(hw - r, hh - r, r, 0, Math.PI / 2, false);
    shape.lineTo(-hw + r, hh);
    shape.absarc(-hw + r, hh - r, r, Math.PI / 2, Math.PI, false);
    shape.lineTo(-hw, -hh + r);
    shape.absarc(-hw + r, -hh + r, r, Math.PI, Math.PI * 1.5, false);

    const ihw = hw - thickness;
    const ihh = hh - thickness;
    const ir = Math.max(0.12, r - thickness * 0.65);
    const hole = new THREE.Path();
    hole.moveTo(-ihw + ir, -ihh);
    hole.lineTo(ihw - ir, -ihh);
    hole.absarc(ihw - ir, -ihh + ir, ir, -Math.PI / 2, 0, false);
    hole.lineTo(ihw, ihh - ir);
    hole.absarc(ihw - ir, ihh - ir, ir, 0, Math.PI / 2, false);
    hole.lineTo(-ihw + ir, ihh);
    hole.absarc(-ihw + ir, ihh - ir, ir, Math.PI / 2, Math.PI, false);
    hole.lineTo(-ihw, -ihh + ir);
    hole.absarc(-ihw + ir, -ihh + ir, ir, Math.PI, Math.PI * 1.5, false);
    shape.holes.push(hole);

    const geom = new THREE.ExtrudeGeometry(shape, { depth: depthZ, bevelEnabled: false, curveSegments: 14 });
    geom.center();
    const mesh = new THREE.Mesh(geom, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  function addArchedWindowBay(group, cx, yBase, zPos, bayW, wallHt, mats) {
    const rectH = wallHt * 0.44;
    const archR = bayW * 0.42;

    const surroundL = new THREE.Mesh(new THREE.BoxGeometry(0.16, rectH + archR, 0.22), mats.classicTrim);
    surroundL.position.set(cx - archR - 0.06, yBase + (rectH + archR) / 2, zPos + 0.04);
    group.add(surroundL);

    const surroundR = new THREE.Mesh(new THREE.BoxGeometry(0.16, rectH + archR, 0.22), mats.classicTrim);
    surroundR.position.set(cx + archR + 0.06, yBase + (rectH + archR) / 2, zPos + 0.04);
    group.add(surroundR);

    const lowGlass = new THREE.Mesh(new THREE.BoxGeometry(archR * 2, rectH, 0.10), mats.darkGlass);
    lowGlass.position.set(cx, yBase + rectH / 2, zPos);
    group.add(lowGlass);

    const archGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(archR, archR, 0.10, 20, 1, false, 0, Math.PI),
      mats.darkGlass
    );
    archGlass.rotation.x = Math.PI / 2;
    archGlass.rotation.z = -Math.PI / 2;
    archGlass.position.set(cx, yBase + rectH, zPos);
    group.add(archGlass);

    const archTrim = new THREE.Mesh(new THREE.TorusGeometry(archR + 0.07, 0.10, 8, 22, Math.PI), mats.classicTrim);
    archTrim.position.set(cx, yBase + rectH, zPos + 0.07);
    group.add(archTrim);

    const keystone = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 0.26), mats.warmIvory);
    keystone.position.set(cx, yBase + rectH + archR + 0.08, zPos + 0.10);
    group.add(keystone);

    const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.06, rectH + archR, 0.12), mats.darkMetal);
    vBar.position.set(cx, yBase + (rectH + archR) / 2, zPos + 0.03);
    group.add(vBar);
    const hBar = new THREE.Mesh(new THREE.BoxGeometry(archR * 2, 0.06, 0.12), mats.darkMetal);
    hBar.position.set(cx, yBase + rectH, zPos + 0.03);
    group.add(hBar);
  }

  function addSharedCarPorchAndEntryLandscape(villa, styleId, mats, dims) {
    const oldSite = villa.getObjectByName('AI_Signature_Site_Addons');
    if (oldSite) villa.remove(oldSite);

    const siteGroup = new THREE.Group();
    siteGroup.name = 'AI_Signature_Site_Addons';

    const { width, depth, wallHt, slabT } = dims;
    const isClassical = styleId === 'sig-neo-classical';
    const isFuturistic = styleId === 'sig-futuristic';

    // 1. Left-Side Grounded Car Porch
    const porchW = 3.4;
    const porchD = Math.min(7.8, depth * 0.56);
    const porchH = wallHt + slabT - 0.12;
    const porchX = -width / 2 - porchW / 2 + 0.05;
    const porchZ = 0.6;

    const porchRoof = new THREE.Mesh(
      new THREE.BoxGeometry(porchW + 0.35, 0.26, porchD + 0.3),
      isClassical ? mats.warmIvory : (isFuturistic ? mats.pureWhite : mats.darkSlate)
    );
    porchRoof.position.set(porchX, porchH, porchZ);
    porchRoof.castShadow = true;
    siteGroup.add(porchRoof);

    const porchDeck = new THREE.Mesh(
      new THREE.BoxGeometry(porchW + 0.1, 0.22, porchD + 0.1),
      mats.darkSlate
    );
    porchDeck.position.set(porchX, 0.11, porchZ);
    siteGroup.add(porchDeck);

    [-porchD * 0.42, porchD * 0.42].forEach(pz => {
      const col = new THREE.Mesh(
        isClassical ? new THREE.CylinderGeometry(0.18, 0.20, porchH - 0.12, 14) : new THREE.BoxGeometry(0.28, porchH - 0.12, 0.28),
        isClassical ? mats.warmIvory : mats.darkSlate
      );
      col.position.set(-width / 2 - porchW + 0.24, (porchH + 0.12) / 2, porchZ + pz);
      col.castShadow = true;
      siteGroup.add(col);
    });

    // 2. Front Entrance Steps & Lit Landscaped Planter Boxes
    const frontZ = depth / 2 + 0.72;
    for (let s = 0; s < 3; s++) {
      const step = new THREE.Mesh(
        new THREE.BoxGeometry(3.2 + s * 0.28, 0.12, 0.42),
        isClassical || isFuturistic ? mats.pureWhite : mats.marbleStone
      );
      step.position.set(0, 0.30 - s * 0.10, frontZ + 0.12 + s * 0.36);
      siteGroup.add(step);
    }

    const planterSpan = Math.max(2.6, width * 0.30);
    [-width * 0.32, width * 0.32].forEach(px => {
      addPlanterStrip(siteGroup, px, 0.26, frontZ + 0.18, planterSpan, isClassical ? mats.warmIvory : mats.darkSlate, mats, false);
      [-planterSpan * 0.3, planterSpan * 0.3].forEach(lx => {
        const upLight = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.12), mats.warmGlow);
        upLight.position.set(px + lx, 0.50, frontZ + 0.42);
        siteGroup.add(upLight);
      });
    });

    // 3. Tall Right-Rear Lift / Staircase Overhead Core Tower (Designs 02, 03 & 06)
    const spec = SIGNATURE_STYLES.find(s => s.id === styleId);
    if (spec && spec.hasCoreTower) {
      const floorCount = villa.children.filter(c => c.userData && typeof c.userData.floorIndex === 'number').length || 2;
      const pitch = typeof ARCH_CONST !== 'undefined' && ARCH_CONST.FLOOR_PITCH ? ARCH_CONST.FLOOR_PITCH : 3.74;
      const coreH = floorCount * pitch + 3.25;
      const coreW = 2.8;
      const coreD = 3.2;

      const coreMesh = new THREE.Mesh(
        new THREE.BoxGeometry(coreW, coreH, coreD),
        styleId === 'sig-modern-industrial' ? mats.darkMetal : mats.darkSlate
      );
      coreMesh.position.set(width / 2 - coreW * 0.32, coreH / 2, -depth / 2 + coreD * 0.45);
      coreMesh.castShadow = true;
      siteGroup.add(coreMesh);

      const coreGlass = new THREE.Mesh(new THREE.BoxGeometry(0.55, coreH - 1.6, 0.10), mats.glass);
      coreGlass.position.set(width / 2 - coreW * 0.32, coreH / 2, -depth / 2 + coreD * 0.45 + coreD / 2 + 0.03);
      siteGroup.add(coreGlass);
    }

    villa.add(siteGroup);
  }

  function buildSignatureRooftop(roofGroup, styleId, mats, dims) {
    if (!roofGroup) return;
    const { width, depth } = dims;

    const oldAI = roofGroup.getObjectByName('AI_Roof_Overlay');
    if (oldAI) roofGroup.remove(oldAI);

    roofGroup.children.forEach(ch => {
      if (!ch) return;
      if (ch.isGroup) {
        ch.visible = false;
        ch.userData = ch.userData || {};
        ch.userData._aiHiddenBaseRoof = true;
        return;
      }
      if (ch.isMesh && ch.geometry) {
        const p = ch.geometry.parameters || {};
        const h = p.height || 0, w = p.width || 0, d = p.depth || 0;
        const y = ch.position ? ch.position.y : 0;
        const absX = Math.abs(ch.position ? ch.position.x : 0);
        const absZ = Math.abs(ch.position ? ch.position.z : 0);
        const isBaseSlab = (w >= width * 0.72 && d >= depth * 0.72 && h <= 0.6 && y <= 0.55);
        const isParapet = (y <= 1.25 && h <= 1.35 && ((absZ >= depth * 0.42 && w >= width * 0.65 && d <= 0.65) || (absX >= width * 0.42 && d >= depth * 0.65 && w <= 0.65)));
        if (!isBaseSlab && !isParapet) {
          ch.visible = false;
          ch.userData = ch.userData || {};
          ch.userData._aiHiddenBaseRoof = true;
        } else if (isParapet) {
          ch.material = mats.baseWall;
        }
      }
    });

    const roofExtra = new THREE.Group();
    roofExtra.name = 'AI_Roof_Overlay';

    if (styleId === 'sig-modern-minimal') {
      const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(width * 0.92, 1.0, 0.06), mats.glass);
      frontGlass.position.set(0, 0.72, depth / 2 - 0.16);
      roofExtra.add(frontGlass);

      const pW = width * 0.56, pD = depth * 0.52, pH = 2.65;
      [-pW / 2, pW / 2].forEach(px => [-pD / 2, pD / 2].forEach(pz => addPillar(roofExtra, px, pz, pH, mats.darkMetal, 0.22)));
      const frameF = new THREE.Mesh(new THREE.BoxGeometry(pW + 0.25, 0.22, 0.22), mats.darkMetal);
      frameF.position.set(0, pH, pD / 2); roofExtra.add(frameF);
      const frameB = new THREE.Mesh(new THREE.BoxGeometry(pW + 0.25, 0.22, 0.22), mats.darkMetal);
      frameB.position.set(0, pH, -pD / 2); roofExtra.add(frameB);
      for (let i = 0; i < 10; i++) {
        const lx = -pW / 2 + 0.35 + (i / 9) * (pW - 0.7);
        const slat = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, pD), mats.deepWood);
        slat.position.set(lx, pH + 0.04, 0);
        roofExtra.add(slat);
      }

    } else if (styleId === 'sig-contemporary-luxury') {
      const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(width * 0.75, 1.0, 0.06), mats.glass);
      frontGlass.position.set(-width * 0.08, 0.72, depth / 2 - 0.16);
      roofExtra.add(frontGlass);

      const pW = width * 0.62, pD = depth * 0.54, pH = 2.75, shiftX = -width * 0.08;
      [-pW / 2 + 0.2, pW / 2 - 0.2].forEach(dx => [-pD / 2 + 0.2, pD / 2 - 0.2].forEach(dz => addPillar(roofExtra, shiftX + dx, dz, pH, mats.darkMetal, 0.26)));
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(pW + 0.5, 0.28, pD + 0.5), mats.darkMetal);
      canopy.position.set(shiftX, pH + 0.05, 0); canopy.castShadow = true; roofExtra.add(canopy);
      const soffit = new THREE.Mesh(new THREE.BoxGeometry(pW + 0.1, 0.08, pD + 0.1), mats.deepWood);
      soffit.position.set(shiftX, pH - 0.12, 0); roofExtra.add(soffit);

    } else if (styleId === 'sig-modern-industrial') {
      addMetalBalustrade(roofExtra, width * 0.88, 0.20, depth / 2 - 0.16, mats, false);
      const pW = width * 0.58, pD = depth * 0.50, pH = 2.65, shiftX = -width * 0.08;
      [-pW / 2, pW / 2].forEach(dx => [-pD / 2, pD / 2].forEach(dz => addPillar(roofExtra, shiftX + dx, dz, pH, mats.darkMetal, 0.20)));
      [-pD / 2, pD / 2].forEach(dz => {
        const beam = new THREE.Mesh(new THREE.BoxGeometry(pW + 0.2, 0.20, 0.18), mats.darkMetal);
        beam.position.set(shiftX, pH, dz); roofExtra.add(beam);
      });
      for (let i = 0; i < 11; i++) {
        const lx = shiftX - pW / 2 + 0.25 + (i / 10) * (pW - 0.5);
        const slat = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, pD), mats.darkMetal);
        slat.position.set(lx, pH + 0.04, 0); roofExtra.add(slat);
      }

    } else if (styleId === 'sig-neo-classical') {
      addMetalBalustrade(roofExtra, width * 0.90, 0.20, depth / 2 - 0.18, mats, true);
      const pW = width * 0.52, pD = depth * 0.44, pH = 2.72;
      [-pW / 2 + 0.2, pW / 2 - 0.2].forEach(px => [-pD / 2 + 0.2, pD / 2 - 0.2].forEach(pz => {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.21, pH - 0.12, 16), mats.warmIvory);
        col.position.set(px, 0.12 + (pH - 0.12) / 2, pz); col.castShadow = true; roofExtra.add(col);
      }));
      const entablature = new THREE.Mesh(new THREE.BoxGeometry(pW + 0.65, 0.34, pD + 0.65), mats.warmIvory);
      entablature.position.set(0, pH + 0.08, 0); roofExtra.add(entablature);
      const crown = new THREE.Mesh(new THREE.BoxGeometry(pW + 0.92, 0.16, pD + 0.92), mats.classicTrim);
      crown.position.set(0, pH + 0.30, 0); roofExtra.add(crown);

    } else if (styleId === 'sig-modern-tropical') {
      const pW = width * 0.68, pD = depth * 0.54, pH = 2.70;
      [-pW / 2 + 0.25, pW / 2 - 0.25].forEach(px => [-pD / 2 + 0.25, pD / 2 - 0.25].forEach(pz => addPillar(roofExtra, px, pz, pH, mats.darkSlate, 0.24)));
      const roofTop = new THREE.Mesh(new THREE.BoxGeometry(pW + 0.9, 0.26, pD + 0.8), mats.pureWhite);
      roofTop.position.set(0, pH + 0.06, 0); roofTop.castShadow = true; roofExtra.add(roofTop);
      const woodSoffit = new THREE.Mesh(new THREE.BoxGeometry(pW + 0.7, 0.10, pD + 0.6), mats.deepWood);
      woodSoffit.position.set(0, pH - 0.10, 0); roofExtra.add(woodSoffit);
      addPlanterStrip(roofExtra, 0, 0.56, depth / 2 - 0.35, width * 0.84, mats.darkSlate, mats, true);

    } else if (styleId === 'sig-futuristic') {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(width * 0.82, 1.02, 0.07), mats.glass);
      rail.position.set(-width * 0.05, 0.72, depth / 2 - 0.18);
      roofExtra.add(rail);

      const canopyH = 2.78;
      const curveHood = createRoundedRibbonFrame(width * 0.78, canopyH, 0.36, 0.95, depth * 0.56, mats.pureWhite);
      curveHood.position.set(-width * 0.04, canopyH / 2 + 0.12, -0.2);
      roofExtra.add(curveHood);

      const ledUnder = new THREE.Mesh(new THREE.BoxGeometry(width * 0.62, 0.07, 0.10), mats.coolLed);
      ledUnder.position.set(-width * 0.04, canopyH - 0.24, depth * 0.26);
      roofExtra.add(ledUnder);
    }

    roofGroup.add(roofExtra);
  }

  AI.sculptSignatureStyle = function (styleId) {
    const villa = AI.getActiveVilla ? AI.getActiveVilla() : (houseRoot && houseRoot.children[0]);
    if (!villa) return;

    const oldSite = villa.getObjectByName('AI_Signature_Site_Addons');
    if (AI.compareOriginal) {
      if (oldSite) villa.remove(oldSite);
      return;
    }

    const floorGroups = villa.children.filter(c => c.userData && typeof c.userData.floorIndex === 'number');
    const roofGroup = villa.children.find(c => c.userData && c.userData.isRoof);
    if (floorGroups.length === 0) return;

    const dims = AI.measureActiveVilla ? AI.measureActiveVilla(villa) : {
      width: 16.4, depth: 14.2, wallHt: 3.32, slabT: 0.28, wallMidY: 1.94
    };
    const { width, depth, wallHt, slabT, wallMidY } = dims;
    const mats = makeMatsForSignature(styleId);

    floorGroups.forEach(fg => {
      const fIdx = fg.userData.floorIndex;
      const shell = fg.getObjectByName(`Exterior_Shell_F${fIdx}`);
      if (!shell) return;

      ['AI_Front_Overlay', 'AI_Side_Overlay', 'AI_Extras_Overlay'].forEach(gName => {
        const old = shell.getObjectByName(gName);
        if (old) shell.remove(old);
      });

      shell.children.forEach(ch => {
        if (ch.isMesh && ch.geometry && ch.geometry.type === 'BoxGeometry') {
          const p = ch.geometry.parameters;
          if (p && Math.abs(p.height - wallHt) < 0.16 && (p.width >= width - 0.8 || p.depth >= depth - 0.8)) {
            ch.material = mats.baseWall;
          }
        }
      });

      const frontOverlay = new THREE.Group();
      frontOverlay.name = 'AI_Front_Overlay';
      const sideOverlay = new THREE.Group();
      sideOverlay.name = 'AI_Side_Overlay';

      const balZ = depth / 2 + (fIdx > 0 ? 1.80 : 0.28);
      const isTopFloor = fIdx === floorGroups.length - 1;

      if (styleId === 'sig-modern-minimal') {
        const fascia = new THREE.Mesh(new THREE.BoxGeometry(width + 0.9, 0.24, depth + 0.9), mats.darkSlate);
        fascia.position.set(0, slabT + wallHt - 0.06, 0.25);
        sideOverlay.add(fascia);

        const whiteCap = new THREE.Mesh(new THREE.BoxGeometry(width + 1.0, 0.14, depth + 1.0), mats.pureWhite);
        whiteCap.position.set(0, slabT + wallHt + 0.10, 0.25);
        sideOverlay.add(whiteCap);

        if (fIdx > 0) {
          const woodBand = new THREE.Mesh(new THREE.BoxGeometry(2.1, wallHt - 0.22, 0.24), mats.warmWood);
          woodBand.position.set(-width * 0.12, wallMidY, depth / 2 + 0.24);
          woodBand.castShadow = true;
          frontOverlay.add(woodBand);

          const rail = new THREE.Mesh(new THREE.BoxGeometry(width * 0.92, 0.98, 0.06), mats.glass);
          rail.position.set(0, slabT + 0.54, balZ);
          frontOverlay.add(rail);
          const cap = new THREE.Mesh(new THREE.BoxGeometry(width * 0.93, 0.05, 0.08), mats.darkMetal);
          cap.position.set(0, slabT + 1.05, balZ);
          frontOverlay.add(cap);
        }
        [-width * 0.44, width * 0.44].forEach(sx => addWallSconce(frontOverlay, sx, wallMidY + 0.2, depth / 2 + 0.26, mats));

      } else if (styleId === 'sig-contemporary-luxury') {
        const band = new THREE.Mesh(new THREE.BoxGeometry(width + 1.15, 0.28, depth + 1.1), mats.darkMetal);
        band.position.set(0, slabT + wallHt - 0.06, 0.30);
        sideOverlay.add(band);

        [-width * 0.44, width * 0.44].forEach(px => {
          const pier = new THREE.Mesh(new THREE.BoxGeometry(1.45, wallHt, 0.34), mats.marbleStone);
          pier.position.set(px, wallMidY, depth / 2 + 0.22);
          frontOverlay.add(pier);
          addWallSconce(frontOverlay, px, wallMidY + 0.15, depth / 2 + 0.42, mats);
        });

        const woodPanel = new THREE.Mesh(new THREE.BoxGeometry(2.2, wallHt - 0.18, 0.26), mats.warmWood);
        woodPanel.position.set(-width * 0.26, wallMidY, depth / 2 + 0.24);
        frontOverlay.add(woodPanel);

        if (fIdx > 0) {
          const rail = new THREE.Mesh(new THREE.BoxGeometry(width * 0.90, 0.98, 0.06), mats.glass);
          rail.position.set(0, slabT + 0.54, balZ);
          frontOverlay.add(rail);
          addPlanterStrip(frontOverlay, width * 0.12, slabT + 0.28, balZ - 0.28, width * 0.34, mats.darkSlate, mats, false);
        }

      } else if (styleId === 'sig-modern-industrial') {
        const steelBand = new THREE.Mesh(new THREE.BoxGeometry(width + 0.95, 0.28, depth + 0.95), mats.darkMetal);
        steelBand.position.set(0, slabT + wallHt - 0.06, 0.26);
        sideOverlay.add(steelBand);

        const brickBay = new THREE.Mesh(new THREE.BoxGeometry(width * 0.24, wallHt - 0.24, 0.24), mats.exposedBrick);
        brickBay.position.set(-width * 0.26, wallMidY, depth / 2 + 0.22);
        frontOverlay.add(brickBay);

        [-width * 0.45, width * 0.45].forEach(px => {
          const concPier = new THREE.Mesh(new THREE.BoxGeometry(1.25, wallHt, 0.34), mats.rawConcrete);
          concPier.position.set(px, wallMidY, depth / 2 + 0.22);
          frontOverlay.add(concPier);
          addWallSconce(frontOverlay, px, wallMidY + 0.15, depth / 2 + 0.42, mats);
        });

        if (fIdx > 0) {
          addMetalBalustrade(frontOverlay, width, slabT + 0.02, balZ, mats, false);
        }

      } else if (styleId === 'sig-neo-classical') {
        const belt = new THREE.Mesh(new THREE.BoxGeometry(width + 0.85, 0.26, depth + 0.85), mats.classicTrim);
        belt.position.set(0, slabT + wallHt - 0.04, 0.20);
        sideOverlay.add(belt);

        if (isTopFloor) {
          const cornice1 = new THREE.Mesh(new THREE.BoxGeometry(width + 1.35, 0.24, depth + 1.35), mats.warmIvory);
          cornice1.position.set(0, slabT + wallHt + 0.18, 0.28);
          sideOverlay.add(cornice1);
          const cornice2 = new THREE.Mesh(new THREE.BoxGeometry(width + 1.65, 0.16, depth + 1.65), mats.classicTrim);
          cornice2.position.set(0, slabT + wallHt + 0.36, 0.32);
          sideOverlay.add(cornice2);
        }

        const pilasterXs = [-width * 0.45, -width * 0.16, width * 0.16, width * 0.45];
        pilasterXs.forEach(px => {
          const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.46, wallHt - 0.12, 0.36), mats.warmIvory);
          shaft.position.set(px, wallMidY, depth / 2 + 0.22);
          shaft.castShadow = true;
          frontOverlay.add(shaft);

          const capital = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.26, 0.48), mats.classicTrim);
          capital.position.set(px, slabT + wallHt - 0.16, depth / 2 + 0.24);
          frontOverlay.add(capital);

          const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.28, 0.44), mats.classicTrim);
          plinth.position.set(px, slabT + 0.14, depth / 2 + 0.24);
          frontOverlay.add(plinth);

          addWallSconce(frontOverlay, px, wallMidY + 0.05, depth / 2 + 0.44, mats);
        });

        if (fIdx > 0) {
          [-width * 0.305, 0, width * 0.305].forEach(bx => {
            addArchedWindowBay(frontOverlay, bx, slabT + 0.55, depth / 2 + 0.20, width * 0.21, wallHt, mats);
          });
          addMetalBalustrade(frontOverlay, width, slabT + 0.02, balZ, mats, true);
        }

      } else if (styleId === 'sig-modern-tropical') {
        const deepSlab = new THREE.Mesh(new THREE.BoxGeometry(width + 1.65, 0.24, depth + 1.65), mats.darkSlate);
        deepSlab.position.set(0, slabT + wallHt - 0.04, 0.48);
        deepSlab.castShadow = true;
        sideOverlay.add(deepSlab);

        const woodSoffit = new THREE.Mesh(new THREE.BoxGeometry(width + 1.4, 0.08, depth + 1.4), mats.deepWood);
        woodSoffit.position.set(0, slabT + wallHt - 0.20, 0.48);
        sideOverlay.add(woodSoffit);

        const rightStone = new THREE.Mesh(new THREE.BoxGeometry(2.1, wallHt, 0.38), mats.naturalStone);
        rightStone.position.set(width * 0.42, wallMidY, depth / 2 + 0.24);
        frontOverlay.add(rightStone);
        addWallSconce(frontOverlay, width * 0.42, wallMidY + 0.15, depth / 2 + 0.46, mats);

        if (fIdx > 0) {
          for (let i = 0; i < 9; i++) {
            const sx = -width * 0.47 + i * 0.36;
            const slat = new THREE.Mesh(new THREE.BoxGeometry(0.11, wallHt - 0.08, 0.34), mats.deepWood);
            slat.position.set(sx, wallMidY, balZ - 0.12);
            slat.castShadow = true;
            frontOverlay.add(slat);
          }

          const rail = new THREE.Mesh(new THREE.BoxGeometry(width * 0.90, 0.98, 0.06), mats.glass);
          rail.position.set(0, slabT + 0.54, balZ);
          frontOverlay.add(rail);

          addPlanterStrip(frontOverlay, -width * 0.12, slabT + 0.26, balZ - 0.26, width * 0.46, mats.darkSlate, mats, true);
        }

      } else if (styleId === 'sig-futuristic') {
        const ribbonFrame = createRoundedRibbonFrame(width + 1.3, wallHt + 0.38, 0.36, 0.88, fIdx > 0 ? 2.15 : 0.72, mats.pureWhite);
        ribbonFrame.position.set(0, wallMidY + 0.04, depth / 2 + (fIdx > 0 ? 0.92 : 0.28));
        frontOverlay.add(ribbonFrame);

        const ledBand = new THREE.Mesh(new THREE.BoxGeometry(width - 0.6, 0.06, 0.08), mats.coolLed);
        ledBand.position.set(0, slabT + wallHt - 0.20, depth / 2 + (fIdx > 0 ? 1.82 : 0.55));
        frontOverlay.add(ledBand);

        const glassCurtain = new THREE.Mesh(new THREE.BoxGeometry(width - 0.5, wallHt - 0.34, 0.10), mats.glass);
        glassCurtain.position.set(0, wallMidY, depth / 2 + 0.22);
        frontOverlay.add(glassCurtain);

        if (fIdx > 0) {
          const floatRail = new THREE.Mesh(new THREE.BoxGeometry(width * 0.88, 0.98, 0.06), mats.glass);
          floatRail.position.set(0, slabT + 0.56, balZ);
          frontOverlay.add(floatRail);
        }
      }

      shell.add(frontOverlay);
      shell.add(sideOverlay);
    });

    addSharedCarPorchAndEntryLandscape(villa, styleId, mats, dims);
    buildSignatureRooftop(roofGroup, styleId, mats, dims);

    if (typeof AI.onSyncInspection === 'function') {
      AI.onSyncInspection(State.activeInspectionMode || 'exterior');
    }
  };

  function isSignatureStyleId(id) {
    return typeof id === 'string' && id.startsWith('sig-');
  }

  function cleanupSignatureSiteAddons() {
    const villa = AI.getActiveVilla ? AI.getActiveVilla() : (houseRoot && houseRoot.children[0]);
    if (!villa) return;
    const oldSite = villa.getObjectByName('AI_Signature_Site_Addons');
    if (oldSite) villa.remove(oldSite);
  }

  const prevReapply = AI.onReapply3D;
  AI.onReapply3D = function (extId) {
    const activeId = extId || State.config.aiExteriorId;
    if (isSignatureStyleId(activeId)) {
      AI.sculptSignatureStyle(activeId);
      if (typeof AI.applyDoorAndWindowFrameFinishes === 'function') {
        AI.applyDoorAndWindowFrameFinishes();
      }
      return;
    }
    cleanupSignatureSiteAddons();
    if (typeof prevReapply === 'function') prevReapply(extId);
  };

  const prevReset = AI.onReset;
  if (typeof prevReset === 'function') {
    AI.onReset = function () {
      cleanupSignatureSiteAddons();
      prevReset();
    };
  }

  function applySignatureStyleClick(style) {
    if (!style) return;
    if (typeof AI.pushUndo === 'function') AI.pushUndo();
    AI.compareOriginal = false;

    State.config.aiExteriorDNA = null;
    State.config.aiColorSpec = null;
    State.config.aiExteriorId = style.id;

    const labelEl = document.getElementById('label-house-model');
    if (labelEl) {
      labelEl.textContent = `Design ${style.code} – ${style.name} (${State.config.floors}F • ${State.config.bhk} BHK)`;
    }

    if (typeof AI.rebuild3D === 'function') {
      AI.rebuild3D();
    } else {
      AI.sculptSignatureStyle(style.id);
    }

    syncSignatureCardsUI();
    if (typeof showSnapshotToast === 'function') {
      showSnapshotToast(`Applied Design ${style.code} – ${style.name} (Floor-Locked ${State.config.floors}F)`);
    }
  }

  function syncSignatureCardsUI() {
    document.querySelectorAll('.ai-sig-arch-card').forEach(btn => {
      const active = btn.dataset.sigId === State.config.aiExteriorId;
      btn.classList.toggle('is-active', active);
      btn.style.borderColor = active ? '#0284c7' : '#cbd5e1';
      btn.style.background = active ? '#eff6ff' : '#ffffff';
    });
  }

  function mountSignatureArchitectureGallery() {
    const studioTab = document.getElementById('ai-tab-studio-content');
    if (!studioTab || document.getElementById('ai-signature-arch-gallery')) return;

    const panel = document.createElement('div');
    panel.id = 'ai-signature-arch-gallery';
    panel.style.cssText = 'margin-bottom:12px;padding:10px;background:#ffffff;border:1px solid #cbd5e1;border-radius:12px;';

    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <span style="font-size:10.5px;font-weight:800;color:#0f172a;">
          <i class="fa-solid fa-building" style="color:#0284c7;"></i> SIGNATURE ARCHITECTURE (6 STYLES)
        </span>
        <span style="font-size:9px;font-weight:800;background:#e0f2fe;color:#0369a1;padding:2px 6px;border-radius:999px;">Car Porch + Lights</span>
      </div>
      <div class="ai-sig-arch-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
        ${SIGNATURE_STYLES.map(st => `
          <button type="button" class="ai-sig-arch-card" data-sig-id="${st.id}" title="${st.summary}"
            style="text-align:left;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:9px;padding:7px 8px;cursor:pointer;display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;align-items:center;justify-content:space-between;width:100%;">
              <span style="font-size:9px;font-weight:800;color:#0369a1;background:#e0f2fe;padding:1px 6px;border-radius:999px;">DESIGN ${st.code}</span>
              <span style="display:inline-flex;gap:3px;">
                <span style="width:9px;height:9px;border-radius:50%;background:${st.palette[0]};border:1px solid #94a3b8;"></span>
                <span style="width:9px;height:9px;border-radius:50%;background:${st.palette[1]};border:1px solid #94a3b8;"></span>
                <span style="width:9px;height:9px;border-radius:50%;background:${st.palette[2]};border:1px solid #94a3b8;"></span>
              </span>
            </div>
            <div style="font-size:11px;font-weight:800;color:#0f172a;line-height:1.2;">${st.name}</div>
            <div style="font-size:9px;color:#64748b;line-height:1.25;">${st.tag}</div>
          </button>
        `).join('')}
      </div>
    `;

    studioTab.prepend(panel);

    panel.querySelectorAll('.ai-sig-arch-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const style = SIGNATURE_STYLES.find(s => s.id === btn.dataset.sigId);
        applySignatureStyleClick(style);
      });
    });

    syncSignatureCardsUI();
  }

  const prevSync = AI.onSyncCustomizerUI;
  AI.onSyncCustomizerUI = function () {
    if (typeof prevSync === 'function') prevSync();
    syncSignatureCardsUI();
  };

  const bootSignaturePack = () => {
    mountSignatureArchitectureGallery();
    setTimeout(mountSignatureArchitectureGallery, 1200);
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootSignaturePack);
  } else {
    bootSignaturePack();
  }
})();
// ==========================================================================
// 18S. SIGNATURE ARCHITECTURE EXPANSION PACK (DESIGNS 07 TO 12)
// Designs: 07 Indian Heritage Jaali, 08 Mediterranean Santorini,
//          09 Japandi Zen Villa, 10 Scandinavian Nordic,
//          11 Art Deco Glamour, 12 Biophilic Sky-Forest
// Paste directly at the bottom of app.js (below Section 18R) — zero deletions
// ==========================================================================
(function initAIStudioSignaturePack2() {
  if (window._aiStudioSignaturePack2Ready) return;
  if (!window.BuildSphereAI) {
    console.warn('BuildSphereAI (Sections 18A–18R) must be loaded before Section 18S.');
    return;
  }
  window._aiStudioSignaturePack2Ready = true;

  const AI = window.BuildSphereAI;

  const PACK2_STYLES = [
    {
      id: 'sig2-indian-heritage',
      code: '07',
      name: 'Indian Heritage Jaali',
      tag: 'Sandstone + Carved Jaali',
      palette: ['#E9DEC9', '#C7653B', '#8C5828'],
      summary: 'Warm Jaisalmer sandstone walls, geometric terracotta jaali privacy screens, carved brackets, brass sconce lamps & modern chhatri terrace pavilion.',
      keywords: ['indian', 'heritage', 'jaali', 'sandstone', 'terracotta', 'chhatri', 'traditional', 'vastu']
    },
    {
      id: 'sig2-mediterranean',
      code: '08',
      name: 'Mediterranean Villa',
      tag: 'White Stucco + Aegean Blue',
      palette: ['#FAF9F5', '#1D6FA5', '#D9468F'],
      summary: 'Sunlit whitewashed stucco, soft arched loggia bays, Aegean-blue shutters & roof pergola slats, curved parapets & bougainvillea planters.',
      keywords: ['mediterranean', 'santorini', 'greek', 'blue', 'stucco', 'coastal', 'arches', 'bougainvillea']
    },
    {
      id: 'sig2-japandi-zen',
      code: '09',
      name: 'Japandi Zen Villa',
      tag: 'Cedar Koshi + Deep Eaves',
      palette: ['#F3EFE6', '#B78452', '#262A2E'],
      summary: 'Warm plaster walls, deep horizontal dark-bronze engawa eaves, vertical cedar koshi screens, Zen gravel court & floating wooden tea pavilion.',
      keywords: ['japanese', 'japandi', 'zen', 'cedar', 'koshi', 'minimalist', 'eaves', 'tea house']
    },
    {
      id: 'sig2-scandi-nordic',
      code: '10',
      name: 'Scandinavian Nordic',
      tag: 'Pale Pine + Pitched Gables',
      palette: ['#F8FAFC', '#D6B68A', '#1E242B'],
      summary: 'Crisp snow-white elevation, bleached vertical pine cladding, matte-black steel balconies & standing-seam twin pitched gable roof with skylight.',
      keywords: ['scandinavian', 'nordic', 'gable', 'pine', 'cabin', 'pitched roof', 'snow', 'hygge']
    },
    {
      id: 'sig2-art-deco',
      code: '11',
      name: 'Art Deco Glamour',
      tag: 'Limestone + Champagne Gold',
      palette: ['#F2ECE0', '#D4AF37', '#1B222C'],
      summary: 'Fluted cream limestone piers, brushed champagne-gold geometric fins & sunburst medallions, stepped crown parapet & gold-trimmed rooftop pavilion.',
      keywords: ['art deco', 'deco', 'gold', 'royal', 'glamour', 'champagne', 'gatsby', 'fluted']
    },
    {
      id: 'sig2-biophilic-forest',
      code: '12',
      name: 'Biophilic Sky-Forest',
      tag: 'Living Green Walls + Solar',
      palette: ['#EFECE6', '#16A34A', '#A8713C'],
      summary: 'Travertine stone facade wrapped in staggered cascading garden decks, vertical living green-wall trellises & grounded rooftop solar array.',
      keywords: ['biophilic', 'eco', 'forest', 'garden', 'green wall', 'sustainable', 'solar', 'vertical garden']
    }
  ];

  // Register into AI.signatureStyles & AI.catalog so chat & search know all 12 styles
  AI.signatureStyles = Array.isArray(AI.signatureStyles) ? AI.signatureStyles : [];
  PACK2_STYLES.forEach(st => {
    if (!AI.signatureStyles.some(x => x.id === st.id)) AI.signatureStyles.push(st);
    if (Array.isArray(AI.catalog) && !AI.catalog.some(c => c.id === st.id)) {
      AI.catalog.push({
        id: st.id,
        name: `Design ${st.code} – ${st.name}`,
        tag: st.tag,
        palette: st.palette,
        wallFinish: 'pure-white',
        accentFinish: 'burmese-teak',
        terraceFeature: st.id === 'sig2-biophilic-forest' ? 'solar-canopy' : 'pergola-lounge',
        summary: st.summary,
        keywords: st.keywords
      });
    }
  });

  // ========================================================================
  // PROCEDURAL TEXTURES (SANDSTONE, PALE PINE, FLUTED LIMESTONE, TRAVERTINE, GREEN WALL)
  // ========================================================================
  const texCache2 = {};

  function getPack2Texture(kind) {
    if (texCache2[kind]) return texCache2[kind];
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    if (kind === 'sandstone') {
      ctx.fillStyle = '#E8DCC4';
      ctx.fillRect(0, 0, 256, 256);
      const tones = ['#ECDDC6', '#E2D2B7', '#D9C6A5', '#EFE3CE'];
      let row = 0;
      for (let y = 0; y < 256; y += 32) {
        const off = (row % 2) * 32;
        for (let x = -32; x < 256; x += 64) {
          ctx.fillStyle = tones[(row * 3 + Math.abs(x)) % tones.length];
          ctx.fillRect(x + off + 1, y + 1, 62, 30);
        }
        row++;
      }
      ctx.strokeStyle = 'rgba(140,108,72,0.22)';
      ctx.lineWidth = 1.5;
      for (let y = 0; y <= 256; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke(); }
    } else if (kind === 'pale-pine') {
      ctx.fillStyle = '#9C7E58';
      ctx.fillRect(0, 0, 256, 256);
      const boards = ['#DFC49B', '#D6B688', '#E5CCA6', '#CCA97A'];
      for (let x = 0; x < 256; x += 20) {
        ctx.fillStyle = boards[(x / 20) % boards.length];
        ctx.fillRect(x + 2, 0, 17, 256);
      }
    } else if (kind === 'fluted-limestone') {
      ctx.fillStyle = '#F2ECE0';
      ctx.fillRect(0, 0, 256, 256);
      for (let x = 0; x < 256; x += 16) {
        ctx.fillStyle = '#E6DEC9';
        ctx.fillRect(x, 0, 6, 256);
        ctx.fillStyle = '#FAF6EE';
        ctx.fillRect(x + 6, 0, 10, 256);
      }
    } else if (kind === 'travertine') {
      ctx.fillStyle = '#EAE4D8';
      ctx.fillRect(0, 0, 256, 256);
      for (let y = 0; y < 256; y += 6) {
        const shade = 224 + Math.round(Math.sin(y * 0.35) * 10);
        ctx.fillStyle = `rgb(${shade},${shade - 6},${shade - 16})`;
        ctx.fillRect(0, y, 256, 4);
      }
      ctx.strokeStyle = 'rgba(120,110,95,0.20)';
      ctx.lineWidth = 1.5;
      for (let y = 0; y <= 256; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke(); }
    } else if (kind === 'living-wall') {
      ctx.fillStyle = '#14532D';
      ctx.fillRect(0, 0, 256, 256);
      const greens = ['#15803D', '#16A34A', '#22C55E', '#166534', '#4ADE80'];
      for (let y = 0; y < 256; y += 16) {
        for (let x = 0; x < 256; x += 16) {
          ctx.fillStyle = greens[(x * 3 + y * 5) % greens.length];
          ctx.beginPath();
          ctx.arc(x + 8, y + 8, 7 + ((x + y) % 3), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 2);
    tex.needsUpdate = true;
    texCache2[kind] = tex;
    return tex;
  }

  function makeMatsPack2(styleId) {
    const sandstone = new THREE.MeshStandardMaterial({ map: getPack2Texture('sandstone'), roughness: 0.56, metalness: 0.03 });
    const terracotta = new THREE.MeshStandardMaterial({ color: 0xc25e38, roughness: 0.52, metalness: 0.05 });
    const stuccoWhite = new THREE.MeshStandardMaterial({ color: 0xfbfaf6, roughness: 0.36, metalness: 0.02 });
    const aegeanBlue = new THREE.MeshStandardMaterial({ color: 0x1d6fa5, roughness: 0.34, metalness: 0.08 });
    const bougainvillea = new THREE.MeshStandardMaterial({ color: 0xdb2777, roughness: 0.72 });
    const japandiPlaster = new THREE.MeshStandardMaterial({ color: 0xf3efe6, roughness: 0.42, metalness: 0.03 });
    const warmCedar = new THREE.MeshStandardMaterial({ color: 0xb78452, roughness: 0.44, metalness: 0.05 });
    const darkBronze = new THREE.MeshStandardMaterial({ color: 0x2a2725, roughness: 0.30, metalness: 0.62 });
    const snowWhite = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.26, metalness: 0.04 });
    const palePine = new THREE.MeshStandardMaterial({ map: getPack2Texture('pale-pine'), roughness: 0.48, metalness: 0.04 });
    const matteBlack = new THREE.MeshStandardMaterial({ color: 0x1e242b, roughness: 0.32, metalness: 0.58 });
    const flutedStone = new THREE.MeshStandardMaterial({ map: getPack2Texture('fluted-limestone'), roughness: 0.34, metalness: 0.05 });
    const champagneGold = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.22, metalness: 0.84 });
    const decoNavy = new THREE.MeshStandardMaterial({ color: 0x1b2636, roughness: 0.34, metalness: 0.28 });
    const travertine = new THREE.MeshStandardMaterial({ map: getPack2Texture('travertine'), roughness: 0.46, metalness: 0.04 });
    const livingWall = new THREE.MeshStandardMaterial({ map: getPack2Texture('living-wall'), roughness: 0.82, metalness: 0.02 });
    const teakWood = new THREE.MeshStandardMaterial({ color: 0x9c6030, roughness: 0.44, metalness: 0.06 });
    const solarCell = new THREE.MeshStandardMaterial({ color: 0x172554, metalness: 0.58, roughness: 0.18 });
    const steel = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.72, roughness: 0.26 });

    const glass = new THREE.MeshPhysicalMaterial({
      color: styleId === 'sig2-mediterranean' ? 0x7dd3fc : 0x93c5fd,
      metalness: 0.08,
      roughness: 0.05,
      transparent: true,
      opacity: 0.46,
      transmission: 0.72
    });
    const darkGlass = new THREE.MeshPhysicalMaterial({
      color: 0x1e293b,
      metalness: 0.14,
      roughness: 0.06,
      transparent: true,
      opacity: 0.68
    });
    const warmGlow = new THREE.MeshStandardMaterial({
      color: 0xfff5d6,
      emissive: 0xffc857,
      emissiveIntensity: 1.15,
      roughness: 0.2
    });
    const foliageA = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.80 });
    const foliageB = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.78 });

    let baseWall = snowWhite;
    if (styleId === 'sig2-indian-heritage') baseWall = sandstone;
    else if (styleId === 'sig2-mediterranean') baseWall = stuccoWhite;
    else if (styleId === 'sig2-japandi-zen') baseWall = japandiPlaster;
    else if (styleId === 'sig2-art-deco') baseWall = flutedStone;
    else if (styleId === 'sig2-biophilic-forest') baseWall = travertine;

    return {
      baseWall, sandstone, terracotta, stuccoWhite, aegeanBlue, bougainvillea,
      japandiPlaster, warmCedar, darkBronze, snowWhite, palePine, matteBlack,
      flutedStone, champagneGold, decoNavy, travertine, livingWall, teakWood,
      solarCell, steel, glass, darkGlass, warmGlow, foliageA, foliageB
    };
  }

  function addGroundedCol(group, x, z, topY, mat, w, isRound) {
    const baseY = 0.12;
    const h = Math.max(0.4, topY - baseY);
    const geom = isRound
      ? new THREE.CylinderGeometry(w * 0.52, w * 0.58, h, 14)
      : new THREE.BoxGeometry(w, h, w);
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.set(x, baseY + h / 2, z);
    mesh.castShadow = true;
    group.add(mesh);
  }

  function addSconce(group, x, y, z, bodyMat, mats) {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.32, 0.12), bodyMat);
    body.position.set(x, y, z);
    group.add(body);
    [-0.18, 0.18].forEach(dy => {
      const glow = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.055, 0.10), mats.warmGlow);
      glow.position.set(x, y + dy, z + 0.01);
      group.add(glow);
    });
  }

  function addPlanterRow(group, x, y, z, lenX, boxMat, mats, opts) {
    const o = opts || {};
    const box = new THREE.Mesh(new THREE.BoxGeometry(lenX, 0.44, 0.52), boxMat);
    box.position.set(x, y, z);
    box.castShadow = true;
    group.add(box);

    const count = Math.max(3, Math.floor(lenX / 0.65));
    for (let i = 0; i < count; i++) {
      const px = x - lenX * 0.42 + (count > 1 ? (i / (count - 1)) * (lenX * 0.84) : 0);
      const mat = o.flowers && i % 3 === 1
        ? mats.bougainvillea
        : (i % 2 === 0 ? mats.foliageA : mats.foliageB);
      const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.26 + (i % 3) * 0.05, 0), mat);
      bush.position.set(px, y + 0.34, z);
      group.add(bush);

      if (o.vines && i % 2 === 0) {
        const vine = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.92, 0.12), mats.foliageA);
        vine.position.set(px, y - 0.24, z + 0.25);
        group.add(vine);
      }
    }
  }

  function addPack2SiteAddons(villa, styleId, mats, dims) {
    const oldSite = villa.getObjectByName('AI_Signature_Site_Addons');
    if (oldSite) villa.remove(oldSite);

    const siteGroup = new THREE.Group();
    siteGroup.name = 'AI_Signature_Site_Addons';

    const { width, depth, wallHt, slabT } = dims;
    const porchW = 3.4;
    const porchD = Math.min(7.8, depth * 0.56);
    const porchH = wallHt + slabT - 0.12;
    const porchX = -width / 2 - porchW / 2 + 0.05;
    const porchZ = 0.6;

    const porchMatMap = {
      'sig2-indian-heritage': { roof: mats.sandstone, col: mats.terracotta, trim: mats.sandstone, round: false },
      'sig2-mediterranean':   { roof: mats.stuccoWhite, col: mats.stuccoWhite, trim: mats.aegeanBlue, round: true },
      'sig2-japandi-zen':     { roof: mats.darkBronze, col: mats.warmCedar, trim: mats.darkBronze, round: false },
      'sig2-scandi-nordic':   { roof: mats.matteBlack, col: mats.matteBlack, trim: mats.palePine, round: false },
      'sig2-art-deco':        { roof: mats.flutedStone, col: mats.flutedStone, trim: mats.champagneGold, round: false },
      'sig2-biophilic-forest':{ roof: mats.travertine, col: mats.teakWood, trim: mats.travertine, round: false }
    };
    const pm = porchMatMap[styleId] || porchMatMap['sig2-indian-heritage'];

    const porchRoof = new THREE.Mesh(new THREE.BoxGeometry(porchW + 0.4, 0.26, porchD + 0.35), pm.roof);
    porchRoof.position.set(porchX, porchH, porchZ);
    porchRoof.castShadow = true;
    siteGroup.add(porchRoof);

    const porchLip = new THREE.Mesh(new THREE.BoxGeometry(porchW + 0.46, 0.08, porchD + 0.40), pm.trim);
    porchLip.position.set(porchX, porchH - 0.14, porchZ);
    siteGroup.add(porchLip);

    const porchDeck = new THREE.Mesh(new THREE.BoxGeometry(porchW + 0.1, 0.22, porchD + 0.1), mats.darkBronze);
    porchDeck.position.set(porchX, 0.11, porchZ);
    siteGroup.add(porchDeck);

    [-porchD * 0.42, porchD * 0.42].forEach(pz => {
      const colGeom = pm.round
        ? new THREE.CylinderGeometry(0.18, 0.21, porchH - 0.12, 14)
        : new THREE.BoxGeometry(0.28, porchH - 0.12, 0.28);
      const col = new THREE.Mesh(colGeom, pm.col);
      col.position.set(-width / 2 - porchW + 0.24, (porchH + 0.12) / 2, porchZ + pz);
      col.castShadow = true;
      siteGroup.add(col);
    });

    const frontZ = depth / 2 + 0.72;
    for (let s = 0; s < 3; s++) {
      const step = new THREE.Mesh(
        new THREE.BoxGeometry(3.2 + s * 0.28, 0.12, 0.42),
        styleId === 'sig2-scandi-nordic' ? mats.snowWhite : mats.baseWall
      );
      step.position.set(0, 0.30 - s * 0.10, frontZ + 0.12 + s * 0.36);
      siteGroup.add(step);
    }

    const planterSpan = Math.max(2.6, width * 0.30);
    [-width * 0.32, width * 0.32].forEach(px => {
      addPlanterRow(siteGroup, px, 0.26, frontZ + 0.18, planterSpan, pm.roof, mats, {
        flowers: styleId === 'sig2-mediterranean',
        vines: styleId === 'sig2-biophilic-forest'
      });
      [-planterSpan * 0.3, planterSpan * 0.3].forEach(lx => {
        const upLight = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.12), mats.warmGlow);
        upLight.position.set(px + lx, 0.50, frontZ + 0.42);
        siteGroup.add(upLight);
      });
    });

    villa.add(siteGroup);
  }

  function buildPack2Rooftop(roofGroup, styleId, mats, dims) {
    if (!roofGroup) return;
    const { width, depth } = dims;

    const oldAI = roofGroup.getObjectByName('AI_Roof_Overlay');
    if (oldAI) roofGroup.remove(oldAI);

    roofGroup.children.forEach(ch => {
      if (!ch) return;
      if (ch.isGroup) {
        ch.visible = false;
        ch.userData = ch.userData || {};
        ch.userData._aiHiddenBaseRoof = true;
        return;
      }
      if (ch.isMesh && ch.geometry) {
        const p = ch.geometry.parameters || {};
        const h = p.height || 0, w = p.width || 0, d = p.depth || 0;
        const y = ch.position ? ch.position.y : 0;
        const absX = Math.abs(ch.position ? ch.position.x : 0);
        const absZ = Math.abs(ch.position ? ch.position.z : 0);
        const isBaseSlab = (w >= width * 0.72 && d >= depth * 0.72 && h <= 0.6 && y <= 0.55);
        const isParapet = (y <= 1.25 && h <= 1.35 && ((absZ >= depth * 0.42 && w >= width * 0.65 && d <= 0.65) || (absX >= width * 0.42 && d >= depth * 0.65 && w <= 0.65)));
        if (!isBaseSlab && !isParapet) {
          ch.visible = false;
          ch.userData = ch.userData || {};
          ch.userData._aiHiddenBaseRoof = true;
        } else if (isParapet) {
          ch.material = mats.baseWall;
        }
      }
    });

    const roofExtra = new THREE.Group();
    roofExtra.name = 'AI_Roof_Overlay';

    if (styleId === 'sig2-indian-heritage') {
      const pW = width * 0.52, pD = depth * 0.46, pH = 2.68;
      [-pW / 2 + 0.2, pW / 2 - 0.2].forEach(px => [-pD / 2 + 0.2, pD / 2 - 0.2].forEach(pz => addGroundedCol(roofExtra, px, pz, pH, mats.sandstone, 0.28, false)));
      const chajja = new THREE.Mesh(new THREE.BoxGeometry(pW + 1.1, 0.22, pD + 1.1), mats.terracotta);
      chajja.position.set(0, pH + 0.04, 0); chajja.castShadow = true; roofExtra.add(chajja);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(pW + 0.4, 0.34, pD + 0.4), mats.sandstone);
      cap.position.set(0, pH + 0.28, 0); roofExtra.add(cap);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(Math.min(pW, pD) * 0.28, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), mats.sandstone);
      dome.position.set(0, pH + 0.44, 0); roofExtra.add(dome);
      const finial = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.55, 10), mats.champagneGold);
      finial.position.set(0, pH + 0.44 + Math.min(pW, pD) * 0.28 + 0.22, 0); roofExtra.add(finial);

    } else if (styleId === 'sig2-mediterranean') {
      const pW = width * 0.60, pD = depth * 0.52, pH = 2.65;
      [-pW / 2 + 0.2, pW / 2 - 0.2].forEach(px => [-pD / 2 + 0.2, pD / 2 - 0.2].forEach(pz => addGroundedCol(roofExtra, px, pz, pH, mats.stuccoWhite, 0.30, true)));
      [-pD / 2, pD / 2].forEach(pz => {
        const beam = new THREE.Mesh(new THREE.BoxGeometry(pW + 0.5, 0.24, 0.22), mats.stuccoWhite);
        beam.position.set(0, pH, pz); roofExtra.add(beam);
      });
      for (let i = 0; i < 10; i++) {
        const lx = -pW / 2 + 0.35 + (i / 9) * (pW - 0.7);
        const slat = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, pD + 0.3), mats.aegeanBlue);
        slat.position.set(lx, pH + 0.08, 0); roofExtra.add(slat);
      }
      addPlanterRow(roofExtra, 0, 0.54, depth / 2 - 0.35, width * 0.80, mats.stuccoWhite, mats, { flowers: true });

    } else if (styleId === 'sig2-japandi-zen') {
      const pW = width * 0.62, pD = depth * 0.54, pH = 2.60;
      [-pW / 2 + 0.35, pW / 2 - 0.35].forEach(px => [-pD / 2 + 0.35, pD / 2 - 0.35].forEach(pz => addGroundedCol(roofExtra, px, pz, pH, mats.darkBronze, 0.20, false)));
      const eave = new THREE.Mesh(new THREE.BoxGeometry(pW + 1.6, 0.16, pD + 1.5), mats.darkBronze);
      eave.position.set(0, pH + 0.06, 0); eave.castShadow = true; roofExtra.add(eave);
      const soffit = new THREE.Mesh(new THREE.BoxGeometry(pW + 1.2, 0.08, pD + 1.1), mats.warmCedar);
      soffit.position.set(0, pH - 0.05, 0); roofExtra.add(soffit);
      [-width * 0.38, width * 0.38].forEach(lx => {
        const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.55, 0.24), mats.darkBronze);
        lantern.position.set(lx, 0.40, depth / 2 - 0.55); roofExtra.add(lantern);
        const core = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 0.18), mats.warmGlow);
        core.position.set(lx, 0.52, depth / 2 - 0.55); roofExtra.add(core);
      });

    } else if (styleId === 'sig2-scandi-nordic') {
      const pitch = 0.36;
      const eaveY = 2.25;
      const halfSpan = width * 0.26;
      const rise = Math.tan(pitch) * halfSpan;
      const roofD = depth + 1.2;

      [-width * 0.25, width * 0.25].forEach(gx => {
        [-1, 1].forEach(side => {
          const len = Math.hypot(halfSpan + 0.45, rise);
          const slope = new THREE.Mesh(new THREE.BoxGeometry(len, 0.20, roofD), mats.matteBlack);
          slope.position.set(gx + side * (halfSpan * 0.5), eaveY + rise * 0.5, 0);
          slope.rotation.z = -side * pitch;
          slope.castShadow = true;
          roofExtra.add(slope);
        });
        [-depth * 0.38, depth * 0.38].forEach(pz => addGroundedCol(roofExtra, gx, pz, eaveY + rise - 0.06, mats.palePine, 0.22, false));
      });
      [-width * 0.45, 0, width * 0.45].forEach(px => {
        [-depth * 0.38, depth * 0.38].forEach(pz => addGroundedCol(roofExtra, px, pz, eaveY + 0.04, mats.matteBlack, 0.22, false));
      });

    } else if (styleId === 'sig2-art-deco') {
      const pW = width * 0.58, pD = depth * 0.48, pH = 2.75;
      [-pW / 2 + 0.2, pW / 2 - 0.2].forEach(px => [-pD / 2 + 0.2, pD / 2 - 0.2].forEach(pz => addGroundedCol(roofExtra, px, pz, pH, mats.flutedStone, 0.30, false)));
      const tier1 = new THREE.Mesh(new THREE.BoxGeometry(pW + 0.7, 0.32, pD + 0.7), mats.flutedStone);
      tier1.position.set(0, pH + 0.08, 0); roofExtra.add(tier1);
      const goldBand = new THREE.Mesh(new THREE.BoxGeometry(pW + 0.78, 0.10, pD + 0.78), mats.champagneGold);
      goldBand.position.set(0, pH - 0.06, 0); roofExtra.add(goldBand);
      const tier2 = new THREE.Mesh(new THREE.BoxGeometry(pW * 0.72, 0.45, pD * 0.72), mats.decoNavy);
      tier2.position.set(0, pH + 0.42, 0); roofExtra.add(tier2);
      const goldCrown = new THREE.Mesh(new THREE.BoxGeometry(pW * 0.76, 0.10, pD * 0.76), mats.champagneGold);
      goldCrown.position.set(0, pH + 0.66, 0); roofExtra.add(goldCrown);

    } else if (styleId === 'sig2-biophilic-forest') {
      const tilt = 0.26;
      const rows = [-depth * 0.22, depth * 0.14];
      const arrayW = width * 0.80;
      const panelW = (arrayW - 0.9) / 4;
      const panelD = depth * 0.26;

      rows.forEach(rz => {
        const cH = 1.08 + Math.sin(tilt) * (panelD * 0.35);
        [-arrayW * 0.42, -arrayW * 0.14, arrayW * 0.14, arrayW * 0.42].forEach(sx => {
          addGroundedCol(roofExtra, sx, rz - panelD * 0.3, Math.max(0.55, cH + Math.sin(tilt) * (panelD * 0.3) - 0.06), mats.steel, 0.09, false);
          addGroundedCol(roofExtra, sx, rz + panelD * 0.3, Math.max(0.45, cH - Math.sin(tilt) * (panelD * 0.3) - 0.06), mats.steel, 0.09, false);
        });
        for (let c = 0; c < 4; c++) {
          const px = -arrayW / 2 + panelW * (c + 0.5) + c * 0.3;
          const frame = new THREE.Mesh(new THREE.BoxGeometry(panelW, 0.08, panelD), mats.steel);
          frame.position.set(px, cH, rz); frame.rotation.x = tilt; roofExtra.add(frame);
          const pv = new THREE.Mesh(new THREE.BoxGeometry(panelW - 0.12, 0.04, panelD - 0.12), mats.solarCell);
          pv.position.set(px, cH + 0.045, rz); pv.rotation.x = tilt; roofExtra.add(pv);
        }
      });
      addPlanterRow(roofExtra, 0, 0.56, depth / 2 - 0.35, width * 0.86, mats.travertine, mats, { vines: true });
    }

    roofGroup.add(roofExtra);
  }

  AI.sculptSignatureStylePack2 = function (styleId) {
    const villa = AI.getActiveVilla ? AI.getActiveVilla() : (houseRoot && houseRoot.children[0]);
    if (!villa) return;

    const oldSite = villa.getObjectByName('AI_Signature_Site_Addons');
    if (AI.compareOriginal) {
      if (oldSite) villa.remove(oldSite);
      return;
    }

    const floorGroups = villa.children.filter(c => c.userData && typeof c.userData.floorIndex === 'number');
    const roofGroup = villa.children.find(c => c.userData && c.userData.isRoof);
    if (floorGroups.length === 0) return;

    const dims = AI.measureActiveVilla ? AI.measureActiveVilla(villa) : {
      width: 16.4, depth: 14.2, wallHt: 3.32, slabT: 0.28, wallMidY: 1.94
    };
    const { width, depth, wallHt, slabT, wallMidY } = dims;
    const mats = makeMatsPack2(styleId);

    floorGroups.forEach(fg => {
      const fIdx = fg.userData.floorIndex;
      const shell = fg.getObjectByName(`Exterior_Shell_F${fIdx}`);
      if (!shell) return;

      ['AI_Front_Overlay', 'AI_Side_Overlay', 'AI_Extras_Overlay'].forEach(gName => {
        const old = shell.getObjectByName(gName);
        if (old) shell.remove(old);
      });

      shell.children.forEach(ch => {
        if (ch.isMesh && ch.geometry && ch.geometry.type === 'BoxGeometry') {
          const p = ch.geometry.parameters;
          if (p && Math.abs(p.height - wallHt) < 0.16 && (p.width >= width - 0.8 || p.depth >= depth - 0.8)) {
            ch.material = mats.baseWall;
          }
        }
      });

      const frontOverlay = new THREE.Group();
      frontOverlay.name = 'AI_Front_Overlay';
      const sideOverlay = new THREE.Group();
      sideOverlay.name = 'AI_Side_Overlay';

      const balZ = depth / 2 + (fIdx > 0 ? 1.80 : 0.28);

      if (styleId === 'sig2-indian-heritage') {
        const chajja = new THREE.Mesh(new THREE.BoxGeometry(width + 1.25, 0.22, depth + 1.25), mats.terracotta);
        chajja.position.set(0, slabT + wallHt - 0.06, 0.34);
        sideOverlay.add(chajja);

        [-width * 0.34, width * 0.34].forEach(jx => {
          const sW = width * 0.24;
          const panel = new THREE.Mesh(new THREE.BoxGeometry(sW, wallHt - 0.20, 0.22), mats.terracotta);
          panel.position.set(jx, wallMidY, fIdx > 0 ? balZ - 0.08 : depth / 2 + 0.26);
          panel.castShadow = true;
          frontOverlay.add(panel);

          for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 3; c++) {
              const dx = -sW * 0.32 + c * (sW * 0.32);
              const dy = -1.05 + r * 0.70;
              const motif = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.26), mats.sandstone);
              motif.rotation.z = Math.PI / 4;
              motif.position.set(jx + dx, wallMidY + dy, (fIdx > 0 ? balZ - 0.08 : depth / 2 + 0.26) + 0.02);
              frontOverlay.add(motif);
            }
          }
          addSconce(frontOverlay, jx > 0 ? width * 0.47 : -width * 0.47, wallMidY + 0.15, depth / 2 + 0.28, mats.darkBronze, mats);
        });

        if (fIdx > 0) {
          const rail = new THREE.Mesh(new THREE.BoxGeometry(width * 0.44, 0.96, 0.08), mats.glass);
          rail.position.set(0, slabT + 0.52, balZ);
          frontOverlay.add(rail);
          const cap = new THREE.Mesh(new THREE.BoxGeometry(width * 0.46, 0.08, 0.12), mats.teakWood);
          cap.position.set(0, slabT + 1.02, balZ);
          frontOverlay.add(cap);
        }

      } else if (styleId === 'sig2-mediterranean') {
        const whiteBand = new THREE.Mesh(new THREE.BoxGeometry(width + 0.85, 0.30, depth + 0.85), mats.stuccoWhite);
        whiteBand.position.set(0, slabT + wallHt - 0.04, 0.22);
        sideOverlay.add(whiteBand);

        [-width * 0.30, 0, width * 0.30].forEach(ax => {
          if (fIdx === 0 && ax === 0) return;
          const archR = width * 0.11;
          const archTrim = new THREE.Mesh(new THREE.TorusGeometry(archR, 0.11, 8, 20, Math.PI), mats.stuccoWhite);
          archTrim.position.set(ax, slabT + wallHt - 1.15, depth / 2 + 0.24);
          frontOverlay.add(archTrim);

          [-archR - 0.24, archR + 0.24].forEach(dx => {
            const shutter = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.95, 0.10), mats.aegeanBlue);
            shutter.position.set(ax + dx, slabT + 1.48, depth / 2 + 0.24);
            frontOverlay.add(shutter);
          });
        });

        if (fIdx > 0) {
          const lowWall = new THREE.Mesh(new THREE.BoxGeometry(width * 0.92, 0.88, 0.22), mats.stuccoWhite);
          lowWall.position.set(0, slabT + 0.46, balZ);
          frontOverlay.add(lowWall);

          const blueCoping = new THREE.Mesh(new THREE.BoxGeometry(width * 0.94, 0.07, 0.26), mats.aegeanBlue);
          blueCoping.position.set(0, slabT + 0.92, balZ);
          frontOverlay.add(blueCoping);

          addPlanterRow(frontOverlay, 0, slabT + 0.56, balZ - 0.28, width * 0.56, mats.stuccoWhite, mats, { flowers: true });
        }

      } else if (styleId === 'sig2-japandi-zen') {
        const eave = new THREE.Mesh(new THREE.BoxGeometry(width + 2.0, 0.16, depth + 1.9), mats.darkBronze);
        eave.position.set(0, slabT + wallHt - 0.04, 0.58);
        eave.castShadow = true;
        sideOverlay.add(eave);

        const cedarUnder = new THREE.Mesh(new THREE.BoxGeometry(width + 1.7, 0.06, depth + 1.6), mats.warmCedar);
        cedarUnder.position.set(0, slabT + wallHt - 0.14, 0.58);
        sideOverlay.add(cedarUnder);

        const screenStart = width * 0.16;
        for (let i = 0; i < 11; i++) {
          const kx = screenStart + i * 0.30;
          if (kx > width * 0.47) break;
          const slat = new THREE.Mesh(new THREE.BoxGeometry(0.08, wallHt - 0.12, 0.22), mats.warmCedar);
          slat.position.set(kx, wallMidY, fIdx > 0 ? balZ - 0.10 : depth / 2 + 0.28);
          slat.castShadow = true;
          frontOverlay.add(slat);
        }

        if (fIdx > 0) {
          const glassRail = new THREE.Mesh(new THREE.BoxGeometry(width * 0.90, 0.94, 0.06), mats.glass);
          glassRail.position.set(0, slabT + 0.50, balZ);
          frontOverlay.add(glassRail);
          const bronzeCap = new THREE.Mesh(new THREE.BoxGeometry(width * 0.92, 0.05, 0.08), mats.darkBronze);
          bronzeCap.position.set(0, slabT + 0.99, balZ);
          frontOverlay.add(bronzeCap);
        }
        addSconce(frontOverlay, -width * 0.45, wallMidY, depth / 2 + 0.26, mats.darkBronze, mats);

      } else if (styleId === 'sig2-scandi-nordic') {
        const blackBand = new THREE.Mesh(new THREE.BoxGeometry(width + 0.9, 0.22, depth + 0.9), mats.matteBlack);
        blackBand.position.set(0, slabT + wallHt - 0.06, 0.24);
        sideOverlay.add(blackBand);

        const pineBay = new THREE.Mesh(new THREE.BoxGeometry(width * 0.38, wallHt - 0.16, 0.24), mats.palePine);
        pineBay.position.set(-width * 0.18, wallMidY, depth / 2 + 0.20);
        frontOverlay.add(pineBay);

        if (fIdx > 0) {
          for (let r = 0; r < 4; r++) {
            const bar = new THREE.Mesh(new THREE.BoxGeometry(width * 0.90, 0.045, 0.05), mats.matteBlack);
            bar.position.set(0, slabT + 0.24 + r * 0.25, balZ);
            frontOverlay.add(bar);
          }
          for (let px = -width * 0.44; px <= width * 0.44; px += 2.2) {
            const post = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.02, 0.06), mats.matteBlack);
            post.position.set(px, slabT + 0.53, balZ);
            frontOverlay.add(post);
          }
        }
        [-width * 0.44, width * 0.44].forEach(sx => addSconce(frontOverlay, sx, wallMidY + 0.2, depth / 2 + 0.26, mats.matteBlack, mats));

      } else if (styleId === 'sig2-art-deco') {
        const decoBelt = new THREE.Mesh(new THREE.BoxGeometry(width + 0.95, 0.26, depth + 0.95), mats.flutedStone);
        decoBelt.position.set(0, slabT + wallHt - 0.04, 0.24);
        sideOverlay.add(decoBelt);

        const goldInlay = new THREE.Mesh(new THREE.BoxGeometry(width + 1.02, 0.08, depth + 1.02), mats.champagneGold);
        goldInlay.position.set(0, slabT + wallHt - 0.19, 0.24);
        sideOverlay.add(goldInlay);

        [-width * 0.45, -width * 0.16, width * 0.16, width * 0.45].forEach(px => {
          const pier = new THREE.Mesh(new THREE.BoxGeometry(0.66, wallHt, 0.42), mats.flutedStone);
          pier.position.set(px, wallMidY, depth / 2 + 0.24);
          pier.castShadow = true;
          frontOverlay.add(pier);

          const goldFin = new THREE.Mesh(new THREE.BoxGeometry(0.10, wallHt - 0.12, 0.50), mats.champagneGold);
          goldFin.position.set(px, wallMidY, depth / 2 + 0.28);
          frontOverlay.add(goldFin);
        });

        if (fIdx > 0) {
          [-width * 0.305, 0, width * 0.305].forEach(mx => {
            const med = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), mats.champagneGold);
            med.scale.set(1, 1, 0.35);
            med.position.set(mx, slabT + wallHt - 0.42, depth / 2 + 0.34);
            frontOverlay.add(med);
          });

          const rail = new THREE.Mesh(new THREE.BoxGeometry(width * 0.90, 0.96, 0.06), mats.darkGlass);
          rail.position.set(0, slabT + 0.52, balZ);
          frontOverlay.add(rail);
          const goldRail = new THREE.Mesh(new THREE.BoxGeometry(width * 0.92, 0.07, 0.09), mats.champagneGold);
          goldRail.position.set(0, slabT + 1.02, balZ);
          frontOverlay.add(goldRail);
        }

      } else if (styleId === 'sig2-biophilic-forest') {
        const dir = fIdx % 2 === 0 ? 1 : -1;
        const deckSlab = new THREE.Mesh(new THREE.BoxGeometry(width + 1.4, 0.26, depth + 1.35), mats.travertine);
        deckSlab.position.set(dir * 0.35, slabT + wallHt - 0.05, 0.38);
        deckSlab.castShadow = true;
        sideOverlay.add(deckSlab);

        const greenX = dir * (width * 0.36);
        const greenWall = new THREE.Mesh(new THREE.BoxGeometry(width * 0.24, wallHt - 0.14, 0.28), mats.livingWall);
        greenWall.position.set(greenX, wallMidY, depth / 2 + 0.24);
        frontOverlay.add(greenWall);

        const woodX = -dir * (width * 0.36);
        for (let i = 0; i < 6; i++) {
          const tx = woodX - 0.9 + i * 0.36;
          const trellis = new THREE.Mesh(new THREE.BoxGeometry(0.09, wallHt - 0.14, 0.24), mats.teakWood);
          trellis.position.set(tx, wallMidY, depth / 2 + 0.26);
          frontOverlay.add(trellis);
        }

        if (fIdx > 0) {
          const rail = new THREE.Mesh(new THREE.BoxGeometry(width * 0.90, 0.96, 0.06), mats.glass);
          rail.position.set(0, slabT + 0.52, balZ);
          frontOverlay.add(rail);
          addPlanterRow(frontOverlay, 0, slabT + 0.30, balZ - 0.28, width * 0.84, mats.travertine, mats, { vines: true });
        }
      }

      shell.add(frontOverlay);
      shell.add(sideOverlay);
    });

    addPack2SiteAddons(villa, styleId, mats, dims);
    buildPack2Rooftop(roofGroup, styleId, mats, dims);

    if (typeof AI.onSyncInspection === 'function') {
      AI.onSyncInspection(State.activeInspectionMode || 'exterior');
    }
  };

  function isPack2Id(id) {
    return typeof id === 'string' && id.startsWith('sig2-');
  }

  // Intercept reapply pipeline so Designs 07–12 render cleanly alongside Designs 01–06
  const prevReapply = AI.onReapply3D;
  AI.onReapply3D = function (extId) {
    const activeId = extId || State.config.aiExteriorId;
    if (isPack2Id(activeId)) {
      AI.sculptSignatureStylePack2(activeId);
      if (typeof AI.applyDoorAndWindowFrameFinishes === 'function') {
        AI.applyDoorAndWindowFrameFinishes();
      }
      return;
    }
    if (typeof prevReapply === 'function') prevReapply(extId);
  };

  function applyPack2Click(style) {
    if (!style) return;
    if (typeof AI.pushUndo === 'function') AI.pushUndo();
    AI.compareOriginal = false;

    State.config.aiExteriorDNA = null;
    State.config.aiColorSpec = null;
    State.config.aiExteriorId = style.id;

    const labelEl = document.getElementById('label-house-model');
    if (labelEl) {
      labelEl.textContent = `Design ${style.code} – ${style.name} (${State.config.floors}F • ${State.config.bhk} BHK)`;
    }

    if (typeof AI.rebuild3D === 'function') {
      AI.rebuild3D();
    } else {
      AI.sculptSignatureStylePack2(style.id);
    }

    AI.onSyncCustomizerUI?.();
    if (typeof showSnapshotToast === 'function') {
      showSnapshotToast(`Applied Design ${style.code} – ${style.name} (Floor-Locked ${State.config.floors}F)`);
    }
  }

  // Append Designs 07–12 cleanly into Section 18R's Signature Architecture gallery
  function mountPack2CardsIntoGallery() {
    const panel = document.getElementById('ai-signature-arch-gallery');
    if (!panel || panel.dataset.pack2Mounted === 'true') return;
    const grid = panel.querySelector('.ai-sig-arch-grid');
    if (!grid) return;

    panel.dataset.pack2Mounted = 'true';

    const titleSpan = panel.querySelector('span');
    if (titleSpan && titleSpan.innerHTML.includes('6 STYLES')) {
      titleSpan.innerHTML = titleSpan.innerHTML.replace('6 STYLES', '12 STYLES');
    }

    PACK2_STYLES.forEach(st => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ai-sig-arch-card';
      btn.dataset.sigId = st.id;
      btn.title = st.summary;
      btn.style.cssText = 'text-align:left;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:9px;padding:7px 8px;cursor:pointer;display:flex;flex-direction:column;gap:4px;';
      btn.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;width:100%;">
          <span style="font-size:9px;font-weight:800;color:#0369a1;background:#e0f2fe;padding:1px 6px;border-radius:999px;">DESIGN ${st.code}</span>
          <span style="display:inline-flex;gap:3px;">
            <span style="width:9px;height:9px;border-radius:50%;background:${st.palette[0]};border:1px solid #94a3b8;"></span>
            <span style="width:9px;height:9px;border-radius:50%;background:${st.palette[1]};border:1px solid #94a3b8;"></span>
            <span style="width:9px;height:9px;border-radius:50%;background:${st.palette[2]};border:1px solid #94a3b8;"></span>
          </span>
        </div>
        <div style="font-size:11px;font-weight:800;color:#0f172a;line-height:1.2;">${st.name}</div>
        <div style="font-size:9px;color:#64748b;line-height:1.25;">${st.tag}</div>
      `;
      btn.addEventListener('click', () => applyPack2Click(st));
      grid.appendChild(btn);
    });

    grid.style.maxHeight = '245px';
    grid.style.overflowY = 'auto';
    grid.style.paddingRight = '3px';
  }

  const bootPack2 = () => {
    mountPack2CardsIntoGallery();
    setTimeout(mountPack2CardsIntoGallery, 1300);
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootPack2);
  } else {
    bootPack2();
  }
})();
// ============================================================================
// PROFESSIONAL ARCHITECTURAL 3D SERIES (NON-STACKED ASYMMETRIC MASSING)
// ============================================================================
const PRO_ARCH_STYLES = [
  "cantilever-villa",
  "double-height-atrium",
  "stepped-terrace",
  "courtyard-pavilion",
  "parametric-fin-tower"
];

function createProTexture(type) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (type === "wood") {
    ctx.fillStyle = "#8b5a2b";
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 16) {
      ctx.fillStyle = y % 32 === 0 ? "#7a4b20" : "#9c6633";
      ctx.fillRect(0, y, 512, 14);
      ctx.fillStyle = "#3e220c";
      ctx.fillRect(0, y + 14, 512, 2);
    }
  } else if (type === "stone") {
    ctx.fillStyle = "#cfc8bc";
    ctx.fillRect(0, 0, 512, 512);
    const rows = 8, cols = 4, rh = 512 / rows, cw = 512 / cols;
    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (cw / 2);
      for (let c = -1; c <= cols; c++) {
        const shade = 195 + ((r * 7 + c * 13) % 25);
        ctx.fillStyle = `rgb(${shade}, ${shade - 6}, ${shade - 16})`;
        ctx.fillRect(c * cw + offset + 2, r * rh + 2, cw - 4, rh - 4);
      }
    }
  } else {
    ctx.fillStyle = "#f1f5f9";
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 3500; i++) {
      const v = 232 + Math.floor(Math.random() * 18);
      ctx.fillStyle = `rgb(${v},${v},${v + 2})`;
      ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function buildProfessionalArchitecture(styleId, plotW, plotD, floors, wallColor = "#f4f4f0") {
  const group = new THREE.Group();
  group.name = "ProHouse_" + styleId;

  const mats = {
    wall: new THREE.MeshStandardMaterial({ color: wallColor, map: createProTexture("concrete"), roughness: 0.65, metalness: 0.05 }),
    stone: new THREE.MeshStandardMaterial({ map: createProTexture("stone"), roughness: 0.82, metalness: 0.05 }),
    wood: new THREE.MeshStandardMaterial({ map: createProTexture("wood"), roughness: 0.55, metalness: 0.08 }),
    darkMetal: new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.35, metalness: 0.8 }),
    roof: new THREE.MeshStandardMaterial({ color: "#334155", roughness: 0.5, metalness: 0.4 }),
    glass: new THREE.MeshStandardMaterial({ color: "#7dd3fc", roughness: 0.08, metalness: 0.85, transparent: true, opacity: 0.42 }),
    led: new THREE.MeshStandardMaterial({ color: "#fef08a", emissive: "#f59e0b", emissiveIntensity: 1.8 }),
    water: new THREE.MeshStandardMaterial({ color: "#06b6d4", emissive: "#0e7490", emissiveIntensity: 0.35, roughness: 0.1, metalness: 0.6, transparent: true, opacity: 0.85 }),
    foliage: new THREE.MeshStandardMaterial({ color: "#15803d", roughness: 0.85 }),
    solar: new THREE.MeshStandardMaterial({ color: "#1e3a8a", roughness: 0.2, metalness: 0.85 })
  };

  const addBox = (w, h, d, mat, x, y, z, partType = "trim") => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = partType !== "glass" && partType !== "water";
    m.receiveShadow = true;
    m.userData.partType = partType;
    group.add(m);
    return m;
  };

  const addLouvers = (w, h, count, x, y, z) => {
    const step = w / Math.max(1, count);
    for (let i = 0; i <= count; i++) {
      const fin = addBox(0.08, h, 0.28, mats.wood, x - w / 2 + i * step, y, z, "trim");
      fin.rotation.y = Math.PI / 7;
    }
  };

  const addSolarPergola = (w, d, x, y, z) => {
    for (let i = 0; i < 5; i++) {
      addBox(w, 0.14, 0.16, mats.darkMetal, x, y, z - d / 2 + (i * d) / 4, "trim");
    }
    const panel = addBox(w * 0.82, 0.07, d * 0.72, mats.solar, x, y + 0.22, z, "solar");
    panel.rotation.x = 0.22;
  };

  const bw = plotW * 0.74;
  const bd = plotD * 0.66;
  const fl = Math.max(1, Math.min(4, floors || 2));
  const fh = 3.1;

  // Plinth base
  addBox(bw * 1.04, 0.25, bd * 1.04, mats.darkMetal, 0, 0.125, -bd * 0.04, "trim");

  if (styleId === "cantilever-villa") {
    addBox(bw * 0.62, fh, bd * 0.72, mats.stone, -bw * 0.15, fh / 2, -bd * 0.1, "wall");
    const atriumH = fh * Math.min(2, fl);
    addBox(bw * 0.36, atriumH, bd * 0.58, mats.glass, bw * 0.31, atriumH / 2, -bd * 0.05, "glass");
    addLouvers(bw * 0.34, atriumH, 6, bw * 0.31, atriumH / 2, bd * 0.25);

    const upperLevels = Math.max(2, fl);
    const upperH = fh * (upperLevels - 1);
    addBox(bw * 0.74, upperH, bd * 0.86, mats.wall, -bw * 0.08, fh + upperH / 2, bd * 0.08, "wall");
    addBox(bw * 0.7, 0.08, 0.12, mats.led, -bw * 0.08, fh - 0.04, bd * 0.48, "trim");
    addBox(0.22, fh, 0.22, mats.darkMetal, -bw * 0.4, fh / 2, bd * 0.46, "trim");
    addBox(0.22, fh, 0.22, mats.darkMetal, bw * 0.24, fh / 2, bd * 0.46, "trim");

    const topY = fh * upperLevels;
    addBox(bw * 1.06, 0.32, bd * 0.96, mats.roof, 0, topY + 0.16, bd * 0.04, "roof");
    addSolarPergola(bw * 0.5, bd * 0.4, -bw * 0.1, topY + 0.65, -bd * 0.05);

  } else if (styleId === "double-height-atrium") {
    const totalH = fh * Math.max(2, fl);
    addBox(bw * 0.32, totalH, bd * 0.85, mats.stone, -bw * 0.34, totalH / 2, 0, "wall");
    addBox(bw * 0.34, totalH * 0.88, bd * 0.78, mats.wall, bw * 0.33, (totalH * 0.88) / 2, -bd * 0.04, "wall");
    addBox(bw * 0.36, 0.25, bd * 0.82, mats.wood, bw * 0.33, totalH * 0.5, -bd * 0.04, "trim");

    addBox(bw * 0.36, totalH * 0.95, bd * 0.72, mats.glass, 0, (totalH * 0.95) / 2, 0.05, "glass");
    for (let m = -1; m <= 1; m++) {
      addBox(0.12, totalH * 0.95, 0.18, mats.darkMetal, m * (bw * 0.12), (totalH * 0.95) / 2, bd * 0.36, "trim");
    }
    addBox(bw * 0.34, 0.24, bd * 0.35, mats.wood, 0, fh, -bd * 0.1, "trim");

    const wingL = addBox(bw * 0.56, 0.26, bd * 0.96, mats.roof, -bw * 0.26, totalH + 0.45, 0, "roof");
    wingL.rotation.z = -0.14;
    const wingR = addBox(bw * 0.56, 0.26, bd * 0.96, mats.roof, bw * 0.26, totalH + 0.45, 0, "roof");
    wingR.rotation.z = 0.14;

  } else if (styleId === "stepped-terrace") {
    const levels = Math.max(2, fl);
    for (let i = 0; i < levels; i++) {
      const w = bw * (1 - i * 0.14);
      const d = bd * (1 - i * 0.2);
      const xOff = (i % 2 === 0 ? -1 : 1) * (bw * 0.06 * i);
      const zOff = -bd * 0.1 * i;
      addBox(w, fh, d, i === 0 ? mats.stone : mats.wall, xOff, i * fh + fh / 2, zOff, "wall");

      const deckY = (i + 1) * fh;
      addBox(w + 0.4, 0.22, d + 0.5, mats.wood, xOff, deckY + 0.11, zOff + 0.15, "roof");
      if (i < levels - 1) {
        addBox(w + 0.2, 0.95, 0.05, mats.glass, xOff, deckY + 0.7, zOff + (d + 0.3) / 2 + 0.15, "glass");
        addBox(w * 0.45, 0.42, 0.45, mats.foliage, xOff - w * 0.2, deckY + 0.42, zOff + d * 0.48, "landscape");
      } else {
        addSolarPergola(w * 0.75, d * 0.65, xOff, deckY + 0.65, zOff);
      }
    }

  } else if (styleId === "courtyard-pavilion") {
    const totalH = fh * Math.max(2, fl);
    const wingW = bw * 0.3;
    addBox(wingW, totalH, bd * 0.88, mats.wall, -bw * 0.35, totalH / 2, 0, "wall");
    addBox(wingW, totalH * 0.9, bd * 0.88, mats.stone, bw * 0.35, (totalH * 0.9) / 2, 0, "wall");
    addBox(bw * 0.42, totalH * 0.85, bd * 0.28, mats.glass, 0, (totalH * 0.85) / 2, -bd * 0.3, "glass");
    addBox(bw * 0.44, fh * 0.78, bd * 0.24, mats.wood, 0, fh + fh * 0.45, bd * 0.22, "wall");
    addBox(bw * 0.42, 0.08, 0.1, mats.led, 0, fh + 0.08, bd * 0.32, "trim");
    addBox(wingW * 1.18, 0.28, bd * 0.94, mats.roof, -bw * 0.35, totalH + 0.14, 0, "roof");
    addBox(wingW * 1.18, 0.28, bd * 0.94, mats.roof, bw * 0.35, totalH * 0.9 + 0.14, 0, "roof");

  } else {
    // parametric-fin-tower
    addBox(bw * 0.96, fh, bd * 0.84, mats.stone, 0, fh / 2, -bd * 0.04, "wall");
    addBox(bw * 0.44, 0.24, bd * 0.45, mats.darkMetal, -bw * 0.32, fh * 0.88, bd * 0.36, "trim");
    const upperH = fh * Math.max(1, fl - 1);
    const upperY = fh + upperH / 2;
    addBox(bw * 0.68, upperH, bd * 0.68, mats.wall, bw * 0.1, upperY, -bd * 0.06, "wall");
    addLouvers(bw * 0.72, upperH * 0.96, 11, bw * 0.1, upperY, bd * 0.3);
    const roof = addBox(bw * 0.82, 0.32, bd * 0.8, mats.roof, bw * 0.1, fh + upperH + 0.28, -bd * 0.04, "roof");
    roof.rotation.z = 0.08;
    addSolarPergola(bw * 0.46, bd * 0.42, bw * 0.1, fh + upperH + 0.72, -bd * 0.06);
  }

  // Front setback infinity lap pool + landscaped planter
  const poolW = plotW * 0.44, poolD = plotD * 0.22, pz = plotD * 0.34;
  addBox(poolW + 0.4, 0.22, poolD + 0.4, mats.stone, -plotW * 0.16, 0.11, pz, "trim");
  addBox(poolW, 0.24, poolD, mats.water, -plotW * 0.16, 0.12, pz, "water");
  addBox(plotW * 0.28, 0.45, poolD * 0.85, mats.stone, plotW * 0.26, 0.225, pz, "trim");
  addBox(plotW * 0.24, 0.55, poolD * 0.65, mats.foliage, plotW * 0.26, 0.65, pz, "landscape");

  return group;
}
// ==================== BUILDSPHERE 3D AUTH GATE ====================
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[6-9]\d{9}$/;
let isRegisterMode = false;

function isValidEmailOrPhone(input) {
  const val = input.trim().toLowerCase();
  if (EMAIL_RE.test(val)) return true;
  const digits = val.replace(/[\s\-]/g, "").replace(/^\+91/, "");
  return PHONE_RE.test(digits);
}

function initAuthGate() {
  const overlay = document.getElementById("auth-overlay");
  const form = document.getElementById("auth-form");
  const idInput = document.getElementById("auth-identifier");
  const pwInput = document.getElementById("auth-password");
  const errEl = document.getElementById("auth-error");
  const submitBtn = document.getElementById("auth-submit-btn");
  const subtitle = document.getElementById("auth-subtitle");
  const toggleText = document.getElementById("auth-toggle-text");
  const toggleBtn = document.getElementById("auth-toggle-btn");

  if (!overlay || !form) return;

  // Keep user logged in during the current browser session
  if (sessionStorage.getItem("buildsphere_token")) {
    overlay.classList.add("hidden");
  }

  toggleBtn.addEventListener("click", () => {
    isRegisterMode = !isRegisterMode;
    errEl.textContent = "";
    submitBtn.textContent = isRegisterMode ? "Create Account & Enter" : "Login to BuildSphere 3D";
    subtitle.textContent = isRegisterMode
      ? "Register with your Email ID or 10-digit Phone"
      : "Sign in with your Email ID or Phone Number";
    toggleText.textContent = isRegisterMode ? "Already have an account?" : "New to BuildSphere 3D?";
    toggleBtn.textContent = isRegisterMode ? "Sign In" : "Create Account";
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errEl.textContent = "";

    const identifier = idInput.value.trim();
    const password = pwInput.value;

    if (!isValidEmailOrPhone(identifier)) {
      errEl.textContent = "Please enter a valid Email ID or 10-digit mobile number.";
      return;
    }
    if (password.length < 6) {
      errEl.textContent = "Password must be at least 6 characters.";
      return;
    }

    const endpoint = isRegisterMode ? "/api/register" : "/api/login";

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password })
      });
      const result = await res.json();

      if (!res.ok) {
        errEl.textContent = result.detail || "Invalid Email/Phone or Password.";
        return;
      }

      // Both Email/Phone and Password verified -> Enter BuildSphere 3D
      sessionStorage.setItem("buildsphere_token", result.token);
      sessionStorage.setItem("buildsphere_user", result.user);
      overlay.classList.add("hidden");
    } catch (err) {
      errEl.textContent = "Cannot reach FastAPI server. Make sure Uvicorn is running.";
    }
  });
}
// ==================== BUILDSPHERE 3D CLEAN LOGIN & CREATE ACCOUNT ====================
(function initBuildSphereLogin() {
  const STORAGE_KEY = "buildsphere_accounts_v1";
  const SESSION_KEY = "buildsphere_logged_user";

  function getAccounts() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      return {};
    }
  }

  function saveAccounts(accounts) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts));
  }

  document.addEventListener("DOMContentLoaded", () => {
    const overlay = document.getElementById("auth-overlay");
    const tabLogin = document.getElementById("bs-tab-login");
    const tabCreate = document.getElementById("bs-tab-create");
    const loginForm = document.getElementById("bs-login-form");
    const createForm = document.getElementById("bs-create-form");

    const loginUser = document.getElementById("bs-login-user");
    const loginPass = document.getElementById("bs-login-pass");
    const loginMsg = document.getElementById("bs-login-msg");

    const createUser = document.getElementById("bs-create-user");
    const createPass = document.getElementById("bs-create-pass");
    const createMsg = document.getElementById("bs-create-msg");

    if (!overlay || !loginForm || !createForm) return;

    // Unlock automatically if already logged in this session
    if (sessionStorage.getItem(SESSION_KEY)) {
      overlay.classList.add("hidden");
    }

    function setMsg(el, text, type) {
      el.textContent = text;
      el.className = "bs-auth-msg " + (type || "");
    }

    function switchTab(mode) {
      const isLogin = mode === "login";
      tabLogin.classList.toggle("active", isLogin);
      tabCreate.classList.toggle("active", !isLogin);
      loginForm.classList.toggle("hidden", !isLogin);
      createForm.classList.toggle("hidden", isLogin);
      setMsg(loginMsg, "", "");
      setMsg(createMsg, "", "");
    }

    tabLogin.addEventListener("click", () => switchTab("login"));
    tabCreate.addEventListener("click", () => switchTab("create"));

    // Show / Hide password buttons
    document.querySelectorAll(".bs-eye-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.target);
        if (!target) return;
        const hidden = target.type === "password";
        target.type = hidden ? "text" : "password";
        btn.textContent = hidden ? "Hide" : "Show";
      });
    });

    // 1. CREATE ACCOUNT (No minimum length limits -> redirects to Login tab)
    createForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const rawUser = createUser.value.trim();
      const key = rawUser.toLowerCase();
      const password = createPass.value;

      if (!rawUser || !password) {
        setMsg(createMsg, "Enter a username and password.", "error");
        return;
      }

      const accounts = getAccounts();
      if (accounts[key]) {
        setMsg(createMsg, "Username already exists. Switch to Login.", "error");
        return;
      }

      accounts[key] = { name: rawUser, password: password };
      saveAccounts(accounts);

      // Clear create inputs, switch to Login screen, and pre-fill username
      createUser.value = "";
      createPass.value = "";
      switchTab("login");
      loginUser.value = rawUser;
      loginPass.value = "";
      loginPass.focus();
      setMsg(loginMsg, "Account created! Enter your password to login.", "success");
    });

    // 2. LOGIN (Direct entry into BuildSphere 3D)
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const rawUser = loginUser.value.trim();
      const key = rawUser.toLowerCase();
      const password = loginPass.value;

      if (!rawUser || !password) {
        setMsg(loginMsg, "Enter both username and password.", "error");
        return;
      }

      const accounts = getAccounts();
      if (!accounts[key]) {
        setMsg(loginMsg, "Account not found. Create an account first.", "error");
        return;
      }
      if (accounts[key].password !== password) {
        setMsg(loginMsg, "Incorrect password.", "error");
        return;
      }

      sessionStorage.setItem(SESSION_KEY, accounts[key].name);
      overlay.classList.add("hidden");
    });
  });

  window.logoutBuildSphere = function () {
    sessionStorage.removeItem(SESSION_KEY);
    const overlay = document.getElementById("auth-overlay");
    if (overlay) overlay.classList.remove("hidden");
  };
})();



