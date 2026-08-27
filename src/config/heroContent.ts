/**
 * Centralized content configuration for the Hero section.
 * Allows easy copy updates without modifying component structure.
 */

export interface HeroContentConfig {
  brand: {
    name: string;
    tagline: string;
  };
  eyebrow: string;
  headline: string;
  headlineAccent?: string;
  supportingLine: string;
  paragraph: string;
  primaryCTA: {
    label: string;
    ariaLabel: string;
  };
  secondaryCTA: {
    label: string;
    ariaLabel: string;
  };
  trustBadges: Array<{
    id: string;
    label: string;
    description: string;
  }>;
  scrollIndicator: {
    label: string;
  };
  navigation: {
    links: Array<{
      label: string;
      href: string;
    }>;
    ctaLabel: string;
  };
  bookingConfig: {
    bookingUrl: string; // Replaceable booking URL (e.g. SimplePractice, Calendly, etc.)
    externalRedirect: boolean;
  };
}

export const HERO_CONTENT: HeroContentConfig = {
  brand: {
    name: 'Rooted Ground Therapy',
    tagline: 'Online Psychotherapy & Counseling',
  },
  eyebrow: 'Private • Secure • 100% Online Sessions',
  headline: 'Healing Begins at the Root.',
  supportingLine: 'Supporting individuals, couples, and groups through meaningful online counseling.',
  paragraph:
    'A safe, grounded virtual space for growth, connection, and lasting emotional wellbeing—from the comfort and privacy of your home.',
  primaryCTA: {
    label: 'Book a Session',
    ariaLabel: 'Book an online therapy session',
  },
  secondaryCTA: {
    label: 'Explore Services',
    ariaLabel: 'Explore our online counseling services and root pathways',
  },
  trustBadges: [
    {
      id: 'virtual',
      label: '100% Online Sessions',
      description: 'Private & secure telehealth from anywhere',
    },
    {
      id: 'hipaa',
      label: 'HIPAA-Compliant',
      description: 'Encrypted, confidential video platform',
    },
    {
      id: 'licensed',
      label: 'Licensed Clinician',
      description: 'Evidence-based psychotherapy and counseling',
    },
  ],
  scrollIndicator: {
    label: 'SCROLL TO EXPLORE',
  },
  navigation: {
    links: [
      { label: 'Home', href: '#hero-section' },
      { label: 'Services', href: '#services' },
      { label: 'About', href: '#about' },
      { label: 'Approach', href: '#approach' },
      { label: 'FAQ', href: '#faq' },
    ],
    ctaLabel: 'Book a Session',
  },
  bookingConfig: {
    bookingUrl: 'https://calendly.com',
    externalRedirect: false,
  },
};
