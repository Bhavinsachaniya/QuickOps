import Link from "next/link";
import { BehanceLogo, InstagramLogo, LinkedinLogo, WhatsappLogo, XLogo } from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/atoms/Button";
import { BrandLogo } from "@/components/atoms/BrandLogo";
import styles from "./MarketingFooter.module.css";

const footerColumns = [
  { title: "Software Engineering", links: ["Custom software", "Web & mobile applications", "E-commerce development", "Product modernisation"] },
  { title: "AI & Automation", links: ["AI solutions", "Process automation", "API integrations"] },
  { title: "Cloud & Infrastructure", links: ["Cloud & DevOps", "System integrations", "Support & maintenance"] },
  { title: "Industries", links: ["E-commerce", "Hospitality", "Jewellery", "Furniture", "Real estate"] },
  { title: "Company", links: ["About QuickOps", "Our projects", "How we work", "FAQs", "Contact us"] },
] as const;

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

function resolveCompanyHref(link: string) {
  if (link === "FAQs") return "/#faq";
  if (link === "How we work") return "/#process";
  if (link === "Contact us") return "/#contact";
  if (link === "About QuickOps") return "/#about";
  if (link === "Our projects") return "/#work";
  return "/#services";
}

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
            <ButtonLink href="mailto:hello@quickops.in" size="xl">
              Get in touch
            </ButtonLink>
            <a
              className={styles.secondaryAction}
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
            <Link href="/#top" className={styles.logo} aria-label="QuickOps Home">
              <BrandLogo width={192} />
            </Link>
            <p>Tech. Speed. Excellence.</p>
            <p>Technology consulting and digital engineering for ambitious businesses.</p>
          </div>
          <div>
            <h3>Project inquiries</h3>
            <a href="mailto:hello@quickops.in">hello@quickops.in</a>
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
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3>{column.title}</h3>
              {column.links.map((link) => (
                <Link key={link} href={resolveCompanyHref(link)}>
                  {link}
                </Link>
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
      </div>
    </footer>
  );
}

