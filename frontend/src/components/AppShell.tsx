"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ApiStatusBadge } from "@/components/ApiStatusBadge";
import { AuthNav } from "@/components/AuthNav";

interface AppShellProps {
  breadcrumb: string;
  children: React.ReactNode;
}

const WORKSPACES = [
  { id: "kantipur", name: "Kantipur Group", plan: "Enterprise workspace" },
  { id: "meroevent", name: "MeroEvent Pvt. Ltd.", plan: "Partner workspace" },
  { id: "demo", name: "Kathmandu Corporate", plan: "Demo workspace" },
] as const;

const NAV_ITEMS = [
  { href: "/", label: "Overview", icon: "grid" },
  { href: "/events", label: "Events", icon: "calendar" },
  { href: "/guests", label: "Guests & invitations", icon: "users" },
  { href: "/budget", label: "Budget & vendors", icon: "wallet" },
  { href: "/checkin", label: "Check-in & floor plan", icon: "scan" },
  { href: "/analytics", label: "Analytics", icon: "chart" },
] as const;

const INITIAL_NOTIFICATIONS = [
  {
    id: "1",
    title: "Annual Partner Meet check-in peak",
    detail: "68 guests checked in between 9:00–9:30 AM NPT.",
    unread: true,
  },
  {
    id: "2",
    title: "RBAC policies active",
    detail: "Organizer/Admin, Event Coordinator, and Finance roles enforced.",
    unread: true,
  },
  {
    id: "3",
    title: "PostgreSQL database connected",
    detail: "EventHub API is healthy on port 5001.",
    unread: false,
  },
];

function NavIcon({ name, active }: { name: string; active: boolean }) {
  const stroke = active ? "#0F766E" : "#64748B";
  const cls = "h-4 w-4 shrink-0";

  switch (name) {
    case "grid":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
    case "calendar":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8">
          <rect x="3" y="4" width="18" height="17" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      );
    case "users":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "wallet":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8">
          <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
          <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
        </svg>
      );
    case "scan":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8">
          <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
          <rect x="8" y="8" width="8" height="8" rx="1" />
        </svg>
      );
    default:
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8">
          <path d="M3 3v18h18" />
          <path d="M7 16v-5M12 16V9M17 16v-8" />
        </svg>
      );
  }
}

