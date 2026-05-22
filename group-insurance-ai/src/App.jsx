import { useState, useEffect, useRef } from "react";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "ti-layout-dashboard" },
  { id: "risk", label: "Risk Engine", icon: "ti-shield-check" },
  { id: "claims", label: "Claims AI", icon: "ti-file-analytics" },
  { id: "portfolio", label: "Portfolio", icon: "ti-briefcase" },
  { id: "pricing", label: "Smart Pricing", icon: "ti-adjustments" },
  { id: "alerts", label: "Alerts", icon: "ti-bell" },
];

const KPI_DATA = [
  { label: "Total Lives Covered", value: "1,24,832", delta: "+3.2%", up: true, icon: "ti-users", color: "#1D9E75" },
  { label: "Premium Volume", value: "₹84.6 Cr", delta: "+11.4%", up: true, icon: "ti-coin-rupee", color: "#378ADD" },
  { label: "Claims Ratio", value: "61.3%", delta: "-4.1%", up: false, icon: "ti-activity", color: "#D85A30" },
  { label: "AI Accuracy", value: "96.8%", delta: "+0.7%", up: true, icon: "ti-cpu", color: "#7F77DD" },
];

const MOCK_CLAIMS = [
  { id: "CLM-9821", member: "Rajesh Kumar", group: "TechCorp Ltd", amount: "₹1,24,000", status: "AI Approved", risk: "Low", date: "22 May 2026" },
  { id: "CLM-9820", member: "Priya Sharma", group: "Infosys BPO", amount: "₹3,80,000", status: "Under Review", risk: "High", date: "21 May 2026" },
  { id: "CLM-9818", member: "Anand Rao", group: "HDFC Bank", amount: "₹62,500", status: "AI Approved", risk: "Low", date: "21 May 2026" },
  { id: "CLM-9815", member: "Deepa Nair", group: "Wipro Ltd", amount: "₹2,10,000", status: "Flagged", risk: "Critical", date: "20 May 2026" },
  { id: "CLM-9813", member: "Suresh Pillai", group: "TCS Group", amount: "₹88,000", status: "AI Approved", risk: "Low", date: "20 May 2026" },
  { id: "CLM-9811", member: "Meera Iyer", group: "Cognizant", amount: "₹1,55,000", status: "Pending Docs", risk: "Medium", date: "19 May 2026" },
];

const RISK_GROUPS = [
  { name: "TechCorp Ltd", members: 3420, riskScore: 22, trend: -3, premium: "₹18.2 Cr" },
  { name: "Infosys BPO", members: 8910, riskScore: 47, trend: +8, premium: "₹31.4 Cr" },
  { name: "HDFC Bank", members: 6230, riskScore: 31, trend: -1, premium: "₹24.1 Cr" },
  { name: "Wipro Ltd", members: 5100, riskScore: 68, trend: +15, premium: "₹19.8 Cr" },
  { name: "TCS Group", members: 12400, riskScore: 29, trend: -5, premium: "₹42.6 Cr" },
];

const ALERT_DATA = [
  { type: "critical", msg: "Wipro Ltd: 3 high-value claims flagged for fraud review", time: "10 min ago" },
  { type: "warning", msg: "Infosys BPO risk score elevated +15% — repricing recommended", time: "1 hr ago" },
  { type: "info", msg: "AI model retrained on Q1 2026 data — accuracy improved to 96.8%", time: "3 hr ago" },
  { type: "success", msg: "Batch renewal pricing complete for 24 groups (₹62.1 Cr)", time: "5 hr ago" },
  { type: "info", msg: "New group onboarding: Mahindra Finance (2,800 members)", time: "Yesterday" },
];

const STATUS_COLOR = {
  "AI Approved": { bg: "#EAF3DE", text: "#3B6D11" },
  "Under Review": { bg: "#FAEEDA", text: "#854F0B" },
  "Flagged": { bg: "#FCEBEB", text: "#A32D2D" },
  "Critical": { bg: "#FCEBEB", text: "#A32D2D" },
  "Pending Docs": { bg: "#E6F1FB", text: "#185FA5" },
};

