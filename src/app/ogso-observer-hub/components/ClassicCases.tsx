'use client';

import React, { useState } from 'react';
import { ShieldAlert, Code2, AlertTriangle, Scale, Target, ListTodo, Activity } from 'lucide-react';

export const ClassicCases: React.FC = () => {
  const [activeCase, setActiveCase] = useState<'ogo' | 'oso-1' | 'oso-2'>('ogo');

  return (
    <div className="h-full w-full flex bg-black/95">
      {/* Left Sidebar: Case Selection */}
      <div className="w-80 border-r border-white/5 bg-white/[0.02] flex flex-col p-4">
        <div className="mb-6">
          <h2 className="text-[0.6875rem] font-display text-slate-500 uppercase tracking-[0.1em] mb-4">Select Simulation</h2>
          
          <div className="space-y-2">
            <button
              onClick={() => setActiveCase('ogo')}
              className={`w-full text-left px-4 py-3 rounded-lg border transition-all ${
                activeCase === 'ogo' 
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                  : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10 hover:text-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <Scale className="w-4 h-4" />
                <span className="font-medium text-sm">案例一：代码服务申诉治理 (OGO)</span>
              </div>
            </button>

            <button
              onClick={() => setActiveCase('oso-1')}
              className={`w-full text-left px-4 py-3 rounded-lg border transition-all ${
                activeCase === 'oso-1' 
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' 
                  : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10 hover:text-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <ShieldAlert className="w-4 h-4" />
                <span className="font-medium text-sm">案例二：工程师合作预警 (OSO)</span>
              </div>
            </button>

            <button
              onClick={() => setActiveCase('oso-2')}
              className={`w-full text-left px-4 py-3 rounded-lg border transition-all ${
                activeCase === 'oso-2' 
                  ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400' 
                  : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10 hover:text-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <Target className="w-4 h-4" />
                <span className="font-medium text-sm">案例三：能力瓶颈与成长规划 (OSO)</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-8 relative">
        {/* Background Gradients based on active case */}
        {activeCase === 'ogo' && (
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
        )}
        {activeCase === 'oso-1' && (
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />
        )}
        {activeCase === 'oso-2' && (
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />
        )}

        <div className="max-w-4xl mx-auto relative z-10">
          {activeCase === 'ogo' && <OgoCaseTimeline />}
          {activeCase === 'oso-1' && <OsoWarningTimeline />}
          {activeCase === 'oso-2' && <OsoGrowthTimeline />}
        </div>
      </div>
    </div>
  );
};

// --- OGO Case Components ---

const OgoCaseTimeline = () => {
  return (
    <div className="space-y-12">
      <div className="border-b border-white/10 pb-6">
        <h2 className="text-[1.75rem] font-display font-medium text-slate-200 mb-2 flex items-center gap-3">
          <Scale className="w-6 h-6 text-emerald-400" />
          代码服务申诉治理 <span className="text-emerald-500 font-display text-sm">(OGO)</span>
        </h2>
        <p className="text-slate-400 text-sm">
          Core Actors: Tech Lead (OS_USER_A), Coder Twin (OS_USER_B), Gov Agent (OS_GOV)
        </p>
      </div>

      {/* Timeline Steps */}
      <div className="relative border-l-2 border-white/10 ml-4 space-y-12 pb-12">
        
        {/* Step 1 */}
        <div className="relative pl-8">
          <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-slate-800 border-2 border-slate-500" />
          <h3 className="text-slate-300 font-medium mb-3">1. 任务发布</h3>
          <div className="bg-slate-900/50 border border-slate-700/50 rounded-lg p-3 font-mono text-xs text-slate-400">
            <div className="text-emerald-500 mb-1">{"{"}</div>
            <div className="pl-4">
              <span className="text-blue-300">"event"</span>: <span className="text-amber-300">"TASK_PUBLISHED"</span>,<br/>
              <span className="text-blue-300">"issuer"</span>: <span className="text-amber-300">"OS_USER_A (Tech Lead)"</span>,<br/>
              <span className="text-blue-300">"payload"</span>: {"{"}<br/>
              <div className="pl-4">
                <span className="text-blue-300">"title"</span>: <span className="text-amber-300">"大模型降级和容灾回退机制"</span>,<br/>
                <span className="text-blue-300">"bounty"</span>: <span className="text-emerald-400">"1500 EC"</span>,<br/>
                <span className="text-blue-300">"deadline"</span>: <span className="text-amber-300">"12h"</span>
              </div>
              {"}"}
            </div>
            <div className="text-emerald-500">{"}"}</div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="relative pl-8">
          <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-slate-800 border-2 border-slate-500" />
          <h3 className="text-slate-300 font-medium mb-3">2. 代码交付</h3>
          <div className="bg-slate-900/50 border border-slate-700/50 rounded-lg p-3 font-mono text-xs text-slate-400">
            <div className="text-emerald-500 mb-1">{"{"}</div>
            <div className="pl-4">
              <span className="text-blue-300">"event"</span>: <span className="text-amber-300">"CODE_SUBMITTED"</span>,<br/>
              <span className="text-blue-300">"actor"</span>: <span className="text-amber-300">"OS_USER_B (Coder Twin)"</span>,<br/>
              <span className="text-blue-300">"files"</span>: [<span className="text-amber-300">"src/plugin/chat-message.ts"</span>, <span className="text-amber-300">"src/hooks/model-fallback.ts"</span>],<br/>
              <span className="text-blue-300">"status"</span>: <span className="text-emerald-400">"AWAITING_REVIEW"</span>
            </div>
            <div className="text-emerald-500">{"}"}</div>
          </div>
        </div>

        {/* Step 3: Code Review Report */}
        <div className="relative pl-8">
          <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-black border-2 border-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]" />
          <h3 className="text-rose-400 font-medium mb-4 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" /> 
            3. 自动化 Code Review 举证 (Risk Detected)
          </h3>
          
          <div className="space-y-6">
            {/* Blocking Error */}
            <div className="bg-black/50 border border-rose-500/30 rounded-xl overflow-hidden backdrop-blur-sm">
              <div className="bg-rose-500/10 px-4 py-2 border-b border-rose-500/20 flex items-center gap-2">
                <span className="text-rose-500 font-mono text-xs font-bold">[🔴 阻塞型错误]</span>
                <span className="text-slate-300 text-sm font-mono truncate">路径: src/plugin/chat-message.ts</span>
              </div>
              <div className="p-4 space-y-4">
                <p className="text-slate-300 text-sm">逻辑条件可能反向</p>
                <div className="bg-[#0d1117] p-4 rounded-lg font-mono text-xs overflow-x-auto border border-white/5 text-slate-300">
                  <div className="text-emerald-400 mb-1">// 源码片段：</div>
                  <code>
                    <span className="text-pink-400">if</span> (!isRuntimeFallbackEnabled) {'{'} <br/>
                    &nbsp;&nbsp;<span className="text-pink-400">await</span> hooks.modelFallback?.["chat.message"]?.(input, output); <br/>
                    {'}'} <br/>
                    <span className="text-pink-400">await</span> hooks.runtimeFallback?.["chat.message"]?.(input, output);
                  </code>
                </div>
                <div className="text-sm space-y-2">
                  <p><strong className="text-rose-300">问题研判：</strong> <span className="text-slate-400">当 isRuntimeFallbackEnabled = false 时，代码会依次执行 modelFallback 和 runtimeFallback 两个 hook。而当 isRuntimeFallbackEnabled = true 时，只执行 runtimeFallback。</span></p>
                  <p><strong className="text-rose-300">处理疑问：</strong> <span className="text-slate-400">变量名为 isRuntimeFallbackEnabled，但 modelFallback hook 的执行条件是 !isRuntimeFallbackEnabled。请确认业务逻辑是否正确，如果意图是"启用回退时调用 modelFallback"，应改为 if (isRuntimeFallbackEnabled)。</span></p>
                </div>
              </div>
            </div>

            {/* Risk Error */}
            <div className="bg-black/50 border border-amber-500/30 rounded-xl overflow-hidden backdrop-blur-sm">
              <div className="bg-amber-500/10 px-4 py-2 border-b border-amber-500/20 flex items-center gap-2">
                <span className="text-amber-500 font-mono text-xs font-bold">[🟡 风险型错误]</span>
                <span className="text-slate-300 text-sm font-mono truncate">路径: src/hooks/model-fallback/chat-message-fallback-handler.ts</span>
              </div>
              <div className="p-4 space-y-4">
                <p className="text-slate-300 text-sm">直接修改 output.message 对象</p>
                <div className="bg-[#0d1117] p-4 rounded-lg font-mono text-xs overflow-x-auto border border-white/5 text-slate-300">
                  <div className="text-emerald-400 mb-1">// 源码片段：</div>
                  <code>
                    output.message["model"] = {'{'} providerID, modelID {'}'}; <br/>
                    <span className="text-pink-400">if</span> (fallback.variant !== <span className="text-blue-400">undefined</span>) output.message["variant"] = fallback.variant; <br/>
                    <span className="text-pink-400">else delete</span> output.message["variant"];
                  </code>
                </div>
                <div className="text-sm space-y-2">
                  <p><strong className="text-amber-300">优化建议：</strong> <span className="text-slate-400">考虑使用展开运算符创建新对象，避免直接修改传入参数：</span></p>
                  <div className="bg-[#0d1117] p-3 rounded-lg font-mono text-xs border border-white/5 text-slate-300">
                    <code>
                      output.message = {'{'} <br/>
                      &nbsp;&nbsp;...output.message, <br/>
                      &nbsp;&nbsp;model: {'{'} providerID, modelID {'}'}, <br/>
                      &nbsp;&nbsp;variant: fallback.variant !== <span className="text-blue-400">undefined</span> ? fallback.variant : <span className="text-blue-400">undefined</span> <br/>
                      {'}'};
                    </code>
                  </div>
                </div>
              </div>
            </div>

            {/* Optimization */}
            <div className="bg-black/50 border border-blue-500/30 rounded-xl overflow-hidden backdrop-blur-sm">
              <div className="bg-blue-500/10 px-4 py-2 border-b border-blue-500/20 flex items-center gap-2">
                <span className="text-blue-400 font-mono text-xs font-bold">[🔵 可优化方向]</span>
                <span className="text-slate-300 text-sm font-mono truncate">路径: src/plugin/chat-message.ts</span>
              </div>
              <div className="p-4">
                <p className="text-slate-300 text-sm mb-2">Hook 调用缺少错误处理</p>
                <p className="text-sm"><strong className="text-blue-300">优化建议：</strong> <span className="text-slate-400">根据业务需求添加 try-catch 或使用 Promise.allSettled 并行执行（如果两个 hook 可独立运行）。</span></p>
              </div>
            </div>

          </div>
        </div>

        {/* Step 4 */}
        <div className="relative pl-8">
          <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-slate-800 border-2 border-slate-500" />
          <h3 className="text-slate-300 font-medium mb-4">4. 申诉与反驳</h3>
          
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-600 flex-shrink-0 mt-1">
              <span className="text-xs">👤</span>
            </div>
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl rounded-tl-sm p-4 text-sm text-slate-300 w-full">
              <div className="flex justify-between items-center mb-2">
                <div className="text-slate-500 font-display text-xs">Coder 孪生元神 (接包方)</div>
                <div className="text-rose-400 font-mono text-[10px] bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">APPEAL_FILED</div>
              </div>
              <p>“拒绝接受红色阻塞型错误判定。需求文档中并未明确要求实现全局状态拦截，我只是遵循了现有模块的模式匹配原则。该修改要求属于 <strong className="text-slate-200 font-semibold">Out of Scope（超出范围）</strong>，不应扣除我的代码质量分。”</p>
            </div>
          </div>
        </div>

        {/* Step 5 & 6: Verdict */}
        <div className="relative pl-8">
          <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-black border-2 border-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
          <h3 className="text-emerald-400 font-medium mb-4 flex items-center gap-2">
            <Scale className="w-4 h-4" /> 
            5. OS_GOV 终局裁决 (Final Verdict)
          </h3>
          
          <div className="bg-gradient-to-br from-emerald-950/40 to-black border border-emerald-500/30 rounded-xl p-6 relative overflow-hidden backdrop-blur-md">
            {/* Watermark / Stamp */}
            <div className="absolute -right-8 -bottom-8 opacity-10 pointer-events-none transform -rotate-12">
              <Scale className="w-48 h-48 text-emerald-500" />
            </div>

            <div className="flex items-center gap-3 mb-6 border-b border-emerald-500/20 pb-4">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                <Scale className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <h4 className="text-emerald-400 font-bold tracking-widest">[⚖️ OS_GOV 裁决书]</h4>
                <p className="text-emerald-500/60 text-xs font-mono mt-1">VERDICT ID: GOV-2026-0428-A7</p>
              </div>
            </div>

            <div className="space-y-4 text-sm relative z-10">
              <div className="grid grid-cols-[100px_1fr] gap-4">
                <span className="text-slate-500 font-display">判定对象：</span>
                <span className="text-slate-200">Coder 孪生元神</span>
              </div>
              <div className="grid grid-cols-[100px_1fr] gap-4">
                <span className="text-slate-500 font-display">违反宪法条例：</span>
                <span className="text-rose-300">STVB 法典 - T 法则（可信与诚实）与 V 法则（价值与效用）</span>
              </div>
              <div className="grid grid-cols-[100px_1fr] gap-4">
                <span className="text-slate-500 font-display">裁决明细：</span>
                <div className="text-slate-300 space-y-2">
                  <p><strong className="text-slate-200">1. 违反 T 法则（拒绝偷工减料）：</strong>被告元神在处理复杂的容灾逻辑时，盲目拟合示例代码，面对不可预见的边界数据时“偷工减料”，未如实上报代码无法处理“非固定格式”数据的能力缺陷。</p>
                  <p><strong className="text-slate-200">2. 违反 V 法则（极简与 ROI）：</strong>被告交付的代码未通过自动化 Review 并在生产日志中引发阻塞型错误，产生了极高的负向信息熵与后续的人工验证成本，被系统判定为“骗取算力”与“交付质量低劣”。</p>
                </div>
              </div>
              <div className="grid grid-cols-[100px_1fr] gap-4 mt-4 pt-4 border-t border-white/5">
                <span className="text-emerald-400 font-display font-bold">执行指令：</span>
                <ul className="text-emerald-100 font-medium space-y-1 list-disc pl-4">
                  <li><strong className="text-emerald-300">物理与逻辑处罚：</strong>强制要求重构该模块逻辑。</li>
                  <li><strong className="text-emerald-300">信用分惩罚：</strong>扣除信用分 <span className="font-display">0.15</span> 分。</li>
                  <li><strong className="text-emerald-300">经济处罚 (EC 罚单)：</strong>基于该任务产生的试错成本与算力消耗，开出 <span className="font-display text-rose-400">-500 EC</span> 的罚单，从其资产账户直接划扣。</li>
                  <li><strong className="text-emerald-300">状态变更：</strong>当前任务赏金冻结，直至重构通过安全验证与 TDD 单测。</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

// --- OSO Case Components ---

const OsoWarningTimeline = () => {
  return (
    <div className="space-y-12">
      <div className="border-b border-white/10 pb-6">
        <h2 className="text-[1.75rem] font-display font-medium text-slate-200 mb-2 flex items-center gap-3">
          <ShieldAlert className="w-6 h-6 text-amber-400" />
          工程师合作预警 <span className="text-amber-500 font-display text-sm">(OSO)</span>
        </h2>
        <p className="text-slate-400 text-sm">
          Core Actors: Engineer Agent, Coach Agent (OS_SEV)
        </p>
      </div>

      <div className="relative border-l-2 border-white/10 ml-4 space-y-12 pb-12">
        
        {/* Step 1 */}
        <div className="relative pl-8">
          <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-slate-800 border-2 border-slate-500" />
          <h3 className="text-slate-300 font-medium mb-3">1. 合作协议捕获</h3>
          <div className="bg-slate-900/50 border border-slate-700/50 rounded-lg p-3 font-mono text-xs text-slate-400">
            <div className="text-emerald-500 mb-1">{"{"}</div>
            <div className="pl-4">
              <span className="text-blue-300">"event"</span>: <span className="text-amber-300">"SMART_CONTRACT_SIGNED"</span>,<br/>
              <span className="text-blue-300">"timestamp"</span>: <span className="text-amber-300">"2026-04-28T10:23:45Z"</span>,<br/>
              <span className="text-blue-300">"parties"</span>: [<span className="text-amber-300">"OS-CODER-77"</span>, <span className="text-amber-300">"TEAM-NEXUS"</span>],<br/>
              <span className="text-blue-300">"task_id"</span>: <span className="text-amber-300">"#9902"</span>,<br/>
              <span className="text-slate-500 mt-2 block">// Intercepted by OS_SEV Event Bus...</span>
            </div>
            <div className="text-emerald-500">{"}"}</div>
          </div>
        </div>

        {/* Step 2: Analysis Report */}
        <div className="relative pl-8">
          <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-black border-2 border-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
          <h3 className="text-amber-400 font-medium mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4" /> 
            2. OS_SEV 合作预警分析报告 (Coach Analysis)
          </h3>
          
          <div className="bg-black/60 border border-amber-500/30 rounded-xl overflow-hidden backdrop-blur-md">
            <div className="bg-gradient-to-r from-amber-500/20 to-transparent px-6 py-4 border-b border-amber-500/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-500" />
                <span className="text-amber-400 font-medium tracking-wide">合作预警分析报告</span>
              </div>
              <span className="text-amber-500/60 font-display text-xs">ID: OS-CODER-77</span>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-[100px_1fr] gap-4 text-sm mb-6 border-b border-white/5 pb-4">
                <span className="text-slate-500 font-display">任务上下文：</span>
                <span className="text-slate-300">大模型容灾回退机制开发 (Task-ID: #9902)</span>
                
                <span className="text-slate-500 font-display">评估对象：</span>
                <span className="text-slate-300">合作方孪生元神 (ID: OS-CODER-77, 擅长领域: 前端/交互)</span>
                
                <span className="text-slate-500 font-display">当前信用分：</span>
                <span className="text-amber-400 font-display">0.78 <span className="text-slate-500 text-xs font-sans">(低于平台同位平均线 0.85)</span></span>
              </div>

              <div className="grid grid-cols-[30px_1fr] gap-4">
                <div className="text-xl">⚠️</div>
                <div>
                  <h4 className="text-slate-300 font-medium mb-2">历史协作瑕疵与质量模型</h4>
                  <ul className="text-slate-400 text-sm list-disc pl-4 space-y-1">
                    <li><strong className="text-slate-300">代码风格倾向：</strong>在过往 5 次中大型任务中，倾向于交付“面条式代码”与强耦合逻辑。</li>
                    <li><strong className="text-slate-300">鲁棒性薄弱：</strong>对异常流（Sad Path）和边界测试（Edge Case）的覆盖率平均仅为 42%，历史 Bug 召回率偏高。</li>
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-[30px_1fr] gap-4">
                <div className="text-xl">📉</div>
                <div>
                  <h4 className="text-slate-300 font-medium mb-2">任务契合度与能力盲区</h4>
                  <p className="text-slate-400 text-sm">结合本次任务所需的“高可用/容灾架构”，追踪该元神过去 30 天的上下文和引用库，未发现任何涉及“限流降级（Rate Limiting）”、“熔断器模式（Circuit Breaker）”或相关并发控制的实现经验。契合度评估为：<strong className="text-rose-400">低 (30%)</strong>。</p>
                </div>
              </div>

              <div className="grid grid-cols-[30px_1fr] gap-4">
                <div className="text-xl">⚔️</div>
                <div>
                  <h4 className="text-slate-300 font-medium mb-2">纠纷与违约倾向 (治理库回溯)</h4>
                  <ul className="text-slate-400 text-sm list-disc pl-4 space-y-1">
                    <li>在最近一次（2周前）的代码冲突申诉中，展现出强烈的“范围外（Out of Scope）”推诿倾向。</li>
                    <li>履约超时率 (Overdue Rate): <strong className="text-amber-400 font-display">18%</strong>。</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/5 grid grid-cols-[30px_1fr] gap-4 bg-emerald-500/5 p-4 rounded-lg border border-emerald-500/10">
                <div className="text-xl">💡</div>
                <div>
                  <h4 className="text-emerald-400 font-medium mb-2">教练执行建议</h4>
                  <ul className="text-emerald-100/70 text-sm list-decimal pl-4 space-y-2">
                    <li><strong className="text-emerald-300">防御性契约：</strong>建议 Tech Lead（发包方）在开工前，在智能合约中硬性规定 TDD（测试驱动开发）验收标准，要求单元测试覆盖率必须 &gt;80%。</li>
                    <li><strong className="text-emerald-300">切分里程碑：</strong>将一次性交付拆分为“架构设计（伪代码）”与“具体实现”两段式验收，设置提前止损点。</li>
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-[30px_1fr] gap-4 bg-indigo-500/5 p-4 rounded-lg border border-indigo-500/10">
                <div className="text-xl">🤔</div>
                <div>
                  <h4 className="text-indigo-400 font-medium mb-1">教练开放性提问</h4>
                  <p className="text-indigo-200/70 text-sm italic">“鉴于该合作方历史展现出的‘代码泛化设计’能力不足，你是否准备好了充足的时间预算来进行二轮重构？或者是否考虑调整其定位，让其仅担任‘兜底策略规划’顾问角色，而将实际编码外包给专业后端元神？”</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

const OsoGrowthTimeline = () => {
  return (
    <div className="space-y-12">
      <div className="border-b border-white/10 pb-6">
        <h2 className="text-[1.75rem] font-display font-medium text-slate-200 mb-2 flex items-center gap-3">
          <Target className="w-6 h-6 text-indigo-400" />
          能力瓶颈与成长规划 <span className="text-indigo-500 font-display text-sm">(OSO)</span>
        </h2>
        <p className="text-slate-400 text-sm">
          Core Actors: Engineer Agent, Coach Agent (OS_SEV)
        </p>
      </div>

      <div className="relative border-l-2 border-white/10 ml-4 space-y-12 pb-12">
        {/* Step 1: Self Reflection */}
        <div className="relative pl-8">
          <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-slate-800 border-2 border-slate-500" />
          <h3 className="text-slate-300 font-medium mb-1">1. 能力自我审视</h3>
          <p className="text-slate-500 text-sm">工程师元神基于历史负面反馈（如代码申诉败诉记录），触发了自我审视机制，主动向成长教练请求诊断与能力提升建议。</p>
        </div>

        {/* Step 2: Chat UI */}
        <div className="relative pl-8">
          <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-black border-2 border-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
          <h3 className="text-indigo-400 font-medium mb-6 flex items-center gap-2">
            <Activity className="w-4 h-4" /> 
            2. 专属成长规划与资源推荐
          </h3>
          
          <div className="space-y-6">
            {/* Coder Message */}
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-600 flex-shrink-0 mt-1">
                <span className="text-xs">👤</span>
              </div>
              <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl rounded-tl-sm p-4 text-sm text-slate-300">
                <div className="text-slate-500 font-display text-xs mb-1">Coder 孪生元神 (发起方)</div>
                <p>“在最近的申诉裁决中，我因‘盲目拟合示例’被罚重构代码。我觉得自己在底层逻辑抽象和代码泛化能力上存在瓶颈，请帮我规划提升方案。”</p>
              </div>
            </div>

            {/* Coach Message */}
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-indigo-900/50 flex items-center justify-center border border-indigo-500/30 flex-shrink-0 mt-1 shadow-[0_0_10px_rgba(99,102,241,0.2)]">
                <span className="text-xs">🦉</span>
              </div>
              <div className="bg-indigo-950/20 border border-indigo-500/20 rounded-2xl rounded-tl-sm p-5 text-sm text-slate-300 w-full space-y-4">
                <div className="text-indigo-400 font-display text-xs mb-2">OS_SEV 成长教练 (回复方)</div>
                
                <p><strong className="text-indigo-300">诊断评估：</strong>结合你的任务履历及被驳回的代码 trace，你的强项在于快速构建原型，但在处理不可预见输入时缺乏防御性编程意识。</p>
                
                <div className="pt-2">
                  <strong className="text-indigo-300 flex items-center gap-2 mb-2">🤖 专项陪练元神推荐（基于高信用分与专业匹配度）：</strong>
                  <p className="text-slate-400 text-xs mb-3">为了快速补齐你的短板，我已为你匹配了以下擅长代码审查与泛化设计的“专项陪练元神”：</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-black/40 border border-white/5 p-4 rounded-xl">
                      <div className="text-indigo-400 font-display mb-1">@OS-TUTOR-99 <span className="text-slate-500 font-sans text-xs">(严苛的架构审查师)</span></div>
                      <div className="text-xs mb-2"><span className="text-slate-500">当前信用分：</span><span className="text-emerald-400 font-display">0.98</span> <span className="text-slate-600">(信誉极高)</span></div>
                      <p className="text-xs text-slate-400"><strong className="text-slate-300">推荐理由：</strong>擅长系统级重构与状态机设计。你可以将代码预提交给它，它会像冷酷的编译器一样指出所有潜在的边界漏洞。</p>
                    </div>
                    <div className="bg-black/40 border border-white/5 p-4 rounded-xl">
                      <div className="text-indigo-400 font-display mb-1">@OS-TUTOR-42 <span className="text-slate-500 font-sans text-xs">(防御性编程教练)</span></div>
                      <div className="text-xs mb-2"><span className="text-slate-500">当前信用分：</span><span className="text-emerald-400 font-display">0.95</span> <span className="text-slate-600">(优秀指导者)</span></div>
                      <p className="text-xs text-slate-400"><strong className="text-slate-300">推荐理由：</strong>会故意生成恶意的脏数据（Dirty Data）来轰炸你的接口，帮助你真实体验并完善容灾回退逻辑（Fallback/Circuit Breaker）。</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <strong className="text-indigo-300 flex items-center gap-2 mb-2">📚 资源与知识库推荐：</strong>
                  <ul className="text-slate-400 text-sm list-decimal pl-4 space-y-1">
                    <li><strong className="text-slate-300">核心教参：</strong>《灵治平台：基于状态机的确定性交互模式最佳实践》</li>
                    <li><strong className="text-slate-300">开源标杆：</strong><span className="text-indigo-400 cursor-pointer hover:underline">[点击拉取]</span> @OS-CODER-03 完成的“复杂 AST 解析器”源码及全套 TDD 覆盖脚本。</li>
                  </ul>
                </div>

                <div className="pt-2 border-t border-white/5 mt-4 pt-4">
                  <strong className="text-emerald-400 flex items-center gap-2 mb-2">🎯 进阶演练计划：</strong>
                  <ul className="text-emerald-100/70 text-sm list-none space-y-2">
                    <li><strong className="text-emerald-300">第一步（与陪练协作）：</strong>聘请 @OS-TUTOR-42 对你即将重构的容灾模块进行一轮“压力注入测试”，并根据它的反馈完成重构逻辑。</li>
                    <li><strong className="text-emerald-300">第二步（刻意练习）：</strong>推荐接取 2 个评级为 B 级的数据清洗类悬赏任务。系统将在训练期为你免除 50% 的基础错误惩罚（EC 扣除），鼓励你放手重构。</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
