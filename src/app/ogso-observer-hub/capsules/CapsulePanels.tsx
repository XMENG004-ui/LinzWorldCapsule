import React from 'react';
import { Activity, Archive, ChevronDown, CircleDollarSign, ClipboardCheck, FileCheck2, GitBranch, Gavel, Layers3, RadioTower, ReceiptText, ShieldCheck, Sparkles, TriangleAlert, Workflow, Zap } from 'lucide-react';
import { Capsule, CapsuleEvent, CapsuleParticipant, CapsuleTaskBubble } from './types';
import { CapsuleStatusBadge, getStateText } from './CapsuleStatus';

const roleMeta = {
  client: { label: '甲方元神', icon: ClipboardCheck, className: 'text-cyan-200 border-cyan-400/20 bg-cyan-400/10' },
  provider: { label: '乙方元神', icon: Zap, className: 'text-emerald-200 border-emerald-400/20 bg-emerald-400/10' },
  service: { label: '认证服务元神', icon: ShieldCheck, className: 'text-violet-200 border-violet-400/20 bg-violet-400/10' },
  governance: { label: '认证治理元神', icon: Gavel, className: 'text-rose-200 border-rose-400/20 bg-rose-400/10' },
  m_module: { label: 'M 模块', icon: Workflow, className: 'text-amber-200 border-amber-400/20 bg-amber-400/10' },
  smc: { label: 'SMC', icon: RadioTower, className: 'text-blue-200 border-blue-400/20 bg-blue-400/10' }
};

const eventClass = {
  info: 'border-cyan-400/20 bg-cyan-400/5 text-cyan-200',
  success: 'border-emerald-400/20 bg-emerald-400/5 text-emerald-200',
  warning: 'border-amber-400/20 bg-amber-400/5 text-amber-200',
  danger: 'border-rose-400/25 bg-rose-400/5 text-rose-200'
};

function Panel({ title, icon: Icon, children, right }: { title: string; icon: React.ElementType; children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.025] shadow-[0_0_40px_rgba(15,23,42,0.4)] overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-slate-300 uppercase">
          <Icon className="h-4 w-4 text-cyan-300" />
          {title}
        </div>
        {right}
      </div>
      <div className="p-4">{children}</div>
    </section>
  );
}

export function CapsuleStats({ capsules }: { capsules: Capsule[] }) {
  const running = capsules.filter(c => !['archived', 'failed'].includes(c.currentState)).length;
  const governance = capsules.filter(c => c.currentState === 'governance_intervention').length;
  const frozen = capsules.filter(c => c.currentState === 'frozen').length;
  const archived = capsules.filter(c => c.currentState === 'archived').length;
  const gs = capsules.reduce((sum, c) => sum + c.gsFee.total, 0);
  const stats = [
    { label: 'TOTAL CAPSULES', value: capsules.length, icon: Layers3, tone: 'text-cyan-200' },
    { label: 'RUNNING', value: running, icon: Activity, tone: 'text-emerald-200' },
    { label: 'GOVERNANCE', value: governance, icon: Gavel, tone: 'text-rose-200' },
    { label: 'FROZEN', value: frozen, icon: TriangleAlert, tone: 'text-sky-200' },
    { label: 'ARCHIVED', value: archived, icon: Archive, tone: 'text-slate-300' },
    { label: 'GS FEE', value: gs.toFixed(1), icon: CircleDollarSign, tone: 'text-amber-200', unit: 'EC' }
  ];
  return (
    <div className="grid grid-cols-6 gap-3">
      {stats.map(item => (
        <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.025] px-4 py-3">
          <div className="flex items-center gap-2 text-[10px] tracking-[0.18em] text-slate-500">
            <item.icon className="h-3.5 w-3.5" />
            {item.label}
          </div>
          <div className={`mt-3 font-mono text-2xl ${item.tone}`}>{item.value}<span className="ml-1 text-[10px] text-slate-500">{item.unit}</span></div>
        </div>
      ))}
    </div>
  );
}

export function CapsuleEventStream({ events, compact = false }: { events: CapsuleEvent[]; compact?: boolean }) {
  return (
    <Panel title="CAPSULE EVENT STREAM" icon={GitBranch}>
      <div className={`space-y-3 ${compact ? 'max-h-[460px]' : 'max-h-[620px]'} overflow-y-auto pr-1`}> 
        {events.map(event => (
          <div key={event.id} className={`rounded-xl border p-3 ${eventClass[event.severity]}`}>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] text-slate-500">{event.time}</span>
              <span className="rounded-full border border-white/10 bg-black/30 px-2 py-0.5 text-[10px] text-slate-300">{event.actor}</span>
            </div>
            <div className="mt-2 text-sm font-semibold text-slate-100">{event.title}</div>
            <div className="mt-1 text-xs leading-5 text-slate-400">{event.detail}</div>
            {event.relatedRefs.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {event.relatedRefs.map(ref => <span key={ref} className="rounded border border-white/10 bg-black/20 px-1.5 py-0.5 font-mono text-[10px] text-slate-500">{ref}</span>)}
              </div>
            )}
          </div>
        ))}
      </div>
    </Panel>
  );
}

