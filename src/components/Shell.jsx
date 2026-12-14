import { useCallback, useEffect, useState } from "react";
import { Link, NavLink, useLocation, useSearchParams } from "react-router-dom";
import { ChartColumn, ChevronRight, ClipboardCheck, House, Layers, Library, Monitor, Moon, PanelLeft, Search, Settings, Sun } from "lucide-react";
import { categories, lectureById, lectures } from "../data/index.js";
import { lectureProgress, useStore } from "../lib/store.jsx";
import Spotlight from "./Spotlight.jsx";
import SettingsModal from "./SettingsModal.jsx";
import { CategoryIcon, TONE } from "./ui.jsx";

const NAV = [
  { to: "/", label: "Home", icon: House, end: true },
  { to: "/library", label: "Lectures", icon: Library },
  { to: "/flashcards", label: "Flashcards", icon: Layers },
  { to: "/exam", label: "Exam", icon: ClipboardCheck },
  { to: "/progress", label: "Progress", icon: ChartColumn },
];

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

function Breadcrumbs() {
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const parts = pathname.split("/").filter(Boolean);
  const crumbs = [{ label: "Home", to: "/" }];
  if (parts[0] === "lecture" && lectureById[parts[1]]) {
    const l = lectureById[parts[1]];
    crumbs.push({ label: "Lectures", to: "/library" }, { label: l.short, to: `/lecture/${l.id}` });
    const tab = parts[2] || "notes";
    const s = params.get("s");
    const sec = s && l.sections.find((x) => x.id === s);
    const hasSec = sec && tab === "notes";
    crumbs.push({ label: TAB_LABEL[tab] || tab, to: `/lecture/${l.id}/${tab}`, hideMobile: hasSec });
    if (hasSec) crumbs.push({ label: sec.title.replace(/^[IVX]+\.\s*|^\d+\.\s*/, "") });
  } else if (parts[0]) {
    const n = NAV.find((x) => x.to === `/${parts[0]}`);
    if (n) crumbs.push({ label: n.label, to: n.to });
  }
  // On small screens keep only the last two meaningful crumbs.
  const mobile = new Set(
    crumbs
      .map((c, i) => (c.hideMobile ? -1 : i))
      .filter((i) => i >= 0)
      .slice(-2),
  );
  const firstMobile = Math.min(...mobile);
  return (
    <nav aria-label="Breadcrumb" className="min-w-0">
      <ol className="flex min-w-0 items-center gap-1 text-[0.85rem]">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={i} className={`items-center gap-1 ${last ? "flex min-w-0" : "shrink-0"} ${mobile.has(i) ? "flex" : "hidden md:flex"}`}>
              {i > 0 && <ChevronRight size={14} className={`shrink-0 text-faint ${i === firstMobile ? "hidden md:block" : ""}`} aria-hidden="true" />}
              {last || !c.to ? (
                <span className="truncate font-semibold" aria-current="page">
                  {c.label}
                </span>
              ) : (
                <Link to={c.to} className="truncate text-muted transition-colors hover:text-base-content">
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

function Sidebar({ collapsed, onToggle }) {
  const { state } = useStore();
  const { pathname } = useLocation();
  const grouped = Object.keys(categories).map((k) => ({ k, items: lectures.filter((l) => l.category === k) }));

  return (
    <aside
      className={`glass shadow-float fixed top-3 bottom-3 left-3 z-40 hidden flex-col overflow-hidden rounded-[1.35rem] transition-[width] duration-500 ease-[var(--ease-spring)] lg:flex ${collapsed ? "w-[4.25rem]" : "w-[16.5rem]"}`}
      aria-label="Sidebar"
    >
      <div className={`flex items-center gap-2.5 px-3.5 pt-4 pb-3 ${collapsed ? "justify-center px-0" : ""}`}>
        {!collapsed && (
          <Link to="/" className="flex min-w-0 items-center gap-2.5">
            <img src="./favicon.svg" alt="" className="size-8 rounded-[0.55rem] shadow-sm" />
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[0.95rem] font-semibold tracking-tight">Pharmacology</span>
              <span className="block text-[0.72rem] text-muted">Study companion</span>
            </span>
          </Link>
        )}
        <button
          type="button"
          onClick={onToggle}
          className={`btn btn-ghost btn-sm btn-square rounded-lg text-muted ${collapsed ? "" : "ml-auto"}`}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <PanelLeft size={18} />
        </button>
      </div>

      <nav className="px-2.5" aria-label="Main">
        <ul className="space-y-0.5">
          {NAV.map((n) => (
            <li key={n.to}>
              <NavLink
                to={n.to}
                end={n.end}
                title={collapsed ? n.label : undefined}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-[0.7rem] px-2.5 py-[0.45rem] text-[0.9rem] font-medium transition-all duration-200 ${collapsed ? "justify-center" : ""} ${
                    isActive ? "bg-primary text-primary-content shadow-sm" : "text-base-content/80 hover:bg-base-content/6"
                  }`
                }
              >
                <n.icon size={18} strokeWidth={1.9} aria-hidden="true" />
                {!collapsed && n.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-4 min-h-0 flex-1 overflow-y-auto px-2.5 pb-3">
        {grouped.map(({ k, items }) => (
          <div key={k} className="mb-3">
            {!collapsed ? (
              <p className="mb-1 px-2.5 text-[0.68rem] font-semibold tracking-wider text-faint uppercase">{categories[k].label}</p>
            ) : (
              <div className="mx-auto my-2 h-px w-6 bg-base-content/10" />
            )}
            <ul className="space-y-0.5">
              {items.map((l) => {
                const active = pathname.startsWith(`/lecture/${l.id}`);
                const pct = lectureProgress(state, l.id);
                const t = TONE[categories[k].tone];
                return (
                  <li key={l.id}>
                    <Link
                      to={`/lecture/${l.id}`}
                      title={collapsed ? l.short : undefined}
                      aria-current={active ? "page" : undefined}
                      className={`group flex items-center gap-2.5 rounded-[0.7rem] px-2.5 py-1.5 text-[0.85rem] transition-colors ${collapsed ? "justify-center" : ""} ${
                        active ? `${t.soft} font-semibold` : "text-base-content/75 hover:bg-base-content/6"
                      }`}
                    >
                      <CategoryIcon category={k} size={16} className={`shrink-0 ${t.text}`} />
                      {!collapsed && (
                        <>
                          <span className="min-w-0 flex-1 truncate">{l.short}</span>
                          {pct > 0 && (
                            <span className={`text-[0.68rem] tabular-nums ${pct === 100 ? "text-success" : "text-faint"}`} aria-label={`${pct}% read`}>
                              {pct === 100 ? "✓" : `${pct}%`}
                            </span>
                          )}
                        </>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
}

function MobileTabs() {
  return (
    <nav className="glass shadow-float fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 rounded-[1.35rem] lg:hidden" aria-label="Main">
      <ul className="grid grid-cols-5">
        {NAV.map((n) => (
          <li key={n.to}>
            <NavLink
              to={n.to}
              end={n.end}
              className={({ isActive }) => `flex flex-col items-center gap-0.5 py-2 text-[0.66rem] font-medium transition-colors ${isActive ? "text-primary" : "text-base-content/60"}`}
            >
              <n.icon size={21} strokeWidth={1.9} aria-hidden="true" />
              {n.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const THEME_ICON = { light: Sun, dark: Moon, system: Monitor };
const NEXT_THEME = { system: "light", light: "dark", dark: "system" };

export default function Shell({ children }) {
  const { state, setSetting } = useStore();
  const collapsed = state.settings.sidebarCollapsed;
  const [spot, setSpot] = useState(false);
  const [settings, setSettings] = useState(false);
  const { pathname } = useLocation();
  useTheme();

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSpot((s) => !s);
      } else if (e.key === "/" && !e.target.closest("input,textarea,[contenteditable]")) {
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

  const closeSpot = useCallback(() => setSpot(false), []);
  const closeSettings = useCallback(() => setSettings(false), []);
  const ThemeIcon = THEME_ICON[state.settings.theme];
  const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

  return (
    <div className="min-h-dvh">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-lg focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-content">
        Skip to content
      </a>
      <Sidebar collapsed={collapsed} onToggle={() => setSetting("sidebarCollapsed", !collapsed)} />

      <div className={`transition-[padding] duration-500 ease-[var(--ease-spring)] ${collapsed ? "lg:pl-[5.5rem]" : "lg:pl-[18.25rem]"}`}>
        <header className="sticky top-0 z-30 px-3 pt-3 lg:pr-3 lg:pl-0">
          <div className="glass shadow-float flex h-13 items-center gap-2 rounded-[1.1rem] pr-2 pl-3 sm:gap-3 sm:pl-4">
            <Link to="/" className="shrink-0 lg:hidden" aria-label="Home">
              <img src="./favicon.svg" alt="" className="size-7 rounded-[0.5rem]" />
            </Link>
            <Breadcrumbs />
            <div className="ml-auto flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => setSpot(true)}
                className="hidden h-8 items-center gap-2 rounded-[0.65rem] bg-base-content/6 pr-1.5 pl-2.5 text-[0.82rem] text-muted transition-colors hover:bg-base-content/10 md:flex"
                aria-label="Search"
              >
                <Search size={15} aria-hidden="true" />
                <span className="w-28 text-left lg:w-40">Search</span>
                <kbd className="kbd kbd-sm">{isMac ? "⌘K" : "Ctrl K"}</kbd>
              </button>
              <button type="button" onClick={() => setSpot(true)} className="btn btn-ghost btn-sm btn-circle md:hidden" aria-label="Search">
                <Search size={18} />
              </button>
              <button
                type="button"
                onClick={() => setSetting("theme", NEXT_THEME[state.settings.theme])}
                className="btn btn-ghost btn-sm btn-circle"
                aria-label={`Theme: ${state.settings.theme}. Switch to ${NEXT_THEME[state.settings.theme]}`}
                title={`Theme: ${state.settings.theme}`}
              >
                <ThemeIcon size={18} />
              </button>
              <button type="button" onClick={() => setSettings(true)} className="btn btn-ghost btn-sm btn-circle" aria-label="Settings">
                <Settings size={18} />
              </button>
              <button
                type="button"
                onClick={() => setSettings(true)}
                className="ml-0.5 grid size-8 place-items-center rounded-full bg-gradient-to-br from-primary to-secondary text-[0.72rem] font-semibold text-white shadow-sm"
                aria-label="Profile and settings"
              >
                {(state.settings.name || "Student").slice(0, 1).toUpperCase()}
              </button>
            </div>
          </div>
        </header>

        <main id="main" className="mx-auto w-full max-w-[78rem] px-3 pt-5 pb-28 sm:px-5 lg:px-6 lg:pb-12">
          {children}
        </main>
      </div>

      <MobileTabs />
      <Spotlight open={spot} onClose={closeSpot} />
      <SettingsModal open={settings} onClose={closeSettings} />
    </div>
  );
}
