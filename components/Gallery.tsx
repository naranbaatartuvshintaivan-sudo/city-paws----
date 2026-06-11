"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Birdie, Doggo, Kitty, PawTrail } from "./illustrations";

type PhotoTile = {
  kind: "photo";
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

type ArtTile = {
  kind: "art";
  pet: "doggo" | "kitty" | "birdie";
  caption: string;
};

type Tile = PhotoTile | ArtTile;

// СВАП — эмнэлгийн жинхэнэ зургууд нэмэгдэхэд art хавтангуудыг photo болгож солино
const TILES: Tile[] = [
  {
    kind: "photo",
    src: "/city-paws-мал-эмнэлэг.hero.png", // СВАП
    alt: "Зүлгэн дээр бие биенээ харж суугаа гөлөг, зулзага хоёр",
    caption: "Анхны үзлэгээ хүлээж буй хоёр найз",
    width: 599,
    height: 337,
  },
  {
    kind: "art",
    pet: "kitty",
    caption: "Манай байнгын зочин — Мур",
  },
  {
    kind: "photo",
    src: "/city-paws-мал-эмнэлэг.banner.png", // СВАП
    alt: "City Paws эмнэлгийн баннер — нохой, муур хоёртой",
    caption: "Манай хамт олон таныг угтахад бэлэн",
    width: 355,
    height: 199,
  },
  {
    kind: "art",
    pet: "doggo",
    caption: "Grooming-ийн дараах баяр хөөр",
  },
  {
    kind: "photo",
    src: "/city-paws-мал-эмнэлэг.logo.jpg", // СВАП
    alt: "City Paws-ийн үслэг зүрхэн лого",
    caption: "Хайраар дүүрэн City Paws",
    width: 640,
    height: 640,
  },
  {
    kind: "art",
    pet: "birdie",
    caption: "Жижиг найзуудаа ч мартахгүй",
  },
];

const ART_PETS = {
  doggo: Doggo,
  kitty: Kitty,
  birdie: Birdie,
} as const;

export default function Gallery() {
  return (
    <section id="gallery" className="bg-peach py-20 sm:py-24">
      {/* wave back into peach */}
      <svg
        viewBox="0 0 1440 56"
        aria-hidden="true"
        preserveAspectRatio="none"
        className="-mt-20 mb-14 h-10 w-full text-cream-warm sm:-mt-24 sm:h-14"
      >
        <path
          d="M0 0h1440v20c-180 24-360 36-720 36S180 44 0 20Z"
          fill="currentColor"
        />
      </svg>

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
            Бидний найзууд
          </h2>
          <p className="mt-3 font-semibold text-brown-soft">
            Манайд ирсэн өхөөрдөм зочид болон тэдний баярт мөчүүд.
          </p>
        </motion.div>

        {/* masonry-ish columns */}
        <div className="columns-2 gap-5 lg:columns-3 [&>*]:mb-5">
          {TILES.map((tile, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 28, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                delay: (i % 3) * 0.1,
                type: "spring",
                stiffness: 240,
                damping: 22,
              }}
              className="break-inside-avoid"
            >
              {tile.kind === "photo" ? (
                <div className="group overflow-hidden rounded-3xl border-[6px] border-cream bg-cream shadow-pet">
                  <Image
                    src={tile.src}
                    alt={tile.alt}
                    width={tile.width}
                    height={tile.height}
                    className="h-auto w-full rounded-[1.1rem] object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ) : (
                (() => {
                  const Pet = ART_PETS[tile.pet];
                  return (
                    <div className="hover-wiggle grid place-items-center rounded-3xl bg-cream px-6 py-10 shadow-pet">
                      <Pet className="h-28 w-28 sm:h-32 sm:w-32" />
                    </div>
                  );
                })()
              )}
              <figcaption className="mt-2 px-2 text-center text-sm font-bold text-brown-soft">
                {tile.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
