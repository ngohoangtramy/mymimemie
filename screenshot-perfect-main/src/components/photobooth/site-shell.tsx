import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { StripIcon } from "./doodles";
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell">
      <header className="site-header">
        <Link to="/" className="brand">
          <StripIcon />
          my mi me mie<span className="text-pink">♡</span>
        </Link>
      </header>
      {children}
      <footer className="site-footer">
        <nav className="footer-links" aria-label="Footer">
          <Link to="/about">about</Link>
          <Link to="/faq">faq</Link>
          <Link to="/privacy">privacy</Link>
          <Link to="/contact">contact</Link>
        </nav>
      </footer>
    </div>
  );
}
