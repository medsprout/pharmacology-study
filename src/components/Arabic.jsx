import { useEffect, useState } from "react";
import { AlertTriangle, ChevronDown, Info } from "lucide-react";
import { loadArabic } from "../data/arabic/index.js";

/* Latin-script runs inside Arabic text: drug names, terms, abbreviations, doses.
   Each run is isolated left-to-right so punctuation and parentheses stay put. */
// A run may start with a number that belongs to it ("5 mg", "40 °C", "5-HT") and must start
// with a Latin or Greek letter; it continues over letters, digits, sub/superscripts and the
// punctuation found inside terms, and never ends on a space, comma or full stop.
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

function Runs({ text }) {
  return splitRuns(text).map((p, i) =>
      i % 2 ? (
        <bdi key={i} dir="ltr" className="ar-term">
          {p}
        </bdi>
      ) : (
        p
      ),
    );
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

/* body markup -> paragraphs, subheadings, bullet and numbered lists */
function parse(body = "") {
  const out = [];
  for (const raw of body.split("\n")) {
    const line = raw.trim();
    const last = out[out.length - 1];
    if (!line) {
      if (last?.t === "p") last.done = true;
      continue;
    }
    if (line.startsWith("## ")) out.push({ t: "h", text: line.slice(3) });
    else if (line.startsWith("- ")) last?.t === "ul" ? last.items.push(line.slice(2)) : out.push({ t: "ul", items: [line.slice(2)] });
    else if (/^\d+\.\s/.test(line)) {
      const item = line.replace(/^\d+\.\s/, "");
      last?.t === "ol" ? last.items.push(item) : out.push({ t: "ol", items: [item] });
    } else if (last?.t === "p" && !last.done) last.text += " " + line;
    else out.push({ t: "p", text: line });
  }
  return out;
}

function Body({ body }) {
  return parse(body).map((b, i) => {
    if (b.t === "h")
      return (
        <h4 key={i} className="ar-h">
          <ArText text={b.text} />
        </h4>
      );
    if (b.t === "ul")
      return (
        <ul key={i} className="ar-list">
          {b.items.map((x, j) => (
            <li key={j}>
              <ArText text={x} />
            </li>
          ))}
        </ul>
      );
    if (b.t === "ol")
      return (
        <ol key={i} className="ar-steps">
          {b.items.map((x, j) => (
            <li key={j}>
              <ArText text={x} />
            </li>
          ))}
        </ol>
      );
    return (
      <p key={i}>
        <ArText text={b.text} />
      </p>
    );
  });
}

const NOTES = [
  { key: "highYield", label: "High-Yield", sub: "للحفظ", tone: "text-primary" },
  { key: "examTips", label: "Exam Tips", sub: "لأسئلة MCQ", tone: "text-secondary" },
  { key: "confusions", label: "Common Confusions", sub: "فروقات مهمة", tone: "text-warning" },
  { key: "clinical", label: "Clinical Connection", sub: "الربط السريري", tone: "text-success" },
];

function Notes({ entry }) {
  const present = NOTES.filter((n) => entry[n.key]?.length);
  if (!present.length) return null;
  return (
    <div className="ar-notes">
      {present.map((n) => (
        <section key={n.key} aria-label={n.label}>
          <h5 className="ar-note-h">
            <span dir="ltr" className={n.tone}>
              {n.label}
            </span>
            <span className="text-faint"> · {n.sub}</span>
          </h5>
          <ul className="ar-list">
            {entry[n.key].map((x, j) => (
              <li key={j}>
                <ArText text={x} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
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

/* One disclosure per section. The English notes above are never touched. */
export function ArabicPanel({ entry, id, open, onToggle }) {
  if (!entry) return null;
  const panel = `ar-${id}`;
  return (
    <div className="measure mt-8">
      <button type="button" className="ar-toggle" aria-expanded={open} aria-controls={panel} onClick={onToggle} lang="ar" dir="rtl">
        <span className="ar-toggle-mark" aria-hidden="true">
          ع
        </span>
        الشرح بالعربي
        <ChevronDown size={15} className={`ms-auto transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {open && (
        <div id={panel} className="ar" lang="ar" dir="rtl">
          <Body body={entry.body} />
          <Notes entry={entry} />
          {entry.extra?.length > 0 && (
            <aside className="ar-extra">
              <p className="ar-note-h">
                <Info size={13} aria-hidden="true" /> توضيح إضافي من خارج المحاضرة
              </p>
              <ul className="ar-list">
                {entry.extra.map((x, j) => (
                  <li key={j}>
                    <ArText text={x} />
                  </li>
                ))}
              </ul>
            </aside>
          )}
          {entry.review?.length > 0 && (
            <aside className="ar-review">
              <p className="ar-note-h">
                <AlertTriangle size={13} aria-hidden="true" /> للمراجعة: نقطة غير واضحة في المصدر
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
