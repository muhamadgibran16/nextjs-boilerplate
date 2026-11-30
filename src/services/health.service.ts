import { api } from "@/lib/api/client";
import type { HealthStatus } from "@/types";

export const healthService = {
  check: () => api.get<HealthStatus>("/health"),
};
