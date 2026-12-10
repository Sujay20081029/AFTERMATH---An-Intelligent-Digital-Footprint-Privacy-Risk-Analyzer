import { useMemo, useState } from "react";
import { Plus, RefreshCw, ShieldCheck } from "lucide-react";
import { Sidebar, type Page } from "./components/Sidebar";
import { Navbar } from "./components/Navbar";
import { SystemBanner } from "./components/SystemBanner";
import { LiveWorkspacePanel } from "./components/LiveWorkspacePanel";
import { TaskCard } from "./components/TaskCard";
import { TaskCreationForm } from "./components/TaskCreationForm";
import { AnalyticsPage } from "./components/AnalyticsPage";
import { SettingsPage } from "./components/SettingsPage";
import { AuthPage } from "./components/AuthPage";
import { initialTasks } from "./data/initialTasks";

export default function App() {
  const [authenticated, setAuthenticated] = useState(true);
  const [page, setPage] = useState<Page>("overview");
  const [query, setQuery] = useState("");
  const [findings, setFindings] = useState(initialTasks);
  const [modal, setModal] = useState(false);
  const [scanning, setScanning] = useState(false);

  const filtered = useMemo(() => findings.filter((item) => `${item.title} ${item.description} ${item.source}`.toLowerCase().includes(query.toLowerCase())), [findings, query]);

  const runScan = () => {
    setScanning(true);
    window.setTimeout(() => setScanning(false), 1200);
  };

  if (!authenticated) return <AuthPage onContinue={() => setAuthenticated(true)} />;

  return (
    <div className="app-shell">
      <Sidebar page={page} setPage={setPage} />
      <div className="main-area">
        <Navbar name="Alex Morgan" onSearch={setQuery} />
        <main className="content">
          {page === "analytics" ? <AnalyticsPage /> : page === "settings" ? <SettingsPage /> : page === "profile" ? (
            <section><div className="page-heading"><div><small>DIGITAL PROFILE</small><h1>Personal footprint</h1></div></div><div className="profile-card"><div className="large-avatar">AM</div><h2>Alex Morgan</h2><p>Public identity, contact information and connected accounts</p><div className="profile-stats"><div><strong>42</strong><span>Public records</span></div><div><strong>16</strong><span>Exposed sources</span></div><div><strong>3</strong><span>Breaches</span></div></div></div></section>
          ) : (
            <>
              <div className="page-heading">
                <div><small>PRIVACY COMMAND CENTER</small><h1>{page === "findings" ? "Privacy findings" : "Good morning, Alex"}</h1></div>
                <div className="heading-actions"><button className="secondary" onClick={runScan}><RefreshCw size={16} className={scanning ? "spinning" : ""}/>{scanning ? "Scanning..." : "Run scan"}</button><button onClick={() => setModal(true)}><Plus size={16}/> Add finding</button></div>
              </div>
              <SystemBanner score={68}/>
              <div className="dashboard-grid">
                <section className="findings-column">
                  <div className="section-heading"><div><h2>Recent findings</h2><p>{filtered.length} items need your attention</p></div><button className="text-button">View all</button></div>
                  <div className="finding-list">{filtered.map((finding)=><TaskCard key={finding.id} finding={finding}/>)}</div>
                </section>
                <LiveWorkspacePanel/>
              </div>
            </>
          )}
        </main>
      </div>
      {modal && <TaskCreationForm onClose={() => setModal(false)} onAdd={(finding)=>{setFindings([finding,...findings]);setModal(false);}}/>}
    </div>
  );
}
