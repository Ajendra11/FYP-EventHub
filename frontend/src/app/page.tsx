import { ApiStatusBadge } from "@/components/ApiStatusBadge";
import { AuthNav } from "@/components/AuthNav";
import { env } from "@/lib/env";

const MODULES = [
  {
    code: "A",
    title: "Budget & Expense Tracking",
    description: "Automatic categorisation and real-time budget variance alerts.",
  },
  {
    code: "B",
    title: "Guest Management",
    description: "Centralised guest directory with CSV/Excel bulk import.",
  },
  {
    code: "C",
    title: "Invitations & RSVP",
    description: "Personalised emails with tokenised login-free RSVP links.",
  },
  {
    code: "D",
    title: "QR Attendance & Offline Check-In",
    description: "Browser QR scanning with IndexedDB offline queue and auto-sync.",
  },
  {
    code: "E",
    title: "2D Floor Planning",
    description: "Interactive drag-and-drop venue layout designer.",
  },
  {
    code: "F",
    title: "Post-Event Reporting",
    description: "Attendance rate, budget variance, and cost-per-attendee analytics.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <header className="flex flex-col gap-4 border-b border-slate-200 pb-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
              Corporate Event Management System · Nepal
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
              {env.appName}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <ApiStatusBadge />
            <AuthNav />
          </div>
        </header>

        <section className="mt-10">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            Core MVP Modules
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MODULES.map((mod) => (
              <div
                key={mod.code}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50 text-xs font-bold text-indigo-700">
                  {mod.code}
                </span>
                <h3 className="mt-3 text-base font-semibold text-slate-900">
                  {mod.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{mod.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
