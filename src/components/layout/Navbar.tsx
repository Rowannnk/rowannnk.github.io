import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  BriefcaseBusiness,
  Code2,
  Camera,
  Users,
  MessageCircle,
  Send,
  ChevronDown,
} from "lucide-react";
import gsap from "gsap";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Contact", href: "/#contact" },
];

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/min-khant-kyaw-3ba063348",
    icon: BriefcaseBusiness,
  },
  {
    label: "GitHub",
    href: "https://github.com/Rowannnk",
    icon: Code2,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/rowannn_k/",
    icon: Camera,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/min.khant.kyaw.864684",
    icon: Users,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/34663283725",
    icon: MessageCircle,
  },
  {
    label: "Telegram",
    href: "https://t.me/minkhantkyaw_28",
    icon: Send,
  },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const location = useLocation();

  const indicatorRef = useRef<HTMLSpanElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeHref =
    location.pathname === "/projects"
      ? "/projects"
      : location.pathname === "/experience"
        ? "/experience"
        : location.pathname === "/"
          ? activeSection || location.hash || "/"
          : "/";

  useEffect(() => {
    if (location.pathname !== "/") return;

    const sectionIds = ["about", "skills", "contact"];

    const updateActiveSection = () => {
      const viewportPosition = window.innerHeight * 0.35;
      let currentSection = "";

      sectionIds.forEach((id) => {
        const section = document.getElementById(id);

        if (
          section &&
          section.getBoundingClientRect().top <= viewportPosition
        ) {
          currentSection = `/#${id}`;
        }
      });

      setActiveSection(currentSection);
    };

    const frame = requestAnimationFrame(updateActiveSection);

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveSection);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [location.pathname]);

  useEffect(() => {
    const indicator = indicatorRef.current;

    if (!indicator) return;

    gsap.fromTo(
      indicator,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 0.45,
        ease: "power3.out",
        overwrite: true,
      },
    );
  }, [activeHref]);

  useEffect(() => {
    if (!isContactOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        contactRef.current &&
        !contactRef.current.contains(event.target as Node)
      ) {
        setIsContactOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsContactOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isContactOpen]);

  useEffect(() => {
    if (!isContactOpen || !dropdownRef.current) return;

    const dropdown = dropdownRef.current;
    const items = dropdown.querySelectorAll("[data-social-item]");

    const timeline = gsap.timeline();

    timeline.fromTo(
      dropdown,
      {
        opacity: 0,
        y: -16,
        scale: 0.94,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.35,
        ease: "back.out(1.5)",
      },
    );

    timeline.fromTo(
      items,
      {
        opacity: 0,
        y: 10,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.25,
        stagger: 0.055,
        ease: "power2.out",
      },
      "-=0.15",
    );

    return () => {
      timeline.kill();
    };
  }, [isContactOpen]);

  return (
    <header className="fixed top-0 z-50 w-full border-b-2 border-[#111827] bg-[#F8F8F5]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8">
        <Link
          to="/"
          className="group font-heading text-2xl font-bold tracking-tight text-[#111827]"
          onClick={() => setIsOpen(false)}
        >
          Portfolio<span className="text-[#2563EB]">.</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => {
            const isActive = activeHref === link.href;

            return (
              <Link
                key={link.label}
                to={link.href}
                className={`group relative text-sm font-bold transition-colors hover:text-[#2563EB] ${
                  isActive ? "text-[#2563EB]" : "text-[#111827]"
                }`}
              >
                {link.label}

                {isActive && (
                  <span
                    ref={indicatorRef}
                    className="absolute -bottom-2 left-0 h-[3px] w-full origin-left bg-[#2563EB]"
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div ref={contactRef} className="relative hidden md:block">
          <button
            type="button"
            onClick={() => setIsContactOpen((previous) => !previous)}
            aria-expanded={isContactOpen}
            aria-haspopup="true"
            className="inline-flex items-center gap-2 border-2 border-[#111827] bg-[#FFD600] px-5 py-2.5 text-sm font-bold text-[#111827] shadow-[4px_4px_0px_#111827] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
          >
            Let's Talk
            <ChevronDown
              size={16}
              className={`transition-transform duration-200 ${
                isContactOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isContactOpen && (
            <div
              ref={dropdownRef}
              className="absolute right-0 top-full z-50 mt-4 w-72 origin-top-right border-2 border-[#111827] bg-white p-4 shadow-[6px_6px_0px_#111827]"
            >
              {" "}
              <h3 className="mb-1 font-heading text-lg font-bold text-[#111827]">
                Let's connect!
              </h3>
              <p className="mb-4 text-xs text-gray-500">
                Find me on social media.
              </p>
              <div className="grid grid-cols-2 gap-2">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      data-social-item
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsContactOpen(false)}
                      className="flex items-center gap-2 border-2 border-[#111827] bg-[#F8F8F5] px-3 py-3 text-xs font-bold text-[#111827] transition-colors hover:bg-[#FFD600]"
                    >
                      <Icon size={16} />
                      {social.label}
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          className="border-2 border-[#111827] bg-[#FFD600] p-2 shadow-[3px_3px_0px_#111827] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none md:hidden"
          onClick={() => setIsOpen((previous) => !previous)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {isOpen && (
        <div className="max-h-[calc(100svh-72px)] overflow-y-auto border-t-2 border-[#111827] bg-[#F8F8F5] px-6 py-6 md:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => {
              const isActive = activeHref === link.href;

              return (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`w-fit font-bold transition-colors hover:text-[#2563EB] ${
                    isActive ? "text-[#2563EB]" : "text-[#111827]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-2 border-t-2 border-[#111827] pt-4">
              <h3 className="mb-1 font-heading text-lg font-bold text-[#111827]">
                Let's connect!
              </h3>

              <p className="mb-4 text-xs text-gray-500">
                Find me on social media.
              </p>

              <div className="grid grid-cols-2 gap-2">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-2 border-2 border-[#111827] bg-white px-3 py-3 text-xs font-bold text-[#111827] transition-colors hover:bg-[#FFD600]"
                    >
                      <Icon size={16} />
                      {social.label}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
