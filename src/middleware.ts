import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  return await updateSession(request);
}

// Only /admin needs auth-gating — the public site has nothing to
// protect, and running this on every request would mean an extra
// Supabase round trip per page view for no benefit.
export const config = {
  matcher: ["/admin/:path*"],
};
