export type MessageRole = "user" | "assistant"

export interface Message{
    id:string;
    role:MessageRole;
    content:string;
    structured?: StructuredChatResponse;
}

export type ResumeIntent =
  | "skills"
  | "projects"
  | "experience"
  | "education"
  | "learning"
  | "general";


export type SkillCategory =
  | "programming_language"
  | "frontend"
  | "backend"
  | "database"
  | "tools"
  | "framework"
  | "other";
  
export interface Skill {
  name: string;
  category: SkillCategory;
}

export interface Project {
  name: string;
  description: string;
  technologies: string[];
}

export interface Experience {
  company: string;
  role: string;
  description: string;
  technologies: string[];
}

export interface Education {
  degree: string;
  institution: string;
  description: string;
}

export interface LearningItem {
  technology: string;
  description: string;
}


export interface BaseChatResponse {
    intent: ResumeIntent ;
    answer :string ;

}

export interface SkillsResponse extends BaseChatResponse {
  intent: "skills";
  skills: Skill[];
}

export interface ProjectsResponse extends BaseChatResponse {
  intent: "projects";
  projects: Project[];
}

export interface ExperienceResponse extends BaseChatResponse {
  intent: "experience";
  experience: Experience[];
}

export interface EducationResponse extends BaseChatResponse {
  intent: "education";
  education: Education[];
}

export interface LearningResponse extends BaseChatResponse {
  intent: "learning";
  learning: LearningItem[];
}

export interface GeneralResponse extends BaseChatResponse {
  intent: "general";
}


export type StructuredChatResponse =
  | SkillsResponse
  | ProjectsResponse
  | ExperienceResponse
  | EducationResponse
  | LearningResponse
  | GeneralResponse;