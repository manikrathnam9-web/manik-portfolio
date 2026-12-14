"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { portfolio } from "@/data/portfolio";

const navigation = [
  { id: "top", label: "Home", href: "#top" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "certifications", label: "Certifications", href: "#certifications" },
  { id: "achievements", label: "Achievements", href: "#achievements" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  const [activeId, setActiveId] = useState("top");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sectionIds = navigation.map((item) => item.id);
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveId(id);
          }
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 },
      );
      observer.observe(el);
      observers.push(observer);
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <header className={`site-header-outer ${scrolled ? "site-header-scrolled" : ""}`}>
      <div className="section-wrap site-header">
        <a aria-label={`${portfolio.name} — home`} className="brand-logo" href="#top">
          <span className="brand-monogram">{portfolio.initials}</span>
          <span className="hidden sm:inline">{portfolio.name}</span>
        </a>

        <nav aria-label="Main navigation" className="desktop-nav">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`nav-link ${activeId === item.id ? "nav-link-active" : ""}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a className="header-cta" href="#contact">
            <span className="pulse-dot" />
            <span>Let’s Connect</span>
            <ArrowUpRight size={14} />
          </a>

          <button
            aria-controls="mobile-navigation"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            type="button"
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      <div className={`mobile-nav-drawer ${mobileOpen ? "open" : ""}`} id="mobile-navigation">
        <nav aria-label="Mobile navigation" className="mobile-nav-list">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`mobile-nav-link ${activeId === item.id ? "mobile-nav-link-active" : ""}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
