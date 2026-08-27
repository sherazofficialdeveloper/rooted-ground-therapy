/**
 * Centralized content configuration for Section 2 (The Healing Journey / About The Therapist).
 * Designed for easy client replacement without touching JSX structure.
 */

export interface CredentialItem {
  id: string;
  label: string;
  value: string;
  detail?: string;
}

export interface CorePillar {
  id: string;
  title: string;
  description: string;
}

export interface AboutContentConfig {
  eyebrow: string;
  heading: string;
  subheading?: string;
  therapist: {
    name: string;
    title: string;
    locationNote: string;
    bioParagraphs: string[];
  };
  credentials: CredentialItem[];
  approach: {
    badge: string;
    quote: string;
    body: string;
    pillars: CorePillar[];
  };
  cta: {
    label: string;
    ariaLabel: string;
    targetHref: string;
  };
}

export const ABOUT_CONTENT: AboutContentConfig = {
  eyebrow: 'THE PERSON BEHIND THE PRACTICE',
  heading: 'A Safe Place to Grow, Understand, and Move Forward.',
  subheading: 'Behind every strong tree is a subterranean network of care. Behind every meaningful breakthrough is a compassionate, genuine human connection.',
  therapist: {
    name: '[Therapist Name]',
    title: '[Licensed Professional Counselor / Psychotherapist]',
    locationNote: 'Virtual Telehealth Practice • Providing Confidential Online Counseling',
    bioParagraphs: [
      'Finding the right therapist is not just about qualifications—it is about feeling seen, respected, and deeply understood from the very first moment you connect.',
      'Throughout life, we often develop emotional adaptations and protective instincts that served us in the past, but may now feel like barriers to our relationships, inner peace, and personal growth. Therapy offers a grounded sanctuary to examine those roots without judgment.',
      'In our sessions, you will find an attentive, non-judgmental environment where your pacing is honored, your strengths are recognized, and your goals direct our work together.',
    ],
  },
  credentials: [
    {
      id: 'license',
      label: 'Clinical Credential',
      value: '[Licensed Psychotherapist]',
      detail: 'State Board Licensed & HIPAA Verified',
    },
    {
      id: 'experience',
      label: 'Clinical Experience',
      value: '[X+ Years in Practice]',
      detail: 'Specialized in Adult & Relational Counseling',
    },
    {
      id: 'modalities',
      label: 'Therapeutic Scope',
      value: 'Individual • Couples • Group',
      detail: 'Integrative, Evidence-Based Modalities',
    },
  ],
  approach: {
    badge: 'MY THERAPEUTIC PHILOSOPHY',
    quote: 'Every person brings a unique story. My role is to create a supportive space where you can explore that story, understand what matters to you, and work toward meaningful change.',
    body: 'Rather than treating surface symptoms in isolation, we work together to understand the deeper emotional foundations, relational patterns, and nervous system responses that shape your day-to-day experience.',
    pillars: [
      {
        id: 'empathy',
        title: 'Authentic Empathy',
        description: 'A genuine, warm alliance where you are never treated as a diagnosis.',
      },
      {
        id: 'safety',
        title: 'Grounded Safety',
        description: 'Predictable pacing and absolute confidentiality in every virtual encounter.',
      },
      {
        id: 'growth',
        title: 'Sustainable Growth',
        description: 'Practical tools and deep emotional insights that stay with you long-term.',
      },
    ],
  },
  cta: {
    label: 'Explore Counseling Pathways',
    ariaLabel: 'Continue to explore counseling services and modalities',
    targetHref: '#services',
  },
};
