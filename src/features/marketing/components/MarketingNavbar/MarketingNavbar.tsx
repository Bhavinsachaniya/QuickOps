"use client";

import { useEffect, useRef, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { ButtonLink } from "@/components/atoms/Button";
import { BrandLogo } from "@/components/atoms/BrandLogo";
import styles from "./MarketingNavbar.module.css";

const desktopLinks = [
  ["Services", "#services"],
  ["Our work", "#work"],
  ["How we work", "#process"],
  ["About us", "#about"],
] as const;

const mobileLinks = [
  ...desktopLinks,
  ["Engagement", "#engagement"],
  ["FAQ", "#faq"],
] as const;

const MOBILE_DRAWER_ID = "mobile-navigation-drawer";

export function MarketingNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  const closeDrawer = () => setIsOpen(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 851px)");
    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleMediaChange);
    return () => mediaQuery.removeEventListener("change", handleMediaChange);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (
        headerRef.current &&
        target instanceof Node &&
        !headerRef.current.contains(target)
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
        <a
          className={styles.logo}
          href="#top"
          aria-label="QuickOps Home"
          onClick={closeDrawer}
        >
          <BrandLogo />
        </a>
        <nav className={styles.desktopNav} aria-label="Primary navigation">
          {desktopLinks.map(([label, href]) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className={styles.navActions}>
          <span className={styles.ctaWrap} onClick={closeDrawer}>
            <ButtonLink href="#contact" variant="secondary">
              Get in touch
            </ButtonLink>
          </span>
          <button
            ref={toggleButtonRef}
            type="button"
            className={styles.menuButton}
            aria-expanded={isOpen}
            aria-controls={MOBILE_DRAWER_ID}
            aria-label={
              isOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <List size={22} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <nav
        id={MOBILE_DRAWER_ID}
        className={styles.mobileDrawer}
        aria-label="Mobile navigation"
        hidden={!isOpen}
      >
        <div className={styles.mobileDrawerInner}>
          {mobileLinks.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className={styles.mobileNavLink}
              onClick={closeDrawer}
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            className={styles.drawerCta}
            onClick={closeDrawer}
          >
            Get in touch
          </a>
        </div>
      </nav>
    </header>
  );
}

