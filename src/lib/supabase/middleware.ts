import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// Layer 1 of the three the spec asks for (middleware, a check inside
// every Server Action, and RLS) — the one that runs before a signed-out
// visitor ever sees an /admin page at all. A Server Action re-checking
// the user again (layer 2) still matters: middleware only guards page
// *navigations* through this matcher, not a request sent straight at a
// Server Action's endpoint.
export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          // Refreshed auth cookies have to land on both the incoming
          // request (so this same pass sees them) and the outgoing
          // response (so the browser keeps them) — hence rebuilding
          // `supabaseResponse` here instead of mutating one object.
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // Never trust a cached/local session object — getUser() actually asks
  // Supabase Auth to validate it, which is what makes this check real.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;
  const isLoginPage = pathname === "/admin/login";

  if (!user && pathname.startsWith("/admin") && !isLoginPage) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    return NextResponse.redirect(url);
  }

  if (user && isLoginPage) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
