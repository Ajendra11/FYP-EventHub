import Link from "next/link";
import { AppShell } from "@/components/AppShell";

const MODULES = [
  {
    code: "A",
    title: "Budget & Expense Tracking",
    description: "Automatic categorisation and real-time budget variance alerts.",
    href: "/budget",
    status: "Sprint 2",
  },
  {
    code: "B",
    title: "Guest Management",
    description: "Centralised guest directory with CSV/Excel bulk import.",
    href: "/guests",
    status: "Sprint 3",
  },
  {
    code: "C",
    title: "Invitations & RSVP",
    description: "Personalised emails with tokenised login-free RSVP links.",
    href: "/guests",
    status: "Sprint 3",
  },
  {
    code: "D",
    title: "QR Attendance & Offline Check-In",
    description: "Browser QR scanning with IndexedDB offline queue and auto-sync.",
    href: "/checkin",
    status: "Sprint 2–4",
  },
  {
    code: "E",
    title: "2D Floor Planning",
    description: "Interactive drag-and-drop venue layout designer.",
    href: "/checkin",
    status: "Sprint 5",
  },
  {
    code: "F",
    title: "Post-Event Analytics & Reporting",
    description: "Attendance rate, budget variance, and cost-per-attendee analytics.",
    href: "/analytics",
    status: "Preview Live",
  },
];

export default function Home() {
  return (
    <AppShell breadcrumb="Overview">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111322]">
            Workspace Overview
          </h1>
          <p className="mt-1 text-sm text-[#6E738B]">
            Plan, coordinate, and evaluate corporate events across Kantipur Group.
          </p>
        </div>

        <Link
          href="/analytics"
          className="inline-flex items-center gap-2 rounded-xl bg-[#5445EB] px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-[#5445EB]/25 hover:bg-[#4636DB]"
        >
          View Analytics Dashboard
        </Link>
      </div>

      {/* Quick Metrics */}
      <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-[#EAECF2] bg-white p-5 shadow-2xs">
          <p className="text-xs font-medium text-[#6E738B]">Active Events</p>
          <p className="mt-2 text-3xl font-bold text-[#111322]">3</p>
          <p className="mt-1 text-xs text-[#7D8299]">Annual Partner Meet upcoming</p>
        </div>
        <div className="rounded-2xl border border-[#EAECF2] bg-white p-5 shadow-2xs">
          <p className="text-xs font-medium text-[#6E738B]">Confirmed Guests</p>
          <p className="mt-2 text-3xl font-bold text-[#111322]">220</p>
          <p className="mt-1 text-xs text-[#7D8299]">81% RSVP conversion rate</p>
        </div>
        <div className="rounded-2xl border border-[#EAECF2] bg-white p-5 shadow-2xs">
          <p className="text-xs font-medium text-[#6E738B]">Allocated Budget</p>
          <p className="mt-2 text-3xl font-bold text-[#111322]">NPR 850k</p>
          <p className="mt-1 text-xs text-[#7D8299]">NPR 729,600 tracked spend</p>
        </div>
        <div className="rounded-2xl border border-[#EAECF2] bg-white p-5 shadow-2xs">
          <p className="text-xs font-medium text-[#6E738B]">Offline Sync Engine</p>
          <p className="mt-2 text-3xl font-bold text-[#5445EB]">Ready</p>
          <p className="mt-1 text-xs text-[#7D8299]">RBAC &amp; PostgreSQL connected</p>
        </div>
      </section>

      {/* Core MVP Modules */}
      <section className="mt-8">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#7D8299]">
          Core MVP Modules
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((mod) => (
            <Link
              key={mod.code}
              href={mod.href}
              className="group rounded-2xl border border-[#EAECF2] bg-white p-5 shadow-2xs transition hover:border-[#5445EB]/40 hover:shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#F1EFFF] text-xs font-bold text-[#5445EB]">
                  {mod.code}
                </span>
                <span className="rounded-full bg-[#F7F8FC] px-2.5 py-0.5 text-[11px] font-medium text-[#6E738B]">
                  {mod.status}
                </span>
              </div>
              <h3 className="mt-3.5 text-base font-semibold text-[#111322] group-hover:text-[#5445EB]">
                {mod.title}
              </h3>
              <p className="mt-1 text-sm text-[#6E738B]">{mod.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
