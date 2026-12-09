import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import { useLenis } from "@/contexts/LenisContext";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import ProjectsPage from "@/pages/ProjectsPage";
import ExperiencePage from "@/pages/ExperiencePage";
import ExperienceTeaser from "@/components/sections/ExperienceTeaser";
import ProjectDetailPage from "@/pages/ProjectDetailPage";
import PortfolioTerminal from "@/components/ui/PortfolioTerminal";

function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <ExperienceTeaser />
      <Contact />
    </main>
  );
}

function ScrollHandler() {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const frame = requestAnimationFrame(() => {
      // Recalculate all ScrollTrigger positions after route changes.
      ScrollTrigger.refresh();

      if (hash) {
        const target = document.getElementById(hash.slice(1));

        if (target) {
          lenis.scrollTo(target, {
            duration: 1.2,
            offset: -80,
          });
        }
      } else {
        lenis.scrollTo(0, {
          duration: 0.8,
        });
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, lenis]);

  return null;
}

function App() {
  return (
    <SmoothScroll>
      <ScrollHandler />
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="/experience" element={<ExperiencePage />} />
      </Routes>

      <Footer />
      <PortfolioTerminal />
    </SmoothScroll>
  );
}

export default App;
