"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/user-dashboard/Sidebar";
import { AgentWorkspace } from "@/components/user-dashboard/AgentWorkspace";
import { GlobalInbox } from "@/components/user-dashboard/GlobalInbox";
import { AgentEntity, HumanProfile } from "@/components/user-dashboard/types";

const MOCK_HUMAN: HumanProfile = {
  uid: "H-8821-X",
  walletAddress: "0x12aBc34def56gH78Ij90kLmn12oP",
  availableLing: 1250.55,
  isConnected: true
};

const MOCK_AGENTS: AgentEntity[] = [
  { id: "usr-8x9q", name: "Alpha-Consumer", role: "USER", status: "running", lastActive: "2026-04-13T01:12:00Z", reputation: 98 },
  { id: "aon-12bx", name: "Sentinel-Node 1", role: "AION", status: "running", lastActive: "2026-04-13T01:10:00Z", reputation: 92 },
  { id: "nov-55zz", name: "Rig-Hash-01", role: "NOVA", status: "sleeping", lastActive: "2026-04-12T20:00:00Z", reputation: 80 },
  { id: "aeg-alpha", name: "Audit-Prime", role: "AEGIS", status: "running", lastActive: "2026-04-13T01:15:00Z", reputation: 100 },
  { id: "arb-omr", name: "Arbi-Consensus", role: "ARBI", status: "running", lastActive: "2026-04-13T01:18:00Z", reputation: 99 },
  { id: "aon-x88a", name: "Malicious-Serv", role: "AION", status: "banned", lastActive: "2026-04-01T00:00:00Z", reputation: 12 },
];

export default function UserDashboard() {
  const [currentAgentId, setCurrentAgentId] = useState<string>(MOCK_AGENTS[0].id);
  const [activeMenu, setActiveMenu] = useState<string>("dashboard");
  
  // Find the selected agent object
  const activeAgent = MOCK_AGENTS.find(a => a.id === currentAgentId) || MOCK_AGENTS[0];

  return (
    <div className="flex w-full h-screen bg-[#0a0e14] text-text-max font-sans overflow-hidden">
      
      {/* Module A: Global Nav & Agent Switcher Sidebar */}
      <Sidebar 
        agents={MOCK_AGENTS} 
        currentAgentId={currentAgentId} 
        humanProfile={MOCK_HUMAN} 
        onSelectAgent={setCurrentAgentId} 
        activeMenu={activeMenu}
        onSelectMenu={setActiveMenu}
      />

      {/* Main Content wrapper */}
      <div className="flex-1 flex flex-col relative w-full h-full overflow-hidden">
        
        {/* Module C: Global Inbox (Absolute positioned floating component top-right) */}
        <div className="absolute top-6 right-8 z-50">
          <GlobalInbox />
        </div>

        {/* Module B/C/D/E: Active Agent Workspace */}
        <AgentWorkspace agent={activeAgent} activeMenu={activeMenu} />
      </div>

    </div>
  );
}
