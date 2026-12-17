import { useMemo } from "react";
import { BookPlus, Clock, Images } from "lucide-react";
import Blocks, { Block, ExtraMark } from "./Blocks.jsx";
import { chooseLayout } from "./content/select.js";
import { ArabicExtraExplain, ArabicPanel, ArabicUnit, ArText, BilingualSynthesis } from "./Arabic.jsx";
import { buildBilingualSection } from "../lib/bilingual.js";
import QuickRecall from "./QuickRecall.jsx";

function gapBefore(b, prev) {
  if (!prev) return "";
  if (b.type === "h") return "mt-8";
  if (prev.type === "h") return "mt-2.5";
  if (prev.type === "p" && /:\s*$/.test(prev.text)) return "mt-2";
  const structural = (x) => ["table", "flow", "compare", "diagram", "bars", "case", "expand"].includes(x.type);
  return structural(b) || structural(prev) ? "mt-6" : "mt-3.5";
}

function EnglishItems({ items, sectionBlocks, firstInGroup = true }) {
  return items.map((it, k) => {
    const layout = chooseLayout(it.block, it.ctx);
    const prev = k === 0 && firstInGroup ? null : sectionBlocks[it.index - 1];
    return (
      <div
        key={it.index}
        dir="ltr"
        lang="en"
        data-layout={layout.key + (layout.variant ? `:${layout.variant}` : "")}
        className={`${layout.width === "text" ? "measure" : ""} ${prev ? gapBefore(it.block, prev) : ""}`}
      >
        <Block b={it.block} layout={layout} ctx={it.ctx} />
      </div>
    );
  });
}

/**
 * Reusable integrated bilingual lecture section component.
 *
 * In `bilingual` mode (default):
 *   1. Displays bilingual Medical Concept header (`dir="ltr"` English title + `dir="rtl"` Arabic title).
 *   2. Pairs each English sub-concept block (`dir="ltr"`) immediately with its corresponding
 *      Arabic explanation (`dir="rtl"`), avoiding detached bottom drawers or over-nested cards.
 *   3. Pairs `Beyond the slides` English reference material directly with its Arabic explanation.
 *   4. Concludes with visually distinct `Clinical importance | الأهمية السريرية` and
 *      `High-yield points | نقاط امتحانية` synthesis blocks.
 *
 * In `english` mode:
 *   Preserves the English-first view with an on-tap Arabic disclosure panel.
 */
export default function BilingualSection({
  section,
  sectionIndex,
  totalSections,
  readMinutes,
  hasSlides,
  onSlide,
  arabicEntry,
  titleAr,
  bilingual,
  arOpen,
  onToggleAr,
  recallCards,
  sectionRef,
}) {
  const built = useMemo(() => buildBilingualSection(section, arabicEntry), [section, arabicEntry]);
  const effectiveTitleAr = titleAr || built.titleAr;

  return (
    <section
      id={section.id}
      data-section={section.id}
      ref={sectionRef}
      className={`lsec scroll-mt-24 ${sectionIndex ? "mt-20" : ""}`}
      aria-labelledby={`h-${section.id}`}
    >
      <header className="lsec-h measure mb-7">
        <div className="flex items-center justify-between gap-3" dir="ltr">
          <p className="kicker flex flex-wrap items-center gap-x-1.5 gap-y-1 tabular-nums">
            <span className="lsec-n whitespace-nowrap">Section {sectionIndex + 1}</span>
            <span className="whitespace-nowrap">of {totalSections}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Clock size={11} aria-hidden="true" />
              {readMinutes} min
            </span>
            {section.extra && (
              <span className="extra-chip whitespace-nowrap normal-case tracking-normal">
                <BookPlus size={11} aria-hidden="true" /> Beyond the slides
              </span>
            )}
          </p>
          {hasSlides && section.slide && (
            <button
              type="button"
              onClick={() => onSlide(section.slide)}
              className="inline-flex min-h-6 items-center gap-1 text-[0.78rem] text-muted transition-colors hover:text-primary"
            >
              <Images size={13} aria-hidden="true" /> Slide {section.slide}
            </button>
          )}
        </div>

        <h2
          id={`h-${section.id}`}
          dir="ltr"
          lang="en"
          className="mt-1.5 font-serif text-[1.55rem] leading-[1.22] font-semibold tracking-[-0.015em] sm:text-[1.85rem]"
        >
          {section.title}
        </h2>

        {bilingual && effectiveTitleAr && (
          <p className="bi-sec-ar" dir="rtl" lang="ar">
            <ArText text={effectiveTitleAr} />
          </p>
        )}
      </header>

      {bilingual && arabicEntry ? (
        <div className="bi-stream">
          {built.segments.map((seg, idx) => {
            if (seg.kind === "extra") {
              return (
                <div key={`ex-${idx}`} className={idx > 0 ? "mt-9" : ""}>
                  <ExtraMark>
                    <EnglishItems items={seg.items} sectionBlocks={section.blocks} firstInGroup />
                    <ArabicExtraExplain blocks={seg.arExtraBlocks} />
                  </ExtraMark>
                </div>
              );
            }

            return (
              <div key={`c-${idx}`} className={`bi-concept ${idx > 0 ? "mt-9" : ""}`}>
                {seg.headingItem && (
                  <div dir="ltr" lang="en" className="measure mb-2.5">
                    <Block
                      b={seg.headingItem.block}
                      layout={chooseLayout(seg.headingItem.block, seg.headingItem.ctx)}
                      ctx={seg.headingItem.ctx}
                    />
                  </div>
                )}

                {seg.items.length > 0 && (
                  <div className="bi-en-group">
                    <EnglishItems
                      items={seg.items}
                      sectionBlocks={section.blocks}
                      firstInGroup={!seg.headingItem}
                    />
                  </div>
                )}

                {seg.arUnits.length > 0 && (
                  <div className="bi-ar-explain measure mt-4" lang="ar" dir="rtl">
                    {seg.arUnits.map((u, uIdx) => (
                      <ArabicUnit key={uIdx} unit={u} />
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {built.standaloneExtraAr.length > 0 && <ArabicExtraExplain blocks={built.standaloneExtraAr} />}

          <BilingualSynthesis
            clinical={built.clinical}
            highYield={built.highYield}
            confusions={built.confusions}
            examTips={built.examTips}
            review={built.review}
          />
        </div>
      ) : (
        <>
          <Blocks blocks={section.blocks} section={section} />
          <ArabicPanel entry={arabicEntry} id={section.id} open={arOpen} onToggle={onToggleAr} />
        </>
      )}

      <QuickRecall cards={recallCards} />
    </section>
  );
}
