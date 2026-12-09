import {
  BriefcaseBusiness,
  Code2,
  Database,
  MapPin,
  CalendarDays,
} from "lucide-react";
import useGsapReveal from "@/hooks/useGsapReveal";
import ScrollTextReveal from "@/components/animations/ScrollTextReveal";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const experiences = [
  {
    type: "SOFTWARE ENGINEERING",
    title: "Full-Stack Developer",
    organization: "Digit7s",
    period: "APR 2026 — DEC 2026",
    location: "Thailand",
    description:
      "Developing and maintaining full-stack web applications, working across frontend interfaces, backend services, and database systems. Contributing to production-focused software development using modern web technologies and cloud platforms.",
    technologies: [
      "React",
      "TypeScript",
      "Vue.js",
      "Laravel",
      "PHP",
      "PostgreSQL",
      "AWS",
      "DigitalOcean",
    ],
    icon: Code2,
    color: "bg-[#FFD600]",
    showPeriod: true,
  },
  {
    type: "PRODUCT & TECHNOLOGY",
    title: "Technical Product Manager",
    organization: "Project Experience",
    period: "",
    location: "University Project",
    description:
      "Experience in connecting product goals with technical execution, including understanding requirements, planning features, defining project direction, and coordinating the development process.",
    technologies: [
      "Product Strategy",
      "Requirements Analysis",
      "Feature Planning",
      "System Design",
      "Agile",
      "Project Coordination",
    ],
    icon: BriefcaseBusiness,
    color: "bg-[#2563EB] text-white",
    showPeriod: false,
  },
  {
    type: "DATA & ANALYTICS",
    title: "Data Scientist",
    organization: "Independent",
    period: "2024 — 2025",
    location: "Freelance",
    description:
      "Worked on freelance data science projects, exploring datasets, analyzing information, and applying data-driven approaches to uncover patterns and generate useful insights.",
    technologies: [
      "Python",
      "SQL",
      "Data Analysis",
      "Statistics",
      "Data Visualization",
    ],
    icon: Database,
    color: "bg-[#FFD600]",
    showPeriod: true,
  },
];

function Experience() {
  const sectionRef = useGsapReveal();

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const line = section.querySelector<HTMLElement>("[data-timeline-line]");

    if (!line) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: line,
            start: "top 75%",
            end: "bottom 65%",
            scrub: 1,
          },
        },
      );
    }, section);

    const cleanups: (() => void)[] = [];

    const cards = section.querySelectorAll<HTMLElement>(
      "[data-experience-card]",
    );

    cards.forEach((card) => {
      const surface = card.querySelector<HTMLElement>(
        "[data-experience-surface]",
      );

      if (!surface) return;

      gsap.set(surface, {
        transformPerspective: 1000,
        transformOrigin: "center center",
      });

      const rotateX = gsap.quickTo(surface, "rotationX", {
        duration: 0.4,
        ease: "power3.out",
      });

      const rotateY = gsap.quickTo(surface, "rotationY", {
        duration: 0.4,
        ease: "power3.out",
      });

      const handlePointerMove = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;

        const bounds = card.getBoundingClientRect();

        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;

        rotateX(-y * 5);
        rotateY(x * 7);
      };

      const handlePointerLeave = () => {
        rotateX(0);
        rotateY(0);
      };

      card.addEventListener("pointermove", handlePointerMove);
      card.addEventListener("pointerleave", handlePointerLeave);

      cleanups.push(() => {
        card.removeEventListener("pointermove", handlePointerMove);
        card.removeEventListener("pointerleave", handlePointerLeave);
      });
    });

    return () => {
      cleanups.forEach((cleanup) => cleanup());
      ctx.revert();
    };
  }, [sectionRef]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative overflow-hidden border-t-2 border-[#111827] bg-[#F8F8F5] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="dot-pattern pointer-events-none absolute inset-0 opacity-20"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
        <div data-gsap-reveal>
          <div className="inline-flex items-center gap-2 border-2 border-[#111827] bg-[#FFD600] px-3 py-2 shadow-[3px_3px_0px_#111827]">
            <BriefcaseBusiness size={15} />
            <span className="font-mono text-xs font-bold uppercase tracking-wider">
              My journey
            </span>
          </div>

          <h2
            data-gsap-text
            className="mt-7 font-heading text-5xl font-bold leading-tight tracking-tight text-[#111827] sm:text-6xl lg:text-7xl"
          >
            <span className="block overflow-hidden">
              <span className="inline-block" data-gsap-word>
                Experience
              </span>{" "}
              <span className="inline-block" data-gsap-word>
                &
              </span>
            </span>

            <span className="block overflow-hidden">
              <span className="inline-block text-[#2563EB]" data-gsap-word>
                Growth.
              </span>
            </span>
          </h2>

          <ScrollTextReveal className="mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
            My professional journey across software engineering, product
            management, and data science.
          </ScrollTextReveal>
        </div>

        <div className="relative mt-16 space-y-12">
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-6 top-8 w-1 sm:left-8"
          >
            <div
              data-timeline-line
              className="h-full w-full origin-top scale-y-0 bg-[#2563EB]"
            />
          </div>

          {experiences.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                data-experience-card
                data-gsap-reveal
                className="relative pl-16 sm:pl-20"
              >
                <div
                  className={`absolute left-0 top-7 z-10 flex h-12 w-12 items-center justify-center border-2 border-[#111827] shadow-[3px_3px_0px_#111827] sm:left-2 sm:h-14 sm:w-14 ${item.color}`}
                >
                  <Icon size={23} />
                </div>

                <div className="absolute left-12 top-12 h-0 w-4 border-t-2 border-[#111827] sm:left-16 sm:w-4" />

                <div
                  data-experience-surface
                  className="relative border-2 border-[#111827] bg-white p-6 shadow-[5px_5px_0px_#111827] sm:p-8"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#2563EB]">
                        {item.type}
                      </span>

                      <h3 className="mt-2 font-heading text-2xl font-bold text-[#111827] sm:text-3xl">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-lg font-bold text-gray-600">
                        {item.organization}
                      </p>
                    </div>

                    {item.showPeriod && (
                      <span className="inline-flex w-fit items-center gap-2 border-2 border-[#111827] bg-[#FFD600] px-3 py-2 font-mono text-xs font-bold text-[#111827]">
                        <CalendarDays size={14} />
                        {item.period}
                      </span>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-4 text-xs font-semibold text-gray-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={14} />
                      {item.location}
                    </span>
                  </div>

                  <p className="mt-5 max-w-3xl text-sm leading-7 text-gray-600 sm:text-base">
                    {item.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="border-2 border-[#111827] bg-[#F8F8F5] px-3 py-2 font-mono text-[10px] font-semibold text-[#111827] sm:text-xs"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Experience;
