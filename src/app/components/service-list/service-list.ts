import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SERVICES } from '../../site';

/** Services listed by the problem a client arrives with. */
@Component({
  selector: 'app-service-list',
  imports: [RouterLink],
  template: `
    <ul>
      @for (service of services; track service.id) {
        <li>
          <a routerLink="/contact" [queryParams]="{ need: service.id }">
            <strong>{{ service.need }}</strong>
            <span>{{ service.summary }}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4 12h16M13 5l7 7-7 7" />
            </svg>
          </a>
        </li>
      }
    </ul>
  `,
  styleUrl: './service-list.scss',
})
export class ServiceList {
  protected readonly services = SERVICES;
}
