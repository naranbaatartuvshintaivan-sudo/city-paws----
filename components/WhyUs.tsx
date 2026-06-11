"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Home } from "lucide-react";
import { HeartPaw, Kitty } from "./illustrations";

const POINTS = [
  {
    key: "care",
    title: "Хайр халамжтай хандлага",
    description:
      "Бид амьтан бүрт өөрийн гэрийн тэжээвэр мэт хандаж, айдасгүй, тайван орчинд үйлчилгээ үзүүлдэг.",
  },
  {
    key: "vets",
    title: "Туршлагатай эмч",
    description:
      "Мэргэжлийн, олон жилийн туршлагатай малын эмч таны найзын эрүүл мэндийг хариуцна.",
  },
  {
    key: "cozy",
    title: "Тав тухтай орчин",
    description:
      "Цэвэрхэн, дулаан, амьтанд ээлтэй орчинд та найзаа санаа зоволтгүй даатгаж болно.",
  },
];

export default function WhyUs() {
  return (
    <section id="about" className="relative bg-cream-warm py-20 sm:py-24">
      {/* soft rounded top edge — children's-book wave */}
      <svg
        viewBox="0 0 1440 56"
        aria-hidden="true"
        preserveAspectRatio="none"
        className="absolute -top-px left-0 h-10 w-full rotate-180 text-peach sm:h-14"
      >
        <path
          d="M0 0h1440v20c-180 24-360 36-720 36S180 44 0 20Z"
          fill="currentColor"
        />
      </svg>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-6 sm:px-6 lg:grid-cols-[5fr_6fr]">
        {/* Photo side */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="overflow-hidden rounded-[2.5rem] border-8 border-peach-light shadow-pet-lg">
            {/* СВАП — эмнэлгийн дотоод орчны зураг */}
            <Image
              src="/city-paws-мал-эмнэлэг.logo.jpg"
              alt="City Paws эмнэлгийн үслэг зүрхэн лого — нохой, муур хоёрын дүрс"
              width={640}
              height={640}
              className="h-auto w-full object-cover"
            />
          </div>
          <span className="animate-float-soft absolute -right-5 -bottom-9 block h-24 w-24 [--tilt:5deg]">
            <Kitty className="h-full w-full" />
          </span>
        </motion.div>

        {/* Points side */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2 className="font-display text-3xl font-bold text-brown sm:text-4xl">
              Яагаад City Paws?
            </h2>
            <p className="mt-3 max-w-md font-semibold text-brown-soft">
              Учир нь таны найз энд зочин биш — гэр бүлийн гишүүн.
            </p>
          </motion.div>

          <ul className="mt-9 space-y-6">
            {POINTS.map((point, i) => (
              <motion.li
                key={point.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  delay: i * 0.12,
                  type: "spring",
                  stiffness: 240,
                  damping: 22,
                }}
                className="flex items-start gap-4 rounded-3xl bg-cream p-5 shadow-pet"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-peach-light">
                  {point.key === "care" ? (
                    <HeartPaw className="h-9 w-9" />
                  ) : point.key === "vets" ? (
                    <Award className="h-7 w-7 text-coral" aria-hidden="true" />
                  ) : (
                    <Home className="h-7 w-7 text-coral" aria-hidden="true" />
                  )}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-brown">
                    {point.title}
                  </h3>
                  <p className="mt-1 font-semibold leading-relaxed text-brown-soft">
                    {point.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
