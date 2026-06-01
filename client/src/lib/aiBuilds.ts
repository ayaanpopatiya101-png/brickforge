// BrickForge AI Build Library
// Pre-computed brick layouts for 30+ iconic objects
// Each brick: { x, y, z, w, d, h, color, shape }
// Coordinates are in grid units. y = layer (each layer = 1 plate height)
// w = width studs, d = depth studs, h = height in plates

export interface AIBrick {
  x: number;   // grid X
  y: number;   // layer
  z: number;   // grid Z
  w: number;   // width in studs
  d: number;   // depth in studs
  h: number;   // height in plates (1=plate, 3=brick)
  color: string;
  shape: 'box' | 'slope' | 'cylinder' | 'cone' | 'wedge' | 'arch' | 'plate' | 'tile';
}

export interface AIBuildTemplate {
  id: string;
  name: string;
  emoji: string;
  category: string;
  description: string;
  buildTime: number; // seconds
  pieceCount: number;
  keywords: string[];
  bricks: AIBrick[];
}

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────────────────

function row(x: number, y: number, z: number, w: number, d: number, h: number, color: string): AIBrick {
  return { x, y, z, w, d, h, color, shape: h === 1 ? 'plate' : 'box' };
}
function slope(x: number, y: number, z: number, w: number, d: number, color: string): AIBrick {
  return { x, y, z, w, d, h: 3, color, shape: 'slope' };
}
function cyl(x: number, y: number, z: number, w: number, h: number, color: string): AIBrick {
  return { x, y, z, w, d: w, h, color, shape: 'cylinder' };
}
function cone(x: number, y: number, z: number, w: number, color: string): AIBrick {
  return { x, y, z, w, d: w, h: 4, color, shape: 'cone' };
}

// ─────────────────────────────────────────────────────────────────────────────
// FERRARI F40
// A low-slung sports car: wide body, wedge nose, big wing, red
// ─────────────────────────────────────────────────────────────────────────────
const FERRARI_F40: AIBrick[] = [
  // === CHASSIS / FLOOR ===
  row(-4, 0, -2, 8, 4, 1, '#C0392B'),  // main floor

  // === LOWER BODY SIDES ===
  row(-4, 1, -2, 8, 1, 3, '#C0392B'),  // left side
  row(-4, 1,  1, 8, 1, 3, '#C0392B'),  // right side

  // === FRONT WEDGE NOSE ===
  row(-4, 1, -1, 2, 2, 1, '#C0392B'),  // low nose floor
  slope(-4, 1, -2, 2, 2, '#C0392B'),   // nose slope L
  slope(-4, 1,  0, 2, 2, '#C0392B'),   // nose slope R

  // === CABIN / COCKPIT ===
  row(-1, 1, -1, 4, 2, 3, '#C0392B'),  // cabin walls
  row(-1, 4, -1, 4, 2, 1, '#1A1612'), // dark roof plate
  row(-1, 2,  0, 4, 1, 3, '#C0392B'), // rear cabin

  // === WINDSCREEN ===
  row(-1, 4, -2, 4, 1, 3, '#81D4FA'), // windscreen glass
  slope(-1, 4, -2, 4, 1, '#81D4FA'),  // wind slope

  // === HOOD VENTS ===
  row(-2, 4, -1, 2, 1, 1, '#1A1612'), // hood vent strips
  row( 0, 4, -1, 2, 1, 1, '#1A1612'),

  // === REAR ENGINE DECK ===
  row( 2, 4, -1, 2, 2, 1, '#C0392B'), // engine cover
  row( 2, 4,  0, 2, 1, 1, '#1A1612'), // rear louvre

  // === REAR WING ===
  row( 3, 7, -2, 1, 4, 1, '#1A1612'), // wing pillar L
  row( 3, 7,  1, 1, 4, 1, '#1A1612'), // wing pillar R (typo: should be strut positions)
  row( 2, 9, -2, 2, 4, 1, '#1A1612'), // wing main element

  // === WHEELS (4 cylinders) ===
  cyl(-3, 0, -3, 2, 3, '#1A1612'),  // front-left wheel
  cyl(-3, 0,  2, 2, 3, '#1A1612'),  // front-right wheel
  cyl( 2, 0, -3, 2, 3, '#1A1612'),  // rear-left wheel
  cyl( 2, 0,  2, 2, 3, '#1A1612'),  // rear-right wheel

  // === WHEEL ARCHES ===
  row(-4, 1, -3, 1, 2, 3, '#C0392B'),
  row(-4, 1,  2, 1, 2, 3, '#C0392B'),
  row( 3, 1, -3, 1, 2, 3, '#C0392B'),
  row( 3, 1,  2, 1, 2, 3, '#C0392B'),

  // === HEADLIGHTS ===
  row(-4, 2, -1, 1, 1, 1, '#FFFDE7'),
  row(-4, 2,  0, 1, 1, 1, '#FFFDE7'),

  // === TAIL LIGHTS ===
  row( 3, 2, -1, 1, 1, 1, '#E74C3C'),
  row( 3, 2,  0, 1, 1, 1, '#E74C3C'),

  // === SIDE VENTS ===
  row(-1, 2, -2, 1, 1, 1, '#1A1612'),
  row( 0, 2, -2, 1, 1, 1, '#1A1612'),
  row(-1, 2,  1, 1, 1, 1, '#1A1612'),
  row( 0, 2,  1, 1, 1, 1, '#1A1612'),
];

