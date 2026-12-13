import type { MouseEventHandler } from "react";

type SiteFooterProps = {
  onBackToTop: MouseEventHandler<HTMLAnchorElement>;
};

export function SiteFooter({ onBackToTop }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <a
          className="brand brand-footer"
          href="#top"
          aria-label="Back to top"
          onClick={onBackToTop}
        >
          Armaan Saraswat<span>.</span>
        </a>
        <p>
          Built with purpose. Always learning.
          <span>
            © <span>{new Date().getFullYear()}</span> Armaan Saraswat
          </span>
        </p>
        <div className="footer-links">
          <a
            href="https://github.com/Codelikeamachine"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/ArmaanSaraswat"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
          <a
            href="https://www.instagram.com/imnot_armaan"
            target="_blank"
            rel="noreferrer"
          >
            Instagram ↗
          </a>
          <a href="#top" onClick={onBackToTop}>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
