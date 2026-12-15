import { useEffect, useState } from "react";

// Tooltips need Radix (~40 KB gzipped). Rather than block the first paint on it, a Tip renders
// its trigger plainly at first and becomes a real tooltip once the module has loaded in the background.
let mod = null;
let pending = null;
const subscribers = new Set();
function load() {
  pending ??= import("./tooltip.jsx").then((m) => {
    mod = m;
    subscribers.forEach((fn) => fn());
  });
  return pending;
}
if (typeof window !== "undefined") {
  if ("requestIdleCallback" in window) requestIdleCallback(load, { timeout: 2500 });
  else setTimeout(load, 1200);
}

export function Tip(props) {
  const [, rerender] = useState(0);
  useEffect(() => {
    if (mod) return;
    const fn = () => rerender((n) => n + 1);
    subscribers.add(fn);
    return () => subscribers.delete(fn);
  }, []);
  if (!mod) return props.children;
  return (
    <mod.TooltipProvider>
      <mod.Tip {...props} />
    </mod.TooltipProvider>
  );
}
