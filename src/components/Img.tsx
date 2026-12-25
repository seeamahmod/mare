import { image, type ImageName } from "../data/images";

type Props = { name: ImageName; alt: string; sizes: string; className?: string; position?: string; eager?: boolean; priority?: boolean };

export function Img({ name, alt, sizes, className = "", position, eager, priority }: Props) {
  const { src, srcSet, width, height } = image(name);
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={eager || priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : undefined}
      style={position ? { objectPosition: position } : undefined}
      className={`object-cover ${className}`}
    />
  );
}

/** A cropped photo that fills its frame. `parallax` is the speed from the Figma layer name. */
export function Frame({ className = "", parallax, imgClass = "", ...img }: Props & { parallax?: number; imgClass?: string }) {
  return (
    <div className={`relative overflow-hidden bg-blush ${className}`} data-parallax-img={parallax}>
      <Img {...img} className={`absolute inset-0 size-full ${imgClass}`} />
    </div>
  );
}
