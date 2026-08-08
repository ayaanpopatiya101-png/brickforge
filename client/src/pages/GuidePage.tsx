import { useState, useRef, useEffect, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { FamousBuild } from '../lib/guideData';
import { STUD_SIZE, PLATE_HEIGHT } from '../lib/threeBuilder';

interface Props {
  build: FamousBuild;
  onBack: () => void;
  onFreeBuild: () => void;
  darkMode: boolean;
  toggleDark: () => void;
}

export default function GuidePage({ build, onBack, onFreeBuild, darkMode, toggleDark }: Props) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const animFrameRef = useRef<number>(0);

  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [showFunFact, setShowFunFact] = useState(false);
  const [confetti, setConfetti] = useState(false);

  const step = build.steps[currentStep];
  const progress = ((completedSteps.size) / build.steps.length) * 100;
  const isComplete = completedSteps.size === build.steps.length;

  // Three.js scene for the step preview
  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(darkMode ? '#1A1612' : '#23261F');
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(50, canvasRef.current.clientWidth / canvasRef.current.clientHeight, 0.1, 100);
    camera.position.set(8, 6, 10);
    camera.lookAt(0, 2, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvasRef.current.clientWidth, canvasRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    canvasRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controlsRef.current = controls;

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const sun = new THREE.DirectionalLight(0xfff8e8, 1.4);
    sun.position.set(8, 16, 8);
    sun.castShadow = true;
    scene.add(sun);
    const fill = new THREE.DirectionalLight(0xc8d8f0, 0.5);
    fill.position.set(-8, 4, -8);
    scene.add(fill);

    // Ground
    const groundGeo = new THREE.PlaneGeometry(20, 20);
    const groundMat = new THREE.MeshPhongMaterial({ color: darkMode ? 0x1a1612 : 0x23261f });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Grid
    const grid = new THREE.GridHelper(16, 16, 0x3a3e30, 0x2a2e22);
    grid.position.y = 0.01;
    scene.add(grid);

    buildStepPreview(scene, build, currentStep);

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
      if (canvasRef.current?.contains(renderer.domElement)) {
        canvasRef.current.removeChild(renderer.domElement);
      }
    };
  }, [darkMode]);

  // Rebuild preview on step change
  useEffect(() => {
    if (!sceneRef.current) return;
    // Remove old brick objects
    const toRemove = sceneRef.current.children.filter(c => c.userData.isBrickPreview);
    toRemove.forEach(c => sceneRef.current!.remove(c));
    buildStepPreview(sceneRef.current, build, currentStep);
  }, [currentStep, build]);

  const markStepComplete = () => {
    const newCompleted = new Set(completedSteps);
    newCompleted.add(currentStep);
    setCompletedSteps(newCompleted);
    if (currentStep < build.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // All done!
      setConfetti(true);
      setTimeout(() => setConfetti(false), 4000);
    }
  };

  return (
    <div style={{ background: 'var(--bf-cream)', minHeight: '100vh', color: 'var(--bf-ink)' }}>

      {/* Confetti */}
      {confetti && <ConfettiOverlay />}

      {/* ── NAV ── */}
      <nav className="nav-bar">
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', gap: 20, height: 48 }}>
          <button onClick={onBack} className="nav-link" style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'JetBrains Mono', monospace", display: 'flex', alignItems: 'center', gap: 6 }}>
            ← Back
          </button>
          <div style={{ width: 1, height: 20, background: 'rgba(237,232,223,0.2)' }} />
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: 'var(--bf-yellow)', fontWeight: 700 }}>
            {build.name.toUpperCase()}
          </span>
          <div style={{ flex: 1 }} />
          <button onClick={toggleDark} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--bf-cream)', fontSize: 15 }}>
            {darkMode ? '☀' : '◐'}
          </button>
        </div>
      </nav>

      {/* ── PROGRESS BAR ── */}
      <div style={{ height: 3, background: 'var(--bf-cream-3)' }}>
        <div style={{ height: '100%', background: 'var(--bf-yellow)', width: `${progress}%`, transition: 'width 0.5s ease' }} />
      </div>

      {/* ── MAIN LAYOUT ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr 300px', height: 'calc(100vh - 51px)', overflow: 'hidden' }}>

        {/* ── LEFT: Steps list ── */}
        <div className="sidebar-panel" style={{ padding: '20px 0' }}>
          {/* Build info */}
          <div style={{ padding: '0 16px 16px', borderBottom: '1px solid var(--bf-border)' }}>
            <h2 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 700, fontSize: 18, letterSpacing: '-0.01em', marginBottom: 6 }}>{build.name}</h2>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
              <span className={`diff-pill diff-${build.difficulty.toLowerCase()}`}>{build.difficulty}</span>
              <span className="piece-tag">{build.pieceCount.toLocaleString()} pcs</span>
            </div>
            {/* Progress */}
            <div style={{ marginBottom: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--bf-ink-muted)' }}>Progress</span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'var(--bf-yellow-dark)', fontWeight: 700 }}>{completedSteps.size}/{build.steps.length}</span>
              </div>
              <div className="progress-bar"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
            </div>
          </div>

          {/* Step list */}
          <div style={{ padding: '12px 0', overflowY: 'auto' }}>
            {build.steps.map((s, i) => {
              const isDone = completedSteps.has(i);
              const isCurrent = currentStep === i;
              return (
                <button
                  key={i}
                  onClick={() => setCurrentStep(i)}
                  data-testid={`step-btn-${i}`}
                  style={{
                    width: '100%', background: isCurrent ? 'var(--bf-yellow-bg)' : 'transparent',
                    border: 'none', borderLeft: isCurrent ? '3px solid var(--bf-yellow)' : '3px solid transparent',
                    padding: '12px 16px', display: 'flex', gap: 10, alignItems: 'flex-start',
                    cursor: 'pointer', textAlign: 'left', transition: 'all 0.12s ease',
                  }}
                >
                  <div className={`step-dot ${isDone ? 'completed' : isCurrent ? 'current' : ''}`}>
                    {isDone ? '✓' : i + 1}
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: isCurrent ? 700 : 500, fontSize: 13, color: isCurrent ? 'var(--bf-ink)' : 'var(--bf-ink-muted)', lineHeight: 1.3 }}>
                      {s.title}
                    </div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'var(--bf-ink-faint)', marginTop: 3, letterSpacing: '0.04em' }}>
                      {s.pieces.reduce((a, p) => a + p.count, 0)} pieces
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Fun fact */}
          <div style={{ padding: '16px', borderTop: '1px solid var(--bf-border)', margin: '0 0 0 0' }}>
            <button
              onClick={() => setShowFunFact(!showFunFact)}
              style={{ width: '100%', background: 'var(--bf-cream)', border: '1px solid var(--bf-border)', padding: '10px 12px', textAlign: 'left', cursor: 'pointer', borderRadius: 2 }}
            >
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--bf-yellow-dark)' }}>
                ★ Fun Fact {showFunFact ? '▲' : '▼'}
              </span>
            </button>
            {showFunFact && (
              <div style={{ marginTop: 8, padding: '10px 12px', background: 'var(--bf-yellow-bg)', border: '1px solid rgba(245,200,0,0.2)', borderRadius: 2 }}>
                <p style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: 12, lineHeight: 1.6, color: 'var(--bf-ink-muted)', margin: 0, fontStyle: 'italic' }}>
                  "{build.funFact}"
                </p>
              </div>
            )}
          </div>
        </div>

        {/* ── CENTER: 3D Canvas ── */}
        <div className="canvas-wrap" style={{ position: 'relative' }}>
          <div ref={canvasRef} style={{ width: '100%', height: '100%' }} />

          {/* Current step label overlay */}
          <div style={{ position: 'absolute', top: 16, left: 16, pointerEvents: 'none' }}>
            <div className="step-badge" style={{ marginBottom: 4 }}>Step {currentStep + 1} of {build.steps.length}</div>
            <div style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 700, fontSize: 18, color: '#F5F0E8', lineHeight: 1.2 }}>
              {step.title}
            </div>
          </div>

          {/* Controls hint */}
          <div style={{ position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)', pointerEvents: 'none' }}>
            <span className="canvas-label">Drag to orbit · Scroll to zoom · Right-drag to pan</span>
          </div>

          {/* Completion overlay */}
          {isComplete && (
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(26,22,18,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16 }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 48, color: 'var(--bf-yellow)' }}>★</div>
              <h3 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 700, fontSize: 28, color: '#F5F0E8', textAlign: 'center', margin: 0 }}>Build Complete!</h3>
              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: 'rgba(237,232,223,0.5)', textAlign: 'center' }}>
                You built the {build.name}<br />{build.pieceCount.toLocaleString()} pieces · {build.steps.length} steps
              </p>
              <div style={{ display: 'flex', gap: 10 }}>
                <button onClick={onBack} style={{ background: 'transparent', color: '#F5F0E8', border: '1px solid rgba(237,232,223,0.3)', padding: '10px 20px', fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer' }}>
                  ← More Guides
                </button>
                <button onClick={onFreeBuild} style={{ background: 'var(--bf-yellow)', color: 'var(--bf-ink)', border: 'none', padding: '10px 20px', fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer' }}>
                  Try Free Build →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ── RIGHT: Step detail ── */}
        <div className="right-panel" style={{ padding: '20px 16px', overflowY: 'auto' }}>
          {/* Step header */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--bf-ink-faint)', marginBottom: 6 }}>
              Step {currentStep + 1}
            </div>
            <h3 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 700, fontSize: 20, letterSpacing: '-0.01em', marginBottom: 10 }}>{step.title}</h3>
            <div style={{ height: 2, background: 'var(--bf-yellow)', width: 32, marginBottom: 12 }} />
            <p style={{ fontSize: 13.5, lineHeight: 1.7, color: 'var(--bf-ink-muted)' }}>{step.description}</p>
          </div>

          {/* Tip */}
          {step.tip && (
            <div style={{ background: 'var(--bf-yellow-bg)', border: '1px solid rgba(245,200,0,0.25)', padding: '12px 14px', marginBottom: 20, borderRadius: 2 }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, fontWeight: 700, color: 'var(--bf-yellow-dark)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>
                ★ Builder's Tip
              </div>
              <p style={{ fontSize: 12.5, color: 'var(--bf-ink-muted)', margin: 0, lineHeight: 1.6 }}>{step.tip}</p>
            </div>
          )}

          {/* Pieces needed */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--bf-ink-muted)', marginBottom: 12 }}>
              Pieces for This Step
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {step.pieces.map((p, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', background: 'var(--bf-cream)', border: '1px solid var(--bf-border)', borderRadius: 2 }}>
                  {/* Color swatch */}
                  <div style={{ width: 28, height: 20, background: p.color, borderRadius: 2, flexShrink: 0, boxShadow: 'inset 0 -2px 0 rgba(0,0,0,0.15)' }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: 12, fontWeight: 600, lineHeight: 1.3 }}>{p.label}</div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'var(--bf-ink-faint)', textTransform: 'capitalize' }}>{p.shape}</div>
                  </div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 14, color: 'var(--bf-yellow-dark)', flexShrink: 0 }}>×{p.count}</div>
                </div>
              ))}
            </div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'var(--bf-ink-faint)', marginTop: 8 }}>
              Total: {step.pieces.reduce((a, p) => a + p.count, 0)} pieces this step
            </div>
          </div>

          {/* Navigation */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <button
              onClick={markStepComplete}
              disabled={completedSteps.has(currentStep)}
              data-testid="btn-mark-complete"
              style={{
                background: completedSteps.has(currentStep) ? 'var(--bf-cream-3)' : 'var(--bf-ink)',
                color: completedSteps.has(currentStep) ? 'var(--bf-ink-faint)' : 'var(--bf-cream)',
                border: 'none', padding: '13px', width: '100%', fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700, fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: completedSteps.has(currentStep) ? 'not-allowed' : 'pointer',
              }}
            >
              {completedSteps.has(currentStep) ? '✓ Step Complete' : currentStep === build.steps.length - 1 ? 'Finish Build ★' : 'Mark Complete & Next →'}
            </button>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                disabled={currentStep === 0}
                style={{ flex: 1, background: 'transparent', border: '1px solid var(--bf-border-strong)', padding: '9px', fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', cursor: currentStep === 0 ? 'not-allowed' : 'pointer', color: currentStep === 0 ? 'var(--bf-ink-faint)' : 'var(--bf-ink)' }}
              >
                ← Prev
              </button>
              <button
                onClick={() => setCurrentStep(Math.min(build.steps.length - 1, currentStep + 1))}
                disabled={currentStep === build.steps.length - 1}
                style={{ flex: 1, background: 'transparent', border: '1px solid var(--bf-border-strong)', padding: '9px', fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', cursor: currentStep === build.steps.length - 1 ? 'not-allowed' : 'pointer', color: currentStep === build.steps.length - 1 ? 'var(--bf-ink-faint)' : 'var(--bf-ink)' }}
              >
                Next →
              </button>
            </div>
          </div>

          {/* Build meta */}
          <div style={{ marginTop: 24, paddingTop: 16, borderTop: '1px solid var(--bf-border)' }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--bf-ink-faint)', marginBottom: 8 }}>
              Build Info
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[
                { label: 'Total Pieces', value: build.pieceCount.toLocaleString() },
                { label: 'Est. Time', value: build.estimatedTime },
                { label: 'Total Steps', value: build.steps.length.toString() },
                { label: 'Difficulty', value: build.difficulty },
              ].map(r => (
                <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'var(--bf-ink-faint)' }}>{r.label}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, color: 'var(--bf-ink)' }}>{r.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Build a 3D preview for each step
function buildStepPreview(scene: THREE.Scene, build: FamousBuild, stepIndex: number) {
  const group = new THREE.Group();
  group.userData.isBrickPreview = true;

  // Get the accent color or derive from build
  const baseColor = new THREE.Color(build.accentColor);

  // Build layers based on steps completed so far (+ current)
  const stepsToShow = build.steps.slice(0, stepIndex + 1);

  stepsToShow.forEach((step, si) => {
    const isCurrentStep = si === stepIndex;
    step.pieces.forEach((piece, pi) => {
      const geo = getShapeGeo(piece.shape, piece.count);
      const col = new THREE.Color(piece.color);
      const mat = new THREE.MeshPhongMaterial({
        color: col,
        shininess: 60,
        opacity: isCurrentStep ? 1 : 0.7,
        transparent: !isCurrentStep,
        emissive: isCurrentStep ? col.clone().multiplyScalar(0.08) : new THREE.Color(0),
      });
      const mesh = new THREE.Mesh(geo, mat);
      // Arrange pieces in a rough structure
      const angle = (pi / step.pieces.length) * Math.PI * 2;
      const radius = 1 + si * 0.5;
      const height = si * 0.8;
      mesh.position.set(
        Math.cos(angle) * radius * (1 - si * 0.06),
        height,
        Math.sin(angle) * radius * (1 - si * 0.06),
      );
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);

      // Stud on top for brick-like pieces
      if (piece.shape === 'box' || piece.shape === 'plate') {
        const studGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.12, 8);
        const stud = new THREE.Mesh(studGeo, new THREE.MeshPhongMaterial({ color: col.clone().multiplyScalar(0.85) }));
        stud.position.copy(mesh.position);
        geo.computeBoundingBox();
        const geometryHeight = geo.boundingBox
          ? geo.boundingBox.max.y - geo.boundingBox.min.y
          : 0.88;
        stud.position.y += geometryHeight / 2 + 0.06;
        group.add(stud);
      }
    });
  });

  scene.add(group);
}

function getShapeGeo(shape: string, count: number): THREE.BufferGeometry {
  const s = Math.min(0.4 + count * 0.04, 1.2);
  switch (shape) {
    case 'cylinder': return new THREE.CylinderGeometry(s * 0.4, s * 0.4, s * 0.8, 12);
    case 'cone':     return new THREE.ConeGeometry(s * 0.4, s * 0.9, 10);
    case 'slope':    return new THREE.BoxGeometry(s * 0.9, s * 0.4, s * 0.5);
    case 'arch':     return new THREE.TorusGeometry(s * 0.35, s * 0.1, 8, 10, Math.PI);
    case 'round':    return new THREE.SphereGeometry(s * 0.42, 12, 10);
    case 'tile':     return new THREE.BoxGeometry(s * 0.95, s * 0.1, s * 0.95);
    case 'plate':    return new THREE.BoxGeometry(s * 0.9, s * 0.2, s * 0.9);
    default:         return new THREE.BoxGeometry(s * 0.85, s * 0.6, s * 0.85);
  }
}

function ConfettiOverlay() {
  const items = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 1.5,
    dur: Math.random() * 2 + 2,
    size: Math.random() * 8 + 5,
    color: ['#F5C800', '#C0392B', '#1A5276', '#1E8449', '#CA6F1E', '#5B2C6F'][i % 6],
  }));

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 100, overflow: 'hidden' }}>
      {items.map(p => (
        <div key={p.id} style={{
          position: 'absolute', left: `${p.left}%`, top: -20,
          width: p.size, height: p.size, background: p.color,
          animation: `confettiFall ${p.dur}s ${p.delay}s ease-in forwards`,
          borderRadius: p.id % 2 === 0 ? '50%' : 2,
        }} />
      ))}
    </div>
  );
}
