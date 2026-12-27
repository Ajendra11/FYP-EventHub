import { AppShell } from "@/components/AppShell";

export default function CheckinPage() {
  return (
    <AppShell breadcrumb="Check-in & floor plan">
      <h1 className="text-2xl font-bold tracking-tight text-[#111322]">
        Check-in &amp; floor plan
      </h1>
      <p className="mt-1 text-sm text-[#6E738B]">
        Offline-capable QR check-in scanner with IndexedDB sync and 2D floor planning.
      </p>
      <div className="mt-6 rounded-2xl border border-[#EAECF2] bg-white p-8 text-sm text-[#6E738B] shadow-2xs">
        Offline QR check-in PoC spike (Sprint 2) and 2D Floor Planner (Sprint 5) live here.
      </div>
    </AppShell>
  );
}
