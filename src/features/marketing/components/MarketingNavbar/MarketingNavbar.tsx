"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CaretDown, CaretRight, List, X } from "@phosphor-icons/react";
import { ButtonLink } from "@/components/atoms/Button";
import { BrandLogo } from "@/components/atoms/BrandLogo";
import styles from "./MarketingNavbar.module.css";

export type NavSubLink = {
  label: string;
  href: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: readonly NavSubLink[];
};

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Services", href: "#services" },
  { label: "Our work", href: "#work" },
  { label: "How we work", href: "#process" },
  { label: "About us", href: "#about" },
];

const DRAWER_ID = "mobile-nav-drawer";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

type MarketingNavbarProps = {
  items?: readonly NavItem[];
};

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (element) => element.getClientRects().length > 0 && !element.hasAttribute("inert"),
  );
}

export function MarketingNavbar({ items = NAV_ITEMS }: MarketingNavbarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const shouldRestoreFocusRef = useRef(false);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    if (isOpen) {
      setIsOpen(false);
    }
  }

  const closeDrawer = useCallback((options?: { restoreFocus?: boolean }) => {
    shouldRestoreFocusRef.current = Boolean(options?.restoreFocus);
    setIsOpen(false);
  }, []);

  const toggleDrawer = useCallback(() => {
    setIsOpen((prev) => {
      if (prev) {
        shouldRestoreFocusRef.current = true;
      }
      return !prev;
    });
  }, []);

  const toggleGroup = useCallback((label: string) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  }, []);

  // Lock background scrolling and manage focus entry/restoration
  useEffect(() => {
    if (!isOpen) {
      if (shouldRestoreFocusRef.current) {
        shouldRestoreFocusRef.current = false;
        menuButtonRef.current?.focus();
      }
      return;
    }

    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frameId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [isOpen]);

  // Trap focus inside the open drawer and close on Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDrawer({ restoreFocus: true });
        return;
      }

      if (event.key !== "Tab") return;

      const drawer = drawerRef.current;
      if (!drawer) return;

      const focusable = getFocusableElements(drawer);
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeElement = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (!activeElement || !drawer.contains(activeElement) || activeElement === first) {
          event.preventDefault();
          last.focus();
        }
      } else if (!activeElement || !drawer.contains(activeElement) || activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeDrawer]);

  // Close drawer automatically when viewport widens above 850px or hash changes
  useEffect(() => {
    if (!isOpen) return;

    const mediaQuery = window.matchMedia("(min-width: 851px)");
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        closeDrawer({ restoreFocus: false });
      }
    };

    const handleHashChange = () => {
      closeDrawer({ restoreFocus: false });
    };

    mediaQuery.addEventListener("change", handleViewportChange);
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      mediaQuery.removeEventListener("change", handleViewportChange);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [isOpen, closeDrawer]);

  return (
    <>
      <header className={styles.navbar}>
        <div className={styles.container}>
          <a className={styles.logo} href="#top" aria-label="QuickOps Home">
            <BrandLogo />
          </a>
          <nav className={styles.desktopNav} aria-label="Primary navigation">
            {items.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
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
              ref={menuButtonRef}
              type="button"
              className={styles.menuButton}
              aria-expanded={isOpen}
              aria-controls={DRAWER_ID}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={toggleDrawer}
            >
              {isOpen ? (
                <X size={20} weight="regular" aria-hidden="true" />
              ) : (
                <List size={20} weight="regular" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {isOpen && (
        <div
          ref={drawerRef}
          id={DRAWER_ID}
          className={styles.drawer}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className={styles.drawerHeader}>
            <a
              className={styles.logo}
              href="#top"
              aria-label="QuickOps Home"
              onClick={() => closeDrawer({ restoreFocus: false })}
            >
              <BrandLogo />
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              className={styles.closeButton}
              aria-label="Close navigation menu"
              onClick={() => closeDrawer({ restoreFocus: true })}
            >
              <X size={20} weight="regular" aria-hidden="true" />
            </button>
          </div>

          <nav className={styles.drawerNav} aria-label="Mobile primary navigation">
            <ul className={styles.navList}>
              {items.map((item) => {
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const isExpanded = Boolean(expandedGroups[item.label]);
                const submenuId = `mobile-submenu-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

                return (
                  <li key={item.label} className={styles.navItem}>
                    {hasChildren ? (
                      <>
                        <button
                          type="button"
                          className={`${styles.disclosureButton} ${isExpanded ? styles.disclosureButtonExpanded : ""}`.trim()}
                          aria-expanded={isExpanded}
                          aria-controls={submenuId}
                          onClick={() => toggleGroup(item.label)}
                        >
                          <span>{item.label}</span>
                          <CaretDown
                            size={16}
                            weight="bold"
                            aria-hidden="true"
                            className={`${styles.disclosureIcon} ${isExpanded ? styles.disclosureIconExpanded : ""}`.trim()}
                          />
                        </button>
                        {isExpanded && item.children && (
                          <ul id={submenuId} className={styles.subNavList}>
                            {item.children.map((child) => (
                              <li key={child.label}>
                                <a
                                  className={styles.subNavLink}
                                  href={child.href}
                                  onClick={() => closeDrawer({ restoreFocus: false })}
                                >
                                  {child.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    ) : (
                      <a
                        className={styles.navLink}
                        href={item.href}
                        onClick={() => closeDrawer({ restoreFocus: false })}
                      >
                        <span>{item.label}</span>
                        <CaretRight
                          size={16}
                          weight="regular"
                          aria-hidden="true"
                          className={styles.navLinkIcon}
                        />
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.drawerFooter}>
            <ButtonLink
              href="#contact"
              variant="secondary"
              size="xl"
              className={styles.drawerCta}
              onClick={() => closeDrawer({ restoreFocus: false })}
            >
              Get in touch
            </ButtonLink>
          </div>
        </div>
      )}
    </>
  );
}
