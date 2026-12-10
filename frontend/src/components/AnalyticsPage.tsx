import { Activity, Database, Eye, ShieldCheck } from "lucide-react";

export function AnalyticsPage() {
  const metrics = [
    ["Digital records", "42", Activity],
    ["Exposed sources", "16", Eye],
    ["Data breaches", "3", Database],
    ["Items secured", "28", ShieldCheck]
  ] as const;
  return <section><div className="page-heading"><div><small>ANALYTICS</small><h1>Privacy Intelligence</h1></div></div><div className="metric-grid">{metrics.map(([label, value, Icon]) => <article className="metric-card" key={label}><Icon size={20}/><span>{label}</span><strong>{value}</strong></article>)}</div><div className="chart-card"><h3>Exposure trend</h3><div className="bar-chart">{[42,58,51,72,68,54,48,63,57,41,37,31].map((height,i)=><div key={i} style={{height:`${height}%`}} />)}</div></div></section>;
}
