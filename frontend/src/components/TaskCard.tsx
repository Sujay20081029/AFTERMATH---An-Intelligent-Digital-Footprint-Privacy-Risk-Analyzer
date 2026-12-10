import { ExternalLink, Eye, MoreHorizontal } from "lucide-react";
import type { PrivacyFinding } from "../types/task";

export function TaskCard({ finding }: { finding: PrivacyFinding }) {
  return (
    <article className="finding-card">
      <div className="finding-main">
        <div className={`risk-icon ${finding.risk.toLowerCase()}`}><Eye size={18} /></div>
        <div><div className="finding-title"><strong>{finding.title}</strong><span className={`risk-pill ${finding.risk.toLowerCase()}`}>{finding.risk} risk</span></div><p>{finding.description}</p><small>{finding.source} · {finding.createdAt}</small></div>
      </div>
      <div className="finding-action"><div className="exposure"><span>Exposure</span><strong>{finding.exposure}%</strong></div><button aria-label="Open finding"><ExternalLink size={17} /></button><button aria-label="More options"><MoreHorizontal size={17} /></button></div>
    </article>
  );
}
