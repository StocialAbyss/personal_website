import Image from "next/image";
import Link from "next/link";

// Cross-link into Lens mode: three photos and a way in.
const photos = [
  { src: "/photography/DSCN2043.jpg", alt: "Plum blossoms on a bare branch" },
  { src: "/photography/DSCN2222.jpg", alt: "A man in a dark coat feeding deer in a park" },
  { src: "/photography/photo_2026-04-13_18-23-45.jpg", alt: "Colourful wooden houses reflected in a still harbour at dusk" },
];

export default function LensTeaser() {
  return (
    <section id="lens-teaser" className="section bg-[#0f0f0e] text-[#ecebe6]">
      <div className="shell">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="section-title max-w-2xl">Away from the keyboard, I take photos.</h2>
          <Link
            href="/lens"
            className="shrink-0 self-start rounded-full bg-[#ecebe6] px-6 py-3.5 font-bold text-[#141414] hover:bg-[#d9a55b] transition-colors md:self-auto"
          >
            Switch to Lens <span className="arrow inline-block" aria-hidden>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {photos.map((photo) => (
            <div key={photo.src} className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-black">
              <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 92vw, 380px" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
