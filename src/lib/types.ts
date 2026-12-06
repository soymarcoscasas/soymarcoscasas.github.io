export interface Link {
  label: string;
  href: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Screenshot extends ImageAsset {
  thumb: ImageAsset;
}

export interface Profile {
  name: string;
  headline: string;
  photo: ImageAsset;
  cv: { href: string; fileName: string };
  status: string;
  about: string[];
  email: string;
  github: string;
  githubUser: string;
  linkedin: string;
  linkedinUser: string;
  siteRepo: string;
}

export type TechLogo =
  | "nextjs"
  | "react"
  | "typescript"
  | "javascript"
  | "html"
  | "tailwind"
  | "tanstack-query"
  | "cookie"
  | "sse"
  | "java"
  | "php"
  | "mysql"
  | "wordpress"
  | "shopify"
  | "docker"
  | "ai"
  | "git"
  | "github"
  | "npm"
  | "go"
  | "aws";

export interface Skill {
  name: string;
  logo: TechLogo;
  url?: string;
}

export interface SkillGroup {
  title: string;
  items: Skill[];
}

export interface BasicSkill extends Skill {
  note?: string;
}

export interface Skills {
  groups: SkillGroup[];
  basics: BasicSkill[];
}

export type FeatureState = "ok" | "off" | "wip";

export interface ProjectFeature {
  label: string;
  state: FeatureState;
  note?: string;
}

export interface ProjectRole {
  who: string;
  href?: string;
  what: string;
}

export interface ProjectRepo extends Link {
  fork?: {
    of: Link;
    note: string;
  };
}

export interface Project {
  name: string;
  summary: string;
  stack: string[];
  roles: ProjectRole[];
  repos: {
    frontend: ProjectRepo;
    backend: ProjectRepo;
  };
  features: ProjectFeature[];
  logo: ImageAsset;
  images: Screenshot[];
}

export interface Period {
  label: string;
  start: string;
  end: string;
}

export interface Experience {
  role: string;
  company: string;
  period: Period;
  highlights: string[];
  tech: string[];
}

export interface Education {
  title: string;
  status?: string;
  center?: string;
  place?: string;
  period: Period;
}

export interface PrivacyNoticeItem {
  label: string;
  text: string;
}

export interface PrivacySection {
  title: string;
  paragraphs: string[];
}

export interface Privacy {
  notice: PrivacyNoticeItem[];
  updated: string;
  sections: PrivacySection[];
}

export interface FreelanceContent {
  intro: string;
  services: string[];
}

export interface EducationData {
  studies: Education[];
  languages: string[];
}
