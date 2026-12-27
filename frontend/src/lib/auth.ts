import { env } from "./env";
import type { AuthUser, UserRole } from "@/types";

interface AuthResponse {
  status: string;
  user: AuthUser;
}

async function parseResponse<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data as T;
}

export async function registerUser(payload: {
  fullName: string;
  organizationName?: string;
  email: string;
  password: string;
  role: UserRole;
}): Promise<AuthUser> {
  const res = await fetch(`${env.apiUrl}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  const data = await parseResponse<AuthResponse>(res);
  return data.user;
}

export async function loginUser(payload: {
  email: string;
  password: string;
}): Promise<AuthUser> {
  const res = await fetch(`${env.apiUrl}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  const data = await parseResponse<AuthResponse>(res);
  return data.user;
}

export async function logoutUser(): Promise<void> {
  const res = await fetch(`${env.apiUrl}/auth/logout`, {
    method: "POST",
    credentials: "include",
  });
  await parseResponse(res);
}

export async function fetchCurrentUser(): Promise<AuthUser | null> {
  const res = await fetch(`${env.apiUrl}/auth/me`, {
    credentials: "include",
    cache: "no-store",
  });
  if (res.status === 401) return null;
  const data = await parseResponse<AuthResponse>(res);
  return data.user;
}
