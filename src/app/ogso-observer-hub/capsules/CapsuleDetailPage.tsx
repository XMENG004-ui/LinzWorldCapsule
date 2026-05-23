import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Capsule } from './types';
import { CapsuleStatusBadge } from './CapsuleStatus';
import { CapsuleVisualCore } from './CapsuleVisualCore';
import { CapsuleEventStream, CapsuleEvidencePanel, CapsuleGsFeePanel, CapsuleParticipantsPanel, CapsuleServiceGovernancePanel, CapsuleStateTimeline, CapsuleTaskPanel } from './CapsulePanels';

export function CapsuleDetailPage({ capsule, onBack }: { capsule: Capsule; onBack: () => void }) {
  return (
    <div className="h-full overflow-hidden bg-black text-slate-200">
      <div className="flex h-full flex-col p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-400 transition-colors hover:border-cyan-300/30 hover:text-cyan-100">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div>
              <div className="text-[10px] tracking-[0.32em] text-cyan-300">CAPSULE DETAIL</div>
              <h1 className="mt-1 text-2xl font-semibold text-slate-100">{capsule.name}</h1>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <CapsuleStatusBadge state={capsule.currentState} />
            <span className="max-w-48 overflow-hidden text-ellipsis whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-slate-400">{capsule.id}</span>
          </div>
        </div>

        <div className="mt-5 grid min-h-0 flex-1 grid-cols-[1fr_390px] gap-5 overflow-hidden">
          <div className="min-h-0 overflow-y-auto pr-1">
            <div className="space-y-5">
              <CapsuleVisualCore capsule={capsule} />
              <CapsuleStateTimeline currentState={capsule.currentState} />
              <CapsuleServiceGovernancePanel capsule={capsule} />
              <CapsuleParticipantsPanel participants={capsule.participants} />
              <CapsuleTaskPanel tasks={capsule.taskBubbles} />
              <CapsuleEvidencePanel capsule={capsule} />
            </div>
          </div>
          <div className="min-h-0 space-y-5 overflow-y-auto pr-1">
            <CapsuleGsFeePanel capsule={capsule} />
            <CapsuleEventStream events={capsule.events} />
          </div>
        </div>
      </div>
    </div>
  );
}
