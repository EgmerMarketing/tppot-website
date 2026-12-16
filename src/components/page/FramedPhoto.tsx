import Image from "next/image";
import type { Photo } from "@/lib/photos";
import { cn } from "@/lib/utils";

/*
  A published photo in the logo-frame shape (square top-left and
  bottom-right corners). The aspect ratio crops; object-position keeps
  faces in frame.
*/
export default function FramedPhoto({
  photo,
  sizes,
  className,
  aspect = "aspect-[16/9]",
  position = "center",
  priority = false,
  rounded = "rounded-frame-card",
}: {
  photo: Photo;
  sizes: string;
  className?: string;
  aspect?: string;
  position?: string;
  priority?: boolean;
  rounded?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-chip", aspect, rounded, className)}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={{ objectPosition: position }}
      />
    </div>
  );
}
