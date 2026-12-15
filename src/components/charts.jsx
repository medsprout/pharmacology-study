// Learning analytics charts. Loaded on demand (React.lazy) so Recharts stays out of the first paint.
import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const VARS = ["--color-primary", "--sky-ink", "--lav-ink", "--butter-ink", "--rose-ink", "--color-base-300"];

/** SVG attributes cannot use var(), so read the live token values and follow theme changes. */
function useTokens() {
  const read = () => {
    const cs = getComputedStyle(document.documentElement);
    return Object.fromEntries(VARS.map((v) => [v, cs.getPropertyValue(v).trim()]));
  };
  const [t, setT] = useState(read);
  useEffect(() => {
    const mo = new MutationObserver(() => setT(read()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);
  return t;
}

function TipBox({ active, payload, label, rows }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="rounded-2xl border border-base-content/8 bg-base-100 px-3 py-2 text-[0.78rem] shadow-float">
      <p className="mb-1 font-semibold">{d.tipLabel || label}</p>
      {rows.map((r) => (
        <p key={r.key} className="flex items-center gap-2 text-base-content/75">
          <span className="size-2 rounded-full" style={{ background: r.color }} />
          {r.label}
          <span className="ml-auto pl-3 font-semibold text-base-content tabular-nums">{d[r.key]}</span>
        </p>
      ))}
    </div>
  );
}

function Legend({ rows }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[0.75rem] text-base-content/65">
      {rows.map((r) => (
        <li key={r.key} className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full" style={{ background: r.color }} aria-hidden="true" />
          {r.label}
        </li>
      ))}
    </ul>
  );
}

function Empty({ children }) {
  return <p className="grid h-full place-items-center px-6 text-center text-sm text-base-content/55">{children}</p>;
}

/** Daily work: sections read, questions answered, cards reviewed. */
export function ActivityChart({ data, height = 220 }) {
  const t = useTokens();
  const rows = [
    { key: "sections", label: "Sections read", color: t["--color-primary"] },
    { key: "answered", label: "Questions answered", color: t["--sky-ink"] },
    { key: "reviews", label: "Cards reviewed", color: t["--lav-ink"] },
  ];
  const any = data.some((d) => d.sections || d.answered || d.reviews);
  const series = data.map((d) => ({ ...d, tipLabel: new Date(d.iso).toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" }) }));
  const summary = data.map((d) => `${d.tipLabel || d.iso}: ${d.sections} sections, ${d.answered} questions, ${d.reviews} cards`).join("; ");
  return (
    <div>
      <div style={{ height }} role="img" aria-label={any ? `Daily activity. ${summary}` : "No activity recorded yet"}>
        {any ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={series} margin={{ top: 8, right: 4, bottom: 0, left: -22 }} barCategoryGap="28%">
              <CartesianGrid vertical={false} strokeDasharray="3 4" />
              <XAxis dataKey={data.length > 14 ? "day" : "label"} tickLine={false} axisLine={false} interval={data.length > 14 ? 2 : 0} />
              <YAxis allowDecimals={false} tickLine={false} axisLine={false} width={44} />
              <Tooltip content={<TipBox rows={rows} />} />
              {rows.map((r, i) => (
                <Bar key={r.key} dataKey={r.key} stackId="a" fill={r.color} radius={i === rows.length - 1 ? [6, 6, 0, 0] : 0} maxBarSize={26} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <Empty>Your daily activity appears here once you read a section, answer a question or review a card.</Empty>
        )}
      </div>
      <div className="mt-3">
        <Legend rows={rows} />
      </div>
    </div>
  );
}

/** Accuracy per lecture, only for lectures with answered questions. */
export function AccuracyChart({ data }) {
  const t = useTokens();
  if (!data.length) return <div className="h-40"><Empty>Answer questions in any lecture to see accuracy by lecture.</Empty></div>;
  const color = (p) => (p >= 70 ? t["--color-primary"] : p >= 50 ? t["--butter-ink"] : t["--rose-ink"]);
  return (
    <div style={{ height: Math.max(160, data.length * 34 + 30) }} role="img" aria-label={`Quiz accuracy by lecture: ${data.map((d) => `${d.name} ${d.pct}%`).join(", ")}`}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 12, bottom: 0, left: 0 }} barCategoryGap="30%">
          <CartesianGrid horizontal={false} strokeDasharray="3 4" />
          <XAxis type="number" domain={[0, 100]} tickFormatter={(v) => `${v}%`} tickLine={false} axisLine={false} />
          <YAxis type="category" dataKey="name" width={104} tickLine={false} axisLine={false} />
          <Tooltip content={<TipBox rows={[{ key: "pct", label: "Accuracy %", color: t["--color-primary"] }, { key: "answered", label: "Answered", color: t["--sky-ink"] }]} />} />
          <Bar dataKey="pct" radius={[0, 6, 6, 0]} maxBarSize={18}>
            {data.map((d) => (
              <Cell key={d.name} fill={color(d.pct)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

/** Flashcard memory: unseen and Leitner boxes 1–5. */
export function MemoryChart({ boxes }) {
  const t = useTokens();
  const labels = ["Not seen", "Box 1", "Box 2", "Box 3", "Box 4", "Box 5"];
  const fills = [t["--color-base-300"], t["--rose-ink"], t["--butter-ink"], t["--sky-ink"], t["--lav-ink"], t["--color-primary"]];
  const data = boxes.map((n, i) => ({ name: labels[i], n, tipLabel: i === 0 ? "Not studied yet" : i >= 4 ? `${labels[i]} · mastered` : `${labels[i]} · learning` }));
  return (
    <div style={{ height: 200 }} role="img" aria-label={`Flashcards by memory box: ${data.map((d) => `${d.name} ${d.n}`).join(", ")}`}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 4, bottom: 0, left: -18 }} barCategoryGap="22%">
          <CartesianGrid vertical={false} strokeDasharray="3 4" />
          <XAxis dataKey="name" tickLine={false} axisLine={false} interval={0} />
          <YAxis allowDecimals={false} tickLine={false} axisLine={false} width={48} />
          <Tooltip content={<TipBox rows={[{ key: "n", label: "Cards", color: t["--color-primary"] }]} />} />
          <Bar dataKey="n" radius={[6, 6, 0, 0]} maxBarSize={40}>
            {data.map((d, i) => (
              <Cell key={d.name} fill={fills[i]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
