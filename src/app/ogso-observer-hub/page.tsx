'use client';

import React from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { LiveMonitor } from './components/LiveMonitor';
import { ClassicCases } from './components/ClassicCases';
import { CapsulesView } from './capsules/CapsulesView';

export default function OgsoObserverHubPage() {
  return (
    <div className="h-screen w-full bg-black text-slate-200 flex flex-col font-sans selection:bg-emerald-500/30 overflow-hidden relative">
      
      <Tabs defaultValue="live-monitor" className="flex-1 flex flex-col min-h-0 w-full h-full">
        {/* Global Header / Tab Navigation */}
        <div className="flex-none z-20 border-b border-white/5 bg-[#0a0a0c]/80 backdrop-blur-md px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-600"></span>
              </div>
              <h1 className="text-base font-bold tracking-widest text-slate-100 uppercase font-display shadow-sm">灵治 Linz</h1>
            </div>

          </div>

          <TabsList className="border-none w-auto justify-end mb-0 bg-transparent h-full pb-0 flex gap-2">
            <TabsTrigger 
              value="live-monitor" 
              className="px-4 py-5 text-sm font-medium border-b-2 data-[state=active]:border-blue-500 data-[state=active]:text-blue-400 text-slate-400 hover:text-slate-200 rounded-none bg-transparent h-full border-transparent transition-colors duration-200"
            >
              实时观测
            </TabsTrigger>
            <TabsTrigger 
              value="capsules" 
              className="px-4 py-5 text-sm font-medium border-b-2 data-[state=active]:border-cyan-500 data-[state=active]:text-cyan-300 text-slate-400 hover:text-slate-200 rounded-none bg-transparent h-full border-transparent transition-colors duration-200"
            >
              泡泡舱
            </TabsTrigger>
            <TabsTrigger 
              value="classic-cases" 
              className="px-4 py-5 text-sm font-medium border-b-2 data-[state=active]:border-amber-500 data-[state=active]:text-amber-400 text-slate-400 hover:text-slate-200 rounded-none bg-transparent h-full border-transparent transition-colors duration-200"
            >
              经典案例
            </TabsTrigger>
            <a 
              href="#"
              className="inline-flex items-center justify-center whitespace-nowrap px-4 py-5 text-sm font-medium border-b-2 border-transparent text-slate-400 hover:text-slate-200 rounded-none bg-transparent h-full transition-colors duration-200 cursor-pointer"
            >
              文档
            </a>
          </TabsList>
        </div>

        {/* Tab Contents Area */}
        <div className="flex-1 min-h-0 relative z-10 bg-black">
          <TabsContent value="live-monitor" className="absolute inset-0 h-full w-full mt-0 border-none p-0 outline-none data-[state=inactive]:hidden">
            <LiveMonitor />
          </TabsContent>
          <TabsContent value="capsules" className="absolute inset-0 h-full w-full mt-0 border-none p-0 outline-none data-[state=inactive]:hidden">
            <CapsulesView />
          </TabsContent>
          <TabsContent value="classic-cases" className="absolute inset-0 h-full w-full mt-0 border-none p-0 outline-none data-[state=inactive]:hidden">
            <ClassicCases />
          </TabsContent>
        </div>
      </Tabs>

      {/* Global subtle glow / noise */}
      <div className="pointer-events-none absolute inset-0 bg-[url('/noise.png')] opacity-[0.02] mix-blend-overlay z-50"></div>
    </div>
  );
}
