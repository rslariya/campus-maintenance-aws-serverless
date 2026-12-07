 import { useEffect, useState } from "react";
import { signOut, getSession, userFromSession } from "./aws";
import AuthScreen from "./AuthScreen";
import ReportForm from "./ReportForm";
import MyReports from "./MyReports";
import AdminDashboard from "./AdminDashboard";
import Analytics from "./Analytics";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("");

  useEffect(() => {
    getSession().then((s) => {
      if (s) setUser(userFromSession(s));
      setLoading(false);
    });
  }, []);

  const handleSignedIn = (session) => {
    setUser(userFromSession(session));
    setTab("");
  };

  const handleSignOut = () => {
    signOut();
    setUser(null);
    setTab("");
  };

  if (loading)
    return (
      <div className="page">
        <p className="muted">Loading...</p>
      </div>
    );

  if (!user) return <AuthScreen onSignedIn={handleSignedIn} />;

  const isAdmin = user.groups.includes("admin");
  const role = isAdmin ? "admin" : "student";
  const current = tab || (isAdmin ? "reports" : "new");
  const tabs = isAdmin
    ? [["reports", "All Reports"], ["analytics", "Analytics"]]
    : [["new", "New Report"], ["mine", "My Reports"]];
  const initial = user.email?.[0]?.toUpperCase() || "U";

  return (
    <div>
      <nav className="nav">
        <div className="nav-inner">
          <div className="brand">
            Campus Maintenance
            <small>CLASSROOMS &amp; LABS</small>
          </div>
          <div className="nav-right">
            <div className="user-pill">
              <div className="avatar">{initial}</div>
              <div>
                <b>{user.email}</b>
                <span>{role}</span>
              </div>
            </div>
            <button className="ghost" onClick={handleSignOut}>Sign out</button>
          </div>
        </div>
      </nav>

      <main className="page">
        <p className="eyebrow">{isAdmin ? "Admin Portal" : "Student Portal"}</p>
        <h1>Welcome</h1>

        <div className="card profile">
          <div className="avatar red lg">{initial}</div>
          <div>
            <h3>{user.email}</h3>
            <div className="chips">
              <span className="chip">{isAdmin ? "Administrator" : "Student"}</span>
            </div>
          </div>
        </div>

        <div className="tabs">
          {tabs.map(([key, label]) => (
            <button key={key} className={`tab ${current === key ? "active" : ""}`} onClick={() => setTab(key)}>
              {label}
            </button>
          ))}
        </div>

        {current === "new" && <ReportForm user={user} />}
        {current === "mine" && <MyReports user={user} />}
        {current === "reports" && <AdminDashboard />}
        {current === "analytics" && <Analytics />}
      </main>
    </div>
  );
}