import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { GithubRepo } from '../models/repo.model';

@Injectable({ providedIn: 'root' })
export class GithubService {
  private readonly username = 'AhmedLB05';
  private readonly apiBase = 'https://api.github.com';

  constructor(private http: HttpClient) {}

  getRepos(): Observable<GithubRepo[]> {
    return this.http
      .get<GithubRepo[]>(
        `${this.apiBase}/users/${this.username}/repos?per_page=100&sort=updated`
      )
      .pipe(
        map((repos) =>
          repos
            .filter((r) => !r.fork && !r.archived && r.visibility === 'public')
            .map((r) => ({ ...r, topics: r.topics ?? [] }))
        )
      );
  }

  getUser(): Observable<any> {
    return this.http.get(`${this.apiBase}/users/${this.username}`);
  }
}
