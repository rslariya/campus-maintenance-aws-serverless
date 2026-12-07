 import { useState } from "react";
import { api } from "./aws";

const empty = { building: "", room: "", issueType: "Projector", description: "" };

export default function ReportForm() {
  const [form, setForm] = useState(empty);
  const [file, setFile] = useState(null);
  const [fileKey, setFileKey] = useState(0);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    try {
      let photoKey = null;
      if (file) {
        const { uploadUrl, key } = await api("/upload-url", {
          method: "POST",
          body: JSON.stringify({ contentType: file.type }),
        });
        const put = await fetch(uploadUrl, {
          method: "PUT",
          headers: { "Content-Type": file.type },
          body: file,
        });
        if (!put.ok) throw new Error("Photo upload failed");
        photoKey = key;
      }
      await api("/reports", { method: "POST", body: JSON.stringify({ ...form, photoKey }) });
      setMsg("Report submitted!");
      setForm(empty);
      setFile(null);
      setFileKey((k) => k + 1);
    } catch (err) {
      setMsg("Error: " + err.message);
    }
    setBusy(false);
  };

  return (
    <form onSubmit={submit} className="card">
      <h2>Report an issue</h2>
      <input name="building" placeholder="Building" value={form.building} onChange={change} required />
      <input name="room" placeholder="Room" value={form.room} onChange={change} required />
      <select name="issueType" value={form.issueType} onChange={change}>
        <option>Projector</option>
        <option>Computer</option>
        <option>Air conditioner</option>
        <option>Lighting</option>
        <option>Network</option>
        <option>Lab equipment</option>
        <option>Other</option>
      </select>
      <textarea name="description" placeholder="Describe the problem" value={form.description} onChange={change} />
      <input key={fileKey} type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0] || null)} />
      <button type="submit" disabled={busy}>{busy ? "Submitting..." : "Submit"}</button>
      <p className="muted">{msg}</p>
    </form>
  );
}