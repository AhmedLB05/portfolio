import { Component } from '@angular/core';
import { NavComponent } from './components/nav/nav';
import { HeroComponent } from './components/hero/hero';
import { AboutComponent } from './components/about/about';
import { ProjectsComponent } from './components/projects/projects';
import { ContactComponent } from './components/contact/contact';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavComponent, HeroComponent, AboutComponent, ProjectsComponent, ContactComponent],
  template: `
    <app-nav />
    <main>
      <app-hero />
      <app-about />
      <app-projects />
      <app-contact />
    </main>
  `,
  styles: ['main { scroll-behavior: smooth; }']
})
export class AppComponent {}
