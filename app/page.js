export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#0A0A0F",
      color: "#E8E8F0",
      fontFamily: "system-ui, sans-serif"
    }}>

      {/* Navigation */}
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 60px",
        borderBottom: "1px solid #1E1E2E"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 8, height: 8, borderRadius: "50%",
            background: "#00FFB2",
            boxShadow: "0 0 8px #00FFB2"
          }} />
          <span style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.5px" }}>
            DataMind
          </span>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <a href="/login" style={{
            padding: "10px 24px",
            border: "1px solid #1E1E2E",
            borderRadius: 8,
            color: "#888",
            textDecoration: "none",
            fontSize: 14
          }}>Log in</a>
          <a href="/signup" style={{
            padding: "10px 24px",
            background: "#00FFB2",
            borderRadius: 8,
            color: "#0A0A0F",
            textDecoration: "none",
            fontSize: 14,
            fontWeight: 700
          }}>Get Started</a>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        textAlign: "center",
        padding: "120px 60px 80px",
        maxWidth: 800,
        margin: "0 auto"
      }}>
        <div style={{
          display: "inline-block",
          padding: "6px 16px",
          border: "1px solid #00FFB230",
          borderRadius: 20,
          fontSize: 12,
          color: "#00FFB2",
          marginBottom: 32,
          background: "#00FFB210"
        }}>
          AI-Powered Shopify Analytics
        </div>

        <h1 style={{
          fontSize: 56,
          fontWeight: 800,
          lineHeight: 1.1,
          letterSpacing: "-2px",
          marginBottom: 24
        }}>
          Know exactly why your<br />
          <span style={{ color: "#00FFB2" }}>Shopify sales</span> change
        </h1>

        <p style={{
          fontSize: 18,
          color: "#666",
          lineHeight: 1.8,
          marginBottom: 48,
          maxWidth: 560,
          margin: "0 auto 48px"
        }}>
          Connect your store in one click. Get instant AI analysis of your
          revenue, orders, and customers — in plain English, no data team needed.
        </p>

        <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
          <a href="/signup" style={{
            padding: "16px 40px",
            background: "#00FFB2",
            borderRadius: 10,
            color: "#0A0A0F",
            textDecoration: "none",
            fontSize: 16,
            fontWeight: 700
          }}>Connect Your Store Free</a>
          <a href="#how" style={{
            padding: "16px 40px",
            border: "1px solid #1E1E2E",
            borderRadius: 10,
            color: "#888",
            textDecoration: "none",
            fontSize: 16
          }}>See How It Works</a>
        </div>
      </section>

      {/* Stats */}
      <section style={{
        display: "flex",
        justifyContent: "center",
        gap: 60,
        padding: "60px",
        borderTop: "1px solid #1E1E2E",
        borderBottom: "1px solid #1E1E2E"
      }}>
        {[
          { number: "2 min", label: "Setup time" },
          { number: "$0", label: "To get started" },
          { number: "1.7M+", label: "Shopify stores" },
          { number: "24/7", label: "AI monitoring" }
        ].map((stat) => (
          <div key={stat.label} style={{ textAlign: "center" }}>
            <div style={{
              fontSize: 36,
              fontWeight: 800,
              color: "#00FFB2",
              letterSpacing: "-1px"
            }}>{stat.number}</div>
            <div style={{ fontSize: 13, color: "#555", marginTop: 4 }}>
              {stat.label}
            </div>
          </div>
        ))}
      </section>

      {/* Features */}
      <section id="how" style={{
        maxWidth: 1000,
        margin: "0 auto",
        padding: "100px 60px"
      }}>
        <h2 style={{
          fontSize: 36,
          fontWeight: 800,
          textAlign: "center",
          marginBottom: 64,
          letterSpacing: "-1px"
        }}>Everything your store needs</h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 24
        }}>
          {[
            { icon: "📊", title: "Instant Dashboards", desc: "Revenue, orders, customers, and returns visualized automatically the moment you connect." },
            { icon: "🤖", title: "AI Insights", desc: "Know why your sales spiked or dropped. Plain English explanations, not just numbers." },
            { icon: "💬", title: "Ask Anything", desc: "Type any question about your store. 'What was my best product last month?' — answered instantly." },
            { icon: "🔔", title: "Smart Alerts", desc: "Get notified when something unusual happens — before it becomes a real problem." },
            { icon: "📈", title: "Trend Analysis", desc: "See patterns across weeks and months. Understand your store's growth trajectory clearly." },
            { icon: "🔒", title: "Secure by Default", desc: "Read-only access to your store. Your data is never shared or sold. Ever." }
          ].map((feature) => (
            <div key={feature.title} style={{
              background: "#12121A",
              border: "1px solid #1E1E2E",
              borderRadius: 12,
              padding: 28
            }}>
              <div style={{ fontSize: 28, marginBottom: 16 }}>{feature.icon}</div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 10 }}>
                {feature.title}
              </h3>
              <p style={{ fontSize: 14, color: "#555", lineHeight: 1.7 }}>
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section style={{
        maxWidth: 800,
        margin: "0 auto",
        padding: "0 60px 100px",
        textAlign: "center"
      }}>
        <h2 style={{
          fontSize: 36,
          fontWeight: 800,
          marginBottom: 16,
          letterSpacing: "-1px"
        }}>Simple pricing</h2>
        <p style={{ color: "#555", marginBottom: 48, fontSize: 15 }}>
          Start free. Upgrade when you're ready.
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 24
        }}>
          {[
            {
              name: "Free", price: "$0", period: "forever",
              features: ["1 store", "7 day history", "Basic charts", "AI summary"],
              cta: "Get Started", highlight: false
            },
            {
              name: "Pro", price: "$29", period: "per month",
              features: ["Unlimited stores", "Full history", "All charts", "AI Q&A", "Smart alerts", "Export reports"],
              cta: "Start Free Trial", highlight: true
            }
          ].map((plan) => (
            <div key={plan.name} style={{
              background: plan.highlight ? "#00FFB210" : "#12121A",
              border: `1px solid ${plan.highlight ? "#00FFB250" : "#1E1E2E"}`,
              borderRadius: 16,
              padding: 36
            }}>
              <div style={{ fontSize: 14, color: "#555", marginBottom: 8 }}>
                {plan.name}
              </div>
              <div style={{
                fontSize: 48,
                fontWeight: 800,
                color: plan.highlight ? "#00FFB2" : "#E8E8F0",
                letterSpacing: "-2px"
              }}>{plan.price}</div>
              <div style={{ fontSize: 13, color: "#444", marginBottom: 32 }}>
                {plan.period}
              </div>
              <ul style={{
                listStyle: "none", padding: 0,
                marginBottom: 32, textAlign: "left"
              }}>
                {plan.features.map((f) => (
                  <li key={f} style={{
                    fontSize: 14, color: "#888",
                    padding: "6px 0",
                    borderBottom: "1px solid #1E1E2E",
                    display: "flex", gap: 8, alignItems: "center"
                  }}>
                    <span style={{ color: "#00FFB2" }}>✓</span> {f}
                  </li>
                ))}
              </ul>
              <a href="/signup" style={{
                display: "block",
                padding: "14px",
                background: plan.highlight ? "#00FFB2" : "transparent",
                border: plan.highlight ? "none" : "1px solid #1E1E2E",
                borderRadius: 8,
                color: plan.highlight ? "#0A0A0F" : "#888",
                textDecoration: "none",
                fontSize: 14,
                fontWeight: plan.highlight ? 700 : 400,
                textAlign: "center"
              }}>{plan.cta}</a>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: "1px solid #1E1E2E",
        padding: "32px 60px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{
            width: 6, height: 6, borderRadius: "50%",
            background: "#00FFB2"
          }} />
          <span style={{ fontSize: 14, fontWeight: 700 }}>DataMind</span>
        </div>
        <div style={{ fontSize: 12, color: "#333" }}>
          © 2024 DataMind. All rights reserved.
        </div>
      </footer>

    </main>
  );
}