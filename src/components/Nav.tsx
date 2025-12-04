"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 w-full bg-white font-inter ${scrolled ? "shadow" : ""} transition-shadow`}>
      <div className="md:px-6 px-4 max-w-7xl mx-auto py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.png" alt="RENU H2O logo" width={180} height={48} priority className="object-contain" />
        </Link>
        <nav className="hidden lg:flex items-center text-sm gap-6 font-semibold font-inter">
          <Link href="/" className="text-zinc-700 hover:text-blue-600 transition-colors duration-300 py-4 px-2">Home</Link>
          <Link href="/about" className="text-zinc-700 hover:text-blue-600 transition-colors duration-300 py-4 px-2">About</Link>
          <div className="relative group">
            <Link href="/products" className="text-zinc-700 hover:text-blue-600 transition-colors duration-300 py-4 px-2">Products</Link>
            <div className="absolute top-full left-0 min-w-[200px] overflow-hidden mt-3 rounded-md bg-background text-white shadow-lg opacity-0 translate-y-2 transform-gpu transition-transform transition-opacity duration-500 ease-out pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:translate-y-0 group-focus-within:pointer-events-auto">
              <Link href="/products#t1-500uv" className="block px-4 py-2.5 hover:bg-blue-900 transition-colors duration-300">T1-500UV</Link>
              <div className="h-px bg-gray-600" />
              <Link href="/products#db10c-2" className="block px-4 py-2 hover:bg-blue-900 transition-colors duration-300">DB10C-2</Link>
            </div>
          </div>
          <Link href="/reviews" className="text-zinc-700 hover:text-blue-600 transition-colors duration-300 py-4 px-2">FAQs</Link>
          <Link href="/contact" className="text-zinc-700 hover:text-blue-600 transition-colors duration-300 py-4 px-2">Certification</Link>
          <Link href="/contact" className="text-zinc-700 hover:text-blue-600 transition-colors duration-300 py-4 px-2">Contact Us</Link>
          <div className="hidden md:flex items-center gap-4">
            <Link href="/contact" className="rounded-lg bg-blue-600 text-white px-5 py-2.5 font-semibold hover:bg-blue-700 font-inter">Get A Quote</Link>
          </div>
        </nav>
        <button
          aria-label="Menu"
          onClick={() => setMenuOpen((v) => !v)}
          className="lg:hidden h-10 w-10 grid place-items-center text-background"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12H12m-8.25 5.25h16.5" />
          </svg>
        </button>
      </div>
      <div className={`fixed inset-0 z-40 ${menuOpen ? "" : "pointer-events-none"}`}>
        <div className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`} onClick={() => setMenuOpen(false)} />
        <div className={`fixed inset-y-0 right-0 bg-background text-white overflow-y-auto flex flex-col min-h-screen w-full md:w-[420px] transform-gpu transition-transform duration-300 ${menuOpen ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex items-center justify-between px-6 pt-6">
            <div className="relative h-8 w-40">
              <Image src="/RenuNewWhite.png" alt="RENU H2O" fill sizes="160px" className="object-contain" />
            </div>
            <button aria-label="Close" onClick={() => setMenuOpen(false)} className="h-8 w-8 grid place-items-center rounded-md text-white/80 hover:text-white">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col p-5 mt-6 gap-0 text-sm font-semibold font-inter">
            <Link href="/" onClick={() => setMenuOpen(false)} className="uppercase tracking-wide py-3 px-3 rounded-md hover:bg-white/10 border-b border-white/10">Home</Link>
            <Link href="/about" onClick={() => setMenuOpen(false)} className="uppercase tracking-wide py-3 px-3 rounded-md hover:bg-white/10 border-b border-white/10">About</Link>
            <div className="border-b border-white/10">
              <div className="flex items-center justify-between">
                <Link href="/products" onClick={() => setMenuOpen(false)} className="uppercase tracking-wide py-3 px-3 rounded-md hover:bg-white/10">Products</Link>
                <button aria-label="Toggle products" aria-expanded={mobileProductsOpen} onClick={() => setMobileProductsOpen((v) => !v)} className="mr-2 h-8 w-8 grid place-items-center rounded-md text-white/80 bg-white/10 hover:text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-4 h-4 transition-transform duration-300 ${mobileProductsOpen ? "rotate-90" : "rotate-0"}`}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </button>
              </div>
              <div className={`${mobileProductsOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"} overflow-hidden transition-all duration-300 ease-out pl-3`}>
                <Link href="/products#t1-500uv" onClick={() => setMenuOpen(false)} className="py-2.5 px-3 rounded-md hover:bg-white/10 block">T1-500UV</Link>
                <Link href="/products#db10c-2" onClick={() => setMenuOpen(false)} className="py-2.5 px-3 rounded-md hover:bg-white/10 block">DB10C-2</Link>
              </div>
            </div>
            <Link href="/reviews" onClick={() => setMenuOpen(false)} className="uppercase tracking-wide py-3 px-3 rounded-md hover:bg-white/10 border-b border-white/10">FAQs</Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)} className="uppercase tracking-wide py-3 px-3 rounded-md hover:bg-white/10 border-b border-white/10">Certification</Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)} className="uppercase tracking-wide py-3 px-3 rounded-md hover:bg-white/10 border-b border-white/10">Contact Us</Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)} className="mt-10 rounded-lg bg-blue-600 text-center text-white px-5 py-2.5 font-semibold hover:bg-blue-700">Get Quote</Link>
          </nav>
          <div className="px-6 py-8 text-white/90 mt-auto">
            <div className="text-lg font-montserrat font-semibold">Our Address</div>
            <div className="mt-2 text-sm">Dumaguete City, Negros Oriental</div>
            <div className="text-sm">+63 900 000 0000</div>
            <div className="text-sm">info@renu-h2o.com</div>
          </div>
        </div>
      </div>
    </header>
  );
}

