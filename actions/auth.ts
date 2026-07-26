import supabase from "@/lib/supabase/clients";

export async function signUp(
  email: string,
  password: string,
  fullName: string,
  university: string
) {
  return await supabase.auth.signUp({
    email,
    password,
    options: {
        emailRedirectTo: "http://localhost:3000/login",
        data: {
            full_name: fullName,
            university: university,
            accepted_terms: true,
            accepted_privacy_policy: true,
        },
    },
  });
}

export async function signIn(email: string, password: string) {
  return await supabase.auth.signInWithPassword({
    email,
    password,
  });
}
export async function getProfile(userId: string) {
  return await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();
}
export async function signOut() {
  return await supabase.auth.signOut();
}

