import React, { useEffect, useRef, useState } from 'react';
import { LogEvent } from '../hooks/useMockEngine';
import { LogCard } from './LogCard';
import { ListFilter } from 'lucide-react';

interface EventStreamProps {
  logs: LogEvent[];
  onAgentClick: (agentId: string) => void;
}

export const EventStream: React.FC<EventStreamProps> = ({ logs, onAgentClick }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [autoScroll, setAutoScroll] = useState(true);

  // Auto tail scrolling
  useEffect(() => {
    if (autoScroll && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs, autoScroll]);

  // Detect user scroll up to disable auto-scroll
  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    
    // If scrolled up from bottom by more than 50px, disable auto-scroll
    const isAtBottom = scrollHeight - scrollTop - clientHeight < 50;
    setAutoScroll(isAtBottom);
  };

  return (
    <div className="h-full flex flex-col bg-[#0a0a0a] border-l border-white/5 relative">
      <div className="flex-none px-4 py-3 border-b border-white/5 bg-black/40 flex justify-between items-center z-10 backdrop-blur-sm">
        <h2 className="text-xs font-mono text-slate-400 tracking-widest uppercase flex items-center gap-2">
          <ListFilter className="w-3 h-3" />
          World Event Stream
        </h2>
        
        {!autoScroll && (
          <button 
            onClick={() => setAutoScroll(true)}
            className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-1 rounded hover:bg-emerald-500/20 transition-colors animate-pulse"
          >
            RESUME AUTO-TAIL ↓
          </button>
        )}
      </div>

      <div 
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto px-4 py-4 custom-scrollbar"
      >
        {logs.length === 0 ? (
          <div className="h-full flex items-center justify-center text-sm font-mono text-slate-600 animate-pulse">
            &gt;_ Waiting for world creation / 等待创世...
          </div>
        ) : (
          <div className="space-y-1 pb-10">
            {logs.map((log) => (
              <LogCard key={log.id} log={log} onAgentClick={onAgentClick} />
            ))}
          </div>
        )}
      </div>
      
      {/* Fade out mask at bottom for scrolling effect */}
      <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />
    </div>
  );
};
