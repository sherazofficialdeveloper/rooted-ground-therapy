/**
 * Centralized Asset & Visual Configuration for the Hero section.
 */

import grandTreeCanopy from '../assets/images/grand_tree_canopy_1787842415821.jpg';
import subterraneanRootsMacro from '../assets/images/subterranean_roots_macro_1787842436127.jpg';

export const HERO_ASSETS = {
  tree: {
    canopyImage: grandTreeCanopy,
    altText: 'Photorealistic grand ancient oak tree with dense deep green canopy and sturdy bark trunk anchored in natural earth',
  },
  roots: {
    strataImage: subterraneanRootsMacro,
    altText: 'Macro photograph of deep subterranean tree roots branching through dark mineral soil strata',
  },
  colors: {
    deepBlack: '#050806',
    charcoal: '#0b110e',
    forestDark: '#0e1a14',
    forestMuted: '#1b382b',
    emeraldAccent: '#10b981',
    emeraldGlow: '#059669',
    burgundyRed: '#991b1b',
    rubyAccent: '#b91c1c',
    warmWhite: '#f4f6f5',
    mutedText: '#9ca3af',
  },
  animationPhases: {
    phase1: { start: 0.0, end: 0.2 }, // Subtle reaction, tree dominant, text clear
    phase2: { start: 0.2, end: 0.45 }, // Camera moves down, trunk prominent, text fades
    phase3: { start: 0.45, end: 0.7 }, // Roots become primary, lateral branch reveals
    phase4: { start: 0.7, end: 1.0 }, // Roots lead into upcoming services transition
  },
};
