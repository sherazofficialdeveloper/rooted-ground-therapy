/**
 * Master Site Content Configuration
 * Designed for immediate client-side customizability without altering component architecture or JSX.
 */

export interface ServiceItem {
  id: 'individual' | 'couples' | 'group';
  number: string;
  type: string;
  level: string; // The Self / The Home / The Community
  title: string;
  shortDescription: string;
  longDescription: string;
  tags: string[];
  ctaText: string;
  rootVariant: 'compact' | 'intertwined' | 'expansive';
}

export interface ApproachPillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface SiteConfig {
  practiceName: string;
  therapist: {
    name: string;
    title: string;
    locationNote: string;
    license: string;
    experience: string;
    bioParagraphs: string[];
  };
  bookingUrl: string; // Configurable external calendar link (e.g. Calendly, Google Appointments)
  contact: {
    email: string;
    phone: string;
    hours: string;
  };
  navigation: {
    label: string;
    href: string;
  }[];
  hero: {
    eyebrow: string;
    heading: string;
    supportingText: string;
    primaryCta: string;
    secondaryCta: string;
    badgeText: string;
  };
  resilienceIntro: {
    eyebrow: string;
    heading: string;
    supportingText: string;
    progression: {
      from: string;
      to: string;
      ultimate: string;
    };
  };
  services: ServiceItem[];
  about: {
    eyebrow: string;
    heading: string;
    subheading: string;
    quote: string;
    credentials: {
      label: string;
      value: string;
      detail?: string;
    }[];
  };
  approach: {
    eyebrow: string;
    heading: string;
    statement: string;
    substatement: string;
    pillars: ApproachPillar[];
  };
  onlineExperience: {
    eyebrow: string;
    heading: string;
    supportingText: string;
    benefits: {
      title: string;
      description: string;
    }[];
    note: string;
  };
  howItWorks: {
    eyebrow: string;
    heading: string;
    steps: HowItWorksStep[];
  };
  bookingSection: {
    eyebrow: string;
    heading: string;
    supportingText: string;
    ctaButton: string;
    subtext: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    supportingText: string;
    items: FAQItem[];
  };
  finalCta: {
    eyebrow: string;
    heading: string;
    supportingText: string;
    ctaButton: string;
    secondaryButton: string;
  };
  footer: {
    description: string;
    confidentialityNotice: string;
    crisisNotice: string;
  };
}

export const BOOKING_URL = 'https://calendly.com'; // Easy to replace client calendar link

