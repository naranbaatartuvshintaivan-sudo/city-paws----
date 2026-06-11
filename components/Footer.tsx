import { PawPrint, WalkingPets } from "./illustrations";

export default function Footer() {
  return (
    <footer className="bg-peach-deep">
      {/* pets strolling along the top edge */}
      <div className="bg-cream pb-0">
        <WalkingPets className="translate-y-[6px]" />
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 py-10 text-center sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2 font-display text-2xl font-bold text-brown"
        >
          <span className="grid h-11 w-11 place-items-center rounded-full bg-coral text-cream-warm">
            <PawPrint className="h-6 w-6" />
          </span>
          City Paws
        </a>

        <nav aria-label="Хөлний цэс">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-bold text-brown-soft">
            <li>
              <a href="#services" className="transition-colors hover:text-coral-deep">
                Үйлчилгээ
              </a>
            </li>
            <li>
              <a href="#about" className="transition-colors hover:text-coral-deep">
                Бидний тухай
              </a>
            </li>
            <li>
              <a href="#gallery" className="transition-colors hover:text-coral-deep">
                Зургийн цомог
              </a>
            </li>
            <li>
              <a href="#contact" className="transition-colors hover:text-coral-deep">
                Холбоо барих
              </a>
            </li>
          </ul>
        </nav>

        <p className="flex items-center gap-2 font-semibold text-brown-soft">
          © 2026 City Paws мал эмнэлэг
          <PawPrint className="h-4 w-4 text-coral" />
        </p>
      </div>
    </footer>
  );
}
