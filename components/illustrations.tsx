/**
 * City Paws illustration library.
 * One consistent hand-drawn style: warm brown rounded line-art,
 * cream/peach fills, coral accents, happy closed eyes, blush cheeks.
 * All colors come from the brand CSS variables so the set always matches.
 */

type IllustrationProps = {
  className?: string;
};

/** Classic four-toe paw print. Inherits `currentColor` for easy tinting. */
export function PawPrint({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      fill="currentColor"
    >
      <ellipse cx="13.5" cy="24" rx="6" ry="8.5" transform="rotate(-18 13.5 24)" />
      <ellipse cx="26" cy="14.5" rx="6" ry="8.5" transform="rotate(-6 26 14.5)" />
      <ellipse cx="38" cy="14.5" rx="6" ry="8.5" transform="rotate(6 38 14.5)" />
      <ellipse cx="50.5" cy="24" rx="6" ry="8.5" transform="rotate(18 50.5 24)" />
      <path d="M32 30c9.5 0 16 6.5 16 14.5C48 52.5 41 57 32 57s-16-4.5-16-12.5C16 36.5 22.5 30 32 30Z" />
    </svg>
  );
}

/** Cute sitting puppy with floppy peach ears and a wagging tail. */
export function Doggo({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      {/* tail */}
      <path
        d="M148 162c20-4 28-20 24-38"
        fill="none"
        stroke="var(--brown)"
        strokeWidth="9"
        strokeLinecap="round"
      />
      {/* body */}
      <path
        d="M58 190c0-40 16-66 42-66s42 26 42 66"
        fill="var(--cream)"
        stroke="var(--brown)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* belly patch */}
      <path d="M80 190c0-26 8-44 20-44s20 18 20 44" fill="var(--cream-warm)" />
      {/* front legs */}
      <rect x="78" y="156" width="15" height="34" rx="7.5" fill="var(--cream)" stroke="var(--brown)" strokeWidth="5" />
      <rect x="107" y="156" width="15" height="34" rx="7.5" fill="var(--cream)" stroke="var(--brown)" strokeWidth="5" />
      {/* head */}
      <circle cx="100" cy="76" r="46" fill="var(--cream)" stroke="var(--brown)" strokeWidth="5" />
      {/* floppy ears */}
      <path
        d="M63 42C45 47 38 76 48 94c6 10 20 7 22-7 1.5-14 1-37-7-45Z"
        fill="var(--peach-deep)"
        stroke="var(--brown)"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M137 42c18 5 25 34 15 52-6 10-20 7-22-7-1.5-14-1-37 7-45Z"
        fill="var(--peach-deep)"
        stroke="var(--brown)"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {/* happy closed eyes */}
      <path d="M78 72q7 7 14 0" fill="none" stroke="var(--brown)" strokeWidth="5" strokeLinecap="round" />
      <path d="M108 72q7 7 14 0" fill="none" stroke="var(--brown)" strokeWidth="5" strokeLinecap="round" />
      {/* blush */}
      <circle cx="72" cy="88" r="6" fill="var(--coral-soft)" opacity="0.55" />
      <circle cx="128" cy="88" r="6" fill="var(--coral-soft)" opacity="0.55" />
      {/* nose + smile */}
      <ellipse cx="100" cy="90" rx="7" ry="5.5" fill="var(--brown)" />
      <path
        d="M100 95c0 8-6 10-10 6M100 95c0 8 6 10 10 6"
        fill="none"
        stroke="var(--brown)"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* tongue */}
      <path d="M95 103c0 8 10 8 10 0Z" fill="var(--coral-soft)" />
    </svg>
  );
}

