/*
 * Deterministic bilingual concept-alignment and paragraph-pacing engine.
 *
 * Keeps `src/data/lectures/*.js` 100% untouched (preserving Survival Mode `[sectionId, blockIndex]`
 * references, Figure/Table numbering, and saved student progress) while aligning each English
 * sub-concept block (`dir="ltr"`) directly with its corresponding Arabic explanation (`dir="rtl"`).
 */

import { blockContexts } from "../components/content/select.js";

/**
 * Break overly long Arabic prose paragraphs (> maxChars) at natural sentence boundaries
 * (`. ` or `؛ ` outside parentheses and `**bold**`) so explanations stay scannable and balanced.
 */
export function splitLongParagraph(text, maxChars = 310) {
  const s = String(text ?? "").trim();
  if (s.length <= maxChars) return s ? [s] : [];

  const sentences = [];
  let depth = 0;
  let bold = false;
  let cur = "";

  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === "*" && s[i + 1] === "*") {
      bold = !bold;
      cur += "**";
      i++;
      continue;
    }
    if (ch === "(" || ch === "«") depth++;
    else if (ch === ")" || ch === "»") depth = Math.max(0, depth - 1);

    cur += ch;

    if (depth === 0 && !bold && (ch === "." || ch === "؛" || ch === "؟") && /\s/.test(s[i + 1] || "")) {
      // Avoid splitting after single-letter abbreviations or decimal numbers like "1. "
      const trimmed = cur.trim();
      if (trimmed.length >= 45 && !/\b[A-Za-z]\.$/.test(trimmed)) {
        sentences.push(trimmed);
        cur = "";
        while (i + 1 < s.length && /\s/.test(s[i + 1])) i++;
      }
    }
  }
  if (cur.trim()) sentences.push(cur.trim());
  if (sentences.length <= 1) return [s];

  const out = [];
  let acc = "";
  for (const sent of sentences) {
    if (!acc) {
      acc = sent;
    } else if (acc.length + 1 + sent.length <= maxChars || acc.length < 130) {
      acc += " " + sent;
    } else {
      out.push(acc);
      acc = sent;
    }
  }
  if (acc) out.push(acc);
  return out;
}

/**
 * Parse an Arabic section `body` markdown string into semantic units (`## heading` + blocks),
 * automatically pacing overly long paragraphs.
 */
export function parseArabicUnits(body = "") {
  if (!body) return [];
  const rawUnits = [{ title: "", blocks: [] }];

  for (const raw of String(body).split("\n")) {
    const line = raw.trim();
    const unit = rawUnits[rawUnits.length - 1];
    const last = unit.blocks[unit.blocks.length - 1];
    if (!line) {
      if (last?.t === "p") last.done = true;
      continue;
    }
    if (line.startsWith("## ")) {
      rawUnits.push({ title: line.slice(3).trim(), blocks: [] });
    } else if (line.startsWith("- ")) {
      if (last?.t === "ul") last.items.push(line.slice(2).trim());
      else unit.blocks.push({ t: "ul", items: [line.slice(2).trim()] });
    } else if (/^\d+\.\s/.test(line)) {
      const item = line.replace(/^\d+\.\s/, "").trim();
      if (last?.t === "ol") last.items.push(item);
      else unit.blocks.push({ t: "ol", items: [item] });
    } else if (last?.t === "p" && !last.done) {
      last.text += " " + line;
    } else {
      unit.blocks.push({ t: "p", text: line });
    }
  }

  return rawUnits
    .filter((u) => u.title || u.blocks.length)
    .map((u) => ({
      title: u.title,
      blocks: u.blocks.flatMap((b) => {
        if (b.t !== "p") return [b];
        return splitLongParagraph(b.text).map((p) => ({ t: "p", text: p }));
      }),
    }));
}

/**
 * Parse `extra` array items (beyond-the-slides explanations) into paced Arabic blocks.
 */
export function parseExtraItems(items = []) {
  if (!items?.length) return [];
  const blocks = [];
  for (const raw of items) {
    const chunks = splitLongParagraph(raw, 330);
    for (const text of chunks) {
      blocks.push({ t: "p", text });
    }
  }
  return blocks;
}

/* ---------- Bilingual semantic topic dictionary for monotonic sub-concept pairing ---------- */

