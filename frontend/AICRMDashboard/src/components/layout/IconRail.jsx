import { NavLink } from "react-router-dom";
import {
  LayoutGrid,
  Users,
  Contact2,
  KanbanSquare,
  StickyNote,
  Calendar,
  Settings,
  LogOut,
  Moon,
  Sun,
} from "lucide-react";
import { cn } from "../../lib/utils";
import { useAuth } from "../../context/AuthContext";

/* Primary nav as an icon-only rail: clean icon circle with tooltip */
const NAV = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/leads", label: "Leads" },
  { to: "/contacts", label: "Contacts" },
  { to: "/pipeline", label: "Pipeline" },
  { to: "/notes", label: "Notes" },
  { to: "/tasks", label: "Tasks", icon: Calendar },
];

// Default icons map
const ICON_MAP = {
  Tasks: Calendar,
  Pipeline: KanbanSquare,
  Notes: StickyNote,
  Contacts: Contact2,
  Leads: Users,
  Dashboard: LayoutGrid,
};

function RailLink({ to, label, end }) {
  const Icon = ICON_MAP[label] || LayoutGrid;

  return (
    <NavLink
      to={to}
      end={end}
      title={label}
      className={({ isActive }) =>
        cn(
          "group relative flex h-11 w-11 items-center justify-center rounded-2xl transition",
          isActive
            ? "bg-brand-500 text-white shadow-sm"
            : "text-ink-soft hover:bg-surface-muted hover:text-ink"
        )
      }
    >
      <Icon className="h-5 w-5" />
      {/* Tooltip on hover */}
      <span className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-lg bg-ink px-2.5 py-1 text-xs font-medium text-white opacity-0 transition group-hover:opacity-100 lg:block">
        {label}
      </span>
    </NavLink>
  );
}

export function IconRail() {
  const { logout, theme, toggleTheme } = useAuth();

  return (
    <aside className="flex h-full flex-col items-center justify-center gap-2 py-4">
      {/* Primary nav */}
      <nav className="flex flex-col items-center gap-2">
        {NAV.map((item) => (
          <RailLink key={item.to} {...item} />
        ))}
      </nav>

      {/* Divider then settings + dark mode + logout */}
      <div className="my-1 h-px w-6 bg-line" />
      <RailLink to="/settings" label="Settings" icon={Settings} />
      {/* Dark mode toggle */}
      <button
        onClick={toggleTheme}
        title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        className="flex h-11 w-11 items-center justify-center rounded-2xl text-ink-soft transition hover:bg-surface-muted"
      >
        {theme === "dark" ? (
          <Sun className="h-5 w-5" />
        ) : (
          <Moon className="h-5 w-5" />
        )}
      </button>
      <button
        onClick={logout}
        title="Sign out"
        className="flex h-11 w-11 items-center justify-center rounded-2xl text-ink-soft transition hover:bg-rose-50 hover:text-rose-600"
      >
        <LogOut className="h-5 w-5" />
      </button>
    </aside>
  );
}
