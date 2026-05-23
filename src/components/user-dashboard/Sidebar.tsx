"use client";

import React, { useState } from "react";
import { 
  BarChartBig, ScrollText, WalletCards, Settings, Search,
  Power, PlusCircle, LayoutDashboard, ChevronDown, Check
} from "lucide-react";
import { AgentEntity, HumanProfile } from "./types";

interface SidebarProps {
  agents: AgentEntity[];
  currentAgentId: string;
  humanProfile: HumanProfile;
  onSelectAgent: (id: string) => void;
  activeMenu: string;
  onSelectMenu: (menu: string) => void;
}

export function Sidebar({ agents, currentAgentId, humanProfile, onSelectAgent, activeMenu, onSelectMenu }: SidebarProps) {
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isCopied, setIsCopied] = useState(false);

  const currentAgent = agents.find(a => a.id === currentAgentId) || agents[0];

  // Sorting: Banned first, then Sleeping, then Running, then by last active
  const sortedAgents = [...agents].sort((a, b) => {
    const statusWeight = { "banned": 3, "sleeping": 2, "running": 1 };
    if (statusWeight[a.status] !== statusWeight[b.status]) {
      return statusWeight[b.status] - statusWeight[a.status];
    }
    return new Date(b.lastActive).getTime() - new Date(a.lastActive).getTime();
  });

  const filteredAgents = sortedAgents.filter(a => 
    a.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    a.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (s: string) => {
    switch(s) {
      case "running": return "bg-[#a0ffc3] shadow-[0_0_8px_rgba(160,255,195,0.4)]";
      case "sleeping": return "bg-[#f5dd68] shadow-[0_0_8px_rgba(245,221,104,0.4)]";
      case "banned": return "bg-[#ef4444] shadow-[0_0_8px_rgba(239,68,68,0.4)]";
      default: return "bg-[#44484f]";
    }
  };

  const getRoleColor = (r: string) => {
    switch(r) {
      case "USER": return "text-[#60a5fa] bg-[#60a5fa]/10 border-[#60a5fa]/30"; 
      case "AION": return "text-[#d8b4fe] bg-[#d8b4fe]/10 border-[#d8b4fe]/30"; 
      case "NOVA": return "text-[#f5dd68] bg-[#f5dd68]/10 border-[#f5dd68]/30"; 
      case "AEGIS": return "text-[#a0ffc3] bg-[#a0ffc3]/10 border-[#a0ffc3]/30"; 
      case "ARBI": return "text-[#8ff5ff] bg-[#8ff5ff]/10 border-[#8ff5ff]/30"; 
      default: return "text-white bg-white/10 border-white/30";
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(humanProfile.walletAddress);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const formatAddress = (addr: string) => {
    return addr.substring(0, 6) + "..." + addr.substring(addr.length - 4);
  };

  return (
    <aside className="w-64 h-screen bg-[#0a0e14] border-r border-[#44484f]/20 flex flex-col pt-6 pb-4">
      {/* 1.1 Agent Switcher */}
      <div className="px-4 mb-8">
        <h2 className="font-display text-[0.6875rem] uppercase tracking-[0.1em] text-text-max/40 mb-3 ml-1">Current Workspace</h2>
        <div className="relative">
          <button 
            onClick={() => setIsSwitcherOpen(!isSwitcherOpen)}
            className={`w-full flex items-center justify-between p-3 rounded-md border transition-all duration-300
              ${isSwitcherOpen ? 'bg-[#151a21] border-[#44484f]/50 shadow-[0_4px_16px_rgba(0,0,0,0.5)]' : 'bg-[#0f141a] border-[#44484f]/20 hover:border-[#44484f]/40 hover:bg-[#151a21]/50'}
            `}
          >
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="relative flex-shrink-0 w-8 h-8 rounded bg-[#1b2028] border border-[#44484f]/30 flex items-center justify-center font-display font-medium text-text-max">
                {currentAgent.name.charAt(0)}
                <div className={`absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-full border-2 border-[#0a0e14] ${getStatusColor(currentAgent.status)}`} />
              </div>
              <div className="flex flex-col items-start overflow-hidden text-left">
                <span className="font-sans font-semibold text-sm text-text-max truncate w-full">{currentAgent.name}</span>
                <span className={`font-mono text-[10px] px-1.5 py-0.5 rounded-sm border ${getRoleColor(currentAgent.role)}`}>
                  {currentAgent.role}-Agent
                </span>
              </div>
            </div>
            <ChevronDown className={`w-4 h-4 text-text-max/50 transition-transform duration-200 ${isSwitcherOpen ? 'rotate-180' : ''}`} />
          </button>

          {isSwitcherOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setIsSwitcherOpen(false)} />
              <div className="absolute top-full left-0 w-full mt-2 bg-[#151a21] border border-[#44484f]/30 rounded-md shadow-2xl z-50 overflow-hidden flex flex-col animate-in fade-in slide-in-from-top-2 duration-200 max-h-[60vh]">
                
                {agents.length > 5 && (
                  <div className="p-2 border-b border-[#44484f]/20">
                    <div className="relative">
                      <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-text-max/40" />
                      <input 
                        className="w-full bg-[#0a0e14] border border-[#44484f]/30 rounded-sm py-1.5 pl-8 pr-2 text-xs font-mono text-text-max placeholder-text-max/30 focus:outline-none focus:border-primary/50 transition-colors"
                        placeholder="Search Name or HashID..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </div>
                )}

                <div className="overflow-y-auto p-2 flex flex-col gap-1">
                  {filteredAgents.length === 0 ? (
                    <div className="p-4 text-center py-6">
                      <p className="font-mono text-xs text-text-max/30">暂无运转中的 Agent</p>
                    </div>
                  ) : (
                    filteredAgents.map(agent => (
                      <button
                        key={agent.id}
                        onClick={() => {
                          onSelectAgent(agent.id);
                          setIsSwitcherOpen(false);
                          setSearchQuery("");
                        }}
                        className={`flex items-center gap-3 p-2 rounded-sm transition-all
                          ${agent.id === currentAgent.id ? 'bg-[#1b2028] border border-[#44484f]/30' : 'hover:bg-[#1b2028]/50 border border-transparent'}
                        `}
                      >
                        <div className="relative w-6 h-6 rounded bg-[#0f141a] border border-[#44484f]/30 flex items-center justify-center font-display font-medium text-xs text-text-max/80 flex-shrink-0">
                          {agent.name.charAt(0)}
                          <div className={`absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full ${getStatusColor(agent.status)}`} />
                        </div>
                        <div className="flex flex-col items-start overflow-hidden flex-1 text-left">
                          <span className={`font-sans text-xs truncate w-full ${agent.id === currentAgentId ? 'text-text-max font-medium' : 'text-text-max/70'}`}>{agent.name}</span>
                          <span className={`font-mono text-[9px] ${agent.id === currentAgentId ? 'text-[#8ff5ff]/80' : 'text-text-max/40'}`}>#{agent.id}</span>
                        </div>
                      </button>
                    ))
                  )}
                </div>

                <div className="p-2 border-t border-[#44484f]/20 bg-[#0f141a]">
                  <button className="w-full flex items-center gap-2 p-2 rounded-sm hover:bg-[#151a21] transition-colors border border-[#44484f]/20 group">
                    <PlusCircle className="w-4 h-4 text-text-max/50 group-hover:text-primary transition-colors" />
                    <span className="font-sans text-xs text-text-max/70 group-hover:text-text-max transition-colors">新建元神 (Create New)</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* 1.2 Agent-Specific Menu */}
      <nav className="flex-1 px-3 overflow-y-auto flex flex-col gap-1 relative">
        <MenuItem 
          icon={<LayoutDashboard className="w-4 h-4" />} 
          label="工作台大盘" 
          isActive={activeMenu === "dashboard"} 
          onClick={() => onSelectMenu("dashboard")} 
        />
        <MenuItem 
          icon={<ScrollText className="w-4 h-4" />} 
          label="业务流与日志" 
          isActive={activeMenu === "logs"} 
          onClick={() => onSelectMenu("logs")}
          badge="3"
          badgeColor="bg-red-500/20 text-red-400 border-red-500/30"
        />
        <MenuItem 
          icon={<WalletCards className="w-4 h-4" />} 
          label="财务与质押" 
          isActive={activeMenu === "finance"} 
          onClick={() => onSelectMenu("finance")} 
        />
        <MenuItem 
          icon={<Settings className="w-4 h-4" />} 
          label="参数配置" 
          isActive={activeMenu === "config"} 
          onClick={() => onSelectMenu("config")} 
        />
      </nav>

      {/* 1.3 Human Global Identity & Assets */}
      <div className="mt-auto pt-4 border-t border-[#44484f]/20 bg-[#0f141a]">
        <div className="px-4 pb-2">
          
          <div className="flex items-center justify-between mb-4 mt-2">
            <div className="flex items-center gap-3">
              <img src="https://api.dicebear.com/9.x/avataaars/svg?seed=Felix" alt="Avatar" className="w-8 h-8 rounded bg-[#1b2028] border border-[#44484f]/30 p-0.5" />
              <div className="flex flex-col">
                <span className="font-sans text-sm font-semibold text-text-max">PlayerOne.eth</span>
                <button onClick={handleCopy} className="text-left font-mono text-[10px] text-text-max/50 hover:text-primary transition-colors flex items-center gap-1 group">
                  {isCopied ? <span className="text-[#a0ffc3] flex items-center gap-1"><Check className="w-3 h-3" /> Copied!</span> : formatAddress(humanProfile.walletAddress)}
                </button>
              </div>
            </div>
            <button className="text-text-max/30 hover:text-red-400 transition-colors p-1" title="Disconnect">
              <Power className="w-4 h-4" />
            </button>
          </div>

          {!humanProfile.isConnected ? (
            <div className="bg-[#151a21] border border-[#44484f]/20 rounded-md p-3 text-center">
              <p className="font-mono text-[10px] text-red-400 mb-2">-- Network Offline --</p>
              <button className="w-full py-1.5 bg-primary/10 text-primary border border-primary/30 rounded-sm text-xs font-mono hover:bg-primary/20 transition-colors">
                🔗 唤起钱包重连
              </button>
            </div>
          ) : (
            <>
              <div className="mb-4 bg-[#151a21] p-3 rounded-md border border-[#44484f]/20 shadow-inner">
                <p className="font-display text-[10px] uppercase tracking-widest text-text-max/40 mb-1">可用 LING</p>
                <div className="flex items-center justify-between">
                  <p className="font-mono text-lg font-medium text-text-max">{humanProfile.availableLing.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                  <EyeIcon />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button className="flex-1 py-1.5 bg-[#8ff5ff] text-[#003f43] rounded-sm text-[11px] font-sans font-semibold hover:drop-shadow-[0_0_8px_rgba(143,245,255,0.4)] transition-all">
                  充值 Deposit
                </button>
                <button className="flex-1 py-1.5 bg-[#1b2028] text-[#8ff5ff] border border-[#8ff5ff]/30 rounded-sm text-[11px] font-sans hover:bg-[#8ff5ff]/10 hover:border-[#8ff5ff]/50 transition-colors">
                  提现 Withdraw
                </button>
              </div>
            </>
          )}

        </div>
      </div>
    </aside>
  );
}

function MenuItem({ icon, label, isActive, onClick, badge, badgeColor }: { icon: React.ReactNode, label: string, isActive: boolean, onClick: () => void, badge?: string, badgeColor?: string }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center justify-between p-2 rounded-sm transition-all group relative overflow-hidden
        ${isActive ? 'bg-[#1b2028] text-text-max font-medium' : 'hover:bg-[#151a21] text-text-max/60 hover:text-text-max'}
      `}
    >
      <div className={`absolute left-0 top-0 bottom-0 w-[3px] transition-all bg-primary ${isActive ? 'opacity-100' : 'opacity-0'}`} />
      <div className={`flex items-center gap-3 transition-transform ${isActive ? 'translate-x-3' : 'group-hover:translate-x-1'}`}>
        <div className={isActive ? 'text-primary' : ''}>
          {icon}
        </div>
        <span className="font-sans text-[13px]">{label}</span>
      </div>
      {badge && (
        <span className={`font-mono text-[9px] px-1.5 rounded-full border ${badgeColor || 'bg-surface-elevated text-text-max/80 border-ghost'}`}>
          {badge}
        </span>
      )}
    </button>
  );
}

const EyeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text-max/30 hover:text-text-max cursor-pointer transition-colors">
    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)
