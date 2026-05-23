import React, { useState } from 'react';
import { useMockEngine } from '../hooks/useMockEngine';
import { ObserverHeader } from './ObserverHeader';
import { MetricsBoard } from './MetricsBoard';
import { EventStream } from './EventStream';
import { MemoryInspectorModal } from './MemoryInspectorModal';

export const LiveMonitor: React.FC = () => {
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
    <div className="h-full w-full flex flex-col relative overflow-hidden">
      {/* Global Header */}
      <div className="flex-none z-20 relative">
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
    </div>
  );
};
