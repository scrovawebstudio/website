import { Component } from '@angular/core';
import { SERVICE_LIST } from '../../../content';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  protected readonly services = SERVICE_LIST;
}