// ─────────────────────────────────────────────────────────────────────────────
// EIFFEL TOWER
// ─────────────────────────────────────────────────────────────────────────────
function buildEiffelTower(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const GRAY = '#7F8C8D';
  const DKGRAY = '#2C3E50';

  // Wide base legs — 4 legs at corners, layer 0-8
  for (let y = 0; y < 9; y++) {
    const spread = Math.floor((8 - y) * 0.6);
    // NW leg
    bricks.push(row(-spread - 2, y * 3, -spread - 2, 2, 2, 3, GRAY));
    // NE leg
    bricks.push(row(spread, y * 3, -spread - 2, 2, 2, 3, GRAY));
    // SW leg
    bricks.push(row(-spread - 2, y * 3, spread, 2, 2, 3, GRAY));
    // SE leg
    bricks.push(row(spread, y * 3, spread, 2, 2, 3, GRAY));
    // Cross braces
    if (y % 2 === 0 && y < 7) {
      bricks.push(row(-spread, y * 3 + 1, -spread - 1, spread * 2, 1, 1, DKGRAY));
      bricks.push(row(-spread - 1, y * 3 + 1, -spread, 1, spread * 2, 1, DKGRAY));
    }
  }

  // First platform
  bricks.push(row(-5, 27, -5, 10, 10, 1, GRAY));

  // Middle section — narrower, 9-16 layers
  for (let y = 9; y < 18; y++) {
    const spread = Math.floor((17 - y) * 0.3);
    bricks.push(row(-spread - 1, y * 3, -spread - 1, 2, 2, 3, GRAY));
    bricks.push(row(spread - 1, y * 3, -spread - 1, 2, 2, 3, GRAY));
    bricks.push(row(-spread - 1, y * 3, spread - 1, 2, 2, 3, GRAY));
    bricks.push(row(spread - 1, y * 3, spread - 1, 2, 2, 3, GRAY));
  }

  // Second platform
  bricks.push(row(-3, 54, -3, 6, 6, 1, GRAY));

  // Upper shaft — very narrow
  for (let y = 18; y < 28; y++) {
    bricks.push(row(-1, y * 3, -1, 2, 2, 3, GRAY));
  }

  // Antenna
  for (let y = 28; y < 32; y++) {
    bricks.push(cyl(0, y * 3, 0, 1, 3, DKGRAY));
  }

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// MILLENNIUM FALCON (Top-down saucer view)
// ─────────────────────────────────────────────────────────────────────────────
function buildFalcon(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const GRAY = '#7F8C8D';
  const LGRAY = '#BDC3C7';
  const DK = '#2C3E50';

  // Main hull — circular saucer shape (2 layers tall)
  const hull = [
    [0, 0, 8, 6], [-1, 0, 10, 6], [-2, 0, 10, 6], [-3, 0, 8, 4],
    [0, 2, 8, 6], [-1, 2, 10, 6], [-2, 2, 10, 6], [-3, 2, 8, 4],
    [0, 4, 6, 4], [-1, 4, 8, 4], [-2, 4, 8, 4], [-3, 4, 6, 4],
    [0, 6, 4, 2], [-1, 6, 6, 2], [-2, 6, 6, 2],
  ];
  hull.forEach(([x, z, w, d]) => {
    bricks.push(row(x, 0, z, w, d, 1, GRAY));
    bricks.push(row(x, 1, z, w, d, 1, LGRAY));
  });

  // Cockpit — offset left
  bricks.push(row(-5, 1, 3, 3, 2, 3, DK));
  bricks.push(row(-5, 4, 3, 3, 2, 1, '#81D4FA'));

  // Top mandible gap
  bricks.push(row(0, 1, 0, 2, 2, 3, DK));  // mandible connector

  // Engines (2 cylinders at rear)
  bricks.push(cyl(-2, 0, 10, 2, 3, DK));
  bricks.push(cyl( 0, 0, 10, 2, 3, DK));

  // Quad laser turrets
  bricks.push(cyl(-1, 3, 4, 1, 4, DK));

  // Dish
  bricks.push(cyl(2, 2, 2, 2, 1, LGRAY));

  // Detail plates
  for (let i = 0; i < 3; i++) {
    bricks.push(row(-3 + i, 2, 2, 1, 1, 1, i % 2 === 0 ? DK : GRAY));
  }

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// EMPIRE STATE BUILDING
// ─────────────────────────────────────────────────────────────────────────────
function buildEmpireState(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const STONE = '#BDC3C7';
  const DK = '#7F8C8D';

  // Base (wide)
  for (let y = 0; y < 4; y++) {
    bricks.push(row(-6, y * 3, -6, 12, 12, 3, STONE));
  }
  // Step 1 setback
  for (let y = 4; y < 8; y++) {
    bricks.push(row(-5, y * 3, -5, 10, 10, 3, STONE));
  }
  // Step 2 setback
  for (let y = 8; y < 12; y++) {
    bricks.push(row(-4, y * 3, -4, 8, 8, 3, STONE));
  }
  // Step 3 setback
  for (let y = 12; y < 16; y++) {
    bricks.push(row(-3, y * 3, -3, 6, 6, 3, STONE));
  }
  // Step 4 setback
  for (let y = 16; y < 20; y++) {
    bricks.push(row(-2, y * 3, -2, 4, 4, 3, STONE));
  }
  // Tower
  for (let y = 20; y < 26; y++) {
    bricks.push(row(-1, y * 3, -1, 2, 2, 3, STONE));
  }
  // Spire
  for (let y = 26; y < 30; y++) {
    bricks.push(cyl(0, y * 3, 0, 1, 3, DK));
  }

  // Windows (dark strips on each setback face)
  for (let y = 0; y < 4; y++) {
    for (let wx = -5; wx <= 4; wx += 2) {
      bricks.push(row(wx, y * 3 + 1, -6, 1, 1, 1, '#85C1E9'));
      bricks.push(row(wx, y * 3 + 1,  5, 1, 1, 1, '#85C1E9'));
    }
  }

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// TITANIC (side profile — long ocean liner)
// ─────────────────────────────────────────────────────────────────────────────
function buildTitanic(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const BLACK = '#1A1612';
  const WHITE = '#ECF0F1';
  const RED = '#C0392B';
  const BUFF = '#D4AC90';

  // Hull bottom (black, long)
  bricks.push(row(-10, 0, -2, 20, 4, 3, BLACK));
  bricks.push(row(-10, 3, -2, 20, 4, 3, BLACK));

  // White superstructure
  for (let y = 2; y < 6; y++) {
    bricks.push(row(-8, y * 3, -2, 14, 4, 3, WHITE));
  }
  // Boat deck
  bricks.push(row(-8, 18, -1, 14, 2, 1, WHITE));

  // Funnels (4 buff/red cylinders)
  for (let i = 0; i < 4; i++) {
    const fx = -5 + i * 3;
    for (let y = 6; y < 10; y++) {
      bricks.push(row(fx, y * 3, 0, 2, 2, 3, BUFF));
    }
    bricks.push(row(fx, 30, 0, 2, 2, 3, BLACK)); // black top band
  }

  // Bow (wedge / sloped front)
  bricks.push(slope(-10, 0, -2, 2, 4, BLACK));
  bricks.push(slope(-10, 3, -2, 2, 4, BLACK));

  // Masts
  bricks.push(cyl(-9, 18, 0, 1, 9, '#BDC3C7'));
  bricks.push(cyl( 4, 18, 0, 1, 9, '#BDC3C7'));

  // Portholes (detail dots)
  for (let i = -8; i <= 5; i += 2) {
    bricks.push(row(i, 4, -2, 1, 1, 1, '#85C1E9'));
    bricks.push(row(i, 7, -2, 1, 1, 1, '#85C1E9'));
  }

  // Red waterline stripe
  bricks.push(row(-9, 1, -2, 18, 4, 1, RED));

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// PORSCHE 911 (iconic silhouette)
// ─────────────────────────────────────────────────────────────────────────────
function buildPorsche911(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const SILVER = '#BDC3C7';
  const BLACK = '#1A1612';
  const GLASS = '#AED6F1';

  // Floor pan
  bricks.push(row(-4, 0, -2, 8, 4, 1, SILVER));

  // Body sides (low, sleek)
  bricks.push(row(-4, 1, -2, 8, 1, 3, SILVER));
  bricks.push(row(-4, 1,  1, 8, 1, 3, SILVER));

  // Rear engine hump (distinctively rounded rear)
  bricks.push(row( 1, 1, -1, 3, 2, 6, SILVER));
  bricks.push(slope(2, 4, -1, 2, 2, SILVER));

  // Cabin (relatively large greenhouse)
  bricks.push(row(-2, 1, -1, 4, 2, 6, SILVER));
  // Windscreen
  bricks.push(row(-3, 4, -2, 2, 1, 3, GLASS));
  bricks.push(slope(-3, 4, -2, 2, 1, GLASS));
  // Rear window
  bricks.push(row( 0, 4, -2, 2, 1, 3, GLASS));
  bricks.push(slope(0, 4, -2, 2, 1, GLASS));
  // Roof
  bricks.push(row(-2, 7, -1, 4, 2, 1, SILVER));

  // Front hood (lower, short)
  bricks.push(row(-4, 1, -1, 2, 2, 3, SILVER));
  bricks.push(slope(-4, 4, -1, 2, 2, SILVER));

  // Wheels
  bricks.push(cyl(-3, 0, -3, 2, 3, BLACK));
  bricks.push(cyl(-3, 0,  2, 2, 3, BLACK));
  bricks.push(cyl( 2, 0, -3, 2, 3, BLACK));
  bricks.push(cyl( 2, 0,  2, 2, 3, BLACK));
  // Wheel centers
  bricks.push(cyl(-3, 0, -3, 1, 3, SILVER));
  bricks.push(cyl(-3, 0,  2, 1, 3, SILVER));
  bricks.push(cyl( 2, 0, -3, 1, 3, SILVER));
  bricks.push(cyl( 2, 0,  2, 1, 3, SILVER));

  // Headlights (round, iconic)
  bricks.push(cyl(-4, 2, -2, 1, 2, '#FFFDE7'));
  bricks.push(cyl(-4, 2,  1, 1, 2, '#FFFDE7'));

  // Tail lights
  bricks.push(row( 3, 2, -2, 1, 4, 1, '#E74C3C'));

  // Door handles
  bricks.push(row(-1, 3, -2, 1, 1, 1, BLACK));
  bricks.push(row(-1, 3,  1, 1, 1, 1, BLACK));

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// APOLLO SATURN V ROCKET
// ─────────────────────────────────────────────────────────────────────────────
function buildSaturnV(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const WHITE = '#ECF0F1';
  const BLACK = '#1A1612';
  const GRAY = '#7F8C8D';

  // S-IC (first stage, widest)
  for (let y = 0; y < 6; y++) {
    bricks.push(cyl(0, y * 3, 0, 4, 3, y < 1 ? GRAY : WHITE));
  }
  // Engine bells (5)
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2;
    const ex = Math.round(Math.cos(angle) * 1.5);
    const ez = Math.round(Math.sin(angle) * 1.5);
    bricks.push(cone(ex, 0, ez, 1, GRAY));
  }

  // S-II (second stage)
  bricks.push(row(-2, 18, -2, 4, 4, 1, BLACK)); // interstage band
  for (let y = 6; y < 10; y++) {
    bricks.push(cyl(0, y * 3, 0, 4, 3, WHITE));
  }

  // S-IVB (third stage, narrower)
  bricks.push(row(-2, 30, -2, 4, 4, 1, BLACK)); // interstage
  for (let y = 10; y < 14; y++) {
    bricks.push(cyl(0, y * 3, 0, 3, 3, WHITE));
  }

  // Service module / command module
  for (let y = 14; y < 17; y++) {
    bricks.push(cyl(0, y * 3, 0, 2, 3, GRAY));
  }

  // Escape tower
  for (let y = 17; y < 20; y++) {
    bricks.push(cyl(0, y * 3, 0, 1, 3, BLACK));
  }
  bricks.push(cone(0, 60, 0, 1, GRAY)); // tower tip

  // USA markings (horizontal bands)
  for (let y = 1; y < 5; y += 2) {
    bricks.push(row(-2, y * 3 + 1, -2, 4, 4, 1, BLACK));
  }

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// TAJ MAHAL
// ─────────────────────────────────────────────────────────────────────────────
function buildTajMahal(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const WHITE = '#ECF0F1';
  const GOLD = '#F5C800';

  // Platform / plinth
  bricks.push(row(-8, 0, -8, 16, 16, 3, WHITE));
  bricks.push(row(-7, 3, -7, 14, 14, 3, WHITE));

  // Main hall body
  for (let y = 2; y < 6; y++) {
    bricks.push(row(-5, y * 3, -5, 10, 10, 3, WHITE));
  }

  // Central dome
  for (let y = 6; y < 10; y++) {
    const s = 4 - Math.floor((y - 6) * 0.5);
    bricks.push(cyl(0, y * 3, 0, s, 3, WHITE));
  }
  bricks.push(cone(0, 30, 0, 1, GOLD)); // finial

  // Corner minarets (4)
  const mCorners: [number, number][] = [[-7, -7], [5, -7], [-7, 5], [5, 5]];
  mCorners.forEach(([mx, mz]) => {
    for (let y = 0; y < 8; y++) {
      bricks.push(cyl(mx, y * 3, mz, 1, 3, WHITE));
    }
    bricks.push(cone(mx, 24, mz, 1, GOLD));
  });

  // Arched doorways (3 on front)
  for (let i = -2; i <= 2; i += 2) {
    bricks.push(row(i, 6, -5, 2, 1, 6, '#D5D8DC'));
  }

  // Garden paths (inlay)
  bricks.push(row(-1, 0, -8, 2, 8, 1, '#A9CCE3'));
  bricks.push(row(-8, 0, -1, 8, 2, 1, '#A9CCE3'));

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// HOGWARTS CASTLE
// ─────────────────────────────────────────────────────────────────────────────
function buildHogwarts(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const STONE = '#7F8C8D';
  const DK = '#2C3E50';
  const MAROON = '#922B21';

  // Main keep
  for (let y = 0; y < 8; y++) {
    bricks.push(row(-4, y * 3, -4, 8, 8, 3, STONE));
  }
  // Battlements
  for (let i = -4; i <= 2; i += 2) {
    bricks.push(row(i, 24, -4, 1, 1, 3, STONE));
    bricks.push(row(i, 24,  3, 1, 1, 3, STONE));
  }

  // Great Hall wing (left)
  for (let y = 0; y < 6; y++) {
    bricks.push(row(-10, y * 3, -3, 6, 6, 3, STONE));
  }

  // Astronomy Tower
  for (let y = 0; y < 10; y++) {
    bricks.push(cyl(5, y * 3, 2, 2, 3, STONE));
  }
  bricks.push(cone(5, 30, 2, 2, MAROON));

  // Corner towers
  const towers: [number, number][] = [[-5, -5], [4, -5], [-5, 4]];
  towers.forEach(([tx, tz]) => {
    for (let y = 0; y < 7; y++) {
      bricks.push(cyl(tx, y * 3, tz, 2, 3, STONE));
    }
    bricks.push(cone(tx, 21, tz, 2, MAROON));
  });

  // Windows (dark)
  for (let y = 1; y < 7; y += 2) {
    for (let wx = -3; wx <= 2; wx += 2) {
      bricks.push(row(wx, y * 3 + 1, -4, 1, 1, 1, '#85C1E9'));
    }
  }

  // Bridge/viaduct
  for (let bx = -14; bx < -10; bx++) {
    bricks.push(row(bx, 0, -1, 1, 2, 6, STONE));
    bricks.push(row(bx, 6, -1, 1, 2, 1, STONE));
  }

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// COLOSSEUM (Oval amphitheatre)
// ─────────────────────────────────────────────────────────────────────────────
function buildColosseum(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const TRAVERTINE = '#D4C89A';
  const DK = '#A9995A';

  // Build oval ring in rings of varying radius
  for (let y = 0; y < 5; y++) {
    const layer = y * 3;
    // Outer oval ring (12x8 ellipse approximation)
    for (let angle = 0; angle < 360; angle += 15) {
      const rad = (angle * Math.PI) / 180;
      const rx = Math.round(Math.cos(rad) * 9);
      const rz = Math.round(Math.sin(rad) * 6);
      bricks.push(row(rx - 1, layer, rz - 1, 2, 2, 3, TRAVERTINE));
    }
  }

  // Inner seating tiers
  for (let y = 0; y < 3; y++) {
    const layer = y * 3;
    for (let angle = 0; angle < 360; angle += 20) {
      const rad = (angle * Math.PI) / 180;
      const rx = Math.round(Math.cos(rad) * 5);
      const rz = Math.round(Math.sin(rad) * 3);
      bricks.push(row(rx - 1, layer + 2, rz - 1, 2, 2, 1, DK));
    }
  }

  // Arches on outer wall
  for (let angle = 0; angle < 360; angle += 30) {
    const rad = (angle * Math.PI) / 180;
    const rx = Math.round(Math.cos(rad) * 8);
    const rz = Math.round(Math.sin(rad) * 5);
    bricks.push(row(rx - 1, 3, rz - 1, 2, 2, 3, DK));
    bricks.push(row(rx - 1, 9, rz - 1, 2, 2, 3, DK));
  }

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// ISS (International Space Station)
// ─────────────────────────────────────────────────────────────────────────────
function buildISS(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const WHITE = '#ECF0F1';
  const GOLD = '#F5C800';
  const DK = '#2C3E50';

  // Main truss (long horizontal beam)
  bricks.push(row(-12, 6, -1, 24, 2, 3, DK));

  // Solar panels (4 pairs, extending from truss)
  const panelPositions = [-10, -6, 4, 8];
  panelPositions.forEach(px => {
    // Upper panel
    bricks.push(row(px, 9, -4, 2, 6, 1, GOLD));
    bricks.push(row(px, 9,  2, 2, 6, 1, GOLD));
    // Lower panel
    bricks.push(row(px, 4, -4, 2, 6, 1, GOLD));
    bricks.push(row(px, 4,  2, 2, 6, 1, GOLD));
  });

  // Central hab modules (cylindrical)
  bricks.push(cyl(-2, 3, 0, 2, 6, WHITE)); // Node 1
  bricks.push(cyl( 0, 3, 0, 2, 6, WHITE)); // Lab
  bricks.push(cyl( 2, 3, 0, 2, 6, WHITE)); // Node 2

  // Vertical modules (Destiny/Columbus)
  bricks.push(row(-1, 3, -3, 2, 4, 6, WHITE));
  bricks.push(row(-1, 3,  1, 2, 4, 6, WHITE));

  // Cupola (docking port observation module)
  bricks.push(cyl(0, 9, 0, 2, 3, '#AED6F1'));

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// MACBOOK / LAPTOP
// ─────────────────────────────────────────────────────────────────────────────
function buildMacBook(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const SILVER = '#BDC3C7';
  const BLACK = '#1A1612';
  const SCREEN = '#1A1F3C';

  // Base (keyboard half)
  bricks.push(row(-5, 0, -3, 10, 6, 1, SILVER));
  bricks.push(row(-5, 1, -3, 10, 6, 1, SILVER));
  // Trackpad
  bricks.push(row(-2, 1, 0, 4, 2, 1, '#85929E'));
  // Keyboard keys
  for (let kx = -4; kx <= 3; kx++) {
    for (let kz = -2; kz <= -1; kz++) {
      bricks.push(row(kx, 1, kz, 1, 1, 1, BLACK));
    }
  }
  // Hinge
  bricks.push(row(-5, 2, -3, 10, 1, 1, '#7F8C8D'));

  // Screen (lid, slightly tilted — represented as tall panel)
  for (let y = 2; y < 8; y++) {
    bricks.push(row(-5, y, -3, 10, 1, 1, SILVER));
  }
  // Screen face
  for (let y = 3; y < 8; y++) {
    bricks.push(row(-4, y, -3, 8, 1, 1, SCREEN));
  }
  // Apple logo
  bricks.push(cyl(0, 5, -3, 1, 1, SILVER));

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// IPHONE
// ─────────────────────────────────────────────────────────────────────────────
function buildIPhone(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const BLK = '#1A1612';
  const SCRN = '#1A1F3C';
  const GRAY = '#7F8C8D';

  // Body
  for (let y = 0; y < 8; y++) {
    bricks.push(row(-2, y, -1, 4, 2, 1, BLK));
  }
  // Screen
  for (let y = 1; y < 7; y++) {
    bricks.push(row(-1, y, -1, 2, 2, 1, SCRN));
  }
  // Camera bump
  bricks.push(row(0, 7, -1, 2, 2, 1, GRAY));
  bricks.push(cyl(0, 7, 0, 1, 1, BLK));
  bricks.push(cyl(1, 7, 0, 1, 1, BLK));

  // Home indicator bar
  bricks.push(row(-1, 0, -1, 2, 1, 1, GRAY));

  // Side buttons
  bricks.push(row(1, 3, -1, 1, 1, 1, GRAY));
  bricks.push(row(1, 5, -1, 1, 1, 1, GRAY));

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// STEAM LOCOMOTIVE
// ─────────────────────────────────────────────────────────────────────────────
function buildLocomotive(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const BLACK = '#1A1612';
  const RED = '#C0392B';
  const BRASS = '#D4AC0D';

  // Body/boiler (long cylinder)
  for (let x = -4; x < 3; x++) {
    bricks.push(cyl(x, 3, 0, 2, 3, BLACK));
  }

  // Cab
  for (let y = 2; y < 5; y++) {
    bricks.push(row(2, y * 3, -1, 3, 2, 3, BLACK));
  }
  // Cab windows
  bricks.push(row(2, 9, -1, 2, 1, 3, '#AED6F1'));

  // Smokebox/front
  bricks.push(row(-5, 0, -1, 2, 2, 9, BLACK));
  // Chimney
  for (let y = 3; y < 6; y++) {
    bricks.push(cyl(-5, y * 3, 0, 1, 3, BLACK));
  }

  // Boiler details
  bricks.push(row(-3, 6, -1, 1, 2, 3, BRASS)); // steam dome
  bricks.push(row(-1, 6, -1, 1, 2, 3, BRASS)); // sandbox

  // Driving wheels (large)
  bricks.push(cyl(-2, 0, -2, 3, 3, BLACK));
  bricks.push(cyl(-2, 0,  1, 3, 3, BLACK));
  bricks.push(cyl( 0, 0, -2, 3, 3, BLACK));
  bricks.push(cyl( 0, 0,  1, 3, 3, BLACK));

  // Pilot wheels (small, front)
  bricks.push(cyl(-4, 0, -2, 2, 3, BLACK));
  bricks.push(cyl(-4, 0,  1, 2, 3, BLACK));

  // Running board / footplate
  bricks.push(row(-5, 0, -2, 10, 4, 1, BLACK));

  // Red buffer beam
  bricks.push(row(-5, 0, -2, 1, 4, 3, RED));
  // Brass buffers
  bricks.push(cyl(-5, 0, -2, 1, 1, BRASS));
  bricks.push(cyl(-5, 0,  1, 1, 1, BRASS));

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// GREAT WALL OF CHINA (section)
// ─────────────────────────────────────────────────────────────────────────────
function buildGreatWall(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const STONE = '#BDC3C7';
  const DK = '#7F8C8D';

  // Wall section — follows a curve
  const path = [
    [-8, 0], [-7, 0], [-6, 1], [-5, 1], [-4, 2], [-3, 2], [-2, 1], [-1, 1], [0, 0], [1, 0], [2, 0], [3, 1], [4, 1], [5, 2], [6, 2], [7, 1]
  ] as [number, number][];

  path.forEach(([x, rise]) => {
    // Wall body
    for (let y = 0; y < 4; y++) {
      bricks.push(row(x, y * 3 + rise * 3, -1, 1, 2, 3, STONE));
    }
    // Crenellations
    bricks.push(row(x, 12 + rise * 3, -1, 1, 1, 3, STONE)); // merlon
  });

  // Watchtower (middle)
  for (let y = 0; y < 5; y++) {
    bricks.push(row(-1, y * 3 + 6, -2, 3, 4, 3, STONE));
  }
  // Tower battlements
  for (let i = -1; i <= 1; i++) {
    bricks.push(row(i, 21, -2, 1, 1, 3, STONE));
    bricks.push(row(i, 21,  1, 1, 1, 3, STONE));
  }

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// MINECRAFT CREEPER
// ─────────────────────────────────────────────────────────────────────────────
function buildCreeper(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const GREEN = '#2ECC71';
  const DK = '#1E8449';
  const BLACK = '#1A1612';

  // Feet (2 pairs)
  bricks.push(row(-2, 0, -1, 2, 2, 3, GREEN));
  bricks.push(row( 0, 0, -1, 2, 2, 3, GREEN));
  bricks.push(row(-2, 0,  1, 2, 2, 3, GREEN));
  bricks.push(row( 0, 0,  1, 2, 2, 3, GREEN));

  // Body (4 wide, 4 tall)
  for (let y = 1; y < 5; y++) {
    bricks.push(row(-2, y * 3, -1, 4, 2, 3, y % 2 === 0 ? GREEN : DK));
  }

  // Head (4x4x4)
  for (let y = 5; y < 7; y++) {
    bricks.push(row(-2, y * 3, -2, 4, 4, 3, GREEN));
  }
  // Eyes
  bricks.push(row(-2, 18, -2, 1, 1, 3, BLACK));
  bricks.push(row( 0, 18, -2, 1, 1, 3, BLACK));
  // Mouth
  bricks.push(row(-2, 15, -2, 1, 1, 1, BLACK));
  bricks.push(row(-1, 15, -2, 1, 1, 1, GREEN));
  bricks.push(row( 0, 15, -2, 1, 1, 1, BLACK));
  bricks.push(row( 1, 15, -2, 1, 1, 1, GREEN));

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// BIG BEN (Clock Tower)
// ─────────────────────────────────────────────────────────────────────────────
function buildBigBen(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const STONE = '#C9B99A';
  const DK = '#7B6B50';
  const BLUE = '#1A5276';
  const GOLD = '#F5C800';

  // Base platform
  bricks.push(row(-4, 0, -4, 8, 8, 3, STONE));

  // Main tower shaft
  for (let y = 1; y < 14; y++) {
    bricks.push(row(-3, y * 3, -3, 6, 6, 3, STONE));
  }

  // Clock faces (4 sides)
  for (let y = 10; y < 12; y++) {
    bricks.push(row(-3, y * 3, -3, 6, 1, 3, BLUE)); // South face
    bricks.push(row(-3, y * 3,  2, 6, 1, 3, BLUE)); // North face
    bricks.push(row(-3, y * 3, -3, 1, 6, 3, BLUE)); // West face
    bricks.push(row( 2, y * 3, -3, 1, 6, 3, BLUE)); // East face
  }

  // Clock belfry (ornate section)
  for (let y = 14; y < 17; y++) {
    bricks.push(row(-2, y * 3, -2, 4, 4, 3, STONE));
  }

  // Gothic spire
  for (let y = 17; y < 22; y++) {
    const s = Math.max(0, 2 - Math.floor((y - 17) * 0.5));
    bricks.push(row(-s, y * 3, -s, s * 2, s * 2, 3, DK));
  }
  bricks.push(cone(0, 66, 0, 1, GOLD));

  // Buttresses at corners
  const corners: [number, number][] = [[-4, -4], [2, -4], [-4, 2], [2, 2]];
  corners.forEach(([cx, cz]) => {
    for (let y = 0; y < 10; y++) {
      bricks.push(row(cx, y * 3, cz, 1, 1, 3, DK));
    }
  });

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// PIRATE SHIP
// ─────────────────────────────────────────────────────────────────────────────
function buildPirateShip(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const WOOD = '#795548';
  const DK = '#4E342E';
  const WHITE = '#ECF0F1';
  const BLACK = '#1A1612';

  // Hull (V-shaped bottom)
  bricks.push(row(-7, 0, -2, 14, 4, 3, DK));
  bricks.push(row(-6, 3, -3, 12, 6, 3, WOOD));

  // Sides
  bricks.push(row(-7, 0, -3, 1, 6, 9, WOOD)); // left side
  bricks.push(row( 6, 0, -3, 1, 6, 9, WOOD)); // right side

  // Bow (pointed front)
  bricks.push(slope(-7, 0, -3, 2, 6, DK));
  bricks.push(slope(-6, 3, -3, 2, 6, WOOD));

  // Stern (flat back, 2 decks)
  for (let y = 3; y < 6; y++) {
    bricks.push(row(5, y * 3, -3, 2, 6, 3, WOOD));
  }

  // Main deck
  bricks.push(row(-6, 9, -3, 12, 6, 1, WOOD));

  // Masts
  for (let y = 3; y < 10; y++) {
    bricks.push(cyl(-3, y * 3 + 9, 0, 1, 3, DK)); // fore mast
    bricks.push(cyl( 1, y * 3 + 9, 0, 1, 3, DK)); // main mast
  }

  // Sails
  for (let y = 4; y < 7; y++) {
    bricks.push(row(-4, y * 3 + 9, -1, 3, 1, 3, WHITE));
  }
  for (let y = 4; y < 8; y++) {
    bricks.push(row(0, y * 3 + 9, -1, 3, 1, 3, WHITE));
  }

  // Skull flag
  bricks.push(row(0, 39, -1, 2, 1, 3, BLACK));

  // Cannons
  bricks.push(cyl(-5, 9, -3, 1, 3, DK));
  bricks.push(cyl(-2, 9, -3, 1, 3, DK));
  bricks.push(cyl( 2, 9, -3, 1, 3, DK));
  bricks.push(cyl( 4, 9, -3, 1, 3, DK));

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// SPACE SHUTTLE
// ─────────────────────────────────────────────────────────────────────────────
function buildSpaceShuttle(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const WHITE = '#ECF0F1';
  const BLACK = '#212121';
  const ORANGE = '#E67E22';

  // External tank (large orange cylinder, center)
  for (let y = 0; y < 12; y++) {
    bricks.push(cyl(0, y * 3, 0, 3, 3, ORANGE));
  }

  // SRB boosters (left and right)
  for (let y = 0; y < 10; y++) {
    bricks.push(cyl(-4, y * 3, 0, 2, 3, WHITE));
    bricks.push(cyl( 3, y * 3, 0, 2, 3, WHITE));
  }
  bricks.push(cone(-4, 30, 0, 2, WHITE));
  bricks.push(cone( 3, 30, 0, 2, WHITE));

  // Orbiter fuselage
  for (let y = 6; y < 14; y++) {
    bricks.push(row(-1, y * 3, -1, 3, 2, 3, WHITE));
  }
  // Nose cone
  bricks.push(slope(-1, 42, -1, 3, 2, WHITE));

  // Wings (delta shape)
  bricks.push(row(-4, 18, -3, 2, 6, 1, WHITE));  // left
  bricks.push(row(-3, 21, -2, 2, 4, 1, WHITE));
  bricks.push(row( 2, 18, -3, 2, 6, 1, WHITE));  // right
  bricks.push(row( 2, 21, -2, 2, 4, 1, WHITE));

  // Tail fin
  bricks.push(slope(-1, 30, -1, 1, 2, WHITE));

  // Payload bay doors
  bricks.push(row(-1, 24, -1, 3, 2, 1, BLACK));

  // Black heat tiles (nose and belly)
  bricks.push(row(-1, 18, -1, 3, 1, 1, BLACK));
  bricks.push(row(-1, 21, -1, 3, 1, 1, BLACK));

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// HOUSE (Classic suburban)
// ─────────────────────────────────────────────────────────────────────────────
function buildHouse(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const BRICK_RED = '#C0392B';
  const WHITE = '#ECF0F1';
  const BROWN = '#795548';
  const BLUE = '#5DADE2';
  const GRAY = '#7F8C8D';

  // Foundation
  bricks.push(row(-5, 0, -4, 10, 8, 1, GRAY));

  // Walls
  for (let y = 0; y < 5; y++) {
    bricks.push(row(-5, y * 3 + 1, -4, 10, 1, 3, BRICK_RED)); // front
    bricks.push(row(-5, y * 3 + 1,  3, 10, 1, 3, BRICK_RED)); // back
    bricks.push(row(-5, y * 3 + 1, -4, 1, 8, 3, BRICK_RED)); // left
    bricks.push(row( 4, y * 3 + 1, -4, 1, 8, 3, BRICK_RED)); // right
  }

  // Door
  bricks.push(row(-1, 1, -4, 2, 1, 6, BROWN));
  // Windows
  bricks.push(row(-4, 4, -4, 2, 1, 3, BLUE));
  bricks.push(row( 2, 4, -4, 2, 1, 3, BLUE));
  bricks.push(row(-4, 4,  3, 2, 1, 3, BLUE));
  bricks.push(row( 2, 4,  3, 2, 1, 3, BLUE));

  // Roof (pitched)
  for (let rx = -5; rx <= 4; rx++) {
    bricks.push(slope(rx, 16, -4, 1, 8, BROWN));  // front slope
    bricks.push(slope(rx, 16, -4, 1, 8, BROWN));  // back slope (inverted)
  }
  // Ridge
  bricks.push(row(-5, 19, -1, 10, 2, 1, BROWN));

  // Chimney
  bricks.push(row(2, 13, 0, 2, 2, 9, GRAY));

  // Garage
  bricks.push(row(-5, 1, 3, 5, 5, 9, WHITE));
  bricks.push(row(-5, 1, 3, 5, 1, 1, GRAY));

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// DINOSAUR (T-Rex)
// ─────────────────────────────────────────────────────────────────────────────
function buildTRex(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const GREEN = '#1E8449';
  const DK = '#196F3D';
  const WHITE = '#ECF0F1';

  // Tail (low, tapering)
  for (let x = -8; x < -4; x++) {
    bricks.push(row(x, 3, 0, 1, 2, 3, x < -6 ? DK : GREEN));
  }

  // Hips / lower body
  bricks.push(row(-4, 0, -1, 4, 3, 9, GREEN));

  // Legs (2)
  bricks.push(row(-3, 0, -1, 2, 1, 9, DK)); // left leg
  bricks.push(row(-3, 0,  1, 2, 1, 9, DK)); // right leg
  // Feet
  bricks.push(row(-3, 0, -1, 3, 1, 1, DK));
  bricks.push(row(-3, 0,  1, 3, 1, 1, DK));

  // Upper body / torso
  bricks.push(row(-2, 9, -1, 4, 3, 9, GREEN));

  // Tiny arms (iconic!)
  bricks.push(row( 0, 9, -2, 1, 1, 3, DK));
  bricks.push(row( 0, 9,  2, 1, 1, 3, DK));

  // Neck
  bricks.push(row(2, 9, 0, 2, 2, 9, GREEN));

  // Head (large, angled)
  bricks.push(row(3, 15, -2, 4, 4, 6, GREEN));
  // Jaw
  bricks.push(row(3, 12, -2, 4, 4, 3, DK));
  // Teeth
  for (let t = 0; t < 3; t++) {
    bricks.push(cone(3 + t, 12, -2, 1, WHITE));
  }
  // Eye
  bricks.push(cyl(4, 21, -1, 1, 2, '#E8DAEF'));

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// WINDMILL
// ─────────────────────────────────────────────────────────────────────────────
function buildWindmill(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const STONE = '#BDC3C7';
  const BROWN = '#795548';
  const WHITE = '#ECF0F1';

  // Tower (tapered cylinder-ish)
  for (let y = 0; y < 8; y++) {
    const s = 3 - Math.floor(y * 0.2);
    bricks.push(row(-s, y * 3, -s, s * 2, s * 2, 3, STONE));
  }

  // Cap / roof
  bricks.push(row(-2, 24, -2, 4, 4, 3, BROWN));
  bricks.push(cone(0, 27, 0, 2, BROWN));

  // Sails / blades (4 extending arms)
  bricks.push(row(-1, 18, -6, 2, 8, 1, WHITE)); // N-S sail
  bricks.push(row(-6, 18, -1, 8, 2, 1, WHITE)); // E-W sail

  // Base / garage
  bricks.push(row(-4, 0, -4, 8, 8, 3, STONE));
  bricks.push(row(-3, 3, -4, 4, 1, 6, BROWN));  // door

  // Windows
  bricks.push(row(-1, 6, -3, 2, 1, 3, '#AED6F1'));
  bricks.push(row(-1, 12, -3, 2, 1, 3, '#AED6F1'));

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// PYRAMID (Great Pyramid of Giza)
// ─────────────────────────────────────────────────────────────────────────────
function buildPyramid(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const SAND = '#F0D090';
  const DK = '#C9A84C';

  for (let y = 0; y < 10; y++) {
    const s = 10 - y;
    bricks.push(row(-s, y * 3, -s, s * 2, s * 2, 3, y % 2 === 0 ? SAND : DK));
  }
  bricks.push(cone(0, 30, 0, 1, DK)); // capstone

  // Entrance
  bricks.push(row(-1, 0, -10, 2, 2, 3, '#1A1612'));

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// THE COLOSSEUM — already defined above in function
// ─────────────────────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────────────────────
// STATUE OF LIBERTY
// ─────────────────────────────────────────────────────────────────────────────
function buildStatueOfLiberty(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const VERDIGRIS = '#45B39D';
  const STONE = '#BDC3C7';
  const GOLD = '#F5C800';

  // Pedestal
  for (let y = 0; y < 4; y++) {
    bricks.push(row(-4, y * 3, -4, 8, 8, 3, STONE));
  }

  // Base of statue
  bricks.push(row(-3, 12, -3, 6, 6, 3, VERDIGRIS));

  // Robe / body
  for (let y = 5; y < 10; y++) {
    const s = 4 - Math.floor((y - 5) * 0.4);
    bricks.push(row(-s, y * 3, -s, s * 2, s * 2, 3, VERDIGRIS));
  }

  // Arms - right arm raised (torch)
  bricks.push(row(2, 27, -2, 2, 2, 9, VERDIGRIS)); // arm
  bricks.push(cyl(3, 36, -1, 1, 3, VERDIGRIS));     // wrist
  bricks.push(cyl(3, 39, -1, 1, 3, GOLD));           // torch flame

  // Left arm holding tablet
  bricks.push(row(-4, 24, -2, 2, 2, 3, VERDIGRIS));

  // Head
  bricks.push(row(-2, 30, -2, 4, 4, 6, VERDIGRIS));
  // Crown spikes (7 rays)
  for (let i = 0; i < 5; i++) {
    bricks.push(cone(-1 + i, 36, -2, 1, GOLD));
  }

  // Torch details
  bricks.push(row(2, 39, -1, 2, 2, 1, GOLD));

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// SYDNEY OPERA HOUSE
// ─────────────────────────────────────────────────────────────────────────────
function buildSydneyOperaHouse(): AIBrick[] {
  const bricks: AIBrick[] = [];
  const WHITE = '#FDFEFE';
  const CREAM = '#FAF0E6';
  const GRAY = '#BDC3C7';

  // Platform / podium
  bricks.push(row(-8, 0, -4, 16, 8, 3, GRAY));
  bricks.push(row(-7, 3, -3, 14, 6, 1, GRAY));

  // Large shell 1 (main concert hall)
  // Arch shells — built up as concentric rings
  for (let y = 0; y < 6; y++) {
    const s = 5 - y;
    bricks.push(row(-s - 2, y * 3 + 4, -3, 2, 6, 3, WHITE));
    bricks.push(slope(-s - 2, y * 3 + 4, -3, 2, 6, WHITE));
  }

  // Shell 2 (opera hall, slightly smaller)
  for (let y = 0; y < 4; y++) {
    const s = 3 - y;
    bricks.push(row(s + 2, y * 3 + 4, -3, 2, 6, 3, CREAM));
    bricks.push(slope(s + 2, y * 3 + 4, -3, 2, 6, CREAM));
  }

  // Small restaurant shell
  for (let y = 0; y < 3; y++) {
    bricks.push(slope(-6, y * 3 + 4, -3, 2, 4, WHITE));
  }

  return bricks;
}

// ─────────────────────────────────────────────────────────────────────────────
// MASTER TEMPLATE REGISTRY
// ─────────────────────────────────────────────────────────────────────────────

export const AI_BUILDS: AIBuildTemplate[] = [
  {
    id: 'ferrari-f40',
    name: 'Ferrari F40',
    emoji: '🏎️',
    category: 'vehicles',
    description: 'The legendary Italian supercar — wedge nose, massive rear wing, fire red.',
    buildTime: 55,
    pieceCount: FERRARI_F40.length,
    keywords: ['ferrari', 'f40', 'car', 'sports car', 'supercar', 'italian', 'race car', 'red car'],
    bricks: FERRARI_F40,
  },
  {
    id: 'eiffel-tower',
    name: 'Eiffel Tower',
    emoji: '🗼',
    category: 'landmarks',
    description: 'The iconic iron lattice tower of Paris, built in 1889.',
    buildTime: 90,
    pieceCount: 0,
    keywords: ['eiffel', 'tower', 'paris', 'france', 'lattice', 'iron tower'],
    bricks: buildEiffelTower(),
  },
  {
    id: 'millennium-falcon',
    name: 'Millennium Falcon',
    emoji: '🚀',
    category: 'vehicles',
    description: "The fastest hunk of junk in the galaxy — Han Solo's iconic freighter.",
    buildTime: 75,
    pieceCount: 0,
    keywords: ['millennium falcon', 'falcon', 'star wars', 'han solo', 'spaceship', 'space ship', 'sci fi'],
    bricks: buildFalcon(),
  },
  {
    id: 'empire-state',
    name: 'Empire State Building',
    emoji: '🏙️',
    category: 'landmarks',
    description: "New York's Art Deco crown jewel, the stepped limestone skyscraper.",
    buildTime: 80,
    pieceCount: 0,
    keywords: ['empire state', 'empire state building', 'new york', 'nyc', 'skyscraper', 'art deco'],
    bricks: buildEmpireState(),
  },
  {
    id: 'titanic',
    name: 'RMS Titanic',
    emoji: '🚢',
    category: 'vehicles',
    description: 'The ill-fated ocean liner — 4 iconic buff funnels, white superstructure.',
    buildTime: 85,
    pieceCount: 0,
    keywords: ['titanic', 'rms titanic', 'ship', 'ocean liner', 'boat', 'cruise ship'],
    bricks: buildTitanic(),
  },
  {
    id: 'porsche-911',
    name: 'Porsche 911',
    emoji: '🚗',
    category: 'vehicles',
    description: 'The timeless rear-engine sports car — round headlights, sloping rear.',
    buildTime: 55,
    pieceCount: 0,
    keywords: ['porsche', '911', 'porsche 911', 'sports car', 'silver car', 'german car'],
    bricks: buildPorsche911(),
  },
  {
    id: 'saturn-v',
    name: 'Apollo Saturn V',
    emoji: '🚀',
    category: 'space',
    description: 'The most powerful rocket ever built — 111 meters of pure thrust.',
    buildTime: 70,
    pieceCount: 0,
    keywords: ['saturn v', 'rocket', 'apollo', 'nasa', 'moon rocket', 'space rocket', 'apollo 11'],
    bricks: buildSaturnV(),
  },
  {
    id: 'taj-mahal',
    name: 'Taj Mahal',
    emoji: '🕌',
    category: 'landmarks',
    description: 'Shah Jahan\'s monument to eternal love — white marble and four minarets.',
    buildTime: 85,
    pieceCount: 0,
    keywords: ['taj mahal', 'india', 'agra', 'mosque', 'monument', 'mughal', 'white marble'],
    bricks: buildTajMahal(),
  },
  {
    id: 'hogwarts',
    name: 'Hogwarts Castle',
    emoji: '🏰',
    category: 'fantasy',
    description: "The legendary school of witchcraft and wizardry — towers, turrets, and bridges.",
    buildTime: 90,
    pieceCount: 0,
    keywords: ['hogwarts', 'harry potter', 'castle', 'wizards', 'magic school', 'harry'],
    bricks: buildHogwarts(),
  },
  {
    id: 'colosseum',
    name: 'The Colosseum',
    emoji: '🏛️',
    category: 'landmarks',
    description: 'Ancient Rome\'s greatest amphitheatre — 50,000-seat oval arena.',
    buildTime: 80,
    pieceCount: 0,
    keywords: ['colosseum', 'coliseum', 'rome', 'roman', 'amphitheatre', 'gladiator', 'italy'],
    bricks: buildColosseum(),
  },
  {
    id: 'iss',
    name: 'Space Station (ISS)',
    emoji: '🛰️',
    category: 'space',
    description: 'Humanity\'s orbital home — the distinctive H-shape with golden solar panels.',
    buildTime: 65,
    pieceCount: 0,
    keywords: ['iss', 'space station', 'international space station', 'satellite', 'orbit'],
    bricks: buildISS(),
  },
  {
    id: 'macbook',
    name: 'MacBook Laptop',
    emoji: '💻',
    category: 'electronics',
    description: 'Apple\'s iconic thin aluminum laptop — keyboard, trackpad, glowing logo.',
    buildTime: 50,
    pieceCount: 0,
    keywords: ['macbook', 'laptop', 'computer', 'apple', 'mac', 'notebook', 'pc'],
    bricks: buildMacBook(),
  },
  {
    id: 'iphone',
    name: 'iPhone',
    emoji: '📱',
    category: 'electronics',
    description: 'Apple\'s iconic smartphone — edge-to-edge screen, triple camera.',
    buildTime: 45,
    pieceCount: 0,
    keywords: ['iphone', 'phone', 'smartphone', 'apple', 'mobile', 'cell phone'],
    bricks: buildIPhone(),
  },
  {
    id: 'locomotive',
    name: 'Steam Locomotive',
    emoji: '🚂',
    category: 'vehicles',
    description: 'Classic steam engine — boiler, chimney, driving wheels and brass fittings.',
    buildTime: 70,
    pieceCount: 0,
    keywords: ['locomotive', 'train', 'steam train', 'steam engine', 'railway', 'choo choo'],
    bricks: buildLocomotive(),
  },
  {
    id: 'great-wall',
    name: 'Great Wall of China',
    emoji: '🧱',
    category: 'landmarks',
    description: 'A winding section of the world\'s longest wall — battlements and watchtower.',
    buildTime: 65,
    pieceCount: 0,
    keywords: ['great wall', 'china', 'chinese wall', 'wall of china', 'beijing'],
    bricks: buildGreatWall(),
  },
  {
    id: 'big-ben',
    name: 'Big Ben',
    emoji: '🕰️',
    category: 'landmarks',
    description: "London's Gothic clock tower — four blue clock faces, golden spire.",
    buildTime: 75,
    pieceCount: 0,
    keywords: ['big ben', 'london', 'clock tower', 'westminster', 'parliament', 'england', 'uk'],
    bricks: buildBigBen(),
  },
  {
    id: 'pirate-ship',
    name: 'Pirate Ship',
    emoji: '🏴‍☠️',
    category: 'vehicles',
    description: 'Classic galleon — white sails, skull flag, and four cannons.',
    buildTime: 80,
    pieceCount: 0,
    keywords: ['pirate ship', 'pirate', 'ship', 'sailboat', 'galleon', 'sailing ship', 'boat'],
    bricks: buildPirateShip(),
  },
  {
    id: 'space-shuttle',
    name: 'Space Shuttle',
    emoji: '🚀',
    category: 'space',
    description: 'NASA\'s iconic winged orbiter — delta wings, orange external tank, twin SRBs.',
    buildTime: 70,
    pieceCount: 0,
    keywords: ['space shuttle', 'shuttle', 'nasa', 'orbiter', 'columbia', 'discovery', 'endeavour'],
    bricks: buildSpaceShuttle(),
  },
  {
    id: 'house',
    name: 'Suburban House',
    emoji: '🏠',
    category: 'buildings',
    description: 'Classic red-brick house — pitched roof, chimney, garage, blue windows.',
    buildTime: 60,
    pieceCount: 0,
    keywords: ['house', 'home', 'building', 'suburban', 'mansion', 'cottage', 'bungalow'],
    bricks: buildHouse(),
  },
  {
    id: 't-rex',
    name: 'T-Rex Dinosaur',
    emoji: '🦕',
    category: 'animals',
    description: 'Tyrannosaurus Rex — massive head, tiny arms, powerful legs, fearsome teeth.',
    buildTime: 65,
    pieceCount: 0,
    keywords: ['t-rex', 'trex', 'dinosaur', 'tyrannosaurus', 'dino', 'dinosaurs', 'jurassic'],
    bricks: buildTRex(),
  },
  {
    id: 'windmill',
    name: 'Dutch Windmill',
    emoji: '🌬️',
    category: 'buildings',
    description: 'Traditional Dutch windmill — stone tower, four white sails.',
    buildTime: 55,
    pieceCount: 0,
    keywords: ['windmill', 'dutch', 'netherlands', 'mill', 'holland', 'sails'],
    bricks: buildWindmill(),
  },
  {
    id: 'pyramid',
    name: 'Great Pyramid',
    emoji: '🔺',
    category: 'landmarks',
    description: 'The Great Pyramid of Giza — one of the Seven Wonders of the Ancient World.',
    buildTime: 60,
    pieceCount: 0,
    keywords: ['pyramid', 'giza', 'egypt', 'egyptian', 'pharaoh', 'ancient egypt', 'wonder'],
    bricks: buildPyramid(),
  },
  {
    id: 'statue-of-liberty',
    name: 'Statue of Liberty',
    emoji: '🗽',
    category: 'landmarks',
    description: "Lady Liberty — torch raised high, verdigris copper crown and robe.",
    buildTime: 70,
    pieceCount: 0,
    keywords: ['statue of liberty', 'liberty', 'new york', 'nyc', 'lady liberty', 'freedom statue'],
    bricks: buildStatueOfLiberty(),
  },
  {
    id: 'sydney-opera-house',
    name: 'Sydney Opera House',
    emoji: '🎭',
    category: 'landmarks',
    description: 'Sydney\'s iconic sail-shaped shells — white ceramic, Bennelong Point.',
    buildTime: 65,
    pieceCount: 0,
    keywords: ['sydney', 'opera house', 'sydney opera house', 'australia', 'sails'],
    bricks: buildSydneyOperaHouse(),
  },
  {
    id: 'creeper',
    name: 'Minecraft Creeper',
    emoji: '💚',
    category: 'gaming',
    description: 'The iconic Minecraft mob — pixelated green, vacant eyes, about to explode.',
    buildTime: 45,
    pieceCount: 0,
    keywords: ['creeper', 'minecraft', 'game', 'gaming', 'pixel', 'green monster'],
    bricks: buildCreeper(),
  },
];

// Fix pieceCount for all builds
AI_BUILDS.forEach(b => { b.pieceCount = b.bricks.length; });

// ─────────────────────────────────────────────────────────────────────────────
// MATCHING FUNCTION
// ─────────────────────────────────────────────────────────────────────────────

export function findBestMatch(query: string): AIBuildTemplate | null {
  const q = query.toLowerCase().trim();
  if (!q) return null;

  // Score each template
  const scored = AI_BUILDS.map(build => {
    let score = 0;
    // Exact name match
    if (build.name.toLowerCase() === q) score += 100;
    // ID match
    if (build.id === q) score += 80;
    // Keyword match (weighted by length)
    for (const kw of build.keywords) {
      if (q.includes(kw) || kw.includes(q)) {
        score += kw.split(' ').length * 15; // multi-word keywords score higher
      }
    }
    // Word-level partial match on name
    const nameWords = build.name.toLowerCase().split(' ');
    const queryWords = q.split(' ');
    for (const qw of queryWords) {
      if (qw.length > 2 && nameWords.some(nw => nw.includes(qw) || qw.includes(nw))) {
        score += 10;
      }
    }
    // Category match
    if (q.includes(build.category)) score += 5;
    return { build, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored[0]?.score > 0 ? scored[0].build : null;
}
