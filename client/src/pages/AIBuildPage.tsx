import { useState, useRef, useEffect, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { AI_BUILDS, findBestMatch, AIBuildTemplate, AIBrick } from '../lib/aiBuilds';
import { BRICK_LIBRARY } from '../lib/brickData';
import { STUD_SIZE, PLATE_HEIGHT, createBrickMesh } from '../lib/threeBuilder';

// ─── Types ────────────────────────────────────────────────────────────────────
interface Props {
  onBack: () => void;
  darkMode: boolean;
  toggleDark: () => void;
}

type Phase = 'idle' | 'thinking' | 'building' | 'done' | 'no-match';

// ─── Helpers ──────────────────────────────────────────────────────────────────
function getPieceForBrick(brick: AIBrick) {
  const shapeMap: Record<string, string> = {
    box: 'b2x4', plate: 'p2x4', slope: 's2x4', cylinder: 'r2x2',
    cone: 'c1x1', wedge: 'w1x2', arch: 'a1x4', tile: 't2x4',
  };
  const id = shapeMap[brick.shape] || 'b2x4';
  return BRICK_LIBRARY.find(p => p.id === id) || BRICK_LIBRARY[4];
}

function buildThreeMesh(brick: AIBrick): THREE.Group {
  const piece = getPieceForBrick(brick);
  // Scale piece dims to match brick spec
  const scaled = {
    ...piece,
    width: Math.max(1, Math.min(brick.w, 8)),
    depth: Math.max(1, Math.min(brick.d, 8)),
    height: Math.max(1, Math.min(brick.h, 9)),
  };
  return createBrickMesh(scaled, brick.color);
}

function brickWorldPos(brick: AIBrick): THREE.Vector3 {
  return new THREE.Vector3(
    brick.x * STUD_SIZE,
    brick.y * PLATE_HEIGHT,
    brick.z * STUD_SIZE,
  );
}

// ─── Suggestions grid ─────────────────────────────────────────────────────────
const FEATURED = AI_BUILDS.slice(0, 12);

// ─── Component ────────────────────────────────────────────────────────────────
export default function AIBuildPage({ onBack, darkMode }: Props) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const brickGroupRef = useRef<THREE.Group | null>(null);
  const animFrameRef = useRef<number>(0);
  const buildTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [query, setQuery] = useState('');
  const [phase, setPhase] = useState<Phase>('idle');
  const [matchedBuild, setMatchedBuild] = useState<AIBuildTemplate | null>(null);
  const [bricksPlaced, setBricksPlaced] = useState(0);
  const [totalBricks, setTotalBricks] = useState(0);
  const [progress, setProgress] = useState(0);
  const [thinkingDots, setThinkingDots] = useState('');
  const [logLines, setLogLines] = useState<string[]>([]);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [isExploded, setIsExploded] = useState(false);
  const placedMeshesRef = useRef<THREE.Group[]>([]);

  // ── Three.js init ──────────────────────────────────────────────────────────
  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0D0F0B');
    scene.fog = new THREE.FogExp2(0x0D0F0B, 0.008);
    sceneRef.current = scene;

    const w = canvasRef.current.clientWidth;
    const h = canvasRef.current.clientHeight;
    const camera = new THREE.PerspectiveCamera(52, w / h, 0.1, 400);
    camera.position.set(20, 18, 20);
    camera.lookAt(0, 6, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    canvasRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.maxPolarAngle = Math.PI / 2.05;
    controls.minDistance = 4;
    controls.maxDistance = 120;
    controlsRef.current = controls;

    // Lighting
    scene.add(new THREE.AmbientLight(0xfff8e8, 0.55));
    const sun = new THREE.DirectionalLight(0xffffff, 1.4);
    sun.position.set(15, 30, 15);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -40;
    sun.shadow.camera.right = 40;
    sun.shadow.camera.top = 40;
    sun.shadow.camera.bottom = -40;
    scene.add(sun);
    const rim = new THREE.DirectionalLight(0x88AAFF, 0.35);
    rim.position.set(-10, 8, -10);
    scene.add(rim);

    // Baseplate
    const baseGeo = new THREE.BoxGeometry(50, 0.3, 50);
    const baseMat = new THREE.MeshPhongMaterial({ color: 0x1A2010 });
    const base = new THREE.Mesh(baseGeo, baseMat);
    base.receiveShadow = true;
    base.position.y = -0.15;
    scene.add(base);

    // Grid
    const grid = new THREE.GridHelper(50, 50, 0x2A3520, 0x1E2918);
    grid.position.y = 0.01;
    scene.add(grid);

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

    const onResize = () => {
      if (!canvasRef.current) return;
      const cw = canvasRef.current.clientWidth;
      const ch = canvasRef.current.clientHeight;
      camera.aspect = cw / ch;
      camera.updateProjectionMatrix();
      renderer.setSize(cw, ch);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animFrameRef.current);
      if (buildTimerRef.current) clearInterval(buildTimerRef.current);
      renderer.dispose();
      if (canvasRef.current?.contains(renderer.domElement)) {
        canvasRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  // ── Thinking dots animation ────────────────────────────────────────────────
  useEffect(() => {
    if (phase !== 'thinking') return;
    const t = setInterval(() => {
      setThinkingDots(d => d.length >= 3 ? '' : d + '.');
    }, 400);
    return () => clearInterval(t);
  }, [phase]);

  // ── Clear scene ────────────────────────────────────────────────────────────
  const clearScene = useCallback(() => {
    if (!brickGroupRef.current) return;
    brickGroupRef.current.clear();
    placedMeshesRef.current = [];
    setBricksPlaced(0);
    setProgress(0);
    setElapsedSec(0);
    setLogLines([]);
  }, []);

  // ── Stream bricks into scene ───────────────────────────────────────────────
  const streamBuild = useCallback((build: AIBuildTemplate) => {
    clearScene();
    setMatchedBuild(build);
    setTotalBricks(build.bricks.length);
    setPhase('building');

    const bricks = [...build.bricks];
    // Sort by y (bottom up) for natural build feel
    bricks.sort((a, b) => a.y - b.y || Math.abs(a.x) - Math.abs(b.x));

    const totalMs = build.buildTime * 1000;
    const interval = Math.max(20, totalMs / bricks.length);
    let idx = 0;
    let elapsed = 0;

    // Log messages to add some AI flavor
    const LOG_MSGS = [
      `Analyzing ${build.name} geometry...`,
      'Calculating optimal brick placement...',
      'Loading color palette...',
      'Generating foundation layer...',
      `Building ${build.name} from the ground up...`,
      'Placing structural bricks...',
      'Adding detail elements...',
      'Applying surface textures...',
      'Calibrating proportions...',
      'Final touches...',
    ];
    let logIdx = 0;
    const logInterval = Math.floor(bricks.length / LOG_MSGS.length);

    const startTime = Date.now();
    const clockTimer = setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);

    const timer = setInterval(() => {
      if (idx >= bricks.length) {
        clearInterval(timer);
        clearInterval(clockTimer);
        buildTimerRef.current = null;
        setPhase('done');
        setProgress(100);
        // Auto-orbit camera to show the finished model
        if (cameraRef.current) {
          cameraRef.current.position.set(22, 14, 22);
          cameraRef.current.lookAt(0, 6, 0);
        }
        return;
      }

      // Add log line at intervals
      if (idx % logInterval === 0 && logIdx < LOG_MSGS.length) {
        setLogLines(prev => [...prev.slice(-6), `▸ ${LOG_MSGS[logIdx++]}`]);
      }

      // Place brick
      const brick = bricks[idx];
      const mesh = buildThreeMesh(brick);
      const pos = brickWorldPos(brick);
      mesh.position.copy(pos);
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      // Pop-in animation: start slightly above and scale up
      mesh.scale.setScalar(0.01);
      mesh.position.y += 2;
      brickGroupRef.current?.add(mesh);
      placedMeshesRef.current.push(mesh);

      // Quick tween to final position
      const targetY = pos.y;
      let t = 0;
      const popIn = () => {
        t += 0.15;
        if (t >= 1) {
          mesh.scale.setScalar(1);
          mesh.position.y = targetY;
          return;
        }
        const ease = 1 - Math.pow(1 - t, 3); // cubic ease-out
        mesh.scale.setScalar(ease);
        mesh.position.y = targetY + (1 - ease) * 2;
        requestAnimationFrame(popIn);
      };
      requestAnimationFrame(popIn);

      idx++;
      elapsed = (idx / bricks.length) * 100;
      setBricksPlaced(idx);
      setProgress(Math.floor(elapsed));
    }, interval);

    buildTimerRef.current = timer;
  }, [clearScene]);

  // ── Submit handler ─────────────────────────────────────────────────────────
  const handleBuild = useCallback((q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    if (buildTimerRef.current) {
      clearInterval(buildTimerRef.current);
      buildTimerRef.current = null;
    }
    clearScene();
    setPhase('thinking');
    setQuery(trimmed);

    // Simulate AI "thinking" for 1.2-2s
    const thinkTime = 1200 + Math.random() * 800;
    setTimeout(() => {
      const match = findBestMatch(trimmed);
      if (!match) {
        setPhase('no-match');
      } else {
        streamBuild(match);
      }
    }, thinkTime);
  }, [clearScene, streamBuild]);

  // ── Explode view toggle ────────────────────────────────────────────────────
  const toggleExplode = useCallback(() => {
    if (!brickGroupRef.current || phase !== 'done') return;
    const factor = isExploded ? 0 : 0.4;
    placedMeshesRef.current.forEach((mesh, i) => {
      const dir = mesh.position.clone().normalize();
      if (isExploded) {
        // Reset to original position
        mesh.position.y = (matchedBuild?.bricks[i]?.y || 0) * PLATE_HEIGHT;
        mesh.position.x = (matchedBuild?.bricks[i]?.x || 0) * STUD_SIZE;
        mesh.position.z = (matchedBuild?.bricks[i]?.z || 0) * STUD_SIZE;
      } else {
        mesh.position.addScaledVector(dir, factor * i * 0.01 + factor * 2);
      }
    });
    setIsExploded(e => !e);
  }, [isExploded, matchedBuild, phase]);

  // ── Export ─────────────────────────────────────────────────────────────────
  const handleExport = useCallback(() => {
    if (!matchedBuild) return;
    const data = {
      name: matchedBuild.name,
      generatedAt: new Date().toISOString(),
      pieceCount: matchedBuild.bricks.length,
      bricks: matchedBuild.bricks,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `brickforge-${matchedBuild.id}.json`;
    a.click();
  }, [matchedBuild]);

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: '#0D0F0B', color: '#EDE8DF', overflow: 'hidden', fontFamily: "'Cabinet Grotesk', sans-serif" }}>

      {/* ── TOP BAR ── */}
      <div style={{ height: 52, background: '#0A0C09', borderBottom: '1px solid rgba(245,200,0,0.15)', display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px', flexShrink: 0 }}>
        <button onClick={onBack} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(237,232,223,0.65)', padding: '6px 14px', fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, cursor: 'pointer', letterSpacing: '0.04em' }}>
          ← BACK
        </button>
        <div style={{ width: 1, height: 22, background: 'rgba(255,255,255,0.08)' }} />
        {/* AI badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#F5C800', animation: phase === 'building' ? 'pulse 1s infinite' : 'none' }} />
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, color: '#F5C800', letterSpacing: '0.1em' }}>AI BUILD</span>
        </div>

        {/* ── SEARCH BAR (center) ── */}
        <div style={{ flex: 1, maxWidth: 600, margin: '0 auto', display: 'flex', gap: 6 }}>
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleBuild(query)}
            placeholder='Try "Ferrari F40", "Eiffel Tower", "T-Rex", "Hogwarts Castle"...'
            data-testid="ai-query-input"
            style={{
              flex: 1,
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(245,200,0,0.3)',
              borderRadius: 3,
              padding: '8px 14px',
              fontFamily: "'Cabinet Grotesk', sans-serif",
              fontSize: 13,
              color: '#EDE8DF',
              outline: 'none',
            }}
          />
          <button
            onClick={() => handleBuild(query)}
            disabled={phase === 'building' || phase === 'thinking' || !query.trim()}
            data-testid="ai-build-btn"
            style={{
              background: phase === 'building' || phase === 'thinking' ? 'rgba(245,200,0,0.2)' : '#F5C800',
              border: 'none',
              color: '#1A1612',
              padding: '8px 20px',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.08em',
              cursor: phase === 'building' || phase === 'thinking' ? 'not-allowed' : 'pointer',
              borderRadius: 3,
            }}
          >
            {phase === 'thinking' ? `THINKING${thinkingDots}` : phase === 'building' ? 'BUILDING...' : 'BUILD →'}
          </button>
        </div>

        {/* Action buttons (done state) */}
        {phase === 'done' && (
          <div style={{ display: 'flex', gap: 6, marginLeft: 'auto' }}>
            <button onClick={toggleExplode} data-testid="btn-explode"
              style={{ background: isExploded ? 'rgba(245,200,0,0.2)' : 'rgba(255,255,255,0.06)', border: '1px solid rgba(245,200,0,0.3)', color: '#F5C800', padding: '6px 14px', fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, cursor: 'pointer', letterSpacing: '0.04em' }}>
              {isExploded ? '◈ COLLAPSE' : '◉ EXPLODE'}
            </button>
            <button onClick={handleExport} data-testid="btn-export-ai"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(237,232,223,0.6)', padding: '6px 14px', fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, cursor: 'pointer', letterSpacing: '0.04em' }}>
              ↓ EXPORT
            </button>
            <button
              onClick={() => { clearScene(); setPhase('idle'); setMatchedBuild(null); }}
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(237,232,223,0.6)', padding: '6px 14px', fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, cursor: 'pointer', letterSpacing: '0.04em' }}>
              ⊘ NEW
            </button>
          </div>
        )}
      </div>

      {/* ── MAIN LAYOUT ── */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

        {/* LEFT SIDEBAR — status + suggestions */}
        <div style={{ width: 240, background: '#0A0C09', borderRight: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', overflow: 'hidden', flexShrink: 0 }}>

          {/* Status panel */}
          {(phase === 'building' || phase === 'done') && matchedBuild && (
            <div style={{ padding: '14px 12px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'rgba(245,200,0,0.6)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>
                {phase === 'done' ? '✓ BUILD COMPLETE' : '⚡ BUILDING'}
              </div>
              <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 2, color: '#EDE8DF' }}>{matchedBuild.emoji} {matchedBuild.name}</div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'rgba(237,232,223,0.35)', marginBottom: 12 }}>{matchedBuild.category.toUpperCase()}</div>

              {/* Progress bar */}
              <div style={{ marginBottom: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'rgba(237,232,223,0.3)' }}>PROGRESS</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: '#F5C800', fontWeight: 700 }}>{progress}%</span>
                </div>
                <div style={{ height: 3, background: 'rgba(255,255,255,0.08)', borderRadius: 2 }}>
                  <div style={{ height: '100%', width: `${progress}%`, background: '#F5C800', borderRadius: 2, transition: 'width 0.3s ease' }} />
                </div>
              </div>

              {/* Stats */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                {[
                  ['Bricks placed', `${bricksPlaced} / ${totalBricks}`],
                  ['Time elapsed', `${elapsedSec}s`],
                  ['Est. total', `${matchedBuild.buildTime}s`],
                ].map(([label, val]) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: 'rgba(237,232,223,0.25)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'rgba(237,232,223,0.6)', fontWeight: 700 }}>{val}</span>
                  </div>
                ))}
              </div>

              {/* AI log */}
              {logLines.length > 0 && (
                <div style={{ marginTop: 12, padding: '8px', background: 'rgba(245,200,0,0.04)', border: '1px solid rgba(245,200,0,0.1)', borderRadius: 2 }}>
                  {logLines.map((line, i) => (
                    <div key={i} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: i === logLines.length - 1 ? 'rgba(245,200,0,0.8)' : 'rgba(237,232,223,0.2)', marginBottom: 3, lineHeight: 1.4 }}>{line}</div>
                  ))}
                </div>
              )}

              {phase === 'done' && (
                <div style={{ marginTop: 10, padding: '8px 10px', background: 'rgba(245,200,0,0.08)', border: '1px solid rgba(245,200,0,0.2)', borderRadius: 2, fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: 'rgba(245,200,0,0.7)', lineHeight: 1.6 }}>
                  {matchedBuild.description}
                </div>
              )}
            </div>
          )}

          {/* Thinking state */}
          {phase === 'thinking' && (
            <div style={{ padding: '20px 14px' }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: '#F5C800', marginBottom: 8, letterSpacing: '0.06em' }}>AI ANALYZING{thinkingDots}</div>
              <div style={{ fontSize: 12, color: 'rgba(237,232,223,0.5)', lineHeight: 1.6 }}>
                Searching {AI_BUILDS.length} build templates for "{query}"...
              </div>
              {/* Animated scan bars */}
              {[0, 1, 2, 3].map(i => (
                <div key={i} style={{ height: 2, background: 'rgba(245,200,0,0.15)', borderRadius: 1, marginTop: 8, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%',
                    background: '#F5C800',
                    width: '40%',
                    animation: `scanBar ${0.8 + i * 0.2}s ${i * 0.15}s ease-in-out infinite alternate`,
                  }} />
                </div>
              ))}
            </div>
          )}

          {/* No match */}
          {phase === 'no-match' && (
            <div style={{ padding: '16px 14px' }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: '#E74C3C', marginBottom: 8 }}>NO MATCH FOUND</div>
              <div style={{ fontSize: 11, color: 'rgba(237,232,223,0.4)', lineHeight: 1.6, marginBottom: 12 }}>
                No build template for "{query}". Try one of the suggestions below.
              </div>
            </div>
          )}

          {/* Suggestions list */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '10px 8px' }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: 'rgba(237,232,223,0.2)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8, paddingLeft: 4 }}>
              {phase === 'idle' || phase === 'no-match' ? 'CHOOSE A BUILD' : 'ALL BUILDS'}
            </div>
            {AI_BUILDS.map(build => (
              <button
                key={build.id}
                data-testid={`build-${build.id}`}
                onClick={() => { setQuery(build.name); handleBuild(build.name); }}
                style={{
                  width: '100%',
                  display: 'flex',
                  gap: 8,
                  alignItems: 'center',
                  padding: '7px 8px',
                  marginBottom: 2,
                  background: matchedBuild?.id === build.id ? 'rgba(245,200,0,0.08)' : 'transparent',
                  border: `1px solid ${matchedBuild?.id === build.id ? 'rgba(245,200,0,0.3)' : 'rgba(255,255,255,0.04)'}`,
                  borderRadius: 2,
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <span style={{ fontSize: 14, flexShrink: 0 }}>{build.emoji}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: 11.5, fontWeight: 700, color: matchedBuild?.id === build.id ? '#F5C800' : 'rgba(237,232,223,0.75)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {build.name}
                  </div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: 'rgba(237,232,223,0.25)', marginTop: 1 }}>
                    {build.pieceCount}pc · {build.buildTime}s
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* CENTER — 3D canvas */}
        <div style={{ flex: 1, position: 'relative' }}>
          <div ref={canvasRef} style={{ width: '100%', height: '100%' }} data-testid="ai-canvas" />

          {/* Overlay — idle state */}
          {phase === 'idle' && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', gap: 16 }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 64, color: 'rgba(237,232,223,0.04)' }}>◈</div>
              <div style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: 22, fontWeight: 800, color: 'rgba(237,232,223,0.12)', letterSpacing: '-0.01em', textAlign: 'center' }}>
                Type anything to build
              </div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'rgba(237,232,223,0.08)', letterSpacing: '0.1em', textAlign: 'center', lineHeight: 1.8 }}>
                EIFFEL TOWER · FERRARI F40 · T-REX · HOGWARTS<br />
                MILLENNIUM FALCON · TAJ MAHAL · SPACE SHUTTLE
              </div>
            </div>
          )}

          {/* Overlay — thinking */}
          {phase === 'thinking' && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', gap: 10 }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: 'rgba(245,200,0,0.5)', letterSpacing: '0.12em' }}>AI ANALYZING{thinkingDots}</div>
              <div style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: 16, color: 'rgba(237,232,223,0.15)' }}>Searching build library for "{query}"</div>
            </div>
          )}

          {/* Building HUD overlay */}
          {(phase === 'building') && (
            <div style={{ position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)', pointerEvents: 'none' }}>
              <div style={{ background: 'rgba(10,12,9,0.85)', border: '1px solid rgba(245,200,0,0.2)', padding: '8px 20px', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#F5C800', animation: 'pulse 0.8s infinite' }} />
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: '#F5C800', fontWeight: 700, letterSpacing: '0.06em' }}>
                  BUILDING {bricksPlaced}/{totalBricks} BRICKS
                </span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'rgba(237,232,223,0.3)', letterSpacing: '0.04em' }}>
                  {progress}%
                </span>
              </div>
            </div>
          )}

          {/* Done HUD */}
          {phase === 'done' && matchedBuild && (
            <div style={{ position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)', pointerEvents: 'none' }}>
              <div style={{ background: 'rgba(10,12,9,0.9)', border: '1px solid rgba(245,200,0,0.3)', padding: '10px 24px', backdropFilter: 'blur(8px)', textAlign: 'center' }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: '#F5C800', fontWeight: 700, letterSpacing: '0.1em' }}>
                  ✓ {matchedBuild.name.toUpperCase()} COMPLETE
                </div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: 'rgba(237,232,223,0.3)', marginTop: 3, letterSpacing: '0.06em' }}>
                  {matchedBuild.pieceCount} BRICKS · {elapsedSec}s · DRAG TO ORBIT · SCROLL TO ZOOM
                </div>
              </div>
            </div>
          )}

          {/* No match */}
          {phase === 'no-match' && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', gap: 10 }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: '#E74C3C', letterSpacing: '0.1em' }}>NO TEMPLATE FOUND</div>
              <div style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: 15, color: 'rgba(237,232,223,0.2)' }}>Try: "Eiffel Tower" · "Ferrari" · "Hogwarts"</div>
            </div>
          )}
        </div>

        {/* RIGHT SIDE — featured grid (idle only) */}
        {(phase === 'idle' || phase === 'no-match') && (
          <div style={{ width: 280, background: '#0A0C09', borderLeft: '1px solid rgba(255,255,255,0.06)', overflowY: 'auto', padding: '12px 10px', flexShrink: 0 }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: 'rgba(237,232,223,0.2)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10, paddingLeft: 4 }}>
              FEATURED BUILDS
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
              {FEATURED.map(build => (
                <button
                  key={build.id}
                  onClick={() => { setQuery(build.name); handleBuild(build.name); }}
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: 3,
                    padding: '12px 10px',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.15s ease',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,200,0,0.3)'; (e.currentTarget as HTMLElement).style.background = 'rgba(245,200,0,0.05)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.06)'; (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)'; }}
                >
                  <div style={{ fontSize: 22, marginBottom: 6 }}>{build.emoji}</div>
                  <div style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: 11, fontWeight: 700, color: 'rgba(237,232,223,0.8)', lineHeight: 1.2, marginBottom: 4 }}>{build.name}</div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: 'rgba(237,232,223,0.2)' }}>{build.pieceCount}pc</div>
                  <div style={{ marginTop: 6, height: 2, background: 'rgba(245,200,0,0.15)', borderRadius: 1 }}>
                    <div style={{ height: '100%', width: `${Math.min(100, (build.buildTime / 90) * 100)}%`, background: 'rgba(245,200,0,0.4)', borderRadius: 1 }} />
                  </div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 7, color: 'rgba(237,232,223,0.15)', marginTop: 3 }}>{build.buildTime}s build</div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* CSS keyframes */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.8); }
        }
        @keyframes scanBar {
          from { transform: translateX(-100%); }
          to { transform: translateX(250%); }
        }
      `}</style>
    </div>
  );
}