const RISK_COLOR = {
  Low: { bg: "#EAF3DE", text: "#3B6D11" },
  Medium: { bg: "#FAEEDA", text: "#854F0B" },
  High: { bg: "#FCEBEB", text: "#A32D2D" },
  Critical: { bg: "#FCEBEB", text: "#7F1515" },
};

const PRICING_FACTORS = [
  { label: "Age Distribution", weight: 28, color: "#1D9E75" },
  { label: "Claims History", weight: 22, color: "#378ADD" },
  { label: "Industry Risk", weight: 18, color: "#7F77DD" },
  { label: "Group Size", weight: 14, color: "#D85A30" },
  { label: "Geographic Zone", weight: 10, color: "#EF9F27" },
  { label: "Lifestyle Score", weight: 8, color: "#D4537E" },
];

function SparkLine({ data, color }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const h = 32, w = 80;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / (max - min || 1)) * h;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg width={w} height={h} style={{ overflow: "visible" }}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function RiskMeter({ score }) {
  const angle = -90 + (score / 100) * 180;
  const color = score < 35 ? "#1D9E75" : score < 60 ? "#EF9F27" : "#E24B4A";
  return (
    <svg viewBox="0 0 100 55" width="100" height="55">
      <path d="M10,50 A40,40 0 0,1 90,50" fill="none" stroke="#E5E3DB" strokeWidth="8" strokeLinecap="round" />
      <path d="M10,50 A40,40 0 0,1 90,50" fill="none" stroke={color} strokeWidth="8" strokeLinecap="round"
        strokeDasharray={`${(score / 100) * 125.6} 125.6`} />
      <line x1="50" y1="50" x2={50 + 28 * Math.cos((angle - 180) * Math.PI / 180)}
        y2={50 + 28 * Math.sin((angle - 180) * Math.PI / 180)}
        stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="50" cy="50" r="3" fill={color} />
      <text x="50" y="48" textAnchor="middle" fontSize="11" fontWeight="600" fill={color}>{score}</text>
    </svg>
  );
}

function ClaimsBarChart() {
  const months = ["Dec", "Jan", "Feb", "Mar", "Apr", "May"];
  const approved = [42, 48, 51, 46, 55, 58];
  const flagged = [8, 6, 9, 7, 5, 7];
  const maxV = 70;
  return (
    <div style={{ padding: "1rem 0" }}>
      <div style={{ display: "flex", gap: 16, marginBottom: 12, fontSize: 12, color: "var(--color-text-secondary)" }}>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: "#1D9E75", display: "inline-block" }} />
          AI Approved
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: "#E24B4A", display: "inline-block" }} />
          Flagged
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 120 }}>
        {months.map((m, i) => (
          <div key={m} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 2, justifyContent: "flex-end", height: 100 }}>
              <div style={{ height: `${(flagged[i] / maxV) * 100}%`, background: "#E24B4A", borderRadius: "3px 3px 0 0", opacity: 0.85, minHeight: 4 }} />
              <div style={{ height: `${(approved[i] / maxV) * 100}%`, background: "#1D9E75", borderRadius: "3px 3px 0 0" }} />
            </div>
            <span style={{ fontSize: 11, color: "var(--color-text-secondary)" }}>{m}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PricingFactorChart() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, padding: "0.5rem 0" }}>
      {PRICING_FACTORS.map(f => (
        <div key={f.label} style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 12, color: "var(--color-text-secondary)", width: 120, flexShrink: 0 }}>{f.label}</span>
          <div style={{ flex: 1, height: 8, background: "var(--color-background-tertiary)", borderRadius: 4 }}>
            <div style={{ width: `${f.weight * 3.6}%`, height: "100%", background: f.color, borderRadius: 4, transition: "width 0.6s ease" }} />
          </div>
          <span style={{ fontSize: 12, fontWeight: 500, width: 32, textAlign: "right", color: "var(--color-text-primary)" }}>{f.weight}%</span>
        </div>
      ))}
    </div>
  );
}

