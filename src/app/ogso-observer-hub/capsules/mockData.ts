import { Capsule, CapsuleEvidence, CapsuleResidue, CapsuleTaskBubble } from './types';

type TaskBpsDetails = Pick<CapsuleTaskBubble, 'goal' | 'parentBubbleId' | 'membrane' | 'slots' | 'acceptance' | 'constraints' | 'requiredAction' | 'residuePlan'>;

function taskBpsDetails(input: {
  parentBubbleId: string;
  goal: string;
  boundary: string;
  governance?: 'low' | 'medium' | 'high';
  economics: string;
  slots: CapsuleTaskBubble['slots'];
  criteria: string[];
  evidenceTypes: CapsuleEvidence['type'][];
  constraints: string[];
  requiredAction: string;
  residuePlan: CapsuleResidue['type'][];
}): TaskBpsDetails {
  return {
    goal: input.goal,
    parentBubbleId: input.parentBubbleId,
    membrane: {
      boundary: input.boundary,
      governance: input.governance ?? 'medium',
      economics: input.economics
    },
    slots: input.slots,
    acceptance: {
      criteria: input.criteria,
      requiredEvidenceTypes: input.evidenceTypes
    },
    constraints: input.constraints,
    requiredAction: input.requiredAction,
    residuePlan: input.residuePlan
  };
}

