export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="shell">
        <div className="rounded-[32px] border-2 border-black bg-[#ffb6d6] p-7 md:p-14 relative overflow-hidden">
          <span className="absolute -right-8 -top-12 text-[180px] font-black leading-none text-white/35 select-none">@</span>
          <div className="relative max-w-4xl">
            <p className="eyebrow mb-6">Let&apos;s connect</p>
            <h2 className="section-title">Have a challenge worth solving?</h2>
            <p className="mt-7 text-lg md:text-xl leading-relaxed max-w-2xl">I&apos;m always open to conversations about data, FinTech, machine learning, and thoughtful collaborations.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="mailto:daryllai28@gmail.com" className="rounded-full bg-[#141414] text-white px-6 py-3.5 font-bold hover:bg-[#3157ff] transition-colors">Email me <span className="arrow inline-block">↗</span></a>
              <a href="https://www.linkedin.com/in/daryllaiwhlyk/" target="_blank" rel="noreferrer" className="rounded-full bg-white border border-black px-6 py-3.5 font-bold hover:bg-[#d9ff62] transition-colors">LinkedIn <span className="arrow inline-block">↗</span></a>
              <a href="https://github.com/StocialAbyss" target="_blank" rel="noreferrer" className="rounded-full bg-white border border-black px-6 py-3.5 font-bold hover:bg-[#d9ff62] transition-colors">GitHub <span className="arrow inline-block">↗</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
