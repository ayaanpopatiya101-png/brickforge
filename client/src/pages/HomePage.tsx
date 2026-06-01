import { useState } from 'react';
import { FAMOUS_BUILDS, BUILD_CATEGORIES, FamousBuild } from '../lib/guideData';

interface Props {
  onSelectBuild: (b: FamousBuild) => void;
  onFreeBuild: () => void;
  onAIBuild: () => void;
  darkMode: boolean;
  toggleDark: () => void;
}

export default function HomePage({ onSelectBuild, onFreeBuild, onAIBuild, darkMode, toggleDark }: Props) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [hoveredBuild, setHoveredBuild] = useState<string | null>(null);

  const filtered = activeCategory === 'all'
    ? FAMOUS_BUILDS
    : FAMOUS_BUILDS.filter(b => b.category === activeCategory);

  const featured = FAMOUS_BUILDS[0]; // Eiffel Tower as hero

  return (
    <div style={{ background: 'var(--bf-cream)', color: 'var(--bf-ink)', minHeight: '100vh' }}>

      {/* ── NAV ── */}
      <nav className="nav-bar" style={{ position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', gap: 32, height: 48 }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            <BrickForgeLogo />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 14, letterSpacing: '0.04em', color: 'var(--bf-yellow)' }}>
              BRICKFORGE
            </span>
          </div>
          <div style={{ flex: 1 }} />
          <a href="#guides" className="nav-link">Guides</a>
          <button onClick={onFreeBuild} className="nav-link" style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'JetBrains Mono', monospace" }}>Free Build</button>
          <button onClick={onAIBuild} className="nav-link" style={{ background: 'var(--bf-yellow)', color: 'var(--bf-ink)', border: 'none', cursor: 'pointer', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, padding: '5px 12px', borderRadius: 2, fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase' }}>⚡ AI Build</button>
          <a href="#about" className="nav-link">About</a>
          <button onClick={toggleDark} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--bf-cream)', fontSize: 16, paddingLeft: 8 }} title="Toggle dark mode">
            {darkMode ? '☀' : '◐'}
          </button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="home-hero" style={{ padding: '0 0 0 0' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, minHeight: 480 }}>
            {/* Left — text */}
            <div style={{ padding: '64px 48px 64px 0', display: 'flex', flexDirection: 'column', justifyContent: 'center', borderRight: '1px solid var(--bf-border-strong)' }}>
              <div className="section-tag" style={{ marginBottom: 20 }}>The Brick Builder</div>
              <h1 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 700, fontSize: 'clamp(36px, 5vw, 64px)', lineHeight: 1.05, marginBottom: 20, letterSpacing: '-0.02em' }}>
                Build the World,<br />
                <span style={{ color: 'var(--bf-yellow)' }}>One Brick</span><br />
                at a Time.
              </h1>
              <p style={{ color: 'var(--bf-ink-muted)', fontSize: 16, lineHeight: 1.6, maxWidth: 420, marginBottom: 32 }}>
                Step-by-step guides for 12 famous builds. Go rogue in the free-build sandbox with thousands of pieces. Or let AI build anything you imagine in under 2 minutes.
              </p>
              <div style={{ display: 'flex', gap: 12 }}>
                <button
                  onClick={() => document.getElementById('guides')?.scrollIntoView({ behavior: 'smooth' })}
                  style={{ background: 'var(--bf-yellow)', color: 'var(--bf-ink)', border: 'none', padding: '13px 24px', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 2 }}
                >
                  Browse Guides →
                </button>
                <button
                  onClick={onFreeBuild}
                  style={{ background: 'transparent', color: 'var(--bf-ink)', border: '2px solid var(--bf-ink)', padding: '13px 24px', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 2 }}
                >
                  Free Build
                </button>
                <button
                  onClick={onAIBuild}
                  style={{ background: 'var(--bf-ink)', color: 'var(--bf-yellow)', border: '2px solid var(--bf-ink)', padding: '13px 24px', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 2 }}
                >
                  ⚡ AI Build
                </button>
              </div>
            </div>

            {/* Right — visual mosaic: 4-column uniform grid */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 1, padding: '24px 0 24px 24px', justifyContent: 'center' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 80px)', gap: 1 }}>
                <HeroBrickTile color="#F5C800" label="Yellow" />
                <HeroBrickTile color="#C0392B" label="Red" />
                <HeroBrickTile color="#1A5276" label="Blue" />
                <HeroBrickTile color="#1E8449" label="Green" />
                <HeroBrickTile color="#CA6F1E" label="Orange" />
                <HeroBrickTile color="#F0EDE8" label="White" dark />
                <HeroBrickTile color="#5B2C6F" label="Purple" />
                <HeroBrickTile color="#117A65" label="Teal" />
                <HeroBrickTile color="#1A1612" label="Black" light />
                <HeroBrickTile color="#AAB7B8" label="Silver" dark />
                <HeroBrickTile color="#E8D5B0" label="Tan" dark />
                <HeroBrickTile color="#8B4513" label="Brown" light />
              </div>
              {/* Stats strip */}
              <div style={{ display: 'flex', gap: 1, marginTop: 1 }}>
                {[{ n: '12', l: 'Famous Builds' }, { n: '10K+', l: 'Pieces Available' }, { n: '10', l: 'Categories' }].map(s => (
                  <div key={s.l} style={{ flex: 1, background: 'var(--bf-ink)', color: 'var(--bf-cream)', padding: '14px 16px' }}>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 22, color: 'var(--bf-yellow)' }}>{s.n}</div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.6, marginTop: 2 }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURED BUILD ── */}
      <section style={{ borderBottom: '1px solid var(--bf-border-strong)', background: 'var(--bf-cream-2)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 0 }}>
            {/* Big visual */}
            <div
              style={{ background: featured.accentColor + '18', padding: '48px', cursor: 'pointer', borderRight: '1px solid var(--bf-border)' }}
              onClick={() => onSelectBuild(featured)}
            >
              <div className="section-tag" style={{ marginBottom: 16 }}>Featured Build</div>
              <h2 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 700, fontSize: 'clamp(28px, 3vw, 48px)', lineHeight: 1.1, marginBottom: 12, letterSpacing: '-0.01em' }}>
                {featured.name}
              </h2>
              <p style={{ color: 'var(--bf-ink-muted)', fontSize: 15, lineHeight: 1.6, maxWidth: 480, marginBottom: 24 }}>
                {featured.description}
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
                <span className={`diff-pill diff-${featured.difficulty.toLowerCase()}`}>{featured.difficulty}</span>
                <span className="piece-tag">{featured.pieceCount.toLocaleString()} pcs</span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'var(--bf-ink-muted)', padding: '3px 8px', border: '1px solid var(--bf-border)' }}>{featured.estimatedTime}</span>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                {featured.tags.map(t => (
                  <span key={t} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--bf-ink-faint)', padding: '2px 6px', border: '1px solid var(--bf-border)' }}>{t}</span>
                ))}
              </div>
            </div>
            {/* Fun fact / CTA */}
            <div style={{ padding: '48px 32px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--bf-yellow-dark)', marginBottom: 10 }}>
                  DID YOU KNOW
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--bf-ink-muted)', fontStyle: 'italic' }}>
                  "{featured.funFact}"
                </p>
              </div>
              <div style={{ marginTop: 32 }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--bf-ink-faint)', marginBottom: 12 }}>
                  {featured.steps.length} build steps · {featured.estimatedTime}
                </div>
                <button
                  onClick={() => onSelectBuild(featured)}
                  style={{ width: '100%', background: 'var(--bf-ink)', color: 'var(--bf-cream)', border: 'none', padding: '14px 0', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer' }}
                >
                  Start Building →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── GUIDES GRID ── */}
      <section id="guides" style={{ padding: '64px 0' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
          {/* Header row */}
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 28 }}>
            <div>
              <div className="section-tag" style={{ marginBottom: 8 }}>All Guides</div>
              <h2 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 700, fontSize: 28, letterSpacing: '-0.01em', margin: 0 }}>
                Step-by-Step Instructions
              </h2>
            </div>
            {/* Category filters */}
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
              {BUILD_CATEGORIES.map(c => (
                <button
                  key={c.id}
                  className={`cat-tab ${activeCategory === c.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Build grid — deliberately asymmetric */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 1, border: '1px solid var(--bf-border-strong)' }}>
            {filtered.map((build, i) => (
              <BuildCard
                key={build.id}
                build={build}
                isHovered={hoveredBuild === build.id}
                onHover={() => setHoveredBuild(build.id)}
                onLeave={() => setHoveredBuild(null)}
                onClick={() => onSelectBuild(build)}
                index={i}
              />
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '64px 0', color: 'var(--bf-ink-faint)' }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>◻</div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11 }}>No builds in this category yet.</div>
            </div>
          )}
        </div>
      </section>

      {/* ── FREE BUILD CTA ── */}
      <section id="freebuild" style={{ borderTop: '3px solid var(--bf-ink)', background: 'var(--bf-ink)', color: 'var(--bf-cream)', padding: '80px 0' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--bf-yellow)', marginBottom: 16 }}>
              ▪ Free Build Sandbox
            </div>
            <h2 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 700, fontSize: 'clamp(28px, 4vw, 52px)', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 20 }}>
              No rules.<br />Just bricks.
            </h2>
            <p style={{ color: 'rgba(237,232,223,0.6)', fontSize: 15, lineHeight: 1.7, maxWidth: 440, marginBottom: 32 }}>
              Thousands of pieces from 1×1 studs to full building facades. Place, erase, paint, and rotate in 3D. Multi-layer building. Export your creation.
            </p>
            <button
              onClick={onFreeBuild}
              style={{ background: 'var(--bf-yellow)', color: 'var(--bf-ink)', border: 'none', padding: '14px 28px', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 2 }}
            >
              Open Free Build →
            </button>
          </div>
          {/* Piece count breakdown */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
            {[
              { cat: 'System Bricks', n: '180+', color: '#F5C800' },
              { cat: 'Technic', n: '120+', color: '#C0392B' },
              { cat: 'Slopes & Wedges', n: '75+', color: '#1A5276' },
              { cat: 'Special Pieces', n: '150+', color: '#1E8449' },
              { cat: 'Arches & Curves', n: '60+', color: '#CA6F1E' },
              { cat: 'Transport', n: '95+', color: '#5B2C6F' },
            ].map(r => (
              <div key={r.cat} style={{ background: 'rgba(237,232,223,0.04)', padding: '16px', borderTop: `3px solid ${r.color}` }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 24, color: r.color }}>{r.n}</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(237,232,223,0.4)', marginTop: 4 }}>{r.cat}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ padding: '64px 0', borderTop: '1px solid var(--bf-border-strong)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 48 }}>
          <div>
            <div className="section-tag" style={{ marginBottom: 16 }}>About</div>
            <h3 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 700, fontSize: 22, letterSpacing: '-0.01em', marginBottom: 12 }}>What is BrickForge?</h3>
          </div>
          <div style={{ color: 'var(--bf-ink-muted)', fontSize: 15, lineHeight: 1.75 }}>
            <p style={{ marginBottom: 16 }}>BrickForge is an interactive 3D brick-building app inspired by iconic Lego sets from around the world. Use our step-by-step guides to build famous landmarks and vehicles, or jump into the free-build sandbox to create whatever you imagine.</p>
            <p>Build instructions are inspired by real Lego set designs — from the Eiffel Tower's 10,001-piece lattice to the Millennium Falcon's 7,541-piece cockpit. Piece counts, step descriptions, and difficulty ratings match the spirit of their real-world counterparts.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: 'var(--bf-ink)', color: 'rgba(237,232,223,0.4)', padding: '24px', textAlign: 'center' }}>
        <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.08em' }}>
          BRICKFORGE — Inspired by <a href="https://rebrickable.com" style={{ color: 'var(--bf-yellow)', textDecoration: 'none' }}>Rebrickable</a> & the Lego builder community
        </p>
      </footer>
    </div>
  );
}

// Build card component
function BuildCard({ build, isHovered, onHover, onLeave, onClick, index }: {
  build: FamousBuild;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  onClick: () => void;
  index: number;
}) {
  return (
    <div
      className={`build-card ${isHovered ? 'active' : ''}`}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={onClick}
      style={{ padding: 0, cursor: 'pointer' }}
      data-testid={`build-card-${build.id}`}
    >
      {/* Color stripe */}
      <div style={{ height: 4, background: build.accentColor }} />
      <div style={{ padding: '20px 20px 24px' }}>
        {/* Top row */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
          <div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--bf-ink-faint)', marginBottom: 6 }}>
              {build.category}
            </div>
            <h3 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 700, fontSize: 17, lineHeight: 1.2, letterSpacing: '-0.01em', margin: 0 }}>
              {build.name}
            </h3>
          </div>
          <span className={`diff-pill diff-${build.difficulty.toLowerCase()}`} style={{ flexShrink: 0, marginLeft: 8 }}>
            {build.difficulty}
          </span>
        </div>

        {/* Description */}
        <p style={{ fontSize: 12.5, lineHeight: 1.6, color: 'var(--bf-ink-muted)', marginBottom: 16, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {build.description}
        </p>

        {/* Stats row */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 14 }}>
          <span className="piece-tag">{build.pieceCount.toLocaleString()} pcs</span>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'var(--bf-ink-faint)' }}>{build.estimatedTime}</span>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'var(--bf-ink-faint)' }}>· {build.steps.length} steps</span>
        </div>

        {/* Tagline */}
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontStyle: 'italic', color: 'var(--bf-ink-faint)', borderTop: '1px solid var(--bf-border)', paddingTop: 12 }}>
          "{build.tagline}"
        </div>
      </div>
    </div>
  );
}

function HeroBrickTile({ color, label, light, dark, dim }: { color: string; label: string; light?: boolean; dark?: boolean; dim?: boolean }) {
  // light = use white text (for dark/black tiles)
  // dark = use dark text (for light/white/silver tiles)
  // dim = slightly transparent overlay for repetition effect
  const textColor = light ? 'rgba(255,255,255,0.5)' : dark ? 'rgba(0,0,0,0.3)' : 'rgba(0,0,0,0.3)';
  return (
    <div style={{
      width: 80,
      height: 80,
      background: color,
      opacity: dim ? 0.6 : 1,
      position: 'relative',
      display: 'flex',
      alignItems: 'flex-end',
      padding: 6,
    }}>
      <div style={{ position: 'absolute', top: 6, left: 6, right: 6, height: '35%', background: light ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.22)', borderRadius: 1 }} />
      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: textColor, fontWeight: 700, zIndex: 1, letterSpacing: '0.04em' }}>
        {label.toUpperCase()}
      </span>
    </div>
  );
}

function BrickForgeLogo() {
  return (
    <svg width="24" height="22" viewBox="0 0 24 22" fill="none" aria-label="BrickForge">
      <rect x="1" y="8" width="22" height="13" rx="2" fill="#F5C800" />
      <circle cx="7" cy="7.5" r="3.5" fill="#F5C800" stroke="#1A1612" strokeWidth="1.5" />
      <circle cx="12" cy="7.5" r="3.5" fill="#F5C800" stroke="#1A1612" strokeWidth="1.5" />
      <circle cx="17" cy="7.5" r="3.5" fill="#F5C800" stroke="#1A1612" strokeWidth="1.5" />
      <rect x="3" y="10" width="18" height="9" rx="1" fill="#D4A800" opacity="0.4" />
    </svg>
  );
}
