export interface User {
  _id: string;
  email: string;
  name: string;
  image?: string;
  country?: string;
  visaStatus?: string;
  points?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Guide {
  _id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  category: GuideCategory;
  country: Country;
  tags: string[];
  author: string;
  readTime: number;
  views: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Post {
  _id: string;
  title: string;
  content: string;
  author: User;
  category: ForumCategory;
  tags: string[];
  likes: number;
  replies: Reply[];
  isAnonymous: boolean;
  isSolved: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Reply {
  _id: string;
  content: string;
  author: User;
  likes: number;
  isAnonymous: boolean;
  isBestAnswer: boolean;
  createdAt: Date;
}

export interface Booking {
  _id: string;
  userId: string;
  serviceType: ServiceType;
  appointmentDate: Date;
  status: BookingStatus;
  price: number;
  stripePaymentIntentId?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChecklistItem {
  _id: string;
  title: string;
  description: string;
  category: string;
  priority: 'high' | 'medium' | 'low';
  estimatedTime: string;
  requiredDocuments: string[];
  relatedLinks: string[];
  isCompleted: boolean;
}

export interface UserProgress {
  userId: string;
  checklist: ChecklistItem[];
  completedGuides: string[];
  bookmarkedGuides: string[];
  points: number;
  level: number;
}

export type GuideCategory = 
  | 'visa-immigration'
  | 'housing'
  | 'employment'
  | 'education'
  | 'healthcare'
  | 'legal'
  | 'community'
  | 'mental-health'
  | 'language';

export type Country = 'US' | 'CA' | 'UK' | 'AU';

export type ForumCategory = 
  | 'general'
  | 'jobs'
  | 'housing'
  | 'education'
  | 'healthcare'
  | 'legal'
  | 'social'
  | 'resources';

export type ServiceType = 
  | 'resume-review'
  | 'mock-interview'
  | 'legal-consultation'
  | 'career-coaching'
  | 'document-translation';

export type BookingStatus = 
  | 'pending'
  | 'confirmed'
  | 'completed'
  | 'cancelled'
  | 'refunded';

export interface CostOfLivingData {
  city: string;
  state: string;
  country: string;
  rentOneBedroom: number;
  rentTwoBedroom: number;
  utilities: number;
  groceries: number;
  transportation: number;
  healthcare: number;
  entertainment: number;
  totalMonthly: number;
}

export interface VisaEligibilityQuiz {
  questions: QuizQuestion[];
  result?: VisaEligibilityResult;
}

export interface QuizQuestion {
  id: string;
  question: string;
  type: 'multiple-choice' | 'yes-no' | 'number' | 'text';
  options?: string[];
  required: boolean;
}

export interface VisaEligibilityResult {
  eligibleVisas: string[];
  recommendations: string[];
  nextSteps: string[];
  confidence: number;
}
