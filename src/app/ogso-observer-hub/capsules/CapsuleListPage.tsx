import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Capsule } from './types';
import { CapsuleStatusBadge } from './CapsuleStatus';
import { CapsuleEventStream, CapsuleStats } from './CapsulePanels';

const filters = [
  { label: '全部', value: 'all' },
  { label: '运行中', value: 'running' },
  { label: '待澄清', value: 'need_clarification' },
  { label: '阻断', value: 'blocked' },
  { label: '治理介入', value: 'governance_intervention' },
  { label: '冻结', value: 'frozen' },
  { label: '已归档', value: 'archived' },
  { label: '失败终止', value: 'failed' }
];

export function CapsuleListPage({ capsules, onOpenCapsule }: { capsules: Capsule[]; onOpenCapsule: (capsule: Capsule) => void }) {
  const [query, setQuery] = React.useState('');
  const [filter, setFilter] = React.useState('all');

  const filtered = capsules.filter(capsule => {
    const text = `${capsule.id} ${capsule.name} ${capsule.client} ${capsule.provider}`.toLowerCase();
    const queryMatched = text.includes(query.toLowerCase());
    const filterMatched = filter === 'all'
      || capsule.currentState === filter
      || (filter === 'running' && !['archived', 'failed', 'frozen'].includes(capsule.currentState));
    return queryMatched && filterMatched;
  });

  const recentEvents = capsules.flatMap(c => c.events.map(e => ({ ...e, title: `${c.name} · ${e.title}` }))).slice(0, 8);

  return (
    <div className="h-full overflow-hidden bg-black text-slate-200">
      <div className="flex h-full flex-col p-6">
        <div className="flex items-start justify-between gap-6">
          <div>
            <div className="text-[10px] tracking-[0.36em] text-cyan-300">CAPSULE OBSERVER</div>
            <h1 className="mt-2 text-2xl font-semibold tracking-wide text-slate-100">泡泡舱观察台</h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">展示系统中所有服务治理泡泡舱的实时状态、阶段、角色、事件与沉淀情况。</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="搜索 Capsule ID / 名称 / 元神"
                className="w-80 rounded-full border border-white/10 bg-white/5 py-2 pl-10 pr-4 text-sm text-slate-200 placeholder:text-slate-600 outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/40"
              />
            </div>
          </div>
        </div>

        <div className="mt-5">
          <CapsuleStats capsules={capsules} />
        </div>

        <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-1">
          <SlidersHorizontal className="h-4 w-4 text-slate-500" />
          {filters.map(item => (
            <button
              key={item.value}
              onClick={() => setFilter(item.value)}
              className={`rounded-full border px-3 py-1 text-xs transition-colors ${filter === item.value ? 'border-cyan-300/40 bg-cyan-300/10 text-cyan-100' : 'border-white/10 bg-white/[0.03] text-slate-500 hover:text-slate-200'}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-5 grid min-h-0 flex-1 grid-cols-[1fr_380px] gap-5 overflow-hidden">
          <div className="min-h-0 overflow-y-auto pr-1">
            <div className="grid grid-cols-2 gap-4">
              {filtered.map(capsule => <CapsuleCard key={capsule.id} capsule={capsule} onOpen={() => onOpenCapsule(capsule)} />)}
            </div>
          </div>
          <div className="min-h-0 overflow-hidden">
            <CapsuleEventStream events={recentEvents} compact />
          </div>
        </div>
      </div>
    </div>
  );
}

function CapsuleCard({ capsule, onOpen }: { capsule: Capsule; onOpen: () => void }) {
  const completed = capsule.taskBubbles.filter(t => t.state === 'archived').length;
  const disputes = capsule.currentState === 'governance_intervention' ? 1 : 0;
  const isHot = ['executing', 'governance_intervention', 'frozen'].includes(capsule.currentState);
  const nextAction = getCapsuleNextAction(capsule);

  return (
    <button onClick={onOpen} className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-5 text-left transition-all hover:border-cyan-300/35 hover:bg-cyan-300/[0.035] hover:shadow-[0_0_34px_rgba(34,211,238,0.12)]">
      <div className={`absolute -right-10 -top-10 h-32 w-32 rounded-full ${isHot ? 'bg-cyan-300/10' : 'bg-slate-500/10'} blur-2xl transition-transform group-hover:scale-125`} />
      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1 pr-2">
          <div className="text-[10px] tracking-[0.18em] text-slate-500">{capsule.id}</div>
          <h3 className="mt-2 text-lg font-semibold text-slate-100">{capsule.name}</h3>
          <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-500">{capsule.description}</p>
        </div>
        <div className="flex w-32 shrink-0 flex-col items-end gap-2">
          <CapsuleStatusBadge state={capsule.currentState} />
          <span className="max-w-full overflow-hidden text-ellipsis whitespace-nowrap text-right font-mono text-[10px] text-slate-600">{capsule.lifecycleState}</span>
        </div>
      </div>
      <div className="relative mt-5 grid grid-cols-2 gap-3 text-xs">
        <Info label="甲方" value={capsule.client} />
        <Info label="乙方" value={capsule.provider} />
        <Info label="认证服务" value={capsule.serviceSpirit} />
        <Info label="认证治理" value={capsule.governanceSpirit} />
      </div>
      <div className="relative mt-5 grid grid-cols-5 gap-2">
        <Metric label="任务" value={`${capsule.taskBubbles.length}`} />
        <Metric label="完成" value={`${completed}`} />
        <Metric label="争议" value={`${disputes}`} />
        <Metric label="证据" value={`${capsule.evidence.length}`} />
        <Metric label="GS费" value={`${capsule.gsFee.total}`} />
      </div>
      <div className="relative mt-4 rounded-xl border border-white/10 bg-black/20 px-3 py-2">
        <div className="text-[10px] tracking-[0.18em] text-slate-600">最近事件</div>
        <div className="mt-1 truncate text-xs text-slate-300">{capsule.events.at(-1)?.title}</div>
      </div>
      <div className={`relative mt-3 rounded-xl border px-3 py-2 ${isHot ? 'border-amber-300/25 bg-amber-300/[0.06]' : 'border-white/10 bg-black/20'}`}>
        <div className="text-[10px] tracking-[0.18em] text-slate-600">下一步动作</div>
        <div className="mt-1 line-clamp-2 text-xs leading-5 text-slate-200">{nextAction}</div>
      </div>
    </button>
  );
}

function getCapsuleNextAction(capsule: Capsule) {
  if (capsule.currentState === 'governance_intervention') {
    return capsule.governanceCase.rulingResult === '待命'
      ? '等待认证治理元神读取证据并输出裁决。'
      : `${capsule.governanceCase.rulingResult}，建议回跳至 ${capsule.governanceCase.suggestedNextState}。`;
  }
  if (capsule.currentState === 'frozen') {
    return capsule.taskBubbles.find(task => task.state === 'frozen')?.requiredAction ?? '等待解除冻结条件满足。';
  }
  if (capsule.currentState === 'archived') {
    return '已归档，只保留证据、信用和沉淀记录。';
  }
  return capsule.taskBubbles.find(task => task.state !== 'archived')?.requiredAction ?? capsule.serviceAssessment.constraints[0] ?? '继续推进当前服务治理流程。';
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-xl border border-white/10 bg-black/20 px-3 py-2">
      <div className="text-[10px] tracking-[0.16em] text-slate-600">{label}</div>
      <div className="mt-1 truncate font-mono text-[11px] text-slate-300">{value}</div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/20 px-2 py-2 text-center">
      <div className="font-mono text-sm text-cyan-100">{value}</div>
      <div className="mt-1 text-[10px] text-slate-600">{label}</div>
    </div>
  );
}
