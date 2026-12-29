"use client";

import { useEffect, useRef, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { ButtonLink } from "@/components/atoms/Button";
import { BrandLogo } from "@/components/atoms/BrandLogo";
import styles from "./MarketingNavbar.module.css";

const links = [
  ["Services", "#services"],
  ["Our work", "#work"],
  ["How we work", "#process"],
  ["About us", "#about"],
] as const;

export function MarketingNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 851px)");

    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleMediaChange);
    return () => {
      mediaQuery.removeEventListener("change", handleMediaChange);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        event.target instanceof Node &&
        !headerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  return (
    <header ref={headerRef} className={styles.navbar}>
      <div className={styles.container}>
        <a className={styles.logo} href="#top" aria-label="QuickOps Home">
          <BrandLogo />
        </a>
        <nav className={styles.desktopNav} aria-label="Primary navigation">
          {links.map(([label, href]) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className={styles.navActions}>
          <span className={styles.ctaWrap}>
            <ButtonLink href="#contact" variant="secondary">
              Get in touch
            </ButtonLink>
          </span>
          <button
            ref={toggleButtonRef}
            type="button"
            className={styles.menuToggle}
            aria-expanded={isOpen}
            aria-controls="mobile-primary-nav"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? (
              <X size={20} weight="bold" aria-hidden="true" />
            ) : (
              <List size={20} weight="bold" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      {isOpen ? (
        <nav
          id="mobile-primary-nav"
          className={styles.mobileNav}
          aria-label="Primary navigation"
        >
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className={styles.mobileNavLink}
              onClick={() => setIsOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

