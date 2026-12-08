import { Award, ExternalLink, FileText } from "lucide-react";
import useGsapReveal from "@/hooks/useGsapReveal";
import ScrollTextReveal from "@/components/animations/ScrollTextReveal";

const certificates = [
  {
    number: "01",
    name: "AWS Academy Cloud Foundations",
    issuer: "AWS Academy",
    date: "February 1, 2024",
    hours: "20 hours",
    image: "/certificates/previews/aws-cloud-foundations.png",
    pdf: "AWS_Academy_Graduate___AWS_Academy_Cloud_Foundations_Badge20250702-30-cs5f8m (1).pdf",
    badge: "https://www.credly.com/go/y5NXq2tJ",
    accent: "bg-[#FFD600]",
  },
  {
    number: "02",
    name: "AWS Academy Cloud Developing",
    issuer: "AWS Academy",
    date: "February 13, 2025",
    hours: "40 hours",
    image: "/certificates/previews/aws-cloud-developing.png",
    pdf: "AWS_Academy_Graduate___AWS_Academy_Cloud_Developing_Badge20250702-26-54g5t7 (1).pdf",
    accent: "bg-[#2563EB]",
  },
  {
    number: "03",
    name: "100 Days of Cloud — AWS",
    issuer: "KodeKloud",
    date: "January 22, 2026",
    image: "/certificates/previews/100-days-cloud-aws.png",
    pdf: "KodeKloud_100Days_AWS.pdf",
    accent: "bg-[#FFD600]",
  },
  {
    number: "04",
    name: "100 Days of Cloud — Azure",
    issuer: "KodeKloud",
    date: "January 27, 2026",
    image: "/certificates/previews/100-days-cloud-azure.png",
    pdf: "KodeKloud_100days_Azure.pdf",
    accent: "bg-[#2563EB]",
  },
];

function Certifications() {
  const sectionRef = useGsapReveal();

  return (
    <section
      ref={sectionRef}
      id="certifications"
      className="relative overflow-hidden border-t-2 border-[#111827] bg-[#F8F8F5] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="dot-pattern pointer-events-none absolute inset-0 opacity-20"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
        <div data-gsap-reveal>
          <div className="inline-flex items-center gap-2 border-2 border-[#111827] bg-[#FFD600] px-3 py-2 text-[#111827] shadow-[3px_3px_0px_#111827]">
            <Award size={15} />
            <span className="font-mono text-xs font-bold uppercase tracking-wider">
              My achievements
            </span>
          </div>

          <h2
            data-gsap-text
            className="mt-7 font-heading text-5xl font-bold leading-tight tracking-tight text-[#111827] sm:text-6xl lg:text-7xl"
          >
            <span className="block overflow-hidden">
              <span className="inline-block" data-gsap-word>
                Certificates
              </span>
            </span>

            <span className="block overflow-hidden">
              <span className="relative inline-block" data-gsap-word>
                & Learning.
                <span className="absolute -bottom-1 left-0 -z-10 h-3 w-full bg-[#2563EB]" />
              </span>
            </span>
          </h2>

          <ScrollTextReveal className="mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
            A collection of certifications and learning achievements that
            reflect my continuous journey in cloud computing and software
            development.
          </ScrollTextReveal>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {certificates.map((certificate) => (
            <article
              key={certificate.number}
              data-gsap-reveal
              className="group relative"
            >
              <div
                className={`absolute inset-0 translate-x-2 translate-y-2 border-2 border-[#111827] ${certificate.accent}`}
              />

              <div className="relative h-full border-2 border-[#111827] bg-white p-5 transition-transform duration-200 group-hover:-translate-x-1 group-hover:-translate-y-1 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-bold tracking-widest text-gray-400">
                    CERTIFICATE / {certificate.number}
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center border-2 border-[#111827] bg-[#F8F8F5] shadow-[3px_3px_0px_#111827]">
                    <Award size={21} />
                  </div>
                </div>

                <div className="mt-6 overflow-hidden border-2 border-[#111827] bg-[#F8F8F5]">
                  <img
                    src={certificate.image}
                    alt={`${certificate.name} certificate`}
                    className="aspect-[16/10] w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>

                <div className="mt-6">
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    {certificate.issuer}
                  </p>

                  <h3 className="mt-2 font-heading text-2xl font-bold leading-tight text-[#111827] sm:text-3xl">
                    {certificate.name}
                  </h3>

                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500">
                    <span>{certificate.date}</span>
                    {certificate.hours && (
                      <span className="font-mono font-semibold text-[#111827]">
                        {certificate.hours}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t-2 border-[#111827] pt-5">
                  <a
                    href={`/certificates/${encodeURIComponent(certificate.pdf)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border-2 border-[#111827] bg-[#FFD600] px-4 py-3 font-mono text-xs font-bold uppercase tracking-wide text-[#111827] transition-all hover:-translate-y-1 hover:shadow-[3px_3px_0px_#111827]"
                  >
                    <FileText size={15} />
                    View Certificate
                    <ExternalLink size={13} />
                  </a>

                  {certificate.badge && (
                    <a
                      href={certificate.badge}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 border-2 border-[#111827] bg-[#2563EB] px-4 py-3 font-mono text-xs font-bold uppercase tracking-wide text-white transition-all hover:-translate-y-1 hover:shadow-[3px_3px_0px_#111827]"
                    >
                      Credly Badge
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
