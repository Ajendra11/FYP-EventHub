"use client";

import { useState } from "react";
import { AppShell } from "@/components/AppShell";

const EVENTS = [
  "Annual Partner Meet",
  "Kathmandu Tech Town Hall",
  "Q4 Leadership Summit",
];

const ARRIVAL_SERIES = [
  { time: "8:00 AM", count: 14, peak: false },
  { time: "8:30 AM", count: 44, peak: false },
  { time: "9:00 AM", count: 68, peak: true },
  { time: "9:30 AM", count: 40, peak: false },
  { time: "10:00 AM", count: 20, peak: false },
  { time: "10:30 AM", count: 8, peak: false },
];

const FUNNEL_STEPS = [
  { label: "Invited", value: 272, max: 272, color: "bg-[#5445EB]" },
  { label: "Confirmed", value: 220, max: 272, color: "bg-[#7A6DF2]" },
  { label: "Checked in", value: 190, max: 272, color: "bg-[#978DF7]" },
  { label: "Survey responses", value: 108, max: 272, color: "bg-[#B8B0FA]" },
];

const GUEST_GROUPS = [
  {
    group: "Leadership",
    invited: 78,
    confirmed: 72,
    attended: 68,
    rate: "94%",
    satisfaction: "4.8 / 5",
  },
  {
    group: "Enterprise Partners",
    invited: 94,
    confirmed: 76,
    attended: 64,
    rate: "84%",
    satisfaction: "4.7 / 5",
  },
  {
    group: "Regional Teams",
    invited: 64,
    confirmed: 46,
    attended: 38,
    rate: "83%",
    satisfaction: "4.6 / 5",
  },
  {
    group: "Media & VIP Guests",
    invited: 36,
    confirmed: 26,
    attended: 20,
    rate: "77%",
    satisfaction: "4.7 / 5",
  },
];

