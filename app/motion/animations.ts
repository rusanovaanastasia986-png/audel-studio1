import gsap from "gsap";

const visitKey = "visited";

function shouldPlayIntro() {
  if (location.hash) return false;
  try {
    return !sessionStorage.getItem(visitKey);
  } catch {
    // When storage is blocked, skip the intro rather than replay it on every visit.
    return false;
  }
}

function animateLoader() {
  const loader = document.getElementById("loader");
  const percentage = loader?.querySelector("small");
  if (!loader || !percentage) return;

  const counter = { value: 0 };
  gsap
    .timeline()
    .set(loader, { autoAlpha: 1 })
    .to(counter, {
      value: 100,
      duration: 0.85,
      onUpdate: () => {
        percentage.textContent = `${Math.round(counter.value)}%`;
      },
    })
    .to(loader, {
      yPercent: -100,
      duration: 0.65,
      ease: "power3.inOut",
      onComplete: () => sessionStorage.setItem(visitKey, "1"),
    });
}

export function animateIntro(home: boolean) {
  const showLoader = home && shouldPlayIntro();
  if (showLoader) animateLoader();

  gsap.from("header", { y: -45, opacity: 0, delay: showLoader ? 1.2 : 0 });
  if (home) {
    gsap.from(".hero-copy b, .hero-copy p", {
      yPercent: 110,
      opacity: 0,
      stagger: 0.13,
      duration: 1,
      ease: "power3.out",
      delay: showLoader ? 1.05 : 0,
    });
  }
}

export function animateSections(home: boolean) {
  gsap.to(".hero-scene", {
    yPercent: 18,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });

  for (const element of document.querySelectorAll("[data-reveal]")) {
    gsap.from(element, {
      clipPath: "inset(0 0 100% 0)",
      y: 22,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: element, start: "top 94%", once: true },
    });
  }

  if (home) {
    gsap.from("#philosophy", {
      backgroundColor: "#514a41",
      scrollTrigger: {
        trigger: "#philosophy",
        start: "top bottom",
        end: "top 30%",
        scrub: true,
      },
    });
  }
}
