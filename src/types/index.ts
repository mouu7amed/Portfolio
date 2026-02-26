export interface ContactInfo {
  name: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
}

export interface Experience {
  title: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
}

export interface Language {
  name: string;
  proficiency: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ResumeData {
  contact: ContactInfo;
  summary: string;
  skills: SkillCategory[];
  experience: Experience[];
  education: Education;
  certifications: Certification[];
  languages: Language[];
}
