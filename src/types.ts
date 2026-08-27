export type ServiceCategory = 'individual' | 'couples' | 'group';

export interface TherapyService {
  id: string;
  category: ServiceCategory;
  title: string;
  shortTagline: string;
  screenshotTagline: string; // The exact phrase from client screenshot
  description: string;
  idealFor: string[];
  modalities: string[];
  sessionDuration: string;
  format: string;
  keyBenefits: string[];
  rate: string;
  colorAccent: string;
  rootPathIndex: number;
}

export interface BookingDetails {
  serviceId: string;
  serviceName: string;
  date: string;
  timeSlot: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  sessionType: 'online_video' | 'phone';
  isFirstTime: boolean;
  primaryConcern: string;
  stateOfResidence: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  category: ServiceCategory;
  quote: string;
  outcome: string;
  duration: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'booking' | 'telehealth' | 'insurance' | 'clinical';
}

export interface AssessmentQuestion {
  id: number;
  prompt: string;
  options: {
    label: string;
    description: string;
    recommendedCategory: ServiceCategory;
    scoreWeight: Record<ServiceCategory, number>;
  }[];
}
