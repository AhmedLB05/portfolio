import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectCard } from '../../models/repo.model';

@Component({
  selector: 'app-flutter-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './flutter-demo.html',
  styleUrl: './flutter-demo.scss'
})
export class FlutterDemoComponent {
  @Input() project!: ProjectCard;
  @Output() close = new EventEmitter<void>();

  onOverlayClick(event: MouseEvent) {
    if ((event.target as HTMLElement).classList.contains('overlay')) {
      this.close.emit();
    }
  }
}
