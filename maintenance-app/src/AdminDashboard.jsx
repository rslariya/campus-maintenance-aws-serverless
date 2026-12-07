 import { api } from "./aws";
import { useApi } from "./useApi";
import History from "./History";

const STATUSES = ["reported", "verified", "assigned", "in_progress", "closed"];
const TEAMS = ["Electrical", "IT / Network", "Civil", "Housekeeping"];

export default function AdminDashboard() {
  const { data, error, reload } = useApi("/reports");

  const update = async (id, changes) => {
    try {
      await api(`/reports/${id}`, { method: "PATCH", body: JSON.stringify(changes) });
      await reload();
    } catch (e) {
      alert(e.message);
    }
  };

  if (error) return <p className="empty">Error: {error}</p>;
  if (!data) return <p className="empty">Loading...</p>;

  return (
    <div>
      {data.length === 0 && <p className="empty">No reports yet.</p>}
      {data.map((r) => (
        <div key={r.reportId} className="card">
          <div className="report-head">
            <div>
              <h3>{r.issueType}</h3>
              <p className="muted">{r.building}, Room {r.room} · by {r.reporterName}</p>
            </div>
            <span className={`badge ${r.status}`}>{r.status.replace("_", " ")}</span>
          </div>
          <p>{r.description}</p>
          {r.photoUrl && <img className="photo" src={r.photoUrl} alt="issue" />}
          <div className="controls">
            <select value={r.assignedTeam || ""} onChange={(e) => update(r.reportId, { assignedTeam: e.target.value })}>
              <option value="" disabled>Assign team</option>
              {TEAMS.map((t) => <option key={t}>{t}</option>)}
            </select>
            <select value={r.status} onChange={(e) => update(r.reportId, { status: e.target.value })}>
              {STATUSES.map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
            </select>
          </div>
          <History reportId={r.reportId} />
        </div>
      ))}
    </div>
  );
}