import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import {
  CalendarDays,
  ChartColumn,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Crown,
  House,
  Layers,
  LayoutGrid,
  Library,
  ListChecks,
  PanelLeft,
  Flame,
  Stethoscope,
  Search,
} from "lucide-react";
import { categories, lectureById } from "../data/index.js";
import { subjectProgress, useStore } from "../lib/store.jsx";
import Spotlight from "./Spotlight.jsx";
import { COPYRIGHT, LEGAL_DOCS } from "../data/legal.js";
import { CategoryIcon, TONE } from "./ui.jsx";
import { Tip } from "./ui/tip.jsx";

const STUDY = [
  { to: "/", label: "Home", icon: House, match: (p) => p === "/" },
  { to: "/subjects", label: "Subjects", icon: LayoutGrid, match: (p) => p.startsWith("/subjects") },
  { to: "/library", label: "Lectures", icon: Library, match: (p) => p.startsWith("/library") || p.startsWith("/lecture/") },
  { to: "/flashcards", label: "Flashcards", icon: Layers, match: (p) => p.startsWith("/flashcards") },
  { to: "/questions", label: "Question bank", icon: ListChecks, match: (p) => p.startsWith("/questions") },
  { to: "/exam", label: "Exam simulation", icon: ClipboardCheck, match: (p) => p.startsWith("/exam") },
];
const EXAMS = [
  { to: "/survival", label: "Survival Mode", icon: Flame, match: (p) => p.startsWith("/survival") },
  { to: "/qbank", label: "Qbank", icon: Stethoscope, match: (p) => p.startsWith("/qbank") },
];
const PLAN = [
  { to: "/planner", label: "Study planner", icon: CalendarDays, match: (p) => p.startsWith("/planner") },
  { to: "/progress", label: "Analytics", icon: ChartColumn, match: (p) => p.startsWith("/progress") },
];
const MOBILE = [
  { to: "/", label: "Home", icon: House, match: (p) => p === "/" },
  { to: "/library", label: "Lectures", icon: Library, match: (p) => p.startsWith("/library") || p.startsWith("/lecture/") || p.startsWith("/subjects") },
  { to: "/flashcards", label: "Cards", icon: Layers, match: (p) => p.startsWith("/flashcards") },
  { to: "/questions", label: "Practice", icon: ListChecks, match: (p) => p.startsWith("/questions") || p.startsWith("/exam") },
  { to: "/survival", label: "Survival", icon: Flame, match: (p) => p.startsWith("/survival") },
  { to: "/qbank", label: "Qbank", icon: Stethoscope, match: (p) => p.startsWith("/qbank") },
  { to: "/planner", label: "Plan", icon: CalendarDays, match: (p) => p.startsWith("/planner") || p.startsWith("/progress") },
];
const PAGES = {
  subjects: "Subjects",
  library: "Lectures",
  flashcards: "Flashcards",
  questions: "Question bank",
  qbank: "Qbank",
  survival: "Survival Mode",
  exam: "Exam simulation",
  planner: "Study planner",
  progress: "Analytics",
  profile: "Profile",
  plans: "Plans",
  admin: "Content admin",
  legal: "Legal",
};
const TAB_LABEL = { notes: "Notes", slides: "Slides", cards: "Flashcards", quiz: "Quiz" };

export function useTheme() {
  const { state } = useStore();
  const { theme, fontScale } = state.settings;
  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      // index.html owns the mapping so a host-set light/dark hint is respected.
      if (window.__applyTheme) return window.__applyTheme(theme);
      const dark = theme === "dark" || (theme === "system" && mq.matches);
      document.documentElement.dataset.theme = dark ? "graphite" : "sequoia";
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [theme]);
  useEffect(() => {
    document.documentElement.style.setProperty("--font-scale", fontScale);
  }, [fontScale]);
}

export function Logo({ compact = false }) {
  return (
    <Link to="/" className="flex min-w-0 items-center gap-2.5" aria-label="MedSprout home">
      <img src="./favicon.svg" alt="" className="size-8 shrink-0 rounded-[0.6rem]" />
      {!compact && (
        <span className="min-w-0 leading-tight">
          <span className="block text-[1.02rem] font-bold tracking-[-0.03em]">MedSprout</span>
          <span className="frame-muted block text-[0.7rem] font-medium">Pharmacology</span>
        </span>
      )}
    </Link>
  );
}

