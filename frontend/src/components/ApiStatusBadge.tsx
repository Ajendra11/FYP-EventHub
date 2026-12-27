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

  const labels: Record<StatusState, string> = {
    checking: "Checking API...",
    online: "API & DB Connected",
    offline: "API Offline (:5001)",
  };

  return (
    <div className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-zinc-600">
      <span
        className={`h-2 w-2 rounded-full ${
          status === "online"
            ? "bg-emerald-500"
            : status === "offline"
              ? "bg-amber-500"
              : "bg-zinc-400"
        }`}
      />
      <span>{labels[status]}</span>
    </div>
  );
}
