"use client";

import { useGSAP } from "@gsap/react";
import { gsap, SplitText, prefersReducedMotion } from "../lib/gsap-setup";

const DescriptionSection = () => {
  useGSAP(() => {
    if (prefersReducedMotion()) {
      gsap.set(".description-section p", { color: "black" });
      return;
    }

    const paragraphSplit = SplitText.create(".description-section p", {
      type: "words",
    });

    gsap.to(paragraphSplit.words, {
      color: "black",
      ease: "power1.out",
      stagger: 0.75,
      scrollTrigger: {
        trigger: ".description-section",
        start: "top center",
        end: "40% center",
        scrub: 1.5,
      },
    });
  });

  return (
    <section className="description-section w-full">
      <div className="container mx-auto flex justify-center items-center relative py-32">
        <div className="max-w-[800px] md:text-6xl text-3xl leading-[5vw] tracking-wide text-black/30 font-normal lowercase text-center">
          <p>
            orbis is a concept-generated gallery born from the dialogue
            between human curiosity and machine creativity.
          </p>
        </div>
      </div>
    </section>
  );
};

export default DescriptionSection;
