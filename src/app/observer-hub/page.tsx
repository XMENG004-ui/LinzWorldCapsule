'use client';

import React, { useState } from 'react';
import { useMockEngine } from './hooks/useMockEngine';
import { ObserverHeader } from './components/ObserverHeader';
import { MetricsBoard } from './components/MetricsBoard';
import { EventStream } from './components/EventStream';
import { MemoryInspectorModal } from './components/MemoryInspectorModal';

export default function ObserverHubPage() {
  const [isFrozen, setIsFrozen] = useState(false);
  const [inspectorAgentId, setInspectorAgentId] = useState<string | null>(null);

  const { logs, metrics } = useMockEngine(isFrozen);

  const handleToggleFreeze = () => {
    setIsFrozen(prev => !prev);
  };

  const handleOpenInspector = (agentId: string) => {
    setInspectorAgentId(agentId);
  };

  const handleCloseInspector = () => {
    setInspectorAgentId(null);
  };

  return (
    <div className="h-screen w-full bg-black text-slate-200 flex flex-col font-sans selection:bg-emerald-500/30 overflow-hidden">
      
      {/* Global Header */}
      <div className="flex-none z-20">
        <ObserverHeader 
          isFrozen={isFrozen} 
          onToggleFreeze={handleToggleFreeze}
          onSearch={handleOpenInspector}
        />
      </div>

      {/* Main Split Layout */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* Left Panel: Metrics Board (65%) */}
        <div className="flex-[0.65] relative z-10 transition-opacity duration-300">
          <MetricsBoard metrics={metrics} />
        </div>

        {/* Right Panel: World Event Stream (35%) */}
        <div className="flex-[0.35] relative z-10 transition-opacity duration-300">
          <EventStream logs={logs} onAgentClick={handleOpenInspector} />
        </div>

        {/* Global Freeze Overlay */}
        {isFrozen && (
          <div className="absolute inset-0 z-0 bg-amber-500/5 pointer-events-none mix-blend-overlay"></div>
        )}

      </div>

      {/* Episodic Memory Inspector Modal */}
      {inspectorAgentId && (
        <MemoryInspectorModal 
          agentId={inspectorAgentId} 
          onClose={handleCloseInspector} 
        />
      )}

      {/* Background Dimming when Modal is Open */}
      {inspectorAgentId && (
        <div className="absolute inset-0 z-40 bg-black/40 backdrop-blur-[2px] pointer-events-none transition-all duration-300" />
      )}

      {/* Global subtle glow / noise */}
      <div className="pointer-events-none absolute inset-0 bg-[url('/noise.png')] opacity-[0.02] mix-blend-overlay z-50"></div>
    </div>
  );
}
