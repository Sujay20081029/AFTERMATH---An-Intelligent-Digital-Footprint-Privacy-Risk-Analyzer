import { useState } from "react";
import type { PrivacyFinding } from "../types/task";
import { validateFinding } from "../schemas/taskSchema";

export function TaskCreationForm({ onAdd, onClose }: { onAdd: (finding: PrivacyFinding) => void; onClose: () => void }) {
  const [draft, setDraft] = useState<Partial<PrivacyFinding>>({ title: "", description: "", source: "", risk: "Medium", exposure: 50 });
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validateFinding(draft)) return;
    onAdd({ ...draft, id: crypto.randomUUID(), status: "Open", createdAt: "Just now" } as PrivacyFinding);
  };
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <form className="modal" onSubmit={submit}>
        <h2>Add privacy finding</h2>
        <label>Title<input value={draft.title || ""} onChange={(e) => setDraft({ ...draft, title: e.target.value })} /></label>
        <label>Description<textarea value={draft.description || ""} onChange={(e) => setDraft({ ...draft, description: e.target.value })} /></label>
        <label>Source<input value={draft.source || ""} onChange={(e) => setDraft({ ...draft, source: e.target.value })} /></label>
        <div className="modal-actions"><button type="button" className="secondary" onClick={onClose}>Cancel</button><button type="submit">Add finding</button></div>
      </form>
    </div>
  );
}
