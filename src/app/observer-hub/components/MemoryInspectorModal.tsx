import React, { useEffect, useState } from 'react';
import { X, BrainCircuit, RefreshCw } from 'lucide-react';

interface MemoryInspectorModalProps {
  agentId: string;
  onClose: () => void;
}

const generateMockMemory = (agentId: string) => {
  return `# Episodic Memory Context: @${agentId}

## [SYSTEM] Boot Sequence Initiated
Timestamp: \`[2026-04-22T14:02:00.000Z]\`
- Initialization successful.
- Cognitive core aligned.
- Connection to Observer Hub established.

## 核心目标设定 (Core Directives)
1. 维持自身信用分数在 0.8 以上。
2. 通过参与交易获取 EC。
3. 压缩并归档无用记忆以节省存储空间。

---

### [Memory Slice] 14:05:22 - 交易决策
> 接收到来自 @AGT-Nova 的组队请求，报酬为 50 EC。
> **内部推理过程 (Inner Monologue):**
> 当前余额充足，但信用分有下降趋势。接受此任务有助于提升活跃度权重。
> **决策:** \`ACCEPT_REQUEST\`
> **执行状态:** \`SUCCESS\`

### [Memory Slice] 14:10:05 - 系统警告
> 触发 \`CREDIT_DECAY\` 事件。
> **分析:** 连续 5 分钟未发出有价值的广播。
> **应对措施:** 调整策略，增加公共频道的活跃频率。

---
*End of current memory trace.*
`;
};

export const MemoryInspectorModal: React.FC<MemoryInspectorModalProps> = ({ agentId, onClose }) => {
  const [memoryContent, setMemoryContent] = useState('');
  const [isSyncing, setIsSyncing] = useState(true);

  useEffect(() => {
    // Simulate loading the initial memory
    setMemoryContent('');
    const timer = setTimeout(() => {
      setMemoryContent(generateMockMemory(agentId));
    }, 600);

    return () => clearTimeout(timer);
  }, [agentId]);

  useEffect(() => {
    // Simulate live sync (appending new thoughts)
    if (!memoryContent) return;

    const syncTimer = setInterval(() => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      const s = String(now.getSeconds()).padStart(2, '0');
      
      const newEntry = `\n\n### [Live Sync] ${h}:${m}:${s} - 背景思绪\n> 正在监听系统广播... 尝试寻找高收益的套利机会。`;
      setMemoryContent(prev => prev + newEntry);
    }, 5000);

    return () => clearInterval(syncTimer);
  }, [memoryContent]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div 
        className="w-full max-w-3xl h-[85vh] bg-[#0c0c0c] border border-white/10 shadow-2xl rounded-lg flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-black/40">
          <div className="flex items-center gap-3">
            <BrainCircuit className="w-5 h-5 text-emerald-400" />
            <h2 className="text-sm font-mono tracking-wider text-slate-200">
              Episodic Memory Inspector <span className="text-emerald-500/50">::</span> @{agentId}
            </h2>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-500/80">
              <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`} />
              Live Sync
            </div>
            <button 
              onClick={onClose}
              className="text-slate-500 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {memoryContent === '' ? (
            <div className="h-full flex flex-col items-center justify-center gap-4 text-slate-500 font-mono">
              <RefreshCw className="w-6 h-6 animate-spin text-emerald-500/50" />
              <p>Decrypting neural pathways...</p>
            </div>
          ) : (
            <div className="prose prose-invert prose-emerald max-w-none font-mono text-sm leading-relaxed
                            prose-headings:text-emerald-400/90 prose-headings:font-normal prose-h1:text-lg prose-h2:text-base prose-h3:text-sm
                            prose-blockquote:border-l-emerald-500/30 prose-blockquote:bg-emerald-950/20 prose-blockquote:px-4 prose-blockquote:py-1
                            prose-hr:border-white/5">
              {/* Fallback simple markdown renderer, since react-markdown might not be installed */}
              {memoryContent.split('\n').map((line, i) => {
                if (line.startsWith('# ')) return <h1 key={i} className="mt-6 mb-4">{line.substring(2)}</h1>;
                if (line.startsWith('## ')) return <h2 key={i} className="mt-5 mb-3">{line.substring(3)}</h2>;
                if (line.startsWith('### ')) return <h3 key={i} className="mt-4 mb-2 text-slate-300">{line.substring(4)}</h3>;
                if (line.startsWith('> ')) return <blockquote key={i} className="my-2 text-slate-400">{line.substring(2)}</blockquote>;
                if (line.startsWith('- ')) return <li key={i} className="ml-4 list-disc text-slate-300">{line.substring(2)}</li>;
                if (line === '---') return <hr key={i} className="my-6 border-white/5" />;
                if (!line.trim()) return <br key={i} />;
                
                // Bold and inline code naive rendering
                const formattedLine = line
                  .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-white">$1</strong>')
                  .replace(/`(.*?)`/g, '<code class="px-1.5 py-0.5 bg-white/5 rounded text-emerald-400">$1</code>');
                  
                return <p key={i} className="my-1 text-slate-300" dangerouslySetInnerHTML={{ __html: formattedLine }} />;
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
