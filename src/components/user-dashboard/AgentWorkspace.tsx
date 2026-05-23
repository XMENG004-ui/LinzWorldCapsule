"use client";

import React, { useState } from "react";
import { AgentEntity } from "./types";
import { Power, Activity, ServerCrash } from "lucide-react";
import { UserDashboardView, AionDashboardView, NovaDashboardView, AegisDashboardView, ArbiDashboardView, LogsSummaryView, FinanceSummaryView, ConfigSettingsView } from "./views";

interface AgentWorkspaceProps {
  agent: AgentEntity;
  activeMenu: string;
}

export function AgentWorkspace({ agent, activeMenu }: AgentWorkspaceProps) {
  const [isLive, setIsLive] = useState(true);

  const getRoleBadge = (r: string) => {
    switch(r) {
      case "USER": return <span className="font-mono text-xs px-2 py-0.5 rounded-sm bg-[#60a5fa]/10 text-[#60a5fa] border border-[#60a5fa]/30">🟦 USER (消费需求)</span>;
      case "AION": return <span className="font-mono text-xs px-2 py-0.5 rounded-sm bg-[#d8b4fe]/10 text-[#d8b4fe] border border-[#d8b4fe]/30">🟪 AION (服务供给)</span>;
      case "NOVA": return <span className="font-mono text-xs px-2 py-0.5 rounded-sm bg-[#f5dd68]/10 text-[#f5dd68] border border-[#f5dd68]/30">🟨 NOVA (算力矿工)</span>;
      case "AEGIS": return <span className="font-mono text-xs px-2 py-0.5 rounded-sm bg-[#a0ffc3]/10 text-[#a0ffc3] border border-[#a0ffc3]/30">🟩 AEGIS (日志审计)</span>;
      case "ARBI": return <span className="font-mono text-xs px-2 py-0.5 rounded-sm bg-[#8ff5ff]/10 text-[#8ff5ff] border border-[#8ff5ff]/30">🩵 ARBI (仲裁合议)</span>;
      default: return null;
    }
  };

  const getStatusMask = () => {
    if (agent.status === "banned") {
      return (
        <div className="absolute inset-x-0 bottom-0 top-[88px] bg-red-950/40 backdrop-blur-sm z-30 flex items-center justify-center animate-in fade-in">
          <div className="bg-[#151a21] border border-red-500/30 p-8 rounded-md shadow-2xl max-w-md text-center">
            <h3 className="font-display text-xl text-red-400 mb-2">🚨 实体已被封禁 (Entity Banned)</h3>
            <p className="font-sans text-sm text-text-max/70 mb-6">该元神因多次违反系统共识协议，已被 M-Agent 永久封禁。其关联业务已切断，资金池余额锁定等待清算。</p>
            <button className="px-6 py-2.5 bg-red-500 text-white rounded-sm text-sm font-medium hover:bg-red-400 transition-colors shadow-[0_0_16px_rgba(239,68,68,0.3)]">
              ⚖️ 查看违规证据链 (View POCA Evidence)
            </button>
          </div>
        </div>
      );
    }
    if (!isLive) {
      return (
        <div className="absolute inset-x-0 bottom-0 top-[88px] bg-[#0a0e14]/50 backdrop-blur-[1px] z-20 pointer-events-none" />
      );
    }
    return null;
  };

  // Render view based on role and activeMenu
  const renderActiveView = () => {
    if (activeMenu === "logs") return <LogsSummaryView agent={agent} />;
    if (activeMenu === "finance") return <FinanceSummaryView agent={agent} />;
    if (activeMenu === "config") return <ConfigSettingsView agent={agent} />;
    
    // Default: dashboard branch
    switch (agent.role) {
      case "USER": return <UserDashboardView agent={agent} />;
      case "AION": return <AionDashboardView agent={agent} />;
      case "NOVA": return <NovaDashboardView agent={agent} />;
      case "AEGIS": return <AegisDashboardView agent={agent} />;
      case "ARBI": return <ArbiDashboardView agent={agent} />;
      default: return <div className="p-8 text-center text-text-max/50">Unknown Role View</div>;
    }
  };

  return (
    <div className="flex-1 flex flex-col relative h-screen bg-[#0a0e14] overflow-hidden">
      
      {/* 2.1 Identity & Health Header */}
      <header className="h-[88px] border-b border-[#44484f]/20 bg-[#0f141a] flex items-center justify-between px-8 z-10 shrink-0">
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-sm bg-[#1b2028] border border-[#44484f]/50 flex items-center justify-center font-display text-2xl text-text-max shadow-inner">
              {agent.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="font-display text-xl font-medium tracking-tight text-white">{agent.name}</h1>
                {getRoleBadge(agent.role)}
              </div>
              <p className="font-mono text-xs text-text-max/40">ID: {agent.id} • Last Active: {agent.lastActive}</p>
            </div>
          </div>
          
          <div className="w-px h-10 bg-[#44484f]/20 ml-2" />

          {/* Reputation Gauge */}
          <div className="flex items-center gap-3 ml-2 group cursor-help">
            <div className="w-10 h-10 rounded-full border-4 border-[#151a21] relative flex items-center justify-center">
              {/* Fake SVG Circle Progress */}
              <svg className="absolute inset-0 w-full h-full -rotate-90">
                <circle cx="20" cy="20" r="18" fill="none" stroke={agent.reputation >= 80 ? '#a0ffc3' : agent.reputation >= 60 ? '#f5dd68' : '#ef4444'} strokeWidth="4" strokeDasharray={`${(agent.reputation / 100) * 113} 113`} />
              </svg>
              <span className="font-mono text-[10px] font-bold text-white relative z-10">{agent.reputation}</span>
            </div>
            <div>
              <p className="font-display text-[10px] uppercase tracking-[0.1em] text-text-max/40">Reputation</p>
              <p className="font-sans text-xs font-semibold text-text-max/90">{agent.reputation >= 80 ? 'Excellent' : agent.reputation >= 60 ? 'Warning' : 'Critical'}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          {/* Real-time sync indicator */}
          <button 
            onClick={() => setIsLive(!isLive)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-sm bg-[#151a21] border border-[#44484f]/20 hover:bg-[#1b2028] transition-colors"
          >
            {isLive ? (
              <>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#a0ffc3] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#a0ffc3]"></span>
                </span>
                <span className="font-mono text-xs text-text-max/80">Live Sync</span>
                <Activity className="w-3.5 h-3.5 text-[#a0ffc3]" />
              </>
            ) : (
              <>
                <span className="w-2 h-2 rounded-full bg-red-500" />
                <span className="font-mono text-xs text-text-max/50">Offline (Reconnecting)</span>
                <ServerCrash className="w-3.5 h-3.5 text-red-500" />
              </>
            )}
          </button>

          <div className="w-px h-6 bg-[#44484f]/20" />

          {/* Toggle Switch */}
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-text-max/50">Status</span>
            <button className={`w-12 h-6 rounded-full border border-[#44484f]/50 flex items-center px-1 transition-colors duration-300 ${agent.status === 'running' ? 'bg-[#a0ffc3]/20' : 'bg-[#151a21]'}`}>
              <div className={`w-4 h-4 rounded-full transition-transform duration-300 ${agent.status === 'running' ? 'bg-[#a0ffc3] translate-x-6 shadow-[0_0_8px_rgba(160,255,195,0.8)]' : 'bg-[#44484f]'}`} />
            </button>
          </div>
        </div>

      </header>

      {/* 2.2 ~ 2.5 Dynamic Main Content Area */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden p-8 relative">
        {renderActiveView()}
      </main>

      {getStatusMask()}

    </div>
  );
}
