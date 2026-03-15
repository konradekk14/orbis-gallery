"use client";

import { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion } from "../lib/gsap-setup";

const REVEAL_FROM = "polygon(0 0, 100% 0, 100% 0, 0 0)";
const REVEAL_TO = "polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)";

const Navbar = () => {
  const navRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const el = navRef.current;

    if (prefersReducedMotion()) {
      gsap.set(el, { autoAlpha: 1 });
      return;
    }

    gsap.set(el, {
      autoAlpha: 1,
      clipPath: REVEAL_FROM,
      WebkitClipPath: REVEAL_FROM,
    });

    gsap.to(el, {
      clipPath: REVEAL_TO,
      WebkitClipPath: REVEAL_TO,
      duration: 1.5,
      ease: "power2.out",
      delay: 1.2,
    });
  });

  return (
    <nav
      ref={navRef}
      className="navbar fixed left-0 top-0 z-50 flex w-full flex-row items-center justify-between p-2 md:px-8 opacity-0 backdrop-blur-md"
      aria-label="Main navigation"
    >
      <button className="text-black/80 hover:text-black transition-colors focus-ring">
        about
      </button>
      <Link href="/" className="text-3xl font-medium text-black md:text-4xl lg:text-6xl focus-ring" aria-label="Orbis home">
        orbis
      </Link>
      <button className="text-black/80 hover:text-black transition-colors focus-ring">
        connect
      </button>
    </nav>
  );
};

export default Navbar;
