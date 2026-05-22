export const USER_ROLES = {
  DISCIPLE: "Disciple",
  SHEPHERD: "Shepherd",
} as const;

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];

export const DEFAULT_USER_ROLE: UserRole = USER_ROLES.DISCIPLE;

export const PENDING_APPLICATION_STATUS = "pending_approval" as const;

/** Routes that only Shepherds (admins) may access. */
export const SHEPHERD_ROUTE_PREFIXES = [
  "/authenticated/applications",
  "/authenticated/ministries",
  "/authenticated/users",
] as const;

export const DISCIPLE_HOME = "/authenticated/my-application";
export const SHEPHERD_HOME = "/authenticated";

export function isShepherd(role: string | null | undefined): boolean {
  return role === USER_ROLES.SHEPHERD;
}

export function isDisciple(role: string | null | undefined): boolean {
  return role === USER_ROLES.DISCIPLE;
}

export function isShepherdRoute(pathname: string): boolean {
  return SHEPHERD_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function homePathForRole(role: string | null | undefined): string {
  return isShepherd(role) ? SHEPHERD_HOME : DISCIPLE_HOME;
}
