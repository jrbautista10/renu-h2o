import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="mt-24 bg-air-force-blue text-white relative overflow-hidden">
      <div className="absolute inset-0 -bottom-54">
        <Image src="/shape-13.png" alt="" fill sizes="100vw" className="object-cover object-bottom" />
      </div>

      <div className="mx-auto max-w-6xl px-6 py-16 grid gap-10 md:grid-cols-3 relative">
        <div className="space-y-4">
          <div className="relative h-10 w-44">
            <Image src="/RenuNewWhite.png" alt="RENU H2O" fill sizes="176px" className="object-contain" />
          </div>
          <p className="text-white/90 text-sm font-montserrat">Expert water filtration solutions</p>
          <div className="space-y-2 pt-4">
            <div className="font-inter font-semibold uppercase">Business Hours</div>
            <div className="mt-2 md:text-base text-sm font-semibold text-white/90">Monday to Saturday: 9AM - 6PM</div>
            <div className="font-semibold md:text-base text-sm text-white/90">Sunday: CLOSED</div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="font-inter font-semibold uppercase">Contact Us</div>
          <div className="flex items-center gap-3 text-white/90">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="w-5 h-5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
            </svg>
            <span>Dumaguete City, Negros Oriental</span>
          </div>
          <a href="tel:+639086857713" className="flex cursor-pointer hover:text-blue-400 items-center gap-3 text-white/90">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="w-5 h-5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
            </svg>
            <span>+63 908 685 7713</span>
          </a>
          <a href="mailto:renucustomercontact@gmail.com" className="flex cursor-pointer hover:text-blue-400 items-center gap-3 text-white/90">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="w-5 h-5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
            </svg>
            <span>renucustomercontact@gmail.com</span>
          </a>
        </div>

        <div className="space-y-4">
          <div className="font-inter font-semibold uppercase">Useful Links</div>
          <div className="flex flex-col gap-2 text-white/90">
            <Link href="/about" className="hover:text-white">About Us</Link>
            <Link href="/products" className="hover:text-white">Products</Link>
            <Link href="/reviews" className="hover:text-white">FAQs</Link>
            <Link href="/contact" className="hover:text-white">Contact Us</Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 pb-8 text-xs text-white/70 relative">© {new Date().getFullYear()} RENU H2O</div>
    </footer>
  );
}