function Breadcrumbs() {
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const parts = pathname.split("/").filter(Boolean);
  const crumbs = [{ label: "Home", to: "/" }];
  if (parts[0] === "lecture" && lectureById[parts[1]]) {
    const l = lectureById[parts[1]];
    crumbs.push({ label: categories[l.category].short, to: `/subjects/${l.category}` }, { label: l.short, to: `/lecture/${l.id}` });
    const tab = parts[2] || "notes";
    const s = params.get("s");
    const sec = s && l.sections.find((x) => x.id === s);
    const hasSec = sec && tab === "notes";
    crumbs.push({ label: TAB_LABEL[tab] || tab, to: `/lecture/${l.id}/${tab}`, hideMobile: hasSec });
    if (hasSec) crumbs.push({ label: sec.title.replace(/^[IVX]+\.\s*|^\d+\.\s*/, "") });
  } else if (parts[0] === "subjects" && categories[parts[1]]) {
    crumbs.push({ label: "Subjects", to: "/subjects" }, { label: categories[parts[1]].label });
  } else if (PAGES[parts[0]]) {
    crumbs.push({ label: PAGES[parts[0]] });
  }
  if (crumbs.length === 1) crumbs[0] = { label: "Home" };
  const mobile = new Set(
    crumbs
      .map((c, i) => (c.hideMobile ? -1 : i))
      .filter((i) => i >= 0)
      .slice(-1),
  );
  return (
    <nav aria-label="Breadcrumb" className="min-w-0">
      <ol className="flex min-w-0 items-center gap-1 text-[0.85rem]">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={i} className={`items-center gap-1 ${last ? "flex min-w-0" : "shrink-0"} ${mobile.has(i) ? "flex" : "hidden md:flex"}`}>
              {i > 0 && <ChevronRight size={14} className="frame-muted hidden shrink-0 md:block" aria-hidden="true" />}
              {last || !c.to ? (
                <span className="truncate font-semibold" aria-current="page">
                  {c.label}
                </span>
              ) : (
                <Link to={c.to} className="frame-muted truncate transition-colors hover:text-frame-content">
                  {c.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function NavItem({ item, collapsed, pathname }) {
  const on = item.match(pathname);
  const link = (
    <Link
      to={item.to}
      aria-current={on ? "page" : undefined}
      className={`frame-link flex items-center gap-3 rounded-full px-3 py-2 text-[0.88rem] font-medium ${collapsed ? "justify-center px-0" : ""}`}
    >
      <span className={`grid size-7 shrink-0 place-items-center rounded-full transition-colors ${on ? "bg-mint text-mint-ink" : ""}`}>
        <item.icon size={17} strokeWidth={on ? 2.2 : 1.8} aria-hidden="true" />
      </span>
      {collapsed ? <span className="sr-only">{item.label}</span> : item.label}
    </Link>
  );
  return <li>{collapsed ? <Tip label={item.label} side="right">{link}</Tip> : link}</li>;
}

function Sidebar({ collapsed, onToggle }) {
  const { state } = useStore();
  const { pathname } = useLocation();
  return (
    <aside
      className={`chrome fixed top-0 bottom-0 left-0 z-40 hidden flex-col transition-[width] duration-500 ease-[var(--ease-spring)] lg:flex ${collapsed ? "w-[5rem]" : "w-[15.5rem]"}`}
      aria-label="Sidebar"
    >
      <div className={`flex h-[4.25rem] shrink-0 items-center gap-2 px-4 ${collapsed ? "justify-center px-0" : ""}`}>
        {!collapsed && <Logo />}
        <Tip label={collapsed ? "Expand sidebar" : "Collapse sidebar"} side="right">
          <button type="button" onClick={onToggle} className={`frame-btn ${collapsed ? "" : "ml-auto"}`} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}>
            <PanelLeft size={18} />
          </button>
        </Tip>
      </div>

      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-3 pb-4">
        <nav aria-label="Main">
          {!collapsed && <p className="frame-muted mb-1.5 px-3 text-[0.6875rem] font-semibold tracking-wider uppercase">Study</p>}
          <ul className="space-y-0.5">
            {STUDY.map((n) => (
              <NavItem key={n.to} item={n} collapsed={collapsed} pathname={pathname} />
            ))}
          </ul>
          {!collapsed ? <p className="frame-muted mt-5 mb-1.5 px-3 text-[0.6875rem] font-semibold tracking-wider uppercase">Exams</p> : <div className="mx-auto my-3 h-px w-6 bg-frame-content/12" />}
          <ul className="space-y-0.5">
            {EXAMS.map((n) => (
              <NavItem key={n.to} item={n} collapsed={collapsed} pathname={pathname} />
            ))}
          </ul>
          {!collapsed ? <p className="frame-muted mt-5 mb-1.5 px-3 text-[0.6875rem] font-semibold tracking-wider uppercase">Plan</p> : <div className="mx-auto my-3 h-px w-6 bg-frame-content/12" />}
          <ul className="space-y-0.5">
            {PLAN.map((n) => (
              <NavItem key={n.to} item={n} collapsed={collapsed} pathname={pathname} />
            ))}
          </ul>
        </nav>

        {!collapsed && (
          <div className="mt-5">
            <p className="frame-muted mb-1.5 px-3 text-[0.6875rem] font-semibold tracking-wider uppercase">Your subjects</p>
            <ul className="space-y-0.5">
              {Object.entries(categories).map(([k, c]) => {
                const p = subjectProgress(state, k);
                const on = pathname === `/subjects/${k}` || (pathname.startsWith("/lecture/") && lectureById[pathname.split("/")[2]]?.category === k);
                return (
                  <li key={k}>
                    <Link to={`/subjects/${k}`} aria-current={on ? "page" : undefined} className="frame-link flex items-center gap-3 rounded-full px-3 py-1.5 text-[0.84rem]">
                      <span className={`grid size-6 shrink-0 place-items-center rounded-full ${TONE[c.tone].tile}`}>
                        <CategoryIcon category={k} size={13} />
                      </span>
                      <span className="min-w-0 flex-1 truncate">{c.short}</span>
                      <span className="frame-muted text-[0.7rem] tabular-nums">{p.pct}%</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      {!collapsed && (
        <Link to="/plans" className="mx-3 mb-3 block rounded-[1.25rem] bg-frame-2 p-3.5 transition-colors hover:bg-frame-content/10">
          <span className="flex items-center gap-2 text-[0.85rem] font-semibold">
            <Crown size={15} className="text-butter-ink" aria-hidden="true" /> MedSprout Premium
          </span>
          <span className="frame-muted mt-1 block text-[0.75rem] leading-snug">Everything is free while Premium is prepared. See what is planned.</span>
        </Link>
      )}
    </aside>
  );
}

// The menu needs Radix, so it loads just after first paint; the same button stands in until then.
const ProfileMenu = lazy(() => import("./ProfileMenu.jsx"));

function ProfileSlot() {
  const { state } = useStore();
  const name = state.settings.name?.trim() || "Student";
  return (
    <Suspense fallback={<ProfileButtonStatic name={name} year={state.settings.year} />}>
      <ProfileMenu />
    </Suspense>
  );
}

function ProfileButtonStatic({ name, year }) {
  return (
    <button type="button" className="frame-link flex items-center gap-2.5 rounded-full py-1 pr-2 pl-1 outline-none" aria-label="Profile menu" aria-busy="true">
      <span className="grid size-8 place-items-center rounded-full bg-mint text-[0.8rem] font-bold text-mint-ink">{name.slice(0, 1).toUpperCase()}</span>
      <span className="hidden min-w-0 text-left leading-tight xl:block">
        <span className="block max-w-[9rem] truncate text-[0.85rem] font-semibold text-frame-content">{name}</span>
        <span className="frame-muted block text-[0.7rem]">{year ? `Year ${year}` : "Free plan"}</span>
      </span>
      <ChevronDown size={15} className="hidden xl:block" aria-hidden="true" />
    </button>
  );
}

function SiteFooter() {
  return (
    <footer className="mx-auto flex w-full max-w-[clamp(80rem,70vw,100rem)] flex-col gap-2 border-t border-base-content/8 px-4 pt-5 pb-36 text-[0.78rem] text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 lg:pb-8">
      <p>{COPYRIGHT}</p>
      <nav aria-label="Legal">
        <ul className="flex flex-wrap gap-x-4 gap-y-1">
          {LEGAL_DOCS.map((d) => (
            <li key={d.id}>
              <Link to={`/legal/${d.id}`} className="hover:text-base-content">
                {d.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}

function MobileTabs() {
  const { pathname } = useLocation();
  return (
    <nav className="tabbar fixed right-[max(0.5rem,env(safe-area-inset-right))] bottom-[calc(0.55rem+env(safe-area-inset-bottom))] left-[max(0.5rem,env(safe-area-inset-left))] z-40 mx-auto max-w-md rounded-[1.75rem] text-frame-content lg:hidden" aria-label="Main">
      <ul className="grid grid-cols-7 px-1 py-1.5">
        {MOBILE.map((n) => {
          const on = n.match(pathname);
          return (
            <li key={n.to}>
              <Link
                to={n.to}
                aria-current={on ? "page" : undefined}
                className={`group flex flex-col items-center gap-0.5 rounded-[1.1rem] py-1 text-[0.6875rem] leading-tight font-semibold transition-colors ${on ? "text-frame-content" : "frame-muted"}`}
              >
                <span className={`grid h-6.5 w-full max-w-9 place-items-center rounded-full transition-[background-color,transform] duration-200 group-active:scale-90 ${on ? "bg-mint text-mint-ink" : ""}`}>
                  <n.icon size={17} strokeWidth={on ? 2.2 : 1.8} aria-hidden="true" />
                </span>
                <span className="max-w-full overflow-visible whitespace-nowrap px-0 tracking-tight">{n.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default function Shell({ children }) {
  const { state, setSetting } = useStore();
  const collapsed = state.settings.sidebarCollapsed;
  const [spot, setSpot] = useState(false);
  const { pathname } = useLocation();
  useTheme();

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSpot((s) => !s);
      } else if (e.key === "/" && !e.target.closest?.("input,textarea,select,[contenteditable]")) {
        e.preventDefault();
        setSpot(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);

  // While reading a lecture, the tab bar steps aside on the way down and comes back on the way up.
  const reading = pathname.startsWith("/lecture/") && !/\/(quiz|cards|slides)$/.test(pathname);
  useEffect(() => {
    const root = document.documentElement;
    if (!reading) return root.classList.remove("bars-hidden");
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      const nearEnd = y + innerHeight > document.documentElement.scrollHeight - 80;
      if (y < 160 || nearEnd || y < last - 6) root.classList.remove("bars-hidden");
      else if (y > last + 6) root.classList.add("bars-hidden");
      last = y;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      root.classList.remove("bars-hidden");
    };
  }, [reading]);

  const closeSpot = useCallback(() => setSpot(false), []);
  const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

  return (
    <>
      {/* viewport-fit=cover lets the frame colour run under the notch; content stays inside the safe area. */}
      <div className="min-h-dvh pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)]">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-content">
          Skip to content
        </a>
        <Sidebar collapsed={collapsed} onToggle={() => setSetting("sidebarCollapsed", !collapsed)} />

        <div className={`transition-[padding] duration-500 ease-[var(--ease-spring)] ${collapsed ? "lg:pl-[5rem]" : "lg:pl-[15.5rem]"}`}>
          <header className="chrome sticky top-0 z-30 pt-[env(safe-area-inset-top)]">
            <div className="flex h-14 items-center gap-2 pr-3 pl-4 sm:gap-3 lg:h-[4.25rem] lg:pr-4 lg:pl-3">
              <span className="shrink-0 lg:hidden">
                <Logo compact />
              </span>
              <Breadcrumbs />
              <div className="ml-auto flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSpot(true)}
                  className="hidden h-10 w-[clamp(18rem,30vw,22rem)] items-center gap-2.5 rounded-full bg-frame-content/8 pr-2 pl-4 text-[0.85rem] text-frame-content/60 transition-colors hover:bg-frame-content/12 md:flex"
                  aria-label="Search"
                >
                  <Search size={16} className="shrink-0" aria-hidden="true" />
                  <span className="min-w-0 flex-1 truncate text-left">Search lectures, drugs…</span>
                  <kbd className="shrink-0 rounded-full bg-frame-content/10 px-2 py-0.5 text-[0.7rem] font-semibold whitespace-nowrap text-frame-content/70">{isMac ? "⌘K" : "Ctrl K"}</kbd>
                </button>
                <button type="button" onClick={() => setSpot(true)} className="frame-btn md:hidden" aria-label="Search">
                  <Search size={19} />
                </button>
                <ProfileSlot />
              </div>
            </div>
          </header>

          <div className="canvas lg:mr-3">
            <main id="main" className="mx-auto w-full max-w-[clamp(80rem,70vw,100rem)] px-4 pt-6 pb-10 sm:px-6 lg:px-8 lg:pt-8">
              {children}
            </main>
            <SiteFooter />
          </div>
        </div>

        <MobileTabs />
        <Spotlight open={spot} onClose={closeSpot} />
      </div>
    </>
  );
}
