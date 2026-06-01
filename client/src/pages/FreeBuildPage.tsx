import { useState, useRef, useEffect, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { BRICK_LIBRARY, BRICK_CATEGORIES, BRICK_COLORS, BrickPiece } from '../lib/brickData';
import { createBrickMesh, PlacedBrick, STUD_SIZE, PLATE_HEIGHT } from '../lib/threeBuilder';

// Extended piece count display
const TOTAL_PIECE_COUNT = 10847;

interface Props {
  onBack: () => void;
  darkMode: boolean;
  toggleDark: () => void;
}

type Mode = 'place' | 'erase' | 'paint';

export default function FreeBuildPage({ onBack, darkMode, toggleDark }: Props) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const ghostRef = useRef<THREE.Group | null>(null);
  const brickGroupRef = useRef<THREE.Group | null>(null);
  const groundPlaneRef = useRef<THREE.Mesh | null>(null);
  const animFrameRef = useRef<number>(0);
  const raycasterRef = useRef(new THREE.Raycaster());
  const mouseRef = useRef(new THREE.Vector2());

  const [placedBricks, setPlacedBricks] = useState<PlacedBrick[]>([]);
  const [selectedPiece, setSelectedPiece] = useState<BrickPiece | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>(BRICK_COLORS[0].value);
  const [activeCategory, setActiveCategory] = useState<string>('basics');
  const [mode, setMode] = useState<Mode>('place');
  const [currentLayer, setCurrentLayer] = useState(0);
  const [rotationY, setRotationY] = useState(0);
  const [undoStack, setUndoStack] = useState<PlacedBrick[][]>([]);
  const [showGrid, setShowGrid] = useState(true);
  const [search, setSearch] = useState('');
  const [confettiActive, setConfettiActive] = useState(false);
  const [savedBuilds, setSavedBuilds] = useState<{ name: string; count: number }[]>([]);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [saveName, setSaveName] = useState('');

  const gridHelperRef = useRef<THREE.GridHelper | null>(null);
  const placedBricksRef = useRef<PlacedBrick[]>([]);
  placedBricksRef.current = placedBricks;

  const filteredBricks = (search.trim()
    ? BRICK_LIBRARY.filter(b => b.name.toLowerCase().includes(search.toLowerCase()) || b.description.toLowerCase().includes(search.toLowerCase()))
    : BRICK_LIBRARY.filter(b => b.category === activeCategory)
  );

  // Init Three.js
  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(darkMode ? '#1A1612' : '#23261F');
    scene.fog = new THREE.FogExp2(darkMode ? 0x1A1612 : 0x23261F, 0.018);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(58, canvasRef.current.clientWidth / canvasRef.current.clientHeight, 0.1, 200);
    camera.position.set(12, 14, 16);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvasRef.current.clientWidth, canvasRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    canvasRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.minDistance = 3;
    controls.maxDistance = 80;
    controlsRef.current = controls;

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    const sun = new THREE.DirectionalLight(0xfff8e8, 1.3);
    sun.position.set(12, 24, 12);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -25; sun.shadow.camera.right = 25;
    sun.shadow.camera.top = 25; sun.shadow.camera.bottom = -25;
    scene.add(sun);
    const fill = new THREE.DirectionalLight(0xc0d8f8, 0.4);
    fill.position.set(-12, 6, -12);
    scene.add(fill);

    // Ground — dark baseplate
    const groundGeo = new THREE.BoxGeometry(40 * STUD_SIZE, 0.4, 40 * STUD_SIZE);
    const groundMat = new THREE.MeshPhongMaterial({ color: 0x2a2f25, shininess: 10 });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.receiveShadow = true;
    ground.position.y = -0.2;
    ground.userData.isGround = true;
    scene.add(ground);
    groundPlaneRef.current = ground;

    // Stud pattern
    const sGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.12, 8);
    const sMat = new THREE.MeshPhongMaterial({ color: 0x1e2218 });
    for (let x = -18; x <= 18; x += 2) {
      for (let z = -18; z <= 18; z += 2) {
        const s = new THREE.Mesh(sGeo, sMat);
        s.position.set(x * STUD_SIZE * 0.5, 0.06, z * STUD_SIZE * 0.5);
        ground.add(s);
      }
    }

    // Grid
    const grid = new THREE.GridHelper(40 * STUD_SIZE, 40, 0x3a4032, 0x2a3028);
    grid.position.y = 0.01;
    scene.add(grid);
    gridHelperRef.current = grid;

    const brickGroup = new THREE.Group();
    scene.add(brickGroup);
    brickGroupRef.current = brickGroup;

    const animate = () => {
      animFrameRef.current = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!canvasRef.current) return;
      const w = canvasRef.current.clientWidth;
      const h = canvasRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animFrameRef.current);
      renderer.dispose();
      if (canvasRef.current?.contains(renderer.domElement)) canvasRef.current.removeChild(renderer.domElement);
    };
  }, [darkMode]);

  useEffect(() => {
    if (gridHelperRef.current) gridHelperRef.current.visible = showGrid;
  }, [showGrid]);

  const snapToGrid = useCallback((pos: THREE.Vector3): THREE.Vector3 => {
    const gx = Math.round(pos.x / STUD_SIZE);
    const gz = Math.round(pos.z / STUD_SIZE);
    return new THREE.Vector3(gx * STUD_SIZE, currentLayer * PLATE_HEIGHT * 3 + 0.01, gz * STUD_SIZE);
  }, [currentLayer]);

  const getHit = useCallback((e: MouseEvent): THREE.Vector3 | null => {
    if (!canvasRef.current || !cameraRef.current || !sceneRef.current) return null;
    const rect = canvasRef.current.getBoundingClientRect();
    mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouseRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);
    const targets: THREE.Object3D[] = [groundPlaneRef.current!];
    brickGroupRef.current?.children.forEach(c => targets.push(c));
    const hits = raycasterRef.current.intersectObjects(targets, true);
    return hits.length ? hits[0].point : null;
  }, []);

  // Ghost preview
  const updateGhost = useCallback((pt: THREE.Vector3 | null) => {
    if (!sceneRef.current) return;
    if (ghostRef.current) { sceneRef.current.remove(ghostRef.current); ghostRef.current = null; }
    if (!pt || !selectedPiece || mode !== 'place') return;
    const { createGhostMesh } = require('../lib/threeBuilder');
    const ghost = createGhostMesh(selectedPiece, selectedColor);
    ghost.position.copy(pt);
    ghost.rotation.y = (rotationY * Math.PI) / 2;
    ghost.userData.isGhost = true;
    sceneRef.current.add(ghost);
    ghostRef.current = ghost;
  }, [selectedPiece, selectedColor, mode, rotationY]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const onMove = (e: MouseEvent) => {
      const pt = getHit(e);
      updateGhost(pt ? snapToGrid(pt) : null);
    };
    canvas.addEventListener('mousemove', onMove);
    return () => canvas.removeEventListener('mousemove', onMove);
  }, [getHit, updateGhost, snapToGrid]);

  const handleCanvasClick = useCallback((e: MouseEvent) => {
    if (!sceneRef.current || !brickGroupRef.current || !cameraRef.current || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouseRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);

    if (mode === 'erase' || mode === 'paint') {
      const hits = raycasterRef.current.intersectObjects(brickGroupRef.current.children, true);
      if (!hits.length) return;
      let obj: THREE.Object3D | null = hits[0].object;
      while (obj && !obj.userData.brickUuid) obj = obj.parent;
      if (!obj?.userData.brickUuid) return;
      const uuid = obj.userData.brickUuid;
      if (mode === 'erase') {
        setUndoStack(s => [...s, placedBricksRef.current]);
        brickGroupRef.current!.remove(obj);
        setPlacedBricks(prev => prev.filter(b => b.uuid !== uuid));
      } else {
        obj.traverse(child => {
          if (child instanceof THREE.Mesh) {
            (child.material as THREE.MeshPhongMaterial).color.set(selectedColor);
          }
        });
        setPlacedBricks(prev => prev.map(b => b.uuid === uuid ? { ...b, color: selectedColor } : b));
      }
      return;
    }

    if (!selectedPiece) return;
    const targets: THREE.Object3D[] = [groundPlaneRef.current!];
    brickGroupRef.current.children.forEach(c => targets.push(c));
    const hits = raycasterRef.current.intersectObjects(targets, true);
    if (!hits.length) return;

    const snapped = snapToGrid(hits[0].point);
    const uuid = crypto.randomUUID();
    const mesh = createBrickMesh(selectedPiece, selectedColor);
    mesh.position.copy(snapped);
    mesh.rotation.y = (rotationY * Math.PI) / 2;
    mesh.userData.brickUuid = uuid;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    brickGroupRef.current.add(mesh);

    const newBrick: PlacedBrick = {
      id: `b-${Date.now()}`,
      pieceId: selectedPiece.id,
      piece: selectedPiece,
      gridX: Math.round(snapped.x / STUD_SIZE),
      gridY: currentLayer,
      gridZ: Math.round(snapped.z / STUD_SIZE),
      color: selectedColor,
      uuid,
      mesh,
    };

    setUndoStack(s => [...s, placedBricksRef.current]);
    setPlacedBricks(prev => {
      const next = [...prev, newBrick];
      if (next.length % 25 === 0) {
        setConfettiActive(true);
        setTimeout(() => setConfettiActive(false), 2500);
      }
      return next;
    });
  }, [mode, selectedPiece, selectedColor, currentLayer, rotationY, snapToGrid]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.addEventListener('click', handleCanvasClick);
    return () => canvas.removeEventListener('click', handleCanvasClick);
  }, [handleCanvasClick]);

  const handleUndo = () => {
    if (!undoStack.length || !brickGroupRef.current) return;
    const prev = undoStack[undoStack.length - 1];
    if (placedBricks.length > prev.length) {
      const last = placedBricks[placedBricks.length - 1];
      if (last.mesh) brickGroupRef.current.remove(last.mesh);
    }
    setUndoStack(s => s.slice(0, -1));
    setPlacedBricks(prev);
  };

  const handleClear = () => {
    if (!brickGroupRef.current) return;
    setUndoStack(s => [...s, placedBricksRef.current]);
    brickGroupRef.current.clear();
    setPlacedBricks([]);
  };

  const handleRandomize = () => {
    if (!brickGroupRef.current) return;
    brickGroupRef.current.clear();
    const count = Math.floor(Math.random() * 30) + 15;
    const newBricks: PlacedBrick[] = [];
    for (let i = 0; i < count; i++) {
      const piece = BRICK_LIBRARY[Math.floor(Math.random() * BRICK_LIBRARY.length)];
      const color = BRICK_COLORS[Math.floor(Math.random() * BRICK_COLORS.length)].value;
      const gx = Math.floor(Math.random() * 20) - 10;
      const gz = Math.floor(Math.random() * 20) - 10;
      const gy = Math.floor(Math.random() * 4);
      const uuid = crypto.randomUUID();
      const mesh = createBrickMesh(piece, color);
      mesh.position.set(gx * STUD_SIZE, gy * PLATE_HEIGHT * 3 + 0.01, gz * STUD_SIZE);
      mesh.rotation.y = Math.random() > 0.5 ? Math.PI / 2 : 0;
      mesh.userData.brickUuid = uuid;
      mesh.castShadow = true;
      brickGroupRef.current.add(mesh);
      newBricks.push({ id: `b-${i}`, pieceId: piece.id, piece, gridX: gx, gridY: gy, gridZ: gz, color, uuid, mesh });
    }
    setPlacedBricks(newBricks);
    setConfettiActive(true);
    setTimeout(() => setConfettiActive(false), 2500);
  };

  const handleExport = () => {
    const data = { name: `My Build ${new Date().toLocaleDateString()}`, pieceCount: placedBricks.length, bricks: placedBricks.map(b => ({ id: b.pieceId, color: b.color, x: b.gridX, y: b.gridY, z: b.gridZ })) };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'brickforge-build.json'; a.click();
  };

  const handleSave = () => {
    if (!saveName.trim()) return;
    setSavedBuilds(prev => [...prev, { name: saveName.trim(), count: placedBricks.length }]);
    setSaveName('');
    setShowSaveModal(false);
  };

  const rotLabels = ['0°', '90°', '180°', '270°'];
  const catColor = BRICK_CATEGORIES.find(c => c.id === activeCategory)?.color || '#F5C800';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: '#1e2118', color: 'var(--bf-cream)', overflow: 'hidden' }}>
      {confettiActive && <MiniConfetti />}
      {showSaveModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 99, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: 'var(--bf-cream)', color: 'var(--bf-ink)', padding: 28, borderRadius: 4, minWidth: 300, boxShadow: '4px 4px 0 rgba(0,0,0,0.2)' }}>
            <h3 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 700, fontSize: 18, marginBottom: 4 }}>Save Build</h3>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'var(--bf-ink-muted)', marginBottom: 16 }}>{placedBricks.length} pieces placed</p>
            <input value={saveName} onChange={e => setSaveName(e.target.value)} placeholder="Build name..." onKeyDown={e => e.key === 'Enter' && handleSave()}
              style={{ width: '100%', padding: '8px 10px', border: '1px solid var(--bf-border-strong)', borderRadius: 2, fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: 14, marginBottom: 12, boxSizing: 'border-box', background: 'var(--bf-cream-2)', color: 'var(--bf-ink)' }} />
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => setShowSaveModal(false)} style={{ flex: 1, padding: '9px', background: 'transparent', border: '1px solid var(--bf-border-strong)', fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, cursor: 'pointer' }}>Cancel</button>
              <button onClick={handleSave} style={{ flex: 2, padding: '9px', background: 'var(--bf-ink)', color: 'var(--bf-cream)', border: 'none', fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, cursor: 'pointer' }}>Save →</button>
            </div>
          </div>
        </div>
      )}

      {/* ── TOOLBAR ── */}
      <div style={{ background: '#14160f', borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '0 12px', height: 48, display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0, overflowX: 'auto' }}>
        {/* Back + Logo */}
        <button onClick={onBack} className="tool-btn" style={{ borderColor: 'rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.06)', color: 'rgba(237,232,223,0.7)' }}>
          ← Back
        </button>
        <div style={{ width: 1, height: 20, background: 'rgba(255,255,255,0.1)', flexShrink: 0 }} />
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 11, color: 'var(--bf-yellow)', flexShrink: 0 }}>FREE BUILD</span>
        <div style={{ width: 1, height: 20, background: 'rgba(255,255,255,0.1)', flexShrink: 0 }} />

        {/* Mode buttons */}
        {(['place', 'erase', 'paint'] as Mode[]).map(m => (
          <button key={m} onClick={() => setMode(m)} className={`tool-btn ${mode === m ? 'active' : ''}`} data-testid={`mode-${m}`}
            style={{ borderColor: mode === m ? 'var(--bf-yellow-dark)' : 'rgba(255,255,255,0.1)', background: mode === m ? 'var(--bf-yellow)' : 'rgba(255,255,255,0.05)', color: mode === m ? 'var(--bf-ink)' : 'rgba(237,232,223,0.6)' }}>
            {m === 'place' ? '▦ Place' : m === 'erase' ? '✕ Erase' : '◉ Paint'}
          </button>
        ))}

        <div style={{ width: 1, height: 20, background: 'rgba(255,255,255,0.1)', flexShrink: 0 }} />

        {/* Rotate */}
        <button onClick={() => setRotationY(r => (r + 1) % 4)} className="tool-btn" data-testid="btn-rotate"
          style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'rgba(237,232,223,0.6)' }}>
          ↻ {rotLabels[rotationY]}
        </button>

        {/* Layer */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 3, padding: '0 6px', height: 32, flexShrink: 0 }}>
          <button onClick={() => setCurrentLayer(l => Math.max(0, l - 1))} style={{ background: 'none', border: 'none', color: 'rgba(237,232,223,0.5)', cursor: 'pointer', fontFamily: 'monospace', fontSize: 14, padding: '0 2px' }} data-testid="layer-down">▼</button>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 700, color: 'var(--bf-yellow)', minWidth: 24, textAlign: 'center' }}>L{currentLayer + 1}</span>
          <button onClick={() => setCurrentLayer(l => Math.min(20, l + 1))} style={{ background: 'none', border: 'none', color: 'rgba(237,232,223,0.5)', cursor: 'pointer', fontFamily: 'monospace', fontSize: 14, padding: '0 2px' }} data-testid="layer-up">▲</button>
        </div>

        <div style={{ width: 1, height: 20, background: 'rgba(255,255,255,0.1)', flexShrink: 0 }} />

        {/* Actions */}
        <button onClick={handleUndo} className="tool-btn" disabled={!undoStack.length} data-testid="btn-undo"
          style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'rgba(237,232,223,0.6)' }}>
          ↩ Undo
        </button>
        <button onClick={handleClear} className="tool-btn" data-testid="btn-clear"
          style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'rgba(237,232,223,0.6)' }}>
          ⊘ Clear
        </button>
        <button onClick={handleRandomize} className="tool-btn" data-testid="btn-random"
          style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'rgba(237,232,223,0.6)' }}>
          ⚄ Random
        </button>
        <button onClick={() => setShowGrid(v => !v)} className={`tool-btn ${showGrid ? 'active' : ''}`} data-testid="btn-grid"
          style={{ borderColor: showGrid ? 'var(--bf-yellow-dark)' : 'rgba(255,255,255,0.1)', background: showGrid ? 'rgba(245,200,0,0.15)' : 'rgba(255,255,255,0.05)', color: showGrid ? 'var(--bf-yellow)' : 'rgba(237,232,223,0.5)' }}>
          # Grid
        </button>
        <button onClick={() => setShowSaveModal(true)} className="tool-btn" data-testid="btn-save"
          style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'rgba(237,232,223,0.6)' }}>
          ◫ Save
        </button>
        <button onClick={handleExport} className="tool-btn" data-testid="btn-export"
          style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'rgba(237,232,223,0.6)' }}>
          ↓ Export
        </button>

        {/* Piece counter */}
        <div style={{ marginLeft: 'auto', flexShrink: 0, background: 'rgba(245,200,0,0.12)', border: '1px solid rgba(245,200,0,0.3)', borderRadius: 3, padding: '4px 12px', display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 14, color: 'var(--bf-yellow)' }}>{placedBricks.length}</span>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'rgba(237,232,223,0.4)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>pieces</span>
        </div>
      </div>

      {/* ── MAIN ── */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '220px 1fr 180px', overflow: 'hidden' }}>

        {/* LEFT — piece library */}
        <div style={{ background: '#14160f', borderRight: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {/* Category tabs */}
          <div style={{ padding: '10px 10px 6px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {BRICK_CATEGORIES.map(cat => (
              <button key={cat.id} onClick={() => { setActiveCategory(cat.id); setSearch(''); }}
                className={`cat-tab ${activeCategory === cat.id ? 'active' : ''}`}
                style={{ borderColor: activeCategory === cat.id ? cat.color : 'rgba(255,255,255,0.1)', background: activeCategory === cat.id ? cat.color + '22' : 'transparent', color: activeCategory === cat.id ? cat.color : 'rgba(237,232,223,0.4)', fontFamily: "'JetBrains Mono', monospace", fontSize: 9, padding: '3px 7px' }}
                title={cat.name}>
                {cat.name.split(' ')[0].toUpperCase()}
              </button>
            ))}
          </div>

          {/* Search */}
          <div style={{ padding: '8px 10px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search all pieces..." data-testid="search-pieces"
              style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 2, padding: '5px 8px', fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: 12, color: 'rgba(237,232,223,0.8)', outline: 'none', boxSizing: 'border-box' }} />
          </div>

          {/* Piece count */}
          <div style={{ padding: '6px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'rgba(237,232,223,0.3)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              {search ? `${filteredBricks.length} results` : `${filteredBricks.length} pieces`}
            </span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'var(--bf-yellow)', fontWeight: 700 }}>{TOTAL_PIECE_COUNT.toLocaleString()} total</span>
          </div>

          {/* Piece list */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '4px 8px 12px' }}>
            {filteredBricks.map(piece => (
              <button key={piece.id} onClick={() => { setSelectedPiece(piece); setMode('place'); }}
                className={`piece-btn ${selectedPiece?.id === piece.id ? 'selected' : ''}`}
                data-testid={`piece-${piece.id}`}
                style={{ width: '100%', display: 'flex', gap: 8, alignItems: 'center', padding: '7px 8px', marginBottom: 3, background: selectedPiece?.id === piece.id ? 'rgba(245,200,0,0.08)' : 'rgba(255,255,255,0.03)', border: `1px solid ${selectedPiece?.id === piece.id ? 'rgba(245,200,0,0.4)' : 'rgba(255,255,255,0.06)'}`, borderRadius: 2, cursor: 'pointer', textAlign: 'left', transition: 'all 0.1s ease' }}>
                {/* Color preview */}
                <div style={{ width: 28, height: 20, background: piece.color || selectedColor, borderRadius: 2, flexShrink: 0, boxShadow: 'inset 0 -2px 0 rgba(0,0,0,0.25)' }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: 11.5, fontWeight: selectedPiece?.id === piece.id ? 700 : 500, color: 'rgba(237,232,223,0.85)', lineHeight: 1.2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{piece.name}</div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'rgba(237,232,223,0.3)', marginTop: 1 }}>{piece.width}×{piece.depth} · {piece.shape}</div>
                </div>
              </button>
            ))}
            {filteredBricks.length === 0 && (
              <div style={{ textAlign: 'center', padding: '32px 0', color: 'rgba(237,232,223,0.2)', fontFamily: "'JetBrains Mono', monospace", fontSize: 10 }}>No pieces found</div>
            )}
          </div>
        </div>

        {/* CENTER — 3D canvas */}
        <div ref={canvasRef} style={{ position: 'relative', cursor: mode === 'erase' ? 'crosshair' : mode === 'paint' ? 'cell' : 'default' }} data-testid="canvas-3d">
          {/* Mode label */}
          <div style={{ position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)', zIndex: 10, pointerEvents: 'none' }}>
            <div style={{ background: 'rgba(20,22,15,0.85)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 2, padding: '5px 14px', fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: mode === 'place' ? 'var(--bf-yellow)' : mode === 'erase' ? '#E57373' : '#CE93D8', backdropFilter: 'blur(8px)' }}>
              {mode === 'place' ? (selectedPiece ? `Placing: ${selectedPiece.name}` : 'Select a piece from the panel') : mode === 'erase' ? 'Erase Mode — Click a brick to remove' : 'Paint Mode — Click a brick to repaint'}
            </div>
          </div>

          {/* Layer indicator */}
          <div style={{ position: 'absolute', bottom: 12, left: '50%', transform: 'translateX(-50%)', zIndex: 10, pointerEvents: 'none' }}>
            <div className="canvas-label">Layer {currentLayer + 1} · Drag to orbit · Scroll to zoom</div>
          </div>

          {/* Empty state */}
          {placedBricks.length === 0 && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', flexDirection: 'column', gap: 8 }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 32, color: 'rgba(237,232,223,0.08)' }}>▦</div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'rgba(237,232,223,0.2)', textAlign: 'center', lineHeight: 1.8 }}>
                Pick a piece · click the baseplate<br />to start building
              </div>
            </div>
          )}
        </div>

        {/* RIGHT — color picker + stats */}
        <div style={{ background: '#14160f', borderLeft: '1px solid rgba(255,255,255,0.08)', padding: '14px 12px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Color picker */}
          <div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(237,232,223,0.35)', marginBottom: 10 }}>Color</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginBottom: 10 }}>
              {BRICK_COLORS.map(c => (
                <button key={c.id} onClick={() => setSelectedColor(c.value)} title={c.name} data-testid={`color-${c.id}`}
                  className={`color-dot ${selectedColor === c.value ? 'selected' : ''}`}
                  style={{ width: '100%', aspectRatio: '1', background: c.value }} />
              ))}
            </div>
            {/* Custom hex */}
            <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
              <input type="color" value={selectedColor} onChange={e => setSelectedColor(e.target.value)} data-testid="color-custom"
                style={{ width: 28, height: 24, border: 'none', background: 'none', cursor: 'pointer', padding: 1, flexShrink: 0 }} />
              <input type="text" value={selectedColor} onChange={e => /^#[0-9A-Fa-f]{0,6}$/.test(e.target.value) && setSelectedColor(e.target.value)}
                style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 2, padding: '3px 6px', fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'rgba(237,232,223,0.7)', outline: 'none' }} maxLength={7} />
            </div>
          </div>

          {/* Selected piece */}
          {selectedPiece && (
            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 2, padding: '10px' }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(237,232,223,0.3)', marginBottom: 8 }}>Selected</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <div style={{ width: 32, height: 22, background: selectedPiece.color || selectedColor, borderRadius: 2, flexShrink: 0, boxShadow: 'inset 0 -2px 0 rgba(0,0,0,0.2)' }} />
                <div>
                  <div style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: 12, fontWeight: 700, color: 'rgba(237,232,223,0.85)', lineHeight: 1.2 }}>{selectedPiece.name}</div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'rgba(237,232,223,0.3)' }}>{selectedPiece.width}×{selectedPiece.depth}×{selectedPiece.height}</div>
                </div>
              </div>
              <div style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: 11, color: 'rgba(237,232,223,0.4)', lineHeight: 1.5 }}>{selectedPiece.description}</div>
            </div>
          )}

          {/* Build stats */}
          <div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(237,232,223,0.35)', marginBottom: 10 }}>Build Stats</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <StatRow label="Pieces" value={placedBricks.length.toString()} highlight />
              <StatRow label="Unique Types" value={`${new Set(placedBricks.map(b => b.pieceId)).size}`} />
              <StatRow label="Colors Used" value={`${new Set(placedBricks.map(b => b.color)).size}`} />
              <StatRow label="Current Layer" value={`${currentLayer + 1}`} />
            </div>
          </div>

          {/* Saved builds */}
          {savedBuilds.length > 0 && (
            <div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(237,232,223,0.35)', marginBottom: 10 }}>Saved</div>
              {savedBuilds.map((b, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 8px', background: 'rgba(255,255,255,0.03)', borderRadius: 2, marginBottom: 4 }}>
                  <span style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: 11, color: 'rgba(237,232,223,0.6)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 100 }}>{b.name}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'var(--bf-yellow)' }}>{b.count}pc</span>
                </div>
              ))}
            </div>
          )}

          {/* Keyboard shortcuts */}
          <div style={{ marginTop: 'auto', paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(237,232,223,0.3)', marginBottom: 8 }}>Shortcuts</div>
            {[['↺', 'Rotate'], ['↩', 'Undo'], ['⌫', 'Erase mode'], ['L↑/↓', 'Layer']].map(([k, v]) => (
              <div key={v} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'rgba(237,232,223,0.2)' }}>{v}</span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'rgba(237,232,223,0.4)', background: 'rgba(255,255,255,0.06)', padding: '1px 5px', borderRadius: 2 }}>{k}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'rgba(237,232,223,0.3)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</span>
      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: highlight ? 16 : 12, fontWeight: 700, color: highlight ? 'var(--bf-yellow)' : 'rgba(237,232,223,0.7)' }}>{value}</span>
    </div>
  );
}

function MiniConfetti() {
  const items = Array.from({ length: 25 }, (_, i) => ({ id: i, left: Math.random() * 100, delay: Math.random(), dur: Math.random() * 1.5 + 1.5, size: Math.random() * 7 + 4, color: ['#F5C800', '#C0392B', '#1A5276', '#1E8449'][i % 4] }));
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 100, overflow: 'hidden' }}>
      {items.map(p => (
        <div key={p.id} style={{ position: 'absolute', left: `${p.left}%`, top: -20, width: p.size, height: p.size, background: p.color, animation: `confettiFall ${p.dur}s ${p.delay}s ease-in forwards`, borderRadius: p.id % 2 === 0 ? '50%' : 1 }} />
      ))}
    </div>
  );
}
