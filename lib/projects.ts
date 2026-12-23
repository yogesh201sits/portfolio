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
}

const projects: Project[] = projectsData as Project[];

export function getAllProjects(): Project[] {
  return projects;
}

export function getProjectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}

export function getAdjacentProjects(id: string): {
  previous: Project | null;
  next: Project | null;
} {
  const index = projects.findIndex((project) => project.id === id);
  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  };
}
