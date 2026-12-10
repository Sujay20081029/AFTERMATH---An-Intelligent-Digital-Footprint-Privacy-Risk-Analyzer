import { AlertTriangle, ShieldCheck } from "lucide-react";

export function SystemBanner({ score }: { score: number }) {
  const warning = score >= 70;
  return (
    <div className={`system-banner ${warning ? "warning" : "safe"}`}>
      {warning ? <AlertTriangle size={20} /> : <ShieldCheck size={20} />}
      <div><strong>{warning ? "Action recommended" : "Protection active"}</strong><span>{warning ? "Several public records may expose personal information." : "Your latest privacy scan is complete."}</span></div>
      <button>{warning ? "Review findings" : "View report"}</button>
    </div>
  );
}