function AIChat() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hello! I'm your Group Insurance AI Assistant. Ask me about risk analysis, claims, pricing, or portfolio insights." }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const SYSTEM = `You are an AI assistant for a Group Insurance data platform. You help underwriters, actuaries, and insurance managers analyze group health/life insurance portfolios. 
  Provide precise, data-driven answers about: risk scoring, claims patterns, pricing optimization, fraud detection, renewal strategies, and regulatory compliance (IRDAI). 
  The platform covers Indian group insurance products. Be concise and professional. Use ₹ for currency when relevant.`;

  async function send() {
    const q = input.trim();
    if (!q || loading) return;
    setInput("");
    setMessages(prev => [...prev, { role: "user", text: q }]);
    setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM,
          messages: [
            ...messages.filter(m => m.role !== "assistant" || messages.indexOf(m) > 0).map(m => ({ role: m.role, content: m.text })),
            { role: "user", content: q }
          ]
        })
      });
      const data = await res.json();
      const reply = data.content?.map(c => c.text || "").join("") || "Sorry, I couldn't process that.";
      setMessages(prev => [...prev, { role: "assistant", text: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", text: "Connection error. Please try again." }]);
    }
    setLoading(false);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", minHeight: 400 }}>
      <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 12, padding: "0.5rem 0", maxHeight: 340 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
            <div style={{
              maxWidth: "82%", padding: "10px 14px", borderRadius: m.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
              background: m.role === "user" ? "#1D9E75" : "var(--color-background-secondary)",
              color: m.role === "user" ? "#fff" : "var(--color-text-primary)",
              fontSize: 13, lineHeight: 1.55,
              border: m.role === "user" ? "none" : "0.5px solid var(--color-border-tertiary)"
            }}>{m.text}</div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex", gap: 5, padding: "10px 14px" }}>
            {[0, 1, 2].map(d => (
              <div key={d} style={{ width: 7, height: 7, borderRadius: "50%", background: "#1D9E75", animation: "pulse 1.2s infinite", animationDelay: `${d * 0.2}s` }} />
            ))}
          </div>
        )}
        <div ref={endRef} />
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 12, borderTop: "0.5px solid var(--color-border-tertiary)", paddingTop: 12 }}>
        <input
          value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send()}
          placeholder="Ask about risk, claims, pricing..."
          style={{ flex: 1, fontSize: 13, padding: "8px 12px" }}
        />
        <button onClick={send} disabled={loading} style={{ padding: "8px 16px", fontSize: 13, background: "#1D9E75", color: "#fff", border: "none", borderRadius: "var(--border-radius-md)", cursor: loading ? "default" : "pointer", opacity: loading ? 0.6 : 1 }}>
          <i className="ti ti-send" />
        </button>
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:.3;transform:scale(.8)} 50%{opacity:1;transform:scale(1)} }`}</style>
    </div>
  );
}

