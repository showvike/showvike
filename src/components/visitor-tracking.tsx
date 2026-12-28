"use client";
import { useEffect, useState } from "react";

const key = "portfolio-analytics";
let recorded = false;
function record() {
  if (recorded || process.env.NODE_ENV !== "production") return;
  recorded = true;
  try {
    const visitorId = localStorage.getItem("visitor-id") || crypto.randomUUID();
    localStorage.setItem("visitor-id", visitorId);
    const params = new URLSearchParams(location.search);
    void fetch("/api/visits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        consent: true,
        visitorId,
        screen: screen.width + " × " + screen.height,
        viewport: innerWidth + " × " + innerHeight,
        ratio: String(devicePixelRatio),
        language: navigator.language,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        scheme: matchMedia("(prefers-color-scheme: dark)").matches
          ? "Dark"
          : "Light",
        referrer: document.referrer ? new URL(document.referrer).hostname : "",
        ...Object.fromEntries(
          ["source", "medium", "campaign", "term", "content", "id"].map((k) => [
            "utm_" + k,
            params.get("utm_" + k)?.slice(0, 256),
          ]),
        ),
      }),
    }).catch(() => {});
  } catch {
    /* Storage can be disabled. */
  }
}
export function VisitorTracking() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    try {
      const choice = localStorage.getItem(key);
      if (choice === "yes") record();
      else if (!choice) queueMicrotask(() => setOpen(true));
    } catch {}
  }, []);
  function choose(value: string) {
    setOpen(false);
    try {
      localStorage.setItem(key, value);
      if (value === "yes") record();
      else localStorage.removeItem("visitor-id");
    } catch {}
  }
  return (
    <div className="text-center text-sm text-muted-foreground pb-4">
      <button onClick={() => setOpen(true)}>Analytics preferences</button>
      {open && (
        <aside className="fixed bottom-3 right-3 z-40 w-[min(22rem,94vw)] max-h-[55vh] overflow-auto rounded-2xl border bg-card p-4 text-left shadow-xl">
          <strong className="text-foreground">Allow visitor analytics?</strong>
          <details>
            <summary className="cursor-pointer py-1">
              Includes IP and device data, kept indefinitely
            </summary>
            <p className="my-3">
              With permission, I store each view indefinitely, including your
              full IP, approximate location, browser and device details, display
              settings, language, timezone, referring site and campaign tags. A
              local browser ID links repeat visits. You can stop future tracking
              in Analytics preferences.
            </p>
          </details>
          <div className="flex gap-5 text-primary">
            <button onClick={() => choose("no")}>Decline</button>
            <button onClick={() => choose("yes")}>Allow</button>
          </div>
        </aside>
      )}
    </div>
  );
}
