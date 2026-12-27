export type UserRole = "ORGANIZER_ADMIN" | "EVENT_COORDINATOR" | "FINANCE";

export interface HealthResponse {
  status: string;
  service: string;
  database?: "connected" | "disconnected";
  environment: string;
  uptime: number;
  timestamp: string;
}

export interface AuthUser {
  id: string;
  fullName: string;
  organizationName?: string;
  email: string;
  role: UserRole;
  permissions?: string[];
  createdAt: string;
}
