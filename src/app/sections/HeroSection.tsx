"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion } from "../lib/gsap-setup";
import { heroImages } from "../constants/gallery";

export default function HeroSection() {
  const rootRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const bg = bgRef.current;
      const wrap = imageWrapRef.current;

      if (prefersReducedMotion()) {
        gsap.set(bg, { scaleY: 1 });
        gsap.set(wrap, { autoAlpha: 1 });
        const imgs = gsap.utils.toArray<HTMLElement>(".img");
        imgs.forEach((el, i) => {
          gsap.set(el, { scale: 1, autoAlpha: 1, zIndex: i + 1 });
        });
        return;
      }

      // initial states
      gsap.set(bg, {
        scaleY: 0,
        transformOrigin: "bottom center",
        willChange: "transform",
      });
      gsap.set(wrap, { autoAlpha: 0 });

      const imgs = gsap.utils.toArray<HTMLElement>(".img");
      gsap.set(imgs, {
        transformOrigin: "50% 50%",
        scale: 0,
        autoAlpha: 1,
        willChange: "transform, opacity",
      });
      imgs.forEach((el, i) => gsap.set(el, { zIndex: i + 1 }));

      // intro timeline
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
      tl.to(bg, { scaleY: 1, duration: 1.2 })
        .to(wrap, { autoAlpha: 1, duration: 0.45 }, "-=0.5")
        .to(
          imgs,
          {
            scale: 1,
            autoAlpha: 1,
            duration: 0.6,
            stagger: 0.12,
            ease: "back.out(1.1)",
            force3D: true,
          },
          "-=0.2"
        );

      // scroll expansion
      gsap.to(wrap, {
        width: "100vw",
        height: "100vh",
        borderRadius: 0,
        duration: 0.75,
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
          pin: true,
        },
      });
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      className="hero-section relative mb-4 flex min-h-screen w-full items-center justify-center overflow-hidden"
    >
      {/* bg grow */}
      <div
        ref={bgRef}
        className="hero-bg absolute inset-0 z-0 bg-[#4E4E5A]/30 will-change-transform"
        aria-hidden="true"
      />

      {/* image wrapper expands on scroll */}
      <div
        ref={imageWrapRef}
        className="hero-image-wrap relative z-10 w-[70vw] overflow-hidden rounded-2xl opacity-0 will-change-transform"
      >
        <div className="relative w-full" style={{ paddingTop: "62.5%" }}>
          {/* image stack */}
          {heroImages.map(({ src, alt, priority }, i) => (
            <div
              key={i}
              className="img absolute inset-0 origin-center scale-0 opacity-0"
            >
              <Image
                src={src}
                alt={alt}
                fill
                sizes="(max-width: 768px) 90vw, 70vw"
                className="object-cover"
                priority={priority}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
