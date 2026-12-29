"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CaretDown, List, X } from "@phosphor-icons/react";
import { ButtonLink } from "@/components/atoms/Button";
import { BrandLogo } from "@/components/atoms/BrandLogo";
import { primaryNavLinks } from "@/features/marketing/data/navigation";
import { serviceMegaMenuGroups } from "@/features/services/data/services";
import styles from "./MarketingNavbar.module.css";

export function MarketingNavbar() {
  const pathname = usePathname();
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMegaMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMegaMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const isServicesActive = pathname?.startsWith("/services") || megaMenuOpen;
  const closeMenus = () => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header ref={headerRef} className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo} aria-label="QuickOps Home" onClick={closeMenus}>
          <BrandLogo />
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          {primaryNavLinks.map((item) => {
            if (item.href === "/services") {
              return (
                <button
                  key={item.href}
                  type="button"
                  className={`${styles.navTrigger} ${isServicesActive ? styles.navActive : ""}`}
                  aria-expanded={megaMenuOpen}
                  aria-controls="services-mega-menu"
                  onClick={() => setMegaMenuOpen((open) => !open)}
                >
                  <span>{item.label}</span>
                  <CaretDown
                    size={13}
                    weight="bold"
                    aria-hidden="true"
                    className={`${styles.caret} ${megaMenuOpen ? styles.caretOpen : ""}`}
                  />
                </button>
              );
            }

            const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${isActive ? styles.navActive : ""}`}
                onClick={closeMenus}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className={styles.navActions}>
          <span className={styles.ctaWrap}>
            <ButtonLink href="/contact" variant="secondary">
              Get in touch
            </ButtonLink>
          </span>
          <button
            type="button"
            className={styles.mobileToggle}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              setMobileMenuOpen((open) => !open);
              setMegaMenuOpen(false);
            }}
          >
            {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <List size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {megaMenuOpen && (
        <div id="services-mega-menu" className={styles.megaMenu} role="region" aria-label="Services menu">
          <div className={styles.megaMenuInner}>
            <div className={styles.megaMenuGrid}>
              {serviceMegaMenuGroups.map((group) => (
                <div key={group.key} className={styles.megaMenuColumn}>
                  <h3 className={styles.megaMenuHeading}>{group.title}</h3>
                  <ul className={styles.megaMenuList}>
                    {group.items.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          className={styles.megaMenuLink}
                          onClick={closeMenus}
                        >
                          {service.navLabel}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className={styles.megaMenuFooter}>
              <Link href="/services" className={styles.megaMenuFooterLink} onClick={closeMenus}>
                View all services
              </Link>
              <Link href="/capabilities" className={styles.megaMenuFooterLink} onClick={closeMenus}>
                Explore technical capabilities
              </Link>
            </div>
          </div>
        </div>
      )}

      {mobileMenuOpen && (
        <nav id="mobile-navigation" className={styles.mobileMenu} aria-label="Mobile navigation">
          <div className={styles.mobileMenuInner}>
            <ul className={styles.mobileLinks}>
              {primaryNavLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={closeMenus}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" onClick={closeMenus}>
                  Contact us
                </Link>
              </li>
            </ul>
            <div className={styles.mobileServiceGroups}>
              {serviceMegaMenuGroups.map((group) => (
                <div key={group.key} className={styles.mobileGroup}>
                  <p className={styles.megaMenuHeading}>{group.title}</p>
                  <ul>
                    {group.items.map((service) => (
                      <li key={service.slug}>
                        <Link href={`/services/${service.slug}`} onClick={closeMenus}>
                          {service.navLabel}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
