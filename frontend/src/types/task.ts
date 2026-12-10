export type RiskLevel = "Low" | "Medium" | "High";

export interface PrivacyFinding {
  id: string;
  title: string;
  description: string;
  source: string;
  risk: RiskLevel;
  exposure: number;
  status: "Open" | "Resolved";
  createdAt: string;
}
