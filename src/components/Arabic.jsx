import { useEffect, useState } from "react";
import {
  Activity,
  ArrowLeftRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Clock,
  Info,
  Lightbulb,
  ListOrdered,
  Pill,
  Sparkles,
  Star,
  Stethoscope,
  TriangleAlert,
  Workflow,
} from "lucide-react";
import { loadArabic } from "../data/arabic/index.js";

/* ---------- Mixed-direction text ----------
   Latin-script runs inside Arabic text (drug names, terms, abbreviations, doses)
   are isolated left-to-right, so punctuation and parentheses stay put.
   A run may start with a number that belongs to it ("5 mg", "40 °C", "5-HT") and must start
   with a Latin or Greek letter; it continues over letters, digits, sub/superscripts and the
   punctuation found inside terms, and never ends on a space, comma or full stop. */
const MID = "A-Za-z0-9_\\u0370-\\u03FF\\u2070-\\u209F⁺⁻₀-₉²³µ°%'’+\\-–−×÷=≈/.,:&()\\s";
const END = "A-Za-z0-9_\\u0370-\\u03FF\\u2070-\\u209F⁺⁻₀-₉²³µ°%)";
const LATIN = new RegExp(`((?:\\d+(?:[.,]\\d+)?\\s?(?:°\\s?)?[-–]?)?[A-Za-z\\u0370-\\u03FF](?:[${MID}]*[${END}])?)`, "g");

/* Keep parentheses balanced inside each LTR run so they don't flip across the bidi boundary. */
function splitRuns(text) {
  const parts = String(text).split(LATIN);
  for (let i = 1; i < parts.length; i += 2) {
    let p = parts[i];
    const open = (p.match(/\(/g) || []).length;
    const close = (p.match(/\)/g) || []).length;
    if (open > close && parts[i + 1]?.startsWith(")")) {
      p += ")";
      parts[i + 1] = parts[i + 1].slice(1);
    } else if (close > open && p.endsWith(")")) {
      p = p.slice(0, -1);
      parts[i + 1] = ")" + (parts[i + 1] || "");
    }
    parts[i] = p;
  }
  return parts;
}

/* "مصطلح عربي (English term)": the English is a gloss. The chip itself sets it apart,
   so the brackets are dropped instead of hanging loose around it. */
function Runs({ text }) {
  const parts = splitRuns(text);
  const gloss = new Set();
  for (let i = 1; i < parts.length; i += 2) {
    if (!/\(\s*$/.test(parts[i - 1])) continue;
    // A gloss may hold several terms joined by "و" or commas: "(natriuresis و diuresis)".
    let j = i;
    while (j + 2 < parts.length && /^[\sو،,]+$/.test(parts[j + 1])) j += 2;
    const run = parts.slice(i, j + 1).filter((_, k) => k % 2 === 0);
    if (/^\s*\)/.test(parts[j + 1] || "") && run.every((p) => !/[()]/.test(p))) {
      parts[i - 1] = parts[i - 1].replace(/\s*\(\s*$/, " ");
      parts[j + 1] = parts[j + 1].replace(/^\s*\)/, "");
      for (let k = i; k <= j; k += 2) gloss.add(k);
    }
  }
  return parts.map((p, i) => {
    if (!(i % 2)) return p;
    // One run holding "K⁺ (K⁺ efflux)": the term, then its gloss as a chip of its own.
    const m = !gloss.has(i) && p.match(/^([^()]+?)\s*\(([^()]+)\)$/);
    if (m)
      return (
        <span key={i}>
          <bdi dir="ltr" className="ar-term">
            {m[1]}
          </bdi>{" "}
          <bdi dir="ltr" className="ar-term is-gloss">
            {m[2]}
          </bdi>
        </span>
      );
    return (
      <bdi key={i} dir="ltr" className={gloss.has(i) ? "ar-term is-gloss" : "ar-term"}>
        {p}
      </bdi>
    );
  });
}

export function ArText({ text }) {
  return String(text)
    .split(/(\*\*[^*]+\*\*)/g)
    .map((p, i) =>
      p.startsWith("**") && p.endsWith("**") ? (
        <strong key={i}>
          <Runs text={p.slice(2, -2)} />
        </strong>
      ) : (
        <Runs key={i} text={p} />
      ),
    );
}

