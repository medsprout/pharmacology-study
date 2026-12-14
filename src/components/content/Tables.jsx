import { Inline, TONE } from "../ui.jsx";
import { isNumeric } from "./select.js";
import { gridRules } from "./grid.js";

const ENTITY_TONES = ["primary", "secondary", "accent", "success"];

function TableFrame({ label, caption, children, className = "" }) {
  return (
    <figure className={className}>
      {(label || caption) && (
        <figcaption className="mb-2 flex flex-wrap items-baseline gap-x-2 text-[0.85rem] text-muted">
          {label && <span className="kicker !text-base-content/75">{label}</span>}
          {caption && <span>{caption}</span>}
        </figcaption>
      )}
      {children}
    </figure>
  );
}

/** A cell value; long "a · b · c" enumerations get one line per item so they scan. */
function Cell({ v }) {
  if (!v) return <span className="text-faint">–</span>;
  const parts = v.split(" · ");
  if (parts.length > 1 && v.length > 40)
    return parts.map((p, i) => (
      <span key={i} className="block">
        <Inline text={p} />
      </span>
    ));
  return <Inline text={v} />;
}

/* ---------- Reference: a ruled table, first column as row headers ---------- */

function Reference({ b, label }) {
  const numericCol = b.headers.map((_, j) => j > 0 && b.rows.every((r) => !r[j] || isNumeric(r[j])));
  return (
    <TableFrame label={label} caption={b.caption}>
      <div className="overflow-x-auto">
        <table className="ed-table">
          <thead>
            <tr>
              {b.headers.map((h, j) => (
                <th key={j} scope="col" className={numericCol[j] ? "num" : ""}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.rows.map((r, i) => (
              <tr key={i}>
                {r.map((c, j) =>
                  j === 0 ? (
                    <th key={j} scope="row">
                      <Cell v={c} />
                    </th>
                  ) : (
                    <td key={j} className={numericCol[j] ? "num" : ""}>
                      <Cell v={c} />
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </TableFrame>
  );
}

/* ---------- Matrix: 2-4 entities compared attribute by attribute ---------- */

function EntityHead({ name, tone }) {
  return (
    <span className="flex items-baseline gap-2 text-[0.95rem] font-semibold tracking-[-0.005em] text-base-content normal-case">
      <span className={`size-2 shrink-0 rounded-[2px] ${TONE[tone].bg}`} aria-hidden="true" />
      {name}
    </span>
  );
}

/** Below the sm breakpoint a wide comparison becomes one block per attribute. */
function Stacked({ b, attr, renderHead }) {
  return (
    <dl className="border-y border-base-content/20 sm:hidden">
      {b.rows.map((r, i) => (
        <div key={i} className="border-b border-base-content/8 py-3 last:border-b-0">
          <dt className="kicker mb-1.5">{r[0] || attr}</dt>
          {r.slice(1).map((v, j) => (
            <dd key={j} className="grid grid-cols-[minmax(6.5rem,40%)_1fr] gap-x-3 py-0.5 text-[0.95rem] leading-snug">
              <span>{renderHead(j)}</span>
              <span>
                <Cell v={v} />
              </span>
            </dd>
          ))}
        </div>
      ))}
    </dl>
  );
}

function Matrix({ b, label }) {
  const entities = b.headers.slice(1);
  const head = (j) => <EntityHead name={entities[j]} tone={ENTITY_TONES[j % 4]} />;
  return (
    <TableFrame label={label} caption={b.caption}>
      <div className="hidden overflow-x-auto sm:block">
        <table className="ed-table">
          <thead>
            <tr>
              <th scope="col" className="w-[24%]">
                {b.headers[0] || <span className="sr-only">Attribute</span>}
              </th>
              {entities.map((e, j) => (
                <th key={j} scope="col">
                  {head(j)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.rows.map((r, i) => (
              <tr key={i}>
                <th scope="row" className="!text-[0.7rem] !font-semibold !tracking-[0.07em] !text-base-content/60 !uppercase">
                  {r[0]}
                </th>
                {r.slice(1).map((c, j) => (
                  <td key={j}>
                    <Cell v={c} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Stacked b={b} attr={b.headers[0]} renderHead={(j) => <span className="font-semibold">{entities[j]}</span>} />
    </TableFrame>
  );
}

/* ---------- Severity: columns that escalate, with an intensity scale ---------- */

function Intensity({ level, of }) {
  return (
    <span className="mt-1.5 flex gap-0.5" aria-hidden="true">
      {Array.from({ length: of }, (_, k) => (
        <span key={k} className={`h-1 w-4 rounded-full ${k < level ? (level === of ? "bg-error" : "bg-warning") : "bg-base-content/12"}`} />
      ))}
    </span>
  );
}

function Severity({ b, label }) {
  const levels = b.headers.slice(1);
  const head = (j) => (
    <span className="block">
      <span className="font-semibold text-base-content">{levels[j]}</span>
      <Intensity level={j + 1} of={levels.length} />
    </span>
  );
  return (
    <TableFrame label={label} caption={b.caption}>
      <div className="hidden overflow-x-auto sm:block">
        <table className="ed-table">
          <thead>
            <tr>
              <th scope="col" className="w-[22%]">
                {b.headers[0]}
              </th>
              {levels.map((l, j) => (
                <th key={j} scope="col" className="!text-[0.95rem] !tracking-normal !normal-case">
                  {head(j)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.rows.map((r, i) => (
              <tr key={i}>
                <th scope="row">{r[0]}</th>
                {r.slice(1).map((c, j) => (
                  <td key={j}>
                    <Cell v={c} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Stacked b={b} attr={b.headers[0]} renderHead={head} />
    </TableFrame>
  );
}

/* ---------- Taxonomy: each header is a class, cells are its members ---------- */

function Taxonomy({ b, label }) {
  const n = b.headers.length;
  const cols = b.headers.map((h, j) => ({ h, items: b.rows.map((r) => r[j]).filter(Boolean) }));
  const wide = n >= 4;
  const grid = wide ? "sm:grid-cols-2 lg:grid-cols-4" : n === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";
  const per = wide ? { base: 1, sm: 2, lg: 4 } : { base: 1, sm: Math.min(n, 3) };
  return (
    <TableFrame label={label} caption={b.caption}>
      <div className={`grid border-y border-base-content/20 ${grid}`}>
        {cols.map((c, j) => (
          <section key={j} className={`border-base-content/10 py-3 ${gridRules(j, per)}`}>
            <h4 className="mb-2 border-b border-base-content/10 pb-2 text-[0.95rem] leading-snug font-semibold">{c.h}</h4>
            <ul className="dash-list space-y-1.5 text-[0.95rem] leading-snug" role="list">
              {c.items.map((it, k) => (
                <li key={k}>
                  <Inline text={it} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </TableFrame>
  );
}

/* ---------- Grouped: drugs listed under their class ---------- */

function Grouped({ b, label }) {
  const groups = [];
  for (const r of b.rows) {
    const g = groups.at(-1);
    if (g && g.name === r[0]) g.rows.push(r.slice(1));
    else groups.push({ name: r[0], rows: [r.slice(1)] });
  }
  const rest = b.headers.slice(1);
  return (
    <TableFrame label={label} caption={b.caption}>
      <div className="overflow-x-auto">
        <table className="ed-table">
          <thead>
            <tr>
              {rest.map((h, j) => (
                <th key={j} scope="col" className={j === 0 ? "w-[30%]" : ""}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          {groups.map((g) => (
            <tbody key={g.name}>
              <tr className="group-row">
                <th colSpan={rest.length} scope="rowgroup">
                  <span className="kicker mr-2">{b.headers[0]}</span>
                  <span className="text-[0.95rem] font-semibold tracking-normal normal-case">{g.name}</span>
                </th>
              </tr>
              {g.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) =>
                    j === 0 ? (
                      <th key={j} scope="row">
                        <Cell v={c} />
                      </th>
                    ) : (
                      <td key={j}>
                        <Cell v={c} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </TableFrame>
  );
}

/* ---------- Sequence: phases, stages, steps along a rail ---------- */

function Fields({ headers, values, compact }) {
  if (values.length === 1)
    return (
      <p className="mt-0.5 leading-snug text-base-content/88">
        <Cell v={values[0]} />
      </p>
    );
  return (
    <dl className={`mt-1.5 ${compact ? "space-y-1.5" : `grid gap-x-6 gap-y-1.5 ${values.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}`}>
      {values.map((v, j) => (
        <div key={j}>
          <dt className="kicker">{headers[j]}</dt>
          <dd className="text-[0.95rem] leading-snug">
            <Cell v={v} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Sequence({ b, label, horizontal }) {
  const H = horizontal;
  const head = b.headers[0];
  // "1, 2, 3" under "Step" are ordinals: number the rail and lead with the next column.
  // "0, 1, 2" under "Phase" are names: lead with "Phase 0".
  const bare = b.rows.every((r) => /^\d+$/.test(r[0].trim()));
  const ordinal = bare && /^step$/i.test(head);
  const fields = b.headers.slice(ordinal ? 2 : 1);
  return (
    <TableFrame label={label} caption={b.caption}>
      <p className="sr-only">
        {head}: {b.headers.slice(1).join(", ")}
      </p>
      <ol className={H ? "grid md:grid-flow-col md:auto-cols-fr md:gap-x-5" : ""} role="list">
        {b.rows.map((r, i) => {
          const last = i === b.rows.length - 1;
          const title = ordinal ? r[1] : bare ? `${head} ${r[0]}` : r[0];
          return (
            <li key={i} className={`relative pb-5 last:pb-0 ${ordinal ? "pl-9" : "pl-7"} ${H ? "md:pb-0 md:pl-0 md:pt-7" : ""}`}>
              {!last && (
                <span
                  className={`absolute bottom-0 w-px bg-base-content/20 ${ordinal ? "top-6 left-[0.68rem]" : "top-3 left-[0.45rem]"} ${H ? "md:top-[0.45rem] md:right-[-1.25rem] md:bottom-auto md:left-3 md:h-px md:w-auto" : ""}`}
                  aria-hidden="true"
                />
              )}
              {ordinal ? (
                <span className="absolute top-0 left-0 grid size-[1.4rem] place-items-center rounded-full border border-base-content/30 bg-base-200 text-[0.7rem] font-semibold tabular-nums" aria-hidden="true">
                  {r[0]}
                </span>
              ) : (
                <span className={`absolute top-[0.42rem] left-[0.2rem] size-[0.55rem] rounded-full border-2 border-base-content/55 bg-base-200 ${H ? "md:top-[0.2rem] md:left-0" : ""}`} aria-hidden="true" />
              )}
              <p className="leading-snug font-semibold">
                {ordinal && <span className="sr-only">{head} {r[0]}: </span>}
                <Inline text={title} />
              </p>
              <Fields headers={fields} values={r.slice(ordinal ? 2 : 1)} compact={H} />
            </li>
          );
        })}
      </ol>
    </TableFrame>
  );
}

/* ---------- Stats: effect sizes read as figures ---------- */

function Stats({ b }) {
  return (
    <figure>
      <figcaption className="mb-2 flex items-baseline justify-between gap-3">
        <span className="kicker">{b.headers[0]}</span>
        <span className="kicker">{b.headers[1]}</span>
      </figcaption>
      <dl className="grid grid-cols-2 border-y border-base-content/20 lg:grid-cols-4">
        {b.rows.map((r, i) => {
          const big = isNumeric(r[1]);
          return (
            <div key={i} className={`flex flex-col-reverse justify-end gap-1 border-base-content/10 py-4 ${gridRules(i, { base: 2, lg: 4 })}`}>
              <dt className="text-[0.88rem] leading-snug text-muted">
                <Inline text={r[0]} />
              </dt>
              <dd className={big ? "text-[1.85rem] leading-none font-medium tracking-[-0.02em] tabular-nums" : "text-[0.98rem] leading-snug font-semibold"}>
                <Inline text={r[1]} />
              </dd>
            </div>
          );
        })}
      </dl>
    </figure>
  );
}

/* ---------- Pillars: numbered treatments side by side ---------- */

function Pillars({ b, label }) {
  const fields = b.headers.slice(1);
  return (
    <TableFrame label={label} caption={b.caption}>
      <ol className="grid border-y border-base-content/20 sm:grid-cols-2 xl:grid-cols-4" role="list">
        {b.rows.map((r, i) => {
          const m = r[0].match(/^(\d+)\.\s*(.*)$/);
          return (
            <li key={i} className={`border-base-content/10 py-4 ${gridRules(i, { base: 1, sm: 2, xl: 4 })}`}>
              <p className="font-serif text-[2rem] leading-none text-faint tabular-nums" aria-hidden="true">
                {m ? m[1] : i + 1}
              </p>
              <h4 className="mt-2 text-[1.02rem] leading-snug font-semibold">
                <span className="sr-only">{b.headers[0]} {m ? m[1] : i + 1}: </span>
                {m ? m[2] : r[0]}
              </h4>
              <dl className="mt-3 space-y-2.5">
                {fields.map((f, j) => (
                  <div key={j}>
                    <dt className="kicker">{f}</dt>
                    <dd className="text-[0.93rem] leading-snug">
                      <Cell v={r[j + 1]} />
                    </dd>
                  </div>
                ))}
              </dl>
            </li>
          );
        })}
      </ol>
    </TableFrame>
  );
}

/* ---------- Profiles: one drug per entry, like a formulary monograph ---------- */

const FIELD_MARK = { advantages: "bg-success", disadvantages: "bg-error" };

function Profiles({ b, label }) {
  const fields = b.headers.slice(1);
  return (
    <TableFrame label={label} caption={b.caption}>
      <p className="sr-only">
        {b.headers[0]}: {fields.join(", ")}
      </p>
      <div className="border-y border-base-content/20">
        {b.rows.map((r, i) => (
          <article key={i} className="grid gap-x-6 gap-y-1.5 border-base-content/8 py-3.5 not-first:border-t sm:grid-cols-[minmax(8rem,11rem)_1fr]">
            <h4 className="font-serif text-[1.08rem] leading-snug font-semibold">
              <Inline text={r[0]} />
            </h4>
            <dl className={`grid gap-x-6 gap-y-2 ${fields.length >= 3 ? "md:grid-cols-3" : fields.length === 2 ? "md:grid-cols-2" : ""}`}>
              {fields.map((f, j) => {
                const mark = FIELD_MARK[f.toLowerCase()];
                return (
                  <div key={j}>
                    <dt className="kicker flex items-center gap-1.5">
                      {mark && <span className={`size-1.5 rounded-full ${mark}`} aria-hidden="true" />}
                      {f}
                    </dt>
                    <dd className="text-[0.95rem] leading-snug">
                      <Cell v={r[j + 1]} />
                    </dd>
                  </div>
                );
              })}
            </dl>
          </article>
        ))}
      </div>
    </TableFrame>
  );
}

/* ---------- Definitions: term → explanation ---------- */

function Definitions({ b, variant }) {
  return (
    <div>
      <p className="mb-1.5 flex flex-wrap gap-x-2 sm:grid sm:grid-cols-[minmax(9rem,14rem)_1fr] sm:gap-x-6" aria-hidden="true">
        <span className="kicker">{b.headers[0]}</span>
        <span className="kicker">
          <span className="sm:hidden">/ </span>
          {b.headers[1]}
        </span>
      </p>
      <dl className="border-y border-base-content/20" aria-label={`${b.headers[0]}: ${b.headers[1]}`}>
        {b.rows.map((r, i) => (
          <div key={i} className="grid gap-x-6 gap-y-0.5 border-base-content/8 py-2.5 not-first:border-t sm:grid-cols-[minmax(9rem,14rem)_1fr]">
            <dt className={variant === "system" ? "kicker pt-1 !text-base-content/75" : "flex gap-2 leading-snug font-semibold"}>
              {variant === "adverse" && <span className="mt-[0.5em] size-[6px] shrink-0 rounded-full bg-warning/80" aria-hidden="true" />}
              <span>
                <Inline text={r[0]} />
              </span>
            </dt>
            <dd className="leading-relaxed text-base-content/88">
              <Cell v={r[1]} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function TableBlock({ b, layout, label }) {
  switch (layout.name) {
    case "matrix":
      return <Matrix b={b} label={label} />;
    case "severity":
      return <Severity b={b} label={label} />;
    case "taxonomy":
      return <Taxonomy b={b} label={label} />;
    case "grouped":
      return <Grouped b={b} label={label} />;
    case "pathway":
      return <Sequence b={b} label={label} horizontal />;
    case "timeline":
      return <Sequence b={b} label={label} />;
    case "stats":
      return <Stats b={b} />;
    case "pillars":
      return <Pillars b={b} label={label} />;
    case "profiles":
      return <Profiles b={b} label={label} />;
    case "definitions":
      return <Definitions b={b} variant={layout.variant} />;
    default:
      return <Reference b={b} label={label} />;
  }
}
