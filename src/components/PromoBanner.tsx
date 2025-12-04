"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Slide, Fade } from "react-awesome-reveal";

export default function PromoBanner() {
  const [open, setOpen] = useState(true);

  if (!open) return null;

  return (
    <div className="fixed bottom-4 max-w-6xl mx-auto text-sm left-4 right-4 z-[60]">
      <Fade duration={600}>
        <Slide direction="up" duration={600}>
          <div className="bg-blue-600/95  backdrop-blur-md text-white shadow-lg rounded-xl">
            <div className=" px-4 md:px-6 py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="font-inter font-semibold">Limited Time Price Drop</span>
                <span className="hidden sm:inline font-inter">— 25% OFF</span>
              </div>
              <div className="flex items-center gap-2">
                <Link href="/contact" className="rounded-full bg-white text-blue-700 px-4 py-1.5 font-semibold hover:bg-white/90">
                  Get Quote
                </Link>
                <button aria-label="Close" onClick={() => setOpen(false)} className="h-6 w-6 grid place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </Slide>
      </Fade>
    </div>
  );
}
