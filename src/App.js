import { useState } from "react";
import DATA from "./data";
import "./App.css";

// ── small helpers ──────────────────────────────────────────────
function getStatus(metric, value) {
  if (metric === "cycleTime")    return value <= 4 ? "good" : value <= 5.5 ? "warn" : "bad";
  if (metric === "leadTime")     return value <= 3 ? "good" : value <= 4.5 ? "warn" : "bad";
  if (metric === "bugRate")      return value === 0 ? "good" : value <= 0.25 ? "warn" : "bad";
  if (metric === "deployFreq")   return value >= 2 ? "good" : "warn";
  if (metric === "prThroughput") return value >= 2 ? "good" : "warn";
  return "good";
}

function getDelta(current, previous, lowerIsBetter = true) {
  const diff = current - previous;
  if (Math.abs(diff) < 0.05) return { text: "— no change", cls: "delta-neutral" };
  const improved = lowerIsBetter ? diff < 0 : diff > 0;
  return {
    text: (diff > 0 ? "+" : "") + diff.toFixed(1) + " vs last month",
    cls: improved ? "delta-good" : "delta-bad",
  };
}

function overallStatus(metrics) {
  const s = [
    getStatus("cycleTime",    metrics.cycleTime),
    getStatus("leadTime",     metrics.leadTime),
    getStatus("bugRate",      metrics.bugRate),
  ];
  if (s.includes("bad"))  return "bad";
  if (s.includes("warn")) return "warn";
  return "good";
}

// ── MetricCard component ───────────────────────────────────────
function MetricCard({ label, value, unit, metric, prevValue, lowerIsBetter }) {
  const status = getStatus(metric, value);
  const delta  = prevValue !== undefined ? getDelta(value, prevValue, lowerIsBetter) : null;

  return (
    <div className={`metric-card metric-card--${status}`}>
      <div className="metric-card__label">
        <span className={`status-dot status-dot--${status}`} />
        {label}
      </div>
      <div className="metric-card__value">{value}</div>
      <div className="metric-card__unit">{unit}</div>
      {delta && <div className={`metric-card__delta ${delta.cls}`}>{delta.text}</div>}
    </div>
  );
}

