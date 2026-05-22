import type { UserRole } from "@/lib/auth/roles";

export type ApplicationStatus =
  | "pending_approval"
  | "pending"
  | "approved"
  | "rejected"
  | "withdrawn";

export type Ministry = {
  id: string;
  created_at: string;
  name: string;
  description: string;
};

export type UserProfile = {
  id: string;
  created_at: string;
  first_name: string;
  last_name: string;
  middle_name: string | null;
  mobile_number: string;
  email_address: string | null;
  birthdate: string;
  role: UserRole;
};

export type Application = {
  id: number;
  created_at: string;
  user_id: string;
  status: ApplicationStatus;
  notes: string | null;
  ministry_id: string;
};

export type UserMinistry = {
  id: number;
  created_at: string;
  user_id: string;
  ministry_id: string;
};

export type ApplicationWithRelations = Application & {
  ministries: Pick<Ministry, "id" | "name" | "description"> | null;
  users: Pick<UserProfile, "id" | "first_name" | "last_name" | "email_address"> | null;
};

export type UserMinistryWithRelations = UserMinistry & {
  ministries: Pick<Ministry, "id" | "name"> | null;
  users: Pick<UserProfile, "id" | "first_name" | "last_name"> | null;
};

export type UserWithMinistries = UserProfile & {
  users_ministries: Array<{
    id: number;
    ministry_id: string;
    ministries: Pick<Ministry, "id" | "name"> | null;
  }>;
};

/** Statuses Shepherds can set when managing applications. */
export const SHEPHERD_APPLICATION_STATUSES: ApplicationStatus[] = [
  "pending_approval",
  "approved",
  "rejected",
  "withdrawn",
];

export const APPLICATION_STATUS_LABELS: Record<string, string> = {
  pending_approval: "Pending approval",
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
  withdrawn: "Withdrawn",
};
