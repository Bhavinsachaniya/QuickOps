import Link from "next/link";
import { partnerLogos, type PartnerId } from "@/features/marketing/data/partners";
import styles from "./TrustedTeamsSection.module.css";

function PartnerMark({ id, name }: { id: PartnerId; name: string }) {
  switch (id) {
    case "orchestra":
      return (
        <svg
          role="img"
          aria-label={name}
          className={styles.logoSvg}
          viewBox="0 0 120 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="10" cy="14" r="5" stroke="currentColor" strokeWidth="2" />
          <circle cx="10" cy="14" r="1.5" fill="currentColor" />
          <text
            x="22"
            y="19"
            fill="currentColor"
            fontFamily="Inter, Arial, sans-serif"
            fontSize="14"
            fontWeight="600"
            letterSpacing="-0.02em"
          >
            orchestra
          </text>
        </svg>
      );
    case "hospitable":
      return (
        <svg
          role="img"
          aria-label={name}
          className={styles.logoSvg}
          viewBox="0 0 124 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M8 20V8H12V13H16V8H20V20H16V16H12V20H8Z" fill="currentColor" />
          <text
            x="26"
            y="19"
            fill="currentColor"
            fontFamily="Inter, Arial, sans-serif"
            fontSize="14"
            fontWeight="600"
            letterSpacing="-0.02em"
          >
            hospitable
          </text>
        </svg>
      );
    case "juicebox":
      return (
        <svg
          role="img"
          aria-label={name}
          className={styles.logoSvg}
          viewBox="0 0 116 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="6" y="8" width="11" height="12" rx="2" stroke="currentColor" strokeWidth="2" />
          <path d="M11.5 5V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <text
            x="23"
            y="19"
            fill="currentColor"
            fontFamily="Inter, Arial, sans-serif"
            fontSize="14"
            fontWeight="600"
            letterSpacing="-0.02em"
          >
            Juicebox
          </text>
        </svg>
      );
    case "netcraft":
      return (
        <svg
          role="img"
          aria-label={name}
          className={styles.logoSvg}
          viewBox="0 0 112 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M7 19L12 9L17 19H7Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <text
            x="23"
            y="19"
            fill="currentColor"
            fontFamily="Inter, Arial, sans-serif"
            fontSize="14"
            fontWeight="600"
            letterSpacing="-0.02em"
          >
            netcraft
          </text>
        </svg>
      );
    case "mine":
      return (
        <svg
          role="img"
          aria-label={name}
          className={styles.logoSvg}
          viewBox="0 0 88 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="8" y="8" width="10" height="10" stroke="currentColor" strokeWidth="2" />
          <rect x="12" y="12" width="2" height="2" fill="currentColor" />
          <text
            x="25"
            y="19"
            fill="currentColor"
            fontFamily="Inter, Arial, sans-serif"
            fontSize="14"
            fontWeight="700"
            letterSpacing="-0.01em"
          >
            Mine
          </text>
        </svg>
      );
    case "astrisnexus":
      return (
        <svg
          role="img"
          aria-label={name}
          className={styles.logoSvg}
          viewBox="0 0 132 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 6L14.5 11.5L20 14L14.5 16.5L12 22L9.5 16.5L4 14L9.5 11.5L12 6Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <text
            x="25"
            y="19"
            fill="currentColor"
            fontFamily="Inter, Arial, sans-serif"
            fontSize="13.5"
            fontWeight="600"
            letterSpacing="-0.02em"
          >
            AstrisNexus
          </text>
        </svg>
      );
    case "kira":
      return (
        <svg
          role="img"
          aria-label={name}
          className={styles.logoSvg}
          viewBox="0 0 82 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M8 8V20M8 14L15 8M11 12L16 20" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
          <text
            x="23"
            y="19"
            fill="currentColor"
            fontFamily="Inter, Arial, sans-serif"
            fontSize="14"
            fontWeight="600"
            letterSpacing="-0.02em"
          >
            kira
          </text>
        </svg>
      );
    case "flow":
      return (
        <svg
          role="img"
          aria-label={name}
          className={styles.logoSvg}
          viewBox="0 0 88 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M6 11H18M6 17H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="17" cy="17" r="1.5" fill="currentColor" />
          <text
            x="24"
            y="19"
            fill="currentColor"
            fontFamily="Inter, Arial, sans-serif"
            fontSize="14"
            fontWeight="600"
            letterSpacing="-0.02em"
          >
            Flow
          </text>
        </svg>
      );
    case "vocalvideo":
      return (
        <svg
          role="img"
          aria-label={name}
          className={styles.logoSvg}
          viewBox="0 0 134 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M6 9L11 19L16 9" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <text
            x="22"
            y="18.5"
            fill="currentColor"
            fontFamily="Inter, Arial, sans-serif"
            fontSize="12"
            fontWeight="700"
            letterSpacing="0.06em"
          >
            VOCALVIDEO
          </text>
        </svg>
      );
    case "framer":
      return (
        <svg
          role="img"
          aria-label={name}
          className={styles.logoSvg}
          viewBox="0 0 104 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M7 7H17V12H12L7 7ZM7 12H12L17 17H7V12ZM7 17H12V22L7 17Z" fill="currentColor" />
          <text
            x="24"
            y="19"
            fill="currentColor"
            fontFamily="Inter, Arial, sans-serif"
            fontSize="14"
            fontWeight="600"
            letterSpacing="-0.02em"
          >
            Framer
          </text>
        </svg>
      );
    case "contra":
      return (
        <svg
          role="img"
          aria-label={name}
          className={styles.logoSvg}
          viewBox="0 0 102 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 7L14 12L19 14L14 16L12 21L10 16L5 14L10 12L12 7Z"
            fill="currentColor"
          />
          <text
            x="24"
            y="19"
            fill="currentColor"
            fontFamily="Inter, Arial, sans-serif"
            fontSize="14"
            fontWeight="600"
            letterSpacing="-0.02em"
          >
            contra
          </text>
        </svg>
      );
    case "teachfx":
      return (
        <svg
          role="img"
          aria-label={name}
          className={styles.logoSvg}
          viewBox="0 0 112 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="6" y="8" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9 17V21L13 17" fill="currentColor" />
          <text
            x="24"
            y="19"
            fill="currentColor"
            fontFamily="Inter, Arial, sans-serif"
            fontSize="14"
            fontWeight="600"
            letterSpacing="-0.02em"
          >
            TeachFX
          </text>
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
        <div className={styles.logoGrid}>
          {partnerLogos.map((partner) =>
            partner.caseStudySlug ? (
              <Link
                key={partner.id}
                href={`/work/${partner.caseStudySlug}`}
                className={`${styles.logoCell} ${styles.logoLink}`}
                aria-label={`${partner.name} — Read related case study`}
                title={`View case study related to ${partner.name}`}
              >
                <PartnerMark id={partner.id} name={partner.name} />
              </Link>
            ) : (
              <div key={partner.id} className={styles.logoCell}>
                <PartnerMark id={partner.id} name={partner.name} />
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
