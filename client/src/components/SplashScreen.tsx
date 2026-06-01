import { useState, useEffect } from 'react';
import { BRICK_CATEGORIES } from '../lib/brickData';

interface Props {
  onStart: () => void;
}

export default function SplashScreen({ onStart }: Props) {
  const [visible, setVisible] = useState(true);

  const features = [
    { emoji: '🧱', text: '200+ unique brick pieces' },
    { emoji: '🎨', text: '16 colors + custom picker' },
    { emoji: '🏗️', text: 'Multi-layer building' },
    { emoji: '🎲', text: 'Random build generator' },
    { emoji: '🏆', text: 'Achievement system' },
    { emoji: '💾', text: 'Export your creation' },
  ];

  const brickEmojis = ['🧱', '🏠', '🚗', '🌳', '🚀', '🏰', '🤖', '🐕'];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0a0e1a 0%, #1a1f2e 50%, #0a0e1a 100%)' }}
    >
      {/* Floating background bricks */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {brickEmojis.map((emoji, i) => (
          <div
            key={i}
            className="absolute text-4xl animate-float opacity-10"
            style={{
              left: `${10 + i * 12}%`,
              top: `${15 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.4}s`,
              animationDuration: `${3 + i * 0.5}s`,
            }}
          >
            {emoji}
          </div>
        ))}
      </div>

      {/* Card */}
      <div
        className="relative mx-4 max-w-lg w-full rounded-3xl p-8 text-center animate-bounce-in"
        style={{
          background: 'rgba(20, 25, 40, 0.95)',
          border: '1px solid rgba(255, 193, 7, 0.3)',
          boxShadow: '0 0 60px rgba(255, 193, 7, 0.15), 0 30px 60px rgba(0,0,0,0.5)',
          backdropFilter: 'blur(20px)',
        }}
      >
        {/* Logo */}
        <div className="flex justify-center mb-4">
          <div className="relative">
            <div className="text-7xl animate-float" style={{ animationDuration: '3s' }}>🧱</div>
            <div
              className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
              style={{ background: 'linear-gradient(135deg, #FFC107, #FF6F00)', color: '#000' }}
            >
              ✨
            </div>
          </div>
        </div>

        {/* Title */}
        <h1
          className="text-5xl font-bold mb-2"
          style={{
            fontFamily: 'var(--font-display)',
            background: 'linear-gradient(135deg, #FFC107 0%, #FF6F00 50%, #E53935 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          BrickForge
        </h1>
        <p className="text-gray-400 text-sm mb-6">Build anything, one brick at a time</p>

        {/* Category pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {BRICK_CATEGORIES.map(cat => (
            <span
              key={cat.id}
              className="text-xs px-2.5 py-1 rounded-full font-semibold"
              style={{
                background: cat.color + '20',
                color: cat.color,
                border: `1px solid ${cat.color}40`,
              }}
            >
              {cat.emoji} {cat.name}
            </span>
          ))}
        </div>

        {/* Features */}
        <div className="grid grid-cols-2 gap-2 mb-7 text-left">
          {features.map((f, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <span className="text-base">{f.emoji}</span>
              <span className="text-gray-300">{f.text}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={onStart}
          data-testid="btn-start-building"
          className="w-full py-4 rounded-2xl font-bold text-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
          style={{
            fontFamily: 'var(--font-display)',
            background: 'linear-gradient(135deg, #FFC107 0%, #FF6F00 100%)',
            color: '#000',
            boxShadow: '0 4px 20px rgba(255, 193, 7, 0.4)',
          }}
        >
          🧱 Start Building!
        </button>

        <p className="text-gray-600 text-xs mt-3">
          Click on the green baseplate to place bricks • Orbit: drag • Zoom: scroll
        </p>
      </div>
    </div>
  );
}
