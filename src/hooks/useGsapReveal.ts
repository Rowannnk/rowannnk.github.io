import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function useGsapReveal() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      const elements = section.querySelectorAll("[data-gsap-reveal]");

      gsap.fromTo(
        elements,
        {
          autoAlpha: 0,
          y: 65,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          stagger: 0.18,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        },
      );

      const textHeadings = section.querySelectorAll("[data-gsap-text]");

      textHeadings.forEach((heading) => {
        const words = heading.querySelectorAll("[data-gsap-word]");

        gsap.fromTo(
          words,
          {
            yPercent: 110,
            rotateX: -75,
            opacity: 0,
          },
          {
            yPercent: 0,
            rotateX: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.12,
            ease: "power4.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return sectionRef;
}

export default useGsapReveal;
