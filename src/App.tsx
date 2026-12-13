import { useEffect, useState, type MouseEvent } from "react";
import {
  About,
  ContactSection,
  Hero,
  Journey,
  Principles,
  Toolkit,
  Work,
} from "./components/PortfolioSections";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";

const contactEmail = "armaansaraswat1@gmail.com";
const trackedSections = ["about", "work", "experience", "contact"];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    const revealTargets = document.querySelectorAll<HTMLElement>(
      [
        ".intro-grid > div",
        ".section-heading",
        ".project-card",
        ".project-note",
        ".principles-heading",
        ".principle-item",
        ".toolkit-intro",
        ".skill-row",
        ".journey-heading",
        ".timeline-item",
        ".learning-strip",
        ".contact-inner > *",
      ].join(","),
    );

    revealTargets.forEach((element, index) => {
      element.dataset.reveal = "";
      element.style.setProperty("--reveal-delay", `${(index % 3) * 80}ms`);
    });

    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    revealTargets.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              first.boundingClientRect.top - second.boundingClientRect.top,
          );

        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );

    trackedSections.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        document.querySelector<HTMLButtonElement>(".nav-toggle")?.focus();
      }
    };
    const closeOnOutsideClick = (event: globalThis.MouseEvent) => {
      const navigation = document.querySelector(".nav-shell");
      if (navigation && !navigation.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("click", closeOnOutsideClick);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("click", closeOnOutsideClick);
    };
  }, [menuOpen]);

  const scrollToTop = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  const copyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText)
        throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(contactEmail);
      setCopyStatus("Email address copied.");
    } catch {
      const helper = document.createElement("textarea");
      helper.value = contactEmail;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.append(helper);
      helper.select();
      const copied = document.execCommand("copy");
      helper.remove();
      setCopyStatus(copied ? "Email address copied." : contactEmail);
    }
  };

  return (
    <>
      <SiteHeader
        activeSection={activeSection}
        menuOpen={menuOpen}
        onBackToTop={scrollToTop}
        onMenuToggle={() => setMenuOpen((open) => !open)}
        onNavigate={() => setMenuOpen(false)}
      />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Principles />
        <Toolkit />
        <Journey />
        <ContactSection copyStatus={copyStatus} onCopyEmail={copyEmail} />
      </main>
      <SiteFooter onBackToTop={scrollToTop} />
    </>
  );
}
