import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowDownUp, BadgeCheck, Gavel, RadioTower, ShieldCheck, Sparkles, Workflow, Zap } from 'lucide-react';
import { Capsule, CapsuleParticipant, CapsuleTaskBubble } from './types';
import { CapsuleStatusBadge } from './CapsuleStatus';

const roleConfig = {
  client: { label: '甲方元神', icon: BadgeCheck, className: 'border-cyan-300/35 bg-cyan-300/12 text-cyan-100', anchor: 'left-[25%] top-[47%]' },
  provider: { label: '乙方元神', icon: Zap, className: 'border-emerald-300/35 bg-emerald-300/12 text-emerald-100', anchor: 'right-[25%] top-[47%]' },
  service: { label: '认证服务元神', icon: ShieldCheck, className: 'border-violet-300/35 bg-violet-300/12 text-violet-100', anchor: 'left-[36%] top-[34%]' },
  governance: { label: '认证治理元神', icon: Gavel, className: 'border-rose-300/35 bg-rose-300/12 text-rose-100', anchor: 'right-[36%] top-[34%]' },
  m_module: { label: 'M 模块', icon: Workflow, className: 'border-amber-300/45 bg-amber-300/16 text-amber-100', anchor: 'left-1/2 top-[52%] -translate-x-1/2' }
} as const;

