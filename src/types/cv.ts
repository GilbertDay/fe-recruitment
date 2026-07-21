export interface ParsedCv {
  profile: {
    full_name: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    github: string;
    portfolio: string;
    summary: string;
  };
  education: {
    institution: string;
    degree: string;
    field_of_study: string;
    period: string;
    details: string[];
  }[];
  experience: {
    title: string;
    company: string;
    period: string;
    location: string;
    details: string[];
  }[];
  volunteering: {
    organization: string;
    role: string;
    period: string;
    location: string;
    details: string[];
  }[];
  projects: {
    name: string;
    role: string;
    period: string;
    details: string[];
  }[];
  skills: {
    hard_skills: string[];
    soft_skills: string[];
    tools_and_technologies: string[];
  };
  languages: {
    language: string;
    proficiency: string;
  }[];
  certifications: {
    name: string;
    issuer: string;
    period: string;
    credential_id: string;
    details: string[];
  }[];
  awards_activities: {
    title: string;
    organization: string;
    period: string;
    details: string[];
  }[];
}
