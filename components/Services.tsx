"use client";

import { motion } from "framer-motion";
import { HeartPulse, Scissors, Stethoscope, Syringe } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PawTrail } from "./illustrations";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  tilt: string;
};

const SERVICES: Service[] = [
  {
    icon: Stethoscope,
    title: "Эмчийн үзлэг",
    description: "Өвчний оношилгоо, эмчилгээг мэргэжлийн түвшинд хийнэ.",
    tilt: "-rotate-1",
  },
  {
    icon: Syringe,
    title: "Вакцинжуулалт",
    description: "Гэрийн тэжээвэр амьтны урьдчилан сэргийлэх вакцин.",
    tilt: "rotate-1",
  },
  {
    icon: HeartPulse,
    title: "Туулга",
    description: "Дотор шимэгчээс найдвартай хамгаална.",
    tilt: "-rotate-1",
  },
  {
    icon: Scissors,
    title: "Grooming",
    description: "Угаалга, үс засалт, хумс авалт — гоо сайхны үйлчилгээ.",
    tilt: "rotate-1",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const card = {
  hidden: { opacity: 0, y: 32, scale: 0.94 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 260, damping: 20 },
  },
};

export default function Services() {
  return (
    <section id="services" className="relative bg-peach py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto mb-12 max-w-xl text-center"
        >
          <PawTrail className="mx-auto mb-3 w-fit text-coral/50" />
          <h2 className="font-display text-3xl font-bold text-brown sm:text-4xl">
            Бидний үйлчилгээ
          </h2>
          <p className="mt-3 font-semibold text-brown-soft">
            Таны найзын эрүүл мэндэд хэрэгтэй бүх зүйл — нэг дор, дулаан
            уур амьсгалд.
          </p>
        </motion.div>

        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {SERVICES.map((service) => (
            <motion.li
              key={service.title}
              variants={card}
              className={`group rounded-3xl bg-cream p-7 shadow-pet transition-all duration-300 hover:-translate-y-2 hover:rotate-0 hover:shadow-pet-lg ${service.tilt}`}
            >
              <span className="mb-5 grid h-14 w-14 place-items-center rounded-full bg-coral text-cream-warm shadow-pet transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <service.icon className="h-7 w-7" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-bold text-brown">
                {service.title}
              </h3>
              <p className="mt-2 font-semibold leading-relaxed text-brown-soft">
                {service.description}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