/* ---------- Structure ----------
   body markup → units. Each "## heading" opens a unit; a unit holds paragraphs,
   bullet lists and numbered steps. The unit's heading says what it teaches,
   and that decides how it is shown. */
function parse(body = "") {
  const units = [{ title: "", blocks: [] }];
  for (const raw of body.split("\n")) {
    const line = raw.trim();
    const unit = units[units.length - 1];
    const last = unit.blocks[unit.blocks.length - 1];
    if (!line) {
      if (last?.t === "p") last.done = true;
      continue;
    }
    if (line.startsWith("## ")) units.push({ title: line.slice(3), blocks: [] });
    else if (line.startsWith("- ")) last?.t === "ul" ? last.items.push(line.slice(2)) : unit.blocks.push({ t: "ul", items: [line.slice(2)] });
    else if (/^\d+\.\s/.test(line)) {
      const item = line.replace(/^\d+\.\s/, "");
      last?.t === "ol" ? last.items.push(item) : unit.blocks.push({ t: "ol", items: [item] });
    } else if (last?.t === "p" && !last.done) last.text += " " + line;
    else unit.blocks.push({ t: "p", text: line });
  }
  return units.filter((u) => u.title || u.blocks.length);
}

/* Order matters: the first match wins ("مقارنة الآثار الجانبية" is a comparison,
   "مضادات الاستطباب" a caution, "علاج التسمم" management). */
const KINDS = [
  { kind: "compare", re: /مقارنة|المقارنة|الفرق|الفروق|خلط|مقابل/, label: "Comparison", Icon: ArrowLeftRight },
  { kind: "caution", re: /مضاد(ات)? الاستطباب|موانع|تنبيه|تحذير|^خطر|احتياط|الأكثر عرضة|عوامل الخطر|لا إجازات/, label: "Important", Icon: TriangleAlert },
  { kind: "treat", re: /^علاج|^العلاج|تدبير|خوارزمية|متى نعطي/, label: "Management", Icon: Stethoscope },
  { kind: "mechanism", re: /آلية|كيف (يعمل|يحدث|يتطو)|مراحل|خطوة بخطوة|النشاط المُحرَّض/, label: "Mechanism", Icon: Workflow },
  { kind: "adverse", re: /الآثار الجانبية|السمّ?ي|التسمّ?م|فرط الحرارة الخبيث/, label: "Adverse effects", Icon: Activity },
  { kind: "concept", re: /^تعريف|مفهوم|الفكرة/, label: "Key concept", Icon: Lightbulb },
  { kind: "uses", re: /الاستطباب|الاستعمال|لماذا نستخدم|من قد يستفيد|دواعي/, label: "Indications", Icon: CircleCheck },
  { kind: "pk", re: /الحرائك|البداية|مدة التأثير|طرق الإعطاء/, label: "Pharmacokinetics", Icon: Clock },
  { kind: "drugs", re: /^الأدوية|الأمثلة|^مجموعات|^أنواع|مكوّنا الدواء/, label: "Drugs", Icon: Pill },
  { kind: "key", re: /نقاط مهمة|مفاتيح/, label: "Key points", Icon: Star },
];
const kindOf = (title) => KINDS.find((k) => k.re.test(title)) || null;
const isMemory = (s = "") => /تذكّ?ر|حيلة|mnemonic/i.test(s);

/** "**term**: rest" / "**term:** rest" → { term, rest } */
function labelled(s) {
  const m = s.match(/^\*\*([^*]+?)\*\*\s*[:：]\s*(.+)$/s) || s.match(/^\*\*([^*]+?)[:：]\*\*\s*(.+)$/s);
  return m ? { term: m[1], rest: m[2] } : null;
}

/** A paragraph or list that is only drug names joined by "و" / commas → name pills. */
function drugNames(text, min = 2) {
  const stripped = text.replace(/\*\*/g, "");
  const rest = stripped.replace(LATIN, "").replace(/[\sو،,.]/g, "");
  if (rest.length) return null;
  const names = stripped.match(LATIN) || [];
  return names.length >= min ? names : null;
}

