/**
 * RupeeFlow Theme Configuration
 * Facebook-inspired Light and Dark Mode
 */

import "@/global.css";

import { Platform } from "react-native";

export const Colors = {
  light: {
    text: "#1C1E21",
    background: "#F0F2F5",
    backgroundElement: "#FFFFFF",
    backgroundSelected: "#E7F3FF",
    textSecondary: "#65676B",

    primary: "#1877F2",
    primaryDark: "#166FE5",

    success: "#31A24C",
    danger: "#E41E3F",
    warning: "#F7B928",

    border: "#CED0D4",
    tabBar: "#FFFFFF",
  },

  dark: {
    text: "#E4E6EB",
    background: "#18191A",
    backgroundElement: "#242526",
    backgroundSelected: "#263951",
    textSecondary: "#B0B3B8",

    primary: "#4599FF",
    primaryDark: "#1877F2",

    success: "#45BD62",
    danger: "#F02849",
    warning: "#F7B928",

    border: "#3E4042",
    tabBar: "#242526",
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },

  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },

  web: {
    sans: "var(--font-display)",
    serif: "var(--font-serif)",
    rounded: "var(--font-rounded)",
    mono: "var(--font-mono)",
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset =
  Platform.select({
    ios: 50,
    android: 80,
  }) ?? 0;

export const MaxContentWidth = 800;
