import { Settings2, Palette, Monitor } from 'lucide-react'

export function Controls({ config, onChange }) {
  const handleChange = (key, value) => {
    onChange({ ...config, [key]: value });
  };

  const themes = [
    { id: 'zincLight', name: 'Zinc Light' },
    { id: 'zincDark', name: 'Zinc Dark' },
    { id: 'nord', name: 'Nord' },
    { id: 'dracula', name: 'Dracula' },
    { id: 'githubLight', name: 'GitHub Light' },
    { id: 'githubDark', name: 'GitHub Dark' },
    { id: 'solarizedLight', name: 'Solarized Light' },
    { id: 'solarizedDark', name: 'Solarized Dark' },
  ];

  return (
    <div className="w-full border-l bg-background h-full flex flex-col overflow-y-auto">
      <div className="p-4 border-b">
        <h2 className="font-semibold flex items-center gap-2">
          <Settings2 className="w-4 h-4" />
          设置
        </h2>
      </div>

      <div className="p-4 space-y-6">
        {/* Layout */}
        <div className="space-y-3">
          <div className="text-xs font-medium text-muted-foreground flex items-center gap-2">
            <Monitor className="w-3 h-3" />
            布局
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs mb-1.5 block">宽度</label>
              <input 
                type="number" 
                value={config.width}
                onChange={(e) => handleChange('width', Number(e.target.value))}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>
            <div>
              <label className="text-xs mb-1.5 block">高度</label>
              <input 
                type="number" 
                value={config.height}
                onChange={(e) => handleChange('height', Number(e.target.value))}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>
          </div>
          <div>
            <label className="text-xs mb-1.5 block">缩放 ({config.scale}x)</label>
            <input 
              type="range" 
              min="0.5" 
              max="3" 
              step="0.1" 
              value={config.scale}
              onChange={(e) => handleChange('scale', Number(e.target.value))}
              className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>

        {/* Theme */}
        <div className="space-y-3">
          <div className="text-xs font-medium text-muted-foreground flex items-center gap-2">
            <Palette className="w-3 h-3" />
            主题
          </div>
          <select 
            value={config.theme}
            onChange={(e) => handleChange('theme', e.target.value)}
            className="flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1"
          >
            {themes.map(t => (
              <option key={t.id} value={t.id} className="bg-background">{t.name}</option>
            ))}
          </select>
        </div>

        {/* Custom Colors */}
        <div className="space-y-3">
          <div className="text-xs font-medium text-muted-foreground">自定义样式覆盖</div>
          
          <ColorInput label="背景色 (Background)" value={config.bg} onChange={(v) => handleChange('bg', v)} />
          <ColorInput label="前景色 (Foreground)" value={config.fg} onChange={(v) => handleChange('fg', v)} />
          <ColorInput label="强调色 (Accent)" value={config.accent} onChange={(v) => handleChange('accent', v)} />
          <ColorInput label="线条颜色 (Line)" value={config.line} onChange={(v) => handleChange('line', v)} />
          <ColorInput label="节点填充 (Surface)" value={config.surface} onChange={(v) => handleChange('surface', v)} />
          <ColorInput label="边框颜色 (Border)" value={config.border} onChange={(v) => handleChange('border', v)} />
        </div>
      </div>
    </div>
  )
}

function ColorInput({ label, value, onChange }) {
  return (
    <div className="flex items-center justify-between">
      <label className="text-xs text-muted-foreground">{label}</label>
      <div className="flex items-center gap-2">
        <input 
            type="text" 
            value={value || ''} 
            placeholder="Default"
            onChange={(e) => onChange(e.target.value)}
            className="w-20 h-7 text-xs px-2 rounded border bg-transparent focus:outline-none focus:border-primary text-right"
        />
        <div className="relative w-6 h-6 rounded-full border overflow-hidden shrink-0">
            <input 
                type="color" 
                value={value && value.startsWith('#') ? value : '#000000'} 
                onChange={(e) => onChange(e.target.value)}
                className="absolute -top-2 -left-2 w-10 h-10 p-0 m-0 cursor-pointer opacity-0"
            />
            <div 
                className="w-full h-full" 
                style={{ backgroundColor: value || 'transparent' }}
            />
        </div>
      </div>
    </div>
  );
}
