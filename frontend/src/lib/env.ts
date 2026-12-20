export const env = {
  appName: process.env.NEXT_PUBLIC_APP_NAME || "EventHub",
  apiUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api",
} as const;
