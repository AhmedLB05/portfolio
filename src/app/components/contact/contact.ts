import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class ContactComponent {
  name = signal('');
  email = signal('');
  message = signal('');
  sent = signal(false);

  // Actualiza tu email aquí
  readonly myEmail = 'ahmedlhabri26@gmail.com';

  send() {
    const subject = encodeURIComponent(`Portfolio — Mensaje de ${this.name()}`);
    const body = encodeURIComponent(`Nombre: ${this.name()}\nEmail: ${this.email()}\n\n${this.message()}`);
    window.open(`mailto:${this.myEmail}?subject=${subject}&body=${body}`, '_blank');
    this.sent.set(true);
    setTimeout(() => this.sent.set(false), 4000);
  }

  readonly currentYear = new Date().getFullYear();

  links = [
    { label: 'GitHub', url: 'https://github.com/AhmedLB05', icon: 'gh' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/ahmedlhaouchi', icon: 'li' },
  ];
}
