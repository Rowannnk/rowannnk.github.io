import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type ScrollTextRevealProps = {
  children: ReactNode;
  className?: string;
};

function ScrollTextReveal({ children, className = "" }: ScrollTextRevealProps) {
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const element = textRef.current;

    if (!element) return;

    const words = element.querySelectorAll("[data-scroll-word]");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        {
          opacity: 0,
          y: 12,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.035,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }, element);

    return () => ctx.revert();
  }, []);

  const text = String(children).trim();
  const wordsList = text.split(/\s+/);

  return (
    <p ref={textRef} className={className}>
      {wordsList.map((word, index) => (
        <span
          key={`${word}-${index}`}
          data-scroll-word
          className="inline-block"
        >
          {word}
          {index < wordsList.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </p>
  );
}

export default ScrollTextReveal;
