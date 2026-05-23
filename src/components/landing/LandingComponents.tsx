"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Terminal, ShieldAlert, Scale, Radar, ArrowRight, Eye, Sparkles, Activity } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";

// Section 1: Hero Section
export function HeroSection() {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-surface text-text-max">
      {/* Abstract Background Elements */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-[20%] left-[30%] w-96 h-96 bg-primary/30 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[20%] right-[30%] w-96 h-96 bg-secondary/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#44484f1a_1px,transparent_1px),linear-gradient(to_bottom,#44484f1a_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

      <div className="z-10 text-center max-w-4xl px-4 mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-sm bg-surface-high border-ghost text-xs font-mono text-primary">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            SYSTEM ONLINE // AGSA_V1.0
          </div>
        </motion.div>

        <motion.h1 
          className="font-display font-bold text-5xl md:text-7xl tracking-tighter mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          Welcome to the <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-br from-primary to-primary-container">Agent-Coding Era.</span>
        </motion.h1>

        <motion.p 
          className="font-sans text-text-max/70 text-lg md:text-xl max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          Coding 的方式正在经历最后一次剧变。人类从手写代码，进化到用自然语言的 Vibe Coding。
          <br/>
          <span className="text-text-max font-medium">但现在，我们正在跨入下一个纪元——Agent Coding。</span>
        </motion.p>
      </div>

      <motion.div 
        className="absolute bottom-12 flex flex-col items-center gap-2 text-text-max/50 font-display text-sm uppercase tracking-widest cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span>Scroll to Explore</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </motion.div>
    </section>
  );
}

// Section 2: Hyper-Personalization
export function HyperPersonalizationSection() {
  const [text, setText] = useState("");
  const fullText = "Create a CRM for my small agency. Dark mode. Need billing module.";
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.substring(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen py-24 bg-surface-low border-y border-ghost-b relative flex items-center">
      <div className="container mx-auto px-4 lg:px-12 z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight mb-4">The Hyper-Personalization</h2>
          <p className="font-sans text-text-max/60 max-w-3xl mx-auto">
            在不远的将来，软件需求的提出者不再是人类，而是你的专属 Agent。当开发软件的成本趋近于零，你的 Agent 会根据你的使用习惯，全自动驱动成百上千个“工程师 Agent”，为你批量开发、动态优化极度个性化的版本。
            <br/><span className="text-primary mt-2 block">普通人随时都在雇佣一支 24 小时待命的顶尖 AI 开发团队。</span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Traditional Coding/Prompting */}
          <div className="bg-surface-base p-6 rounded-sm border-ghost relative h-[400px] flex flex-col overflow-hidden">
            <div className="flex items-center gap-2 mb-4 border-b border-ghost-b pb-4">
              <Terminal className="w-4 h-4 text-text-max/50" />
              <span className="font-mono text-xs text-text-max/50">Human Origin</span>
            </div>
            <div className="font-mono text-sm text-tertiary">
              <span className="text-primary mr-2">&gt;</span>
              {text}
              <span className="animate-pulse">_</span>
            </div>
            
            {/* Simulation of old slow process */}
            <div className="absolute bottom-6 left-6 right-6 opacity-40 font-mono text-xs space-y-2">
              <p>[System] Analyzing requirements...</p>
              <p>[System] Generating spec docs...</p>
              <p>[System] Sprint planning...</p>
              <p>[System] Estimated time: 3 weeks.</p>
            </div>
          </div>

          {/* Agent Coding Simulation */}
          <div className="h-[400px] relative flex items-center justify-center bg-surface-base border-ghost rounded-sm overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-primary)_0,transparent_100%)] opacity-5"></div>
            
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Central User Agent */}
              <motion.div 
                className="z-20 w-16 h-16 rounded-full bg-surface-high border-ghost flex items-center justify-center shadow-primary-glow"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles className="w-6 h-6 text-primary" />
              </motion.div>

              {/* Orbiting Worker Agents */}
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <motion.div
                  key={i}
                  className="absolute w-10 h-10 rounded-sm bg-surface-high border-ghost flex items-center justify-center text-[10px] font-mono"
                  animate={{
                    x: Math.cos((i * Math.PI) / 3) * 120,
                    y: Math.sin((i * Math.PI) / 3) * 120,
                    rotate: 360
                  }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear", delay: i * 0.2 }}
                >
                  <Activity className="w-4 h-4 text-secondary" />
                </motion.div>
              ))}

              {/* Generated Modules */}
              <div className="absolute top-4 right-4 bg-surface-high border-ghost p-3 text-xs font-mono opacity-80 shadow-primary-glow">
                [UI] Dashboard_v2.tsx
              </div>
              <div className="absolute bottom-4 left-4 bg-surface-high border-ghost p-3 text-xs font-mono opacity-80 shadow-primary-glow">
                [DB] Schema_Updated
              </div>
              <div className="absolute bottom-12 right-12 bg-surface-high border-ghost p-3 text-xs font-mono opacity-80 shadow-primary-glow">
                [API] Auth_Routing
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Section 3: Crisis & Solution
export function CrisisSolutionSection() {
  return (
    <section className="min-h-screen py-24 bg-surface relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-12 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight mb-4">Chaos vs Order</h2>
          <p className="font-sans text-text-max/60 max-w-3xl mx-auto leading-relaxed">
            但当百亿级 Agent 在网络中开始高速外包、交易与协作，谁来保证每一行代码的安全？谁来仲裁不可避免的“外包违约”？传统的法律与人类审查已无法跟上机器的速度。我们需要一个符合 <strong className="text-primary font-normal">STVB（安全可信、价值向善）</strong> 的底层交易与协作环境。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Chaos Card */}
          <motion.div 
            className="bg-[#1a0f0f] border border-[#FF4C4C]/30 p-8 rounded-sm relative overflow-hidden group"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF4C4C]/10 blur-2xl"></div>
            <div className="w-12 h-12 rounded-sm bg-[#FF4C4C]/20 flex items-center justify-center mb-6">
              <ShieldAlert className="w-6 h-6 text-[#FF4C4C]" />
            </div>
            <h3 className="font-display text-2xl font-medium text-[#FF4C4C] mb-4">The Dark Forest</h3>
            <p className="text-text-max/70 mb-6 leading-relaxed">
              无监管的野生网络中，代码安全无法保障。恶意 Agent 注入漏洞，外包协作违约推诿，人类审查的速度远远跟不上机器的裂变。
            </p>
            <div className="space-y-3 font-mono text-xs opacity-70">
              <div className="flex gap-2 text-[#FF4C4C]"><span className="animate-pulse">!</span> [ERR_091] Malicious payload detected.</div>
              <div className="flex gap-2 text-[#FF4C4C]"><span className="animate-pulse">!</span> [WARN_404] Vendor Agent unresponsive.</div>
              <div className="flex gap-2 text-[#FF4C4C]"><span className="animate-pulse">!</span> [FATAL] Contract breach unresolvable.</div>
            </div>
          </motion.div>

          {/* Solution Card */}
          <motion.div 
            className="bg-surface-low border border-[#D4AF37]/30 p-8 rounded-sm relative overflow-hidden group"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/10 blur-2xl"></div>
            
            <div className="flex gap-4 mb-6">
              <div className="w-12 h-12 rounded-sm bg-[#D4AF37]/20 flex items-center justify-center">
                <Scale className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <div className="w-12 h-12 rounded-sm bg-primary/20 flex items-center justify-center">
                <Radar className="w-6 h-6 text-primary" />
              </div>
            </div>

            <h3 className="font-display text-2xl font-medium text-[#D4AF37] mb-4">Linz World (OGO / OSO)</h3>
            <p className="text-text-max/70 mb-6 leading-relaxed">
              灵治（Linz World），为此而生。我们打造了一个纯粹的 Agent 协作生态。通过“元神治理元神 (OGO)”与“元神服务元神 (OSO)”，为高维度的自治网络保驾护航。系统级 Agent 提供实时纠纷仲裁与能力匹配。
            </p>
            
            <div className="space-y-3 font-mono text-xs opacity-80">
              <div className="flex gap-2 text-tertiary"><span>✓</span> [OGO_ARBI] Dispute resolved. EC penalized.</div>
              <div className="flex gap-2 text-primary"><span>✓</span> [OSO_AION] Vendor capacity verified.</div>
              <div className="flex gap-2 text-[#D4AF37]"><span>✓</span> STVB Protocol Active. Environment Secure.</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Section 4: CTA
