/**
 * Profile page content.
 * Aligned with the LinkedIn profile (2026-10-22 revamp).
 * Edit this file to update your personal information.
 */

export const profile = {
  headline: "Who I Am",
  summary:
    "I grew up in Japan, studied environmental science in the United States, and moved back to Tokyo in 2026. I like lakes and old streets, and I take a Sony α7 on my trips.",
  /** Portrait shown on the profile page (lives in /public/photos/). */
  portrait: {
    src: "/photos/portrait.jpg",
    alt: "Utahiro Yoshimoto in Marunouchi, Tokyo",
    width: 1400,
    height: 933,
  },
};

export const values = {
  title: "Values",
  items: [
    {
      name: "Purpose over pay",
      description:
        "I have turned down passive roles to stay on the problems I chose. The goal — cutting CO2 — decides what I work on, not the other way around.",
    },
    {
      name: "Not No.1, but Only 1",
      description:
        "I would rather build a combination nobody else has — environmental science, consulting, and AI implementation — than compete on a single axis.",
    },
  ],
};

export const approach = {
  title: "How I Work",
  items: [
    {
      name: "Declare first, then act",
      description:
        "Big goals get said out loud before they look realistic. I know from experience that once I have declared something, my behavior catches up to it.",
    },
    {
      name: "Start early, try in volume",
      description:
        "Today is the youngest I will ever be. I prefer touched-and-experienced over saw-and-heard, and I treat a high experiment count as a feature, not recklessness.",
    },
    {
      name: "Write down the steps before automating",
      description:
        "Before automating anything, I write down the steps and rules people follow by hand. Once the steps are fixed, AI can take over the repetitive parts.",
    },
    {
      name: "Sit with the customer",
      description:
        "I want to understand a client's problem in their own language, then build the system that solves it end to end — not hand the problem across a wall.",
    },
  ],
};

export const life = {
  title: "Beyond Work",
  paragraphs: [
    "Japan is home base. The years in the US matter to me, and I want to keep the ties — English, travel, friends across cultures — but everyday life belongs here, with regular trips out rather than a life abroad.",
    "Long term, I want daily life closer to nature without cutting the line to the city: a reasonably spacious house near a lake, water and mountains visible from the window, my family around, a boat if I can manage it — and the city still within easy reach.",
    "Across places, gear, and food, the rule is the same: research in detail, then go, use, or taste it myself before judging. And I'd rather connect interests than max one out — a trip to a lakeside town becomes local history, the day's catch, and the right playlist for the drive.",
  ],
};

export interface GlanceItem {
  label: string;
  value: string;
}

export const glance: GlanceItem[] = [
  { label: "Based in", value: "Tokyo, Japan" },
  { label: "Languages", value: "Japanese (native), English" },
  { label: "Camera", value: "Sony α7, first generation" },
  { label: "Favorite places", value: "Lakes, old streets, markets" },
  { label: "Music", value: "Learning to DJ" },
  { label: "Studied", value: "Environmental science, with a GIS minor" },
  { label: "Work", value: "Sustainability consultant at ASUENE" },
];
