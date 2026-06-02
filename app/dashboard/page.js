"use client";
import { useState } from "react";
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  PieChart, Pie, Cell, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, ScatterChart, Scatter,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, ComposedChart, ReferenceLine
} from "recharts";

const COLORS = ["#00FFB2", "#FF6B6B", "#4ECDC4", "#FFE66D", "#A78BFA", "#FB923C"];
const TT = { background: "#12121A", border: "1px solid #1E1E2E", borderRadius: 8, fontSize: 12 };
const CARD = { background: "#12121A", border: "1px solid #1E1E2E", borderRadius: 12, padding: 24, marginBottom: 24 };
const TAB = (a) => ({ padding: "6px 16px", background: a ? "#00FFB2" : "transparent", border: "1px solid", borderColor: a ? "#00FFB2" : "#1E1E2E", borderRadius: 6, color: a ? "#0A0A0F" : "#555", fontSize: 12, cursor: "pointer", fontWeight: a ? 700 : 400 });
const LABEL = { fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 8 };

const revenue = [
  { date: "Jan 1", revenue: 12400, orders: 98, customers: 87 },
  { date: "Jan 2", revenue: 9800, orders: 76, customers: 70 },
  { date: "Jan 3", revenue: 15200, orders: 120, customers: 105 },
  { date: "Jan 4", revenue: 11000, orders: 88, customers: 80 },
  { date: "Jan 5", revenue: 18500, orders: 145, customers: 130 },
  { date: "Jan 6", revenue: 21000, orders: 165, customers: 150 },
  { date: "Jan 7", revenue: 17300, orders: 136, customers: 122 },
  { date: "Jan 8", revenue: 13600, orders: 107, customers: 95 },
  { date: "Jan 9", revenue: 10200, orders: 81, customers: 74 },
  { date: "Jan 10", revenue: 16800, orders: 132, customers: 118 },
  { date: "Jan 11", revenue: 19400, orders: 153, customers: 138 },
  { date: "Jan 12", revenue: 22100, orders: 174, customers: 158 },
  { date: "Jan 13", revenue: 14700, orders: 116, customers: 104 },
  { date: "Jan 14", revenue: 11900, orders: 94, customers: 85 },
];

const products = [
  { name: "iPhone Case", sales: 4200, units: 340, returns: 12 },
  { name: "Screen Guard", sales: 3100, units: 280, returns: 8 },
  { name: "Charger", sales: 2800, units: 210, returns: 15 },
  { name: "Earbuds", sales: 2200, units: 190, returns: 22 },
  { name: "Phone Stand", sales: 1800, units: 160, returns: 6 },
  { name: "Cable", sales: 1400, units: 220, returns: 9 },
];

const categories = [
  { name: "Cases", value: 40 },
  { name: "Accessories", value: 30 },
  { name: "Audio", value: 20 },
  { name: "Other", value: 10 }
];

const traffic = [
  { source: "Organic", value: 35 },
  { source: "Paid Ads", value: 28 },
  { source: "Social", value: 20 },
  { source: "Email", value: 12 },
  { source: "Direct", value: 5 }
];

const hourly = [
  { hour: "6am", orders: 12 },
  { hour: "8am", orders: 28 },
  { hour: "10am", orders: 45 },
  { hour: "12pm", orders: 62 },
  { hour: "2pm", orders: 58 },
  { hour: "4pm", orders: 71 },
  { hour: "6pm", orders: 89 },
  { hour: "8pm", orders: 76 },
  { hour: "10pm", orders: 43 },
  { hour: "12am", orders: 18 }
];

const weekly = [
  { day: "Mon", revenue: 18400, target: 20000 },
  { day: "Tue", revenue: 22100, target: 20000 },
  { day: "Wed", revenue: 19800, target: 20000 },
  { day: "Thu", revenue: 24500, target: 20000 },
  { day: "Fri", revenue: 28900, target: 20000 },
  { day: "Sat", revenue: 31200, target: 20000 },
  { day: "Sun", revenue: 21000, target: 20000 }
];

const radar = [
  { metric: "Revenue", A: 85, B: 70 },
  { metric: "Orders", A: 78, B: 65 },
  { metric: "Retention", A: 62, B: 80 },
  { metric: "AOV", A: 90, B: 55 },
  { metric: "Conversion", A: 72, B: 68 },
  { metric: "Satisfaction", A: 88, B: 75 }
];

const funnel = [
  { stage: "Store Visits", value: 12400, pct: "100%" },
  { stage: "Product Views", value: 8680, pct: "70%" },
  { stage: "Add to Cart", value: 3720, pct: "30%" },
  { stage: "Checkout", value: 2108, pct: "17%" },
  { stage: "Purchase", value: 1485, pct: "12%" }
];

const cohort = [
  { week: "Week 1", w1: 100, w2: 68, w3: 52, w4: 44 },
  { week: "Week 2", w1: 100, w2: 71, w3: 55, w4: 47 },
  { week: "Week 3", w1: 100, w2: 65, w3: 49, w4: 41 },
  { week: "Week 4", w1: 100, w2: 73, w3: 58, w4: 50 }
];

