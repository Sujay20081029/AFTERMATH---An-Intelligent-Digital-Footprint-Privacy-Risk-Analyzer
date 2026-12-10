import type { PrivacyFinding } from "../types/task";

export const initialTasks: PrivacyFinding[] = [
  { id: "1", title: "Public email address detected", description: "Your primary email appears on 3 public directories.", source: "Data broker scan", risk: "High", exposure: 82, status: "Open", createdAt: "Today, 09:42" },
  { id: "2", title: "Social profile data exposed", description: "Contact details and location are visible in public search.", source: "Social footprint", risk: "Medium", exposure: 64, status: "Open", createdAt: "Today, 08:15" },
  { id: "3", title: "Old account still active", description: "An inactive account may contain personal information.", source: "Account audit", risk: "Low", exposure: 31, status: "Resolved", createdAt: "Yesterday" }
];
