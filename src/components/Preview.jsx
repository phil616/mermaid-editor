import { useEffect, useRef, useState } from 'react';
import { renderMermaid, THEMES } from 'beautiful-mermaid';

export function Preview({ code, config, onRef }) {
  const containerRef = useRef(null);
  const [svgContent, setSvgContent] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const render = async () => {
      try {
        if (!code.trim()) {
            setSvgContent('');
            return;
        }

        // Prepare config
        const theme = THEMES[config.theme] || THEMES.zincLight;
        const options = { ...theme };
        
        // Override with custom colors if set
        if (config.bg) options.bg = config.bg;
        if (config.fg) options.fg = config.fg;
        if (config.accent) options.accent = config.accent;
        if (config.line) options.line = config.line;
        if (config.surface) options.surface = config.surface;
        if (config.border) options.border = config.border;

        const svg = await renderMermaid(code, options);
        
        if (isMounted) {
          setSvgContent(svg);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message);
        }
      }
    };

    const timeoutId = setTimeout(render, 500); // Debounce
    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
  }, [code, config]);

  // Apply scaling and sizing
  const containerStyle = {
    transform: `scale(${config.scale})`,
    transformOrigin: 'center center',
    width: config.width ? `${config.width}px` : '100%',
    height: config.height ? `${config.height}px` : '100%',
    maxWidth: '100%',
    transition: 'all 0.3s ease'
  };

  return (
    <div className="relative w-full h-full overflow-auto bg-neutral-100/5 dark:bg-neutral-900/50 flex items-center justify-center p-8" ref={onRef}>
      {error ? (
        <div className="absolute top-4 right-4 max-w-sm bg-destructive/10 border border-destructive/20 text-destructive p-4 rounded-lg text-xs font-mono whitespace-pre-wrap">
          {error}
        </div>
      ) : null}
      
      {svgContent ? (
         <div 
           dangerouslySetInnerHTML={{ __html: svgContent }} 
           style={containerStyle}
           className="transition-all duration-300"
         />
      ) : (
        <div className="text-muted-foreground text-sm">
          输入 Mermaid 代码以预览...
        </div>
      )}
    </div>
  );
}
