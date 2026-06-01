import { useState, useEffect, useRef } from 'react';
import { PRESET_BUILDS } from '../lib/brickData';

interface Props {
  onClose: () => void;
  onSelectChallenge: (challenge: any) => void;
}

export default function ChallengeModal({ onClose, onSelectChallenge }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [running, setRunning] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const difficultyConfig: Record<string, { color: string; time: number; emoji: string }> = {
    Easy: { color: '#43A047', time: 300, emoji: '🟢' },
    Medium: { color: '#FB8C00', time: 480, emoji: '🟡' },
    Hard: { color: '#E53935', time: 600, emoji: '🔴' },
  };

  const startChallenge = () => {
    if (!selected) return;
    const challenge = PRESET_BUILDS.find(c => c.id === selected);
    if (!challenge) return;
    const cfg = difficultyConfig[challenge.difficulty];
    setTimeLeft(cfg.time);
    setRunning(true);
  };

  useEffect(() => {
    if (running && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            clearInterval(timerRef.current!);
            setRunning(false);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [running]);

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
    >
      <div
        className="w-full max-w-md rounded-2xl p-6 animate-bounce-in"
        style={{
          background: 'rgba(15,20,35,0.98)',
          border: '1px solid rgba(255,193,7,0.3)',
          boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🏆</span>
            <div>
              <h2 className="font-bold text-white text-lg" style={{ fontFamily: 'var(--font-display)' }}>
                Challenge Mode
              </h2>
              <p className="text-xs text-gray-500">Race against the clock!</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white text-xl transition-colors">✕</button>
        </div>

        {/* Timer display */}
        {running && (
          <div className="text-center mb-5 py-4 rounded-xl"
            style={{ background: 'rgba(255,193,7,0.1)', border: '1px solid rgba(255,193,7,0.3)' }}>
            <div
              className={`text-5xl font-bold ${timeLeft <= 30 ? 'timer-critical' : 'text-yellow-400'}`}
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {formatTime(timeLeft)}
            </div>
            <div className="text-xs text-gray-400 mt-1">Time remaining</div>
            <div className="mt-3 h-2 bg-white/5 rounded-full overflow-hidden mx-4">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${(timeLeft / (selected ? difficultyConfig[PRESET_BUILDS.find(c => c.id === selected)?.difficulty || 'Easy'].time : 300)) * 100}%`,
                  background: timeLeft <= 30 ? '#E53935' : 'linear-gradient(90deg, #FFC107, #FF6F00)',
                }}
              />
            </div>
          </div>
        )}

        {/* Challenges */}
        <div className="space-y-2 mb-5">
          {PRESET_BUILDS.map(challenge => {
            const cfg = difficultyConfig[challenge.difficulty];
            const isSelected = selected === challenge.id;
            return (
              <button
                key={challenge.id}
                onClick={() => !running && setSelected(challenge.id)}
                data-testid={`challenge-${challenge.id}`}
                className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all"
                style={{
                  background: isSelected ? cfg.color + '15' : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${isSelected ? cfg.color + '50' : 'rgba(255,255,255,0.06)'}`,
                  cursor: running ? 'not-allowed' : 'pointer',
                  opacity: running && !isSelected ? 0.5 : 1,
                }}
              >
                <span className="text-2xl">{challenge.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white">{challenge.name}</span>
                    <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold"
                      style={{ background: cfg.color + '20', color: cfg.color }}>
                      {cfg.emoji} {challenge.difficulty}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">{challenge.description}</div>
                  <div className="flex gap-3 mt-1">
                    <span className="text-xs text-gray-600">🧱 {challenge.pieces} pieces</span>
                    <span className="text-xs text-gray-600">⏱ {formatTime(cfg.time)}</span>
                  </div>
                </div>
                {isSelected && (
                  <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs" style={{ background: cfg.color }}>✓</div>
                )}
              </button>
            );
          })}
        </div>

        {/* Tips */}
        <div className="px-3 py-2 rounded-lg mb-4"
          style={{ background: 'rgba(30,136,229,0.1)', border: '1px solid rgba(30,136,229,0.2)' }}>
          <div className="text-xs text-blue-300 font-semibold mb-1">💡 Pro Tips</div>
          <ul className="text-xs text-gray-400 space-y-0.5">
            <li>• Use the layer system to build in 3D</li>
            <li>• Rotate pieces with the R button</li>
            <li>• Paint mode changes colors without removing</li>
          </ul>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-gray-400 transition-all"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            Cancel
          </button>
          <button
            onClick={() => {
              if (running) {
                // Stop timer
                if (timerRef.current) clearInterval(timerRef.current);
                setRunning(false);
              } else {
                startChallenge();
                if (selected) onSelectChallenge(PRESET_BUILDS.find(c => c.id === selected));
              }
            }}
            disabled={!selected && !running}
            className="flex-1 py-2.5 rounded-xl text-sm font-bold transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40"
            style={{
              background: running ? 'linear-gradient(135deg, #E53935, #B71C1C)' : 'linear-gradient(135deg, #FFC107, #FF6F00)',
              color: running ? '#fff' : '#000',
              fontFamily: 'var(--font-display)',
            }}
          >
            {running ? '⏹ Stop Timer' : '▶ Start Challenge!'}
          </button>
        </div>
      </div>
    </div>
  );
}