const TOPIC_RULES = [
  { en: /\bmechanism|\bmoa\b|how .* work/i, ar: /آلية|آليات|كيف (يعمل|تعمل|يحدث|تكسر)/ },
  { en: /\bdrugs and therapeutic|\bdrugs\b|\bagents\b|\bindividual agents|\bbrand names/i, ar: /^الأدوية|الأدوية الفردية|ما هي|الأمثلة/ },
  { en: /\btherapeutic uses|\bindications|\buses\b/i, ar: /الاستطباب|الاستعمال|لماذا نستخدم|دواعي/ },
  { en: /\bonset\b|\bduration\b/i, ar: /متى يبدأ|البداية|مدة التأثير/ },
  { en: /\bpharmacokinetics|\bpk\b|\badministration/i, ar: /الحرائك|\bPK\b|طرق الإعطاء/ },
  { en: /\bpharmacological effects|\bpleiotropic/i, ar: /التأثيرات الدوائية|التأثيرات المتعددة|pleiotropic/i },
  { en: /\badverse|\bside effects|\btoxicity|\bextrapyramidal/i, ar: /الآثار الجانبية|السمّ?ي|التسمّ?م|مشاكل الحركة/ },
  { en: /\brecognising overdose|\boverdose/i, ar: /الجرعة الزائدة|التسمّ?م/ },
  { en: /\btreatment strategies|\btreatment\b|\bmanagement|\bmedicines for/i, ar: /^العلاج|^علاج|تدبير|خيارات التصرف|^أدوية علاج/ },
  { en: /\bfactors affecting|\bselection/i, ar: /يحدد اختيار|اختيار الدواء/ },
  { en: /\bfirst-line/i, ar: /الخط الأول|first-line/i },
  { en: /\bhunter\b/i, ar: /Hunter/i },
  { en: /\bdopamine pathways/i, ar: /مسارات الدوبامين/ },
  { en: /\bfirst-generation/i, ar: /الجيل الأول/ },
  { en: /\bsecond-generation/i, ar: /الجيل الثاني/ },
  { en: /\badherence/i, ar: /الالتزام/ },
  { en: /\bcautions|\bcontraindications/i, ar: /الاحتياطات|موانع الاستعمال|مضادات الاستطباب/ },
  { en: /\bmaintenance/i, ar: /الوقائي|المستمر|maintenance/i },
  { en: /\breceptor profile/i, ar: /المستقبلات التي يعمل/ },
  { en: /\bsleep basics/i, ar: /أساسيات النوم/ },
  { en: /\bcompensated/i, ar: /المعاوَض/ },
  { en: /\btriggered activity/i, ar: /المُحرَّض|EAD/ },
  { en: /\bre-entry/i, ar: /إعادة الدخول|re-entry/i },
  { en: /\bpre-excited/i, ar: /pre-excited/i },
  { en: /\batrial fibrillation/i, ar: /\bAF\b|الرجفان الأذيني/ },
  { en: /\bdose calculation/i, ar: /حساب جرعة/ },
  { en: /\bpathways\b/i, ar: /^المسارات/ },
  { en: /\bnatural regulation/i, ar: /الطبيعية/ },
  { en: /\bkey points|\bkey notes/i, ar: /النقاط المهمة|ملاحظات مهمة|نقاط مهمة/ },
  { en: /\bhigh-yield associations/i, ar: /ارتباطات|كيف تحلّ الحالات/ },
  { en: /\bcommon mcq traps|\bmcq traps/i, ar: /فخاخ|أفخاخ/ },
  { en: /\bfive desired effects/i, ar: /التأثيرات الخمسة/, boost: 6 },
  { en: /\bdrug choice|\bby stage/i, ar: /اختيار الدواء|حسب المرحلة/, boost: 5 },
  { en: /\bclinical features/i, ar: /المظاهر السريرية|الأعراض والعلامات/, boost: 5 },
];

const STOP_WORDS = new Set([
  "the", "and", "for", "with", "from", "into", "that", "this", "how", "why", "what",
  "slide", "part", "type", "drug", "drugs", "agents", "effects", "uses", "action",
  "mechanism", "therapeutic", "adverse", "side", "first", "second", "line", "key",
  "points", "notes", "common", "clinical", "acute", "chronic", "general", "local",
  "anaesthesia", "anesthesia", "iron", "opioid", "dose", "antagonist", "antagonists",
  "inhibitor", "inhibitors", "blocker", "blockers", "agonist", "agonists",
]);

function extractLatinKeywords(s = "") {
  return (String(s).toLowerCase().match(/[a-z][a-z0-9-]{2,}/g) || []).filter((w) => !STOP_WORDS.has(w));
}

function slideNumber(s = "") {
  const m = String(s).match(/(?:slide|الشريحة)\s*(\d+)/i);
  return m ? m[1] : null;
}

