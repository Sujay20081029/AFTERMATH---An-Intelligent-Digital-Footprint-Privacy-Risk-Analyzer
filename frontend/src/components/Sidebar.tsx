import { BarChart3, LayoutDashboard, Settings, ShieldCheck, UserRound } from "lucide-react";

export type Page = "overview" | "findings" | "analytics" | "profile" | "settings";

export function Sidebar({ page, setPage }: { page: Page; setPage: (page: Page) => void }) {
  const items = [
    ["overview", LayoutDashboard, "Overview"],
    ["findings", ShieldCheck, "Privacy findings"],
    ["analytics", BarChart3, "Analytics"],
    ["profile", UserRound, "Digital profile"],
    ["settings", Settings, "Settings"]
  ] as const;

  return (
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><ShieldCheck size={23} /></div><div><strong>AFTERMATH</strong><small>Privacy Intelligence</small></div></div>
      <nav>
        {items.map(([key, Icon, label]) => (
          <button key={key} className={page === key ? "active" : ""} onClick={() => setPage(key)}><Icon size={18} /><span>{label}</span></button>
        ))}
      </nav>
      <div className="secure-card"><ShieldCheck size={18} /><div><strong>All systems secure</strong><small>Last scan 12 min ago</small></div></div>
    </aside>
  );
}
