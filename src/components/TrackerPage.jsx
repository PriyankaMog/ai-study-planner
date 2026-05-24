import { useState } from "react";

const COLORS = ["#f97316","#22d3ee","#a78bfa","#34d399","#fb7185","#fbbf24"];
const getColor = (name, list) => COLORS[list.indexOf(name) % COLORS.length] || "#f97316";

export default function TrackerPage({ data, setData, showToast, allSubjects }) {
  const [activeForm, setActiveForm] = useState("session");
  const [sSubject, setSSubject] = useState("");
  const [sDuration, setSDuration] = useState("");
  const [sFocus, setSFocus] = useState("4");
  const [sNotes, setSNotes] = useState("");
  const [scSubject, setScSubject] = useState("");
  const [scScore, setScScore] = useState("");
  const [scMax, setScMax] = useState("100");
  const [scType, setScType] = useState("Quiz");

  const logSession = () => {
    if (!sSubject.trim() || !sDuration) { showToast("Fill subject & duration!", "error"); return; }
    setData(d => ({ ...d, sessions: [{ id: Date.now(), subject: sSubject.trim(), duration: parseFloat(sDuration), focus: parseInt(sFocus), notes: sNotes, date: new Date().toISOString() }, ...d.sessions] }));
    setSSubject(""); setSDuration(""); setSFocus("4"); setSNotes("");
    showToast("Session logged! 📚");
  };

  const logScore = () => {
    if (!scSubject.trim() || !scScore) { showToast("Fill subject & score!", "error"); return; }
    setData(d => ({ ...d, scores: [{ id: Date.now(), subject: scSubject.trim(), score: parseFloat(scScore), max: parseFloat(scMax) || 100, type: scType, date: new Date().toISOString() }, ...d.scores] }));
    setScSubject(""); setScScore(""); setScMax("100");
    showToast("Score recorded! 🏆");
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "380px 1fr", gap: "1.5rem", alignItems: "start" }}>
      {/* Forms */}
      <div>
        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
          {["session","score"].map(f => (
            <button key={f} onClick={() => setActiveForm(f)} style={{
              flex: 1, padding: "0.5rem", borderRadius: "8px", fontSize: "0.85rem", cursor: "pointer",
              background: activeForm === f ? "rgba(249,115,22,0.12)" : "var(--surface2)",
              color: activeForm === f ? "var(--accent)" : "var(--muted)",
              border: activeForm === f ? "1px solid rgba(249,115,22,0.3)" : "1px solid var(--border)",
              fontFamily: "inherit"
            }}>
              {f === "session" ? "📚 Study Session" : "🏆 Score"}
            </button>
          ))}
        </div>

        <div style={card}>
          {activeForm === "session" ? (
            <>
              <h2 style={cardTitle}>📚 Log Study Session</h2>
              <Field label="Subject">
                <input style={inp} list="subs" placeholder="Mathematics" value={sSubject} onChange={e => setSSubject(e.target.value)} />
                <datalist id="subs">{allSubjects.map(s => <option key={s} value={s} />)}</datalist>
              </Field>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <Field label="Duration (hrs)">
                  <input style={inp} type="number" step="0.25" placeholder="1.5" value={sDuration} onChange={e => setSDuration(e.target.value)} />
                </Field>
                <Field label={`Focus: ${sFocus}/5`}>
                  <input type="range" min="1" max="5" value={sFocus} onChange={e => setSFocus(e.target.value)} style={{ width: "100%", accentColor: "var(--accent)", marginTop: "0.5rem" }} />
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem" }}><span>😴</span><span>🔥</span></div>
                </Field>
              </div>
              <Field label="Notes (optional)">
                <textarea style={{ ...inp, resize: "vertical", minHeight: "60px" }} placeholder="What did you cover?" value={sNotes} onChange={e => setSNotes(e.target.value)} />
              </Field>
              <button style={btnPrimary} onClick={logSession}>➕ Log Session</button>
            </>
          ) : (
            <>
              <h2 style={cardTitle}>🏆 Log Score</h2>
              <Field label="Subject">
                <input style={inp} list="subs2" placeholder="Physics" value={scSubject} onChange={e => setScSubject(e.target.value)} />
                <datalist id="subs2">{allSubjects.map(s => <option key={s} value={s} />)}</datalist>
              </Field>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <Field label="Your Score"><input style={inp} type="number" placeholder="85" value={scScore} onChange={e => setScScore(e.target.value)} /></Field>
                <Field label="Out of"><input style={inp} type="number" placeholder="100" value={scMax} onChange={e => setScMax(e.target.value)} /></Field>
              </div>
              <Field label="Type">
                <select style={inp} value={scType} onChange={e => setScType(e.target.value)}>
                  {["Quiz","Test","Exam","Assignment","Mock Test"].map(t => <option key={t}>{t}</option>)}
                </select>
              </Field>
              <button style={btnPrimary} onClick={logScore}>➕ Log Score</button>
            </>
          )}
        </div>
      </div>

      {/* History */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div style={card}>
          <h2 style={cardTitle}>📋 Recent Sessions <span style={badge}>{data.sessions.length}</span></h2>
          {data.sessions.length === 0 ? <p style={{ color: "var(--muted)", fontSize: "0.875rem" }}>No sessions yet.</p> : (
            data.sessions.slice(0, 8).map(s => (
              <div key={s.id} style={histItem}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: getColor(s.subject, allSubjects), flexShrink: 0, marginTop: 5 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: "0.875rem" }}>{s.subject}</div>
                  <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>{s.duration}h · Focus {s.focus}/5 · {new Date(s.date).toLocaleDateString()}</div>
                  {s.notes && <div style={{ fontSize: "0.75rem", color: "#475569", fontStyle: "italic" }}>{s.notes}</div>}
                </div>
                <button onClick={() => setData(d => ({ ...d, sessions: d.sessions.filter(x => x.id !== s.id) }))} style={delBtn}>✕</button>
              </div>
            ))
          )}
        </div>

        <div style={card}>
          <h2 style={cardTitle}>🏆 Recent Scores <span style={badge}>{data.scores.length}</span></h2>
          {data.scores.length === 0 ? <p style={{ color: "var(--muted)", fontSize: "0.875rem" }}>No scores yet.</p> : (
            data.scores.slice(0, 8).map(s => {
              const pct = Math.round((s.score / s.max) * 100);
              return (
                <div key={s.id} style={histItem}>
                  <div style={{ width: 42, height: 42, borderRadius: "50%", background: pct >= 80 ? "#34d399" : pct >= 60 ? "#fbbf24" : "#fb7185", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.65rem", fontWeight: 700, color: "#0a0f1e", flexShrink: 0 }}>{pct}%</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: "0.875rem" }}>{s.subject} <span style={{ fontSize: "0.7rem", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 4, padding: "1px 5px", color: "var(--muted)" }}>{s.type}</span></div>
                    <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>{s.score}/{s.max} · {new Date(s.date).toLocaleDateString()}</div>
                  </div>
                  <button onClick={() => setData(d => ({ ...d, scores: d.scores.filter(x => x.id !== s.id) }))} style={delBtn}>✕</button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div style={{ marginBottom: "1rem" }}>
      <label style={{ display: "block", fontSize: "0.75rem", color: "var(--muted)", marginBottom: "0.35rem", textTransform: "uppercase", letterSpacing: "0.04em" }}>{label}</label>
      {children}
    </div>
  );
}

const card = { background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "16px", padding: "1.5rem" };
const cardTitle = { fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.05rem", marginBottom: "1.25rem" };
const inp = { width: "100%", padding: "0.6rem 0.85rem", background: "var(--surface2)", border: "1px solid var(--border2)", borderRadius: "8px", color: "var(--text)", fontSize: "0.9rem", outline: "none", fontFamily: "inherit" };
const btnPrimary = { width: "100%", padding: "0.7rem", background: "var(--accent)", color: "white", border: "none", borderRadius: "10px", fontFamily: "Syne, sans-serif", fontSize: "0.95rem", fontWeight: 700, cursor: "pointer" };
const badge = { fontSize: "0.7rem", background: "rgba(249,115,22,0.15)", color: "var(--accent)", border: "1px solid rgba(249,115,22,0.3)", borderRadius: "20px", padding: "2px 8px", marginLeft: "8px" };
const histItem = { display: "flex", alignItems: "flex-start", gap: "0.75rem", padding: "0.65rem", background: "var(--surface2)", borderRadius: "10px", border: "1px solid var(--border)", marginBottom: "0.5rem" };
const delBtn = { background: "none", border: "none", color: "#475569", cursor: "pointer", fontSize: "0.75rem", padding: "2px 4px", borderRadius: "4px" };