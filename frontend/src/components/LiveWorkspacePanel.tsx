import { Globe2, LockKeyhole, Mail, Phone } from "lucide-react";

export function LiveWorkspacePanel() {
  return (
    <aside className="workspace-panel">
      <div className="panel-heading"><div><small>RISK OVERVIEW</small><h3>Exposure summary</h3></div><span className="live-dot">Live</span></div>
      <div className="score-ring"><div><strong>68</strong><span>/100</span></div></div>
      <p className="score-label">Moderate risk</p>
      <div className="exposure-list">
        <div><Globe2 size={17} /><span>Public directories</span><strong>12</strong></div>
        <div><Mail size={17} /><span>Email exposures</span><strong>4</strong></div>
        <div><Phone size={17} /><span>Phone exposures</span><strong>2</strong></div>
        <div><LockKeyhole size={17} /><span>Data breaches</span><strong>3</strong></div>
      </div>
    </aside>
  );
}
