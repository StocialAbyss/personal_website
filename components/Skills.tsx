import { credentials, skillGroups } from "@/content/profile";

export default function Skills() {
  return (
    <section id="skills" className="section bg-[#d9ff62]">
      <div className="shell">
        <h2 className="section-title">What I work with.</h2>

        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {skillGroups.map((group) => (
            <div key={group.name} className="border-t-2 border-black pt-5">
              <h3 className="text-xl font-extrabold tracking-[-.03em]">{group.name}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="pill border-black/25 bg-white/60">{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 border-t-2 border-black pt-5 md:grid-cols-[200px_1fr] md:gap-8">
          <h3 className="text-xl font-extrabold tracking-[-.03em]">Credentials</h3>
          <ul className="flex flex-col gap-2 font-semibold md:flex-row md:flex-wrap md:gap-x-8">
            {credentials.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
