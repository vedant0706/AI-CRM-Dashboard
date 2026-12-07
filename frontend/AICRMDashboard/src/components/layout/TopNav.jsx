import { NavLink, useNavigate } from "react-router-dom";
import { Search, Bell, Menu, ChevronDown, User, LogOut, Sparkles, Moon, Sun, Plus, X } from "lucide-react";
import {
  Avatar,
  Dropdown,
  DropdownItem,
  DropdownLabel,
  DropdownSeparator,
  Button,
} from "../ui";
import { useAuth } from "../../context/AuthContext";
import { cn } from "../../lib/utils";
import { useState } from "react";

/* Centered text links — navigation pills in a subtle white container */
const LINKS = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/leads", label: "Leads" },
  { to: "/pipeline", label: "Pipeline" },
  { to: "/contacts", label: "Contacts" },
  { to: "/tasks", label: "Tasks" },
];

export function TopNav({ onMenuClick }) {
  const { user, logout, theme, toggleTheme } = useAuth();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="flex items-center gap-3 border-b border-line bg-surface/80 px-4 py-3 backdrop-blur-md md:px-8">
      {/* Mobile menu toggle */}
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 text-ink-soft transition hover:bg-surface-muted lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Brand */}
      <div className="flex items-center gap-2.5 pr-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
          <Sparkles className="h-5 w-5" />
        </div>
        <span className="font-display text-xl font-bold text-ink">AICRM</span>
      </div>

      {/* Centered nav pill */}
      <nav className="mx-auto hidden items-center gap-1 rounded-full bg-surface px-3 py-2 shadow-sm shadow-black/5 shadow-[var(--shadow-card)] lg:flex">
        {LINKS.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition",
                isActive
                  ? "bg-brand-50 text-brand-600"
                  : "text-ink-soft hover:text-ink"
              )
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Right cluster */}
      <div className="ml-auto flex items-center gap-2">
        {/* Search - expands on click */}
        <div className="relative">
          {searchOpen ? (
            <div className="flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 shadow-md transition-all duration-200">
              <Search className="h-4 w-4 text-ink-soft" />
              <input
                type="search"
                placeholder="Search leads, contacts..."
                className="border-none bg-transparent focus:outline-none text-sm text-ink w-48"
                autoFocus
                onFocus={(e) => e.target.select()}
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="text-ink-soft hover:text-ink"
                aria-label="Close search"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              className="rounded-lg p-2 text-ink-soft transition hover:bg-surface-muted"
              aria-label="Open search"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>
          )}
        </div>

        {/* Notifications */}
        <Dropdown
          trigger={
            <button className="relative rounded-lg p-2 text-ink-soft transition hover:bg-surface-muted">
              <Bell className="h-[18px] w-[18px]" />
              <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-brand-500 ring-2 ring-surface" />
            </button>
          }
        >
          <DropdownLabel>Notifications</DropdownLabel>
          <DropdownSeparator />
          <DropdownItem>
            <div className="text-sm text-ink-soft">No new notifications</div>
          </DropdownItem>
          <DropdownItem onClick={() => navigate("/leads")}>
            <Plus className="h-4 w-4" />
            <span>Add new lead</span>
          </DropdownItem>
        </Dropdown>

        {/* Dark mode toggle */}
        <button
          onClick={toggleTheme}
          className="rounded-lg p-2 text-ink-soft transition hover:bg-surface-muted"
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? (
            <Sun className="h-[18px] w-[18px]" />
          ) : (
            <Moon className="h-[18px] w-[18px]" />
          )}
        </button>

        <Dropdown
          trigger={
            <button className="flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-sm font-medium transition hover:bg-surface-muted">
              <Avatar name={user?.name} src={user?.avatar} size="sm" />
              <ChevronDown className="h-4 w-4 text-ink-soft" />
            </button>
          }
        >
          <DropdownLabel>{user?.email}</DropdownLabel>
          <DropdownSeparator />
          <DropdownItem onClick={() => navigate("/settings")}>
            <User className="h-4 w-4" />
            <span>Profile & settings</span>
          </DropdownItem>
          <DropdownItem onClick={logout}>
            <LogOut className="h-4 w-4" />
            <span>Sign out</span>
          </DropdownItem>
        </Dropdown>
      </div>
    </header>
  );
}