function leadingNumber(s = "") {
  const m = String(s).trim().match(/^(\d+)\.\s/);
  return m ? m[1] : null;
}

/**
 * Score how strongly English heading `enTitle` matches Arabic unit heading `arTitle`.
 */
export function headingMatchScore(enTitle, arTitle) {
  if (!enTitle || !arTitle) return 0;
  let score = 0;

  const sEn = slideNumber(enTitle);
  const sAr = slideNumber(arTitle);
  if (sEn && sAr && sEn === sAr) score += 6;

  const nEn = leadingNumber(enTitle);
  const nAr = leadingNumber(arTitle);
  if (nEn && nAr && nEn === nAr) score += 5;

  const kwEn = extractLatinKeywords(enTitle);
  const arLower = arTitle.toLowerCase();
  for (const w of kwEn) {
    if (arLower.includes(w)) {
      score += arLower.trim() === w || arLower.startsWith(w) ? 7 : 4;
    }
  }
  if (/aldosterone/i.test(enTitle) && /الألدوستيرون/.test(arTitle)) score += 4;
  if (/antihistamines/i.test(enTitle) && /الهستامين/.test(arTitle)) score += 5;
  if (/sedating antidepressants/i.test(enTitle) && /مضادات الاكتئاب/.test(arTitle)) score += 5;
  if (/omega-3/i.test(enTitle) && /omega-3/i.test(arLower)) score += 6;
  if (/tranexamic/i.test(enTitle) && /tranexamic/i.test(arLower)) score += 6;

  for (const rule of TOPIC_RULES) {
    if (rule.en.test(enTitle) && rule.ar.test(arTitle)) {
      score += rule.boost || 4;
    }
  }

  if (!/mechanism|moa/i.test(enTitle) && /^الآلية/.test(arTitle.trim())) {
    score -= 4;
  }
  if (/^adverse|^side effect/i.test(enTitle.trim()) && !/الآثار|السمّ?ي|التسمّ?م|مشاكل/.test(arTitle)) {
    score -= 4;
  }

  return Math.max(0, score);
}

/**
 * Monotonically partition `arUnits` across `enGroups` (`[{ heading, items }]`).
 * Guarantees every Arabic unit is emitted exactly once and in its original order.
 */
export function alignUnitsToGroups(enGroups, arUnits, explicitAnchors) {
  const M = enGroups.length;
  const N = arUnits.length;
  if (M === 0) return [];
  if (N === 0) return enGroups.map((g) => ({ ...g, arUnits: [] }));
  if (M === 1) return [{ ...enGroups[0], arUnits }];

  if (Array.isArray(explicitAnchors) && explicitAnchors.length === M) {
    return enGroups.map((g, k) => {
      const start = Math.max(0, Math.min(N, explicitAnchors[k]));
      const end = k + 1 < M ? Math.max(start, Math.min(N, explicitAnchors[k + 1])) : N;
      return { ...g, arUnits: arUnits.slice(start, end) };
    });
  }

  if (N === 1) {
    let bestK = 0;
    let bestS = 0;
    for (let k = 0; k < M; k++) {
      const s = headingMatchScore(enGroups[k].heading || "", arUnits[0].title);
      if (s >= 3 && s > bestS) {
        bestS = s;
        bestK = k;
      }
    }
    return enGroups.map((g, k) => ({ ...g, arUnits: k === bestK ? arUnits : [] }));
  }

  if (
    M === 3 &&
    N === 2 &&
    !enGroups[0].heading &&
    /الحالات/.test(arUnits[0].title || "") &&
    /associations/i.test(enGroups[1].heading || "") &&
    /traps/i.test(enGroups[2].heading || "")
  ) {
    return [
      { ...enGroups[0], arUnits: [arUnits[0]] },
      { ...enGroups[1], arUnits: [] },
      { ...enGroups[2], arUnits: [arUnits[1]] },
    ];
  }

  const starts = new Array(M).fill(null);
  starts[0] = 0;

  const g1ClaimsZero =
    !enGroups[0].heading &&
    enGroups[1]?.heading &&
    arUnits[0]?.title &&
    headingMatchScore(enGroups[1].heading, arUnits[0].title) >= 3;

  let minUnit = g1ClaimsZero ? 0 : 1;

  for (let k = 1; k < M; k++) {
    const enH = enGroups[k].heading || "";
    const maxUnit = N - 1;
    let bestIdx = -1;
    let bestScore = 0;
    for (let j = minUnit; j <= maxUnit; j++) {
      const s = headingMatchScore(enH, arUnits[j].title);
      if (s >= 3 && s > bestScore) {
        bestScore = s;
        bestIdx = j;
      }
    }
    if (bestIdx >= minUnit) {
      starts[k] = bestIdx;
      minUnit = bestIdx + 1;
    }
  }

  if (!g1ClaimsZero && M === N && starts.every((v, idx) => v === null || v === idx)) {
    for (let k = 0; k < M; k++) starts[k] = k;
  } else {
    for (let k = M - 1; k >= 1; k--) {
      if (starts[k] === null) {
        starts[k] = k + 1 < M ? starts[k + 1] : N;
      } else if (k + 1 < M && starts[k] > starts[k + 1]) {
        starts[k] = starts[k + 1];
      }
    }
  }

  return enGroups.map((g, k) => {
    const s = starts[k];
    const e = k + 1 < M ? starts[k + 1] : N;
    return { ...g, arUnits: arUnits.slice(s, e) };
  });
}

