import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen pt-28 pb-10 flex items-center overflow-hidden">
      <div className="shell w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_290px] gap-12 lg:gap-16 items-end">
          <div className="reveal min-w-0">
            <div className="flex items-center gap-3 mb-8">
              <span className="w-2.5 h-2.5 rounded-full bg-[#3157ff]" />
              <p className="eyebrow">Singapore · Applied Computing (FinTech)</p>
            </div>
            <h1 className="display max-w-4xl">
              I turn data into <span className="text-[#3157ff]">decisions.</span>
            </h1>
            <p className="mt-8 text-lg md:text-xl leading-relaxed max-w-2xl muted">
              Hey, I&apos;m Daryl — a FinTech undergraduate building machine learning, analytics, and cloud solutions with a practical eye for business impact.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#projects" className="rounded-full bg-[#141414] text-white px-6 py-3.5 font-bold hover:bg-[#3157ff] transition-colors">Explore my work ↓</a>
              <a href="mailto:daryllai28@gmail.com" className="rounded-full border border-black/25 px-6 py-3.5 font-bold hover:bg-white transition-colors">Say hello <span className="arrow inline-block">↗</span></a>
            </div>
          </div>

          <div className="relative justify-self-center lg:justify-self-end reveal" style={{ animationDelay: "140ms" }}>
            <div className="absolute -inset-5 rounded-[52%_48%_45%_55%] bg-[#d9ff62] rotate-6" />
            <div className="relative w-[250px] h-[300px] md:w-[280px] md:h-[340px] rounded-[48%_52%_46%_54%] overflow-hidden border-2 border-black">
              <Image src="/portrait.jpg" alt="Daryl Lai" fill priority sizes="280px" className="object-cover object-top" />
            </div>
            <div className="absolute -right-7 bottom-8 bg-[#3157ff] text-white rounded-full w-24 h-24 grid place-items-center text-center text-xs font-bold leading-tight rotate-6 border-2 border-black">
              Data<br />+ ideas
            </div>
          </div>
        </div>

        <div className="mt-20 pt-5 border-t border-black/20 flex flex-wrap justify-between gap-4 text-xs font-bold uppercase tracking-[.12em]">
          <span>Python · SQL · C# · Java</span>
          <span>ML · ETL · Power BI · AWS</span>
          <span>Scroll to explore ↓</span>
        </div>
      </div>
    </section>
  );
}
