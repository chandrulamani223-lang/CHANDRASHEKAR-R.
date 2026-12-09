export type Language = 'en' | 'kn' | 'hi';

export type UserRole = 'citizen' | 'farmer' | 'student' | 'business' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  language: Language;
  district?: string;
  state?: string;
  phone?: string;
  isFounder?: boolean;
}

export interface GovernmentScheme {
  id: string;
  title: string;
  titleKn: string;
  titleHi: string;
  category: 'farmer' | 'women' | 'youth' | 'health' | 'housing' | 'education';
  state: 'Karnataka' | 'Central';
  benefit: string;
  benefitKn: string;
  benefitHi: string;
  eligibility: string[];
  eligibilityKn: string[];
  eligibilityHi: string[];
  documentsRequired: string[];
  applicationProcess: string;
  officialLink: string;
  lastVerifiedDate: string;
  sourceAuthority: string;
  isPopular?: boolean;
}

export interface JobOpportunity {
  id: string;
  title: string;
  organization: string;
  location: string;
  jobType: 'Government' | 'Private' | 'Apprenticeship';
  qualification: '10th Pass' | '12th Pass / PUC' | 'ITI / Diploma' | 'Graduate' | 'Post Graduate';
  salaryOrStipend: string;
  lastDate: string;
  vacancies?: number;
  officialApplyUrl: string;
  description: string;
}

export interface ScholarshipInfo {
  id: string;
  name: string;
  providedBy: string;
  eligibleCategory: string;
  amount: string;
  deadline: string;
  portalUrl: string;
  qualifications: string[];
}

export interface CropGuide {
  id: string;
  name: string;
  nameKn: string;
  nameHi: string;
  season: 'Kharif' | 'Rabi' | 'Zaid' | 'Perennial';
  suitableSoil: string;
  durationDays: string;
  waterRequirement: 'Low' | 'Medium' | 'High';
  recommendedFertilizer: string;
  keyPestManagement: string;
  averageYieldPerAcre: string;
}

export interface LocalService {
  id: string;
  name: string;
  category: 'Tractor & Machinery' | 'Electrician & Borewell' | 'CSC & Citizen Portal' | 'Seeds & Agro' | 'Veterinary Care' | 'Hardware & Plumbing';
  district: string;
  taluk: string;
  contactPerson: string;
  phone: string;
  address: string;
  isSponsored?: boolean;
  verified: boolean;
}

export interface CommunityQuestion {
  id: string;
  authorName: string;
  authorDistrict: string;
  category: 'Agriculture' | 'Government Schemes' | 'Education' | 'Jobs' | 'Local Business';
  question: string;
  details?: string;
  createdAt: string;
  likes: number;
  answers: CommunityAnswer[];
  isReported?: boolean;
}

export interface CommunityAnswer {
  id: string;
  authorName: string;
  authorRole: string;
  content: string;
  createdAt: string;
  isVerifiedExpert?: boolean;
}

export interface InvoiceItem {
  id: string;
  description: string;
  hsnCode: string;
  quantity: number;
  rate: number;
  gstPercent: number;
}
