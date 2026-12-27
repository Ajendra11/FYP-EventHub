import { AppShell } from "@/components/AppShell";

export default function EventsPage() {
  return (
    <AppShell breadcrumb="Events">
      <h1 className="text-2xl font-bold tracking-tight text-[#111322]">Events</h1>
      <p className="mt-1 text-sm text-[#6E738B]">
        Create and manage corporate events, dates, venues, and assigned coordinators.
      </p>
      <div className="mt-6 rounded-2xl border border-[#EAECF2] bg-white p-8 text-sm text-[#6E738B] shadow-2xs">
        Event CRUD module will be connected here next in Sprint 2.
      </div>
    </AppShell>
  );
}
