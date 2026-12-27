import { AppShell } from "@/components/AppShell";

export default function BudgetPage() {
  return (
    <AppShell breadcrumb="Budget & vendors">
      <h1 className="text-2xl font-bold tracking-tight text-[#111322]">
        Budget &amp; vendors
      </h1>
      <p className="mt-1 text-sm text-[#6E738B]">
        Allocate event budgets in NPR, track expenses with variance alerts, and coordinate vendors.
      </p>
      <div className="mt-6 rounded-2xl border border-[#EAECF2] bg-white p-8 text-sm text-[#6E738B] shadow-2xs">
        Budget &amp; expense tracking module is up next in Sprint 2.
      </div>
    </AppShell>
  );
}
