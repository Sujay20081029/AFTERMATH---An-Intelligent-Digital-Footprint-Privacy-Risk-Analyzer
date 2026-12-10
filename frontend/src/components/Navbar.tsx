import { Bell, Search } from "lucide-react";

export function Navbar({ name, onSearch }: { name: string; onSearch: (q: string) => void }) {
  return (
    <header className="topbar">
      <div className="search-wrap">
        <Search size={18} />
        <input aria-label="Search findings" placeholder="Search findings..." onChange={(event) => onSearch(event.target.value)} />
      </div>
      <div className="top-actions">
        <button className="icon-button" aria-label="Notifications"><Bell size={19} /><span /></button>
        <div className="profile"><div className="avatar">{name.charAt(0)}</div><div><strong>{name}</strong><small>Personal account</small></div></div>
      </div>
    </header>
  );
}
