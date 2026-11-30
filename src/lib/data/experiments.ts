export type Experiment = {
  id: string;
  code: string;
  title: string;
  kind: string;
  description: string;
  detail: string;
};

export const experiments: Experiment[] = [
  {
    id: "cursor-field",
    code: "EXP/01",
    title: "Cursor Field",
    kind: "Cursor Interaction",
    description: "A grid of marks that lean away from the pointer like iron filings near a magnet.",
    detail:
      "Built to test how far a hover effect can radiate before it stops feeling connected to the cursor. Each mark reads its distance from the pointer every frame and rotates proportionally — no library, just transforms.",
  },
  {
    id: "variable-weight",
    code: "EXP/02",
    title: "Reading Weight",
    kind: "Typography Experiment",
    description: "Body text that gains weight the longer your cursor rests on a paragraph.",
    detail:
      "A small study in using a variable font axis as a slow, ambient signal rather than a hover toggle — the weight change takes almost four seconds to complete, well past a normal hover speed.",
  },
  {
    id: "scroll-spring",
    code: "EXP/03",
    title: "Spring Scroll",
    kind: "Scroll Physics",
    description: "A scroll-linked list that overshoots and settles like a physical spring.",
    detail:
      "Uses a damped spring model rather than eased scroll-jacking, so the list still feels attached to the scrollbar rather than fighting it — the overshoot is capped tightly to avoid nausea.",
  },
  {
    id: "form-field",
    code: "EXP/04",
    title: "Honest Form",
    kind: "UI Interaction",
    description: "A contact form that validates as you type without ever feeling like it's scolding you.",
    detail:
      "Explores validation timing: errors only appear once a field is abandoned, never mid-keystroke, and success states are quiet rather than celebratory.",
  },
  {
    id: "prompt-shelf",
    code: "EXP/05",
    title: "Prompt Shelf",
    kind: "AI Experiment",
    description: "A tiny on-device text classifier that sorts sticky notes into categories as you drag them.",
    detail:
      "A test of how much AI-assisted sorting a person will tolerate before they'd rather do it manually — the answer, in testing, was surprisingly little without an easy undo.",
  },
  {
    id: "noise-field",
    code: "EXP/06",
    title: "Noise Field",
    kind: "Generative Visual",
    description: "A generative canvas of flow lines seeded from the visitor's scroll pattern.",
    detail:
      "Each session produces a visually distinct field because the noise seed is derived from how the page was scrolled to reach it — no two visits generate quite the same pattern.",
  },
  {
    id: "clip-reveal",
    code: "EXP/07",
    title: "Clip Reveal",
    kind: "CSS Experiment",
    description: "An image gallery that reveals through hand-tuned clip-path masks instead of opacity fades.",
    detail:
      "A pure-CSS study in using clip-path over opacity for image reveals, since clipping reads as the image arriving rather than fading in — a small but noticeable difference in perceived craft.",
  },
];
