import { HeroSection } from "@/components/HeroSection"
import { MetricsInteractiveArea } from "@/components/MetricsInteractiveArea"
import { ExceptionGrid } from "@/components/ExceptionGrid"
import { Flame } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-surface p-4 md:p-8 flex flex-col md:flex-row gap-8">
      {/* Sidebar concept (optional, just for layout padding) */}
      <aside className="w-16 hidden lg:flex flex-col items-center py-4 border-r border-ghost-b">
        <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center border-ghost cursor-pointer hover:bg-primary/20 transition-colors">
          <Flame className="w-5 h-5 text-primary" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 max-w-[1400px] mx-auto">
        {/* Header */}
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-display font-medium text-2xl tracking-tight">灵治平台</h1>
            <p className="font-display text-[11px] uppercase tracking-[0.1em] text-text-max/50 mt-1">管理后台大盘概览</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="px-3 py-1.5 rounded-sm bg-surface-high border-ghost text-xs font-mono text-tertiary flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
              系统在线
            </div>
          </div>
        </header>

        {/* Modules */}
        <HeroSection score={58} /> {/* Using 58 to trigger the red pulse warning from PRD */}
        <MetricsInteractiveArea />
        
        {/* Exception Grid Section */}
        <section className="mt-12 mb-8">
          <h2 className="font-display font-medium text-lg tracking-tight mb-4">异常与待办列表</h2>
          <ExceptionGrid />
        </section>
      </main>
    </div>
  );
}
