import { useState } from 'react';
import { BrickPiece } from '../lib/brickData';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';

interface Props {
  categories: { id: string; name: string; emoji: string; color: string }[];
  activeCategory: string;
  setActiveCategory: (id: string) => void;
  filteredBricks: BrickPiece[];
  selectedPiece: BrickPiece | null;
  setSelectedPiece: (p: BrickPiece) => void;
  getCategoryColor: (id: string) => string;
}

export default function BrickLibraryPanel({
  categories, activeCategory, setActiveCategory,
  filteredBricks, selectedPiece, setSelectedPiece, getCategoryColor
}: Props) {
  const [search, setSearch] = useState('');

  const searchedBricks = search.trim()
    ? filteredBricks.filter(b =>
        b.name.toLowerCase().includes(search.toLowerCase()) ||
        b.description.toLowerCase().includes(search.toLowerCase())
      )
    : filteredBricks;

  const activeCat = categories.find(c => c.id === activeCategory);

  return (
    <div
      className="flex flex-col w-60 overflow-hidden"
      style={{ background: 'rgba(12,16,28,0.97)', borderRight: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Logo */}
      <div className="px-3 py-3 border-b border-white/5 flex items-center gap-2">
        <BrickForgeLogo />
        <div>
          <div className="font-bold text-sm text-white" style={{ fontFamily: 'var(--font-display)' }}>BrickForge</div>
          <div className="text-xs text-gray-500">Brick Library</div>
        </div>
      </div>

      {/* Category tabs */}
      <div className="px-2 py-2 border-b border-white/5">
        <div className="flex flex-wrap gap-1">
          {categories.map(cat => (
            <button
              key={cat.id}
              data-testid={`category-${cat.id}`}
              onClick={() => { setActiveCategory(cat.id); setSearch(''); }}
              className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold transition-all duration-150"
              style={{
                background: activeCategory === cat.id
                  ? cat.color + '22'
                  : 'rgba(255,255,255,0.03)',
                color: activeCategory === cat.id ? cat.color : '#9ca3af',
                border: `1px solid ${activeCategory === cat.id ? cat.color + '50' : 'transparent'}`,
                fontFamily: 'var(--font-display)',
              }}
              title={cat.name}
            >
              <span>{cat.emoji}</span>
              <span className="hidden sm:inline truncate max-w-16">{cat.name.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Search */}
      <div className="px-2 pt-2 pb-1">
        <Input
          placeholder="Search pieces..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          data-testid="search-pieces"
          className="h-7 text-xs bg-white/5 border-white/10 text-gray-300 placeholder:text-gray-600"
        />
      </div>

      {/* Category label */}
      <div className="px-3 py-1 flex items-center gap-2">
        <span className="text-base">{activeCat?.emoji}</span>
        <span className="text-xs font-semibold" style={{ color: activeCat?.color }}>
          {activeCat?.name}
        </span>
        <span className="ml-auto text-xs text-gray-600">{searchedBricks.length} pieces</span>
      </div>

      {/* Brick List */}
      <ScrollArea className="flex-1">
        <div className="px-2 pb-4 space-y-1">
          {searchedBricks.map(piece => (
            <button
              key={piece.id}
              data-testid={`piece-${piece.id}`}
              onClick={() => setSelectedPiece(piece)}
              className={`brick-card w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left transition-all ${
                selectedPiece?.id === piece.id ? 'piece-selected' : ''
              }`}
              style={{
                background: selectedPiece?.id === piece.id
                  ? `${getCategoryColor(piece.category)}15`
                  : 'rgba(255,255,255,0.03)',
                border: `1px solid ${selectedPiece?.id === piece.id
                  ? getCategoryColor(piece.category) + '50'
                  : 'rgba(255,255,255,0.04)'}`,
              }}
            >
              {/* Brick icon preview */}
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0 relative overflow-hidden"
                style={{ background: getCategoryColor(piece.category) + '20' }}
              >
                <span className="z-10">{piece.emoji}</span>
                {/* Tiny brick dimension indicator */}
                <div className="absolute bottom-0.5 right-0.5 text-[8px] font-bold opacity-60 leading-none"
                  style={{ color: getCategoryColor(piece.category) }}>
                  {piece.width}×{piece.depth}
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-white truncate">{piece.name}</div>
                <div className="text-[10px] text-gray-500 truncate">{piece.description}</div>
                <div className="flex items-center gap-1 mt-0.5">
                  <ShapeBadge shape={piece.shape} />
                </div>
              </div>
            </button>
          ))}

          {searchedBricks.length === 0 && (
            <div className="text-center py-8 text-gray-600 text-xs">
              <div className="text-2xl mb-2">🔍</div>
              No pieces found
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

function ShapeBadge({ shape }: { shape: string }) {
  const map: Record<string, { label: string; color: string }> = {
    box: { label: 'Brick', color: '#FFC107' },
    plate: { label: 'Plate', color: '#43A047' },
    tile: { label: 'Tile', color: '#1E88E5' },
    slope: { label: 'Slope', color: '#FB8C00' },
    cylinder: { label: 'Round', color: '#E91E63' },
    cone: { label: 'Cone', color: '#8E24AA' },
    wedge: { label: 'Wedge', color: '#00ACC1' },
    arch: { label: 'Arch', color: '#D4A853' },
    round: { label: 'Dome', color: '#F06292' },
    stairStep: { label: 'Stair', color: '#78909C' },
  };
  const info = map[shape] || { label: shape, color: '#9E9E9E' };
  return (
    <span
      className="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
      style={{ backgroundColor: info.color + '25', color: info.color }}
    >
      {info.label}
    </span>
  );
}

function BrickForgeLogo() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-label="BrickForge Logo">
      <rect x="2" y="8" width="24" height="14" rx="3" fill="#FFC107" />
      <rect x="2" y="8" width="24" height="14" rx="3" fill="url(#bfGrad)" />
      <circle cx="8" cy="7" r="3" fill="#FFD54F" />
      <circle cx="14" cy="7" r="3" fill="#FFD54F" />
      <circle cx="20" cy="7" r="3" fill="#FFD54F" />
      <rect x="4" y="10" width="20" height="10" rx="2" fill="#FFB300" opacity="0.4" />
      <defs>
        <linearGradient id="bfGrad" x1="2" y1="8" x2="26" y2="22">
          <stop stopColor="#FFC107" />
          <stop offset="1" stopColor="#FF6F00" />
        </linearGradient>
      </defs>
    </svg>
  );
}
