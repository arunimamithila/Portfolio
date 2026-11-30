export type PublicationStatus = "Accepted" | "Submitted" | "In Preparation" | "In Progress" | "Draft";

export type Publication = {
  year: string;
  title: string;
  description: string;
  status: PublicationStatus;
  venue: string;
};

export type PublicationGroup = { heading: string; items: Publication[] };

export const publications: Publication[] = [
  {
    year: "2026",
    title: "GreenCompile: A Comparative Energy Analysis of Cross-Platform Compiler Efficiency Across Modern CPU Architectures",
    description:
      "Comparative energy efficiency of C, C++, Go, Java, and Rust across AMD, ARM, and Intel hardware.",
    status: "Submitted",
    venue: "Elsevier — Sustainable Computing: Informatics and Systems",
  },
  {
    year: "2026",
    title: "Invisible Perturbations, Visible Failures: Tokenisation, Not Training, Determines the Robustness of Bangla Sentiment Models",
    description:
      "An 8-operator, script-aware perturbation suite shows tokenisation choice, not training regime, drives robustness in Bangla sentiment models.",
    status: "In Preparation",
    venue: "Targeting ICCIT 2026",
  },
  {
    year: "2026",
    title: "GreenBangla: A Grid-Aware Framework for Measuring Compression Energy in Bangla NLP",
    description:
      "Precision-disclosed energy measurement for LoRA, QLoRA, and INT8 compression of Qwen2.5-1.5B on Bengali hate-speech detection.",
    status: "Accepted",
    venue: "IEEE International Conference on Sustainable Technologies for Industry 5.0 (i-COSTE)",
  },
  {
    year: "2025–26",
    title: "DML-FL: Dynamic Multilevel Clustered Federated Learning for IoT Intrusion Detection",
    description:
      "A 360-run benchmark found no improvement from hierarchical or dynamic clustering over flat FL; diagnosed degenerate clustering from weight-based similarity saturation and validated an update-delta similarity fix.",
    status: "In Progress",
    venue: "Final Year Design Project",
  },
  {
    year: "2025",
    title: "HyFSANet-W: Hybrid Spatial–Frequency Attention Network for Deepfake Detection Using Multi-Level Wavelet Features",
    description:
      "Fuses a DWT wavelet frequency branch with an EfficientNet-B3 + CBAM spatial branch; includes cross-dataset generalisation on Celeb-DF v2.",
    status: "Accepted",
    venue: "International Conference on Computer and Information Technology (ICCIT)",
  },
  {
    year: "2026",
    title: "DhakaWaste: A Region-Oriented Dataset for Urban Land Pollution Detection and Waste Classification",
    description:
      "~2,500 original images collected and annotated in Roboflow, positioned against other region-specific waste/pollution datasets.",
    status: "In Progress",
    venue: "Dataset paper",
  },
  {
    year: "2025–26",
    title: "MSDD-Net: Multi-Stream Deepfake Detection",
    description:
      "EfficientNet-B3 + Motion MLP + BiLSTM temporal aggregator with clip-level voting over GroupKFold cross-validation — 96.65% macro F1 across three classes.",
    status: "In Progress",
    venue: "Final Year Design Project",
  },
];

export const researchInterests = [
  {
    title: "Media Forensics",
    detail: "Multi-stream and frequency-aware architectures for deepfake and synthetic media detection.",
  },
  {
    title: "Federated & Edge Learning",
    detail: "Clustered federated learning for IoT intrusion detection — including honest diagnosis of when it doesn't help.",
  },
  {
    title: "Efficient & Green NLP",
    detail: "Energy-aware measurement and compression (LoRA, QLoRA, INT8) for low-resource language models.",
  },
  {
    title: "Bangla Language & Data",
    detail: "Robustness testing and region-specific datasets for Bangla NLP and computer vision.",
  },
];

export const researchSkills = {
  "Languages & Frameworks": ["Python", "PyTorch", "React / Laravel"],
  "Methods": ["Federated Learning", "Statistical Significance Testing", "Ablation Studies"],
  "Domains": ["Computer Vision", "NLP & Tokenisation", "Energy Measurement"],
};

export const researchEducation = {
  degree: "B.Sc. in Computer Science & Engineering",
  institution: "United International University",
  period: "Final year, expected 2026",
};

export const featuredResult = {
  stat: "96.65%",
  statLabel: "Macro F1",
  title: "MSDD-Net — Final Year Design Project",
  description:
    "A multi-stream deepfake detector combining an EfficientNet-B3 spatial stream, a motion MLP stream, and a BiLSTM temporal aggregator with clip-level voting, validated with GroupKFold cross-validation across three classes (real, fake-real-face, fake-fake-face).",
};

const accepted = (t: string) => publications.filter((p) => p.status === "Accepted" && p.title.startsWith(t));

export const publicationGroups: PublicationGroup[] = [
  {
    heading: "Accepted Conference Publications",
    items: [...accepted("HyFSANet-W"), ...accepted("GreenBangla")],
  },
  {
    heading: "Submitted Research",
    items: publications.filter((p) => p.status === "Submitted"),
  },
  {
    heading: "Working Papers & Projects",
    items: publications.filter((p) => p.status !== "Accepted" && p.status !== "Submitted"),
  },
];
