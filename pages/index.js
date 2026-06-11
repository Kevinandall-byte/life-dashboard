import { useState, useEffect } from "react";
import Head from "next/head";

/* ------------------------------------------------------------------ */
/*  Domain data                                                        */
/* ------------------------------------------------------------------ */

const DOMAINS = [
  {
    key: "health",
    tab: "Health",
    name: "Health & Wellness",
    emoji: "🏃",
    color: "#EF4444",
    percent: 72,
    metrics: [
      { label: "Weight", value: "198 lbs" },
      { label: "Blood Pressure", value: "128 / 82" },
      { label: "Steps", value: "8.2k / day" },
      { label: "Sleep", value: "6.5 hrs" },
    ],
    summary:
      "Steady progress on movement and hydration. Sleep is the lever that moves everything else — aim for 7+ hours.",
  },
  {
    key: "financial",
    tab: "Financial",
    name: "Financial Health",
    emoji: "💰",
    color: "#46B978",
    percent: 68,
    metrics: [
      { label: "Monthly Surplus", value: "$1,450" },
      { label: "Savings Rate", value: "22%" },
      { label: "House Fund", value: "41%" },
      { label: "Emergency Fund", value: "4 months" },
    ],
    summary:
      "Healthy monthly surplus feeding the house build. Push the savings rate toward 25% to accelerate the build fund.",
  },
  {
    key: "spiritual",
    tab: "Spiritual",
    name: "Spiritual Growth",
    emoji: "🙏",
    color: "#8B5CF6",
    percent: 80,
    metrics: [
      { label: "Devotion Streak", value: "12 days" },
      { label: "Prayer", value: "6 / 7 days" },
      { label: "Bible Plan", value: "58%" },
      { label: "Church", value: "4 / 4 weeks" },
    ],
    summary:
      "Your strongest domain. Consistency here ripples into spending discipline and family time — protect the morning routine.",
  },
  {
    key: "family",
    tab: "Family",
    name: "Family & Relationships",
    emoji: "❤️",
    color: "#F78F28",
    percent: 65,
    metrics: [
      { label: "Quality Time", value: "14 hrs / wk" },
      { label: "Date Nights", value: "2 / month" },
      { label: "Calls Home", value: "3 / week" },
    ],
    summary:
      "Solid weekly quality time. One more intentional date night per month would lift this into the green.",
  },
  {
    key: "learning",
    tab: "Learning",
    name: "Learning & Growth",
    emoji: "📚",
    color: "#3B82F6",
    percent: 55,
    metrics: [
      { label: "Gen AI Cert", value: "45%" },
      { label: "Books Read", value: "7 this year" },
      { label: '"The Rebel" Novel', value: "38%" },
      { label: "Courses", value: "3 active" },
    ],
    summary:
      "Google Gen AI cert is the priority. Heavy learning weeks tend to crowd out creative output — pace it.",
  },
  {
    key: "creative",
    tab: "Creative",
    name: "Creative Output",
    emoji: "🎵",
    color: "#EC4899",
    percent: 48,
    metrics: [
      { label: "Songs Produced", value: "5" },
      { label: "Manuscript", value: "38%" },
      { label: "Demos", value: "9 in progress" },
    ],
    summary:
      "The domain most easily squeezed by busy weeks. Block one protected creative session weekly to keep momentum.",
  },
  {
    key: "home",
    tab: "Home",
    name: "Home & Environment",
    emoji: "🏡",
    color: "#16325B",
    percent: 35,
    metrics: [
      { label: "Build Phase", value: "Foundation" },
      { label: "Budget Used", value: "41%" },
      { label: "Timeline", value: "On track" },
    ],
    summary:
      "The house build is early but on budget. Keep the financial surplus flowing here and milestones will follow.",
  },
];

const TABS = [
  "Dashboard",
  "Health",
  "Spiritual",
  "Learning",
  "Financial",
  "Family",
  "Creative",
  "Home",
  "Insights",
];

const STORAGE_KEY = "life-dashboard:health-entries";

/* ------------------------------------------------------------------ */
/*  Small reusable pieces                                              */
/* ------------------------------------------------------------------ */

