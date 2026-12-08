import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useMotionValue, useSpring } from "motion/react";

gsap.registerPlugin(ScrollTrigger);

const firstLine = "MY".split("");
const secondLine = "EXPERIENCE".split("");

function ExperienceTeaser() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  const cursorX = useSpring(useMotionValue(0), {
    stiffness: 350,
    damping: 28,
  });

  const cursorY = useSpring(useMotionValue(0), {
    stiffness: 350,
    damping: 28,
  });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const firstWord = section.querySelector("[data-experience-first]");
    const secondWord = section.querySelector("[data-experience-second]");
    const accent = section.querySelector("[data-experience-accent]");
    const yellowShape = section.querySelector("[data-yellow-shape]");
    const blueShape = section.querySelector("[data-blue-shape]");

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });

      timeline
        .fromTo(
          firstWord,
          { xPercent: -45, skewX: -8 },
          {
            xPercent: 0,
            skewX: 0,
            duration: 1.1,
            ease: "power4.out",
          },
        )
        .fromTo(
          secondWord,
          { xPercent: 45, skewX: 8 },
          {
            xPercent: 0,
            skewX: 0,
            duration: 1.2,
            ease: "power4.out",
          },
          "-=0.85",
        )
        .fromTo(
          accent,
          { scaleX: 0 },
          {
            scaleX: 1.08,
            duration: 0.75,
            ease: "power3.inOut",
          },
          "-=0.55",
        )
        .fromTo(
          yellowShape,
          { x: 0, y: 0, rotation: 12 },
          {
            x: -12,
            y: 12,
            rotation: 18,
            duration: 1.2,
            ease: "power3.out",
          },
          "-=1.1",
        )
        .fromTo(
          blueShape,
          { x: 0, y: 0 },
          {
            x: 12,
            y: -12,
            duration: 1.2,
            ease: "power3.out",
          },
          "<",
        );
    }, section);

    return () => ctx.revert();
  }, []);

  function handlePointerMove(event: React.PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType === "touch") return;

    const bounds = event.currentTarget.getBoundingClientRect();

    cursorX.set(event.clientX - bounds.left);
    cursorY.set(event.clientY - bounds.top);
  }

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-y-2 border-[#111827] bg-[#F8F8F5]"
    >
      <div
        aria-hidden="true"
        className="dot-pattern pointer-events-none absolute inset-0 opacity-30"
      />

      <div
        data-yellow-shape
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 border-2 border-[#111827] bg-[#FFD600] sm:h-96 sm:w-96"
      />

      <div
        data-blue-shape
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full border-2 border-[#111827] bg-[#2563EB]"
      />

      <Link
        to="/experience"
        aria-label="See my experience"
        onPointerEnter={(event) => {
          if (event.pointerType !== "touch") {
            setIsHovering(true);
          }
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setIsHovering(false)}
        className="group relative z-10 flex min-h-[320px] cursor-none items-center justify-center px-5 py-24 sm:min-h-[420px] sm:px-8 lg:min-h-[500px]"
      >
        <h2 className="relative z-10 w-full text-center font-heading text-[14vw] font-bold leading-[0.85] tracking-[-0.075em] sm:text-[11vw] lg:text-[9rem]">
          <span
            data-experience-first
            className="mb-2 block overflow-hidden pb-2"
          >
            {firstLine.map((letter, index) => (
              <span
                key={`${letter}-${index}`}
                className="inline-block text-[#111827] transition-colors duration-300 group-hover:text-[#2563EB]"
              >
                {letter}
              </span>
            ))}
          </span>
          <span data-experience-second className="block overflow-hidden pb-3">
            {secondLine.map((letter, index) => (
              <span
                key={`${letter}-${index}`}
                className="inline-block text-[#2563EB] transition-all duration-300 group-hover:text-[#FFD600] group-hover:[-webkit-text-stroke:2px_#111827]"
              >
                {letter}
              </span>
            ))}
            <span className="inline-block text-[#FFD600]">.</span>
          </span>
        </h2>
        <motion.div
          initial={false}
          animate={{
            opacity: isHovering ? 1 : 0,
            scale: isHovering ? 1 : 0.6,
          }}
          transition={{ duration: 0.2 }}
          style={{ x: cursorX, y: cursorY }}
          className="pointer-events-none absolute left-0 top-0 z-30 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap border-2 border-[#111827] bg-[#FFD600] px-4 py-3 font-heading text-xs font-bold uppercase text-[#111827] shadow-[4px_4px_0px_#111827] md:flex"
        >
          See my experience
          <ArrowUpRight size={17} />
        </motion.div>
      </Link>
    </section>
  );
}

export default ExperienceTeaser;
