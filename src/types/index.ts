export type ApiResponse<T> = {
  data: T;
  message?: string;
};

export type HealthStatus = {
  status: "ok";
  timestamp: string;
};

// TODO: sesuaikan dengan response `/auth/me` dari backend.
export type User = {
  id: string;
  name: string;
  email: string;
  role?: string;
};

export type Session = {
  user: User;
};
