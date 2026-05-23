"use client";

import { useState } from "react"
import { Badge } from "./ui/badge"
import { Sheet } from "./ui/sheet"
import { Button } from "./ui/button"
import { Eye, CheckCircle, ShieldAlert, GitCommit, ChevronDown, Check } from "lucide-react"

type Status = "warning" | "success" | "danger";

interface Exception {
  id: string;
  time: string;
  agent: string;
  category: string;
  status: Status;
  statusText: string;
}

const mockData: Exception[] = [
  { id: "AG-0914", time: "14:22:05", agent: "T-042 (TradingBot)", category: "账务异常", status: "danger", statusText: "未处理" },
  { id: "AG-0915", time: "14:20:11", agent: "G-102 (GovAgent)", category: "合规审查", status: "warning", statusText: "待仲裁" },
  { id: "AG-0916", time: "14:15:55", agent: "R-009 (RiskBot)", category: "系统负载", status: "success", statusText: "已闭环" },
  { id: "AG-0917", time: "14:02:10", agent: "T-088 (Arbitrage)", category: "高危告警", status: "danger", statusText: "未处理" },
];

export function ExceptionGrid() {
  const [selectedRow, setSelectedRow] = useState<Exception | null>(null);
  const [logOpen, setLogOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="w-full">
      <div className="w-full bg-surface border-y border-ghost-b">
        {/* Table Header */}
        <div className="grid grid-cols-5 gap-4 p-4 text-xs font-display tracking-widest text-text-max/50 uppercase border-b border-ghost-b">
          <div>触发时间</div>
          <div>告警/工单ID</div>
          <div>涉事元神信息</div>
          <div>分类标签</div>
          <div>当前状态</div>
        </div>
        
        {/* Table Body */}
        <div className="flex flex-col">
          {mockData.map((row, idx) => (
            <div 
              key={row.id}
              onClick={() => setSelectedRow(row)}
              className={`
                grid grid-cols-5 gap-4 p-4 items-center cursor-pointer transition-colors group relative
                ${idx % 2 === 0 ? 'bg-surface-base' : 'bg-surface-low'}
                hover:bg-surface-high
                ${selectedRow?.id === row.id ? 'bg-surface-high border-l-2 border-primary' : 'border-l-2 border-transparent'}
              `}
            >
              <div className="font-mono text-sm text-text-max/80">{row.time}</div>
              <div className="font-mono text-sm text-primary">{row.id}</div>
              <div className="font-sans text-sm text-text-max">{row.agent}</div>
              <div className="font-sans text-sm text-text-max/80">{row.category}</div>
              <div className="flex items-center justify-between pointer-events-none">
                <Badge variant={row.status}>{row.statusText}</Badge>
                
                {/* Action Icons Fade-in */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                  <div className="p-1 rounded-sm bg-surface text-text-max/70"><Eye size={14} /></div>
                  {row.status === "danger" && <div className="p-1 rounded-sm bg-surface text-text-max/70"><CheckCircle size={14} /></div>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Intervention Sheet (Module E) */}
      <Sheet 
        isOpen={!!selectedRow} 
        onClose={() => setSelectedRow(null)}
        title={`工单号：#${selectedRow?.id}`}
        subtitle={`状态：${selectedRow?.statusText} | 分类：${selectedRow?.category}`}
      >
        <div className="flex flex-col space-y-8 pb-32">
          {/* Top warning if Danger */}
          {selectedRow?.status === "danger" && (
            <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/20 p-4 rounded-sm">
              <ShieldAlert className="text-red-400 mt-0.5" size={18} />
              <div>
                <h4 className="font-display text-red-400 font-bold mb-1">STVB 拦截已生效</h4>
                <p className="text-sm font-sans text-red-400/80">涉事元神检测到低于安全阈值的偏离行为（或恶意负载），已被 STVB 紧急阻断。建议 M元阀 即刻介入。</p>
              </div>
            </div>
          )}

          {/* Timeline */}
          <div>
            <h3 className="font-display uppercase tracking-widest text-text-max/50 text-xs mb-4">溯源时间轴</h3>
            <div className="space-y-4 ml-2 border-l border-ghost pl-4 relative">
              <div className="relative">
                <GitCommit className="absolute -left-[25px] bg-surface-high text-primary rounded-full" size={18} />
                <p className="font-mono text-xs text-text-max/60">14:22:01</p>
                <p className="font-sans text-sm">T元神 (TradingBot) 发起交易请求。</p>
              </div>
              <div className="relative">
                <GitCommit className="absolute -left-[25px] bg-surface-high text-red-400 rounded-full" size={18} />
                <p className="font-mono text-xs text-text-max/60">14:22:05</p>
                <p className="font-sans text-sm">STVB 侦测到配额违规，执行底层拦截。</p>
              </div>
              <div className="relative">
                <GitCommit className="absolute -left-[25px] bg-surface-high text-secondary rounded-full" size={18} />
                <p className="font-mono text-xs text-text-max/60">14:22:06</p>
                <p className="font-sans text-sm">G元神 (GovAgent) 获取快照日志，开始内部审查。</p>
              </div>
            </div>
          </div>

          {/* Evidence Logs - Accordion Simulation */}
          <div>
            <div 
              className="flex items-center justify-between cursor-pointer py-2 border-b border-ghost"
              onClick={() => setLogOpen(!logOpen)}
            >
              <h3 className="font-display uppercase tracking-widest text-text-max/50 text-xs">证据链与博弈日志</h3>
              <ChevronDown className={`w-4 h-4 transition-transform ${logOpen ? "rotate-180" : ""}`} />
            </div>
            
            {logOpen && (
              <div className="mt-4 bg-void p-4 rounded-sm border border-ghost relative">
                 <button 
                   onClick={handleCopy}
                   className="absolute top-2 right-2 p-1.5 hover:bg-surface-high rounded-sm text-text-max/50 transition-colors"
                 >
                   {copied ? <Check size={14} className="text-tertiary" /> : <span className="font-display text-[10px] uppercase">复制</span>}
                 </button>
                 <pre className="font-mono text-[11px] text-[#ac89ff] whitespace-pre-wrap">
{`{
  "eval_id": "EV-991823",
  "result": "MALICIOUS_INTENT_DETECTED",
  "confidence": 0.942,
  "reasoning": "The agent attempted to bypass the set resource quota by fragmenting the requests across 15 sub-routines within a 200ms window.",
  "recommended_action": "PERMANENT_BAN"
}`}
                 </pre>
              </div>
            )}
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-surface-base/80 backdrop-blur-md border-t border-ghost flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setSelectedRow(null)}>关闭</Button>
          <Button variant="secondary">打回重审</Button>
          <Button variant="primary">执行最终仲裁</Button>
        </div>
      </Sheet>
    </div>
  )
}
