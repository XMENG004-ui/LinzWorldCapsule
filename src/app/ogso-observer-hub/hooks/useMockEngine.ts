import { useState, useEffect, useCallback, useRef } from 'react';

export type LogEvent = {
  id: string;
  timestamp: string;
  event_code: string;
  actor_id: string;
  target_id?: string;
  params: any;
};

export type GlobalMetrics = {
  totalEC: number;
  totalAgents: number;
  avgEC: number;
  totalEmitted: number;
  totalConsumed: number;
  consumptionRate: number;
  channels: {
    name: string;
    emitted: number;
    consumed: number;
  }[];
  privateChannel: {
    emitted: number;
  };
};

const AGENTS = ['AGT-992', 'AGT-Neo', 'AGT-Aion', 'AGT-001', 'AGT-Nova'];
const EVENT_CODES = ['CREDIT_DECAY', 'TRANSACTION', 'MEMORY_ARCHIVED', 'TASK_ASSIGNED', 'ALERT_TRIGGERED'];

const generateMockEvent = (): LogEvent => {
  const code = EVENT_CODES[Math.floor(Math.random() * EVENT_CODES.length)];
  const actor = AGENTS[Math.floor(Math.random() * AGENTS.length)];
  
  let params: any = {};
  let target_id;
  
  switch(code) {
    case 'CREDIT_DECAY':
      params = { old_score: (Math.random() * 0.9 + 0.1).toFixed(2), new_score: (Math.random() * 0.8).toFixed(2), reason: 'silent_regression' };
      break;
    case 'TRANSACTION':
      target_id = AGENTS[Math.floor(Math.random() * AGENTS.length)];
      params = { amount: Math.floor(Math.random() * 100), currency: 'EC' };
      break;
    case 'MEMORY_ARCHIVED':
      params = { bytes: Math.floor(Math.random() * 5000) };
      break;
    case 'TASK_ASSIGNED':
      params = { task_id: `TSK-${Math.floor(Math.random() * 1000)}`, priority: 'HIGH' };
      break;
    case 'ALERT_TRIGGERED':
      params = { level: 'WARNING', msg: 'Anomalous behavior detected' };
      break;
  }

  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  const ms = String(now.getMilliseconds()).padStart(3, '0');
  
  return {
    id: `evt_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    timestamp: `[${h}:${m}:${s}.${ms}]`,
    event_code: code,
    actor_id: actor,
    target_id,
    params
  };
};

export const useMockEngine = (isFrozen: boolean) => {
  const [logs, setLogs] = useState<LogEvent[]>([]);
  const [metrics, setMetrics] = useState<GlobalMetrics>({
    totalEC: 1540200,
    totalAgents: 1024,
    avgEC: 1504,
    totalEmitted: 890342,
    totalConsumed: 850120,
    consumptionRate: 0.954,
    channels: [
      { name: 'SYS_BROADCAST', emitted: 12000, consumed: 11500 },
      { name: 'TRADE_HUB', emitted: 45000, consumed: 44000 },
      { name: 'GOV_ALERTS', emitted: 500, consumed: 490 },
    ],
    privateChannel: {
      emitted: 320000
    }
  });

  const logsRef = useRef(logs);
  const metricsRef = useRef(metrics);
  
  useEffect(() => {
    logsRef.current = logs;
    metricsRef.current = metrics;
  }, [logs, metrics]);

  useEffect(() => {
    if (isFrozen) return;

    const interval = setInterval(() => {
      // Add 1 to 3 new events
      const newEventsCount = Math.floor(Math.random() * 3) + 1;
      const newEvents = Array.from({ length: newEventsCount }, generateMockEvent);
      
      setLogs(prev => {
        const next = [...prev, ...newEvents];
        // Keep last 100 logs
        return next.length > 100 ? next.slice(next.length - 100) : next;
      });
      
      // Mutate metrics slightly
      setMetrics(prev => {
        const newTotalEC = prev.totalEC + Math.floor(Math.random() * 100) - 40;
        const newTotalAgents = prev.totalAgents + (Math.random() > 0.9 ? 1 : 0);
        const newEmitted = prev.totalEmitted + newEventsCount;
        const newConsumed = prev.totalConsumed + Math.floor(Math.random() * newEventsCount);
        
        return {
          ...prev,
          totalEC: newTotalEC,
          totalAgents: newTotalAgents,
          avgEC: Math.floor(newTotalEC / newTotalAgents),
          totalEmitted: newEmitted,
          totalConsumed: newConsumed,
          consumptionRate: newConsumed / newEmitted,
          channels: prev.channels.map(ch => ({
            ...ch,
            emitted: ch.emitted + Math.floor(Math.random() * 5),
            consumed: ch.consumed + Math.floor(Math.random() * 4)
          })),
          privateChannel: {
            emitted: prev.privateChannel.emitted + Math.floor(Math.random() * 10)
          }
        };
      });
      
    }, 1200);

    return () => clearInterval(interval);
  }, [isFrozen]);

  return { logs, metrics };
};