const forecast = [
  { date: "Jan 1", actual: 12400, forecast: null },
  { date: "Jan 3", actual: 15200, forecast: null },
  { date: "Jan 5", actual: 18500, forecast: null },
  { date: "Jan 7", actual: 17300, forecast: null },
  { date: "Jan 9", actual: 10200, forecast: null },
  { date: "Jan 11", actual: 19400, forecast: null },
  { date: "Jan 14", actual: 11900, forecast: null },
  { date: "Jan 16", actual: null, forecast: 16200 },
  { date: "Jan 18", actual: null, forecast: 18900 },
  { date: "Jan 20", actual: null, forecast: 21400 },
  { date: "Jan 22", actual: null, forecast: 19800 },
  { date: "Jan 24", actual: null, forecast: 23100 },
  { date: "Jan 26", actual: null, forecast: 25600 },
  { date: "Jan 28", actual: null, forecast: 22400 },
];

const churnRisk = [
  { segment: "Champions", count: 320, risk: 5, revenue: 48000 },
  { segment: "Loyal", count: 280, risk: 12, revenue: 36000 },
  { segment: "At Risk", count: 195, risk: 45, revenue: 22000 },
  { segment: "Dormant", count: 140, risk: 78, revenue: 8400 },
  { segment: "Lost", count: 88, risk: 95, revenue: 2100 },
];

const inventoryForecast = [
  { product: "iPhone Case", current: 340, predicted: 420, reorder: 200 },
  { product: "Screen Guard", current: 180, predicted: 310, reorder: 150 },
  { product: "Charger", current: 95, predicted: 240, reorder: 100 },
  { product: "Earbuds", current: 210, predicted: 195, reorder: 80 },
  { product: "Phone Stand", current: 320, predicted: 160, reorder: 60 },
];

const channelROI = [
  { channel: "Google Ads", spend: 4200, revenue: 18900, roas: 4.5, conversions: 142 },
  { channel: "Facebook", spend: 3100, revenue: 11160, roas: 3.6, conversions: 98 },
  { channel: "Instagram", spend: 1800, revenue: 7920, roas: 4.4, conversions: 72 },
  { channel: "Email", spend: 400, revenue: 6800, roas: 17.0, conversions: 89 },
  { channel: "TikTok", spend: 2200, revenue: 7040, roas: 3.2, conversions: 61 },
  { channel: "Organic", spend: 0, revenue: 12400, roas: null, conversions: 210 },
];

const campaignTrend = [
  { week: "W1", google: 4200, facebook: 2800, email: 1200, organic: 3100 },
  { week: "W2", google: 5100, facebook: 3200, email: 1800, organic: 3400 },
  { week: "W3", google: 4800, facebook: 2900, email: 2100, organic: 3800 },
  { week: "W4", google: 6200, facebook: 3600, email: 2400, organic: 4200 },
];

const clvSegments = [
  { segment: "High Value", clv: 840, customers: 180, avgOrders: 6.2 },
  { segment: "Mid Value", clv: 420, customers: 340, avgOrders: 3.1 },
  { segment: "Low Value", clv: 180, customers: 520, avgOrders: 1.4 },
  { segment: "One-Time", clv: 89, customers: 445, avgOrders: 1.0 },
];

const pnl = [
  { month: "Aug", revenue: 142000, gross: 85200, profit: 43200 },
  { month: "Sep", revenue: 158000, gross: 94800, profit: 50800 },
  { month: "Oct", revenue: 171000, gross: 102600, profit: 57600 },
  { month: "Nov", revenue: 198000, gross: 118800, profit: 70800 },
  { month: "Dec", revenue: 241000, gross: 144600, profit: 92600 },
  { month: "Jan", revenue: 194900, gross: 116940, profit: 70940 },
];

const costBreakdown = [
  { name: "Cost of Goods", value: 40 },
  { name: "Marketing", value: 18 },
  { name: "Operations", value: 12 },
  { name: "Fulfillment", value: 10 },
  { name: "Platform Fees", value: 8 },
  { name: "Other", value: 12 },
];

const breakeven = [
  { units: 0, revenue: 0, costs: 28000 },
  { units: 200, revenue: 26200, costs: 33600 },
  { units: 400, revenue: 52400, costs: 39200 },
  { units: 600, revenue: 78600, costs: 44800 },
  { units: 800, revenue: 104800, costs: 50400 },
  { units: 1000, revenue: 131000, costs: 56000 },
  { units: 1200, revenue: 157200, costs: 61600 },
];

