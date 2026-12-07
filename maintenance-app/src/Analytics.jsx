 import { useApi } from "./useApi";

const countBy = (list, keyFn) => {
  const counts = {};
  list.forEach((r) => {
    const k = keyFn(r);
    counts[k] = (counts[k] || 0) + 1;
  });
  return Object.entries(counts).sort((a, b) => b[1] - a[1]);
};

const List = ({ title, rows }) => (
  <div className="card">
    <h2>{title}</h2>
    {rows.length === 0 && <p className="muted">No data yet.</p>}
    {rows.map(([name, n]) => (
      <div className="row" key={name}>
        <span>{name}</span>
        <b>{n}</b>
      </div>
    ))}
  </div>
);

export default function Analytics() {
  const { data } = useApi("/reports");
  const reports = data || [];

  const byType = countBy(reports, (r) => r.issueType);
  const byRoom = countBy(reports, (r) => `${r.building.trim()} - Room ${r.room.trim().toUpperCase()}`).slice(0, 5);
  const byStatus = countBy(reports, (r) => r.status);

  const resolved = reports.filter((r) => r.resolvedAt && r.createdAt);
  const avgHours = resolved.length
    ? resolved.reduce((sum, r) => sum + (r.resolvedAt - r.createdAt), 0) / resolved.length / 3600000
    : null;

  return (
    <div>
      <div className="stats">
        <div className="stat dark">
          <small>Avg. resolution time</small>
          <strong>{avgHours === null ? "-" : avgHours.toFixed(2) + " h"}</strong>
        </div>
        <div className="stat">
          <small>Total reports</small>
          <strong>{reports.length}</strong>
        </div>
      </div>
      <List title="Most reported issue types" rows={byType} />
      <List title="Problem rooms (top 5)" rows={byRoom} />
      <List title="Reports by status" rows={byStatus} />
    </div>
  );
}