import { useState, useRef, useEffect, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  BRICK_LIBRARY, BRICK_CATEGORIES, BRICK_COLORS, BrickPiece, PRESET_BUILDS
} from '../lib/brickData';
import {
  createBrickMesh, createGhostMesh, createHighlight,
  PlacedBrick, STUD_SIZE, PLATE_HEIGHT
} from '../lib/threeBuilder';
import BrickLibraryPanel from '../components/BrickLibraryPanel';
import ToolbarPanel from '../components/ToolbarPanel';
import ColorPicker from '../components/ColorPicker';
import StatsPanel from '../components/StatsPanel';
import SplashScreen from '../components/SplashScreen';
import ChallengeModal from '../components/ChallengeModal';

export default function BuilderPage() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const ghostRef = useRef<THREE.Group | null>(null);
  const gridHelperRef = useRef<THREE.GridHelper | null>(null);
  const brickGroupRef = useRef<THREE.Group | null>(null);
  const groundPlaneRef = useRef<THREE.Mesh | null>(null);
  const animFrameRef = useRef<number>(0);
  const raycasterRef = useRef(new THREE.Raycaster());
  const mouseRef = useRef(new THREE.Vector2());

  const [placedBricks, setPlacedBricks] = useState<PlacedBrick[]>([]);
  const [selectedPiece, setSelectedPiece] = useState<BrickPiece | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>(BRICK_COLORS[0].value);
  const [activeCategory, setActiveCategory] = useState<string>('basics');
  const [mode, setMode] = useState<'place' | 'erase' | 'paint'>('place');
  const [brickCount, setBrickCount] = useState(0);
  const [showSplash, setShowSplash] = useState(true);
  const [showChallenge, setShowChallenge] = useState(false);
  const [currentLayer, setCurrentLayer] = useState(0);
  const [showGrid, setShowGrid] = useState(true);
  const [showStats, setShowStats] = useState(true);
  const [confettiActive, setConfettiActive] = useState(false);
  const [selectedBrickUuid, setSelectedBrickUuid] = useState<string | null>(null);
  const [undoStack, setUndoStack] = useState<PlacedBrick[][]>([]);
  const [rotationY, setRotationY] = useState(0); // brick rotation in 90deg steps

  const placedBricksRef = useRef<PlacedBrick[]>([]);
  placedBricksRef.current = placedBricks;

  // Initialize Three.js scene
  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#1a1f2e');
    scene.fog = new THREE.FogExp2(0x1a1f2e, 0.02);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      60,
      canvasRef.current.clientWidth / canvasRef.current.clientHeight,
      0.1,
      200
    );
    camera.position.set(10, 12, 14);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvasRef.current.clientWidth, canvasRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    canvasRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.minDistance = 3;
    controls.maxDistance = 60;
    controlsRef.current = controls;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfff4e0, 1.2);
    sunLight.position.set(10, 20, 10);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.near = 0.5;
    sunLight.shadow.camera.far = 100;
    sunLight.shadow.camera.left = -20;
    sunLight.shadow.camera.right = 20;
    sunLight.shadow.camera.top = 20;
    sunLight.shadow.camera.bottom = -20;
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0x8ec5fc, 0.4);
    fillLight.position.set(-10, 5, -10);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xffc107, 0.6, 30);
    rimLight.position.set(0, 15, -10);
    scene.add(rimLight);

    // Ground baseplate (LEGO classic green base)
    const groundGeo = new THREE.BoxGeometry(32 * STUD_SIZE, 0.3, 32 * STUD_SIZE);
    const groundMat = new THREE.MeshPhongMaterial({
      color: new THREE.Color('#2e7d32'),
      shininess: 20,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.receiveShadow = true;
    ground.position.y = -0.15;
    ground.userData.isGround = true;
    scene.add(ground);
    groundPlaneRef.current = ground;

    // Stud pattern on ground
    const studGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.1, 8);
    const studMat = new THREE.MeshPhongMaterial({ color: new THREE.Color('#256029') });
    for (let x = -15; x <= 15; x++) {
      for (let z = -15; z <= 15; z++) {
        const stud = new THREE.Mesh(studGeo, studMat);
        stud.position.set(x * STUD_SIZE, 0.05, z * STUD_SIZE);
        ground.add(stud);
      }
    }

    // Grid helper
    const grid = new THREE.GridHelper(32 * STUD_SIZE, 32, '#4caf50', '#388e3c');
    grid.position.y = 0.01;
    grid.material.opacity = 0.4;
    (grid.material as THREE.Material).transparent = true;
    scene.add(grid);
    gridHelperRef.current = grid;

    // Brick group
    const brickGroup = new THREE.Group();
    scene.add(brickGroup);
    brickGroupRef.current = brickGroup;

    // Animate
    const animate = () => {
      animFrameRef.current = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Resize
    const handleResize = () => {
      if (!canvasRef.current || !renderer || !camera) return;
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
      if (canvasRef.current && renderer.domElement.parentNode === canvasRef.current) {
        canvasRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Toggle grid
  useEffect(() => {
    if (gridHelperRef.current) {
      gridHelperRef.current.visible = showGrid;
    }
  }, [showGrid]);

  // Ghost brick (placement preview)
  const updateGhost = useCallback((worldPos: THREE.Vector3 | null) => {
    const scene = sceneRef.current;
    if (!scene) return;
    if (ghostRef.current) {
      scene.remove(ghostRef.current);
      ghostRef.current = null;
    }
    if (!worldPos || !selectedPiece || mode !== 'place') return;

    const ghost = createGhostMesh(selectedPiece, selectedColor);
    ghost.position.copy(worldPos);
    ghost.rotation.y = (rotationY * Math.PI) / 2;
    ghost.userData.isGhost = true;
    scene.add(ghost);
    ghostRef.current = ghost;
  }, [selectedPiece, selectedColor, mode, rotationY]);

  const snapToGrid = useCallback((pos: THREE.Vector3): THREE.Vector3 => {
    const gx = Math.round(pos.x / STUD_SIZE);
    const gz = Math.round(pos.z / STUD_SIZE);
    const gy = Math.max(0, Math.round(pos.y / (PLATE_HEIGHT)));
    return new THREE.Vector3(
      gx * STUD_SIZE,
      currentLayer * PLATE_HEIGHT * 3 + 0.01,
      gz * STUD_SIZE
    );
  }, [currentLayer]);

  const getIntersectPoint = useCallback((event: MouseEvent): THREE.Vector3 | null => {
    if (!canvasRef.current || !cameraRef.current || !sceneRef.current) return null;
    const rect = canvasRef.current.getBoundingClientRect();
    mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);

    // Check against placed bricks and ground
    const targets = [groundPlaneRef.current!];
    if (brickGroupRef.current) {
      brickGroupRef.current.children.forEach(c => targets.push(c as THREE.Mesh));
    }

    const intersects = raycasterRef.current.intersectObjects(targets, true);
    if (intersects.length === 0) return null;

    const hit = intersects[0];
    return hit.point;
  }, []);

  // Mouse move — update ghost
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const onMove = (e: MouseEvent) => {
      const pt = getIntersectPoint(e);
      if (pt) {
        updateGhost(snapToGrid(pt));
      } else {
        updateGhost(null);
      }
    };

    canvas.addEventListener('mousemove', onMove);
    return () => canvas.removeEventListener('mousemove', onMove);
  }, [getIntersectPoint, updateGhost, snapToGrid]);

  // Place or erase brick on click
  const handleCanvasClick = useCallback((e: MouseEvent) => {
    if (!sceneRef.current || !brickGroupRef.current || !cameraRef.current) return;

    const rect = canvasRef.current!.getBoundingClientRect();
    mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouseRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);

    if (mode === 'erase' || mode === 'paint') {
      // Find which brick was clicked
      const brickMeshes = brickGroupRef.current.children;
      const intersects = raycasterRef.current.intersectObjects(brickMeshes, true);
      if (intersects.length > 0) {
        let obj: THREE.Object3D | null = intersects[0].object;
        while (obj && !obj.userData.brickUuid) obj = obj.parent;
        if (obj?.userData.brickUuid) {
          const uuid = obj.userData.brickUuid;
          if (mode === 'erase') {
            setUndoStack(s => [...s, placedBricksRef.current]);
            brickGroupRef.current!.remove(obj);
            setPlacedBricks(prev => {
              const updated = prev.filter(b => b.uuid !== uuid);
              setBrickCount(updated.length);
              return updated;
            });
          } else if (mode === 'paint') {
            // Repaint the brick
            obj.traverse(child => {
              if (child instanceof THREE.Mesh) {
                (child.material as THREE.MeshPhongMaterial).color.set(selectedColor);
              }
            });
            setPlacedBricks(prev =>
              prev.map(b => b.uuid === uuid ? { ...b, color: selectedColor } : b)
            );
          }
        }
      }
      return;
    }

    if (!selectedPiece) return;

    // Place brick
    const targets: THREE.Object3D[] = [groundPlaneRef.current!];
    brickGroupRef.current.children.forEach(c => targets.push(c));
    const intersects = raycasterRef.current.intersectObjects(targets, true);
    if (intersects.length === 0) return;

    const hit = intersects[0];
    const snapped = snapToGrid(hit.point);

    const uuid = crypto.randomUUID();
    const newBrick: PlacedBrick = {
      id: `brick-${Date.now()}`,
      pieceId: selectedPiece.id,
      piece: selectedPiece,
      gridX: Math.round(snapped.x / STUD_SIZE),
      gridY: currentLayer,
      gridZ: Math.round(snapped.z / STUD_SIZE),
      color: selectedColor,
      uuid,
    };

    // Create mesh
    const mesh = createBrickMesh(selectedPiece, selectedColor);
    mesh.position.copy(snapped);
    mesh.rotation.y = (rotationY * Math.PI) / 2;
    mesh.userData.brickUuid = uuid;
    mesh.userData.pieceId = selectedPiece.id;
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    brickGroupRef.current.add(mesh);
    newBrick.mesh = mesh;

    setUndoStack(s => [...s, placedBricksRef.current]);
    setPlacedBricks(prev => {
      const updated = [...prev, newBrick];
      setBrickCount(updated.length);
      if (updated.length % 10 === 0 && updated.length > 0) {
        triggerConfetti();
      }
      return updated;
    });
  }, [mode, selectedPiece, selectedColor, currentLayer, rotationY, snapToGrid]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.addEventListener('click', handleCanvasClick);
    return () => canvas.removeEventListener('click', handleCanvasClick);
  }, [handleCanvasClick]);

  const triggerConfetti = () => {
    setConfettiActive(true);
    setTimeout(() => setConfettiActive(false), 3000);
  };

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const previous = undoStack[undoStack.length - 1];
    setUndoStack(s => s.slice(0, -1));

    // Remove last placed brick from scene
    if (brickGroupRef.current && placedBricks.length > previous.length) {
      const lastBrick = placedBricks[placedBricks.length - 1];
      if (lastBrick.mesh) {
        brickGroupRef.current.remove(lastBrick.mesh);
      }
    }

    setPlacedBricks(previous);
    setBrickCount(previous.length);
  };

  const handleClearAll = () => {
    if (!brickGroupRef.current) return;
    setUndoStack(s => [...s, placedBricksRef.current]);
    brickGroupRef.current.clear();
    setPlacedBricks([]);
    setBrickCount(0);
  };

  const handleRandomize = () => {
    if (!brickGroupRef.current) return;
    const count = Math.floor(Math.random() * 20) + 10;
    brickGroupRef.current.clear();
    const newBricks: PlacedBrick[] = [];

    for (let i = 0; i < count; i++) {
      const piece = BRICK_LIBRARY[Math.floor(Math.random() * BRICK_LIBRARY.length)];
      const color = BRICK_COLORS[Math.floor(Math.random() * BRICK_COLORS.length)].value;
      const gx = Math.floor(Math.random() * 16) - 8;
      const gz = Math.floor(Math.random() * 16) - 8;
      const gy = Math.floor(Math.random() * 3);
      const uuid = crypto.randomUUID();

      const mesh = createBrickMesh(piece, color);
      mesh.position.set(gx * STUD_SIZE, gy * PLATE_HEIGHT * 3 + 0.01, gz * STUD_SIZE);
      mesh.rotation.y = Math.random() > 0.5 ? Math.PI / 2 : 0;
      mesh.userData.brickUuid = uuid;
      mesh.castShadow = true;
      brickGroupRef.current.add(mesh);

      newBricks.push({ id: `b-${i}`, pieceId: piece.id, piece, gridX: gx, gridY: gy, gridZ: gz, color, uuid });
    }

    setPlacedBricks(newBricks);
    setBrickCount(newBricks.length);
    triggerConfetti();
  };

  const handleExportScene = () => {
    const data = {
      version: '1.0',
      name: `BrickForge Build - ${new Date().toLocaleDateString()}`,
      brickCount: placedBricks.length,
      bricks: placedBricks.map(b => ({
        pieceId: b.pieceId,
        color: b.color,
        x: b.gridX, y: b.gridY, z: b.gridZ,
      })),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'brickforge-build.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const getCategoryColor = (catId: string) => {
    return BRICK_CATEGORIES.find(c => c.id === catId)?.color || '#FFC107';
  };

  const filteredBricks = BRICK_LIBRARY.filter(b => b.category === activeCategory);

  return (
    <div className="w-full h-screen flex flex-col bg-gray-950 overflow-hidden" style={{ fontFamily: 'var(--font-body)' }}>

      {/* Splash Screen */}
      {showSplash && <SplashScreen onStart={() => setShowSplash(false)} />}

      {/* Challenge Modal */}
      {showChallenge && (
        <ChallengeModal
          onClose={() => setShowChallenge(false)}
          onSelectChallenge={(challenge) => {
            setShowChallenge(false);
          }}
        />
      )}

      {/* Confetti */}
      {confettiActive && <ConfettiOverlay />}

      {/* Top Toolbar */}
      <ToolbarPanel
        mode={mode}
        setMode={setMode}
        onUndo={handleUndo}
        onClear={handleClearAll}
        onRandomize={handleRandomize}
        onExport={handleExportScene}
        onChallenge={() => setShowChallenge(true)}
        showGrid={showGrid}
        setShowGrid={setShowGrid}
        brickCount={brickCount}
        rotationY={rotationY}
        onRotate={() => setRotationY(r => (r + 1) % 4)}
        currentLayer={currentLayer}
        setCurrentLayer={setCurrentLayer}
        undoDisabled={undoStack.length === 0}
      />

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Left Panel — Brick Library */}
        <BrickLibraryPanel
          categories={BRICK_CATEGORIES}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          filteredBricks={filteredBricks}
          selectedPiece={selectedPiece}
          setSelectedPiece={(p) => {
            setSelectedPiece(p);
            setMode('place');
          }}
          getCategoryColor={getCategoryColor}
        />

        {/* 3D Canvas */}
        <div
          ref={canvasRef}
          className="flex-1 relative"
          data-testid="canvas-3d"
          style={{ cursor: mode === 'erase' ? 'crosshair' : mode === 'paint' ? 'cell' : 'default' }}
        >
          {/* Mode indicator overlay */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
            <ModeIndicator mode={mode} selectedPiece={selectedPiece} />
          </div>

          {/* Layer indicator */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
            <div className="panel-glass rounded-full px-4 py-1.5 text-xs font-medium text-yellow-400 flex items-center gap-2">
              <span>⬜</span>
              <span>Layer {currentLayer + 1}</span>
              <span>•</span>
              <span className="text-gray-400">Scroll wheel to orbit • Right-drag to pan</span>
            </div>
          </div>

          {/* Empty state hint */}
          {placedBricks.length === 0 && !showSplash && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-5">
              <div className="text-center">
                <div className="text-6xl mb-3 animate-float">🧱</div>
                <p className="text-gray-400 text-sm">Pick a piece from the left panel, then click on the green baseplate to place it!</p>
              </div>
            </div>
          )}
        </div>

        {/* Right Panel — Color & Stats */}
        <div className="flex flex-col gap-2 p-2 w-52 overflow-y-auto" style={{ background: 'rgba(15,20,35,0.95)' }}>
          <ColorPicker
            colors={BRICK_COLORS}
            selectedColor={selectedColor}
            setSelectedColor={setSelectedColor}
          />
          {showStats && (
            <StatsPanel
              brickCount={brickCount}
              placedBricks={placedBricks}
              categories={BRICK_CATEGORIES}
            />
          )}
          <SelectedPieceInfo piece={selectedPiece} color={selectedColor} />
        </div>
      </div>
    </div>
  );
}

