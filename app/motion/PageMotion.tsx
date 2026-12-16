"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { animateIntro, animateSections } from "./animations";
import { setupCursor, setupGallery, setupHeader } from "./interactions";

const allowMotion = "(prefers-reduced-motion: no-preference)";
const desktopGallery = "(min-width: 900px) and (min-height: 570px)";

export function PageMotion({ home }: { home: boolean }) {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const removeHeaderListeners = setupHeader();

    media.add(allowMotion, () => {
      const lenis = new Lenis({ autoRaf: true, anchors: true });
      lenis.on("scroll", ScrollTrigger.update);

      animateIntro(home);
      animateSections(home);
      return () => lenis.destroy();
    });

    if (home) {
      media.add(`${allowMotion} and ${desktopGallery}`, setupGallery);
    }
    media.add(`${allowMotion} and (pointer: fine)`, setupCursor);

    let disposed = false;
    document.fonts.ready.then(() => {
      if (!disposed) ScrollTrigger.refresh();
    });

    return () => {
      disposed = true;
      removeHeaderListeners();
      media.revert();
    };
  }, [home]);

  if (!home) return null;
  return (
    <div id="loader" aria-hidden="true">
      AUREL<small>0%</small>
    </div>
  );
}
