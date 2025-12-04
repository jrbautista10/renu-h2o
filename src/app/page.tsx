"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Fade, Slide } from "react-awesome-reveal";

export default function Home() {
  const slides = [
    "/images/carousel/25-off.png",
    "/images/carousel/banner-3.png",
  ];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 6000);
    return () => clearInterval(id);
  }, [slides.length]);


  return (
    <main className="w-full">
      <section className="relative w-full bg-white overflow-hidden h-[77vh] sm:h-[95vh] md:h-[103vh] lg:h-[103vh] xl:h-[103vh]">
        {slides.map((src, i) => (
          <div
            key={src}
            className={`absolute inset-0 bg-no-repeat bg-bottom bg-cover w-full transition-opacity duration-700 ${index === i ? "opacity-100" : "opacity-0"}`}
            style={{ backgroundImage: `url(${src})` }}
            aria-label="Carousel slide"
            role="img"
          />
        ))}
        <div className="absolute inset-x-0 md:top-0 -top-6 h-24 sm:h-28 md:h-32 z-10 pointer-events-none">
          <Image src="/shape-1.png" alt="" fill sizes="100vw" className="object-cover object-top" />
        </div>
        <div className="absolute inset-y-0 left-0 z-20 w-full">
          <div className="h-full flex items-center">
            <div className="mx-auto max-w-6xl px-4 md:px-6 w-full">
              {index === 0 ? (
                <div className="max-w-sm" key={`overlay-${index}`}>
                  <Fade duration={1600}>
                    <Slide direction="up" duration={1600}>
                      <h2 className="font-inter text-background font-extrabold leading-tight text-3xl sm:text-4xl md:text-5xl">Limited Time Price Drop</h2>
                    </Slide>
                  </Fade>
                  <Fade duration={1600} delay={500}>
                    <Slide direction="up" duration={1600}>
                      <p className="mt-4 text-background/80 font-medium text-lg">
                        Act now, and claim your discount on <span className="text-blue-600 font-semibold">SimPure</span> water filtration systems and qualify for a home water test.
                      </p>
                    </Slide>
                  </Fade>
                  <Fade duration={1600} delay={1000}>
                    <Slide direction="up" duration={1600}>
                      <Link href="/contact" className="inline-block mt-6 rounded-full bg-blue-600 text-white px-5 py-2.5 font-semibold hover:bg-blue-700">
                        Get Quote!
                      </Link>
                    </Slide>
                  </Fade>
                </div>
              ) : (
                <div className="max-w-sm" key={`overlay-${index}`}>
                  <Fade duration={1600}>
                    <Slide direction="up" duration={1600}>
                      <h2 className="font-inter text-background font-extrabold leading-tight text-3xl sm:text-4xl md:text-5xl">Give Your Family the Gift of Life</h2>
                    </Slide>
                  </Fade>
                  <Fade duration={1600} delay={500}>
                    <Slide direction="up" duration={1600}>
                      <p className="mt-4 text-background/80 font-medium text-lg">
                        Imagine your child filling a glass of delicious water right from your kitchen faucet - for about the price of bottled water!
                      </p>
                    </Slide>
                  </Fade>
                  <Fade duration={1600} delay={1000}>
                    <Slide direction="up" duration={1600}>
                      <Link href="/about" className="inline-block mt-6 rounded-full bg-blue-600 text-white px-5 py-2.5 font-semibold hover:bg-blue-700">
                        About Us
                      </Link>
                    </Slide>
                  </Fade>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-4 md:bottom-6 flex items-center justify-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2.5 w-2.5 rounded-full ${index === i ? "bg-white" : "bg-white/50"}`}
            />
          ))}
        </div>
      </section>

      <section className="w-full h-screen bg-white">
        <div className="max-w-6xl mx-auto px-4 md:px-6 w-full">
          To Follow
        </div>
      </section>
    </main>
  );
}
