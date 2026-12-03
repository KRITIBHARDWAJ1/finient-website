/**
 * A photograph of people at work in a fixed frame, so the page never shifts
 * while it loads and a replacement image of any size fits. Lazy-loaded: the
 * frames all sit below the fold.
 */
import Image from "next/image";
import { ILLUSTRATIONS, type IllustrationId } from "@/content/illustrations";

export function Illustration({ id, sizes, className = "" }: { id: IllustrationId; sizes: string; className?: string }) {
  const { src, alt, temporary } = ILLUSTRATIONS[id];
  return (
    <div data-temporary={temporary || undefined} className={`relative overflow-hidden rounded-[1.75rem] bg-navy ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} loading="lazy" className="object-cover" />
    </div>
  );
}
