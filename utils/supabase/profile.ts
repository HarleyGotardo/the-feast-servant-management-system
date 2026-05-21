import type { SupabaseClient } from "@supabase/supabase-js";

export type ServantProfileInput = {
  userId: string;
  firstName: string;
  middleName?: string | null;
  lastName: string;
  mobileNumber: string;
  email: string;
  birthdate: string;
};

/** Normalize HTML date input (YYYY-MM-DD) without timezone drift. */
export function toBirthdateOnly(birthdate: string): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(birthdate)) {
    return birthdate;
  }
  return new Date(birthdate).toISOString().split("T")[0];
}

export async function upsertServantProfile(
  supabase: SupabaseClient,
  profile: ServantProfileInput,
) {
  const { data, error } = await supabase
    .from("users")
    .upsert(
      {
        id: profile.userId,
        first_name: profile.firstName,
        middle_name: profile.middleName || null,
        last_name: profile.lastName,
        mobile_number: profile.mobileNumber,
        email_address: profile.email,
        birthdate: toBirthdateOnly(profile.birthdate),
      },
      { onConflict: "id" },
    )
    .select()
    .single();

  return { data, error };
}
