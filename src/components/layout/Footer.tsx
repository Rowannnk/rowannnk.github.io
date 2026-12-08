import { useEffect, useRef } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;

    if (!footer) return;

    const ctx = gsap.context(() => {
      const revealElements = footer.querySelectorAll("[data-footer-reveal]");

      gsap.fromTo(
        revealElements,
        {
          autoAlpha: 0,
          y: 45,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.18,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footer,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }, footer);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="border-t-2 border-[#111827] bg-[#FFD600]"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div data-footer-reveal>
            <a
              href="#home"
              className="group inline-block font-heading text-3xl font-bold tracking-tight text-[#111827]"
            >
              Portfolio
              <span className="text-[#2563EB] transition-colors group-hover:text-white">
                .
              </span>
            </a>

            <p className="mt-2 text-sm text-[#111827]/70">
              Building ideas into digital experiences.
            </p>
          </div>

          <a
            href="#home"
            data-footer-reveal
            className="group inline-flex w-fit items-center gap-2 border-2 border-[#111827] bg-white px-4 py-3 text-sm font-bold shadow-[3px_3px_0px_#111827] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
          >
            Back to top
            <ArrowUp
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-1"
            />
          </a>
        </div>

        <div
          data-footer-reveal
          className="flex flex-col justify-between gap-3 border-t-2 border-[#111827]/30 pt-6 text-xs font-medium text-[#111827]/70 sm:flex-row"
        >
          <p>
            © {new Date().getFullYear()} Min Khant Kyaw. All rights reserved.
          </p>

          <p className="flex items-center gap-1">
            Designed & built with care
            <ArrowUpRight
              size={13}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
