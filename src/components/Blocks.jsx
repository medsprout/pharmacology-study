import { createContext, useContext, useState } from "react";
import { BookPlus, ChevronDown } from "lucide-react";
import { Inline } from "./ui.jsx";
import Diagram from "./diagrams/index.jsx";
import { blockContexts, chooseLayout } from "./content/select.js";
import { Alert, Aside, Definition, FindingsParagraph, Formula, Heading, Hint, KeyPoint, Lead, Prose, RunIn } from "./content/Text.jsx";
import { ChipsBlock, ListBlock } from "./content/Lists.jsx";
import { TableBlock } from "./content/Tables.jsx";
import { Cascade, Chain, Layers, Protocol, Split } from "./content/Structures.jsx";
import { Bars, Case, FigureLabel } from "./content/Figures.jsx";

/** Map of block → "Figure 2" / "Table 4" for the lecture being read. */
export const Numbering = createContext(null);

/** Collapsible supplementary material: a ruled disclosure, not a card. */
function Expand({ b, ctx }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-y border-base-content/12">
      <button type="button" className="flex w-full items-center justify-between gap-3 py-3 text-left font-semibold" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <Inline text={b.title} />
        <span className="flex shrink-0 items-center gap-1 text-[0.85rem] font-normal text-muted">
          {open ? "Hide" : "Show"}
          <ChevronDown size={16} className="transition-transform duration-300" style={{ transform: open ? "rotate(180deg)" : "none" }} aria-hidden="true" />
        </span>
      </button>
      <div className="grid transition-[grid-template-rows] duration-400 ease-[var(--ease-spring)]" style={{ gridTemplateRows: open ? "1fr" : "0fr" }}>
        <div className="overflow-hidden" inert={!open}>
          <div className="pb-4">
            <Blocks blocks={b.blocks} section={ctx.section} heading={b.title} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Callout({ b, layout }) {
  switch (layout.name) {
    case "definition":
      return <Definition b={b} />;
    case "alert":
    case "caution":
      return <Alert b={b} kind={layout.name} />;
    case "keypoint":
      return <KeyPoint b={b} />;
    case "hint":
      return <Hint b={b} />;
    default:
      return <Aside b={b} />;
  }
}

export function Block({ b, layout, ctx }) {
  const label = useContext(Numbering)?.get(b);
  switch (b.type) {
    case "p":
      if (layout.name === "lead") return <Lead b={b} />;
      if (layout.name === "runin") return <RunIn b={b} />;
      if (layout.name === "findings") return <FindingsParagraph b={b} />;
      return <Prose b={b} />;
    case "h":
      return <Heading b={b} />;
    case "list":
      return <ListBlock b={b} layout={layout} />;
    case "chips":
      return <ChipsBlock b={b} layout={layout} />;
    case "formula":
      return <Formula b={b} />;
    case "table":
      return <TableBlock b={b} layout={layout} label={label} />;
    case "callout":
      return <Callout b={b} layout={layout} />;
    case "compare":
      return layout.name === "layers" ? <Layers b={b} /> : <Split b={b} />;
    case "flow":
      if (layout.name === "cascade") return <Cascade b={b} />;
      if (layout.name === "protocol") return <Protocol steps={b.steps} title={b.title} />;
      return <Chain b={b} />;
    case "expand":
      return <Expand b={b} ctx={ctx} />;
    case "case":
      return <Case b={b} />;
    case "bars":
      return <Bars b={b} label={label} />;
    case "diagram":
      return (
        <FigureLabel.Provider value={label}>
          <Diagram name={b.name} />
        </FigureLabel.Provider>
      );
    default:
      return null;
  }
}

/** Vertical rhythm: more air before a heading, less after one or after a lead-in ending in a colon. */
function gapBefore(b, prev) {
  if (!prev) return "";
  if (b.type === "h") return "mt-9";
  if (prev.type === "h") return "mt-2.5";
  if (prev.type === "p" && /:\s*$/.test(prev.text)) return "mt-2";
  const structural = (x) => ["table", "flow", "compare", "diagram", "bars", "case", "expand"].includes(x.type);
  return structural(b) || structural(prev) ? "mt-7" : "mt-4";
}

/** Material added beyond the lecture slides: one quiet rule and label per run of blocks. */
export function ExtraMark({ children }) {
  return (
    <div className="extra-run">
      <p className="extra-label">
        <BookPlus size={12} aria-hidden="true" /> Beyond the slides
      </p>
      {children}
    </div>
  );
}

export default function Blocks({ blocks, section, heading }) {
  const ctxs = blockContexts(blocks, section, heading);
  const one = (b, i, first) => {
    const layout = chooseLayout(b, ctxs[i]);
    return (
      <div key={i} data-layout={layout.key + (layout.variant ? `:${layout.variant}` : "")} className={`${layout.width === "text" ? "measure" : ""} ${first ? "" : gapBefore(b, blocks[i - 1])}`}>
        <Block b={b} layout={layout} ctx={ctxs[i]} />
      </div>
    );
  };
  // Consecutive blocks marked src: "extra" share one "Beyond the slides" marker.
  const out = [];
  for (let i = 0; i < blocks.length; i++) {
    if (blocks[i].src !== "extra" || section?.extra) {
      out.push(one(blocks[i], i));
      continue;
    }
    const start = i;
    const run = [];
    while (i < blocks.length && blocks[i].src === "extra") {
      run.push(one(blocks[i], i, i === start));
      i++;
    }
    i--;
    out.push(
      <div key={`x${start}`} className={gapBefore(blocks[start], blocks[start - 1]) || ""}>
        <ExtraMark>{run}</ExtraMark>
      </div>,
    );
  }
  return out;
}
