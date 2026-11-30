export type Certificate = {
  title: string;
  issuer: string;
  program: string;
  date: string;
  /** Preview image under /public */
  image: string;
  /** Full certificate PDF under /public */
  pdf: string;
  featured?: boolean;
};

export const certificates: Certificate[] = [
  {
    title: "AI-Integrated UX Strategist",
    issuer: "Grameenphone Academy",
    program: "Certificate of Excellence",
    date: "26 Mar 2026",
    image: "/certificates/ai-integrated-ux-strategist.webp",
    pdf: "/certificates/ai-integrated-ux-strategist.pdf",
    featured: true,
  },
  {
    title: "UX Design Decision-making with AI",
    issuer: "Grameenphone Academy",
    program: "Certificate of Excellence",
    date: "11 Mar 2026",
    image: "/certificates/ux-design-decision-making-with-ai.webp",
    pdf: "/certificates/ux-design-decision-making-with-ai.pdf",
  },
  {
    title: "Design System Thinking with AI",
    issuer: "Grameenphone Academy",
    program: "Certificate of Excellence",
    date: "04 Mar 2026",
    image: "/certificates/design-system-thinking-with-ai.webp",
    pdf: "/certificates/design-system-thinking-with-ai.pdf",
  },
  {
    title: "UX Research Strategy with AI",
    issuer: "Grameenphone Academy",
    program: "Certificate of Excellence",
    date: "23 Feb 2026",
    image: "/certificates/ux-research-strategy-with-ai.webp",
    pdf: "/certificates/ux-research-strategy-with-ai.pdf",
  },
];
