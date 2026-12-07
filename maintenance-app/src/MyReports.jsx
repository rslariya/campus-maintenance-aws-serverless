import { useApi } from "./useApi";
import History from "./History";

export default function MyReports() {
  const { data, error } = useApi("/reports");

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
              <p className="muted">{r.building}, Room {r.room}</p>
            </div>
            <span className={`badge ${r.status}`}>{r.status.replace("_", " ")}</span>
          </div>
          <p>{r.description}</p>
          {r.photoUrl && <img className="photo" src={r.photoUrl} alt="issue" />}
          <History reportId={r.reportId} />
        </div>
      ))}
    </div>
  );
}