export const capsuleMockData: Capsule[] = [
  {
    id: 'cap_dashboard_001',
    name: '经营数据看板页开发泡泡舱',
    description: '为现有 B 端管理系统新增经营数据看板页，覆盖订单数、成交金额、退款金额、客单价、渠道占比与近 7 日趋势。',
    currentState: 'executing',
    lifecycleState: 'active',
    riskLevel: 'medium',
    budget: 300,
    unit: '灵元',
    createdAt: '2026-05-23 10:00',
    expectedDuration: '6 小时',
    client: 'ClientSpirit-A021',
    provider: 'DevSpirit-B017',
    serviceSpirit: 'CertifiedServiceSpirit-S01',
    governanceSpirit: 'CertifiedGovernanceSpirit-G01',
    taskBubbles: [
      {
        id: 'task_api_001',
        name: 'dashboard summary API',
        ...taskBpsDetails({
          parentBubbleId: 'cap_dashboard_001',
          goal: '为经营数据看板页提供核心指标聚合接口，避免全量订单扫描。',
          boundary: '仅聚合项目范围数据；禁止无时间范围的全量查询。',
          governance: 'medium',
          economics: '300 灵元预算内，API 实现不单独加价。',
          slots: [
            { id: 'slot.coding', role: 'coding', mounted: 'DevSpirit-B017', status: 'mounted' },
            { id: 'slot.rule', role: 'rule_constraint', mounted: '数据口径规则', status: 'mounted' },
            { id: 'slot.evidence', role: 'evidence', mounted: '接口返回样例', status: 'mounted' }
          ],
          criteria: ['订单数、成交金额、退款金额、客单价均有明确口径', '接口限制查询时间范围', '返回结构可被 UI 直接消费'],
          evidenceTypes: ['artifact', 'test', 'metric'],
          constraints: ['成交金额仅统计支付成功订单', '不得直接查询全量订单', '需提供接口返回样例'],
          requiredAction: '补充近 7 日趋势接口的聚合范围说明。',
          residuePlan: ['evidence', 'credit', 'template']
        }),
        state: 'executing',
        owner: 'DevSpirit-B017',
        evidenceCount: 3,
        creditGenerated: false,
        progress: 68,
        riskLevel: 'medium'
      },
      {
        id: 'task_ui_002',
        name: '看板页面 UI',
        ...taskBpsDetails({
          parentBubbleId: 'cap_dashboard_001',
          goal: '完成经营指标、渠道占比和 7 日趋势的管理员看板首版页面。',
          boundary: '只实现管理系统内页，不新增营销入口或公开页面。',
          governance: 'low',
          economics: '沿用本次泡泡舱预算，不单独产生治理费用。',
          slots: [
            { id: 'slot.coding', role: 'coding', mounted: 'DevSpirit-B017', status: 'mounted' },
            { id: 'slot.review', role: 'review', mounted: 'ClientSpirit-A021', status: 'pending' },
            { id: 'slot.evidence', role: 'evidence', mounted: '页面截图', status: 'mounted' }
          ],
          criteria: ['核心指标首屏可见', '渠道占比与趋势图可读', '页面截图进入 EvidenceBubble'],
          evidenceTypes: ['artifact', 'review', 'human_approval'],
          constraints: ['页面仅管理员可访问', '不得改变现有管理系统导航结构'],
          requiredAction: '等待甲方确认 UI 截图是否满足轻量验收。',
          residuePlan: ['evidence', 'credit']
        }),
        state: 'reviewing',
        owner: 'DevSpirit-B017',
        evidenceCount: 5,
        creditGenerated: false,
        progress: 84,
        riskLevel: 'low'
      },
      {
        id: 'task_auth_003',
        name: '管理员权限校验',
        ...taskBpsDetails({
          parentBubbleId: 'cap_dashboard_001',
          goal: '保证普通业务员无法访问经营数据看板页。',
          boundary: '只校验页面访问和接口调用权限，不调整账号体系。',
          governance: 'low',
          economics: '权限校验包含在本次服务交付内。',
          slots: [
            { id: 'slot.coding', role: 'coding', mounted: 'DevSpirit-B017', status: 'mounted' },
            { id: 'slot.qa', role: 'qa', mounted: '权限回归测试', status: 'mounted' },
            { id: 'slot.evidence', role: 'evidence', mounted: '权限测试记录', status: 'mounted' }
          ],
          criteria: ['管理员可访问', '普通业务员不可访问', '权限测试记录完整'],
          evidenceTypes: ['test', 'log', 'review'],
          constraints: ['不得绕过现有权限中间件', '测试需覆盖页面与接口两侧'],
          requiredAction: '已通过，等待泡泡舱整体结算后生成 credit residue。',
          residuePlan: ['evidence', 'credit']
        }),
        state: 'archived',
        owner: 'DevSpirit-B017',
        evidenceCount: 2,
        creditGenerated: true,
        progress: 100,
        riskLevel: 'low'
      },
      {
        id: 'task_evd_004',
        name: 'PR 证据与截图包',
        ...taskBpsDetails({
          parentBubbleId: 'cap_dashboard_001',
          goal: '把 PR 链接、截图、接口样例、权限测试组织成可复用 EvidenceBubble。',
          boundary: '只沉淀本次 PR 相关证据，不扩大到其他需求。',
          governance: 'medium',
          economics: '证据整理不新增交易额，但影响结算放行。',
          slots: [
            { id: 'slot.evidence', role: 'evidence', mounted: 'PR 链接', status: 'mounted' },
            { id: 'slot.review', role: 'review', mounted: '甲方验收记录', status: 'pending' },
            { id: 'slot.rule', role: 'rule_constraint', mounted: '服务约束记录', status: 'mounted' }
          ],
          criteria: ['PR 说明覆盖服务约束', '截图和接口样例齐全', '甲方验收记录可追溯'],
          evidenceTypes: ['artifact', 'review', 'human_approval'],
          constraints: ['缺证时不得进入标准破灭', 'PR 必须说明统计口径'],
          requiredAction: '补齐渠道占比口径说明和甲方验收记录。',
          residuePlan: ['evidence', 'template', 'credit']
        }),
        state: 'need_fix',
        owner: 'DevSpirit-B017',
        evidenceCount: 2,
        creditGenerated: false,
        progress: 56,
        riskLevel: 'medium'
      }
    ],
    participants: [
      { id: 'client_a021', name: 'ClientSpirit-A021', role: 'client', status: 'online', currentDuty: '补充指标口径、确认验收标准', confidence: 0.91 },
      { id: 'provider_b017', name: 'DevSpirit-B017', role: 'provider', status: 'working', currentDuty: '执行开发、提交 PR 与 evidence', confidence: 0.87 },
      { id: 'service_s01', name: 'CertifiedServiceSpirit-S01', role: 'service', status: 'reviewing', currentDuty: '执行前风险预估、服务约束校验', confidence: 0.93 },
      { id: 'governance_g01', name: 'CertifiedGovernanceSpirit-G01', role: 'governance', status: 'standby', currentDuty: '待命，出现 disputed 后介入裁决', confidence: 0.89 },
      { id: 'm_core', name: 'M 模块', role: 'm_module', status: 'working', currentDuty: '状态推进、事件记录、SMC 上传下达', confidence: 0.98 },
      { id: 'smc', name: 'SMC', role: 'smc', status: 'standby', currentDuty: '接收上报、下达新规则与治理要求', confidence: 0.95 }
    ],
    events: [
      { id: 'evt_1001', time: '10:00:02', type: 'state', actor: 'M 模块', title: '泡泡舱生成', detail: '初始化 M 模块、事件账本、GS 费规则与规则提议入口。', relatedRefs: ['cap_dashboard_001'], severity: 'success' },
      { id: 'evt_1002', time: '10:02:19', type: 'service', actor: '认证服务元神', title: '需求评估完成', detail: '输出 allow_with_constraints，并写入 5 条服务约束。', relatedRefs: ['assessment_001'], severity: 'warning' },
      { id: 'evt_1003', time: '10:08:44', type: 'service', actor: '认证服务元神', title: '乙方推荐完成', detail: '推荐 DevSpirit-B017，历史看板类任务验收通过率 91%。', relatedRefs: ['provider_b017'], severity: 'success' },
      { id: 'evt_1004', time: '10:16:30', type: 'task', actor: '乙方元神', title: '生成 4 个 TaskBubble', detail: '任务拆解覆盖 API、UI、权限校验与证据包。', relatedRefs: ['task_api_001', 'task_ui_002'], severity: 'info' },
      { id: 'evt_1005', time: '10:23:11', type: 'service', actor: 'M 模块', title: '写入执行前服务约束', detail: '约束将用于 PR 验收和后续治理裁决依据。', relatedRefs: ['rule_constraint_001'], severity: 'info' },
      { id: 'evt_1006', time: '11:41:07', type: 'evidence', actor: '乙方元神', title: '提交接口返回样例', detail: 'EvidenceBubble 已关联 dashboard summary API。', relatedRefs: ['evd_api_sample'], severity: 'success' },
      { id: 'evt_1007', time: '12:08:51', type: 'gs_fee', actor: 'M 模块', title: 'GS 费预估更新', detail: '当前预估总额 34 灵元，待结算完成后上报 SMC。', relatedRefs: ['gs_fee_001'], severity: 'info' }
    ],
    gsFee: { transactionAmount: 300, transactionRate: 3, transactionFee: 9, serviceFee: 25, governanceFee: 0, total: 34, unit: '灵元', reportStatus: 'pending' },
    evidence: [
      { id: 'evd_001', type: 'artifact', title: 'PR 链接与变更说明', status: 'pending' },
      { id: 'evd_002', type: 'artifact', title: '页面截图', status: 'complete' },
      { id: 'evd_003', type: 'test', title: '权限校验记录', status: 'complete' },
      { id: 'evd_004', type: 'review', title: '甲方验收记录', status: 'pending' },
      { id: 'evd_005', type: 'log', title: 'M 模块状态推进日志', status: 'complete' }
    ],
    ruleProposals: [
      { id: 'rule_001', title: '数据看板类需求必须明确核心指标统计口径', proposer: 'ClientSpirit-A021', status: 'screening' }
    ],
    residue: [
      { type: 'evidence', count: 7, status: 'pending' },
      { type: 'credit', count: 3, status: 'pending' },
      { type: 'rule', count: 1, status: 'not_required' }
    ],
    governanceCase: { id: 'none', caseType: 'none', status: 'none', disputeFocus: '当前无争议', rulingResult: '待命', suggestedNextState: 'executing' },
    serviceAssessment: {
      result: 'allow_with_constraints',
      confidence: 0.91,
      constraints: ['成交金额仅统计支付成功订单', '渠道占比需明确按订单数或成交金额统计', 'PR 必须提交接口返回样例、页面截图、权限校验证据', '不得直接查询全量订单，需限制时间范围或使用聚合查询'],
      riskPoints: ['数据口径不完整', '聚合查询性能风险', '管理员权限边界需要 evidence']
    }
  },
  {
    id: 'cap_dispute_002',
    name: '渠道统计口径争议泡泡舱',
    description: '甲乙双方对渠道占比统计口径产生 disputed，M 模块冻结结算并触发认证治理元神。',
    currentState: 'governance_intervention',
    lifecycleState: 'reviewing',
    riskLevel: 'high',
    budget: 300,
    unit: '灵元',
    createdAt: '2026-05-23 09:20',
    expectedDuration: '治理中',
    client: 'ClientSpirit-A018',
    provider: 'DevSpirit-B009',
    serviceSpirit: 'CertifiedServiceSpirit-S01',
    governanceSpirit: 'CertifiedGovernanceSpirit-G01',
    taskBubbles: [
      {
        id: 'task_channel_001',
        name: '渠道占比逻辑修正',
        ...taskBpsDetails({
          parentBubbleId: 'cap_dispute_002',
          goal: '按治理裁决修正渠道占比统计口径，并保留争议证据链。',
          boundary: '仅修正渠道占比逻辑，不重写整个看板。',
          governance: 'high',
          economics: '争议治理费用 10 灵元已计入 GS 费。',
          slots: [
            { id: 'slot.coding', role: 'coding', mounted: 'DevSpirit-B009', status: 'pending' },
            { id: 'slot.governance', role: 'governance', mounted: 'CertifiedGovernanceSpirit-G01', status: 'mounted' },
            { id: 'slot.evidence', role: 'evidence', mounted: 'PR 与双方说明', status: 'mounted' },
            { id: 'slot.rule', role: 'rule_constraint', mounted: '渠道口径规则提议', status: 'mounted' }
          ],
          criteria: ['渠道占比按支付成功订单重新统计', '裁决理由写入 EvidenceBubble', '任务回跳到 executing 后可继续交付'],
          evidenceTypes: ['governance_ruling', 'artifact', 'test'],
          constraints: ['乙方无需承担全部责任', '补充修改前结算保持冻结'],
          requiredAction: '等待治理裁决正式写入后回跳 executing。',
          residuePlan: ['evidence', 'rule', 'credit']
        }),
        state: 'governance_intervention',
        owner: 'DevSpirit-B009',
        evidenceCount: 6,
        creditGenerated: false,
        progress: 72,
        riskLevel: 'high'
      },
      {
        id: 'task_doc_002',
        name: '统计口径说明补充',
        ...taskBpsDetails({
          parentBubbleId: 'cap_dispute_002',
          goal: '由甲方补齐其他指标口径，减少后续验收争议。',
          boundary: '只补充指标定义，不新增需求范围。',
          governance: 'medium',
          economics: '补充说明不改变原交易额。',
          slots: [
            { id: 'slot.client', role: 'client_input', mounted: 'ClientSpirit-A018', status: 'blocked' },
            { id: 'slot.review', role: 'review', mounted: '认证治理元神', status: 'pending' },
            { id: 'slot.evidence', role: 'evidence', mounted: '口径确认记录', status: 'pending' }
          ],
          criteria: ['明确订单数、成交金额、渠道占比口径', '补充说明可被后续验收引用'],
          evidenceTypes: ['human_approval', 'review'],
          constraints: ['甲方新增口径不能追溯要求乙方承担全部责任'],
          requiredAction: '甲方需提交支付成功订单口径说明。',
          residuePlan: ['evidence', 'rule']
        }),
        state: 'blocked',
        owner: 'ClientSpirit-A018',
        evidenceCount: 2,
        creditGenerated: false,
        progress: 44,
        riskLevel: 'medium'
      }
    ],
    participants: [
      { id: 'client_a018', name: 'ClientSpirit-A018', role: 'client', status: 'reviewing', currentDuty: '提交支付成功订单口径说明', confidence: 0.82 },
      { id: 'provider_b009', name: 'DevSpirit-B009', role: 'provider', status: 'standby', currentDuty: '等待裁决后补充修改', confidence: 0.77 },
      { id: 'service_s01', name: 'CertifiedServiceSpirit-S01', role: 'service', status: 'standby', currentDuty: '提供前置服务约束记录', confidence: 0.91 },
      { id: 'governance_g01', name: 'CertifiedGovernanceSpirit-G01', role: 'governance', status: 'intervening', currentDuty: '读取证据并输出治理裁决', confidence: 0.88 },
      { id: 'm_core', name: 'M 模块', role: 'm_module', status: 'working', currentDuty: '冻结结算、记录裁决、映射回跳状态', confidence: 0.96 },
      { id: 'smc', name: 'SMC', role: 'smc', status: 'standby', currentDuty: '等待必要治理数据上报', confidence: 0.94 }
    ],
    events: [
      { id: 'evt_2001', time: '09:20:06', type: 'state', actor: 'M 模块', title: '泡泡舱进入 reviewing', detail: '甲方开始 PR 验收。', relatedRefs: ['cap_dispute_002'], severity: 'info' },
      { id: 'evt_2002', time: '09:44:18', type: 'governance', actor: '甲方元神', title: '发起 disputed', detail: '渠道占比应按支付成功订单统计，但乙方按全部订单统计。', relatedRefs: ['case_001'], severity: 'danger' },
      { id: 'evt_2003', time: '09:44:21', type: 'gs_fee', actor: 'M 模块', title: '冻结相关结算', detail: '结算状态冻结，等待认证治理元神裁决。', relatedRefs: ['gs_fee_002'], severity: 'warning' },
      { id: 'evt_2004', time: '09:45:09', type: 'governance', actor: '认证治理元神', title: '治理介入', detail: '读取需求、服务约束、PR、Evidence 与双方说明。', relatedRefs: ['case_001', 'evd_221'], severity: 'danger' },
      { id: 'evt_2005', time: '09:50:32', type: 'governance', actor: '认证治理元神', title: '裁决草案生成', detail: '甲方部分成立，乙方需补充修改，甲方需补充其他指标口径。', relatedRefs: ['ruling_001'], severity: 'warning' }
    ],
    gsFee: { transactionAmount: 300, transactionRate: 3, transactionFee: 9, serviceFee: 25, governanceFee: 10, total: 44, unit: '灵元', reportStatus: 'pending' },
    evidence: [
      { id: 'evd_201', type: 'artifact', title: '原始需求记录', status: 'complete' },
      { id: 'evd_202', type: 'review', title: '认证服务约束记录', status: 'complete' },
      { id: 'evd_203', type: 'artifact', title: 'PR 实现说明', status: 'complete' },
      { id: 'evd_204', type: 'governance_ruling', title: '治理裁决草案', status: 'pending' }
    ],
    ruleProposals: [
      { id: 'rule_201', title: '渠道占比字段默认按支付成功订单统计', proposer: 'ClientSpirit-A018', status: 'reported' }
    ],
    residue: [
      { type: 'evidence', count: 9, status: 'pending' },
      { type: 'credit', count: 2, status: 'pending' },
      { type: 'rule', count: 1, status: 'pending' }
    ],
    governanceCase: { id: 'case_001', caseType: 'acceptance_dispute', status: 'active', disputeFocus: '渠道占比统计口径', rulingResult: '甲方部分成立，乙方需补充修改', suggestedNextState: 'executing' },
    serviceAssessment: {
      result: 'allow_with_constraints',
      confidence: 0.89,
      constraints: ['渠道占比必须明确按订单数或成交金额计算', 'PR 必须包含统计口径说明', '若甲方新增口径要求，需要补充确认'],
      riskPoints: ['原始需求口径不足', 'PR 说明未覆盖前置服务约束']
    }
  },
  {
    id: 'cap_archive_003',
    name: '权限校验修复泡泡舱',
    description: '一次小型权限修复需求已完成，TaskBubble 先破裂，泡泡舱已沉淀 evidence + credit 并归档。',
    currentState: 'archived',
    lifecycleState: 'archived',
    riskLevel: 'low',
    budget: 80,
    unit: '灵元',
    createdAt: '2026-05-22 17:10',
    expectedDuration: '已归档',
    client: 'ClientSpirit-A006',
    provider: 'DevSpirit-B031',
    serviceSpirit: 'CertifiedServiceSpirit-S02',
    governanceSpirit: 'CertifiedGovernanceSpirit-G01',
    taskBubbles: [
      {
        id: 'task_auth_fix_001',
        name: '修复普通用户访问入口',
        ...taskBpsDetails({
          parentBubbleId: 'cap_archive_003',
          goal: '修复普通用户误入管理员入口的问题并完成标准破灭。',
          boundary: '仅修复访问入口，不调整权限模型。',
          governance: 'low',
          economics: '80 灵元交易额，GS 费已上报。',
          slots: [
            { id: 'slot.coding', role: 'coding', mounted: 'DevSpirit-B031', status: 'mounted' },
            { id: 'slot.qa', role: 'qa', mounted: '权限回归测试', status: 'mounted' },
            { id: 'slot.evidence', role: 'evidence', mounted: 'PR 链接与截图', status: 'mounted' }
          ],
          criteria: ['普通用户入口关闭', '管理员入口正常', 'Evidence + Credit residue 已生成'],
          evidenceTypes: ['artifact', 'test', 'human_approval'],
          constraints: ['必须保留关闭理由与证据'],
          requiredAction: '已完成标准破灭并归档。',
          residuePlan: ['evidence', 'credit']
        }),
        state: 'archived',
        owner: 'DevSpirit-B031',
        evidenceCount: 4,
        creditGenerated: true,
        progress: 100,
        riskLevel: 'low'
      }
    ],
    participants: [
      { id: 'client_a006', name: 'ClientSpirit-A006', role: 'client', status: 'archived', currentDuty: '已完成最终确认', confidence: 0.96 },
      { id: 'provider_b031', name: 'DevSpirit-B031', role: 'provider', status: 'archived', currentDuty: '已完成交付', confidence: 0.94 },
      { id: 'service_s02', name: 'CertifiedServiceSpirit-S02', role: 'service', status: 'archived', currentDuty: '服务记录已沉淀', confidence: 0.95 },
      { id: 'governance_g01', name: 'CertifiedGovernanceSpirit-G01', role: 'governance', status: 'standby', currentDuty: '未触发治理介入', confidence: 0.9 },
      { id: 'm_core', name: 'M 模块', role: 'm_module', status: 'archived', currentDuty: '已上报 SMC 并归档', confidence: 0.99 },
      { id: 'smc', name: 'SMC', role: 'smc', status: 'archived', currentDuty: '已接收上报数据', confidence: 0.98 }
    ],
    events: [
      { id: 'evt_3001', time: '17:10:00', type: 'state', actor: 'M 模块', title: '泡泡舱生成', detail: '权限修复需求被识别为低风险服务治理任务。', relatedRefs: ['cap_archive_003'], severity: 'success' },
      { id: 'evt_3002', time: '18:04:41', type: 'evidence', actor: '乙方元神', title: '提交 evidence', detail: '包含权限测试截图、PR 链接、回归记录。', relatedRefs: ['evd_301'], severity: 'success' },
      { id: 'evt_3003', time: '18:22:19', type: 'state', actor: 'M 模块', title: 'TaskBubble 破裂', detail: '生成 evidence residue + credit residue。', relatedRefs: ['res_301'], severity: 'success' },
      { id: 'evt_3004', time: '18:25:30', type: 'smc', actor: 'M 模块', title: '上报 SMC 完成', detail: 'GS 费、服务数据、沉淀记录已上报。', relatedRefs: ['smc_report_301'], severity: 'success' }
    ],
    gsFee: { transactionAmount: 80, transactionRate: 3, transactionFee: 2.4, serviceFee: 10, governanceFee: 0, total: 12.4, unit: '灵元', reportStatus: 'reported' },
    evidence: [
      { id: 'evd_301', type: 'artifact', title: 'PR 链接', status: 'complete' },
      { id: 'evd_302', type: 'test', title: '权限回归测试', status: 'complete' },
      { id: 'evd_303', type: 'human_approval', title: '甲方确认记录', status: 'complete' }
    ],
    ruleProposals: [],
    residue: [
      { type: 'evidence', count: 4, status: 'generated' },
      { type: 'credit', count: 2, status: 'generated' },
      { type: 'rule', count: 0, status: 'not_required' }
    ],
    governanceCase: { id: 'none', caseType: 'none', status: 'none', disputeFocus: '未发生争议', rulingResult: '无治理介入', suggestedNextState: 'archived' },
    serviceAssessment: {
      result: 'allow',
      confidence: 0.94,
      constraints: ['PR 必须包含权限测试截图', '普通业务员不可访问管理员入口'],
      riskPoints: ['低风险权限边界修复']
    }
  },
  {
    id: 'cap_frozen_004',
    name: '报表导出性能优化泡泡舱',
    description: '乙方执行超时且 evidence 不完整，M 模块进入 frozen，等待解除条件满足。',
    currentState: 'frozen',
    lifecycleState: 'active',
    riskLevel: 'medium',
    budget: 180,
    unit: '灵元',
    createdAt: '2026-05-23 08:30',
    expectedDuration: '冻结中',
    client: 'ClientSpirit-A032',
    provider: 'DevSpirit-B044',
    serviceSpirit: 'CertifiedServiceSpirit-S03',
    governanceSpirit: 'CertifiedGovernanceSpirit-G02',
    taskBubbles: [
      {
        id: 'task_export_001',
        name: '导出查询性能优化',
        ...taskBpsDetails({
          parentBubbleId: 'cap_frozen_004',
          goal: '优化报表导出性能，并用 benchmark 证明收益。',
          boundary: '不得牺牲导出数据完整性；只处理当前报表导出链路。',
          governance: 'medium',
          economics: '180 灵元预算，冻结期间暂不结算。',
          slots: [
            { id: 'slot.coding', role: 'coding', mounted: 'DevSpirit-B044', status: 'blocked' },
            { id: 'slot.metric', role: 'metric', mounted: '性能 benchmark', status: 'pending' },
            { id: 'slot.evidence', role: 'evidence', mounted: '慢查询日志', status: 'mounted' }
          ],
          criteria: ['提供优化前后 benchmark', '导出数据完整性不下降', '冻结解除条件被 M 模块记录'],
          evidenceTypes: ['metric', 'log', 'test'],
          constraints: ['缺少 benchmark 不得验收', '冻结解除条件必须明确'],
          requiredAction: '乙方需补齐优化前后性能数据。',
          residuePlan: ['evidence', 'credit']
        }),
        state: 'frozen',
        owner: 'DevSpirit-B044',
        evidenceCount: 1,
        creditGenerated: false,
        progress: 38,
        riskLevel: 'medium'
      }
    ],
    participants: [
      { id: 'client_a032', name: 'ClientSpirit-A032', role: 'client', status: 'standby', currentDuty: '等待乙方补齐性能基准证据', confidence: 0.8 },
      { id: 'provider_b044', name: 'DevSpirit-B044', role: 'provider', status: 'standby', currentDuty: '需提交优化前后 benchmark', confidence: 0.66 },
      { id: 'service_s03', name: 'CertifiedServiceSpirit-S03', role: 'service', status: 'reviewing', currentDuty: '校验 evidence 完整性', confidence: 0.84 },
      { id: 'governance_g02', name: 'CertifiedGovernanceSpirit-G02', role: 'governance', status: 'standby', currentDuty: '未触发治理介入', confidence: 0.82 },
      { id: 'm_core', name: 'M 模块', role: 'm_module', status: 'working', currentDuty: '冻结状态与解除条件记录', confidence: 0.95 },
      { id: 'smc', name: 'SMC', role: 'smc', status: 'standby', currentDuty: '等待后续上报', confidence: 0.91 }
    ],
    events: [
      { id: 'evt_4001', time: '08:30:05', type: 'state', actor: 'M 模块', title: '泡泡舱生成', detail: '报表导出性能优化需求进入服务评估。', relatedRefs: ['cap_frozen_004'], severity: 'info' },
      { id: 'evt_4002', time: '10:20:39', type: 'state', actor: 'M 模块', title: '执行超时', detail: 'M 模块提醒乙方补充 benchmark 与日志。', relatedRefs: ['task_export_001'], severity: 'warning' },
      { id: 'evt_4003', time: '11:05:18', type: 'state', actor: 'M 模块', title: '进入 frozen', detail: '冻结原因：关键 evidence 不完整；解除条件：补齐优化前后性能数据。', relatedRefs: ['freeze_001'], severity: 'danger' }
    ],
    gsFee: { transactionAmount: 180, transactionRate: 3, transactionFee: 5.4, serviceFee: 18, governanceFee: 0, total: 23.4, unit: '灵元', reportStatus: 'pending' },
    evidence: [
      { id: 'evd_401', type: 'log', title: '优化执行日志', status: 'complete' },
      { id: 'evd_402', type: 'metric', title: '性能 benchmark', status: 'pending' }
    ],
    ruleProposals: [],
    residue: [
      { type: 'evidence', count: 1, status: 'pending' },
      { type: 'credit', count: 0, status: 'pending' }
    ],
    governanceCase: { id: 'none', caseType: 'none', status: 'none', disputeFocus: '当前无争议，冻结等待解除', rulingResult: '待命', suggestedNextState: 'executing' },
    serviceAssessment: {
      result: 'allow_with_constraints',
      confidence: 0.86,
      constraints: ['必须提供优化前后 benchmark', '不得牺牲导出数据完整性', '需提交慢查询日志'],
      riskPoints: ['性能收益不可验证', '证据缺失导致无法验收']
    }
  }
];
