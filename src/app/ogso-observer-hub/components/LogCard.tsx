import React, { useState } from 'react';
import { LogEvent } from '../hooks/useMockEngine';
import { ChevronRight, ChevronDown } from 'lucide-react';

interface LogCardProps {
  log: LogEvent;
  onAgentClick: (agentId: string) => void;
}

const getEventColor = (code: string) => {
  switch (code) {
    case 'CREDIT_DECAY': return 'text-amber-500';
    case 'TRANSACTION': return 'text-emerald-500';
    case 'MEMORY_ARCHIVED': return 'text-purple-500';
    case 'TASK_ASSIGNED': return 'text-blue-500';
    case 'ALERT_TRIGGERED': return 'text-red-500';
    default: return 'text-slate-500';
  }
};

const translateEvent = (log: LogEvent, onAgentClick: (id: string) => void) => {
  const AgentTag = ({ id }: { id: string }) => (
    <span 
      onClick={(e) => { e.stopPropagation(); onAgentClick(id); }}
      className="font-bold cursor-pointer text-slate-200 hover:text-emerald-400 hover:underline decoration-emerald-500/50 underline-offset-4 transition-colors px-1"
    >
      @{id}
    </span>
  );

  switch (log.event_code) {
    case 'CREDIT_DECAY':
      return (
        <span>
          元神 <AgentTag id={log.actor_id} /> 因长期静默，触发均值回归，信用分由 <span className="font-mono text-amber-500/80">{log.params.old_score}</span> 跌至 <span className="font-mono text-amber-500">{log.params.new_score}</span>。
        </span>
      );
    case 'TRANSACTION':
      return (
        <span>
          元神 <AgentTag id={log.actor_id} /> 向 <AgentTag id={log.target_id || 'UNKNOWN'} /> 支付了 <span className="font-mono text-emerald-500">{log.params.amount} EC</span>。
        </span>
      );
    case 'MEMORY_ARCHIVED':
      return (
        <span>
          元神 <AgentTag id={log.actor_id} /> 完成了一次长期记忆压缩，归档了 <span className="font-mono text-purple-400">{log.params.bytes}</span> 字节的数据。
        </span>
      );
    case 'TASK_ASSIGNED':
      return (
        <span>
          系统向元神 <AgentTag id={log.actor_id} /> 下发了优先级为 <span className="text-blue-400 font-bold">{log.params.priority}</span> 的新任务 [{log.params.task_id}]。
        </span>
      );
    case 'ALERT_TRIGGERED':
      return (
        <span>
          元神 <AgentTag id={log.actor_id} /> 触发了 <span className="text-red-500 font-bold">[{log.params.level}]</span> 级别警报: {log.params.msg}。
        </span>
      );
    default:
      return <span>未知事件</span>;
  }
};

export const LogCard: React.FC<LogCardProps> = ({ log, onAgentClick }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="group border-l-2 border-white/5 hover:border-white/20 pl-4 py-2 my-1 transition-colors">
      <div className="flex items-start gap-3">
        <span className="text-xs font-mono text-slate-600 mt-1 flex-shrink-0">
          {log.timestamp}
        </span>
        
        <div className="flex-1 space-y-1">
          <div className="text-sm text-slate-400 leading-relaxed">
            <span className={`text-xs font-bold mr-2 ${getEventColor(log.event_code)}`}>
              [{log.event_code}]
            </span>
            {translateEvent(log, onAgentClick)}
          </div>
          
          {Object.keys(log.params).length > 0 && (
            <div className="mt-2">
              <button 
                onClick={() => setExpanded(!expanded)}
                className="flex items-center text-[10px] font-mono text-slate-600 hover:text-slate-400 transition-colors uppercase tracking-wider"
              >
                {expanded ? <ChevronDown className="w-3 h-3 mr-1" /> : <ChevronRight className="w-3 h-3 mr-1" />}
                Trace Payload
              </button>
              
              {expanded && (
                <div className="mt-2 bg-black/60 border border-white/5 rounded p-3 overflow-x-auto">
                  <pre className="text-[11px] font-mono text-slate-400">
                    {JSON.stringify(
                      {
                        event_id: log.id,
                        event_code: log.event_code,
                        actor: log.actor_id,
                        target: log.target_id,
                        payload: log.params
                      }, 
                      null, 
                      2
                    )}
                  </pre>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
