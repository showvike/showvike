"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(useGSAP, ScrollTrigger);
export default function ScrollEffects() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    const observer = new ResizeObserver(() => ScrollTrigger.refresh());
    observer.observe(document.getElementById("main")!);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      document
        .querySelectorAll(".folio h2,.folio .reveal,.diagram")
        .forEach((el) =>
          gsap.from(el, {
            y: 26,
            opacity: 0,
            duration: 0.65,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 96%", once: true },
          }),
        );
      gsap.from(".progress", {
        scaleY: 0,
        transformOrigin: "top",
        scrollTrigger: {
          trigger: ".career",
          start: "top 70%",
          end: "bottom 60%",
          scrub: true,
        },
      });
      gsap.to(".orbit svg", {
        rotation: 38,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      const counts = document.querySelectorAll<HTMLElement>("[data-count]");
      counts.forEach((el) => {
        const value = el.dataset.count!;
        const n = value.match(/\d+/)?.[0];
        if (!n) return;
        const state = { number: 0 };
        gsap.to(state, {
          number: Number(n),
          duration: 1.3,
          onUpdate: () => {
            el.textContent = value.replace(n, String(Math.round(state.number)));
          },
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
      return () =>
        counts.forEach((el) => {
          el.textContent = el.dataset.count!;
        });
    });
    mm.add(
      "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
      () => {
        const abort = new AbortController();
        document
          .querySelectorAll<HTMLElement>(".folio .pill,.diagram,.hero,#contact")
          .forEach((el) => {
            const tilt = el.matches(".diagram");
            const target = el.querySelector(".halo") || el;
            const options = { duration: 0.45, ease: "power3.out" };
            const moveX = gsap.quickTo(
              target,
              tilt ? "rotationY" : "x",
              options,
            );
            const moveY = gsap.quickTo(
              target,
              tilt ? "rotationX" : "y",
              options,
            );
            const amount = target !== el ? 120 : tilt ? 10 : 12;
            el.addEventListener(
              "pointermove",
              (e) => {
                const r = el.getBoundingClientRect();
                moveX(((e.clientX - r.left) / r.width - 0.5) * amount);
                moveY(
                  ((e.clientY - r.top) / r.height - 0.5) *
                    amount *
                    (tilt ? -1 : 1),
                );
              },
              { signal: abort.signal },
            );
            el.addEventListener(
              "pointerleave",
              () => {
                moveX(0);
                moveY(0);
              },
              { signal: abort.signal },
            );
          });
        return () => abort.abort();
      },
    );
    return () => {
      observer.disconnect();
      mm.revert();
    };
  }, []);
  return null;
}
