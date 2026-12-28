import { redirect } from "next/navigation";
import { authorized, authenticate } from "@/lib/admin";
async function login(data: FormData) {
  "use server";
  redirect((await authenticate(data)) ? "/admin" : "/admin/login?error=1");
}
export default async function Login({
  searchParams,
}: PageProps<"/admin/login">) {
  if (await authorized()) redirect("/admin");
  return (
    <form
      action={login}
      className="mx-auto mt-[12vh] max-w-sm space-y-6 rounded-2xl border bg-card p-7"
    >
      <h1 className="text-2xl font-semibold">Admin sign in</h1>
      <label className="block">
        Email
        <input
          className="mt-2 block w-full rounded-lg border bg-background p-3"
          type="email"
          name="email"
          autoComplete="username"
          required
        />
      </label>
      <label className="block">
        Password
        <input
          className="mt-2 block w-full rounded-lg border bg-background p-3"
          type="password"
          name="password"
          autoComplete="current-password"
          maxLength={512}
          required
        />
      </label>
      {(await searchParams).error && (
        <p role="alert">Sign-in failed. Check your credentials.</p>
      )}
      <button className="w-full rounded-lg bg-primary p-3 font-semibold text-primary-foreground">
        Sign in
      </button>
    </form>
  );
}
