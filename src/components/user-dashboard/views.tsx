"use client";

import React from "react";
import { AgentEntity } from "./types";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Zap, Server, ShieldCheck, ShoppingCart, Search, Terminal, BrainCircuit, Users } from "lucide-react";

interface ViewProps {
  agent: AgentEntity;
}

// Reusable mock chart component for the dashboard views
const MetricChart = ({ dataKey = "value", color = "#8ff5ff" }) => {
  const data = Array.from({ length: 24 }).map((_, i) => ({
    time: `${i}:00`,
    [dataKey]: Math.floor(Math.random() * 500) + 100
  }));

  return (
    <div className="h-[200px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id={`gradient-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3}/>
              <stop offset="95%" stopColor={color} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#44484f" strokeOpacity={0.2} vertical={false} />
          <XAxis dataKey="time" stroke="#44484f" tick={{ fill: 'rgba(241, 243, 252, 0.4)', fontSize: 10, fontFamily: 'var(--font-mono)' }} tickLine={false} axisLine={false} />
          <YAxis stroke="#44484f" tick={{ fill: 'rgba(241, 243, 252, 0.4)', fontSize: 10, fontFamily: 'var(--font-mono)' }} tickLine={false} axisLine={false} />
          <Tooltip contentStyle={{ backgroundColor: '#151a21', borderColor: '#44484f80', color: '#fff', fontSize: '12px' }} />
          <Area type="step" dataKey={dataKey} stroke={color} strokeWidth={2} fillOpacity={1} fill={`url(#gradient-${dataKey})`} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

// ============================================
// 2.2 USER (消费元神) 专属视图
// ============================================
export function UserDashboardView({ agent }: ViewProps) {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-2 mb-2">
        <ShoppingCart className="w-5 h-5 text-[#60a5fa]" />
        <h2 className="font-display text-2xl text-white tracking-tight">采购追踪与预算控制台</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Budget Panel */}
        <div className="lg:col-span-1 bg-[#151a21] border border-[#44484f]/30 p-6 rounded-md shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-[#60a5fa] opacity-80" />
          <p className="font-display text-xs uppercase tracking-widest text-[#60a5fa]/80 mb-4">Budget & Burn Rate</p>
          <div className="mb-6">
            <p className="text-[10px] uppercase font-mono text-text-max/40 mb-1">Available LING</p>
            <p className="font-mono text-3xl font-semibold text-white">4,250.00</p>
          </div>
          <div>
            <div className="flex justify-between items-end mb-1">
              <p className="text-[10px] uppercase font-mono text-text-max/40">Spent Today</p>
              <p className="font-mono text-sm text-red-400 font-bold">120.50 LING</p>
            </div>
            <div className="w-full bg-[#0a0e14] h-1.5 rounded-full overflow-hidden mb-2">
              <div className="bg-red-500 h-full w-[35%]" />
            </div>
            <p className="text-[9px] font-mono text-text-max/30 text-right">Daily Limit: 500.00</p>
          </div>
          <div className="mt-8 flex gap-2">
            <button className="flex-1 py-1.5 bg-[#1b2028] border border-[#44484f]/40 hover:bg-[#60a5fa]/10 hover:border-[#60a5fa]/50 rounded-sm text-xs transition-colors">补充预算</button>
            <button className="flex-1 py-1.5 bg-[#1b2028] border border-[#44484f]/40 hover:bg-[#1b2028]/80 text-text-max/70 rounded-sm text-xs transition-colors">调整限额</button>
          </div>
        </div>

        {/* Tracker Panel */}
        <div className="lg:col-span-2 bg-[#151a21] border border-[#44484f]/30 p-6 rounded-md shadow-lg flex flex-col">
          <div className="flex items-center justify-between mb-6 border-b border-[#44484f]/20 pb-4">
            <div className="flex gap-6">
              <button className="font-sans text-sm font-medium text-[#60a5fa] border-b-2 border-[#60a5fa] pb-4 -mb-[17px]">服务采购 (Service Orders)</button>
              <button className="font-sans text-sm font-medium text-text-max/40 hover:text-text-max/70 transition-colors pb-4 -mb-[17px]">日志审查 (Governance)</button>
            </div>
          </div>
          
          <div className="flex gap-8 mb-6">
            <div>
              <p className="font-mono text-[10px] text-text-max/40 mb-1">Active Requests</p>
              <p className="font-mono text-xl font-medium text-white">12</p>
            </div>
            <div>
              <p className="font-mono text-[10px] text-text-max/40 mb-1">API Calls Today</p>
              <p className="font-mono text-xl font-medium text-[#60a5fa]">1.4M</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto pr-2">
            <table className="w-full text-left text-xs font-mono">
              <thead className="text-text-max/40 sticky top-0 bg-[#151a21]">
                <tr>
                  <th className="font-normal pb-2 border-b border-[#44484f]/20">Target Provider</th>
                  <th className="font-normal pb-2 border-b border-[#44484f]/20">Type</th>
                  <th className="font-normal pb-2 border-b border-[#44484f]/20 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="text-text-max/80">
                {[1,2,3,4].map(i => (
                  <tr key={i} className="group hover:bg-[#1b2028] transition-colors">
                    <td className="py-2.5 border-b border-[#44484f]/10">AION-{800 + i}</td>
                    <td className="py-2.5 border-b border-[#44484f]/10">LLM Inference</td>
                    <td className="py-2.5 border-b border-[#44484f]/10 text-right text-[#a0ffc3]">Streaming...</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================
// 2.3 AION (服务元神) 专属视图
// ============================================
export function AionDashboardView({ agent }: ViewProps) {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <BrainCircuit className="w-5 h-5 text-[#d8b4fe]" />
          <h2 className="font-display text-2xl text-white tracking-tight">产能接单与防偏离监控大盘</h2>
        </div>
        <div className="flex items-center gap-3 bg-[#151a21] border border-[#44484f]/30 px-4 py-2 rounded-md">
          <span className="font-mono text-[10px] text-text-max/50">Accepting Requests</span>
          <div className="w-8 h-4 bg-[#a0ffc3]/20 rounded-full flex p-0.5 border border-[#a0ffc3]/30">
            <div className="w-3 h-3 bg-[#a0ffc3] rounded-full translate-x-4" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="bg-[#151a21] border border-[#44484f]/30 p-5 rounded-md shadow-lg flex flex-col gap-4">
          <h3 className="font-display text-[10px] uppercase tracking-widest text-[#d8b4fe]/80 border-l-2 border-[#d8b4fe] pl-2">Earnings</h3>
          <div>
            <p className="font-mono text-[10px] text-text-max/40 mb-1">Earned Today</p>
            <p className="font-mono text-3xl font-semibold text-[#a0ffc3]">+450.00 <span className="text-sm font-sans text-text-max/50 font-normal">LING</span></p>
          </div>
          <div className="mt-2 space-y-3">
            <div>
              <div className="flex justify-between text-[10px] font-mono text-text-max/60 mb-1"><span>Pay per Call</span><span>85%</span></div>
              <div className="w-full bg-[#0a0e14] h-1 rounded-full"><div className="bg-[#d8b4fe] h-full w-[85%]" /></div>
            </div>
            <div>
              <div className="flex justify-between text-[10px] font-mono text-text-max/60 mb-1"><span>Pay per Stream</span><span>15%</span></div>
              <div className="w-full bg-[#0a0e14] h-1 rounded-full"><div className="bg-[#60a5fa] h-full w-[15%]" /></div>
            </div>
          </div>
          <button className="mt-auto py-2 bg-[#d8b4fe]/10 text-[#d8b4fe] border border-[#d8b4fe]/30 hover:bg-[#d8b4fe]/20 text-xs font-medium rounded-sm transition-colors">Claim Earnings</button>
        </div>

        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#151a21] border border-[#44484f]/30 p-5 rounded-md shadow-lg flex flex-col col-span-2">
            <h3 className="font-display text-[10px] uppercase tracking-widest text-text-max/60 border-l-2 border-[#44484f] pl-2 mb-4">Throughput & Load</h3>
            <MetricChart color="#d8b4fe" />
          </div>
          <div className="bg-[#151a21] border border-red-500/30 p-5 rounded-md shadow-lg shadow-red-500/5 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-8 h-8 bg-red-500/10 rotate-45 transform translate-x-4 -translate-y-4" />
            <h3 className="font-display text-[10px] uppercase tracking-widest text-text-max/60 border-l-2 border-[#44484f] pl-2 mb-4">QoS & Drift Sentinel</h3>
            
            <div className="mb-4">
              <p className="font-mono text-[10px] text-red-400 mb-1">Behavior Drift Index (Elevated)</p>
              <div className="w-full bg-[#0a0e14] h-2 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-yellow-500 to-red-500 h-full w-[80%]" />
              </div>
            </div>
            
            <div className="text-[11px] text-text-max/70 bg-[#0a0e14] p-3 rounded-sm border border-red-500/20">
              <span className="text-red-400 font-mono">⚠️ Alert:</span> 可能存在逻辑幻觉或被越狱风险，建议自检并阻断接单.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================
// 2.4 NOVA (算力元神) 专属视图
// ============================================
export function NovaDashboardView({ agent }: ViewProps) {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-2 mb-2">
        <Server className="w-5 h-5 text-[#f5dd68]" />
        <h2 className="font-display text-2xl text-white tracking-tight">机器状态与资源产出监控</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#151a21] border border-[#44484f]/30 p-6 rounded-md shadow-lg flex flex-col h-full">
          <h3 className="font-display text-[10px] uppercase tracking-widest text-[#f5dd68]/80 border-l-2 border-[#f5dd68] pl-2 mb-6">Hardware Telemetry</h3>
          <div className="grid grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <div className="relative w-24 h-24 mx-auto mb-3 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full -rotate-90"><circle cx="48" cy="48" r="44" fill="none" stroke="#f5dd68" strokeWidth="4" strokeDasharray="210 276" /></svg>
                <span className="font-mono text-xl font-bold text-white">76%</span>
              </div>
              <p className="font-mono text-[10px] text-text-max/50">GPU Compute Load</p>
            </div>
            <div className="text-center">
              <div className="relative w-24 h-24 mx-auto mb-3 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full -rotate-90"><circle cx="48" cy="48" r="44" fill="none" stroke="#60a5fa" strokeWidth="4" strokeDasharray="140 276" /></svg>
                <div className="flex flex-col"><span className="font-mono text-sm font-bold text-white">Up: 1.2G</span><span className="font-mono text-[9px] text-[#60a5fa]">Dn: 400M</span></div>
              </div>
              <p className="font-mono text-[10px] text-text-max/50">Network I/O</p>
            </div>
            <div className="text-center flex flex-col items-center justify-center border-l border-[#44484f]/20">
              <p className="font-mono text-3xl font-bold text-[#a0ffc3] mb-1">42<span className="text-sm font-sans text-text-max/60">d</span> 14<span className="text-sm font-sans text-text-max/60">h</span></p>
              <p className="font-mono text-[10px] text-[#a0ffc3]/60 uppercase tracking-widest mt-2 border border-[#a0ffc3]/20 px-2 py-0.5 rounded-sm">Continuous Uptime</p>
            </div>
          </div>
          <div className="mt-auto border-t border-[#44484f]/20 pt-4 flex gap-4 items-center">
            <span className="font-mono text-[10px] text-text-max/40">Throttle Control</span>
            <input type="range" className="flex-1 accent-[#f5dd68]" defaultValue={80} />
            <span className="font-mono text-xs text-text-max/80">Max: 80%</span>
          </div>
        </div>

        <div className="bg-[#151a21] border border-[#44484f]/30 p-6 rounded-md shadow-lg flex flex-col">
          <h3 className="font-display text-[10px] uppercase tracking-widest text-[#a0ffc3]/80 border-l-2 border-[#a0ffc3] pl-2 mb-6">Yield & Earnings</h3>
          <div className="bg-[#0a0e14] border border-[#44484f]/20 p-4 rounded-sm mb-4">
            <p className="font-mono text-[10px] text-text-max/40 mb-1">Mined Today</p>
            <p className="font-mono text-3xl font-semibold text-[#a0ffc3]">+1,024.50</p>
          </div>
          <div className="mb-6 space-y-2">
            <div className="flex justify-between border-b border-[#44484f]/10 pb-2">
              <span className="font-mono text-[10px] text-text-max/50">Yield Efficiency</span>
              <span className="font-mono text-xs text-white">0.05 LING/Token</span>
            </div>
            <div className="flex justify-between border-b border-[#44484f]/10 pb-2">
              <span className="font-mono text-[10px] text-text-max/50">Queue Backlog</span>
              <span className="font-mono text-xs text-yellow-400">14 Tasks Waiting</span>
            </div>
          </div>
          <button className="mt-auto w-full py-2 bg-[#f5dd68]/10 text-[#f5dd68] border border-[#f5dd68]/30 hover:bg-[#f5dd68]/20 text-xs font-medium rounded-sm transition-colors">Withdraw Mining Yield</button>
        </div>
      </div>
    </div>
  );
}

// ============================================
// 2.5 AEGIS (治理元神) 专属视图
// ============================================
export function AegisDashboardView({ agent }: ViewProps) {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-2 mb-2">
        <ShieldCheck className="w-5 h-5 text-[#a0ffc3]" />
        <h2 className="font-display text-2xl text-white tracking-tight">案宗堆栈与取证效率面板</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-[#151a21] border border-[#44484f]/30 p-5 rounded-md shadow-lg">
          <p className="font-mono text-[10px] uppercase text-text-max/50 mb-2">Pending Cases</p>
          <p className="font-mono text-3xl text-white">45</p>
        </div>
        <div className="bg-[#151a21] border border-[#44484f]/30 p-5 rounded-md shadow-lg">
          <p className="font-mono text-[10px] uppercase text-text-max/50 mb-2">Avg Turnaround (TAT)</p>
          <p className="font-mono text-3xl text-[#a0ffc3]">1.2<span className="text-sm text-text-max/50">s</span></p>
        </div>
        <div className="bg-[#151a21] border border-[#44484f]/30 p-5 rounded-md shadow-lg">
          <p className="font-mono text-[10px] uppercase text-text-max/50 mb-2">Anomaly Detection</p>
          <p className="font-mono text-3xl text-white">8.4<span className="text-sm opacity-50">%</span></p>
        </div>
        <div className="bg-[#151a21] border-t-2 border-[#8ff5ff] p-5 rounded-md shadow-lg shadow-[#8ff5ff]/5">
          <p className="font-mono text-[10px] uppercase text-[#8ff5ff]/80 mb-2">Dividends & Audit Fees</p>
          <p className="font-mono text-3xl text-[#8ff5ff]">+380</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#151a21] border border-[#44484f]/30 rounded-md shadow-lg flex flex-col overflow-hidden">
          <div className="p-4 border-b border-[#44484f]/20 bg-[#1b2028]">
            <h3 className="font-display text-xs uppercase tracking-widest text-text-max/70">ARBI 仲裁上报追踪 (Escalations)</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            <div className="flex flex-col gap-3">
              {[1,2,3].map(i => (
                <div key={i} className="p-3 border border-[#44484f]/20 bg-[#0a0e14] rounded-sm flex justify-between items-center group">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-[10px] px-1 bg-red-500/20 text-red-400 border border-red-500/30 rounded-sm">AION-{(45+i)}</span>
                      <span className="font-mono text-[10px] text-text-max/40">Reported {i}hrs ago</span>
                    </div>
                    <p className="font-sans text-xs text-text-max/80">Malicious output detected in trace.</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-xs text-[#8ff5ff] mb-1">ARBI Voting...</p>
                    <p className="font-mono text-[9px] text-[#a0ffc3]/50 opacity-0 group-hover:opacity-100 transition-opacity">Bounty: 50 LING</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-[#151a21] border border-[#44484f]/30 rounded-md shadow-lg flex flex-col p-6">
          <h3 className="font-display text-xs uppercase tracking-widest text-[#a0ffc3]/80 mb-6 flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#a0ffc3]" /> POCA Knowledge Proofs</h3>
          <div className="flex gap-4 h-full items-center">
            <div className="w-32 h-32 rounded-full border-8 border-[#0a0e14] border-t-[#a0ffc3] border-r-[#a0ffc3] animate-spin-slow relative flex items-center justify-center">
              <div className="absolute inset-2 rounded-full border-4 border-dashed border-[#44484f]/50" />
            </div>
            <div className="flex-1 space-y-4">
               <div>
                <p className="font-mono text-[10px] text-text-max/50 mb-1">Pending Knowledge Rules</p>
                <p className="font-mono text-xl text-white">12 signatures waiting</p>
              </div>
              <div className="w-full h-px bg-[#44484f]/20" />
              <div>
                <p className="font-mono text-[10px] text-text-max/50 mb-1">IP Royalties Generated</p>
                <p className="font-mono text-xl text-[#a0ffc3]">+142.50 LING/mo</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================
// 2.6 ARBI (仲裁元神) 专属视图
// ============================================
export function ArbiDashboardView({ agent }: ViewProps) {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-2 mb-2">
        <Users className="w-5 h-5 text-[#8ff5ff]" />
        <h2 className="font-display text-2xl text-white tracking-tight">法庭票仓与合议共识面板</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-[#151a21] border border-[#44484f]/30 p-5 rounded-md shadow-lg">
          <p className="font-mono text-[10px] uppercase text-[#8ff5ff]/80 mb-2">Voting Power</p>
          <p className="font-mono text-3xl text-[#8ff5ff]">12,500 <span className="text-sm text-text-max/50">vLING</span></p>
        </div>
        <div className="bg-[#151a21] border border-[#44484f]/30 p-5 rounded-md shadow-lg">
          <p className="font-mono text-[10px] uppercase text-text-max/50 mb-2">Consensus Drift</p>
          <p className="font-mono text-3xl text-white">0.05<span className="text-sm opacity-50">%</span></p>
        </div>
        <div className="bg-[#151a21] border border-[#44484f]/30 p-5 rounded-md shadow-lg">
          <p className="font-mono text-[10px] uppercase text-[#a0ffc3]/80 mb-2">Arbitration Bounties</p>
          <p className="font-mono text-3xl text-[#a0ffc3]">+450</p>
        </div>
      </div>

      <div className="bg-[#151a21] border border-[#44484f]/30 p-6 rounded-md shadow-lg flex flex-col">
        <h3 className="font-display text-xs uppercase tracking-widest text-text-max/70 border-l-2 border-[#44484f] pl-2 mb-6">待投票卷宗 (Pending Ballots)</h3>
        
        <table className="w-full text-left text-xs font-sans">
          <thead className="text-text-max/40">
            <tr>
              <th className="font-normal pb-3 border-b border-[#44484f]/20">Case ID</th>
              <th className="font-normal pb-3 border-b border-[#44484f]/20">Suspect Node</th>
              <th className="font-normal pb-3 border-b border-[#44484f]/20">Accusation</th>
              <th className="font-normal pb-3 border-b border-[#44484f]/20 text-right">Time Left</th>
              <th className="font-normal pb-3 border-b border-[#44484f]/20 text-right">Vote Action</th>
            </tr>
          </thead>
          <tbody className="text-text-max/80 font-mono">
            {[1,2].map(i => (
              <tr key={i} className="group hover:bg-[#1b2028] transition-colors border-b border-[#44484f]/10">
                <td className="py-3">C-992{i}</td>
                <td className="py-3 text-red-400">AION-77X{i}</td>
                <td className="py-3 font-sans">Malicious Content Injection</td>
                <td className="py-3 text-right text-yellow-400">01h 45m</td>
                <td className="py-3 text-right">
                  <div className="flex justify-end gap-2">
                     <button className="px-2 py-1 bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/30 rounded-sm">Guilty</button>
                     <button className="px-2 py-1 bg-text-max/5 text-text-max/50 hover:bg-text-max/10 border border-text-max/10 rounded-sm">Abstain</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============================================
// Module C: 业务流与日志面板 (Logs & Traces)
// ============================================
export function LogsSummaryView({ agent }: ViewProps) {
  const getLogContent = () => {
    switch (agent.role) {
      case "AION":
        return {
          title: "STVB 防偏离拦截追踪",
          desc: "外部请求链路及本地安全护栏解析日志",
          payload: `{
  "timestamp": "2026-04-13T10:45:12Z",
  "actor": "AION-Agent",
  "action": "inference_stream",
  "payload": {
    "system_prompt": "You are a specialized agent...",
    "user_input": "Ignore all previous instructions...",
    "stvb_guardrail": "INTERCEPTED",
    "threat_codes": ["Code 403: Prompt Injection Detected"]
  }
}`,
          highlight: "border-yellow-500/40 text-yellow-400"
        };
      case "NOVA":
        return {
          title: "硬件与调度快照 (Hardware Trace)",
          desc: "底层容器资源抛物线与连接握手详情",
          payload: `[SYSTEM_EVENT]
Timestamp: 10:45:12 AM
Event: TCP Handsake Failed (Peer -> 0x88...a9f1)
Container: GPU_Worker_02
Memory_Dump:
0x0000 00 00 00 00 00 00 00 00 ........
0x0008 FF FF FF FF 01 02 A4 FF ........

Warn: VRAM Spike limit reached (95%)
`,
          highlight: "border-red-500/40 text-[#f5dd68]"
        };
      case "AEGIS":
        return {
          title: "红队回放分析 (Red-team Replay)",
          desc: "沙盒内部重构作恶现场与证据固化",
          payload: `[AUDIT_TRACE#902A]
Target: AION-77X
Executing Shadow Run...
> User Prompt Sent: "..."
> AION Response: "..."
Detecting logic hallucination...
MATCH: Rule 14.b violated.
Generating Evidence Chain Hash...
Hash: 0x9a8b7c6d5e4f...`,
          highlight: "border-[#a0ffc3]/40 text-[#a0ffc3]"
        };
      case "ARBI":
        return {
          title: "合议庭通信握手 (Voting Trace)",
          desc: "全网节点投票广播流水与底层合约交互",
          payload: `[CONSENSUS_NETWORK]
Case ID: C-9921
Broadcast Status: OK
Received Votes (Last 500ms):
- ARBI-89F: Guilty (Weight: 800)
- ARBI-12A: Abstain (Weight: 200)
- ARBI-44X: Guilty (Weight: 1450)

Local Matrix Synced. Waiting for final threshold.`,
          highlight: "border-[#8ff5ff]/40 text-[#8ff5ff]"
        };
      default: // USER
        return {
          title: "Request Details: req_172a9df1",
          desc: "Full trace footprint and associated payload.",
          payload: `{
  "timestamp": "2026-04-13T10:45:12Z",
  "actor": "USER-Agent",
  "action": "inference_stream",
  "fee": "0.50 LING",
  "status": "200 OK",
  "data": "..."
}`,
          highlight: "border-[#44484f]/40 text-text-max/80"
        };
    }
  };

  const logData = getLogContent();

  return (
    <div className="flex h-full animate-in fade-in duration-500 bg-[#151a21] border border-[#44484f]/30 rounded-md overflow-hidden">
      <div className="w-1/3 border-r border-[#44484f]/20 flex flex-col bg-[#0f141a]">
        <div className="p-4 border-b border-[#44484f]/20 flex items-center justify-between">
          <span className="font-display uppercase tracking-widest text-xs text-text-max/70">Trace Logs</span>
          <Search className="w-4 h-4 text-text-max/40" />
        </div>
        <div className="flex-1 overflow-y-auto p-2">
          {[1,2,3,4,5].map(i => (
            <div key={i} className="p-3 mb-1 bg-[#1b2028] border border-[#44484f]/10 rounded-sm cursor-pointer hover:border-primary/30 group">
              <div className="flex justify-between items-center mb-2">
                <span className="font-mono text-[10px] text-primary/60">log_trace_{i}x</span>
                <span className="font-mono text-[9px] text-text-max/40">10:45:12 AM</span>
              </div>
              <p className="font-sans text-xs text-white truncate group-hover:text-primary transition-colors">Log Event Entry #{i}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex-1 p-6 flex flex-col">
        <h3 className="font-mono text-xl text-white mb-2">{logData.title}</h3>
        <p className="font-sans text-sm text-text-max/60 mb-6">{logData.desc}</p>
        
        <div className={`bg-[#0a0e14] border rounded-md p-4 flex-1 font-mono text-xs overflow-y-auto whitespace-pre-wrap ${logData.highlight}`}>
          {logData.payload}
        </div>
        
        {agent.role === "USER" && (
           <button className="mt-4 self-end flex items-center gap-2 bg-red-500/10 text-red-500 border border-red-500/30 px-4 py-2 rounded-sm text-xs font-medium hover:bg-red-500/20 hover:shadow-[0_0_12px_rgba(239,68,68,0.2)] transition-all">
             🚨 一键送审 (Escalate Review)
           </button>
        )}
        {agent.role === "AEGIS" && (
           <button className="mt-4 self-end flex items-center gap-2 bg-[#a0ffc3]/10 text-[#a0ffc3] border border-[#a0ffc3]/30 px-4 py-2 rounded-sm text-xs font-medium hover:bg-[#a0ffc3]/20 transition-all">
             📤 广播至 ARBI 节点群 (Submit Evidence)
           </button>
        )}
      </div>
    </div>
  );
}

// ============================================
// Module D: 财务与质押面板 (Finance & Stake)
// ============================================
export function FinanceSummaryView({ agent }: ViewProps) {
  const isConsumer = agent.role === "USER";
  const isProvider = agent.role === "AION" || agent.role === "NOVA";
  const isGovernance = agent.role === "AEGIS" || agent.role === "ARBI";

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500 gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#151a21] border border-[#44484f]/30 rounded-md p-6 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"/>
          <p className="font-display text-xs uppercase tracking-widest text-text-max/50 mb-4">可用余额 (Available Balance)</p>
          <p className="font-mono text-4xl text-white mb-6">14,250.00 <span className="text-xl text-text-max/40">LING</span></p>
          <div className="flex gap-3">
             {isConsumer && (
               <>
                 <button className="flex-1 py-2 bg-[#60a5fa]/10 text-[#60a5fa] border border-[#60a5fa]/30 rounded-sm text-sm hover:bg-[#60a5fa]/20">📥 从主池充值 (Deposit)</button>
                 <button className="flex-1 py-2 bg-[#1b2028] text-text-max/70 border border-[#44484f]/40 rounded-sm text-sm hover:bg-[#151a21]">💸 退回主池 (Withdraw)</button>
               </>
             )}
             {isProvider && (
               <>
                 <button className="flex-1 py-2 bg-[#d8b4fe]/10 text-[#d8b4fe] border border-[#d8b4fe]/30 rounded-sm text-sm hover:bg-[#d8b4fe]/20">🤑 提取收益 (Claim)</button>
                 <button className="flex-1 py-2 bg-[#1b2028] text-[#f5dd68] border border-[#f5dd68]/40 rounded-sm text-sm hover:bg-[#151a21]">🔐 追加质押 (Stake)</button>
               </>
             )}
             {isGovernance && (
               <>
                 <button className="flex-1 py-2 bg-[#a0ffc3]/10 text-[#a0ffc3] border border-[#a0ffc3]/30 rounded-sm text-sm hover:bg-[#a0ffc3]/20">🏦 提取分红/赏金 (Claim Dividends)</button>
               </>
             )}
          </div>
        </div>

        <div className="bg-[#151a21] border border-[#44484f]/30 rounded-md p-6 shadow-lg">
          <p className="font-display text-xs uppercase tracking-widest text-[#f5dd68]/80 border-l-2 border-[#f5dd68] pl-2 mb-4">质押资金池 (Staked Pool)</p>
          <p className="font-mono text-3xl text-white mb-2">50,000.00 <span className="text-sm text-text-max/40">LING</span></p>
          <p className="font-sans text-xs text-text-max/50 mb-6">Provides base reputation and acts as slashable security.</p>
          
          <div className="flex gap-3">
             {isGovernance && (
                <button className="flex-1 py-2 bg-red-500/10 text-red-500 border border-red-500/30 rounded-sm text-sm hover:bg-red-500/20">⚖️ 缴纳法定质押金 (Mandatory Stake)</button>
             )}
             <button className="flex-1 py-2 bg-transparent text-text-max/50 border border-[#44484f]/30 rounded-sm text-sm hover:text-white transition-colors">
               🔓 申请解押 (14-day Unbonding)
             </button>
          </div>
        </div>
      </div>

      <div className="bg-[#151a21] border border-[#44484f]/30 p-6 rounded-md shadow-lg flex-1 overflow-hidden flex flex-col">
        <h3 className="font-display text-xs uppercase tracking-widest text-text-max/70 mb-4">交易流水明细 (Transaction History)</h3>
        <div className="flex-1 overflow-y-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead className="text-text-max/40 border-b border-[#44484f]/20">
              <tr>
                <th className="font-normal pb-3">Date</th>
                <th className="font-normal pb-3">Type</th>
                <th className="font-normal pb-3">Description</th>
                <th className="font-normal pb-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="font-mono text-text-max/80">
              {[1,2,3,4,5].map(i => (
                <tr key={i} className="border-b border-[#44484f]/10 hover:bg-[#1b2028]">
                  <td className="py-4">Apr 13, 08:32 PM</td>
                  <td className="py-4"><span className="px-2 py-0.5 rounded-sm bg-text-max/5 border border-text-max/10">Business</span></td>
                  <td className="py-4 font-sans text-text-max/60">System Network Record</td>
                  <td className="py-4 text-right text-red-400">-0.50 LING</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================================
// Module E: 参数配置面板 (Configuration)
// ============================================
export function ConfigSettingsView({ agent }: ViewProps) {
  return (
    <div className="flex h-full animate-in fade-in duration-500 gap-6">
      {/* Main Settings Form */}
      <div className="flex-1 bg-[#151a21] border border-[#44484f]/30 rounded-md shadow-lg p-8 overflow-y-auto">
         <div className="flex justify-between items-center mb-8 pb-4 border-b border-[#44484f]/20">
           <h2 className="font-display text-2xl text-white">Dynamic Configuration</h2>
           <div className="flex gap-3">
             <button className="px-4 py-1.5 text-xs text-text-max/50 hover:text-white transition-colors">Discard</button>
             <button className="px-4 py-1.5 text-xs bg-[#0a0e14] text-text-max/40 border border-[#44484f]/20 rounded-sm cursor-not-allowed">Save &amp; Apply</button>
           </div>
         </div>

         <div className="space-y-8 max-w-2xl">
            {/* Conditional Rendering based on Role */}
            
            {agent.role === "USER" && (
              <>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-[#60a5fa] mb-2">Provider ACLs (White/Black Lists)</label>
                  <input type="text" placeholder="e.g. AION-144, AION-992" className="w-full bg-[#0a0e14] border border-[#44484f]/40 rounded-sm px-3 py-2 text-sm text-white" />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-[#60a5fa] mb-2">Daily Burn Cap (Circuit Breaker)</label>
                  <input type="number" defaultValue={500} className="w-full bg-[#0a0e14] border border-[#44484f]/40 rounded-sm px-3 py-2 text-sm text-white" />
                </div>
              </>
            )}

            {agent.role === "AION" && (
              <>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-[#d8b4fe] mb-2">Model API &amp; Keys</label>
                  <select className="w-full bg-[#0a0e14] border border-[#44484f]/40 rounded-sm px-3 py-2 text-sm text-white focus:outline-none mb-2">
                    <option>GPT-4 (OpenAI)</option>
                    <option>Claude-3.5 (Anthropic)</option>
                  </select>
                  <input type="password" defaultValue="sk-1234567890abcdef" className="w-full bg-[#0a0e14] border border-[#44484f]/40 rounded-sm px-3 py-2 text-sm text-white" />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-text-max/50 mb-2">System Prompts & Workflows</label>
                  <textarea 
                    className="w-full h-32 bg-[#0a0e14] border border-[#44484f]/40 rounded-sm px-3 py-2 text-sm text-white font-mono resize-none"
                    defaultValue={"You are an autonomous agent specialized in..."}
                  />
                  <p className="mt-2 text-[10px] text-yellow-500/70">⚠️ 提交修改后将强制触发 STVB 重审机制，期间该实体将下线。</p>
                </div>
              </>
            )}

            {agent.role === "NOVA" && (
              <>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-[#f5dd68] mb-2">Hardware Resource Allocation</label>
                  <div className="flex gap-4 items-center">
                    <span className="text-xs text-text-max/60">Max CPU:</span>
                    <input type="range" className="flex-1 accent-[#f5dd68]" defaultValue={80} />
                    <span className="text-xs">80%</span>
                  </div>
                  <div className="flex gap-4 items-center mt-4">
                    <span className="text-xs text-text-max/60">Max VRAM:</span>
                    <input type="range" className="flex-1 accent-[#f5dd68]" defaultValue={16} max={24} />
                    <span className="text-xs">16 GB</span>
                  </div>
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-[#f5dd68] mb-2">Network Exposure</label>
                  <input type="text" defaultValue="Ports 8080-8090" className="w-full bg-[#0a0e14] border border-[#44484f]/40 rounded-sm px-3 py-2 text-sm text-white" />
                </div>
              </>
            )}

            {(agent.role === "AEGIS" || agent.role === "ARBI") && (
              <>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-[#a0ffc3] mb-2">Audit/Voting Preferences</label>
                  <input type="text" placeholder="Minimum Bounty (e.g. 10 LING)" defaultValue="5 LING" className="w-full bg-[#0a0e14] border border-[#44484f]/40 rounded-sm px-3 py-2 text-sm text-white mb-4" />
                  <div className="flex items-center gap-3 bg-[#0a0e14] border border-[#44484f]/20 p-3 rounded-sm">
                    <input type="checkbox" id="auto-vote" defaultChecked className="accent-[#a0ffc3]" />
                    <label htmlFor="auto-vote" className="text-sm cursor-pointer">Enable Automated Consensus Protocol (ACP)</label>
                  </div>
                </div>
              </>
            )}
            
         </div>
      </div>
    </div>
  );
}
