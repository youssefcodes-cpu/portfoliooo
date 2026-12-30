interface SlowratLogoProps {
  className?: string;
}

export function SlowratLogo({ className = '' }: SlowratLogoProps) {
  return (
    <span
      className={`inline-block select-none font-sans font-extrabold uppercase leading-[0.84] text-ink ${className}`}
      style={{
        fontSize: 'clamp(1.65rem, 2.55vw, 2.35rem)',
        letterSpacing: '-0.055em',
        transform: 'scaleX(1.16)',
        transformOrigin: 'left top',
      }}
      dir="ltr"
      aria-label="Y&A"
    >
      Y&amp;A
    </span>
  );
}
