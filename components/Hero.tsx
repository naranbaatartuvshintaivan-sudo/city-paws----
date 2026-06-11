"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, Phone } from "lucide-react";
import { Birdie, Doggo, Kitty, PawPrint } from "./illustrations";

/** Scattered background paw prints: position, size, rotation. */
const PAWS = [
  { top: "12%", left: "4%", size: 44, rotate: -18 },
  { top: "30%", left: "12%", size: 30, rotate: 14 },
  { top: "68%", left: "6%", size: 36, rotate: 26 },
  { top: "84%", left: "22%", size: 26, rotate: -10 },
  { top: "8%", left: "58%", size: 28, rotate: 20 },
  { top: "20%", left: "90%", size: 40, rotate: -24 },
  { top: "58%", left: "94%", size: 30, rotate: 12 },
  { top: "88%", left: "70%", size: 34, rotate: -16 },
  { top: "46%", left: "48%", size: 24, rotate: 30 },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-4.25rem)] items-center overflow-hidden bg-peach"
    >
      {/* scattered paw prints, very low opacity */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {PAWS.map((paw, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + i * 0.12, duration: 0.6, ease: "easeOut" }}
            className="absolute block text-brown"
            style={{
              top: paw.top,
              left: paw.left,
              width: paw.size,
              height: paw.size,
              rotate: `${paw.rotate}deg`,
            }}
          >
            <PawPrint className="h-full w-full opacity-[0.07]" />
          </motion.span>
        ))}
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-8">
        {/* Left: copy */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-cream px-4 py-1.5 text-sm font-bold text-coral-deep shadow-pet">
            <PawPrint className="h-4 w-4" />
            City Paws мал эмнэлэг
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight text-brown sm:text-5xl lg:text-[3.4rem] lg:leading-[1.15]">
            Таны тэжээвэр амьтны{" "}
            <span className="relative inline-block text-coral-deep">
              найдвартай
              <svg
                viewBox="0 0 200 12"
                aria-hidden="true"
                className="absolute -bottom-1 left-0 w-full text-coral"
                preserveAspectRatio="none"
              >
                <path
                  d="M3 9c40-6 80-7 194-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            эмнэлэг
          </h1>
          <p className="mt-5 max-w-md text-lg font-semibold text-brown-soft">
            Үзлэг, вакцин, туулга, grooming — бүгдийг нэг дороос, хайр
            халамжтайгаар.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#booking"
              className="hover-wiggle rounded-full bg-coral px-7 py-3.5 font-display font-bold text-cream-warm shadow-pet-lg transition-colors hover:bg-coral-deep"
            >
              Цаг захиалах
            </a>
            <a
              href="#services"
              className="rounded-full border-[3px] border-brown/25 px-7 py-3 font-display font-bold text-brown transition-colors hover:border-brown/50 hover:bg-cream/60"
            >
              Үйлчилгээ үзэх
            </a>
          </div>

          {/* Info chips */}
          <div className="mt-7 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-bold text-brown shadow-pet">
              <Clock className="h-4 w-4 text-coral" aria-hidden="true" />
              Өдөр бүр
            </span>
            <a
              href="tel:99078300"
              className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-bold text-brown shadow-pet transition-colors hover:text-coral-deep"
            >
              <Phone className="h-4 w-4 text-coral" aria-hidden="true" />
              9907-8300
            </a>
          </div>
        </motion.div>

        {/* Right: featured photo with peeking pets */}
        <motion.div
          initial={{ opacity: 0, y: 28, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-lg"
        >
          <div className="relative overflow-hidden rounded-[2.5rem] border-8 border-cream shadow-pet-lg">
            {/* СВАП — эмнэлгийн/амьтдын онцлох зураг */}
            <Image
              src="/city-paws-мал-эмнэлэг.hero.png"
              alt="Зүлгэн дээр зэрэгцэн суугаа гөлөг, зулзага хоёр"
              width={599}
              height={337}
              loading="eager"
              fetchPriority="high"
              className="h-auto w-full object-cover"
            />
          </div>

          {/* pets peeking from the corners */}
          <span className="animate-float-soft absolute -bottom-8 -left-6 block h-24 w-24 [--tilt:-6deg] sm:h-28 sm:w-28">
            <Doggo className="h-full w-full" />
          </span>
          <span className="animate-float-soft absolute -top-10 -right-4 block h-20 w-20 [--tilt:4deg] [animation-delay:1.2s] sm:h-24 sm:w-24">
            <Kitty className="h-full w-full" />
          </span>
          <span className="animate-float-soft absolute -top-7 left-8 block h-12 w-12 [animation-delay:2.1s]">
            <Birdie className="h-full w-full" />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
