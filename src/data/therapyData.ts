import { TherapyService, Testimonial, FaqItem, AssessmentQuestion } from '../types';

export const THERAPY_SERVICES: TherapyService[] = [
  {
    id: 'individual',
    category: 'individual',
    title: 'Individual',
    shortTagline: 'Personal Healing & Self-Discovery',
    screenshotTagline: 'Uncovering local resilience by reconnecting with your unique internal landscape.',
    description: 'One-on-one virtual psychotherapy centered around your unique life narrative, emotional architecture, and personal growth goals. We delve beneath surface symptoms to address root patterns of anxiety, trauma, self-worth, and life transitions.',
    idealFor: [
      'Anxiety, chronic stress, and panic symptoms',
      'Processing past trauma, childhood wounds, and grief',
      'Navigating major career or life transitions',
      'Breaking repetitive self-sabotaging behavior cycles',
      'Cultivating deep self-compassion and emotional regulation'
    ],
    modalities: [
      'Somatic Experiencing (Body-Mind Integration)',
      'Internal Family Systems (IFS Parts Work)',
      'Cognitive Behavioral Therapy (CBT)',
      'Acceptance & Commitment Therapy (ACT)',
      'Mindfulness-Based Stress Reduction'
    ],
    sessionDuration: '50 Minutes',
    format: '100% Secure HIPAA-Compliant HD Video',
    keyBenefits: [
      'Tailored pacing customized to your nervous system',
      'Practical tools for daily emotional grounding',
      'Safe, non-judgmental space to process vulnerability',
      'Long-term resilience rather than quick symptom masking'
    ],
    rate: '$175 / session',
    colorAccent: 'emerald',
    rootPathIndex: 0
  },
  {
    id: 'couples',
    category: 'couples',
    title: 'Couples',
    shortTagline: 'Marriage & Relationship Intimacy',
    screenshotTagline: 'Nurturing the intertwined relationships within your home to create a stable, supportive base.',
    description: 'Specialized marriage and partnership counseling designed to untangle destructive conflict loops, rebuild emotional safety, deepen physical and emotional intimacy, and restore trust between partners in any stage of relationship.',
    idealFor: [
      'Recurring cyclical arguments that leave both feeling unheard',
      'Rebuilding trust after emotional or physical infidelity',
      'Pre-marital preparation and deep value alignment',
      'Navigating parenting stress, division of labor, or in-law boundaries',
      'Revitalizing stagnant emotional and physical intimacy'
    ],
    modalities: [
      'Emotionally Focused Therapy (EFT - Gold Standard for Couples)',
      'Gottman Method Relational Interventions',
      'Nonviolent Communication (NVC) Frameworks',
      'Attachment-Based Relationship Reconstruction',
      'Interactive De-escalation Protocol'
    ],
    sessionDuration: '60 - 75 Minutes',
    format: '100% Secure HIPAA-Compliant HD Video (Joint or Split Screens)',
    keyBenefits: [
      'Learn how to fight constructively without emotional wounding',
      'Understand each other’s hidden attachment triggers',
      'Restore warmth, playful laughter, and shared vision',
      'Concrete homework exercises between sessions to reinforce connection'
    ],
    rate: '$220 / session',
    colorAccent: 'red',
    rootPathIndex: 1
  },
  {
    id: 'group',
    category: 'group',
    title: 'Group',
    shortTagline: 'Shared Resilience & Community Healing',
    screenshotTagline: 'Strengthening the collective ecosystem through shared networks and resilient connections.',
    description: 'Carefully facilitated, small-group therapeutic cohorts where you discover you are never alone in your struggle. Draw profound strength from collective vulnerability, shared wisdom, and relational mirror reflections in a confidential, moderated sanctuary.',
    idealFor: [
      'Reducing feelings of isolation and shame',
      'Practicing honest interpersonal communication in real-time',
      'Men’s and Women’s emotional grounding cohorts',
      'Grief, loss, and bereavement shared processing',
      'Affordable, high-impact ongoing therapeutic support'
    ],
    modalities: [
      'Interpersonal Process Therapy (Yalom Framework)',
      'Somatic Co-Regulation in Community',
      'Narrative & Expressive Storytelling',
      'Relational Schema Exploration',
      'Weekly Structured Themes & Open Cohort Reflection'
    ],
    sessionDuration: '90 Minutes',
    format: '100% Secure Virtual Cohort (Max 6-8 Participants)',
    keyBenefits: [
      'Break free from the isolating illusion that only you struggle',
      'Receive multi-perspective empathy and constructive peer insights',
      'Cost-effective alternative or complement to individual therapy',
      'Build enduring bonds with growth-minded peers'
    ],
    rate: '$65 / session',
    colorAccent: 'emerald',
    rootPathIndex: 2
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    clientName: 'Elena & David M.',
    category: 'couples',
    quote: 'We were on the verge of separation after 8 years of marriage. Rooted Ground helped us see the hidden fears driving our constant arguments. Our sessions felt like uncovering tangled roots that finally got fresh soil and room to breathe.',
    outcome: 'Rebuilt healthy communication and renewed vows after 9 months of couples work.',
    duration: 'Couples Therapy • 9 Months',
    rating: 5
  },
  {
    id: '2',
    clientName: 'Marcus T.',
    category: 'individual',
    quote: 'Having online sessions from the comfort of my home made it so much easier to open up about high-functioning anxiety and childhood trauma. The somatic root exercises completely rewired how I respond to panic.',
    outcome: 'Zero panic attacks in 6 months; established firm work-life boundaries.',
    duration: 'Individual Therapy • 1 Year',
    rating: 5
  },
  {
    id: '3',
    clientName: 'Sarah K.',
    category: 'group',
    quote: 'Joining the weekly grief and grounding group was the best decision of my life. Hearing others share raw struggles without pretense gave me permission to heal at my own pace. The community was an emotional lifeline.',
    outcome: 'Found deep renewed purpose and enduring peer friendships.',
    duration: 'Group Counseling • 6 Months',
    rating: 5
  },
  {
    id: '4',
    clientName: 'Jordan & Priya R.',
    category: 'couples',
    quote: 'The virtual format worked effortlessly for our demanding work schedules. The therapist facilitated every session with incredible warmth and razor-sharp clinical insight. We feel more united than ever.',
    outcome: 'Resolved long-standing financial and intimacy gridlocks.',
    duration: 'Couples Counseling • 4 Months',
    rating: 5
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How do online virtual therapy sessions work?',
    answer: 'All sessions take place through our encrypted, HIPAA-compliant telehealth video portal. Prior to your appointment, you will receive a secure 1-click private link accessible from your computer, tablet, or smartphone. No software installation is required—simply find a quiet, comfortable private space with a stable internet connection.',
    category: 'telehealth'
  },
  {
    id: 'faq-2',
    question: 'How do I book an initial consultation or link my calendar?',
    answer: 'You can book your initial complimentary 15-minute consultation directly through our interactive calendar on this website. Select your preferred date and time, fill out a brief intake prompt, and the booking will be instantly synchronized. You can easily add the appointment to your Google Calendar, Apple Calendar, or Outlook with one click.',
    category: 'booking'
  },
  {
    id: 'faq-3',
    question: 'Do you accept insurance or provide Superbills for reimbursement?',
    answer: 'We are an out-of-network provider, which allows us to provide hyper-personalized care without insurance companies dictating your diagnosis, session count, or treatment duration. We provide monthly coded Superbills (itemized medical receipts) that you can easily submit to your PPO insurance provider for 50%–80% reimbursement. We also accept HSA and FSA cards.',
    category: 'insurance'
  },
  {
    id: 'faq-4',
    question: 'What is the significance of the "Tree Roots" approach?',
    answer: 'In botany, a tree can only rise as tall and endure storms as robustly as the depth and health of its root network. In psychological therapy, symptoms like anxiety, depression, and marital conflict are the "wilting leaves" — whereas attachment patterns, nervous system states, and emotional history are the "underground roots". By healing the soil and tending to the root system, lasting organic transformation occurs naturally.',
    category: 'clinical'
  },
  {
    id: 'faq-5',
    question: 'How do I know whether Individual, Couples, or Group counseling is right for me?',
    answer: 'If you want to focus primarily on your personal inner world, self-worth, anxiety, or personal history, start with Individual therapy. If your primary distress is recurring friction, intimacy loss, or communication barriers with your romantic partner, Couples counseling is optimal. If you seek community connection, shared validation, and affordable relational growth, Group counseling is deeply transformative. Try our interactive assessment on this page for personalized guidance!',
    category: 'clinical'
  },
  {
    id: 'faq-6',
    question: 'Is virtual therapy truly as effective as in-person therapy?',
    answer: 'Extensive empirical research in psychotherapy demonstrates that virtual telehealth therapy produces identical clinical efficacy to in-person sessions for anxiety, depression, relational issues, and trauma. Many clients find it significantly more effective because they are relaxed in their own personal environment without commute stress.',
    category: 'telehealth'
  }
];

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 1,
    prompt: 'What feels like the heaviest weight or most pressing challenge in your life right now?',
    options: [
      {
        label: 'Internal turmoil, overwhelming anxiety, burnout, or past unprocessed memories.',
        description: 'You feel tired of carrying emotional weight alone and want personalized 1-on-1 guidance.',
        recommendedCategory: 'individual',
        scoreWeight: { individual: 3, couples: 0, group: 1 }
      },
      {
        label: 'Communication breakdown, emotional distance, or recurring arguments with my partner.',
        description: 'You want to repair the bond and restore mutual understanding and intimacy.',
        recommendedCategory: 'couples',
        scoreWeight: { individual: 0, couples: 3, group: 0 }
      },
      {
        label: 'Feeling deeply isolated, misunderstood, or craving a safe community of people who get it.',
        description: 'You want to learn from shared experiences and break through isolation in a moderated group.',
        recommendedCategory: 'group',
        scoreWeight: { individual: 1, couples: 0, group: 3 }
      }
    ]
  },
  {
    id: 2,
    prompt: 'In your ideal healing environment, how would you prefer to process and grow?',
    options: [
      {
        label: 'A private, deeply confidential one-on-one sanctuary focused 100% on my personal story.',
        description: 'Full therapist focus on your specific somatic and emotional needs.',
        recommendedCategory: 'individual',
        scoreWeight: { individual: 3, couples: 0, group: 0 }
      },
      {
        label: 'A structured collaborative space where both my partner and I can speak safely and be heard.',
        description: 'Facilitated mediation to de-escalate tension and rebuild trust together.',
        recommendedCategory: 'couples',
        scoreWeight: { individual: 0, couples: 3, group: 0 }
      },
      {
        label: 'A dynamic group circle with structured weekly themes and diverse peer reflections.',
        description: 'Discovering multiple perspectives and realizing you are not alone in your pain.',
        recommendedCategory: 'group',
        scoreWeight: { individual: 0, couples: 0, group: 3 }
      }
    ]
  },
  {
    id: 3,
    prompt: 'What is the primary breakthrough you hope to celebrate 6 months from today?',
    options: [
      {
        label: 'Inner peace, strong boundaries, and knowing how to regulate my nervous system.',
        description: 'Feeling grounded, confident, and free from old self-sabotaging patterns.',
        recommendedCategory: 'individual',
        scoreWeight: { individual: 3, couples: 1, group: 1 }
      },
      {
        label: 'Warmth, shared laughter, trust, and effortless open communication with my partner.',
        description: 'Feeling like a united team ready to take on life together.',
        recommendedCategory: 'couples',
        scoreWeight: { individual: 0, couples: 3, group: 0 }
      },
      {
        label: 'An enduring network of genuine emotional support and zero shame about who I am.',
        description: 'Embracing collective resilience and authentic social connection.',
        recommendedCategory: 'group',
        scoreWeight: { individual: 1, couples: 0, group: 3 }
      }
    ]
  }
];

export const AVAILABLE_TIME_SLOTS = [
  '09:00 AM EST',
  '10:30 AM EST',
  '01:00 PM EST',
  '02:30 PM EST',
  '04:00 PM EST',
  '05:30 PM EST',
  '07:00 PM EST'
];
