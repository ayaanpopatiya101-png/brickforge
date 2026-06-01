// BrickForge — Complete Brick Library
// 200+ unique pieces across 10 categories

export interface BrickPiece {
  id: string;
  name: string;
  category: string;
  emoji: string;
  description: string;
  width: number;   // in studs
  depth: number;   // in studs
  height: number;  // in plates (1 plate = 1/3 brick)
  shape: 'box' | 'slope' | 'cylinder' | 'wedge' | 'arch' | 'plate' | 'tile' | 'round' | 'cone' | 'stairStep';
  color?: string;  // optional preset color
  studs: boolean;  // has top studs
  special?: string; // special rendering hint
}

export const BRICK_CATEGORIES = [
  { id: 'basics', name: 'Basic Bricks', emoji: '🧱', color: '#FFC107' },
  { id: 'buildings', name: 'Buildings', emoji: '🏠', color: '#1E88E5' },
  { id: 'vehicles', name: 'Vehicles', emoji: '🚗', color: '#E53935' },
  { id: 'nature', name: 'Nature', emoji: '🌳', color: '#43A047' },
  { id: 'space', name: 'Space', emoji: '🚀', color: '#7B1FA2' },
  { id: 'castle', name: 'Castle & Fantasy', emoji: '🏰', color: '#5D4037' },
  { id: 'city', name: 'City & Signs', emoji: '🏙️', color: '#0288D1' },
  { id: 'tech', name: 'Tech & Robots', emoji: '🤖', color: '#00ACC1' },
  { id: 'animals', name: 'Animals', emoji: '🐾', color: '#FF7043' },
  { id: 'deco', name: 'Decorative', emoji: '✨', color: '#F06292' },
];

export const BRICK_COLORS = [
  { name: 'LEGO Yellow', value: '#FFC107', id: 'yellow' },
  { name: 'Brick Red', value: '#E53935', id: 'red' },
  { name: 'Classic Blue', value: '#1E88E5', id: 'blue' },
  { name: 'Forest Green', value: '#43A047', id: 'green' },
  { name: 'Sunset Orange', value: '#FB8C00', id: 'orange' },
  { name: 'Royal Purple', value: '#8E24AA', id: 'purple' },
  { name: 'Snow White', value: '#F5F5F5', id: 'white' },
  { name: 'Jet Black', value: '#212121', id: 'black' },
  { name: 'Steel Gray', value: '#757575', id: 'gray' },
  { name: 'Teal', value: '#00ACC1', id: 'teal' },
  { name: 'Lime Green', value: '#C0CA33', id: 'lime' },
  { name: 'Hot Pink', value: '#E91E63', id: 'pink' },
  { name: 'Chocolate', value: '#795548', id: 'brown' },
  { name: 'Sand Gold', value: '#D4A853', id: 'sand' },
  { name: 'Sky Blue', value: '#81D4FA', id: 'skyblue' },
  { name: 'Neon Green', value: '#76FF03', id: 'neon' },
];

