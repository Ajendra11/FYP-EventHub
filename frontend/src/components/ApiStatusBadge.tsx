"use client";

import { useEffect, useState } from "react";
import { fetchApiHealth } from "@/lib/api";

type StatusState = "checking" | "online" | "offline";

export function ApiStatusBadge() {
  const [status, setStatus] = useState<StatusState>("checking");

  useEffect(() => {
    let active = true;
    fetchApiHealth()
      .then((data) => {
        if (active && data.status === "ok") {
          setStatus("online");
        }
      })
      .catch(() => {
        if (active) {
          setStatus("offline");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const styles: Record<StatusState, string> = {
    checking: "bg-slate-100 text-slate-700 border-slate-200",
    online: "bg-emerald-50 text-emerald-700 border-emerald-200",
    offline: "bg-amber-50 text-amber-700 border-amber-200",
  };

  const labels: Record<StatusState, string> = {
    checking: "Checking API...",
    online: "Backend API Connected",
    offline: "Backend API Offline (run backend on :5001)",
  };

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${styles[status]}`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          status === "online"
            ? "bg-emerald-500"
            : status === "offline"
              ? "bg-amber-500"
              : "bg-slate-400"
        }`}
      />
      {labels[status]}
    </span>
  );
}
