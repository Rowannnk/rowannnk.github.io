import { useEffect, useState, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { createLenisStore, LenisContext } from "@/contexts/LenisContext";

gsap.registerPlugin(ScrollTrigger);

type SmoothScrollProps = {
  children: ReactNode;
};

function SmoothScroll({ children }: SmoothScrollProps) {
  const [store] = useState(() => createLenisStore());

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      autoRaf: false,
    });

    const updateScrollTrigger = () => {
      ScrollTrigger.update();
    };

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    store.set(lenis);

    lenis.on("scroll", updateScrollTrigger);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off("scroll", updateScrollTrigger);
      gsap.ticker.remove(raf);

      store.set(null);
      lenis.destroy();
    };
  }, [store]);

  return (
    <LenisContext.Provider value={store}>{children}</LenisContext.Provider>
  );
}

export default SmoothScroll;
