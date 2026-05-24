export default function Header({ tab, setTab }) {
  return (
    <header style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "1rem 2rem", borderBottom: "1px solid var(--border)",
      background: "rgba(10,15,30,0.9)", backdropFilter: "blur(12px)",
      position: "sticky", top: 0, zIndex: 100
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
        <span style={{ fontSize: "1.5rem", color: "var(--accent)" }}>◈</span>
        <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1.25rem" }}>StudyAI</span>
        <span style={{
          fontSize: "0.7rem", color: "var(--muted)", background: "var(--surface2)",
          border: "1px solid var(--border)", padding: "2px 8px", borderRadius: "20px"
        }}>Planner & Tracker</span>
      </div>

      <nav style={{ display: "flex", gap: "0.4rem" }}>
        {[
          { key: "planner", label: "⚡ Planner" },
          { key: "tracker", label: "📊 Tracker" },
          { key: "insights", label: "🔭 Insights" },
        ].map(({ key, label }) => (
          <button key={key} onClick={() => setTab(key)} style={{
            fontFamily: "DM Sans, sans-serif", fontSize: "0.875rem",
            padding: "0.45rem 1rem", borderRadius: "8px", cursor: "pointer",
            transition: "all 0.2s", border: "1px solid transparent",
            background: tab === key ? "rgba(249,115,22,0.1)" : "transparent",
            color: tab === key ? "var(--accent)" : "var(--muted)",
            borderColor: tab === key ? "rgba(249,115,22,0.3)" : "transparent"
          }}>
            {label}
          </button>
        ))}
      </nav>
    </header>
  );
}