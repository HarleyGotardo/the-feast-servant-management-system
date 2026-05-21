import type { SupabaseClient } from "@supabase/supabase-js";

export async function findAuthUserIdByEmail(
  admin: SupabaseClient,
  email: string,
): Promise<string | null> {
  const normalized = email.trim().toLowerCase();
  let page = 1;

  while (page) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 });

    if (error) {
      throw error;
    }

    const match = data.users.find((user) => user.email?.toLowerCase() === normalized);
    if (match?.id) {
      return match.id;
    }

    page = data.nextPage ?? 0;
  }

  return null;
}
