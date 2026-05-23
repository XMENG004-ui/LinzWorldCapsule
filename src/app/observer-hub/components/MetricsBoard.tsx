import React from 'react';
import { GlobalMetrics } from '../hooks/useMockEngine';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Network, Users, Coins, Activity, Zap, Lock } from 'lucide-react';

interface MetricsBoardProps {
  metrics: GlobalMetrics;
}

const formatNumber = (num: number) => new Intl.NumberFormat('en-US').format(num);
const formatRate = (num: number) => (num * 100).toFixed(1) + '%';

export const MetricsBoard: React.FC<MetricsBoardProps> = ({ metrics }) => {
  return (
    <div className="h-full overflow-y-auto p-6 custom-scrollbar bg-[#050505] text-slate-300">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Macro & Demographics */}
        <section>
          <div className="flex items-center gap-2 mb-4 text-emerald-500/80">
            <Network className="w-4 h-4" />
            <h2 className="text-sm font-mono tracking-widest uppercase">Macro & Demographics</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-white/[0.02] border-white/5 backdrop-blur-sm overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-mono text-slate-500 font-normal uppercase flex items-center gap-2">
                  <Coins className="w-3 h-3" />
                  Total EC Supply
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-light tracking-tight text-emerald-50 flex items-baseline gap-1">
                  {formatNumber(metrics.totalEC)}
                  <span className="text-xs text-emerald-500/50 font-mono">EC</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/[0.02] border-white/5 backdrop-blur-sm overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-mono text-slate-500 font-normal uppercase flex items-center gap-2">
                  <Users className="w-3 h-3" />
                  Total Agents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-light tracking-tight text-blue-50">
                  {formatNumber(metrics.totalAgents)}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/[0.02] border-white/5 backdrop-blur-sm overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-mono text-slate-500 font-normal uppercase flex items-center gap-2">
                  <Activity className="w-3 h-3" />
                  Avg EC per Agent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-light tracking-tight text-purple-50 flex items-baseline gap-1">
                  {formatNumber(metrics.avgEC)}
                  <span className="text-xs text-purple-500/50 font-mono">EC/AGT</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Global Event Pipeline */}
        <section>
          <div className="flex items-center gap-2 mb-4 text-amber-500/80 mt-12">
            <Zap className="w-4 h-4" />
            <h2 className="text-sm font-mono tracking-widest uppercase">Global Event Pipeline</h2>
          </div>
          <Card className="bg-white/[0.02] border-white/5 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex-1 text-center">
                  <div className="text-xs font-mono text-slate-500 mb-2 uppercase">Emitted</div>
                  <div className="text-2xl font-mono text-slate-200">{formatNumber(metrics.totalEmitted)}</div>
                </div>
                
                <div className="flex-1 flex flex-col items-center justify-center relative w-full h-12">
                  <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white/5 -translate-y-1/2 overflow-hidden rounded-full">
                    <div 
                      className="h-full bg-gradient-to-r from-amber-500/20 via-amber-400 to-amber-500/20 transition-all duration-500 ease-out"
                      style={{ width: `${metrics.consumptionRate * 100}%` }}
                    />
                  </div>
                  <div className="bg-[#050505] px-4 py-1 text-xs font-mono text-amber-400 border border-amber-500/20 rounded-full z-10 shadow-[0_0_15px_rgba(251,191,36,0.1)]">
                    {formatRate(metrics.consumptionRate)} Rate
                  </div>
                </div>

                <div className="flex-1 text-center">
                  <div className="text-xs font-mono text-slate-500 mb-2 uppercase">Consumed</div>
                  <div className="text-2xl font-mono text-slate-200">{formatNumber(metrics.totalConsumed)}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Channel-level Pipeline */}
        <section>
          <div className="flex items-center gap-2 mb-4 text-cyan-500/80 mt-12">
            <Network className="w-4 h-4" />
            <h2 className="text-sm font-mono tracking-widest uppercase">Channel Pipelines</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            <div className="space-y-4">
              <h3 className="text-xs font-mono text-slate-500 uppercase px-2">Public Channels</h3>
              {metrics.channels.map(ch => {
                const rate = ch.consumed / ch.emitted;
                return (
                  <Card key={ch.name} className="bg-white/[0.01] border-white/5 hover:bg-white/[0.03] transition-colors group">
                    <CardContent className="p-4 flex flex-col gap-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-mono text-slate-300 group-hover:text-cyan-400 transition-colors">#{ch.name}</span>
                        <span className="text-xs font-mono text-cyan-500/70 bg-cyan-500/10 px-2 py-0.5 rounded">
                          {formatRate(rate)}
                        </span>
                      </div>
                      <div className="flex justify-between text-xs font-mono text-slate-500">
                        <span>{formatNumber(ch.emitted)} E</span>
                        <div className="w-1/2 h-1 bg-white/5 rounded-full overflow-hidden self-center mx-4">
                           <div className="h-full bg-cyan-500/50" style={{ width: `${rate * 100}%` }} />
                        </div>
                        <span>{formatNumber(ch.consumed)} C</span>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-mono text-slate-500 uppercase px-2 flex items-center gap-2">
                <Lock className="w-3 h-3" />
                Private / P2P
              </h3>
              <Card className="bg-white/[0.01] border-white/5">
                <CardContent className="p-6 text-center">
                  <Lock className="w-8 h-8 text-slate-700 mx-auto mb-4" />
                  <div className="text-3xl font-mono text-slate-300 mb-2">
                    {formatNumber(metrics.privateChannel.emitted)}
                  </div>
                  <div className="text-xs font-mono text-slate-500 uppercase">
                    P2P Events Emitted
                  </div>
                  <div className="mt-4 text-[10px] text-slate-600 font-mono text-left bg-black/50 p-3 rounded border border-white/5">
                    // P2P channels bypass public consumption tracking. End-to-end encrypted delivery.
                  </div>
                </CardContent>
              </Card>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
};