/** Cute sitting kitten with tabby marks, whiskers and a curled tail. */
export function Kitty({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      {/* curled tail */}
      <path
        d="M142 184c26 0 34-24 20-36"
        fill="none"
        stroke="var(--brown)"
        strokeWidth="9"
        strokeLinecap="round"
      />
      {/* body */}
      <path
        d="M62 190c0-36 15-60 38-60s38 24 38 60"
        fill="var(--peach-light)"
        stroke="var(--brown)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* chest patch */}
      <path d="M82 190c0-24 8-40 18-40s18 16 18 40" fill="var(--cream-warm)" />
      {/* front legs */}
      <rect x="80" y="158" width="14" height="32" rx="7" fill="var(--peach-light)" stroke="var(--brown)" strokeWidth="5" />
      <rect x="106" y="158" width="14" height="32" rx="7" fill="var(--peach-light)" stroke="var(--brown)" strokeWidth="5" />
      {/* ears */}
      <path
        d="M68 54 60 24c-1-4 3-7 6-4l24 18Z"
        fill="var(--peach-light)"
        stroke="var(--brown)"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M132 54l8-30c1-4-3-7-6-4l-24 18Z"
        fill="var(--peach-light)"
        stroke="var(--brown)"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M68 46l-4-16 13 10Z" fill="var(--coral-soft)" />
      <path d="M132 46l4-16-13 10Z" fill="var(--coral-soft)" />
      {/* head */}
      <circle cx="100" cy="80" r="42" fill="var(--peach-light)" stroke="var(--brown)" strokeWidth="5" />
      {/* tabby marks */}
      <path
        d="M88 44q3 6 1 10M100 42q0 7 0 10M112 44q-3 6-1 10"
        fill="none"
        stroke="var(--brown)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* happy closed eyes */}
      <path d="M78 78q6 6 12 0" fill="none" stroke="var(--brown)" strokeWidth="5" strokeLinecap="round" />
      <path d="M110 78q6 6 12 0" fill="none" stroke="var(--brown)" strokeWidth="5" strokeLinecap="round" />
      {/* blush */}
      <circle cx="72" cy="92" r="5.5" fill="var(--coral-soft)" opacity="0.55" />
      <circle cx="128" cy="92" r="5.5" fill="var(--coral-soft)" opacity="0.55" />
      {/* nose + smile */}
      <path d="M96 88h8l-4 6Z" fill="var(--coral-deep)" />
      <path
        d="M100 94c0 6-5 8-9 5M100 94c0 6 5 8 9 5"
        fill="none"
        stroke="var(--brown)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* whiskers */}
      <path
        d="M58 84 38 80M58 92l-20 4M142 84l20-4M142 92l20 4"
        stroke="var(--brown)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Little songbird — a nod to the bird perched on their logo. */
export function Birdie({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {/* legs */}
      <path
        d="M52 90v12M68 90v12M46 102h12M62 102h12"
        stroke="var(--brown)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* tail */}
      <path d="M86 58l18-10-4 16Z" fill="var(--peach-deep)" stroke="var(--brown)" strokeWidth="4" strokeLinejoin="round" />
      {/* body */}
      <ellipse cx="58" cy="66" rx="30" ry="26" fill="var(--cream)" stroke="var(--brown)" strokeWidth="4.5" />
      {/* wing */}
      <path
        d="M54 62c10-6 24-4 28 6-6 8-22 6-28-6Z"
        fill="var(--peach-deep)"
        stroke="var(--brown)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* beak */}
      <path d="M30 62 18 66l12 4Z" fill="var(--coral)" stroke="var(--brown)" strokeWidth="3.5" strokeLinejoin="round" />
      {/* happy eye + blush */}
      <path d="M42 56q4 4 8 0" fill="none" stroke="var(--brown)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="42" cy="68" r="4" fill="var(--coral-soft)" opacity="0.6" />
    </svg>
  );
}

/** Heart held by a paw — for the "loving care" message. */
export function HeartPaw({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <path
        d="M60 96C38 80 22 66 22 48c0-12 9-21 20-21 8 0 14 4 18 10 4-6 10-10 18-10 11 0 20 9 20 21 0 18-16 32-38 48Z"
        fill="var(--coral)"
        stroke="var(--brown)"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <ellipse cx="49" cy="48" rx="4.5" ry="6" fill="var(--cream-warm)" transform="rotate(-12 49 48)" />
      <ellipse cx="60" cy="44" rx="4.5" ry="6" fill="var(--cream-warm)" />
      <ellipse cx="71" cy="48" rx="4.5" ry="6" fill="var(--cream-warm)" transform="rotate(12 71 48)" />
      <path
        d="M60 56c7 0 11 4.5 11 10S67 75 60 75s-11-3.5-11-9 4-10 11-10Z"
        fill="var(--cream-warm)"
      />
    </svg>
  );
}

/** A trail of paw prints walking diagonally — decorative divider. */
export function PawTrail({ className }: IllustrationProps) {
  return (
    <div className={className} aria-hidden="true">
      <PawPrint className="w-5 h-5 rotate-[20deg]" />
      <PawPrint className="w-5 h-5 -mt-1 ml-5 rotate-[28deg]" />
      <PawPrint className="w-5 h-5 -mt-1 ml-1 rotate-[20deg]" />
    </div>
  );
}

/** Row of pets strolling along an edge — used above the footer. */
export function WalkingPets({ className }: IllustrationProps) {
  return (
    <div
      className={`flex items-end justify-center gap-4 sm:gap-8 ${className ?? ""}`}
      aria-hidden="true"
    >
      <Doggo className="w-14 h-14 sm:w-20 sm:h-20" />
      <PawPrint className="w-4 h-4 mb-2 rotate-12 text-brown/30" />
      <PawPrint className="w-4 h-4 mb-5 -rotate-6 text-brown/30 hidden sm:block" />
      <Kitty className="w-12 h-12 sm:w-[4.25rem] sm:h-[4.25rem]" />
      <PawPrint className="w-4 h-4 mb-3 rotate-6 text-brown/30 hidden sm:block" />
      <Birdie className="w-9 h-9 sm:w-12 sm:h-12 mb-1" />
      <PawPrint className="w-4 h-4 mb-5 -rotate-12 text-brown/30 hidden md:block" />
      <Doggo className="w-12 h-12 sm:w-16 sm:h-16 -scale-x-100 hidden md:block" />
      <PawPrint className="w-4 h-4 mb-2 rotate-12 text-brown/30 hidden lg:block" />
      <Kitty className="w-14 h-14 sm:w-[4.75rem] sm:h-[4.75rem] -scale-x-100 hidden lg:block" />
    </div>
  );
}
