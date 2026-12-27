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
      <div className="flex items-center gap-2.5">
        <div className="hidden text-right sm:block">
          <p className="text-xs font-semibold text-zinc-900">{user.fullName}</p>
          <p className="text-[10px] font-medium text-zinc-500">{user.role}</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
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
        className="rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
      >
        Sign in
      </Link>
      <Link
        href="/register"
        className="rounded-xl bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-zinc-800"
      >
        Register
      </Link>
    </div>
  );
}
