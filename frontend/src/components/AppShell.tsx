"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ApiStatusBadge } from "@/components/ApiStatusBadge";
import { AuthNav } from "@/components/AuthNav";

interface AppShellProps {
  breadcrumb: string;
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { href: "/", label: "Overview", icon: "grid" },
  { href: "/events", label: "Events", icon: "calendar" },
  { href: "/guests", label: "Guests & invitations", icon: "users" },
  { href: "/budget", label: "Budget & vendors", icon: "wallet" },
  { href: "/checkin", label: "Check-in & floor plan", icon: "scan" },
  { href: "/analytics", label: "Analytics", icon: "chart" },
] as const;

function NavIcon({ name, active }: { name: string; active: boolean }) {
  const stroke = active ? "#A59BF7" : "#8E93B0";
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

  return (
    <div className="flex min-h-screen bg-[#F7F8FC] text-[#111322]">
      {/* Dark Navy Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between bg-[#141526] px-4 py-5 text-white lg:flex">
        <div>
          {/* Brand */}
          <Link href="/" className="flex items-center gap-3 px-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#6355F6] to-[#4F3EE8] shadow-md shadow-[#5445EB]/30">
              <svg
                className="h-5 w-5 text-white"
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
              <p className="text-base font-bold tracking-tight text-white">
                EventHub
              </p>
              <p className="text-[11px] text-[#8E93B0]">
                Every Event. One Platform.
              </p>
            </div>
          </Link>

          {/* Workspace Switcher */}
          <div className="mt-6 flex items-center justify-between rounded-xl border border-white/10 bg-[#1C1E35] px-3 py-2.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#272A46] text-[#9EA4C4]">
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
                <p className="text-xs font-semibold text-white">
                  Kantipur Group
                </p>
                <p className="text-[11px] text-[#8E93B0]">
                  Enterprise workspace
                </p>
              </div>
            </div>
            <svg
              className="h-4 w-4 text-[#8E93B0]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>

          {/* Navigation */}
          <div className="mt-7">
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[#6D7291]">
              Workspace
            </p>
            <nav className="mt-2.5 space-y-1">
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
                        ? "bg-[#2B2759] text-white"
                        : "text-[#A7ACC7] hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <NavIcon name={item.icon} active={isActive} />
                      {item.label}
                    </span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#8B7CFF]" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Bottom Status */}
        <div className="border-t border-white/10 pt-4">
          <ApiStatusBadge />
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-[#EAECF2] bg-white px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-[#8E93A8]">Workspace</span>
            <span className="text-[#CBD0DF]">/</span>
            <span className="font-semibold text-[#111322]">{breadcrumb}</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="hidden items-center gap-2 rounded-xl border border-[#E5E7F0] bg-[#F7F8FC] px-3 py-1.5 text-sm text-[#8E93A8] sm:flex">
              <svg
                className="h-4 w-4 text-[#8E93A8]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="text"
                placeholder="Search anything..."
                className="w-36 bg-transparent text-xs text-[#111322] placeholder-[#8E93A8] focus:outline-none md:w-44"
              />
              <kbd className="rounded-md border border-[#E2E5EF] bg-white px-1.5 py-0.5 text-[10px] font-medium text-[#7C8197]">
                ⌘ K
              </kbd>
            </div>

            {/* Notification Bell */}
            <button
              type="button"
              aria-label="Notifications"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5E7F0] bg-white text-[#5B6078] hover:bg-[#F7F8FC]"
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
            </button>

            <AuthNav />
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 px-6 py-7 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
