export type Language = 'hi' | 'awadhi' | 'bhojpuri' | 'urdu' | 'en';

export type Gender = 'female' | 'male' | 'other';
export type Category = 'general' | 'obc' | 'sc' | 'st' | 'ews';
export type Occupation =
  | 'farmer'
  | 'student'
  | 'informal_worker'
  | 'salaried'
  | 'business'
  | 'unemployed'
  | 'artisan'
  | 'homemaker';

export interface CitizenProfile {
  age?: number;
  gender?: Gender;
  annualIncome?: number;
  category?: Category;
  occupation?: Occupation;
  landAcres?: number;
  state: string;
  district?: string;
  hasAadhaar?: boolean;
  hasBankAccount?: boolean;
  name?: string;
}

export type SchemeCategory =
  | 'agriculture'
  | 'health'
  | 'housing'
  | 'education'
  | 'livelihood'
  | 'social'
  | 'finance'
  | 'women_child';

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface SchemeCriteria {
  minAge?: number;
  ageRange?: [number, number];
  maxAnnualIncome?: number;
  /** At least one of these attributes must match (e.g. SC/ST OR woman). */
  anyOf?: ('female' | 'sc' | 'st')[];
  genders?: Gender[];
  categories?: Category[];
  occupations?: Occupation[];
  maxLandAcres?: number;
  minLandAcres?: number;
  requiresAadhaar?: boolean;
  requiresBankAccount?: boolean;
  description: LocalizedText;
}

export interface Scheme {
  id: string;
  name: LocalizedText;
  aliases: string[];
  category: SchemeCategory;
  summary: LocalizedText;
  benefit: LocalizedText;
  criteria: SchemeCriteria;
  documents: { en: string[]; hi: string[] };
  steps: { en: string[]; hi: string[] };
  officialUrl: string;
  helpline: string;
  source: string;
  tags: string[];
  featured?: boolean;
}

export type FitStatus = 'eligible' | 'likely' | 'not_eligible' | 'unknown';

export interface SchemeMatch {
  scheme: Scheme;
  status: FitStatus;
  score: number;
  matched: LocalizedText[];
  unmet: LocalizedText[];
  missingInfo: LocalizedText[];
}

export type Intent =
  | 'greeting'
  | 'find_schemes'
  | 'scheme_detail'
  | 'documents'
  | 'apply'
  | 'helpline'
  | 'district'
  | 'unknown';

export interface ParsedQuery {
  raw: string;
  normalized: string;
  intent: Intent;
  profileUpdates: Partial<CitizenProfile>;
  schemeId?: string;
  district?: string;
  keywords: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  schemeIds?: string[];
  timestamp: number;
}

export interface DistrictInfo {
  name: string;
  aliases: string[];
  region: string;
  odop: string;
  dialect: string;
}
