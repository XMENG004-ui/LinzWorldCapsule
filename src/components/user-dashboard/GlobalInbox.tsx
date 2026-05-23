"use client";

import React, { useState } from "react";
import { Bell, ShieldAlert, ArrowRight } from "lucide-react";

export function GlobalInbox() {
  const [isOpen, setIsOpen] = useState(false);

  // Mock global alerts
  const alerts = [
    { id: 1, type: "🚨 高危告警", entity: "Sev-02", msg: "遭受恶意高频请求导致错误率飙升，已被系统休眠保护", time: "2 min ago", unread: true },
    { id: 2, type: "🔍 日志送审中", entity: "Dem-HQ", msg: "你提交的针对 Serv-89 的审计工单已被接单处理", time: "1 hr ago", unread: false },
    { id: 3, type: "⚖️ 仲裁结果", entity: "Gov-Alpha", msg: "你提交的举报已生效，吹哨人奖励 50 LING 已入账", time: "3 hrs ago", unread: false }
  ];

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-10 h-10 rounded-full bg-[#151a21] border border-[#44484f]/20 hover:border-primary/50 flex items-center justify-center text-text-max/70 hover:text-primary transition-all relative group"
      >
        <Bell className="w-5 h-5 group-hover:scale-110 transition-transform" />
        <div className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-[#0a0e14]" />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full right-0 mt-3 w-80 bg-[#0f141a] border border-[#44484f]/40 shadow-2xl rounded-md z-40 overflow-hidden flex flex-col animate-in slide-in-from-top-4 fade-in duration-200">
            <div className="p-4 border-b border-[#44484f]/20 flex justify-between items-center bg-[#151a21]">
              <h3 className="font-display text-sm">全局收件箱 (Global Inbox)</h3>
              <button className="text-xs font-mono text-primary hover:underline">Mark all read</button>
            </div>
            
            <div className="max-h-96 overflow-y-auto">
              {alerts.map(a => (
                <div key={a.id} className={`p-4 border-b border-[#44484f]/10 hover:bg-[#151a21] cursor-pointer transition-colors flex flex-col gap-2 ${a.unread ? 'bg-[#1b2028]/30' : ''}`}>
                  <div className="flex justify-between items-start">
                    <span className={`font-mono text-[10px] px-1.5 py-0.5 rounded-sm border ${a.type.includes("告警") ? 'bg-red-500/10 text-red-400 border-red-500/30' : 'bg-surface-high text-text-max/70 border-ghost'}`}>
                      {a.type}
                    </span>
                    <span className="text-[10px] text-text-max/30 font-mono">{a.time}</span>
                  </div>
                  <p className="font-sans text-[13px] text-text-max/90 leading-relaxed">
                    {a.msg}
                  </p>
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-xs text-text-max/50 font-mono">关联: {a.entity}</span>
                    <button className="text-[10px] font-sans text-primary flex items-center gap-1 group/btn">
                      前往处理 <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="p-3 bg-[#151a21] text-center border-t border-[#44484f]/20">
              <button className="text-xs font-mono text-text-max/50 hover:text-text-max transition-colors">View All Notifications</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
