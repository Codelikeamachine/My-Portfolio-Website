import type { MouseEventHandler } from "react";

type SiteHeaderProps = {
  activeSection: string;
  menuOpen: boolean;
  onBackToTop: MouseEventHandler<HTMLAnchorElement>;
  onMenuToggle: () => void;
  onNavigate: () => void;
};

const navigation = [
  { label: "About", href: "#about" },
  { label: "Selected work", href: "#work" },
  { label: "Journey", href: "#experience" },
];

export function SiteHeader({
  activeSection,
  menuOpen,
  onBackToTop,
  onMenuToggle,
  onNavigate,
}: SiteHeaderProps) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header" id="top">
        <nav className="nav-shell wrap" aria-label="Main navigation">
          <a
            className="brand"
            href="#top"
            aria-label="Armaan Saraswat, home"
            onClick={onBackToTop}
          >
            Armaan Saraswat<span>.</span>
          </a>
          <button
            className="nav-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={onMenuToggle}
          >
            <span></span>
            <span></span>
          </button>
          <div
            className={`site-menu${menuOpen ? " is-open" : ""}`}
            id="site-menu"
          >
            {navigation.map(({ label, href }) => {
              const section = href.slice(1);
              const isCurrent = activeSection === section;
              return (
                <a
                  key={section}
                  className={isCurrent ? "is-current" : undefined}
                  href={href}
                  aria-current={isCurrent ? "location" : undefined}
                  onClick={onNavigate}
                >
                  {label}
                </a>
              );
            })}
            <a className="nav-contact" href="#contact" onClick={onNavigate}>
              Let’s talk <span aria-hidden="true">↗</span>
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
