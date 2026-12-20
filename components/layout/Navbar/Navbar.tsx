"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { NavDrawer } from "./NavDrawer";
import styles from "./Navbar.module.css";

export function Navbar({ homePath = "" }: { homePath?: string }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("");


  useEffect(() => {
    if (homePath) return;
    const sections = siteConfig.navItems.map(item => ({ href: item.href, element: document.querySelector(item.href) }));
    let frame = 0;
    const update = () => {
      frame = 0;
      const readingLine = Math.max(120, window.innerHeight * .25);
      const active = sections.find(({ element }) => {
        if (!element) return false;
        const rect = element.getBoundingClientRect();
        return rect.top <= readingLine && rect.bottom > readingLine;
      });
      setActiveHref(active?.href ?? "");
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [homePath]);

  return (
    <>
      <header className={styles.navbar}>
        <div className={`wrap ${styles.inner}`}>
          <Link href={homePath || "#main-content"} className={styles.brand} aria-label="Dilber Tuesta — Inicio">
            <svg width="48" height="44" viewBox="0 0 50 46" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 40V16L29 3L47 13V40L29 43L3 40ZM29 3V43M3 29L29 23L47 28"/>
              <path d="M8 23V18L14 15V21ZM20 20V12L29 8L42 15V21L29 17ZM10 41V32L21 30V42M36 42V31L42 32V41"/>
            </svg>
            <span>{siteConfig.ownerName}<small>Maestro constructor</small></span>
          </Link>
          <nav
            className={styles.navbar__nav}
            aria-label="Navegación principal"
          >
            {siteConfig.navItems.map((item) => (
              <a
                key={item.href}
                href={`${homePath}${item.href}`}
                aria-current={activeHref === item.href ? "location" : undefined}
                className={styles.link}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className={styles.actions}>
            <a href={`${homePath}#contacto`} className="main-action">
              Cotizar <span>mi proyecto</span><ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <button type="button" onClick={() => setDrawerOpen(true)} aria-label="Abrir menú de navegación" aria-expanded={drawerOpen} aria-controls="nav-drawer">
              <Menu size={24} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>
      <NavDrawer
        activeHref={activeHref}
        homePath={homePath}
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </>
  );
}
