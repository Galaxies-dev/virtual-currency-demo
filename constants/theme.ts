export const Colors = {
  background: "#1a1a2e",
  surface: "#16213e",
  surfaceLight: "#1f2b47",
  border: "#2a3a5c",
  text: "#e0e0e0",
  textSecondary: "#8892a4",
  gem: "#2dd4bf",
  gold: "#fbbf24",
  rare: "#60a5fa",
  common: "#9ca3af",
  legendary: "#fbbf24",
  success: "#34d399",
  danger: "#f87171",
};

export const Rarity = {
  common: {
    label: "Common",
    color: Colors.common,
    badgeBg: "rgba(156,163,175,0.15)",
    glowColor: "rgba(156,163,175,0.3)",
  },
  rare: {
    label: "Rare",
    color: Colors.rare,
    badgeBg: "rgba(96,165,250,0.15)",
    glowColor: "rgba(96,165,250,0.3)",
  },
  legendary: {
    label: "Legendary",
    color: Colors.legendary,
    badgeBg: "rgba(251,191,36,0.15)",
    glowColor: "rgba(251,191,36,0.3)",
  },
} as const;

export type RarityKey = keyof typeof Rarity;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
};
