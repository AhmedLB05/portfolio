import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class HeroComponent implements OnInit {
  typed = signal('');
  private full = 'Desarrollador Multiplataforma · Java · Spring Boot · Angular';
  private i = 0;

  ngOnInit() {
    const tick = () => {
      if (this.i <= this.full.length) {
        this.typed.set(this.full.slice(0, this.i++));
        setTimeout(tick, 55);
      }
    };
    setTimeout(tick, 600);
  }

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