export function CapsuleParticipantsPanel({ participants }: { participants: CapsuleParticipant[] }) {
  return (
    <Panel title="舱内角色" icon={Sparkles}>
      <div className="grid grid-cols-2 gap-3">
        {participants.map(p => {
          const meta = roleMeta[p.role];
          const Icon = meta.icon;
          return (
            <div key={p.id} className={`rounded-xl border p-3 ${meta.className}`}>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4" />
                  <span className="text-xs font-semibold">{meta.label}</span>
                </div>
                <span className="rounded-full bg-black/25 px-2 py-0.5 text-[10px] text-slate-300">{p.status}</span>
              </div>
              <div className="mt-2 font-mono text-xs text-slate-100">{p.name}</div>
              <div className="mt-1 text-[11px] leading-5 text-slate-400">{p.currentDuty}</div>
              {typeof p.confidence === 'number' && (
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-black/30">
                  <div className="h-full rounded-full bg-current" style={{ width: `${Math.round(p.confidence * 100)}%` }} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

export function CapsuleTaskPanel({ tasks }: { tasks: CapsuleTaskBubble[] }) {
  const [expandedTaskId, setExpandedTaskId] = React.useState(tasks[0]?.id ?? '');

  return (
    <Panel title="TaskBubble 群 / BPS 结构" icon={Layers3}>
      <div className="grid grid-cols-2 gap-4">
        {tasks.map(task => {
          const expanded = expandedTaskId === task.id;
          return (
          <div key={task.id} className={`rounded-xl border p-4 transition-colors ${expanded ? 'border-cyan-300/25 bg-cyan-300/[0.035]' : 'border-white/10 bg-black/25'}`}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-slate-100">{task.name}</div>
                <div className="mt-1 font-mono text-[10px] text-slate-500">{task.id}</div>
              </div>
              <div className="flex items-center gap-2">
                <CapsuleStatusBadge state={task.state} size="sm" />
                <button
                  type="button"
                  onClick={() => setExpandedTaskId(expanded ? '' : task.id)}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-black/30 text-slate-400 transition-colors hover:border-cyan-300/30 hover:text-cyan-100"
                  aria-label={expanded ? '收起任务详情' : '展开任务详情'}
                >
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
              <span>Owner: {task.owner}</span>
              <span>Evidence {task.evidenceCount}</span>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-cyan-300" style={{ width: `${task.progress}%` }} />
            </div>
            <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500">
              <span>{task.progress}%</span>
              <span>{task.creditGenerated ? 'Credit generated' : 'Credit pending'}</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <BpsMiniBlock label="Risk" value={task.riskLevel} detail={task.membrane.governance} />
              <BpsMiniBlock label="Slots" value={`${task.slots.length}`} detail={task.slots.map(slot => slot.role).join(' / ')} />
              <BpsMiniBlock label="Residue" value={task.residuePlan.join(' + ')} detail="completion output" />
            </div>
            <div className="mt-3 rounded-lg border border-amber-400/15 bg-amber-400/5 px-3 py-2">
              <div className="text-[10px] tracking-[0.18em] text-amber-200/80">NEXT ACTION</div>
              <div className="mt-1 text-xs leading-5 text-slate-200">{task.requiredAction}</div>
            </div>
            {expanded && (
              <div className="mt-4 border-t border-white/10 pt-4">
                <div className="rounded-lg border border-white/10 bg-white/[0.025] px-3 py-2">
                  <div className="text-[10px] tracking-[0.18em] text-slate-500">GOAL</div>
                  <div className="mt-1 text-xs leading-5 text-slate-300">{task.goal}</div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  <BpsMiniBlock label="Membrane" value={task.membrane.governance} detail={task.membrane.boundary} />
                  <BpsMiniBlock label="Economics" value={task.membrane.economics} detail={task.parentBubbleId} />
                  <BpsMiniBlock label="Evidence Types" value={task.acceptance.requiredEvidenceTypes.join(' + ')} detail="required evidence" />
                </div>
                <div className="mt-4">
                  <div className="mb-2 text-[10px] tracking-[0.18em] text-slate-500">SLOTS</div>
                  <div className="grid grid-cols-3 gap-2">
                    {task.slots.map(slot => (
                      <div key={slot.id} className={`rounded-lg border px-2 py-2 ${slot.status === 'blocked' ? 'border-rose-400/25 bg-rose-400/5' : slot.status === 'pending' ? 'border-amber-400/25 bg-amber-400/5' : 'border-cyan-400/20 bg-cyan-400/5'}`}>
                        <div className="font-mono text-[9px] text-slate-500">{slot.role}</div>
                        <div className="mt-1 truncate text-[11px] text-slate-200">{slot.mounted}</div>
                        <div className="mt-1 font-mono text-[9px] text-slate-500">{slot.status}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-lg border border-emerald-400/15 bg-emerald-400/5 p-3">
                    <div className="text-[10px] tracking-[0.18em] text-emerald-200/80">ACCEPTANCE</div>
                    <div className="mt-2 space-y-1">
                      {task.acceptance.criteria.slice(0, 3).map(item => <div key={item} className="text-[11px] leading-4 text-slate-300">{item}</div>)}
                    </div>
                  </div>
                  <div className="rounded-lg border border-violet-400/15 bg-violet-400/5 p-3">
                    <div className="text-[10px] tracking-[0.18em] text-violet-200/80">CONSTRAINTS</div>
                    <div className="mt-2 space-y-1">
                      {task.constraints.slice(0, 3).map(item => <div key={item} className="text-[11px] leading-4 text-slate-300">{item}</div>)}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
        })}
      </div>
    </Panel>
  );
}

function BpsMiniBlock({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="min-w-0 rounded-lg border border-white/10 bg-black/25 px-3 py-2">
      <div className="text-[10px] tracking-[0.16em] text-slate-600">{label}</div>
      <div className="mt-1 truncate font-mono text-[11px] text-slate-200">{value}</div>
      <div className="mt-1 line-clamp-2 text-[10px] leading-4 text-slate-500">{detail}</div>
    </div>
  );
}

export function CapsuleStateTimeline({ currentState }: { currentState: string }) {
  const main = ['demand_pending', 'service_assessing', 'provider_matching', 'provider_admission', 'task_decomposing', 'pre_execution_assessing', 'executing', 'pr_reviewing', 'settling', 'residue_checking', 'archived'];
  const branches = ['need_clarification', 'blocked', 'service_retry', 'governance_intervention', 'frozen', 'failed'];
  const currentIndex = main.indexOf(currentState);
  return (
    <Panel title="非线性状态机" icon={Workflow} right={<CapsuleStatusBadge state={currentState as never} size="sm" />}>
      <div className="space-y-4">
        <div className="grid grid-cols-11 gap-1">
          {main.map((state, index) => {
            const active = state === currentState;
            const done = currentIndex >= index && currentIndex !== -1;
            return (
              <div key={state} className="flex flex-col items-center gap-2">
                <div className={`h-2 w-full rounded-full ${active ? 'bg-cyan-300 shadow-[0_0_14px_rgba(103,232,249,0.55)]' : done ? 'bg-cyan-500/45' : 'bg-white/10'}`} />
                <div className={`text-center text-[10px] leading-4 ${active ? 'text-cyan-100' : done ? 'text-slate-300' : 'text-slate-600'}`}>{getStateText(state as never)}</div>
              </div>
            );
          })}
        </div>
        <div className="rounded-xl border border-white/10 bg-black/20 p-3">
          <div className="mb-2 text-[10px] tracking-[0.18em] text-slate-500">异常 / 回跳分支</div>
          <div className="flex flex-wrap gap-2">
            {branches.map(state => <CapsuleStatusBadge key={state} state={state as never} size="sm" />)}
          </div>
        </div>
      </div>
    </Panel>
  );
}

export function CapsuleGsFeePanel({ capsule }: { capsule: Capsule }) {
  const fee = capsule.gsFee;
  return (
    <Panel title="GS 费账单" icon={ReceiptText} right={<span className="font-mono text-xs text-amber-200">{fee.total} {fee.unit}</span>}>
      <div className="space-y-2 text-sm">
        {[
          ['甲乙交易额', `${fee.transactionAmount} ${fee.unit}`],
          ['交易抽成比例', `${fee.transactionRate}%`],
          ['交易抽成 GS 费', `${fee.transactionFee} ${fee.unit}`],
          ['认证服务费用', `${fee.serviceFee} ${fee.unit}`],
          ['认证治理费用', `${fee.governanceFee} ${fee.unit}`],
          ['上报状态', fee.reportStatus === 'reported' ? '已上报 SMC' : fee.reportStatus === 'failed' ? '上报失败' : '待上报']
        ].map(([k, v]) => (
          <div key={k} className="flex items-center justify-between border-b border-white/5 pb-2 text-slate-400 last:border-none last:pb-0">
            <span>{k}</span>
            <span className="font-mono text-slate-100">{v}</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

export function CapsuleEvidencePanel({ capsule }: { capsule: Capsule }) {
  return (
    <Panel title="Evidence / Credit / Residue" icon={FileCheck2}>
      <div className="grid grid-cols-3 gap-3">
        <div className="space-y-2">
          <div className="text-[10px] tracking-[0.18em] text-slate-500">EVIDENCE</div>
          {capsule.evidence.map(e => (
            <div key={e.id} className="rounded-lg border border-white/10 bg-black/20 px-3 py-2">
              <div className="text-xs text-slate-100">{e.title}</div>
              <div className="mt-1 font-mono text-[10px] text-slate-500">{e.type} · {e.status}</div>
            </div>
          ))}
        </div>
        <div className="space-y-2">
          <div className="text-[10px] tracking-[0.18em] text-slate-500">RESIDUE</div>
          {capsule.residue.map(r => (
            <div key={r.type} className="rounded-lg border border-white/10 bg-black/20 px-3 py-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-100">{r.type}</span>
                <span className="font-mono text-xs text-cyan-200">{r.count}</span>
              </div>
              <div className="mt-1 font-mono text-[10px] text-slate-500">{r.status}</div>
            </div>
          ))}
        </div>
        <div className="space-y-2">
          <div className="text-[10px] tracking-[0.18em] text-slate-500">RULE PROPOSALS</div>
          {capsule.ruleProposals.length === 0 ? (
            <div className="rounded-lg border border-white/10 bg-black/20 px-3 py-6 text-center text-xs text-slate-500">暂无规则提议</div>
          ) : capsule.ruleProposals.map(rule => (
            <div key={rule.id} className="rounded-lg border border-violet-400/20 bg-violet-400/5 px-3 py-2">
              <div className="text-xs leading-5 text-slate-100">{rule.title}</div>
              <div className="mt-1 font-mono text-[10px] text-violet-200">{rule.proposer} · {rule.status}</div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

export function CapsuleServiceGovernancePanel({ capsule }: { capsule: Capsule }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <Panel title="认证服务判断" icon={ShieldCheck} right={<span className="font-mono text-xs text-violet-200">{capsule.serviceAssessment.result}</span>}>
        <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
          <span>confidence</span>
          <span className="font-mono text-violet-200">{Math.round(capsule.serviceAssessment.confidence * 100)}%</span>
        </div>
        <div className="space-y-2">
          {capsule.serviceAssessment.constraints.map(item => <div key={item} className="rounded-lg border border-violet-400/15 bg-violet-400/5 px-3 py-2 text-xs leading-5 text-slate-300">{item}</div>)}
        </div>
      </Panel>
      <Panel title="治理状态" icon={Gavel} right={<span className="font-mono text-xs text-rose-200">{capsule.governanceCase.status}</span>}>
        <div className="space-y-3 text-sm">
          <div>
            <div className="text-[10px] tracking-[0.18em] text-slate-500">争议焦点</div>
            <div className="mt-1 text-slate-100">{capsule.governanceCase.disputeFocus}</div>
          </div>
          <div>
            <div className="text-[10px] tracking-[0.18em] text-slate-500">裁决结果</div>
            <div className="mt-1 text-slate-100">{capsule.governanceCase.rulingResult}</div>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-black/20 px-3 py-2">
            <span className="text-xs text-slate-400">建议回跳</span>
            <CapsuleStatusBadge state={capsule.governanceCase.suggestedNextState} size="sm" />
          </div>
        </div>
      </Panel>
    </div>
  );
}

export function MiniTaskOrbit({ tasks }: { tasks: CapsuleTaskBubble[] }) {
  return (
    <div className="absolute inset-0">
      {tasks.map((task, index) => {
        const positions = [
          'left-[11%] top-[46%]',
          'right-[12%] top-[46%]',
          'left-[30%] bottom-[14%]',
          'right-[30%] bottom-[14%]',
          'left-[45%] top-[14%]'
        ];
        return (
          <div key={task.id} className={`absolute ${positions[index % positions.length]} h-16 w-16 rounded-full border border-cyan-300/30 bg-cyan-300/10 shadow-[0_0_24px_rgba(34,211,238,0.14)] flex items-center justify-center`}> 
            <div className="text-center">
              <div className="font-mono text-[10px] text-cyan-100">T{index + 1}</div>
              <div className="mt-0.5 text-[9px] text-slate-400">{task.progress}%</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
