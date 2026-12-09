import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  ExternalLink,
  FolderGit2,
  Layers3,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import useGsapReveal from "@/hooks/useGsapReveal";
import ScrollTextReveal from "@/components/animations/ScrollTextReveal";
import { getAdjacentProjects, getProjectBySlug } from "@/data/projects";

function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const pageRef = useGsapReveal();

  if (!project) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#F8F8F5] px-6 pt-20">
        <div className="text-center">
          <h1 className="font-heading text-5xl font-bold text-[#111827]">
            Project not found.
          </h1>
          <Link
            to="/projects"
            className="mt-8 inline-flex items-center gap-2 border-2 border-[#111827] bg-[#FFD600] px-5 py-3 font-mono text-xs font-bold uppercase shadow-[4px_4px_0px_#111827]"
          >
            <ArrowLeft size={16} />
            All projects
          </Link>
        </div>
      </main>
    );
  }

  const { previous, next } = getAdjacentProjects(project.slug);
  const isYellow = project.color === "yellow";

  return (
    <main
      ref={pageRef}
      className="min-h-screen border-t-2 border-[#111827] bg-[#F8F8F5] pt-20"
    >
      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-20 sm:px-8 sm:py-28">
        <div
          aria-hidden="true"
          className="dot-pattern pointer-events-none absolute inset-0 opacity-20"
        />

        <div className="relative mx-auto max-w-7xl">
          <div data-gsap-reveal>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 border-2 border-[#111827] bg-white px-4 py-2 font-mono text-xs font-bold uppercase shadow-[3px_3px_0px_#111827] transition-transform hover:-translate-y-1"
            >
              <ArrowLeft size={15} />
              Back to projects
            </Link>
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div data-gsap-reveal>
              <span
                className={`inline-flex items-center gap-2 border-2 border-[#111827] px-3 py-2 font-mono text-xs font-bold uppercase tracking-wider shadow-[3px_3px_0px_#111827] ${
                  isYellow ? "bg-[#FFD600]" : "bg-[#2563EB] text-white"
                }`}
              >
                <FolderGit2 size={15} />
                Project / {project.number}
              </span>

              <h1 className="mt-8 font-heading text-5xl font-bold leading-tight tracking-tight text-[#111827] sm:text-7xl lg:text-8xl">
                {project.name}
                <span className="text-[#2563EB]">.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg font-semibold leading-8 text-gray-700 sm:text-xl">
                {project.subtitle}
              </p>

              <p className="mt-5 max-w-2xl text-base leading-8 text-gray-600">
                {project.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="border-2 border-[#111827] bg-white px-4 py-2 font-mono text-xs font-bold">
                  {project.category}
                </span>
                <span className="border-2 border-[#111827] bg-[#FFD600] px-4 py-2 font-mono text-xs font-bold">
                  {project.role}
                </span>
              </div>
            </div>

            <div
              data-gsap-reveal
              className={`border-2 border-[#111827] p-7 shadow-[8px_8px_0px_#111827] sm:p-9 ${
                isYellow
                  ? "bg-[#FFD600] text-[#111827]"
                  : "bg-[#2563EB] text-white"
              }`}
            >
              <span className="font-mono text-xs font-bold uppercase tracking-widest opacity-70">
                Project overview
              </span>

              <div className="mt-8 space-y-6">
                <div>
                  <p className="font-mono text-xs uppercase opacity-70">
                    Project
                  </p>
                  <p className="mt-2 text-xl font-bold">{project.name}</p>
                </div>

                <div className="h-px bg-current opacity-30" />

                <div>
                  <p className="font-mono text-xs uppercase opacity-70">
                    My role
                  </p>
                  <p className="mt-2 text-xl font-bold">{project.role}</p>
                </div>

                <div className="h-px bg-current opacity-30" />

                <div>
                  <p className="font-mono text-xs uppercase opacity-70">
                    Technologies
                  </p>
                  <p className="mt-2 text-xl font-bold">
                    {project.technologies.length} technologies
                  </p>
                </div>

                <div className="h-px bg-current opacity-30" />

                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-widest opacity-70">
                    Explore project
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border-2 border-[#111827] bg-white px-3 py-2 text-xs font-bold text-[#111827] shadow-[3px_3px_0px_#111827] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
                      >
                        <FolderGit2 size={15} />
                        GitHub
                        <ExternalLink size={13} />
                      </a>
                    )}

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border-2 border-[#111827] bg-[#2563EB] px-3 py-2 text-xs font-bold text-white shadow-[3px_3px_0px_#111827] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
                      >
                        Live Demo
                        <ArrowUpRight size={13} />
                      </a>
                    )}

                    {!project.github && !project.demo && (
                      <span className="font-mono text-xs font-semibold opacity-70">
                        Links coming soon.
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="border-y-2 border-[#111827] bg-white px-6 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div data-gsap-reveal>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#2563EB]">
              01 / About the project
            </span>

            <h2 className="mt-5 font-heading text-4xl font-bold text-[#111827] sm:text-5xl">
              Understanding the project.
            </h2>
          </div>

          <div data-gsap-reveal className="space-y-6">
            {project.overview.map((paragraph, index) => (
              <ScrollTextReveal
                key={index}
                className="text-base leading-8 text-gray-600 sm:text-lg"
              >
                {paragraph}
              </ScrollTextReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div data-gsap-reveal>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#2563EB]">
              02 / Capabilities
            </span>

            <h2 className="mt-5 max-w-3xl font-heading text-4xl font-bold text-[#111827] sm:text-6xl">
              What the project offers.
            </h2>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.features.map((feature, index) => (
              <div
                key={feature}
                data-gsap-reveal
                className="flex items-start gap-4 border-2 border-[#111827] bg-white p-5 shadow-[4px_4px_0px_#111827]"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-[#111827] bg-[#FFD600]">
                  <Check size={18} />
                </div>

                <div>
                  <span className="font-mono text-[10px] font-bold text-[#2563EB]">
                    FEATURE / {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-2 text-sm font-bold leading-6 text-[#111827]">
                    {feature}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contributions */}
      <section className="border-y-2 border-[#111827] bg-white px-6 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div data-gsap-reveal>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#2563EB]">
              03 / My contributions
            </span>

            <h2 className="mt-5 max-w-3xl font-heading text-4xl font-bold text-[#111827] sm:text-6xl">
              How I contributed.
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-gray-600">
              The areas I worked on, the technical decisions I contributed to,
              and the implementation behind the project.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {project.contributions.map((item, index) => (
              <article
                key={item.title}
                data-gsap-reveal
                className="border-2 border-[#111827] bg-[#F8F8F5] p-7 shadow-[5px_5px_0px_#111827] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[8px_8px_0px_#111827]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center border-2 border-[#111827] bg-[#FFD600]">
                    <Code2 size={23} />
                  </div>

                  <span className="font-mono text-xs font-bold text-gray-400">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-7 font-heading text-xl font-bold text-[#111827] sm:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="border-b-2 border-[#111827] bg-[#FFD600] px-6 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div data-gsap-reveal>
            <span className="font-mono text-xs font-bold uppercase tracking-widest">
              04 / Technology stack
            </span>

            <h2 className="mt-5 font-heading text-4xl font-bold text-[#111827] sm:text-5xl">
              Built with the right tools.
            </h2>
          </div>

          <div data-gsap-reveal>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="border-2 border-[#111827] bg-white px-4 py-3 font-mono text-xs font-bold text-[#111827] shadow-[3px_3px_0px_#111827] sm:text-sm"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      {project.images.length > 0 && (
        <section className="px-6 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <div data-gsap-reveal>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                05 / Project gallery
              </span>

              <h2 className="mt-5 font-heading text-4xl font-bold text-[#111827] sm:text-6xl">
                A closer look.
              </h2>
            </div>

            <div
              className={`mt-14 grid gap-8 ${
                project.images.length === 1
                  ? "grid-cols-1"
                  : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {project.images.map((image, index) => (
                <figure key={image.src} data-gsap-reveal>
                  <div
                    className={`flex min-h-64 items-center justify-center overflow-hidden border-2 border-[#111827] p-4 shadow-[5px_5px_0px_#111827] ${
                      image.type === "mobile" ? "bg-[#2563EB]" : "bg-[#FFD600]"
                    }`}
                  >
                    <img
                      src={image.src}
                      alt={`${project.name} - ${image.label}`}
                      loading="lazy"
                      className={`h-auto max-h-[600px] w-full ${
                        image.type === "mobile"
                          ? "max-w-[260px] rounded-2xl border-[5px] border-[#111827] bg-white object-contain"
                          : "border-[5px] border-[#111827] bg-white object-contain"
                      }`}
                    />
                  </div>

                  <figcaption className="mt-4 flex items-center justify-between">
                    <span className="font-bold text-[#111827]">
                      {image.label}
                    </span>
                    <span className="font-mono text-xs font-bold text-gray-400">
                      SCREEN / {String(index + 1).padStart(2, "0")}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Previous / Next */}
      <section className="border-t-2 border-[#111827] bg-[#F8F8F5] px-6 py-16 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row">
          {previous ? (
            <Link
              to={`/projects/${previous.slug}`}
              className="group border-2 border-[#111827] bg-white p-5 shadow-[4px_4px_0px_#111827] transition-all hover:-translate-y-1"
            >
              <span className="font-mono text-xs font-bold text-gray-400">
                PREVIOUS PROJECT
              </span>
              <span className="mt-3 flex items-center gap-3 font-heading text-xl font-bold text-[#111827]">
                <ArrowLeft size={20} />
                {previous.name}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {next && (
            <Link
              to={`/projects/${next.slug}`}
              className="group border-2 border-[#111827] bg-[#FFD600] p-5 text-right shadow-[4px_4px_0px_#111827] transition-all hover:-translate-y-1"
            >
              <span className="font-mono text-xs font-bold text-gray-600">
                NEXT PROJECT
              </span>
              <span className="mt-3 flex items-center justify-end gap-3 font-heading text-xl font-bold text-[#111827]">
                {next.name}
                <ArrowRight size={20} />
              </span>
            </Link>
          )}
        </div>
      </section>

      <div className="sr-only">
        <Layers3 />
      </div>
    </main>
  );
}

export default ProjectDetailPage;
