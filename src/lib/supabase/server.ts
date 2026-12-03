import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// The one Supabase client for everything server-side: Server Components,
// Server Actions, and src/lib/projects.ts's reads. For an anonymous
// visitor it behaves as the `anon` role (RLS: published rows only); for
// the signed-in admin, the same client sees/writes everything, because
// the cookie-read session tells Supabase who's asking. No separate
// "admin client" exists — there's nothing to misuse, since the
// `service_role` key never appears anywhere in this app (CLAUDE.md).
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Thrown when called from a Server Component render (cookies
            // are read-only there) rather than a Server Action/Route
            // Handler. Safe to ignore: middleware already refreshes the
            // session on every request before any page renders.
          }
        },
      },
    },
  );
}
