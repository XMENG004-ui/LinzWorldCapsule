"use client";

import * as React from "react"
import { Card, CardContent } from "./ui/card"
import { ResponsiveContainer, LineChart, Line } from "recharts"
import { Activity } from "lucide-react"

const data = [
  { day: 1, value: 85 },
  { day: 2, value: 87 },
  { day: 3, value: 88 },
  { day: 4, value: 85 },
  { day: 5, value: 89 },
  { day: 6, value: 91 },
  { day: 7, value: 92 },
]

export function HeroSection({ score = 92 }: { score?: number }) {
  const isAlarming = score < 60;

  return (
    <Card className={`bg-surface-low border-ghost relative overflow-hidden mb-6 ${isAlarming ? "animate-pulse" : ""}`}>
      {/* Decorative pulse background if alarming */}
      {isAlarming && (
        <div className="absolute inset-0 bg-red-500/10 pointer-events-none" />
      )}
      
      <CardContent className="p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex flex-col relative group cursor-pointer z-10 w-full md:w-auto">
          <p className="font-display text-sm tracking-widest text-[#a0ffc3]/70 uppercase mb-2">文明繁荣度</p>
          <div className="flex flex-row items-baseline gap-4">
            <h1 className={`font-display text-6xl md:text-8xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-br transition-colors duration-500
              ${isAlarming ? 'from-red-400 to-red-600 drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]' : 'from-primary to-primary-container drop-shadow-[0_0_15px_rgba(143,245,255,0.2)]'}
            `}>
              {score}
            </h1>
            <span className="font-display text-2xl text-text-max/40">/ 100</span>
          </div>
          <p className="font-sans text-sm text-text-max/60 mt-4 tabular-nums border-l-2 border-primary pl-3">
            自治闭环率: <span className="text-text-max font-medium">88.5%</span>
          </p>
          
          {/* Tooltip on hover */}
          <div className="absolute top-0 right-0 -translate-y-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none p-3 bg-surface border border-ghost rounded-sm shadow-xl z-20 w-64">
            <p className="text-xs text-text-max/70 font-sans leading-relaxed">
              *当前文明繁荣度计算模型：基于自治闭环率(50%)与算力调用成功率(50%)综合得出。*
            </p>
          </div>
        </div>

        <div className="w-full md:w-64 h-32 flex flex-col relative group cursor-crosshair">
           <div className="flex items-center justify-between mb-2">
             <span className="font-display text-[11px] uppercase tracking-[0.1em] text-text-max/60">文明演进率 (7日)</span>
             <Activity className={`w-4 h-4 ${isAlarming ? 'text-red-400' : 'text-primary'}`} />
           </div>
           <div className="flex-1 w-full bg-surface-base/50 rounded-sm">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 5, right: 0, left: 0, bottom: 5 }}>
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke={isAlarming ? "#f87171" : "#8ff5ff"} 
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: "#151a21", stroke: isAlarming ? "#f87171" : "#8ff5ff", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
           </div>
           {/* Crosshair Tooltip mock */}
           <div className="absolute top-1/2 left-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none p-2 bg-surface border border-ghost rounded-sm shadow-xl z-20">
            <p className="text-xs font-mono text-primary">+1.2% (10月24日)</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
