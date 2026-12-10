export function SettingsPage() {
  return <section><div className="page-heading"><div><small>PREFERENCES</small><h1>Settings</h1></div></div><div className="settings-card"><h3>Scan preferences</h3>{["Automatic weekly scan","Email privacy alerts","Dark web monitoring"].map(item=><label className="toggle-row" key={item}><span>{item}</span><input type="checkbox" defaultChecked /></label>)}</div></section>;
}
