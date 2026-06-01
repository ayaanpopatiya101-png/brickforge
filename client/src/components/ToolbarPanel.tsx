import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Slider } from '@/components/ui/slider';

interface Props {
  mode: 'place' | 'erase' | 'paint';
  setMode: (m: 'place' | 'erase' | 'paint') => void;
  onUndo: () => void;
  onClear: () => void;
  onRandomize: () => void;
  onExport: () => void;
  onChallenge: () => void;
  showGrid: boolean;
  setShowGrid: (v: boolean) => void;
  brickCount: number;
  rotationY: number;
  onRotate: () => void;
  currentLayer: number;
  setCurrentLayer: (l: number) => void;
  undoDisabled: boolean;
}

export default function ToolbarPanel({
  mode, setMode, onUndo, onClear, onRandomize, onExport, onChallenge,
  showGrid, setShowGrid, brickCount, rotationY, onRotate,
  currentLayer, setCurrentLayer, undoDisabled
}: Props) {
  const rotLabels = ['0°', '90°', '180°', '270°'];

  return (
    <div
      className="flex items-center gap-2 px-3 py-2 overflow-x-auto"
      style={{
        background: 'rgba(10,14,25,0.98)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        minHeight: '52px',
      }}
    >
      <TooltipProvider delayDuration={300}>

        {/* Logo wordmark */}
        <div className="flex items-center gap-1.5 mr-3 flex-shrink-0">
          <span className="text-xl">🧱</span>
          <span
            className="font-bold text-sm gradient-text"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            BrickForge
          </span>
        </div>

        <div className="w-px h-7 bg-white/10 flex-shrink-0" />

        {/* Mode buttons */}
        <div className="flex items-center gap-1 flex-shrink-0">
          {[
            { id: 'place', emoji: '🧱', label: 'Place Bricks (B)', color: '#FFC107' },
            { id: 'erase', emoji: '🧹', label: 'Erase Bricks (E)', color: '#E53935' },
            { id: 'paint', emoji: '🎨', label: 'Paint Bricks (P)', color: '#E91E63' },
          ].map(m => (
            <Tooltip key={m.id}>
              <TooltipTrigger asChild>
                <button
                  data-testid={`mode-${m.id}`}
                  onClick={() => setMode(m.id as any)}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5"
                  style={{
                    background: mode === m.id ? m.color + '25' : 'rgba(255,255,255,0.04)',
                    color: mode === m.id ? m.color : '#6b7280',
                    border: `1px solid ${mode === m.id ? m.color + '60' : 'transparent'}`,
                    fontFamily: 'var(--font-display)',
                  }}
                >
                  <span>{m.emoji}</span>
                  <span className="hidden md:inline">{m.id.charAt(0).toUpperCase() + m.id.slice(1)}</span>
                </button>
              </TooltipTrigger>
              <TooltipContent className="bg-gray-900 border-gray-700 text-white text-xs">{m.label}</TooltipContent>
            </Tooltip>
          ))}
        </div>

        <div className="w-px h-7 bg-white/10 flex-shrink-0" />

        {/* Rotate */}
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              data-testid="btn-rotate"
              onClick={onRotate}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5"
              style={{ background: 'rgba(255,255,255,0.04)', color: '#00ACC1', border: '1px solid transparent' }}
            >
              <span>🔄</span>
              <span className="hidden md:inline text-[11px]">{rotLabels[rotationY]}</span>
            </button>
          </TooltipTrigger>
          <TooltipContent className="bg-gray-900 border-gray-700 text-white text-xs">Rotate Brick (R)</TooltipContent>
        </Tooltip>

        {/* Layer control */}
        <div className="flex items-center gap-2 px-2 py-1 rounded-lg flex-shrink-0"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <span className="text-xs text-gray-400 hidden md:inline">Layer:</span>
          <button
            onClick={() => setCurrentLayer(Math.max(0, currentLayer - 1))}
            className="text-gray-400 hover:text-white text-sm px-1 transition-colors"
            data-testid="layer-down"
          >▼</button>
          <span className="text-yellow-400 font-bold text-xs w-4 text-center">{currentLayer + 1}</span>
          <button
            onClick={() => setCurrentLayer(Math.min(20, currentLayer + 1))}
            className="text-gray-400 hover:text-white text-sm px-1 transition-colors"
            data-testid="layer-up"
          >▲</button>
        </div>

        <div className="w-px h-7 bg-white/10 flex-shrink-0" />

        {/* Action buttons */}
        {[
          { icon: '↩️', label: 'Undo (Ctrl+Z)', action: onUndo, disabled: undoDisabled, color: '#9ca3af', id: 'btn-undo' },
          { icon: '🗑️', label: 'Clear All', action: onClear, color: '#E53935', id: 'btn-clear' },
          { icon: '🎲', label: 'Random Build!', action: onRandomize, color: '#8E24AA', id: 'btn-random' },
          { icon: '🏆', label: 'Challenge Mode', action: onChallenge, color: '#FFC107', id: 'btn-challenge' },
        ].map(btn => (
          <Tooltip key={btn.id}>
            <TooltipTrigger asChild>
              <button
                data-testid={btn.id}
                onClick={btn.action}
                disabled={btn.disabled}
                className="px-2.5 py-1.5 rounded-lg text-sm transition-all hover:scale-105 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                {btn.icon}
              </button>
            </TooltipTrigger>
            <TooltipContent className="bg-gray-900 border-gray-700 text-white text-xs">{btn.label}</TooltipContent>
          </Tooltip>
        ))}

        <div className="w-px h-7 bg-white/10 flex-shrink-0" />

        {/* Grid toggle */}
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              data-testid="btn-grid"
              onClick={() => setShowGrid(!showGrid)}
              className="px-2.5 py-1.5 rounded-lg text-xs transition-all"
              style={{
                background: showGrid ? 'rgba(67, 160, 71, 0.2)' : 'rgba(255,255,255,0.04)',
                color: showGrid ? '#43A047' : '#6b7280',
                border: `1px solid ${showGrid ? '#43A04760' : 'transparent'}`,
              }}
            >
              #
            </button>
          </TooltipTrigger>
          <TooltipContent className="bg-gray-900 border-gray-700 text-white text-xs">Toggle Grid (G)</TooltipContent>
        </Tooltip>

        {/* Export */}
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              data-testid="btn-export"
              onClick={onExport}
              className="px-2.5 py-1.5 rounded-lg text-sm transition-all hover:scale-105 active:scale-95"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              💾
            </button>
          </TooltipTrigger>
          <TooltipContent className="bg-gray-900 border-gray-700 text-white text-xs">Export Build (JSON)</TooltipContent>
        </Tooltip>

        {/* Brick counter */}
        <div className="ml-auto flex items-center gap-1.5 flex-shrink-0">
          <div
            className="px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5"
            style={{
              background: 'rgba(255, 193, 7, 0.12)',
              border: '1px solid rgba(255, 193, 7, 0.3)',
              color: '#FFC107',
              fontFamily: 'var(--font-display)',
            }}
            data-testid="brick-counter"
          >
            🧱 <span>{brickCount}</span>
            <span className="text-gray-500 font-normal">bricks</span>
          </div>
        </div>

      </TooltipProvider>
    </div>
  );
}
