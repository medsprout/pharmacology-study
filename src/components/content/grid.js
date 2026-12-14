/*
 * Hairline rules between the cells of a wrapping grid (never on its outer
 * edge), plus matching padding, for each breakpoint's column count.
 * Class names are spelled out so Tailwind can find them.
 */
const BP = {
  base: { l: "border-l", l0: "border-l-0", t: "border-t", t0: "border-t-0", pl: "pl-5", pl0: "pl-0", pr: "pr-5", pr0: "pr-0" },
  sm: { l: "sm:border-l", l0: "sm:border-l-0", t: "sm:border-t", t0: "sm:border-t-0", pl: "sm:pl-5", pl0: "sm:pl-0", pr: "sm:pr-5", pr0: "sm:pr-0" },
  md: { l: "md:border-l", l0: "md:border-l-0", t: "md:border-t", t0: "md:border-t-0", pl: "md:pl-5", pl0: "md:pl-0", pr: "md:pr-5", pr0: "md:pr-0" },
  lg: { l: "lg:border-l", l0: "lg:border-l-0", t: "lg:border-t", t0: "lg:border-t-0", pl: "lg:pl-5", pl0: "lg:pl-0", pr: "lg:pr-5", pr0: "lg:pr-0" },
  xl: { l: "xl:border-l", l0: "xl:border-l-0", t: "xl:border-t", t0: "xl:border-t-0", pl: "xl:pl-5", pl0: "xl:pl-0", pr: "xl:pr-5", pr0: "xl:pr-0" },
};

/** cols: column count per breakpoint, e.g. { base: 1, sm: 2, xl: 4 } */
export function gridRules(i, cols) {
  return Object.entries(cols)
    .map(([bp, n]) => {
      const c = BP[bp];
      const col = i % n;
      return [col ? c.l : c.l0, i >= n ? c.t : c.t0, col ? c.pl : c.pl0, col === n - 1 ? c.pr0 : c.pr].join(" ");
    })
    .join(" ");
}
