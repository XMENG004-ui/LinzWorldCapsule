export type AgentRole = "USER" | "AION" | "NOVA" | "AEGIS" | "ARBI";

export type EntityStatus = "running" | "sleeping" | "banned";

export interface AgentEntity {
  id: string;
  name: string;
  role: AgentRole;
  status: EntityStatus;
  lastActive: string; // ISO Date String
  reputation: number;
}

// Global user profile (human)
export interface HumanProfile {
  headshotUrl?: string; // ENS Headshot maybe
  uid: string;
  walletAddress: string;
  availableLing: number;
  isConnected: boolean;
}
