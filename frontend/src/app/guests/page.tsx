import { AppShell } from "@/components/AppShell";

export default function GuestsPage() {
  return (
    <AppShell breadcrumb="Guests & invitations">
      <h1 className="text-2xl font-bold tracking-tight text-[#111322]">
        Guests &amp; invitations
      </h1>
      <p className="mt-1 text-sm text-[#6E738B]">
        Import CSV/Excel guest lists, send personalised email invitations, and track RSVPs.
      </p>
      <div className="mt-6 rounded-2xl border border-[#EAECF2] bg-white p-8 text-sm text-[#6E738B] shadow-2xs">
        Guest management &amp; tokenised RSVP module is scheduled for Sprint 3.
      </div>
    </AppShell>
  );
}
