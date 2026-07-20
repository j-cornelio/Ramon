/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface FlavorTheme {
  primary: string;       // main brand color (e.g. coconut green, matcha green)
  skyStart: string;      // gradient sky start
  skyEnd: string;        // gradient sky end
  canBg: string;         // primary can body color
  accentLine: string;    // decorative stripes
  textColor: string;     // spruce dark color `#1d2c33`
  badgeBg: string;       // badge background color
  bubbleColors: string[]; // floating bubbles particles
}

export interface Flavor {
  id: string;
  name: string;
  subtitle: string;
  price?: number;
  currency?: string;
  slogan: string;
  sloganEs?: string;
  titleBg: string; // large background text
  titleBgEs?: string;
  desc1Title: string;
  desc1TitleEs?: string;
  desc1Text: string;
  desc1TextEs?: string;
  desc2Title: string;
  desc2TitleEs?: string;
  desc2Text: string;
  desc2TextEs?: string;
  theme: FlavorTheme;
  logoColor: string;
  badgeText: string;
  badgeTextEs?: string;
  image?: string;
}

export interface CartItem {
  id: string;
  name: string;
  flavorId: string;
  quantity: number;
  price: number;
  currency?: string;
  sizeLabel?: string; // e.g. "Single Can", "4-Pack (Case of 4)", etc.
}
