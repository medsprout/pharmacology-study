import { hasArabicChars, tokenizeBidi } from "./bidi-tokens.js";

export { hasArabicChars, tokenizeBidi };

function BidiRuns({ text }) {
  const tokens = tokenizeBidi(text);
  return tokens.map((tok, i) => {
    if (tok.dir === "rtl") return tok.text;
    const cls =
      tok.kind === "paren"
        ? "ar-term is-paren"
        : tok.kind === "num"
          ? "ar-num"
          : "ar-term";
    return (
      <bdi key={i} dir="ltr" className={cls}>
        {tok.text}
      </bdi>
    );
  });
}

/**
 * Renders Arabic medical prose with `**bold**` support and automatic `<bdi dir="ltr">`
 * isolation for English medical terminology, receptor names, drug names, doses,
 * parenthetical glosses, and mathematical/clinical inequalities.
 */
export function ArText({ text }) {
  if (text == null || text === "") return null;
  const str = String(text);
  if (!hasArabicChars(str)) {
    return str
      .split(/(\*\*[^*]+\*\*)/g)
      .filter(Boolean)
      .map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i}>
            <bdi dir="ltr" className="ar-term">
              {part.slice(2, -2)}
            </bdi>
          </strong>
        ) : (
          <bdi key={i} dir="ltr" className="ar-term">
            {part}
          </bdi>
        ),
      );
  }

  return str
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((part, i) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <strong key={i}>
          <BidiRuns text={part.slice(2, -2)} />
        </strong>
      ) : (
        <BidiRuns key={i} text={part} />
      ),
    );
}
