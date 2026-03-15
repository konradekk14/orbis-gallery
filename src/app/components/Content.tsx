import React from "react";

export default function Content() {
  return (
    <footer className="bg-[#4E4E5A]/30 py-8 px-12 h-full w-full flex flex-col justify-end">
      <nav aria-label="Footer navigation">
        <div className="flex shrink-0 gap-10">
          <div className="flex flex-col gap-2">
            <h3 className="mb-2 uppercase text-black/90 underline">About</h3>
            <a href="#" className="hover:text-black/80 transition-colors focus-ring">Projects</a>
            <a href="#" className="hover:text-black/80 transition-colors focus-ring">Contact Us</a>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="mb-2 uppercase text-black/90 underline">Social</h3>
            <a href="#" className="hover:text-black/80 transition-colors focus-ring">News</a>
            <a href="#" className="hover:text-black/80 transition-colors focus-ring">Publications</a>
          </div>
        </div>
      </nav>
      <div className="flex justify-between items-end">
        <span className="text-[14vw] leading-[0.8] mt-10 font-sans">orbis</span>
        <p className="text-sm text-black/70">&copy; copyright 2025</p>
      </div>
    </footer>
  );
}
