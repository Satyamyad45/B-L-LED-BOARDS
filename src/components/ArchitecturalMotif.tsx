interface ArchitecturalMotifProps {
  variant: 'hero-arch' | 'studio-compass' | 'gallery-lattice' | 'obsidian-rings' | 'delivery-curves';
}

export function ArchitecturalMotif({ variant }: ArchitecturalMotifProps) {
  if (variant === 'hero-arch') {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 right-0 h-[520px] w-[520px] text-[#B8843B]/18"
        viewBox="0 0 520 520"
        fill="none"
      >
        <circle cx="340" cy="210" r="190" stroke="currentColor" strokeWidth="1" />
        <circle cx="340" cy="210" r="140" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <path
          d="M170 460V240C170 146 246 70 340 70C434 70 510 146 510 240V460"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M210 460V250C210 178 268 120 340 120C412 120 470 178 470 250V460"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <line x1="120" y1="210" x2="520" y2="210" stroke="currentColor" strokeWidth="0.75" />
        <line x1="340" y1="0" x2="340" y2="480" stroke="currentColor" strokeWidth="0.75" />
      </svg>
    );
  }

  if (variant === 'studio-compass') {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-0 h-[440px] w-[440px] text-[#9E7030]/14"
        viewBox="0 0 440 440"
        fill="none"
      >
        <polygon
          points="90,40 270,40 330,100 330,280 270,340 90,340 30,280 30,100"
          stroke="currentColor"
          strokeWidth="1"
        />
        <polygon
          points="115,75 245,75 295,125 295,255 245,305 115,305 65,255 65,125"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeDasharray="5 5"
        />
        <circle cx="180" cy="190" r="88" stroke="currentColor" strokeWidth="0.9" />
      </svg>
    );
  }

  if (variant === 'gallery-lattice') {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-6 h-[280px] w-[380px] text-[#B8843B]/15"
        viewBox="0 0 380 280"
        fill="none"
      >
        <path d="M40 260L190 20L340 260" stroke="currentColor" strokeWidth="1" />
        <path d="M95 260L190 95L285 260" stroke="currentColor" strokeWidth="0.9" />
        <rect x="135" y="135" width="110" height="110" transform="rotate(45 190 190)" stroke="currentColor" strokeWidth="0.9" />
        <line x1="0" y1="190" x2="380" y2="190" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 5" />
      </svg>
    );
  }

  if (variant === 'obsidian-rings') {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 right-0 h-[460px] w-[460px] text-[#E3BA7D]/12"
        viewBox="0 0 460 460"
        fill="none"
      >
        <circle cx="280" cy="260" r="210" stroke="currentColor" strokeWidth="1" />
        <circle cx="280" cy="260" r="155" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" />
        <circle cx="280" cy="260" r="100" stroke="currentColor" strokeWidth="0.9" />
        <path d="M70 260H460" stroke="currentColor" strokeWidth="0.7" />
        <path d="M280 50V460" stroke="currentColor" strokeWidth="0.7" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-0 h-[320px] w-[420px] text-[#B8843B]/16"
      viewBox="0 0 420 320"
      fill="none"
    >
      <path d="M-20 300C40 160 150 90 320 90" stroke="currentColor" strokeWidth="1.1" />
      <path d="M-20 320C70 195 170 135 360 135" stroke="currentColor" strokeWidth="0.9" strokeDasharray="4 6" />
      <circle cx="320" cy="90" r="5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
