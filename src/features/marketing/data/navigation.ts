import { serviceMegaMenuGroups } from "@/features/services/data/services";

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: readonly NavLinkItem[];
}

export interface SocialLinkItem {
  name: "linkedin" | "whatsapp" | "instagram" | "x" | "behance";
  label: string;
  href: string;
}

export const primaryNavLinks: readonly NavLinkItem[] = [
  { label: "Services", href: "/services" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Work", href: "/work" },
  { label: "Resources", href: "/resources" },
  { label: "Careers", href: "/careers" },
  { label: "About", href: "/about" },
];

export const footerColumns: readonly FooterColumn[] = [
  ...serviceMegaMenuGroups.map((group) => ({
    title: group.title,
    links: group.items.map((item) => ({
      label: item.navLabel,
      href: `/services/${item.slug}`,
    })),
  })),
  {
    title: "Company",
    links: [
      { label: "About QuickOps", href: "/about" },
      { label: "Our projects", href: "/work" },
      { label: "How we work", href: "/capabilities" },
      { label: "FAQs", href: "/contact#faq" },
      { label: "Contact us", href: "/contact" },
    ],
  },
];

export const legalLinks: readonly NavLinkItem[] = [
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Terms of service", href: "/terms-of-service" },
];

export const socialLinks: readonly SocialLinkItem[] = [
  { name: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/quickops-india/" },
  { name: "whatsapp", label: "WhatsApp", href: "https://wa.me/917622055040" },
  { name: "instagram", label: "Instagram", href: "https://www.instagram.com/quickopsindia/" },
  { name: "x", label: "X", href: "https://x.com/quickopsindia" },
  { name: "behance", label: "Behance", href: "https://www.behance.net/quickops" },
];

export const contactDetails = {
  primaryEmail: "hello@quickops.in",
  secondaryEmail: "info@quickops.in",
  phoneDisplay: "+91 76220 55040",
  phoneHref: "tel:+917622055040",
  location: "Gandhinagar, Gujarat, India",
  calendlyHref: "https://calendly.com/malaydelwadiya3031/consulting-service",
} as const;