// Mode indicator badge
function ModeIndicator({ mode, selectedPiece }: { mode: string; selectedPiece: BrickPiece | null }) {
  const config = {
    place: { emoji: '🧱', label: selectedPiece ? `Placing: ${selectedPiece.name}` : 'Select a brick from the panel', color: '#FFC107' },
    erase: { emoji: '🧹', label: 'Erase Mode — click a brick to remove it', color: '#E53935' },
    paint: { emoji: '🎨', label: 'Paint Mode — click a brick to repaint it', color: '#E91E63' },
  }[mode] || { emoji: '?', label: '', color: '#fff' };

  return (
    <div
      className="panel-glass rounded-full px-4 py-1.5 text-xs font-semibold flex items-center gap-2"
      style={{ color: config.color, borderColor: config.color + '40', border: '1px solid' }}
    >
      <span>{config.emoji}</span>
      <span>{config.label}</span>
    </div>
  );
}

// Selected piece info card
function SelectedPieceInfo({ piece, color }: { piece: BrickPiece | null; color: string }) {
  if (!piece) return null;
  return (
    <div className="panel-glass rounded-xl p-3 animate-bounce-in">
      <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-2">Selected</div>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-2xl">{piece.emoji}</span>
        <div>
          <div className="text-xs font-bold text-white leading-tight">{piece.name}</div>
          <div className="text-xs text-gray-400">{piece.width}×{piece.depth}</div>
        </div>
      </div>
      <div className="text-xs text-gray-500 leading-relaxed">{piece.description}</div>
      <div className="flex items-center gap-1.5 mt-2">
        <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: color }} />
        <span className="text-xs text-gray-400">{BRICK_COLORS.find(c => c.value === color)?.name || 'Custom'}</span>
      </div>
    </div>
  );
}

// Confetti overlay component
function ConfettiOverlay() {
  const pieces = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    color: BRICK_COLORS[i % BRICK_COLORS.length].value,
    left: Math.random() * 100,
    delay: Math.random() * 1,
    duration: Math.random() * 2 + 1.5,
    size: Math.random() * 10 + 6,
    shape: Math.random() > 0.5 ? 'circle' : 'rect',
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {pieces.map(p => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: `${p.left}%`,
            top: '-20px',
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: p.shape === 'circle' ? '50%' : '2px',
            animation: `confetti-fall ${p.duration}s ${p.delay}s ease-in forwards`,
          }}
        />
      ))}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <div className="text-5xl animate-bounce-in">🎉</div>
        <div className="text-yellow-400 font-bold text-lg mt-1" style={{ fontFamily: 'var(--font-display)' }}>
          Milestone reached!
        </div>
      </div>
    </div>
  );
}