export const SITE_CONFIG: SiteConfig = {
  practiceName: 'Rooted Ground Therapy',
  therapist: {
    name: 'Dr. Elena Vance, LMFT',
    title: 'Licensed Psychotherapist & Relationship Counselor',
    locationNote: 'Private • Secure • 100% Online Sessions',
    license: 'State Board Licensed & HIPAA Compliant',
    experience: '12+ Years Clinical Experience',
    bioParagraphs: [
      'Finding the right therapist is not simply about reviewing clinical credentials—it is about finding an attentive, grounded space where you feel genuinely respected, heard, and understood.',
      'Throughout life, we often develop emotional adaptations and protective instincts that served us in the past, but may now feel like barriers to our relationships, inner peace, and personal growth. Therapy offers a grounded sanctuary to examine those roots without judgment.',
      'In our sessions, you will find an attentive, non-judgmental environment where your pacing is honored, your strengths are recognized, and your goals direct our work together.',
    ],
  },
  bookingUrl: BOOKING_URL, // Configurable client calendar link
  contact: {
    email: 'care@rootedgroundtherapy.com',
    phone: '(555) 019-2834',
    hours: 'Monday – Friday: Flexible Online Sessions',
  },
  navigation: [
    { label: 'Home', href: '#hero-section' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Approach', href: '#approach' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'FAQ', href: '#faq' },
  ],
  hero: {
    eyebrow: 'Private • Secure • 100% Online Sessions',
    heading: 'Healing Begins at the Root.',
    supportingText: 'Supporting individuals, couples, and groups through meaningful online counseling.',
    primaryCta: 'Book a Session',
    secondaryCta: 'Explore Services',
    badgeText: '100% Online Counseling Practice',
  },
  resilienceIntro: {
    eyebrow: 'ROOTS OF RESILIENCE',
    heading: 'Growth Begins Within. Connection Helps It Flourish.',
    supportingText:
      'Resilience begins with understanding yourself, deepens through stronger relationships, and extends outward into the communities we share.',
    progression: {
      from: 'Individual',
      to: 'Marriage & Couples',
      ultimate: 'Group & Community',
    },
  },
  services: [
    {
      id: 'individual',
      number: '01',
      type: 'INDIVIDUAL COUNSELING',
      level: 'THE SELF',
      title: 'Individual Counseling',
      shortDescription:
        'A dedicated sanctuary to explore your inner world, untangle protective patterns, and establish an unshakeable foundation for personal healing and emotional wellbeing.',
      longDescription:
        'Individual counseling provides a structured, compassionate space to untangle anxiety, process life transitions, and understand the internal patterns that influence how you think, feel, and live.',
      tags: ['SELF-AWARENESS', 'INNER STABILITY', 'PERSONAL GROWTH'],
      ctaText: 'Explore Individual Care',
      rootVariant: 'compact',
    },
    {
      id: 'couples',
      number: '02',
      type: 'MARRIAGE & COUPLES COUNSELING',
      level: 'THE RELATIONSHIP',
      title: 'Marriage & Couples Counseling',
      shortDescription:
        'Deepen emotional safety, repair communication ruptures, and build mutual resilience that supports both partners in marriage and committed partnerships.',
      longDescription:
        'Couples and marriage counseling focuses on interrupting recurring cycle conflicts, rebuilding emotional trust, deepening intimacy, and creating lasting relational security.',
      tags: ['RELATIONAL SAFETY', 'COMMUNICATION', 'SHARED GROUND'],
      ctaText: 'Explore Couples Care',
      rootVariant: 'intertwined',
    },
    {
      id: 'group',
      number: '03',
      type: 'GROUP COUNSELING',
      level: 'THE COMMUNITY',
      title: 'Group Counseling',
      shortDescription:
        'Strengthen collective resilience and shared belonging through guided connection within a supportive, confidential cohort of peers.',
      longDescription:
        'Guided group cohorts offer validation and mutual wisdom, reminding you that your struggles are not solitary, and that shared vulnerability cultivates powerful collective strength.',
      tags: ['SHARED RESILIENCE', 'COHORT SUPPORT', 'BELONGING'],
      ctaText: 'Explore Group Cohorts',
      rootVariant: 'expansive',
    },
  ],
  about: {
    eyebrow: 'THE PERSON BEHIND THE PRACTICE',
    heading: 'A Space Where You Can Be Heard.',
    subheading:
      'Behind every strong tree is a subterranean network of care. Behind every meaningful breakthrough is a compassionate, genuine human connection.',
    quote:
      'Every person brings a unique story. My role is to create a supportive space where you can explore that story, understand what matters to you, and work toward meaningful change.',
    credentials: [
      {
        label: 'Clinical Credential',
        value: 'Licensed Psychotherapist',
        detail: 'State Board Licensed & Verified',
      },
      {
        label: 'Clinical Experience',
        value: '12+ Years in Practice',
        detail: 'Specialized in Adult, Marriage & Group Therapy',
      },
      {
        label: 'Care Modalities',
        value: '100% Online Telehealth',
        detail: 'Individual • Marriage & Couples • Group',
      },
    ],
  },
  approach: {
    eyebrow: 'OUR THERAPEUTIC PHILOSOPHY',
    heading: 'A Grounded, Relational Way of Working.',
    statement: 'We work together from the inside out.',
    substatement:
      'Rather than treating surface symptoms in isolation, we examine the deeper emotional roots, relational patterns, and nervous system responses that shape your day-to-day experience.',
    pillars: [
      {
        id: 'listen',
        title: 'LISTEN',
        subtitle: 'Attentive, Non-Judgmental Presence',
        description:
          'Your lived experience, emotional pacing, and personal history are received with genuine curiosity and absolute respect.',
      },
      {
        id: 'understand',
        title: 'UNDERSTAND',
        subtitle: 'Exploring Root Patterns',
        description:
          'We gently uncover how earlier life experiences and protective habits influence your current emotional and relational world.',
      },
      {
        id: 'connect',
        title: 'CONNECT',
        subtitle: 'Nurturing Relational Safety',
        description:
          'Healing happens within safe connection—whether reconnecting with your authentic self or deepening bonds with those you love.',
      },
      {
        id: 'grow',
        title: 'GROW',
        subtitle: 'Sustainable Resilience',
        description:
          'Developing practical grounding tools and profound insights that support lifelong emotional stability and genuine flourishing.',
      },
    ],
  },
  onlineExperience: {
    eyebrow: 'ONLINE TELEHEALTH COUNSELING',
    heading: 'Support, Wherever You Are.',
    supportingText:
      'All counseling sessions are conducted virtually through secure, confidential video technology. Receive attentive, professional clinical care from the comfort and privacy of your own space.',
    benefits: [
      {
        title: 'Comfort & Privacy',
        description:
          'Engage in sessions from your preferred private sanctuary—eliminating commute stress and waiting rooms.',
      },
      {
        title: 'Seamless Digital Access',
        description:
          'Join your confidential virtual room with a single click from your laptop, desktop, or tablet.',
      },
      {
        title: 'Flexible Scheduling',
        description:
          'Convenient appointment times designed to adapt gracefully around your professional and personal life.',
      },
      {
        title: 'Statewide Availability',
        description:
          'Access specialized clinical care without geographical boundaries within our licensed jurisdictions.',
      },
    ],
    note: 'Private • Secure • 100% Online Sessions • HIPAA-Compliant Video Portal',
  },
  howItWorks: {
    eyebrow: 'A SIMPLE, GUIDED PROCESS',
    heading: 'How We Begin Working Together',
    steps: [
      {
        number: '01',
        title: 'Choose Your Support',
        description:
          'Select between Individual Counseling, Marriage & Couples Counseling, or Group Counseling cohorts.',
      },
      {
        number: '02',
        title: 'Book Your Session',
        description:
          'Choose a convenient date and time directly through our integrated appointment scheduling system.',
      },
      {
        number: '03',
        title: 'Meet Online',
        description:
          'Receive your private video link and join your therapist in a confidential, comfortable online space.',
      },
    ],
  },
  bookingSection: {
    eyebrow: 'APPOINTMENT SCHEDULING',
    heading: 'Ready to Take the Next Step?',
    supportingText:
      'Taking the first step toward therapy is an act of courage. We are here to provide a steady, confidential environment where you can begin your journey.',
    ctaButton: 'Book a Session',
    subtext: 'Easy online scheduling • Choose your preferred time • Instant confirmation',
  },
  faq: {
    eyebrow: 'FREQUENTLY ASKED QUESTIONS',
    heading: 'Clear Answers for Your Peace of Mind',
    supportingText:
      'Here are answers to common questions about starting therapy, our online format, and what you can expect.',
    items: [
      {
        id: 'online-expect',
        question: 'What can I expect from an online counseling session?',
        answer:
          'Online sessions feel very much like in-person therapy, but with the added ease of participating from your own comfortable, private space. You will receive a secure video link to join your therapist for an attentive, 50–60 minute confidential conversation focused on your personal goals and healing.',
      },
      {
        id: 'how-online-works',
        question: 'How does online counseling work?',
        answer:
          'Online counseling is 100% virtual and conducted via a secure, HIPAA-compliant telehealth video platform. All you need is a private room, a reliable internet connection, and a computer, tablet, or smartphone with a camera and microphone.',
      },
      {
        id: 'individual-counseling',
        question: 'Do you offer individual counseling?',
        answer:
          'Yes. Individual counseling focuses on your personal growth, self-awareness, anxiety reduction, processing life transitions, and building unshakeable inner stability.',
      },
      {
        id: 'couples-marriage',
        question: 'Do you work with couples and marriages?',
        answer:
          'Yes. Marriage & Couples Counseling provides a structured, compassionate space for partners to repair communication breakdowns, heal emotional ruptures, rebuild trust, and cultivate deeper intimacy and safety.',
      },
      {
        id: 'group-counseling',
        question: 'Do you offer group counseling?',
        answer:
          'Yes. Group counseling cohorts bring individuals together around shared life themes, creating a safe environment where mutual connection and collective resilience flourish.',
      },
      {
        id: 'how-to-book',
        question: 'How do I book a session?',
        answer:
          'You can book an appointment directly on this website by clicking any "Book a Session" button. This connects you with our appointment calendar where you can choose a convenient day, time, and service pathway.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'YOUR HEALING PATHWAY',
    heading: 'Your next chapter can begin here.',
    supportingText:
      'Growth starts within. Reach out today to begin nurturing your emotional foundation and relational strength through 100% online therapy.',
    ctaButton: 'Book a Session',
    secondaryButton: 'Explore Services',
  },
  footer: {
    description:
      'Rooted Ground Therapy provides compassionate, evidence-informed 100% online counseling for individuals, couples, and cohorts. Reconnect with yourself, strengthen relationships, and grow resiliently.',
    confidentialityNotice:
      'All telehealth interactions are strictly confidential and adhere to professional licensing and HIPAA standards.',
    crisisNotice:
      'If you are experiencing an immediate mental health emergency or crisis, please dial 988 (Suicide & Crisis Lifeline) or call 911 immediately.',
  },
};
