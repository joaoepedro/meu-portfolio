/**
 * Monograma "jp" (a mesma marca da foto de perfil do Instagram), redesenhado em vetor.
 * A cor vem do texto (currentColor); a altura, de className (ex.: "h-7 w-auto").
 */
export default function Logo({ className = '', titulo }) {
  return (
    <svg
      viewBox="250 95 580 890"
      className={className}
      role={titulo ? 'img' : undefined}
      aria-label={titulo}
      aria-hidden={titulo ? undefined : true}
    >
      <g fill="none" stroke="currentColor" strokeWidth="44" strokeLinecap="round" strokeLinejoin="round">
        <path d="M383 480H337A58 58 0 0 0 279 538V634A58 58 0 0 0 337 692H424A58 58 0 0 0 482 634V234" />
        <path d="M598 845V445A58 58 0 0 1 656 387H743A58 58 0 0 1 801 445V541A58 58 0 0 1 743 599H697" />
      </g>
      <circle cx="482" cy="128" r="28" fill="currentColor" />
      <circle cx="598" cy="951" r="28" fill="currentColor" />
    </svg>
  );
}
