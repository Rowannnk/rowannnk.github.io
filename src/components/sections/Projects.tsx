import { ArrowUpRight, FolderGit2 } from "lucide-react";
import useGsapReveal from "@/hooks/useGsapReveal";
import ScrollTextReveal from "@/components/animations/ScrollTextReveal";
import { useEffect } from "react";
import gsap from "gsap";
import { Link } from "react-router-dom";
import { projects } from "@/data/projects";

function Projects() {
  const sectionRef = useGsapReveal();
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const cards = section.querySelectorAll<HTMLElement>("[data-project-card]");

    const cleanups = Array.from(cards).map((card) => {
      const surface = card.querySelector<HTMLElement>("[data-project-surface]");

      if (!surface) return () => {};

      gsap.set(surface, {
        transformPerspective: 1200,
        transformOrigin: "center center",
      });

      const rotateX = gsap.quickTo(surface, "rotationX", {
        duration: 0.45,
        ease: "power3.out",
      });

      const rotateY = gsap.quickTo(surface, "rotationY", {
        duration: 0.45,
        ease: "power3.out",
      });

      const scale = gsap.quickTo(surface, "scale", {
        duration: 0.45,
        ease: "power3.out",
      });

      const handlePointerMove = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;

        const bounds = card.getBoundingClientRect();

        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;

        rotateX(-y * 6);
        rotateY(x * 8);
        scale(1.015);
      };

      const handlePointerLeave = () => {
        rotateX(0);
        rotateY(0);
        scale(1);
      };

      card.addEventListener("pointermove", handlePointerMove);
      card.addEventListener("pointerleave", handlePointerLeave);

      return () => {
        card.removeEventListener("pointermove", handlePointerMove);
        card.removeEventListener("pointerleave", handlePointerLeave);
        gsap.killTweensOf(surface);
      };
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [sectionRef]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative overflow-hidden border-t-2 border-[#111827] bg-white py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="dot-pattern pointer-events-none absolute inset-0 opacity-20"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
        <div data-gsap-reveal>
          <div className="inline-flex items-center gap-2 border-2 border-[#111827] bg-[#FFD600] px-3 py-2 shadow-[3px_3px_0px_#111827]">
            <FolderGit2 size={15} />
            <span className="font-mono text-xs font-bold uppercase tracking-wider">
              Selected work
            </span>
          </div>

          <div className="mt-7 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2
              data-gsap-text
              className="font-heading text-5xl font-bold leading-tight tracking-tight text-[#111827] sm:text-6xl lg:text-7xl"
            >
              <span className="block overflow-hidden">
                <span className="inline-block" data-gsap-word>
                  Things
                </span>{" "}
                <span className="inline-block" data-gsap-word>
                  I've
                </span>
              </span>

              <span className="block overflow-hidden">
                <span className="inline-block text-[#2563EB]" data-gsap-word>
                  built.
                </span>
              </span>
            </h2>

            <ScrollTextReveal className="max-w-md text-base leading-8 text-gray-600 sm:text-lg">
              A selection of projects where I turn ideas into functional,
              thoughtful digital experiences.
            </ScrollTextReveal>
          </div>
        </div>

        <div className="mt-14 space-y-10">
          {projects.map((project) => (
            <article
              key={project.number}
              data-project-card
              data-gsap-reveal
              className="group relative"
            >
              <div className="absolute inset-0 translate-x-2 translate-y-2 border-2 border-[#111827] bg-[#FFD600]" />

              <div
                data-project-surface
                className="relative grid overflow-hidden border-2 border-[#111827] bg-[#F8F8F5] will-change-transform lg:grid-cols-[0.85fr_1.15fr]"
              >
                {/* Project visual panel */}
                <div
                  className={`relative flex min-h-64 items-center justify-center overflow-hidden border-b-2 border-[#111827] p-8 lg:min-h-[400px] lg:border-b-0 lg:border-r-2 ${project.color === "yellow" ? "bg-[#FFD600]" : "bg-[#2563EB]"}`}
                >
                  <span className="absolute left-5 top-5 z-10 font-mono text-xs font-bold text-[#111827]">
                    PROJECT / {project.number}
                  </span>

                  {project.images.length > 0 ? (
                    project.images.some((image) => image.type === "web") ? (
                      <div className="relative w-full pt-8">
                        {project.images.map((image) => (
                          <figure
                            key={image.src}
                            className="w-full overflow-hidden border-[5px] border-[#111827] bg-white shadow-[8px_8px_0px_#111827] transition-transform duration-500 group-hover:-translate-y-2"
                          >
                            <img
                              src={image.src}
                              alt={`${project.name} — ${image.label}`}
                              loading="lazy"
                              className="block h-auto max-h-[520px] w-full object-contain object-top"
                            />
                          </figure>
                        ))}
                      </div>
                    ) : (
                      <div className="grid w-full grid-cols-2 items-center justify-items-center gap-3 pt-8 sm:grid-cols-3 sm:gap-4">
                        {project.images.map((image, index) => (
                          <figure
                            key={image.src}
                            className="flex w-full min-w-0 flex-col items-center gap-2"
                          >
                            <img
                              src={image.src}
                              alt={`${project.name} — ${image.label}`}
                              loading="lazy"
                              className={`h-auto max-h-[340px] w-full max-w-[155px] rounded-[1.5rem] border-[5px] border-[#111827] bg-white object-contain shadow-[5px_5px_0px_#111827] transition-transform duration-300 ${
                                index % 2 === 0
                                  ? "group-hover:-rotate-2 group-hover:-translate-y-2"
                                  : "group-hover:rotate-2 group-hover:-translate-y-2"
                              }`}
                            />
                          </figure>
                        ))}
                      </div>
                    )
                  ) : (
                    <div className="relative flex h-44 w-full max-w-sm items-center justify-center border-2 border-[#111827] bg-white p-5 shadow-[7px_7px_0px_#111827] transition-transform duration-300 group-hover:-rotate-2 group-hover:scale-105">
                      <div className="w-full space-y-3">
                        <div className="flex items-center gap-2 border-b-2 border-[#111827] pb-3">
                          <span className="h-3 w-3 rounded-full border border-[#111827] bg-[#FFD600]" />
                          <span className="h-3 w-3 rounded-full border border-[#111827] bg-[#2563EB]" />
                          <span className="h-3 w-3 rounded-full border border-[#111827] bg-gray-300" />
                          <div className="ml-auto h-2 w-16 bg-gray-200" />
                        </div>
                        <div className="h-3 w-3/4 bg-[#2563EB]" />
                        <div className="h-2 w-full bg-gray-200" />
                        <div className="h-2 w-5/6 bg-gray-200" />
                        <div className="flex gap-2 pt-2">
                          <div className="h-7 w-20 border-2 border-[#111827] bg-[#FFD600]" />
                          <div className="h-7 w-16 border-2 border-[#111827] bg-white" />
                        </div>
                      </div>
                    </div>
                  )}

                  <span className="absolute bottom-5 right-5 rotate-6 border-2 border-[#111827] bg-white px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#111827]">
                    {project.category}
                  </span>
                </div>

                {/* Project information */}
                <div className="flex flex-col justify-between p-6 sm:p-9 lg:p-10">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs font-bold uppercase tracking-widest text-gray-400">
                        Featured project / {project.number}
                      </span>
                      {project.slug === "digitalpm" && (
                        <span className="border-2 border-[#111827] bg-[#FFD600] px-3 py-1 font-mono text-[10px] font-bold uppercase text-[#111827]">
                          Featured
                        </span>
                      )}
                    </div>

                    <h3 className="mt-6 font-heading text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                      {project.name}
                      <span className="text-[#2563EB]">.</span>
                    </h3>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
                      {project.description}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="border-2 border-[#111827] bg-white px-3 py-2 font-mono text-[10px] font-semibold text-[#111827] sm:text-xs"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-9">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 border-2 border-[#111827] bg-[#FFD600] px-4 py-3 text-sm font-bold text-[#111827] shadow-[3px_3px_0px_#111827] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
                    >
                      View project details
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
