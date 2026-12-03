import type { Metadata } from "next";
import { signIn } from "./actions";

export const metadata: Metadata = { title: "Sign in · Admin" };

export default async function LoginPage({
  searchParams,
}: PageProps<"/admin/login">) {
  const sp = await searchParams;
  const error = typeof sp.error === "string" ? sp.error : undefined;

  return (
    <div className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-6 px-5">
      <h1 className="text-2xl font-bold">Sign in</h1>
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
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="border-border bg-surface min-h-11 rounded-[10px] border px-3"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="password" className="text-sm font-medium">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="border-border bg-surface min-h-11 rounded-[10px] border px-3"
          />
        </div>
        <button
          type="submit"
          className="bg-accent text-on-accent min-h-11 rounded-[10px] font-semibold"
        >
          Sign in
        </button>
      </form>
    </div>
  );
}
