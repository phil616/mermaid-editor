import { useState, useRef, useEffect } from 'react'
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels'
import { Header } from './components/Header'
import { CodeEditor } from './components/Editor'
import { Preview } from './components/Preview'
import { Controls } from './components/Controls'

const DEFAULT_CODE = `graph TD
    A[Start] --> B{Is it working?}
    B -->|Yes| C[Great!]
    B -->|No| D[Fix it]
    C --> E[End]
    D --> E`;

function App() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [config, setConfig] = useState({
    theme: 'zincDark',
    width: 800,
    height: 600,
    scale: 1,
    bg: '',
    fg: '',
    accent: '',
    line: '',
    surface: '',
    border: ''
  });
  const [isMobile, setIsMobile] = useState(false);
  
  const previewRef = useRef(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleExportSVG = () => {
    const svgElement = previewRef.current?.querySelector('svg');
    if (!svgElement) return;
    
    const svgContent = svgElement.outerHTML;
    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `mermaid-diagram-${Date.now()}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportPNG = () => {
    const svgElement = previewRef.current?.querySelector('svg');
    if (!svgElement) return;

    const width = config.width * config.scale;
    const height = config.height * config.scale;
    
    const svgData = new XMLSerializer().serializeToString(svgElement);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    
    const img = new Image();
    img.onload = function() {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = 'white'; // Or transparent?
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        
        canvas.toBlob(function(blob) {
            const pngUrl = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = pngUrl;
            link.download = `mermaid-diagram-${Date.now()}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(pngUrl);
            URL.revokeObjectURL(url);
        }, 'image/png');
    };
    img.src = url;
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-background text-foreground overflow-hidden">
      <Header onExportSVG={handleExportSVG} onExportPNG={handleExportPNG} />
      
      <main className="flex-1 overflow-hidden">
        <PanelGroup direction={isMobile ? "vertical" : "horizontal"}>
          <Panel defaultSize={isMobile ? 30 : 40} minSize={20}>
            <CodeEditor code={code} onChange={(val) => setCode(val || '')} />
          </Panel>
          
          <PanelResizeHandle className={isMobile ? "h-1 w-full bg-border hover:bg-primary/50 transition-colors" : "w-1 h-full bg-border hover:bg-primary/50 transition-colors"} />
          
          <Panel minSize={30}>
            <PanelGroup direction={isMobile ? "vertical" : "horizontal"}>
               <Panel>
                  <Preview code={code} config={config} onRef={previewRef} />
               </Panel>
               
               <PanelResizeHandle className={isMobile ? "h-1 w-full bg-border hover:bg-primary/50 transition-colors" : "w-1 h-full bg-border hover:bg-primary/50 transition-colors"} />
               
               <Panel defaultSize={isMobile ? 30 : 20} minSize={15} maxSize={isMobile ? 100 : 30}>
                  <Controls config={config} onChange={setConfig} />
               </Panel>
            </PanelGroup>
          </Panel>
        </PanelGroup>
      </main>
    </div>
  )
}

export default App
