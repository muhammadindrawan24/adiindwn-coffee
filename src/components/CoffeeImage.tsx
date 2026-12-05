import Image from "next/image";
import { images, type ImageKey } from "@/lib/image-data";

export function CoffeeImage({
  name,
  alt,
  className = "",
  imageClassName = "",
  sizes = "100vw",
  priority = false,
}: {
  name: ImageKey;
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const asset = images[name];

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={asset.src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        placeholder="blur"
        blurDataURL={asset.blur}
        className={`object-cover ${imageClassName}`}
      />
    </div>
  );
}