export function AppShell({ breadcrumb, children }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [workspace, setWorkspace] = useState<(typeof WORKSPACES)[number]>(WORKSPACES[0]);
  const [workspaceOpen, setWorkspaceOpen] = useState(false);

  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const filteredNav = searchQuery.trim()
    ? NAV_ITEMS.filter((item) =>
        item.label.toLowerCase().includes(searchQuery.trim().toLowerCase())
      )
    : NAV_ITEMS;

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === "Escape") {
        setWorkspaceOpen(false);
        setNotifOpen(false);
        setSearchFocused(false);
        searchInputRef.current?.blur();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="flex min-h-screen w-full max-w-full overflow-x-hidden bg-[#F8FAFC] text-slate-900">
      {/* Clean White & Teal Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-slate-200 bg-white px-4 py-5 lg:flex">
        <div>
          {/* Brand */}
          <Link href="/" className="flex items-center gap-3 px-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white shadow-xs shadow-teal-600/20">
              <svg
                className="h-4.5 w-4.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="4" width="18" height="17" rx="2.5" />
                <path d="M16 2v4M8 2v4M3 10h18M9 15l2 2 4-4" />
              </svg>
            </div>
            <div>
              <p className="text-base font-bold tracking-tight text-zinc-900">
                EventHub
              </p>
            </div>
          </Link>

          {/* Interactive Workspace Switcher */}
          <div className="relative mt-6">
            <button
              type="button"
              onClick={() => setWorkspaceOpen((prev) => !prev)}
              className="flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-left transition hover:bg-zinc-100"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600">
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" />
                    <path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-zinc-900">
                    {workspace.name}
                  </p>
                  <p className="text-[11px] text-zinc-500">{workspace.plan}</p>
                </div>
              </div>
              <svg
                className={`h-4 w-4 text-zinc-400 transition-transform ${
                  workspaceOpen ? "rotate-180" : ""
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {workspaceOpen && (
              <div className="absolute left-0 right-0 z-30 mt-2 rounded-xl border border-zinc-200 bg-white p-1.5 shadow-lg">
                {WORKSPACES.map((ws) => {
                  const selected = ws.id === workspace.id;
                  return (
                    <button
                      key={ws.id}
                      type="button"
                      onClick={() => {
                        setWorkspace(ws);
                        setWorkspaceOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left transition ${
                        selected
                          ? "bg-teal-50 text-teal-800"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      <div>
                        <p className="text-xs font-semibold">{ws.name}</p>
                        <p className="text-[10px] text-slate-500">{ws.plan}</p>
                      </div>
                      {selected && (
                        <span className="h-1.5 w-1.5 rounded-full bg-teal-600" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="mt-7">
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Workspace
            </p>
            <nav className="mt-2 space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-teal-50 text-teal-800"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <NavIcon name={item.icon} active={isActive} />
                      {item.label}
                    </span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-600" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Bottom Status */}
        <div className="border-t border-zinc-200 pt-4">
          <ApiStatusBadge />
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-zinc-200 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2 text-sm">
            <span className="truncate text-zinc-400">{workspace.name}</span>
            <span className="shrink-0 text-zinc-300">/</span>
            <span className="truncate font-semibold text-zinc-900">{breadcrumb}</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Interactive Search Input */}
            <div className="relative hidden sm:block">
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-500 focus-within:border-teal-600 focus-within:bg-white">
                <svg
                  className="h-4 w-4 text-zinc-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 150)}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && filteredNav.length > 0) {
                      router.push(filteredNav[0].href);
                      setSearchQuery("");
                      setSearchFocused(false);
                    }
                  }}
                  placeholder="Search anything..."
                  className="w-36 bg-transparent text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none md:w-44"
                />
                <kbd className="rounded-md border border-zinc-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-zinc-500">
                  ⌘ K
                </kbd>
              </div>

              {searchFocused && (
                <div className="absolute right-0 z-30 mt-2 w-64 rounded-xl border border-zinc-200 bg-white p-1.5 shadow-lg">
                  {filteredNav.length === 0 ? (
                    <p className="px-3 py-2 text-xs text-zinc-500">
                      No matching pages.
                    </p>
                  ) : (
                    filteredNav.map((item) => (
                      <button
                        key={item.href}
                        type="button"
                        onMouseDown={() => {
                          router.push(item.href);
                          setSearchQuery("");
                          setSearchFocused(false);
                        }}
                        className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-800 hover:bg-teal-50 hover:text-teal-800"
                      >
                        <span>{item.label}</span>
                        <span className="text-[10px] text-zinc-400">{item.href}</span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Interactive Notification Bell */}
            <div className="relative">
              <button
                type="button"
                aria-label="Notifications"
                onClick={() => setNotifOpen((prev) => !prev)}
                className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                {unreadCount > 0 && (
                  <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-teal-600" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 z-30 mt-2 w-80 rounded-2xl border border-zinc-200 bg-white p-3 shadow-lg">
                  <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                    <span className="text-xs font-semibold text-zinc-900">
                      Notifications
                    </span>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          setNotifications((prev) =>
                            prev.map((n) => ({ ...n, unread: false }))
                          )
                        }
                        className="text-[11px] font-medium text-teal-700 hover:underline"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="mt-2 space-y-2">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`rounded-xl p-2.5 text-xs ${
                          n.unread ? "bg-teal-50" : "bg-slate-50"
                        }`}
                      >
                        <p className="font-semibold text-zinc-900">{n.title}</p>
                        <p className="mt-0.5 text-zinc-500">{n.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <AuthNav />
          </div>
        </header>

        {/* Page Body */}
        <main className="min-w-0 flex-1 overflow-x-hidden px-4 py-7 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