function ProgressBar({ percent, color }) {
  return (
    <div className="h-2.5 w-full rounded-full bg-slate-100">
      <div
        className="h-2.5 rounded-full transition-all duration-500"
        style={{ width: `${percent}%`, backgroundColor: color }}
      />
    </div>
  );
}

function DomainCard({ domain, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(domain.tab)}
      className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2"
      style={{ borderTopColor: domain.color, borderTopWidth: 4 }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl" aria-hidden>
            {domain.emoji}
          </span>
          <h3 className="text-base font-semibold text-slate-800">
            {domain.name}
          </h3>
        </div>
        <span
          className="text-lg font-bold"
          style={{ color: domain.color }}
        >
          {domain.percent}%
        </span>
      </div>

      <div className="mt-4">
        <ProgressBar percent={domain.percent} color={domain.color} />
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
        {domain.metrics.map((m) => (
          <div key={m.label}>
            <dt className="text-xs text-slate-500">{m.label}</dt>
            <dd className="text-sm font-semibold text-slate-800">
              {m.value}
            </dd>
          </div>
        ))}
      </dl>

      <span className="mt-4 text-xs font-medium text-slate-400">
        Open {domain.tab} →
      </span>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Views                                                              */
/* ------------------------------------------------------------------ */

function DashboardView({ onOpen }) {
  const overall = Math.round(
    DOMAINS.reduce((sum, d) => sum + d.percent, 0) / DOMAINS.length
  );

  return (
    <div>
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Welcome back, Kevin 👋
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Here is how your seven life domains are tracking today.
            </p>
          </div>
          <div className="text-center sm:text-right">
            <p className="text-xs uppercase tracking-wide text-slate-400">
              Overall Balance
            </p>
            <p
              className="text-3xl font-extrabold"
              style={{ color: "#16325B" }}
            >
              {overall}%
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {DOMAINS.map((domain) => (
          <DomainCard key={domain.key} domain={domain} onOpen={onOpen} />
        ))}
      </div>
    </div>
  );
}

function DomainDetail({ domain, children }) {
  return (
    <div>
      <div
        className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        style={{ borderTopColor: domain.color, borderTopWidth: 4 }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl" aria-hidden>
              {domain.emoji}
            </span>
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                {domain.name}
              </h2>
              <p className="text-sm text-slate-500">{domain.percent}% on track</p>
            </div>
          </div>
          <span className="text-2xl font-bold" style={{ color: domain.color }}>
            {domain.percent}%
          </span>
        </div>
        <div className="mt-4">
          <ProgressBar percent={domain.percent} color={domain.color} />
        </div>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          {domain.summary}
        </p>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {domain.metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <p className="text-xs text-slate-500">{m.label}</p>
            <p className="mt-1 text-lg font-bold text-slate-800">{m.value}</p>
          </div>
        ))}
      </div>

      {children}
    </div>
  );
}

const EMPTY_FORM = {
  date: "",
  weight: "",
  systolic: "",
  diastolic: "",
  steps: "",
  water: "",
  sleep: "",
  meds: false,
};

function HealthView({ domain }) {
  const [entries, setEntries] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [loaded, setLoaded] = useState(false);

  // Load saved entries from localStorage (client only — SSR safe).
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setEntries(JSON.parse(raw));
    } catch (e) {
      console.error("Could not read saved entries", e);
    }
    setLoaded(true);
  }, []);

  // Persist whenever entries change (but not before the initial load).
  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch (e) {
      console.error("Could not save entries", e);
    }
  }, [entries, loaded]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const entry = {
      id:
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.round(Math.random() * 1e6)}`,
      date: form.date || "—",
      weight: form.weight,
      systolic: form.systolic,
      diastolic: form.diastolic,
      steps: form.steps,
      water: form.water,
      sleep: form.sleep,
      meds: form.meds,
    };
    setEntries((prev) => [entry, ...prev]);
    setForm(EMPTY_FORM);
  }

  function deleteEntry(id) {
    setEntries((prev) => prev.filter((entry) => entry.id !== id));
  }

  const inputClass =
    "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 shadow-sm focus:border-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-300";
  const labelClass = "block text-xs font-medium text-slate-600";

  return (
    <DomainDetail domain={domain}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Form */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-800">
            Log a health entry
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Saved to your browser — it stays here when you reload.
          </p>

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="date">
                  Date
                </label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  value={form.date}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="weight">
                  Weight (lbs)
                </label>
                <input
                  id="weight"
                  name="weight"
                  type="number"
                  step="0.1"
                  placeholder="198"
                  value={form.weight}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="systolic">
                  BP Systolic
                </label>
                <input
                  id="systolic"
                  name="systolic"
                  type="number"
                  placeholder="128"
                  value={form.systolic}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="diastolic">
                  BP Diastolic
                </label>
                <input
                  id="diastolic"
                  name="diastolic"
                  type="number"
                  placeholder="82"
                  value={form.diastolic}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="steps">
                  Steps
                </label>
                <input
                  id="steps"
                  name="steps"
                  type="number"
                  placeholder="8200"
                  value={form.steps}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="water">
                  Water (glasses)
                </label>
                <input
                  id="water"
                  name="water"
                  type="number"
                  placeholder="8"
                  value={form.water}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 items-end gap-4">
              <div>
                <label className={labelClass} htmlFor="sleep">
                  Sleep (hrs)
                </label>
                <input
                  id="sleep"
                  name="sleep"
                  type="number"
                  step="0.1"
                  placeholder="7"
                  value={form.sleep}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
              <label className="flex items-center gap-2 pb-2 text-sm text-slate-700">
                <input
                  name="meds"
                  type="checkbox"
                  checked={form.meds}
                  onChange={handleChange}
                  className="h-4 w-4 rounded border-slate-300"
                />
                Took meds
              </label>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
              style={{ backgroundColor: domain.color }}
            >
              Save entry
            </button>
          </form>
        </div>

        {/* Recent entries */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-slate-800">
              Recent entries
            </h3>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
              {entries.length}
            </span>
          </div>

          {entries.length === 0 ? (
            <p className="mt-6 text-sm text-slate-500">
              No entries yet. Log your first one using the form.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {entries.map((entry) => (
                <li
                  key={entry.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-800">
                      {entry.date}
                    </span>
                    <button
                      type="button"
                      onClick={() => deleteEntry(entry.id)}
                      className="text-xs font-medium text-slate-400 hover:text-red-500"
                    >
                      Delete
                    </button>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                    {entry.weight && <span>⚖️ {entry.weight} lbs</span>}
                    {(entry.systolic || entry.diastolic) && (
                      <span>
                        🩺 {entry.systolic || "—"}/{entry.diastolic || "—"}
                      </span>
                    )}
                    {entry.steps && <span>👟 {entry.steps} steps</span>}
                    {entry.water && <span>💧 {entry.water} glasses</span>}
                    {entry.sleep && <span>😴 {entry.sleep} hrs</span>}
                    <span>{entry.meds ? "💊 meds ✓" : "💊 meds ✗"}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </DomainDetail>
  );
}

const INSIGHTS = [
  {
    title: "Sleep deprivation cascades",
    color: "#EF4444",
    bg: "#FEF2F2",
    body:
      "On weeks where sleep dropped below 6 hours, blood pressure ran 8–12 points higher and daily steps fell by roughly 30%. Sleep is the upstream lever — fix it first and Health metrics follow.",
  },
  {
    title: "Hydration drives energy & BP",
    color: "#3B82F6",
    bg: "#EFF6FF",
    body:
      "Days under 5 glasses of water tracked with higher blood pressure readings and noticeably lower reported energy. A simple morning + midday water habit is the cheapest win available.",
  },
  {
    title: "Spiritual consistency lifts everything",
    color: "#8B5CF6",
    bg: "#F5F3FF",
    body:
      "Weeks with a 5+ day devotion streak correlated with better spending discipline (higher surplus) and more intentional family time. Your strongest domain is quietly carrying the others.",
  },
  {
    title: "Intense learning crowds out creativity",
    color: "#EC4899",
    bg: "#FDF2F8",
    body:
      "When learning hours spiked (cert push weeks), creative output — songs and manuscript pages — dropped to near zero. Protect one creative block even during heavy study weeks.",
  },
];

const TOP_ACTIONS = [
  {
    text: "Get to bed 45 minutes earlier — target 7+ hours. Biggest single lever across Health.",
    color: "#EF4444",
  },
  {
    text: "Drink a glass of water on waking and again before lunch. Cheap BP and energy win.",
    color: "#3B82F6",
  },
  {
    text: "Protect the morning devotion streak — it ripples into finances and family.",
    color: "#8B5CF6",
  },
  {
    text: "Block one weekly creative session that learning weeks can't override.",
    color: "#EC4899",
  },
  {
    text: "Add one intentional date night this month to push Family into the green.",
    color: "#F78F28",
  },
];

function InsightsView() {
  return (
    <div>
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-800">
          Cross-domain insights 🔍
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Patterns connecting your seven life domains — and the highest-leverage
          actions to take next.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {INSIGHTS.map((insight) => (
          <div
            key={insight.title}
            className="rounded-2xl border p-5 shadow-sm"
            style={{
              backgroundColor: insight.bg,
              borderColor: insight.color,
              borderLeftWidth: 5,
            }}
          >
            <h3
              className="text-base font-semibold"
              style={{ color: insight.color }}
            >
              {insight.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {insight.body}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800">
          Top 5 actions, ranked 🎯
        </h3>
        <ol className="mt-4 space-y-3">
          {TOP_ACTIONS.map((action, i) => (
            <li key={i} className="flex items-start gap-3">
              <span
                className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                style={{ backgroundColor: action.color }}
              >
                {i + 1}
              </span>
              <span className="pt-0.5 text-sm text-slate-700">
                {action.text}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  CSV export                                                         */
/* ------------------------------------------------------------------ */

function downloadHealthCsv() {
  let entries = [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) entries = JSON.parse(raw);
  } catch (e) {
    console.error("Could not read entries for CSV", e);
  }

  const headers = [
    "Date",
    "Weight (lbs)",
    "BP Systolic",
    "BP Diastolic",
    "Steps",
    "Water (glasses)",
    "Sleep (hrs)",
    "Meds Taken",
  ];

  const rows = entries.map((e) => [
    e.date,
    e.weight,
    e.systolic,
    e.diastolic,
    e.steps,
    e.water,
    e.sleep,
    e.meds ? "Yes" : "No",
  ]);

  const escape = (v) => {
    const s = v === undefined || v === null ? "" : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };

  const csv = [headers, ...rows]
    .map((row) => row.map(escape).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "life-dashboard-health.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/* ------------------------------------------------------------------ */
/*  Page shell                                                         */
/* ------------------------------------------------------------------ */

export default function Home() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  function renderView() {
    if (activeTab === "Dashboard")
      return <DashboardView onOpen={setActiveTab} />;
    if (activeTab === "Insights") return <InsightsView />;

    const domain = DOMAINS.find((d) => d.tab === activeTab);
    if (!domain) return <DashboardView onOpen={setActiveTab} />;
    if (domain.key === "health") return <HealthView domain={domain} />;
    return <DomainDetail domain={domain} />;
  }

  return (
    <>
      <Head>
        <title>Life Dashboard</title>
        <meta
          name="description"
          content="Kevin's personal life-management dashboard"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-slate-100">
        {/* Header */}
        <header
          className="sticky top-0 z-20 shadow-sm"
          style={{ backgroundColor: "#16325B" }}
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2">
              <span className="text-xl" aria-hidden>
                🌿
              </span>
              <span className="text-lg font-bold text-white">
                Life Dashboard
              </span>
            </div>
            <button
              type="button"
              onClick={downloadHealthCsv}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm transition hover:opacity-90"
              style={{ backgroundColor: "#FCD700" }}
            >
              ⬇ Download CSV
            </button>
          </div>

          {/* Tabs */}
          <nav className="border-t border-white/10">
            <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-2 sm:px-6">
              {TABS.map((tab) => {
                const active = tab === activeTab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium transition ${
                      active
                        ? "border-white text-white"
                        : "border-transparent text-slate-300 hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </nav>
        </header>

        {/* Content */}
        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
          {renderView()}
        </main>

        <footer className="mx-auto max-w-6xl px-4 pb-8 text-center text-xs text-slate-400 sm:px-6">
          Life Dashboard · Built for Kevin · Grenada 🇬🇩
        </footer>
      </div>
    </>
  );
}
