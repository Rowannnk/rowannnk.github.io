import { Code2, GraduationCap, Layers3, Rocket, Terminal } from "lucide-react";
import useGsapReveal from "@/hooks/useGsapReveal";
import ScrollTextReveal from "@/components/animations/ScrollTextReveal";

const highlights = [
  {
    icon: Code2,
    value: "Clean Code",
    description: "Building maintainable and scalable applications.",
    color: "bg-[#FFD600]",
  },
  {
    icon: Layers3,
    value: "System Design",
    description: "Designing reliable architecture and solutions.",
    color: "bg-[#2563EB] text-white",
  },
  {
    icon: Rocket,
    value: "Problem Solving",
    description: "Turning complex challenges into simple experiences.",
    color: "bg-[#FFD600]",
  },
];

export const education = [
  {
    number: "01",
    university: "University of Information Technology (UIT)",
    degree: "Bachelor of Information Technology",
    location: "Yangon, Myanmar",
    period: "2019 — 2021",
    color: "bg-[#FFD600]",
  },
  {
    number: "02",
    university: "Assumption University of Thailand",
    degree: "Bachelor of Computer Science",
    focus: "Software Engineering and Development",
    location: "Bangkok, Thailand",
    period: "2022 — 2025",
    color: "bg-[#2563EB]",
  },
  {
    number: "03",
    university: "Harbour.Space Institute of Technology",
    degree: "Master in Computer Science",
    location: "Barcelona, Spain",
    period: "2026 — Present",
    color: "bg-[#FFD600]",
    current: true,
  },
];

function About() {
  const sectionRef = useGsapReveal();

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden border-t-2 border-[#111827] bg-white py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="dot-pattern pointer-events-none absolute inset-0 opacity-20"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
        <div data-gsap-reveal>
          <div className="inline-flex items-center gap-2 border-2 border-[#111827] bg-[#2563EB] px-3 py-2 text-white shadow-[3px_3px_0px_#111827]">
            <GraduationCap size={16} />
            <span className="font-mono text-xs font-bold uppercase tracking-wider">
              Academic background
            </span>
          </div>

          <h2
            data-gsap-text
            className="mt-7 font-heading text-5xl font-bold leading-tight tracking-tight text-[#111827] sm:text-6xl lg:text-7xl"
          >
            <span className="inline-block overflow-hidden">
              <span data-gsap-word className="inline-block">
                My
              </span>
            </span>{" "}
            <span className="inline-block overflow-hidden">
              <span data-gsap-word className="inline-block text-[#2563EB]">
                Education.
              </span>
            </span>
          </h2>

          <p className="mt-4 max-w-xl text-base leading-7 text-gray-600">
            My academic journey across Myanmar, Thailand, and Spain.
          </p>
        </div>

        <div className="relative ml-3 mt-14 border-l-2 border-dashed border-[#111827] sm:ml-5 sm:mt-16">
          {education.map((item) => (
            <article
              key={item.number}
              data-gsap-reveal
              className="relative pb-12 pl-8 last:pb-0 sm:pl-12"
            >
              <div
                className={`absolute -left-[13px] top-1 flex h-6 w-6 items-center justify-center border-2 border-[#111827] ${item.color}`}
              >
                <span className="h-2 w-2 bg-[#111827]" />
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="max-w-3xl">
                  <span className="font-mono text-xs font-bold tracking-wider text-gray-400">
                    {item.number} / EDUCATION
                  </span>

                  <h3 className="mt-2 font-heading text-xl font-bold leading-snug text-[#111827] sm:text-2xl">
                    {item.university}
                  </h3>

                  <p className="mt-2 text-base font-semibold text-[#2563EB]">
                    {item.degree}
                  </p>

                  {item.focus && (
                    <p className="mt-1 text-sm leading-6 text-gray-600">
                      Focus: {item.focus}
                    </p>
                  )}

                  <p className="mt-3 font-mono text-xs text-gray-500">
                    {item.location}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
                  <span className="border-2 border-[#111827] bg-white px-3 py-2 font-mono text-xs font-bold text-[#111827] shadow-[3px_3px_0px_#111827]">
                    {item.period}
                  </span>

                  {item.current && (
                    <span className="border-2 border-[#111827] bg-[#FFD600] px-3 py-2 font-mono text-[10px] font-bold uppercase text-[#111827]">
                      Currently studying
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div data-gsap-reveal className="mb-10 mt-28 sm:mt-36">
          <div className="inline-flex items-center gap-2 border-2 border-[#111827] bg-[#FFD600] px-3 py-2 shadow-[3px_3px_0px_#111827]">
            <Terminal size={15} />
            <span className="font-mono text-xs font-bold uppercase tracking-wider">
              A little about me
            </span>
          </div>

          <h2
            data-gsap-text
            className="mt-7 max-w-3xl font-heading text-5xl font-bold leading-tight tracking-tight text-[#111827] sm:text-6xl lg:text-7xl"
          >
            <span className="block overflow-hidden">
              <span className="inline-block" data-gsap-word>
                More
              </span>{" "}
              <span className="inline-block" data-gsap-word>
                than
              </span>{" "}
              <span className="inline-block" data-gsap-word>
                just
              </span>
            </span>

            <span className="block overflow-hidden">
              <span className="inline-block" data-gsap-word>
                writing
              </span>{" "}
              <span className="inline-block text-[#2563EB]" data-gsap-word>
                code.
              </span>
            </span>
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div data-gsap-reveal className="space-y-6">
            <ScrollTextReveal className="text-xl font-bold leading-relaxed text-[#111827] sm:text-2xl">
              I'm a software developer passionate about building useful products
              and solving real-world problems through technology.
            </ScrollTextReveal>

            <ScrollTextReveal className="text-base leading-8 text-gray-600">
              I enjoy working across the stack, from crafting intuitive user
              interfaces to designing backend systems and databases. I believe
              great software is not just about making things work. It's about
              making them reliable, maintainable, and meaningful.
            </ScrollTextReveal>

            <ScrollTextReveal className="text-base leading-8 text-gray-600">
              I'm always exploring new technologies, improving my engineering
              skills, and looking for better ways to turn ideas into reality.
            </ScrollTextReveal>

            <div className="inline-flex items-center gap-3 border-2 border-[#111827] bg-[#2563EB] px-4 py-3 text-white shadow-[4px_4px_0px_#111827]">
              <Code2 size={20} />
              <span className="font-mono text-xs font-bold uppercase tracking-wider">
                Think · Build · Improve
              </span>
            </div>
          </div>

          <div data-gsap-reveal className="relative">
            <div className="absolute -right-3 -top-3 h-full w-full border-2 border-[#111827] bg-[#FFD600]" />

            <div className="relative space-y-4 border-2 border-[#111827] bg-[#F8F8F5] p-6 shadow-[5px_5px_0px_#111827] sm:p-8">
              <div className="flex items-center justify-between border-b-2 border-dashed border-gray-300 pb-5">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-gray-500">
                  What I bring
                </span>
                <span className="h-3 w-3 rounded-full border border-[#111827] bg-[#2563EB]" />
              </div>

              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.value}
                    className="flex gap-4 border-2 border-[#111827] bg-white p-4 shadow-[3px_3px_0px_#111827] transition-transform hover:-translate-y-1"
                  >
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center border-2 border-[#111827] ${item.color}`}
                    >
                      <Icon size={22} />
                    </div>

                    <div>
                      <span className="font-mono text-[10px] font-bold text-gray-400">
                        0{index + 1} /
                      </span>
                      <h3 className="mt-1 font-heading text-lg font-bold text-[#111827]">
                        {item.value}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-gray-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
