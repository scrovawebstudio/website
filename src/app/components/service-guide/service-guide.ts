import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SERVICE_LIST } from '../../content';

/** "Not sure what you need?" The visitor picks a sentence and sees the service that fits. */
@Component({
  selector: 'app-service-guide',
  imports: [RouterLink],
  templateUrl: './service-guide.html',
  styleUrl: './service-guide.scss',
})
export class ServiceGuide {
  protected readonly choices = SERVICE_LIST.filter((service) => service.need);
  protected readonly chosen = signal(this.choices[0]);
}
