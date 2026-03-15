"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "../lib/gsap-setup";
import { galleryImages } from "../constants/gallery";

const GallerySection = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const getTotalX = () => track.scrollWidth - container.clientWidth;

    const tween = gsap.to(track, {
      x: () => -getTotalX(),
      ease: "none",
      overwrite: true,
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: () => `+=${getTotalX()}`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("load", onLoad);
      tween?.scrollTrigger?.kill();
      tween?.kill();
    };
  }, []);

  return (
    <section className="gallery-section w-full">
      <div
        ref={containerRef}
        className="relative w-full min-h-screen overflow-hidden flex items-center"
      >
        {/* Horizontal track */}
        <div ref={trackRef} className="flex will-change-transform px-6 gap-6">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="
                relative flex-none rounded-2xl overflow-hidden
                h-[70vh]
                w-[80vw] md:w-[60vw] lg:w-[50vw] xl:w-[40vw] 2xl:w-[35vw]
                bg-neutral-200
              "
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 80vw, (max-width: 1024px) 60vw, (max-width: 1280px) 50vw, 40vw"
                className="object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
