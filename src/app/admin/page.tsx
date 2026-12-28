import { authorized, clearSession } from "@/lib/admin";
import { visits } from "@/lib/visits";
import { redirect } from "next/navigation";
import Link from "next/link";
async function logout() {
  "use server";
  await clearSession();
  redirect("/admin/login");
}
async function read(page: number) {
  const db = await visits();
  const total = await db.countDocuments();
  const pages = Math.max(1, Math.ceil(total / 20));
  const current = Math.min(page, pages);
  const rows = await db
    .find()
    .sort({ time: -1, _id: -1 })
    .skip((current - 1) * 20)
    .limit(20)
    .toArray();
  return { rows, total, pages, current };
}
const grid =
  "grid grid-cols-2 md:grid-cols-6 gap-3 p-4 text-sm [overflow-wrap:anywhere]";
export default async function Admin({ searchParams }: PageProps<"/admin">) {
  if (!(await authorized())) redirect("/admin/login");
  const page = Number((await searchParams).page);
  const data = await read(
    Number.isSafeInteger(page) && page > 0 ? page : 1,
  ).catch(() => null);
  return (
    <>
      <div className="mb-8 flex justify-between items-center">
        <h1>
          Total views
          <span className="block text-4xl font-semibold">
            {data?.total.toLocaleString("en-US") ?? "—"}
          </span>
        </h1>
        <form action={logout}>
          <button className="rounded-lg border px-4 py-2">Log out</button>
        </form>
      </div>
      {!data ? (
        <p role="alert">
          Visitor data unavailable. Check the database connection.
        </p>
      ) : (
        <>
          <section className="rounded-2xl border bg-card overflow-hidden">
            <div
              className={grid + " max-md:hidden bg-muted text-muted-foreground"}
            >
              {[
                "IP address",
                "Location",
                "Device",
                "Browser",
                "Referrer",
                "Time (Dhaka)",
              ].map((k) => (
                <span key={k}>{k}</span>
              ))}
            </div>
            {!data.total && <p className="p-6">No views recorded yet.</p>}
            {data.rows.map(({ _id, visitorId, time, details: d }) => (
              <details key={String(_id)} className="border-t">
                <summary className={grid + " cursor-pointer hover:bg-muted"}>
                  {[
                    d.IP,
                    [d.City, d.Country].filter(Boolean).join(", "),
                    d.Device,
                    d.Browser,
                    d.Referrer,
                    time.toLocaleString("en-GB", { timeZone: "Asia/Dhaka" }),
                  ].map((v, i) => (
                    <span key={i} className={i === 0 ? "text-primary" : ""}>
                      {i === 0 ? "▸ " : ""}
                      {v || "Unknown"}
                    </span>
                  ))}
                </summary>
                <dl className="grid gap-4 bg-background p-5 sm:grid-cols-3 text-sm [overflow-wrap:anywhere]">
                  {Object.entries({ "Visitor ID": visitorId, ...d }).map(
                    ([k, v]) => (
                      <div key={k}>
                        <dt className="text-muted-foreground">{k}</dt>
                        <dd>{v || "Unknown"}</dd>
                      </div>
                    ),
                  )}
                </dl>
              </details>
            ))}
          </section>
          <nav className="mt-6 flex justify-center gap-5">
            {data.current > 1 && (
              <Link href={"?page=" + (data.current - 1)}>Previous</Link>
            )}{" "}
            Page {data.current} of {data.pages}{" "}
            {data.current < data.pages && (
              <Link href={"?page=" + (data.current + 1)}>Next</Link>
            )}
          </nav>
        </>
      )}
    </>
  );
}
