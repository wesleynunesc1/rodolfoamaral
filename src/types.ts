export interface Testimonial {
  id: string;
  motherName: string;
  childName: string;
  childAge: string;
  condition: string;
  content: string;
  rating: number;
  date?: string;
  avatarUrl?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category?: string;
}

export interface Specialty {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  conditions: string[];
  iconName: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  age: string;
  sessions: string;
  beforeDescription: string;
  afterDescription: string;
  beforeImg: string;
  afterImg: string;
  resultSummary: string;
}