function downloadCsv(eventName: string) {
  const header = "Guest Group,Invited,Confirmed,Attended,Attendance Rate,Satisfaction\n";
  const rows = GUEST_GROUPS.map(
    (g) => `"${g.group}",${g.invited},${g.confirmed},${g.attended},${g.rate},"${g.satisfaction}"`
  ).join("\n");
  const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${eventName.toLowerCase().replace(/\s+/g, "-")}-analytics.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

export default function AnalyticsPage() {
  const [selectedEvent, setSelectedEvent] = useState(EVENTS[0]);

  return (
    <AppShell breadcrumb="Analytics">
      {/* Page Title Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111322]">
            Analytics
          </h1>
          <p className="mt-1 text-sm text-[#6E738B]">
            Review attendance, engagement and spend after every event.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedEvent}
            onChange={(e) => setSelectedEvent(e.target.value)}
            className="rounded-xl border border-[#E2E5EF] bg-white px-3.5 py-2 text-sm font-medium text-[#1F2338] shadow-2xs focus:border-[#5445EB] focus:outline-none"
          >
            {EVENTS.map((ev) => (
              <option key={ev} value={ev}>
                {ev}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => downloadCsv(selectedEvent)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#5445EB] px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-[#5445EB]/25 hover:bg-[#4636DB]"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Export report
          </button>
        </div>
      </div>

      {/* 4 KPI Stat Cards */}
      <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-[#EAECF2] bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F1EFFF] text-[#5445EB]">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              </svg>
            </span>
            <span className="text-xs font-medium text-[#6E738B]">Attendance rate</span>
          </div>
          <p className="mt-3 text-3xl font-bold tracking-tight text-[#111322]">86%</p>
          <p className="mt-1 text-xs text-[#7D8299]">190 of 220 confirmed guests</p>
        </div>

        <div className="rounded-2xl border border-[#EAECF2] bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F1EFFF] text-[#5445EB]">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            <span className="text-xs font-medium text-[#6E738B]">RSVP conversion</span>
          </div>
          <p className="mt-3 text-3xl font-bold tracking-tight text-[#111322]">81%</p>
          <p className="mt-1 text-xs text-[#7D8299]">220 confirmed of 272 invited</p>
        </div>

        <div className="rounded-2xl border border-[#EAECF2] bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F1EFFF] text-[#5445EB]">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <line x1="2" y1="10" x2="22" y2="10" />
              </svg>
            </span>
            <span className="text-xs font-medium text-[#6E738B]">Cost per attendee</span>
          </div>
          <p className="mt-3 text-3xl font-bold tracking-tight text-[#111322]">NPR 3,840</p>
          <p className="mt-1 text-xs text-[#7D8299]">NPR 729,600 final spend</p>
        </div>

        <div className="rounded-2xl border border-[#EAECF2] bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F1EFFF] text-[#5445EB]">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                <polyline points="17 6 23 6 23 12" />
              </svg>
            </span>
            <span className="text-xs font-medium text-[#6E738B]">Guest satisfaction</span>
          </div>
          <p className="mt-3 text-3xl font-bold tracking-tight text-[#111322]">4.7 / 5</p>
          <p className="mt-1 text-xs text-[#7D8299]">Based on 108 survey responses</p>
        </div>
      </section>

      {/* Middle Charts Row */}
      <section className="mt-6 grid gap-5 lg:grid-cols-12">
        {/* Attendance Over Time Bar Chart */}
        <div className="rounded-2xl border border-[#EAECF2] bg-white p-6 shadow-2xs lg:col-span-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-[#111322]">
                Attendance over time
              </h2>
              <p className="mt-0.5 text-xs text-[#7D8299]">
                {selectedEvent} · check-ins by half hour
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E5EF] bg-white px-3 py-1.5 text-xs font-medium text-[#373B53]">
              Nepal time (NPT)
            </span>
          </div>

          <div className="mt-6 flex gap-4">
            {/* Y-Axis Labels */}
            <div className="flex h-52 flex-col justify-between pb-6 text-[11px] text-[#8E93A8]">
              <span>80</span>
              <span>60</span>
              <span>40</span>
              <span>20</span>
              <span>0</span>
            </div>

            {/* Bars + Grid */}
            <div className="relative flex flex-1 flex-col">
              <div className="relative flex h-48 items-end justify-around border-b border-[#EAECF2] px-2">
                {/* Horizontal gridlines */}
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
                  <div className="border-t border-[#F1F3F9]" />
                  <div className="border-t border-[#F1F3F9]" />
                  <div className="border-t border-[#F1F3F9]" />
                  <div className="border-t border-[#F1F3F9]" />
                  <div />
                </div>

                {ARRIVAL_SERIES.map((slot) => {
                  const heightPct = Math.round((slot.count / 80) * 100);
                  return (
                    <div
                      key={slot.time}
                      className="relative z-10 flex h-full w-10 flex-col items-center justify-end sm:w-12"
                      title={`${slot.time}: ${slot.count} check-ins`}
                    >
                      <div
                        style={{ height: `${heightPct}%` }}
                        className={`w-full rounded-t-lg transition-all ${
                          slot.peak
                            ? "bg-[#5445EB] shadow-md shadow-[#5445EB]/25"
                            : slot.count >= 40
                              ? "bg-[#978BF5]"
                              : "bg-[#B7AFFA]"
                        }`}
                      />
                    </div>
                  );
                })}
              </div>

              <div className="mt-2.5 flex justify-around px-2 text-[11px] text-[#7D8299]">
                {ARRIVAL_SERIES.map((slot) => (
                  <span key={slot.time} className="w-14 text-center">
                    {slot.time}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Peak Arrival Callout */}
          <div className="mt-5 flex items-center gap-2 rounded-xl bg-[#F3F1FF] px-4 py-2.5 text-xs font-medium text-[#4636DB]">
            <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
              <polyline points="17 6 23 6 23 12" />
            </svg>
            Peak arrival window: 9:00–9:30 AM · 68 check-ins
          </div>
        </div>

        {/* Attendance Funnel */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#EAECF2] bg-white p-6 shadow-2xs lg:col-span-4">
          <div>
            <h2 className="text-base font-semibold text-[#111322]">
              Attendance funnel
            </h2>
            <p className="mt-0.5 text-xs text-[#7D8299]">
              From invitation to check-in
            </p>

            <div className="mt-6 space-y-5">
              {FUNNEL_STEPS.map((step) => {
                const widthPct = Math.round((step.value / step.max) * 100);
                return (
                  <div key={step.label}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#2E3247]">{step.label}</span>
                      <span className="font-semibold text-[#111322]">{step.value}</span>
                    </div>
                    <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#F1F2F8]">
                      <div
                        style={{ width: `${widthPct}%` }}
                        className={`h-full rounded-full ${step.color}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="mt-6 border-t border-[#F1F3F9] pt-4 text-xs text-[#7D8299]">
            70% of invitees attended the event.
          </p>
        </div>
      </section>

      {/* Bottom Table: Performance by Guest Group */}
      <section className="mt-6 rounded-2xl border border-[#EAECF2] bg-white shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-5">
          <div>
            <h2 className="text-base font-semibold text-[#111322]">
              Performance by guest group
            </h2>
            <p className="mt-0.5 text-xs text-[#7D8299]">
              Attendance and feedback for {selectedEvent}
            </p>
          </div>
          <button
            type="button"
            onClick={() => downloadCsv(selectedEvent)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E2E5EF] bg-white px-3.5 py-2 text-xs font-semibold text-[#1F2338] hover:bg-[#F7F8FC]"
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download CSV
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-y border-[#EAECF2] bg-[#FAFBFD] text-[11px] font-semibold uppercase tracking-wider text-[#7D8299]">
                <th className="px-6 py-3">Guest group</th>
                <th className="px-6 py-3">Invited</th>
                <th className="px-6 py-3">Confirmed</th>
                <th className="px-6 py-3">Attended</th>
                <th className="px-6 py-3">Attendance rate</th>
                <th className="px-6 py-3">Satisfaction</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F3F9]">
              {GUEST_GROUPS.map((row) => (
                <tr key={row.group} className="hover:bg-[#FAFBFD]">
                  <td className="px-6 py-4 font-semibold text-[#111322]">
                    {row.group}
                  </td>
                  <td className="px-6 py-4 text-[#434861]">{row.invited}</td>
                  <td className="px-6 py-4 text-[#434861]">{row.confirmed}</td>
                  <td className="px-6 py-4 text-[#434861]">{row.attended}</td>
                  <td className="px-6 py-4 font-medium text-[#5445EB]">
                    {row.rate}
                  </td>
                  <td className="px-6 py-4 text-[#434861]">{row.satisfaction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AppShell>
  );
}
