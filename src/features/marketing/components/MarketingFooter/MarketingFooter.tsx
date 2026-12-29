import Link from "next/link";
import { BehanceLogo, InstagramLogo, LinkedinLogo, WhatsappLogo, XLogo } from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/atoms/Button";
import { BrandLogo } from "@/components/atoms/BrandLogo";
import {
  FOOTER_COMPANY_LINKS,
  FOOTER_SERVICE_COLUMNS,
  QUICKOPS_EMAIL,
  QUICKOPS_SCHEDULING_URL,
  getServiceHref,
} from "@/features/marketing/data/serviceCatalog";
import styles from "./MarketingFooter.module.css";

function SocialIcon({ name }: { name: "linkedin" | "whatsapp" | "instagram" | "x" | "behance" }) {
  if (name === "linkedin") return <LinkedinLogo size={24} aria-hidden="true" />;
  if (name === "whatsapp") return <WhatsappLogo size={24} aria-hidden="true" />;
  if (name === "instagram") return <InstagramLogo size={24} aria-hidden="true" />;
  if (name === "x") return <XLogo size={24} aria-hidden="true" />;
  return <BehanceLogo size={24} aria-hidden="true" />;
}

const socialLinks = [
  { name: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/quickops-india/" },
  { name: "whatsapp", label: "WhatsApp", href: "https://wa.me/917622055040" },
  { name: "instagram", label: "Instagram", href: "https://www.instagram.com/quickopsindia/" },
  { name: "x", label: "X", href: "https://x.com/quickopsindia" },
  { name: "behance", label: "Behance", href: "https://www.behance.net/quickops" },
] as const;

export function MarketingFooter() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerCta}>
          <div>
            <h2>Let&apos;s build what&apos;s next.</h2>
            <p>
              Share your business goals and technology challenges with us. Let&apos;s find the right
              solution together.
            </p>
          </div>
          <div className={styles.footerActions}>
            <ButtonLink href={`mailto:${QUICKOPS_EMAIL}`} size="xl">
              Get in touch
            </ButtonLink>
            <a
              className={styles.secondaryAction}
              href={QUICKOPS_SCHEDULING_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Schedule a meeting
            </a>
          </div>
        </div>
        <div className={styles.footerInfo}>
          <div>
            <Link href="/" className={styles.logo} aria-label="QuickOps Home">
              <BrandLogo width={192} />
            </Link>
            <p>Tech. Speed. Excellence.</p>
            <p>Technology consulting and digital engineering for ambitious businesses.</p>
          </div>
          <div>
            <h3>Project inquiries</h3>
            <a href={`mailto:${QUICKOPS_EMAIL}`}>{QUICKOPS_EMAIL}</a>
            <a href="mailto:info@quickops.in">info@quickops.in</a>
            <a href="tel:+917622055040">+91 76220 55040</a>
            <span>Gandhinagar, Gujarat, India</span>
          </div>
          <div>
            <h3>Follow QuickOps</h3>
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
                  <SocialIcon name={item.name} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <nav className={styles.footerColumns} aria-label="Footer navigation">
          {FOOTER_SERVICE_COLUMNS.map((column) => (
            <div key={column.title}>
              <h3>{column.title}</h3>
              {column.links.map((item) => (
                <Link key={item.slug} href={getServiceHref(item.slug)}>
                  {item.label}
                </Link>
              ))}
            </div>
          ))}
          <div>
            <h3>Company</h3>
            {FOOTER_COMPANY_LINKS.map((item) =>
              item.href.startsWith("#") ? (
                <a key={item.label} href={item.href}>
                  {item.label}
                </a>
              ) : (
                <Link key={item.label} href={item.href}>
                  {item.label}
                </Link>
              ),
            )}
          </div>
        </nav>
        <div className={styles.legal}>
          <span>© 2026 QuickOps. All rights reserved.</span>
          <div>
            <a href="https://quickops.in/privacy-policy/">Privacy policy</a>
            <a href="https://quickops.in/terms-of-service/">Terms of service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

