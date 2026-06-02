"use client";
import { useState } from "react";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSignup() {
    if (!email || !password) { setError("Please fill in all fields."); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
    setLoading(true); setError(""); setMessage("");
    try {
      const res = await fetch("http://localhost:8000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (data.detail) { setError(data.detail); }
      else { setMessage("Account created! You can now log in."); }
    } catch {
      setError("Could not connect to server. Make sure backend is running.");
    }
    setLoading(false);
  }

  return (
    <div style={{ minHeight: "100vh", background: "#0A0A0F", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ background: "#12121A", border: "1px solid #1E1E2E", borderRadius: 16, padding: 48, width: "100%", maxWidth: 420 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 32 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#00FFB2", boxShadow: "0 0 8px #00FFB2" }} />
          <span style={{ fontSize: 18, fontWeight: 800, color: "#E8E8F0" }}>DataMind</span>
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: "#E8E8F0", marginBottom: 8 }}>Create your account</h1>
        <p style={{ fontSize: 14, color: "#555", marginBottom: 32 }}>Start analyzing your Shopify store for free</p>
        {error && (
          <div style={{ background: "#FF6B6B20", border: "1px solid #FF6B6B50", borderRadius: 8, padding: "12px 16px", marginBottom: 20, fontSize: 13, color: "#FF6B6B" }}>
            {error}
          </div>
        )}
        {message && (
          <div style={{ background: "#00FFB220", border: "1px solid #00FFB250", borderRadius: 8, padding: "12px 16px", marginBottom: 20, fontSize: 13, color: "#00FFB2" }}>
            {message}
          </div>
        )}
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 12, color: "#555", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.5px" }}>Email</div>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="you@example.com"
            style={{ width: "100%", background: "#0D0D15", border: "1px solid #1E1E2E", borderRadius: 8, padding: "12px 16px", color: "#E8E8F0", fontSize: 14, outline: "none", boxSizing: "border-box" }}
          />
        </div>
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 12, color: "#555", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.5px" }}>Password</div>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Min 6 characters"
            onKeyDown={e => e.key === "Enter" && handleSignup()}
            style={{ width: "100%", background: "#0D0D15", border: "1px solid #1E1E2E", borderRadius: 8, padding: "12px 16px", color: "#E8E8F0", fontSize: 14, outline: "none", boxSizing: "border-box" }}
          />
        </div>
        <button
          onClick={handleSignup}
          disabled={loading}
          style={{ width: "100%", padding: "14px", background: "#00FFB2", border: "none", borderRadius: 8, color: "#0A0A0F", fontSize: 15, fontWeight: 700, cursor: "pointer", opacity: loading ? 0.5 : 1 }}
        >
          {loading ? "Creating account..." : "Create Account"}
        </button>
        <p style={{ textAlign: "center", fontSize: 13, color: "#555", marginTop: 24 }}>
          Already have an account?{" "}
          <a href="/login" style={{ color: "#00FFB2", textDecoration: "none" }}>Log in</a>
        </p>
      </div>
    </div>
  );
}