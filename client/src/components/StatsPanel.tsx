import { PlacedBrick } from '../lib/threeBuilder';

interface Props {
  brickCount: number;
  placedBricks: PlacedBrick[];
  categories: { id: string; name: string; emoji: string; color: string }[];
}

export default function StatsPanel({ brickCount, placedBricks, categories }: Props) {
  // Count by category
  const catCounts: Record<string, number> = {};
  placedBricks.forEach(b => {
    catCounts[b.piece.category] = (catCounts[b.piece.category] || 0) + 1;
  });

  // Top colors used
  const colorCounts: Record<string, number> = {};
  placedBricks.forEach(b => {
    colorCounts[b.color] = (colorCounts[b.color] || 0) + 1;
  });
  const topColors = Object.entries(colorCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const topCat = Object.entries(catCounts).sort((a, b) => b[1] - a[1])[0];
  const topCatInfo = categories.find(c => c.id === topCat?.[0]);

  // Unique piece types
  const uniquePieces = new Set(placedBricks.map(b => b.pieceId)).size;

  // Achievement badges
  const achievements = [
    { id: 'first', emoji: '🌱', label: 'First Brick', unlocked: brickCount >= 1 },
    { id: 'ten', emoji: '🔟', label: '10 Bricks', unlocked: brickCount >= 10 },
    { id: 'fifty', emoji: '🏗️', label: 'Builder', unlocked: brickCount >= 50 },
    { id: 'hundred', emoji: '🏆', label: 'Master Builder', unlocked: brickCount >= 100 },
    { id: 'variety', emoji: '🎨', label: 'Creative', unlocked: uniquePieces >= 5 },
    { id: 'architect', emoji: '🏛️', label: 'Architect', unlocked: uniquePieces >= 15 },
  ];

  return (
    <div className="panel-glass rounded-xl p-3 flex flex-col gap-3">
      {/* Stats header */}
      <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
        <span>📊</span> Build Stats
      </div>

      {/* Key numbers */}
      <div className="grid grid-cols-2 gap-2">
        <StatCard value={brickCount} label="Total Bricks" color="#FFC107" emoji="🧱" />
        <StatCard value={uniquePieces} label="Unique Types" color="#1E88E5" emoji="🔢" />
      </div>

      {/* Top category */}
      {topCatInfo && (
        <div
          className="flex items-center gap-2 px-2.5 py-2 rounded-lg"
          style={{ background: topCatInfo.color + '15', border: `1px solid ${topCatInfo.color}30` }}
        >
          <span className="text-lg">{topCatInfo.emoji}</span>
          <div>
            <div className="text-xs font-bold" style={{ color: topCatInfo.color }}>{topCatInfo.name}</div>
            <div className="text-xs text-gray-500">Most used • {topCat[1]} bricks</div>
          </div>
        </div>
      )}

      {/* Color usage bar */}
      {topColors.length > 0 && (
        <div>
          <div className="text-xs text-gray-500 mb-1.5">Color palette used</div>
          <div className="flex h-3 rounded-full overflow-hidden gap-0.5">
            {topColors.map(([color, count]) => (
              <div
                key={color}
                title={`${color}: ${count} bricks`}
                className="transition-all"
                style={{
                  backgroundColor: color,
                  width: `${(count / brickCount) * 100}%`,
                  minWidth: '6px',
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Achievements */}
      <div>
        <div className="text-xs text-gray-500 mb-2">Achievements</div>
        <div className="flex flex-wrap gap-1">
          {achievements.map(a => (
            <div
              key={a.id}
              title={a.label}
              className="flex items-center justify-center w-8 h-8 rounded-lg text-base transition-all"
              style={{
                background: a.unlocked ? 'rgba(255,193,7,0.15)' : 'rgba(255,255,255,0.04)',
                border: `1px solid ${a.unlocked ? 'rgba(255,193,7,0.4)' : 'rgba(255,255,255,0.05)'}`,
                opacity: a.unlocked ? 1 : 0.35,
                filter: a.unlocked ? 'none' : 'grayscale(1)',
              }}
            >
              {a.emoji}
            </div>
          ))}
        </div>
      </div>

      {/* Progress to next achievement */}
      {brickCount < 100 && (
        <div>
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Next: {brickCount < 10 ? '10' : brickCount < 50 ? '50' : '100'} bricks</span>
            <span className="text-yellow-500">{brickCount}/{brickCount < 10 ? 10 : brickCount < 50 ? 50 : 100}</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${(brickCount / (brickCount < 10 ? 10 : brickCount < 50 ? 50 : 100)) * 100}%`,
                background: 'linear-gradient(90deg, #FFC107, #FF6F00)',
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ value, label, color, emoji }: { value: number; label: string; color: string; emoji: string }) {
  return (
    <div
      className="rounded-lg px-2.5 py-2"
      style={{ background: color + '12', border: `1px solid ${color}25` }}
    >
      <div className="flex items-center gap-1 mb-0.5">
        <span className="text-sm">{emoji}</span>
        <span
          className="text-lg font-bold leading-none"
          style={{ color, fontFamily: 'var(--font-display)' }}
        >
          {value}
        </span>
      </div>
      <div className="text-[10px] text-gray-500">{label}</div>
    </div>
  );
}
