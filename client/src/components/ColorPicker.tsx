interface ColorOption {
  name: string;
  value: string;
  id: string;
}

interface Props {
  colors: ColorOption[];
  selectedColor: string;
  setSelectedColor: (c: string) => void;
}

export default function ColorPicker({ colors, selectedColor, setSelectedColor }: Props) {
  return (
    <div className="panel-glass rounded-xl p-3">
      <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
        <span>🎨</span> Color
      </div>

      <div className="grid grid-cols-4 gap-1.5 mb-2">
        {colors.map(c => (
          <button
            key={c.id}
            data-testid={`color-${c.id}`}
            onClick={() => setSelectedColor(c.value)}
            title={c.name}
            className={`color-swatch w-full aspect-square rounded-lg transition-all hover:scale-110 active:scale-95 ${
              selectedColor === c.value ? 'active' : ''
            }`}
            style={{
              backgroundColor: c.value,
              boxShadow: selectedColor === c.value
                ? `0 0 0 2px #111, 0 0 0 4px ${c.value}, 0 0 10px ${c.value}60`
                : 'inset 0 -2px 0 rgba(0,0,0,0.3)',
            }}
          />
        ))}
      </div>

      {/* Selected color name */}
      <div className="flex items-center gap-2 mt-1">
        <div
          className="w-5 h-5 rounded-md flex-shrink-0"
          style={{
            backgroundColor: selectedColor,
            boxShadow: `0 0 8px ${selectedColor}80`,
          }}
        />
        <span className="text-xs text-gray-300 truncate">
          {colors.find(c => c.value === selectedColor)?.name || 'Custom'}
        </span>
      </div>

      {/* Custom color input */}
      <div className="mt-2">
        <label className="text-xs text-gray-500 mb-1 block">Custom</label>
        <div className="flex items-center gap-1.5">
          <input
            type="color"
            value={selectedColor}
            onChange={e => setSelectedColor(e.target.value)}
            data-testid="color-custom"
            className="w-8 h-7 rounded cursor-pointer border-0 bg-transparent"
            style={{ padding: '1px' }}
          />
          <input
            type="text"
            value={selectedColor}
            onChange={e => {
              const v = e.target.value;
              if (/^#[0-9A-Fa-f]{0,6}$/.test(v)) setSelectedColor(v);
            }}
            className="flex-1 text-xs px-2 py-1 rounded-md bg-white/5 border border-white/10 text-gray-300 font-mono"
            maxLength={7}
          />
        </div>
      </div>

      {/* Popular combos */}
      <div className="mt-3 pt-2 border-t border-white/5">
        <div className="text-xs text-gray-500 mb-1.5">Quick Sets</div>
        <div className="flex gap-1.5">
          {[
            ['#E53935', '#FFC107', '#1E88E5'],
            ['#43A047', '#F5F5F5', '#795548'],
            ['#E91E63', '#8E24AA', '#00ACC1'],
          ].map((set, i) => (
            <button
              key={i}
              className="flex gap-0.5 hover:scale-105 transition-transform"
              onClick={() => setSelectedColor(set[Math.floor(Math.random() * set.length)])}
              title="Random from set"
            >
              {set.map(c => (
                <div key={c} className="w-3 h-5 rounded-sm" style={{ backgroundColor: c }} />
              ))}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
