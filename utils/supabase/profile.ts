import type { SupabaseClient } from "@supabase/supabase-js";
import { DEFAULT_USER_ROLE, PENDING_APPLICATION_STATUS } from "@/lib/auth/roles";

export type ServantProfileInput = {
  userId: string;
  firstName: string;
  middleName?: string | null;
  lastName: string;
  mobileNumber: string;
  email: string;
  birthdate: string;
  role?: string;
};

export type ServantSignupInput = ServantProfileInput & {
  ministryId: string;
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
        role: profile.role ?? DEFAULT_USER_ROLE,
      },
      { onConflict: "id" },
    )
    .select()
    .single();

  return { data, error };
}

export async function createPendingApplication(
  supabase: SupabaseClient,
  userId: string,
  ministryId: string,
) {
  const { data: existing } = await supabase
    .from("applications")
    .select("id")
    .eq("user_id", userId)
    .maybeSingle();

  if (existing) {
    return { data: existing, error: null, created: false as const };
  }

  const { data, error } = await supabase
    .from("applications")
    .insert({
      user_id: userId,
      ministry_id: ministryId,
      status: PENDING_APPLICATION_STATUS,
      notes: null,
    })
    .select()
    .single();

  return { data, error, created: true as const };
}

/** Profile + servant application after sign-up or email confirmation. */
export async function completeServantSignup(
  supabase: SupabaseClient,
  input: ServantSignupInput,
) {
  const { error: profileError } = await upsertServantProfile(supabase, input);
  if (profileError) {
    return { error: profileError, profile: null, application: null };
  }

  const { data: application, error: applicationError } = await createPendingApplication(
    supabase,
    input.userId,
    input.ministryId,
  );

  if (applicationError) {
    return { error: applicationError, profile: null, application: null };
  }

  return { error: null, profile: input, application };
}
