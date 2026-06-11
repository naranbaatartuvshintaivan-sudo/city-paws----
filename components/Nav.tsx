"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { PawPrint } from "./illustrations";

const LINKS = [
  { href: "#services", label: "Үйлчилгээ" },
  { href: "#about", label: "Бидний тухай" },
  { href: "#gallery", label: "Зургийн цомог" },
  { href: "#contact", label: "Холбоо барих" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-cream/95 backdrop-blur-sm transition-shadow duration-300 ${
        scrolled ? "shadow-pet" : "shadow-none"
      }`}
    >
      <nav
        aria-label="Үндсэн цэс"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6"
      >
        {/* Logo */}
        <a
          href="#top"
          className="flex items-center gap-2 font-display text-xl font-bold text-brown"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full bg-coral text-cream-warm">
            <PawPrint className="h-6 w-6" />
          </span>
          City Paws
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-4 py-2 font-semibold text-brown-soft transition-colors hover:bg-peach-light hover:text-brown"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#booking"
            className="hover-wiggle hidden rounded-full bg-coral px-5 py-2.5 font-display text-sm font-bold text-cream-warm shadow-pet transition-colors hover:bg-coral-deep sm:inline-block"
          >
            Цаг захиалах
          </a>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Цэс хаах" : "Цэс нээх"}
            className="grid h-10 w-10 place-items-center rounded-full text-brown transition-colors hover:bg-peach-light md:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="border-t border-peach px-4 pb-4 md:hidden">
          <ul className="flex flex-col gap-1 pt-2">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 font-semibold text-brown-soft transition-colors hover:bg-peach-light hover:text-brown"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#booking"
                onClick={() => setOpen(false)}
                className="block rounded-full bg-coral px-5 py-3 text-center font-display font-bold text-cream-warm shadow-pet"
              >
                Цаг захиалах
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