/**
 * Build the complete integrated bilingual representation for a lecture section.
 */
export function buildBilingualSection(section, arabicEntry) {
  const ctxs = blockContexts(section.blocks, section);
  const indexed = section.blocks.map((block, index) => ({ block, index, ctx: ctxs[index] }));

  // Separate top-level runs into Core blocks vs Extra ("Beyond the slides") runs, preserving exact sequence.
  const runs = [];
  for (let i = 0; i < indexed.length; i++) {
    const item = indexed[i];
    const isExtra = item.block.src === "extra" && !section.extra;
    const last = runs[runs.length - 1];
    if (last && last.isExtra === isExtra) {
      last.items.push(item);
    } else {
      runs.push({ isExtra, items: [item] });
    }
  }

  // Split core items into sub-concept groups at `{ type: "h" }` headings AND across extra-run boundaries
  // so block order is strictly preserved even if an extra block sits between two core blocks.
  const coreGroups = [];
  let runId = 0;
  for (const run of runs) {
    const rId = runId++;
    if (run.isExtra) continue;
    let curGroup = null;
    for (const it of run.items) {
      if (it.block.type === "h") {
        if (curGroup && (curGroup.headingItem || curGroup.items.length)) {
          coreGroups.push(curGroup);
        }
        curGroup = { runId: rId, heading: it.block.text, headingItem: it, items: [] };
      } else {
        if (!curGroup) curGroup = { runId: rId, heading: "", headingItem: null, items: [] };
        curGroup.items.push(it);
      }
    }
    if (curGroup && (curGroup.headingItem || curGroup.items.length)) {
      coreGroups.push(curGroup);
    }
  }

  const arUnits = arabicEntry ? parseArabicUnits(arabicEntry.body) : [];
  const alignedCore = alignUnitsToGroups(coreGroups, arUnits, arabicEntry?.anchors);

  const extraBlocksAr = arabicEntry ? parseExtraItems(arabicEntry.extra) : [];
  const lastExtraRunIdx = runs.reduce((acc, r, idx) => (r.isExtra ? idx : acc), -1);
  let coreCursor = 0;
  let extraEmitted = false;
  const segments = [];

  for (let rIdx = 0; rIdx < runs.length; rIdx++) {
    const run = runs[rIdx];
    if (!run.isExtra) {
      while (coreCursor < alignedCore.length && alignedCore[coreCursor].runId === rIdx) {
        segments.push({ kind: "concept", ...alignedCore[coreCursor++] });
      }
    } else {
      const isLastExtra = rIdx === lastExtraRunIdx;
      segments.push({
        kind: "extra",
        items: run.items,
        arExtraBlocks: isLastExtra ? extraBlocksAr : [],
      });
      if (isLastExtra && extraBlocksAr.length) extraEmitted = true;
    }
  }

  while (coreCursor < alignedCore.length) {
    segments.push({ kind: "concept", ...alignedCore[coreCursor++] });
  }

  // If the section had no `src: "extra"` English blocks (or the whole section is `section.extra === true`),
  // still emit `extraBlocksAr` so zero educational content is omitted.
  const standaloneExtraAr = !extraEmitted && extraBlocksAr.length > 0 ? extraBlocksAr : [];

  return {
    titleAr: arabicEntry?.titleAr || "",
    segments,
    standaloneExtraAr,
    clinical: arabicEntry?.clinical || [],
    highYield: arabicEntry?.highYield || [],
    confusions: arabicEntry?.confusions || [],
    examTips: arabicEntry?.examTips || [],
    review: arabicEntry?.review || [],
  };
}
