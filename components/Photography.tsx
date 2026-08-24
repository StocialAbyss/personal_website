import Image from "next/image";

const photos = [
  { src: "/photography/DSCN2043.jpg", alt: "Flower photography by Daryl Lai", span: "md:col-span-2 md:row-span-2" },
  { src: "/photography/photo_2026-04-13_18-23-31.jpg", alt: "Fireworks photography by Daryl Lai", span: "" },
  { src: "/photography/DSCN4158.jpg", alt: "Travel photography by Daryl Lai", span: "" },
  { src: "/photography/photo_2026-04-13_18-23-45.jpg", alt: "Architecture photography by Daryl Lai", span: "md:col-span-2" },
];

export default function Photography() {
  return (
    <section id="photography" className="section bg-[#3157ff] text-white">
      <div className="shell">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="eyebrow text-[#d9ff62] mb-5">Away from the keyboard</p>
            <h2 className="section-title">Through my lens.</h2>
          </div>
          <p className="max-w-sm text-white/70 leading-relaxed">Photography keeps me observant — noticing patterns, light, and the small details that make a story feel human.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[240px] md:auto-rows-[220px] gap-4">
          {photos.map((photo) => (
            <a
              key={photo.src}
              href="https://www.instagram.com/dryl.jpeg/"
              target="_blank"
              rel="noreferrer"
              aria-label="View Daryl Lai's photography on Instagram"
              className={`relative rounded-[24px] overflow-hidden border-2 border-black bg-black ${photo.span}`}
            >
              <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </a>
          ))}
        </div>
        <a href="https://www.instagram.com/dryl.jpeg/" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 font-bold border-b border-white/50 pb-1 hover:text-[#d9ff62] transition-colors">More on Instagram <span className="arrow">↗</span></a>
      </div>
    </section>
  );
}
