 import { useEffect, useState } from "react";
import { api } from "./aws";

export default function History({ reportId }) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(null);

  useEffect(() => {
    if (!open) return;
    api(`/reports/${reportId}/history`).then(setItems).catch(() => setItems([]));
  }, [open, reportId]);

  return (
    <details onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>History</summary>
      {items === null && open && <div>Loading...</div>}
      {items?.map((h) => (
        <div key={h.at}>
          {new Date(h.at).toLocaleString()} - {h.status.replace("_", " ")}: {h.note}
        </div>
      ))}
    </details>
  );
}