// ── IC View ────────────────────────────────────────────────────
function ICView({ dev, month }) {
  const prevMonth = month === "2026-04" ? "2026-03" : "2026-04";
  const m  = dev.metrics[month];
  const mp = dev.metrics[prevMonth];

  return (
    <div className="ic-view">
      {/* developer header */}
      <div className="dev-header">
        <div className="dev-avatar">{dev.avatar}</div>
        <div>
          <h2 className="dev-name">{dev.name}</h2>
          <p className="dev-meta">
            {dev.level} &nbsp;·&nbsp; {dev.team} &nbsp;·&nbsp; {dev.service}
            &nbsp;·&nbsp; mgr: {dev.manager}
          </p>
        </div>
      </div>

      {/* 5 metric cards */}
      <div className="metrics-grid">
        <MetricCard label="Cycle time"       value={m.cycleTime}    unit="days avg"    metric="cycleTime"    prevValue={mp.cycleTime}    lowerIsBetter={true}  />
        <MetricCard label="Lead time"        value={m.leadTime}     unit="days avg"    metric="leadTime"     prevValue={mp.leadTime}     lowerIsBetter={true}  />
        <MetricCard label="Bug rate"         value={m.bugRate}      unit="bugs/issue"  metric="bugRate"      prevValue={mp.bugRate}      lowerIsBetter={true}  />
        <MetricCard label="Deploy frequency" value={m.deployFreq}   unit="this month"  metric="deployFreq"   prevValue={mp.deployFreq}   lowerIsBetter={false} />
        <MetricCard label="PR throughput"    value={m.prThroughput} unit="merged PRs"  metric="prThroughput" prevValue={mp.prThroughput} lowerIsBetter={false} />
      </div>

      {/* escaped bug alert */}
      {m.bug && (
        <div className="bug-alert">
          ⚠ Escaped bug this month — root cause: <strong>{m.bug}</strong>
        </div>
      )}

      {/* interpretation + next steps */}
      <div className="insight-row">
        <div className="insight-card">
          <div className="insight-card__title">What's happening</div>
          <p className="insight-card__body">{dev.interpretation[month]}</p>
        </div>
        <div className="insight-card">
          <div className="insight-card__title">Suggested next steps</div>
          {dev.nextSteps[month].map((step, i) => (
            <div key={i} className="next-step">
              <div className="next-step__num">{i + 1}</div>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Manager View ───────────────────────────────────────────────
function ManagerView({ month, onSelectDev }) {
  return (
    <div className="manager-view">
      <h2 className="manager-view__title">
        Team overview — {month === "2026-04" ? "April" : "March"} 2026
      </h2>
      <p className="manager-view__sub">
        Click any developer to see their full profile.
      </p>
      <table className="manager-table">
        <thead>
          <tr>
            <th>Developer</th>
            <th>Team</th>
            <th>Level</th>
            <th>Cycle (d)</th>
            <th>Lead (d)</th>
            <th>Bug rate</th>
            <th>PRs</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {DATA.developers.map((dev) => {
            const m   = dev.metrics[month];
            const ost = overallStatus(m);
            const statusLabel =
              ost === "good" ? "On track" : ost === "warn" ? "Watch" : "Needs attention";
            return (
              <tr
                key={dev.id}
                className="manager-table__row"
                onClick={() => onSelectDev(dev)}
              >
                <td className="manager-table__name">{dev.name}</td>
                <td>{dev.team}</td>
                <td>{dev.level}</td>
                <td>{m.cycleTime}</td>
                <td>{m.leadTime}</td>
                <td>{m.bugRate === 0 ? "—" : m.bugRate.toFixed(2)}</td>
                <td>{m.prThroughput}</td>
                <td>
                  <span className={`status-pill status-pill--${ost}`}>
                    {statusLabel}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// ── App (root) ─────────────────────────────────────────────────
export default function App() {
  const [selectedDev, setSelectedDev] = useState(DATA.developers[0]);
  const [month,       setMonth]       = useState("2026-04");
  const [view,        setView]        = useState("ic"); // "ic" | "manager"

  // group developers by team for sidebar
  const teams = [...new Set(DATA.developers.map((d) => d.team))];

  function handleManagerRowClick(dev) {
    setSelectedDev(dev);
    setView("ic");
  }

  return (
    <div className="app">
      {/* ── sidebar ── */}
      <aside className="sidebar">
        <div className="sidebar__header">Developers</div>
        {teams.map((team) => (
          <div key={team}>
            <div className="sidebar__team-label">{team}</div>
            {DATA.developers
              .filter((d) => d.team === team)
              .map((dev) => (
                <div
                  key={dev.id}
                  className={`sidebar__item ${selectedDev.id === dev.id && view === "ic" ? "sidebar__item--active" : ""}`}
                  onClick={() => { setSelectedDev(dev); setView("ic"); }}
                >
                  <div className="sidebar__item-name">{dev.name}</div>
                  <div className="sidebar__item-meta">{dev.level}</div>
                </div>
              ))}
          </div>
        ))}
      </aside>

      {/* ── main area ── */}
      <main className="main">
        {/* top bar */}
        <div className="topbar">
          <div className="topbar__tabs">
            <button
              className={`tab-btn ${view === "ic" ? "tab-btn--active" : ""}`}
              onClick={() => setView("ic")}
            >
              IC view
            </button>
            <button
              className={`tab-btn ${view === "manager" ? "tab-btn--active" : ""}`}
              onClick={() => setView("manager")}
            >
              Manager summary
            </button>
          </div>
          <div className="topbar__months">
            <button
              className={`month-btn ${month === "2026-03" ? "month-btn--active" : ""}`}
              onClick={() => setMonth("2026-03")}
            >
              Mar 2026
            </button>
            <button
              className={`month-btn ${month === "2026-04" ? "month-btn--active" : ""}`}
              onClick={() => setMonth("2026-04")}
            >
              Apr 2026
            </button>
          </div>
        </div>

        {/* content */}
        <div className="content">
          {view === "ic" ? (
            <ICView dev={selectedDev} month={month} />
          ) : (
            <ManagerView month={month} onSelectDev={handleManagerRowClick} />
          )}
        </div>
      </main>
    </div>
  );
}

