import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function setupHeader() {
  const header = document.querySelector("header");
  const progress = document.getElementById("progress");
  if (!header || !progress) return () => {};

  const sync = () => {
    const belowHeader = document.elementFromPoint(
      window.innerWidth / 2,
      header.offsetHeight + 1,
    );
    const section = belowHeader?.closest("section, footer");
    const scrolled = window.scrollY > 60;
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const fraction = window.scrollY / Math.max(1, maxScroll);

    header.classList.toggle("solid", scrolled);
    header.classList.toggle(
      "light",
      scrolled && !section?.matches(".hero, .theme-dark"),
    );
    progress.style.transform = `scaleX(${fraction})`;
  };

  sync();
  window.addEventListener("scroll", sync, { passive: true });
  ScrollTrigger.addEventListener("refresh", sync);
  return () => {
    window.removeEventListener("scroll", sync);
    ScrollTrigger.removeEventListener("refresh", sync);
  };
}

export function setupGallery() {
  const track = document.querySelector<HTMLElement>(".project-track");
  if (!track) return;

  const travel = () => track.scrollWidth - window.innerWidth;
  const animation = gsap.to(track, {
    x: () => -travel(),
    ease: "none",
    scrollTrigger: {
      trigger: "#projects",
      pin: true,
      start: "top top",
      end: () => `+=${travel()}`,
      invalidateOnRefresh: true,
      scrub: true,
    },
  });

  // Keyboard focus must move the vertical scroll position of the pinned gallery.
  const revealFocusedProject = ({ target }: FocusEvent) => {
    const trigger = animation.scrollTrigger;
    if (
      !trigger ||
      !(target instanceof HTMLAnchorElement) ||
      !target.matches(":focus-visible")
    )
      return;

    const inset = parseFloat(getComputedStyle(track).paddingLeft);
    const offset = Math.min(travel(), target.offsetLeft - inset);
    window.scrollTo(0, trigger.start + offset);
  };

  track.addEventListener("focusin", revealFocusedProject);
  return () => track.removeEventListener("focusin", revealFocusedProject);
}

export function setupCursor() {
  const moveX = gsap.quickTo("#cursor", "x", { duration: 0.24 });
  const moveY = gsap.quickTo("#cursor", "y", { duration: 0.24 });
  let activeButton: HTMLElement | null = null;

  function handlePointerMove({ target, clientX, clientY }: PointerEvent) {
    if (!(target instanceof Element)) return;
    moveX(clientX);
    moveY(clientY);

    const button = target.closest<HTMLElement>("[data-magnetic]");
    if (activeButton && button !== activeButton) {
      gsap.to(activeButton, { x: 0, y: 0, overwrite: true });
    }
    activeButton = button;
    if (!button) return;

    const { left, top, width, height } = button.getBoundingClientRect();
    const strength = 0.2;
    gsap.to(button, {
      x: (clientX - left - width / 2) * strength,
      y: (clientY - top - height / 2) * strength,
      overwrite: true,
    });
  }

  window.addEventListener("pointermove", handlePointerMove);
  return () => {
    window.removeEventListener("pointermove", handlePointerMove);
    if (activeButton) {
      gsap.killTweensOf(activeButton);
      gsap.set(activeButton, { clearProps: "transform" });
    }
  };
}
