import { useState, useEffect } from "react";
import Header from "./components/Header";
import PlannerPage from "./components/PlannerPage";
import TrackerPage from "./components/TrackerPage";
import InsightsPage from "./components/InsightsPage";
import "./index.css";

const STORAGE_KEY = "studyplanner_data";
const initialData = { sessions: [], scores: [], plan: null, planMeta: null };

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...initialData, ...JSON.parse(raw) } : initialData;
  } catch {
    return initialData;
  }
}

function SimpleLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div style={{minHeight:"100vh",background:"#0d1117",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"sans-serif"}}>
      <div style={{background:"#161b27",border:"1px solid #1e2533",borderRadius:"16px",padding:"40px 36px",width:"100%",maxWidth:"400px"}}>
        
        <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"32px"}}>
          <span style={{color:"#f97316",fontSize:"1.2rem"}}>◆</span>
          <span style={{color:"#fff",fontWeight:800,fontSize:"1.2rem"}}>StudyAI</span>
          <span style={{color:"#94a3b8",fontSize:"0.7rem",background:"#1e2533",border:"1px solid #2a3344",borderRadius:"20px",padding:"3px 10px"}}>Planner & Tracker</span>
        </div>

        <h2 style={{color:"#fff",margin:"0 0 6px",fontSize:"1.5rem",fontWeight:700}}>Welcome Back</h2>
        <p style={{color:"#64748b",margin:"0 0 28px",fontSize:"0.85rem"}}>Sign in to continue your study journey.</p>

        <div style={{marginBottom:"16px"}}>
          <div style={{color:"#64748b",fontSize:"0.72rem",letterSpacing:"0.08em",marginBottom:"6px",fontWeight:600}}>EMAIL</div>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={{width:"100%",background:"#0d1117",border:"1px solid #1e2533",borderRadius:"8px",padding:"12px 14px",color:"#e2e8f0",fontSize:"0.9rem",outline:"none",boxSizing:"border-box"}}
          />
        </div>

        <div style={{marginBottom:"24px"}}>
          <div style={{color:"#64748b",fontSize:"0.72rem",letterSpacing:"0.08em",marginBottom:"6px",fontWeight:600}}>PASSWORD</div>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{width:"100%",background:"#0d1117",border:"1px solid #1e2533",borderRadius:"8px",padding:"12px 14px",color:"#e2e8f0",fontSize:"0.9rem",outline:"none",boxSizing:"border-box"}}
          />
        </div>

        <button
          onClick={() => {
            if (email && password) onLogin({ name: email.split("@")[0], email });
          }}
          style={{width:"100%",padding:"14px",background:"#f97316",border:"none",borderRadius:"8px",color:"#fff",fontWeight:700,fontSize:"0.95rem",cursor:"pointer",letterSpacing:"0.02em"}}
        >
          ⚡ Sign In
        </button>

      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("planner");
  const [data, setData] = useState(loadData);
  const [toast, setToast] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2800);
  };

  const allSubjects = [
    ...new Set([
      ...(data.planMeta?.subjects || []),
      ...data.sessions.map(s => s.subject),
      ...data.scores.map(s => s.subject),
    ])
  ].filter(Boolean);

  if (!user) return <SimpleLogin onLogin={setUser} />;

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <Header tab={tab} setTab={setTab} />

      {toast && (
        <div style={{
          position: "fixed", bottom: "1.5rem", right: "1.5rem", zIndex: 999,
          padding: "0.7rem 1.2rem", borderRadius: "10px", fontSize: "0.875rem",
          fontWeight: 500, boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
          background: toast.type === "error" ? "#450a0a" : "#14532d",
          border: `1px solid ${toast.type === "error" ? "var(--red)" : "var(--green)"}`,
          color: toast.type === "error" ? "var(--red)" : "var(--green)"
        }}>
          {toast.msg}
        </div>
      )}

      <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem 1.5rem" }}>
        {tab === "planner" && <PlannerPage data={data} setData={setData} showToast={showToast} allSubjects={allSubjects} />}
        {tab === "tracker" && <TrackerPage data={data} setData={setData} showToast={showToast} allSubjects={allSubjects} />}
        {tab === "insights" && <InsightsPage data={data} allSubjects={allSubjects} />}
      </main>
    </div>
  );
}