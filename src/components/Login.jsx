import { useState } from "react";
import "./Login.css";

export default function LoginPage({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password) {
      setError("Please fill in all required fields.");
      return;
    }
    if (isSignup && !form.name) {
      setError("Please enter your name.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const user = {
        name: form.name || form.email.split("@")[0],
        email: form.email,
      };
      localStorage.setItem("studyai_user", JSON.stringify(user));
      onLogin(user);
    }, 1200);
  };

  return (
    <div className="lp-root">
      <div className="lp-card">
        <div className="lp-brand">
          <span className="lp-brand-icon">◆</span>
          <span className="lp-brand-name">StudyAI</span>
          <span className="lp-brand-badge">Planner &amp; Tracker</span>
        </div>

        <h1 className="lp-title">
          {isSignup ? "Create Account" : "Welcome Back"}
        </h1>
        <p className="lp-sub">
          {isSignup
            ? "Start planning smarter today."
            : "Sign in to continue your study journey."}
        </p>

        <form className="lp-form" onSubmit={handleSubmit} noValidate>
          {isSignup && (
            <div className="lp-field">
              <label>FULL NAME</label>
              <input
                name="name"
                type="text"
                placeholder="Jane Doe"
                value={form.name}
                onChange={handleChange}
              />
            </div>
          )}
          <div className="lp-field">
            <label>EMAIL</label>
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
            />
          </div>
          <div className="lp-field">
            <label>PASSWORD</label>
            <input
              name="password"
              type="password"
              placeholder={isSignup ? "Min. 6 characters" : "••••••••"}
              value={form.password}
              onChange={handleChange}
            />
          </div>

          {error && <p className="lp-error">{error}</p>}

          <button type="submit" className="lp-btn-primary" disabled={loading}>
            {loading ? (
              <span className="lp-spinner" />
            ) : (
              <>⚡ {isSignup ? "Create Account" : "Sign In"}</>
            )}
          </button>
        </form>

        <button
          className="lp-btn-secondary"
          onClick={() => {
            setIsSignup(!isSignup);
            setForm({ name: "", email: "", password: "" });
            setError("");
          }}
        >
          {isSignup
            ? "Already have an account? Sign In"
            : "Don't have an account? Sign Up"}
        </button>
      </div>
    </div>
  );
}