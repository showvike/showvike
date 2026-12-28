"use client";
import { lazy, Suspense, useEffect, useState } from "react";
const ScrollEffects = lazy(() => import("./scroll-effects"));
export function Choreography() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const root = document.getElementById("top")!;
    if (!location.hash && !window.scrollY) {
      root.classList.add("entered");
    }
    const abort = new AbortController();
    function start() {
      abort.abort();
      setReady(true);
    }
    for (const event of ["pointermove", "scroll", "keydown", "touchstart"])
      window.addEventListener(event, start, {
        signal: abort.signal,
        passive: true,
      });
    const timer = setTimeout(start, location.hash ? 0 : 2400);
    return () => {
      abort.abort();
      clearTimeout(timer);
    };
  }, []);
  return (
    <>
      {ready && (
        <Suspense fallback={null}>
          <ScrollEffects />
        </Suspense>
      )}
      <div aria-hidden="true" className="loader">
        {Array.from("SMO.").map((c) => (
          <span key={c}>{c}</span>
        ))}
      </div>
    </>
  );
}
