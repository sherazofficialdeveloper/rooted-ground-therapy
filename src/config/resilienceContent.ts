/**
 * Centralized content configuration for Section 2: Roots of Resilience / Three Levels of Connection.
 * Allows easy client updates without modifying JSX structure or animation logic.
 */

export interface ResilienceServiceItem {
  id: 'individual' | 'couples' | 'group';
  number: string;
  category: string;
  title: string;
  description: string;
  keywords: string[];
  ctaLabel: string;
  rootType: 'single' | 'dual' | 'multi';
}

export interface ResilienceContentConfig {
  eyebrow: string;
  heading: string;
  supportingText: string;
  services: ResilienceServiceItem[];
}

export const RESILIENCE_CONTENT: ResilienceContentConfig = {
  eyebrow: 'ROOTS OF RESILIENCE • 100% ONLINE SESSIONS',
  heading: 'Three Paths. One Foundation.',
  supportingText:
    'Resilience begins within yourself, deepens through intimate partnership, and expands into shared community.',
  services: [
    {
      id: 'individual',
      number: '01',
      category: 'INDIVIDUAL',
      title: 'Individual Counseling',
      description:
        'Explore your inner landscape, untangle protective patterns, and establish an unshakeable foundation for personal healing and emotional wellbeing.',
      keywords: ['Self-Awareness', 'Inner Stability', 'Personal Growth'],
      ctaLabel: 'Explore Care',
      rootType: 'single',
    },
    {
      id: 'couples',
      number: '02',
      category: 'MARRIAGE & COUPLES',
      title: 'Marriage & Couples Counseling',
      description:
        'Deepen emotional safety, repair communication ruptures, and build mutual resilience that supports both partners in marriage and committed relationships.',
      keywords: ['Relational Safety', 'Communication', 'Shared Ground'],
      ctaLabel: 'Explore Care',
      rootType: 'dual',
    },
    {
      id: 'group',
      number: '03',
      category: 'GROUP & COMMUNITY',
      title: 'Group Counseling',
      description:
        'Strengthen collective resilience and shared belonging through guided connection within a supportive, confidential cohort of peers.',
      keywords: ['Shared Resilience', 'Cohort Support', 'Belonging'],
      ctaLabel: 'Explore Care',
      rootType: 'multi',
    },
  ],
};

