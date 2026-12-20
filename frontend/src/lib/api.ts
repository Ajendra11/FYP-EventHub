import { env } from "./env";
import type { HealthResponse } from "@/types";

export async function fetchApiHealth(): Promise<HealthResponse> {
  const response = await fetch(`${env.apiUrl}/health`, {
    credentials: "include",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`API health check failed (${response.status})`);
  }

  return response.json();
}
