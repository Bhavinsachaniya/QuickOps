export interface TestimonialItem {
  name: string;
  quote: string;
  author: string;
  role: string;
}

export const testimonials: readonly TestimonialItem[] = [
  {
    name: "Netcraft",
    quote:
      "QuickOps helped us modernise our core security portal ahead of schedule. Their engineering discipline and attention to detail made every sprint predictable.",
    author: "Hannah Reid",
    role: "VP of Product @ Netcraft",
  },
  {
    name: "Hospitable",
    quote:
      "From discovery through launch, QuickOps operated like an extension of our internal team. Our host dashboard latency dropped by more than half.",
    author: "Pierre Laurent",
    role: "Head of Engineering @ Hospitable",
  },
  {
    name: "Orchestra",
    quote:
      "Rarely do you find a partner equally strong in systems architecture and refined interface design. QuickOps delivered both without compromise.",
    author: "Elena Vance",
    role: "Co-Founder @ Orchestra",
  },
  {
    name: "Framer",
    quote:
      "QuickOps is an absolute pleasure to work with. They're great at what they do and their product knowledge is unmatched. They're also experts when it comes to SEO, which is a bonus. I'd highly recommend.",
    author: "Kye Bedford",
    role: "Customer Success @ Framer",
  },
  {
    name: "Flow",
    quote:
      "Their structured approach turned a complex multi-region workflow into an intuitive experience our enterprise customers adopted on day one.",
    author: "Marcus Chen",
    role: "Director of Operations @ Flow",
  },
  {
    name: "VocalVideo",
    quote:
      "QuickOps rebuilt our media pipeline and web studio with remarkable clarity and speed. Every milestone was shipped cleanly and on time.",
    author: "Claire Bennett",
    role: "Product Lead @ VocalVideo",
  },
];
