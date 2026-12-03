import Image from "next/image";
import type { ProjectImage } from "@/content/projects";

/**
 * A project image inside a fixed-ratio frame. Charts and diagrams are shown
 * whole ("contain"); screenshots fill the frame from the top ("cover").
 */
export default function ProjectMedia({
  image,
  sizes,
  className = "",
  priority = false,
}: {
  image: ProjectImage;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden rounded-xl bg-white shadow-[0_8px_24px_rgba(20,20,20,.16)] ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={image.fit === "contain" ? "object-contain p-3 md:p-4" : "object-cover object-top"}
      />
    </div>
  );
}
