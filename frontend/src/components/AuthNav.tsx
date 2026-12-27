"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchCurrentUser, logoutUser } from "@/lib/auth";
import type { AuthUser } from "@/types";

export function AuthNav() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    fetchCurrentUser()
      .then((u) => {
        if (active) setUser(u);
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleLogout() {
    await logoutUser();
    setUser(null);
  }

  if (!loaded) return null;

  if (user) {
    return (
      <div className="flex items-center gap-3">
        <span className="text-xs text-slate-600">
          <strong className="text-slate-900">{user.fullName}</strong> ({user.role})
        </span>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
        >
          Log out
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Link
        href="/login"
        className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
      >
        Sign in
      </Link>
      <Link
        href="/register"
        className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700"
      >
        Register
      </Link>
    </div>
  );
}
