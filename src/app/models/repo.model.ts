export interface GithubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  updated_at: string;
  fork: boolean;
  archived: boolean;
  visibility: string;
}

export interface ProjectCard {
  repo: GithubRepo;
  category: 'flutter' | 'angular' | 'java' | 'other';
  hasFlutterWeb: boolean;
  flutterWebUrl?: string;
}
