"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "@/lib/gsap";

/* A full-viewport still of the house exterior (the same view the video
   opens on) holds the screen while the walkthrough buffers. Scroll is
   locked so the experience always begins from frame 0; the fade-out lands
   on the identical first frame — no cut. Self-contained: reads the
   `.preloader` / `.preloader-content` / `.preloader-fill` markup already
   rendered by DesktopExperience and owns document.body.style.overflow for
   the duration of the load. */
export function usePreloader(
  rootRef: RefObject<HTMLElement | null>,
  videoRef: RefObject<HTMLVideoElement | null>
) {
  useEffect(() => {
    const section = rootRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let removePreloader = () => {};

    const ctx = gsap.context(() => {
      const preloader = section.querySelector<HTMLElement>(".preloader");
      const preContent = section.querySelector<HTMLElement>(".preloader-content");
      const preFill = section.querySelector<HTMLElement>(".preloader-fill");
      if (!preloader || !preContent || !preFill) return;

      document.body.style.overflow = "hidden";
      const t0 = performance.now();

      gsap.to(preContent, {
        opacity: 1,
        duration: reduce ? 0.2 : 1,
        delay: 0.15,
        ease: "power2.out",
      });

      /* Enough of the head of the video to scrub the opening without
         stalling — the rest keeps buffering behind the experience. */
      const READY_SECONDS = 5;
      let preDone = false;

      const bufferedFromStart = () => {
        try {
          for (let i = 0; i < video.buffered.length; i++) {
            if (video.buffered.start(i) <= 0.1) return video.buffered.end(i);
          }
        } catch {
          /* buffered ranges can throw mid-load */
        }
        return 0;
      };

      const finish = () => {
        if (preDone) return;
        preDone = true;
        window.clearInterval(prePoll);
        window.clearTimeout(preFailsafe);
        gsap.to(preFill, { scaleX: 1, duration: 0.25, ease: "power1.out" });
        // Hold briefly so a fast load still reads as a deliberate opening.
        const elapsed = performance.now() - t0;
        gsap.to(preloader, {
          autoAlpha: 0,
          duration: reduce ? 0.2 : 1.1,
          delay: Math.max(0.3, (1100 - elapsed) / 1000),
          ease: "power2.inOut",
          onComplete: () => {
            document.body.style.overflow = "";
          },
        });
      };

      const onBuffer = () => {
        if (preDone) return;
        const p = Math.min(bufferedFromStart() / READY_SECONDS, 1);
        gsap.to(preFill, {
          scaleX: p,
          duration: 0.3,
          ease: "power1.out",
          overwrite: "auto",
        });
        if (p >= 1 && video.readyState >= 3) finish();
      };

      video.addEventListener("progress", onBuffer);
      video.addEventListener("canplaythrough", onBuffer);
      video.addEventListener("loadeddata", onBuffer);
      // Some engines fire `progress` sparsely — poll as a backstop.
      const prePoll = window.setInterval(onBuffer, 250);
      // Never trap the visitor behind a stalled network.
      const preFailsafe = window.setTimeout(finish, 10000);
      onBuffer();

      removePreloader = () => {
        window.clearInterval(prePoll);
        window.clearTimeout(preFailsafe);
        video.removeEventListener("progress", onBuffer);
        video.removeEventListener("canplaythrough", onBuffer);
        video.removeEventListener("loadeddata", onBuffer);
        document.body.style.overflow = "";
      };
    }, rootRef);

    return () => {
      removePreloader();
      ctx.revert();
    };
  }, [rootRef, videoRef]);
}
