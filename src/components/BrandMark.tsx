interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  illuminated?: boolean;
}

export function BrandMark({ size = 'sm', illuminated = true }: BrandMarkProps) {
  const dims =
    size === 'sm' ? 'h-8 w-8' : size === 'md' ? 'h-10 w-10' : 'h-12 w-12';

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center rounded-md border border-[#C6934B]/60 bg-[#15171B] transition-all duration-200 ${dims}`}
      style={{
        boxShadow: illuminated
          ? '0 0 12px rgba(212, 164, 94, 0.35), inset 0 1px 0 rgba(255, 240, 200, 0.25)'
          : 'inset 0 1px 0 rgba(255, 255, 255, 0.12)',
      }}
      aria-hidden="true"
    >
      {/* Tiny corner standoff pins */}
      <span className="absolute top-1 left-1 h-[2px] w-[2px] rounded-full bg-[#C6934B]/70" />
      <span className="absolute top-1 right-1 h-[2px] w-[2px] rounded-full bg-[#C6934B]/70" />
      <span className="absolute bottom-1 left-1 h-[2px] w-[2px] rounded-full bg-[#C6934B]/70" />
      <span className="absolute bottom-1 right-1 h-[2px] w-[2px] rounded-full bg-[#C6934B]/70" />

      {/* Precision Interlocking B L Monogram */}
      <svg
        viewBox="0 0 32 32"
        className="h-[68%] w-[68%]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M6.5 7.5H13.2C15.5 7.5 17 8.8 17 10.8C17 12.2 16.1 13.3 14.8 13.7C16.5 14.1 17.6 15.4 17.6 17.2C17.6 19.6 15.8 21 13.2 21H6.5V7.5Z"
          stroke="#F3D9A6"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path d="M6.5 14H13.5" stroke="#F3D9A6" strokeWidth="1.5" />
        <path
          d="M19.5 11V24.5H26"
          stroke="#C6934B"
          strokeWidth="1.85"
          strokeLinecap="square"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
