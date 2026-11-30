export type CaseStudyItem = {
  /** Optional lead-in, e.g. "Product confusion" or "01. Shop by Skin Type". */
  title?: string;
  text: string;
};

export type CaseStudySection = {
  id: string;
  label: string;
  heading: string;
  /** Plain text. Separate paragraphs with a blank line (\n\n). */
  body: string;
  /** Optional list rendered under the body (problems, objectives, features). */
  items?: CaseStudyItem[];
  /** Optional images (paths under /public) shown under this section. */
  images?: CaseStudyImage[];
};

export type CaseStudyImage = {
  src: string;
  alt: string;
  caption?: string;
  /** Tailwind aspect class for the frame, e.g. "aspect-[1437/869]". */
  aspect?: string;
  /** Show a tall image inside a fixed-height, scrollable frame. */
  scroll?: boolean;
};

export type CaseStudyStyle = "editorial" | "bento" | "cinematic" | "brutalist" | "pixel";

export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  year: string;
  description: string;
  disciplines: string[];
  layout: "full" | "split-left" | "split-right" | "vertical";
  palette: [string, string];
  /** Governs which case-study page template renders — each is a genuinely
   *  different visual storytelling approach, not a reskin of one template. */
  caseStudyStyle: CaseStudyStyle;
  /** Optional cover image (path under /public) used on the Work list and case-study header. */
  cover?: string;
  caseStudy: CaseStudySection[];
  outcome: { label: string; value: string }[];
  /** Optional "Project information" table shown at the end of the case study. */
  info?: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    slug: "lumen",
    number: "01",
    title: "Lumen",
    category: "E-Commerce / UI/UX & Visual Design",
    year: "2026",
    description:
      "A beauty and skincare e-commerce concept designed to make beauty shopping more personal, informed, and accessible.",
    disciplines: ["UI/UX Design", "Visual Design", "E-Commerce", "Figma"],
    layout: "split-left",
    palette: ["#f4d9d4", "#2b3a30"],
    caseStudyStyle: "editorial",
    cover: "/images/lumen/mockup.webp",
    caseStudy: [
      {
        id: "overview",
        label: "01 — Overview",
        heading: "Making beauty shopping more personal, informed, and accessible",
        body: "Lumen is a beauty and skincare e-commerce concept designed to make beauty shopping more personal, informed, and accessible.\n\nThe project explores how a modern beauty platform can go beyond traditional product browsing by combining personalized skincare discovery, AI-assisted shade matching, and intelligent shopping tools into one seamless experience.\n\nFrom discovering products based on individual skin concerns to finding the right makeup shade and making budget-conscious purchasing decisions, Lumen aims to simplify the entire beauty shopping journey.\n\nThe design brings together a distinctive visual identity, intuitive navigation, engaging product presentation, and thoughtful interactions to create a cohesive digital beauty experience.",
        images: [
          {
            src: "/images/lumen/hero.webp",
            alt: "Lumen homepage hero with navigation, a Glow in Your Own Way headline, a beauty quiz card and a Shop by Category row",
            caption: "Homepage — hero and Shop by Category",
            aspect: "aspect-[1437/869]",
          },
        ],
      },
      {
        id: "problem",
        label: "02 — The Problem",
        heading: "Traditional online beauty shopping can be overwhelming",
        body: "Customers often face several challenges:",
        items: [
          {
            title: "Product confusion",
            text: "Finding products suitable for their skin type and specific concerns can be difficult.",
          },
          {
            title: "Shade uncertainty",
            text: "Choosing the right foundation or concealer shade without physically testing it is challenging.",
          },
          {
            title: "Budget limitations",
            text: "Comparing prices and finding suitable products within a specific budget takes time.",
          },
          {
            title: "Information overload",
            text: "Too many products and choices can make the shopping experience complicated.",
          },
        ],
      },
      {
        id: "objectives",
        label: "03 — Design Objectives",
        heading: "An e-commerce experience built around the shopper",
        body: "The goal was to create an e-commerce experience that:",
        items: [
          { text: "Simplifies beauty product discovery." },
          { text: "Makes skincare recommendations more personalized." },
          { text: "Helps users find suitable makeup shades." },
          { text: "Supports smarter, budget-conscious shopping." },
          { text: "Maintains a visually engaging and intuitive shopping experience." },
        ],
      },
      {
        id: "features",
        label: "04 — Key Features & UX Solutions",
        heading: "Three ideas that shape the experience",
        body: "",
        items: [
          {
            title: "01. Shop by Skin Type & Concern",
            text: "A personalized discovery experience allowing users to explore products based on oily, dry, combination, and acne-prone skin, as well as specific skincare concerns.",
          },
          {
            title: "02. AI-Powered Shade Matching",
            text: "A photo-upload-based shade-matching concept that helps users discover suitable foundation and concealer shades without relying entirely on guesswork.",
          },
          {
            title: "03. Curated Product Discovery",
            text: "Structured product categories, detailed product presentations, and intuitive navigation designed to make browsing and discovering products effortless.",
          },
        ],
        images: [
          {
            src: "/images/lumen/full-page.webp",
            alt: "Full Lumen homepage design: hero, Shop by Category, Beauty Edit, Best Sellers, promotions, Lumen Product Find, Find Your Shade and footer",
            caption: "Full homepage design — scroll within the frame",
            aspect: "aspect-[1440/4459]",
            scroll: true,
          },
          {
            src: "/images/lumen/mockup.webp",
            alt: "The Lumen homepage shown on a pink desktop monitor on a desk",
            caption: "Homepage on desktop",
            aspect: "aspect-[3647/2619]",
          },
        ],
      },
    ],
    outcome: [
      { label: "Platform", value: "Web" },
      { label: "Key features", value: "3" },
      { label: "Tool", value: "Figma" },
    ],
    info: [
      { label: "Project", value: "Lumen" },
      { label: "Industry", value: "Beauty & Cosmetics" },
      { label: "Type", value: "E-Commerce" },
      { label: "Platform", value: "Web" },
      { label: "Role", value: "UI/UX & Visual Designer" },
      { label: "Tools", value: "Figma" },
      { label: "Project type", value: "Self-initiated concept" },
    ],
  },
  {
    slug: "lexireview",
    number: "02",
    title: "LexiReview",
    category: "SaaS / LegalTech — Website & Landing Page Design",
    year: "2026",
    description:
      "A dark editorial landing page for an AI-powered legal contract review platform, balancing a sophisticated legal aesthetic with modern SaaS conventions.",
    disciplines: ["UI/UX Design", "Landing Page", "SaaS / LegalTech", "Figma"],
    layout: "split-right",
    palette: ["#E6E8C2", "#1D1D1D"],
    caseStudyStyle: "editorial",
    cover: "/images/lexireview/full-page.webp",
    caseStudy: [
      {
        id: "overview",
        label: "01 — Project Overview",
        heading: "Making legal technology approachable",
        body: "LexiReview is an AI-powered legal contract review platform designed to help legal professionals identify risks, summarize complex agreements, and detect unusual clauses efficiently.\n\nThe project is a website and landing page design in a dark editorial, modern minimalist, warm luxury style, created in Figma and Adobe Illustrator with ChatGPT as a supporting tool.",
        images: [
          {
            src: "/images/lexireview/full-page.webp",
            alt: "Full LexiReview landing page: hero, trusted-by logos, features, how it works, final call to action and footer",
            caption: "Full landing page design — scroll within the frame",
            aspect: "aspect-[1440/2464]",
            scroll: true,
          },
        ],
      },
      {
        id: "challenge",
        label: "02 — The Design Challenge",
        heading: "Trust, intelligence, and efficiency in one page",
        body: "Design a professional SaaS landing page that communicates trust, intelligence, and efficiency while making a complex legal technology product approachable.\n\nKey design goals:",
        items: [
          { text: "Establish credibility through visual consistency." },
          { text: "Make the product's core features easy to understand." },
          { text: "Create a clear visual hierarchy." },
          { text: "Encourage users to start a free trial or book a demo." },
          { text: "Balance a sophisticated legal aesthetic with modern SaaS conventions." },
        ],
      },
      {
        id: "sections",
        label: "03 — Landing Page Sections",
        heading: "Five sections, in reading order",
        body: "",
        items: [
          {
            title: "01. Hero Section",
            text: "Strong headline, short product introduction, primary CTA, and a contract-focused hero visual.",
          },
          {
            title: "02. Trust Section",
            text: "Brand logos and social proof to establish credibility.",
          },
          {
            title: "03. Key Features",
            text: "Instant Risk Detection, Smart Summaries, and Anomalies Detection.",
          },
          {
            title: "04. How It Works",
            text: "Upload Contract → AI Analysis → Generate Report.",
          },
          {
            title: "05. Final CTA",
            text: "Encourages users to automate their legal review.",
          },
        ],
        images: [
          {
            src: "/images/lexireview/wireframe-to-final.webp",
            alt: "Side-by-side of the LexiReview low-fidelity wireframe and the final dark editorial landing page",
            caption: "From wireframe to final design",
            aspect: "aspect-[3049/2560]",
          },
        ],
      },
      {
        id: "design-system",
        label: "04 — Design System",
        heading: "A warm, editorial system",
        body: "",
        items: [
          {
            title: "Color palette",
            text: "Charcoal #1D1D1D · Warm Cream #E6E8C2 · Burnt Orange #E58B4C · Burgundy #713B32 · Off White #F2E9D9.",
          },
          {
            title: "Typography direction",
            text: "Headings in an elegant editorial serif. Body in a clean sans-serif. Labels in small uppercase typography. Buttons in a medium-weight serif or sans-serif.",
          },
          {
            title: "UI components",
            text: "Buttons · Navigation · Feature cards · Badges · Footer · CTA sections.",
          },
        ],
      },
    ],
    outcome: [
      { label: "Platform", value: "Web" },
      { label: "Sections", value: "5" },
      { label: "Tool", value: "Figma" },
    ],
    info: [
      { label: "Project", value: "LexiReview" },
      { label: "Category", value: "SaaS / LegalTech" },
      { label: "Type", value: "Website & Landing Page Design" },
      { label: "Role", value: "UI/UX Designer" },
      { label: "Tools", value: "Figma, Adobe Illustrator, ChatGPT" },
      { label: "Design style", value: "Dark Editorial, Modern Minimalism, Warm Luxury" },
    ],
  },
  {
    slug: "recap",
    number: "03",
    title: "RECAP",
    category: "Social Platform / Web App",
    year: "2026",
    description:
      "A group-based photo-sharing and memory-storage platform — a little place to keep the things you don't want to forget.",
    disciplines: ["UI/UX Design", "Visual Identity", "Pixel Art", "Figma"],
    layout: "split-left",
    palette: ["#4389EC", "#171717"],
    caseStudyStyle: "editorial",
    cover: "/images/recap/landing.webp",
    caseStudy: [
      {
        id: "overview",
        label: "01 — Project Overview",
        heading: "A little place to keep the things you don't want to forget",
        body: "RECAP is a group-based photo-sharing and memory-storage platform that helps people collect, organize, and revisit their shared memories.\n\nUsers can create or search for groups, invite friends and family, chat with members, and upload photos from shared events. Instead of scattered photos across messaging apps and personal galleries, RECAP brings everyone's memories together in one organized space.",
        images: [
          { src: "/images/recap/landing.webp", alt: "RECAP landing page with a retro desktop, a Send your photos browser window, pixel characters and film strips", caption: "Landing page", aspect: "aspect-[1941/1115]" },
        ],
      },
      {
        id: "problem",
        label: "02 — Problem Statement",
        heading: "Group photos end up scattered everywhere",
        body: "Photos from group events are often scattered across different messaging apps, personal galleries, and cloud storage platforms. Finding old photos, collecting everyone's pictures, and organizing them by event can become frustrating.\n\nThe challenge: How might we create a shared space where groups can easily exchange, organize, and preserve their memories?",
      },
      {
        id: "solution",
        label: "03 — Proposed Solution",
        heading: "One centralized memory-sharing platform",
        body: "RECAP introduces a centralized memory-sharing platform where users can:",
        items: [
          { text: "Create groups or search for existing groups." },
          { text: "Invite friends and connect with group members." },
          { text: "Share photos and communicate through group chat." },
          { text: "Organize memories into event-based collections." },
          { text: "Store, revisit, and manage shared photographs." },
        ],
      },
      {
        id: "direction",
        label: "04 — Design Direction",
        heading: "Nostalgic, yet functional",
        body: "The visual identity combines three styles to create a nostalgic yet functional digital experience.",
        items: [
          {
            title: "Pixel Art",
            text: "Pixel-inspired illustrations and icons, retro computer graphics and playful details, and nostalgic visual storytelling.",
          },
          {
            title: "Neo-Brutalism",
            text: "Bold borders and structured layouts, high-contrast elements, and strong visual hierarchy with distinctive components.",
          },
          {
            title: "Y2K Aesthetic",
            text: "Vibrant blue backgrounds, retro computer windows and film strips, playful typography, and nostalgic interface elements.",
          },
        ],
      },
      {
        id: "features",
        label: "05 — Key Features",
        heading: "Four ideas that shape the experience",
        body: "",
        items: [
          {
            title: "01. Memory Dashboard",
            text: "A centralized dashboard to access recent photos, groups, memories, and important events.",
          },
          {
            title: "02. Event-Based Albums",
            text: "Organize shared photos into folders and event collections to make memories easier to revisit.",
          },
          {
            title: "03. Group Community",
            text: "Create groups, invite members, discover existing groups, and communicate through group chats.",
          },
          {
            title: "04. Shared Photo Storage",
            text: "Upload and preserve photographs in a common space accessible to group members.",
          },
        ],
        images: [
          { src: "/images/recap/dashboard.webp", alt: "RECAP dashboard with a group sidebar, film-strip stories, recent photos grid, group chat and an On this day memory card", caption: "Memory Dashboard", aspect: "aspect-[1941/1115]" },
        ],
      },
      {
        id: "flow",
        label: "06 — User Flow",
        heading: "From sign-up to a preserved memory",
        body: "",
        items: [
          { title: "01", text: "Sign Up / Log In" },
          { title: "02", text: "Explore or Create a Group" },
          { title: "03", text: "Invite Friends & Members" },
          { title: "04", text: "Create an Event Album" },
          { title: "05", text: "Upload, Share & Preserve Memories" },
        ],
        images: [
          { src: "/images/recap/login.webp", alt: "RECAP log in window over a pixel-art school field with the line cozy nostalgia", caption: "Log in", aspect: "aspect-[1941/1115]" },
          { src: "/images/recap/signup.webp", alt: "RECAP sign up window beside a 35mm film strip and a Memories license plate sticker", caption: "Sign up", aspect: "aspect-[1941/1115]" },
        ],
      },
      {
        id: "palette",
        label: "07 — Color Palette",
        heading: "Sky blue, cream, and a pop of pixel yellow",
        body: "Sky Blue #4389EC · Soft Blue #E4EDF7 · Retro Cream #F4F3E9 · Black #171717 · Pixel Yellow #FFFF75.",
      },
    ],
    outcome: [
      { label: "Platform", value: "Desktop Web" },
      { label: "Key features", value: "4" },
      { label: "Tools", value: "Figma, Illustrator" },
    ],
    info: [
      { label: "Project", value: "RECAP" },
      { label: "Type", value: "Social Platform / Web App" },
      { label: "Role", value: "UI/UX Designer" },
      { label: "Platform", value: "Desktop Web Application" },
      { label: "Tools", value: "Figma, Illustrator" },
      { label: "Design style", value: "Pixel Art, Neo-Brutalism, Y2K" },
      { label: "Focus", value: "UI/UX Design, Visual Identity, Interface Design, User Flow, Design System" },
    ],
  },
];

export const getProjectBySlug = (slug: string) =>
  projects.find((p) => p.slug === slug);
