export const ROUTES = {
  home: "/",
  dashboard: "/dashboard",
  login: "/login",
} as const;

export const NAV_ITEMS = [
  { label: "Home", href: ROUTES.home },
  { label: "Dashboard", href: ROUTES.dashboard },
] as const;

export const DASHBOARD_NAV_ITEMS = [{ label: "Overview", href: ROUTES.dashboard }] as const;
