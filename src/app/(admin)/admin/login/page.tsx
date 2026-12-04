import type { Metadata } from "next";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { signIn } from "./actions";

export const metadata: Metadata = { title: "Sign in · Admin" };

// Mockup: AdminLogin.dc.html — a centered card on the surface
// background, a JK badge, a short note that sign-ups are off, and a
// link back to the public site below the card.
export default async function LoginPage({
  searchParams,
}: PageProps<"/admin/login">) {
  const sp = await searchParams;
  const error = typeof sp.error === "string" ? sp.error : undefined;

  return (
    <div className="bg-surface relative flex min-h-screen flex-col items-center justify-center gap-5 px-5 py-6">
      <div className="absolute top-3 right-3">
        <ThemeToggle />
      </div>

      <div className="border-border bg-bg flex w-full max-w-[400px] flex-col gap-5 rounded-2xl border p-[22px] pt-7">
        <div className="flex flex-col items-start gap-3.5">
          <span className="bg-accent text-on-accent font-display flex size-10 items-center justify-center rounded-[10px] text-base font-bold">
            JK
          </span>
          <div>
            <h1 className="font-display text-[26px] tracking-tight">
              Admin sign in
            </h1>
            <p className="text-muted mt-1.5 text-[15px] leading-normal">
              Manage the projects on your portfolio.
            </p>
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="border-danger-border bg-danger-bg text-danger rounded-[10px] border px-3 py-2 text-sm"
          >
            {error}
          </p>
        )}

        <form action={signIn} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-sm font-semibold">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="border-border bg-bg h-12 rounded-[10px] border px-3.5 text-base"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-sm font-semibold">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="border-border bg-bg h-12 rounded-[10px] border px-3.5 text-base"
            />
          </div>
          <button
            type="submit"
            className="bg-accent text-on-accent mt-1 min-h-11 rounded-[10px] p-3.5 text-center font-semibold"
          >
            Sign in
          </button>
        </form>

        <p className="bg-surface text-muted rounded-[10px] px-3.5 py-3 text-[13px] leading-normal">
          Sign-ups are turned off. Only the site owner has an account.
        </p>
      </div>

      <Link
        href="/"
        className="text-muted min-h-11 content-center text-[15px] font-medium"
      >
        ← Back to portfolio
      </Link>
    </div>
  );
}
