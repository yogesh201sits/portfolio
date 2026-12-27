import projectsData from '@/data/projects.json';

export interface ArchitectureLayer {
  name: string;
  role: string;
  detail: string;
}

export interface ArchitectureComponent {
  name: string;
  path?: string;
  role: string;
  summary: string;
  responsibilities?: string[];
}

export interface ProjectArchitecture {
  summary: string;
  layers: ArchitectureLayer[];
  diagram?: string;
  components?: ArchitectureComponent[];
}

export interface EngineeringDecision {
  title: string;
  decision: string;
  rationale: string;
}

export interface TechnicalNote {
  id: string;
  title: string;
  tag?: string;
  readingTime?: string;
  summary: string;
  content: string;
}

export interface Project {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  githubUrl: string | null;
  liveUrl?: string | null;
  problem: string;
  overview: string;
  highlights: string[];
  architecture?: ProjectArchitecture;
  engineeringDecisions: EngineeringDecision[];
  technicalNotes?: TechnicalNote[];
  hidden?: boolean;
}

const projects: Project[] = projectsData as Project[];

export function getAllProjects(): Project[] {
  return projects.filter((project) => !project.hidden);
}

export function getProjectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id && !project.hidden);
}

export function getAdjacentProjects(id: string): {
  previous: Project | null;
  next: Project | null;
} {
  const visible = getAllProjects();
  const index = visible.findIndex((project) => project.id === id);
  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: index > 0 ? visible[index - 1] : null,
    next: index < visible.length - 1 ? visible[index + 1] : null,
  };
}
