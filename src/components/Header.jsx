import { Code2, Share2, Download, FileJson } from 'lucide-react'

export function Header({ onExportSVG, onExportPNG }) {
  return (
    <header className="h-14 border-b bg-background/50 backdrop-blur flex items-center px-4 justify-between sticky top-0 z-50 overflow-hidden">
      <div className="flex items-center gap-2 shrink-0">
        <div className="bg-primary/10 p-2 rounded-lg">
          <Code2 className="w-5 h-5 text-primary" />
        </div>
        <div className="hidden sm:block">
          <h1 className="font-bold text-sm leading-none">Beautiful Mermaid</h1>
          <p className="text-[10px] text-muted-foreground mt-0.5">编辑器</p>
        </div>
      </div>
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        <button 
          onClick={onExportSVG}
          className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-xs sm:text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 sm:h-9 px-3 sm:px-4 py-2 gap-2 shrink-0"
        >
          <FileJson className="w-4 h-4" />
          <span className="hidden sm:inline">导出 SVG</span>
          <span className="sm:hidden">SVG</span>
        </button>
        <button 
          onClick={onExportPNG}
          className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-xs sm:text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-8 sm:h-9 px-3 sm:px-4 py-2 gap-2 shrink-0"
        >
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">导出 PNG</span>
          <span className="sm:hidden">PNG</span>
        </button>
      </div>
    </header>
  )
}
