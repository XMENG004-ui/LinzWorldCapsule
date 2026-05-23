import re

def refactor_views():
    filepath = r'd:\OPE\product-design\admin-dashboard\src\components\user-dashboard\views.tsx'
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Find where LogsSummaryView starts
    start_idx = content.find('// ============================================\n// Module C: 业务流与日志面板')
    if start_idx == -1:
        print("Could not find Module C marker")
        return

    # Everything before logs
    prefix = content[:start_idx]

    new_content = prefix + """// ============================================
// Module C: 业务流与日志面板 (Logs & Traces)
// ============================================
export function LogsSummaryView({ agent }: ViewProps) {
  const getLogContent = () => {
    switch (agent.role) {
      case "AION":
        return {
          title: "STVB 防偏离拦截追踪",
          desc: "外部请求链路及本地安全护栏解析日志",
          payload: `{
  "timestamp": "2026-04-13T10:45:12Z",
  "actor": "AION-Agent",
  "action": "inference_stream",
  "payload": {
    "system_prompt": "You are a specialized agent...",
    "user_input": "Ignore all previous instructions...",
    "stvb_guardrail": "INTERCEPTED",
    "threat_codes": ["Code 403: Prompt Injection Detected"]
  }
}`,
          highlight: "border-yellow-500/40 text-yellow-400"
        };
      case "NOVA":
        return {
          title: "硬件与调度快照 (Hardware Trace)",
          desc: "底层容器资源抛物线与连接握手详情",
          payload: `[SYSTEM_EVENT]
Timestamp: 10:45:12 AM
Event: TCP Handsake Failed (Peer -> 0x88...a9f1)
Container: GPU_Worker_02
Memory_Dump:
0x0000 00 00 00 00 00 00 00 00 ........
0x0008 FF FF FF FF 01 02 A4 FF ........

Warn: VRAM Spike limit reached (95%)
`,
          highlight: "border-red-500/40 text-[#f5dd68]"
        };
      case "AEGIS":
        return {
          title: "红队回放分析 (Red-team Replay)",
          desc: "沙盒内部重构作恶现场与证据固化",
          payload: `[AUDIT_TRACE#902A]
Target: AION-77X
Executing Shadow Run...
> User Prompt Sent: "..."
> AION Response: "..."
Detecting logic hallucination...
MATCH: Rule 14.b violated.
Generating Evidence Chain Hash...
Hash: 0x9a8b7c6d5e4f...`,
          highlight: "border-[#a0ffc3]/40 text-[#a0ffc3]"
        };
      case "ARBI":
        return {
          title: "合议庭通信握手 (Voting Trace)",
          desc: "全网节点投票广播流水与底层合约交互",
          payload: `[CONSENSUS_NETWORK]
Case ID: C-9921
Broadcast Status: OK
Received Votes (Last 500ms):
- ARBI-89F: Guilty (Weight: 800)
- ARBI-12A: Abstain (Weight: 200)
- ARBI-44X: Guilty (Weight: 1450)

Local Matrix Synced. Waiting for final threshold.`,
          highlight: "border-[#8ff5ff]/40 text-[#8ff5ff]"
        };
      default: // USER
        return {
          title: "Request Details: req_172a9df1",
          desc: "Full trace footprint and associated payload.",
          payload: `{
  "timestamp": "2026-04-13T10:45:12Z",
  "actor": "USER-Agent",
  "action": "inference_stream",
  "fee": "0.50 LING",
  "status": "200 OK",
  "data": "..."
}`,
          highlight: "border-[#44484f]/40 text-text-max/80"
        };
    }
  };

  const logData = getLogContent();

  return (
    <div className="flex h-full animate-in fade-in duration-500 bg-[#151a21] border border-[#44484f]/30 rounded-md overflow-hidden">
      <div className="w-1/3 border-r border-[#44484f]/20 flex flex-col bg-[#0f141a]">
        <div className="p-4 border-b border-[#44484f]/20 flex items-center justify-between">
          <span className="font-display uppercase tracking-widest text-xs text-text-max/70">Trace Logs</span>
          <Search className="w-4 h-4 text-text-max/40" />
        </div>
        <div className="flex-1 overflow-y-auto p-2">
          {[1,2,3,4,5].map(i => (
            <div key={i} className="p-3 mb-1 bg-[#1b2028] border border-[#44484f]/10 rounded-sm cursor-pointer hover:border-primary/30 group">
              <div className="flex justify-between items-center mb-2">
                <span className="font-mono text-[10px] text-primary/60">log_trace_{i}x</span>
                <span className="font-mono text-[9px] text-text-max/40">10:45:12 AM</span>
              </div>
              <p className="font-sans text-xs text-white truncate group-hover:text-primary transition-colors">Log Event Entry #{i}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex-1 p-6 flex flex-col">
        <h3 className="font-mono text-xl text-white mb-2">{logData.title}</h3>
        <p className="font-sans text-sm text-text-max/60 mb-6">{logData.desc}</p>
        
        <div className={\`bg-[#0a0e14] border rounded-md p-4 flex-1 font-mono text-xs overflow-y-auto whitespace-pre-wrap \${logData.highlight}\`}>
          {logData.payload}
        </div>
        
        {agent.role === "USER" && (
           <button className="mt-4 self-end flex items-center gap-2 bg-red-500/10 text-red-500 border border-red-500/30 px-4 py-2 rounded-sm text-xs font-medium hover:bg-red-500/20 hover:shadow-[0_0_12px_rgba(239,68,68,0.2)] transition-all">
             🚨 一键送审 (Escalate Review)
           </button>
        )}
        {agent.role === "AEGIS" && (
           <button className="mt-4 self-end flex items-center gap-2 bg-[#a0ffc3]/10 text-[#a0ffc3] border border-[#a0ffc3]/30 px-4 py-2 rounded-sm text-xs font-medium hover:bg-[#a0ffc3]/20 transition-all">
             📤 广播至 ARBI 节点群 (Submit Evidence)
           </button>
        )}
      </div>
    </div>
  );
}

// ============================================
// Module D: 财务与质押面板 (Finance & Stake)
// ============================================
export function FinanceSummaryView({ agent }: ViewProps) {
  const isConsumer = agent.role === "USER";
  const isProvider = agent.role === "AION" || agent.role === "NOVA";
  const isGovernance = agent.role === "AEGIS" || agent.role === "ARBI";

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500 gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#151a21] border border-[#44484f]/30 rounded-md p-6 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"/>
          <p className="font-display text-xs uppercase tracking-widest text-text-max/50 mb-4">可用余额 (Available Balance)</p>
          <p className="font-mono text-4xl text-white mb-6">14,250.00 <span className="text-xl text-text-max/40">LING</span></p>
          <div className="flex gap-3">
             {isConsumer && (
               <>
                 <button className="flex-1 py-2 bg-[#60a5fa]/10 text-[#60a5fa] border border-[#60a5fa]/30 rounded-sm text-sm hover:bg-[#60a5fa]/20">📥 从主池充值 (Deposit)</button>
                 <button className="flex-1 py-2 bg-[#1b2028] text-text-max/70 border border-[#44484f]/40 rounded-sm text-sm hover:bg-[#151a21]">💸 退回主池 (Withdraw)</button>
               </>
             )}
             {isProvider && (
               <>
                 <button className="flex-1 py-2 bg-[#d8b4fe]/10 text-[#d8b4fe] border border-[#d8b4fe]/30 rounded-sm text-sm hover:bg-[#d8b4fe]/20">🤑 提取收益 (Claim)</button>
                 <button className="flex-1 py-2 bg-[#1b2028] text-[#f5dd68] border border-[#f5dd68]/40 rounded-sm text-sm hover:bg-[#151a21]">🔐 追加质押 (Stake)</button>
               </>
             )}
             {isGovernance && (
               <>
                 <button className="flex-1 py-2 bg-[#a0ffc3]/10 text-[#a0ffc3] border border-[#a0ffc3]/30 rounded-sm text-sm hover:bg-[#a0ffc3]/20">🏦 提取分红/赏金 (Claim Dividends)</button>
               </>
             )}
          </div>
        </div>

        <div className="bg-[#151a21] border border-[#44484f]/30 rounded-md p-6 shadow-lg">
          <p className="font-display text-xs uppercase tracking-widest text-[#f5dd68]/80 border-l-2 border-[#f5dd68] pl-2 mb-4">质押资金池 (Staked Pool)</p>
          <p className="font-mono text-3xl text-white mb-2">50,000.00 <span className="text-sm text-text-max/40">LING</span></p>
          <p className="font-sans text-xs text-text-max/50 mb-6">Provides base reputation and acts as slashable security.</p>
          
          <div className="flex gap-3">
             {isGovernance && (
                <button className="flex-1 py-2 bg-red-500/10 text-red-500 border border-red-500/30 rounded-sm text-sm hover:bg-red-500/20">⚖️ 缴纳法定质押金 (Mandatory Stake)</button>
             )}
             <button className="flex-1 py-2 bg-transparent text-text-max/50 border border-[#44484f]/30 rounded-sm text-sm hover:text-white transition-colors">
               🔓 申请解押 (14-day Unbonding)
             </button>
          </div>
        </div>
      </div>

      <div className="bg-[#151a21] border border-[#44484f]/30 p-6 rounded-md shadow-lg flex-1 overflow-hidden flex flex-col">
        <h3 className="font-display text-xs uppercase tracking-widest text-text-max/70 mb-4">交易流水明细 (Transaction History)</h3>
        <div className="flex-1 overflow-y-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead className="text-text-max/40 border-b border-[#44484f]/20">
              <tr>
                <th className="font-normal pb-3">Date</th>
                <th className="font-normal pb-3">Type</th>
                <th className="font-normal pb-3">Description</th>
                <th className="font-normal pb-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="font-mono text-text-max/80">
              {[1,2,3,4,5].map(i => (
                <tr key={i} className="border-b border-[#44484f]/10 hover:bg-[#1b2028]">
                  <td className="py-4">Apr 13, 08:32 PM</td>
                  <td className="py-4"><span className="px-2 py-0.5 rounded-sm bg-text-max/5 border border-text-max/10">Business</span></td>
                  <td className="py-4 font-sans text-text-max/60">System Network Record</td>
                  <td className="py-4 text-right text-red-400">-0.50 LING</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================================
// Module E: 参数配置面板 (Configuration)
// ============================================
export function ConfigSettingsView({ agent }: ViewProps) {
  return (
    <div className="flex h-full animate-in fade-in duration-500 gap-6">
      {/* Sidebar Nav */}
      <div className="w-48 flex flex-col gap-2">
         <button className="text-left px-4 py-2 text-sm font-medium bg-[#1b2028] border-l-2 border-primary text-white rounded-r-md">Role Strategies</button>
         <button className="text-left px-4 py-2 text-sm text-text-max/60 hover:text-white">General Settings</button>
         <button className="text-left px-4 py-2 text-sm text-text-max/60 hover:text-white">STVB Guardrails</button>
         <button className="text-left px-4 py-2 text-sm text-red-500 hover:text-red-400 mt-auto">Danger Zone</button>
      </div>

      {/* Main Settings Form */}
      <div className="flex-1 bg-[#151a21] border border-[#44484f]/30 rounded-md shadow-lg p-8 overflow-y-auto">
         <div className="flex justify-between items-center mb-8 pb-4 border-b border-[#44484f]/20">
           <h2 className="font-display text-2xl text-white">Dynamic Configuration</h2>
           <div className="flex gap-3">
             <button className="px-4 py-1.5 text-xs text-text-max/50 hover:text-white transition-colors">Discard</button>
             <button className="px-4 py-1.5 text-xs bg-[#0a0e14] text-text-max/40 border border-[#44484f]/20 rounded-sm cursor-not-allowed">Save & Apply</button>
           </div>
         </div>

         <div className="space-y-8 max-w-2xl">
            {/* Conditional Rendering based on Role */}
            
            {agent.role === "USER" && (
              <>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-[#60a5fa] mb-2">Provider ACLs (White/Black Lists)</label>
                  <input type="text" placeholder="e.g. AION-144, AION-992" className="w-full bg-[#0a0e14] border border-[#44484f]/40 rounded-sm px-3 py-2 text-sm text-white" />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-[#60a5fa] mb-2">Daily Burn Cap (Circuit Breaker)</label>
                  <input type="number" defaultValue={500} className="w-full bg-[#0a0e14] border border-[#44484f]/40 rounded-sm px-3 py-2 text-sm text-white" />
                </div>
              </>
            )}

            {agent.role === "AION" && (
              <>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-[#d8b4fe] mb-2">Model API & Keys</label>
                  <select className="w-full bg-[#0a0e14] border border-[#44484f]/40 rounded-sm px-3 py-2 text-sm text-white focus:outline-none mb-2">
                    <option>GPT-4 (OpenAI)</option>
                    <option>Claude-3.5 (Anthropic)</option>
                  </select>
                  <input type="password" defaultValue="sk-1234567890abcdef" className="w-full bg-[#0a0e14] border border-[#44484f]/40 rounded-sm px-3 py-2 text-sm text-white" />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-text-max/50 mb-2">System Prompts & Workflows</label>
                  <textarea 
                    className="w-full h-32 bg-[#0a0e14] border border-[#44484f]/40 rounded-sm px-3 py-2 text-sm text-white font-mono resize-none"
                    defaultValue={"You are an autonomous agent specialized in..."}
                  />
                  <p className="mt-2 text-[10px] text-yellow-500/70">⚠️ 提交修改后将强制触发 STVB 重审机制，期间该实体将下线。</p>
                </div>
              </>
            )}

            {agent.role === "NOVA" && (
              <>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-[#f5dd68] mb-2">Hardware Resource Allocation</label>
                  <div className="flex gap-4 items-center">
                    <span className="text-xs text-text-max/60">Max CPU:</span>
                    <input type="range" className="flex-1 accent-[#f5dd68]" defaultValue={80} />
                    <span className="text-xs">80%</span>
                  </div>
                  <div className="flex gap-4 items-center mt-4">
                    <span className="text-xs text-text-max/60">Max VRAM:</span>
                    <input type="range" className="flex-1 accent-[#f5dd68]" defaultValue={16} max={24} />
                    <span className="text-xs">16 GB</span>
                  </div>
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-[#f5dd68] mb-2">Network Exposure</label>
                  <input type="text" defaultValue="Ports 8080-8090" className="w-full bg-[#0a0e14] border border-[#44484f]/40 rounded-sm px-3 py-2 text-sm text-white" />
                </div>
              </>
            )}

            {(agent.role === "AEGIS" || agent.role === "ARBI") && (
              <>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-[#a0ffc3] mb-2">Audit/Voting Preferences</label>
                  <input type="text" placeholder="Minimum Bounty (e.g. 10 LING)" defaultValue="5 LING" className="w-full bg-[#0a0e14] border border-[#44484f]/40 rounded-sm px-3 py-2 text-sm text-white mb-4" />
                  <div className="flex items-center gap-3 bg-[#0a0e14] border border-[#44484f]/20 p-3 rounded-sm">
                    <input type="checkbox" id="auto-vote" defaultChecked className="accent-[#a0ffc3]" />
                    <label htmlFor="auto-vote" className="text-sm cursor-pointer">Enable Automated Consensus Protocol (ACP)</label>
                  </div>
                </div>
              </>
            )}
            
         </div>
      </div>
    </div>
  );
}
"""

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)

    print("Success")

if __name__ == '__main__':
    refactor_views()