const correlation = [
  { x: 4200, y: 12400 }, { x: 3100, y: 9800 },
  { x: 5800, y: 15200 }, { x: 4400, y: 11000 },
  { x: 7200, y: 18500 }, { x: 8100, y: 21000 },
  { x: 6800, y: 17300 }, { x: 5200, y: 13600 },
  { x: 3900, y: 10200 }, { x: 6400, y: 16800 },
  { x: 7600, y: 19400 }, { x: 8600, y: 22100 },
  { x: 5600, y: 14700 }, { x: 4600, y: 11900 },
];

const distribution = [
  { range: "$0-50", count: 182 },
  { range: "$50-100", count: 341 },
  { range: "$100-150", count: 428 },
  { range: "$150-200", count: 289 },
  { range: "$200-250", count: 164 },
  { range: "$250-300", count: 98 },
  { range: "$300+", count: 47 },
];

const topStats = [
  { label: "Total Revenue", value: "$194,900", change: "+12.5%", up: true },
  { label: "Total Orders", value: "1,485", change: "+8.2%", up: true },
  { label: "Avg Order Value", value: "$131", change: "+3.1%", up: true },
  { label: "Return Rate", value: "4.2%", change: "-0.8%", up: false },
  { label: "Conversion Rate", value: "11.98%", change: "+1.2%", up: true },
  { label: "New Customers", value: "892", change: "+15.4%", up: true },
  { label: "Repeat Buyers", value: "593", change: "+6.8%", up: true },
  { label: "Revenue/Customer", value: "$218", change: "+4.5%", up: true },
];

const Section = ({ title, subtitle, badge, children }) => (
  <div style={CARD}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
      <div>
        <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{title}</div>
        {subtitle && <div style={{ fontSize: 13, color: "#555" }}>{subtitle}</div>}
      </div>
      {badge && (
        <div style={{ padding: "4px 12px", background: "#00FFB210", border: "1px solid #00FFB230", borderRadius: 20, fontSize: 11, color: "#00FFB2" }}>
          {badge}
        </div>
      )}
    </div>
    {children}
  </div>
);

const NavItem = ({ id, label, active, onClick }) => (
  <button onClick={() => onClick(id)} style={{
    display: "block", width: "100%", textAlign: "left",
    padding: "10px 16px", background: active ? "#00FFB215" : "transparent",
    border: "none", borderLeft: "3px solid",
    borderLeftColor: active ? "#00FFB2" : "transparent",
    color: active ? "#00FFB2" : "#555", fontSize: 13, cursor: "pointer",
    marginBottom: 2, borderRadius: "0 6px 6px 0"
  }}>
    {label}
  </button>
);

