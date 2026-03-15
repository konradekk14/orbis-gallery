"use client";

import React from "react";
import Navbar from "./components/Navbar";
import { useGSAP } from "@gsap/react";
import { ScrollSmoother, prefersReducedMotion } from "./lib/gsap-setup";
import HeroSection from "./sections/HeroSection";
import DescriptionSection from "./sections/DescriptionSection";
import GallerySection from "./sections/GallerySection";
import Footer from "./components/Footer";

const Home = () => {
  useGSAP(() => {
    const reducedMotion = prefersReducedMotion();

    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: reducedMotion ? 0 : 1.5,
      effects: !reducedMotion,
      smoothTouch: reducedMotion ? 0 : 0.1,
    });

    return () => smoother.kill();
  }, []);

  return (
    <div>
      <Navbar />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <HeroSection />
          <DescriptionSection />
          <GallerySection />
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default Home;
