import styles from "./TrustedTeamsSection.module.css";

interface TrustedPartner {
  id: string;
  name: string;
  label: string;
}

const trustedTeams: readonly TrustedPartner[] = [
  { id: "orchestra", name: "orchestra", label: "Orchestra" },
  { id: "hospitable", name: "hospitable", label: "Hospitable" },
  { id: "juicebox", name: "Juicebox", label: "Juicebox" },
  { id: "netcraft", name: "netcraft", label: "Netcraft" },
  { id: "mine", name: "Mine", label: "Mine" },
  { id: "astrisnexus", name: "AstrisNexus", label: "AstrisNexus" },
  { id: "kira", name: "kira", label: "Kira" },
  { id: "flow", name: "Flow", label: "Flow" },
  { id: "vocalvideo", name: "VOCALVIDEO", label: "VocalVideo" },
  { id: "framer", name: "Framer", label: "Framer" },
  { id: "contra", name: "contra", label: "Contra" },
  { id: "teachfx", name: "TeachFX", label: "TeachFX" },
] as const;

function PartnerMark({ id, label }: { id: string; label: string }) {
  const svgProps = {
    className: styles.logoMark,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    role: "img" as const,
    "aria-label": `${label} partner logo`,
  };

  switch (id) {
    case "orchestra":
      return (
        <svg {...svgProps}>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case "hospitable":
      return (
        <svg {...svgProps}>
          <path d="M4 10L12 4L20 10V20H4V10Z" />
          <path d="M9 20V14H15V20" />
        </svg>
      );
    case "juicebox":
      return (
        <svg {...svgProps}>
          <rect x="6" y="7" width="12" height="14" rx="1.5" />
          <path d="M12 7V3H15" />
        </svg>
      );
    case "netcraft":
      return (
        <svg {...svgProps}>
          <path d="M4 12H20M12 4V20M6 6L18 18M18 6L6 18" />
        </svg>
      );
    case "mine":
      return (
        <svg {...svgProps}>
          <polygon points="12 3 21 9 18 20 6 20 3 9" />
        </svg>
      );
    case "astrisnexus":
      return (
        <svg {...svgProps}>
          <path d="M12 3L14.5 9.5L21 12L14.5 14.5L12 21L9.5 14.5L3 12L9.5 9.5L12 3Z" />
        </svg>
      );
    case "kira":
      return (
        <svg {...svgProps}>
          <path d="M6 4V20" />
          <path d="M18 4L9 12L18 20" />
        </svg>
      );
    case "flow":
      return (
        <svg {...svgProps}>
          <path d="M4 9C7 6 10 6 12 9C14 12 17 12 20 9" />
          <path d="M4 15C7 12 10 12 12 15C14 18 17 18 20 15" />
        </svg>
      );
    case "vocalvideo":
      return (
        <svg {...svgProps}>
          <polygon points="8 5 19 12 8 19 8 5" />
          <path d="M4 8V16" />
        </svg>
      );
    case "framer":
      return (
        <svg {...svgProps}>
          <path d="M6 4H18V10H12L6 4Z" />
          <path d="M6 10H12L18 16H6V10Z" />
          <path d="M6 16H12V21L6 16Z" />
        </svg>
      );
    case "contra":
      return (
        <svg {...svgProps}>
          <rect x="4" y="4" width="7" height="7" />
          <rect x="13" y="13" width="7" height="7" />
          <path d="M13 7.5H20M4 16.5H11" />
        </svg>
      );
    default:
      return (
        <svg {...svgProps}>
          <path d="M4 7H20" />
          <path d="M12 7V20" />
          <circle cx="12" cy="4" r="1.5" />
        </svg>
      );
  }
}

export function TrustedTeamsSection() {
  return (
    <section className={styles.trusted} aria-label="Trusted teams">
      <div className={styles.container}>
        <p className={styles.trustedHeading}>
          Trusted by startups and enterprise teams alike
        </p>
        <ul className={styles.logoGrid}>
          {trustedTeams.map((partner) => (
            <li key={partner.id} className={styles.logoCell}>
              <span className={styles.logoLockup}>
                <PartnerMark id={partner.id} label={partner.label} />
                <span className={styles.logoWordmark} aria-hidden="true">
                  {partner.name}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

