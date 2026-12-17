/*
 * Pure ESM bidirectional medical text tokenizer for mixed Arabic (RTL) and English (LTR) prose.
 */

export const ARABIC_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/;

const LETTER_CH = "A-Za-z\\u0370-\\u03FFµ";
const SUB_SUP_CH = "\\u00B9\\u00B2\\u00B3\\u2070-\\u209F";
const TOKEN_CORE = `${LETTER_CH}0-9_${SUB_SUP_CH}°′″%`;

const LTR_OP = "<>≤≥≫≪=≈~±×÷→↑↓";
const LTR_PUNCT = "+\\-–−/.,:&'’·";

export const hasArabicChars = (s) => ARABIC_RE.test(String(s ?? ""));

/**
 * Scan `input` (plain text without `**` markdown markers) and emit an array of tokens:
 *   - `{ dir: "rtl", text }` for Arabic prose, spaces, and RTL punctuation (`،`, `؛`, `؟`, `←`)
 *   - `{ dir: "ltr", kind: "term" | "paren" | "num", text }` for isolated LTR segments
 */
export function tokenizeBidi(input) {
  const str = String(input ?? "");
  if (!str) return [];

  const raw = [];
  let i = 0;
  const n = str.length;

  const pushRtl = (s) => {
    if (!s) return;
    const prev = raw[raw.length - 1];
    if (prev && prev.dir === "rtl") prev.text += s;
    else raw.push({ dir: "rtl", text: s });
  };

  // Match balanced parenthetical starting at `pos` (`str[pos] === "("`).
  // Returns end index (exclusive) if balanced, contains ZERO Arabic characters/punctuation, and >=1 letter/digit.
  const matchPureLtrParen = (pos) => {
    let depth = 0;
    let hasCore = false;
    for (let j = pos; j < n; j++) {
      const ch = str[j];
      if (ARABIC_RE.test(ch) || ch === "،" || ch === "؛" || ch === "؟" || ch === "←") return -1;
      if (ch === "(") depth++;
      else if (ch === ")") {
        depth--;
        if (depth === 0) return hasCore ? j + 1 : -1;
      } else if (/[A-Za-z0-9\u0370-\u03FFµ]/.test(ch)) {
        hasCore = true;
      }
    }
    return -1;
  };

  const bodyCharRe = new RegExp(`^[${TOKEN_CORE}${LTR_PUNCT}${LTR_OP}]`);
  const endCharRe = new RegExp(`[${TOKEN_CORE})]`);

  const matchLtrAtom = (pos) => {
    if (pos >= n) return -1;
    let j = pos;

    if (str[j] === "(") {
      return matchPureLtrParen(j);
    }

    // Optional unary / inequality / clinical arrow prefix before a number or Latin/Greek letter:
    // `-70 mV`, `+30 mV`, `≥ 2 weeks`, `> 40 °C`, `< 30 mL/min`, `~25%`, `↑APD`, `↓SVR`, `↑ Ca²⁺`
    const prefixMatch = str.slice(j).match(/^([+\-−±~≈<>≤≥↑↓])\s*(?=[A-Za-z0-9\u0370-\u03FFµ])/);
    if (prefixMatch) {
      j += prefixMatch[0].length;
    }

    if (
      j >= n ||
      (!/[A-Za-z0-9\u0370-\u03FFµ]/.test(str[j]) && !(str[j] === "°" && /[CFKcfk]/.test(str[j + 1] || "")))
    ) {
      return -1;
    }

    while (j < n) {
      const ch = str[j];
      if (ch === "(") {
        const pEnd = matchPureLtrParen(j);
        if (pEnd > j) {
          j = pEnd;
          continue;
        }
        break;
      }
      if (ch === ")") break;
      if (bodyCharRe.test(ch)) {
        j++;
        continue;
      }
      break;
    }

    while (j > pos && !endCharRe.test(str[j - 1])) {
      j--;
    }

    if (j <= pos || !/[A-Za-z0-9\u0370-\u03FFµ]/.test(str.slice(pos, j))) return -1;
    return j;
  };

  while (i < n) {
    if (str[i] === "(") {
      const pEnd = matchPureLtrParen(i);
      if (pEnd > i) {
        const slice = str.slice(i, pEnd);
        const hasLetter = /[A-Za-z\u0370-\u03FFµ]/.test(slice);
        raw.push({ dir: "ltr", kind: hasLetter ? "paren" : "num", text: slice });
        i = pEnd;
        continue;
      }
    }

    const firstEnd = matchLtrAtom(i);
    if (firstEnd > i) {
      let end = firstEnd;
      while (end < n) {
        const rest = str.slice(end);
        // Bridge across whitespace and/or scientific LTR operators (`<`, `>`, `≤`, `≥`, `≫`, `=`, `≈`, `→`, `&`, `/`, `,`, `+`, `-`, `–`, `vs`)
        const bridge = rest.match(/^(\s*(?:[<>≤≥≫≪=≈~±×÷→&/,+\-–−]|\bvs\.?\b)?\s+)/);
        if (!bridge) break;
        const nextPos = end + bridge[0].length;
        const nextEnd = matchLtrAtom(nextPos);
        if (nextEnd > nextPos) {
          const leftSlice = str.slice(i, end);
          const rightSlice = str.slice(nextPos, nextEnd);
          const leftHasLetter = /[A-Za-z\u0370-\u03FFµ]/.test(leftSlice);
          const rightHasLetter = /[A-Za-z\u0370-\u03FFµ]/.test(rightSlice);
          const hasOperatorBridge = /[<>≤≥≫≪=≈~±×÷→&/,+\-–−]|vs/i.test(bridge[0]);
          if (
            leftHasLetter ||
            rightHasLetter ||
            hasOperatorBridge ||
            rightSlice.startsWith("(")
          ) {
            end = nextEnd;
            continue;
          }
        }
        break;
      }

      const text = str.slice(i, end);
      const hasLetter = /[A-Za-z\u0370-\u03FFµ]/.test(text);
      raw.push({ dir: "ltr", kind: hasLetter ? "term" : "num", text });
      i = end;
      continue;
    }

    pushRtl(str[i]);
    i++;
  }

  return raw;
}
