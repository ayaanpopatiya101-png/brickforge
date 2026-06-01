// BrickForge — Step-by-step famous build guides
// Inspired by real Lego sets on Rebrickable

export interface BuildStep {
  stepNum: number;
  title: string;
  description: string;
  pieces: { color: string; shape: string; count: number; label: string }[];
  tip?: string;
}

export interface FamousBuild {
  id: string;
  name: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  pieceCount: number;
  estimatedTime: string; // e.g. "2-3 hrs"
  description: string;
  funFact: string;
  tagline: string;
  accentColor: string; // hex
  steps: BuildStep[];
  tags: string[];
}

export const BUILD_CATEGORIES = [
  { id: 'all', label: 'All Builds' },
  { id: 'landmarks', label: 'Landmarks' },
  { id: 'vehicles', label: 'Vehicles' },
  { id: 'space', label: 'Space' },
  { id: 'fantasy', label: 'Fantasy' },
  { id: 'animals', label: 'Animals' },
  { id: 'tech', label: 'Tech' },
];

export const FAMOUS_BUILDS: FamousBuild[] = [
  {
    id: 'eiffel-tower',
    name: 'Eiffel Tower',
    category: 'landmarks',
    difficulty: 'Expert',
    pieceCount: 10001,
    estimatedTime: '12-15 hrs',
    description: 'The iconic iron lattice tower of Paris. Standing 149cm (nearly 5 feet) as a Lego model, this is one of the largest sets ever made.',
    funFact: 'The real Eiffel Tower took 2 years, 2 months and 5 days to build with 300 workers.',
    tagline: 'The tallest Lego set ever made',
    accentColor: '#8B8D7A',
    tags: ['Paris', 'Architecture', 'Landmark', 'France'],
    steps: [
      { stepNum: 1, title: 'Foundation Base', description: 'Build the wide square base with 8×8 dark gray plates. This anchors the four legs.', pieces: [{ color: '#6B6E62', shape: 'plate', count: 16, label: '2×8 Plate (Dark Gray)' }, { color: '#6B6E62', shape: 'box', count: 8, label: '2×2 Brick' }], tip: 'Keep the base perfectly flat — any wobble here will throw off the entire tower.' },
      { stepNum: 2, title: 'Leg Foundations', description: 'Four diagonal legs rise from each corner. Use 1×2 angled bricks in a repeating chevron pattern.', pieces: [{ color: '#8B8D7A', shape: 'slope', count: 32, label: '1×2 Slope (45°)' }, { color: '#8B8D7A', shape: 'box', count: 24, label: '1×1 Brick' }], tip: 'The legs are symmetrical — build all four simultaneously so they match.' },
      { stepNum: 3, title: 'First Platform', description: 'The arched first floor at 57m up. Add the signature curved arch pieces connecting all four legs.', pieces: [{ color: '#8B8D7A', shape: 'arch', count: 8, label: '1×4 Arch Brick' }, { color: '#8B8D7A', shape: 'plate', count: 12, label: '2×4 Plate' }] },
      { stepNum: 4, title: 'Mid Tower Lattice', description: 'The intricate lattice between floors one and two uses hundreds of cross-bracing pieces.', pieces: [{ color: '#8B8D7A', shape: 'box', count: 48, label: '1×2 Brick' }, { color: '#8B8D7A', shape: 'wedge', count: 24, label: 'Wedge Plate 2×2' }], tip: 'This is the most tedious section. Take breaks to avoid mistakes.' },
      { stepNum: 5, title: 'Second Platform', description: 'The observation deck at 115m. Add the detailed railing around the perimeter.', pieces: [{ color: '#8B8D7A', shape: 'plate', count: 16, label: '1×6 Plate' }, { color: '#8B8D7A', shape: 'box', count: 8, label: '1×1 Brick (Railing)' }] },
      { stepNum: 6, title: 'Spire & Antenna', description: 'The dramatic narrowing spire leading to the antenna at 300m. Stacked cone pieces tapering to a point.', pieces: [{ color: '#8B8D7A', shape: 'cone', count: 12, label: 'Cone 1×1' }, { color: '#B0B2A0', shape: 'cylinder', count: 6, label: 'Round 1×1 (Silver)' }], tip: 'The antenna piece is the final touch — handle it carefully as it can snap.' },
    ],
  },
  {
    id: 'millennium-falcon',
    name: 'Millennium Falcon',
    category: 'vehicles',
    difficulty: 'Expert',
    pieceCount: 7541,
    estimatedTime: '10-14 hrs',
    description: 'The fastest hunk of junk in the galaxy. The UCS Millennium Falcon is the ultimate Star Wars collector set.',
    funFact: 'This set was the largest and most expensive Lego set ever made when it launched in 2017.',
    tagline: 'Made the Kessel Run in 12 parsecs',
    accentColor: '#A0956A',
    tags: ['Star Wars', 'Sci-Fi', 'Ship', 'Movie'],
    steps: [
      { stepNum: 1, title: 'Dish & Cockpit Frame', description: 'Start with the asymmetric circular frame. Use large curved plates to get the iconic saucer shape.', pieces: [{ color: '#9B9B8A', shape: 'plate', count: 20, label: '2×8 Curved Plate (Gray)' }, { color: '#6B6B5E', shape: 'box', count: 12, label: '2×4 Dark Gray Brick' }] },
      { stepNum: 2, title: 'Engine Housing', description: 'The twin circular sublight engines at the rear. Stack cylinder rings and add thruster detail.', pieces: [{ color: '#6B6B5E', shape: 'cylinder', count: 8, label: '4×4 Round Brick' }, { color: '#C8A84B', shape: 'box', count: 4, label: '1×2 Tan Brick' }], tip: 'The engines are the most identifiable part — take extra time here.' },
      { stepNum: 3, title: 'Upper Hull Plating', description: 'Lay the patchwork of gray and tan hull tiles over the frame. Deliberate color variation gives the "used universe" look.', pieces: [{ color: '#A0956A', shape: 'tile', count: 40, label: '2×2 Tan Tile' }, { color: '#8C8C7A', shape: 'tile', count: 35, label: '2×4 Gray Tile' }], tip: 'Alternate tan and gray in an irregular pattern — too uniform looks wrong.' },
      { stepNum: 4, title: 'Cockpit Bubble', description: 'The iconic offset cockpit pod on the right side. Use transparent canopy pieces over the tan interior.', pieces: [{ color: '#88A0A8', shape: 'round', count: 2, label: 'Cockpit Canopy (Trans)' }, { color: '#C8A84B', shape: 'box', count: 4, label: '1×4 Tan Brick (Cockpit)' }] },
      { stepNum: 5, title: 'Quad Laser Cannons', description: 'Add the top and bottom gun turrets. Use barbell-shaped gun pieces on rotating bases.', pieces: [{ color: '#6B6B5E', shape: 'cylinder', count: 4, label: 'Stud Connector (Gun)' }, { color: '#9B9B8A', shape: 'box', count: 2, label: '2×2 Turntable' }] },
      { stepNum: 6, title: 'Sensor Dish & Details', description: 'The offset sensor dish, landing gear, and dozens of greeble detail pieces finish the build.', pieces: [{ color: '#9B9B8A', shape: 'round', count: 1, label: 'Radar Dish (Med)' }, { color: '#C8A84B', shape: 'box', count: 8, label: 'Greeble Bricks (Tan)' }], tip: 'The minifigures go last. Place them in the cockpit for the perfect display.' },
    ],
  },
  {
    id: 'colosseum',
    name: 'The Colosseum',
    category: 'landmarks',
    difficulty: 'Expert',
    pieceCount: 9036,
    estimatedTime: '13-16 hrs',
    description: 'Ancient Rome\'s greatest amphitheatre. This 1:600 scale model captures all three architectural orders and the iconic oval shape.',
    funFact: 'The real Colosseum could hold up to 80,000 spectators. Construction took just 10 years (70–80 AD).',
    tagline: '9,036 pieces of ancient history',
    accentColor: '#C9B99A',
    tags: ['Rome', 'Italy', 'Ancient', 'Architecture'],
    steps: [
      { stepNum: 1, title: 'Oval Footprint', description: 'The elliptical base using curved plates. This is geometrically unusual — follow instructions precisely.', pieces: [{ color: '#C9B99A', shape: 'plate', count: 24, label: '2×4 Curved Plate (Tan)' }, { color: '#B8A888', shape: 'plate', count: 16, label: '2×8 Plate (Light Tan)' }] },
      { stepNum: 2, title: 'Ground Floor Arches', description: '80 arches ring the ground floor using the Doric order. Each arch is identical.', pieces: [{ color: '#C9B99A', shape: 'arch', count: 40, label: '1×4 Arch Brick (Tan)' }, { color: '#B0A080', shape: 'box', count: 80, label: '1×2 Brick (Pilaster)' }], tip: 'Count your arches. 80 exactly — 40 per half.' },
      { stepNum: 3, title: 'Second Tier — Ionic', description: 'The Ionic-order second floor sits atop the Doric. Slightly narrower arches with scroll-capital details.', pieces: [{ color: '#C9B99A', shape: 'arch', count: 40, label: 'Arch Brick (2nd Floor)' }, { color: '#D4C8A8', shape: 'box', count: 20, label: 'Capital Piece (Ionic)' }] },
      { stepNum: 4, title: 'Third Tier — Corinthian', description: 'The topmost arched tier with ornate Corinthian capitals and shallow rectangular windows between each arch.', pieces: [{ color: '#C9B99A', shape: 'arch', count: 40, label: 'Arch Brick (3rd Floor)' }, { color: '#B0A080', shape: 'box', count: 40, label: '1×1 Window Brick' }] },
      { stepNum: 5, title: 'Interior Arena', description: 'The hypogeum — the complex underground system beneath the arena floor. Layered platforms with trapdoor openings.', pieces: [{ color: '#9B8C6E', shape: 'plate', count: 30, label: '2×6 Plate (Brown)' }, { color: '#7A6D55', shape: 'box', count: 16, label: '1×2 Dark Tan Brick' }], tip: 'This hidden section makes the set extra special — very few people see it.' },
      { stepNum: 6, title: 'Facade & Weathering', description: 'Add the exterior detail bricks that simulate centuries of weathering. Use darker tan pieces at deliberate spots.', pieces: [{ color: '#8C7D62', shape: 'box', count: 24, label: 'Dark Tan Accent Brick' }, { color: '#C9B99A', shape: 'tile', count: 60, label: '1×2 Tan Tile (Smooth)' }] },
    ],
  },
  {
    id: 'empire-state',
    name: 'Empire State Building',
    category: 'landmarks',
    difficulty: 'Intermediate',
    pieceCount: 1767,
    estimatedTime: '4-5 hrs',
    description: 'New York\'s Art Deco crown jewel. This Architecture set captures the stepped silhouette and iconic antenna.',
    funFact: 'The Empire State Building was the world\'s tallest building from 1931 to 1970.',
    tagline: 'New York\'s Art Deco masterpiece',
    accentColor: '#B0B4C0',
    tags: ['New York', 'Art Deco', 'Skyscraper', 'USA'],
    steps: [
      { stepNum: 1, title: 'Street-Level Base', description: 'Wide city block base with sidewalk tiles and yellow taxi details. Light gray tiles mimic Manhattan granite.', pieces: [{ color: '#C8C8C8', shape: 'tile', count: 20, label: '2×4 Plate (Lt. Gray)' }, { color: '#F5C800', shape: 'box', count: 2, label: '1×2 Yellow Brick (Taxi)' }] },
      { stepNum: 2, title: 'Lower Tower', description: 'The wide stepped lower floors. Art Deco setbacks begin here — each floor steps inward.', pieces: [{ color: '#A8ACB8', shape: 'box', count: 16, label: '2×4 Lt. Bluish Gray' }, { color: '#989CAA', shape: 'box', count: 12, label: '2×3 Brick' }] },
      { stepNum: 3, title: 'Mid Setbacks', description: 'Three more setbacks narrow the tower progressively. This is what gives the silhouette its stepped pyramid shape.', pieces: [{ color: '#A8ACB8', shape: 'box', count: 20, label: '2×2 Brick (Setback)' }, { color: '#8890A0', shape: 'slope', count: 8, label: '1×2 Slope (Setback Edge)' }] },
      { stepNum: 4, title: 'Observatory Deck', description: 'The circular observation deck at the 86th floor with the wrap-around railing detail.', pieces: [{ color: '#A8ACB8', shape: 'round', count: 1, label: 'Round Plate 4×4' }, { color: '#989CAA', shape: 'cylinder', count: 4, label: '1×1 Round (Railing Post)' }] },
      { stepNum: 5, title: 'Mooring Mast & Antenna', description: 'The tapered top tower and the iconic lightning rod antenna that caps the spire.', pieces: [{ color: '#A8ACB8', shape: 'cone', count: 4, label: 'Cone 1×1 (Spire)' }, { color: '#D4D8E0', shape: 'cylinder', count: 3, label: '1×1 Round Stud (Antenna)' }] },
    ],
  },
  {
    id: 'titanic',
    name: 'RMS Titanic',
    category: 'vehicles',
    difficulty: 'Expert',
    pieceCount: 9090,
    estimatedTime: '13-15 hrs',
    description: 'A 135cm long replica of the ill-fated ocean liner. Splits into three sections to reveal the stunning interior.',
    funFact: 'The real Titanic took 3 years to build in Belfast. Over 3,000 men worked on her construction.',
    tagline: '135cm of maritime history',
    accentColor: '#2C4A6E',
    tags: ['Ship', 'History', 'Ocean', '1912'],
    steps: [
      { stepNum: 1, title: 'Keel & Hull Sections', description: 'Three separate hull sections built simultaneously. Black hull below the waterline, white above.', pieces: [{ color: '#1A1A1A', shape: 'box', count: 40, label: '2×8 Black Hull Brick' }, { color: '#F0F0F0', shape: 'box', count: 40, label: '2×8 White Brick' }] },
      { stepNum: 2, title: 'Bow Section', description: 'The dramatic pointed bow — the most recognizable part of the ship.', pieces: [{ color: '#1A1A1A', shape: 'wedge', count: 12, label: 'Wedge Brick (Bow)' }, { color: '#1A1A1A', shape: 'slope', count: 8, label: '2×4 Slope (Bow)' }], tip: 'The bow pieces are specially molded — do not substitute.' },
      { stepNum: 3, title: 'Deck Levels', description: 'Seven decks stack upward from D to A Deck, each slightly narrower than the one below.', pieces: [{ color: '#D4C8A0', shape: 'plate', count: 30, label: '2×8 Plate (Tan Deck)' }, { color: '#F0F0F0', shape: 'box', count: 24, label: '1×2 White Brick (Rail)' }] },
      { stepNum: 4, title: 'Four Funnels', description: 'The four iconic black-topped orange funnels. Note: only three were functional on the real ship!', pieces: [{ color: '#D4703A', shape: 'cylinder', count: 4, label: 'Large Cylinder (Funnel)' }, { color: '#1A1A1A', shape: 'box', count: 4, label: '2×2 Black Top (Funnel Cap)' }], tip: 'Fun fact: the 4th funnel was purely decorative — just like these.' },
      { stepNum: 5, title: 'Superstructure & Lifeboats', description: 'The bridge, officer quarters, and the 20 lifeboats on davits (there were only enough for half the passengers).', pieces: [{ color: '#F0F0F0', shape: 'box', count: 20, label: '2×4 White Brick (Deck House)' }, { color: '#F0F0F0', shape: 'box', count: 10, label: '1×4 Brick (Lifeboat)' }] },
      { stepNum: 6, title: 'Interior Details', description: 'Each hull section opens to reveal grand staircase, ballroom, boiler rooms, and the officer\'s bridge.', pieces: [{ color: '#C8A84B', shape: 'box', count: 12, label: 'Gold Detail Brick (Ballroom)' }, { color: '#8B6914', shape: 'plate', count: 8, label: 'Dark Tan Stair Piece' }] },
    ],
  },
  {
    id: 'hogwarts-castle',
    name: 'Hogwarts Castle',
    category: 'fantasy',
    difficulty: 'Expert',
    pieceCount: 6020,
    estimatedTime: '9-12 hrs',
    description: 'The legendary school of witchcraft and wizardry. Over 6,000 pieces with 4 minifigures and micro-scale characters.',
    funFact: 'The real filming location for Hogwarts exterior scenes is Alnwick Castle in Northumberland, England.',
    tagline: 'Where magic begins',
    accentColor: '#5B4A3A',
    tags: ['Harry Potter', 'Fantasy', 'Castle', 'Movie'],
    steps: [
      { stepNum: 1, title: 'Rocky Foundation', description: 'The dramatic craggy hillside base using dark gray and medium gray irregular stone pieces.', pieces: [{ color: '#4A4A4A', shape: 'round', count: 16, label: 'Dark Gray Stone (Irregular)' }, { color: '#6B6B6B', shape: 'box', count: 20, label: 'Medium Gray Brick' }] },
      { stepNum: 2, title: 'Great Hall', description: 'The grand dining hall with long tables, floating candles, and the enchanted ceiling detail.', pieces: [{ color: '#5B4A3A', shape: 'box', count: 24, label: '2×4 Dark Tan Brick' }, { color: '#F0EDE8', shape: 'box', count: 8, label: '1×1 Round (Candle)' }], tip: 'The Great Hall is the centerpiece — spend extra time here.' },
      { stepNum: 3, title: 'Gryffindor Tower', description: 'The tall circular dormitory tower with the portrait-hole entrance and common room inside.', pieces: [{ color: '#5B4A3A', shape: 'cylinder', count: 6, label: 'Round Tower Brick' }, { color: '#8B0000', shape: 'box', count: 4, label: 'Dark Red (Gryffindor Color)' }] },
      { stepNum: 4, title: 'Astronomy Tower', description: 'The tallest tower with the telescope platform and dramatic spiral staircase.', pieces: [{ color: '#5B4A3A', shape: 'cylinder', count: 8, label: 'Tall Tower Brick' }, { color: '#9B9B9B', shape: 'cone', count: 2, label: 'Tower Cap (Cone)' }] },
      { stepNum: 5, title: 'Whomping Willow & Grounds', description: 'The animated tree, the covered bridge, Hagrid\'s hut, and the dark forest fringe.', pieces: [{ color: '#3A5228', shape: 'cone', count: 3, label: 'Green Tree Top' }, { color: '#6E2F1A', shape: 'cylinder', count: 2, label: 'Brown Trunk (Willow)' }] },
      { stepNum: 6, title: 'Finishing Details', description: 'Argus Filch\'s cat, the house-elf Dobby, the golden snitch, and all 4 minifigures in place.', pieces: [{ color: '#C8A84B', shape: 'round', count: 1, label: 'Golden Snitch (Round Gold)' }, { color: '#1A1A1A', shape: 'box', count: 4, label: 'Minifigure Stands' }] },
    ],
  },
  {
    id: 'ferrari-f40',
    name: 'Ferrari F40',
    category: 'vehicles',
    difficulty: 'Advanced',
    pieceCount: 1158,
    estimatedTime: '3-4 hrs',
    description: 'The legendary Italian supercar that defined an era. Accurate 1:8 scale model with working steering and V8 engine detail.',
    funFact: 'The real Ferrari F40 was the last car personally approved by Enzo Ferrari before his death in 1988.',
    tagline: 'Enzo Ferrari\'s final masterpiece',
    accentColor: '#CC0000',
    tags: ['Ferrari', 'Supercar', 'Italian', 'Classic'],
    steps: [
      { stepNum: 1, title: 'Chassis & Suspension', description: 'The low-slung racing chassis with working Ackermann steering and independent suspension on all four wheels.', pieces: [{ color: '#2A2A2A', shape: 'plate', count: 12, label: '2×8 Black Plate (Chassis)' }, { color: '#9B9B9B', shape: 'box', count: 8, label: 'Technic Beam (Suspension)' }] },
      { stepNum: 2, title: 'Twin-Turbo V8', description: 'The 478hp V8 engine with twin turbochargers. Each piston, cam, and turbo is represented.', pieces: [{ color: '#6B6B6B', shape: 'cylinder', count: 8, label: 'Piston Cylinder (Gray)' }, { color: '#C8A84B', shape: 'box', count: 4, label: 'Gold Turbo Piece' }], tip: 'The engine is displayed through the rear glass — worth building perfectly.' },
      { stepNum: 3, title: 'Body Tub', description: 'The iconic Pininfarina-designed carbon fiber body. Bright Lego red tiles cover the curved SNOT base.', pieces: [{ color: '#CC0000', shape: 'tile', count: 30, label: '1×2 Red Tile' }, { color: '#CC0000', shape: 'slope', count: 20, label: '2×2 Red Slope' }] },
      { stepNum: 4, title: 'Pop-up Headlights', description: 'Working pop-up headlight mechanism using a hidden hinge system under the front bonnet.', pieces: [{ color: '#F5F5F5', shape: 'box', count: 2, label: 'White Headlight Brick' }, { color: '#2A2A2A', shape: 'plate', count: 4, label: 'Hinge Plate (Black)' }] },
      { stepNum: 5, title: 'Interior Cockpit', description: 'Minimalist racing interior with bucket seats, roll cage, and the iconic rev counter dashboard.', pieces: [{ color: '#1A1A1A', shape: 'box', count: 6, label: 'Black Interior Brick' }, { color: '#CC0000', shape: 'box', count: 2, label: 'Red Seat Piece' }] },
      { stepNum: 6, title: 'Rear Wing & Diffuser', description: 'The massive rear spoiler and underbody diffuser that generate 850kg of downforce at top speed.', pieces: [{ color: '#CC0000', shape: 'plate', count: 6, label: 'Red Spoiler Plate' }, { color: '#CC0000', shape: 'wedge', count: 4, label: 'Diffuser Wedge' }] },
    ],
  },
  {
    id: 'apollo-saturn-v',
    name: 'Apollo Saturn V',
    category: 'space',
    difficulty: 'Advanced',
    pieceCount: 1969,
    estimatedTime: '5-6 hrs',
    description: 'The most powerful rocket ever built. This 1m tall model of the rocket that took humans to the Moon.',
    funFact: 'The piece count (1969) is a nod to the year Neil Armstrong first walked on the Moon.',
    tagline: '1969 pieces. One giant leap.',
    accentColor: '#E8E8E0',
    tags: ['NASA', 'Space', 'Moon', 'History', '1969'],
    steps: [
      { stepNum: 1, title: 'S-IC First Stage', description: 'The massive first stage booster with five F-1 engines at the base. White and black horizontal band detail.', pieces: [{ color: '#F0F0F0', shape: 'cylinder', count: 10, label: '2×2 Round (S-IC Body)' }, { color: '#1A1A1A', shape: 'box', count: 8, label: '1×2 Black Brick (Band)' }] },
      { stepNum: 2, title: 'Five F-1 Engines', description: 'The five most powerful rocket engines ever built. Bell-shaped nozzles in a quincunx pattern.', pieces: [{ color: '#9B9B9B', shape: 'cone', count: 5, label: 'Engine Bell (Gray Cone)' }, { color: '#C8A84B', shape: 'round', count: 5, label: 'Gold Round (Thrust Chamber)' }], tip: 'The five engines are identical — build all five before attaching them.' },
      { stepNum: 3, title: 'S-II Second Stage', description: 'The slimmer second stage with J-2 engines. Transition interstage ring connects to S-IC.', pieces: [{ color: '#F0F0F0', shape: 'cylinder', count: 8, label: '2×2 Round (S-II Body)' }, { color: '#1A1A1A', shape: 'box', count: 4, label: 'Black Interstage Band' }] },
      { stepNum: 4, title: 'S-IVB Third Stage', description: 'The smallest stage, housing the single J-2 engine and the precious Apollo spacecraft payload.', pieces: [{ color: '#F0F0F0', shape: 'cylinder', count: 6, label: '2×2 Round (S-IVB)' }, { color: '#C8A84B', shape: 'cone', count: 1, label: 'Gold Top Transition' }] },
      { stepNum: 5, title: 'Command & Service Module', description: 'Columbia — the Apollo 11 CSM. The distinctive conical Command Module with the launch escape tower.', pieces: [{ color: '#C8C8C0', shape: 'cone', count: 2, label: 'Silver-Gray Cone (CM)' }, { color: '#F0F0F0', shape: 'cylinder', count: 2, label: 'White Cylinder (SM)' }] },
      { stepNum: 6, title: 'Lunar Module Eagle', description: 'The spindly lander that touched down in the Sea of Tranquility. Includes separate descent and ascent stages.', pieces: [{ color: '#C8A84B', shape: 'box', count: 4, label: 'Gold Foil Piece (LM Descent)' }, { color: '#9B9B9B', shape: 'box', count: 4, label: 'Gray Piece (LM Ascent)' }], tip: 'Eagle is small but intricate — worth the extra care.' },
    ],
  },
  {
    id: 'taj-mahal',
    name: 'Taj Mahal',
    category: 'landmarks',
    difficulty: 'Expert',
    pieceCount: 5923,
    estimatedTime: '9-11 hrs',
    description: 'Shah Jahan\'s monument to love. The great white marble mausoleum at 1:200 scale in brilliant white Lego bricks.',
    funFact: 'Over 20,000 workers and 1,000 elephants spent 22 years building the real Taj Mahal.',
    tagline: 'A monument to eternal love',
    accentColor: '#EDE8DF',
    tags: ['India', 'Mughal', 'Marble', 'UNESCO'],
    steps: [
      { stepNum: 1, title: 'Raised Platform', description: 'The vast raised marble terrace (dawaza). White tiles on a wide 32×32 baseplate with red sandstone path detail.', pieces: [{ color: '#F5F0E8', shape: 'tile', count: 40, label: '2×4 White Tile (Platform)' }, { color: '#CC4422', shape: 'tile', count: 8, label: 'Dark Red Tile (Path)' }] },
      { stepNum: 2, title: 'Main Dome', description: 'The onion-shaped central dome — Lego\'s most complex dome build. Layered rings of white curved bricks.', pieces: [{ color: '#F5F0E8', shape: 'round', count: 8, label: '4×4 Round White (Dome)' }, { color: '#F5F0E8', shape: 'cone', count: 4, label: 'White Cone (Dome Peak)' }], tip: 'Build the dome from the bottom up — each ring gets slightly narrower.' },
      { stepNum: 3, title: 'Four Minarets', description: 'The four slender towers at each corner of the platform. Identical — build all four together.', pieces: [{ color: '#F5F0E8', shape: 'cylinder', count: 20, label: 'White Round (Minaret Body)' }, { color: '#F5F0E8', shape: 'cone', count: 4, label: 'White Cone (Minaret Top)' }] },
      { stepNum: 4, title: 'Pointed Arches', description: 'The iwan archways on all four faces. Elegant pointed arch bricks unique to this set.', pieces: [{ color: '#F5F0E8', shape: 'arch', count: 16, label: 'Pointed Arch (Iwan)' }, { color: '#F5F0E8', shape: 'box', count: 12, label: '1×2 White Pilaster' }] },
      { stepNum: 5, title: 'Chhatris & Finials', description: 'The decorative domed kiosks at each corner of the main building and the brass finial at the apex.', pieces: [{ color: '#F5F0E8', shape: 'round', count: 4, label: 'Small Dome (Chhatri)' }, { color: '#C8A84B', shape: 'cone', count: 1, label: 'Gold Finial (Apex)' }] },
      { stepNum: 6, title: 'Reflecting Pool', description: 'The long rectangular pool that runs from the gateway to the mausoleum, perfectly bisecting the garden.', pieces: [{ color: '#7EB8D0', shape: 'tile', count: 20, label: 'Light Blue Tile (Water)' }, { color: '#3A8038', shape: 'tile', count: 16, label: 'Green Tile (Garden)' }] },
    ],
  },
  {
    id: 'great-wall',
    name: 'Great Wall of China',
    category: 'landmarks',
    difficulty: 'Advanced',
    pieceCount: 1551,
    estimatedTime: '3-4 hrs',
    description: 'The iconic fortification winding over Chinese mountains. This Architecture set captures a dramatic mountain pass section.',
    funFact: 'The Great Wall stretches over 21,000 km. Laid end-to-end, its bricks would circle the Earth at the equator.',
    tagline: 'One of humanity\'s greatest achievements',
    accentColor: '#9B8B6B',
    tags: ['China', 'UNESCO', 'Ancient', 'Architecture'],
    steps: [
      { stepNum: 1, title: 'Mountain Terrain', description: 'Rocky mountain base in dark gray with irregular stone-effect pieces creating the dramatic hillside.', pieces: [{ color: '#4A4A4A', shape: 'round', count: 12, label: 'Dark Gray Stone Piece' }, { color: '#6B6B6B', shape: 'box', count: 16, label: 'Medium Gray Irregular Brick' }] },
      { stepNum: 2, title: 'Wall Foundation', description: 'The 8-meter thick base of the wall — massive gray stone bricks in alternating bond pattern.', pieces: [{ color: '#9B8B6B', shape: 'box', count: 20, label: '2×4 Tan-Gray Brick (Base)' }, { color: '#8B7B5B', shape: 'plate', count: 12, label: '2×8 Plate (Foundation)' }] },
      { stepNum: 3, title: 'Walkway & Battlement', description: 'The wide enough-for-ten-soldiers walkway and the iconic crenellated battlements on top.', pieces: [{ color: '#9B8B6B', shape: 'tile', count: 16, label: '2×4 Tile (Walkway)' }, { color: '#9B8B6B', shape: 'stairStep', count: 8, label: 'Merlon Piece (Battlement)' }] },
      { stepNum: 4, title: 'Watch Tower', description: 'The square watchtower with two-story interior. Signal fires lit here could transmit messages 750km in one day.', pieces: [{ color: '#9B8B6B', shape: 'box', count: 12, label: '2×4 Tower Brick' }, { color: '#8B7B5B', shape: 'slope', count: 4, label: 'Slope (Tower Roof)' }] },
    ],
  },
  {
    id: 'porsche-911',
    name: 'Porsche 911 GT3 RS',
    category: 'vehicles',
    difficulty: 'Advanced',
    pieceCount: 2704,
    estimatedTime: '6-8 hrs',
    description: 'Stuttgart\'s ultimate track weapon in Lego Technic form. Features a flat-six engine, full suspension, and working PDK gearbox.',
    funFact: 'Porsche took 18 months consulting with Lego designers to ensure every detail was accurate.',
    tagline: 'Born on the Nürburgring',
    accentColor: '#FF6600',
    tags: ['Porsche', 'Technic', 'German', 'Track'],
    steps: [
      { stepNum: 1, title: 'Technic Frame', description: 'The rigid Technic beam skeleton that the body clips onto. All mechanisms are embedded here first.', pieces: [{ color: '#888888', shape: 'box', count: 20, label: 'Gray Technic Beam (Frame)' }, { color: '#222222', shape: 'box', count: 12, label: 'Black Technic Pin (Connect)' }] },
      { stepNum: 2, title: 'Flat-Six Engine', description: '6 pistons, cam shaft, timing covers — an incredibly accurate replica of the 4.0L naturally aspirated engine.', pieces: [{ color: '#888888', shape: 'cylinder', count: 6, label: 'Piston Cylinder' }, { color: '#888888', shape: 'box', count: 4, label: 'Cam Beam Piece' }], tip: 'This engine is the heart of the model. Build it slowly and check each piston fires correctly.' },
      { stepNum: 3, title: 'Full Suspension', description: 'Independent coilover suspension on all four corners with steering that couples to the front wheel angle.', pieces: [{ color: '#888888', shape: 'box', count: 8, label: 'Wishbone Beam (Suspension)' }, { color: '#888888', shape: 'cylinder', count: 4, label: 'Coilover Spring' }] },
      { stepNum: 4, title: 'PDK Gearbox', description: 'The sequential transmission with a sequential gear-shift paddle mechanism. Changes "gears" via shift paddles.', pieces: [{ color: '#444444', shape: 'box', count: 6, label: 'Gear Piece (PDK)' }, { color: '#888888', shape: 'box', count: 4, label: 'Shift Lever Beam' }] },
      { stepNum: 5, title: 'RS Orange Bodywork', description: 'The flared wide-body kit in Lava Orange. Each panel is a large single-piece molding unique to this set.', pieces: [{ color: '#FF6600', shape: 'box', count: 10, label: 'Orange Panel Piece (Body)' }, { color: '#111111', shape: 'box', count: 6, label: 'Black Trim (Diffuser)' }] },
      { stepNum: 6, title: 'Wing & Wheels', description: 'The enormous swan-neck rear wing and the 18-inch center-lock Michelin Sport Cup tires.', pieces: [{ color: '#FF6600', shape: 'plate', count: 3, label: 'Orange Wing Plate' }, { color: '#111111', shape: 'cylinder', count: 4, label: 'Tire (Black Round)' }] },
    ],
  },
  {
    id: 'iss',
    name: 'International Space Station',
    category: 'space',
    difficulty: 'Advanced',
    pieceCount: 864,
    estimatedTime: '2-3 hrs',
    description: 'Humanity\'s orbital home. The ISS set captures the distinctive H-shape with extending solar arrays.',
    funFact: 'The ISS has been continuously inhabited since November 2000 and orbits Earth 16 times per day.',
    tagline: 'Home for astronauts since 2000',
    accentColor: '#C8D0D8',
    tags: ['NASA', 'ESA', 'Space', 'Orbital', 'Science'],
    steps: [
      { stepNum: 1, title: 'Central Truss', description: 'The long horizontal backbone truss that the solar arrays attach to. Light gray Technic beams in a cross pattern.', pieces: [{ color: '#C0C8D0', shape: 'box', count: 10, label: 'Lt. Gray Beam (Truss)' }, { color: '#9BA0A8', shape: 'box', count: 6, label: 'Darker Gray Connector' }] },
      { stepNum: 2, title: 'Habitation Modules', description: 'Eight cylindrical pressurized modules including US Lab Destiny and Russian Zvezda.', pieces: [{ color: '#C8D0D8', shape: 'cylinder', count: 8, label: 'Round Module (Cylinder)' }, { color: '#E0E4E8', shape: 'box', count: 6, label: 'White Module Endcap' }] },
      { stepNum: 3, title: 'Solar Arrays', description: 'Eight massive solar wings totaling 2,500m² — each is made from blue-black tiles on Technic frames.', pieces: [{ color: '#1A2A40', shape: 'tile', count: 24, label: 'Dark Blue Tile (Solar Cell)' }, { color: '#9BA0A8', shape: 'box', count: 8, label: 'Gray Array Frame' }], tip: 'The arrays extend horizontally — make sure both sides mirror each other.' },
      { stepNum: 4, title: 'Radiator Panels', description: 'Heat rejection panels keeping the station cool. White hexagonal-shaped pieces alongside the truss.', pieces: [{ color: '#E8ECF0', shape: 'plate', count: 8, label: 'White Plate (Radiator)' }, { color: '#9BA0A8', shape: 'box', count: 4, label: 'Gray Radiator Frame' }] },
    ],
  },
];

// For the free build section — extended piece library with thousands of variants
export const FREE_BUILD_CATEGORIES = [
  { id: 'system', label: 'System Bricks', count: 180 },
  { id: 'technic', label: 'Technic', count: 120 },
  { id: 'plates', label: 'Plates & Tiles', count: 90 },
  { id: 'slopes', label: 'Slopes & Wedges', count: 75 },
  { id: 'curves', label: 'Arches & Curves', count: 60 },
  { id: 'special', label: 'Special Pieces', count: 150 },
  { id: 'minifig', label: 'Minifig Parts', count: 80 },
  { id: 'nature', label: 'Nature & Plants', count: 55 },
  { id: 'building', label: 'Building & Doors', count: 70 },
  { id: 'transport', label: 'Transport', count: 95 },
];