export function CapsuleVisualCore({ capsule }: { capsule: Capsule }) {
  const isArchived = capsule.currentState === 'archived';
  const isGovernance = capsule.currentState === 'governance_intervention';
  const glow = isArchived ? 'rgba(148,163,184,0.16)' : isGovernance ? 'rgba(244,63,94,0.22)' : 'rgba(34,211,238,0.22)';
  const visibleRoles = capsule.participants.filter(participant => participant.role !== 'smc');

  return (
    <section className="relative min-h-[760px] overflow-hidden rounded-2xl border border-white/10 bg-[#020407] p-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_36%,rgba(8,47,73,0.48),rgba(2,4,7,0.92)_58%,#000_100%)]" />
      <div className="absolute inset-0 opacity-30 bg-[linear-gradient(rgba(103,232,249,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(103,232,249,0.045)_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="absolute inset-x-12 top-24 h-56 rounded-full bg-cyan-300/5 blur-3xl" />

      <div className="relative z-10 flex items-start justify-between gap-6">
        <div>
          <div className="text-[10px] tracking-[0.36em] text-cyan-300">SERVICE GOVERNANCE CAPSULE</div>
          <h2 className="mt-2 text-2xl font-semibold text-slate-100">{capsule.name}</h2>
          <p className="mt-2 max-w-4xl text-sm leading-6 text-slate-400">{capsule.description}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <CapsuleStatusBadge state={capsule.currentState} />
          <span className="font-mono text-[10px] text-slate-500">lifecycle: {capsule.lifecycleState}</span>
        </div>
      </div>

      <div className="relative z-10 mt-6 h-[520px]">
        <motion.div
          className="absolute left-1/2 top-0 z-20 -translate-x-1/2 rounded-2xl border border-blue-400/25 bg-blue-400/10 px-5 py-3 text-center shadow-[0_0_28px_rgba(96,165,250,0.18)]"
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <RadioTower className="mx-auto h-5 w-5 text-blue-200" />
          <div className="mt-1 font-mono text-xs text-blue-100">SMC</div>
          <div className="text-[10px] text-slate-500">规则下达 / 数据上报</div>
        </motion.div>

        <motion.div
          className="absolute left-1/2 top-[74px] z-20 -translate-x-1/2 text-cyan-200"
          animate={{ opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        >
          <ArrowDownUp className="h-7 w-7" />
        </motion.div>

        <motion.div
          className="absolute inset-x-0 top-[100px] h-[328px] rounded-[36px] border border-cyan-300/15 bg-black/20"
          style={{ boxShadow: `0 0 110px ${glow}, inset 0 0 70px rgba(34,211,238,0.08)` }}
          animate={{ opacity: [0.9, 1, 0.9] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="absolute left-5 top-5 z-20 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 font-mono text-[10px] text-cyan-100">
            service governance flow body
          </div>
          <div className="absolute right-5 top-5 z-20 rounded-full border border-white/10 bg-black/30 px-3 py-1 font-mono text-[10px] text-slate-400">
            {capsule.id}
          </div>
          <div className="absolute inset-x-[22%] top-[32%] z-20 h-[168px] rounded-[34px] border border-cyan-200/20 bg-cyan-200/[0.035] shadow-[inset_0_0_32px_rgba(103,232,249,0.10)] backdrop-blur-[1px]">
            <div className="absolute left-4 top-3 rounded-full border border-cyan-200/20 bg-black/35 px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] text-cyan-100/80">
              IN-CAPSULE ROLES
            </div>
            <RoleFlowOverlay isGovernance={isGovernance} />
          </div>
          <div className="absolute inset-x-[27%] top-[47%] z-20 h-px bg-gradient-to-r from-transparent via-cyan-200/70 to-transparent" />
          <Image
            src="/assets/capsule-vessel-ui.png"
            alt=""
            width={1672}
            height={941}
            priority
            className="absolute left-1/2 top-1/2 z-10 h-[390px] w-[100%] -translate-x-1/2 -translate-y-1/2 object-contain opacity-100 drop-shadow-[0_0_34px_rgba(103,232,249,0.34)]"
          />
        </motion.div>

        {visibleRoles.map(participant => (
          <RoleNode key={participant.id} participant={participant} />
        ))}

        <div className="absolute inset-x-6 bottom-0 z-30 grid grid-cols-4 gap-3">
          {capsule.taskBubbles.slice(0, 4).map((task, index) => (
            <TaskDock key={task.id} task={task} index={index} />
          ))}
        </div>
      </div>

      <div className="relative z-10 mt-3 grid grid-cols-5 gap-3">
        {[
          ['预算', `${capsule.budget} ${capsule.unit}`],
          ['GS 费', `${capsule.gsFee.total} ${capsule.unit}`],
          ['TaskBubble', `${capsule.taskBubbles.length} 个`],
          ['Evidence', `${capsule.evidence.length} 条`],
          ['风险等级', capsule.riskLevel]
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-white/10 bg-black/35 px-4 py-3">
            <div className="text-[10px] tracking-[0.18em] text-slate-500">{label}</div>
            <div className="mt-1 font-mono text-sm text-slate-100">{value}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function RoleFlowOverlay({ isGovernance }: { isGovernance: boolean }) {
  return (
    <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 1000 260" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <marker id="flowArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="strokeWidth">
          <path d="M0,0 L8,4 L0,8 Z" fill="rgba(103,232,249,0.72)" />
        </marker>
        <marker id="governanceArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="strokeWidth">
          <path d="M0,0 L8,4 L0,8 Z" fill="rgba(251,113,133,0.78)" />
        </marker>
      </defs>
      <path d="M160 150 C270 150 300 184 390 184" fill="none" stroke="rgba(103,232,249,0.38)" strokeWidth="2" markerEnd="url(#flowArrow)" />
      <path d="M390 184 C448 184 468 184 500 184" fill="none" stroke="rgba(251,191,36,0.42)" strokeWidth="2" markerEnd="url(#flowArrow)" />
      <path d="M500 184 C590 184 626 150 760 150" fill="none" stroke="rgba(103,232,249,0.38)" strokeWidth="2" markerEnd="url(#flowArrow)" />
      <path d="M360 88 C412 112 450 138 500 184" fill="none" stroke="rgba(196,181,253,0.45)" strokeWidth="2" strokeDasharray="6 6" markerEnd="url(#flowArrow)" />
      <path d="M640 88 C590 112 548 138 500 184" fill="none" stroke={isGovernance ? 'rgba(251,113,133,0.62)' : 'rgba(251,113,133,0.30)'} strokeWidth="2" strokeDasharray="6 6" markerEnd="url(#governanceArrow)" />
      <text x="485" y="226" textAnchor="middle" className="fill-slate-500 text-[28px] font-mono tracking-[0.2em]">
        demand · service check · delivery · acceptance
      </text>
      {isGovernance && (
        <text x="640" y="58" textAnchor="middle" className="fill-rose-200 text-[26px] font-mono tracking-[0.18em]">
          disputed → freeze → ruling
        </text>
      )}
    </svg>
  );
}

function RoleNode({ participant }: { participant: CapsuleParticipant }) {
  if (participant.role === 'smc') return null;
  const config = roleConfig[participant.role];
  const Icon = config.icon;

  return (
    <motion.div
      className={`absolute z-30 w-40 rounded-xl border px-3 py-2.5 shadow-[0_0_22px_rgba(2,6,23,0.45)] backdrop-blur-md ${config.className} ${config.anchor}`}
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4" />
          <span className="text-xs font-semibold">{config.label}</span>
        </div>
        <span className="rounded-full bg-black/30 px-2 py-0.5 text-[9px] text-slate-300">{participant.status}</span>
      </div>
      <div className="mt-1.5 truncate font-mono text-[10px] text-slate-100">{participant.name}</div>
      <div className="mt-1 line-clamp-1 text-[10px] leading-4 text-slate-400">{participant.currentDuty}</div>
    </motion.div>
  );
}

function TaskDock({ task, index }: { task: CapsuleTaskBubble; index: number }) {
  const tones = [
    'border-cyan-300/25 bg-cyan-300/[0.07] text-cyan-100',
    'border-violet-300/25 bg-violet-300/[0.07] text-violet-100',
    'border-emerald-300/25 bg-emerald-300/[0.07] text-emerald-100',
    'border-amber-300/25 bg-amber-300/[0.07] text-amber-100'
  ];

  return (
    <div className={`rounded-xl border p-3 shadow-[0_0_24px_rgba(15,23,42,0.35)] backdrop-blur-md ${tones[index % tones.length]}`}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="font-mono text-[10px] opacity-70">TaskBubble</div>
          <div className="mt-1 line-clamp-1 text-xs font-semibold text-slate-100">{task.name}</div>
        </div>
        <span className="rounded-full border border-white/10 bg-black/30 px-2 py-0.5 font-mono text-[10px]">{task.progress}%</span>
      </div>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-black/40">
        <div className="h-full rounded-full bg-current" style={{ width: `${task.progress}%` }} />
      </div>
      <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
        <span>{task.slots.length} slots</span>
        <span>{task.evidenceCount} evidence</span>
      </div>
      <div className="mt-2 flex items-center gap-1 text-[10px] text-slate-500">
        <Sparkles className="h-3 w-3" />
        <span className="truncate">{task.requiredAction}</span>
      </div>
    </div>
  );
}
