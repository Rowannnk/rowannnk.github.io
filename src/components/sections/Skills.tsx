import { Code2, Server, Database, Wrench, Layers3, Cloud } from "lucide-react";
import useGsapReveal from "@/hooks/useGsapReveal";
import ScrollTextReveal from "@/components/animations/ScrollTextReveal";

export const skillGroups = [
  {
    title: "Frontend Development",
    subtitle: "Web & mobile interfaces",
    icon: Code2,
    color: "bg-[#FFD600]",
    skills: [
      "React",
      "Next.js",
      "React Native",
      "Vue.js",
      "Redux",
      "JavaScript",
      "TypeScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Blade",
    ],
  },
  {
    title: "Backend Development",
    subtitle: "Server-side & API development",
    icon: Server,
    color: "bg-[#2563EB] text-white",
    skills: ["NestJS", "PHP", "Laravel", "Node.js", "Python", "REST API"],
  },
  {
    title: "Database Management",
    subtitle: "Data modeling & storage",
    icon: Database,
    color: "bg-[#FFD600]",
    skills: [
      "Database Design",
      "Database Management",
      "PostgreSQL",
      "MySQL",
      "SQL",
    ],
  },
  {
    title: "Cloud, DevOps & Deployment",
    subtitle: "Cloud infrastructure & deployment",
    icon: Cloud,
    color: "bg-[#FFD600]",
    skills: [
      "AWS",
      "Microsoft Azure",
      "DigitalOcean",
      "Docker",
      "Nginx",
      "GitHub Actions",
      "CI/CD",
    ],
  },
  {
    title: "Testing & Integration",
    subtitle: "Quality & connected systems",
    icon: Wrench,
    color: "bg-[#2563EB] text-white",
    skills: ["Unit Testing", "API Integration", "API Testing"],
  },
];

function Skills() {
  const sectionRef = useGsapReveal();
  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative overflow-hidden border-t-2 border-[#111827] bg-[#F8F8F5] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="dot-pattern pointer-events-none absolute inset-0 opacity-20"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
        <div data-gsap-reveal>
          <div className="inline-flex items-center gap-2 border-2 border-[#111827] bg-[#2563EB] px-3 py-2 text-white shadow-[3px_3px_0px_#111827]">
            <Layers3 size={15} />
            <span className="font-mono text-xs font-bold uppercase tracking-wider">
              My toolkit
            </span>
          </div>

          <h2
            data-gsap-text
            className="mt-7 font-heading text-5xl font-bold leading-tight tracking-tight text-[#111827] sm:text-6xl lg:text-7xl"
          >
            <span className="block overflow-hidden">
              <span className="inline-block" data-gsap-word>
                Skills
              </span>{" "}
              <span className="inline-block" data-gsap-word>
                &
              </span>{" "}
              <span className="inline-block text-[#2563EB]" data-gsap-word>
                Tech
              </span>
            </span>

            <span className="block overflow-hidden">
              <span className="relative inline-block" data-gsap-word>
                Stack.
                <span className="absolute -bottom-1 left-0 -z-10 h-3 w-full bg-[#FFD600]" />
              </span>
            </span>
          </h2>

          <ScrollTextReveal className="mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
            The technologies and tools I use to design, develop, and deliver
            reliable digital experiences.
          </ScrollTextReveal>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <div
                key={group.title}
                data-gsap-reveal
                className="group relative"
              >
                <div className="absolute inset-0 translate-x-2 translate-y-2 border-2 border-[#111827] bg-[#FFD600]" />

                <div className="relative h-full border-2 border-[#111827] bg-white p-6 transition-transform duration-200 group-hover:-translate-x-1 group-hover:-translate-y-1 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-gray-400">
                        {String(index + 1).padStart(2, "0")} / 05
                      </span>
                      <h3 className="mt-2 font-heading text-2xl font-bold text-[#111827]">
                        {group.title}
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        {group.subtitle}
                      </p>
                    </div>

                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center border-2 border-[#111827] shadow-[3px_3px_0px_#111827] ${group.color}`}
                    >
                      <Icon size={25} />
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="border-2 border-[#111827] bg-[#F8F8F5] px-3 py-2 font-mono text-xs font-semibold text-[#111827] transition-colors hover:bg-[#FFD600]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
