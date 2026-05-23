import React, { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { TrendingUp, TrendingDown, Settings, X, Check } from "lucide-react";
import { METRIC_CATEGORIES } from "./MetricsInteractiveArea";

interface Metric {
  id: string;
  title: string;
  value: string;
  trend: string;
  trendValue: string;
  statusColor: string;
  isRisk?: boolean;
  isCurrency?: boolean;
}

interface OverviewGridProps {
  metrics: Metric[];
  activeMetricId: string;
  onSelectMetric: (id: string) => void;
  onSaveConfig: (ids: string[]) => void;
}

export function OverviewGrid({ metrics, activeMetricId, onSelectMetric, onSaveConfig }: OverviewGridProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  // Temporary state for the dialog checkmarks
  const [tempSelected, setTempSelected] = useState<string[]>(metrics.map(m => m.id));

  const toggleSelection = (id: string) => {
    if (tempSelected.includes(id)) {
      setTempSelected(prev => prev.filter(x => x !== id));
    } else {
      if (tempSelected.length < 4) {
        setTempSelected(prev => [...prev, id]);
      }
    }
  };

  const handleSave = () => {
    onSaveConfig(tempSelected);
    setIsDialogOpen(false);
  };

  return (
    <div className="relative mb-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-display font-medium text-[1.75rem] tracking-tight">核心数据监控</h2>
        <button 
          onClick={() => {
            setTempSelected(metrics.map(m => m.id));
            setIsDialogOpen(true);
          }}
          className="flex items-center gap-2 px-4 py-2 rounded-sm bg-[#151a21]/50 backdrop-blur-[10px] border border-primary/30 hover:border-primary/60 hover:drop-shadow-[0_0_8px_rgba(143,245,255,0.3)] hover:-translate-y-[1px] text-xs font-mono text-primary transition-all"
        >
          <Settings className="w-4 h-4" />
          全部数据列表
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 group/grid">
        {metrics.map((card) => {
          const isActive = card.id === activeMetricId;
          return (
            <Card 
              key={card.id} 
              onClick={() => onSelectMetric(card.id)}
              className={`
                relative pt-6 transition-all duration-300 cursor-pointer outline-none border rounded-sm group/card
                ${isActive 
                  ? "bg-[#1b2028] border-primary shadow-[0_8px_24px_rgba(143,245,255,0.08)] -translate-y-1" 
                  : "bg-[#151a21] border-[#44484f]/20 hover:border-[#44484f]/50 hover:-translate-y-[2px]"
                }
              `}
            >
              {/* Status Light Stripe */}
              <div className={`absolute top-0 left-0 w-8 h-[2px] transition-all duration-300 ${card.statusColor} ${isActive ? 'w-full opacity-80' : ''}`} />
              
              <CardContent className="flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2">
                    <span className={`font-display text-[11px] uppercase tracking-[0.1em] transition-colors ${isActive ? 'text-primary' : 'text-text-max/60 group-hover/card:text-text-max/80'}`}>
                      {card.title}
                    </span>
                    {card.isRisk && Number(card.value) > 0 && (
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-baseline justify-between mt-2">
                  <p className={`font-display text-[2.5rem] font-bold tracking-tight tabular-nums
                    ${card.isRisk && Number(card.value) > 0 ? 'text-red-400 drop-shadow-[0_0_8px_rgba(248,113,113,0.5)]' : 'text-[#f1f3fc]'}
                  `}>
                    {card.isCurrency && <span className="text-text-max/40 mr-1 opacity-50 text-2xl font-sans font-light">$</span>}
                    {card.value}
                  </p>
                  
                  {/* Tooltip for arrow? Handled simply by arrow and value */}
                  <span className={`text-xs font-mono font-bold flex items-center gap-1 group-hover/card:scale-110 transition-transform origin-right
                    ${card.trend === "up" ? (card.isRisk ? 'text-red-400' : 'text-tertiary') : 'text-text-max/50'}
                  `}>
                    {card.trend === "up" ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                    {card.trendValue}
                  </span>
                </div>
              </CardContent>
              
              <div className={`absolute inset-x-3 inset-y-3 rounded-sm bg-black pointer-events-none transition-opacity -z-10 ${isActive ? 'opacity-40' : 'opacity-0'}`} />
            </Card>
          )
        })}
      </div>

      {/* Config Dialog Overlay */}
      {isDialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-void/80 backdrop-blur-sm" onClick={() => setIsDialogOpen(false)} />
          <div className="relative bg-surface-base border border-ghost shadow-2xl rounded-sm w-full max-w-2xl max-h-[85vh] flex flex-col animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-ghost-b flex justify-between items-center">
              <div>
                <h3 className="font-display text-lg">全部数据列表</h3>
                <p className="text-xs text-text-max/50 font-mono mt-1">Select up to 4 metrics for your monitoring grid ({tempSelected.length}/4)</p>
              </div>
              <button onClick={() => setIsDialogOpen(false)} className="text-text-max/50 hover:text-text-max">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto min-h-[300px]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                {METRIC_CATEGORIES.map((category) => (
                  <div key={category.name}>
                    <h4 className="font-display text-[0.6875rem] uppercase tracking-[0.1em] text-text-max/40 mb-3 flex items-center gap-2">
                      <div className="w-1 h-3 bg-primary/30 rounded-sm"></div>
                      {category.name}
                    </h4>
                    <div className="space-y-2">
                      {category.metrics.map(m => {
                        const isChecked = tempSelected.includes(m.id);
                        const disabled = !isChecked && tempSelected.length >= 4;
                        return (
                          <label 
                            key={m.id}
                            onClick={(e) => { e.preventDefault(); toggleSelection(m.id); }}
                            className={`flex items-center gap-3 p-2 rounded-sm cursor-pointer transition-colors
                              ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-surface-high'}
                              ${isChecked ? 'bg-surface-elevated/50' : ''}
                            `}
                          >
                            <div className={`w-4 h-4 rounded-sm border flex items-center justify-center transition-colors
                              ${isChecked ? 'bg-primary border-primary text-void' : 'border-ghost-b bg-void'}
                            `}>
                              {isChecked && <Check className="w-3 h-3" />}
                            </div>
                            <span className={`text-sm ${isChecked ? 'text-text-max font-medium' : 'text-text-max/70'}`}>{m.title}</span>
                            <span className="ml-auto text-xs font-mono text-text-max/30">{m.id}</span>
                          </label>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="p-4 border-t border-ghost-b bg-surface flex justify-end gap-3">
              <button 
                onClick={() => setIsDialogOpen(false)}
                className="px-4 py-2 text-sm text-text-max/70 hover:text-text-max font-mono"
              >
                Cancel
              </button>
              <button 
                onClick={handleSave}
                disabled={tempSelected.length === 0}
                className="px-6 py-2 bg-text-max text-void hover:bg-white text-sm font-medium rounded-sm disabled:opacity-50 transition-colors"
              >
                Save configuration
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
