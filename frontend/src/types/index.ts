export type UserRole = "ORGANIZER_ADMIN" | "EVENT_COORDINATOR" | "FINANCE";

export interface HealthResponse {
  status: string;
  service: string;
  environment: string;
  uptime: number;
  timestamp: string;
}
