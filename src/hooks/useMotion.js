import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

export function useMotion() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const hero = document.querySelector(".hero");
      const wall = hero.querySelector(".wall");
      gsap.from(".headline span", {
        y: "95%",
        opacity: 0,
        duration: 0.85,
        stagger: 0.11,
        ease: "power3.out",
      });
      gsap.from(".intro p,.intro .actions,.slider-controls", {
        opacity: 0,
        y: 16,
        duration: 0.65,
        stagger: 0.08,
        delay: 0.45,
      });
      const reveal = new IntersectionObserver(
        (entries) => {
          for (const entry of entries)
            if (entry.isIntersecting) {
              gsap.fromTo(
                entry.target,
                { y: 25, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.58,
                  clearProps: "transform,opacity",
                  ease: "power2.out",
                },
              );
              reveal.unobserve(entry.target);
            }
        },
        { rootMargin: "0px 0px -4%" },
      );
      document
        .querySelectorAll("[data-reveal]")
        .forEach((el) => reveal.observe(el));
      const update = () => {
        if (window.scrollY < hero.clientHeight * 1.1)
          gsap.set(wall, { y: Math.min(100, window.scrollY * 0.16) });
      };
      window.addEventListener("scroll", update, { passive: true });
      return () => {
        window.removeEventListener("scroll", update);
        reveal.disconnect();
        wall.style.transform = "";
      };
    });
    return () => media.revert();
  }, []);
}
export function useTilt() {
  const ref = useRef();
  const clear = () => {
    ref.current.style.removeProperty("transform");
  };
  return {
    ref,
    onPointerLeave: clear,
    onPointerCancel: clear,
    onPointerMove: (e) => {
      if (
        e.pointerType !== "mouse" ||
        !matchMedia("(prefers-reduced-motion:no-preference)").matches
      )
        return;
      const node = ref.current,
        b = node.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - 0.5,
        y = (e.clientY - b.top) / b.height - 0.5;
      node.style.transform =
        "perspective(1100px) translateY(-4px) rotateX(" +
        -5 * y +
        "deg) rotateY(" +
        6 * x +
        "deg)";
    },
  };
}
