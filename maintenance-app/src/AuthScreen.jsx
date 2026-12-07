import { useState } from "react";
import { signIn, signUp, confirmSignUp } from "./aws";

export default function AuthScreen({ onSignedIn }) {
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    try {
      if (mode === "signin") {
        onSignedIn(await signIn(email, password));
      } else if (mode === "signup") {
        await signUp(email, password);
        setMode("confirm");
        setMsg("We emailed you a verification code. Check spam too.");
      } else {
        await confirmSignUp(email, code);
        onSignedIn(await signIn(email, password));
      }
    } catch (err) {
      if (err.code === "UserNotConfirmedException") {
        setMode("confirm");
        setMsg("Please enter the code we emailed you.");
      } else {
        setMsg(err.message || "Something went wrong");
      }
    }
    setBusy(false);
  };

  const titles = { signin: "Sign in", signup: "Create account", confirm: "Verify your email" };

  return (
    <div className="login">
      <p className="eyebrow">Maintenance Portal</p>
      <h1>Campus Maintenance</h1>
      <form onSubmit={submit} className="card" style={{ textAlign: "left" }}>
        <h2>{titles[mode]}</h2>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        {mode !== "confirm" && (
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        )}
        {mode === "confirm" && (
          <input placeholder="Verification code" value={code} onChange={(e) => setCode(e.target.value)} required />
        )}
        <button type="submit" disabled={busy}>{busy ? "Please wait..." : titles[mode]}</button>
        {msg && <p className="muted">{msg}</p>}
        {mode === "signin" && (
          <button type="button" className="ghost" onClick={() => setMode("signup")}>New here? Create an account</button>
        )}
        {mode === "signup" && (
          <button type="button" className="ghost" onClick={() => setMode("signin")}>Already have an account? Sign in</button>
        )}
        <p className="muted">Password: at least 8 characters, with upper and lower case letters, a number and a symbol.</p>
      </form>
    </div>
  );
}