import sizes from "@/data/image-sizes.json";

type Meta = { w: number; h: number; sm: boolean };
const SIZES = sizes as Record<string, Meta>;

type Props = {
  name: string;
  alt: string;
  /** How wide the image is shown. Kept for readability at call sites; see note below. */
  sizes?: string;
  /** Small card photo: the 760px file is sharp enough at every screen size */
  thumb?: boolean;
  /** Above-the-fold images load eagerly with high priority */
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
  /** Drift slightly inside its frame while scrolling (see Reveal) */
  parallax?: boolean;
};

/**
 * Responsive photo from public/img. Every photo exists as a large WebP and,
 * when it is wider than 760px, a small WebP for phones and cards.
 * (Next's image optimizer is switched off, so plain srcset does the work.)
 */
export default function Img({ name, alt, priority, className, style, parallax, thumb }: Props) {
  const m = SIZES[name];
  if (!m) throw new Error(`Unknown image: ${name}`);
  const src = `/img/${name}.webp`;
  // Photos are cropped with object-fit: cover, so a tall cell needs a wider file than its
  // column width suggests: they always use the large file (lazy-loaded below the fold).
  // Small cards (thumb) offer the 760px file as well.
  const srcSet = thumb && m.sm ? `/img/${name}-sm.webp 760w, ${src} ${m.w}w` : undefined;
  const sizes = "(max-width: 767px) 90vw, 760px";
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      width={m.w}
      height={m.h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
      style={style}
      data-parallax={parallax ? "" : undefined}
    />
  );
}
