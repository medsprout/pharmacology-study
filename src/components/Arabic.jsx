import { useEffect, useState } from "react";
import {
  Activity,
  ArrowLeftRight,
  BookPlus,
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
import { ArText, tokenizeBidi } from "../lib/bidi.jsx";
import { parseArabicUnits, parseExtraItems } from "../lib/bilingual.js";
import { Inline } from "./ui.jsx";

export { ArText };

/* ---------- Unit semantic classification ---------- */
const KINDS = [
  { kind: "compare", re: /مقارنة|المقارنة|الفرق|الفروق|خلط|مقابل/, label: "Comparison", labelAr: "مقارنة", Icon: ArrowLeftRight },
  { kind: "caution", re: /مضاد(ات)? الاستطباب|موانع|تنبيه|تحذير|^خطر|احتياط|الأكثر عرضة|عوامل الخطر|لا إجازات/, label: "Clinical caution", labelAr: "تنبيه سريري", Icon: TriangleAlert },
  { kind: "treat", re: /^علاج|^العلاج|تدبير|خوارزمية|متى نعطي/, label: "Clinical management", labelAr: "التدبير السريري", Icon: Stethoscope },
  { kind: "mechanism", re: /آلية|آليات|كيف (يعمل|تعمل|يحدث|يتطو|تكسر)|مراحل|خطوة بخطوة|النشاط المُحرَّض/, label: "Mechanism", labelAr: "آلية العمل", Icon: Workflow },
  { kind: "adverse", re: /الآثار الجانبية|السمّ?ي|التسمّ?م|فرط الحرارة الخبيث/, label: "Adverse effects", labelAr: "الآثار الجانبية", Icon: Activity },
  { kind: "concept", re: /^تعريف|مفهوم|الفكرة/, label: "Medical concept", labelAr: "مفهوم طبي", Icon: Lightbulb },
  { kind: "uses", re: /الاستطباب|الاستعمال|لماذا نستخدم|من قد يستفيد|دواعي/, label: "Indications", labelAr: "الاستطبابات", Icon: CircleCheck },
  { kind: "pk", re: /الحرائك|بدء التأثير|متى يبدأ|البداية|مدة التأثير|طرق الإعطاء/, label: "Clinical note", labelAr: "ملاحظة سريرية", Icon: Clock },
  { kind: "drugs", re: /^الأدوية|الأمثلة|^مجموعات|^أنواع|مكوّنا الدواء/, label: "Agents", labelAr: "الأدوية", Icon: Pill },
  { kind: "key", re: /نقاط مهمة|ملاحظات مهمة|مفاتيح/, label: "Clinical note", labelAr: "ملاحظة سريرية", Icon: Star },
];

const kindOf = (title = "") => KINDS.find((k) => k.re.test(title)) || null;
const isMemory = (s = "") => /تذكّ?ر|حيلة|mnemonic/i.test(s);

/** "**term**: rest" / "**term:** rest" → { term, rest } */
function labelled(s) {
  const m = s.match(/^\*\*([^*]+?)\*\*\s*[:：]\s*(.+)$/s) || s.match(/^\*\*([^*]+?)[:：]\*\*\s*(.+)$/s);
  return m ? { term: m[1], rest: m[2] } : null;
}

/** A paragraph or list that is purely drug names joined by "و" / commas → clean LTR name pills. */
function drugNames(text, min = 2) {
  const stripped = String(text ?? "").replace(/\*\*/g, "").trim();
  if (!stripped) return null;
  const tokens = tokenizeBidi(stripped);
  if (!tokens.every((t) => t.dir === "ltr" || /^[\sو،,.]+$/.test(t.text))) return null;
  const names = tokens.filter((t) => t.dir === "ltr").map((t) => t.text.trim());
  if (names.length < min) return null;
  if (!names.every((n) => /^[A-Za-z][A-Za-z0-9 -]{2,34}$/.test(n))) return null;
  return names;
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
export const arNum = (n) => String(n).replace(/\d/g, (d) => AR_DIGITS[d]);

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

/* ---------- Lists & Structured Tables ---------- */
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

function versusTable(items) {
  const rows = [];
  for (const x of items) {
    const m = x.replace(/\.$/, "").match(/^([^:：]{1,40})[:：]\s*(.+?)\s+مقابل\s+(.+)$/);
    if (!m) return null;
    rows.push([m[1], m[2], m[3]]);
  }
  if (rows.length < 3) return null;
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
  const key = text.match(/^\**(الفكرة الأساسية|الخلاصة|القاعدة|ملاحظة من المحاضرة)\**\s*[:：]\s*(.+)$/s);
  if (key) {
    const isClinicalNote = key[1] === "ملاحظة من المحاضرة";
    return (
      <div className="ar-keyline">
        <span className="ar-keyline-label">
          <Lightbulb size={14} aria-hidden="true" />
          <span>{isClinicalNote ? "Clinical note · ملاحظة سريرية" : key[1]}</span>
        </span>
        <p className="mt-1">
          <ArText text={key[2]} />
        </p>
      </div>
    );
  }
  return (
    <p>
      <ArText text={text} />
    </p>
  );
}

/**
 * Renders one parsed Arabic unit (`## heading` + blocks) inside an RTL explanation stream.
 */
export function ArabicUnit({ unit }) {
  const k = kindOf(unit.title);
  const memory = isMemory(unit.title);
  const framed = k?.kind === "caution";
  return (
    <section className={`ar-unit ${k ? `kind-${k.kind}` : ""} ${framed ? "is-framed" : ""}`}>
      {unit.title && (
        <header className="ar-unit-h">
          {(k || memory) && (
            <div className="mb-1 flex flex-wrap items-center gap-2">
              {k && (
                <span className="ar-kicker" dir="ltr">
                  <k.Icon size={12.5} strokeWidth={2.2} aria-hidden="true" />
                  <span>{k.label}</span>
                  <span aria-hidden="true" className="opacity-45">|</span>
                  <span lang="ar" dir="rtl" className="ar-kicker-ar">{k.labelAr}</span>
                </span>
              )}
              {memory && (
                <span className="ar-kicker is-memory" dir="ltr">
                  <Sparkles size={12.5} aria-hidden="true" /> Memory aid · تذكّر
                </span>
              )}
            </div>
          )}
          <h4>
            <ArText text={unit.title} />
          </h4>
        </header>
      )}
      <div className="ar-unit-body">
        {unit.blocks.map((b, i) =>
          b.t === "ol" ? (
            <Steps key={i} items={b.items} mechanism={k?.kind === "mechanism"} />
          ) : b.t === "ul" ? (
            <List key={i} items={b.items} kind={k?.kind} />
          ) : (
            <Para key={i} text={b.text} />
          ),
        )}
      </div>
    </section>
  );
}

/**
 * Renders paced Arabic `Beyond the slides` explanations directly associated with extra blocks.
 */
export function ArabicExtraExplain({ blocks }) {
  if (!blocks?.length) return null;
  return (
    <div className="bi-ar-explain is-extra measure mt-4" lang="ar" dir="rtl">
      <p className="bi-ar-badge" dir="ltr">
        <BookPlus size={12} aria-hidden="true" />
        <span>Reference explanation</span>
        <span aria-hidden="true" className="opacity-45">|</span>
        <span lang="ar" dir="rtl" className="font-arabic tracking-normal normal-case">الشرح العلمي الإضافي</span>
      </p>
      <div className="ar-unit-body mt-2">
        {blocks.map((b, i) => (
          <Para key={i} text={b.text} />
        ))}
      </div>
    </div>
  );
}

/* ---------- Bilingual Section Synthesis: Clinical Importance, High-Yield, Distinctions, Exam Recall ---------- */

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
      <li>
        <ArText text={text} />
      </li>
    );
  return (
    <li className={`ar-tip ${shown ? "is-open" : ""}`}>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={shown}>
        <span className="flex-1">
          <ArText text={parts.q} />
        </span>
        <span className="ar-tip-cta">
          {shown ? "إخفاء" : "الجواب"}
          <ChevronDown size={14} className="transition-transform duration-300" style={{ transform: shown ? "rotate(180deg)" : "none" }} aria-hidden="true" />
        </span>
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

function BilingualHeader({ icon: Icon, tone, en, ar, action }) {
  return (
    <header className="bi-band-h" dir="ltr">
      <span className={`bi-band-icon ${tone}`} aria-hidden="true">
        <Icon size={14} strokeWidth={2.2} />
      </span>
      <span className="bi-band-en">{en}</span>
      <span className="bi-band-sep" aria-hidden="true">|</span>
      <span className="bi-band-ar" lang="ar" dir="rtl">{ar}</span>
      {action && <span className="ml-auto">{action}</span>}
    </header>
  );
}

export function BilingualSynthesis({ clinical = [], highYield = [], confusions = [], examTips = [], review = [] }) {
  const [allTips, setAllTips] = useState(false);
  const hasAny = clinical.length > 0 || highYield.length > 0 || confusions.length > 0 || examTips.length > 0 || review.length > 0;
  if (!hasAny) return null;
  const hasRecall = examTips.some((x) => splitTip(x));

  return (
    <div className="bi-synthesis measure mt-7 space-y-5">
      {clinical.length > 0 && (
        <aside className="bi-clinical" aria-label="Clinical importance">
          <BilingualHeader icon={Stethoscope} tone="text-primary" en="Clinical importance" ar="الأهمية السريرية" />
          <ul className="bi-clinical-list" lang="ar" dir="rtl" role="list">
            {clinical.map((x, i) => (
              <li key={i}>
                <ArText text={x} />
              </li>
            ))}
          </ul>
        </aside>
      )}

      {highYield.length > 0 && (
        <section className="bi-hy" aria-label="High-yield points">
          <BilingualHeader icon={Star} tone="text-primary" en="High-yield points" ar="نقاط امتحانية" />
          <ul className="bi-hy-list" lang="ar" dir="rtl" role="list">
            {highYield.map((x, i) => (
              <li key={i}>
                <span className="bi-hy-dot" aria-hidden="true" />
                <span>
                  <ArText text={x} />
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {confusions.length > 0 && (
        <section className="bi-distinctions" aria-label="Key distinctions">
          <BilingualHeader icon={ArrowLeftRight} tone="text-warning" en="Key distinctions" ar="فروق امتحانية مهمة" />
          <ul className="ar-rows mt-2" lang="ar" dir="rtl">
            {confusions.map((x, i) => (
              <li key={i}>
                <ArText text={x} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {examTips.length > 0 && (
        <section className="bi-recall" aria-label="Exam recall">
          <BilingualHeader
            icon={ListOrdered}
            tone="text-secondary"
            en="Exam recall"
            ar="تكتيكات وأسئلة امتحانية"
            action={
              hasRecall ? (
                <button type="button" className="ar-link font-arabic" lang="ar" dir="rtl" onClick={() => setAllTips((v) => !v)}>
                  {allTips ? "إخفاء الأجوبة" : "كشف الكل"}
                </button>
              ) : null
            }
          />
          <ul className="ar-rows mt-2" lang="ar" dir="rtl">
            {examTips.map((x, i) => (
              <Tip key={i} text={x} reveal={allTips} />
            ))}
          </ul>
        </section>
      )}

      {review.length > 0 && (
        <aside className="ar-review" lang="ar" dir="rtl">
          <p className="ar-review-h">
            <TriangleAlert size={14} aria-hidden="true" /> للمراجعة: ملاحظة حول المصدر
          </p>
          <ul className="ar-list mt-1">
            {review.map((x, j) => (
              <li key={j}>
                <ArText text={x} />
              </li>
            ))}
          </ul>
        </aside>
      )}
    </div>
  );
}

/**
 * Integrated bilingual summary / high-yield key points for the end of every lecture and Survival Mode.
 */
export function BilingualKeyPoints({ keyPoints = [], metaKeyPoints = [], bilingual = true }) {
  if (!keyPoints.length) return null;
  if (!bilingual || !metaKeyPoints?.length) {
    return (
      <ol className="measure mt-5 divide-y divide-base-content/8 border-y border-base-content/8" dir="ltr">
        {keyPoints.map((k, i) => (
          <li key={i} className="grid grid-cols-[2rem_1fr] py-2.5">
            <span className="pt-0.5 text-[0.85rem] font-semibold text-faint tabular-nums">{i + 1}</span>
            <span>
              <Inline text={k} />
            </span>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ol className="bi-kp-list measure mt-6" role="list">
      {keyPoints.map((k, i) => {
        const m = metaKeyPoints[i];
        return (
          <li key={i} className="bi-kp-item">
            <div className="bi-kp-head" dir="ltr">
              <span className="bi-kp-num tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="bi-kp-concept">{m?.concept || `Key point ${i + 1}`}</h3>
            </div>
            <p className="bi-kp-en" dir="ltr" lang="en">
              <Inline text={k} />
            </p>
            {m?.ar && (
              <p className="bi-kp-ar" dir="rtl" lang="ar">
                <ArText text={m.ar} />
              </p>
            )}
            {m?.note && (
              <div className="bi-kp-note" dir="rtl" lang="ar">
                <span className="bi-kp-note-tag" dir="ltr">
                  <Clock size={12} aria-hidden="true" />
                  <span>Clinical note</span>
                  <span aria-hidden="true" className="opacity-45">|</span>
                  <span lang="ar" dir="rtl" className="font-arabic">ملاحظة سريرية</span>
                </span>
                <p className="mt-1">
                  <ArText text={m.note} />
                </p>
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

/* ---------- Legacy collapsible panel (kept for "English only · On tap" reading mode) ---------- */

function ExtraDrawer({ items }) {
  const [open, setOpen] = useState(false);
  const blocks = parseExtraItems(items);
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
          <div className="ar-unit-body pt-2.5">
            {blocks.map((b, j) => (
              <Para key={j} text={b.text} />
            ))}
          </div>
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

function panelSummary(entry, units) {
  const bits = [];
  const n = units.filter((u) => u.title).length;
  if (n > 1) bits.push(`${arNum(n)} محاور`);
  if (units.some((u) => u.blocks.some((b) => b.t === "ol" && b.items.length >= 3))) bits.push("خطوات تفاعلية");
  const tips = (entry.examTips || []).filter(splitTip).length;
  if (tips) bits.push(`${arNum(tips)} ${tips > 2 ? "أسئلة" : "سؤال"} للتذكّر`);
  if (entry.highYield?.length) bits.push("High-Yield");
  return bits;
}

export function ArabicPanel({ entry, id, open, onToggle }) {
  if (!entry) return null;
  const panel = `ar-${id}`;
  const units = parseArabicUnits(entry.body);
  const bits = panelSummary(entry, units);
  return (
    <div className={`ar-shell ${open ? "is-open" : ""}`}>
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
            <ArabicUnit key={i} unit={u} />
          ))}
          <BilingualSynthesis
            clinical={entry.clinical}
            highYield={entry.highYield}
            confusions={entry.confusions}
            examTips={entry.examTips}
            review={entry.review}
          />
          {entry.extra?.length > 0 && <ExtraDrawer items={entry.extra} />}
        </div>
      )}
    </div>
  );
}
