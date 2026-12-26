import Image, { type ImageProps } from "next/image";
import { photos } from "@/data/photos";

export default function SiteImage({ src, alt, ...props }: ImageProps) {
  const photo = typeof src === "string" ? photos[src] : undefined;
  return <Image {...props} src={photo ?? src} alt={alt} />;
}