function Dashboard() {
  const sparkData = [
    [42, 47, 44, 52, 55, 51, 58],
    [78, 81, 76, 82, 84, 80, 85],
    [65, 63, 68, 61, 59, 62, 61],
    [94, 95, 96, 95, 97, 96, 97],
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
        {KPI_DATA.map((k, i) => (
          <div key={k.label} style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", padding: "1rem 1.25rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: k.color + "20", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <i className={`ti ${k.icon}`} style={{ fontSize: 18, color: k.color }} aria-hidden="true" />
              </div>
              <SparkLine data={sparkData[i]} color={k.color} />
            </div>
            <div style={{ fontSize: 22, fontWeight: 500, marginBottom: 2 }}>{k.value}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 12, color: k.up ? "#1D9E75" : "#E24B4A", fontWeight: 500 }}>
                <i className={`ti ti-trending-${k.up ? "up" : "down"}`} style={{ fontSize: 12 }} /> {k.delta}
              </span>
              <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>{k.label}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", padding: "1.25rem" }}>
          <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>Claims Processing — 6 Months</div>
          <div style={{ fontSize: 12, color: "var(--color-text-secondary)", marginBottom: 8 }}>AI-driven auto-approval rate: 89.2%</div>
          <ClaimsBarChart />
        </div>
        <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", padding: "1.25rem" }}>
          <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>AI Pricing Factors</div>
          <div style={{ fontSize: 12, color: "var(--color-text-secondary)", marginBottom: 12 }}>Relative weight in premium computation</div>
          <PricingFactorChart />
        </div>
      </div>

      <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", padding: "1.25rem" }}>
        <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 12 }}>Recent Claims Activity</div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
                {["Claim ID", "Member", "Group", "Amount", "Risk", "Status", "Date"].map(h => (
                  <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontWeight: 500, color: "var(--color-text-secondary)", fontSize: 12 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MOCK_CLAIMS.map(c => (
                <tr key={c.id} style={{ borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
                  <td style={{ padding: "9px 10px", fontFamily: "var(--font-mono)", fontSize: 12 }}>{c.id}</td>
                  <td style={{ padding: "9px 10px" }}>{c.member}</td>
                  <td style={{ padding: "9px 10px", color: "var(--color-text-secondary)" }}>{c.group}</td>
                  <td style={{ padding: "9px 10px", fontWeight: 500 }}>{c.amount}</td>
                  <td style={{ padding: "9px 10px" }}>
                    <span style={{ padding: "2px 8px", borderRadius: 4, fontSize: 11, ...RISK_COLOR[c.risk] }}>{c.risk}</span>
                  </td>
                  <td style={{ padding: "9px 10px" }}>
                    <span style={{ padding: "2px 8px", borderRadius: 4, fontSize: 11, ...(STATUS_COLOR[c.status] || {}) }}>{c.status}</span>
                  </td>
                  <td style={{ padding: "9px 10px", color: "var(--color-text-secondary)", fontSize: 12 }}>{c.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function RiskEngine() {
  const [selected, setSelected] = useState(null);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
        {RISK_GROUPS.map(g => (
          <div key={g.name} onClick={() => setSelected(selected?.name === g.name ? null : g)}
            style={{ background: "var(--color-background-primary)", border: selected?.name === g.name ? "2px solid #1D9E75" : "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", padding: "1.25rem", cursor: "pointer" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div style={{ fontWeight: 500, fontSize: 14 }}>{g.name}</div>
              <span style={{ fontSize: 11, color: g.trend > 0 ? "#E24B4A" : "#1D9E75", fontWeight: 500 }}>
                <i className={`ti ti-trending-${g.trend > 0 ? "up" : "down"}`} /> {g.trend > 0 ? "+" : ""}{g.trend}%
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 4 }}>
              <RiskMeter score={g.riskScore} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--color-text-secondary)", marginTop: 4 }}>
              <span><i className="ti ti-users" style={{ fontSize: 13 }} /> {g.members.toLocaleString()}</span>
              <span style={{ fontWeight: 500, color: "var(--color-text-primary)" }}>{g.premium}</span>
            </div>
          </div>
        ))}
      </div>
      {selected && (
        <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", padding: "1.25rem" }}>
          <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 12 }}>AI Risk Deep Dive — {selected.name}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
            {[
              { label: "Hospitalisation Rate", value: `${(selected.riskScore * 0.3).toFixed(1)}%` },
              { label: "Avg Claim Size", value: `₹${Math.round(selected.riskScore * 2800).toLocaleString()}` },
              { label: "Predicted Loss Ratio", value: `${(55 + selected.riskScore * 0.2).toFixed(1)}%` },
            ].map(m => (
              <div key={m.label} style={{ background: "var(--color-background-secondary)", borderRadius: "var(--border-radius-md)", padding: "0.75rem 1rem" }}>
                <div style={{ fontSize: 11, color: "var(--color-text-secondary)", marginBottom: 4 }}>{m.label}</div>
                <div style={{ fontSize: 20, fontWeight: 500 }}>{m.value}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 12, padding: "10px 14px", background: selected.riskScore > 60 ? "#FCEBEB" : "#E1F5EE", borderRadius: "var(--border-radius-md)", fontSize: 13 }}>
            <i className={`ti ti-${selected.riskScore > 60 ? "alert-triangle" : "check"}`} style={{ color: selected.riskScore > 60 ? "#A32D2D" : "#0F6E56", marginRight: 8 }} />
            <span style={{ color: selected.riskScore > 60 ? "#A32D2D" : "#0F6E56" }}>
              {selected.riskScore > 60
                ? "High risk profile — recommend premium loading of 12–18% at next renewal."
                : "Risk within acceptable range — standard renewal terms applicable."}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

function AlertsView() {
  const COLOR = { critical: "#FCEBEB", warning: "#FAEEDA", info: "#E6F1FB", success: "#EAF3DE" };
  const TEXT = { critical: "#A32D2D", warning: "#854F0B", info: "#185FA5", success: "#3B6D11" };
  const ICON = { critical: "ti-alert-triangle", warning: "ti-alert-circle", info: "ti-info-circle", success: "ti-circle-check" };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>System Alerts & Notifications</div>
      {ALERT_DATA.map((a, i) => (
        <div key={i} style={{ display: "flex", gap: 12, padding: "12px 14px", background: COLOR[a.type], borderRadius: "var(--border-radius-md)", alignItems: "flex-start" }}>
          <i className={`ti ${ICON[a.type]}`} style={{ fontSize: 18, color: TEXT[a.type], marginTop: 1, flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, color: TEXT[a.type] }}>{a.msg}</div>
            <div style={{ fontSize: 11, color: TEXT[a.type], opacity: 0.7, marginTop: 3 }}>{a.time}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function PortfolioView() {
  const segments = [
    { label: "IT & Technology", value: 34, color: "#378ADD" },
    { label: "Banking & Finance", value: 22, color: "#1D9E75" },
    { label: "Manufacturing", value: 18, color: "#7F77DD" },
    { label: "Healthcare", value: 14, color: "#EF9F27" },
    { label: "Others", value: 12, color: "#888780" },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", padding: "1.25rem" }}>
          <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 12 }}>Portfolio by Industry</div>
          {segments.map(s => (
            <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, background: s.color, flexShrink: 0 }} />
              <div style={{ flex: 1, fontSize: 13 }}>{s.label}</div>
              <div style={{ width: 100, height: 6, background: "var(--color-background-tertiary)", borderRadius: 3 }}>
                <div style={{ width: `${s.value}%`, height: "100%", background: s.color, borderRadius: 3 }} />
              </div>
              <span style={{ fontSize: 13, fontWeight: 500, width: 32, textAlign: "right" }}>{s.value}%</span>
            </div>
          ))}
        </div>
        <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", padding: "1.25rem" }}>
          <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 12 }}>Renewal Pipeline (Next 90 Days)</div>
          {[
            { group: "TCS Group", date: "15 Jun 2026", premium: "₹42.6 Cr", status: "On Track" },
            { group: "Infosys BPO", date: "28 Jun 2026", premium: "₹31.4 Cr", status: "Repricing" },
            { group: "HCL Tech", date: "10 Jul 2026", premium: "₹28.1 Cr", status: "On Track" },
            { group: "ICICI Bank", date: "22 Jul 2026", premium: "₹19.3 Cr", status: "Pending" },
          ].map(r => (
            <div key={r.group} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{r.group}</div>
                <div style={{ fontSize: 11, color: "var(--color-text-secondary)" }}>{r.date} · {r.premium}</div>
              </div>
              <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 4, ...( r.status === "On Track" ? { background: "#EAF3DE", color: "#3B6D11" } : r.status === "Repricing" ? { background: "#FAEEDA", color: "#854F0B" } : { background: "#E6F1FB", color: "#185FA5" }) }}>
                {r.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [sideOpen, setSideOpen] = useState(true);

  const PAGE_TITLES = {
    dashboard: "Overview Dashboard",
    risk: "Risk Scoring Engine",
    claims: "Claims AI Processor",
    portfolio: "Portfolio Management",
    pricing: "Smart Pricing AI",
    alerts: "Alerts & Notifications",
  };

  const renderPage = () => {
    if (page === "dashboard") return <Dashboard />;
    if (page === "risk") return <RiskEngine />;
    if (page === "claims") return (
      <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", padding: "1.25rem" }}>
        <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>Claims AI Assistant</div>
        <div style={{ fontSize: 12, color: "var(--color-text-secondary)", marginBottom: 16 }}>Ask questions about claims, fraud patterns, or get recommendations.</div>
        <AIChat />
      </div>
    );
    if (page === "portfolio") return <PortfolioView />;
    if (page === "pricing") return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", padding: "1.25rem" }}>
          <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>AI Pricing Model — Factor Weights</div>
          <div style={{ fontSize: 12, color: "var(--color-text-secondary)", marginBottom: 12 }}>XGBoost ensemble model, retrained quarterly on claims data.</div>
          <PricingFactorChart />
        </div>
        <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", padding: "1.25rem" }}>
          <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 12 }}>Pricing AI Chatbot</div>
          <AIChat />
        </div>
      </div>
    );
    if (page === "alerts") return <AlertsView />;
    return null;
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--color-background-tertiary)", fontFamily: "var(--font-sans)" }}>
      <div style={{
        width: sideOpen ? 220 : 56, flexShrink: 0, background: "var(--color-background-primary)",
        borderRight: "0.5px solid var(--color-border-tertiary)", transition: "width 0.2s ease",
        display: "flex", flexDirection: "column", overflow: "hidden"
      }}>
        <div style={{ padding: "18px 14px 10px", display: "flex", alignItems: "center", gap: 10, borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
          <div style={{ width: 28, height: 28, borderRadius: 6, background: "#1D9E75", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <i className="ti ti-shield-half" style={{ fontSize: 16, color: "#fff" }} />
          </div>
          {sideOpen && <span style={{ fontSize: 13, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden" }}>InsureAI Platform</span>}
        </div>
        <nav style={{ flex: 1, padding: "10px 8px", display: "flex", flexDirection: "column", gap: 2 }}>
          {NAV_ITEMS.map(n => (
            <button key={n.id} onClick={() => setPage(n.id)} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "9px 10px", borderRadius: "var(--border-radius-md)",
              border: "none", cursor: "pointer", textAlign: "left", fontSize: 13,
              background: page === n.id ? "#E1F5EE" : "transparent",
              color: page === n.id ? "#0F6E56" : "var(--color-text-secondary)",
              fontWeight: page === n.id ? 500 : 400,
              whiteSpace: "nowrap"
            }}>
              <i className={`ti ${n.icon}`} style={{ fontSize: 17, flexShrink: 0 }} aria-hidden="true" />
              {sideOpen && n.label}
            </button>
          ))}
        </nav>
        <div style={{ padding: "10px 8px", borderTop: "0.5px solid var(--color-border-tertiary)" }}>
          <button onClick={() => setSideOpen(o => !o)} style={{
            display: "flex", alignItems: "center", justifyContent: sideOpen ? "flex-start" : "center", gap: 10,
            width: "100%", padding: "8px 10px", borderRadius: "var(--border-radius-md)", border: "none",
            background: "transparent", cursor: "pointer", color: "var(--color-text-secondary)", fontSize: 13
          }}>
            <i className={`ti ti-layout-sidebar-${sideOpen ? "left-collapse" : "left-expand"}`} style={{ fontSize: 17 }} />
            {sideOpen && "Collapse"}
          </button>
        </div>
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <header style={{ background: "var(--color-background-primary)", borderBottom: "0.5px solid var(--color-border-tertiary)", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 17, fontWeight: 500 }}>{PAGE_TITLES[page]}</div>
            <div style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>AI-Driven Data Products · Group Insurance</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ fontSize: 12, color: "var(--color-text-secondary)", background: "#EAF3DE", color: "#3B6D11", padding: "3px 10px", borderRadius: 4 }}>
              <i className="ti ti-circle-filled" style={{ fontSize: 9, marginRight: 5 }} />
              AI Model Active
            </div>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#1D9E75", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, color: "#fff", fontWeight: 500 }}>U</div>
          </div>
        </header>
        <main style={{ flex: 1, overflowY: "auto", padding: "20px 24px" }}>
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
