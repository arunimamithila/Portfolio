export type TimelineEntry = {
  category: "Education" | "Experience" | "Research" | "Achievements";
  period: string;
  title: string;
  place: string;
  detail: string;
};

export const timeline: TimelineEntry[] = [
  {
    category: "Experience",
    period: "2025 — Present",
    title: "UI/UX Design & Front-End Practice",
    place: "Independent projects",
    detail: "Self-directed UI/UX and front-end work — dashboards, e-commerce audits and platform redesigns — built to develop a professional design practice ahead of full-time roles.",
  },
  {
    category: "Research",
    period: "2024 — Present",
    title: "Undergraduate Researcher",
    place: "United International University, Dhaka",
    detail: "Applied research spanning interaction design, human-centred AI, and computational systems — the analytical half of a design practice grounded in engineering.",
  },
  {
    category: "Education",
    period: "2022 — 2026",
    title: "B.Sc. in Computer Science & Engineering",
    place: "United International University, Dhaka",
    detail: "Coursework and coursework-adjacent projects spanning human-computer interaction, systems design and applied machine learning.",
  },
  {
    category: "Education",
    period: "Feb — Mar 2026",
    title: "AI-Integrated UX Strategist (4-course track)",
    place: "Grameenphone Academy",
    detail: "Certificates of Excellence in UX Research Strategy, Design System Thinking, and UX Design Decision-making with AI, plus the capstone AI-Integrated UX Strategist.",
  },
  {
    category: "Achievements",
    period: "2026",
    title: "HyFSANet-W accepted at ICCIT",
    place: "International Conference on Computer and Information Technology",
    detail: "Hybrid spatial–frequency attention network for deepfake detection using multi-level wavelet features.",
  },
  {
    category: "Achievements",
    period: "2026",
    title: "GreenBangla accepted at i-COSTE",
    place: "IEEE Int'l Conf. on Sustainable Technologies for Industry 5.0",
    detail: "A grid-aware framework for measuring compression energy in Bangla NLP.",
  },
  {
    category: "Achievements",
    period: "2026",
    title: "MSDD-Net — 96.65% Macro F1",
    place: "Final Year Design Project",
    detail: "A multi-stream deepfake detector (EfficientNet-B3 + Motion MLP + BiLSTM) validated with GroupKFold cross-validation across three classes.",
  },
];

export const processStages = [
  {
    label: "Research",
    detail: "Understanding the problem, the people, and the constraints before proposing a single screen.",
  },
  {
    label: "Define",
    detail: "Turning research into a specific, falsifiable problem statement the design can be judged against.",
  },
  {
    label: "Explore",
    detail: "Wide, rough exploration — many directions, deliberately unpolished, to avoid anchoring too early.",
  },
  {
    label: "Design",
    detail: "Narrowing to one direction and developing it with real content, real edge cases, and real constraints.",
  },
  {
    label: "Prototype",
    detail: "Building interactive prototypes at a fidelity high enough to test the actual interaction, not just the layout.",
  },
  {
    label: "Test",
    detail: "Putting the prototype in front of people who match the intended audience, then revising based on what breaks.",
  },
  {
    label: "Build",
    detail: "Shipping production-quality front-end code, handing off design decisions rather than just static files.",
  },
];

export const skills = [
  "UI Design",
  "UX Research",
  "Design Systems",
  "Interaction Design",
  "Front-End Engineering",
  "Creative Coding",
  "Motion Design",
  "AI-Assisted Design",
  "Accessibility",
  "Prototyping",
];
