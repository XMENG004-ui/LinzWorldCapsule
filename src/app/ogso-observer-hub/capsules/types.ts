export type CapsuleLifecycleState = 'draft' | 'produced' | 'active' | 'reviewing' | 'dissolving' | 'archived';

export type CapsuleBusinessState =
  | 'demand_pending'
  | 'service_assessing'
  | 'provider_matching'
  | 'provider_admission'
  | 'task_decomposing'
  | 'pre_execution_assessing'
  | 'executing'
  | 'pr_reviewing'
  | 'settling'
  | 'residue_checking'
  | 'archived'
  | 'need_clarification'
  | 'blocked'
  | 'service_retry'
  | 'governance_intervention'
  | 'frozen'
  | 'failed';

export type ParticipantRole = 'client' | 'provider' | 'service' | 'governance' | 'm_module' | 'smc';

export type ParticipantStatus = 'online' | 'working' | 'standby' | 'reviewing' | 'intervening' | 'archived';

export type CapsuleParticipant = {
  id: string;
  name: string;
  role: ParticipantRole;
  status: ParticipantStatus;
  currentDuty: string;
  confidence?: number;
};

export type CapsuleTaskBubble = {
  id: string;
  name: string;
  goal: string;
  state: CapsuleBusinessState | CapsuleLifecycleState | 'need_fix';
  owner: string;
  parentBubbleId: string;
  membrane: {
    boundary: string;
    governance: 'low' | 'medium' | 'high';
    economics: string;
  };
  slots: Array<{
    id: string;
    role: string;
    mounted: string;
    status: 'mounted' | 'pending' | 'blocked';
  }>;
  acceptance: {
    criteria: string[];
    requiredEvidenceTypes: CapsuleEvidence['type'][];
  };
  constraints: string[];
  requiredAction: string;
  residuePlan: CapsuleResidue['type'][];
  evidenceCount: number;
  creditGenerated: boolean;
  progress: number;
  riskLevel: 'low' | 'medium' | 'high';
};

export type CapsuleEvent = {
  id: string;
  time: string;
  type: 'state' | 'service' | 'governance' | 'evidence' | 'gs_fee' | 'smc' | 'task' | 'rule';
  actor: string;
  title: string;
  detail: string;
  relatedRefs: string[];
  severity: 'info' | 'success' | 'warning' | 'danger';
};

export type CapsuleGsFee = {
  transactionAmount: number;
  transactionRate: number;
  transactionFee: number;
  serviceFee: number;
  governanceFee: number;
  total: number;
  unit: string;
  reportStatus: 'pending' | 'reported' | 'failed';
};

export type CapsuleEvidence = {
  id: string;
  type: 'artifact' | 'review' | 'test' | 'log' | 'metric' | 'human_approval' | 'governance_ruling';
  title: string;
  status: 'complete' | 'pending' | 'suspicious';
};

export type CapsuleRuleProposal = {
  id: string;
  title: string;
  proposer: string;
  status: 'screening' | 'reported' | 'duplicated' | 'rejected';
};

export type CapsuleResidue = {
  type: 'evidence' | 'credit' | 'rule' | 'template' | 'memory';
  count: number;
  status: 'pending' | 'generated' | 'not_required';
};

export type GovernanceCase = {
  id: string;
  caseType: string;
  status: 'none' | 'active' | 'resolved';
  disputeFocus: string;
  rulingResult: string;
  suggestedNextState: CapsuleBusinessState;
};

export type ServiceAssessment = {
  result: 'allow' | 'allow_with_constraints' | 'need_clarification' | 'reject';
  confidence: number;
  constraints: string[];
  riskPoints: string[];
};

export type Capsule = {
  id: string;
  name: string;
  description: string;
  currentState: CapsuleBusinessState;
  lifecycleState: CapsuleLifecycleState;
  riskLevel: 'low' | 'medium' | 'high';
  budget: number;
  unit: string;
  createdAt: string;
  expectedDuration: string;
  client: string;
  provider: string;
  serviceSpirit: string;
  governanceSpirit: string;
  taskBubbles: CapsuleTaskBubble[];
  participants: CapsuleParticipant[];
  events: CapsuleEvent[];
  gsFee: CapsuleGsFee;
  evidence: CapsuleEvidence[];
  ruleProposals: CapsuleRuleProposal[];
  residue: CapsuleResidue[];
  governanceCase: GovernanceCase;
  serviceAssessment: ServiceAssessment;
};
