import React from 'react';
import { CapsuleBusinessState, CapsuleLifecycleState } from './types';

const stateText: Record<string, string> = {
  demand_pending: '需求待处理',
  service_assessing: '认证服务评估中',
  provider_matching: '乙方匹配中',
  provider_admission: '乙方准入中',
  task_decomposing: '任务拆解中',
  pre_execution_assessing: '执行前评估中',
  executing: '执行中',
  pr_reviewing: 'PR 待验收',
  settling: 'GS 费结算中',
  residue_checking: '沉淀检查中',
  archived: '已归档',
  need_clarification: '待澄清',
  blocked: '阻断',
  service_retry: '服务重试',
  governance_intervention: '治理介入',
  frozen: '冻结',
  failed: '失败终止',
  draft: '草稿',
  produced: '已生成',
  active: '运行中',
  reviewing: '验收/复核中',
  dissolving: '破裂沉淀中'
};

const stateClass: Record<string, string> = {
  executing: 'border-cyan-400/40 bg-cyan-400/10 text-cyan-200 shadow-[0_0_18px_rgba(34,211,238,0.12)]',
  active: 'border-cyan-400/40 bg-cyan-400/10 text-cyan-200',
  service_assessing: 'border-violet-400/40 bg-violet-400/10 text-violet-200',
  pre_execution_assessing: 'border-violet-400/40 bg-violet-400/10 text-violet-200',
  provider_matching: 'border-blue-400/40 bg-blue-400/10 text-blue-200',
  provider_admission: 'border-blue-400/40 bg-blue-400/10 text-blue-200',
  task_decomposing: 'border-teal-400/40 bg-teal-400/10 text-teal-200',
  pr_reviewing: 'border-amber-400/40 bg-amber-400/10 text-amber-200',
  reviewing: 'border-amber-400/40 bg-amber-400/10 text-amber-200',
  settling: 'border-emerald-400/40 bg-emerald-400/10 text-emerald-200',
  residue_checking: 'border-emerald-400/40 bg-emerald-400/10 text-emerald-200',
  archived: 'border-slate-500/30 bg-slate-500/10 text-slate-300',
  need_clarification: 'border-yellow-400/40 bg-yellow-400/10 text-yellow-200',
  blocked: 'border-orange-400/50 bg-orange-400/10 text-orange-200',
  service_retry: 'border-fuchsia-400/40 bg-fuchsia-400/10 text-fuchsia-200',
  governance_intervention: 'border-rose-400/50 bg-rose-400/10 text-rose-200 shadow-[0_0_18px_rgba(244,63,94,0.16)]',
  frozen: 'border-sky-200/30 bg-sky-300/10 text-sky-100',
  failed: 'border-red-500/50 bg-red-500/10 text-red-200',
  produced: 'border-indigo-400/40 bg-indigo-400/10 text-indigo-200',
  draft: 'border-slate-500/30 bg-slate-500/10 text-slate-300',
  dissolving: 'border-emerald-300/40 bg-emerald-300/10 text-emerald-100'
};

export function getStateText(state: CapsuleBusinessState | CapsuleLifecycleState | 'need_fix') {
  if (state === 'need_fix') return '退回修改';
  return stateText[state] ?? state;
}

export function getStateClass(state: CapsuleBusinessState | CapsuleLifecycleState | 'need_fix') {
  if (state === 'need_fix') return 'border-amber-400/40 bg-amber-400/10 text-amber-200';
  return stateClass[state] ?? 'border-white/10 bg-white/5 text-slate-300';
}

export function CapsuleStatusBadge({ state, size = 'md' }: { state: CapsuleBusinessState | CapsuleLifecycleState | 'need_fix'; size?: 'sm' | 'md' }) {
  const sizeClass = size === 'sm'
    ? 'h-6 min-w-[4.5rem] max-w-[7.5rem] px-2 text-[10px]'
    : 'h-9 min-w-[5rem] max-w-[8rem] px-3 text-xs';
  const text = getStateText(state);

  return (
    <span
      title={text}
      className={`inline-flex shrink-0 items-center justify-center rounded-full border font-mono leading-none tracking-wide ${sizeClass} ${getStateClass(state)}`}
    >
      <span className="block max-w-full overflow-hidden text-ellipsis whitespace-nowrap">{text}</span>
    </span>
  );
}