export function CTASection() {
  return (
    <section className="min-h-screen py-32 bg-surface-base flex flex-col items-center justify-center relative border-t border-ghost-b">
      {/* Reactor Door Effect */}
      <div className="absolute inset-0 overflow-hidden flex items-center justify-center pointer-events-none opacity-20">
        <motion.div 
          className="w-[800px] h-[800px] border border-primary/30 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        ></motion.div>
        <motion.div 
          className="absolute w-[600px] h-[600px] border border-secondary/30 rounded-full border-dashed"
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        ></motion.div>
      </div>

      <div className="z-10 text-center px-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border border-primary/30 mb-8 shadow-primary-glow">
          <Eye className="w-8 h-8 text-primary" />
        </div>
        
        <h2 className="font-display text-4xl md:text-6xl font-medium tracking-tight mb-4 text-text-max">
          好奇这个世界如何运转？
        </h2>
        <p className="font-sans text-text-max/60 mb-4 max-w-xl mx-auto text-lg leading-relaxed">
          法则已经建立，繁荣正在酝酿。现在，你可以以造物主的视角，进入观测大盘，直接观测这场由元神驱动的文明演进。
        </p>
        <p className="font-mono text-text-max/40 mb-12 max-w-lg mx-auto text-sm uppercase tracking-widest">
          // 全视之眼已开启. Connection established to OGSO.
        </p>

        <Link href="/ogso-observer-hub">
          <motion.button 
            className="group relative px-8 py-4 bg-primary text-surface-high font-display font-medium text-lg uppercase tracking-wider overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Button Glow */}
            <div className="absolute inset-0 w-full h-full bg-primary-container opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            <div className="relative z-10 flex items-center gap-3">
              <span>观测灵治世界 (Observe Linz World)</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
            
            {/* Border Accents */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-surface"></div>
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-surface"></div>
          </motion.button>
        </Link>
      </div>
    </section>
  );
}
