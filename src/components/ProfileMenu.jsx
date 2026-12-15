import { forwardRef } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarDays, ChartColumn, ChevronDown, Crown, Database, Monitor, Moon, Sun, UserRound } from "lucide-react";
import { useStore } from "../lib/store.jsx";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu.jsx";

/** The avatar button. Also rendered by Shell while this file (and Radix) is still loading. */
export const ProfileButton = forwardRef(function ProfileButton({ name, year, ...props }, ref) {
  return (
    <button ref={ref} type="button" className="frame-link flex items-center gap-2.5 rounded-full py-1 pr-2 pl-1 outline-none" aria-label="Profile menu" {...props}>
      <span className="grid size-8 place-items-center rounded-full bg-mint text-[0.8rem] font-bold text-mint-ink">{name.slice(0, 1).toUpperCase()}</span>
      <span className="hidden min-w-0 text-left leading-tight xl:block">
        <span className="block max-w-[9rem] truncate text-[0.85rem] font-semibold text-frame-content">{name}</span>
        <span className="frame-muted block text-[0.7rem]">{year ? `Year ${year}` : "Free plan"}</span>
      </span>
      <ChevronDown size={15} className="hidden xl:block" aria-hidden="true" />
    </button>
  );
});

const THEME_ICON = { light: Sun, dark: Moon, system: Monitor };

export default function ProfileMenu() {
  const { state, setSetting } = useStore();
  const nav = useNavigate();
  const name = state.settings.name?.trim() || "Student";
  const year = state.settings.year;
  const ThemeIcon = THEME_ICON[state.settings.theme];
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <ProfileButton name={name} year={year} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>{name}</DropdownMenuLabel>
        <DropdownMenuItem onSelect={() => nav("/profile")}>
          <UserRound size={16} /> Profile and settings
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => nav("/planner")}>
          <CalendarDays size={16} /> Study planner
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => nav("/progress")}>
          <ChartColumn size={16} /> Analytics
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => nav("/plans")}>
          <Crown size={16} /> Plans and billing
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => nav("/admin")}>
          <Database size={16} /> Content admin
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="flex items-center gap-1.5">
          <ThemeIcon size={12} /> Appearance
        </DropdownMenuLabel>
        <DropdownMenuRadioGroup value={state.settings.theme} onValueChange={(v) => setSetting("theme", v)}>
          <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="system">Match system</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
