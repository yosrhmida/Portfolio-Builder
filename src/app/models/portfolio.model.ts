export interface Skill { name: string; level?: string }
export interface Education { id: string; school: string; degree: string; from?: string; to?: string }
export interface ProjectItem { id: string; title: string; description?: string; link?: string }

export interface Portfolio {
  id?: string;
  name: string;
  title?: string;
  about?: string;
  email?: string;
  phone?: string;
  photo?: string;
  skills: Skill[];
  education: Education[];
  projects: ProjectItem[];
}