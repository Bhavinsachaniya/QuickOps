"use client";

import { Button } from "@/components/atoms/Button";
import { BrandLogo } from "@/components/atoms/BrandLogo";
import { Icon } from "@/components/atoms/Icon";
import { Typography } from "@/components/atoms/Typography";
import { Container } from "@/components/layout/Container";
import styles from "./MarketingFooter.module.css";

const footerColumns = [
  { title: "Software Engineering", links: ["Custom software", "Web & mobile applications", "E-commerce development", "Product modernisation"] },
  { title: "AI & Automation", links: ["AI solutions", "Process automation", "API integrations"] },
  { title: "Cloud & Infrastructure", links: ["Cloud & DevOps", "System integrations", "Support & maintenance"] },
  { title: "Industries", links: ["E-commerce", "Hospitality", "Jewellery", "Furniture", "Real estate"] },
  { title: "Company", links: ["About QuickOps", "Our projects", "How we work", "FAQs", "Contact us"] },
] as const;

const socialLinks = [
  { name: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/quickops-india/" },
  { name: "whatsapp", label: "WhatsApp", href: "https://wa.me/917622055040" },
  { name: "instagram", label: "Instagram", href: "https://www.instagram.com/quickopsindia/" },
  { name: "x", label: "X", href: "https://x.com/quickopsindia" },
  { name: "behance", label: "Behance", href: "https://www.behance.net/quickops" },
] as const;

function resolveCompanyHref(link: string) {
  if (link === "FAQs") return "#faq";
  if (link === "How we work") return "#process";
  if (link === "Contact us") return "#contact";
  if (link === "About QuickOps") return "#about";
  if (link === "Our projects") return "#work";
  return "#services";
}

export function MarketingFooter() {
  return (
    <footer id="contact" className={styles.footer}>
      <Container fullBleedChildren>
        <div className={styles.footerCta} data-full-bleed="true">
          <div>
            <Typography as="h2" className={styles.ctaHeading}>
              Let&apos;s build what&apos;s next.
            </Typography>
            <Typography as="p" tone="secondary" className={styles.ctaCopy}>
              Share your business goals and technology challenges with us. Let&apos;s find the right
              solution together.
            </Typography>
          </div>
          <div className={styles.footerActions}>
            <Button
              type="button"
              size="xl"
              onClick={() => {
                window.location.href = "mailto:hello@quickops.in";
              }}
            >
              Get in touch
            </Button>
            <a
              href="https://calendly.com/malaydelwadiya3031/consulting-service"
              target="_blank"
              rel="noopener noreferrer"
            >
              Schedule a meeting
            </a>
          </div>
        </div>
        <div className={styles.footerInfo}>
          <div>
            <a href="#top" className={styles.logo} aria-label="QuickOps Home">
              <BrandLogo width={192} />
            </a>
            <p>Tech. Speed. Excellence.</p>
            <p>Technology consulting and digital engineering for ambitious businesses.</p>
          </div>
          <div>
            <Typography as="h3">Project inquiries</Typography>
            <a href="mailto:hello@quickops.in">hello@quickops.in</a>
            <a href="mailto:info@quickops.in">info@quickops.in</a>
            <a href="tel:+917622055040">+91 76220 55040</a>
            <span>Gandhinagar, Gujarat, India</span>
          </div>
          <div>
            <Typography as="h3">Follow QuickOps</Typography>
            <div className={styles.socialLinks}>
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                >
                  <Icon name={item.name} size={24} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <nav className={styles.footerColumns} aria-label="Footer navigation">
          {footerColumns.map((column) => (
            <div key={column.title}>
              <Typography as="h3">{column.title}</Typography>
              {column.links.map((link) => (
                <a key={link} href={resolveCompanyHref(link)}>
                  {link}
                </a>
              ))}
            </div>
          ))}
        </nav>
        <div className={styles.legal}>
          <span>© 2026 QuickOps. All rights reserved.</span>
          <div>
            <a href="https://quickops.in/privacy-policy/">Privacy policy</a>
            <a href="https://quickops.in/terms-of-service/">Terms of service</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

