import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealDirective } from '../../shared/reveal.directive';

interface TimelineItem {
  badge: string;
  date: string;
  current?: boolean;
  title: string;
  place: string;
  desc: string;
  tags: string[];
}

interface TimelineGroup {
  title: string;
  items: TimelineItem[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './experience.component.html',
})
export class ExperienceComponent {
  groups: TimelineGroup[] = [
    {
      title: 'Experiencia',
      items: [
        {
          badge: 'Estudio propio', date: '2026 → Actualidad', current: true,
          title: 'Desarrollador full-stack', place: 'Aguilera Studio · Sevilla',
          desc: 'Mi estudio digital: webs, apps y automatizaciones para pymes y autónomos con precio cerrado. Llevo el producto de punta a punta: diseño, desarrollo, panel de gestión y captación automática de clientes.',
          tags: ['Angular', 'PostgreSQL', 'Vercel', 'n8n', 'Claude'],
        },
        {
          badge: 'Freelance', date: '2025 → Actualidad', current: true,
          title: 'Desarrollador web y automatización', place: 'Proyectos para clientes · Remoto',
          desc: 'Migración de un CRM de HubSpot a Odoo con todo el histórico, flujos con n8n y Python, scraping con Playwright e integraciones con IA para clientes reales.',
          tags: ['Python', 'n8n', 'Odoo', 'Playwright', 'Next.js'],
        },
        {
          badge: 'Empresa', date: '2026',
          title: 'Desarrollador · scraping y migración de datos', place: 'Digital Wolf IT Solutions · Sevilla',
          desc: 'Pipeline autónomo que extrajo y normalizó un catálogo de 17.517 productos desde una plataforma antigua, con un 99,98\u00a0% de cobertura, listo para migrar a Odoo junto al mapa de redirecciones SEO.',
          tags: ['Python', 'Playwright', 'Pandas', 'Odoo'],
        },
        {
          badge: 'Prácticas', date: '2025',
          title: 'Desarrollador full-stack', place: 'CodeArts Solutions · Sevilla',
          desc: 'Desarrollo con Angular, Symfony, Tailwind, Docker y PostgreSQL en proyectos reales de cliente, en equipo y con metodologías ágiles.',
          tags: ['Angular', 'Symfony', 'Docker', 'PostgreSQL'],
        },
        {
          badge: 'Prácticas', date: '2022 → 2023',
          title: 'Desarrollador web', place: 'Guadaltech Professional Cloud · Sevilla',
          desc: '400 horas de prácticas en desarrollo web y sistemas con WordPress, Odoo y Adobe Creative Cloud en proyectos reales.',
          tags: ['WordPress', 'Odoo', 'PHP'],
        },
      ],
    },
    {
      title: 'Formación',
      items: [
        {
          badge: 'Grado superior', date: '2023 → 2025',
          title: 'Técnico Superior en Desarrollo de Aplicaciones Web', place: 'Cesur Sevilla',
          desc: 'Desarrollo web completo: frontend, backend, bases de datos y despliegue con Java, PHP, JavaScript, Spring Boot y Laravel.',
          tags: ['Java', 'PHP', 'Laravel', 'Spring Boot'],
        },
        {
          badge: 'Grado medio', date: '2020 → 2022',
          title: 'Técnico en Sistemas Microinformáticos y Redes', place: 'Obicex Implika',
          desc: 'Fundamentos de sistemas, redes y programación, y primeros pasos en desarrollo web.',
          tags: ['Redes', 'Sistemas'],
        },
      ],
    },
  ];
}
