import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GithubService } from '../../services/github.service';
import { GithubRepo, ProjectCard } from '../../models/repo.model';
import { FlutterDemoComponent } from '../flutter-demo/flutter-demo';

type Filter = 'all' | 'flutter' | 'angular' | 'java' | 'other';

// Proyectos Flutter que tienen build web disponible
// Edita esta lista añadiendo el nombre del repo y la URL de tu build web
const FLUTTER_WEB_PROJECTS: Record<string, string> = {
  // 'nombre-repo': 'https://ahmedlb05.github.io/nombre-repo/',
  'Ultima-Fifa-App-WEB-ESCRITORIO': 'https://ahmedlb05.github.io/Ultima-Fifa-App-WEB-ESCRITORIO/',
};

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, FlutterDemoComponent],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class ProjectsComponent implements OnInit {
  allProjects = signal<ProjectCard[]>([]);
  loading = signal(true);
  error = signal(false);
  activeFilter = signal<Filter>('all');
  selectedDemo = signal<ProjectCard | null>(null);

  filters: { label: string; value: Filter }[] = [
    { label: 'Todos', value: 'all' },
    { label: 'Java · Spring Boot', value: 'java' },
    { label: 'Flutter', value: 'flutter' },
    { label: 'Angular', value: 'angular' },
    { label: 'Otros', value: 'other' },
  ];

  filtered = computed(() => {
    const f = this.activeFilter();
    const all = this.allProjects();
    if (f === 'all') return all;
    return all.filter((p) => p.category === f);
  });

  constructor(private github: GithubService) { }

  ngOnInit() {
    this.github.getRepos().subscribe({
      next: (repos) => {
        this.allProjects.set(repos.map((r) => this.toCard(r)));
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      }
    });
  }

  private toCard(repo: GithubRepo): ProjectCard {
    const lang = (repo.language ?? '').toLowerCase();
    const name = repo.name.toLowerCase();
    const topics = repo.topics ?? [];

    let category: 'flutter' | 'angular' | 'java' | 'other' = 'other';
    if (lang === 'dart' || topics.includes('flutter') || name.includes('flutter')) {
      category = 'flutter';
    } else if (
      lang === 'typescript' ||
      topics.includes('angular') ||
      name.includes('angular') ||
      name.includes('-ng')
    ) {
      category = 'angular';
    } else if (
      lang === 'java' ||
      topics.includes('spring-boot') ||
      topics.includes('java') ||
      name.includes('spring') ||
      name.includes('java')
    ) {
      category = 'java';
    }

    const hasFlutterWeb = category === 'flutter' && !!FLUTTER_WEB_PROJECTS[repo.name];

    return {
      repo,
      category,
      hasFlutterWeb,
      flutterWebUrl: FLUTTER_WEB_PROJECTS[repo.name],
    };
  }

  openDemo(project: ProjectCard) {
    this.selectedDemo.set(project);
  }

  closeDemo() {
    this.selectedDemo.set(null);
  }

  langColor(lang: string | null): string {
    const map: Record<string, string> = {
      Dart: '#00b4dc',
      TypeScript: '#3178c6',
      JavaScript: '#f7df1e',
      HTML: '#e34c26',
      Python: '#3776ab',
      Java: '#b07219',
      Kotlin: '#7f52ff',
    };
    return map[lang ?? ''] ?? '#888';
  }

  formatDate(iso: string): string {
    return new Date(iso).toLocaleDateString('es-ES', { month: 'short', year: 'numeric' });
  }
}
