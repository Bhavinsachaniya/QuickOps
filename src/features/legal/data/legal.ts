export interface LegalSection {
  heading: string;
  paragraphs: readonly string[];
}

export interface LegalDocument {
  title: string;
  eyebrow: string;
  lastUpdated: string;
  intro: string;
  sections: readonly LegalSection[];
}

export const privacyPolicy: LegalDocument = {
  title: "Privacy policy",
  eyebrow: "Legal",
  lastUpdated: "January 2026",
  intro:
    "QuickOps respects your privacy and is committed to protecting the personal information you share when visiting our website or discussing a project with our team.",
  sections: [
    {
      heading: "1. Information we collect",
      paragraphs: [
        "When you contact QuickOps through our website, email, or scheduling links, we collect the details you voluntarily provide—such as your name, work email address, company name, phone number, and project summary.",
        "We may also collect standard technical server logs (such as browser type, referring URL, and approximate region) to maintain website reliability and security.",
      ],
    },
    {
      heading: "2. How we use your information",
      paragraphs: [
        "We use your contact details solely to respond to project inquiries, prepare proposals, schedule consultations, evaluate job applications, and communicate regarding active engagements.",
        "QuickOps does not sell, rent, or trade your personal information to third-party data brokers or advertisers.",
      ],
    },
    {
      heading: "3. Data retention & security",
      paragraphs: [
        "We retain inquiry and client correspondence only for as long as necessary to fulfil the purpose for which it was collected or to comply with legal and accounting obligations.",
        "We apply industry-standard administrative and technical safeguards—including access controls and encrypted transport—to protect information against unauthorised access.",
      ],
    },
    {
      heading: "4. Third-party services",
      paragraphs: [
        "Our website links to external scheduling and social platforms (such as Calendly and LinkedIn). Those platforms operate under their own privacy policies when you choose to interact with them.",
      ],
    },
    {
      heading: "5. Your rights & contact",
      paragraphs: [
        "You may request access to, correction of, or deletion of your personal contact details at any time by emailing hello@quickops.in.",
      ],
    },
  ],
};

export const termsOfService: LegalDocument = {
  title: "Terms of service",
  eyebrow: "Legal",
  lastUpdated: "January 2026",
  intro:
    "These terms govern your access to and use of the QuickOps website and general informational materials. Client engineering and consulting engagements are additionally governed by executed Master Services Agreements (MSA) and Statements of Work (SOW).",
  sections: [
    {
      heading: "1. Use of this website",
      paragraphs: [
        "All content published on this website—including service descriptions, illustrative project concepts, guides, and visual assets—is provided for general informational purposes.",
        "You agree not to misuse the website, attempt unauthorised access to underlying infrastructure, or scrape and republish proprietary content without prior written permission.",
      ],
    },
    {
      heading: "2. Intellectual property",
      paragraphs: [
        "Unless otherwise stated, the QuickOps name, logo, copy, design system, and original graphics are the intellectual property of QuickOps. Client trademarks referenced on this site remain the property of their respective owners.",
      ],
    },
    {
      heading: "3. Consulting & project engagements",
      paragraphs: [
        "Any project scope, timeline, fee structure, intellectual property assignment, and service-level commitment is established exclusively through a written agreement signed by both QuickOps and the client.",
      ],
    },
    {
      heading: "4. Limitation of liability",
      paragraphs: [
        "While we strive to keep all published information accurate and up to date, this website is provided on an \"as is\" basis without warranties of any kind. QuickOps is not liable for indirect or consequential damages arising from use of this website.",
      ],
    },
    {
      heading: "5. Governing law & inquiries",
      paragraphs: [
        "These terms are governed by the laws of India, with jurisdiction in Gujarat. Questions regarding these terms may be directed to info@quickops.in.",
      ],
    },
  ],
};