export default function Dashboard() {
  const [section, setSection] = useState("overview");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [revTab, setRevTab] = useState("area");
  const [prodTab, setProdTab] = useState("bar");

  async function askAI() {
    if (!question.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/ai/question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: question })
      });
      const data = await res.json();
      setAnswer(data.answer || "No answer received.");
    } catch (err) {
      setAnswer("Error connecting to backend. Make sure backend is running.");
    }
    setLoading(false);
  }

  const navSections = [
    { id: "overview", label: " Overview" },
    { id: "revenue", label: " Revenue & Trends" },
    { id: "predictive", label: " Predictive Analytics" },
    { id: "marketing", label: " Marketing Analytics" },
    { id: "financial", label: " Financial Analytics" },
    { id: "statistical", label: " Statistical Analysis" },
    { id: "customers", label: " Customer Analytics" },
    { id: "products", label: " Product Analytics" },
    { id: "ai", label: " AI Assistant" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#0A0A0F", color: "#E8E8F0", fontFamily: "system-ui, sans-serif" }}>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 32px", borderBottom: "1px solid #1E1E2E", background: "#0D0D15", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#00FFB2", boxShadow: "0 0 8px #00FFB2" }} />
          <span style={{ fontSize: 18, fontWeight: 800 }}>DataMind</span>
          <span style={{ color: "#333", fontSize: 12, marginLeft: 8 }}>/ DataMind-test</span>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span style={{ fontSize: 12, color: "#555" }}>10/24 Analytics Categories</span>
          <div style={{ padding: "6px 16px", background: "#00FFB210", border: "1px solid #00FFB230", borderRadius: 20, fontSize: 12, color: "#00FFB2" }}>
            Live
          </div>
        </div>
      </div>

      <div style={{ display: "flex" }}>
        <div style={{ width: 220, background: "#0D0D15", borderRight: "1px solid #1E1E2E", minHeight: "calc(100vh - 57px)", padding: "24px 8px", flexShrink: 0 }}>
          <div style={{ fontSize: 10, color: "#333", textTransform: "uppercase", letterSpacing: "1px", padding: "0 16px", marginBottom: 12 }}>
            Navigation
          </div>
          {navSections.map(n => (
            <NavItem key={n.id} id={n.id} label={n.label} active={section === n.id} onClick={setSection} />
          ))}
        </div>

        <div style={{ flex: 1, padding: 32, overflowY: "auto" }}>

          {section === "overview" && (
            <>
              <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Store Overview</h2>
              <p style={{ color: "#555", fontSize: 14, marginBottom: 28 }}>Last 14 days</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
                {topStats.map(s => (
                  <div key={s.label} style={{ ...CARD, padding: 20, marginBottom: 0 }}>
                    <div style={LABEL}>{s.label}</div>
                    <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 6 }}>{s.value}</div>
                    <div style={{ fontSize: 12, color: s.up ? "#00FFB2" : "#FF6B6B" }}>{s.change} vs last period</div>
                  </div>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
                <Section title="Category Mix">
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie data={categories} cx="50%" cy="50%" outerRadius={75} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                        {categories.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                      </Pie>
                      <Tooltip contentStyle={TT} />
                    </PieChart>
                  </ResponsiveContainer>
                </Section>
                <Section title="Traffic Sources">
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie data={traffic} cx="50%" cy="50%" innerRadius={45} outerRadius={75} dataKey="value" label={({ source, percent }) => `${source} ${(percent * 100).toFixed(0)}%`}>
                        {traffic.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                      </Pie>
                      <Tooltip contentStyle={TT} />
                    </PieChart>
                  </ResponsiveContainer>
                </Section>
                <Section title="Performance Radar">
                  <ResponsiveContainer width="100%" height={200}>
                    <RadarChart data={radar}>
                      <PolarGrid stroke="#1E1E2E" />
                      <PolarAngleAxis dataKey="metric" tick={{ fill: "#555", fontSize: 10 }} />
                      <Radar name="Your Store" dataKey="A" stroke="#00FFB2" fill="#00FFB2" fillOpacity={0.2} />
                      <Radar name="Industry" dataKey="B" stroke="#FF6B6B" fill="#FF6B6B" fillOpacity={0.1} />
                      <Legend wrapperStyle={{ fontSize: 11 }} />
                      <Tooltip contentStyle={TT} />
                    </RadarChart>
                  </ResponsiveContainer>
                </Section>
              </div>
              <Section title="Conversion Funnel" subtitle="Visitor to purchase journey">
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {funnel.map((f, i) => (
                    <div key={f.stage} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                      <div style={{ width: 110, fontSize: 12, color: "#888", textAlign: "right" }}>{f.stage}</div>
                      <div style={{ flex: 1, background: "#0D0D15", borderRadius: 6, height: 32, overflow: "hidden" }}>
                        <div style={{ width: f.pct, height: "100%", background: `rgba(0,255,178,${1 - i * 0.15})`, borderRadius: 6, display: "flex", alignItems: "center", paddingLeft: 12 }}>
                          <span style={{ fontSize: 12, fontWeight: 700, color: "#0A0A0F" }}>{f.value.toLocaleString()}</span>
                        </div>
                      </div>
                      <div style={{ width: 40, fontSize: 12, color: "#555" }}>{f.pct}</div>
                    </div>
                  ))}
                </div>
              </Section>
            </>
          )}

          {section === "revenue" && (
            <>
              <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Revenue and Trends</h2>
              <p style={{ color: "#555", fontSize: 14, marginBottom: 28 }}>Daily, weekly and hourly performance</p>
              <Section title="Revenue Over Time" subtitle="14-day trend">
                <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
                  {["area", "line", "composed"].map(t => (
                    <button key={t} style={TAB(revTab === t)} onClick={() => setRevTab(t)}>{t}</button>
                  ))}
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  {revTab === "area" ? (
                    <AreaChart data={revenue}>
                      <defs>
                        <linearGradient id="rv" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00FFB2" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#00FFB2" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" />
                      <XAxis dataKey="date" tick={{ fill: "#444", fontSize: 11 }} />
                      <YAxis tick={{ fill: "#444", fontSize: 11 }} />
                      <Tooltip contentStyle={TT} />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                      <Area type="monotone" dataKey="revenue" stroke="#00FFB2" fill="url(#rv)" strokeWidth={2} />
                      <Area type="monotone" dataKey="customers" stroke="#4ECDC4" fill="none" strokeWidth={2} />
                    </AreaChart>
                  ) : revTab === "line" ? (
                    <LineChart data={revenue}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" />
                      <XAxis dataKey="date" tick={{ fill: "#444", fontSize: 11 }} />
                      <YAxis tick={{ fill: "#444", fontSize: 11 }} />
                      <Tooltip contentStyle={TT} />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                      <Line type="monotone" dataKey="revenue" stroke="#00FFB2" strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="orders" stroke="#FF6B6B" strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="customers" stroke="#4ECDC4" strokeWidth={2} dot={false} />
                    </LineChart>
                  ) : (
                    <ComposedChart data={revenue}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" />
                      <XAxis dataKey="date" tick={{ fill: "#444", fontSize: 11 }} />
                      <YAxis tick={{ fill: "#444", fontSize: 11 }} />
                      <Tooltip contentStyle={TT} />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                      <Bar dataKey="orders" fill="#1E1E2E" radius={[4, 4, 0, 0]} />
                      <Line type="monotone" dataKey="revenue" stroke="#00FFB2" strokeWidth={2} dot={false} />
                    </ComposedChart>
                  )}
                </ResponsiveContainer>
              </Section>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <Section title="Weekly Revenue vs Target">
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={weekly}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" />
                      <XAxis dataKey="day" tick={{ fill: "#444", fontSize: 11 }} />
                      <YAxis tick={{ fill: "#444", fontSize: 11 }} />
                      <Tooltip contentStyle={TT} />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                      <Bar dataKey="revenue" fill="#00FFB2" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="target" fill="#2A2A3E" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </Section>
                <Section title="Orders by Hour">
                  <ResponsiveContainer width="100%" height={250}>
                    <AreaChart data={hourly}>
                      <defs>
                        <linearGradient id="oh" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#A78BFA" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#A78BFA" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" />
                      <XAxis dataKey="hour" tick={{ fill: "#444", fontSize: 11 }} />
                      <YAxis tick={{ fill: "#444", fontSize: 11 }} />
                      <Tooltip contentStyle={TT} />
                      <Area type="monotone" dataKey="orders" stroke="#A78BFA" fill="url(#oh)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </Section>
              </div>
            </>
          )}

          {section === "predictive" && (
            <>
              <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Predictive Analytics</h2>
              <p style={{ color: "#555", fontSize: 14, marginBottom: 28 }}>Forecasts, churn risk, and inventory predictions</p>
              <Section title="Revenue Forecast" subtitle="Actual vs predicted next 14 days" badge="AI Powered">
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={forecast}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" />
                    <XAxis dataKey="date" tick={{ fill: "#444", fontSize: 11 }} />
                    <YAxis tick={{ fill: "#444", fontSize: 11 }} />
                    <Tooltip contentStyle={TT} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <ReferenceLine x="Jan 14" stroke="#333" strokeDasharray="4 4" label={{ value: "Today", fill: "#555", fontSize: 11 }} />
                    <Line type="monotone" dataKey="actual" stroke="#00FFB2" strokeWidth={2} dot={false} name="Actual" />
                    <Line type="monotone" dataKey="forecast" stroke="#FFE66D" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Forecast" />
                  </ComposedChart>
                </ResponsiveContainer>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginTop: 20 }}>
                  {[
                    { label: "Predicted Revenue", value: "$162,400" },
                    { label: "Predicted Orders", value: "1,240" },
                    { label: "Confidence", value: "87%" }
                  ].map(s => (
                    <div key={s.label} style={{ background: "#0D0D15", borderRadius: 8, padding: 16 }}>
                      <div style={LABEL}>{s.label}</div>
                      <div style={{ fontSize: 22, fontWeight: 800, color: "#FFE66D" }}>{s.value}</div>
                    </div>
                  ))}
                </div>
              </Section>
              <Section title="Customer Churn Risk" subtitle="Segmented by purchase behavior" badge="Predictive">
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={churnRisk}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" />
                    <XAxis dataKey="segment" tick={{ fill: "#444", fontSize: 11 }} />
                    <YAxis tick={{ fill: "#444", fontSize: 11 }} />
                    <Tooltip contentStyle={TT} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Bar dataKey="count" fill="#4ECDC4" radius={[4, 4, 0, 0]} name="Customers" />
                    <Bar dataKey="risk" fill="#FF6B6B" radius={[4, 4, 0, 0]} name="Churn Risk" />
                  </BarChart>
                </ResponsiveContainer>
                <div style={{ marginTop: 16 }}>
                  {churnRisk.filter(c => c.risk > 40).map(c => (
                    <div key={c.segment} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 16px", background: "#0D0D15", borderRadius: 8, marginBottom: 8, borderLeft: "3px solid #FF6B6B" }}>
                      <div>
                        <span style={{ fontSize: 13, fontWeight: 700 }}>{c.segment}</span>
                        <span style={{ fontSize: 12, color: "#555", marginLeft: 8 }}>{c.count} customers</span>
                      </div>
                      <span style={{ fontSize: 13, color: "#FF6B6B", fontWeight: 700 }}>{c.risk}% churn risk</span>
                    </div>
                  ))}
                </div>
              </Section>
              <Section title="Inventory Forecast" subtitle="Predicted stock needs vs current levels">
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={inventoryForecast}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" />
                    <XAxis dataKey="product" tick={{ fill: "#444", fontSize: 11 }} />
                    <YAxis tick={{ fill: "#444", fontSize: 11 }} />
                    <Tooltip contentStyle={TT} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Bar dataKey="current" fill="#4ECDC4" radius={[4, 4, 0, 0]} name="Current Stock" />
                    <Bar dataKey="predicted" fill="#FFE66D" radius={[4, 4, 0, 0]} name="Predicted Demand" />
                    <Bar dataKey="reorder" fill="#FF6B6B" radius={[4, 4, 0, 0]} name="Reorder Point" />
                  </BarChart>
                </ResponsiveContainer>
              </Section>
            </>
          )}

          {section === "marketing" && (
            <>
              <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Marketing Analytics</h2>
              <p style={{ color: "#555", fontSize: 14, marginBottom: 28 }}>Channel ROI, campaigns, and customer lifetime value</p>
              <Section title="Channel ROI" subtitle="Revenue and ROAS by marketing channel">
                <div style={{ overflowX: "auto", marginBottom: 20 }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid #1E1E2E" }}>
                        {["Channel", "Ad Spend", "Revenue", "ROAS", "Conversions"].map(h => (
                          <th key={h} style={{ textAlign: "left", padding: "8px 12px", color: "#555", fontWeight: 500 }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {channelROI.map(c => (
                        <tr key={c.channel} style={{ borderBottom: "1px solid #1E1E2E" }}>
                          <td style={{ padding: "10px 12px", fontWeight: 600 }}>{c.channel}</td>
                          <td style={{ padding: "10px 12px", color: "#888" }}>${c.spend.toLocaleString()}</td>
                          <td style={{ padding: "10px 12px", color: "#00FFB2" }}>${c.revenue.toLocaleString()}</td>
                          <td style={{ padding: "10px 12px", color: c.roas > 10 ? "#00FFB2" : c.roas > 4 ? "#FFE66D" : "#FF6B6B" }}>
                            {c.roas ? `${c.roas}x` : "Organic"}
                          </td>
                          <td style={{ padding: "10px 12px" }}>{c.conversions}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={channelROI}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" />
                    <XAxis dataKey="channel" tick={{ fill: "#444", fontSize: 11 }} />
                    <YAxis tick={{ fill: "#444", fontSize: 11 }} />
                    <Tooltip contentStyle={TT} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Bar dataKey="spend" fill="#FF6B6B" radius={[4, 4, 0, 0]} name="Ad Spend" />
                    <Bar dataKey="revenue" fill="#00FFB2" radius={[4, 4, 0, 0]} name="Revenue" />
                  </BarChart>
                </ResponsiveContainer>
              </Section>
              <Section title="Campaign Trend" subtitle="Revenue by channel over 4 weeks">
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={campaignTrend}>
                    <defs>
                      <linearGradient id="ct0" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00FFB2" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#00FFB2" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="ct1" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FF6B6B" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#FF6B6B" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="ct2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FFE66D" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#FFE66D" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="ct3" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4ECDC4" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#4ECDC4" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" />
                    <XAxis dataKey="week" tick={{ fill: "#444", fontSize: 11 }} />
                    <YAxis tick={{ fill: "#444", fontSize: 11 }} />
                    <Tooltip contentStyle={TT} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Area type="monotone" dataKey="google" stroke="#00FFB2" fill="url(#ct0)" strokeWidth={2} />
                    <Area type="monotone" dataKey="facebook" stroke="#FF6B6B" fill="url(#ct1)" strokeWidth={2} />
                    <Area type="monotone" dataKey="email" stroke="#FFE66D" fill="url(#ct2)" strokeWidth={2} />
                    <Area type="monotone" dataKey="organic" stroke="#4ECDC4" fill="url(#ct3)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </Section>
              <Section title="Customer Lifetime Value Segments">
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                  {clvSegments.map((s, i) => (
                    <div key={s.segment} style={{ background: "#0D0D15", borderRadius: 10, padding: 20, borderTop: `3px solid ${COLORS[i]}` }}>
                      <div style={LABEL}>{s.segment}</div>
                      <div style={{ fontSize: 24, fontWeight: 800, color: COLORS[i], marginBottom: 8 }}>${s.clv}</div>
                      <div style={{ fontSize: 12, color: "#666" }}>{s.customers} customers</div>
                      <div style={{ fontSize: 12, color: "#666" }}>{s.avgOrders} avg orders</div>
                    </div>
                  ))}
                </div>
              </Section>
            </>
          )}

          {section === "financial" && (
            <>
              <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Financial Analytics</h2>
              <p style={{ color: "#555", fontSize: 14, marginBottom: 28 }}>P and L, cost breakdown, and break-even analysis</p>
              <Section title="Profit and Loss" subtitle="6-month financial overview">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={pnl}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" />
                    <XAxis dataKey="month" tick={{ fill: "#444", fontSize: 11 }} />
                    <YAxis tick={{ fill: "#444", fontSize: 11 }} />
                    <Tooltip contentStyle={TT} formatter={v => `$${v.toLocaleString()}`} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Bar dataKey="revenue" fill="#4ECDC4" radius={[4, 4, 0, 0]} name="Revenue" />
                    <Bar dataKey="gross" fill="#00FFB2" radius={[4, 4, 0, 0]} name="Gross Profit" />
                    <Bar dataKey="profit" fill="#FFE66D" radius={[4, 4, 0, 0]} name="Net Profit" />
                  </BarChart>
                </ResponsiveContainer>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginTop: 20 }}>
                  {[
                    { label: "Gross Margin", value: "60%", color: "#00FFB2" },
                    { label: "Net Margin", value: "36.4%", color: "#FFE66D" },
                    { label: "MoM Growth", value: "+23.8%", color: "#4ECDC4" }
                  ].map(s => (
                    <div key={s.label} style={{ background: "#0D0D15", borderRadius: 8, padding: 16 }}>
                      <div style={LABEL}>{s.label}</div>
                      <div style={{ fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</div>
                    </div>
                  ))}
                </div>
              </Section>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <Section title="Cost Breakdown">
                  <ResponsiveContainer width="100%" height={260}>
                    <PieChart>
                      <Pie data={costBreakdown} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                        {costBreakdown.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Pie>
                      <Tooltip contentStyle={TT} />
                    </PieChart>
                  </ResponsiveContainer>
                </Section>
                <Section title="Break-Even Analysis">
                  <ResponsiveContainer width="100%" height={260}>
                    <LineChart data={breakeven}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" />
                      <XAxis dataKey="units" tick={{ fill: "#444", fontSize: 11 }} />
                      <YAxis tick={{ fill: "#444", fontSize: 11 }} />
                      <Tooltip contentStyle={TT} formatter={v => `$${v.toLocaleString()}`} />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                      <Line type="monotone" dataKey="revenue" stroke="#00FFB2" strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="costs" stroke="#FF6B6B" strokeWidth={2} dot={false} />
                      <ReferenceLine x={430} stroke="#FFE66D" strokeDasharray="4 4" label={{ value: "Break-even", fill: "#FFE66D", fontSize: 11 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </Section>
              </div>
            </>
          )}

          {section === "statistical" && (
            <>
              <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Statistical Analysis</h2>
              <p style={{ color: "#555", fontSize: 14, marginBottom: 28 }}>Correlations, distributions, and cohort retention</p>
              <Section title="Ad Spend vs Revenue Correlation" badge="r = 0.94">
                <ResponsiveContainer width="100%" height={300}>
                  <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" />
                    <XAxis dataKey="x" name="Ad Spend" tick={{ fill: "#444", fontSize: 11 }} />
                    <YAxis dataKey="y" name="Revenue" tick={{ fill: "#444", fontSize: 11 }} />
                    <Tooltip contentStyle={TT} cursor={{ strokeDasharray: "3 3" }} />
                    <Scatter data={correlation} fill="#00FFB2" />
                  </ScatterChart>
                </ResponsiveContainer>
                <div style={{ padding: "12px 16px", background: "#0D0D15", borderRadius: 8, marginTop: 16, borderLeft: "3px solid #00FFB2" }}>
                  <span style={{ fontSize: 13, color: "#888" }}>Pearson r = 0.94 — Very strong positive correlation. </span>
                  <span style={{ fontSize: 13, color: "#00FFB2", fontWeight: 700 }}>Every $1 in ad spend generates $2.47 in revenue.</span>
                </div>
              </Section>
              <Section title="Order Value Distribution">
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={distribution}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" />
                    <XAxis dataKey="range" tick={{ fill: "#444", fontSize: 11 }} />
                    <YAxis tick={{ fill: "#444", fontSize: 11 }} />
                    <Tooltip contentStyle={TT} />
                    <Bar dataKey="count" fill="#A78BFA" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginTop: 16 }}>
                  {[
                    { label: "Mean", value: "$131" },
                    { label: "Median", value: "$118" },
                    { label: "Std Dev", value: "$64" },
                    { label: "Mode", value: "$100-150" }
                  ].map(s => (
                    <div key={s.label} style={{ background: "#0D0D15", borderRadius: 8, padding: 14 }}>
                      <div style={LABEL}>{s.label}</div>
                      <div style={{ fontSize: 18, fontWeight: 700, color: "#A78BFA" }}>{s.value}</div>
                    </div>
                  ))}
                </div>
              </Section>
              <Section title="Customer Retention Cohort">
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead>
                    <tr>
                      {["Cohort", "Week 1", "Week 2", "Week 3", "Week 4"].map(h => (
                        <th key={h} style={{ textAlign: "left", padding: "8px 12px", color: "#555", fontWeight: 500 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {cohort.map(row => (
                      <tr key={row.week}>
                        <td style={{ padding: "8px 12px", color: "#888" }}>{row.week}</td>
                        {[row.w1, row.w2, row.w3, row.w4].map((v, i) => (
                          <td key={i} style={{ padding: "8px 12px", textAlign: "center", background: `rgba(0,255,178,${v / 200})`, color: v > 60 ? "#00FFB2" : "#666", fontWeight: v === 100 ? 700 : 400 }}>
                            {v}%
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Section>
            </>
          )}

          {section === "customers" && (
            <>
              <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Customer Analytics</h2>
              <p style={{ color: "#555", fontSize: 14, marginBottom: 28 }}>Retention, churn risk, and lifetime value</p>
              <Section title="Churn Risk by Segment">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={churnRisk}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" />
                    <XAxis dataKey="segment" tick={{ fill: "#444", fontSize: 11 }} />
                    <YAxis tick={{ fill: "#444", fontSize: 11 }} />
                    <Tooltip contentStyle={TT} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Bar dataKey="count" fill="#4ECDC4" radius={[4, 4, 0, 0]} name="Customers" />
                    <Bar dataKey="revenue" fill="#00FFB2" radius={[4, 4, 0, 0]} name="Revenue at Stake" />
                    <Bar dataKey="risk" fill="#FF6B6B" radius={[4, 4, 0, 0]} name="Churn Risk" />
                  </BarChart>
                </ResponsiveContainer>
              </Section>
              <Section title="CLV by Segment">
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                  {clvSegments.map((s, i) => (
                    <div key={s.segment} style={{ background: "#0D0D15", borderRadius: 10, padding: 20, borderTop: `3px solid ${COLORS[i]}` }}>
                      <div style={LABEL}>{s.segment}</div>
                      <div style={{ fontSize: 28, fontWeight: 800, color: COLORS[i] }}>${s.clv}</div>
                      <div style={{ fontSize: 12, color: "#555", marginTop: 8 }}>{s.customers} customers</div>
                      <div style={{ fontSize: 12, color: "#555" }}>{s.avgOrders} avg orders</div>
                    </div>
                  ))}
                </div>
              </Section>
            </>
          )}

          {section === "products" && (
            <>
              <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Product Analytics</h2>
              <p style={{ color: "#555", fontSize: 14, marginBottom: 28 }}>Sales, returns, and product performance</p>
              <Section title="Product Performance" subtitle="Sales, units, returns by product">
                <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                  {["bar", "horizontal"].map(t => (
                    <button key={t} style={TAB(prodTab === t)} onClick={() => setProdTab(t)}>{t}</button>
                  ))}
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  {prodTab === "bar" ? (
                    <BarChart data={products}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" />
                      <XAxis dataKey="name" tick={{ fill: "#444", fontSize: 11 }} />
                      <YAxis tick={{ fill: "#444", fontSize: 11 }} />
                      <Tooltip contentStyle={TT} />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                      <Bar dataKey="sales" fill="#00FFB2" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="units" fill="#4ECDC4" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="returns" fill="#FF6B6B" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  ) : (
                    <BarChart data={products} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" />
                      <XAxis type="number" tick={{ fill: "#444", fontSize: 11 }} />
                      <YAxis dataKey="name" type="category" tick={{ fill: "#888", fontSize: 11 }} width={100} />
                      <Tooltip contentStyle={TT} />
                      <Bar dataKey="sales" fill="#00FFB2" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  )}
                </ResponsiveContainer>
              </Section>
            </>
          )}

          {section === "ai" && (
            <>
              <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>AI Assistant</h2>
              <p style={{ color: "#555", fontSize: 14, marginBottom: 28 }}>Ask anything about your store data</p>
              <Section title="Ask Your Store Anything" subtitle="Powered by Gemini AI" badge="AI">
                <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
                  <input
                    type="text"
                    value={question}
                    onChange={e => setQuestion(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && askAI()}
                    placeholder="e.g. Why did sales drop on Jan 9? How can I increase revenue?"
                    style={{ flex: 1, background: "#0D0D15", border: "1px solid #1E1E2E", borderRadius: 8, padding: "14px 16px", color: "#E8E8F0", fontSize: 14, outline: "none" }}
                  />
                  <button
                    onClick={askAI}
                    disabled={loading}
                    style={{ padding: "14px 28px", background: "#00FFB2", border: "none", borderRadius: 8, color: "#0A0A0F", fontSize: 14, fontWeight: 700, cursor: "pointer", opacity: loading ? 0.5 : 1 }}
                  >
                    {loading ? "Thinking..." : "Ask AI"}
                  </button>
                </div>
                {answer && (
                  <div style={{ background: "#0D0D15", border: "1px solid #00FFB230", borderRadius: 8, padding: 20, fontSize: 14, color: "#C8C8D8", lineHeight: 1.8 }}>
                    <div style={{ fontSize: 10, color: "#00FFB2", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 10 }}>AI Answer</div>
                    {answer}
                  </div>
                )}
                <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
                  {[
                    "What was my best day?",
                    "Which channel has best ROI?",
                    "Which product has highest returns?",
                    "How can I increase conversion?",
                    "What is my break-even point?",
                    "Which customers are at churn risk?",
                    "Forecast next month revenue"
                  ].map(q => (
                    <button
                      key={q}
                      onClick={() => setQuestion(q)}
                      style={{ padding: "7px 14px", background: "transparent", border: "1px solid #1E1E2E", borderRadius: 20, color: "#555", fontSize: 12, cursor: "pointer" }}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </Section>
            </>
          )}

        </div>
      </div>
    </div>
  );
}