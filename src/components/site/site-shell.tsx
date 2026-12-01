import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, Radio, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { COMPANY, NAVIGATION } from "@/components/site/site-data";

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="site-frame">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content" className="site-main">{children}</main>
      <SiteFooter />
    </div>
  );
}

function BrandLockup({ footer = false }: { footer?: boolean }) {
  return (
    <Link className={`brand-lockup${footer ? " brand-lockup--footer" : ""}`} to="/" aria-label={`${COMPANY.name} home`}>
      <span className="brand-mark"><Radio aria-hidden="true" /></span>
      <span className="brand-wordmark">
        <strong>{COMPANY.name}</strong>
        <small>INDEPENDENT HOME NETWORK</small>
      </span>
    </Link>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="site-utility-bar">
        <div className="site-utility-inner">
          <span>INDEPENDENT INTERNET &amp; CABLE TV</span>
          <span>Serving {COMPANY.serviceArea}</span>
        </div>
      </div>
      <header className="site-header">
        <div className="site-header-main">
          <BrandLockup />
          <nav aria-label="Main navigation" className={`site-nav${menuOpen ? " is-open" : ""}`}>
            {NAVIGATION.map((item) => (
              <Link
                key={item.to}
                className="site-nav-link"
                to={item.to}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button asChild className="site-nav-contact" size="sm">
              <Link to="/contact" onClick={() => setMenuOpen(false)}>
                Ask about service <ArrowUpRight />
              </Link>
            </Button>
          </nav>
          <Button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="site-menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            size="icon"
            variant="outline"
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </header>
    </>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-main">
          <div className="footer-brand">
            <BrandLockup footer />
            <p className="footer-description">
              Independent internet and cable TV services, shaped around how you connect at home.
            </p>
          </div>
          <div className="footer-column">
            <h2>Explore</h2>
            <ul>
              <li><Link to="/internet">Internet services</Link></li>
              <li><Link to="/cable-tv">Cable TV</Link></li>
              <li><Link to="/about">About us</Link></li>
              <li><Link to="/contact">Contact &amp; FAQs</Link></li>
            </ul>
          </div>
          <div className="footer-column">
            <h2>Contact</h2>
            <ul>
              <li><span>{COMPANY.phone}</span></li>
              <li><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
              <li><span>{COMPANY.address}</span></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {COMPANY.name}</span>
          <span><Link to="/privacy-policy">Privacy</Link> &nbsp;·&nbsp; <Link to="/terms">Terms</Link></span>
        </div>
      </div>
    </footer>
  );
}