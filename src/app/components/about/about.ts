import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class AboutComponent {
  skills = [
    { group: 'Backend & Java', items: ['Java', 'Spring Boot', 'NestJS', 'Hibernate', 'JPA', 'JUnit 5'] },
    { group: 'Frontend & Mobile', items: ['Angular', 'Flutter', 'Dart', 'TypeScript', 'JavaScript', 'JavaFX'] },
    { group: 'Bases de datos', items: ['MySQL', 'SQL Server', 'PostgreSQL', 'MariaDB', 'DynamoDB'] },
    { group: 'Herramientas', items: ['Git', 'GitHub', 'AWS', 'API Rest', 'LDAP', 'Clean Code'] },
  ];

  experience = [
    {
      role: 'Desarrollador Junior',
      type: 'Prácticas',
      period: '03/2026 – 06/2026',
      items: [
        'Backend con NestJS y TypeScript optimizando flujo de datos y escalabilidad.',
        'Sistema de encuestas con Angular para kioscos de hospitales, con autenticación LDAP y gestión de API Keys.',
        'Persistencia de datos en MySQL, PostgreSQL y MariaDB.'
      ]
    },
    {
      role: 'Desarrollador Fullstack',
      type: 'Proyecto Personal — App Móvil',
      period: '01/2026 – 03/2026',
      items: [
        'App móvil completa con Flutter: autenticación de usuarios e interfaz intuitiva.',
        'Backend con Java Spring Boot, Hibernate y JPA.',
        'Despliegue en AWS con DynamoDB como base de datos NoSQL.'
      ]
    }
  ];
}
