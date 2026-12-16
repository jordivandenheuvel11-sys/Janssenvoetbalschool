import Image, { type ImageProps } from "next/image";
import type { GalleryPhoto } from "@/lib/gallery";

type SiteImageProps = {
  photo: GalleryPhoto;
  className?: string;
  priority?: boolean;
  sizes: string;
  fill?: boolean;
  quality?: number;
  style?: React.CSSProperties;
};

/**
 * next/image wrapper for gallery photos with Dutch alt + intentional crop.
 */
export default function SiteImage({
  photo,
  className,
  priority = false,
  sizes,
  fill = false,
  quality = 85,
  style,
}: SiteImageProps) {
  const shared: Pick<ImageProps, "alt" | "className" | "priority" | "sizes" | "quality" | "style"> = {
    alt: photo.alt,
    className,
    priority,
    sizes,
    quality,
    style: {
      objectFit: "cover",
      objectPosition: photo.objectPosition ?? "center",
      ...style,
    },
  };

  if (fill) {
    return <Image src={photo.src} fill {...shared} />;
  }

  return (
    <Image
      src={photo.src}
      width={photo.width}
      height={photo.height}
      {...shared}
    />
  );
}
