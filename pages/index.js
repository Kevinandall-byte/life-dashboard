import { useState, useEffect } from "react";
import Head from "next/head";

/* ================================================================== */
/*  Domain configuration                                              */
/*  Each domain has:                                                  */
/*   - metrics:    numbers/text you input; these populate the card     */
/*   - activities: things to engage in; completing them drives the %   */
/* ================================================================== */

const DOMAINS = [
  {
    key: "health",
    tab: "Health",
    name: "Health & Wellness",
    emoji: "🏃",
    color: "#EF4444",
    summary:
      "Steady progress on movement and hydration. Sleep is the lever that moves everything else — aim for 7+ hours.",
    // Health is special: its card numbers come from the dated log below.
    metrics: [],
    defaultMetrics: {},
    activities: [
      { key: "move", label: "30 minutes of movement / a walk" },
      { key: "water", label: "Drank 8 glasses of water" },
      { key: "sleep", label: "Slept 7+ hours last night" },
      { key: "meds", label: "Took medication" },
      { key: "bp", label: "Logged blood pressure" },
      { key: "steps", label: "Hit 8,000+ steps" },
    ],
    defaultActivities: {
      move: true,
      water: true,
      sleep: false,
      meds: true,
      bp: true,
      steps: false,
    },
  },
  {
    key: "financial",
    tab: "Financial",
    name: "Financial Health",
    emoji: "💰",
    color: "#46B978",
    summary:
      "Healthy monthly surplus feeding the house build. Push the savings rate toward 25% to accelerate the build fund.",
    metrics: [
      { key: "surplus", label: "Monthly Surplus", type: "number", prefix: "$" },
      { key: "savingsRate", label: "Savings Rate", type: "number", suffix: "%" },
      { key: "houseFund", label: "House Fund", type: "number", suffix: "%" },
      { key: "emergency", label: "Emergency Fund", type: "number", suffix: " mo" },
    ],
    defaultMetrics: { surplus: 1450, savingsRate: 22, houseFund: 41, emergency: 4 },
    activities: [
      { key: "expenses", label: "Logged today's expenses" },
      { key: "budget", label: "Reviewed the budget" },
      { key: "savings", label: "Moved money to savings" },
      { key: "noimpulse", label: "No impulse purchases" },
      { key: "housefund", label: "Updated the house-build fund" },
    ],
    defaultActivities: {
      expenses: true,
      budget: true,
      savings: true,
      noimpulse: false,
      housefund: false,
    },
  },
  {
    key: "spiritual",
    tab: "Spiritual",
    name: "Spiritual Growth",
    emoji: "🙏",
    color: "#8B5CF6",
    summary:
      "Your strongest domain. Consistency here ripples into spending discipline and family time — protect the morning routine.",
    metrics: [
      { key: "streak", label: "Devotion Streak", type: "number", suffix: " days" },
      { key: "prayer", label: "Prayer Days", type: "number", suffix: " / 7" },
      { key: "bible", label: "Bible Plan", type: "number", suffix: "%" },
      { key: "church", label: "Church", type: "number", suffix: " / 4" },
    ],
    defaultMetrics: { streak: 12, prayer: 6, bible: 58, church: 4 },
    activities: [
      { key: "devotion", label: "Morning devotion" },
      { key: "prayer", label: "Dedicated prayer time" },
      { key: "bible", label: "Bible reading plan" },
      { key: "journal", label: "Journaled a reflection" },
      { key: "gratitude", label: "Named 3 things I'm grateful for" },
    ],
    defaultActivities: {
      devotion: true,
      prayer: true,
      bible: true,
      journal: true,
      gratitude: false,
    },
  },
  {
    key: "family",
    tab: "Family",
    name: "Family & Relationships",
    emoji: "❤️",
    color: "#F78F28",
    summary:
      "Solid weekly quality time. One more intentional date night per month would lift this into the green.",
    metrics: [
      { key: "quality", label: "Quality Time", type: "number", suffix: " hrs/wk" },
      { key: "dates", label: "Date Nights", type: "number", suffix: " / mo" },
      { key: "calls", label: "Calls Home", type: "number", suffix: " / wk" },
    ],
    defaultMetrics: { quality: 14, dates: 2, calls: 3 },
    activities: [
      { key: "qtime", label: "Quality time with family" },
      { key: "call", label: "Called / checked on a loved one" },
      { key: "date", label: "Planned or had a date night" },
      { key: "meal", label: "Shared a family meal" },
      { key: "service", label: "Did an act of service for someone" },
    ],
    defaultActivities: {
      qtime: true,
      call: true,
      date: false,
      meal: true,
      service: false,
    },
  },
  {
    key: "learning",
    tab: "Learning",
    name: "Learning & Growth",
    emoji: "📚",
    color: "#3B82F6",
    summary:
      "Google Gen AI cert is the priority. Heavy learning weeks tend to crowd out creative output — pace it.",
    metrics: [
      { key: "cert", label: "Gen AI Cert", type: "number", suffix: "%" },
      { key: "books", label: "Books Read", type: "number" },
      { key: "novel", label: '"The Rebel" Novel', type: "number", suffix: "%" },
      { key: "courses", label: "Active Courses", type: "number" },
    ],
    defaultMetrics: { cert: 45, books: 7, novel: 38, courses: 3 },
    activities: [
      { key: "cert", label: "Studied the Gen AI cert" },
      { key: "read", label: "Read 20+ pages" },
      { key: "novel", label: 'Worked on "The Rebel"' },
      { key: "skill", label: "Practiced a new skill" },
      { key: "lesson", label: "Completed a lesson / module" },
    ],
    defaultActivities: {
      cert: true,
      read: true,
      novel: false,
      skill: true,
      lesson: false,
    },
  },
  {
    key: "creative",
    tab: "Creative",
    name: "Creative Output",
    emoji: "🎵",
    color: "#EC4899",
    summary:
      "The domain most easily squeezed by busy weeks. Block one protected creative session weekly to keep momentum.",
    metrics: [
      { key: "songs", label: "Songs Produced", type: "number" },
      { key: "manuscript", label: "Manuscript", type: "number", suffix: "%" },
      { key: "demos", label: "Demos In Progress", type: "number" },
    ],
    defaultMetrics: { songs: 5, manuscript: 38, demos: 9 },
    activities: [
      { key: "song", label: "Worked on a song" },
      { key: "write", label: "Wrote manuscript pages" },
      { key: "demo", label: "Recorded a demo" },
      { key: "session", label: "Protected a creative session" },
      { key: "share", label: "Shared or published something" },
    ],
    defaultActivities: {
      song: true,
      write: false,
      demo: true,
      session: false,
      share: false,
    },
  },
  {
    key: "home",
    tab: "Home",
    name: "Home & Environment",
    emoji: "🏡",
    color: "#16325B",
    summary:
      "The house build is early but on budget. Keep the financial surplus flowing here and milestones will follow.",
    metrics: [
      { key: "phase", label: "Build Phase", type: "text", placeholder: "Foundation" },
      { key: "budgetUsed", label: "Budget Used", type: "number", suffix: "%" },
      { key: "timeline", label: "Timeline", type: "text", placeholder: "On track" },
    ],
    defaultMetrics: { phase: "Foundation", budgetUsed: 41, timeline: "On track" },
    activities: [
      { key: "visit", label: "Visited / checked the build site" },
      { key: "budget", label: "Reviewed the build budget" },
      { key: "contractor", label: "Touched base with the contractor" },
      { key: "declutter", label: "Decluttered or organized a space" },
      { key: "milestone", label: "Logged a build milestone" },
    ],
    defaultActivities: {
      visit: false,
      budget: true,
      contractor: false,
      declutter: false,
      milestone: false,
    },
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

const STORAGE_KEY = "life-dashboard:data";

// Seed values used for the Health card before any entries are logged.
const HEALTH_SEED = {
  weight: 198,
  systolic: 128,
  diastolic: 82,
  steps: 8200,
  sleep: 6.5,
};

/* ================================================================== */
/*  Store helpers                                                     */
/* ================================================================== */

function buildDefaultStore() {
  const domains = {};
  for (const d of DOMAINS) {
    domains[d.key] = {
      metrics: { ...d.defaultMetrics },
      activities: { ...d.defaultActivities },
    };
  }
  return { domains, healthEntries: [] };
}

function mergeStore(saved) {
  const base = buildDefaultStore();
  if (!saved || typeof saved !== "object") return base;
  for (const d of DOMAINS) {
    const s = saved.domains?.[d.key];
    if (s) {
      base.domains[d.key] = {
        metrics: { ...base.domains[d.key].metrics, ...(s.metrics || {}) },
        activities: {
          ...base.domains[d.key].activities,
          ...(s.activities || {}),
        },
      };
    }
  }
  if (Array.isArray(saved.healthEntries)) base.healthEntries = saved.healthEntries;
  return base;
}

function domainPercent(domain, store) {
  const state = store.domains[domain.key]?.activities || {};
  const done = domain.activities.filter((a) => state[a.key]).length;
  return domain.activities.length
    ? Math.round((done / domain.activities.length) * 100)
    : 0;
}

function formatMetric(metric, value) {
  if (value === undefined || value === null || value === "") return "—";
  return `${metric.prefix || ""}${value}${metric.suffix || ""}`;
}

function formatSteps(n) {
  const num = Number(n);
  if (!num) return "—";
  return num >= 1000 ? `${(num / 1000).toFixed(1)}k` : `${num}`;
}

// Health card tiles come from the most recent logged entry, or the seed.
function healthCardTiles(entries) {
  const latest = entries && entries.length ? entries[0] : {};
  const weight = latest.weight || HEALTH_SEED.weight;
  const sys = latest.systolic || HEALTH_SEED.systolic;
  const dia = latest.diastolic || HEALTH_SEED.diastolic;
  const steps = latest.steps || HEALTH_SEED.steps;
  const sleep = latest.sleep || HEALTH_SEED.sleep;
  return [
    { label: "Weight", value: `${weight} lbs` },
    { label: "Blood Pressure", value: `${sys} / ${dia}` },
    { label: "Steps", value: `${formatSteps(steps)} / day` },
    { label: "Sleep", value: `${sleep} hrs` },
  ];
}

function domainCardTiles(domain, store) {
  if (domain.key === "health") return healthCardTiles(store.healthEntries);
  const metrics = store.domains[domain.key]?.metrics || {};
  return domain.metrics.map((m) => ({
    label: m.label,
    value: formatMetric(m, metrics[m.key]),
  }));
}

/* ================================================================== */
/*  Reusable UI                                                       */
/* ================================================================== */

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

function DomainCard({ domain, percent, tiles, onOpen }) {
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
        <span className="text-lg font-bold" style={{ color: domain.color }}>
          {percent}%
        </span>
      </div>

      <div className="mt-4">
        <ProgressBar percent={percent} color={domain.color} />
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
        {tiles.map((t) => (
          <div key={t.label}>
            <dt className="text-xs text-slate-500">{t.label}</dt>
            <dd className="text-sm font-semibold text-slate-800">{t.value}</dd>
          </div>
        ))}
      </dl>

      <span className="mt-4 text-xs font-medium text-slate-400">
        Open deep dive →
      </span>
    </button>
  );
}

function ActivityChecklist({ domain, store, onToggle, onReset }) {
  const state = store.domains[domain.key]?.activities || {};
  const done = domain.activities.filter((a) => state[a.key]).length;
  const total = domain.activities.length;
  const percent = total ? Math.round((done / total) * 100) : 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-slate-800">
          Activities to engage in
        </h3>
        <button
          type="button"
          onClick={() => onReset(domain.key)}
          className="text-xs font-medium text-slate-400 hover:text-slate-700"
        >
          Reset
        </button>
      </div>
      <p className="mt-1 text-xs text-slate-500">
        Check off what you've done — this sets your {domain.name} score.
      </p>

      <div className="mt-3 flex items-center gap-3">
        <div className="flex-1">
          <ProgressBar percent={percent} color={domain.color} />
        </div>
        <span
          className="text-sm font-bold"
          style={{ color: domain.color }}
        >
          {done}/{total}
        </span>
      </div>

      <ul className="mt-4 space-y-2">
        {domain.activities.map((a) => {
          const checked = !!state[a.key];
          return (
            <li key={a.key}>
              <label
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition ${
                  checked
                    ? "border-slate-200 bg-slate-50"
                    : "border-slate-200 bg-white hover:bg-slate-50"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggle(domain.key, a.key)}
                  className="h-4 w-4 rounded border-slate-300"
                  style={{ accentColor: domain.color }}
                />
                <span
                  className={`text-sm ${
                    checked
                      ? "text-slate-400 line-through"
                      : "text-slate-700"
                  }`}
                >
                  {a.label}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function MetricsForm({ domain, store, onChange }) {
  const metrics = store.domains[domain.key]?.metrics || {};
  const inputClass =
    "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 shadow-sm focus:border-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-300";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-base font-semibold text-slate-800">Your numbers</h3>
      <p className="mt-1 text-xs text-slate-500">
        Update these and the dashboard card fills in instantly — saved to your
        browser.
      </p>

      <div className="mt-4 grid grid-cols-2 gap-4">
        {domain.metrics.map((m) => (
          <div key={m.key}>
            <label className="block text-xs font-medium text-slate-600" htmlFor={`${domain.key}-${m.key}`}>
              {m.label}
              {m.suffix ? ` (${m.suffix.trim()})` : ""}
              {m.prefix ? ` (${m.prefix})` : ""}
            </label>
            <input
              id={`${domain.key}-${m.key}`}
              type={m.type === "number" ? "number" : "text"}
              step={m.type === "number" ? "any" : undefined}
              placeholder={m.placeholder || ""}
              value={metrics[m.key] ?? ""}
              onChange={(e) => onChange(domain.key, m.key, e.target.value)}
              className={inputClass}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================================================================== */
/*  Views                                                             */
/* ================================================================== */

function DashboardView({ store, onOpen }) {
  const percents = DOMAINS.map((d) => domainPercent(d, store));
  const overall = Math.round(
    percents.reduce((sum, p) => sum + p, 0) / percents.length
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
              Open any domain's deep dive to log your numbers and check off the
              day's activities.
            </p>
          </div>
          <div className="text-center sm:text-right">
            <p className="text-xs uppercase tracking-wide text-slate-400">
              Overall Balance
            </p>
            <p className="text-3xl font-extrabold" style={{ color: "#16325B" }}>
              {overall}%
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {DOMAINS.map((domain, i) => (
          <DomainCard
            key={domain.key}
            domain={domain}
            percent={percents[i]}
            tiles={domainCardTiles(domain, store)}
            onOpen={onOpen}
          />
        ))}
      </div>
    </div>
  );
}

function DomainHeader({ domain, percent }) {
  return (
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
            <h2 className="text-xl font-bold text-slate-800">{domain.name}</h2>
            <p className="text-sm text-slate-500">{percent}% engaged</p>
          </div>
        </div>
        <span className="text-2xl font-bold" style={{ color: domain.color }}>
          {percent}%
        </span>
      </div>
      <div className="mt-4">
        <ProgressBar percent={percent} color={domain.color} />
      </div>
      <p className="mt-4 text-sm leading-relaxed text-slate-600">
        {domain.summary}
      </p>
    </div>
  );
}

function MetricTiles({ tiles }) {
  return (
    <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
      {tiles.map((t) => (
        <div
          key={t.label}
          className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <p className="text-xs text-slate-500">{t.label}</p>
          <p className="mt-1 text-lg font-bold text-slate-800">{t.value}</p>
        </div>
      ))}
    </div>
  );
}

/* Generic deep dive for every domain except Health. */
function DomainDeepDive({ domain, store, actions }) {
  const percent = domainPercent(domain, store);
  return (
    <div>
      <DomainHeader domain={domain} percent={percent} />
      <MetricTiles tiles={domainCardTiles(domain, store)} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <MetricsForm
          domain={domain}
          store={store}
          onChange={actions.updateMetric}
        />
        <ActivityChecklist
          domain={domain}
          store={store}
          onToggle={actions.toggleActivity}
          onReset={actions.resetActivities}
        />
      </div>
    </div>
  );
}

const EMPTY_HEALTH_FORM = {
  date: "",
  weight: "",
  systolic: "",
  diastolic: "",
  steps: "",
  water: "",
  sleep: "",
  meds: false,
};

/* Health deep dive: dated logger + recent entries + activities. */
function HealthDeepDive({ domain, store, actions }) {
  const percent = domainPercent(domain, store);
  const entries = store.healthEntries;
  const [form, setForm] = useState(EMPTY_HEALTH_FORM);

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
    actions.addHealthEntry(entry);
    setForm(EMPTY_HEALTH_FORM);
  }

  const inputClass =
    "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 shadow-sm focus:border-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-300";
  const labelClass = "block text-xs font-medium text-slate-600";

  return (
    <div>
      <DomainHeader domain={domain} percent={percent} />
      <MetricTiles tiles={healthCardTiles(entries)} />

      <div className="mb-6">
        <ActivityChecklist
          domain={domain}
          store={store}
          onToggle={actions.toggleActivity}
          onReset={actions.resetActivities}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Logger */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-800">
            Log a health entry
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Your most recent entry fills in the card numbers above.
          </p>

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="date">
                  Date
                </label>
                <input id="date" name="date" type="date" value={form.date} onChange={handleChange} className={inputClass} />
              </div>
              <div>
                <label className={labelClass} htmlFor="weight">
                  Weight (lbs)
                </label>
                <input id="weight" name="weight" type="number" step="0.1" placeholder="198" value={form.weight} onChange={handleChange} className={inputClass} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="systolic">
                  BP Systolic
                </label>
                <input id="systolic" name="systolic" type="number" placeholder="128" value={form.systolic} onChange={handleChange} className={inputClass} />
              </div>
              <div>
                <label className={labelClass} htmlFor="diastolic">
                  BP Diastolic
                </label>
                <input id="diastolic" name="diastolic" type="number" placeholder="82" value={form.diastolic} onChange={handleChange} className={inputClass} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="steps">
                  Steps
                </label>
                <input id="steps" name="steps" type="number" placeholder="8200" value={form.steps} onChange={handleChange} className={inputClass} />
              </div>
              <div>
                <label className={labelClass} htmlFor="water">
                  Water (glasses)
                </label>
                <input id="water" name="water" type="number" placeholder="8" value={form.water} onChange={handleChange} className={inputClass} />
              </div>
            </div>

            <div className="grid grid-cols-2 items-end gap-4">
              <div>
                <label className={labelClass} htmlFor="sleep">
                  Sleep (hrs)
                </label>
                <input id="sleep" name="sleep" type="number" step="0.1" placeholder="7" value={form.sleep} onChange={handleChange} className={inputClass} />
              </div>
              <label className="flex items-center gap-2 pb-2 text-sm text-slate-700">
                <input name="meds" type="checkbox" checked={form.meds} onChange={handleChange} className="h-4 w-4 rounded border-slate-300" />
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
                <li key={entry.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-800">
                      {entry.date}
                    </span>
                    <button
                      type="button"
                      onClick={() => actions.deleteHealthEntry(entry.id)}
                      className="text-xs font-medium text-slate-400 hover:text-red-500"
                    >
                      Delete
                    </button>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                    {entry.weight && <span>⚖️ {entry.weight} lbs</span>}
                    {(entry.systolic || entry.diastolic) && (
                      <span>🩺 {entry.systolic || "—"}/{entry.diastolic || "—"}</span>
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
    </div>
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
  { text: "Get to bed 45 minutes earlier — target 7+ hours. Biggest single lever across Health.", color: "#EF4444" },
  { text: "Drink a glass of water on waking and again before lunch. Cheap BP and energy win.", color: "#3B82F6" },
  { text: "Protect the morning devotion streak — it ripples into finances and family.", color: "#8B5CF6" },
  { text: "Block one weekly creative session that learning weeks can't override.", color: "#EC4899" },
  { text: "Add one intentional date night this month to push Family into the green.", color: "#F78F28" },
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
            style={{ backgroundColor: insight.bg, borderColor: insight.color, borderLeftWidth: 5 }}
          >
            <h3 className="text-base font-semibold" style={{ color: insight.color }}>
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
              <span className="pt-0.5 text-sm text-slate-700">{action.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  CSV export                                                        */
/* ================================================================== */

function downloadHealthCsv() {
  let entries = [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.healthEntries)) entries = parsed.healthEntries;
    }
  } catch (e) {
    console.error("Could not read entries for CSV", e);
  }

  const headers = [
    "Date", "Weight (lbs)", "BP Systolic", "BP Diastolic",
    "Steps", "Water (glasses)", "Sleep (hrs)", "Meds Taken",
  ];

  const rows = entries.map((e) => [
    e.date, e.weight, e.systolic, e.diastolic,
    e.steps, e.water, e.sleep, e.meds ? "Yes" : "No",
  ]);

  const escape = (v) => {
    const s = v === undefined || v === null ? "" : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };

  const csv = [headers, ...rows].map((row) => row.map(escape).join(",")).join("\n");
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

/* ================================================================== */
/*  Page shell                                                        */
/* ================================================================== */

export default function Home() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [store, setStore] = useState(() => buildDefaultStore());
  const [loaded, setLoaded] = useState(false);

  // Hydrate from localStorage (client only — SSR safe).
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setStore(mergeStore(JSON.parse(raw)));
    } catch (e) {
      console.error("Could not load saved data", e);
    }
    setLoaded(true);
  }, []);

  // Persist whenever the store changes (after the initial load).
  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (e) {
      console.error("Could not save data", e);
    }
  }, [store, loaded]);

  const actions = {
    updateMetric(domainKey, metricKey, value) {
      setStore((s) => ({
        ...s,
        domains: {
          ...s.domains,
          [domainKey]: {
            ...s.domains[domainKey],
            metrics: { ...s.domains[domainKey].metrics, [metricKey]: value },
          },
        },
      }));
    },
    toggleActivity(domainKey, actKey) {
      setStore((s) => ({
        ...s,
        domains: {
          ...s.domains,
          [domainKey]: {
            ...s.domains[domainKey],
            activities: {
              ...s.domains[domainKey].activities,
              [actKey]: !s.domains[domainKey].activities[actKey],
            },
          },
        },
      }));
    },
    resetActivities(domainKey) {
      setStore((s) => {
        const cleared = {};
        Object.keys(s.domains[domainKey].activities).forEach((k) => {
          cleared[k] = false;
        });
        return {
          ...s,
          domains: {
            ...s.domains,
            [domainKey]: { ...s.domains[domainKey], activities: cleared },
          },
        };
      });
    },
    addHealthEntry(entry) {
      setStore((s) => ({ ...s, healthEntries: [entry, ...s.healthEntries] }));
    },
    deleteHealthEntry(id) {
      setStore((s) => ({
        ...s,
        healthEntries: s.healthEntries.filter((e) => e.id !== id),
      }));
    },
  };

  function renderView() {
    if (activeTab === "Dashboard")
      return <DashboardView store={store} onOpen={setActiveTab} />;
    if (activeTab === "Insights") return <InsightsView />;

    const domain = DOMAINS.find((d) => d.tab === activeTab);
    if (!domain) return <DashboardView store={store} onOpen={setActiveTab} />;
    if (domain.key === "health")
      return <HealthDeepDive domain={domain} store={store} actions={actions} />;
    return <DomainDeepDive domain={domain} store={store} actions={actions} />;
  }

  return (
    <>
      <Head>
        <title>Life Dashboard</title>
        <meta name="description" content="Kevin's personal life-management dashboard" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-slate-100">
        <header className="sticky top-0 z-20 shadow-sm" style={{ backgroundColor: "#16325B" }}>
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2">
              <span className="text-xl" aria-hidden>🌿</span>
              <span className="text-lg font-bold text-white">Life Dashboard</span>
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
