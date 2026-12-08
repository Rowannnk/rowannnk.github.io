import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import DeveloperWorkspace from "@/components/three/DeveloperWorkspace";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { useLenis } from "@/contexts/LenisContext";

function Hero() {
  const frameRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-80px)] items-center overflow-hidden bg-[#F8F8F5]"
    >
      <div
        aria-hidden="true"
        className="dot-pattern pointer-events-none absolute inset-0 opacity-30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rotate-12 border-2 border-[#111827] bg-[#FFD600] sm:h-96 sm:w-96"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full border-2 border-[#111827] bg-[#2563EB]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-6 pb-20 pt-24 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-3 border-2 border-[#111827] bg-[#FFD600] px-3 py-2 shadow-[4px_4px_0px_#111827]">
            <span className="h-2.5 w-2.5 rounded-full border border-[#111827] bg-[#2563EB]" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#111827] sm:text-xs">
              Hello, I'm
            </span>
          </div>

          <h1 className="mt-7 font-heading text-5xl font-bold leading-[0.98] tracking-[-0.065em] text-[#111827] min-[380px]:text-6xl sm:text-7xl lg:text-[5.5rem] xl:text-[6.5rem]">
            Min Khant
            <br />
            Kyaw<span className="text-[#2563EB]">.</span>
          </h1>

          <div className="mt-6 inline-block -rotate-1 border-2 border-[#111827] bg-[#2563EB] px-3 py-2 shadow-[4px_4px_0px_#111827]">
            <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
              Full-Stack Developer
            </h2>
          </div>

          <p className="mt-7 max-w-lg text-base leading-8 text-gray-700 sm:text-lg">
            I build thoughtful digital products, design reliable systems, and
            turn complex ideas into useful experiences.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/projects"
              className="inline-flex min-h-12 items-center justify-center gap-3 border-2 border-[#111827] bg-[#FFD600] px-5 py-3 text-sm font-bold text-[#111827] shadow-[4px_4px_0px_#111827] transition-all duration-200 hover:-translate-y-1 hover:translate-x-0.5 hover:shadow-[6px_6px_0px_#111827] active:translate-x-1 active:translate-y-1 active:shadow-none"
            >
              View my work
              <ArrowUpRight size={17} />
            </Link>
            <a
              href="/Professional_CV.pdf"
              download="Min-Khant-Kyaw-CV.pdf"
              className="inline-flex min-h-12 items-center justify-center gap-3 border-2 border-[#111827] bg-white px-5 py-3 text-sm font-bold text-[#111827] shadow-[4px_4px_0px_#111827] transition-all duration-200 hover:-translate-y-1 hover:translate-x-0.5 hover:bg-[#E5EDFF] hover:shadow-[6px_6px_0px_#111827] active:translate-x-1 active:translate-y-1 active:shadow-none"
            >
              Download CV
              <Download size={17} />
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              const target = document.getElementById("about");

              if (target && lenis) {
                lenis.scrollTo(target, {
                  duration: 1.8,
                  offset: -80,
                  easing: (t) => 1 - Math.pow(1 - t, 4),
                });
              }
            }}
            className="mt-12 inline-flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-gray-600 transition-colors hover:text-[#2563EB] sm:text-xs"
          >
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#111827] bg-white shadow-[2px_2px_0px_#111827]"
            >
              <ArrowDown size={14} />
            </motion.span>
            Scroll to explore
          </button>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 35, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{
            duration: 0.85,
            delay: 0.15,
            ease: "easeOut",
          }}
          className="relative flex min-h-[340px] items-center justify-center sm:min-h-[470px] lg:min-h-[560px]"
        >
          <div
            ref={frameRef}
            aria-hidden="true"
            className="absolute inset-x-2 top-10 bottom-10 rotate-3 border-2 border-[#111827] bg-[#2563EB] shadow-[8px_8px_0px_#111827] sm:inset-x-5"
          />

          <div
            aria-hidden="true"
            className="absolute -right-1 top-2 z-10 h-20 w-20 rounded-full border-2 border-[#111827] bg-[#FFD600] shadow-[4px_4px_0px_#111827] sm:right-0 sm:h-24 sm:w-24"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-1 left-0 z-10 h-16 w-16 rotate-12 border-2 border-[#111827] bg-[#FFD600] shadow-[4px_4px_0px_#111827] sm:left-2 sm:h-20 sm:w-20"
          />

          <div className="relative z-20 w-full">
            <DeveloperWorkspace />
          </div>
          <div className="absolute -bottom-3 right-2 z-30 -rotate-3 border-2 border-[#111827] bg-[#FFD600] px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#111827] shadow-[4px_4px_0px_#111827] sm:right-5 sm:text-xs">
            Building something great ✳
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
