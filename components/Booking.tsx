"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Doggo, PawTrail } from "./illustrations";

const SERVICE_OPTIONS = [
  "Эмчийн үзлэг",
  "Вакцинжуулалт",
  "Туулга",
  "Grooming",
];

const inputClass =
  "w-full rounded-2xl border-2 border-peach-light bg-cream-warm px-4 py-3 font-semibold text-brown placeholder:text-brown-faint focus:border-coral focus:outline-none transition-colors";

export default function Booking() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    // Дараа нь Formspree руу холбоно — одоогоор демо
    console.log("Цаг захиалга:", data);
    setSubmitted(true);
  }

  return (
    <section id="booking" className="bg-cream py-20 sm:py-24">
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
            Найзаа бидэнд даатгаарай
          </h2>
          <p className="mt-3 font-semibold text-brown-soft">
            Цагаа урьдчилан захиалаад, дараалалгүйгээр үйлчлүүлээрэй.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[7fr_5fr]" id="contact">
          {/* Booking form */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="rounded-[2rem] bg-cream-warm p-6 shadow-pet sm:p-9"
          >
            {submitted ? (
              <div className="flex min-h-72 flex-col items-center justify-center gap-4 text-center">
                <Doggo className="h-28 w-28" />
                <p className="font-display text-2xl font-bold text-brown">
                  Баярлалаа!
                </p>
                <p className="max-w-sm font-semibold text-brown-soft">
                  Таны захиалгыг хүлээн авлаа. Бид тантай удахгүй холбогдох
                  болно.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 rounded-full border-[3px] border-brown/25 px-6 py-2.5 font-display font-bold text-brown transition-colors hover:border-brown/50"
                >
                  Дахин захиалах
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block font-bold text-brown">
                    Таны нэр
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Нэрээ бичнэ үү"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block font-bold text-brown">
                    Утас
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="9907-8300"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="pet" className="mb-1.5 block font-bold text-brown">
                    Амьтны төрөл
                  </label>
                  <select id="pet" name="pet" required className={inputClass} defaultValue="">
                    <option value="" disabled>
                      Сонгоно уу
                    </option>
                    <option value="Нохой">Нохой</option>
                    <option value="Муур">Муур</option>
                    <option value="Бусад">Бусад</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="service" className="mb-1.5 block font-bold text-brown">
                    Үйлчилгээ
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    className={inputClass}
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Сонгоно уу
                    </option>
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="date" className="mb-1.5 block font-bold text-brown">
                    Огноо
                  </label>
                  <input id="date" name="date" type="date" required className={inputClass} />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="hover-wiggle w-full rounded-full bg-coral px-7 py-4 font-display text-lg font-bold text-cream-warm shadow-pet-lg transition-colors hover:bg-coral-deep"
                  >
                    Цаг захиалах
                  </button>
                </div>
              </form>
            )}
          </motion.div>

          {/* Contact block */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
            className="flex flex-col gap-5"
          >
            <ul className="space-y-4 rounded-[2rem] bg-cream-warm p-6 shadow-pet sm:p-8">
              <li>
                <a
                  href="tel:99078300"
                  className="flex items-center gap-3 font-bold text-brown transition-colors hover:text-coral-deep"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-coral text-cream-warm">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  9907-8300
                </a>
              </li>
              <li>
                <a
                  href="mailto:citypaws8300@gmail.com"
                  className="flex items-center gap-3 font-bold text-brown transition-colors hover:text-coral-deep"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-coral text-cream-warm">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  citypaws8300@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3 font-bold text-brown">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-coral text-cream-warm">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                {/* СВАП — хаягийг нягтлах */}
                <span className="pt-2">
                  УБ хот, ЧД 6-р хороо, Нийгмийн даатгалын хэлтсийн зүүн талд,
                  65-р байр
                </span>
              </li>
              <li className="flex items-start gap-3 font-bold text-brown">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-coral text-cream-warm">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                {/* СВАП — цагийн хуваарийг нягтлах */}
                <span className="pt-2">Өдөр бүр: 10:00 — 19:00</span>
              </li>
            </ul>

            {/* Map placeholder — СВАП: Google Maps embed */}
            <div className="grid flex-1 min-h-44 place-items-center rounded-[2rem] border-[3px] border-dashed border-peach-deep bg-peach-light/60 p-6 text-center">
              <div>
                <MapPin className="mx-auto h-9 w-9 text-coral" aria-hidden="true" />
                <p className="mt-2 font-bold text-brown-soft">
                  Газрын зураг удахгүй нэмэгдэнэ
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