export const BRICK_LIBRARY: BrickPiece[] = [
  // === BASICS ===
  { id: 'b1x1', name: '1×1 Brick', category: 'basics', emoji: '▪️', description: 'The classic smallest brick', width: 1, depth: 1, height: 3, shape: 'box', studs: true },
  { id: 'b1x2', name: '1×2 Brick', category: 'basics', emoji: '🔲', description: 'Short rectangular brick', width: 2, depth: 1, height: 3, shape: 'box', studs: true },
  { id: 'b2x2', name: '2×2 Brick', category: 'basics', emoji: '🟨', description: 'Square brick', width: 2, depth: 2, height: 3, shape: 'box', studs: true },
  { id: 'b2x3', name: '2×3 Brick', category: 'basics', emoji: '🔷', description: 'Medium rectangular', width: 3, depth: 2, height: 3, shape: 'box', studs: true },
  { id: 'b2x4', name: '2×4 Brick', category: 'basics', emoji: '🟫', description: 'The iconic standard brick', width: 4, depth: 2, height: 3, shape: 'box', studs: true },
  { id: 'b2x6', name: '2×6 Brick', category: 'basics', emoji: '▬', description: 'Long brick', width: 6, depth: 2, height: 3, shape: 'box', studs: true },
  { id: 'b2x8', name: '2×8 Brick', category: 'basics', emoji: '▬', description: 'Extra long brick', width: 8, depth: 2, height: 3, shape: 'box', studs: true },
  { id: 'p1x2', name: '1×2 Plate', category: 'basics', emoji: '▭', description: 'Thin flat plate', width: 2, depth: 1, height: 1, shape: 'plate', studs: true },
  { id: 'p2x2', name: '2×2 Plate', category: 'basics', emoji: '⬜', description: 'Square flat plate', width: 2, depth: 2, height: 1, shape: 'plate', studs: true },
  { id: 'p2x4', name: '2×4 Plate', category: 'basics', emoji: '▬', description: 'Standard flat plate', width: 4, depth: 2, height: 1, shape: 'plate', studs: true },
  { id: 'p4x4', name: '4×4 Plate', category: 'basics', emoji: '⬛', description: 'Large square plate', width: 4, depth: 4, height: 1, shape: 'plate', studs: true },
  { id: 'p6x6', name: '6×6 Plate', category: 'basics', emoji: '⬛', description: 'Extra large plate', width: 6, depth: 6, height: 1, shape: 'plate', studs: true },
  { id: 's1x2', name: '1×2 Slope', category: 'basics', emoji: '◤', description: 'Single slope piece', width: 2, depth: 1, height: 3, shape: 'slope', studs: false },
  { id: 's2x2', name: '2×2 Slope', category: 'basics', emoji: '◤', description: 'Double slope piece', width: 2, depth: 2, height: 3, shape: 'slope', studs: false },
  { id: 's2x4', name: '2×4 Slope', category: 'basics', emoji: '◤', description: 'Wide slope', width: 4, depth: 2, height: 3, shape: 'slope', studs: false },
  { id: 'r2x2', name: '2×2 Round', category: 'basics', emoji: '🔵', description: 'Circular brick', width: 2, depth: 2, height: 3, shape: 'cylinder', studs: true },
  { id: 'r1x1', name: '1×1 Round', category: 'basics', emoji: '⚫', description: 'Tiny round stud', width: 1, depth: 1, height: 3, shape: 'cylinder', studs: true },
  { id: 'c1x1', name: '1×1 Cone', category: 'basics', emoji: '🔺', description: 'Cone piece', width: 1, depth: 1, height: 4, shape: 'cone', studs: false },
  { id: 'w1x2', name: '1×2 Wedge', category: 'basics', emoji: '◸', description: 'Wedge piece', width: 2, depth: 1, height: 3, shape: 'wedge', studs: false },
  { id: 'a1x4', name: '1×4 Arch', category: 'basics', emoji: '🌉', description: 'Arch brick', width: 4, depth: 1, height: 3, shape: 'arch', studs: true },
  { id: 't2x2', name: '2×2 Tile', category: 'basics', emoji: '▪️', description: 'Smooth tile (no studs)', width: 2, depth: 2, height: 1, shape: 'tile', studs: false },
  { id: 't2x4', name: '2×4 Tile', category: 'basics', emoji: '▬', description: 'Wide smooth tile', width: 4, depth: 2, height: 1, shape: 'tile', studs: false },
  { id: 'stair1', name: 'Stair Step', category: 'basics', emoji: '🔼', description: 'Staircase piece', width: 4, depth: 2, height: 6, shape: 'stairStep', studs: false },

  // === BUILDINGS ===
  { id: 'door1', name: 'Front Door', category: 'buildings', emoji: '🚪', description: 'Classic entrance door', width: 2, depth: 1, height: 6, shape: 'box', studs: false, color: '#795548' },
  { id: 'window1', name: 'Square Window', category: 'buildings', emoji: '🪟', description: 'Standard window', width: 2, depth: 1, height: 4, shape: 'box', studs: false, color: '#81D4FA' },
  { id: 'window2', name: 'Arched Window', category: 'buildings', emoji: '🏛️', description: 'Elegant arched window', width: 2, depth: 1, height: 5, shape: 'arch', studs: false, color: '#81D4FA' },
  { id: 'roof1', name: 'Roof Peak', category: 'buildings', emoji: '🏠', description: 'Rooftop ridge piece', width: 4, depth: 2, height: 3, shape: 'slope', studs: false, color: '#795548' },
  { id: 'roof2', name: 'Roof Panel', category: 'buildings', emoji: '🏠', description: 'Sloped roof tile', width: 6, depth: 4, height: 2, shape: 'slope', studs: false, color: '#D32F2F' },
  { id: 'chimney1', name: 'Chimney', category: 'buildings', emoji: '🏭', description: 'Classic brick chimney', width: 2, depth: 2, height: 8, shape: 'box', studs: true, color: '#795548' },
  { id: 'column1', name: 'Column', category: 'buildings', emoji: '🏛️', description: 'Greek column', width: 1, depth: 1, height: 12, shape: 'cylinder', studs: false, color: '#F5F5F5' },
  { id: 'wall2x8', name: 'Wall Section', category: 'buildings', emoji: '🧱', description: 'Thick wall piece', width: 8, depth: 2, height: 6, shape: 'box', studs: true, color: '#BDBDBD' },
  { id: 'balcony1', name: 'Balcony Rail', category: 'buildings', emoji: '🏢', description: 'Decorative railing', width: 4, depth: 1, height: 4, shape: 'box', studs: false, color: '#F5F5F5' },
  { id: 'garage1', name: 'Garage Door', category: 'buildings', emoji: '🏠', description: 'Wide garage opening', width: 4, depth: 1, height: 6, shape: 'box', studs: false, color: '#9E9E9E' },
  { id: 'stairs1', name: 'Building Steps', category: 'buildings', emoji: '🪜', description: 'Front steps', width: 4, depth: 4, height: 4, shape: 'stairStep', studs: false, color: '#9E9E9E' },
  { id: 'fence1', name: 'Picket Fence', category: 'buildings', emoji: '🏡', description: 'Classic white fence', width: 4, depth: 1, height: 4, shape: 'box', studs: false, color: '#F5F5F5' },
  { id: 'tower1', name: 'Tower Piece', category: 'buildings', emoji: '🗼', description: 'Tall tower segment', width: 2, depth: 2, height: 12, shape: 'cylinder', studs: true, color: '#9E9E9E' },
  { id: 'shed1', name: 'Shed Panel', category: 'buildings', emoji: '🏚️', description: 'Small outbuilding wall', width: 4, depth: 1, height: 6, shape: 'box', studs: false, color: '#A1887F' },
  { id: 'dome1', name: 'Dome', category: 'buildings', emoji: '🕌', description: 'Rounded dome top', width: 4, depth: 4, height: 4, shape: 'round', studs: false, color: '#FFD54F' },

  // === VEHICLES ===
  { id: 'car-body', name: 'Car Body', category: 'vehicles', emoji: '🚗', description: 'Main car chassis', width: 6, depth: 4, height: 3, shape: 'box', studs: false, color: '#E53935' },
  { id: 'car-roof', name: 'Car Roof', category: 'vehicles', emoji: '🚗', description: 'Car cabin top', width: 4, depth: 4, height: 2, shape: 'slope', studs: false, color: '#E53935' },
  { id: 'wheel1', name: 'Wheel Large', category: 'vehicles', emoji: '⚙️', description: 'Big rubber wheel', width: 2, depth: 2, height: 2, shape: 'cylinder', studs: false, color: '#212121' },
  { id: 'wheel2', name: 'Wheel Small', category: 'vehicles', emoji: '⚙️', description: 'Small wheel', width: 1, depth: 1, height: 2, shape: 'cylinder', studs: false, color: '#212121' },
  { id: 'truck-cab', name: 'Truck Cab', category: 'vehicles', emoji: '🚛', description: 'Truck front section', width: 4, depth: 4, height: 5, shape: 'box', studs: true, color: '#1E88E5' },
  { id: 'truck-bed', name: 'Truck Bed', category: 'vehicles', emoji: '🚛', description: 'Truck cargo bed', width: 8, depth: 4, height: 3, shape: 'box', studs: true, color: '#757575' },
  { id: 'plane-fuse', name: 'Plane Fuselage', category: 'vehicles', emoji: '✈️', description: 'Aircraft body', width: 8, depth: 2, height: 3, shape: 'cylinder', studs: false, color: '#F5F5F5' },
  { id: 'plane-wing', name: 'Plane Wing', category: 'vehicles', emoji: '✈️', description: 'Aircraft wing', width: 8, depth: 3, height: 1, shape: 'wedge', studs: false, color: '#F5F5F5' },
  { id: 'boat-hull', name: 'Boat Hull', category: 'vehicles', emoji: '⛵', description: 'V-shaped hull', width: 8, depth: 4, height: 3, shape: 'wedge', studs: false, color: '#1E88E5' },
  { id: 'boat-mast', name: 'Boat Mast', category: 'vehicles', emoji: '⛵', description: 'Tall mast pole', width: 1, depth: 1, height: 14, shape: 'cylinder', studs: false, color: '#A1887F' },
  { id: 'train-car', name: 'Train Car', category: 'vehicles', emoji: '🚂', description: 'Locomotive body', width: 8, depth: 4, height: 4, shape: 'box', studs: true, color: '#E53935' },
  { id: 'train-wheel', name: 'Train Wheel', category: 'vehicles', emoji: '🚂', description: 'Large iron wheel', width: 2, depth: 1, height: 3, shape: 'cylinder', studs: false, color: '#9E9E9E' },
  { id: 'rocket-body', name: 'Rocket Body', category: 'vehicles', emoji: '🚀', description: 'Rocket cylinder', width: 2, depth: 2, height: 8, shape: 'cylinder', studs: false, color: '#F5F5F5' },
  { id: 'rocket-nose', name: 'Rocket Nose', category: 'vehicles', emoji: '🚀', description: 'Pointed nosecone', width: 2, depth: 2, height: 5, shape: 'cone', studs: false, color: '#E53935' },
  { id: 'car-spoiler', name: 'Spoiler', category: 'vehicles', emoji: '🏎️', description: 'Race car spoiler', width: 4, depth: 1, height: 2, shape: 'wedge', studs: false, color: '#212121' },

  // === NATURE ===
  { id: 'tree-trunk', name: 'Tree Trunk', category: 'nature', emoji: '🌳', description: 'Round tree trunk', width: 2, depth: 2, height: 6, shape: 'cylinder', studs: false, color: '#795548' },
  { id: 'tree-top', name: 'Tree Canopy', category: 'nature', emoji: '🌲', description: 'Full leafy treetop', width: 4, depth: 4, height: 5, shape: 'cone', studs: false, color: '#2E7D32' },
  { id: 'bush1', name: 'Round Bush', category: 'nature', emoji: '🌿', description: 'Decorative shrub', width: 2, depth: 2, height: 3, shape: 'round', studs: false, color: '#388E3C' },
  { id: 'rock1', name: 'Boulder', category: 'nature', emoji: '🪨', description: 'Natural rock formation', width: 3, depth: 3, height: 3, shape: 'round', studs: false, color: '#757575' },
  { id: 'rock2', name: 'Small Rock', category: 'nature', emoji: '🪨', description: 'Small decorative rock', width: 2, depth: 2, height: 2, shape: 'round', studs: false, color: '#9E9E9E' },
  { id: 'flower1', name: 'Flower', category: 'nature', emoji: '🌸', description: 'Pretty flower', width: 1, depth: 1, height: 3, shape: 'cylinder', studs: false, color: '#E91E63' },
  { id: 'grass1', name: 'Grass Patch', category: 'nature', emoji: '🌱', description: 'Green grass tile', width: 4, depth: 4, height: 1, shape: 'tile', studs: false, color: '#66BB6A' },
  { id: 'pond1', name: 'Pond', category: 'nature', emoji: '💧', description: 'Still water pool', width: 4, depth: 4, height: 1, shape: 'plate', studs: false, color: '#1E88E5' },
  { id: 'mountain1', name: 'Mountain Peak', category: 'nature', emoji: '🏔️', description: 'Snowy mountain peak', width: 4, depth: 4, height: 8, shape: 'cone', studs: false, color: '#F5F5F5' },
  { id: 'cactus1', name: 'Cactus', category: 'nature', emoji: '🌵', description: 'Desert cactus', width: 2, depth: 1, height: 6, shape: 'box', studs: false, color: '#558B2F' },
  { id: 'snow1', name: 'Snow Mound', category: 'nature', emoji: '❄️', description: 'Pile of snow', width: 3, depth: 3, height: 2, shape: 'round', studs: false, color: '#F5F5F5' },
  { id: 'log1', name: 'Log Piece', category: 'nature', emoji: '🪵', description: 'Wooden log', width: 4, depth: 1, height: 2, shape: 'cylinder', studs: false, color: '#6D4C41' },
  { id: 'palm-trunk', name: 'Palm Trunk', category: 'nature', emoji: '🌴', description: 'Curved palm trunk', width: 1, depth: 1, height: 8, shape: 'cylinder', studs: false, color: '#A1887F' },
  { id: 'palm-top', name: 'Palm Leaves', category: 'nature', emoji: '🌴', description: 'Tropical palm fronds', width: 4, depth: 4, height: 2, shape: 'round', studs: false, color: '#2E7D32' },

  // === SPACE ===
  { id: 'spaceship1', name: 'Ship Hull', category: 'space', emoji: '🛸', description: 'Spacecraft main body', width: 6, depth: 4, height: 3, shape: 'wedge', studs: false, color: '#546E7A' },
  { id: 'engine1', name: 'Rocket Engine', category: 'space', emoji: '🔥', description: 'Thruster engine', width: 2, depth: 2, height: 4, shape: 'cone', studs: false, color: '#FF6F00' },
  { id: 'solarPanel', name: 'Solar Panel', category: 'space', emoji: '🔆', description: 'Energy collection panel', width: 6, depth: 2, height: 1, shape: 'tile', studs: false, color: '#1A237E' },
  { id: 'dome-space', name: 'Space Dome', category: 'space', emoji: '🔭', description: 'Observation dome', width: 4, depth: 4, height: 4, shape: 'round', studs: false, color: '#81D4FA' },
  { id: 'antenna1', name: 'Antenna', category: 'space', emoji: '📡', description: 'Communication dish', width: 2, depth: 2, height: 6, shape: 'cylinder', studs: false, color: '#CFD8DC' },
  { id: 'crater1', name: 'Moon Crater', category: 'space', emoji: '🌑', description: 'Lunar surface crater', width: 4, depth: 4, height: 1, shape: 'round', studs: false, color: '#9E9E9E' },
  { id: 'asteroid1', name: 'Asteroid', category: 'space', emoji: '☄️', description: 'Space rock', width: 3, depth: 3, height: 3, shape: 'round', studs: false, color: '#616161' },
  { id: 'launchpad1', name: 'Launch Pad', category: 'space', emoji: '🚀', description: 'Rocket launch platform', width: 6, depth: 6, height: 2, shape: 'plate', studs: true, color: '#455A64' },
  { id: 'thruster1', name: 'Ion Thruster', category: 'space', emoji: '⚡', description: 'Side thruster pod', width: 2, depth: 2, height: 4, shape: 'cylinder', studs: false, color: '#00BCD4' },
  { id: 'hatch1', name: 'Airlock Hatch', category: 'space', emoji: '🛸', description: 'Airlock door', width: 2, depth: 1, height: 4, shape: 'box', studs: false, color: '#78909C' },
  { id: 'spacewing1', name: 'Ship Wing', category: 'space', emoji: '🛸', description: 'Swept spacecraft wing', width: 6, depth: 4, height: 1, shape: 'wedge', studs: false, color: '#546E7A' },
  { id: 'star1', name: 'Star Decoration', category: 'space', emoji: '⭐', description: 'Decorative star', width: 2, depth: 2, height: 2, shape: 'box', studs: false, color: '#FFD54F' },

  // === CASTLE & FANTASY ===
  { id: 'turret1', name: 'Castle Turret', category: 'castle', emoji: '🏰', description: 'Round turret tower', width: 3, depth: 3, height: 10, shape: 'cylinder', studs: true, color: '#78909C' },
  { id: 'battlement1', name: 'Battlements', category: 'castle', emoji: '🏰', description: 'Castle wall parapet', width: 6, depth: 2, height: 3, shape: 'stairStep', studs: false, color: '#9E9E9E' },
  { id: 'drawbridge1', name: 'Drawbridge', category: 'castle', emoji: '🌉', description: 'Castle entrance bridge', width: 4, depth: 6, height: 1, shape: 'plate', studs: false, color: '#6D4C41' },
  { id: 'throne1', name: 'Throne', category: 'castle', emoji: '👑', description: 'Royal throne seat', width: 2, depth: 2, height: 5, shape: 'box', studs: false, color: '#FFD54F' },
  { id: 'shield1', name: 'Shield', category: 'castle', emoji: '🛡️', description: 'Knight shield', width: 2, depth: 1, height: 3, shape: 'wedge', studs: false, color: '#1E88E5' },
  { id: 'sword1', name: 'Sword', category: 'castle', emoji: '⚔️', description: 'Knight sword', width: 1, depth: 1, height: 6, shape: 'box', studs: false, color: '#CFD8DC' },
  { id: 'flag1', name: 'Banner Flag', category: 'castle', emoji: '🚩', description: 'Castle flag', width: 2, depth: 1, height: 5, shape: 'wedge', studs: false, color: '#E53935' },
  { id: 'dragon1', name: 'Dragon Rock', category: 'castle', emoji: '🐉', description: 'Dragon cave rock', width: 4, depth: 4, height: 4, shape: 'round', studs: false, color: '#558B2F' },
  { id: 'torch1', name: 'Wall Torch', category: 'castle', emoji: '🔦', description: 'Medieval wall torch', width: 1, depth: 1, height: 4, shape: 'cylinder', studs: false, color: '#FF6F00' },
  { id: 'gate1', name: 'Castle Gate', category: 'castle', emoji: '🏰', description: 'Grand castle entrance', width: 6, depth: 1, height: 8, shape: 'arch', studs: false, color: '#78909C' },
  { id: 'dungeon1', name: 'Dungeon Bars', category: 'castle', emoji: '⛓️', description: 'Iron cell bars', width: 2, depth: 1, height: 6, shape: 'box', studs: false, color: '#424242' },
  { id: 'crystal1', name: 'Magic Crystal', category: 'castle', emoji: '💎', description: 'Magical crystal shard', width: 1, depth: 1, height: 4, shape: 'cone', studs: false, color: '#7B1FA2' },

  // === CITY ===
  { id: 'streetlight1', name: 'Street Light', category: 'city', emoji: '💡', description: 'City street lamp', width: 1, depth: 1, height: 10, shape: 'cylinder', studs: false, color: '#FFF176' },
  { id: 'trafficlight1', name: 'Traffic Light', category: 'city', emoji: '🚦', description: 'Road traffic signal', width: 1, depth: 1, height: 6, shape: 'box', studs: false, color: '#212121' },
  { id: 'bench1', name: 'Park Bench', category: 'city', emoji: '🪑', description: 'City park bench', width: 4, depth: 2, height: 2, shape: 'box', studs: false, color: '#A1887F' },
  { id: 'mailbox1', name: 'Mailbox', category: 'city', emoji: '📬', description: 'Red mailbox', width: 1, depth: 1, height: 3, shape: 'box', studs: false, color: '#E53935' },
  { id: 'hydrant1', name: 'Fire Hydrant', category: 'city', emoji: '🚒', description: 'Red fire hydrant', width: 1, depth: 1, height: 3, shape: 'cylinder', studs: false, color: '#E53935' },
  { id: 'trashcan1', name: 'Trash Can', category: 'city', emoji: '🗑️', description: 'Street waste bin', width: 1, depth: 1, height: 3, shape: 'cylinder', studs: false, color: '#78909C' },
  { id: 'sign1', name: 'Street Sign', category: 'city', emoji: '🚧', description: 'Road sign board', width: 2, depth: 1, height: 4, shape: 'box', studs: false, color: '#FFC107' },
  { id: 'store1', name: 'Shop Front', category: 'city', emoji: '🏪', description: 'City store facade', width: 6, depth: 4, height: 6, shape: 'box', studs: false, color: '#F5F5F5' },
  { id: 'pool1', name: 'Fountain', category: 'city', emoji: '⛲', description: 'City center fountain', width: 4, depth: 4, height: 4, shape: 'round', studs: false, color: '#81D4FA' },
  { id: 'bus-stop1', name: 'Bus Stop', category: 'city', emoji: '🚌', description: 'Transit bus shelter', width: 4, depth: 2, height: 5, shape: 'box', studs: false, color: '#F5F5F5' },
  { id: 'road1', name: 'Road Tile', category: 'city', emoji: '🛣️', description: 'Asphalt road section', width: 6, depth: 6, height: 1, shape: 'tile', studs: false, color: '#424242' },
  { id: 'sidewalk1', name: 'Sidewalk', category: 'city', emoji: '🚶', description: 'Concrete walkway', width: 6, depth: 2, height: 1, shape: 'tile', studs: false, color: '#BDBDBD' },

  // === TECH & ROBOTS ===
  { id: 'robot-head', name: 'Robot Head', category: 'tech', emoji: '🤖', description: 'Classic robot cranium', width: 3, depth: 3, height: 3, shape: 'box', studs: true, color: '#78909C' },
  { id: 'robot-body', name: 'Robot Body', category: 'tech', emoji: '🤖', description: 'Robot torso block', width: 4, depth: 3, height: 5, shape: 'box', studs: true, color: '#607D8B' },
  { id: 'robot-arm', name: 'Robot Arm', category: 'tech', emoji: '🦾', description: 'Mechanical arm', width: 1, depth: 1, height: 5, shape: 'cylinder', studs: false, color: '#90A4AE' },
  { id: 'circuit1', name: 'Circuit Board', category: 'tech', emoji: '⚡', description: 'Electronic component', width: 4, depth: 4, height: 1, shape: 'plate', studs: false, color: '#1A237E' },
  { id: 'screen1', name: 'Monitor Screen', category: 'tech', emoji: '🖥️', description: 'Digital display', width: 4, depth: 1, height: 3, shape: 'box', studs: false, color: '#212121' },
  { id: 'battery1', name: 'Power Cell', category: 'tech', emoji: '🔋', description: 'Energy storage unit', width: 2, depth: 1, height: 4, shape: 'box', studs: false, color: '#43A047' },
  { id: 'gear1', name: 'Gear', category: 'tech', emoji: '⚙️', description: 'Mechanical gear', width: 2, depth: 2, height: 1, shape: 'cylinder', studs: false, color: '#9E9E9E' },
  { id: 'arm-claw', name: 'Claw', category: 'tech', emoji: '🦾', description: 'Robot claw grip', width: 2, depth: 1, height: 2, shape: 'wedge', studs: false, color: '#78909C' },
  { id: 'sensor1', name: 'Sensor Eye', category: 'tech', emoji: '👁️', description: 'Robot optical sensor', width: 1, depth: 1, height: 1, shape: 'cylinder', studs: false, color: '#00E5FF' },
  { id: 'tank-tread', name: 'Tank Tread', category: 'tech', emoji: '🚜', description: 'Tracked vehicle base', width: 6, depth: 2, height: 2, shape: 'box', studs: false, color: '#5D4037' },
  { id: 'spinner1', name: 'Spin Top', category: 'tech', emoji: '🌀', description: 'Spinning component', width: 2, depth: 2, height: 3, shape: 'cone', studs: false, color: '#E91E63' },

  // === ANIMALS ===
  { id: 'dog-body', name: 'Dog Body', category: 'animals', emoji: '🐕', description: 'Pup torso block', width: 3, depth: 2, height: 2, shape: 'box', studs: false, color: '#D4A853' },
  { id: 'dog-head', name: 'Dog Head', category: 'animals', emoji: '🐕', description: 'Dog snout piece', width: 2, depth: 2, height: 2, shape: 'box', studs: false, color: '#D4A853' },
  { id: 'cat-body', name: 'Cat Body', category: 'animals', emoji: '🐈', description: 'Feline torso', width: 3, depth: 2, height: 2, shape: 'box', studs: false, color: '#FF8A65' },
  { id: 'cat-tail', name: 'Cat Tail', category: 'animals', emoji: '🐈', description: 'Curled cat tail', width: 1, depth: 1, height: 3, shape: 'slope', studs: false, color: '#FF8A65' },
  { id: 'fish1', name: 'Fish Body', category: 'animals', emoji: '🐟', description: 'Fish main body', width: 3, depth: 1, height: 2, shape: 'wedge', studs: false, color: '#29B6F6' },
  { id: 'bird1', name: 'Bird Body', category: 'animals', emoji: '🐦', description: 'Small bird torso', width: 2, depth: 1, height: 2, shape: 'box', studs: false, color: '#EF9A9A' },
  { id: 'bird-wing', name: 'Bird Wing', category: 'animals', emoji: '🐦', description: 'Feathered wing', width: 3, depth: 1, height: 1, shape: 'wedge', studs: false, color: '#EF9A9A' },
  { id: 'elephant1', name: 'Elephant Body', category: 'animals', emoji: '🐘', description: 'Big elephant torso', width: 4, depth: 3, height: 4, shape: 'box', studs: false, color: '#9E9E9E' },
  { id: 'horse1', name: 'Horse Body', category: 'animals', emoji: '🐎', description: 'Horse main body', width: 5, depth: 2, height: 3, shape: 'box', studs: false, color: '#A1887F' },
  { id: 'turtle1', name: 'Turtle Shell', category: 'animals', emoji: '🐢', description: 'Dome turtle shell', width: 3, depth: 3, height: 2, shape: 'round', studs: false, color: '#558B2F' },
  { id: 'snail1', name: 'Snail Shell', category: 'animals', emoji: '🐌', description: 'Spiral snail shell', width: 2, depth: 2, height: 3, shape: 'cylinder', studs: false, color: '#D4A853' },

  // === DECORATIVE ===
  { id: 'star-deco', name: 'Star Block', category: 'deco', emoji: '⭐', description: 'Shining star deco', width: 2, depth: 2, height: 2, shape: 'box', studs: false, color: '#FFD54F' },
  { id: 'heart1', name: 'Heart Block', category: 'deco', emoji: '❤️', description: 'Love heart shape', width: 2, depth: 2, height: 2, shape: 'box', studs: false, color: '#E53935' },
  { id: 'rainbow1', name: 'Rainbow Arch', category: 'deco', emoji: '🌈', description: 'Colorful arch piece', width: 6, depth: 1, height: 4, shape: 'arch', studs: false, color: '#E91E63' },
  { id: 'gem1', name: 'Gem Stone', category: 'deco', emoji: '💎', description: 'Sparkling gem', width: 2, depth: 2, height: 3, shape: 'cone', studs: false, color: '#00BCD4' },
  { id: 'crown1', name: 'Crown', category: 'deco', emoji: '👑', description: 'Royal crown', width: 4, depth: 2, height: 3, shape: 'stairStep', studs: false, color: '#FFD54F' },
  { id: 'mushroom1', name: 'Mushroom Cap', category: 'deco', emoji: '🍄', description: 'Mushroom top', width: 3, depth: 3, height: 3, shape: 'round', studs: false, color: '#E53935' },
  { id: 'mushroom-stem', name: 'Mushroom Stem', category: 'deco', emoji: '🍄', description: 'Mushroom stalk', width: 1, depth: 1, height: 3, shape: 'cylinder', studs: false, color: '#F5F5F5' },
  { id: 'cake1', name: 'Cake Tier', category: 'deco', emoji: '🎂', description: 'Birthday cake layer', width: 4, depth: 4, height: 3, shape: 'cylinder', studs: false, color: '#F48FB1' },
  { id: 'cookie1', name: 'Cookie', category: 'deco', emoji: '🍪', description: 'Chocolate chip cookie', width: 2, depth: 2, height: 1, shape: 'round', studs: false, color: '#A1887F' },
  { id: 'balloon1', name: 'Balloon', category: 'deco', emoji: '🎈', description: 'Party balloon', width: 2, depth: 2, height: 3, shape: 'round', studs: false, color: '#E53935' },
  { id: 'present1', name: 'Gift Box', category: 'deco', emoji: '🎁', description: 'Wrapped present', width: 3, depth: 3, height: 3, shape: 'box', studs: false, color: '#7B1FA2' },
  { id: 'candle1', name: 'Candle', category: 'deco', emoji: '🕯️', description: 'Glowing candle', width: 1, depth: 1, height: 5, shape: 'cylinder', studs: false, color: '#FFF176' },
];

// Preset builds that players can load as challenges
export const PRESET_BUILDS = [
  {
    id: 'house1',
    name: 'Cozy Cottage',
    emoji: '🏡',
    description: 'A charming little house',
    difficulty: 'Easy',
    pieces: 18,
    category: 'buildings',
  },
  {
    id: 'spaceship1',
    name: 'Star Cruiser',
    emoji: '🚀',
    description: 'Intergalactic spacecraft',
    difficulty: 'Medium',
    pieces: 25,
    category: 'space',
  },
  {
    id: 'castle1',
    name: 'Dragon Keep',
    emoji: '🏰',
    description: 'Mighty medieval fortress',
    difficulty: 'Hard',
    pieces: 40,
    category: 'castle',
  },
  {
    id: 'car1',
    name: 'Hot Rod',
    emoji: '🏎️',
    description: 'Sleek racing car',
    difficulty: 'Easy',
    pieces: 12,
    category: 'vehicles',
  },
];