function Pills({ names }) {
  return (
    <ul className="ar-pills" role="list">
      {names.map((n, i) => (
        <li key={i} dir="ltr">
          {n}
        </li>
      ))}
    </ul>
  );
}

/* ---------- Mechanism: steps that can be walked through one at a time ---------- */
const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const arNum = (n) => String(n).replace(/\d/g, (d) => AR_DIGITS[d]);

function Steps({ items, mechanism }) {
  const [cur, setCur] = useState(null);
  const walking = cur !== null;
  const canWalk = items.length >= 3;
  return (
    <div className={`ar-steps-wrap ${walking ? "is-walking" : ""}`}>
      {canWalk && (
        <div className="ar-steps-bar">
          {walking ? (
            <>
              <span className="tabular-nums">
                الخطوة {arNum(cur + 1)} من {arNum(items.length)}
              </span>
              <span className="ms-auto flex items-center gap-1">
                <button type="button" className="ar-icon-btn" onClick={() => setCur(Math.max(0, cur - 1))} disabled={cur === 0} aria-label="الخطوة السابقة">
                  <ChevronRight size={16} />
                </button>
                <button
                  type="button"
                  className="ar-icon-btn"
                  onClick={() => setCur(Math.min(items.length - 1, cur + 1))}
                  disabled={cur === items.length - 1}
                  aria-label="الخطوة التالية"
                >
                  <ChevronLeft size={16} />
                </button>
                <button type="button" className="ar-chip-btn" onClick={() => setCur(null)}>
                  عرض الكل
                </button>
              </span>
            </>
          ) : (
            <button type="button" className="ar-chip-btn" onClick={() => setCur(0)}>
              <ListOrdered size={14} aria-hidden="true" /> {mechanism ? "تتبّع الآلية خطوة بخطوة" : "خطوة بخطوة"}
            </button>
          )}
        </div>
      )}
      <ol className="ar-steps">
        {items.map((x, i) => (
          <li
            key={i}
            className={walking ? (i === cur ? "is-current" : i > cur ? "is-later" : "is-done") : ""}
            onClick={canWalk ? () => setCur(i) : undefined}
          >
            <span className="ar-step-n" aria-hidden="true">
              {arNum(i + 1)}
            </span>
            <span>
              <ArText text={x} />
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- Lists, by what they hold ---------- */
function TermRows({ items, tone }) {
  return (
    <dl className={`ar-terms ${tone ? `tone-${tone}` : ""}`}>
      {items.map((x, i) => {
        const l = labelled(x);
        return (
          <div key={i}>
            {l ? (
              <>
                <dt>
                  <ArText text={l.term} />
                </dt>
                <dd>
                  <ArText text={l.rest} />
                </dd>
              </>
            ) : (
              <dd className="!mt-0">
                <ArText text={x} />
              </dd>
            )}
          </div>
        );
      })}
    </dl>
  );
}

/* ---------- Comparisons ---------- */

/** "**السبب**: nociceptive: a. neuropathic: b." on every row → attribute × entity table. */
function pairTable(items) {
  const rows = [];
  let cols = null;
  for (const x of items) {
    const l = labelled(x);
    if (!l) return null;
    const parts = l.rest.split(/(?:^|(?<=[.。]))\s*([A-Za-z][A-Za-z0-9 -]{1,30}):\s+/).filter((p) => p !== "");
    if (parts.length < 4 || parts.length % 2) return null;
    const names = parts.filter((_, i) => i % 2 === 0).map((s) => s.trim());
    const cells = parts.filter((_, i) => i % 2 === 1).map((s) => s.trim().replace(/\.$/, ""));
    if (cols && names.join("|").toLowerCase() !== cols.join("|").toLowerCase()) return null;
    cols = cols || names;
    rows.push([l.term, ...cells]);
  }
  return cols ? { head: ["", ...cols], rows } : null;
}

/** "الغثيان: buspirone 8% مقابل alprazolam 0%." on every row → two-column numbers table. */
function versusTable(items) {
  const rows = [];
  for (const x of items) {
    const m = x.replace(/\.$/, "").match(/^([^:：]{1,40})[:：]\s*(.+?)\s+مقابل\s+(.+)$/);
    if (!m) return null;
    rows.push([m[1], m[2], m[3]]);
  }
  if (rows.length < 3) return null;
  // Names given once in the first row ("buspirone 8%") become the column heads.
  const name = (s) => s.match(/^([A-Za-z][A-Za-z-]+)\s+(.+)$/);
  const a = name(rows[0][1]);
  const b = name(rows[0][2]);
  if (a && b && rows.slice(1).every((r) => !name(r[1]) && !name(r[2]))) {
    rows[0] = [rows[0][0], a[2], b[2]];
    return { head: ["", a[1], b[1]], rows };
  }
  return { head: ["", "", ""], rows };
}

function CompareTable({ t }) {
  return (
    <div className="ar-table-wrap">
      <table className="ar-table">
        {t.head.some(Boolean) && (
          <thead>
            <tr>
              {t.head.map((h, i) => (
                <th key={i} scope="col" dir={i ? "ltr" : undefined}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {t.rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) =>
                j ? (
                  <td key={j}>
                    <ArText text={c} />
                  </td>
                ) : (
                  <th key={j} scope="row">
                    <ArText text={c} />
                  </th>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** "**Donepezil**: a؛ b؛ c" for 2-4 drugs → profiles side by side, one fact per line. */
function profiles(items) {
  if (items.length < 2 || items.length > 4) return null;
  const ls = items.map(labelled);
  if (!ls.every((l) => l && /^[A-Z][A-Za-z0-9 -]+$/.test(l.term.trim()))) return null;
  return ls.map((l) => ({ name: l.term.trim(), facts: l.rest.split(/\s*؛\s*|(?<=\.)\s+(?=\S)/).map((s) => s.trim().replace(/\.$/, "")).filter(Boolean) }));
}

function Profiles({ list }) {
  return (
    <div className={`ar-profiles n-${list.length}`}>
      {list.map((p) => (
        <section key={p.name}>
          <h5 dir="ltr">{p.name}</h5>
          <ul className="ar-list">
            {p.facts.map((f, i) => (
              <li key={i}>
                <ArText text={f} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function List({ items, kind }) {
  const table = pairTable(items) || versusTable(items);
  if (table) return <CompareTable t={table} />;
  const prof = kind === "compare" && profiles(items);
  if (prof) return <Profiles list={prof} />;
  const names = items.length > 1 && items.every((x) => drugNames(x, 1)) ? items.flatMap((x) => drugNames(x, 1)) : null;
  if (names) return <Pills names={names} />;
  const nLab = items.filter(labelled).length;
  if (kind === "adverse") return <TermRows items={items} tone="warn" />;
  if (nLab >= Math.max(2, items.length * 0.6)) return <TermRows items={items} />;
  if (kind === "uses")
    return (
      <ul className={`ar-checks ${items.every((x) => x.length < 70) ? "is-short" : ""}`} role="list">
        {items.map((x, i) => (
          <li key={i}>
            <CircleCheck size={15} aria-hidden="true" />
            <span>
              <ArText text={x} />
            </span>
          </li>
        ))}
      </ul>
    );
  return (
    <ul className="ar-list">
      {items.map((x, i) => (
        <li key={i}>
          <ArText text={x} />
        </li>
      ))}
    </ul>
  );
}

function Para({ text }) {
  const names = drugNames(text);
  if (names) return <Pills names={names} />;
  const key = text.match(/^\**(الفكرة الأساسية|الخلاصة|القاعدة)\**\s*[:：]\s*(.+)$/s);
  if (key)
    return (
      <p className="ar-keyline">
        <span className="ar-keyline-label">
          <Lightbulb size={14} aria-hidden="true" /> {key[1]}
        </span>
        <ArText text={key[2]} />
      </p>
    );
  return (
    <p>
      <ArText text={text} />
    </p>
  );
}

function Unit({ unit }) {
  const k = kindOf(unit.title);
  const memory = isMemory(unit.title);
  const framed = k && ["caution", "concept", "compare"].includes(k.kind);
  return (
    <section className={`ar-unit ${k ? `kind-${k.kind}` : ""} ${framed ? "is-framed" : ""}`}>
      {unit.title && (
        <header className="ar-unit-h">
          {k && (
            <span className="ar-kicker" dir="ltr">
              <k.Icon size={13} strokeWidth={2.2} aria-hidden="true" />
              {k.label}
            </span>
          )}
          {memory && (
            <span className="ar-kicker is-memory" dir="ltr">
              <Sparkles size={13} aria-hidden="true" /> Memory trick
            </span>
          )}
          <h4>
            <ArText text={unit.title} />
          </h4>
        </header>
      )}
      <div className="ar-unit-body">
        {unit.blocks.map((b, i) =>
          b.t === "ol" ? <Steps key={i} items={b.items} mechanism={k?.kind === "mechanism"} /> : b.t === "ul" ? <List key={i} items={b.items} kind={k?.kind} /> : <Para key={i} text={b.text} />,
        )}
      </div>
    </section>
  );
}

/* ---------- Exam kit: High-Yield, Exam Tips (as recall prompts), Confusions, Clinical ---------- */

/** "scenario: answer" → a prompt whose answer is revealed on tap. */
function splitTip(s) {
  const i = s.search(/[:：]\s/);
  if (i < 10) return null;
  const q = s.slice(0, i);
  if ((q.match(/\(/g) || []).length !== (q.match(/\)/g) || []).length) return null;
  return { q, a: s.slice(i + 1).trim() };
}

function Tip({ text, reveal }) {
  const parts = splitTip(text);
  const [open, setOpen] = useState(false);
  const shown = open || reveal;
  if (!parts)
    return (
      <li className="ar-tip">
        <ArText text={text} />
      </li>
    );
  return (
    <li className={`ar-tip is-recall ${shown ? "is-open" : ""}`}>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={shown}>
        <span className="ar-tip-q">
          <ArText text={parts.q} />
        </span>
        <span className="ar-tip-cta">{shown ? "إخفاء" : "الجواب"}</span>
      </button>
      <div className="ar-reveal" style={{ gridTemplateRows: shown ? "1fr" : "0fr" }}>
        <div className="overflow-hidden" inert={!shown}>
          <p className="ar-tip-a">
            <ArText text={parts.a} />
          </p>
        </div>
      </div>
    </li>
  );
}

function ExamTips({ items }) {
  const [all, setAll] = useState(false);
  const recall = items.some((x) => splitTip(x));
  return (
    <section className="ar-kit ar-kit-tips" aria-label="Exam Tips">
      <header className="ar-kit-h">
        <span className="ar-kicker" dir="ltr">
          <ListOrdered size={13} aria-hidden="true" /> Exam Tips
        </span>
        <span className="ar-kit-sub">{recall ? "فكّر بالجواب قبل أن تكشفه" : "لأسئلة MCQ"}</span>
        {recall && (
          <button type="button" className="ar-chip-btn ms-auto" onClick={() => setAll((a) => !a)}>
            {all ? "إخفاء الأجوبة" : "كشف الكل"}
          </button>
        )}
      </header>
      <ul role="list">
        {items.map((x, i) => (
          <Tip key={i} text={x} reveal={all} />
        ))}
      </ul>
    </section>
  );
}

function Kit({ entry }) {
  const hy = entry.highYield || [];
  const tips = entry.examTips || [];
  const conf = entry.confusions || [];
  const clin = entry.clinical || [];
  if (!hy.length && !tips.length && !conf.length && !clin.length) return null;
  return (
    <div className="ar-kitgrid">
      {hy.length > 0 && (
        <section className="ar-kit ar-kit-hy" aria-label="High-Yield">
          <header className="ar-kit-h">
            <span className="ar-kicker" dir="ltr">
              <Star size={13} aria-hidden="true" /> High-Yield
            </span>
            <span className="ar-kit-sub">للحفظ قبل الامتحان</span>
          </header>
          <ol role="list">
            {hy.map((x, i) => (
              <li key={i} className={isMemory(x) ? "is-memory" : ""}>
                <span className="ar-hy-n" aria-hidden="true">
                  {arNum(i + 1)}
                </span>
                <span>
                  <ArText text={x} />
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}
      {tips.length > 0 && <ExamTips items={tips} />}
      {conf.length > 0 && (
        <section className="ar-kit ar-kit-conf" aria-label="Common Confusions">
          <header className="ar-kit-h">
            <span className="ar-kicker" dir="ltr">
              <ArrowLeftRight size={13} aria-hidden="true" /> Common Confusions
            </span>
            <span className="ar-kit-sub">فروقات يخلط بينها الطلاب</span>
          </header>
          <ul role="list">
            {conf.map((x, i) => (
              <li key={i}>
                <ArText text={x} />
              </li>
            ))}
          </ul>
        </section>
      )}
      {clin.length > 0 && (
        <section className="ar-kit ar-kit-clin" aria-label="Clinical Pearl">
          <header className="ar-kit-h">
            <span className="ar-kicker" dir="ltr">
              <Stethoscope size={13} aria-hidden="true" /> Clinical Pearl
            </span>
            <span className="ar-kit-sub">الربط السريري</span>
          </header>
          <ul role="list">
            {clin.map((x, i) => (
              <li key={i}>
                <ArText text={x} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function Extra({ items }) {
  const [open, setOpen] = useState(false);
  return (
    <aside className="ar-extra">
      <button type="button" className="ar-extra-h" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <Info size={14} aria-hidden="true" />
        توضيح إضافي من خارج المحاضرة
        <span className="ar-count">{arNum(items.length)}</span>
        <ChevronDown size={15} className={`ms-auto transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <div className="ar-reveal" style={{ gridTemplateRows: open ? "1fr" : "0fr" }}>
        <div className="overflow-hidden" inert={!open}>
          <ul className="ar-list pt-2">
            {items.map((x, j) => (
              <li key={j}>
                <ArText text={x} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}

export function useArabic(lectureId) {
  const [data, setData] = useState(null);
  useEffect(() => {
    let live = true;
    setData(null);
    loadArabic(lectureId).then((d) => live && setData(d));
    return () => {
      live = false;
    };
  }, [lectureId]);
  return data;
}

/** What the panel holds, said before it is opened: "آلية بالخطوات · ٣ أسئلة امتحان". */
function summary(entry, units) {
  const bits = [];
  const n = units.filter((u) => u.title).length;
  if (n > 1) bits.push(`${arNum(n)} محاور`);
  if (units.some((u) => u.blocks.some((b) => b.t === "ol" && b.items.length >= 3))) bits.push("خطوات تفاعلية");
  const tips = (entry.examTips || []).filter(splitTip).length;
  if (tips) bits.push(`${arNum(tips)} ${tips > 2 ? "أسئلة" : "سؤال"} للتذكّر`);
  if (entry.highYield?.length) bits.push("High-Yield");
  return bits;
}

/* One disclosure per section. The English notes above are never touched. */
export function ArabicPanel({ entry, id, open, onToggle }) {
  if (!entry) return null;
  const panel = `ar-${id}`;
  const units = parse(entry.body);
  const bits = summary(entry, units);
  return (
    <div className={`ar-shell measure ${open ? "is-open" : ""}`}>
      <button type="button" className="ar-toggle" aria-expanded={open} aria-controls={panel} onClick={onToggle} lang="ar" dir="rtl">
        <span className="ar-toggle-mark" aria-hidden="true">
          ع
        </span>
        <span className="min-w-0">
          <span className="block">الشرح بالعربي</span>
          {bits.length > 0 && <span className="ar-toggle-sub">{bits.join(" · ")}</span>}
        </span>
        <ChevronDown size={17} className={`ms-auto shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {open && (
        <div id={panel} className="ar animate-rise" lang="ar" dir="rtl">
          {units.map((u, i) => (
            <Unit key={i} unit={u} />
          ))}
          <Kit entry={entry} />
          {entry.extra?.length > 0 && <Extra items={entry.extra} />}
          {entry.review?.length > 0 && (
            <aside className="ar-review">
              <p className="ar-review-h">
                <TriangleAlert size={14} aria-hidden="true" /> للمراجعة: نقطة غير واضحة في المصدر
              </p>
              <ul className="ar-list">
                {entry.review.map((x, j) => (
                  <li key={j}>
                    <ArText text={x} />
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      )}
    </div>
  );
}
